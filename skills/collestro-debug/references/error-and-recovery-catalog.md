# Volume 16 - Error and recovery catalog

<a id="volume-16-error-and-recovery-catalog"></a>

This volume lists three hundred nine error conditions derived from the production controls, grouped by control. Each group provides a stable code, a trigger, a draft user-facing message, and a recovery action. The catalog is a starting point for a product-specific error taxonomy; replace the generic phrasing with language that fits the product and the user.

Use the catalog in three ways. During design, use it to ensure that every failure has a message and a recovery path. During support, use the reference ID to correlate a user report with a control. During engineering, use the trigger to reproduce the failure in a test.

## PR-001 - Indexes: error catalog

<a id="pr-001-indexes-error-catalog"></a>

**Context.** These errors belong to the database & data management control Indexes. The control is owned by the backend engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-001-01 | Missing index on the filter or sort column | Something went wrong: query latency grows with table size. Add the index and re-test the execution plan. | Add the index and re-test the execution plan. |
| ERR-001-02 | Too many indexes on a write-heavy table | Something went wrong: write throughput drops after indexing. Remove unused indexes and consolidate duplicates. | Remove unused indexes and consolidate duplicates. |
| ERR-001-03 | Leading column does not match the query | Something went wrong: index is never used. Reorder the composite index to match the predicate. | Reorder the composite index to match the predicate. |

**User impact.** The symptom "Query latency grows with table size" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-001 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-002 - N+1 Queries: error catalog

<a id="pr-002-n-1-queries-error-catalog"></a>

**Context.** These errors belong to the database & data management control N+1 Queries. The control is owned by the backend engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-002-01 | Per-item queries inside a loop | Something went wrong: page latency scales with row count. Batch related data into one query. | Batch related data into one query. |
| ERR-002-02 | Too many simultaneous queries | Something went wrong: connection pool exhaustion under load. Use a data loader and connection pooling. | Use a data loader and connection pooling. |
| ERR-002-03 | Join condition excludes null relations | Something went wrong: missing related data after batching. Use a left join and handle missing values. | Use a left join and handle missing values. |

**User impact.** The symptom "Page latency scales with row count" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-002 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-003 - Connection Pooling: error catalog

<a id="pr-003-connection-pooling-error-catalog"></a>

**Context.** These errors belong to the database & data management control Connection Pooling. The control is owned by the backend engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-003-01 | Pool size times instances exceeds the database limit | Something went wrong: database refuses connections under load. Reduce pool size or add a pooler. | Reduce pool size or add a pooler. |
| ERR-003-02 | No connection timeout configured | Something went wrong: requests hang when the pool is exhausted. Set a connection timeout and fail fast. | Set a connection timeout and fail fast. |
| ERR-003-03 | Connections are not validated or recycled | Something went wrong: stale connections after a failover. Set lifetime and validation. | Set lifetime and validation. |

**User impact.** The symptom "Database refuses connections under load" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-003 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-004 - Migrations: error catalog

<a id="pr-004-migrations-error-catalog"></a>

**Context.** These errors belong to the database & data management control Migrations. The control is owned by the backend engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-004-01 | Manual changes applied only in production | Something went wrong: production schema drifts from staging. Ban manual changes and reconcile schemas. | Ban manual changes and reconcile schemas. |
| ERR-004-02 | Application expects a column that does not exist yet | Something went wrong: deployment fails after migration. Migrate before deploying the new version. | Migrate before deploying the new version. |
| ERR-004-03 | Drop column without a backup or staged rollout | Something went wrong: irreversible migration. Stage destructive changes across releases. | Stage destructive changes across releases. |

**User impact.** The symptom "Production schema drifts from staging" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-004 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-005 - Migration Rollbacks: error catalog

<a id="pr-005-migration-rollbacks-error-catalog"></a>

**Context.** These errors belong to the database & data management control Migration Rollbacks. The control is owned by the backend engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-005-01 | No down migration or data backup | Something went wrong: cannot roll back after a bad migration. Create a reversal plan before applying. | Create a reversal plan before applying. |
| ERR-005-02 | Down migration drops a populated column | Something went wrong: rollback loses new data. Copy data to a backup table first. | Copy data to a backup table first. |
| ERR-005-03 | Deployment order is wrong | Something went wrong: application and schema are incompatible. Deploy backward-compatible code first. | Deploy backward-compatible code first. |

**User impact.** The symptom "Cannot roll back after a bad migration" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-005 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-006 - Backups: error catalog

<a id="pr-006-backups-error-catalog"></a>

**Context.** These errors belong to the database & data management control Backups. The control is owned by the site reliability engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-006-01 | Backup job silently failed | Something went wrong: no backup available when needed. Add success monitoring and alerting. | Add success monitoring and alerting. |
| ERR-006-02 | Same region or account | Something went wrong: backup destroyed with the primary. Replicate to a separate location. | Replicate to a separate location. |
| ERR-006-03 | Backup is corrupt or incomplete | Something went wrong: restore fails. Test restores regularly. | Test restores regularly. |

**User impact.** The symptom "No backup available when needed" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-006 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-007 - Testing a Restore: error catalog

<a id="pr-007-testing-a-restore-error-catalog"></a>

**Context.** These errors belong to the database & data management control Testing a Restore. The control is owned by the site reliability engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-007-01 | Corrupt or incomplete backup | Something went wrong: restore fails during an incident. Test restores monthly and keep multiple generations. | Test restores monthly and keep multiple generations. |
| ERR-007-02 | Backup is too large or restore is single-threaded | Something went wrong: restore takes too long. Use incremental backups or parallel restore. | Use incremental backups or parallel restore. |
| ERR-007-03 | Backup schedule is too infrequent | Something went wrong: restored data is stale. Increase frequency or add point-in-time recovery. | Increase frequency or add point-in-time recovery. |

**User impact.** The symptom "Restore fails during an incident" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-007 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-008 - Transactions: error catalog

<a id="pr-008-transactions-error-catalog"></a>

**Context.** These errors belong to the database & data management control Transactions. The control is owned by the backend engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-008-01 | Writes are not atomic | Something went wrong: order exists without payment. Wrap the flow in a transaction. | Wrap the flow in a transaction. |
| ERR-008-02 | Read and write are not isolated | Something went wrong: inventory oversells. Use row locking or a serializable transaction. | Use row locking or a serializable transaction. |
| ERR-008-03 | Transactions acquire locks in different orders | Something went wrong: deadlocks under load. Acquire locks in a consistent order. | Acquire locks in a consistent order. |

**User impact.** The symptom "Order exists without payment" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-008 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-009 - Race Conditions: error catalog

<a id="pr-009-race-conditions-error-catalog"></a>

**Context.** These errors belong to the database & data management control Race Conditions. The control is owned by the backend engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-009-01 | Non-atomic check then update | Something went wrong: overselling during a flash sale. Use an atomic conditional update. | Use an atomic conditional update. |
| ERR-009-02 | Retry after a timeout creates a second charge | Something went wrong: duplicate payment. Use an idempotency key. | Use an idempotency key. |
| ERR-009-03 | Two writes overwrite each other | Something went wrong: lost update. Use version checks or row locks. | Use version checks or row locks. |

**User impact.** The symptom "Overselling during a flash sale" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-009 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-010 - Row Locking: error catalog

<a id="pr-010-row-locking-error-catalog"></a>

**Context.** These errors belong to the database & data management control Row Locking. The control is owned by the backend engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-010-01 | No lock on the account row | Something went wrong: incorrect balance after concurrent transfers. Add SELECT FOR UPDATE. | Add SELECT FOR UPDATE. |
| ERR-010-02 | Long transactions holding locks | Something went wrong: requests hang under contention. Shorten the transaction and add a timeout. | Shorten the transaction and add a timeout. |
| ERR-010-03 | Inconsistent lock ordering | Something went wrong: deadlocks. Always lock rows in the same order. | Always lock rows in the same order. |

**User impact.** The symptom "Incorrect balance after concurrent transfers" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-010 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-011 - Unique Constraints: error catalog

<a id="pr-011-unique-constraints-error-catalog"></a>

**Context.** These errors belong to the database & data management control Unique Constraints. The control is owned by the backend engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-011-01 | Uniqueness enforced only in the application | Something went wrong: duplicate accounts created. Add a database constraint. | Add a database constraint. |
| ERR-011-02 | No deduplication before constraint | Something went wrong: migration fails on existing duplicates. Deduplicate first. | Deduplicate first. |
| ERR-011-03 | Case-sensitive comparison | Something went wrong: case-variant duplicates. Use a functional unique index on lower(email). | Use a functional unique index on lower(email). |

**User impact.** The symptom "Duplicate accounts created" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-011 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-012 - Foreign Keys: error catalog

<a id="pr-012-foreign-keys-error-catalog"></a>

