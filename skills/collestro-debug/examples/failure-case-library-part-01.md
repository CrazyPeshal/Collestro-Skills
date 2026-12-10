# Volume 12 - Failure Case Library (309 Failure Cases) (Part 1 of 4)

# Volume 12 - Failure case library

<a id="volume-12-failure-case-library"></a>

This volume contains three hundred nine failure cases derived from the production controls. Each case describes a symptom, a cause, a detection signal, a remediation, and a prevention. The cases are written as diagnostic stories: they help an engineer recognize a problem before it becomes an incident.

Use the library during incident review, on-call training, and pre-mortem exercises. The goal is not to memorize every case but to build the habit of connecting a symptom to a system condition.

## Case 1: Indexes - Query latency grows with table size

<a id="case-1-indexes-query-latency-grows-with-table-size"></a>

**Context.** This case concerns the symptom "Query latency grows with table size" in the database & data management control Indexes. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Query latency grows with table size

**Cause.** Missing index on the filter or sort column

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Add the index and re-test the execution plan.

**Prevention.** Identify the queries behind the slowest endpoints and the columns in their WHERE, JOIN, and ORDER BY clauses. See the full implementation sequence in PR-001.

| Field | Value |
| --- | --- |
| Control | PR-001 - Indexes |
| Category | Database & Data Management |
| SLO | p95 query latency for indexed paths: Under 100 ms at production scale |
| First verification | Confirm the execution plan uses an index scan rather than a sequential scan. |
| Related controls | PR-002, PR-014, PR-018 |

## Case 2: Indexes - Write throughput drops after indexing

<a id="case-2-indexes-write-throughput-drops-after-indexing"></a>

**Context.** This case concerns the symptom "Write throughput drops after indexing" in the database & data management control Indexes. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Write throughput drops after indexing

**Cause.** Too many indexes on a write-heavy table

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Remove unused indexes and consolidate duplicates.

**Prevention.** Identify the queries behind the slowest endpoints and the columns in their WHERE, JOIN, and ORDER BY clauses. See the full implementation sequence in PR-001.

| Field | Value |
| --- | --- |
| Control | PR-001 - Indexes |
| Category | Database & Data Management |
| SLO | p95 query latency for indexed paths: Under 100 ms at production scale |
| First verification | Confirm the execution plan uses an index scan rather than a sequential scan. |
| Related controls | PR-002, PR-014, PR-018 |

## Case 3: Indexes - Index is never used

<a id="case-3-indexes-index-is-never-used"></a>

**Context.** This case concerns the symptom "Index is never used" in the database & data management control Indexes. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Index is never used

**Cause.** Leading column does not match the query

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Reorder the composite index to match the predicate.

**Prevention.** Identify the queries behind the slowest endpoints and the columns in their WHERE, JOIN, and ORDER BY clauses. See the full implementation sequence in PR-001.

| Field | Value |
| --- | --- |
| Control | PR-001 - Indexes |
| Category | Database & Data Management |
| SLO | p95 query latency for indexed paths: Under 100 ms at production scale |
| First verification | Confirm the execution plan uses an index scan rather than a sequential scan. |
| Related controls | PR-002, PR-014, PR-018 |

## Case 4: N+1 Queries - Page latency scales with row count

<a id="case-4-n-1-queries-page-latency-scales-with-row-count"></a>

**Context.** This case concerns the symptom "Page latency scales with row count" in the database & data management control N+1 Queries. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Page latency scales with row count

**Cause.** Per-item queries inside a loop

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Batch related data into one query.

**Prevention.** Enable query logging or an ORM debug mode in staging. See the full implementation sequence in PR-002.

| Field | Value |
| --- | --- |
| Control | PR-002 - N+1 Queries |
| Category | Database & Data Management |
| SLO | Queries per page request: Bounded and independent of list size |
| First verification | Count queries per request before and after the change. |
| Related controls | PR-003, PR-018, PR-033 |

## Case 5: N+1 Queries - Connection pool exhaustion under load

<a id="case-5-n-1-queries-connection-pool-exhaustion-under-load"></a>

**Context.** This case concerns the symptom "Connection pool exhaustion under load" in the database & data management control N+1 Queries. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Connection pool exhaustion under load

**Cause.** Too many simultaneous queries

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Use a data loader and connection pooling.

**Prevention.** Enable query logging or an ORM debug mode in staging. See the full implementation sequence in PR-002.

| Field | Value |
| --- | --- |
| Control | PR-002 - N+1 Queries |
| Category | Database & Data Management |
| SLO | Queries per page request: Bounded and independent of list size |
| First verification | Count queries per request before and after the change. |
| Related controls | PR-003, PR-018, PR-033 |

## Case 6: N+1 Queries - Missing related data after batching

<a id="case-6-n-1-queries-missing-related-data-after-batching"></a>

**Context.** This case concerns the symptom "Missing related data after batching" in the database & data management control N+1 Queries. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Missing related data after batching

**Cause.** Join condition excludes null relations

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Use a left join and handle missing values.

**Prevention.** Enable query logging or an ORM debug mode in staging. See the full implementation sequence in PR-002.

| Field | Value |
| --- | --- |
| Control | PR-002 - N+1 Queries |
| Category | Database & Data Management |
| SLO | Queries per page request: Bounded and independent of list size |
| First verification | Count queries per request before and after the change. |
| Related controls | PR-003, PR-018, PR-033 |

## Case 7: Connection Pooling - Database refuses connections under load

<a id="case-7-connection-pooling-database-refuses-connections-under-load"></a>

**Context.** This case concerns the symptom "Database refuses connections under load" in the database & data management control Connection Pooling. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Database refuses connections under load

**Cause.** Pool size times instances exceeds the database limit

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Reduce pool size or add a pooler.

**Prevention.** Configure a pool with minimum and maximum connections. See the full implementation sequence in PR-003.

| Field | Value |
| --- | --- |
| Control | PR-003 - Connection Pooling |
| Category | Database & Data Management |
| SLO | Pool wait time: Under 50 ms at p95 |
| First verification | Confirm the application reuses connections across requests. |
| Related controls | PR-001, PR-018, PR-038 |

## Case 8: Connection Pooling - Requests hang when the pool is exhausted

<a id="case-8-connection-pooling-requests-hang-when-the-pool-is-exhausted"></a>

**Context.** This case concerns the symptom "Requests hang when the pool is exhausted" in the database & data management control Connection Pooling. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Requests hang when the pool is exhausted

**Cause.** No connection timeout configured

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Set a connection timeout and fail fast.

**Prevention.** Configure a pool with minimum and maximum connections. See the full implementation sequence in PR-003.

| Field | Value |
| --- | --- |
| Control | PR-003 - Connection Pooling |
| Category | Database & Data Management |
| SLO | Pool wait time: Under 50 ms at p95 |
| First verification | Confirm the application reuses connections across requests. |
| Related controls | PR-001, PR-018, PR-038 |

## Case 9: Connection Pooling - Stale connections after a failover

<a id="case-9-connection-pooling-stale-connections-after-a-failover"></a>

**Context.** This case concerns the symptom "Stale connections after a failover" in the database & data management control Connection Pooling. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Stale connections after a failover

**Cause.** Connections are not validated or recycled

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Set lifetime and validation.

**Prevention.** Configure a pool with minimum and maximum connections. See the full implementation sequence in PR-003.

| Field | Value |
| --- | --- |
| Control | PR-003 - Connection Pooling |
| Category | Database & Data Management |
| SLO | Pool wait time: Under 50 ms at p95 |
| First verification | Confirm the application reuses connections across requests. |
| Related controls | PR-001, PR-018, PR-038 |

## Case 10: Migrations - Production schema drifts from staging

<a id="case-10-migrations-production-schema-drifts-from-staging"></a>

**Context.** This case concerns the symptom "Production schema drifts from staging" in the database & data management control Migrations. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Production schema drifts from staging

**Cause.** Manual changes applied only in production

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Ban manual changes and reconcile schemas.

**Prevention.** Adopt a migration tool with versioned files. See the full implementation sequence in PR-004.

| Field | Value |
| --- | --- |
| Control | PR-004 - Migrations |
| Category | Database & Data Management |
| SLO | Schema drift incidents: Zero per quarter |
| First verification | Run the full migration history on an empty database. |
| Related controls | PR-005, PR-067, PR-075 |

