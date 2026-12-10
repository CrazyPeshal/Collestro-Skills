# Agent Skills and Learning Repos: Reference Sources for the Collestro Meta-Skill

<a id="top"></a>

This file is a research source, not a rulebook. It records what twelve public
repositories contain, as observed on 2026-12-07, and maps the patterns found in
them onto the Collestro meta-skill system. Nothing here overrides the routing
rules, quality gates, or review protocol defined elsewhere in `collestro-skills`;
if a statement in this file conflicts with those files, those files win.

Two kinds of knowledge are mixed below, and they are labeled so a reader can
always tell them apart:

- **[repo]** marks a fact observed directly in a repository's fetched files during
  this pass. These statements are the strongest ones in the file.
- **[standard]** marks general public knowledge about engineering practice,
  curation, and prompt engineering that is documented widely outside these
  repositories. It is context and craft advice, never evidence about what a
  repository contains.

`obra/superpowers` is deliberately not covered here. It already has a dedicated
note, `superpowers.md`, in this same folder, and a second copy of the same
research would only drift apart from the first. Where a repository in this file
overlaps with superpowers (skill composition, review flow, bootstrap checking),
the overlap is named, but the superpowers content itself is not restated.

Each repository section follows a fixed six-part shape: what it is, what it
enforces or collects, patterns worth copying, laws and principles, how to apply
it in a Collestro task, and verification with common mistakes. The fixed shape
exists so sections can be compared with each other and so a later pass can update
one section without rewriting the rest.

## Table of contents