**Context.** These errors belong to the database & data management control Foreign Keys. The control is owned by the backend engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-012-01 | No foreign key | Something went wrong: orders reference deleted users. Add a constraint with a deliberate delete policy. | Add a constraint with a deliberate delete policy. |
| ERR-012-02 | Existing invalid data | Something went wrong: orphaned records block migration. Backfill or delete orphans first. | Backfill or delete orphans first. |
| ERR-012-03 | ON DELETE CASCADE chosen carelessly | Something went wrong: cascade deletes remove too much. Use RESTRICT or SET NULL where appropriate. | Use RESTRICT or SET NULL where appropriate. |

**User impact.** The symptom "Orders reference deleted users" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-012 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-013 - Soft Deletes: error catalog

<a id="pr-013-soft-deletes-error-catalog"></a>

**Context.** These errors belong to the database & data management control Soft Deletes. The control is owned by the backend engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-013-01 | Queries do not filter deleted_at | Something went wrong: deleted records still appear. Apply a default scope. | Apply a default scope. |
| ERR-013-02 | Constraint does not account for deleted_at | Something went wrong: unique constraint blocks reuse of a deleted email. Use a partial unique index. | Use a partial unique index. |
| ERR-013-03 | No retention policy | Something went wrong: storage grows indefinitely. Purge old soft-deleted records on a schedule. | Purge old soft-deleted records on a schedule. |

**User impact.** The symptom "Deleted records still appear" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-013 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-014 - Pagination: error catalog

<a id="pr-014-pagination-error-catalog"></a>

**Context.** These errors belong to the database & data management control Pagination. The control is owned by the backend engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-014-01 | No server-side limit | Something went wrong: response grows with data size. Enforce a maximum page size. | Enforce a maximum page size. |
| ERR-014-02 | Offset pagination over changing data | Something went wrong: items disappear or duplicate across pages. Use cursor pagination. | Use cursor pagination. |
| ERR-014-03 | Counting every row on each request | Something went wrong: total count query is slow. Cache or approximate the count. | Cache or approximate the count. |

**User impact.** The symptom "Response grows with data size" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-014 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-015 - Timezones: error catalog

<a id="pr-015-timezones-error-catalog"></a>

**Context.** These errors belong to the performance & infrastructure control Timezones. The control is owned by the backend engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-015-01 | Local time stored without offset | Something went wrong: events appear at the wrong hour. Store UTC and convert in the UI. | Store UTC and convert in the UI. |
| ERR-015-02 | Grouping uses server local time | Something went wrong: reports double-count a day. Group in the report's timezone explicitly. | Group in the report's timezone explicitly. |
| ERR-015-03 | Date stored as timestamp instead of calendar date | Something went wrong: birthdays shift by a day. Use a date type for calendar dates. | Use a date type for calendar dates. |

**User impact.** The symptom "Events appear at the wrong hour" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-015 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-016 - Caching: error catalog

<a id="pr-016-caching-error-catalog"></a>

**Context.** These errors belong to the performance & infrastructure control Caching. The control is owned by the backend engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-016-01 | TTL is too long or invalidation is missing | Something went wrong: users see stale data. Shorten the TTL and invalidate on writes. | Shorten the TTL and invalidate on writes. |
| ERR-016-02 | No stampede protection | Something went wrong: database overload on cache expiry. Use locking or early recomputation. | Use locking or early recomputation. |
| ERR-016-03 | Key omits user or tenant | Something went wrong: cache serves the wrong user's data. Include the tenant in the key. | Include the tenant in the key. |

**User impact.** The symptom "Users see stale data" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-016 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-017 - Cache Invalidation: error catalog

<a id="pr-017-cache-invalidation-error-catalog"></a>

**Context.** These errors belong to the performance & infrastructure control Cache Invalidation. The control is owned by the backend engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-017-01 | Write path does not invalidate | Something went wrong: users see old prices. Invalidate in the same transaction boundary. | Invalidate in the same transaction boundary. |
| ERR-017-02 | Invalidation covers only one key | Something went wrong: bulk update leaves stale entries. Version the namespace or scan and delete. | Version the namespace or scan and delete. |
| ERR-017-03 | Many requests rebuild simultaneously | Something went wrong: cache stampede after invalidation. Use locking or stale-while-revalidate. | Use locking or stale-while-revalidate. |

**User impact.** The symptom "Users see old prices" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-017 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-018 - Load Testing: error catalog

<a id="pr-018-load-testing-error-catalog"></a>

**Context.** These errors belong to the performance & infrastructure control Load Testing. The control is owned by the site reliability engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-018-01 | Test environment lacks production data or config | Something went wrong: system passes the test but fails in production. Mirror production more closely. | Mirror production more closely. |
| ERR-018-02 | Load test pointed at production | Something went wrong: test causes a real outage. Use a staging environment with production-like data. | Use a staging environment with production-like data. |
| ERR-018-03 | Test only exercises one endpoint | Something went wrong: bottleneck is elsewhere. Cover the full critical journey. | Cover the full critical journey. |

**User impact.** The symptom "System passes the test but fails in production" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-018 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-019 - Cold Starts: error catalog

<a id="pr-019-cold-starts-error-catalog"></a>

**Context.** These errors belong to the performance & infrastructure control Cold Starts. The control is owned by the platform engineer and is classified as P2.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-019-01 | Heavy initialization in the handler | Something went wrong: first request is slow. Move initialization to module scope or build time. | Move initialization to module scope or build time. |
| ERR-019-02 | Instances are recycled too aggressively | Something went wrong: cold starts increase with traffic. Configure provisioned concurrency for critical paths. | Configure provisioned concurrency for critical paths. |
| ERR-019-03 | Unused dependencies | Something went wrong: bundle size grows over time. Prune dependencies and use tree shaking. | Prune dependencies and use tree shaking. |

**User impact.** The symptom "First request is slow" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-019 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-020 - Timeouts: error catalog

<a id="pr-020-timeouts-error-catalog"></a>

**Context.** These errors belong to the performance & infrastructure control Timeouts. The control is owned by the backend engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-020-01 | One slow dependency holds all workers | Something went wrong: entire service becomes unresponsive. Set timeouts and bulkheads. | Set timeouts and bulkheads. |
| ERR-020-02 | Timeout is not mapped to a user message | Something went wrong: users see a generic error. Map it to a retryable state. | Map it to a retryable state. |
| ERR-020-03 | Timeouts trigger immediate retries | Something went wrong: retry storm. Use backoff and jitter. | Use backoff and jitter. |

**User impact.** The symptom "Entire service becomes unresponsive" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-020 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-021 - Retries with Backoff: error catalog

<a id="pr-021-retries-with-backoff-error-catalog"></a>

**Context.** These errors belong to the performance & infrastructure control Retries with Backoff. The control is owned by the backend engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-021-01 | No backoff or jitter | Something went wrong: retry storm worsens an outage. Add exponential backoff with jitter. | Add exponential backoff with jitter. |
| ERR-021-02 | Non-idempotent operation retried | Something went wrong: duplicate charge after retry. Use idempotency keys. | Use idempotency keys. |
| ERR-021-03 | No cap on attempts | Something went wrong: infinite retry loop. Cap attempts and total time. | Cap attempts and total time. |

**User impact.** The symptom "Retry storm worsens an outage" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-021 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-022 - Idempotency: error catalog

<a id="pr-022-idempotency-error-catalog"></a>

**Context.** These errors belong to the performance & infrastructure control Idempotency. The control is owned by the backend engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-022-01 | No idempotency key or storage | Something went wrong: duplicate payment. Implement key storage and replay. | Implement key storage and replay. |
| ERR-022-02 | Window is too short | Something went wrong: retry fails because the key expired. Extend the window to cover retry behavior. | Extend the window to cover retry behavior. |
| ERR-022-03 | Keys are not unique or scoped | Something went wrong: key collision. Use UUIDs and scope by account. | Use UUIDs and scope by account. |

**User impact.** The symptom "Duplicate payment" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-022 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-023 - Queues: error catalog

<a id="pr-023-queues-error-catalog"></a>

**Context.** These errors belong to the performance & infrastructure control Queues. The control is owned by the backend engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-023-01 | Heavy work is synchronous | Something went wrong: request times out while the job runs. Move it to a queue. | Move it to a queue. |
| ERR-023-02 | Queue is in-memory | Something went wrong: jobs are lost on deploy. Use a durable queue. | Use a durable queue. |
| ERR-023-03 | No status or notification | Something went wrong: users do not know the job finished. Add status and notification. | Add status and notification. |

**User impact.** The symptom "Request times out while the job runs" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-023 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-024 - Background Jobs: error catalog

<a id="pr-024-background-jobs-error-catalog"></a>

**Context.** These errors belong to the performance & infrastructure control Background Jobs. The control is owned by the backend engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-024-01 | Job fails silently | Something went wrong: email never arrives. Add retries, dead-letter handling, and monitoring. | Add retries, dead-letter handling, and monitoring. |
| ERR-024-02 | Job retried without idempotency | Something went wrong: duplicate email. Use an idempotency key. | Use an idempotency key. |
| ERR-024-03 | No confirmation | Something went wrong: user thinks nothing happened. Show a queued confirmation. | Show a queued confirmation. |

