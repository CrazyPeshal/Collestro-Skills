# AFTER — the Collestro plan output (`collestro-plan`)

## 1. Problem statement (four parts, solution-free)

- **User:** billing staff who chase unpaid invoices.
- **Situation:** end-of-month collection runs; ~2,400 open invoices per team.
- **Barrier:** they locate invoices by scrolling a 50-per-page table ordered by creation date, which does not match any way they think about the debt (by client, by amount, by age).
- **Outcome (observable):** a billing staff member can reach a known invoice in under 15 seconds, and can pull "all unpaid > €1,000 older than 30 days" without exporting to a spreadsheet.

Known unknowns (would be confirmed with 3 support-session observations before building): what they actually search by most (client name vs. amount vs. age), and whether the export path is load-bearing today.

## 2. Options considered

| Option | What | Trade-offs |
|---|---|---|
| A. Search box over invoices | Fast to build, familiar | Doesn't help "unpaid > €1k older than 30d" workflows; needs backend search at 2.4k+ rows; ranking is a product decision nobody has made |
| B. Filters + saved views (status, age, amount, client) + overdue-first default sort | Matches the collection workflow; no search infra needed | More UI work than one input; saved views need a storage decision |
| C. Search (A) + filters (B) | Full coverage | Slowest to ship; two surfaces to maintain from day one |

**Decision:** Option B, with the overdue-first default sort included in slice 1. Search (A) is a **non-goal** for now — revisit only after the filter usage data shows search would add reach the filters don't. Rationale: B covers both named outcomes for less infrastructure; the default sort alone may fix most cases, and that is testable in slice 1 before any filter UI is built.

## 3. Vertical slices (each independently shippable and verifiable)

| Slice | Ships | Verification (defined before code) |
|---|---|---|
| 1 | Table sorts by overdue-first by default; age column shows days outstanding | Acceptance: a staff member finds a known overdue invoice in < 15 s (timed with 2 staff on a staging copy with production-shaped data); `GET /invoices?sort=overdue` returns oldest-debt-first with an integration test |
| 2 | Filters: status + amount + client, URL-encoded so a filtered view is shareable | Acceptance: applying "unpaid > €1,000 older than 30d" from a cold URL yields the expected set (test dataset with a known answer set of 7 invoices); URL restores state after reload |
| 3 | Saved views (named, per user, persisted server-side) | Acceptance: a view survives logout/login and another device; unauthorized users cannot see each other's views (two-tenant test) |
| 4 | Telemetry: which filters/views are used, time-to-invoice | Acceptance: dashboard shows the top 3 filters by usage; time-to-invoice instrumented as the journey metric |

## 4. Risks and the cheapest experiment per risk

- Risk: staff actually search by invoice *number*, which filters handle badly → **experiment:** ask the 3 observed sessions before slice 2; if numbers dominate, promote a number-only search into slice 2.
- Risk: default sort disrupts existing habits → **experiment:** ship slice 1 behind a per-user preference toggle (kill switch pattern), watch the toggle rate.
- Risk: 2.4k-row filtering client-side gets slow → **experiment:** filter server-side from the start (the API already paginates); slice 2 includes the query test at 50k synthetic rows.

## 5. What was NOT verified

No staff member has been observed yet (the 3 support sessions are proposed, not run); timings in slice 1's acceptance are targets until measured; the "2,400 invoices per team" figure came from the product owner and is unvalidated.
