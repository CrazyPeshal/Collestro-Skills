# Examples — five before/after pairs a stranger can verify in 60 seconds

No claims below are unverified; each pair states its own verification steps. Real numbers only, with the measurement method named.

| # | Pair | What to do | The measurable difference |
|---|---|---|---|
| 1 | [1-landing/](1-landing/) — generic AI landing vs Collestro pass | Open both HTML files; read `FINDINGS.md` | Lighthouse 13.7.0: accessibility **90 → 100** (before fails `color-contrast`), performance 100 → 100 (a tie — stated as a tie), 10 design fingerprints fixed, 0px horizontal overflow at 375px on both. Screenshots at 375/1440 included. |
| 2 | [2-login/](2-login/) — login form with vs without the Security Gate | Open both; run the greps in `FINDINGS.md` | 11 gate findings on the before form (4 BLOCK: PII in localStorage, innerHTML sink, account enumeration, paste blocked), all resolved in the after form with the S8 report line included. |
| 3 | [3-debug/](3-debug/) — guess-and-patch vs the debug workflow | `node verify.js` | The patched-in-haste version still fails **3 of 4** behavior checks (its dedupe hides the symptom and silently drops rows); the workflow-fixed version passes **4 of 4**. |
| 4 | [4-slice-plan/](4-slice-plan/) — vague request ("Make invoices easier to find") | Read `before.md`, then `after.md` | Generic answer starts with code for the unexamined solution. Collestro answer: problem statement, 3 options with trade-offs, a recorded decision, 4 vertical slices each with acceptance criteria, risks with cheapest experiments, and an explicit NOT-verified list. |
| 5 | [5-review/](5-review/) — PR #482 reviewed | Read `pr.diff` next to `review.md`; run the CSV demo command | 8 findings (2 BLOCK, 3 WARN, 3 NOTE), each citing a real line. The CSV findings are executable: `node` one-liner proves the formula-injection string survives **and** that a comma corrupts the row (7 cells instead of 5). |

## Measured in this repo, verifiable by you

- Proof banner: `assets/before-after-{dark,light}.svg` and `docs/before-after.png` visualise pair 1 — same brief, two deliveries, `90 → 100` accessibility.
- Landing pair: `cd examples/1-landing && python3 -m http.server 8123` then `npx lighthouse http://localhost:8123/after.html --only-categories=accessibility` (Lighthouse rejects `file://`; JSON results are committed under `1-landing/lighthouse/`).
- Debug pair: `cd examples/3-debug && node verify.js`.
- CSV finding: the command inside `5-review/review.md` § verification.
- Overflow check (both landing pages): Playwright, `scrollWidth - clientWidth = 0` at 375px — script in the repo history, result recorded in `1-landing/FINDINGS.md`.

## Honest limitations

- Single sample measurements (Lighthouse run once per page; screenshots from one headless Chromium).
- The "before" artifacts are representative of common AI output, hand-built from the fingerprint catalog in `skills/collestro-design/references/anti-default.md` — they are demonstrations, not scraped from a third-party product.
- Examples 2 and 5 are client-side/code-only demos: real enforcement is server-side, and each example says exactly what the server must still do.