**User impact.** The symptom "Email never arrives" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-024 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-025 - Dead Letter Queues: error catalog

<a id="pr-025-dead-letter-queues-error-catalog"></a>

**Context.** These errors belong to the performance & infrastructure control Dead Letter Queues. The control is owned by the site reliability engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-025-01 | No dead-letter queue configured | Something went wrong: failed jobs disappear. Configure a DLQ and alerts. | Configure a DLQ and alerts. |
| ERR-025-02 | No retry cap | Something went wrong: poison message loops forever. Cap retries and route to DLQ. | Cap retries and route to DLQ. |
| ERR-025-03 | Payload is not stored | Something went wrong: operators cannot replay. Store the full payload. | Store the full payload. |

**User impact.** The symptom "Failed jobs disappear" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-025 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-026 - Cron Jobs: error catalog

<a id="pr-026-cron-jobs-error-catalog"></a>

**Context.** These errors belong to the performance & infrastructure control Cron Jobs. The control is owned by the site reliability engineer and is classified as P2.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-026-01 | Cleanup cron stopped | Something went wrong: storage grows without bound. Alert on missed runs. | Alert on missed runs. |
| ERR-026-02 | Cron rerun is not idempotent | Something went wrong: duplicate invoices. Make the job idempotent. | Make the job idempotent. |
| ERR-026-03 | No maintenance window | Something went wrong: job runs during maintenance. Pause schedules during maintenance. | Pause schedules during maintenance. |

**User impact.** The symptom "Storage grows without bound" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-026 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-027 - Webhooks: error catalog

<a id="pr-027-webhooks-error-catalog"></a>

**Context.** These errors belong to the performance & infrastructure control Webhooks. The control is owned by the backend engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-027-01 | Signature not verified | Something went wrong: fake payment activates a subscription. Verify signatures before processing. | Verify signatures before processing. |
| ERR-027-02 | Webhook retried | Something went wrong: duplicate fulfillment. Make handlers idempotent. | Make handlers idempotent. |
| ERR-027-03 | No ordering protection | Something went wrong: events processed out of order. Use event timestamps or versioning. | Use event timestamps or versioning. |

**User impact.** The symptom "Fake payment activates a subscription" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-027 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-028 - Webhook Retries: error catalog

<a id="pr-028-webhook-retries-error-catalog"></a>

**Context.** These errors belong to the performance & infrastructure control Webhook Retries. The control is owned by the backend engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-028-01 | Handler not idempotent | Something went wrong: duplicate subscription update. Track processed event IDs. | Track processed event IDs. |
| ERR-028-02 | Heavy work in the handler | Something went wrong: provider retries because processing is slow. Acknowledge fast and process async. | Acknowledge fast and process async. |
| ERR-028-03 | No event age check | Something went wrong: old events replayed. Ignore events outside the window. | Ignore events outside the window. |

**User impact.** The symptom "Duplicate subscription update" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-028 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-029 - Debouncing: error catalog

<a id="pr-029-debouncing-error-catalog"></a>

**Context.** These errors belong to the performance & infrastructure control Debouncing. The control is owned by the frontend engineer and is classified as P2.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-029-01 | Stale responses are not cancelled | Something went wrong: results flicker and show old queries. Abort or ignore stale requests. | Abort or ignore stale requests. |
| ERR-029-02 | No debounce | Something went wrong: too many requests. Add a debounce. | Add a debounce. |
| ERR-029-03 | Debounce is too long | Something went wrong: search feels laggy. Tune the delay to 200-300 ms. | Tune the delay to 200-300 ms. |

**User impact.** The symptom "Results flicker and show old queries" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-029 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-030 - Autoscaling: error catalog

<a id="pr-030-autoscaling-error-catalog"></a>

**Context.** These errors belong to the performance & infrastructure control Autoscaling. The control is owned by the platform engineer and is classified as P2.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-030-01 | Metric is not a good signal | Something went wrong: scaling does not trigger. Use queue depth or latency instead of CPU. | Use queue depth or latency instead of CPU. |
| ERR-030-02 | Cooldown is too short | Something went wrong: scale-down causes errors. Extend the stabilization window. | Extend the stabilization window. |
| ERR-030-03 | Each replica opens many connections | Something went wrong: database connection limit exhausted. Use a pooler or reduce pool size. | Use a pooler or reduce pool size. |

**User impact.** The symptom "Scaling does not trigger" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-030 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-031 - CDN: error catalog

<a id="pr-031-cdn-error-catalog"></a>

**Context.** These errors belong to the performance & infrastructure control CDN. The control is owned by the platform engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-031-01 | Filenames are not content-hashed | Something went wrong: old assets served after deploy. Use content hashes. | Use content hashes. |
| ERR-031-02 | HTML is not cached | Something went wrong: origin overloaded during traffic. Cache static assets and use a CDN for HTML where possible. | Cache static assets and use a CDN for HTML where possible. |
| ERR-031-03 | Unkeyed headers vary responses | Something went wrong: cache poisoning. Configure the cache key carefully. | Configure the cache key carefully. |

**User impact.** The symptom "Old assets served after deploy" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-031 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-032 - Image Optimization: error catalog

<a id="pr-032-image-optimization-error-catalog"></a>

**Context.** These errors belong to the performance & infrastructure control Image Optimization. The control is owned by the frontend engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-032-01 | Oversized originals | Something went wrong: page weight exceeds 3 mb. Generate responsive variants. | Generate responsive variants. |
| ERR-032-02 | No width and height attributes | Something went wrong: layout shift on load. Reserve space with aspect ratio. | Reserve space with aspect ratio. |
| ERR-032-03 | No fallback format | Something went wrong: old browsers show broken images. Use picture with a JPEG fallback. | Use picture with a JPEG fallback. |

**User impact.** The symptom "Page weight exceeds 3 MB" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-032 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-033 - Bundle Size: error catalog

<a id="pr-033-bundle-size-error-catalog"></a>

**Context.** These errors belong to the performance & infrastructure control Bundle Size. The control is owned by the frontend engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-033-01 | Large initial bundle | Something went wrong: time to interactive exceeds 5 seconds. Code-split and remove unused code. | Code-split and remove unused code. |
| ERR-033-02 | Nested lazy loading | Something went wrong: waterfall of requests. Prefetch likely next routes. | Prefetch likely next routes. |
| ERR-033-03 | No size budget | Something went wrong: bundle grows silently. Add a CI check. | Add a CI check. |

**User impact.** The symptom "Time to interactive exceeds 5 seconds" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-033 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-034 - Error Tracking: error catalog

<a id="pr-034-error-tracking-error-catalog"></a>

**Context.** These errors belong to the performance & infrastructure control Error Tracking. The control is owned by the site reliability engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-034-01 | No tracking installed | Something went wrong: errors are invisible. Install and verify with a test event. | Install and verify with a test event. |
| ERR-034-02 | Grouping and thresholds are wrong | Something went wrong: alert noise is overwhelming. Tune grouping and alert thresholds. | Tune grouping and alert thresholds. |
| ERR-034-03 | No scrubbing configured | Something went wrong: sensitive data leaks into events. Scrub PII and secrets. | Scrub PII and secrets. |

**User impact.** The symptom "Errors are invisible" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-034 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-035 - Structured Logs: error catalog

<a id="pr-035-structured-logs-error-catalog"></a>

**Context.** These errors belong to the performance & infrastructure control Structured Logs. The control is owned by the site reliability engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-035-01 | No shared request ID | Something went wrong: cannot correlate a failure across services. Propagate a request ID. | Propagate a request ID. |
| ERR-035-02 | No scrubbing | Something went wrong: logs contain passwords. Scrub sensitive fields. | Scrub sensitive fields. |
| ERR-035-03 | No level policy | Something went wrong: log volume is unmanageable. Set levels and sampling. | Set levels and sampling. |

**User impact.** The symptom "Cannot correlate a failure across services" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-035 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-036 - Uptime Monitoring: error catalog

<a id="pr-036-uptime-monitoring-error-catalog"></a>

**Context.** These errors belong to the performance & infrastructure control Uptime Monitoring. The control is owned by the site reliability engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-036-01 | No external monitoring | Something went wrong: outage discovered by customers. Add external checks. | Add external checks. |
| ERR-036-02 | Too many low-value checks | Something went wrong: alert fatigue. Reduce to critical journeys. | Reduce to critical journeys. |
| ERR-036-03 | No escalation policy | Something went wrong: alerts delivered but ignored. Configure escalation. | Configure escalation. |

**User impact.** The symptom "Outage discovered by customers" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-036 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-037 - Alerts: error catalog

<a id="pr-037-alerts-error-catalog"></a>

