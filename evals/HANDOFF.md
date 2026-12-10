# Handoff — resuming the eval from here

The maintenance pass was cut off mid-eval by the sandbox session limit. Everything completed so far is saved. Resuming needs no new code.

## State at cutoff (2026-12-05)

| Arm | Files | Meaning |
|---|---|---|
| `runs/baseline/` | 30/30 | frozen baseline outputs (no plugin). **Do not re-run; deltas reuse these.** |
| `runs/route/` | 30/30 | v2.0.0 description-level routing (valid: system prompts verified delivered at this size) |
| `runs/with-collestro/` | 6/30 | execution outputs; runner skips existing `*.json`, so re-running continues from p07 |

## Resume commands (from `evals/`)

```bash
# 1. finish the v2.0.0 execution arm (resumes automatically)
EVAL_CONCURRENCY=1 EVAL_SLEEP_OK_MS=45000 node run.mjs with-collestro

# 2. score it → runs/report.json + runs/REPORT.md (this is the v2.0.0 plugin baseline)
node score.mjs initial

# 3. apply the planned Phase-4 rounds (see below), then for each round:
#    node score.mjs round<N>   # re-run route + with-collestro first; baseline stays frozen
EVAL_CONCURRENCY=1 EVAL_SLEEP_OK_MS=45000 node run.mjs route
EVAL_CONCURRENCY=1 EVAL_SLEEP_OK_MS=45000 node run.mjs with-collestro
node score.mjs round1
```

## Known harness facts (verified, do not rediscover)

- The z-ai CLI silently drops `-s` system prompts > ~8 KB (8.3 KB → 2,185 prompt tokens OK; 16 KB → 29 tokens, system not sent). The execution arm passes skills as a `[PLUGIN CONTEXT …]` block in the user message (`run.mjs`, disclosed in RUBRIC.md). Route phase uses `-s` at 8.3 KB — fine.
- The API rate-limits hard (HTTP 429). Quiet cooldowns recover it; hammering retries do not. `EVAL_CONCURRENCY=1`, `EVAL_SLEEP_OK_MS>=30000`, flat 90–100 s 429 backoff is the proven-steady setting. A 429 can also surface as the CLI exiting 0 without writing the output file — the runner treats missing output as retryable.
- Route results: all 20 clear prompts include their expected primary; p27 (git rebase) → plan and p29 (regex) → build are over-triggers; p22 misses plan; 3/5 no-trigger prompts correctly return NONE.

## Planned Phase-4 rounds (audit + route evidence, ready to apply)

Round 1 (lowest-scoring areas pending full scoring: no-trigger restraint, ambiguous routing, secure/report contract):
1. `collestro-skills/SKILL.md` meta description: add "Not for general technical questions a sentence answers (definitions, one-liners); does not replace domain knowledge" — smallest edit targeting p27/p29 over-triggers.
2. `collestro-secure/SKILL.md` S8 line: fix phantom `C1-C4` → `S1-S4 | S5 documented | S6, S7 considered` (audit defect).
3. `collestro-review/SKILL.md` step 8: add the BLOCK/WARN/NOTE output contract (findings cite line + why + fix; max 8).

Round 2: gates N-A semantics in `quality-gates.md` intro (one rule, linked everywhere); `collestro-build/SKILL.md` no-test-runner path (→ `references/testing.md`); `collestro-debug/SKILL.md` hypothesis wording ("2+ genuinely distinct, state why if fewer").
Round 3: `collestro-plan/SKILL.md` slice sizing in agent terms; meta-skill "when this leads vs a domain skill" rule + drop the duplicate Quick reference section; `collestro-design/SKILL.md` §2 placeholder warning + references pointers.

Keep-or-drop: keep an edit if score improves or stays equal while output shrinks; stop after 2 consecutive rounds with no gain. Full rules: AUDIT.md §7, CONTRIBUTING.md, RELEASE_PLAN.md.
