# Collestro Skills — Maintenance Audit (v2.0.0)

Date: 2026-12-05 · Auditor: maintainership pass · Method: every file read in full; every finding below quotes the file and line. No claim in this document is unbacked.

## 1. File inventory

| File | Lines | Role |
|---|---:|---|
| `manifest.json` | 12 | Plugin manifest (v2.0.0, MIT claimed in skills but **no LICENSE file in the archive**) |
| `skills/collestro-skills.md` | 179 | Meta/router skill: method, routing, non-negotiables, gates, composition |
| `skills/collestro-plan.md` | 96 | Planning, architecture, decomposition, decision records |
| `skills/collestro-build.md` | 94 | Implementation, TDD, verification, honest reporting |
| `skills/collestro-debug.md` | 86 | Investigation: reproduce → evidence → hypotheses → root cause |
| `skills/collestro-review.md` | 92 | PR review, audit, security/perf/a11y passes |
| `skills/collestro-design.md` | 285 | UI/UX protocol (14 sections), anti-default fingerprint, craft layer |
| `skills/collestro-secure.md` | 158 | Security Gate S1–S7 + S8 report |
| `skills/collestro-ship.md` | 91 | Release, CI/CD, monitoring, rollback, incident, postmortem |
| `skills/collestro-web.md` | 91 | React/Next.js/TS frontend |
| `skills/collestro-ai.md` | 92 | AI features, RAG, agents, evals, cost |
| `skills/collestro-android.md` | 96 | Kotlin/Compose Android |
| `skills/collestro-skills/routing.md` | 43 | Detail file: decision order, mixed tasks, stopping rules |
| `skills/collestro-skills/quality-gates.md` | 69 | Detail file: printable gate checklists |
| `icons/*`, `favicon.svg` | — | 3 PNG + 1 SVG |

Totals: 13 Markdown files, **1,484 lines**. All files are within the 500-line limit; design (285) is the largest. No README, LICENSE, CHANGELOG, CI, or validator exists in the archive.

## 2. Per-skill assessment

Scores: trigger clarity 1 (vague) – 5 (pushy and specific). "Overlap" names the rules another skill also states.

| Skill | Trigger | Overlap with other skills | Vague / unverifiable rules | Missing failure modes | Misread risks |
|---|---|---|---|---|---|
| **collestro-skills** (meta) | **3** — description triggers on "planning, building, reviewing, debugging, designing, securing, or shipping", i.e. everything; it competes with every domain skill's own trigger and gives no rule for when the meta skill vs the domain skill leads | Routing table (lines 43–55) duplicated as "Quick reference" (163–173) and again in `routing.md`; Gate 5 duplicates `secure` S1–S7; non-negotiables overlap build/review standards | "three to five skills is usually enough" (41) — arbitrary; agent cannot check it | None stated for *the router itself* (e.g. wrong skill picked, two skills contradict) | "Detail files" (175–179) names `routing.md` without its path (`skills/collestro-skills/`); agent may look in `skills/` |
| **plan** | 4 | "Two options" + "smallest sufficient" duplicated from meta Choose step; "record the decision" ×3 in same file | "Each slice should fit in one to two days" (61) — agents do not work in days; needs an agent-scale unit (one PR/session) | No guidance when *no test infra exists* to define verification; no API-design depth (versioning, pagination, error contracts) | "Run the test suite and record the baseline" (53) assumed to exist |
| **build** | 4 | Red-green-refactor duplicated in web/android testing guidance; "no dead code" also in meta Gate 3; "preserve input" also meta #6 and design §5 | "Run the relevant tests and lint" — no instruction for a repo with **no test runner** | No guidance for generated code with failing CI, or for docs-only/data-only changes | "Write the smallest failing test" (24) — agent without a test framework may invent a framework mid-task |
| **debug** | **5** | "Regression test" duplicated in build | "Rank at least three plausible causes" (26) — forces exactly three; invites two filler hypotheses when only one or two are genuinely plausible | No recipes for concrete bug classes (flaky test, memory leak, race, slow query) — workflow is abstract | None |
| **review** | 4 | Security pass duplicates secure S1–S3 in prose | "Do not activate for generated, locked, or explicitly excluded code" (18) — "locked" and "excluded" are undefined; "Keep pull requests small" (38) — no number | **No output contract**: severity vocabulary BLOCK/WARN/NOTE exists only in `secure`; review says "separate blocking issues from suggestions" but no format | An agent may produce a chatty paragraph review with no machine-checkable finding list |
| **design** | **5** — best description in the pack (lists exact activation phrases: "make it beautiful / professional / premium / better / not AI-looking") | Forms guidance duplicates secure S4; states model duplicates build; a11y floor overlaps web | "Squint test passes" (218) — unverifiable without vision; §2 template ships **empty declarations** (`--bg:;`) with no "fill me" note; "remove one accessory" (255) | Two workflow definitions coexist: "Workflow" (24–26, 3 steps) vs §0 "Execution loop" (9 steps); stray double `---` (268–271) suggests an edit seam | "Claude artifact: no localStorage" (220) is platform-specific but sits in the universal audit checklist; heavy cross-references by section number (§9, §13, §14) are brittle — an agent that edits one section breaks the numbering |
| **secure** | **5** | Gate 5 in meta and quality-gates restate S1–S7 | "Dependencies: no abandoned or unpinned packages" (63) — "abandoned" undefined; no tool named | No worked threat-model example (STRIDE is one line, step 24); no frontend-specific checklist (CSP/SRI details are compressed to one line each) | **S8 report says `passed C1-C4` (127) but no section named C exists — the gate is S1–S7.** Any agent following the format literally emits a report referencing phantom sections, or invents its own |
| **ship** | 4 | Incident roles duplicated from debug "Blame" row; rollback line duplicated in debug references | "Keep the pipeline fast enough that developers do not bypass it" (49) — unverifiable; "Review alert quality regularly" (53) — no cadence | **No N/A path**: most agent sessions have no monitoring/alerting to confirm; agent will either claim "monitoring confirmed" (fabrication) or stall | Gate 6 checkboxes invite unbacked ticks (no pass/fail/N-A marking rule outside `secure`) |
| **web** | 4 | Testing + a11y + states duplicated from build/design; "Security Gate" line repeated verbatim in 9 skills' quality checks | "Performance is measured and within budget" (81) — no budget is defined anywhere | No concrete test-first patterns (what to test for a form, an API route, a data hook) | None |
| **ai** | 4 | "Security Gate" repeated; overlap with plan on bounding scope | "Use multiple graders where possible" (58) — undefined; "representative eval set" — no size guidance | No failure story for *cost* blowups mid-session; agent-context examples absent | None |
| **android** | 4 | Testing guidance duplicates build; "Security Gate" repeated | "Fix flaky tests immediately" (62) — not operational; "Performance was measured on a low-end device" (87) — agent usually cannot | None major; lifecycle/process-death coverage good | None |

