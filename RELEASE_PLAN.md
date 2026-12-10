# Release plan — the v2.x.0 line

## v2.1.0 (this maintenance pass)

**Status: shipped 2026-12-10 as the repository's first public release** (`github.com/CrazyPeshal/Collestro-Skills`, tag `v2.1.0`). Eval-gate status at release: route phase complete (30/30, routing accuracy findings recorded in README and CHANGELOG), execution phase 6/30 committed and resumable — the release notes state the actual numbers, per the rule below. Completing the execution phase remains queued in `evals/HANDOFF.md`.

**What:** audit + eval infrastructure + five examples + depth packs + the audit-justified mechanical fixes. No routing changes; two behavior-affecting wording fixes (secure S8 report format, review output contract).

**Why minor (not patch):** new files (depth packs, evals) and rule wording that changes agent behavior; no skill added or removed; routing table unchanged.

**Tag:** `v2.1.0`. Ship only after the eval gate below passes.

**Eval gate to publish:** assertion pass rate ≥ 85% on the with-collestro arm, ≥ 20 points above the frozen baseline, routing accuracy ≥ 90% on the 25 routing-relevant prompts. If the gate is not met, the release notes state the actual numbers — the gate exists so we cannot lie, not so we can.

## v2.2.0 (planned, evidence-first)

1. **Depth the audit called thin but this pass did not add:** API design (versioning, pagination, error contracts, idempotency) as `collestro-plan/references/api-design.md`, and a data/SQL pack (`collestro-build/references/data-sql.md`: query investigation, schema-change safety) — only if eval prompts for these areas fail first.
2. **Host-specific packaging:** one manifest per target (Claude Code plugin format, Cursor rules format, Codex instructions format) generated from the same skill files — do not fork the content.
3. **Eval automation on CI:** nightly route-phase run against the committed prompts, with a diff report on PRs that touch `skills/`. Needs an API key in CI — blocked until the repo has a trusted runner; until then, contributors run the harness locally per CONTRIBUTING.
4. **Trigger hardening from real usage:** collect anonymized "wrong routing" reports via the issue template, and turn the three most common into new eval prompts (then fix descriptions).

## Versioning rules (binding)

- **patch** (2.1.x): wording fixes that provably cannot change routing or behavior; validator-level fixes.
- **minor** (2.x.0): new rules, references, or skills; behavior-affecting wording; description changes.
- **major** (3.0.0): routing-table changes, skill removal, gate restructuring.

Every behavior change lands in `CHANGELOG.md` with its eval delta before the tag is cut. A tag without its eval numbers in the release notes does not ship.