## Case 11: Migrations - Deployment fails after migration

<a id="case-11-migrations-deployment-fails-after-migration"></a>

**Context.** This case concerns the symptom "Deployment fails after migration" in the database & data management control Migrations. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Deployment fails after migration

**Cause.** Application expects a column that does not exist yet

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Migrate before deploying the new version.

**Prevention.** Adopt a migration tool with versioned files. See the full implementation sequence in PR-004.

| Field | Value |
| --- | --- |
| Control | PR-004 - Migrations |
| Category | Database & Data Management |
| SLO | Schema drift incidents: Zero per quarter |
| First verification | Run the full migration history on an empty database. |
| Related controls | PR-005, PR-067, PR-075 |

## Case 12: Migrations - Irreversible migration

<a id="case-12-migrations-irreversible-migration"></a>

**Context.** This case concerns the symptom "Irreversible migration" in the database & data management control Migrations. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Irreversible migration

**Cause.** Drop column without a backup or staged rollout

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Stage destructive changes across releases.

**Prevention.** Adopt a migration tool with versioned files. See the full implementation sequence in PR-004.

| Field | Value |
| --- | --- |
| Control | PR-004 - Migrations |
| Category | Database & Data Management |
| SLO | Schema drift incidents: Zero per quarter |
| First verification | Run the full migration history on an empty database. |
| Related controls | PR-005, PR-067, PR-075 |

## Case 13: Migration Rollbacks - Cannot roll back after a bad migration

<a id="case-13-migration-rollbacks-cannot-roll-back-after-a-bad-migration"></a>

**Context.** This case concerns the symptom "Cannot roll back after a bad migration" in the database & data management control Migration Rollbacks. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Cannot roll back after a bad migration

**Cause.** No down migration or data backup

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Create a reversal plan before applying.

**Prevention.** Classify each migration as reversible, irreversible, or staged. See the full implementation sequence in PR-005.

| Field | Value |
| --- | --- |
| Control | PR-005 - Migration Rollbacks |
| Category | Database & Data Management |
| SLO | Recovery time from a bad migration: Under 15 minutes |
| First verification | Test the rollback path in staging with production-like data. |
| Related controls | PR-004, PR-042, PR-103 |

## Case 14: Migration Rollbacks - Rollback loses new data

<a id="case-14-migration-rollbacks-rollback-loses-new-data"></a>

**Context.** This case concerns the symptom "Rollback loses new data" in the database & data management control Migration Rollbacks. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Rollback loses new data

**Cause.** Down migration drops a populated column

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Copy data to a backup table first.

**Prevention.** Classify each migration as reversible, irreversible, or staged. See the full implementation sequence in PR-005.

| Field | Value |
| --- | --- |
| Control | PR-005 - Migration Rollbacks |
| Category | Database & Data Management |
| SLO | Recovery time from a bad migration: Under 15 minutes |
| First verification | Test the rollback path in staging with production-like data. |
| Related controls | PR-004, PR-042, PR-103 |

## Case 15: Migration Rollbacks - Application and schema are incompatible

<a id="case-15-migration-rollbacks-application-and-schema-are-incompatible"></a>

**Context.** This case concerns the symptom "Application and schema are incompatible" in the database & data management control Migration Rollbacks. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Application and schema are incompatible

**Cause.** Deployment order is wrong

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Deploy backward-compatible code first.

**Prevention.** Classify each migration as reversible, irreversible, or staged. See the full implementation sequence in PR-005.

| Field | Value |
| --- | --- |
| Control | PR-005 - Migration Rollbacks |
| Category | Database & Data Management |
| SLO | Recovery time from a bad migration: Under 15 minutes |
| First verification | Test the rollback path in staging with production-like data. |
| Related controls | PR-004, PR-042, PR-103 |

## Case 16: Backups - No backup available when needed

<a id="case-16-backups-no-backup-available-when-needed"></a>

**Context.** This case concerns the symptom "No backup available when needed" in the database & data management control Backups. The control is owned by the site reliability engineer and is classified as P0.

**Symptom.** No backup available when needed

**Cause.** Backup job silently failed

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Add success monitoring and alerting.

**Prevention.** Enable automated daily backups with point-in-time recovery if available. See the full implementation sequence in PR-006.

| Field | Value |
| --- | --- |
| Control | PR-006 - Backups |
| Category | Database & Data Management |
| SLO | Backup success rate: 100% of scheduled jobs |
| First verification | Confirm a backup exists for every day in the retention window. |
| Related controls | PR-007, PR-103, PR-084 |

## Case 17: Backups - Backup destroyed with the primary

<a id="case-17-backups-backup-destroyed-with-the-primary"></a>

**Context.** This case concerns the symptom "Backup destroyed with the primary" in the database & data management control Backups. The control is owned by the site reliability engineer and is classified as P0.

**Symptom.** Backup destroyed with the primary

**Cause.** Same region or account

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Replicate to a separate location.

**Prevention.** Enable automated daily backups with point-in-time recovery if available. See the full implementation sequence in PR-006.

| Field | Value |
| --- | --- |
| Control | PR-006 - Backups |
| Category | Database & Data Management |
| SLO | Backup success rate: 100% of scheduled jobs |
| First verification | Confirm a backup exists for every day in the retention window. |
| Related controls | PR-007, PR-103, PR-084 |

## Case 18: Backups - Restore fails

<a id="case-18-backups-restore-fails"></a>

**Context.** This case concerns the symptom "Restore fails" in the database & data management control Backups. The control is owned by the site reliability engineer and is classified as P0.

**Symptom.** Restore fails

**Cause.** Backup is corrupt or incomplete

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Test restores regularly.

**Prevention.** Enable automated daily backups with point-in-time recovery if available. See the full implementation sequence in PR-006.

| Field | Value |
| --- | --- |
| Control | PR-006 - Backups |
| Category | Database & Data Management |
| SLO | Backup success rate: 100% of scheduled jobs |
| First verification | Confirm a backup exists for every day in the retention window. |
| Related controls | PR-007, PR-103, PR-084 |

## Case 19: Testing a Restore - Restore fails during an incident

<a id="case-19-testing-a-restore-restore-fails-during-an-incident"></a>

**Context.** This case concerns the symptom "Restore fails during an incident" in the database & data management control Testing a Restore. The control is owned by the site reliability engineer and is classified as P0.

**Symptom.** Restore fails during an incident

**Cause.** Corrupt or incomplete backup

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Test restores monthly and keep multiple generations.

**Prevention.** Schedule a monthly restore drill. See the full implementation sequence in PR-007.

| Field | Value |
| --- | --- |
| Control | PR-007 - Testing a Restore |
| Category | Database & Data Management |
| SLO | Restore test frequency: Monthly, with documented results |
| First verification | Confirm the restore completes without errors. |
| Related controls | PR-006, PR-103 |

## Case 20: Testing a Restore - Restore takes too long

<a id="case-20-testing-a-restore-restore-takes-too-long"></a>

**Context.** This case concerns the symptom "Restore takes too long" in the database & data management control Testing a Restore. The control is owned by the site reliability engineer and is classified as P0.

**Symptom.** Restore takes too long

**Cause.** Backup is too large or restore is single-threaded

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Use incremental backups or parallel restore.

**Prevention.** Schedule a monthly restore drill. See the full implementation sequence in PR-007.

| Field | Value |
| --- | --- |
| Control | PR-007 - Testing a Restore |
| Category | Database & Data Management |
| SLO | Restore test frequency: Monthly, with documented results |
| First verification | Confirm the restore completes without errors. |
| Related controls | PR-006, PR-103 |

## Case 21: Testing a Restore - Restored data is stale

<a id="case-21-testing-a-restore-restored-data-is-stale"></a>

**Context.** This case concerns the symptom "Restored data is stale" in the database & data management control Testing a Restore. The control is owned by the site reliability engineer and is classified as P0.

**Symptom.** Restored data is stale

**Cause.** Backup schedule is too infrequent

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Increase frequency or add point-in-time recovery.

**Prevention.** Schedule a monthly restore drill. See the full implementation sequence in PR-007.

