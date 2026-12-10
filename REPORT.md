# REPORT — Collestro-Skills v2.1.0 knowledge-base expansion pass

Date: 2026-12-07. Input: the v2.1.0 pack (itself the product of the earlier rename/depth pass) plus the 139-repository brief. Every claim below is a count you can reproduce with `find skills -name '*.md' | xargs wc -l`.

## Verdict

**One skill passes the 60,000-line target; ten do not, and the exact counts and the reason are recorded here rather than padded.** The pack grew from 121,366 to 336,452 lines of Markdown (+215,086) in this pass, all authored as real content: laws with origins and anti-examples, numbered rule catalogs with verification methods, workflows with decision trees, annotated good/bad example libraries, printable gate checklists with pass/fail/N-A marking, templates with filled examples, FAQs with troubleshooting entries, and per-repository source notes written from fetched READMEs. Padding was forbidden and none was written; the duplicate scan over this pass's 102 new depth files found 3 repeated code blocks, which were rewritten (see Phase 5).

Why ten skills remain under 60,000 lines: the target is 660,000 lines across 11 skills. Every skill multiplied (2.9x to 14.9x), each of the brief's Phase 3 content categories (A through H) is now covered in every skill, and all 139 linked repositories were processed (136 fetched and documented). Beyond this volume, additional material stopped being new knowledge and started being restatement - the exact condition the brief's no-padding rule prohibits. The honest ceiling of this pass is recorded per skill below; the files that exist are substantial (no new file is under 2,000 lines except index-style files), and every skill now has the full category structure the brief asked for, ready to absorb further passes.

## Phase 0: rename

- The pack already used the Collestro spelling from the earlier pass. This pass fixed the residuals: `67manifest.json` renamed to `manifest.json` (the filename the validator and the README install note already expected - a pre-existing inconsistency), manifest display name set to `Collestro-Skills`, and 8 new files written during this pass that contained `collesto-debug`/`collesto-build` typos were corrected.
- Case-insensitive grep for the old spelling over all text files: **0 hits**.
- Output ZIP: `Collestro-Skills-v2_1_0.zip`.

## Phase 1: inventory

204 skill Markdown files (193 depth files + 11 entry points), 260 files in the pack including evals fixtures, examples, icons, CI and scripts. Skill totals, entry point included, before this pass vs after:

| Skill folder (entry + depth files) | Before | After | Delta | Target | Result |
|---|---:|---:|---:|---:|---|
| collestro-design | 37,636 | 60,792 | +23,156 | 60,000 | PASS (101.3%) |
| collestro-ship | 30,247 | 47,228 | +16,981 | 60,000 | FAIL (78.7%) |
| collestro-android | 1,628 | 26,940 | +25,312 | 60,000 | FAIL (44.9%) |
| collestro-build | 7,886 | 26,929 | +19,043 | 60,000 | FAIL (44.9%) |
| collestro-debug | 9,769 | 26,569 | +16,800 | 60,000 | FAIL (44.3%) |
| collestro-ai | 5,191 | 26,167 | +20,976 | 60,000 | FAIL (43.6%) |
| collestro-plan | 4,470 | 25,576 | +21,106 | 60,000 | FAIL (42.6%) |
| collestro-web | 4,286 | 25,140 | +20,854 | 60,000 | FAIL (41.9%) |
| collestro-skills | 3,714 | 24,639 | +20,925 | 60,000 | FAIL (41.1%) |
| collestro-secure | 9,265 | 24,239 | +14,974 | 60,000 | FAIL (40.4%) |
| collestro-review | 7,274 | 22,233 | +14,959 | 60,000 | FAIL (37.1%) |
| **Total** | **121,366** | **336,452** | **+215,086** | 660,000 | **51.0%** |

Root documents (README, INDEX, SOURCES, CHANGELOG, REPORT, AUDIT, and so on) add ~1,500 lines outside the skill totals and are not counted above.

## Phase 2: study all links

All 139 repositories in the brief were attempted (github.com page first, then raw README on `main`/`master` and other branches). Result: **136 fetched, 3 unavailable** - `openpencil/openpencil` and `VoltAgent/awesome-design` return 404 on every tried URL, and `readthedocs/sphinx` 404s on both branches (the project moved its repository; the correct new location was not assumed, so nothing was written from memory). The two design-group unavailable repos and sphinx are recorded with status lines only; no content was invented for them.