## 3. The ten weakest instructions (quoted, with why they fail)

1. **`collestro-secure.md:127`** — `SECURITY: passed C1-C4 | exceptions: <none or list> | server must still: <validate, authorize, rate-limit>` — References sections `C1-C4` that **do not exist** anywhere in the pack (the gate is S1–S7 + S8). This is the pack's report format; agents copying it produce a report about phantom gates. Highest-severity defect found.
2. **`collestro-skills.md:3`** — description: `Use when planning, building, reviewing, debugging, designing, securing, or shipping software or interfaces.` — The meta skill triggers on literally every software task, with no rule for when it leads vs. when a domain skill leads. It dilutes every other skill's trigger instead of sharpening routing.
3. **`collestro-design.md:63-88`** — token template with empty declarations (`--bg:;`, `--accent:;`, `--font-display:;`) and no instruction that these are placeholders to fill. An agent under time pressure can ship literal `--bg:;` (invalid CSS) or, more commonly, fill them with the same defaults the anti-default fingerprint (§9.1–9.4) forbids.
4. **`collestro-ship.md:33`** — `No release without monitoring and rollback.` — No N/A semantics. In an agent session there is rarely a monitoring stack; the agent must either fabricate "monitoring confirmed" or stall. Needs: "if monitoring cannot exist here, state `N/A + why + the local equivalent you checked`".
5. **`collestro-review.md:30`** — `Leave comments. Separate blocking issues from suggestions. Be specific and kind.` — No output contract. The pack's own severity vocabulary (BLOCK/WARN/NOTE) lives in `secure` and is never referenced, so review output is not comparable across runs and not machine-checkable.
6. **`collestro-build.md:24`** — `Write the smallest failing test` — No path for a repo with no test runner (the most common solo-dev/agent reality). Agents invent ad-hoc assertion scripts or skip testing entirely and call it done.
7. **`collestro-debug.md:26`** — `Rank at least three plausible causes by likelihood.` — An arbitrary count produces filler ("maybe the network?") to hit three. Should reward genuinely distinct hypotheses and let the agent state when fewer exist.
8. **`collestro-skills.md:74` + `quality-gates.md`** — `A task is not done until the relevant gates pass. Skip a gate only with an explicit, recorded reason.` — Gates are checkbox lists with no pass/fail/N-A marking and no evidence requirement per line (only `secure` has that). Agents tick every box without evidence; the gate becomes theater — the exact "Test theater" failure the meta skill warns about.
9. **`collestro-plan.md:61`** — `Each slice should fit in one to two days.` — Calendar time is meaningless to a coding agent; the operational unit is a PR-sized, independently verifiable slice. Agents given this rule either ignore it or translate it wrongly.
10. **`collestro-design.md:218`** — `Squint test passes; one clear winner per screen.` — Requires vision the agent may not have, with no operational substitute (e.g. "if you cannot render, state the one element designed to dominate and why, and verify hierarchy structurally"). As written it invites an unbacked tick.

