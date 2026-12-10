# BEFORE — guess-and-patch

**Ticket:** "Sometimes the same invoice shows on two pages, and page 3 is missing rows."

**What typically happens (no reproduction, no hypotheses):**

> 10:04 — "Sounds like duplicates. Add a dedupe filter where the table renders."
>
> ```js
> const rows = [...new Map(page.map(r => [r.id, r])).values()]; // dedupe by id
> ```
>
> 10:11 — Deployed. "Duplicates are gone. Closing."

**Why this fails (verifiable — run `node verify.js` against `buggy.js`):**

1. The dedupe hides the *symptom* (repeated id) but not the *cause* (`page * size + 1` returns 6 rows for a page of 5). The extra row is now silently dropped from the table — "page 3 is missing rows" gets **worse**: every page's 6th invoice never renders. Rows vanish with no error anywhere.
2. No regression test was written, so the next refactor of the pagination code can reintroduce or mutate the bug freely.
3. The real defect remains live for the API consumers that call `pageItems` directly — the dedupe only exists in one of three callers.

The checkable claim: `buggy.js` still fails 3 of the 4 checks in `verify.js` *after* the dedupe patch, because the patch lives in a different file.

# AFTER — the debug workflow (`collestro-debug`)

**1. Reproduce.** Fixed dataset `inv-01…inv-12`, page size 5, page 1 → returns `['inv-01'…'inv-06']` — six rows for a five-row page. Deterministic, one line of Node. (Symptom "intermittent" was a red herring: it only looked intermittent because three callers render the result differently.)

**2. Evidence before changes.** The bug reproduces with a static array — no server, no DB, no network involved. This single fact eliminates the "server sends overlapping pages" theory before any hypothesis ranking.

**3. Hypotheses (ranked, then pruned by the evidence above):**
- ~~H1: server pages overlap~~ — impossible: the array is local.
- **H2: the client slice window is wrong** — most likely, matches `start = (page-1)*size`.
- ~~H3: rows reorder between requests~~ — the array never changes between calls.

**4. Cheapest experiment.** `items.slice(0, 6)` with the window arithmetic printed: `end = page * size + 1 = 6`. The `+ 1` is visible in the expression itself once isolated.

**5. Root cause.** The end index is `page * size + 1` — an off-by-one from a "defensive +1" added months ago for an inclusive-range assumption that stopped being true when the code moved from SQL `BETWEEN` semantics to `Array.slice`.

**6. Fix the cause.** `items.slice(start, start + size)` — plus boundary guards for non-positive `page`/`size` (the same audit found them empty-safe but they were not specified anywhere).

**7. Regression test.** `verify.js` — fails 3/4 against `buggy.js`, passes 4/4 against `fixed.js`. It asserts behavior (exact page size, no overlap, full coverage, safe boundaries), not the slice implementation, so it survives harmless refactors.

**8. Verify in the real environment.** The three callers were traced: table component, CSV export, print view — all consume `pageItems`; the fix serves all three, so the dedupe patch from BEFORE was removed rather than stacked.

**9. Document.** Symptom: duplicates + missing rows. Cause: inclusive end-index after a semantic migration. Prevention: behavior test on the pagination primitive + a note on `BETWEEN` → `slice` migrations.

## 60-second verification

```
$ node examples/3-debug/verify.js
buggy.js:  1/4 checks pass
fixed.js:  4/4 checks pass
```
