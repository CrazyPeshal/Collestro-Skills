# Release depth — rollback, feature flags, migration safety, postmortem

Read this when `collestro-ship` says "test rollback" or "release gradually" and you need the concrete mechanics, or when a release involves schema changes.

## 1. Rollback decision tree

```
Something is wrong in production.
│
├─ Is user data being corrupted or written wrongly?
│  └─ YES → Stop writes first (maintenance mode / feature kill switch / pause the queue),
│           THEN roll back. Data repair is harder than downtime.
│
├─ Did a deploy in the last 24h touch the failing path?
│  ├─ YES → Roll back that deploy first (fastest, lowest-risk mitigation), then diagnose.
│  └─ NO  → Check config/secrets/infrastructure/vendor changes in the same window.
│
└─ Can you roll back?
   ├─ Schema changed? → Only if migrations are backward-compatible (see §3). Otherwise forward-fix.
   ├─ Artifacts immutable + versioned? → redeploy previous version.
   └─ No rollback path? → Mitigate (flags off, scale up, cache) and fix forward.
       Record the gap in the postmortem; make rollback testable next release.
```

Rollback is rehearsed, not documented: re-deploy the previous artifact to staging once per release cycle. An untested rollback plan is a wish, not a plan.

## 2. Feature flags — the three patterns you actually need

| Pattern | What | Use for | Care |
|---|---|---|---|
| **Kill switch** | `if (flags.newCheckout) old() else new()` | Any risky change | Default must be the old path; flag removal is a scheduled task, not "later" |
| **Percentage rollout** | deterministic bucketing on user ID (hash mod 100) | Gradual exposure 1→5→25→100 | Bucket on a stable ID; session-based bucketing shows users both versions |
| **Cohort flag** | enabled for internal staff / beta list | Dogfooding before exposure | Log flag state with requests so an incident correlates to a flag value |

Flags add state. Two rules keep them safe: (1) every flag has an owner and a removal ticket created at creation time; (2) flag checks are read once per request, not scattered.

## 3. Migration safety — expand / contract

Never make a migration that both old and new code cannot run against. Three releases, one change:

```
Release N   (expand)    ADD COLUMN room_allowance nullable DEFAULT NULL;
                        old code ignores it, new code writes it. No downtime.
Release N+1 (backfill)  Batched backfill (10k rows/batch, throttled), then
                        set NOT NULL only after the backfill is verified complete.
Release N+2 (contract)  Drop the old column / merge paths in application code.
```

Rules that prevent the classic failures:

- One schema change per release where risk is high (auth, billing, permissions).
- Indexes: `CREATE INDEX CONCURRENTLY` (Postgres) — a plain CREATE INDEX takes an access-exclusive lock on busy tables.
- Never rename in place: add new, dual-write or copy, switch reads, drop old.
- The migration ships with its rollback statement **and** the check that proves rollback is safe (e.g. "old column was never dropped yet").
- Estimate the backfill time from a measured batch, not from row count ÷ hope.

## 4. Postmortem template (blameless, one page)

```markdown
# Postmortem: <short title>
Date: YYYY-MM-DD · Severity: SEV<n> · Author: <name> · Status: draft|final

## Impact (numbers, not adjectives)
Users affected: … · Duration: … · Revenue/support impact: …

## Timeline (UTC)
HH:MM alert fired → HH:MM acknowledged → HH:MM mitigation applied → HH:MM resolved

## What happened
Two paragraphs: the trigger, then the contributing conditions. No person is the cause.

## Why it wasn't caught earlier
The alert/test/review that should have caught it and why it didn't.

## What went well
What limited the blast radius. (Blameless includes naming wins.)

## Actions
| Action | Owner | Due | Type |
|---|---|---|---|
| Add integration test for X | … | date | prevent |
| Alert on Y instead of Z | … | date | detect |
| Runbook for Z | … | date | mitigate |
```

Every action gets an owner and a due date; a postmortem without actions is a diary entry. Track action completion in the next release review — that is Gate 7 (Reflection) doing its job.

## 5. Release checklist quick-reference

Owned by `collestro-ship` gates — summarized here only for context: monitoring live, rollback tested, support briefed, go/no-go recorded, post-release review scheduled. Do not re-list items here when editing; edit the gate.