## 4. Rule duplication map (drift risk)

Same rule stated in N places — the failure mode is partial edits:

- **Security Gate S1–S7**: 3 copies (`secure` full; `collestro-skills.md` Gate 5; `quality-gates.md` Gate 5). Already drifting: the meta copy omits S6/S7 items.
- **Routing**: 3 copies (`collestro-skills.md` table; quick reference lines 163–173; `routing.md` decision order). The quick reference adds nothing the table lacks.
- **"Test behavior, not implementation"**: meta non-negotiable 4, build standards, web standards, review tests row.
- **"Handle loading/empty/error states"**: meta Gate 3, quality-gates Gate 3, build, design §5, web, android (networking).
- **"No secrets/dead code"**: meta Gate 3, quality-gates Gate 3, build, design audit.
- **"Preserve user input"**: meta non-negotiable 6, build standards, design §5.
- **"Honest reporting of what was not verified"**: build, design self-review §4, meta.
- **"The Security Gate in `collestro-secure` passed, or exceptions are stated"**: repeated verbatim in 9 skills' quality checks (acceptable as a pointer, but it is a pointer *plus* a full re-summary in two files).

Target after improvement: each rule lives in one owning skill; other files **link** to it (as `collestro-secure.md` already does for the gate).

## 5. Gaps versus real developer needs

| Need | Current coverage | Verdict |
|---|---|---|
| Debugging | Workflow is sound but abstract | **Thin** — no concrete playbooks (flaky tests, memory leaks, race conditions, slow queries) |
| Refactors | build + plan cover well | OK |
| API design | plan §Architecture mentions boundaries only | **Thin** — no versioning, pagination, error contracts, idempotency guidance |
| Testing | build says TDD; web/android repeat it | **Thin** — no test-first patterns per layer (UI, API, data) |
| Accessibility | design §7 strong | OK |
| Security | secure gate strong; STRIDE is 1 line | **Thin** — no worked threat-model example, no frontend checklist depth |
| Performance | scattered (web, android, design) | Partial — no measurement recipes |
| Migrations | one line in ship ("backward-compatible for one release") | **Thin** — no migration safety pattern |
| Docs | **none** | Gap — no guidance for README/API docs tasks |
| Code review | review good once output contract is fixed | OK after fix |
| Incident response | ship covers roles + postmortem | OK — could use a postmortem template |
| Data / SQL | **none** | Gap — no query investigation, schema change safety |
| DevOps | ship CI/CD partial | Partial |

Per the smallest-sufficient-change rule, these gaps are filled with **`references/` depth packs pointed to by the owning skill** (Phase 5), not new always-loaded skills — and only for the gaps the eval run confirms (confirmed by the baseline route-phase run).

## 6. What an agent could misread (summary of mechanical defects)

1. S8 `C1-C4` phantom reference (secure:127).
2. Empty token template presented without placeholder warning (design:63).
3. `routing.md` decision order numbering `1, 2, 2b, 3…` — an edit inserted a rule without renumbering; agents copying "step 3" get different steps.
4. "Detail files" listed without their directory (`skills/collestro-skills/`).
5. Design's two competing workflow definitions (3-step "Workflow" vs 9-step §0 loop).
6. Stray double `---` seam in design (268–271) — artifact of pasting.
7. Platform-specific rule ("Claude artifact: no localStorage") embedded in a universal checklist (design:220).

## 7. Verdict feeding Phase 2–4

- Routing/triggers: design, secure, debug are models; meta skill needs a meta-vs-domain rule; review needs concrete output vocabulary.
- The pack's biggest measurable risks: (a) the S8 format bug, (b) three-way gate duplication, (c) no N/A semantics in gates, (d) no output contracts for review/debug/plan beyond prose.
- Hypothesis for the baseline run: without fixes, `with-collestro` runs will fail assertions like "appends the SECURITY report in the stated format" (format is broken) and "marks gates pass/fail/N-A with evidence" (mechanism absent).