| Field | Value |
| --- | --- |
| Control | PR-007 - Testing a Restore |
| Category | Database & Data Management |
| SLO | Restore test frequency: Monthly, with documented results |
| First verification | Confirm the restore completes without errors. |
| Related controls | PR-006, PR-103 |

## Case 22: Transactions - Order exists without payment

<a id="case-22-transactions-order-exists-without-payment"></a>

**Context.** This case concerns the symptom "Order exists without payment" in the database & data management control Transactions. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Order exists without payment

**Cause.** Writes are not atomic

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Wrap the flow in a transaction.

**Prevention.** Identify operations that touch multiple tables or services. See the full implementation sequence in PR-008.

| Field | Value |
| --- | --- |
| Control | PR-008 - Transactions |
| Category | Database & Data Management |
| SLO | Partial-write incidents: Zero per quarter |
| First verification | Force a failure after the first write and confirm no data persists. |
| Related controls | PR-009, PR-010, PR-022 |

## Case 23: Transactions - Inventory oversells

<a id="case-23-transactions-inventory-oversells"></a>

**Context.** This case concerns the symptom "Inventory oversells" in the database & data management control Transactions. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Inventory oversells

**Cause.** Read and write are not isolated

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Use row locking or a serializable transaction.

**Prevention.** Identify operations that touch multiple tables or services. See the full implementation sequence in PR-008.

| Field | Value |
| --- | --- |
| Control | PR-008 - Transactions |
| Category | Database & Data Management |
| SLO | Partial-write incidents: Zero per quarter |
| First verification | Force a failure after the first write and confirm no data persists. |
| Related controls | PR-009, PR-010, PR-022 |

## Case 24: Transactions - Deadlocks under load

<a id="case-24-transactions-deadlocks-under-load"></a>

**Context.** This case concerns the symptom "Deadlocks under load" in the database & data management control Transactions. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Deadlocks under load

**Cause.** Transactions acquire locks in different orders

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Acquire locks in a consistent order.

**Prevention.** Identify operations that touch multiple tables or services. See the full implementation sequence in PR-008.

| Field | Value |
| --- | --- |
| Control | PR-008 - Transactions |
| Category | Database & Data Management |
| SLO | Partial-write incidents: Zero per quarter |
| First verification | Force a failure after the first write and confirm no data persists. |
| Related controls | PR-009, PR-010, PR-022 |

## Case 25: Race Conditions - Overselling during a flash sale

<a id="case-25-race-conditions-overselling-during-a-flash-sale"></a>

**Context.** This case concerns the symptom "Overselling during a flash sale" in the database & data management control Race Conditions. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Overselling during a flash sale

**Cause.** Non-atomic check then update

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Use an atomic conditional update.

**Prevention.** Map operations where two users can act on the same record. See the full implementation sequence in PR-009.

| Field | Value |
| --- | --- |
| Control | PR-009 - Race Conditions |
| Category | Database & Data Management |
| SLO | Oversell and duplicate-charge incidents: Zero |
| First verification | Fire 50 parallel purchase requests for 10 units and confirm exactly 10 succeed. |
| Related controls | PR-008, PR-010, PR-022 |

## Case 26: Race Conditions - Duplicate payment

<a id="case-26-race-conditions-duplicate-payment"></a>

**Context.** This case concerns the symptom "Duplicate payment" in the database & data management control Race Conditions. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Duplicate payment

**Cause.** Retry after a timeout creates a second charge

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Use an idempotency key.

**Prevention.** Map operations where two users can act on the same record. See the full implementation sequence in PR-009.

| Field | Value |
| --- | --- |
| Control | PR-009 - Race Conditions |
| Category | Database & Data Management |
| SLO | Oversell and duplicate-charge incidents: Zero |
| First verification | Fire 50 parallel purchase requests for 10 units and confirm exactly 10 succeed. |
| Related controls | PR-008, PR-010, PR-022 |

## Case 27: Race Conditions - Lost update

<a id="case-27-race-conditions-lost-update"></a>

**Context.** This case concerns the symptom "Lost update" in the database & data management control Race Conditions. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Lost update

**Cause.** Two writes overwrite each other

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Use version checks or row locks.

**Prevention.** Map operations where two users can act on the same record. See the full implementation sequence in PR-009.

| Field | Value |
| --- | --- |
| Control | PR-009 - Race Conditions |
| Category | Database & Data Management |
| SLO | Oversell and duplicate-charge incidents: Zero |
| First verification | Fire 50 parallel purchase requests for 10 units and confirm exactly 10 succeed. |
| Related controls | PR-008, PR-010, PR-022 |

## Case 28: Row Locking - Incorrect balance after concurrent transfers

<a id="case-28-row-locking-incorrect-balance-after-concurrent-transfers"></a>

**Context.** This case concerns the symptom "Incorrect balance after concurrent transfers" in the database & data management control Row Locking. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Incorrect balance after concurrent transfers

**Cause.** No lock on the account row

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Add SELECT FOR UPDATE.

**Prevention.** Identify rows with high-contention updates. See the full implementation sequence in PR-010.

| Field | Value |
| --- | --- |
| Control | PR-010 - Row Locking |
| Category | Database & Data Management |
| SLO | Lock wait p95: Under 100 ms |
| First verification | Run parallel transfers and confirm the final balance is correct. |
| Related controls | PR-008, PR-009, PR-018 |

## Case 29: Row Locking - Requests hang under contention

<a id="case-29-row-locking-requests-hang-under-contention"></a>

**Context.** This case concerns the symptom "Requests hang under contention" in the database & data management control Row Locking. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Requests hang under contention

**Cause.** Long transactions holding locks

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Shorten the transaction and add a timeout.

**Prevention.** Identify rows with high-contention updates. See the full implementation sequence in PR-010.

| Field | Value |
| --- | --- |
| Control | PR-010 - Row Locking |
| Category | Database & Data Management |
| SLO | Lock wait p95: Under 100 ms |
| First verification | Run parallel transfers and confirm the final balance is correct. |
| Related controls | PR-008, PR-009, PR-018 |

## Case 30: Row Locking - Deadlocks

<a id="case-30-row-locking-deadlocks"></a>

**Context.** This case concerns the symptom "Deadlocks" in the database & data management control Row Locking. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Deadlocks

**Cause.** Inconsistent lock ordering

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Always lock rows in the same order.

**Prevention.** Identify rows with high-contention updates. See the full implementation sequence in PR-010.

| Field | Value |
| --- | --- |
| Control | PR-010 - Row Locking |
| Category | Database & Data Management |
| SLO | Lock wait p95: Under 100 ms |
| First verification | Run parallel transfers and confirm the final balance is correct. |
| Related controls | PR-008, PR-009, PR-018 |

## Case 31: Unique Constraints - Duplicate accounts created

<a id="case-31-unique-constraints-duplicate-accounts-created"></a>

**Context.** This case concerns the symptom "Duplicate accounts created" in the database & data management control Unique Constraints. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Duplicate accounts created

**Cause.** Uniqueness enforced only in the application

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Add a database constraint.

**Prevention.** Identify columns that must be unique. See the full implementation sequence in PR-011.

| Field | Value |
| --- | --- |
| Control | PR-011 - Unique Constraints |
| Category | Database & Data Management |
| SLO | Duplicate key violations reaching users: Zero |
| First verification | Attempt to insert a duplicate and confirm the database rejects it. |
| Related controls | PR-004, PR-009, PR-048 |

## Case 32: Unique Constraints - Migration fails on existing duplicates

<a id="case-32-unique-constraints-migration-fails-on-existing-duplicates"></a>

**Context.** This case concerns the symptom "Migration fails on existing duplicates" in the database & data management control Unique Constraints. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Migration fails on existing duplicates

**Cause.** No deduplication before constraint

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Deduplicate first.

**Prevention.** Identify columns that must be unique. See the full implementation sequence in PR-011.

| Field | Value |
| --- | --- |
| Control | PR-011 - Unique Constraints |
| Category | Database & Data Management |
| SLO | Duplicate key violations reaching users: Zero |
| First verification | Attempt to insert a duplicate and confirm the database rejects it. |
| Related controls | PR-004, PR-009, PR-048 |

## Case 33: Unique Constraints - Case-variant duplicates

<a id="case-33-unique-constraints-case-variant-duplicates"></a>

**Context.** This case concerns the symptom "Case-variant duplicates" in the database & data management control Unique Constraints. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Case-variant duplicates