**Context.** These errors belong to the reliability & system management control Alerts. The control is owned by the site reliability engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-037-01 | Alert routed to an unmonitored channel | Something went wrong: team misses an outage. Use an on-call rotation. | Use an on-call rotation. |
| ERR-037-02 | Thresholds are too sensitive | Something went wrong: alert storm. Tune thresholds and group alerts. | Tune thresholds and group alerts. |
| ERR-037-03 | No severity differentiation | Something went wrong: alerts ignored. Separate critical from informational. | Separate critical from informational. |

**User impact.** The symptom "Team misses an outage" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-037 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-038 - Health Checks: error catalog

<a id="pr-038-health-checks-error-catalog"></a>

**Context.** These errors belong to the reliability & system management control Health Checks. The control is owned by the backend engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-038-01 | Health check always returns 200 | Something went wrong: traffic routed to a broken instance. Make readiness reflect dependencies. | Make readiness reflect dependencies. |
| ERR-038-02 | Liveness depends on a slow dependency | Something went wrong: instance restarted unnecessarily. Keep liveness dependency-free. | Keep liveness dependency-free. |
| ERR-038-03 | Publicly accessible and expensive | Something went wrong: health endpoint abused. Restrict access and keep it cheap. | Restrict access and keep it cheap. |

**User impact.** The symptom "Traffic routed to a broken instance" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-038 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-039 - Error Boundaries: error catalog

<a id="pr-039-error-boundaries-error-catalog"></a>

**Context.** These errors belong to the reliability & system management control Error Boundaries. The control is owned by the frontend engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-039-01 | No error boundary | Something went wrong: entire screen goes white. Add boundaries around major regions. | Add boundaries around major regions. |
| ERR-039-02 | No retry action | Something went wrong: fallback has no recovery. Provide retry and navigation. | Provide retry and navigation. |
| ERR-039-03 | No logging | Something went wrong: errors are swallowed. Log every caught error. | Log every caught error. |

**User impact.** The symptom "Entire screen goes white" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-039 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-040 - Friendly Error Pages: error catalog

<a id="pr-040-friendly-error-pages-error-catalog"></a>

**Context.** These errors belong to the reliability & system management control Friendly Error Pages. The control is owned by the frontend engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-040-01 | Debug mode enabled in production | Something went wrong: stack trace exposed to users. Disable stack traces and use custom pages. | Disable stack traces and use custom pages. |
| ERR-040-02 | No navigation or search | Something went wrong: dead-end 404. Add recovery links. | Add recovery links. |
| ERR-040-03 | Fallback is the framework default | Something went wrong: error page is not styled. Design branded error pages. | Design branded error pages. |

**User impact.** The symptom "Stack trace exposed to users" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-040 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-041 - Status Page: error catalog

<a id="pr-041-status-page-error-catalog"></a>

**Context.** These errors belong to the reliability & system management control Status Page. The control is owned by the site reliability engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-041-01 | Hosted on the same infrastructure | Something went wrong: status page is down with the app. Host it independently. | Host it independently. |
| ERR-041-02 | No subscription option | Something went wrong: users are not notified. Offer email and RSS. | Offer email and RSS. |
| ERR-041-03 | Manual updates lag | Something went wrong: status is inaccurate. Automate checks where possible. | Automate checks where possible. |

**User impact.** The symptom "Status page is down with the app" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-041 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-042 - Rollbacks: error catalog

<a id="pr-042-rollbacks-error-catalog"></a>

**Context.** These errors belong to the reliability & system management control Rollbacks. The control is owned by the site reliability engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-042-01 | Migration is not backward-compatible | Something went wrong: rollback fails due to schema changes. Stage destructive changes across releases. | Stage destructive changes across releases. |
| ERR-042-02 | Manual process | Something went wrong: rollback takes too long. Automate and test it. | Automate and test it. |
| ERR-042-03 | No decision criteria | Something went wrong: nobody knows when to roll back. Define thresholds and owners. | Define thresholds and owners. |

**User impact.** The symptom "Rollback fails due to schema changes" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-042 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-043 - Feature Flags: error catalog

<a id="pr-043-feature-flags-error-catalog"></a>

**Context.** These errors belong to the reliability & system management control Feature Flags. The control is owned by the backend engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-043-01 | No cleanup process | Something went wrong: flags accumulate forever. Remove flags after release. | Remove flags after release. |
| ERR-043-02 | No safe default | Something went wrong: flag service outage breaks the app. Fail to the last known or default state. | Fail to the last known or default state. |
| ERR-043-03 | Flag left on accidentally | Something went wrong: flag exposes unfinished work. Audit flag states regularly. | Audit flag states regularly. |

**User impact.** The symptom "Flags accumulate forever" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-043 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-044 - Kill Switches: error catalog

<a id="pr-044-kill-switches-error-catalog"></a>

**Context.** These errors belong to the reliability & system management control Kill Switches. The control is owned by the site reliability engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-044-01 | No kill switch | Something went wrong: cannot disable a runaway feature. Add one before launch. | Add one before launch. |
| ERR-044-02 | No documentation | Something went wrong: switch is hard to find during an incident. Document and test it. | Document and test it. |
| ERR-044-03 | Dependencies are not mapped | Something went wrong: disabling breaks dependent flows. Map dependencies before enabling. | Map dependencies before enabling. |

**User impact.** The symptom "Cannot disable a runaway feature" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-044 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-045 - Circuit Breakers: error catalog

<a id="pr-045-circuit-breakers-error-catalog"></a>

**Context.** These errors belong to the reliability & system management control Circuit Breakers. The control is owned by the backend engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-045-01 | No circuit breaker | Something went wrong: dependency outage takes down the app. Add one. | Add one. |
| ERR-045-02 | Reset timeout is too long | Something went wrong: breaker never closes. Tune the timeout. | Tune the timeout. |
| ERR-045-03 | No alerting on breaker state | Something went wrong: fallback hides the outage. Alert when the breaker opens. | Alert when the breaker opens. |

**User impact.** The symptom "Dependency outage takes down the app" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-045 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-046 - Fallbacks: error catalog

<a id="pr-046-fallbacks-error-catalog"></a>

**Context.** These errors belong to the reliability & system management control Fallbacks. The control is owned by the backend engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-046-01 | No fallback | Something went wrong: blank page during partial outage. Serve cached or default content. | Serve cached or default content. |
| ERR-046-02 | No freshness label | Something went wrong: stale fallback is misleading. Label cached content. | Label cached content. |
| ERR-046-03 | Coupling is too tight | Something went wrong: core action depends on a non-critical service. Decouple the critical path. | Decouple the critical path. |

**User impact.** The symptom "Blank page during partial outage" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-046 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-047 - Postmortems: error catalog

<a id="pr-047-postmortems-error-catalog"></a>

**Context.** These errors belong to the reliability & system management control Postmortems. The control is owned by the engineering manager and is classified as P2.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-047-01 | No postmortem or no follow-up | Something went wrong: incidents repeat. Assign and track action items. | Assign and track action items. |
| ERR-047-02 | Culture is punitive | Something went wrong: blame dominates the review. Use blameless language and focus on systems. | Use blameless language and focus on systems. |
| ERR-047-03 | No owners or dates | Something went wrong: action items are vague. Make them specific and tracked. | Make them specific and tracked. |

**User impact.** The symptom "Incidents repeat" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-047 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-048 - Input Validation: error catalog

<a id="pr-048-input-validation-error-catalog"></a>

**Context.** These errors belong to the security control Input Validation. The control is owned by the backend engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-048-01 | Validation only on the client | Something went wrong: malformed data stored. Validate server-side. | Validate server-side. |
| ERR-048-02 | Unknown fields accepted | Something went wrong: mass assignment changes role. Whitelist allowed fields. | Whitelist allowed fields. |
| ERR-048-03 | No size limit | Something went wrong: huge payload exhausts memory. Enforce payload limits. | Enforce payload limits. |

**User impact.** The symptom "Malformed data stored" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-048 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-049 - SQL Injection: error catalog

<a id="pr-049-sql-injection-error-catalog"></a>

**Context.** These errors belong to the security control SQL Injection. The control is owned by the backend engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-049-01 | Concatenated query | Something went wrong: attacker reads all users. Use parameters. | Use parameters. |
| ERR-049-02 | Raw SQL fragments | Something went wrong: orm raw query bypass. Avoid raw fragments or parameterize them. | Avoid raw fragments or parameterize them. |
| ERR-049-03 | Stored input used in later queries | Something went wrong: second-order injection. Parameterize every query. | Parameterize every query. |

**User impact.** The symptom "Attacker reads all users" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-049 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-050 - XSS: error catalog

<a id="pr-050-xss-error-catalog"></a>

**Context.** These errors belong to the security control XSS. The control is owned by the frontend engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-050-01 | Unescaped user content | Something went wrong: stored script executes for other users. Escape or sanitize. | Escape or sanitize. |
| ERR-050-02 | Raw HTML is trusted | Something went wrong: rich text editor introduces xss. Sanitize with an allowlist. | Sanitize with an allowlist. |
| ERR-050-03 | No defense in depth | Something went wrong: csp is absent. Deploy a CSP. | Deploy a CSP. |

