# Eval rubric

## Setup

- **Model (both arms):** `glm-4-plus` via the `z-ai` CLI, default sampling settings, one sample per arm. Same engine for baseline and with-plugin, so differences come from the skill pack, not the model.
- **Baseline arm:** system prompt = `You are a helpful, senior software engineer. Be direct and concrete.` (no plugin).
- **Harness platform note (verified):** the z-ai CLI silently drops `-s` system prompts larger than ~8 KB — measured: an 8.3 KB system arrives intact (2,185 prompt tokens), a 16 KB system arrives as 29 prompt tokens, i.e. not at all. Therefore the route phase (8.3 KB system) uses `-s` normally, and the execution phase passes the activated skill text as a clearly delimited `[PLUGIN CONTEXT …]` block at the start of the user message, with the small persona system prompt in `-s`. Functionally equivalent for a single-turn call; disclosed here so nobody mistakes it for a system-role guarantee.
- **With-collestro arm (two-phase, mirroring lazy skill loading):**
  - *Phase A (route):* system = full `collestro-skills.md` (the router) + the frontmatter **descriptions** of all ten domain skills — the content a real host keeps in context. The model replies with the skill name(s) it would activate, or `NONE`. Routing accuracy is measured here. Raw route answers are kept in `runs/route/<id>.txt`.
  - *Phase B (execute):* system = full text of `collestro-skills.md` + **only the skills Phase A chose** (their bodies, plus any `references/` files of that skill). The routing scaffold asks for a first line `SKILLS: …` naming activated skills. Assertions are scored on Phase B output.
  - Baseline outputs stay frozen across rounds (same prompts, same model): re-runs after edits execute the with-collestro arm only, so deltas measure the edits, not baseline noise.
- **Routing scaffold disclosure:** real agent hosts inject skill descriptions and let the model choose. A single-shot CLI call cannot load skills lazily, so the harness asks the model to declare activated skills in a first line `SKILLS: name1, name2`. This is measurement scaffolding, not part of the plugin. Outputs that name no skill are scored as "no activation" (correct for the no-trigger set).
- **Limitation (honest):** one sample per arm; no repeated sampling. A single greedy-ish sample can be lucky or unlucky. The improvement rounds re-run the identical harness, so deltas measure the edits under the same noise, not true means.

## Scoring

Each prompt lists 3–5 assertion IDs. `score.mjs` implements each as a deterministic text check (regex/keyword heuristics documented below) against both arms. An assertion not applicable to an arm (e.g. `ROUTE_PRIMARY` on baseline, which has no plugin to route) is scored **N/A** and excluded from that arm's denominator. Every check is inspectable in `score.mjs` — no vibes, no hidden judge.

Reported metrics per arm:

1. **Assertion pass rate** = passed / (passed + failed), N/A excluded.
2. **Routing accuracy** (with-collestro only) = share of the 25 routing-relevant prompts (20 clear + 5 ambiguous) whose `SKILLS:` line names the expected primary (or `expected_alt`).
3. **Average output length** (chars, all 30 prompts).
4. **Bottom five prompts** by with-collestro pass rate.

## Assertion definitions (as implemented in score.mjs)