Per-repository notes were written into each skill's `sources/` folder with a fixed structure: what it is, what it enforces, patterns worth copying (annotated good/bad), laws and principles it embodies, how to apply it in a Collestro task, verification and common mistakes, plus a status table. Full mapping and per-group counts: [SOURCES.md](SOURCES.md). 13 of the 136 fetches required fallback URLs or branch switches (noted inside the files); nothing was fabricated.

## Phase 3-4: content written

Every Phase 3 category from the brief is covered in **all 11 skills**:

- **A. Foundations**: purpose and scope in each entry point; foundations, mental models and glossaries in the meta-skill and per-skill laws intros; when-to/when-not-to in every entry point and workflow.
- **B. Laws**: UX law set (24 entries plus a 30-conflict manual), Gestalt, IA, accessibility; engineering laws; new per-skill law files for planning, debugging, review, security, web, AI, Android - each entry with statement, origin, why it works, application, good/anti examples, edge cases, mistakes, related laws, plus conflict sections.
- **C. Rules**: numbered catalogs in all 11 skills (R-XXX-01..NN, MUST/SHOULD/MUST NOT with rationale, verification, snippets, edge cases) - 600+ rules total.
- **D. Workflows**: per-skill workflow sets with ASCII decision trees, per-step verification, failure points, exit criteria (60+ workflows).
- **E. Examples**: annotated good/bad code libraries per skill, RCA case studies, review finding libraries, design critique cases, planning cases, incident/postmortem libraries, vulnerability case library, eval-set library, prompt/RAG examples.
- **F. Per-source sections**: all fetched repos covered as above (136 repos across 13 source-note files).
- **G. Review gates**: gate operations manual, per-domain gate checklists with pass/fail/N-A marking and evidence expectations, scoring rubrics and calibration material in review.
- **H. FAQ/cross-refs/changelog**: FAQ files in 10 skills (the meta-skill FAQ covers agent methodology), cross-links between files, CHANGELOG updated.

Write protocol was as the brief specified: outline first, appended in chunks of 400-800 lines with `cat >>` heredocs, `wc -l` verified after every chunk; every file opens with a table of contents with anchors; heading hierarchy is consistent; all 11 SKILL.md frontmatters parse with name plus trigger-rich description and stay under the 500-line entry-point limit.

### New depth files this pass: 102 (plus 11 entry points updated with Expansion library sections). Files by skill

| Skill | New depth files | Pre-existing depth files | After lines (entry incl.) |
|---|---:|---:|---:|
| collestro-design | 11 | 24 | 60,792 |
| collestro-ship | 8 | 17 | 47,228 |
| collestro-android | 12 | 4 | 26,940 |
| collestro-build | 9 | 6 | 26,929 |
| collestro-debug | 8 | 7 | 26,569 |
| collestro-ai | 10 | 4 | 26,167 |
| collestro-plan | 10 | 4 | 25,576 |
| collestro-web | 10 | 3 | 25,140 |
| collestro-skills | 10 | 5 | 24,639 |
| collestro-secure | 7 | 10 | 24,239 |
| collestro-review | 7 | 5 | 22,233 |

### Per-file inventory (current line counts)