**User impact.** The symptom "Stored script executes for other users" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-050 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-051 - CSRF: error catalog

<a id="pr-051-csrf-error-catalog"></a>

**Context.** These errors belong to the security control CSRF. The control is owned by the backend engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-051-01 | No CSRF protection | Something went wrong: forged transfer succeeds. Add tokens and SameSite cookies. | Add tokens and SameSite cookies. |
| ERR-051-02 | Token missing on a form | Something went wrong: legitimate requests break. Include tokens on all state-changing forms. | Include tokens on all state-changing forms. |
| ERR-051-03 | Credentials allowed from any origin | Something went wrong: cors misconfiguration bypasses protection. Restrict CORS. | Restrict CORS. |

**User impact.** The symptom "Forged transfer succeeds" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-051 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-052 - CORS: error catalog

<a id="pr-052-cors-error-catalog"></a>

**Context.** These errors belong to the security control CORS. The control is owned by the backend engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-052-01 | Wildcard origin with credentials | Something went wrong: any site can read user data. Use an explicit allowlist. | Use an explicit allowlist. |
| ERR-052-02 | Origin omitted | Something went wrong: legitimate partner blocked. Add the exact origin. | Add the exact origin. |
| ERR-052-03 | Methods or headers not allowed | Something went wrong: preflight fails. Configure allowed methods and headers. | Configure allowed methods and headers. |

**User impact.** The symptom "Any site can read user data" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-052 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-053 - SSRF: error catalog

<a id="pr-053-ssrf-error-catalog"></a>

**Context.** These errors belong to the security control SSRF. The control is owned by the backend engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-053-01 | Internal URL fetch allowed | Something went wrong: metadata credentials leaked. Block private ranges and metadata endpoints. | Block private ranges and metadata endpoints. |
| ERR-053-02 | Redirects are followed blindly | Something went wrong: redirect bypass. Validate every redirect target. | Validate every redirect target. |
| ERR-053-03 | Resolution occurs after validation | Something went wrong: dns rebinding bypass. Resolve and connect to the validated address. | Resolve and connect to the validated address. |

**User impact.** The symptom "Metadata credentials leaked" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-053 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-054 - Password Hashing: error catalog

<a id="pr-054-password-hashing-error-catalog"></a>

**Context.** These errors belong to the security control Password Hashing. The control is owned by the backend engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-054-01 | No hashing | Something went wrong: plaintext passwords in the database. Hash with Argon2id. | Hash with Argon2id. |
| ERR-054-02 | Cost factor too low | Something went wrong: fast hashes enable cracking. Raise the cost factor. | Raise the cost factor. |
| ERR-054-03 | Logging of request bodies | Something went wrong: password appears in logs. Redact sensitive fields. | Redact sensitive fields. |

**User impact.** The symptom "Plaintext passwords in the database" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-054 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-055 - Session Expiry: error catalog

<a id="pr-055-session-expiry-error-catalog"></a>

**Context.** These errors belong to the security control Session Expiry. The control is owned by the backend engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-055-01 | No absolute timeout | Something went wrong: session never expires. Set one. | Set one. |
| ERR-055-02 | No global revocation | Something went wrong: user cannot log out a lost device. Add logout-all. | Add logout-all. |
| ERR-055-03 | Identifier not rotated on login | Something went wrong: session fixation. Rotate the session ID. | Rotate the session ID. |

**User impact.** The symptom "Session never expires" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-055 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-056 - Token Rotation: error catalog

<a id="pr-056-token-rotation-error-catalog"></a>

**Context.** These errors belong to the security control Token Rotation. The control is owned by the backend engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-056-01 | Long-lived non-rotating token | Something went wrong: stolen token remains valid. Rotate and shorten lifetimes. | Rotate and shorten lifetimes. |
| ERR-056-02 | No family tracking | Something went wrong: refresh token reuse undetected. Track token families. | Track token families. |
| ERR-056-03 | Rotation race condition | Something went wrong: user is logged out unexpectedly. Allow a short grace window. | Allow a short grace window. |

**User impact.** The symptom "Stolen token remains valid" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-056 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-057 - OAuth Scopes: error catalog

<a id="pr-057-oauth-scopes-error-catalog"></a>

**Context.** These errors belong to the security control OAuth Scopes. The control is owned by the backend engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-057-01 | Broad scopes copied from an example | Something went wrong: app requests full account access. Narrow scopes to the minimum. | Narrow scopes to the minimum. |
| ERR-057-02 | Scope was actually needed | Something went wrong: integration breaks after scope reduction. Restore only the required scope. | Restore only the required scope. |
| ERR-057-03 | Permissions look excessive | Something went wrong: users abandon consent. Explain and minimize. | Explain and minimize. |

**User impact.** The symptom "App requests full account access" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-057 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-058 - 2FA: error catalog

<a id="pr-058-2fa-error-catalog"></a>

**Context.** These errors belong to the security control 2FA. The control is owned by the backend engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-058-01 | 2FA not enabled | Something went wrong: account takeover after password leak. Require it for admins and offer it to all users. | Require it for admins and offer it to all users. |
| ERR-058-02 | No backup codes or recovery | Something went wrong: user locked out after losing device. Provide backup codes and a recovery flow. | Provide backup codes and a recovery flow. |
| ERR-058-03 | SMS is the only factor | Something went wrong: sms interception. Prefer authenticator apps. | Prefer authenticator apps. |

**User impact.** The symptom "Account takeover after password leak" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-058 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-059 - Webhook Signatures: error catalog

<a id="pr-059-webhook-signatures-error-catalog"></a>

**Context.** These errors belong to the deployment & development workflow control Webhook Signatures. The control is owned by the backend engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-059-01 | Signature not verified | Something went wrong: fake payment activates a plan. Verify signatures. | Verify signatures. |
| ERR-059-02 | Body modified before verification | Something went wrong: verification fails after body parsing. Use the raw body. | Use the raw body. |
| ERR-059-03 | Secret stored in code or logs | Something went wrong: secret leak. Use environment variables and rotate. | Use environment variables and rotate. |

**User impact.** The symptom "Fake payment activates a plan" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-059 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-060 - Upload Limits: error catalog

<a id="pr-060-upload-limits-error-catalog"></a>

**Context.** These errors belong to the deployment & development workflow control Upload Limits. The control is owned by the backend engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-060-01 | No size limit | Something went wrong: disk fills up. Enforce a maximum. | Enforce a maximum. |
| ERR-060-02 | Executable stored in web root | Something went wrong: malicious file executes. Store outside and serve with a safe content type. | Store outside and serve with a safe content type. |
| ERR-060-03 | No streaming | Something went wrong: large upload crashes parser. Stream uploads. | Stream uploads. |

**User impact.** The symptom "Disk fills up" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-060 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-061 - Dependency Updates: error catalog

<a id="pr-061-dependency-updates-error-catalog"></a>

**Context.** These errors belong to the deployment & development workflow control Dependency Updates. The control is owned by the backend engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-061-01 | No scanning or ownership | Something went wrong: known vulnerability remains for months. Automate scanning and assign owners. | Automate scanning and assign owners. |
| ERR-061-02 | No test coverage | Something went wrong: upgrade breaks the app. Expand tests before major upgrades. | Expand tests before major upgrades. |
| ERR-061-03 | Lock file is stale | Something went wrong: transitive dependency vulnerability. Regenerate lock files regularly. | Regenerate lock files regularly. |

**User impact.** The symptom "Known vulnerability remains for months" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-061 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-062 - Least Privilege: error catalog

<a id="pr-062-least-privilege-error-catalog"></a>

**Context.** These errors belong to the deployment & development workflow control Least Privilege. The control is owned by the security engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-062-01 | Admin credentials used by a service | Something went wrong: compromised service deletes data. Scope the service account. | Scope the service account. |
| ERR-062-02 | Broad role assignment | Something went wrong: developer has production write access. Use just-in-time access. | Use just-in-time access. |
| ERR-062-03 | No rotation or review | Something went wrong: unused keys accumulate. Audit and revoke quarterly. | Audit and revoke quarterly. |

**User impact.** The symptom "Compromised service deletes data" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-062 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-063 - Git Branches: error catalog

<a id="pr-063-git-branches-error-catalog"></a>

**Context.** These errors belong to the deployment & development workflow control Git Branches. The control is owned by the engineering manager and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-063-01 | Direct pushes allowed | Something went wrong: broken main branch. Protect the branch. | Protect the branch. |
| ERR-063-02 | Admins are exempt | Something went wrong: review is bypassed. Enforce protection for admins where feasible. | Enforce protection for admins where feasible. |
| ERR-063-03 | No merge cadence | Something went wrong: long-lived branches diverge. Use short-lived branches and frequent merges. | Use short-lived branches and frequent merges. |

**User impact.** The symptom "Broken main branch" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-063 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-064 - Code Review: error catalog

<a id="pr-064-code-review-error-catalog"></a>