**Cause.** Case-sensitive comparison

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Use a functional unique index on lower(email).

**Prevention.** Identify columns that must be unique. See the full implementation sequence in PR-011.

| Field | Value |
| --- | --- |
| Control | PR-011 - Unique Constraints |
| Category | Database & Data Management |
| SLO | Duplicate key violations reaching users: Zero |
| First verification | Attempt to insert a duplicate and confirm the database rejects it. |
| Related controls | PR-004, PR-009, PR-048 |

## Case 34: Foreign Keys - Orders reference deleted users

<a id="case-34-foreign-keys-orders-reference-deleted-users"></a>

**Context.** This case concerns the symptom "Orders reference deleted users" in the database & data management control Foreign Keys. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Orders reference deleted users

**Cause.** No foreign key

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Add a constraint with a deliberate delete policy.

**Prevention.** Review every one-to-many relationship. See the full implementation sequence in PR-012.

| Field | Value |
| --- | --- |
| Control | PR-012 - Foreign Keys |
| Category | Database & Data Management |
| SLO | Orphaned record incidents: Zero |
| First verification | Attempt to insert a child with a missing parent and confirm rejection. |
| Related controls | PR-004, PR-013, PR-084 |

## Case 35: Foreign Keys - Orphaned records block migration

<a id="case-35-foreign-keys-orphaned-records-block-migration"></a>

**Context.** This case concerns the symptom "Orphaned records block migration" in the database & data management control Foreign Keys. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Orphaned records block migration

**Cause.** Existing invalid data

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Backfill or delete orphans first.

**Prevention.** Review every one-to-many relationship. See the full implementation sequence in PR-012.

| Field | Value |
| --- | --- |
| Control | PR-012 - Foreign Keys |
| Category | Database & Data Management |
| SLO | Orphaned record incidents: Zero |
| First verification | Attempt to insert a child with a missing parent and confirm rejection. |
| Related controls | PR-004, PR-013, PR-084 |

## Case 36: Foreign Keys - Cascade deletes remove too much

<a id="case-36-foreign-keys-cascade-deletes-remove-too-much"></a>

**Context.** This case concerns the symptom "Cascade deletes remove too much" in the database & data management control Foreign Keys. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Cascade deletes remove too much

**Cause.** ON DELETE CASCADE chosen carelessly

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Use RESTRICT or SET NULL where appropriate.

**Prevention.** Review every one-to-many relationship. See the full implementation sequence in PR-012.

| Field | Value |
| --- | --- |
| Control | PR-012 - Foreign Keys |
| Category | Database & Data Management |
| SLO | Orphaned record incidents: Zero |
| First verification | Attempt to insert a child with a missing parent and confirm rejection. |
| Related controls | PR-004, PR-013, PR-084 |

## Case 37: Soft Deletes - Deleted records still appear

<a id="case-37-soft-deletes-deleted-records-still-appear"></a>

**Context.** This case concerns the symptom "Deleted records still appear" in the database & data management control Soft Deletes. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Deleted records still appear

**Cause.** Queries do not filter deleted_at

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Apply a default scope.

**Prevention.** Add a deleted_at column. See the full implementation sequence in PR-013.

| Field | Value |
| --- | --- |
| Control | PR-013 - Soft Deletes |
| Category | Database & Data Management |
| SLO | Accidental deletion recovery rate: Near 100% |
| First verification | Confirm deleted records disappear from normal queries. |
| Related controls | PR-012, PR-084, PR-103 |

## Case 38: Soft Deletes - Unique constraint blocks reuse of a deleted email

<a id="case-38-soft-deletes-unique-constraint-blocks-reuse-of-a-deleted-email"></a>

**Context.** This case concerns the symptom "Unique constraint blocks reuse of a deleted email" in the database & data management control Soft Deletes. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Unique constraint blocks reuse of a deleted email

**Cause.** Constraint does not account for deleted_at

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Use a partial unique index.

**Prevention.** Add a deleted_at column. See the full implementation sequence in PR-013.

| Field | Value |
| --- | --- |
| Control | PR-013 - Soft Deletes |
| Category | Database & Data Management |
| SLO | Accidental deletion recovery rate: Near 100% |
| First verification | Confirm deleted records disappear from normal queries. |
| Related controls | PR-012, PR-084, PR-103 |

## Case 39: Soft Deletes - Storage grows indefinitely

<a id="case-39-soft-deletes-storage-grows-indefinitely"></a>

**Context.** This case concerns the symptom "Storage grows indefinitely" in the database & data management control Soft Deletes. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Storage grows indefinitely

**Cause.** No retention policy

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Purge old soft-deleted records on a schedule.

**Prevention.** Add a deleted_at column. See the full implementation sequence in PR-013.

| Field | Value |
| --- | --- |
| Control | PR-013 - Soft Deletes |
| Category | Database & Data Management |
| SLO | Accidental deletion recovery rate: Near 100% |
| First verification | Confirm deleted records disappear from normal queries. |
| Related controls | PR-012, PR-084, PR-103 |

## Case 40: Pagination - Response grows with data size

<a id="case-40-pagination-response-grows-with-data-size"></a>

**Context.** This case concerns the symptom "Response grows with data size" in the database & data management control Pagination. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Response grows with data size

**Cause.** No server-side limit

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Enforce a maximum page size.

**Prevention.** Add a default page size and a maximum limit. See the full implementation sequence in PR-014.

| Field | Value |
| --- | --- |
| Control | PR-014 - Pagination |
| Category | Database & Data Management |
| SLO | Maximum API response size: Under 1 MB for list endpoints |
| First verification | Request a large page and confirm the server enforces the maximum. |
| Related controls | PR-001, PR-033, STATE-42 |

## Case 41: Pagination - Items disappear or duplicate across pages

<a id="case-41-pagination-items-disappear-or-duplicate-across-pages"></a>

**Context.** This case concerns the symptom "Items disappear or duplicate across pages" in the database & data management control Pagination. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Items disappear or duplicate across pages

**Cause.** Offset pagination over changing data

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Use cursor pagination.

**Prevention.** Add a default page size and a maximum limit. See the full implementation sequence in PR-014.

| Field | Value |
| --- | --- |
| Control | PR-014 - Pagination |
| Category | Database & Data Management |
| SLO | Maximum API response size: Under 1 MB for list endpoints |
| First verification | Request a large page and confirm the server enforces the maximum. |
| Related controls | PR-001, PR-033, STATE-42 |

## Case 42: Pagination - Total count query is slow

<a id="case-42-pagination-total-count-query-is-slow"></a>

**Context.** This case concerns the symptom "Total count query is slow" in the database & data management control Pagination. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Total count query is slow

**Cause.** Counting every row on each request

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Cache or approximate the count.

**Prevention.** Add a default page size and a maximum limit. See the full implementation sequence in PR-014.

| Field | Value |
| --- | --- |
| Control | PR-014 - Pagination |
| Category | Database & Data Management |
| SLO | Maximum API response size: Under 1 MB for list endpoints |
| First verification | Request a large page and confirm the server enforces the maximum. |
| Related controls | PR-001, PR-033, STATE-42 |

## Case 43: Timezones - Events appear at the wrong hour

<a id="case-43-timezones-events-appear-at-the-wrong-hour"></a>

**Context.** This case concerns the symptom "Events appear at the wrong hour" in the performance & infrastructure control Timezones. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Events appear at the wrong hour

**Cause.** Local time stored without offset

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Store UTC and convert in the UI.

**Prevention.** Store timestamps as timestamptz or UTC epoch values. See the full implementation sequence in PR-015.

| Field | Value |
| --- | --- |
| Control | PR-015 - Timezones |
| Category | Performance & Infrastructure |
| SLO | Timezone-related data errors: Zero per quarter |
| First verification | Insert a timestamp and confirm it round-trips correctly across timezones. |
| Related controls | PR-004, PR-031 |

## Case 44: Timezones - Reports double-count a day

<a id="case-44-timezones-reports-double-count-a-day"></a>

**Context.** This case concerns the symptom "Reports double-count a day" in the performance & infrastructure control Timezones. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Reports double-count a day

**Cause.** Grouping uses server local time

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Group in the report's timezone explicitly.