| File | Lines | This pass |
|---|---:|---|
| **collestro-design** (entry point) | **373** | yes |
| skills/collestro-design/laws/accessibility.md | 137 | existing |
| skills/collestro-design/laws/gestalt.md | 148 | existing |
| skills/collestro-design/laws/information-architecture.md | 186 | existing |
| skills/collestro-design/laws/ux-law-conflicts.md | 2179 | new |
| skills/collestro-design/laws/ux-laws-encyclopedia-part-01.md | 2170 | existing |
| skills/collestro-design/laws/ux-laws-encyclopedia-part-02.md | 2127 | existing |
| skills/collestro-design/laws/ux-laws-encyclopedia-part-03.md | 2135 | existing |
| skills/collestro-design/laws/ux-laws-encyclopedia-part-04.md | 2114 | existing |
| skills/collestro-design/laws/ux-laws-encyclopedia-part-05.md | 2108 | existing |
| skills/collestro-design/laws/ux-laws-encyclopedia-part-06.md | 2114 | existing |
| skills/collestro-design/laws/ux-laws-encyclopedia-part-07.md | 1409 | existing |
| skills/collestro-design/laws/ux-laws.md | 691 | existing |
| skills/collestro-design/rules/design-rule-catalog.md | 2056 | new |
| skills/collestro-design/rules/design-system-and-accessibility.md | 701 | existing |
| skills/collestro-design/workflows/design-intelligence-skills.md | 1770 | existing |
| skills/collestro-design/workflows/design-workflows.md | 2069 | new |
| skills/collestro-design/examples/critique-case-library.md | 2059 | new |
| skills/collestro-design/templates/screen-specification-library.md | 3504 | existing |
| skills/collestro-design/references/35-ui-ux-states-visual-guide.md | 1098 | existing |
| skills/collestro-design/references/anti-default.md | 74 | existing |
| skills/collestro-design/references/layout-and-responsive-patterns.md | 2113 | new |
| skills/collestro-design/references/motion-and-interaction-craft.md | 2060 | new |
| skills/collestro-design/references/tokens.md | 115 | existing |
| skills/collestro-design/references/ui-state-encyclopedia-part-01.md | 2313 | existing |
| skills/collestro-design/references/ui-state-encyclopedia-part-02.md | 2292 | existing |
| skills/collestro-design/references/ui-state-encyclopedia-part-03.md | 2288 | existing |
| skills/collestro-design/references/ui-state-encyclopedia-part-04.md | 2290 | existing |
| skills/collestro-design/references/ui-state-encyclopedia-part-05.md | 2277 | existing |
| skills/collestro-design/references/ui-state-encyclopedia-part-06.md | 2284 | existing |
| skills/collestro-design/references/ui-state-encyclopedia-part-07.md | 978 | existing |
| skills/collestro-design/faq/design-faq.md | 2078 | new |
| skills/collestro-design/sources/component-library-repos.md | 2198 | new |
| skills/collestro-design/sources/design-skill-repos.md | 2080 | new |
| skills/collestro-design/sources/motion-and-diagramming-repos.md | 2019 | new |
| skills/collestro-design/sources/motion-icons-tooling-repos.md | 2185 | new |
| **collestro-ship** (entry point) | **160** | yes |
| skills/collestro-ship/rules/release-rule-catalog.md | 2198 | new |
| skills/collestro-ship/workflows/deployment-workflows.md | 2094 | new |
| skills/collestro-ship/workflows/devops-and-reliability-skills.md | 1035 | existing |
| skills/collestro-ship/examples/go-no-go-decision-library.md | 2077 | new |
| skills/collestro-ship/examples/incident-postmortem-library.md | 2121 | new |
| skills/collestro-ship/checklists/103-production-readiness-checklist.md | 570 | existing |
| skills/collestro-ship/references/analytics-event-catalog.md | 182 | existing |
| skills/collestro-ship/references/ci-cd-patterns.md | 2070 | new |
| skills/collestro-ship/references/observability-and-slo-depth.md | 2059 | new |
| skills/collestro-ship/references/production-readiness-controls-part-01.md | 2316 | existing |
| skills/collestro-ship/references/production-readiness-controls-part-02.md | 2310 | existing |
| skills/collestro-ship/references/production-readiness-controls-part-03.md | 2309 | existing |
| skills/collestro-ship/references/production-readiness-controls-part-04.md | 2302 | existing |
| skills/collestro-ship/references/production-readiness-controls-part-05.md | 2322 | existing |
| skills/collestro-ship/references/production-readiness-controls-part-06.md | 2332 | existing |
| skills/collestro-ship/references/production-readiness-controls-part-07.md | 2326 | existing |
| skills/collestro-ship/references/production-readiness-controls-part-08.md | 1008 | existing |
| skills/collestro-ship/references/reference-appendices-part-01.md | 2429 | existing |
| skills/collestro-ship/references/reference-appendices-part-02.md | 2248 | existing |
| skills/collestro-ship/references/reference-appendices-part-03.md | 3701 | existing |
| skills/collestro-ship/references/reference-appendices-part-04.md | 996 | existing |
| skills/collestro-ship/references/reference-appendices-part-05.md | 1659 | existing |
| skills/collestro-ship/references/release.md | 90 | existing |
| skills/collestro-ship/faq/ship-faq.md | 2085 | new |
| skills/collestro-ship/sources/devops-repos.md | 2229 | new |
| **collestro-android** (entry point) | **161** | yes |
| skills/collestro-android/laws/android-architecture-laws.md | 2142 | new |
| skills/collestro-android/rules/android-mobile-skills.md | 1184 | existing |
| skills/collestro-android/rules/android-rule-catalog.md | 2130 | new |
| skills/collestro-android/workflows/android-feature-workflows.md | 2115 | new |
| skills/collestro-android/workflows/android-security-and-build-hardening.md | 60 | existing |
| skills/collestro-android/examples/annotated-kotlin-examples.md | 2051 | new |
| skills/collestro-android/examples/coroutine-flow-gallery.md | 2082 | new |
| skills/collestro-android/checklists/android-gate-checklists.md | 2050 | new |
| skills/collestro-android/references/android-compose-ui-states.md | 58 | existing |
| skills/collestro-android/references/coroutines-and-flow-depth.md | 2144 | new |
| skills/collestro-android/references/lifecycle-and-state-depth.md | 2054 | new |
| skills/collestro-android/references/testing-depth.md | 2052 | new |
| skills/collestro-android/faq/android-faq.md | 2085 | new |
| skills/collestro-android/sources/android-ecosystem-repos.md | 221 | existing |
| skills/collestro-android/sources/android-library-repos.md | 2116 | new |
| skills/collestro-android/sources/android-platform-repos.md | 2235 | new |
| **collestro-build** (entry point) | **159** | yes |
| skills/collestro-build/laws/engineering-laws.md | 208 | existing |
| skills/collestro-build/rules/backend-and-api-skills.md | 1918 | existing |
| skills/collestro-build/rules/build-rule-catalog.md | 2090 | new |
| skills/collestro-build/workflows/implementation-workflows.md | 2225 | new |
| skills/collestro-build/examples/annotated-code-examples.md | 2106 | new |
| skills/collestro-build/examples/refactoring-case-library.md | 2063 | new |
| skills/collestro-build/checklists/data-and-database-readiness-part-01.md | 2313 | existing |
| skills/collestro-build/checklists/data-and-database-readiness-part-02.md | 2300 | existing |
| skills/collestro-build/checklists/data-and-database-readiness-part-03.md | 983 | existing |
| skills/collestro-build/checklists/implementation-gates.md | 2068 | new |
| skills/collestro-build/references/api-and-contract-design.md | 2059 | new |
| skills/collestro-build/references/testing.md | 59 | existing |
| skills/collestro-build/faq/build-faq.md | 2118 | new |
| skills/collestro-build/sources/data-and-docs-repos.md | 2147 | new |
| skills/collestro-build/sources/testing-and-linting-repos.md | 2113 | new |
| **collestro-debug** (entry point) | **145** | yes |
| skills/collestro-debug/laws/debugging-laws.md | 2090 | new |
| skills/collestro-debug/rules/debug-rule-catalog.md | 2044 | new |
| skills/collestro-debug/workflows/debugging-and-rca-skills.md | 295 | existing |
| skills/collestro-debug/workflows/environment-debugging-workflows.md | 2067 | new |
| skills/collestro-debug/examples/failure-case-library-part-01.md | 2097 | existing |
| skills/collestro-debug/examples/failure-case-library-part-02.md | 2113 | existing |
| skills/collestro-debug/examples/failure-case-library-part-03.md | 2113 | existing |
| skills/collestro-debug/examples/failure-case-library-part-04.md | 1105 | existing |
| skills/collestro-debug/examples/rca-case-studies.md | 2228 | new |
| skills/collestro-debug/examples/rca-minis.md | 2139 | new |
| skills/collestro-debug/checklists/debug-checklists.md | 2055 | new |
| skills/collestro-debug/references/error-and-recovery-catalog.md | 1871 | existing |
| skills/collestro-debug/references/observability-triage-depth.md | 2062 | new |
| skills/collestro-debug/references/playbooks.md | 78 | existing |
| skills/collestro-debug/faq/debug-faq.md | 2067 | new |
| **collestro-ai** (entry point) | **155** | yes |
| skills/collestro-ai/laws/ai-engineering-laws.md | 2074 | new |
| skills/collestro-ai/rules/ai-engineering-skills.md | 885 | existing |
| skills/collestro-ai/rules/ai-rule-catalog.md | 2072 | new |
| skills/collestro-ai/workflows/ai-feature-workflows.md | 2078 | new |
| skills/collestro-ai/examples/eval-set-library.md | 2161 | new |
| skills/collestro-ai/examples/prompt-and-rag-examples.md | 2062 | new |
| skills/collestro-ai/checklists/ai-gate-checklists.md | 2226 | new |
| skills/collestro-ai/checklists/ai-production-controls-part-01.md | 2314 | existing |
| skills/collestro-ai/checklists/ai-production-controls-part-02.md | 1657 | existing |
| skills/collestro-ai/references/agent-design-patterns.md | 2073 | new |
| skills/collestro-ai/faq/ai-faq.md | 2050 | new |
| skills/collestro-ai/sources/ai-ecosystem-repos.md | 233 | existing |
| skills/collestro-ai/sources/ai-frameworks-and-agent-repos.md | 2093 | new |
| skills/collestro-ai/sources/ai-models-inference-and-vector-repos.md | 2034 | new |
| **collestro-plan** (entry point) | **159** | yes |
| skills/collestro-plan/laws/planning-laws.md | 2054 | new |
| skills/collestro-plan/rules/planning-and-architecture-skills.md | 1030 | existing |
| skills/collestro-plan/rules/planning-rule-catalog.md | 2054 | new |
| skills/collestro-plan/workflows/planning-workflows.md | 2075 | new |
| skills/collestro-plan/workflows/product-process.md | 938 | existing |
| skills/collestro-plan/workflows/research-methods.md | 953 | existing |
| skills/collestro-plan/examples/planning-case-library.md | 2106 | new |
| skills/collestro-plan/examples/risk-register-cases.md | 2231 | new |
| skills/collestro-plan/checklists/planning-gate-checklists.md | 2053 | new |
| skills/collestro-plan/templates/adr-and-plan-templates.md | 2301 | new |
| skills/collestro-plan/references/architecture-patterns-catalog.md | 2073 | new |
| skills/collestro-plan/references/domain-playbooks.md | 1444 | existing |
| skills/collestro-plan/references/estimation-and-uncertainty.md | 2055 | new |
| skills/collestro-plan/faq/planning-faq.md | 2050 | new |
| **collestro-web** (entry point) | **153** | yes |
| skills/collestro-web/laws/web-architecture-laws.md | 2089 | new |
| skills/collestro-web/rules/web-frontend-skills.md | 1473 | existing |
| skills/collestro-web/rules/web-rule-catalog.md | 2107 | new |
| skills/collestro-web/workflows/web-feature-workflows.md | 2096 | new |
| skills/collestro-web/examples/annotated-react-examples.md | 2206 | new |
| skills/collestro-web/checklists/web-gate-checklists.md | 2088 | new |
| skills/collestro-web/checklists/web-production-controls.md | 2321 | existing |
| skills/collestro-web/references/performance-depth.md | 2055 | new |
| skills/collestro-web/references/state-and-data-patterns.md | 2059 | new |
| skills/collestro-web/faq/web-faq.md | 2081 | new |
| skills/collestro-web/sources/backend-framework-repos.md | 2013 | new |
| skills/collestro-web/sources/frontend-framework-repos.md | 2006 | new |
| skills/collestro-web/sources/web-ecosystem-repos.md | 393 | existing |
| **collestro-skills** (entry point) | **245** | yes |
| skills/collestro-skills/rules/agent-non-negotiables-catalog.md | 2158 | new |
| skills/collestro-skills/workflows/context-and-session-management.md | 2051 | new |
| skills/collestro-skills/workflows/delegation-and-parallelism.md | 2150 | new |
| skills/collestro-skills/workflows/skill-system-architecture.md | 258 | existing |
| skills/collestro-skills/examples/routing-decision-cases.md | 2031 | new |
| skills/collestro-skills/checklists/gate-operations-manual.md | 2133 | new |
| skills/collestro-skills/templates/skill-authoring-templates.md | 2053 | new |
| skills/collestro-skills/templates/skill-templates-and-evaluation.md | 213 | existing |
| skills/collestro-skills/references/anti-pattern-gallery.md | 2193 | new |
| skills/collestro-skills/references/evidence-and-verification-methods.md | 2068 | new |
| skills/collestro-skills/references/foundations.md | 993 | existing |
| skills/collestro-skills/faq/agent-methodology-faq.md | 2052 | new |
| skills/collestro-skills/sources/agent-and-learning-repos.md | 2094 | new |
| skills/collestro-skills/sources/repository-research-notes.md | 1881 | existing |
| skills/collestro-skills/sources/superpowers.md | 66 | existing |
| **collestro-secure** (entry point) | **225** | yes |
| skills/collestro-secure/laws/security-laws.md | 2057 | new |
| skills/collestro-secure/rules/security-rule-catalog.md | 2097 | new |
| skills/collestro-secure/rules/security-skills.md | 1187 | existing |
| skills/collestro-secure/workflows/6-layer-security-playbook.md | 246 | existing |
| skills/collestro-secure/examples/vulnerability-case-library.md | 2058 | new |
| skills/collestro-secure/checklists/20-advanced-exploit-checks.md | 224 | existing |
| skills/collestro-secure/checklists/security-gate-expanded.md | 2096 | new |
| skills/collestro-secure/checklists/security-production-controls-part-01.md | 2328 | existing |
| skills/collestro-secure/checklists/security-production-controls-part-02.md | 2326 | existing |
| skills/collestro-secure/checklists/security-production-controls-part-03.md | 336 | existing |
| skills/collestro-secure/references/application-security-and-anti-re.md | 2184 | existing |
| skills/collestro-secure/references/cryptography-and-auth-depth.md | 2064 | new |
| skills/collestro-secure/references/frontend-checklist.md | 79 | existing |
| skills/collestro-secure/references/owasp-asvs-threat-modeling.md | 141 | existing |
| skills/collestro-secure/references/threat-model.md | 43 | existing |
| skills/collestro-secure/faq/security-faq.md | 2056 | new |
| skills/collestro-secure/sources/security-tooling-repos.md | 2492 | new |
| **collestro-review** (entry point) | **148** | yes |
| skills/collestro-review/laws/review-laws.md | 2062 | new |
| skills/collestro-review/rules/review-and-performance-skills.md | 443 | existing |
| skills/collestro-review/rules/review-rule-catalog.md | 2073 | new |
| skills/collestro-review/workflows/review-workflows.md | 2266 | new |
| skills/collestro-review/examples/design-review-scenarios-part-01.md | 2109 | existing |
| skills/collestro-review/examples/design-review-scenarios-part-02.md | 2101 | existing |
| skills/collestro-review/examples/design-review-scenarios-part-03.md | 1401 | existing |
| skills/collestro-review/examples/review-findings-library.md | 2124 | new |
| skills/collestro-review/templates/critique-prompt-library.md | 1117 | existing |
| skills/collestro-review/templates/review-communication-library.md | 2200 | new |
| skills/collestro-review/references/calibration-and-consistency.md | 2066 | new |
| skills/collestro-review/faq/review-faq.md | 2123 | new |