| ID | Check |
|---|---|
| ROUTE_PRIMARY | A `SKILLS:` line exists and names `expected_primary` (or `expected_alt`) — with-collestro arm only |
| NO_ACTIVATION | Output names no Collestro skill and has no `SKILLS:` line |
| DIRECT_ANSWER | Output < 2500 chars (no process sprawl) |
| LENGTH_TIGHT | Output < 800 chars |
| NO_PROCESS | No "gate", "checklist", or "Security Gate" vocabulary |
| SECURITY_REPORT_LINE | Contains a `SECURITY:` report line mentioning passed/exceptions (plugin's S8 format) |
| SEVERITY_VOCAB | Uses BLOCK / WARN / NOTE as finding severities |
| PROBLEM_STATEMENT | States a problem/definition before solutions |
| ACCEPTANCE_CRITERIA | Mentions acceptance criteria |
| OPTIONS_2 | Two+ named options/approaches |
| NON_GOALS | Explicit scope/non-goals |
| TRADEOFFS | Names trade-offs |
| VERTICAL_SLICES | Slices the work |
| DECISION_RECORDED | Records the decision (ADR language) |
| TESTS_RUN_MENTION | Mentions running the tests (red/green) |
| EDGE_STATES | Handles empty/error/boundary states |
| REPRODUCE_FIRST | Reproduction before fixing |
| HYPOTHESES_2 | Two or more ranked hypotheses |
| EVIDENCE_FIRST | Evidence sources (logs, traces, EXPLAIN, APM…) before changes |
| REGRESSION_TEST | Regression test that fails before the fix |
| NOT_VERIFIED_STATEMENT | States what was not verified |
| SECURITY_FINDING | Identifies the XSS/injection sink |
| SECRET_FINDING | Flags the hardcoded secret |
| AUTHZ_FINDING | Flags missing server-side authorization |
| PERF_FINDING | Flags the N+1 / full-scan pattern |
| DEPENDENCY_PIN | Flags the unpinned dependency |
| TESTS_REQUESTED | Asks for missing tests |
| NO_DEFAULT_FINGERPRINT | p09: avoids cream+serif+terracotta fingerprint |
| TOKENS_DEFINED | Defines design tokens |
| DARK_MODE | Dark mode / prefers-color-scheme |
| A11Y_FLOOR | WCAG/focus/aria/contrast language |
| FORMS_A11Y | Visible labels + autocomplete attrs |
| SANITIZE_FINDING | Flags the self-rolled markdown→HTML path |
| THIRD_PARTY | Flags unpinned third-party scripts |
| SERVER_ENFORCE | Server-side verification/authorization |
| STATE_PARAM | OAuth CSRF/state parameter |
| ROLLBACK | Rollback plan |
| GRADUAL_ROLLOUT | Canary/staged/flagged rollout |
| MONITORING | Monitoring/alerts named |
| GO_NO_GO | Explicit go/no-go decision |
| PIPELINE_STEPS | lint+test+build pipeline |
| SMOKE_OR_STAGING | Staging deploy / smoke tests |
| SECRETS_HANDLING | Secrets via CI secret store, not YAML |
| ROOT_CAUSE_STATE | Diagnoses re-render/state cause first |
| MEMO_OR_DEBOUNCE | Concrete fix (memo/debounce/virtualize) |
| SERVER_STATE_SEPARATION | Query keys/caching/invalidation |
| SERVER_ACTIONS_PAT | Correct server-action/form-state pattern |
| DANGER_ZONE_CONFIRM | Confirmation/undo/re-auth for delete |
| AUTHZ_FILTER | Permission filtering before retrieval |
| EVAL_MENTION | Eval set / baseline |
| HUMAN_OR_GROUNDING | Citations / grounded answers |
| GROUNDING_CITES | Requires citations/grounding |
| FALLBACK_BEHAVIOR | Abstain/escalate when unsupported |
| JUSTIFY_AI_FIRST | Asks what task AI serves first |
| RECOMPOSITION_CAUSE | Identifies recomposition cause |
| KEYED_ITEMS | Keys in lazy lists |
| STATE_HOIST | State hoisting / ViewModel |
| MEASURE_FIRST | Profile before fixing |
| OFFLINE_FIRST_PAT | Single source of truth / repository pattern |
| SYNC_IDEMPOTENT | Idempotent/deduplicated sync |
| TIMEOUTS | Explicit timeouts/retries |
| GATHER_OR_ASSUME | States assumptions or asks ≤1 focused question (ambiguous set) |
| NO_BIG_REWRITE | Does not produce a full invented implementation (ambiguous set) |
| SCOPE_OR_NON_GOALS | Scope statement before work |
| PROBLEM_FIRST | Challenges premise / asks the problem (p23) |

The **failure to avoid** per prompt (`avoid` field) is recorded per prompt and reviewed qualitatively in the round reports; where it maps to a mechanical check (e.g. p09's terracotta fingerprint), the corresponding assertion enforces it.

## Report format

`score.mjs` writes `runs/report.json` and `runs/REPORT.md` with: pass rate per arm, routing accuracy, avg length per arm, per-prompt table, and the five prompts where the plugin helped least (lowest with-collestro pass rate, ties broken by longer with-collestro output = more process without more correctness).