**Prevention.** Store timestamps as timestamptz or UTC epoch values. See the full implementation sequence in PR-015.

| Field | Value |
| --- | --- |
| Control | PR-015 - Timezones |
| Category | Performance & Infrastructure |
| SLO | Timezone-related data errors: Zero per quarter |
| First verification | Insert a timestamp and confirm it round-trips correctly across timezones. |
| Related controls | PR-004, PR-031 |

## Case 45: Timezones - Birthdays shift by a day

<a id="case-45-timezones-birthdays-shift-by-a-day"></a>

**Context.** This case concerns the symptom "Birthdays shift by a day" in the performance & infrastructure control Timezones. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Birthdays shift by a day

**Cause.** Date stored as timestamp instead of calendar date

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Use a date type for calendar dates.

**Prevention.** Store timestamps as timestamptz or UTC epoch values. See the full implementation sequence in PR-015.

| Field | Value |
| --- | --- |
| Control | PR-015 - Timezones |
| Category | Performance & Infrastructure |
| SLO | Timezone-related data errors: Zero per quarter |
| First verification | Insert a timestamp and confirm it round-trips correctly across timezones. |
| Related controls | PR-004, PR-031 |

## Case 46: Caching - Users see stale data

<a id="case-46-caching-users-see-stale-data"></a>

**Context.** This case concerns the symptom "Users see stale data" in the performance & infrastructure control Caching. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Users see stale data

**Cause.** TTL is too long or invalidation is missing

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Shorten the TTL and invalidate on writes.

**Prevention.** Identify read-heavy endpoints with tolerable staleness. See the full implementation sequence in PR-016.

| Field | Value |
| --- | --- |
| Control | PR-016 - Caching |
| Category | Performance & Infrastructure |
| SLO | Cache hit rate: Above 80% for hot reads |
| First verification | Measure the hit rate before and after caching. |
| Related controls | PR-017, PR-031, PR-046 |

## Case 47: Caching - Database overload on cache expiry

<a id="case-47-caching-database-overload-on-cache-expiry"></a>

**Context.** This case concerns the symptom "Database overload on cache expiry" in the performance & infrastructure control Caching. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Database overload on cache expiry

**Cause.** No stampede protection

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Use locking or early recomputation.

**Prevention.** Identify read-heavy endpoints with tolerable staleness. See the full implementation sequence in PR-016.

| Field | Value |
| --- | --- |
| Control | PR-016 - Caching |
| Category | Performance & Infrastructure |
| SLO | Cache hit rate: Above 80% for hot reads |
| First verification | Measure the hit rate before and after caching. |
| Related controls | PR-017, PR-031, PR-046 |

## Case 48: Caching - Cache serves the wrong user's data

<a id="case-48-caching-cache-serves-the-wrong-user-s-data"></a>

**Context.** This case concerns the symptom "Cache serves the wrong user's data" in the performance & infrastructure control Caching. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Cache serves the wrong user's data

**Cause.** Key omits user or tenant

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Include the tenant in the key.

**Prevention.** Identify read-heavy endpoints with tolerable staleness. See the full implementation sequence in PR-016.

| Field | Value |
| --- | --- |
| Control | PR-016 - Caching |
| Category | Performance & Infrastructure |
| SLO | Cache hit rate: Above 80% for hot reads |
| First verification | Measure the hit rate before and after caching. |
| Related controls | PR-017, PR-031, PR-046 |

## Case 49: Cache Invalidation - Users see old prices

<a id="case-49-cache-invalidation-users-see-old-prices"></a>

**Context.** This case concerns the symptom "Users see old prices" in the performance & infrastructure control Cache Invalidation. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Users see old prices

**Cause.** Write path does not invalidate

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Invalidate in the same transaction boundary.

**Prevention.** Map every cache entry to its write path. See the full implementation sequence in PR-017.

| Field | Value |
| --- | --- |
| Control | PR-017 - Cache Invalidation |
| Category | Performance & Infrastructure |
| SLO | Stale-data incidents: Zero per quarter |
| First verification | Change a value and confirm the cache reflects it immediately. |
| Related controls | PR-016, PR-020, PR-046 |

## Case 50: Cache Invalidation - Bulk update leaves stale entries

<a id="case-50-cache-invalidation-bulk-update-leaves-stale-entries"></a>

**Context.** This case concerns the symptom "Bulk update leaves stale entries" in the performance & infrastructure control Cache Invalidation. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Bulk update leaves stale entries

**Cause.** Invalidation covers only one key

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Version the namespace or scan and delete.

**Prevention.** Map every cache entry to its write path. See the full implementation sequence in PR-017.

| Field | Value |
| --- | --- |
| Control | PR-017 - Cache Invalidation |
| Category | Performance & Infrastructure |
| SLO | Stale-data incidents: Zero per quarter |
| First verification | Change a value and confirm the cache reflects it immediately. |
| Related controls | PR-016, PR-020, PR-046 |

## Case 51: Cache Invalidation - Cache stampede after invalidation

<a id="case-51-cache-invalidation-cache-stampede-after-invalidation"></a>

**Context.** This case concerns the symptom "Cache stampede after invalidation" in the performance & infrastructure control Cache Invalidation. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Cache stampede after invalidation

**Cause.** Many requests rebuild simultaneously

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Use locking or stale-while-revalidate.

**Prevention.** Map every cache entry to its write path. See the full implementation sequence in PR-017.

| Field | Value |
| --- | --- |
| Control | PR-017 - Cache Invalidation |
| Category | Performance & Infrastructure |
| SLO | Stale-data incidents: Zero per quarter |
| First verification | Change a value and confirm the cache reflects it immediately. |
| Related controls | PR-016, PR-020, PR-046 |

## Case 52: Load Testing - System passes the test but fails in production

<a id="case-52-load-testing-system-passes-the-test-but-fails-in-production"></a>

**Context.** This case concerns the symptom "System passes the test but fails in production" in the performance & infrastructure control Load Testing. The control is owned by the site reliability engineer and is classified as P1.

**Symptom.** System passes the test but fails in production

**Cause.** Test environment lacks production data or config

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Mirror production more closely.

**Prevention.** Define the expected peak traffic and the critical journeys. See the full implementation sequence in PR-018.

| Field | Value |
| --- | --- |
| Control | PR-018 - Load Testing |
| Category | Performance & Infrastructure |
| SLO | Peak traffic supported: At least 2x expected launch peak |
| First verification | Confirm the system meets the latency target at expected peak. |
| Related controls | PR-030, PR-038, PR-001 |

## Case 53: Load Testing - Test causes a real outage

<a id="case-53-load-testing-test-causes-a-real-outage"></a>

**Context.** This case concerns the symptom "Test causes a real outage" in the performance & infrastructure control Load Testing. The control is owned by the site reliability engineer and is classified as P1.

**Symptom.** Test causes a real outage

**Cause.** Load test pointed at production

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Use a staging environment with production-like data.

**Prevention.** Define the expected peak traffic and the critical journeys. See the full implementation sequence in PR-018.

| Field | Value |
| --- | --- |
| Control | PR-018 - Load Testing |
| Category | Performance & Infrastructure |
| SLO | Peak traffic supported: At least 2x expected launch peak |
| First verification | Confirm the system meets the latency target at expected peak. |
| Related controls | PR-030, PR-038, PR-001 |

## Case 54: Load Testing - Bottleneck is elsewhere

<a id="case-54-load-testing-bottleneck-is-elsewhere"></a>

**Context.** This case concerns the symptom "Bottleneck is elsewhere" in the performance & infrastructure control Load Testing. The control is owned by the site reliability engineer and is classified as P1.

**Symptom.** Bottleneck is elsewhere

**Cause.** Test only exercises one endpoint

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Cover the full critical journey.

**Prevention.** Define the expected peak traffic and the critical journeys. See the full implementation sequence in PR-018.

| Field | Value |
| --- | --- |
| Control | PR-018 - Load Testing |
| Category | Performance & Infrastructure |
| SLO | Peak traffic supported: At least 2x expected launch peak |
| First verification | Confirm the system meets the latency target at expected peak. |
| Related controls | PR-030, PR-038, PR-001 |

## Case 55: Cold Starts - First request is slow

<a id="case-55-cold-starts-first-request-is-slow"></a>