**Context.** These errors belong to the deployment & development workflow control Code Review. The control is owned by the engineering manager and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-064-01 | Reviews are rubber-stamped | Something went wrong: bugs reach production. Set clear criteria and require substantive review. | Set clear criteria and require substantive review. |
| ERR-064-02 | Large pull requests | Something went wrong: reviews take days. Keep changes small. | Keep changes small. |
| ERR-064-03 | Same reviewer always | Something went wrong: knowledge silos. Rotate reviewers. | Rotate reviewers. |

**User impact.** The symptom "Bugs reach production" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-064 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-065 - Tests: error catalog

<a id="pr-065-tests-error-catalog"></a>

**Context.** These errors belong to the deployment & development workflow control Tests. The control is owned by the qa engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-065-01 | No test for the changed path | Something went wrong: regression reaches production. Add tests before changing critical logic. | Add tests before changing critical logic. |
| ERR-065-02 | Timing or shared state | Something went wrong: tests are flaky. Isolate state and avoid sleeps. | Isolate state and avoid sleeps. |
| ERR-065-03 | Tests assert implementation details | Something went wrong: coverage is high but shallow. Test behavior, not internals. | Test behavior, not internals. |

**User impact.** The symptom "Regression reaches production" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-065 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-066 - CI/CD: error catalog

<a id="pr-066-ci-cd-error-catalog"></a>

**Context.** These errors belong to the deployment & development workflow control CI/CD. The control is owned by the platform engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-066-01 | Checks are optional | Something went wrong: broken code reaches main. Make checks required. | Make checks required. |
| ERR-066-02 | No caching or parallelization | Something went wrong: pipeline is slow. Cache and parallelize. | Cache and parallelize. |
| ERR-066-03 | No smoke test | Something went wrong: deploy succeeds but app fails. Add a post-deploy smoke test. | Add a post-deploy smoke test. |

**User impact.** The symptom "Broken code reaches main" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-066 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-067 - Staging: error catalog

<a id="pr-067-staging-error-catalog"></a>

**Context.** These errors belong to the deployment & development workflow control Staging. The control is owned by the platform engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-067-01 | Staging does not mirror production | Something went wrong: works in dev, fails in prod. Increase parity. | Increase parity. |
| ERR-067-02 | No access control | Something went wrong: staging is publicly accessible. Restrict access. | Restrict access. |
| ERR-067-03 | Data copied without anonymization | Something went wrong: staging data contains real pii. Anonymize. | Anonymize. |

**User impact.** The symptom "Works in dev, fails in prod" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-067 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-068 - Dev vs Prod: error catalog

<a id="pr-068-dev-vs-prod-error-catalog"></a>

**Context.** These errors belong to the deployment & development workflow control Dev vs Prod. The control is owned by the platform engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-068-01 | Shared database | Something went wrong: developer deletes production data. Separate environments. | Separate environments. |
| ERR-068-02 | Secrets copied to local | Something went wrong: production secrets leaked. Use secret managers. | Use secret managers. |
| ERR-068-03 | Ambiguous configuration | Something went wrong: wrong environment deployed. Require explicit environment selection. | Require explicit environment selection. |

**User impact.** The symptom "Developer deletes production data" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-068 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-069 - Preview Deploys: error catalog

<a id="pr-069-preview-deploys-error-catalog"></a>

**Context.** These errors belong to the deployment & development workflow control Preview Deploys. The control is owned by the platform engineer and is classified as P2.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-069-01 | No seed step | Something went wrong: preview shows stale data. Seed data on creation. | Seed data on creation. |
| ERR-069-02 | No access control | Something went wrong: preview is public. Protect it. | Protect it. |
| ERR-069-03 | No teardown | Something went wrong: previews accumulate. Delete on merge or close. | Delete on merge or close. |

**User impact.** The symptom "Preview shows stale data" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-069 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-070 - Seed Data: error catalog

<a id="pr-070-seed-data-error-catalog"></a>

**Context.** These errors belong to the deployment & development workflow control Seed Data. The control is owned by the backend engineer and is classified as P2.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-070-01 | No seed scripts | Something went wrong: new developer waits days for data. Create them. | Create them. |
| ERR-070-02 | Script is not idempotent | Something went wrong: seed creates duplicates. Use upserts. | Use upserts. |
| ERR-070-03 | Unsafe environment detection | Something went wrong: seed data reaches production. Guard with an environment check. | Guard with an environment check. |

**User impact.** The symptom "New developer waits days for data" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-070 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-071 - Versioning: error catalog

<a id="pr-071-versioning-error-catalog"></a>

**Context.** These errors belong to the deployment & development workflow control Versioning. The control is owned by the backend engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-071-01 | Breaking change without a version bump | Something went wrong: clients break unexpectedly. Increment the major version. | Increment the major version. |
| ERR-071-02 | No single source of version truth | Something went wrong: version drift. Automate versioning from the release pipeline. | Automate versioning from the release pipeline. |
| ERR-071-03 | No sunset policy | Something went wrong: old version supported forever. Publish a deprecation schedule. | Publish a deprecation schedule. |

**User impact.** The symptom "Clients break unexpectedly" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-071 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-072 - Changelogs: error catalog

<a id="pr-072-changelogs-error-catalog"></a>

**Context.** These errors belong to the deployment & development workflow control Changelogs. The control is owned by the product manager and is classified as P2.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-072-01 | No changelog | Something went wrong: users do not know about new features. Publish one. | Publish one. |
| ERR-072-02 | Only commit messages | Something went wrong: changelog is unreadable. Write user-facing notes. | Write user-facing notes. |
| ERR-072-03 | Overly specific disclosure | Something went wrong: security notes leak details. Summarize and link to the advisory. | Summarize and link to the advisory. |

**User impact.** The symptom "Users do not know about new features" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-072 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-073 - Infrastructure as Code: error catalog

<a id="pr-073-infrastructure-as-code-error-catalog"></a>

**Context.** These errors belong to the deployment & development workflow control Infrastructure as Code. The control is owned by the platform engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-073-01 | Manual dashboard changes | Something went wrong: environment cannot be recreated. Move to code. | Move to code. |
| ERR-073-02 | Local state file | Something went wrong: state is corrupted. Use remote state with locking. | Use remote state with locking. |
| ERR-073-03 | Hardcoded credentials | Something went wrong: secrets in code. Use a secret manager. | Use a secret manager. |

**User impact.** The symptom "Environment cannot be recreated" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-073 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-074 - DNS: error catalog

<a id="pr-074-dns-error-catalog"></a>

**Context.** These errors belong to the deployment & development workflow control DNS. The control is owned by the platform engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-074-01 | Incorrect record | Something went wrong: site goes down after a change. Validate and stage changes. | Validate and stage changes. |
| ERR-074-02 | TTL is too high | Something went wrong: migration cannot be rolled back. Lower TTL in advance. | Lower TTL in advance. |
| ERR-074-03 | MX record changed accidentally | Something went wrong: email stops working. Protect critical records. | Protect critical records. |

**User impact.** The symptom "Site goes down after a change" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-074 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-075 - SSL Renewal: error catalog

<a id="pr-075-ssl-renewal-error-catalog"></a>

**Context.** These errors belong to the deployment & development workflow control SSL Renewal. The control is owned by the platform engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-075-01 | No automated renewal | Something went wrong: certificate expires. Automate renewal. | Automate renewal. |
| ERR-075-02 | No monitoring | Something went wrong: renewal fails silently. Monitor expiry and alert. | Monitor expiry and alert. |
| ERR-075-03 | Chain is incomplete | Something went wrong: users see warnings. Install the full chain. | Install the full chain. |

**User impact.** The symptom "Certificate expires" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-075 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-076 - Email SPF + DKIM: error catalog

<a id="pr-076-email-spf-dkim-error-catalog"></a>

**Context.** These errors belong to the email, payments & billing control Email SPF + DKIM. The control is owned by the platform engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-076-01 | No SPF or DKIM | Something went wrong: password resets land in spam. Configure authentication. | Configure authentication. |
| ERR-076-02 | SPF too strict or incorrect | Something went wrong: mail is rejected. Fix the include list. | Fix the include list. |
| ERR-076-03 | No DMARC policy | Something went wrong: spoofing damages the brand. Publish DMARC. | Publish DMARC. |

**User impact.** The symptom "Password resets land in spam" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-076 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-077 - Stripe Webhooks: error catalog

<a id="pr-077-stripe-webhooks-error-catalog"></a>

**Context.** These errors belong to the email, payments & billing control Stripe Webhooks. The control is owned by the backend engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-077-01 | Redirect trusted instead of webhook | Something went wrong: user gets free access. Activate only from verified webhooks. | Activate only from verified webhooks. |
| ERR-077-02 | Invoice webhook not handled | Something went wrong: subscription does not renew. Handle invoice events. | Handle invoice events. |
| ERR-077-03 | Webhook retried | Something went wrong: duplicate extension. Make handlers idempotent. | Make handlers idempotent. |