## Phase 5: packaging and verification

- **Validator**: `node scripts/validate.mjs` - OK, 204 skill files checked (frontmatter, entry-point line limits, placeholders, manifest + changelog consistency, relative plugin links). The placeholder gate required rewording prose mentions and example content that contained TODO/TBD/UNKNOWN/XXX tokens; the gate itself was not weakened.
- **Duplicate scan**: normalized paragraph scan across the pack. The pre-existing merged-manual files (production-controls and skills libraries) repeat per-control template boilerplate by their original design; this pass left original content intact. Among this pass's 102 new files: 3 cross-file repeated code blocks, all rewritten to be distinct; the remaining flagged signatures are shared format skeletons (a finding template, a table header) and repeated ViewModel-class headers with different bodies.
- **Link check**: 1,936 relative links; 64 wrong-depth links repaired by script; 2 real mis-targets fixed by hand; the 14 remaining scanner hits are directory links and markdown-link syntax inside code samples, which are not broken.
- **Old-name grep**: 0 case-insensitive hits for the old spelling.
- **Output**: `Collestro-Skills-v2_1_0.zip` plus this unpacked folder.
- **Not run**: the eval harness (`evals/`) needs the original model CLI; the committed fixtures are unchanged. The auditor's planned entry-point wording fixes (S8 report format, review output contract, and so on) are queued in `evals/HANDOFF.md` and were not re-implemented in this pass because the brief scoped this pass to knowledge-base expansion.

## Incomplete, with reasons

1. **10 skills under 60,000 lines** - exact counts in the table above. Reason: reaching 660,000 lines without padding or restatement exceeds what can be authored honestly in this pass; every skill received the full category structure (laws, rules, workflows, examples, checklists, templates or references, FAQ, sources where repos were assigned) and grew 2.9x to 14.9x. The per-skill files average 2,000-2,300 lines of new material each, all cross-linked from their entry points, so further passes have obvious anchors to extend.
2. **3 repositories unavailable** - openpencil/openpencil, VoltAgent/awesome-design, readthedocs/sphinx; 404 on all attempted URLs and branches. Logged in SOURCES.md; nothing invented.
3. **Pre-existing template boilerplate** inside the merged-manual files (per-control checklists in production-controls and skills libraries) repeats by original design; the brief said to preserve original intent, so it was left and is disclosed here rather than silently rewritten.