**Context.** This case concerns the symptom "First request is slow" in the performance & infrastructure control Cold Starts. The control is owned by the platform engineer and is classified as P2.

**Symptom.** First request is slow

**Cause.** Heavy initialization in the handler

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Move initialization to module scope or build time.

**Prevention.** Measure cold-start latency for each function. See the full implementation sequence in PR-019.

| Field | Value |
| --- | --- |
| Control | PR-019 - Cold Starts |
| Category | Performance & Infrastructure |
| SLO | Cold-start p95: Under 1 second for user-facing functions |
| First verification | Measure p95 cold-start latency for critical functions. |
| Related controls | PR-020, PR-033, PR-030 |

## Case 56: Cold Starts - Cold starts increase with traffic

<a id="case-56-cold-starts-cold-starts-increase-with-traffic"></a>

**Context.** This case concerns the symptom "Cold starts increase with traffic" in the performance & infrastructure control Cold Starts. The control is owned by the platform engineer and is classified as P2.

**Symptom.** Cold starts increase with traffic

**Cause.** Instances are recycled too aggressively

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Configure provisioned concurrency for critical paths.

**Prevention.** Measure cold-start latency for each function. See the full implementation sequence in PR-019.

| Field | Value |
| --- | --- |
| Control | PR-019 - Cold Starts |
| Category | Performance & Infrastructure |
| SLO | Cold-start p95: Under 1 second for user-facing functions |
| First verification | Measure p95 cold-start latency for critical functions. |
| Related controls | PR-020, PR-033, PR-030 |

## Case 57: Cold Starts - Bundle size grows over time

<a id="case-57-cold-starts-bundle-size-grows-over-time"></a>

**Context.** This case concerns the symptom "Bundle size grows over time" in the performance & infrastructure control Cold Starts. The control is owned by the platform engineer and is classified as P2.

**Symptom.** Bundle size grows over time

**Cause.** Unused dependencies

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Prune dependencies and use tree shaking.

**Prevention.** Measure cold-start latency for each function. See the full implementation sequence in PR-019.

| Field | Value |
| --- | --- |
| Control | PR-019 - Cold Starts |
| Category | Performance & Infrastructure |
| SLO | Cold-start p95: Under 1 second for user-facing functions |
| First verification | Measure p95 cold-start latency for critical functions. |
| Related controls | PR-020, PR-033, PR-030 |

## Case 58: Timeouts - Entire service becomes unresponsive

<a id="case-58-timeouts-entire-service-becomes-unresponsive"></a>

**Context.** This case concerns the symptom "Entire service becomes unresponsive" in the performance & infrastructure control Timeouts. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Entire service becomes unresponsive

**Cause.** One slow dependency holds all workers

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Set timeouts and bulkheads.

**Prevention.** Inventory all outbound HTTP, database, and queue calls. See the full implementation sequence in PR-020.

| Field | Value |
| --- | --- |
| Control | PR-020 - Timeouts |
| Category | Performance & Infrastructure |
| SLO | p95 outbound call duration: Within the configured budget |
| First verification | Simulate a slow dependency and confirm the caller fails within the budget. |
| Related controls | PR-021, PR-045, PR-018 |

## Case 59: Timeouts - Users see a generic error

<a id="case-59-timeouts-users-see-a-generic-error"></a>

**Context.** This case concerns the symptom "Users see a generic error" in the performance & infrastructure control Timeouts. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Users see a generic error

**Cause.** Timeout is not mapped to a user message

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Map it to a retryable state.

**Prevention.** Inventory all outbound HTTP, database, and queue calls. See the full implementation sequence in PR-020.

| Field | Value |
| --- | --- |
| Control | PR-020 - Timeouts |
| Category | Performance & Infrastructure |
| SLO | p95 outbound call duration: Within the configured budget |
| First verification | Simulate a slow dependency and confirm the caller fails within the budget. |
| Related controls | PR-021, PR-045, PR-018 |

## Case 60: Timeouts - Retry storm

<a id="case-60-timeouts-retry-storm"></a>

**Context.** This case concerns the symptom "Retry storm" in the performance & infrastructure control Timeouts. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Retry storm

**Cause.** Timeouts trigger immediate retries

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Use backoff and jitter.

**Prevention.** Inventory all outbound HTTP, database, and queue calls. See the full implementation sequence in PR-020.

| Field | Value |
| --- | --- |
| Control | PR-020 - Timeouts |
| Category | Performance & Infrastructure |
| SLO | p95 outbound call duration: Within the configured budget |
| First verification | Simulate a slow dependency and confirm the caller fails within the budget. |
| Related controls | PR-021, PR-045, PR-018 |

## Case 61: Retries with Backoff - Retry storm worsens an outage

<a id="case-61-retries-with-backoff-retry-storm-worsens-an-outage"></a>

**Context.** This case concerns the symptom "Retry storm worsens an outage" in the performance & infrastructure control Retries with Backoff. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Retry storm worsens an outage

**Cause.** No backoff or jitter

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Add exponential backoff with jitter.

**Prevention.** Retry only idempotent operations. See the full implementation sequence in PR-021.

| Field | Value |
| --- | --- |
| Control | PR-021 - Retries with Backoff |
| Category | Performance & Infrastructure |
| SLO | Retry success rate: Above 50% for transient errors |
| First verification | Simulate a transient failure and confirm the retry succeeds. |
| Related controls | PR-020, PR-045, PR-022 |

## Case 62: Retries with Backoff - Duplicate charge after retry

<a id="case-62-retries-with-backoff-duplicate-charge-after-retry"></a>

**Context.** This case concerns the symptom "Duplicate charge after retry" in the performance & infrastructure control Retries with Backoff. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Duplicate charge after retry

**Cause.** Non-idempotent operation retried

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Use idempotency keys.

**Prevention.** Retry only idempotent operations. See the full implementation sequence in PR-021.

| Field | Value |
| --- | --- |
| Control | PR-021 - Retries with Backoff |
| Category | Performance & Infrastructure |
| SLO | Retry success rate: Above 50% for transient errors |
| First verification | Simulate a transient failure and confirm the retry succeeds. |
| Related controls | PR-020, PR-045, PR-022 |

## Case 63: Retries with Backoff - Infinite retry loop

<a id="case-63-retries-with-backoff-infinite-retry-loop"></a>

**Context.** This case concerns the symptom "Infinite retry loop" in the performance & infrastructure control Retries with Backoff. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Infinite retry loop

**Cause.** No cap on attempts

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Cap attempts and total time.

**Prevention.** Retry only idempotent operations. See the full implementation sequence in PR-021.

| Field | Value |
| --- | --- |
| Control | PR-021 - Retries with Backoff |
| Category | Performance & Infrastructure |
| SLO | Retry success rate: Above 50% for transient errors |
| First verification | Simulate a transient failure and confirm the retry succeeds. |
| Related controls | PR-020, PR-045, PR-022 |

## Case 64: Idempotency - Duplicate payment

<a id="case-64-idempotency-duplicate-payment"></a>

**Context.** This case concerns the symptom "Duplicate payment" in the performance & infrastructure control Idempotency. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Duplicate payment

**Cause.** No idempotency key or storage

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Implement key storage and replay.

**Prevention.** Accept an idempotency key on all mutating endpoints. See the full implementation sequence in PR-022.

| Field | Value |
| --- | --- |
| Control | PR-022 - Idempotency |
| Category | Performance & Infrastructure |
| SLO | Duplicate-charge incidents: Zero |
| First verification | Send the same request twice with the same key and confirm one charge. |
| Related controls | PR-009, PR-021, PR-077 |

## Case 65: Idempotency - Retry fails because the key expired

<a id="case-65-idempotency-retry-fails-because-the-key-expired"></a>

**Context.** This case concerns the symptom "Retry fails because the key expired" in the performance & infrastructure control Idempotency. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Retry fails because the key expired

**Cause.** Window is too short

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Extend the window to cover retry behavior.

**Prevention.** Accept an idempotency key on all mutating endpoints. See the full implementation sequence in PR-022.

| Field | Value |
| --- | --- |
| Control | PR-022 - Idempotency |
| Category | Performance & Infrastructure |
| SLO | Duplicate-charge incidents: Zero |
| First verification | Send the same request twice with the same key and confirm one charge. |
| Related controls | PR-009, PR-021, PR-077 |