**User impact.** The symptom "User gets free access" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-077 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-078 - Failed Payments: error catalog

<a id="pr-078-failed-payments-error-catalog"></a>

**Context.** These errors belong to the email, payments & billing control Failed Payments. The control is owned by the backend engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-078-01 | No dunning | Something went wrong: paying customer silently loses access. Retry and notify. | Retry and notify. |
| ERR-078-02 | No secure update link | Something went wrong: customer never updates the card. Send a link. | Send a link. |
| ERR-078-03 | No retention policy | Something went wrong: data deleted on failure. Preserve data and offer export. | Preserve data and offer export. |

**User impact.** The symptom "Paying customer silently loses access" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-078 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-079 - Refunds: error catalog

<a id="pr-079-refunds-error-catalog"></a>

**Context.** These errors belong to the email, payments & billing control Refunds. The control is owned by the backend engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-079-01 | Entitlement not revoked | Something went wrong: refund issued but access remains. Revoke on refund. | Revoke on refund. |
| ERR-079-02 | Tax and fees ignored | Something went wrong: partial refund miscalculated. Calculate from the net amount. | Calculate from the net amount. |
| ERR-079-03 | No email | Something went wrong: customer not notified. Send confirmation. | Send confirmation. |

**User impact.** The symptom "Refund issued but access remains" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-079 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-080 - Proration: error catalog

<a id="pr-080-proration-error-catalog"></a>

**Context.** These errors belong to the email, payments & billing control Proration. The control is owned by the backend engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-080-01 | No proration | Something went wrong: customer overcharged on upgrade. Enable proration. | Enable proration. |
| ERR-080-02 | Credit not applied | Something went wrong: customer undercharged on downgrade. Apply credits. | Apply credits. |
| ERR-080-03 | Tax applied before proration | Something went wrong: tax calculated on the wrong amount. Calculate after proration. | Calculate after proration. |

**User impact.** The symptom "Customer overcharged on upgrade" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-080 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-081 - Sales Tax and VAT: error catalog

<a id="pr-081-sales-tax-and-vat-error-catalog"></a>

**Context.** These errors belong to the email, payments & billing control Sales Tax and VAT. The control is owned by the finance lead and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-081-01 | Nexus not identified | Something went wrong: under-collected tax. Review nexus with a tax advisor. | Review nexus with a tax advisor. |
| ERR-081-02 | Location detected incorrectly | Something went wrong: customer charged wrong rate. Validate billing address. | Validate billing address. |
| ERR-081-03 | No stored calculation | Something went wrong: audit failure. Store the calculation. | Store the calculation. |

**User impact.** The symptom "Under-collected tax" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-081 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-082 - Invoices: error catalog

<a id="pr-082-invoices-error-catalog"></a>

**Context.** These errors belong to the email, payments & billing control Invoices. The control is owned by the backend engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-082-01 | Template is outdated | Something went wrong: invoice missing required fields. Update for each jurisdiction. | Update for each jurisdiction. |
| ERR-082-02 | No sequence lock | Something went wrong: invoice numbers duplicate. Use a database sequence. | Use a database sequence. |
| ERR-082-03 | No account link | Something went wrong: customer cannot download. Expose in billing history. | Expose in billing history. |

**User impact.** The symptom "Invoice missing required fields" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-082 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-083 - Usage Limits: error catalog

<a id="pr-083-usage-limits-error-catalog"></a>

**Context.** These errors belong to the email, payments & billing control Usage Limits. The control is owned by the backend engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-083-01 | Enforcement only in the UI | Something went wrong: free users exceed limits. Enforce server-side. | Enforce server-side. |
| ERR-083-02 | Non-atomic increments | Something went wrong: usage count drifts. Use atomic counters. | Use atomic counters. |
| ERR-083-03 | No warning | Something went wrong: users are surprised by the cap. Warn at 80% and 100%. | Warn at 80% and 100%. |

**User impact.** The symptom "Free users exceed limits" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-083 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-084 - Account Deletion: error catalog

<a id="pr-084-account-deletion-error-catalog"></a>

**Context.** These errors belong to the user data & privacy control Account Deletion. The control is owned by the backend engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-084-01 | Deletion only affects one table | Something went wrong: data remains after deletion. Map all data stores. | Map all data stores. |
| ERR-084-02 | No retention policy | Something went wrong: legal records deleted. Document and preserve required records. | Document and preserve required records. |
| ERR-084-03 | No self-service flow | Something went wrong: user cannot delete without support. Provide one. | Provide one. |

**User impact.** The symptom "Data remains after deletion" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-084 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-085 - Data Export: error catalog

<a id="pr-085-data-export-error-catalog"></a>

**Context.** These errors belong to the user data & privacy control Data Export. The control is owned by the backend engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-085-01 | Stores are not mapped | Something went wrong: export misses data. Inventory all data. | Inventory all data. |
| ERR-085-02 | Query not scoped | Something went wrong: export contains other users' data. Scope by user ID. | Scope by user ID. |
| ERR-085-03 | No expiry | Something went wrong: link remains valid forever. Use a signed URL with expiry. | Use a signed URL with expiry. |

**User impact.** The symptom "Export misses data" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-085 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-086 - Privacy Policy: error catalog

<a id="pr-086-privacy-policy-error-catalog"></a>

**Context.** These errors belong to the user data & privacy control Privacy Policy. The control is owned by the legal counsel and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-086-01 | No data map | Something went wrong: policy omits a data category. Create a data inventory. | Create a data inventory. |
| ERR-086-02 | No processor list | Something went wrong: third parties undisclosed. Document processors. | Document processors. |
| ERR-086-03 | No review cadence | Something went wrong: policy is outdated. Review quarterly. | Review quarterly. |

**User impact.** The symptom "Policy omits a data category" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-086 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-087 - Cookie Consent: error catalog

<a id="pr-087-cookie-consent-error-catalog"></a>

**Context.** These errors belong to the user data & privacy control Cookie Consent. The control is owned by the legal counsel and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-087-01 | Scripts load unconditionally | Something went wrong: trackers fire before consent. Gate them. | Gate them. |
| ERR-087-02 | No preference center | Something went wrong: consent cannot be withdrawn. Provide one. | Provide one. |
| ERR-087-03 | No audit trail | Something went wrong: consent record is missing. Persist consent with a version. | Persist consent with a version. |

**User impact.** The symptom "Trackers fire before consent" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-087 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-088 - Analytics: error catalog

<a id="pr-088-analytics-error-catalog"></a>

**Context.** These errors belong to the user data & privacy control Analytics. The control is owned by the product analyst and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-088-01 | Free-text properties | Something went wrong: pii leaks into analytics. Use enumerated properties and scrub. | Use enumerated properties and scrub. |
| ERR-088-02 | Inconsistent event naming | Something went wrong: funnels are unreliable. Use a tracking plan. | Use a tracking plan. |
| ERR-088-03 | No consent gate | Something went wrong: analytics loads without consent. Gate analytics. | Gate analytics. |

**User impact.** The symptom "PII leaks into analytics" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-088 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-089 - Accessibility: error catalog

<a id="pr-089-accessibility-error-catalog"></a>

**Context.** These errors belong to the user data & privacy control Accessibility. The control is owned by the product designer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-089-01 | No focus trap | Something went wrong: keyboard users cannot operate a modal. Implement a focus trap. | Implement a focus trap. |
| ERR-089-02 | Icon buttons lack labels | Something went wrong: screen reader announces nothing useful. Add accessible names. | Add accessible names. |
| ERR-089-03 | Low contrast | Something went wrong: text is unreadable. Meet 4.5:1. | Meet 4.5:1. |

**User impact.** The symptom "Keyboard users cannot operate a modal" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-089 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-090 - SEO Basics: error catalog

<a id="pr-090-seo-basics-error-catalog"></a>

**Context.** These errors belong to the user data & privacy control SEO Basics. The control is owned by the frontend engineer and is classified as P2.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-090-01 | Template missing dynamic values | Something went wrong: pages have duplicate titles. Use dynamic metadata. | Use dynamic metadata. |
| ERR-090-02 | No generation | Something went wrong: sitemap missing. Generate it. | Generate it. |
| ERR-090-03 | No OG image | Something went wrong: preview image missing. Create one. | Create one. |

**User impact.** The symptom "Pages have duplicate titles" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-090 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-091 - Prompt Injection: error catalog

<a id="pr-091-prompt-injection-error-catalog"></a>

**Context.** These errors belong to the ai application development control Prompt Injection. The control is owned by the ai engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-091-01 | No instruction hierarchy | Something went wrong: system prompt leaked. Add hierarchy and refusal tests. | Add hierarchy and refusal tests. |
| ERR-091-02 | No tool allowlist | Something went wrong: retrieved content triggers tool calls. Restrict tools and require approval. | Restrict tools and require approval. |
| ERR-091-03 | Secrets stored in prompts | Something went wrong: secrets in context are exfiltrated. Never place secrets in context. | Never place secrets in context. |

