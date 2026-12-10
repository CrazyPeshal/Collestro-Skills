# Information Architecture — Field Reference

Part of `collestro-design`. Structure, naming, navigation, and findability, based on the Rosenfeld / Morville tradition (*Information Architecture for the Web and Beyond*) and common IA research methods.

## Table of contents

1. [Definition and scope](#definition-and-scope)
2. [The four systems](#the-four-systems)
3. [The three circles](#the-three-circles)
4. [Organization schemes](#organization-schemes)
5. [Taxonomy design](#taxonomy-design)
6. [Navigation design](#navigation-design)
7. [Labeling](#labeling)
8. [Search](#search)
9. [Wayfinding](#wayfinding)
10. [Content modeling](#content-modeling)
11. [Progressive disclosure](#progressive-disclosure)
12. [Research methods](#research-methods)
13. [Worked example: help centre](#worked-example-help-centre)
14. [Anti-patterns](#anti-patterns)
15. [Review checklist](#review-checklist)

## Definition and scope

Information architecture (IA) is the practice of organising, structuring, and labelling content so people can find it and understand where they are. It covers structure (hierarchy and relationships), language (labels), navigation (paths), and search. It is distinct from visual design, though they interact.

## The four systems

Rosenfeld and Morville describe four interacting systems:

| System | Question it answers | Example |
|---|---|---|
| Organization | How is content grouped? | By task, topic, audience, or date |
| Labeling | What is each thing called? | "Billing" vs "Payments and invoices" |
| Navigation | How do users move? | Global nav, local nav, breadcrumbs, contextual links |
| Search | How do users query? | Search box, filters, suggestions, results |

## The three circles

IA design balances three inputs: **users** (needs, behaviour, vocabulary), **content** (volume, format, structure, governance), and **context** (business goals, politics, technology, culture). Neglecting one skews the result: a user-only view ignores maintainability; a content-only view yields structure no one understands.

## Organization schemes

**Exact schemes** (unambiguous): alphabetical, chronological, geographical.
**Ambiguous schemes** (need user research): topic, task, audience, metaphor, hybrid.

Guidance:
- Exact schemes suit lookup of known items (a directory, an archive).
- Ambiguous schemes suit browsing and exploration, and must be tested.
- Avoid mixing schemes inside one level; users cannot predict where an item lives.
- Organise by **task** for tools and support content; by **topic** for knowledge content; by **audience** only when audiences truly have different content (and allow cross-visibility).

**Structures.** Hierarchy (tree), sequential (steps), matrix (user chooses axes, e.g. filters), database-driven (facets), hypertextual (links).

## Taxonomy design

1. Gather content and user language (search logs, support tickets, interviews).
2. Define categories as mutually exclusive where possible, collectively exhaustive for the scope.
3. Favour **breadth over depth**: broad, shallow hierarchies typically outperform deep ones in findability studies, but too many top-level items hits the limits in Hick's law, so use meaningful grouping.
4. Keep categories at one level of abstraction (do not mix "Shoes" and "Winter").
5. Provide polyhierarchy (an item in two categories) sparingly, using tags or faceting instead of duplication.
6. Define governance: who adds categories, when they are merged or retired, how labels are reviewed.

**Facets.** Faceted classification (Ranganathan) lets users filter along independent attributes (colour, size, price). Use when items have several stable attributes and the catalogue is large.

## Navigation design

| Pattern | Use | Caveat |
|---|---|---|
| Global navigation | Persistent access to top-level areas | Keep to a number users can scan; do not overload with utilities |
| Local navigation | Within a section | Mark current location |
| Contextual links | Related content in-flow | Must be relevant and few |
| Breadcrumbs | Hierarchy location | Location-based, not history-based; useful for deep sites |
| Footer / utility | Legal, contact, secondary | Not a dumping ground |
| Hub and spoke | Mobile, task-based apps | Provide a clear way home |
| Tab bar (mobile) | 3–5 primary destinations | Use for destinations, not actions |
| Hamburger / drawer | Secondary destinations | Hides navigation and lowers discoverability, so avoid for primary on mobile |

Rules:
- The current location is always evident (state, heading, breadcrumb, title).
- Back works; shareable states live in the URL.
- Navigation is consistent across the product.
- Mega menus must be keyboard accessible and not open on hover alone.

## Labeling

- Use the user's words (from search queries, support tickets, card sorts), not internal names.
- One concept, one label, everywhere.
- Prefer specific labels ("Invoices") over vague ones ("Resources", "Solutions", "More").
- Test labels with first-click tests: would users go to this label for the task?
- Keep to plain language and sentence case; avoid jargon, puns, and branding as navigation labels.
- Localise intentionally; labels expand 30–40% in some languages.

## Search

- Provide search when the content set is large or users arrive with specific goals; do not rely on it to fix a poor structure.
- Search box visible, wide enough for typical queries, labelled for assistive tech.
- Support partial matches, typos, synonyms; review zero-result queries monthly.
- Results show enough context to choose (title, snippet, type, date), with filters for large sets.
- Best bets for the top queries.
- Provide "no results" recovery: suggestions, spelling help, contact.

## Wayfinding

Kevin Lynch's elements of a legible environment (paths, edges, districts, nodes, landmarks) transfer to digital spaces: users need to know where they are, where they can go, and how to return. Provide:
- Clear page titles and headings that match the label clicked.
- Highlight of current section.
- Orientation after search or deep link (breadcrumbs, related items).
- Landmarks: consistent header, footer, search.

## Content modeling

A content model defines types, attributes, and relationships independent of presentation.

Steps:
1. Inventory content and audit quality (redundant, outdated, trivial).
2. Define types (Article, Product, FAQ, Event) and the attributes each requires.
3. Define relationships (Article → Author, Product → Category).
4. Define rules (required fields, character limits, reuse).
5. Map types to templates and navigation.

Principles: separate content from presentation; reuse structured fields rather than free-form blobs; design for the editors who maintain it.

## Progressive disclosure

Show the most important or most frequently used content first and reveal the rest on demand (accordions, "Advanced" sections, drill-down, tooltips for supplementary help).

Guidelines:
- Reveal by user intent, not by arbitrary truncation.
- Keep the disclosure control visible and labelled; do not hide essential information.
- Limit to one or two levels of disclosure.
- Persist user choice where it saves effort.
- Do not hide required information or errors inside collapsed regions.

## Research methods

| Method | Purpose | Notes |
|---|---|---|
| Content inventory and audit | Know what exists | Quantitative and qualitative |
| Stakeholder interviews | Context and constraints | |
| User interviews, search-log analysis | Vocabulary and tasks | Search logs show real intent |
| Open card sort | Discover users' groupings | Typically 15+ participants for stable patterns (Nielsen suggests about 15) |
| Closed card sort | Validate categories | |
| Tree testing | Test findability of a proposed hierarchy without visual design | Report success rate, directness, time; compare with a baseline |
| First-click test | Test labels and entry points | First click strongly predicts task success |
| Usability testing | Test the whole experience | |

Analysis tips: look at agreement across participants (similarity matrix, dendrogram), not only the average structure; treat strongly disagreed items as candidates for cross-links.

## Worked example: help centre

**Problem.** Users contact support for issues documented in the help centre.

**Evidence.** Search logs show top queries: "refund", "change email", "invoice", "cancel". The existing structure is by product team: "Platform", "Services", "Integrations".

**Process.**
1. Run an open card sort on 40 top articles with 20 participants.
2. Derive categories by task: "Account and login", "Billing and invoices", "Using the product", "Integrations".
3. Run a tree test with 8 tasks (e.g. "Find how to download an invoice").
4. Iterate labels where directness is below target.
5. Add best bets for the top five queries.

**Success measures.** Tree-test success rate, search-to-contact ratio, zero-result rate, support-ticket volume for documented topics.

## Anti-patterns

| Anti-pattern | Why it fails | Correction |
|---|---|---|
| Org-chart navigation | Users do not know the organisation | Organise by user tasks |
| Mystery-meat labels | Users cannot predict content | Use specific, tested labels |
| Deep, narrow hierarchies | Many clicks and wrong turns | Broaden with meaningful grouping |
| "Miscellaneous" categories | A dumping ground | Re-categorise or remove |
| Search as a fix for structure | Search needs good content and labels | Fix structure and metadata |
| Inconsistent navigation | Users relearn per page | Standardise patterns |
| No governance | Structure decays | Assign owners and review cycles |

## Review checklist

- [ ] The IA is based on user vocabulary and tasks, with evidence.
- [ ] One organisation scheme per level.
- [ ] Labels are specific, consistent, and tested with first-click.
- [ ] Current location is always evident; breadcrumbs for deep structures.
- [ ] Navigation is keyboard accessible and consistent.
- [ ] Search handles typos, synonyms, and zero results; logs are reviewed.
- [ ] Tree test success meets the target before visual design.
- [ ] Content model, ownership, and review cycle are documented.
