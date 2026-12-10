# Pair 5 — the same PR, reviewed with the `collestro-review` output contract

**PR #482: "Add booking export endpoint"** (`pr.diff` in this folder). The review below uses the severity vocabulary from `collestro-secure` (BLOCK = must change before merge, WARN = fix or disclose, NOTE = record) — the contract `collestro-review` requires so that findings are comparable across PRs and checkable in CI.

## Findings

**BLOCK-1 · Missing tenant filter — every user's bookings are fetched, filtering happens in Node**
`src/routes/bookings/export.js:10` — `SELECT * FROM bookings WHERE user_id = $1` is correct, but `year` filtering happens in application code after the full fetch. The authorization boundary is fine today, but the query returns **all years** of the user's bookings to then throw most of them away. More importantly, the test proves nothing about tenant isolation. Why it matters: the next edit that touches this query (adding a "fetch by booking id" feature) is one `WHERE` clause away from a cross-tenant leak, and nothing here would catch it.
Fix: filter `year` in SQL (`AND extract(year from departure) = $2`), and add a two-user test: user A requests export, asserts user B's bookings never appear.

**BLOCK-2 · CSV injection / formula injection**
`src/services/csv.js:4` — values are joined raw. A booking `route` of `=HYPERLINK("https://evil.example","Open")` or `@SUM(...)` executes when staff open the export in Excel/LibreOffice. This is the classic CSV formula-injection hole (OWASP): any user-controlled string that reaches a spreadsheet cell is an attack surface.
Fix: prefix leading `= + - @ \t \r` with a `'` (or space) on string fields, and quote every field: wrap in `"` with `"` doubled inside. Route names like `Harbour Mouth → Kilbrannan` also contain commas — today's output is already corrupt for them (silent data bug, not just security).

**WARN-1 · No year validation; `==` loose equality**
`export.js:8` and `:13` — `req.query.year` is passed through unvalidated; `new Date(...).getFullYear() == year` uses loose equality (`"2026" == 2026` passes, `2026.5 == 2026` is false but a hand-crafted `year=0x7e2` string is true). Fix: `const year = Number.parseInt(req.query.year, 10); if (!Number.isInteger(year) || year < 2000 || year > 2100) return res.status(400).json({ error: 'year must be a four-digit year' });` — specific error, next step included.

**WARN-2 · Unbounded export — denial of service**
`export.js:10-16` — one user with 10 years of bookings gets the whole set buffered into one CSV string and one response. Fix: `LIMIT` + cursor pagination, stream the CSV (`res.write` per row), and rate-limit per user. The endpoint is cheap for one user and expensive for one user with 40k bookings.

**WARN-3 · No authz/rate-limit statement + missing error handling**
`export.js:9` — no `await`-guarded error path: a DB failure produces a 500 with a stack (Express default) — internal details leak (S7 of the Security Gate). Wrap in try/catch, log the correlation ID server-side, return a generic message. The PR description should state what the server still enforces (rate limit, authz) per the S8 report.

**NOTE-1 · Filename header**
`export.js:17` — `bookings-' + year + '.csv'` is fine after WARN-1's validation (validated integer, no injection path). Keep an eye on it if the filename ever gains user-controlled parts.

**NOTE-2 · Test asserts the happy path only**
`test/bookings/export.test.js` — one test: status + content-type. It does not test row content, the two-tenant isolation (BLOCK-1), the CSV quoting (BLOCK-2), the 400 path (WARN-1), or an empty result set. Add at minimum: one assertion on actual CSV content for a known fixture, and the two-user isolation test.

**NOTE-3 · Column set is fixed**
The header hardcodes five columns; `SELECT *` means schema changes silently change the payload. Select the exact columns you export.

## What the author must change before merge

BLOCK-1 and BLOCK-2. WARN-1 and WARN-3 are 10-minute fixes and should ride along; WARN-2 can ship as a follow-up ticket **if** it is filed and linked — a WARN disclosed is acceptable, a WARN forgotten is not.

## 60-second verification

1. Read `pr.diff` line by line next to the findings — every finding cites a real line.
2. Run the CSV bug yourself: `node -e "const {toCsv}=require('./csv-demo.js');console.log(toCsv([{id:1,route:'=HYPERLINK(\"http://evil.example\",\"win\")',departure:'2026-04-02',passengers:2,price:'89,50'}]))"` after copying the function into `csv-demo.js` — the output cell opens a URL in Excel.
3. Severity check: `grep -c "^\\*\\*\\(BLOCK\\|WARN\\|NOTE\\)" review.md` → 8 findings, each with a quoted line, a why, and a fix.