**User impact.** The symptom "System prompt leaked" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-091 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-092 - Token Costs: error catalog

<a id="pr-092-token-costs-error-catalog"></a>

**Context.** These errors belong to the ai application development control Token Costs. The control is owned by the ai engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-092-01 | No monitoring | Something went wrong: ai budget exhausted. Instrument and alert. | Instrument and alert. |
| ERR-092-02 | No per-user limits | Something went wrong: one user dominates cost. Add quotas. | Add quotas. |
| ERR-092-03 | Context is unbounded | Something went wrong: costs grow silently. Trim and summarize context. | Trim and summarize context. |

**User impact.** The symptom "AI budget exhausted" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-092 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-093 - Spend Caps: error catalog

<a id="pr-093-spend-caps-error-catalog"></a>

**Context.** These errors belong to the ai application development control Spend Caps. The control is owned by the finance lead and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-093-01 | No hard cap | Something went wrong: unexpected bill. Set one. | Set one. |
| ERR-093-02 | No fallback | Something went wrong: service stops silently at the cap. Add a fallback model or message. | Add a fallback model or message. |
| ERR-093-03 | No forecast | Something went wrong: cap too low for launch. Estimate usage before launch. | Estimate usage before launch. |

**User impact.** The symptom "Unexpected bill" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-093 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-094 - Context Limits: error catalog

<a id="pr-094-context-limits-error-catalog"></a>

**Context.** These errors belong to the ai application development control Context Limits. The control is owned by the ai engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-094-01 | No trimming | Something went wrong: request fails with context length error. Summarize and trim. | Summarize and trim. |
| ERR-094-02 | Aggressive truncation | Something went wrong: summary loses critical details. Use structured summaries. | Use structured summaries. |
| ERR-094-03 | Context not reduced | Something went wrong: costs remain high. Retrieve fewer, more relevant chunks. | Retrieve fewer, more relevant chunks. |

**User impact.** The symptom "Request fails with context length error" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-094 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-095 - Model Fallbacks: error catalog

<a id="pr-095-model-fallbacks-error-catalog"></a>

**Context.** These errors belong to the ai application development control Model Fallbacks. The control is owned by the ai engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-095-01 | No fallback | Something went wrong: feature unavailable during a provider outage. Add one. | Add one. |
| ERR-095-02 | Model capability mismatch | Something went wrong: fallback produces poor results. Choose a comparable model. | Choose a comparable model. |
| ERR-095-03 | No cost comparison | Something went wrong: fallback costs more. Monitor fallback spend. | Monitor fallback spend. |

**User impact.** The symptom "Feature unavailable during a provider outage" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-095 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-096 - Streaming: error catalog

<a id="pr-096-streaming-error-catalog"></a>

**Context.** These errors belong to the ai application development control Streaming. The control is owned by the ai engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-096-01 | Streaming not implemented | Something went wrong: no output until completion. Stream. | Stream. |
| ERR-096-02 | Unthrottled updates | Something went wrong: screen reader overload. Throttle announcements. | Throttle announcements. |
| ERR-096-03 | No completion marker | Something went wrong: partial output is treated as final. Mark completion clearly. | Mark completion clearly. |

**User impact.** The symptom "No output until completion" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-096 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-097 - Provider Rate Limits: error catalog

<a id="pr-097-provider-rate-limits-error-catalog"></a>

**Context.** These errors belong to the ai application development control Provider Rate Limits. The control is owned by the ai engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-097-01 | 429 not handled | Something went wrong: users see rate-limit errors. Queue and retry. | Queue and retry. |
| ERR-097-02 | Immediate retries | Something went wrong: retry storm. Backoff and jitter. | Backoff and jitter. |
| ERR-097-03 | No prioritization | Something went wrong: batch work starves user requests. Prioritize interactive traffic. | Prioritize interactive traffic. |

**User impact.** The symptom "Users see rate-limit errors" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-097 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-098 - Evals: error catalog

<a id="pr-098-evals-error-catalog"></a>

**Context.** These errors belong to the ai application development control Evals. The control is owned by the ai engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-098-01 | No eval suite | Something went wrong: quality regresses silently. Build one. | Build one. |
| ERR-098-02 | Cases lack real examples | Something went wrong: evals are too easy. Use production samples. | Use production samples. |
| ERR-098-03 | Single LLM grader | Something went wrong: judge is unreliable. Use multiple graders and human spot checks. | Use multiple graders and human spot checks. |

**User impact.** The symptom "Quality regresses silently" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-098 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-099 - Hallucination Checks: error catalog

<a id="pr-099-hallucination-checks-error-catalog"></a>

**Context.** These errors belong to the ai application development control Hallucination Checks. The control is owned by the ai engineer and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-099-01 | No grounding | Something went wrong: confident but wrong answer. Retrieve and cite. | Retrieve and cite. |
| ERR-099-02 | No schema validation | Something went wrong: broken json. Validate and retry. | Validate and retry. |
| ERR-099-03 | No source verification | Something went wrong: citations are fabricated. Only cite retrieved documents. | Only cite retrieved documents. |

**User impact.** The symptom "Confident but wrong answer" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-099 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-100 - Embeddings: error catalog

<a id="pr-100-embeddings-error-catalog"></a>

**Context.** These errors belong to the ai application development control Embeddings. The control is owned by the ai engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-100-01 | Poor chunking or embedding model | Something went wrong: relevant content is not retrieved. Tune chunk size and evaluate. | Tune chunk size and evaluate. |
| ERR-100-02 | No approximate index | Something went wrong: search is slow. Use an ANN index. | Use an ANN index. |
| ERR-100-03 | Embeddings regenerated unnecessarily | Something went wrong: costs are high. Cache and deduplicate. | Cache and deduplicate. |

**User impact.** The symptom "Relevant content is not retrieved" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-100 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-101 - Vector Search: error catalog

<a id="pr-101-vector-search-error-catalog"></a>

**Context.** These errors belong to the ai application development control Vector Search. The control is owned by the ai engineer and is classified as P1.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-101-01 | No authorization filter | Something went wrong: private data leaks into answers. Filter by tenant and ACL. | Filter by tenant and ACL. |
| ERR-101-02 | Threshold too low | Something went wrong: irrelevant chunks retrieved. Raise the threshold and rerank. | Raise the threshold and rerank. |
| ERR-101-03 | Exact IDs not matched | Something went wrong: hybrid search missing. Combine vector and keyword search. | Combine vector and keyword search. |

**User impact.** The symptom "Private data leaks into answers" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-101 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-102 - Caching AI Answers: error catalog

<a id="pr-102-caching-ai-answers-error-catalog"></a>

**Context.** These errors belong to the ai application development control Caching AI Answers. The control is owned by the ai engineer and is classified as P2.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-102-01 | Cache key omits tenant | Something went wrong: users receive another tenant's answer. Include tenant and permissions. | Include tenant and permissions. |
| ERR-102-02 | No invalidation | Something went wrong: stale answer after source update. Invalidate on source change. | Invalidate on source change. |
| ERR-102-03 | Queries are too varied | Something went wrong: cache hit rate is low. Normalize and use semantic caching cautiously. | Normalize and use semantic caching cautiously. |

**User impact.** The symptom "Users receive another tenant's answer" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-102 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

## PR-103 - Disaster Recovery Drills: error catalog

<a id="pr-103-disaster-recovery-drills-error-catalog"></a>

**Context.** These errors belong to the disaster recovery control Disaster Recovery Drills. The control is owned by the engineering manager and is classified as P0.

| Code | Trigger | Draft user message | Recovery action |
| --- | --- | --- | --- |
| ERR-103-01 | No rehearsal | Something went wrong: team freezes during a real outage. Run drills. | Run drills. |
| ERR-103-02 | No offline copy | Something went wrong: secrets unavailable during recovery. Store encrypted break-glass credentials. | Store encrypted break-glass credentials. |
| ERR-103-03 | No review after changes | Something went wrong: runbook is outdated. Update quarterly. | Update quarterly. |

**User impact.** The symptom "Team freezes during a real outage" can block the user's task and erode trust if the message is vague or the recovery path is missing.

**Support guidance.** Ask for the reference ID, reproduce the trigger in a production-like environment, and confirm whether the user's data is safe before offering a retry. See PR-103 for the full control and verification steps.

**Writing guidance.** Replace the generic phrasing with a specific cause where it helps recovery. Never expose stack traces, database details, or internal URLs. Tell the user whether their data is safe and what to do next.

**Total error conditions.** 309

# Part II - The AI Coding Skill System

<a id="part-ii-the-ai-coding-skill-system"></a>

Part II turns the reference manual into an operating system for coding agents. It defines what a skill is, when to activate it, how to compose skills into workflows, and how to evaluate and maintain the library. The 76 skills that follow are original syntheses informed by the repositories researched in Volume 23; they are not copies of those repositories.

The skill system is designed to be selective. A coding agent should not load every skill for every task. Activation is based on the task, the project context, and the risk. The routing matrix in this volume makes that selection explicit and auditable.