## Case 66: Idempotency - Key collision

<a id="case-66-idempotency-key-collision"></a>

**Context.** This case concerns the symptom "Key collision" in the performance & infrastructure control Idempotency. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Key collision

**Cause.** Keys are not unique or scoped

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Use UUIDs and scope by account.

**Prevention.** Accept an idempotency key on all mutating endpoints. See the full implementation sequence in PR-022.

| Field | Value |
| --- | --- |
| Control | PR-022 - Idempotency |
| Category | Performance & Infrastructure |
| SLO | Duplicate-charge incidents: Zero |
| First verification | Send the same request twice with the same key and confirm one charge. |
| Related controls | PR-009, PR-021, PR-077 |

## Case 67: Queues - Request times out while the job runs

<a id="case-67-queues-request-times-out-while-the-job-runs"></a>

**Context.** This case concerns the symptom "Request times out while the job runs" in the performance & infrastructure control Queues. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Request times out while the job runs

**Cause.** Heavy work is synchronous

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Move it to a queue.

**Prevention.** Identify tasks that take longer than a request budget. See the full implementation sequence in PR-023.

| Field | Value |
| --- | --- |
| Control | PR-023 - Queues |
| Category | Performance & Infrastructure |
| SLO | Queue wait time: Under 30 seconds at p95 |
| First verification | Confirm the API responds quickly while the job runs. |
| Related controls | PR-024, PR-025, STATE-21 |

## Case 68: Queues - Jobs are lost on deploy

<a id="case-68-queues-jobs-are-lost-on-deploy"></a>

**Context.** This case concerns the symptom "Jobs are lost on deploy" in the performance & infrastructure control Queues. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Jobs are lost on deploy

**Cause.** Queue is in-memory

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Use a durable queue.

**Prevention.** Identify tasks that take longer than a request budget. See the full implementation sequence in PR-023.

| Field | Value |
| --- | --- |
| Control | PR-023 - Queues |
| Category | Performance & Infrastructure |
| SLO | Queue wait time: Under 30 seconds at p95 |
| First verification | Confirm the API responds quickly while the job runs. |
| Related controls | PR-024, PR-025, STATE-21 |

## Case 69: Queues - Users do not know the job finished

<a id="case-69-queues-users-do-not-know-the-job-finished"></a>

**Context.** This case concerns the symptom "Users do not know the job finished" in the performance & infrastructure control Queues. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Users do not know the job finished

**Cause.** No status or notification

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Add status and notification.

**Prevention.** Identify tasks that take longer than a request budget. See the full implementation sequence in PR-023.

| Field | Value |
| --- | --- |
| Control | PR-023 - Queues |
| Category | Performance & Infrastructure |
| SLO | Queue wait time: Under 30 seconds at p95 |
| First verification | Confirm the API responds quickly while the job runs. |
| Related controls | PR-024, PR-025, STATE-21 |

## Case 70: Background Jobs - Email never arrives

<a id="case-70-background-jobs-email-never-arrives"></a>

**Context.** This case concerns the symptom "Email never arrives" in the performance & infrastructure control Background Jobs. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Email never arrives

**Cause.** Job fails silently

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Add retries, dead-letter handling, and monitoring.

**Prevention.** List actions that can be asynchronous. See the full implementation sequence in PR-024.

| Field | Value |
| --- | --- |
| Control | PR-024 - Background Jobs |
| Category | Performance & Infrastructure |
| SLO | Background job success rate: Above 99% |
| First verification | Confirm the user response no longer waits for the background task. |
| Related controls | PR-023, PR-025, STATE-21 |

## Case 71: Background Jobs - Duplicate email

<a id="case-71-background-jobs-duplicate-email"></a>

**Context.** This case concerns the symptom "Duplicate email" in the performance & infrastructure control Background Jobs. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Duplicate email

**Cause.** Job retried without idempotency

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Use an idempotency key.

**Prevention.** List actions that can be asynchronous. See the full implementation sequence in PR-024.

| Field | Value |
| --- | --- |
| Control | PR-024 - Background Jobs |
| Category | Performance & Infrastructure |
| SLO | Background job success rate: Above 99% |
| First verification | Confirm the user response no longer waits for the background task. |
| Related controls | PR-023, PR-025, STATE-21 |

## Case 72: Background Jobs - User thinks nothing happened

<a id="case-72-background-jobs-user-thinks-nothing-happened"></a>

**Context.** This case concerns the symptom "User thinks nothing happened" in the performance & infrastructure control Background Jobs. The control is owned by the backend engineer and is classified as P1.

**Symptom.** User thinks nothing happened

**Cause.** No confirmation

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Show a queued confirmation.

**Prevention.** List actions that can be asynchronous. See the full implementation sequence in PR-024.

| Field | Value |
| --- | --- |
| Control | PR-024 - Background Jobs |
| Category | Performance & Infrastructure |
| SLO | Background job success rate: Above 99% |
| First verification | Confirm the user response no longer waits for the background task. |
| Related controls | PR-023, PR-025, STATE-21 |

## Case 73: Dead Letter Queues - Failed jobs disappear

<a id="case-73-dead-letter-queues-failed-jobs-disappear"></a>

**Context.** This case concerns the symptom "Failed jobs disappear" in the performance & infrastructure control Dead Letter Queues. The control is owned by the site reliability engineer and is classified as P1.

**Symptom.** Failed jobs disappear

**Cause.** No dead-letter queue configured

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Configure a DLQ and alerts.

**Prevention.** Configure a dead-letter queue for each job type. See the full implementation sequence in PR-025.

| Field | Value |
| --- | --- |
| Control | PR-025 - Dead Letter Queues |
| Category | Performance & Infrastructure |
| SLO | Dead-letter queue depth: Zero sustained messages |
| First verification | Force a job to fail and confirm it lands in the dead-letter queue. |
| Related controls | PR-023, PR-024, PR-037 |

## Case 74: Dead Letter Queues - Poison message loops forever

<a id="case-74-dead-letter-queues-poison-message-loops-forever"></a>

**Context.** This case concerns the symptom "Poison message loops forever" in the performance & infrastructure control Dead Letter Queues. The control is owned by the site reliability engineer and is classified as P1.

**Symptom.** Poison message loops forever

**Cause.** No retry cap

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Cap retries and route to DLQ.

**Prevention.** Configure a dead-letter queue for each job type. See the full implementation sequence in PR-025.

| Field | Value |
| --- | --- |
| Control | PR-025 - Dead Letter Queues |
| Category | Performance & Infrastructure |
| SLO | Dead-letter queue depth: Zero sustained messages |
| First verification | Force a job to fail and confirm it lands in the dead-letter queue. |
| Related controls | PR-023, PR-024, PR-037 |

## Case 75: Dead Letter Queues - Operators cannot replay

<a id="case-75-dead-letter-queues-operators-cannot-replay"></a>

**Context.** This case concerns the symptom "Operators cannot replay" in the performance & infrastructure control Dead Letter Queues. The control is owned by the site reliability engineer and is classified as P1.

**Symptom.** Operators cannot replay

**Cause.** Payload is not stored

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Store the full payload.

**Prevention.** Configure a dead-letter queue for each job type. See the full implementation sequence in PR-025.

| Field | Value |
| --- | --- |
| Control | PR-025 - Dead Letter Queues |
| Category | Performance & Infrastructure |
| SLO | Dead-letter queue depth: Zero sustained messages |
| First verification | Force a job to fail and confirm it lands in the dead-letter queue. |
| Related controls | PR-023, PR-024, PR-037 |

## Case 76: Cron Jobs - Storage grows without bound

<a id="case-76-cron-jobs-storage-grows-without-bound"></a>

**Context.** This case concerns the symptom "Storage grows without bound" in the performance & infrastructure control Cron Jobs. The control is owned by the site reliability engineer and is classified as P2.

**Symptom.** Storage grows without bound

**Cause.** Cleanup cron stopped

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Alert on missed runs.

**Prevention.** List every scheduled job and its purpose. See the full implementation sequence in PR-026.

| Field | Value |
| --- | --- |
| Control | PR-026 - Cron Jobs |
| Category | Performance & Infrastructure |
| SLO | Scheduled job success rate: 100% |
| First verification | Confirm the job runs at the scheduled time. |
| Related controls | PR-025, PR-037, PR-082 |