| # | Section |
| --- | --- |
| 1 | [How to read this file](#1-how-to-read-this-file) |
| 2 | [anthropics/skills](#2-anthropics-skills) |
| 3 | [VoltAgent/awesome-agent-skills](#3-voltagent-awesome-agent-skills) |
| 4 | [whatif-dev/skills-awesome-agent-skills](#4-whatif-dev-skills-awesome-agent-skills) |
| 5 | [gptnius/skills-library](#5-gptnius-skills-library) |
| 6 | [github/awesome-copilot](#6-github-awesome-copilot) |
| 7 | [wshobson/agents](#7-wshobson-agents) |
| 8 | [codecrafters-io/build-your-own-x](#8-codecrafters-io-build-your-own-x) |
| 9 | [sindresorhus/awesome](#9-sindresorhus-awesome) |
| 10 | [public-apis/public-apis](#10-public-apis-public-apis) |
| 11 | [freeCodeCamp/freeCodeCamp](#11-freecodecamp-freecodecamp) |
| 12 | [google/eng-practices](#12-google-eng-practices) |
| 13 | [google/styleguide](#13-google-styleguide) |
| 14 | [What the skill-collection ecosystem teaches about SKILL.md design](#14-what-the-skill-collection-ecosystem-teaches-about-skillmd-design) |
| 15 | [Status table](#15-status-table) |
| 16 | [What was not verified](#16-what-was-not-verified) |

## 1. How to read this file

### 1.1 Status legend

Every repository section opens with a status line. The labels mean:

| Label | Meaning |
| --- | --- |
| `verified` | The repository README was fetched and read in this pass, and the facts in the section come from those files. |
| `verified-partial` | The README was fetched and read, but only part of the supporting material (sub-documents, linked files, metadata) was reachable in this pass. Claims that rest on unread material are flagged in the section. |
| `unavailable` | Nothing could be fetched. The section holds a status line only. |

All twelve repositories assigned to this file resolved to `verified` or
`verified-partial` on 2026-12-07. No section in this file is `unavailable`.

### 1.2 Method

- Each repository was fetched through its `github.com` URL, with the raw README
  from the `main` branch as the fallback target (and `master` where `main`
  returned nothing). One repository (`sindresorhus/awesome`) publishes its README
  as lowercase `readme.md`, which the fallback covered.
- Two repositories (`anthropics/skills`, `google/eng-practices`) were additionally
  shallow-cloned so their file trees and sub-documents could be inspected
  directly rather than inferred from the README.
- A small set of supporting documents was fetched where a section needed it: the
  sindresorhus manifestos, the awesome-copilot contributing guide and AGENTS.md,
  the anthropics skill template, and the eng-practices review documents.
- GitHub REST metadata (star counts, fork flags, descriptions) was captured for
  some repositories before the unauthenticated API rate limit cut the remainder
  off. Where metadata is missing, this file says so instead of guessing; see
  section 16.
- Everything marked `[standard]` was written from public engineering knowledge
  and is not attributed to any repository. No `[standard]` paragraph is evidence
  about a repository's contents, and no repository claims are placed inside
  `[standard]` paragraphs.

### 1.3 How to use this file in a Collestro task

- Read section 14 before drafting or editing any SKILL.md frontmatter. It
  compresses the ecosystem-wide lessons about names, descriptions, triggers, and
  budgets into one place.
- Read a repository's section before citing that repository inside a skill, a
  review finding, or a design note, so the citation is grounded in what the repo
  actually says rather than in its reputation.
- Treat the N.3 subsections as craft examples and the N.4 subsections as theory.
  Neither is a gate. The gates live in `quality-gates.md`; this file informs
  them, it does not enforce anything.
- When two repositories disagree (they do; see sections 3 and 9 on curation
  versus sections 2 and 7 on measurement), this file records the disagreement
  instead of silently picking a winner.

## 2. anthropics/skills

**Status: verified.** README, the template skill, and the `spec/` pointer file
were fetched and read; the `skills/` tree was inspected through a shallow clone
on 2026-12-07.

URL: https://github.com/anthropics/skills

### 2.1 What it is

[repo] Anthropic's official repository of skills for Claude. The README defines a
skill as a folder of instructions, scripts, and resources that Claude loads
dynamically to improve performance on specialized tasks, and states the
repository's purpose is to demonstrate what is possible with the skills system:
creative applications (art, music, design), technical tasks (testing web apps,
MCP server generation), and enterprise workflows (communications, branding).

[repo] Top-level layout observed in this pass:

- `skills/` - nineteen skill folders: academy-guide, algorithmic-art,
  brand-guidelines, canvas-design, claude-api, discernment-nudge,
  doc-coauthoring, docx, frontend-design, internal-comms, mcp-builder, pdf,
  pptx, skill-creator, slack-gif-creator, theme-factory, web-artifacts-builder,
  webapp-testing, xlsx.
- `spec/` - holds a single pointer file; the Agent Skills specification now
  lives at agentskills.io, not in this repository.
- `template/` - a minimal skill skeleton.

[repo] The README says the document skills (`docx`, `pdf`, `pptx`, `xlsx`) are
the same ones that power Claude's document capabilities in production, released
as reference material for complex skills in active use. It also says many skills
are Apache 2.0, the skill-creator folder carries its own LICENSE.txt, and the
repository root carries a THIRD_PARTY_NOTICES file, so licensing is per-folder
rather than one blanket grant. [standard] Per-folder licensing is a common
pattern when a repository mixes original work with adapted third-party work;
the presence of a notices file is the reliable tell.

[repo] The README carries an explicit disclaimer: the skills are provided for
demonstration and educational purposes only, the behavior you receive may differ
from what these skills show, and users should test skills thoroughly in their
own environment before relying on them for critical tasks.

### 2.2 What it enforces or collects

[repo] The format contract is deliberately small. A skill is a folder with a
`SKILL.md` containing YAML frontmatter plus instructions, and the frontmatter
requires exactly two fields:

```markdown
---
name: my-skill-name
description: A clear description of what this skill does and when to use it
---
```

[repo] Field rules as stated: `name` is a unique identifier, lowercase with
hyphens for spaces; `description` is a complete statement of what the skill does
and when to use it. The `template/SKILL.md` observed in this pass is seven lines
long: the two frontmatter fields and a single heading telling the author where
instructions go. Nothing else is mandatory at the format level.

[repo] Distribution is by plugin marketplace. The README instructs registering
the repository as a Claude Code plugin marketplace with
`/plugin marketplace add anthropics/skills`, then installing the
`document-skills` or `example-skills` plugins, or invoking an installed skill by
mentioning it in a prompt. The same skills are exposed on paid Claude.ai plans
and through the Claude API.

[repo] The most instructive file in the repository is
`skills/skill-creator/SKILL.md` (485 lines observed), which encodes a full
authoring workflow:

- Capture intent: what the skill enables, when it should trigger, the expected
  output format, and whether test cases make sense. The guide says skills with
  objectively verifiable outputs (file transforms, data extraction, code
  generation) benefit from test cases, while skills with subjective outputs
  (writing style, art) often do not, and that the user decides.
- Interview and research: ask about edge cases, input and output formats, success
  criteria, and dependencies before writing test prompts.
- Draft the SKILL.md, guided by sections on the anatomy of a skill, progressive
  disclosure, a "principle of lack of surprise", and writing patterns.
- Evaluate: run the test prompts with the skill and against a baseline without
  it, spawn both runs in the same turn, grade the results, aggregate them, and
  show them to the user in a review viewer.
- Iterate: rewrite from the user's evaluation plus any flaws the benchmarks
  expose, repeat, then expand the test set to a larger scale.
- Optimize triggering: a separate script improves the description so the skill
  fires when it should.

[repo] The skill-creator frontmatter description is itself a worked example of
the style the guide teaches: it names concrete verbs (create, modify, improve,
measure, benchmark) and explicit trigger situations ("Use when users want to
create a skill from scratch, edit, or optimize an existing skill, run evals to
test a skill, benchmark skill performance with variance analysis, or optimize a
skill's description for better triggering accuracy").

### 2.3 Patterns worth copying

[repo] Good pattern: the two-field contract. A skill whose frontmatter states
what it does and when to use it can be routed without opening the body, and the
absence of extra mandatory fields keeps the barrier to authoring low. The cost
shows up elsewhere (see 14.3): because the format does not force discipline, the
discipline has to come from convention and review.

[repo] Good pattern: the eval loop compares runs with the skill against a
baseline run without it, in the same session, on fixed prompts. [standard] This
is the A/B test discipline applied to prompts: a skill only earns its place if
runs with it measurably beat runs without it, and the comparison only means
something if the prompts are fixed in advance.

[repo] Good pattern: progressive disclosure is taught as an explicit concept in
the skill-creator guide, with detail pushed into reference files loaded on
demand. [standard] This mirrors the split between an interface and an
implementation, and it is the single most transferable idea in the repository.

[standard] Bad pattern to avoid: a description that names neither the task nor
the trigger, for example "Helps with documents". Such a description cannot
route, cannot be evaluated for triggering accuracy, and cannot be improved
mechanically because there is nothing to match on.

[standard] Bad pattern to avoid: putting everything in the SKILL.md body, such
as long schemas, full API listings, or large checklists inline. The body becomes
a context tax paid on every activation even when the detail is needed once, and
the skill gets deleted by users who never see the value.

### 2.4 Laws and principles it embodies

- **Progressive disclosure.** [repo] taught as a named concept; [standard] the
  general principle that a consumer should load the small routing-relevant part
  first and the detailed part only on demand. In Collestro this is the
  SKILL.md-plus-subfolders layout the other skills already use.
- **Evidence over assertion.** [repo] The skill-creator workflow does not accept
  "the skill seems better"; it demands baseline comparisons, graded runs, and a
  viewer the user can inspect. This is the same instinct behind Collestro's
  verification gates: a claim without a check is a hypothesis.
- **Description is the interface.** [repo] The frontmatter description is the
  only part the runtime sees when deciding to load a skill, so its precision is
  a routing property, not documentation polish. Section 14 builds on this.
- **Honesty about demo status.** [repo] The disclaimer separates demonstration
  from production behavior. The same separation exists in Collestro between
  source notes (this file) and rules: research informs, it does not legislate.

### 2.5 How to apply it in a Collestro task

- Reach for this repository when authoring or auditing a SKILL.md. The template
  gives the minimum contract, skill-creator gives the authoring process, and the
  nineteen example skills give structural variety: scripts-plus-references
  layouts, eval folders, asset folders, agent folders.
- Reach for the skill-creator eval loop whenever a Collestro skill's triggering
  is in doubt: fixed test prompts, with-skill versus baseline runs, graded
  results, then a description-improvement pass.
- Reach for the disclaimer's attitude when packaging Collestro examples: label
  clearly what is demonstration and what is enforced.
- Do not reach for it as a specification. The `spec/` folder is a pointer
  elsewhere and the README frames the content as educational. When a format
  question is load-bearing, cite the agentskills.io specification, not this
  repository.
- Do not copy the marketplace-install commands into Collestro documentation as
  if they were the only distribution model; they describe one harness's
  mechanism, and Collestro targets plain SKILL.md files read by any agent.

### 2.6 Verification and common mistakes

- Verified in this pass: README text, the template file's content, the nineteen
  skill folder names, skill-creator SKILL.md length and section headings, and
  the spec pointer file.
- Common mistake: quoting the two-field frontmatter as "the Agent Skills spec".
  [repo] The repository's own spec folder redirects to agentskills.io; this repo
  demonstrates one implementation of that spec, it does not define it.
- Common mistake: assuming Apache 2.0 covers every folder. The README says many
  skills are Apache 2.0; per-folder license files and a third-party notices file
  exist precisely because coverage varies.
- Common mistake: treating the nineteen skills as a curated best-of list. The
  README frames them as demonstrations of range and says to browse them for
  inspiration and different patterns.
- [standard] When re-reading this repository later, re-verify the skill list.
  Official skill repositories add and retire skills quickly, and any fixed list
  inside a research note goes stale; the list above is true for 2026-12-07.

## 3. VoltAgent/awesome-agent-skills

**Status: verified.** README fetched and read end to end in this pass. The
linked skill repositories themselves were not opened; individual skill quality
was not assessed.

URL: https://github.com/VoltAgent/awesome-agent-skills

### 3.1 What it is

[repo] A curated "awesome" list of agent skills, positioned by its own header as
a collection of official Agent Skills from leading development teams and the
community, "Hand-picked, not AI-slop generated". A badge in the README
advertises a count of 1497+ skills. The README states compatibility with Claude
Code, Codex, Antigravity, Gemini CLI, Cursor, GitHub Copilot, OpenCode,
Windsurf, and more, and calls itself the most contributed Agent Skills
repository, built and maintained together with the community.

[repo] The list is organized by publisher rather than by topic. Its table of
contents dedicates one section to each official publisher it lists; the
publisher table observed in this pass names dozens of teams, including
Anthropic/Claude, Google Gemini, Google Labs, Google Cloud, Stripe, Cloudflare,
Vercel, Netlify, Trail of Bits, Sentry, Expo, Hugging Face, Figma, Microsoft,
OpenAI, MongoDB, Redis, NVIDIA, Supabase, Flutter, and a community section.

[repo] Entry format is uniform: a bold skill name linking to the skill's page,
a dash, then a one-line functional description, for example
"anthropics/docx - Create, edit, and analyze Word documents". The entries
observed in this pass link to officialskills.sh addresses rather than to
repository paths.

[repo] The list carries sponsor tables near the top and is MIT licensed as a
list. Its license note states that listed skills are created and maintained by
their respective authors, that the maintainers select community-adopted, proven
skills, and that they do not audit, endorse, or guarantee the security or
correctness of listed projects, which are not security-audited and should be
reviewed before production use. A removal path is offered: authors can open an
issue to have their skill delisted.

### 3.2 What it enforces or collects

[repo] The repository collects links, not skills. Nothing here installs
anything; the value is the filtering and the one-line descriptions.

[repo] Its most reusable artifact is a "Skill Quality Standards" section, a
four-row criteria table:

| Area | Guideline, as the repo states it |
| --- | --- |
| Description | Write in third person. State what the skill does and when to use it. Use specific keywords agents can match on (the repo's example: "PostgreSQL migration", not "database stuff"). |
| Progressive disclosure | Keep top-level metadata under roughly 100 tokens. Keep the skill body below 500 lines. Load resources (large docs, schemas) on demand, not inline. |
| No absolute paths | Never hard-code machine-specific paths like /Users/alice/. Use relative paths or well-known variables such as $HOME or a project root variable. |
| Scoped tools | Request only the tools the skill actually needs. Avoid blanket all-tools access. Declare tool dependencies explicitly. |

[repo] Its contributing section filters submissions by maturity: pull requests
are welcome for new skills and for improving existing definitions, but the note
asks contributors not to submit skills they created three hours ago, because
the focus is on community-adopted skills, especially ones published by
development teams and proven in real-world usage. It sums the position up as
"quality over quantity".

### 3.3 Patterns worth copying

[repo] Good pattern: the four-row quality table. It is small enough to memorize
and specific enough to act as a lint checklist for any SKILL.md. A description
review can ask exactly these questions: is it third person, does it say what
and when, are the matchable keywords concrete, is it free of machine-specific
paths, and are the tool claims scoped?

[repo] Good pattern: maturity gating. Refusing brand-new submissions filters
out most low-effort entries before any review effort is spent. [standard] This
is standing-queue discipline: provenance and adoption time are cheap signals
that predict quality better than reading the skill text does, because a skill
that real teams already run has survived contact with real tasks.

[standard] Good pattern: publisher-first taxonomy. Grouping by who publishes a
skill encodes trust level into the structure itself. An entry under an official
team section inherits that team's accountability; a community entry carries
only its own. Topic-first lists bury this distinction, which is why many lists
resort to badges or tags to recover it.

[standard] Bad pattern to avoid: accepting a listing because the link resolves.
A check that the linked repository exists says nothing about whether the skill
works, is licensed for your use, or is safe to run. This list disclaims
auditing precisely because a link check is not an audit, and any consumer that
forgets this inherits whatever the linked skill ships.

[standard] Bad pattern to avoid: reading size as quality. A "1497+ skills"
badge is a size signal, not a curation signal. The same README has to add a
quality standards section because size alone invites bulk-generated entries;
the badge and the criteria table are responding to opposite pressures.

### 3.4 Laws and principles it embodies

- **Curation is a gate, not a vibe.** [repo] The quality table and the maturity
  rule turn taste into written, checkable criteria. Collestro's equivalent is
  `quality-gates.md`: criteria written down and applied the same way every
  time, instead of relitigated per task.
- **Description is routing.** [repo] The criteria table treats descriptions as
  matchable keyword surfaces for agents. This is exactly how Collestro's
  meta-skill routing works: the routing decision reads the description, never
  the body, so description precision is a routing property.
- **Least privilege at skill granularity.** [repo] Scoped tools, declared
  dependencies, no blanket access: the skill-level version of the least
  privilege control that Collestro's security gate applies at the code level.
- **Portability as an assumption.** [repo] Naming eight compatible harnesses
  frames skills as portable artifacts rather than one tool's prompts.
  [standard] Portability claims are only as good as each harness's SKILL.md
  support, which is why wshobson/agents (section 7) builds adapters and a
  capability matrix instead of assuming every harness sees everything.

### 3.5 How to apply it in a Collestro task

- Reach for it as a discovery index when a task needs a third-party skill (a
  Stripe skill, a Sentry skill, a Terraform skill) and the first step is
  finding candidates with publishers attached. Publisher-first grouping makes
  the first candidate shortlist fast.
- Reach for the quality standards table when writing or reviewing any
  description, including Collestro's own. It is the shortest public checklist
  that matches Collestro's routing model, and it predates nothing Collestro
  needs.
- Do not treat an entry as vetted. [repo] The list says it does not audit or
  endorse. Any skill Collestro actually invokes must pass its own inspection:
  license, contents, scripts, and the author behind it.
- Do not cite the badge count as a fact about quality in any review finding.
  Cite individual skills you inspected, with the date you inspected them.
- When a task is choosing between competing skills from this list, prefer the
  one with a named publisher, a license you can read, and no installer you have
  not reviewed.

### 3.6 Verification and common mistakes

- Verified in this pass: README structure, publisher sections, entry format,
  the quality standards table text, the contributing rules, and the license and
  disclaimer text.
- Not verified in this pass: the correctness of any linked skill, the currency
  of the 1497+ badge, the behavior of officialskills.sh redirects, and the
  content of the CONTRIBUTING.md file (the README references it; it was not
  fetched).
- Common mistake: reading "official" sections as this list's endorsement of
  quality. The sections group by publisher; the publisher owns the quality
  claim, the list owns the grouping.
- Common mistake: quoting the quality table as an industry standard. It is one
  list's criteria. It aligns well with Collestro's model, which is a reason to
  adopt it, not evidence that it is universal.
- [standard] Re-check sponsor placements when reusing entries: sponsored blocks
  near the top of a list are commercial content, not curated entries, and the
  two read identically at a skim.

## 4. whatif-dev/skills-awesome-agent-skills

**Status: verified.** README fetched and read; GitHub API metadata (fork flag)
captured in this pass before the API rate limit hit.

URL: https://github.com/whatif-dev/skills-awesome-agent-skills

### 4.1 What it is

[repo] A fork of VoltAgent/awesome-agent-skills. The GitHub API metadata
captured on 2026-12-07 shows `fork: true`, 2 stars, 0 forks, and the
description "A curated collection of 1000+ agent skills from official dev teams
and the community, compatible with Claude Code, Codex, Gemini CLI, Cursor, and
more". The default branch is `main`.

[repo] The README is a snapshot of the upstream VoltAgent list, nearly
identical in structure: the same header ("Hand-picked, not AI-slop generated"),
the same publisher-first table of contents, the same per-publisher entry
format, and the same trailing sections. A diff run in this pass counted roughly
700 changed lines against upstream, concentrated in the sponsor tables, badge
rows, and a short amount of intro text; the skill entries themselves track the
upstream snapshot the fork was made from. The fork's snapshot shows a smaller
sponsor set and an older skills-count badge than upstream's current README, so
the fork lags upstream.

### 4.2 What it enforces or collects

[repo] Nothing of its own was observed. A fork mirrors its upstream's content
and inherits the upstream license and conventions at the moment of the fork.
The README snapshot carries the same quality standards table and contributing
note as upstream, but any changes upstream made after the fork point will not
appear here, and any changes made in the fork do not flow back unless a pull
request is opened upstream.

[standard] Forks are snapshots with a freeze date. The useful metadata for a
fork is therefore: who forked, when, and how far behind the upstream it has
drifted. None of that is visible from the README text alone; it comes from the
API or from comparing the trees.

### 4.3 Patterns worth copying

[standard] Good pattern: provenance discipline in citations. When a research
note or a skill cites "the awesome-agent-skills list", it should cite the
canonical upstream repository, not whichever fork the researcher landed on.
Citing a fork silently imports its drift: entries may be stale, sponsors may
differ, and counts will not match what a reader sees upstream.

[standard] Bad pattern to avoid: treating a fork's star count as a signal about
the content. The fork in this case has 2 stars against an upstream with a
community behind it; the content is the same snapshot, so neither number
describes the artifact. Stars measure a repository's own adoption, not the
quality of the material it mirrors.

[standard] Good pattern: diff-before-cite. A single diff between fork and
upstream (this pass used one) converts "probably the same" into a measured
statement: which lines moved, how many, and whether any skill entries changed.

### 4.4 Laws and principles it embodies

- **Single source of truth.** [standard] A list, catalog, or skill should have
  one canonical home; every other copy is a cache with a staleness risk. The
  Collestro equivalent is that routing rules live in `routing.md`, not
  duplicated into each skill.
- **Provenance over convenience.** [repo] The fork's own README does not say
  prominently that it is a fork of a named upstream; the reader has to check.
  [standard] Research files should state provenance explicitly so downstream
  readers do not have to re-derive it.
- **Drift is the default.** [standard] Any copy that is not regenerated from
  its source diverges over time. This is why gptnius/skills-library (section 5)
  rebuilds from upstream sources with a script instead of vendoring, and why
  wshobson/agents (section 7) generates harness artifacts from one Markdown
  source instead of maintaining parallel copies.

### 4.5 How to apply it in a Collestro task

- Do not use this fork as a source. Use the upstream repository (section 3) for
  anything load-bearing: discovery, quality criteria, or citation.
- Reach for the fork only when a historical snapshot is needed: to compare what
  the list looked like at the fork point against what upstream publishes now,
  for example when dating when an entry appeared.
- When a task hands you a fork URL, resolve the upstream before reading
  further. This costs one API call or one page load and prevents an entire
  class of stale-citation errors.
- Never include fork-specific counts in a Collestro deliverable. If a count is
  needed, take it from upstream and date it.

### 4.6 Verification and common mistakes

- Verified in this pass: the fork flag, star and fork counts, description, the
  README snapshot, and the approximate diff size against upstream.
- Common mistake: assuming two repositories with near-identical READMEs are
  independent projects. Here they are the same project at two points in time,
  and treating them as two sources double-counts one signal.
- Common mistake: citing the fork's description verbatim ("1000+ agent skills")
  as an upstream claim. The numbers in a fork description can lag the upstream
  badge (1497+ at the time of this pass) or vice versa; neither is a live
  measurement of anything.
- [standard] When auditing any collection, check for forks and mirrors of the
  same upstream before counting "how many lists say X". Five mirrors of one
  list are one source, not five.

## 5. gptnius/skills-library

**Status: verified.** README fetched and read in full in this pass. Supporting
files (INDEX.md, WORKFLOW.md, manifest.json, the scripts) were not fetched; the
README's descriptions of them are recorded as claims, not confirmed.

URL: https://github.com/gptnius/skills-library

### 5.1 What it is

[repo] A curated, documented, locally-accessible library of AI agent skills
(`SKILL.md` packages) for building websites, apps, and games. The README
describes coverage across UI, UX, copywriting, motion, 3D/WebGL, effects,
design systems, data visualization, mobile (SwiftUI, Compose, Flutter, React
Native), game development, 3D modeling and CAD, research and science, marketing
and SEO, agent engineering, and the software-engineering lifecycle (code
review, TDD, debugging, CI/CD, security). It states the library works with any
agent that reads the SKILL.md format, naming Claude Code, Codex, and Cursor.

[repo] The README's headline numbers, stated as of the build date 2026-07-30:
733 skills, 221 top-level entries, 23 categories, 46 vetted source repositories.

[repo] The defining design decision is stated in the first screenful: this repo
is a curation layer, not a mirror. It ships the scripts, manifest, and docs,
not the skills. A bootstrap script pulls each skill from its author's upstream
repository and builds the `skills/` directory locally, and the README says
nothing here redistributes anyone's work, pointing to an ATTRIBUTION.md for
credits. The MIT license covers only the scripts, manifest, and docs in the
repo, not the skills.

### 5.2 What it enforces or collects

[repo] The two-layer model. The library is the source of truth: skills live in
numbered category folders (`skills/00-direction/` through
`skills/21-marketing/`, plus a `22-original` category for first-party skills).
Activation is what agents load: skills are symlinked flat into
`~/.claude/skills/` or a project's `.claude/skills/`, because, as the README
states, the loader only discovers skills as immediate subdirectories of those
locations. Edit once in the library; every project that links the skill sees
the change.

[repo] The always-on set is deliberately small: the README says activating the
core set links about 18 skills globally, and explains why - the name and
description of every activated skill load into context at session start,
so everything else stays in the library and is activated per project with a
separate script. Activation requires a Claude Code session restart to take
effect, which the README states plainly.

[repo] The documentation set is unusually complete for a skills repo:
INDEX.md (every installed skill, one line each, with markers for always-on and
for skills that had code quarantined), WORKFLOW.md (a stage-by-stage map from
direction to copy to structure to motion to review to ship), MAINTENANCE.md,
QUARANTINE.md (every executable or hook file that shipped with a source, why it
was quarantined, where it lives), MISSING.md (brief-listed skills that no
longer exist upstream), manifest.json (a machine-readable mirror of the index),
and ATTRIBUTION.md (every source repo, author, and license, regenerated on
each build).

[repo] The security posture is explicit: only markdown and reference material
is installed. Every script, hook, plugin, and installer file from the sources
was excluded from `skills/` and copied to a `_quarantine/` directory for
review; the README states that zero executables live under `skills/` and that
nothing runs unless the user runs it. Per-skill provenance is recorded in a
SOURCE.md inside each skill folder (repo, path, author, license, pull date).

[repo] License gating is applied per source: sources with restrictive or
unspecified licenses are flagged (one PolyForm noncommercial source is marked
commercial-use prohibited; one source with no LICENSE is marked all-rights-
reserved, local use only, do not redistribute), and the README documents that
some skills were license-pruned from a large scientific source.

[repo] Negative results are documented, not hidden. The README's agent
engineering section reports that the dedicated hunt for agent-engineering
skills (tool design, MCP depth, multi-agent, memory, evals, voice) found the
ecosystem thin: most "agent" repos are subagent or plugin collections in a
different format, laden with installers and hooks. It lists what was examined
and rejected, and names the specific repos and why.

### 5.3 Patterns worth copying

[repo] Good pattern: quarantine by default. Skills are markdown until proven
safe; every executable from every source goes to `_quarantine/` and is
documented in QUARANTINE.md. [standard] This inverts the usual default (run
first, review later) and costs little, since most skill value is in the
instructions, not the scripts.

[repo] Good pattern: provenance per artifact. Each skill folder carries
SOURCE.md (repo, path, author, license, pull date), and ATTRIBUTION.md
regenerates on each build. [standard] This is what makes the license gating
enforceable: you cannot respect a license you did not record.

[repo] Good pattern: the machine-readable mirror. manifest.json exists so tooling
can query the library without parsing prose. [standard] Every catalog that
humans read eventually needs a queryable twin; building both from one source
keeps them from disagreeing.

[repo] Good pattern: documenting negative results. The rejected-repos lists and
the MISSING.md file are as useful as the accepted ones, because they stop the
next researcher from re-running the same dead-end hunt.

[standard] Bad pattern to avoid: activating everything globally. The README's
small always-on set exists because activated descriptions tax every session;
a library that links its full 733 skills flat would degrade every task it
touches. This is the same failure mode Collestro's routing warns about when it
says importance does not increase context capacity.

[standard] Bad pattern to avoid: vendoring skills into your own repo without
license review. The README's license flags show why: redistributing a
noncommercial or all-rights-reserved skill is a legal problem, not a style
problem.

### 5.4 Laws and principles it embodies

- **Catalog separate from activation.** [repo] The two-layer model is the
  cleanest public statement of what Collestro's routing does implicitly: what
  exists (the library) is a different question from what is loaded now (the
  flat activation set), and conflating them produces context bloat.
- **Supply-chain caution.** [repo] Quarantine, SOURCE.md, ATTRIBUTION.md, and
  the no-executables rule treat every third-party skill as untrusted input.
  This matches Collestro's security gate posture toward dependencies and
  third-party code.
- **Evidence over assertion, applied to curation claims.** [repo] The README
  marks which sources were clean, which had code quarantined, and which failed
  verification, rather than presenting the library as uniformly vetted.
- **Honesty about gaps.** [repo] MISSING.md and the documented thin areas
  (native mobile-game engines, standalone AR/VR, deep email design, deep
  Kubernetes/SRE) are statements of what the library does not have. A catalog
  that only lists successes cannot be trusted on the successes.

### 5.5 How to apply it in a Collestro task

- Reach for it as the structural reference when Collestro grows a sources/
  or references/ layer: numbered categories, one-line index entries, a
  machine-readable manifest, and per-source provenance are all directly
  transferable.
- Reach for its quarantine and attribution model whenever a Collestro skill
  would embed or invoke third-party material: record the source, the license,
  and the pull date next to the artifact.
- Reach for the two-layer model when discussing context budgets: a small
  always-on routing set plus per-task activation is the same trade Collestro's
  meta-skill makes when it routes three to five skills per task.
- Do not copy the category scheme. The 23 categories encode a web- and
  game-heavy library; Collestro's coverage is full-lifecycle engineering and
  needs its own taxonomy.
- Do not treat the README's claims about INDEX.md, WORKFLOW.md, or manifest.json
  as verified until those files are read in a future pass.

### 5.6 Verification and common mistakes

- Verified in this pass: the README in full, including the two-layer model,
  the category table, the script names, the documentation inventory, the
  security posture, the source tables with license flags, and the negative
  results sections.
- Not verified in this pass: the actual scripts, the built library, INDEX.md,
  WORKFLOW.md, manifest.json, and whether the 733-skill count is reproducible.
- Common mistake: assuming the repository contains the skills. It contains the
  curation layer; the skills are built locally from 46 upstream sources by
  bootstrap. Citing "733 skills in the repo" would be wrong on both counts.
- Common mistake: treating the always-on 18 as arbitrary. The number follows
  from the context tax of loading name-plus-description per activated skill at
  session start; the principle matters more than the count.
- [standard] Symlink-based activation is platform-sensitive (the README offers
  a copy mode as fallback); any Collestro analogue should plan for the same
  fallback rather than assume symlinks everywhere.

## 6. github/awesome-copilot

**Status: verified.** README, CONTRIBUTING.md, and AGENTS.md fetched and read in
this pass. Individual agents, instructions, and skills in the collection were
not opened.

URL: https://github.com/github/awesome-copilot

### 6.1 What it is

[repo] A community-created collection of custom agents, instructions, skills,
hooks, workflows, and plugins for GitHub Copilot, hosted in the `github`
organization. The README points to a companion website
(awesome-copilot.github.com) that offers full-text search and filtering across
the collection plus a Learning Hub of guides and tutorials, and notes that a
machine-readable `llms.txt` is available with structured listings of all
agents, instructions, and skills for use by AI agents.

[repo] The README's inventory table defines the artifact types: agents are
specialized Copilot agents that integrate with MCP servers; instructions are
coding standards applied automatically by file pattern; skills are
self-contained folders with instructions and bundled assets; plugins are
curated bundles of agents and skills for specific workflows; and a Cookbook
holds copy-paste-ready recipes for working with Copilot APIs.

[repo] Distribution is a plugin marketplace: the README's default path is
`copilot plugin install <plugin-name>@awesome-copilot`, with a registration
step for older setups. A caution sits next to the install instructions: the
customizations here are sourced from third-party developers, so inspect any
agent and its documentation before installing.

### 6.2 What it enforces or collects

[repo] The repository layout is type-per-directory, as AGENTS.md documents:
`agents/` for `.agent.md` files, `instructions/` for `.instructions.md` files,
`skills/` for SKILL.md folders with optional bundled assets, `hooks/` for
folders with a README plus hooks.json, `workflows/` for agentic workflow files
that run in GitHub Actions, `plugins/` for folders with plugin.json,
`extensions/` for reusable canvas extension sources, `docs/` for per-type
documentation, and `.github/scripts/` for build and validation automation.

[repo] Naming conventions are enforced by extension and pattern: descriptive,
lowercase, hyphenated filenames with type suffixes, for example
`python-django.instructions.md` and
`react-performance-expert.agent.md`. Frontmatter must be valid YAML and meet
per-type metadata requirements; AGENTS.md states any valid YAML scalar style is
accepted.

[repo] The build validates and generates: AGENTS.md lists `npm run build`
(generates category READMEs and marketplace.json), `npm run plugin:validate`,
`npm run skill:validate`, and generators for new plugins and skills. CI
regenerates derived artifacts so the website, category READMEs, and
marketplace manifest stay in sync with the source files.

[repo] CONTRIBUTING.md defines accepted and rejected content. What is accepted:
any technology, framework, or practice that helps developers work with
Copilot, from languages to architecture to accessibility to DevOps. What is
rejected, in the repo's own list: content that violates Responsible AI
principles, compromises security, enables malicious activity, exploits
weaknesses, promotes harmful content, or circumvents platform policies; and,
notably, submissions that duplicate existing model strengths without meaningful
uplift - guidance that mostly tells the model to do work frontier models
already handle well, without addressing a clear gap, specialized workflow, or
domain-specific constraint.

[repo] Quality guidelines as stated: be specific (generic instructions are less
helpful than specific, actionable guidance); test your content; follow
conventions; keep it focused (each file addresses a specific technology,
framework, or use case); write clearly; promote best practices. Submissions
involving paid services get a separate review path. Contributor recognition is
automated via an all-contributors table, and the repo carries a code of
conduct, a security policy, and an AGENTS.md that instructs AI agents working
on the repository itself.

### 6.3 Patterns worth copying

[repo] Good pattern: type-per-directory with type-specific extensions. The
`.agent.md` / `.instructions.md` suffixes make the artifact type readable from
the filename alone, and the directories make bulk validation trivial:
validate every file in `agents/` as an agent, every file in `instructions/` as
an instruction. [standard] This is the directory-as-schema pattern; it beats
schema-in-frontmatter because it cannot be forgotten.

[repo] Good pattern: generated, machine-readable indexes. `llms.txt`,
marketplace.json, and generated category READMEs all derive from the source
files at build time, so humans, websites, and AI agents each get a view shaped
for them without anyone maintaining three copies by hand.

[repo] Good pattern: explicit reject criteria. The "duplicate existing model
strengths without meaningful uplift" rule is the sharpest public formulation of
a problem every skill collection has: entries that restate what the model
already does, adding token cost and conflicting guidance but no capability.
[standard] A reject list works better than an accept list here because the
failure mode is easy to describe and the bar for acceptance is not.

[standard] Bad pattern to avoid: instructions applied by broad file globs that
fire on every edit of a language. The repo's own model (instructions applied
automatically by file pattern) is powerful precisely because a bad pattern
match injects guidance into unrelated work; scope matches as narrowly as the
convention allows.

### 6.4 Laws and principles it embodies

- **Validation as a gate.** [repo] The npm validation scripts and CI generation
  put a mechanical gate between a pull request and the catalog. Collestro's
  parallel is `quality-gates.md`: checks that run the same way every time,
  before anything human has to read the change.
- **Test what you contribute.** [repo] "Test your content" is a stated quality
  guideline, and the reject list implicitly requires having tested that the
  guidance adds uplift. [standard] This is evidence over assertion applied to
  prompt content: a claim that an instruction helps is testable, and
  untested claims should not ship.
- **Routing by context.** [repo] Instructions applied by file pattern are a
  deterministic routing rule: the filename pattern decides when guidance
  loads. This is the same mechanism as Collestro's routing table, with file
  globs standing in for task descriptions.
- **Governance next to content.** [repo] The code of conduct, security policy,
  responsible-AI reject criteria, and paid-service guidance all live in the
  same repository as the content they govern, not in a distant wiki.

### 6.5 How to apply it in a Collestro task

- Reach for it as the reference model when Collestro's own skill folders need
  conventions: per-type directories, enforced extensions, frontmatter
  requirements, and generated indexes are all directly portable.
- Reach for the "no meaningful uplift" reject criterion when auditing any
  Collestro skill description: if the description could match an input where
  the skill changes nothing about the outcome, the description is too broad.
- Reach for the generated-index idea if Collestro's catalog grows past what a
  single routing table can hold: a machine-readable manifest derived at build
  time keeps the human and agent views aligned.
- Do not import its artifact types into Collestro deliverables. Agents, hooks,
  and GitHub-Actions workflows are Copilot-harness concepts; Collestro's
  surface is SKILL.md files and their subfolders.
- Do not assume the collection's entries are GitHub-authored. [repo] The
  content is third-party sourced with an inspection caution; the org name is
  not a quality stamp on individual entries.

### 6.6 Verification and common mistakes

- Verified in this pass: the README's inventory and install flow,
  CONTRIBUTING.md's accept/reject lists and quality guidelines, AGENTS.md's
  repository structure and build commands, and the naming conventions.
- Not verified in this pass: any individual agent, instruction, or skill file;
  the website and llms.txt; the hooks and plugins directories; the actual CI
  configuration.
- Common mistake: calling everything in the repo a "skill". The repo carefully
  distinguishes agents, instructions, skills, hooks, workflows, and plugins;
  collapsing them loses the routing semantics that the file extensions and
  directories encode.
- Common mistake: reading the Learning Hub and website as part of the
  repository. They are companion surfaces generated from it; the source of
  truth is the files.
- [standard] File-pattern routing silently depends on the consumer honoring
  the pattern; re-verify per harness that instructions actually load where the
  glob says they should.

## 7. wshobson/agents

**Status: verified.** README fetched and read in full in this pass. Plugin
directories, docs/ files, and adapter code were not fetched; counts and
architecture claims come from the README.

URL: https://github.com/wshobson/agents

### 7.1 What it is

[repo] A collection of plugins, agents, skills, and commands intended to work
across multiple coding tools - the README names Claude Code, OpenAI Codex CLI,
Cursor, OpenCode, Antigravity CLI, GitHub Copilot, and Pi, and defines a
"harness" as the coding tool that loads and runs the components. The README's
inventory table states the catalog contains 93 plugins (91 local, 2 external),
with 199 agents, 185 skills, and 103 commands in the local source, covering
Python and JavaScript development, code review, testing, infrastructure,
security, and other work.

[repo] The repository is MIT licensed, and the README is candid about
commercial structure: a separate paid product ("Verified" workflows, sold by a
company founded by the maintainer) offers tuned and re-tested versions, while
the free catalog stays MIT and keeps receiving updates. A note explains that
the Verified versions of two workflows were scored by a deterministic judge,
with scorecards published.

### 7.2 What it enforces or collects

[repo] The architecture is write-once, generate-everywhere. Contributors write
each component once, in Markdown, in the Claude Code plugin format. Adapters
under `tools/adapters/` generate the format each harness reads, map model
aliases (the README names `opus`, `sonnet`, `haiku`, `fable`, and `inherit`)
to each harness's models, and translate tool permissions where the harness
supports them. CI regenerates the artifacts for every harness, validates them,
and runs the OpenCode, Antigravity CLI, and Pi artifacts through their
installed CLIs.

[repo] The README is explicit that component behavior varies by harness: the
capability matrix (docs/harnesses.md) lists what each harness supports, and
the install table shows different installation routes - native marketplaces
for some, generated artifacts for others, `make install-*` targets for the
rest. The Codex native route, for example, reads original skill bodies while
generated copies split oversized bodies into reference files to fit an 8 KB
budget.

[repo] Quality evaluation is layered and the README is careful about what each
layer proves: repository checks (`make generate-all`, `make validate
STRICT=1`, `make garden`) validate plugin structure, generated artifacts, and
documentation; a `plugin-eval` tool provides static skill checks without model
calls; LLM judge and Monte Carlo layers are labeled experimental and "not
validated against human labels", with the README stating their scores describe
model assessments and repeated simulations and do not prove that a task
succeeds in a project.

[repo] Verified workflows are measured: each runs on a fixed set of test cases,
several times per harness and model, with results published with confidence
intervals, repeated after each Claude Code release. Authoring conventions for
contributors live in docs/authoring.md, and the README points to a plugin
catalog, usage guide, and architecture documents.

### 7.3 Patterns worth copying

[repo] Good pattern: one Markdown source, generated per-harness artifacts.
[standard] The alternative - maintaining N parallel copies of every skill in N
harness formats - guarantees drift, and drift between copies of guidance is
worse than drift in code because nothing fails loudly. The adapter pattern
isolates format differences at the edges instead of spreading them through the
content.

[repo] Good pattern: budget-driven restructuring. The Codex route splitting
oversized skill bodies into reference files to fit an 8 KB budget is the same
progressive-disclosure move as anthropics/skills (section 2), applied for a
concrete mechanical reason. [standard] Budgets are most useful when they force
structure (split reference material out) rather than when they force prose to
be compressed into uselessness.

[repo] Good pattern: labeled evidence tiers. The README separates structural
validation (always run), static skill checks (cheap, no model calls),
experimental model-based judging (labeled unvalidated against human labels),
and measured workflow scorecards (fixed test cases, confidence intervals).
[standard] Each tier answers a different question, and collapsing them into
one "tested" claim is the most common self-deception in tooling READMEs.

[standard] Bad pattern to avoid: shipping a capability matrix nobody updates.
The README's dependence on docs/harnesses.md is honest, but any matrix of
per-harness support decays as harnesses change; regenerate or re-verify it on
a schedule, or date it prominently.

### 7.4 Laws and principles it embodies

- **Compatibility is data, not hope.** [repo] The capability matrix, model
  alias mappings, and permission translation tables treat "what works where"
  as recorded facts maintained alongside the code. Collestro's equivalent
  honesty is stating which agent runtimes its SKILL.md assumptions target.
- **Evidence over assertion, with humility.** [repo] The README's refusal to
  let the experimental judge layers claim more than they measure ("do not
  prove that a task succeeds in a project") is the same standard Collestro's
  review protocol applies to claims: state what was measured, on what inputs,
  and what it does not cover.
- **Single source, many views.** [repo] Write once in Markdown; derive the
  rest. This is the generation-side twin of gptnius's library-versus-activation
  split (section 5): both keep one canonical artifact and make everything else
  derived.
- **Commercial transparency.** [repo] The paid Verified layer and the
  maintainer's relationship to it are disclosed in the same README that
  advertises it. [standard] Disclosure next to promotion is the reviewer-trust
  version of provenance.

### 7.5 How to apply it in a Collestro task

- Reach for it when a Collestro discussion needs a worked example of
  multi-harness portability: what breaks (model aliases, tool permissions,
  body-size budgets), and how adapters and a capability matrix contain it.
- Reach for its evidence-tier framing when designing any evaluation for
  Collestro skills: separate structural checks, static checks, model judging,
  and measured outcomes, and label each with what it actually proves.
- Reach for the 8 KB budget anecdote when arguing for thin SKILL.md bodies
  with reference files: a real harness forced the split, which is more
  persuasive than a principle.
- Do not import its scale assumptions. Collestro has eleven skills, not 93
  plugins; the adapter layer and CI regeneration only pay off at a scale and
  churn level Collestro does not have yet.
- Do not cite Verified scorecards as Collestro evidence. They measure this
  repository's workflows on its fixed test cases under its own definitions.

### 7.6 Verification and common mistakes

- Verified in this pass: the README's counts, harness table, architecture
  description, evaluation layers and their stated limits, install routes, and
  licensing/commercial notes.
- Not verified in this pass: plugin directories, the adapters, docs/harnesses.md,
  docs/authoring.md, the scorecards, and whether the counts are current.
- Common mistake: quoting the component counts (93/199/185/103) as stable
  facts. They are a snapshot from the README on 2026-12-07 of a rapidly
  changing catalog.
- Common mistake: reading "Verified" as third-party certification. It is a
  paid product from a company founded by the repository's maintainer, which
  the README discloses; a citation should carry that context.
- Common mistake: assuming every harness gets every component. The install
  table exists precisely because they do not; component availability differs
  by route and harness.

## 8. codecrafters-io/build-your-own-x

**Status: verified.** README fetched and read (structure and representative
sections) in this pass. External tutorial links were not followed.

URL: https://github.com/codecrafters-io/build-your-own-x

### 8.1 What it is

[repo] A compilation of step-by-step guides for re-creating technologies from
scratch. The README opens with the Feynman line "What I cannot create, I do
not understand" and states the purpose plainly: it is a great way to learn.
The repository was started by Daniel Stefanovic and is now maintained by
CodeCrafters, Inc., with the README crediting contributors.

[repo] The catalog is organized into about thirty technology categories, each
answering "build your own X": 3D renderer, AI model, augmented reality,
BitTorrent client, blockchain, bot, command-line tool, database, distributed
systems, Docker, emulator/virtual machine, front-end framework, game, Git,
memory allocator, network stack, neural network, operating system, physics
engine, processor, programming language, regex engine, search engine, shell,
template engine, text editor, visual recognition system, voxel engine, web
browser, web server, plus an Uncategorized section.

[repo] Entries are external links tagged by language, with the tutorial title
in italics, for example a Python entry for building an LLM from scratch, or
C++ entries for ray tracing. Recent additions show the list tracks new
technology: the AI Model category observed in this pass includes guides for
building reasoning models, diffusion models, LLM evaluation harnesses, RAG
systems, and a coding agent from scratch.

[repo] The whole catalog is dedicated to the public domain under CC0: the
README states that, to the extent possible under law, CodeCrafters has waived
all copyright and related rights to the work.

### 8.2 What it enforces or collects

[repo] The repository collects links and a taxonomy; it publishes no
specification of its own. Its enforceable surface is the Contribute section:
submissions are welcome via pull request or issue, and the community is asked
to help review pending submissions (visible as open issues) by leaving
comments and reactions. There is no test to pass, no format beyond the
category/language/title/link structure, and no claim that entries were
verified to work.

[repo] The category list in the README doubles as the table of contents, with
anchors per category; entries under each category are flat lists ordered by
language tag. [standard] This is the minimal viable schema for a link catalog:
enough structure to navigate, not enough to maintain a bureaucracy.

### 8.3 Patterns worth copying

[repo] Good pattern: category-first taxonomy with language tags. The dual
index (what kind of system, in which language) is the minimum a reader needs
to pick a guide, and it keeps entries to a single line. [standard] Catalogs
that grow per-entry metadata usually end up with stale metadata; this one
avoids the trap by collecting almost none.

[repo] Good pattern: community review as distributed QA. Asking readers to
react to open submission issues turns consumers into reviewers without a
formal gate. [standard] The signal is noisy (a reaction is not a verification),
but it surfaces dead links and weak guides faster than a lone maintainer can.

[standard] Good pattern: the learning-by-rebuilding principle. Reimplementing
a small version of a system (a database, a shell, a regex engine) is one of the
few reliable ways to acquire a mental model deep enough to debug the real
thing. Research notes, skills, and reviews all benefit from authors who have
rebuilt at least one instance of what they discuss.

[standard] Bad pattern to avoid: treating tutorial code as production code.
Guides in this catalog optimize for comprehension inside a few hundred or few
thousand lines; they omit the error handling, operations, and security posture
that production requires. Copying a "build your own database" into a real
service is a category error.

[standard] Bad pattern to avoid: unpruned link catalogs. Without periodic link
checking, a catalog of external links decays silently; the dead entries stay
until someone clicks them. Any Collestro source file that lists external
links inherits this maintenance duty.

### 8.4 Laws and principles it embodies

- **Understanding through construction.** [repo] The Feynman framing is the
  repository's thesis. [standard] For Collestro this is the difference between
  citing a technology and being able to reason about its failure modes; the
  meta-skill's evidence-over-assertion standard is easier to meet after you
  have built the small version once.
- **Curation at minimum viable schema.** [repo] The repo enforces almost
  nothing and still works, because the schema (category, language, title,
  link) carries all the routing a reader needs. [standard] Add structure only
  when a decision actually requires it.
- **Educational references are read, not shipped.** [standard] Material in
  this repository is learning material; nothing here belongs inside a
  production artifact. Collestro draws the same line between its sources/
  files (research) and its rules and gates (enforced).

### 8.5 How to apply it in a Collestro task

- Reach for it when a task needs grounding in how a technology actually
  behaves: a debugging session on a storage engine goes better with the
  "build your own database" mental model; a parser bug goes better with the
  regex-engine guide.
- Reach for it when writing explanatory sections of a skill: linking a
  from-scratch guide is often clearer than paraphrasing documentation.
- Do not reach for it for production implementation guidance. The guides
  deliberately trade robustness for legibility.
- Do not cite a tutorial as authority for a design decision in a Collestro
  deliverable; cite the technology's own documentation, and use the tutorial
  only as the learning path.
- When adding links from this catalog into any Collestro file, date them and
  expect to re-verify; external links are the shortest-lived claims in the
  whole project.

### 8.6 Verification and common mistakes

- Verified in this pass: the README's purpose statement, the full category
  list, the entry format, the contribute section, and the CC0 dedication.
- Not verified in this pass: every external link's liveness and content; the
  issue queue state; the claim that categories are exhaustive (the
  Uncategorized section exists).
- Common mistake: quoting the Feynman line as if the repository contained the
  physics; it is a framing device over a link list, and citations should treat
  it that way.
- Common mistake: assuming the list is quality-ranked. Entries within a
  category are unordered; nothing in the README ranks them.
- [standard] CC0 applies to the catalog (the list itself), not to the linked
  tutorials, which keep their own licenses. Redistributing a tutorial's
  content is a different question from redistributing the list.

## 9. sindresorhus/awesome

**Status: verified.** The lowercase `readme.md`, plus `awesome.md` (the
manifesto), `contributing.md`, and `create-list.md`, were fetched and read in
this pass. The full list body was skimmed, not read entry by entry.

URL: https://github.com/sindresorhus/awesome

### 9.1 What it is

[repo] The root of the Awesome ecosystem: a meta-list that indexes awesome
lists, and the home of the Awesome manifesto, badge, and contribution
guidelines that hundreds of other lists adopt. The README itself is a large
categorized index of lists - the category headings observed in this pass
include Platforms, Programming Languages, Front-End Development, Back-End
Development, Computer Science, Big Data, Theory, Books, Editors, Gaming,
Development Environment, Entertainment, Databases, Media, Learn, Security,
Content Management Systems, Hardware, Business, Work, Networking,
Decentralized Systems, Health and Social Science, Events, Testing,
Miscellaneous, and Related.

[repo] Entry format is strict and one-line: a link to the list's repository,
a dash, then a terse description ending with a period, for example "Node.js -
Async non-blocking event-driven JavaScript runtime built on Chrome's V8
JavaScript engine." Sub-lists are nested under their parent entry. The README
front matter is self-promotional (the author's app and sponsors), which the
manifesto does not forbid for personal lists.

[repo] Three companion documents define the ecosystem's rules and are linked
from the top of the README: `awesome.md` (the manifesto), `contributing.md`
(how to add to this list or any list), and `create-list.md` (how to start a
new list).

### 9.2 What it enforces or collects

[repo] The manifesto's rules, in its own order and wording, condensed:

- Only awesome is awesome: research whether what you include is actually
  awesome; only list things you or another contributor can personally
  recommend; you should rather leave stuff out than include too much.
- Comment on why something is awesome: besides suggesting an item, tell
  readers why it is on the list and what they will gain from it.
- Make it clear what the list is about: a succinct description at the top, a
  covered scope and nothing else, and links to other lists that already cover
  a subject well enough.
- Pay attention to grammar: no typos, no Markdown formatting errors, in the
  list and in pull requests.
- Choose an appropriate license: no license means people are not allowed to
  reproduce or distribute; Creative Commons licenses are recommended for
  lists, with CC0 specifically suggested; code licenses like MIT, BSD, GPL
  are called out as not recommended for list content.
- Include contribution guidelines.
- Stylize properly: a table of contents, categories, consistent entries (the
  manifesto's example: every entry description ends with a period).
- Accept other people's opinions: if plenty of users disagree with a
  maintainer's decision, give it a second thought.

[repo] The badge rules are precise: the Awesome badge goes at the top of the
list next to the title, the badge image must not be modified, and a separate
"Mentioned in Awesome" badge exists for projects featured in a list, not for
lists themselves.

[repo] The creation rules add process: search before creating a new list (if
a duplicate exists, contribute to the best one instead); wait at least 30 days
after creating a list before submitting it, to give it a chance to mature; and
re-read the guidelines before submitting.

### 9.3 Patterns worth copying

[repo] Good pattern: the inclusion restraint. "Rather leave stuff out than
include too much" is the single sentence that separates a curated list from a
scraped one, and it is enforceable in review: every entry must have a reason
stated next to it. [standard] Lists that only grow become unusable indexes;
the restraint is what keeps search useful.

[repo] Good pattern: scope statements and cross-linking. Declaring what a list
covers and linking to the list that already covers the rest prevents both
duplication and orphaned topics. [standard] This is the same discipline as a
routing table: every input should have exactly one obvious home, and
everything outside that home has a pointer to where it belongs.

[repo] Good pattern: mechanical consistency rules. Descriptions ending with a
period, one line per entry, a table of contents: small rules that a reviewer
can check without judgment calls. [standard] The best curation guidelines are
the ones a linter could half-automate; judgment is reserved for the one
question a linter cannot answer (is this actually awesome?).

[standard] Bad pattern to avoid: badge as substitute for curation. The
manifesto itself warns that badges must not be modified and are earned by
following the rules; a list that adds the badge and then ignores the rules
  borrows trust it has not paid for. Consumers should spot-check any
  badge-carrying list against the manifesto before trusting its curation.

[standard] Bad pattern to avoid: license ambiguity in collections. The
manifesto's license guidance exists because collections get forked and
republished; a collection without a clear license freezes at first contact.

### 9.4 Laws and principles it embodies

- **Curation is subtraction.** [repo] "Rather leave stuff out" is a refusal
  rule, not an acceptance rule. Collestro's routing applies the same shape of
  rule at task scope: do not activate every skill because the task feels
  important; importance does not increase context capacity.
- **Personal recommendation as the evidence standard.** [repo] The manifesto
  requires that someone vouch for each entry personally. [standard] This is
  evidence over assertion in its smallest form: every entry has a named human
  who has used it, which is a stronger claim than any automated quality score.
- **Consistency enables trust.** [repo] The grammar, formatting, and
  structure rules exist because inconsistency in presentation predicts
  inconsistency in judgment. [standard] The same holds for engineering docs:
  a review finding with sloppy structure is read as a finding with sloppy
  reasoning, fairly or not.
- **Maturity before promotion.** [repo] The 30-day waiting rule for new lists
  is the same move as VoltAgent's "not three hours old" rule (section 3):
  time in use is a filter that reading cannot replace.

### 9.5 How to apply it in a Collestro task

- Reach for the manifesto when a Collestro file starts to become a list: the
  inclusion-restraint, one-reason-per-entry, and scope-statement rules keep
  source files small and navigable.
- Reach for it when reviewing any "awesome" source someone proposes to trust:
  check the list against the manifesto (scope, reasons, license, maintenance)
  before treating its curation as real.
- Use the one-line entry format for Collestro source indexes: link, dash,
  what-it-is, period. It is the format this file's section 15 table uses in a
  stricter form.
- Do not apply the manifesto to SKILL.md authoring; it governs lists, not
  instructions. A skill description that reads like an awesome entry
  (terse, no triggers) fails the routing requirements in section 14.
- Do not treat Awesome membership as verification. The badge means the list
  passed a curation review, not that any entry inside it was tested.

### 9.6 Verification and common mistakes

- Verified in this pass: the README's structure and entry format, the full
  manifesto text, the contribution guide, and the creation rules.
- Not verified in this pass: every entry in the meta-list (hundreds of links),
  the current badge-bearing list count, and the pull-request template contents.
- Common mistake: quoting the manifesto's license advice beyond lists. It
  recommends CC0 for list content and explicitly does not recommend code
  licenses for that purpose; this says nothing about code projects' licenses.
- Common mistake: treating "awesome" as a quality tier for entries inside a
  listed project. The badge certifies the list's curation process, one level
  removed from any individual item.
- Common mistake: copying the README's self-promotional front matter style
  into project documentation. It is a personal-list convention, not a
  documentation standard.

## 10. public-apis/public-apis

**Status: verified-partial.** README fetched; its structure, sponsor block,
MCP section, and index were inspected in this pass. The full index (over
3,000 lines) was not read entry by entry.

URL: https://github.com/public-apis/public-apis

### 10.1 What it is

[repo] A collective list of public APIs for use in software products. The
README describes it as manually curated by community members and by people
working at APILayer, its sponsor, and calls it a treasure trove of APIs
well-managed by the community over the years. The file observed in this pass
is over 3,200 lines and over 400 KB, making it one of the largest single-file
catalogs on GitHub.

[repo] The README's front section is sponsor content: an APILayer table of its
own APIs with Postman run buttons, followed by a Discord invitation. The main
content begins after a divider with the heading "Try Public APIs for free".

[repo] A newer "MCP Servers" section sits near the top, reflecting the shift
of API consumption into agent tooling. Its preamble explains the framing:
Model Context Protocol servers let AI agents call APIs as tools - you install
one into a client such as Claude, Cursor, or VS Code instead of calling the
API from your own code - so its table lists transport and install locations
rather than HTTPS/CORS columns.

[repo] The main "Index" section organizes APIs by domain (the classic
categories: animals, finance, games, geocoding, government, machine learning,
music, open data, security, transportation, and so on), and a License section
closes the file.

### 10.2 What it enforces or collects

[repo] The dominant schema is a five-column table per domain:
API | Description | Auth | HTTPS | Link. The Auth column carries values such
as `apiKey`, `OAuth`, `X-API-Key`, or `No`; the HTTPS column is yes/no; the
link points to the API's own site. This schema is the repository's main
contribution: it makes dozens of domains comparable at a glance.

[repo] The MCP table schema adapts the same idea to agent tooling:
Name | Description | Auth | Transport | Install, where Transport records
`stdio`, `HTTP`, or both, and Install names the registries or clients
(observed entries point at Glama, the MCP Registry, npm, Cursor directory
pages, or vendor sites). The preamble states explicitly why the columns
differ from the classic table.

[repo] The collection enforces nothing about the APIs themselves. There is no
stated SLA, no testing requirement, and no re-validation cycle described in
the sections read in this pass; curation is manual and community-driven.

### 10.3 Patterns worth copying

[repo] Good pattern: fixed metadata columns that answer integration questions.
Auth and HTTPS are the two facts every consumer needs before reading
documentation, and putting them in fixed columns turns a prose list into a
filterable table. [standard] The same trick applies to skill catalogs: fixed
columns for license, runtime, and invasiveness answer the questions reviewers
ask first.

[repo] Good pattern: schema adaptation with stated reasons. The MCP section
does not silently change the table; it explains that transport and install
locations replace HTTPS/CORS because the consumption model changed.
[standard] When a catalog schema must fork, write the reason next to the
fork; otherwise readers assume one schema governs everything.

[standard] Good pattern: separating commercial content visually. The sponsor
block sits above a divider before the curated index. The divider is doing real
work: everything below it reads as community-curated, everything above as
paid. The clearer the seam, the more trustworthy the curated side.

[standard] Bad pattern to avoid: single-file catalogs past a size threshold.
At hundreds of KB, the README strains editors, diffs, and renderers, and any
schema change becomes a giant commit. The fix (per-domain files or generated
indexes) is what the awesome-copilot repository in section 6 does.

[standard] Bad pattern to avoid: auth columns that go stale. `apiKey` today
may be `OAuth` after a vendor redesign; a table promising machine-comparable
columns must be re-validated or dated, or its comparability silently rots.

### 10.4 Laws and principles it embodies

- **Comparability is the catalog's product.** [repo] The five-column schema,
  not the links, is what makes the list valuable: it converts browsing into
  comparison. Collestro's section 15 status table plays the same role for
  this file's sources.
- **Stated assumptions beat implicit ones.** [repo] The MCP preamble says why
  its columns differ. [standard] Every table inherits its columns'
  assumptions; writing them down is the difference between a schema and a
  guess.
- **Community curation scales to breadth, not depth.** [repo] The list spans
  dozens of domains but states no per-entry validation.
  [standard] Breadth-first catalogs are discovery tools, not verification
  tools; expecting the opposite is a category mistake, and the consumer owns
  the verification step.

### 10.5 How to apply it in a Collestro task

- Reach for it when a task needs an external API or an MCP server candidate:
  use the domain index to shortlist, then read the API's own docs for limits,
  keys, and terms before wiring anything.
- Reach for the Auth column as the first security question: any API or server
  that will see user data needs an auth story, and the column tells you
  whether one exists before you invest reading time.
- Use its schema discipline when a Collestro file must tabulate many items:
  fixed columns, filterable values, and a stated reason for any column that
  deviates from the established pattern.
- Do not treat an entry as endorsed or tested. [repo] The list is manually
  curated community work; the entry says the API exists, nothing more.
- Do not trust the table's columns over the vendor's docs; verify auth
  schemes, terms, and rate limits at the source before integration.

### 10.6 Verification and common mistakes

- Verified in this pass: the README's structure, the sponsor block, the MCP
  section's framing and schema, the index layout, and the file's scale.
- Not verified in this pass: the full index contents, per-domain accuracy,
  the license text's current wording, and any entry's liveness.
- Common mistake: citing the repository's popularity as evidence that a
  listed API works or is maintained. Popularity accrues to the catalog, not
  to its entries.
- Common mistake: reading the sponsor table as part of the curated index. It
  is paid content above the divider; citing it as community-curated
  misrepresents the provenance.
- Common mistake: assuming the MCP table's install targets are endorsements.
  [repo] The columns record where installers live, not who vouched for the
  server.

## 11. freeCodeCamp/freeCodeCamp

**Status: verified.** README fetched and read in full in this pass. The
curriculum directories, contributing site, and platform code were not
inspected.

URL: https://github.com/freeCodeCamp/freeCodeCamp

### 11.1 What it is

[repo] The open-source codebase and curriculum of freeCodeCamp.org, a
donor-supported 501(c)(3) charity offering a free, self-paced full-stack web
development and machine learning curriculum with thousands of interactive
coding challenges. The README states the community has helped more than
100,000 people get their first developer job, and the repository runs the
live production site.

[repo] The certification structure is explicit: certifications for Responsive
Web Design, JavaScript, Front-End Development Libraries, Python, Relational
Databases, and Back-End Development and APIs make up the Full-Stack Developer
Curriculum; each requires interactive lessons, workshops, labs, reviews, and
quizzes, with five required projects qualifying the learner for an exam.
Language certifications (A2 and B1 English, A1 Spanish, A1 Chinese, all marked
Beta) follow a module structure with warm-ups, lessons, practice exercises,
review pages, and quizzes before an exam. A Foundational C# with Microsoft
certification is also offered.

[repo] The README emphasizes the credential's integrity model: once earned, a
certification is permanent and verifiable by anyone the learner shares it
with; the exception is the Academic Honesty Policy, under which
certifications are revoked and accounts banned for unambiguous plagiarism.

[repo] The repository surfaces community and governance context alongside
code: badges for first-timers-only friendliness, Discord, and Linux Foundation
contributor insights; a forum, YouTube channel, technical publication, and
Discord community; a live contribution-analytics embed; and sponsor
acknowledgment.

### 11.2 What it enforces or collects

[repo] Contribution flow: bug reports are expected to follow a forum article's
instructions first, and a GitHub issue is appropriate once the reporter
confirms the bug is new and reproducible by others, with as much information
as possible for reproduction. Contributing is routed through a dedicated
contribute site rather than a long in-repo document. Security issues follow a
responsible-disclosure policy at a dedicated security page, and the README
thanks contributors for disclosures that might affect platform or user
integrity.

[repo] Licensing is split deliberately: the computer software is BSD-3-Clause
licensed, while the learning resources in the `/curriculum` directory and its
subdirectories are copyright freeCodeCamp.org rather than openly licensed for
reuse. The README states this in its License section, and the distinction is
load-bearing for anyone who would republish the curriculum.

[repo] Assessment gates are built into the curriculum structure described in
the README: quizzes must be completed in order before advancing to the next
module, five required projects precede the exam, and the exam stands between
the learner and the certification. [standard] This is gate sequencing:
knowledge checks before practice, practice before assessment, assessment
before credential.

### 11.3 Patterns worth copying

[repo] Good pattern: separate licenses for software and content. Declaring
BSD-3-Clause for the platform and copyright for the curriculum prevents the
most common licensing mistake in educational repositories: assuming one
license covers everything. [standard] Any repository mixing code, data, and
prose needs this split stated in one place.

[repo] Good pattern: reproducibility-first bug intake. Requiring a confirmed
reproduction before the issue exists filters out most noise at the door.
[standard] This is the same bar Collestro review applies to bug findings: a
bug report without a reproduction path is a hypothesis, not a finding.

[repo] Good pattern: new-contribution onboarding. The first-timers-only
badge, the forum-first flow, and the dedicated contribute site route
newcomers into successively harder contribution types.
[standard] Graded onboarding keeps the easy issues from being consumed by
experts and the hard ones from being flooded by novices.

[standard] Good pattern: staged gates with honest revocation. Quizzes before
projects, projects before exams, and revocation for plagiarism: the
credential is worth having because the gates are real and enforced. Skills,
certifications, and review approvals all share this property: the gate is
only as credible as the enforcement behind it.

[standard] Bad pattern to avoid: routing all governance to an external site
without mirroring essentials in-repo. The README's thin in-repo governance is
efficient for the project, but any consumer must chase contribute.freecodecamp.org
for the actual rules; a repository that stands alone ages better.

### 11.4 Laws and principles it embodies

- **Verification before credential.** [repo] The exam-after-projects structure
  and the plagiarism-revocation policy tie the credential to demonstrated
  work. Collestro's parallel is that a gate that cannot fail is not a gate;
  certification without revocation is decoration.
- **Reproduction before report.** [repo] The bug-intake flow demands evidence
  before entry into the tracked queue, the same evidence-first posture as the
  debug skill's routing rule: do not start with a redesign, start with the
  failure.
- **License boundaries are product boundaries.** [repo] The curriculum's
  copyright status defines what can be redistributed. [standard] For skills,
  the analogous boundary is between reading material (cite it) and embedded
  material (check its license first, as gptnius does in section 5).

### 11.5 How to apply it in a Collestro task

- Reach for it as a model when Collestro needs to structure learning or
  onboarding paths: modules, ordered checks, projects, and a final gate map
  cleanly onto skill checklists and quality gates.
- Reach for its bug-intake rules when tightening a Collestro review or debug
  workflow: reproduction first, evidence attached, then the issue exists.
- Reach for the split-license pattern when a Collestro artifact mixes code,
  checklists, and prose: state which license covers which directory.
- Do not copy curriculum content into redistributable Collestro files.
  [repo] The curriculum is copyright freeCodeCamp.org; only the software is
  BSD-3-Clause.
- Do not cite user counts or job-placement claims as independent evidence;
  [repo] they are the project's own statements about its community.

### 11.6 Verification and common mistakes

- Verified in this pass: the README in full, including certifications,
  licensing split, contribution and security flows, and community links.
- Not verified in this pass: the curriculum files themselves, the platform
  code, the contribute site's current rules, and the actual exam structure.
- Common mistake: assuming the whole repository is open-licensed. The README
  draws the software/curriculum line explicitly; ignoring it risks
  redistribution violations.
- Common mistake: reading the certification list as permanent. It is a
  snapshot of a changing curriculum (several certifications were marked Beta
  at fetch time).
- [standard] Educational-repository READMEs skew marketing-first; when
  extracting facts for research, separate the claims about the community
  (which are unverifiable here) from the claims about the repository's own
  structure (which are checkable).

## 12. google/eng-practices

**Status: verified.** The repository README and the code review documents
(`review/index.md`, `review/reviewer/index.md` structure, `reviewer/looking-for.md`,
`reviewer/standard.md`, `reviewer/navigate.md`, `reviewer/comments.md`,
`reviewer/pushback.md`, `reviewer/speed.md`, and the developer-side documents
`small-cls.md`, `cl-descriptions.md`, `handling-comments.md`) were observed in a
shallow clone in this pass. The files quoted below were read; the remainder were
noted from the tree listing.

URL: https://github.com/google/eng-practices

### 12.1 What it is

[repo] Google's Engineering Practices documentation, published so that open
source projects and other organizations can benefit from practices Google
developed over time. The README states the repository currently contains one
thing: Google's Code Review Guidelines, which are two separate document sets -
the Code Reviewer's Guide and the CL Author's Guide.

[repo] The README defines the terminology up front because Google-internal
words appear throughout: a CL (changelist) is one self-contained change
submitted to version control or undergoing review, which other organizations
call a change, patch, or pull request; LGTM means "Looks Good to Me", the
reviewer's approval. The documents are licensed CC-By 3.0.

[repo] The review index frames the whole system: code review is a process
where someone other than the author examines code, and at Google it is the
mechanism for maintaining the quality of code and products; these documents
are the canonical description of the process and policies.

### 12.2 What it enforces or collects

[repo] What reviewers look for, from the review index: design (is the code
well designed and appropriate for the system), functionality (does it behave
as intended, and is that good for users), complexity (could it be simpler;
would another developer understand it), tests (correct, well-designed
automated tests), naming, comments, style (per the linked style guides), and
documentation (was relevant documentation updated).

[repo] Reviewer selection: find the best reviewer you can who can respond in a
reasonable time; usually the code's owner; if the ideal reviewer is
unavailable, at least CC them; different people can review different parts.
Pair programming with a qualified reviewer counts as a review.

[repo] The Standard of Code Review is the governing document, and its core
rule is quoted in the guide: reviewers should favor approving a CL once it is
in a state where it definitely improves the overall code health of the system
being worked on, even if the CL is not perfect. The document explains the
trade-off: developers must be able to make progress, but each CL must not
decrease code health, because codebases degrade through small decreases over
time. It states there is no such thing as perfect code, only better code, and
that the reviewer should seek continuous improvement rather than perfection,
with the explicit exception that a reviewer can deny a feature they do not
want in their system.

[repo] Small CLs are enforced by argument, not by rule: small, simple changes
are faster to review, get higher-quality feedback, are easier to merge and
roll back, and reduce the chance a reviewer's attention degrades across a
long diff. The guide's practical rules include: when in doubt, write CLs
smaller than you think you need; reviewers rarely complain about CLs that are
too small; a CL should not be so small that its implications are hard to
understand; if a change cannot be small, ask the reviewer early. The
developer-side documents add guides for writing CL descriptions and for
handling reviewer comments, and the reviewer-side set covers navigating a CL,
speed of review, writing comments, handling pushback, and emergencies.

### 12.3 Patterns worth copying

[repo] Good pattern: a written standard of review that states its own trade-off.
Most review rubrics list what to check; this one also states the decision rule
for approving (definite improvement beats perfection) and why. [standard] A
rubric without a decision rule produces reviewers who block on nitpicks or
rubber-stamp; the decision rule is the part that actually calibrates severity,
and it maps directly onto BLOCK/WARN/NOTE severities in Collestro review.

[repo] Good pattern: eight review dimensions, all observable from the change
itself. Design, functionality, complexity, tests, naming, comments, style,
documentation is a checklist a reviewer can run against any diff without
context beyond the change. [standard] Checklists that require private context
fail silently; this one does not.

[repo] Good pattern: the small-change doctrine with explicit boundaries. The
guides argue for smallness, then immediately bound it (not so small that
implications are unclear), then give the escape hatch (if it cannot be small,
say so early). [standard] Rules with stated boundaries age far better than
rules without; the boundary converts a slogan into a decision procedure.

[standard] Bad pattern to avoid: review as style enforcement. The documents
route style to style guides and tooling rather than reviewer attention; when a
human spends review capital on what a formatter could fix, the substantive
dimensions (design, complexity, tests) get the leftovers.

[standard] Bad pattern to avoid: approval without a health argument. "LGTM"
with no statement of what the change improves is the rubber-stamp failure mode
the standard document exists to prevent.

### 12.4 Laws and principles it embodies

- **Code health is a monotonic obligation.** [repo] The standard document's
  premise: every change should leave the codebase healthier, because decay is
  incremental and irreversible at scale. Collestro review's gate logic serves
  the same law: nothing merges that makes the system worse, even if it works.
- **Progress and quality are a trade-off to be balanced in the open.** [repo]
  The standard names both sides (developer progress, reviewer responsibility)
  and then resolves it with a rule. [standard] Unresolved trade-offs in a
  process document become tribal norms; resolved ones become policy.
- **Evidence over assertion in review.** [repo] Reviewers are told to verify
  functionality expectations, test quality, and edge cases by reading and
  (for UI changes) by seeing a demo, not by trusting the author's summary.
- **Review culture is teachable.** [repo] The existence of a reviewer's guide
  covering speed, tone, pushback, and emergencies treats review behavior as a
  skill with written craft, which is the same stance Collestro takes toward
  agent work: encode the craft, then route it.

### 12.5 How to apply it in a Collestro task

- Reach for the eight dimensions when building or calibrating a review
  checklist, including `collestro-review`'s finding categories; they cover
  nearly every finding type a code review produces.
- Reach for the standard-of-review rule when a Collestro review verdict is
  close: approve (or rate BLOCK versus WARN) based on whether the change
  definitely improves the system, not whether it could be better.
- Reach for the small-CL doctrine when sizing Collestro task slices: slices
  small enough to review well, bounded below by "implications must stay
  clear", with an explicit note when a slice cannot be small.
- Do not import the vocabulary without definition; if a Collestro file says
  "CL", define it on first use, as Google's README does.
- Do not treat Google's practice as automatically applicable. [repo] The
  documents describe Google's internal process; the transferable part is the
  reasoning, not the specifics of ownership files or internal tooling.

### 12.6 Verification and common mistakes

- Verified in this pass: the README, the review index, the reviewer standard
  and looking-for documents, and the small-CL document, read directly.
- Not verified in this pass: full text of the remaining reviewer documents
  (navigate, comments, pushback, speed, emergencies) and the developer
  documents beyond their existence and length; their titles were confirmed in
  the tree, their contents were not read line by line.
- Common mistake: quoting "reviewers should favor approving" without the
  second half ("even if the CL is not perfect") and without the exception
  (a reviewer can deny an unwanted feature). Quoted selectively, the rule
  becomes a rubber stamp; quoted fully, it is a calibration tool.
- Common mistake: treating the eight dimensions as an exhaustive gate. The
  documents present them as what reviews should look at, not as the whole of
  quality assurance.
- Common mistake: citing this repository for style rules. [repo] It points to
  google/styleguide for style; style content lives there (section 13), not
  here.

## 13. google/styleguide

**Status: verified.** README fetched and read in full in this pass. The
per-language guides themselves (cppguide.md, pyguide.md, and the rest) were
not fetched; the README's descriptions and links were.

URL: https://github.com/google/styleguide

### 13.1 What it is

[repo] The repository that publishes the style guidelines Google uses for
Google code. The README's thesis, stated in its first lines: every major
open-source project has its own style guide, a set of conventions (sometimes
arbitrary) about how to write code for that project, and it is much easier to
understand a large codebase when all the code in it is in a consistent style.

[repo] The README defines scope for the word "style" deliberately widely:
from "use camelCase for variable names" to "never use global variables" to
"never use exceptions". The repository then links guides for, as observed in
this pass: Angular, Common Lisp, C++, C#, Effective Dart, Go, Haskell,
HTML/CSS, JavaScript, Java, JSON, Kotlin, Markdown, Objective-C, Python, R,
Rust, Shell, Swift, TCL/TK, TypeScript, Verilog, Vim script, and XML document
format. Several guides are hosted elsewhere: Kotlin's guide lives at the
Android developer site, Dart's Effective Dart at dartlang.org, Swift's on a
separate site, and the Common Lisp guide links off to a community wiki page.

[repo] The README also collects editor and tool support: Eclipse and IntelliJ
configurations, google-java-format, an Emacs style file, a Vim file, and a
note that cpplint is no longer updated publicly and users should use the
community fork. A Source Code Management section recommends a well-known
essay on writing Git commit messages, applying its principles to any version
control system.

### 13.2 What it enforces or collects

[repo] The repository enforces an unusual rule for an open-source project:
external contributions are not accepted. The README states that, with few
exceptions, these guides are copies of Google's internal style guides;
changes are made to the internal guides first and eventually copied out;
pull requests are regularly closed without comment. Issues may be filed, and
those that raise questions, justify changes on technical merits, or point out
obvious mistakes may get engagement, but the project is explicitly optimizing
for Google's internal needs, and readers should check where each guide is
actually hosted before reporting against it.

[repo] What it collects is canonical style, with provenance attached: each
guide is either a copy of the internal guide or a pointer to where the
authoritative version lives. Licensing is stated precisely: the guides are
CC-By 3.0, and code samples are Apache 2.0.

[standard] The publication flow is the real lesson: internal first, public
second, with the public copy explicitly a copy. This makes the public guides
stable (they change only when the internal ones do) and makes ownership
unambiguous (Google decides; the public reads).

### 13.3 Patterns worth copying

[repo] Good pattern: one canonical source per convention, everything else a
pointer. The README links rather than restates where guides live elsewhere.
[standard] Duplicated style rules drift; a single pointer never does. This is
the same law as section 4's fork lesson and section 7's write-once
architecture, applied to prose conventions.

[repo] Good pattern: tooling alongside rules. Shipping formatter and editor
configurations next to the guide converts style from reviewer attention into
mechanical enforcement. [standard] The best style rule is one no reviewer ever
has to mention; a style guide without tooling is an opinion, with tooling it
is a gate.

[standard] Good pattern: declaring conventions as sometimes arbitrary. The
README's honesty that some rules exist for consistency alone is disarming and
useful: it tells readers which debates are worth having (correctness,
readability) and which are not (pick one and move on). Collestro review can
adopt the same honesty: some findings are about real defects, some are about
consistency, and they should not be argued the same way.

[standard] Bad pattern to avoid: silently forking a style guide. The README's
closed-contribution policy exists because forking produces divergent copies
that confuse readers about which rules bind. If a project needs different
rules, it should say so in its own guide and cite the base.

[standard] Bad pattern to avoid: style findings with severity they did not
earn. A missing period in a comment is not a BLOCK finding anywhere; routing
consistency findings to tooling and reserving human review for substance is
the whole point of the tooling configs this repo ships.

### 13.4 Laws and principles it embodies

- **Consistency is a comprehension tool.** [repo] The stated reason for style
  guides is reading speed across a large codebase, not aesthetics. Collestro's
  skill structure (same file names, same section shapes across eleven skills)
  serves the same reader.
- **Convention authority must be explicit.** [repo] The internal-first flow
  and the closed-contribution policy make ownership unambiguous.
  [standard] Any citation of a style rule should be able to answer "says who";
  this repository makes that answer trivial for Google code and impossible to
  fake for everything else.
- **Mechanize what is mechanical.** [repo] Formatter configs, a Vim file, an
  Emacs file, and the cpplint fork note all push style out of human review.
  [standard] This maps to Collestro's gate design: a check that a script can
  run should not consume agent attention.
- **Scope honesty.** [repo] "Optimizing for Google's internal needs" is stated
  plainly, warning consumers that the guides are not designed to be universal.
  Section 16-style honesty in any published artifact raises its trust.

### 13.5 How to apply it in a Collestro task

- Reach for it when a task needs a baseline style reference for a language
  Google-originated (Go, Angular, Dart via Effective Dart, and so on), or as
  a known-good example of style guide structure when writing a project's own
  guide.
- Reach for the tooling-first principle when designing Collestro checklists:
  before adding a style checklist item, ask whether a formatter or linter
  should own it instead.
- Reach for the consistency-as-arbitrary framing when mediating review
  disputes: classify the finding (defect, readability, or pure consistency)
  and argue only the first two on merits.
- Do not impose Google's guides on unrelated projects. [repo] They are copies
  of Google's internal guides, optimized for Google's needs; a project should
  adopt its own conventions and cite these only as reference form.
- Do not send changes to this repository expecting acceptance; the README
  states the policy and it is the policy.

### 13.6 Verification and common mistakes

- Verified in this pass: the README's full text, the guide list, the hosting
  split (in-repo versus external), the tooling section, the contribution and
  licensing policies.
- Not verified in this pass: any individual language guide's contents; the
  currency of every external link (several guides are hosted off-repo by
  design).
- Common mistake: citing "Google's style guide" as one document. It is
  roughly two dozen guides with different owners, locations, and update
  cadences; a citation should name the language guide.
- Common mistake: assuming the in-repo copies are current with internal ones.
  [repo] Changes land internally first and are copied out eventually; the
  public copy can lag.
- Common mistake: treating the closed-contribution policy as unusual or as a
  defect. It is the mechanism that keeps the public copies authoritative;
  consumer-side, it means fix issues locally, upstream only through issues.

## 14. What the skill-collection ecosystem teaches about SKILL.md design

The twelve repositories include four that package skills (anthropics/skills,
gptnius/skills-library, github/awesome-copilot, wshobson/agents), one that
judges them (VoltAgent/awesome-agent-skills), and several that show what
happens to collections over time (the fork, the meta-list, the catalogs).
Their points of agreement are more instructive than any single repository,
because they converged on the same design conclusions from different
directions. This section compresses those conclusions and ties them to
Collestro's own skill set: the eleven SKILL.md files `collestro-plan`,
`collestro-design`, `collestro-build`, `collestro-web`, `collestro-android`,
`collestro-ai`, `collestro-debug`, `collestro-secure`, `collestro-ship`,
`collestro-review`, and the meta-skill `collestro-skills` itself.

### 14.1 The description is the routing surface

Every source in this file converges on one claim: the frontmatter description
is the part of a skill that decides whether the skill is used.

- [repo] anthropics/skills requires the description to be "a complete
  description of what the skill does and when to use it", and its skill-creator
  ships a script specifically to optimize description triggering.
- [repo] VoltAgent's criteria table demands third person, what-and-when, and
  matchable keywords ("PostgreSQL migration", not "database stuff").
- [repo] awesome-copilot's quality guidelines demand specificity and its
  reject list bans content that adds no meaningful uplift over the model.
- [repo] wshobson/agents generates per-harness artifacts from one Markdown
  source, which only works if the description carries the meaning everywhere,
  since every adapter reads the same frontmatter.

[standard] A description has two audiences: the routing logic at selection
time, which matches keywords against a task, and the human auditor at review
time, who checks the description against the body. Writing for only one
audience produces the two classic failures: grabby descriptions that over-fire
(written for the router, unchecked by anyone) and dead skills that never fire
(accurate bodies with vague frontmatter nobody bothered to match).

[standard] The composite anatomy that survives all four sources: verb-first
statement of capability; explicit trigger situations; concrete nouns the
router can match (framework, protocol, tool names); and, where over-triggering
is a real risk, a stated scope boundary of what the skill is not for.

```text
Good (composite, in the style the sources teach):
  review-py-services: Review Python service code for concurrency,
  error-handling, and API-boundary defects. Use when asked to review,
  audit, or gate a FastAPI or Flask service, or before merging changes
  to request handlers. Not for frontend or data-science code.

Bad (fails every criterion):
  code-helper: Helps with code.
```

### 14.2 Trigger discipline: over-triggering and under-triggering

[standard] Four failure modes recur across the ecosystem, and each has a
countermeasure one of the repositories demonstrates:

- **Over-triggering.** A description broad enough to match plausible tasks
  ("helps with code", "improves quality") loads the skill into contexts where
  it changes nothing, taxing context and diluting user trust. Countermeasure:
  awesome-copilot's "no meaningful uplift" reject rule, applied to
  descriptions: if the skill would not change the outcome, the description
  should not match the input.
- **Under-triggering.** A description so precise it matches nothing ("fixes
  the 2024 auth refactor's token cache race") never fires, and the capability
  silently disappears. Countermeasure: skill-creator's eval loop - fixed test
  prompts run with and without the skill measure whether it fires and whether
  firing helps.
- **Drift.** The body changes and the description does not, or vice versa;
  the mismatch is invisible until a routing eval fails. Countermeasures: the
  regen-and-validate CI that awesome-copilot and wshobson/agents run at build
  time, and Collestro's habit of dating every research claim.
- **Collisions.** Two skills whose descriptions match the same input; the
  router picks arbitrarily or fires both. Countermeasures: distinct keywords
  per skill, and an explicit precedence order - Collestro's `routing.md`
  decision order is exactly this, and its mixed-task phase model
  (one primary skill per phase) resolves the rest.

[standard] The eval question for any description is symmetric: for a fixed
corpus of tasks, does this skill fire exactly on the tasks it helps, and not
fire elsewhere? Over-triggering and under-triggering are the two sides of the
same measurement, which is why skill-creator benchmarks both the with-skill
and baseline runs instead of trusting either intuition.

### 14.3 Body budgets and progressive disclosure

The ecosystem has converged on numeric budgets, which is itself worth noting:
principles without numbers do not lint.

- [repo] VoltAgent: top-level metadata under roughly 100 tokens; skill body
  below 500 lines; load large docs and schemas on demand, not inline.
- [repo] wshobson/agents: the Codex route splits oversized skill bodies into
  reference files to fit an 8 KB budget - a harness-imposed limit that forced
  the same structure.
- [repo] anthropics/skills: progressive disclosure taught explicitly in
  skill-creator, with references and scripts in subfolders rather than inline.

[standard] The rationale is arithmetic, not aesthetics: every activated skill
loads its metadata into context for every session, and its body on
activation. A catalog of many cheap skills beats a catalog of few expensive
ones only while activation stays cheap. Once bodies bloat, users either pay
the tax on every task or stop activating skills at all, and both outcomes
destroy the catalog's value.

[standard] The structural pattern that follows: SKILL.md as an index plus
workflow, with detail in sibling files (references, checklists, examples,
scripts) loaded on demand. Collestro already uses this shape - each skill is
a thin SKILL.md over subfolders - and the budget numbers above are the
useful lint: if a Collestro SKILL.md body approaches a few hundred lines,
detail belongs in a subfolder file.

### 14.4 Catalog versus activation

[repo] gptnius/skills-library draws the cleanest public line between the two
layers: a categorized library (the source of truth, organized for browsing)
and a flat activation set (what the runtime actually loads, kept deliberately
small because every activated description taxes every session), with
per-project activation for situational needs and a documented restart caveat.

[standard] The same split exists in Collestro at a smaller scale: the eleven
skills exist all the time (the catalog), while `routing.md` decides which
three to five are actually in play for a task (the activation), and the
routing file's refusal rule - do not activate every skill because the task
feels important - is the task-scope version of the library's small
always-on set.

[repo] sindresorhus/awesome contributes the catalog-side rule: curation is
subtraction. A catalog that only grows becomes an unusable index; entries
need stated reasons, and scope statements plus cross-links keep every input
with exactly one obvious home.

### 14.5 Provenance and trust

[repo] The collections that expect to be trusted write their trust model
down: gptnius records per-skill SOURCE.md, regenerates ATTRIBUTION.md on
build, quarantines every executable, and documents negative results;
VoltAgent states it does not audit or endorse; awesome-copilot says to
inspect third-party agents before installing and routes external plugins
through a review workflow; wshobson/agents discloses its paid layer and its
maintainer's relationship to it; google/styleguide states its guides are
internal copies optimized for internal needs.

[standard] The pattern for Collestro: a skill citation is only as strong as
its provenance record. Lists and catalogs are indexes, not audits; any skill
Collestro actually invokes passes its own inspection (license, contents,
scripts, author), and any research file that cites a repository records the
date and the depth of what was read. The fork in section 4 is the standing
counterexample: same content, different trust, discoverable only by checking.

### 14.6 Evidence and validation

[repo] The ecosystem separates validation into tiers and labels what each
proves: structural checks (frontmatter parses, layout correct - awesome-copilot
and wshobson run these in CI), static skill checks without model calls
(wshobson's plugin-eval), model-based judging labeled experimental and not
validated against human labels (wshobson, explicitly disclaimed), measured
workflows on fixed test cases with confidence intervals (wshobson's Verified),
and with-skill versus baseline eval loops with graded runs and blind
comparison (anthropics skill-creator).

[standard] The lesson transfers directly to Collestro: run the cheap checks
always, the expensive ones deliberately, and never present the cheap tier as
if it were the expensive one. A SKILL.md that parses is not a skill that
works; a skill that works on one prompt is not a skill that works on a
corpus; a judge's score is not a human outcome. Each claim in a Collestro
deliverable should be traceable to the tier that could actually support it.

### 14.7 Applying the lessons to Collestro's eleven skills

The eleven skills, with the trigger anchor each description should own
(anchor nouns are the matchable surface the ecosystem's criteria demand):

| Skill | Trigger anchor | Notes from the ecosystem lessons |
| --- | --- | --- |
| collestro-plan | plan, feature, refactor, architecture, ambiguous task | Routing says ambiguous tasks land here first; description should claim ambiguity explicitly. |
| collestro-design | visual, interaction, UI, UX, screen | Scope boundary: not for backend-only work; pairs with collestro-web. |
| collestro-build | implement, feature code, tests, data layer | The generic implementation skill; its description must not out-compete the specific ones (web, android). |
| collestro-web | web frontend, backend framework, API | File-pattern-like anchor: named frameworks beat "web". |
| collestro-android | Android, Compose, Gradle, APK | Narrow by platform nouns; collisions with collestro-build resolve by platform. |
| collestro-ai | AI feature, RAG, agent, prompt, LLM | Must not match deterministic algorithm work (routing's explicit refusal). |
| collestro-debug | bug, regression, intermittent failure | Highest-precedence route; description should claim that precedence honestly. |
| collestro-secure | security, auth, secrets, user input, privacy | Always additive for input-touching work; description should invite co-activation. |
| collestro-ship | release, deploy, rollback, incident | Gated on verification; description should not attract pre-verification work. |
| collestro-review | review, audit, critique | Distinct from debug: review examines existing code; collision resolved by routing rule 2. |
| collestro-skills | meta: routing, skill authoring, gates | The meta-skill's description is the routing table's front door; it should match questions about the skill system itself. |

Concrete actions this section supports, all consistent with the sources:

1. Lint all eleven descriptions against the four VoltAgent rows (third
   person, what-and-when, concrete keywords, no absolute paths) plus the
   scoped-tools rule.
2. Run trigger evals, in the skill-creator style, for the collision-prone
   pairs: debug versus build, review versus secure, build versus web/android.
   Fixed prompt corpus, with-skill versus baseline, graded results.
3. Check every SKILL.md body against the budget guidance in 14.3; move detail
   into subfolders where bodies run long.
4. Keep the routing table as the only precedence authority (14.2 collisions);
   skill descriptions should claim anchors, never precedence.
5. Date and provenance-tag any external skill adopted into Collestro
   examples, following the gptnius model (14.5).

## 15. Status table

| Repository | URL | Status on 2026-12-07 |
| --- | --- | --- |
| anthropics/skills | https://github.com/anthropics/skills | verified (README, template, spec pointer; shallow clone inspected) |
| VoltAgent/awesome-agent-skills | https://github.com/VoltAgent/awesome-agent-skills | verified (README read end to end) |
| whatif-dev/skills-awesome-agent-skills | https://github.com/whatif-dev/skills-awesome-agent-skills | verified (README plus fork metadata) |
| gptnius/skills-library | https://github.com/gptnius/skills-library | verified (README read in full; supporting files not fetched) |
| github/awesome-copilot | https://github.com/github/awesome-copilot | verified (README, CONTRIBUTING.md, AGENTS.md) |
| wshobson/agents | https://github.com/wshobson/agents | verified (README in full; sub-documents not fetched) |
| codecrafters-io/build-your-own-x | https://github.com/codecrafters-io/build-your-own-x | verified (README structure and key sections) |
| sindresorhus/awesome | https://github.com/sindresorhus/awesome | verified (readme.md, awesome.md, contributing.md, create-list.md) |
| public-apis/public-apis | https://github.com/public-apis/public-apis | verified-partial (structure and sections inspected; full index not read) |
| freeCodeCamp/freeCodeCamp | https://github.com/freeCodeCamp/freeCodeCamp | verified (README in full; codebase not inspected) |
| google/eng-practices | https://github.com/google/eng-practices | verified (README and core review docs read from clone) |
| google/styleguide | https://github.com/google/styleguide | verified (README in full; language guides not fetched) |

None of the twelve repositories was unavailable. Every section in this file
therefore carries fetched facts, at the depth noted above.

## 16. What was not verified

- Star, fork, and issue counts for most repositories. GitHub REST metadata was
  rate-limited partway through this pass; only whatif-dev's fork metadata was
  captured. Counts change constantly and this file does not depend on them.
- The contents of any linked third-party skill, tutorial, or API listed by
  the collection repositories (VoltAgent entries, awesome-copilot entries,
  build-your-own-x tutorials, public-apis entries). Collections are indexes;
  nothing listed inside them was audited for this file.
- The supporting files of gptnius/skills-library (INDEX.md, WORKFLOW.md,
  manifest.json, scripts, ATTRIBUTION.md) and its build reproducibility; the
  README's claims about them are recorded as claims.
- wshobson/agents sub-documents (docs/harnesses.md, docs/authoring.md, the
  adapter code, Verified scorecards) and the currentness of its component
  counts.
- The per-language guides in google/styleguide (cppguide.md, pyguide.md, and
  the rest), and the currency of the externally hosted guides.
- The remaining eng-practices documents beyond those read (the full text of
  navigate, comments, pushback, speed, emergencies, and the developer-side
  guides beyond their structure).
- Whether the VoltAgent quality numbers (roughly 100 tokens of metadata, 500
  lines of body) are validated anywhere or are convention only; no source in
  this pass justified them beyond the table itself.
- Whether the whatif-dev fork tracks upstream at all after its fork point;
  only the README diff and the API fork flag were observed.
- Any behavioral claim about any skill: nothing was installed, run, or
  evaluated in this pass. Every capability statement in this file is
  descriptive of repository text, not of runtime behavior.
- The agentskills.io specification itself, which anthropics/skills points to
  as the current home of the format definition; it was out of scope for this
  file and should be fetched before any format-defining citation.

Closing note. This file is research. Its facts were true as fetched on
2026-12-07; its `[standard]` passages are craft judgment, not measurement;
and its proposals (section 14.7) are unimplemented. The next pass should
re-fetch anything it cites, prefer upstream over forks, and update the status
table rather than trusting it.
