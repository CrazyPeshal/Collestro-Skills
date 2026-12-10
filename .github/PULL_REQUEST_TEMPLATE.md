## What changed and why

<!-- One paragraph. Name the failing eval case or real failure that justifies this — smallest sufficient change. -->

## Eval delta (required for anything under skills/)

| Metric | before | after |
|---|---|---|
| Assertion pass rate | % | % |
| Routing accuracy | % | % |
| Avg output length | chars | chars |

<!-- Paste from evals/runs/REPORT.md of your run. Keep-or-drop rule: score must improve, or stay equal while output shrinks. -->

## Checklist

- [ ] `node scripts/validate.mjs` passes
- [ ] `node scripts/check-links.mjs` passes
- [ ] Skill bodies ≤ 500 lines (core ≤ 250); no rule duplicated across skills (link instead)
- [ ] No secrets, no real personal data, no unsafe example code
- [ ] CHANGELOG.md entry added under the next release heading
- [ ] What I did NOT verify is stated below

## Not verified

<!-- e.g. "only tested on Claude Code", "did not re-run baseline (reused frozen outputs)". -->