## Case 77: Cron Jobs - Duplicate invoices

<a id="case-77-cron-jobs-duplicate-invoices"></a>

**Context.** This case concerns the symptom "Duplicate invoices" in the performance & infrastructure control Cron Jobs. The control is owned by the site reliability engineer and is classified as P2.

**Symptom.** Duplicate invoices

**Cause.** Cron rerun is not idempotent

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Make the job idempotent.

**Prevention.** List every scheduled job and its purpose. See the full implementation sequence in PR-026.

| Field | Value |
| --- | --- |
| Control | PR-026 - Cron Jobs |
| Category | Performance & Infrastructure |
| SLO | Scheduled job success rate: 100% |
| First verification | Confirm the job runs at the scheduled time. |
| Related controls | PR-025, PR-037, PR-082 |

## Case 78: Cron Jobs - Job runs during maintenance

<a id="case-78-cron-jobs-job-runs-during-maintenance"></a>

**Context.** This case concerns the symptom "Job runs during maintenance" in the performance & infrastructure control Cron Jobs. The control is owned by the site reliability engineer and is classified as P2.

**Symptom.** Job runs during maintenance

**Cause.** No maintenance window

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Pause schedules during maintenance.

**Prevention.** List every scheduled job and its purpose. See the full implementation sequence in PR-026.

| Field | Value |
| --- | --- |
| Control | PR-026 - Cron Jobs |
| Category | Performance & Infrastructure |
| SLO | Scheduled job success rate: 100% |
| First verification | Confirm the job runs at the scheduled time. |
| Related controls | PR-025, PR-037, PR-082 |

## Case 79: Webhooks - Fake payment activates a subscription

<a id="case-79-webhooks-fake-payment-activates-a-subscription"></a>

**Context.** This case concerns the symptom "Fake payment activates a subscription" in the performance & infrastructure control Webhooks. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Fake payment activates a subscription

**Cause.** Signature not verified

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Verify signatures before processing.

**Prevention.** Register webhook endpoints with the provider. See the full implementation sequence in PR-027.

| Field | Value |
| --- | --- |
| Control | PR-027 - Webhooks |
| Category | Performance & Infrastructure |
| SLO | Webhook processing success rate: Above 99.9% |
| First verification | Send a valid signed event and confirm processing. |
| Related controls | PR-028, PR-059, PR-077 |

## Case 80: Webhooks - Duplicate fulfillment

<a id="case-80-webhooks-duplicate-fulfillment"></a>

**Context.** This case concerns the symptom "Duplicate fulfillment" in the performance & infrastructure control Webhooks. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Duplicate fulfillment

**Cause.** Webhook retried

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Make handlers idempotent.

**Prevention.** Register webhook endpoints with the provider. See the full implementation sequence in PR-027.

| Field | Value |
| --- | --- |
| Control | PR-027 - Webhooks |
| Category | Performance & Infrastructure |
| SLO | Webhook processing success rate: Above 99.9% |
| First verification | Send a valid signed event and confirm processing. |
| Related controls | PR-028, PR-059, PR-077 |

## Case 81: Webhooks - Events processed out of order

<a id="case-81-webhooks-events-processed-out-of-order"></a>

**Context.** This case concerns the symptom "Events processed out of order" in the performance & infrastructure control Webhooks. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Events processed out of order

**Cause.** No ordering protection

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Use event timestamps or versioning.

**Prevention.** Register webhook endpoints with the provider. See the full implementation sequence in PR-027.

| Field | Value |
| --- | --- |
| Control | PR-027 - Webhooks |
| Category | Performance & Infrastructure |
| SLO | Webhook processing success rate: Above 99.9% |
| First verification | Send a valid signed event and confirm processing. |
| Related controls | PR-028, PR-059, PR-077 |

## Case 82: Webhook Retries - Duplicate subscription update

<a id="case-82-webhook-retries-duplicate-subscription-update"></a>

**Context.** This case concerns the symptom "Duplicate subscription update" in the performance & infrastructure control Webhook Retries. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Duplicate subscription update

**Cause.** Handler not idempotent

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Track processed event IDs.

**Prevention.** Make every webhook handler idempotent by event ID. See the full implementation sequence in PR-028.

| Field | Value |
| --- | --- |
| Control | PR-028 - Webhook Retries |
| Category | Performance & Infrastructure |
| SLO | Duplicate webhook effects: Zero |
| First verification | Deliver the same event twice and confirm one effect. |
| Related controls | PR-027, PR-059, PR-077 |

## Case 83: Webhook Retries - Provider retries because processing is slow

<a id="case-83-webhook-retries-provider-retries-because-processing-is-slow"></a>

**Context.** This case concerns the symptom "Provider retries because processing is slow" in the performance & infrastructure control Webhook Retries. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Provider retries because processing is slow

**Cause.** Heavy work in the handler

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Acknowledge fast and process async.

**Prevention.** Make every webhook handler idempotent by event ID. See the full implementation sequence in PR-028.

| Field | Value |
| --- | --- |
| Control | PR-028 - Webhook Retries |
| Category | Performance & Infrastructure |
| SLO | Duplicate webhook effects: Zero |
| First verification | Deliver the same event twice and confirm one effect. |
| Related controls | PR-027, PR-059, PR-077 |

## Case 84: Webhook Retries - Old events replayed

<a id="case-84-webhook-retries-old-events-replayed"></a>

**Context.** This case concerns the symptom "Old events replayed" in the performance & infrastructure control Webhook Retries. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Old events replayed

**Cause.** No event age check

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Ignore events outside the window.

**Prevention.** Make every webhook handler idempotent by event ID. See the full implementation sequence in PR-028.

| Field | Value |
| --- | --- |
| Control | PR-028 - Webhook Retries |
| Category | Performance & Infrastructure |
| SLO | Duplicate webhook effects: Zero |
| First verification | Deliver the same event twice and confirm one effect. |
| Related controls | PR-027, PR-059, PR-077 |

## Case 85: Debouncing - Results flicker and show old queries

<a id="case-85-debouncing-results-flicker-and-show-old-queries"></a>

**Context.** This case concerns the symptom "Results flicker and show old queries" in the performance & infrastructure control Debouncing. The control is owned by the frontend engineer and is classified as P2.

**Symptom.** Results flicker and show old queries

**Cause.** Stale responses are not cancelled

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Abort or ignore stale requests.

**Prevention.** Identify inputs that trigger expensive work. See the full implementation sequence in PR-029.

| Field | Value |
| --- | --- |
| Control | PR-029 - Debouncing |
| Category | Performance & Infrastructure |
| SLO | Search requests per keystroke: Under 0.2 on average |
| First verification | Type quickly and confirm only one request fires. |
| Related controls | PR-016, PR-020, STATE-08 |

## Case 86: Debouncing - Too many requests

<a id="case-86-debouncing-too-many-requests"></a>

**Context.** This case concerns the symptom "Too many requests" in the performance & infrastructure control Debouncing. The control is owned by the frontend engineer and is classified as P2.

**Symptom.** Too many requests

**Cause.** No debounce

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Add a debounce.

**Prevention.** Identify inputs that trigger expensive work. See the full implementation sequence in PR-029.

| Field | Value |
| --- | --- |
| Control | PR-029 - Debouncing |
| Category | Performance & Infrastructure |
| SLO | Search requests per keystroke: Under 0.2 on average |
| First verification | Type quickly and confirm only one request fires. |
| Related controls | PR-016, PR-020, STATE-08 |

## Case 87: Debouncing - Search feels laggy

<a id="case-87-debouncing-search-feels-laggy"></a>

**Context.** This case concerns the symptom "Search feels laggy" in the performance & infrastructure control Debouncing. The control is owned by the frontend engineer and is classified as P2.

**Symptom.** Search feels laggy

**Cause.** Debounce is too long

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Tune the delay to 200-300 ms.

**Prevention.** Identify inputs that trigger expensive work. See the full implementation sequence in PR-029.

| Field | Value |
| --- | --- |
| Control | PR-029 - Debouncing |
| Category | Performance & Infrastructure |
| SLO | Search requests per keystroke: Under 0.2 on average |
| First verification | Type quickly and confirm only one request fires. |
| Related controls | PR-016, PR-020, STATE-08 |
