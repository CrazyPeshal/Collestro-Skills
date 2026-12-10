# Data Store and Docs Tooling Repos: Reference Sources for the Collestro Build Skill

This file is a research source, not a rulebook, and it serves two consumers:
the Collestro build skill when a task touches databases, data modeling, or
documentation sites, and the collestro-review skill when a review needs
grounding for schema, migration, or docs conventions. It records what nine
assigned repositories publish about themselves and separates that
first-hand material from standard engineering knowledge. Statements tagged
[repo] come from each repository's own README as fetched on 2026-12-07.
Statements tagged [std] are standard public knowledge - textbook material,
vendor-neutral practice, and long-standing community consensus - and are
never attributed to the repository. Statements tagged [inferred] are this
file's own conclusions. A direct user instruction in a build or review task
always overrides anything written here.

## Table of contents

- [1. How to read this file](#1-how-to-read-this-file)
- [2. PostgreSQL (postgres/postgres)](#2-postgresql-postgrespostgres)
- [3. SQLite (sqlite/sqlite)](#3-sqlite-sqlitesqlite)
- [4. Redis (redis/redis)](#4-redis-redisredis)
- [5. MongoDB (mongodb/mongo)](#5-mongodb-mongodbmongo)
- [6. Prisma (prisma/prisma)](#6-prisma-prismaprisma)
- [7. Drizzle ORM (drizzle-team/drizzle-orm)](#7-drizzle-orm-drizzleteamdrizzle-orm)
- [8. system-design-primer (donnemartin/system-design-primer)](#8-system-design-primer-donnemartinsystem-design-primer)
- [9. Sphinx (readthedocs/sphinx)](#9-sphinx-readthedocssphinx)
- [10. MkDocs (mkdocs/mkdocs)](#10-mkdocs-mkdocsmkdocs)
- [11. Engine selection and migration-safety guide](#11-engine-selection-and-migration-safety-guide)
- [12. Status table](#12-status-table)
- [13. What was not verified](#13-what-was-not-verified)
- [14. Appendix: per-engine quick reference cards](#14-appendix-per-engine-quick-reference-cards)

## 1. How to read this file

Status legend:

- [repo]     - the statement is grounded in the repository's README text
  fetched on 2026-12-07; short wording is quoted.
- [std]      - standard public knowledge, not credited to the repository.
- [inferred] - this file's own reasoning, offered for the reader to weigh.
- OK / unavailable - whether the assigned GitHub URL could be fetched and a
  README read.

Method:

1. Each assigned github.com URL was fetched first.
2. README files were then read from raw.githubusercontent.com, trying main
   before master, and trying common README file names (including README.rst)
   - the branch and file used are recorded in Section 12.
3. Only README text was mined. No issue trackers, wikis, forums, or other
   repository files were used as sources of claims.
4. Anything this file adds beyond the README is tagged, so a reviewer can
   tell published claims from general knowledge at a glance.

Using this file in build and review tasks:

- Treat [repo] claims as the project's published position, with the fetch
  date as its shelf life.
- Treat [std] material as background an experienced engineer is expected to
  know; do not cite a repository for it.
- An unavailable repository contributes a status line only; it is never
  summarized from memory as if fetched.

## 2. PostgreSQL (postgres/postgres)

Fetch status at 2026-12-07: OK. README.md read from the master branch
(the README is deliberately short; the deep documentation it points to was
not fetched). Documentation linked from the README:
https://www.postgresql.org/docs/.

### 2.1 What it is (repo-derived facts only)

[repo] The README's title is "PostgreSQL Database Management System", and
its first sentence says the directory contains "the source code
distribution of the PostgreSQL database management system."

[repo] The self-description is worth quoting whole: "PostgreSQL is an
advanced object-relational database management system that supports an
extended subset of the SQL standard, including transactions, foreign keys,
subqueries, triggers, user-defined types and functions. This distribution
also contains C language bindings."

[repo] Copyright and license are delegated to a separate COPYRIGHT file in
the repository rather than restated in the README.

[repo] Documentation pointers are canonical: general documentation for the
development version lives at postgresql.org/docs/devel, building-from-source
instructions at postgresql.org/docs/devel/installation.html, downloads at
postgresql.org/download, and the project site at postgresql.org.

[std] Community context this README assumes: PostgreSQL is the reference
open-source relational engine, administered through psql, configured in
postgresql.conf and pg_hba.conf, and extended with CREATE EXTENSION
ecosystem packages.

### 2.2 What it enforces (conventions, API contracts, guidance the tool publishes)

[repo] The README commits the engine to the SQL standard as its baseline
contract - "an extended subset of the SQL standard" - which is the anchor
for everything from types to transactions.

[repo] The feature set is named as the contract: transactions, foreign
keys, subqueries, triggers, user-defined types, and user-defined functions
are all part of the published definition, not optional add-ons.

[repo] The C bindings ship inside the distribution itself, per the same
sentence - the libpq client interface is part of the source tree [std for
the libpq name].

[repo] The README routes every operational question to the canonical docs
site, including a dedicated installation page - the project's guidance is
that deployment follows the documented procedure, not ad-hoc packaging.

[std] Practitioner conventions around PostgreSQL: migrations are versioned
SQL applied in order; DDL and DML live in reviewable scripts; connections
go through a pooler in production; EXPLAIN ANALYZE is the standard way to
argue about query plans; backups are logical (pg_dump) or physical, tested
by restore.

### 2.3 Patterns worth copying (annotated examples)

[std] Good: schema with explicit constraints and reviewable migration
steps.

```sql
-- 0001_create_orders.sql
CREATE TABLE orders (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  customer_id bigint NOT NULL REFERENCES customers (id),
  status      text NOT NULL CHECK (status IN ('open', 'paid', 'shipped')),
  total_cents integer NOT NULL CHECK (total_cents >= 0),
  created_at  timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX orders_customer_created_idx ON orders (customer_id, created_at);
```

Why it is good [std]: invariants live in the database (CHECK, REFERENCES,
NOT NULL), identifiers are generated rather than hand-managed, and the
access path the app needs is indexed up front.

[std] Bad: enforcement left to the application and indexes bolted on later.

```sql
-- Anti-pattern: the database trusts everyone.
CREATE TABLE orders (
  id          integer,
  customer_id integer,      -- no reference, no not-null
  status      varchar(50),  -- any string passes
  total_cents integer
);
-- "we fix bad rows with a nightly script"
```

[std] Without constraints, every writer can corrupt state and the cleanup
job becomes load-bearing. Declare the data contract where the data lives.

### 2.4 Laws and principles it embodies

- [std] Schema safety: types, constraints, and foreign keys are the first
  line of defense; the database is the last place bad data should die
  quietly.
- [std] Migrations are code: ordered, reviewable, reversible-or-forward-only
  scripts, applied the same way everywhere.
- [std] Backup and restore is the only real backup: an untested dump is a
  hope, not a plan.
- [std] The engine is transactional by default: multi-statement changes
  wrap in a transaction so partial writes cannot persist.
- [inferred] Standards adherence is why PostgreSQL is the default
  recommendation when no other engine is pinned - skills transfer and
  vendor lock-in stays low.

### 2.5 How to apply it in a Collestro build task

Reach for PostgreSQL when:

- the task needs a relational store with rich types, constraints,
  triggers, or full SQL semantics and no engine is pinned;
- the project already declares a postgres driver, docker service, or
  DATABASE_URL with a postgres scheme;
- the user asks for analytics-ish queries (window functions, CTEs) against
  operational data at moderate scale.

Reach for something else when:

- the workload is embedded or single-file - SQLite fits better;
- the model is cache-shaped or queue-shaped - Redis is not a replacement
  database, but neither is Postgres a cache;
- the user's platform mandates a managed engine (RDS, Cloud SQL) - build
  against the standard SQL surface anyway.

Practical defaults [inferred]: one migration directory with numbered files;
constraints declared at creation; extensions added deliberately and
recorded in setup docs; connection strings from the environment, never
committed.

### 2.6 Verification and common mistakes

Verify before relying on any detail above:

- the README describes the development branch; the feature set of the
  user's installed major version may differ - check their docs first;
- the README's own links point at the devel docs; production tasks should
  read the version-matched manual.

Common mistakes in build tasks [std]:

- storing timestamps without time zones and regretting it at the first
  multi-region user;
- skipping foreign keys "for performance" before measuring;
- running migrations by hand on production instead of through the same
  tooling CI uses;
- treating a nightly dump as a restore strategy without ever rehearsing a
  restore.

## 3. SQLite (sqlite/sqlite)

Fetch status at 2026-12-07: OK. README.md read from the master branch.
Documentation linked from the README: https://sqlite.org/.

### 3.1 What it is (repo-derived facts only)

[repo] The README is titled "SQLite Source Repository" and states: "This
repository contains the complete source code for the SQLite database engine
going back to 2000-05-29. The tree includes many tests and some
documentation, though additional tests and most documentation are managed
separately."

[repo] The README scopes itself explicitly: "This README file is about the
source code that goes into building SQLite, not about how SQLite is used."
Usage questions are routed to the on-line documentation at sqlite.org.

[repo] Version control is a story of its own: "SQLite sources are managed
using Fossil, a distributed version control system that was specifically
designed and written to support SQLite development. The Fossil repository
contains the urtext." A GitHub checkout is a mirror whose artifact names
differ, and the official check-in name can be recovered from the
`manifest.uuid` file at the tree root.

[repo] The license section is blunt: "The SQLite source code is in the
public domain." Consequences are spelled out: "we do not normally accept
pull requests, because if we did take a pull request, the changes in that
pull request might carry a copyright and the SQLite source code would then
no longer be fully in the public domain."

[repo] Contact policy: questions go to the SQLite Forum (anonymous postings
permitted), bug reports go to a dedicated bugs forum, and the README even
warns that private email reports are "liable to be copy/pasted onto the
SQLite bugs forum anyhow."

[repo] Build instructions are concrete: on Unix-like systems, build in a
separate directory, run the configure script (autosetup-based), then make
targets named `sqlite3` (the CLI), `sqlite3.c` ("the amalgamation source
file"), and `sqldiff`; test targets (`test`, `releasetest`) require TCL
8.6+; compile-time options pass through `OPTIONS=...` such as
`-DSQLITE_OMIT_DEPRECATED`. Windows builds use MSVC, with TCL needed only
for tests.

### 3.2 What it enforces (conventions, API contracts, guidance the tool publishes)

[repo] The GitHub repository is declared a mirror, not the source of
truth - patches and check-in identity belong to the Fossil repository, and
the README instructs readers to use official check-in names when
communicating.

[repo] Contribution flow is defined by the license: no normal pull
requests, because copyright hygiene protects the public-domain status.

[repo] The build contract centers on the amalgamation: one self-contained
`sqlite3.c` plus a header, which is the published integration surface for
embedding.

[repo] Testing has dedicated targets and extra tool requirements
(TCL, and for `releasetest`, items like valgrind), signaling that test
infrastructure is part of the deliverable.

[std] Practitioner conventions around the engine itself: one database file
per application or per user; WAL mode for concurrent readers with a
writer; foreign keys enabled per connection; `PRAGMA integrity_check` as a
health check; the database file copied while no writer holds it, or via the
backup API.

### 3.3 Patterns worth copying (annotated examples)

[std] Good: treat the database file as a build artifact of the app's data,
with explicit pragmas per connection.

```python
conn = sqlite3.connect("app.db")
conn.execute("PRAGMA foreign_keys = ON")
conn.execute("PRAGMA journal_mode = WAL")
conn.execute(
    "CREATE TABLE IF NOT EXISTS settings ("
    " key TEXT PRIMARY KEY, value TEXT NOT NULL)"
)
```

Why it is good [std]: foreign keys do nothing until enabled per connection,
WAL buys reader-writer concurrency, and idempotent DDL keeps first-run
setup deterministic.

[std] Bad: sharing one file across processes with no strategy.

```text
# Anti-pattern: two services write app.db over a network share.
service-a: writes rows every second
service-b: reads and rewrites the same file over SMB
# result: lock contention, "database is locked" errors, corruption risk
```

[std] SQLite expects the file on local storage with a single writer
(usually); a network share plus multiple writers is the classic corruption
recipe. Serialize writes or give each process its own file.

### 3.4 Laws and principles it embodies

- [std] Schema safety still applies embedded: constraints and types in the
  file, declared once, checked always.
- [std] Migrations for embedded stores are app-shipped steps: version the
  schema, apply steps in order at startup, keep them idempotent.
- [std] Backup is a file copy done right: quiesce writers or use the
  documented backup path; copying a live file mid-write can yield a broken
  snapshot.
- [std] Simplicity as a feature: no server process to run is the design's
  whole point - reach for it when deployment budget is zero.
- [inferred] The public-domain stance explains the engineering culture on
  display in the README: self-contained artifacts, defensive testing
  targets, and strict provenance rules.

### 3.5 How to apply it in a Collestro build task

Reach for SQLite when:

- the task is a CLI, desktop, mobile, or single-server app where an
  embedded file beats running a server;
- tests need a real SQL engine with zero infrastructure - a temp file
  database is the cheapest hermetic fixture;
- the user's stack already uses SQLite (mobile defaults, Electron apps,
  serverless functions).

Reach for something else when:

- multiple machines must write concurrently - that is a client-server
  engine's job;
- the dataset lives mostly in another service and SQLite would only
  duplicate it;
- heavy write concurrency or large analytical scans dominate - scale and
  engine choice should follow the workload, not habit.

Practical defaults [inferred]: enable foreign keys on every connection;
keep a schema version in a meta table; ship migrations as idempotent
steps; never put the database file on a network share; test on a copy of
real-shaped data, not on empty schemas.

### 3.6 Verification and common mistakes

Verify before relying on any detail above:

- build targets and TCL requirements describe the master branch as of the
  fetch; the release the user embeds (or a system package) may differ -
  check the amalgamation and docs shipped with it;
- the README's claims about Fossil workflows matter to contributors, not to
  application developers; do not cite them as usage guidance.

Common mistakes in build tasks [std]:

- forgetting `PRAGMA foreign_keys = ON`, then assuming constraints failed;
- long-running write transactions blocking readers in default journal
  mode;
- copying the database file while a writer is active instead of using the
  backup API or stopping writes;
- embedding SQLite under network-share deployments and blaming "random
  corruption" on the engine.

## 4. Redis (redis/redis)

Fetch status at 2026-12-07: OK. README.md read from the master branch.
Documentation linked from the README: https://redis.io/docs.

### 4.1 What it is (repo-derived facts only)

[repo] The README announces itself as "both a quick start guide to Redis
and a detailed resource for building it from source" - onboarding and
buildbook in one document.

[repo] The positioning sentence: "For developers, who are building
real-time data-driven applications, Redis is the preferred, fastest, and
most feature-rich cache, data structure server, and document and vector
query engine."

[repo] The "Key use cases" list is unusually complete: caching ("multiple
eviction policies, key expiration, and hash-field expiration"); distributed
session store (string, JSON, hash modeling); data structure server
("strings, lists, sets, hashes, sorted sets, JSON, etc." with "counters,
queues, leaderboards, rate limiters" plus "transactions & scripting");
NoSQL data store (key-value, document, time series); search and query
engine (vector search, full-text search, geospatial queries, ranking,
aggregations via Redis Search); event store and message broker (queues,
priority queues, event deduplication, streams, pub/sub); vector store for
GenAI ("short-term memory, long-term memory, LLM response caching
(semantic caching), and retrieval augmented generation (RAG)"); and
real-time analytics (personalization, recommendations, fraud detection).

[repo] The data-type catalog names: String, JSON, Array, Hash (with
hash-field expiration), Redis Search, List, Set, Sorted set, Vector set
(beta), Geospatial indexes, Bitmap, Bitfield, Hyperloglog, Bloom filter,
Cuckoo filter, t-digest, Top-k, Count-min sketch, Time series, Pub/sub,
Stream, Transaction, and server-side programmability via Lua scripts.

[repo] Product naming is documented: "Redis Community Edition (Redis CE)
was renamed Redis Open Source with the v8.0 release"; Redis Ltd. also
offers Redis Software (self-managed, enterprise) and Redis Cloud (managed,
on Google Cloud, Azure, AWS).

[repo] Getting started spans docker (`docker run -d -p 6379:6379
redis:latest`), binary distributions (Snap, Homebrew, RPM, Debian), and
starter projects for Python, C#/.NET, Go, JavaScript, and Java/Spring.

[repo] Build-from-source requirements are versioned and strict: the
instructions "apply to Redis 8.10 and above"; a full build with all data
structures needs GCC/Clang, LLVM 21, CMake 3.25-3.31.6 (CMake 4.x "is not
supported"), Rust 1.94, OpenSSL, and Python 3, with `make bootstrap`
installing prerequisites per OS.

### 4.2 What it enforces (conventions, API contracts, guidance the tool publishes)

[repo] The command surface is a published contract: "a simple, text-based
protocol and well-documented command set" is listed under why people
choose Redis - clients speak commands, not private APIs.

[repo] Extensibility is contractual: "Redis is not limited to the built-in
data structures, it has a modules API that makes it possible to extend
Redis functionality and rapidly implement new Redis commands."

[repo] Transactions carry a defined isolation guarantee: "A request sent by
another client will never be served in the middle of the execution of a
transaction... the commands are executed as a single isolated operation."

[repo] Configuration is file-based and documented: release tarballs bake
bundled modules' `loadmodule` lines into `redis.conf`, while git checkouts
use an auto-generated `redis-full.conf`; core settings live in
`redis.conf`.

[std] Practitioner conventions around it: every cached key gets a TTL;
eviction policy is chosen deliberately (`maxmemory-policy`); persistence
is a choice between RDB snapshots, AOF, or both; keys are namespaced with
colons; the single-threaded command model means one slow command (like
unbounded `KEYS`) hurts everyone.

### 4.3 Patterns worth copying (annotated examples)

[std] Good: cache-aside with TTL and namespacing.

```sh
# read path
GET app:v1:user:42                # miss
# ... load from Postgres, then:
SET app:v1:user:42 "<json>" EX 300
```

Why it is good [std]: the namespace prevents collisions across app
versions; the TTL bounds staleness; the miss path keeps the database as
the source of truth.

[std] Bad: treating Redis as the primary record of truth.

```sh
# Anti-pattern: write-once, never persisted, no TTL.
SET session:42 "<json>"        # no EX, no persistence plan
# host restarts -> everything gone, and nothing else has the data
```

[std] In-memory is the design; without a persistence and ownership plan,
eviction or restart deletes what the business cannot rebuild. Cache
derivable data; persist authoritative data elsewhere.

### 4.4 Laws and principles it embodies

- [std] Data lives by policy: TTLs, eviction, and persistence settings are
  the schema of a cache - undeclared policy is undeletable garbage.
- [std] Migrations for cache-shaped data are usually "delete and rebuild":
  keys are versioned (namespaces) instead of altered in place.
- [std] Backup and restore here means persistence configuration plus
  scheduled RDB/AOF copies - and rehearsing a restore before production
  depends on it.
- [std] Fast feedback is the product: sub-millisecond reads and writes make
  it the inner-loop dependency, which is exactly why policy discipline
  matters.
- [inferred] The breadth of the use-case list is also a warning: Redis can
  do many jobs, so the build task should say which one job it is doing.

### 4.5 How to apply it in a Collestro build task

Reach for Redis when:

- the task needs caching, rate limiting, sessions, leaderboards, queues,
  pub/sub, or streams and no such layer exists yet;
- the project already declares a redis URL or docker service;
- the user asks for ephemeral shared state across app instances.

Reach for something else when:

- the data is authoritative and relational - a cache is not a database;
- the workload needs rich queries and indexes on durable documents - use
  the primary engine first, add search layers deliberately;
- the team cannot own persistence and eviction policy - an undocumented
  Redis is an outage queue.

Practical defaults [inferred]: name every key with a namespace and version;
set explicit TTLs; pick one eviction policy and document it; keep a
persistence mode chosen with the user; monitor hit ratio after launch.

### 4.6 Verification and common mistakes

Verify before relying on any detail above:

- the build matrix (LLVM 21, CMake ceiling, Rust 1.94, 8.10 floor) is
  release-specific; do not copy it onto a project pinned to an older
  Redis;
- module-backed features (Search, JSON, time series, probabilistic
  structures) require builds that bundle those modules; a minimal build
  may lack them.

Common mistakes in build tasks [std]:

- no TTL on cache keys, turning Redis into a slow leak;
- `KEYS *` in production code instead of `SCAN`;
- assuming transactions compose like a SQL database - they queue commands,
  they do not roll back applied writes;
- sharing one Redis for cache and queues with a shared eviction policy, so
  a cache flush can drop pending jobs.

## 5. MongoDB (mongodb/mongo)

Fetch status at 2026-12-07: OK. README.md read from the master branch.
Documentation linked from the README: https://docs.mongodb.com/manual/.

### 5.1 What it is (repo-derived facts only)

[repo] The README opens with "MongoDB README. Welcome to MongoDB!" and
lists the shipped components precisely: "`mongod` - The database server"
and "`mongos` - Sharding router."

[repo] Install paths are enumerated: the community download page,
`brew tap mongodb/brew` on macOS, and the docker image
`mongodb/mongodb-community-server`; the separate MongoDB shell
(`mongosh`) has its own download page and `brew install mongosh`.

[repo] Running is documented concretely: `./mongod --help` for options;
"sudo mkdir -p /data/db" then `./mongod` for a single-server database; the
shell "connects to localhost and test database by default."

[repo] Building from source is delegated to a repository document
(docs/building.md); packaging "will generate RPM and Debian packages" via
buildscripts/packager.py; Compass installs through the bundled
`install_compass` script.

[repo] Client integration is defined as drivers: "Client drivers for most
programming languages are available" at the drivers page of the manual.

[repo] The license paragraph is a governance contract: "Versions released
prior to October 16, 2018 are published under the AGPL. All versions
released after October 16, 2018, including patch fixes for prior versions,
are published under the Server Side Public License (SSPL) v1... Files
subject to the SSPL will be noted in their headers."

[repo] Learning resources are pointed at explicitly: the manual, the
developer center, MongoDB University, MongoDB Atlas for cloud hosting, and
community forums split between usage questions and server development.

### 5.2 What it enforces (conventions, API contracts, guidance the tool publishes)

[repo] The process model is a contract: applications talk to `mongod`
through drivers; `mongos` fronts sharded clusters - the README names both
roles without blurring them.

[repo] The default data path `/data/db` and default localhost connection
are documented behavior of a plain start, which is what makes a local
dev loop three commands long.

[repo] Driver-based client integration is the published way in: there is
no official SQL surface; each language goes through its driver.

[repo] Licensing is a real constraint the README makes impossible to miss:
SSPL v1 for current releases, with header-marked SSPL files - a build task
shipping or redistributing this source must check compatibility [inferred
from the quoted text].

[std] Practitioner conventions around MongoDB: documents are BSON-shaped
with ids; collections group documents; indexes are declared for query
patterns; replica sets provide replication and elections; the aggregation
pipeline does transformation server-side; schema design trades embedding
against referencing per access pattern.

### 5.3 Patterns worth copying (annotated examples)

[std] Good: schema designed around the query, indexes declared alongside.

```javascript
// one query drives the shape: orders per customer, newest first
db.orders.createIndex({ customer_id: 1, created_at: -1 });

db.orders.find({ customer_id: 42 })
  .sort({ created_at: -1 })
  .limit(20);
```

Why it is good [std]: the index matches the sort and filter exactly, the
query is bounded by `limit`, and the document shape was chosen to serve
this access pattern without joins.

[std] Bad: collections as dumping grounds with query-time guessing.

```javascript
// Anti-pattern: everything in one collection, no indexes, scan everything.
db.events.find({ $where: "this.type === 'login' && this.user === 42" });
// then filter the rest in application code
```

[std] `$where` executes JavaScript per document; without an index the scan
is linear; filtering in app code moves the database's job into the
service. Declare indexes for known patterns and filter server-side.

### 5.4 Laws and principles it embodies

- [std] Schema safety here is application-designed: the schema lives in
  the access patterns and validation rules, so design reviews must cover
  document shape, not just fields.
- [std] Migrations are data reshapes: versioned scripts that walk
  collections forward, run in batches, and stay resumable.
- [std] Backup and restore uses the documented tooling paths (dump/restore
  or storage-level snapshots [std]) and is rehearsed like any other
  disaster plan.
- [std] Fast feedback: document stores let iterations change shape without
  ALTER TABLE, which speeds prototyping - and shifts the correctness burden
  onto the app.
- [inferred] The README's split of components (server, router, shell,
  Compass) enforces a mental model: know which binary you are configuring
  before editing anything.

### 5.5 How to apply it in a Collestro build task

Reach for MongoDB when:

- the project already uses it (connection strings, mongoose/native driver
  deps) or the user names it;
- the data is naturally document-shaped with varied fields per record and
  reads dominate;
- the user asks for flexible schemas with server-side aggregation.

Reach for something else when:

- relationships are dense and transactional - a relational engine keeps
  integrity enforceable;
- the team expects SQL joins and strict schemas from day one;
- licensing review has not cleared SSPL redistribution of the database
  server itself.

Practical defaults [inferred]: validate documents with schema validation
rules at the collection level; every list query gets a matching compound
index; keep write concern and read concern explicit in connection
settings; never derive money amounts by reading documents twice.

### 5.6 Verification and common mistakes

Verify before relying on any detail above:

- the README describes building and running from this source tree; for
  application work, the manual and the driver docs of the user's version
  are the authority;
- sharded and replica-set deployments add configuration surfaces this
  README does not cover - treat cluster behavior as separate research.

Common mistakes in build tasks [std]:

- designing collections around entities instead of queries, then fighting
  with lookups;
- unbounded arrays inside documents that grow past document limits;
- missing compound indexes for the real sort-and-filter combination;
- assuming multi-document transactions everywhere by default instead of
  checking versioned support and performance costs.

## 6. Prisma (prisma/prisma)

Fetch status at 2026-12-07: OK. README.md read from the main branch. The
README describes the "Prisma 8" generation of the ORM, including its
release status; documentation linked from the README:
https://www.prisma.io/docs/orm.

### 6.1 What it is (repo-derived facts only)

[repo] The README states the generation shift outright: "Prisma 8 is a
TypeScript rewrite of Prisma ORM, designed to be extensible, composable,
and AI-agent friendly by default." It is labeled a release candidate, "a
complete implementation we stand behind", with a linked feature scoreboard
naming remaining gaps; release 8.0 is described as expected "in the next
four to eight weeks."

[repo] Requirements: "Node.js 24 or newer" and a package manager (npm,
pnpm, or yarn). License: Apache 2.0.

[repo] Two install flows are documented. New projects use
`npm create prisma`, an "interactive scaffolder" that "picks an app
template (Next.js, Hono, Nuxt, Astro, NestJS, SvelteKit, TanStack Start,
or Elysia) and wires Prisma 8 in with your chosen database (PostgreSQL or
MongoDB)"; it finishes with "a runnable app, a starter contract, and the
agent skills already installed." Existing projects run
`npx prisma orm init`, which "writes `prisma.config.ts`, scaffolds a
starter contract and `db.ts` under `src/prisma/`, installs the runtime,
and emits the contract. It does not touch your framework or build setup."

[repo] The AI workflow is part of the product: installers leave "a
top-level `prisma-8.md` primer at your project root for any agent to read
first" and install "one `SKILL.md` per workflow into the directories agent
runtimes read" (`.claude/skills/`, `.cursor/skills/`,
`.agents/skills/`, `.devin/skills/`). "Skills ship inside the Prisma
packages your project installs, so they always describe the version in
use." `npx prisma skills sync` installs them for existing projects.

[repo] Extensibility is architectural: "Prisma 8 has a minimal core.
Everything around it, including Postgres support itself, is built on the
same public SPI that's available to any author." Shipped extensions are
listed: pgvector (vector columns and similarity search), PostGIS
(geometry and geo queries), Supabase (auth and storage tables with
role-bound clients), arktype-json (JSON columns validated by an arktype
schema), postgres-contrib (trusted PostgreSQL contrib modules, "starting
with `citext`"), and a CipherStash integration for searchable encryption.

[repo] Supported databases carry published maturity levels: PostgreSQL
"Generally Available from release 8.0"; MongoDB, SQLite, MySQL (8.4+), and
MariaDB (10.11+) are "Early Access from release 8.0"; the feature
scoreboard "does not yet cover MySQL or MariaDB."

[repo] Version and support policy: "Using Prisma 7? It is maintained for
eighteen months after release 8.0" on a `v7` branch; new projects are told
to start on 8. Contributing requires DCO signoff, and security issues go
through private vulnerability reporting rather than public issues.

### 6.2 What it enforces (conventions, API contracts, guidance the tool publishes)

[repo] Configuration is file-first: `prisma.config.ts` is the written
configuration surface of `orm init`, and the runtime plus contract live
under `src/prisma/` by its scaffolding convention.

[repo] The "contract" is the README's core vocabulary: scaffolding emits a
starter contract, `orm init` "emits the contract", and the agent skill
"opens its contract and queries references" before driving a change. The
published flow expects the data model to be a versioned, reviewable
artifact rather than inline code.

[repo] Agents are first-class operators: the README's example asks an agent
to "Add a `posts` model with a relation to `users`, then write a query
that loads each user's three most recent posts," and the feedback flow
"drafts a structured GitHub issue" for bugs - the project's guidance is
that model changes flow through the skill plus contract pipeline.

[repo] Database support is tiered, and the README tells consumers to read
the maturity levels before relying on a backend - a compatibility contract
stated per database.

[std] Practitioner conventions for any typed ORM: the schema/model file is
the source of truth; migrations are generated, ordered, and committed
together with the schema change that produced them; generated client code
is not hand-edited; database review accompanies model review.

### 6.3 Patterns worth copying (annotated examples)

[std] Good: model change, migration, and usage land together.

```text
src/prisma/contract        <- data model reviewed like code
migrations/0002_add_posts  <- generated migration, committed with the model
src/posts/service.ts       <- typed queries against the generated runtime
```

Why it is good [std]: review sees all three layers at once; CI can apply
migrations against a scratch database; nothing is hand-patched after the
fact.

[std] Bad: bypassing the migration pipeline.

```text
# Anti-pattern: model edited, database altered by hand in prod.
psql> ALTER TABLE users ADD COLUMN tier text;   -- done "quickly" by an admin
# contract still lacks tier -> generated runtime and DB drift apart
```

[std] Once hand-ALTERs exist, the declared model no longer describes the
database; every later generated migration starts from a lie. Keep one
pipeline from model to schema.

### 6.4 Laws and principles it embodies

- [std] Schema safety: the declared model plus database constraints are
  one contract; drift between them is the bug class the toolchain exists
  to prevent.
- [std] Migrations are versioned artifacts: generated, ordered, committed,
  and applied by the same pipeline in every environment.
- [std] Backup and restore stays the engine's job: the ORM layers types on
  top, never replaces operational backup practice.
- [std] Fast feedback: typed queries turn schema mistakes into compile-time
  errors instead of runtime surprises.
- [inferred] Shipping agent skills inside the package is a convention worth
  copying: guidance that travels with the dependency can never describe a
  version other than the installed one.

### 6.5 How to apply it in a Collestro build task

Reach for Prisma when:

- a Node.js/TypeScript project needs a typed data layer and the user picks
  Prisma, or the repo already has `prisma.config.ts` and a contract under
  `src/prisma/`;
- the task adds models, relations, or queries and should produce the
  migration in the same change;
- the user works through an agent and wants the published skill workflow
  honored.

Reach for something else when:

- the database backend the task needs is listed as Early Access and the
  user requires GA support;
- the project standardized on another ORM and no migration was requested;
- the task is raw SQL performance work - a query planner issue is not an
  ORM issue.

Practical defaults [inferred]: run `orm init` exactly as documented; commit
the contract and migrations together; read the maturity table before
promising features for a given database; keep generated artifacts out of
manual edits.

### 6.6 Verification and common mistakes

Verify before relying on any detail above:

- this README describes a release candidate generation with dates and gaps
  of its own; check the current release status and scoreboard before
  quoting capabilities;
- database maturity levels (GA vs Early Access) change with releases;
  confirm against the docs the README links.

Common mistakes in build tasks [std]:

- editing the generated runtime or hand-ALTERing the database behind the
  tool's back;
- applying migrations manually on production instead of through the
  pipeline the project uses;
- assuming a backend's full feature set from another backend's behavior -
  maturity tiers exist precisely because they differ;
- forgetting that the runtime requires Node.js 24+ per the README, breaking
  older CI images.

## 7. Drizzle ORM (drizzle-team/drizzle-orm)

Fetch status at 2026-12-07: OK. README.md read from the main branch.
Documentation linked from the README: https://orm.drizzle.team/docs/overview.

### 7.1 What it is (repo-derived facts only)

[repo] The README labels Drizzle "Headless ORM for NodeJS, TypeScript and
JavaScript" and describes it as "a modern TypeScript ORM ... lightweight
at only ~7.4kb minified+gzipped, and it's tree shakeable with exactly 0
dependencies."

[repo] Database scope: "Drizzle supports every PostgreSQL, MySQL and
SQLite database, including serverless ones like Turso, Neon, Xata,
PlanetScale, Cloudflare D1, FlyIO LiteFS, Vercel Postgres, Supabase and
AWS Data API. No bells and whistles, no Rust binaries, no serverless
adapters, everything just works out of the box."

[repo] Runtime scope: "Drizzle is serverless-ready by design. It works in
every major JavaScript runtime like NodeJS, Bun, Deno, Cloudflare Workers,
Supabase functions, any Edge runtime, and even in browsers."

[repo] A stated operating constraint: "never introducing any data proxies
into your infrastructure" - the README presents direct connections and
small payload as design goals.

[repo] The API positioning: "It lets you declare SQL schemas and build both
relational and SQL-like queries, while keeping the balance between
type-safety and extensibility for toolmakers to build on top." The README
explicitly offers two query styles - relational and SQL-like.

[repo] The ecosystem section names two companions: "Drizzle Kit CLI
companion for you to have hassle-free migrations. It can generate SQL
migration files for you or apply schema changes directly to the database,"
and "Drizzle Studio" to "effortlessly browse and manipulate data in your
database of choice."

[std] Community context: Drizzle's reputation is "SQL that types back" -
schemas declared in TypeScript, queries that read like SQL, and migrations
as SQL files you can read and edit before applying.

### 7.2 What it enforces (conventions, API contracts, guidance the tool publishes)

[repo] Schema declaration is the entry contract: TypeScript modules
declare the SQL schema, from which types and queries flow [std for the
mechanics; the "declare SQL schemas" claim is repo].

[repo] Migrations have a documented tool boundary: drizzle-kit either
generates SQL migration files or applies changes directly - and the README
presents both as legitimate modes, leaving the choice visible to the team.

[repo] Zero dependencies and tree-shakeability are published contracts: the
ORM commits to not bloating the bundle and not requiring extra runtime
packages.

[repo] Dialect breadth (PostgreSQL, MySQL, SQLite plus named serverless
platforms) is a compatibility contract, with "no Rust binaries, no
serverless adapters" as the stated cost model.

[std] Practitioner conventions around drizzle-kit: schema files in one
directory; `generate` produces timestamped SQL migrations; migrations are
committed and applied in order per environment; the journal table keeps
applied history so re-runs are no-ops.

### 7.3 Patterns worth copying (annotated examples)

[std] Good: schema, generated migration, and typed query in one commit.

```ts
// schema.ts - declared once, types flow from it
export const orders = pgTable('orders', {
  id: serial('id').primaryKey(),
  customerId: integer('customer_id').notNull(),
  status: text('status').notNull().default('open'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});
```

Why it is good [std]: column types, defaults, and nullability are declared
in one place; the generated migration and the application types cannot
silently disagree.

[std] Bad: migrations as afterthoughts.

```ts
// Anti-pattern: alter the schema live, generate "migrations" never applied.
await db.execute(sql`ALTER TABLE orders ADD COLUMN tier text`);
// drizzle-kit diff now shows a phantom change nobody can reproduce
```

[std] Running DDL outside the migration pipeline breaks the journal: the
next generated migration doubles or conflicts with the manual change, and
fresh environments cannot be built from scratch.

### 7.4 Laws and principles it embodies

- [std] Schema safety: the declared schema is the single source of truth;
  anything the database has that the schema lacks is drift to fix.
- [std] Migrations as code: generated SQL files are reviewed, ordered, and
  applied the same way in dev, CI, and production.
- [std] Backup and restore remain engine-level operations: the ORM does
  not replace pg_dump, sqlite backups, or managed snapshots.
- [std] Fast feedback: typed queries plus lightweight runtime keep the
  edit-run loop tight, including on edge runtimes.
- [inferred] "Feels like SQL" is a safety feature: teams can predict the
  emitted query, which makes review meaningful.

### 7.5 How to apply it in a Collestro build task

Reach for Drizzle when:

- a TypeScript project wants a typed data layer with minimal bundle and
  dependency cost, especially on serverless or edge runtimes;
- the stack is PostgreSQL, MySQL, or SQLite (including the serverless
  flavors the README names);
- the user wants migrations as readable SQL files.

Reach for something else when:

- the team wants the codegen-and-contract workflow of Prisma and picked it
  explicitly;
- the project relies on very high-level ORM features (unit-of-work,
  change tracking) rather than explicit queries;
- the database is outside the three declared dialects.

Practical defaults [inferred]: one schema directory per database; commit
generated migrations with the schema change; apply through drizzle-kit or
the project's migration runner, never ad-hoc DDL; keep raw `sql` escapes
for the odd cases and review them carefully.

### 7.6 Verification and common mistakes

Verify before relying on any detail above:

- size and dependency claims (~7.4kb, zero dependencies) are the README's
  own numbers for a particular release; do not quote them for a different
  version;
- serverless platform support specifics (connection semantics, drivers)
  belong to the platform docs the README links.

Common mistakes in build tasks [std]:

- generating migrations but applying them by hand in some environments;
- editing already-applied migration files instead of adding new ones;
- assuming the relational query API replaces understanding of joins -
  review still requires reading the emitted SQL;
- mixing direct driver calls and Drizzle queries for the same tables,
  splitting the truth about schema state.

## 8. system-design-primer (donnemartin/system-design-primer)

Fetch status at 2026-12-07: OK. README.md read from the master branch; the
README is the content itself (about 1,800 lines of study material).

### 8.1 What it is (repo-derived facts only)

[repo] The README's motivation block states the mission in two lines:
"Learn how to design large-scale systems" and "Prep for the system design
interview," adding that "Learning how to design scalable systems will help
you become a better engineer."

[repo] It defines its own shape: "This repo is an organized collection of
resources to help you learn how to build systems at scale," maintained as
"a continually updated, open source project" that welcomes contributions
(fix errors, improve sections, add sections, translate).

[repo] Interview preparation is a first-class deliverable: "Practice
common system design interview questions and compare your results with
sample solutions: discussions, code, and diagrams," plus a study guide, a
"how to approach" method, question lists with solutions, and object
oriented design questions with solutions.

[repo] Retention tooling ships in-repo: Anki flashcard decks "use spaced
repetition to help you retain key system design concepts" (system design
deck, system design exercises deck, object oriented design exercises
deck), and a sister repository, "Interactive Coding Challenges", covers
coding interview practice with its own deck.

[repo] The topic index is the table of contents of the field, each entry
"with pros and cons" and the header promise: "Everything is a trade-off."
Topics include: performance vs scalability; latency vs throughput;
availability vs consistency with CAP (CP and AP); consistency patterns
(weak, eventual, strong); availability patterns (fail-over, replication,
availability in numbers); DNS; content delivery networks (push and pull);
load balancers (active-passive, active-active, layer 4 and layer 7,
horizontal scaling); reverse proxies; the application layer (microservices,
service discovery); databases (RDBMS with master-slave and master-master
replication, federation, sharding, denormalization, SQL tuning; NoSQL as
key-value, document, wide column, and graph stores; "SQL or NoSQL");
caching at client, CDN, web server, database, and application levels with
cache-aside, write-through, write-behind, and refresh-ahead patterns;
asynchronism (message queues, task queues, back pressure); communication
(TCP, UDP, RPC, REST); security; and an appendix with "powers of two",
"latency numbers every programmer should know", real world architectures,
company architectures, and company engineering blogs.

[repo] The interview method is published as four steps: "Outline use
cases, constraints, and assumptions"; "Create a high level design"; "Design
core components"; "Scale the design" - plus a section on back-of-the-
envelope calculations.

[repo] Worked solutions are named: Pastebin (or Bit.ly), the Twitter
timeline and search, a web crawler, Mint.com, social network data
structures, a key-value store for a search engine, Amazon's sales ranking
by category, and a system that "scales to millions of users on AWS."

[repo] The README ships in many maintained translations, with a
TRANSLATIONS.md and a standing call for more.

### 8.2 What it enforces (conventions, API contracts, guidance the tool publishes)

[repo] The guide's method contract is the four-step approach with explicit
assumption writing - every design starts from use cases, constraints, and
assumptions on paper before drawing boxes.

[repo] Its editorial contract is trade-off framing: each topic section is
promised with "pros and cons", which sets the expectation that no section
crown's a winner - options are compared, not ranked.

[repo] Its study contract is spaced repetition plus practice: decks and
solutions exist so the reader produces their own answer first and then
compares, per the README's own instruction to "compare your results with
sample solutions."

[std] Practitioner conventions this guide reinforces: quantify with
back-of-the-envelope numbers before choosing infrastructure; state the
consistent/available trade-off explicitly per data store; separate the
read path (cache) from the write path (database) in any design; treat
estimated QPS and storage as inputs, not decoration.

### 8.3 Patterns worth copying (annotated examples)

[std] Good: a design review that quantifies before it decides.

```text
Requirements: 5M DAU, 10 posts/user/day, 1KB/post
Write load:   5M * 10 = 50M writes/day ~ 580 writes/s average (peak x3)
Storage:      50M * 1KB = 50GB/day, ~18TB/year
Read load:    read:write 100:1 -> ~58K reads/s -> cache hot rows
Decision:     SQL primary + cache-aside; CDN for media; queue for fan-out
```

Why it is good [std]: every architectural choice is preceded by a number
anyone can recompute; the trade-off (strong consistency on writes,
eventual freshness on reads) is stated, not implied.

[std] Bad: box-and-arrow design with no numbers.

```text
# Anti-pattern: "we'll use microservices, Kafka, and Kubernetes" first,
# with no user count, no write rate, no storage estimate, and no reason
# any component could not be a monolith plus a database.
```

[std] Without scale numbers the design cannot fail on evidence - it just
mirrors the last conference talk. The primer's own appendix of latency
numbers exists to make this habit cheap.

### 8.4 Laws and principles it embodies

- [std] Everything is a trade-off: the README's own motto; any proposal
  that claims to have none is hiding its costs.
- [std] Schema safety at scale: sharding, federation, and denormalization
  are schema-level decisions made early because they are expensive to
  reverse.
- [std] Migrations and evolution: at scale, schema changes are online
  procedures with backfills and dual writes, not overnight ALTERs.
- [std] Backup and restore thinking appears as replication and fail-over:
  availability patterns are disaster plans running continuously.
- [std] Fast feedback and observability: latency numbers and powers of two
  are the shared vocabulary that makes performance arguments precise.

### 8.5 How to apply it in a Collestro build task

Reach for this material when:

- the task asks to design or extend a system architecture and the user
  wants trade-offs laid out, not just a tool choice;
- capacity or consistency questions appear ("will Postgres hold?", "do we
  need a queue?") and estimates would settle them;
- documentation of an architecture decision is part of the deliverable.

Reach for something else when:

- the task is a small CRUD app - the primer's scale machinery would be
  decoration; pick the boring engine and move on;
- the user needs a specific vendor's operational guide rather than
  general principles;
- an interview-style exercise was not requested and time is fixed.

Practical defaults [inferred]: open every design note with estimated
users, writes, and storage; name the consistency choice per data store;
prefer one relational engine plus one cache until numbers say otherwise;
cite the latency table when arguing about I/O budgets.

### 8.6 Verification and common mistakes

Verify before relying on any detail above:

- the topic list above reflects the README at fetch time; sections move
  under development, and translations multiply - re-check before citing
  the guide's structure;
- the guide aggregates community knowledge with named source links per
  section; for authoritative claims, follow those links rather than the
  summary.

Common mistakes in build tasks [std]:

- quoting the primer's solutions as if they were vendor documentation;
- skipping the estimate step and jumping to infrastructure choices;
- treating "NoSQL vs SQL" as identity instead of workload analysis;
- designing for a scale the product will not reach this year, paying the
  complexity tax immediately.

## 9. Sphinx (readthedocs/sphinx)

Fetch status at 2026-12-07: unavailable. The assigned URL
https://github.com/readthedocs/sphinx returned HTTP 404 for the project
page, and raw.githubusercontent.com README lookups for
readthedocs/sphinx failed on main and master across README file names.
No repo-derived facts are recorded for this entry. Standard knowledge
context: the Sphinx documentation project is commonly hosted at
github.com/sphinx-doc/sphinx; that URL was outside this file's assignment
and was not fetched, so any Sphinx statements elsewhere in this file are
labeled [std] only.

## 10. MkDocs (mkdocs/mkdocs)

Fetch status at 2026-12-07: OK. README.md read from the master branch.
Documentation site linked from the README: https://www.mkdocs.org.

### 10.1 What it is (repo-derived facts only)

[repo] The README's subtitle: "Project documentation with Markdown." The
description sentence that follows is the tool's whole pitch: "MkDocs is a
fast, simple and downright gorgeous static site generator that's geared
towards building project documentation. Documentation source files are
written in Markdown, and configured with a single YAML configuration
file."

[repo] Extensibility is stated in the same breath: "It is designed to be
easy to use and can be extended with third-party themes, plugins, and
Markdown extensions."

[repo] The features list is four bullets: "Build static HTML files from
Markdown files"; "Use Plugins and Markdown Extensions to enhance MkDocs";
"Use the built-in themes, third party themes or create your own"; and
"Publish your documentation anywhere that static files can be served."

[repo] Support boundaries are drawn in public: the project answers
questions about "core features of MkDocs" via GitHub Discussions and a
Gitter/Matrix chat room, while "questions or bug reports about features of
third-party themes, plugins, extensions or similar should be made to their
respective projects."

[repo] Governance facts: a Contributing Guide; the PyPA Code of Conduct
governs the project's spaces; a catalog repository of third-party plugins,
themes, and recipes is linked; releases are documented at
mkdocs.org/about/release-notes; license is BSD-2-Clause.

### 10.2 What it enforces (conventions, API contracts, guidance the tool publishes)

[repo] The input contract is Markdown files plus one YAML configuration
file - documentation source is plain text that diffs well and reviews
well [inferred from the "single YAML configuration file" design].

[repo] The output contract is static HTML: no server-side runtime is
required, and hosting is defined as "anywhere that static files can be
served."

[repo] The theming contract is pluggable: built-in themes, third-party
themes, or your own, with the catalog as the published discovery surface.

[repo] The support contract keeps core and ecosystem separate: core
features are the project's responsibility; plugin behavior is the
plugin's.

[std] Docs-as-code conventions MkDocs exemplifies: docs live in the same
repository as code; `mkdocs serve` gives a live-reloading local preview;
`mkdocs build` produces the deployable site in CI; navigation is declared
in the YAML file so page order is reviewable.

### 10.3 Patterns worth copying (annotated examples)

[std] Good: docs wired into the repo and CI like tests.

```yaml
# mkdocs.yml - navigation is reviewable in diffs
site_name: Billing Service
nav:
  - Home: index.md
  - Concepts: concepts.md
  - Runbooks: runbooks.md
```

```sh
mkdocs serve          # author with instant feedback
mkdocs build --strict # CI fails on broken links and warnings
```

Why it is good [std]: pages are pull-requested with the code they
describe; `--strict` turns doc rot into a build failure; the nav file
makes structure a reviewable artifact.

[std] Bad: docs only in a wiki nobody versions.

```text
# Anti-pattern: deployment runbook lives in a wiki page.
# - no diff history tied to code changes
# - not built or tested, links rot silently
# - grep finds nothing during an incident
```

[std] When the runbook and the service drift apart, incidents find out
first. Version the runbook beside the service and build it.

### 10.4 Laws and principles it embodies

- [std] Docs-as-code: documentation uses the same tools as code - version
  control, review, CI, releases.
- [std] Versioning: docs ship with the version they describe; release
  notes and tags are part of the documentation surface.
- [std] Single source of truth: one Markdown tree feeds the whole site;
  duplication between wiki and repo is drift waiting to happen.
- [std] Fast feedback: the preview server shortens the edit-see loop to
  seconds, the same principle test runners apply to code.
- [inferred] Simplicity is the enforcement model: Markdown plus one YAML
  file keeps the contribution barrier low enough that non-developers
  actually contribute.

### 10.5 How to apply it in a Collestro build task

Reach for MkDocs when:

- the project needs a documentation site from Markdown in-repo and the
  user picked MkDocs or already has `mkdocs.yml`;
- the ask includes runbooks, guides, or API pages that should build in CI;
- simplicity wins: no custom Markdown stack, standard pages, a catalog
  theme.

Reach for something else when:

- the user needs deep cross-referencing, autodoc from docstrings, or
  multi-version canonical builds - the heavier Python-docs stack (Sphinx,
  [std]) is the usual answer;
- the docs are one README and no site is requested;
- a platform (Notion, Confluence) is already mandated by the user.

Practical defaults [inferred]: enable `--strict` builds in CI; keep nav
explicit; pin the theme and plugins; treat runbooks as product code with
owners and review.

### 10.6 Verification and common mistakes

Verify before relying on any detail above:

- theme names, plugin APIs, and build flags change between releases;
  check the installed MkDocs version's docs before scripting CI;
- third-party theme behavior is governed by those projects, per the
  README's own support boundary.

Common mistakes in build tasks [std]:

- committing a nav that silently omits new pages instead of failing the
  build;
- piling on plugins until builds are brittle and slow;
- letting generated API pages be edited by hand, then overwritten;
- deploying docs only at release time when they could build on every
  merge.

## 11. Engine selection and migration-safety guide

[std] Everything in this section is standard public knowledge or this
file's synthesis; it is not quoted from any repository above.

### 11.1 Workload-first framing

Pick the engine by naming the workload first:

- who writes, how often, and can writes conflict?
- who reads, how fresh must reads be, and what shape are the queries?
- what must survive a crash, and what may be lost?
- what consistency does the business rule actually require?

Then map the workload to an engine family, not to a fashion. A cache, a
system of record, a search index, and a message log are different jobs -
rarely one engine's job.

### 11.2 Relational engines: PostgreSQL vs SQLite

| Question                              | PostgreSQL            | SQLite                    |
| ------------------------------------- | --------------------- | ------------------------- |
| Server process                        | Yes, client-server    | None, embedded file       |
| Concurrent writers                    | Many, MVCC            | One writer (WAL helps)    |
| Network access                        | Native                | Not over a network share  |
| Storage ceiling                       | Terabytes, tuned      | Comfortable to gigabytes  |
| Operational cost                      | Runs, backs up, patch | Practically zero          |
| Extensions and rich types             | Broad ecosystem       | Compile-time options      |

Rules of thumb [std]:

- one process or device owning its data: SQLite, almost always;
- many services sharing a source of truth: PostgreSQL;
- tests and local development: SQLite (or a containerized Postgres when
  dialect-specific features are used);
- the choice is reversible only if SQL stays standard and migrations stay
  portable.

### 11.3 Redis: cache, queue, and data structure server

Reach for Redis when the job is: caching computed results with TTLs;
rate limiting; sessions shared across app instances; leaderboards and
counters; simple queues, pub/sub, or streams; ephemeral cross-service
state.

Do not reach for Redis when the data is the system of record, when the
team cannot commit to persistence and eviction policy, or when the
queries need joins and rich indexes - that is the primary engine's job.

Defaults that prevent outages [std]: every key gets a TTL or an owner;
`maxmemory-policy` is chosen on purpose; persistence (RDB, AOF, or both)
is decided with the user; production traffic uses `SCAN`, never `KEYS`.

### 11.4 MongoDB: document store

Reach for MongoDB when records are naturally document-shaped, fields vary
per record, reads dominate, and the access patterns are known well enough
to index.

Do not reach for MongoDB when integrity spans many entities with strict
transactions, when the team expects SQL joins and reporting tools, or
when licensing review has not cleared the server's license for the
deployment shape.

Defaults that prevent pain [std]: schema validation at the collection
level; compound indexes matching sort-and-filter pairs; bounded document
growth (no unbounded embedded arrays); explicit read and write concerns.

### 11.5 Engine selection matrix

| Workload                                  | First choice   | Reason it wins                     |
| ----------------------------------------- | -------------- | ---------------------------------- |
| System of record, relational integrity    | PostgreSQL     | Constraints, transactions, SQL     |
| Embedded/local-first, zero ops            | SQLite         | File-based, no server              |
| Cache, rate limits, sessions, queues      | Redis          | In-memory speed, TTLs, structures  |
| Flexible documents, known read patterns   | MongoDB        | Document model, indexes, pipeline  |
| Typed app layer over the above (Node/TS)  | Prisma/Drizzle | Type-safe models and migrations    |
| Scale architecture questions              | Primer methods | Estimates and trade-offs first     |

Notes [std]: MySQL and SQL Server remain valid relational picks when the
platform or team already runs them; the build skill should follow the
user's infrastructure before its own defaults.

### 11.6 Migration tooling comparison

| Aspect             | Prisma 8 flow [repo]        | drizzle-kit [repo]            | Hand-written SQL [std]     |
| ------------------ | --------------------------- | ----------------------------- | -------------------------- |
| Schema source      | Contract under src/prisma   | TypeScript schema files       | SQL files, ordered         |
| Migration artifact | Generated, pipeline-applied | Generated SQL files           | Authored directly          |
| Apply modes        | Pipeline                    | Generate files or apply       | Tool or runner of choice   |
| Type safety        | Generated runtime types     | Types flow from schema        | None built in              |
| Review surface     | Contract plus migration     | Schema diff plus SQL          | The SQL itself             |
| Best when          | TS teams want codegen flow  | TS teams want SQL-like flow   | DBA-led or polyglot stacks |

Principles that apply to all three [std]:

1. Migrations are append-only history: never edit an applied migration,
   always add the next one.
2. Every migration runs in the same pipeline in dev, CI, and production -
   no manual DDL anywhere, ever.
3. Expanding before contracting: add the new column and write both paths,
   backfill, then remove the old path in a later migration.
4. Rehearse restores and rollbacks on a production-shaped copy; a
   migration untested against real-shaped data is a rumor.
5. Large backfills run in batches with progress tracking and resume
   capability.

### 11.7 Backup and restore basics per engine

[std] The commands below are the classic, widely documented starting
points; verify flags against the installed versions.

- PostgreSQL:
  - dump a database: `pg_dump -Fc dbname > dbname.dump`
  - restore: `pg_restore -d dbname dbname.dump`
  - physical backups and point-in-time recovery come from base backups
    plus WAL archiving, configured by the operator.
- SQLite:
  - safe online backup: the `.backup` command or the backup API, not a
    raw file copy while writers are active;
  - text export for small databases: `.dump`.
- Redis:
  - durability is configured (RDB snapshots, AOF, or both);
  - a restore is loading the persisted dump on start - rehearse it,
    including module-backed data;
  - replication is availability, not a backup plan.
- MongoDB:
  - logical: `mongodump` / `mongorestore` with consistent flags;
  - filesystem or snapshot backups of the data directory with the
    journaling story understood;
  - replica set members reduce blast radius; they are not archives.

Universal rules [std]:

1. An untested backup is not a backup - schedule restore drills.
2. Backups are encrypted, access-controlled, and off the primary host.
3. Retention and RPO/RTO targets are written down before an incident.
4. Schema and data backups move together for logical dumps of mixed
   systems.

### 11.8 Documentation tooling: MkDocs and Sphinx

- MkDocs: Markdown in, static site out, one YAML config - best when docs
  are hand-written pages next to code and the team wants the lowest
  contribution barrier [repo for the design claims; verdict std].
- Sphinx [std, repo unavailable]: reStructuredText with MyST Markdown
  support, autodoc from docstrings, and deep cross-referencing - best when
  API reference must be generated from code or when multi-version builds
  matter.
- Either way [std]: build docs in CI with strict mode, keep navigation
  reviewable, pin themes and plugins, and treat runbooks as code with
  owners.
- Do not mix two doc generators per repository; pick one and wire it into
  the same review pipeline as code.

### 11.9 When NOT to add a database or docs tool

- The task's data fits in memory or a JSON file and no query language is
  needed - adding an engine is complexity renting space.
- The user's platform already mandates the storage (managed engine,
  BaaS); build to that contract instead of introducing a parallel one.
- Documentation is one README and the user asked for nothing more - a site
  generator is not a gift anyone asked for.
- The review is about code quality, not data design - collestro-review
  should cite schema/migration principles only when the diff touches
  schema or data access.

### 11.10 Expand-contract migration walkthrough

[std] Section 11.6 states the expand-contract principle in one line;
this walkthrough restates it as concrete steps, because one line is not
enough to run it under pressure. Everything here is standard public
knowledge or this file's synthesis; nothing is attributed to any
repository in Sections 2 to 10.

The running example: a `users` table has one `name` column and the
product needs `first_name` and `last_name`, with no downtime and a
reversible history.

Step 1 - Expand (additive migration):

```sql
ALTER TABLE users ADD COLUMN first_name TEXT;
ALTER TABLE users ADD COLUMN last_name TEXT;
```

- additive only: new nullable columns, new tables, new indexes (built
  concurrently where the engine and driver support it);
- old code still runs untouched, because nothing it reads or writes was
  removed or tightened;
- applied through the same pipeline as every other migration (rule 2 in
  Section 11.6).

Step 2 - Dual path in application code:

- writes: the application writes the new columns while still writing
  the old column (or a trigger does it), so every reader sees a
  complete row either way;
- reads: the application keeps reading the old column, or falls back to
  it when the new columns are null;
- ship behind a feature flag if the release may need an emergency
  switch back.

Step 3 - Backfill:

- copy old values into the new columns in bounded batches (a loop of
  `UPDATE ... WHERE first_name IS NULL LIMIT n` with progress logging),
  never one unbounded UPDATE over the whole table;
- idempotent by construction: a retried batch finds nothing left to
  copy;
- rows written during the backfill are covered by the dual-write path
  from Step 2, so nothing is missed.

Step 4 - Switch reads, then writes:

- move reads to the new columns once the backfill reports complete and
  spot checks agree with the old column;
- then stop writing the old column, keeping it readable;
- deploy order matters: readers must tolerate both shapes until every
  running instance is on the new path.

Step 5 - Contract (removal migration, a later release):

```sql
ALTER TABLE users DROP COLUMN name;
```

- only after a full release cycle with zero reads and zero writes to
  the old column - monitor first, remove second, never guess;
- the contract migration is as ordinary and reviewable as the expand
  was;
- if the installed engine version restricts dropping columns, the
  contract step becomes a table-rebuild migration - plan the longer
  path and a longer maintenance window.

Good vs bad, compressed:

- good: expand, dual-write, backfill, switch, contract - five small,
  separately deployable, separately revertible steps.
- bad: one migration that renames the column while the previous binary
  is still running - readers fail in the window between the DDL and the
  code deploy, and there is no way back without data loss.

When the full ladder is overkill [std]:

- single-writer embedded databases (the SQLite shape) where deploy and
  migration happen atomically in one process;
- pre-launch products where downtime costs nothing and history is
  short - a plain migration is honest simplicity there, not negligence.

Collestro notes: a build task touching a live shared database should be
able to say which step of this ladder each migration in its diff
belongs to; a review task should flag any single migration file that
both expands and contracts at once.

## 12. Status table

Fetch date: 2026-12-07. The github.com project page was fetched first for
every entry; the README column records the raw file that was read.

| #  | Repository (owner/name)   | URL                                             | Status |
| -- | ------------------------- | ----------------------------------------------- | ------ |
| 2  | postgres/postgres         | https://github.com/postgres/postgres            | OK - master, README.md |
| 3  | sqlite/sqlite             | https://github.com/sqlite/sqlite                | OK - master, README.md |
| 4  | redis/redis               | https://github.com/redis/redis                  | OK - master, README.md |
| 5  | mongodb/mongo             | https://github.com/mongodb/mongo                | OK - master, README.md |
| 6  | prisma/prisma             | https://github.com/prisma/prisma                | OK - main, README.md |
| 7  | drizzle-team/drizzle-orm  | https://github.com/drizzle-team/drizzle-orm     | OK - main, README.md |
| 8  | donnemartin/system-design-primer | https://github.com/donnemartin/system-design-primer | OK - master, README.md |
| 9  | readthedocs/sphinx        | https://github.com/readthedocs/sphinx           | unavailable - project page HTTP 404; raw README lookups on main and master all failed; status line only in Section 9 |
| 10 | mkdocs/mkdocs             | https://github.com/mkdocs/mkdocs                | OK - master, README.md |

Notes:

- One repository (Sphinx, as assigned at readthedocs/sphinx) is
  unavailable; eight of nine were fetched and read.
- Where a project's README links to another repository or site (junit
  style cross-links, Prisma's docs, Redis's docs), only the README text
  itself was used as a source.
- The postgres README is intentionally short; its facts were kept minimal
  and tagged, with standard knowledge carrying the operational sections.

## 13. What was not verified

- Version behavior: all facts describe READMEs as of 2026-12-07; installed
  versions in real projects were not queried, and feature lists move with
  releases.
- Benchmarks and scale claims (Redis latency, Drizzle bundle size, Prisma
  maturity timelines) are reported as the repositories' own statements,
  never as independent measurements.
- License file texts (COPYRIGHT, SSPL text, BSD-2-Clause text, Apache 2.0
  text) were not fetched; only README references to them are recorded.
- Build instructions beyond the READMEs (mongo's docs/building.md, Redis's
  module documents, SQLite's doc/ directory) were not read; commands here
  come from the README text or from standard knowledge, tagged
  accordingly.
- The Sphinx repository was not fetched at any URL after the assigned URL
  failed, so no Sphinx facts are marked [repo] anywhere in this file.
- Community numbers (stars, contributors, sponsor lists) were read but
  deliberately excluded from the notes.
- The decision guide's command examples use classic flags; exact flags can
  differ across engine versions and were not executed against real
  systems.
- Overlap with other files in this pack was checked at heading level only;
  sentence-level duplication across the pack was not machine-verified.

## 14. Appendix: per-engine quick reference cards

[std] Everything in this appendix is standard public knowledge or this
file's synthesis, written as orientation cards rather than controls. The
pack's own production checklists (data-and-database-readiness) own the
control-by-control requirements; these cards exist so a build or review
task can orient in seconds before consulting deeper material. None of the
cards cites a repository from Sections 2 to 10 unless it repeats a tagged
fact from those sections.

### 14.1 How to use these cards

- Each card is a floor, not a ceiling: it lists the smallest set of facts
  that prevents common mistakes for that engine.
- Cards deliberately avoid repeating the pack's checklists; when a topic
  has a production control (indexes, timezones, caching, invalidation),
  the card says so and defers.
- Commands are starting points; flags vary by version, so verify against
  the installed engine's manual before scripting.

### 14.2 PostgreSQL card

Identity in one line: client-server relational engine, SQL-standard
flavored, extension-rich.

Connect and inspect:

- connection strings carry host, port, database, user, and SSL mode -
  read them from the environment;
- `\dt`, `\d table`, and `\l` (or catalog queries) answer "what exists";
- `EXPLAIN (ANALYZE, BUFFERS)` is the tool for any slow-query argument.

Schema hygiene:

- declare types, defaults, nullability, checks, and foreign keys at
  creation time;
- prefer `timestamptz` over `timestamp` for moments in time;
- use generated identity columns for surrogate keys;
- add indexes for the query patterns you can name today, not every
  column.

Operations:

- logical backups with `pg_dump -Fc`; restores rehearsed, not assumed;
- DDL can run in transactions, so migration scripts can be atomic;
- extensions (`CREATE EXTENSION`) change capabilities per database - list
  them in setup docs;
- autovacuum is part of the design, not an optional tune-up; long-running
  transactions delay cleanup.

Defers to pack checklists: index controls, timezone controls, and
readiness requirements live in the data-and-database-readiness files.

### 14.3 SQLite card

Identity in one line: embedded, single-file, public-domain SQL engine
with zero administration.

Connection-time rituals:

- enable foreign keys per connection (`PRAGMA foreign_keys = ON`);
- consider WAL mode for concurrent readers with one writer
  (`PRAGMA journal_mode = WAL`);
- set a busy timeout appropriate to the app instead of failing instantly.

Schema hygiene:

- same constraint discipline as any relational engine - the file is the
  contract;
- keep a schema version row in a meta table and apply idempotent
  migration steps at startup;
- remember type affinity: declared types are suggestions with rules, so
  do not rely on strict typing unless using STRICT tables in newer
  versions [std].

Operations:

- copy the file only when quiesced, or use the backup API/`.backup`;
- the database file, WAL, and SHM files travel together or not at all;
- one writer at a time on local storage; never on a network share.

When the card says stop: if multiple hosts need to write, promote the
engine decision upward rather than forcing SQLite into a client-server
role.

### 14.4 Redis card

Identity in one line: in-memory data structure server used as cache,
queue, and ephemeral state layer.

Key design:

- namespace keys (`app:<area>:<id>`), version namespaces instead of
  migrating values in place;
- every key gets a TTL or a written reason why it is permanent;
- pick one eviction policy per instance role (cache vs queue) and never
  mix roles with a shared policy.

Command discipline:

- `SCAN` for enumeration, never `KEYS`;
- pipelines for round-trip reduction; transactions (MULTI/EXEC) queue
  commands atomically but do not roll back;
- Lua scripts run atomically and belong to small, versioned logic.

Durability:

- RDB snapshots, AOF, or both - chosen with the user and rehearsed;
- replication improves availability, not recoverability of deleted data.

Anti-pattern reminders: no-TTL sets that only grow; treating Redis as the
authoritative store; blocking commands on the hot path; one shared
instance for cache and job queues.

Defers to pack checklists: caching and cache-invalidation controls are
owned by data-and-database-readiness part 3.

### 14.5 MongoDB card

Identity in one line: document database accessed through language
drivers, with replica sets for availability and `mongos` for sharded
clusters.

Schema hygiene:

- design collections around queries, not entities;
- use schema validation so "flexible" does not mean "anything";
- bound embedded arrays; split documents that grow without limit;
- declare compound indexes for the real sort-and-filter pairs.

Query discipline:

- filter and sort server-side; avoid per-document JavaScript evaluation
  on hot paths;
- the aggregation pipeline belongs to data shaping; application code
  belongs to business rules;
- projections trim network payload for wide documents.

Operations:

- `mongodump`/`mongorestore` (or storage snapshots) rehearsed like any
  backup plan;
- read and write concerns are explicit in application configuration, not
  driver defaults discovered during an incident;
- the license of the server build matters for redistribution - check it
  once, record the decision.

### 14.6 ORM and migration card (Prisma and Drizzle flows)

Identity in one line: typed data layer over the engine, with migrations
as first-class artifacts.

Setup flow for a build task:

1. Detect the existing layer first: contract files, schema files,
   migration directories, and the ORM's config file.
2. If none exists and the user asked for persistence, choose the ORM the
   user named; otherwise propose one and wait for confirmation.
3. Declare the model; generate the migration in the same change; commit
   both together.
4. Apply migrations through the project's pipeline (CLI, CI job, or
   startup hook) - never by hand-editing the database.

Review checklist for any data-layer diff:

- model and migration describe the same change;
- new columns have defaults or a backfill path;
- destructive changes (drop, rename, type change) are split into their
  own expand-then-contract migrations;
- seed data and fixtures still build from scratch;
- rollback story is written down, even if it is "restore from backup".

Dialect notes:

- keep engine-specific SQL in the migration files, not in application
  code, so portability survives;
- generated client/runtime artifacts are not hand-edited;
- raw SQL escapes are allowed for what the query builder cannot express,
  and reviewed line by line.

### 14.7 Documentation site card (MkDocs and Sphinx)

Identity in one line: docs-as-code generators that turn a Markdown or
reStructuredText tree into a versioned static site.

Layout conventions:

- docs live beside code in one repository; navigation is a reviewable
  file;
- runbooks, concepts, and reference pages get separate directories;
- generated API pages are marked as generated and never hand-edited.

Build discipline:

- local preview server for the author loop;
- CI builds with strict/warnings-as-errors so broken links fail loudly;
- the built site deploys as static files anywhere;
- docs build on every merge, not only at releases.

Versioning:

- page content matches the code version it describes; release notes are
  part of the docs surface;
- multi-version hosting is a deliberate infrastructure choice - if the
  user needs it, scope it explicitly.

Tooling choice, compressed: hand-written pages and low barrier favor
MkDocs; generated reference and deep cross-linking favor the Python-docs
stack (Sphinx) [std]; either way, one generator per repository.

### 14.8 Review lens for data and docs diffs (for collestro-review)

When a diff touches schema, data access, or documentation, the review
questions below apply - phrased for review comments, not for build steps.

Schema diffs:

- does a constraint exist for every invariant the app claims?
- is the migration append-only in history and applied by the pipeline?
- do indexes match the queries the diff adds or changes?
- is there a tested path back (rollback or restore) if the change fails
  in production?

Data-access diffs:

- are reads bounded (limits, projections) and writes idempotent where
  retries are possible?
- are transactions drawn around multi-step invariants, and nowhere as
  decoration?
- do caches touched by the diff have TTL, invalidation, and namespace
  answers?

Docs diffs:

- does the site still build strict, with no new warnings?
- does the runbook match the behavior the diff introduces?
- is new configuration documented where an operator will look?

Escalation cues: untested restores, hand-applied DDL, missing TTLs, and
schema drift between model and database are findings, not style notes.

### 14.9 Vocabulary crosswalk

Plain-language translations that keep tasks and reviews unambiguous:

- "schema" - the declared structure of stored data, in engine or ORM
  terms.
- "migration" - a versioned, ordered change to that structure.
- "system of record" - the store whose value wins when copies disagree.
- "cache" - a derived copy whose loss is acceptable by design.
- "TTL" - the lifetime policy of a key or document.
- "eviction policy" - what the engine discards under memory pressure.
- "read replica" - a copy serving reads, lagging by some amount.
- "shard" - a horizontal partition of data by key.
- "RPO/RTO" - acceptable data loss and acceptable recovery time.
- "docs-as-code" - documentation stored, reviewed, built, and versioned
  like source code.
- "strict build" - a documentation build that fails on warnings and
  broken links.
- "amalgamation" - SQLite's single-file source distribution used for
  embedding.

A build task that can name these terms precisely can usually name the
right engine, migration shape, and documentation target without further
research.

### 14.10 Data-modeling starter shapes

[std] Recurring shapes that cover most build-task data models; each is a
pattern with a cost, never a default.

Reference and ownership (one-to-many):

```sql
CREATE TABLE orders (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  customer_id bigint NOT NULL REFERENCES customers (id)
);
```

Use when children cannot exist without the parent. The cost is join
volume at scale; the benefit is enforced integrity.

Membership (many-to-many):

```sql
CREATE TABLE team_members (
  team_id  bigint REFERENCES teams (id),
  user_id  bigint REFERENCES users (id),
  role     text NOT NULL DEFAULT 'member',
  PRIMARY KEY (team_id, user_id)
);
```

Use when both sides own the relationship's lifecycle. Attributes that
belong to the pairing (role, joined_at) live on the join table, not on
either side.

Audit and history:

- append-only events table plus current-state table, or
- temporal columns (valid_from, valid_to) on the row itself.

Pick by query shape: "what is true now" favors current state plus events;
"what was true at time T" favors temporal rows. Never half-implement both
for the same field.

Soft delete versus archive:

- soft delete (deleted_at column) keeps queries simple but forces every
  read path to filter;
- archive tables or partitions keep hot tables small and make deletion
  real.

Choose one per entity and encode the choice in shared query helpers, so
no query forgets the filter.

Idempotency keys:

```sql
CREATE TABLE payment_attempts (
  id            bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  idempotency_key text NOT NULL UNIQUE,
  outcome       text NOT NULL
);
```

Use whenever a write can be retried after a timeout. The unique key turns
"a retried charge" into "the same charge recorded once".

Transactional outbox:

- the service writes the event and the state change in one local
  transaction;
- a relay publishes events afterward, with retries;
- this replaces dual-write bets ("save here, publish there") that can
  silently diverge.

### 14.11 Testing data layers without flaky infrastructure

[std] Techniques specific to stores, complementing the pack's general
testing reference (which owns layer patterns and runner choices).

- Give every test a disposable database: a temporary SQLite file, a
  containerized Postgres with a fresh schema, or an in-memory engine -
  never a shared dev database.
- Test migrations as first-class behavior: build from empty with all
  migrations, then from a production-shaped dump with new migrations
  applied on top; both paths must succeed.
- Seed deterministically: fixtures with fixed identifiers and clocks, so
  a green run today is a green run tomorrow.
- Assert through the engine's own inspection (catalog queries, EXPLAIN,
  index metadata) when the behavior being tested is structural - a
  missing unique index is invisible to a passing integration test.
- Test idempotency explicitly: run the write path twice with the same
  key and assert one row and one effect.
- Keep one writer per test: parallel suites serialize on shared rows
  unless each test owns its data slice.

Signal to stop: when tests need ordered execution or manual cleanup
between runs, the data isolation design is broken - fix the isolation,
not the ordering.

### 14.12 Glossary of failure patterns

[std] Names for the failure modes a data task should be able to spot on
sight; naming them keeps review comments short and specific.

- N+1 queries: one query per item in a list; the fix is batching or a
  join, and the symptom is latency that scales with result size.
- Lost update: two read-modify-write cycles race and the second
  overwrites the first; the fix is atomic updates or row locking.
- Phantom read: a range query sees rows another transaction inserted
  mid-flight; isolation level or explicit locking decides the outcome.
- Connection pool exhaustion: every request waits for a connection
  because a leak, a long transaction, or an undersized pool holds them.
- Lock contention: writers queue behind a hot row or table; batch or
  partition the hot spot.
- Replication lag: a read replica answers with older data; stale reads
  are either accepted, routed to the primary, or made explicit.
- Split brain: two nodes each believe they are primary; quorum and
  fencing are the countermeasures, and the discussion belongs in design
  review, not in a postmortem.
- Unbounded growth: a table, list, or cache key without a retention or
  TTL policy until the disk, document limit, or memory does the
  deleting.
- Migration drift: the declared model and the live schema disagree
  because DDL bypassed the pipeline; the fix is procedural, not a patch.
- Cold cache stampede: expiry or eviction of one popular key sends the
  full read load to the database at once; jittered TTLs and request
  coalescing are the standard answers.

A review that can name the failure pattern can usually also name the
cheapest prevention, which is the point of keeping this glossary beside
the engine cards above.

### 14.13 Default stacks by task shape

[std] Task-shape to stack suggestions, complementary to the workload
matrix in Section 11.5: that matrix picks an engine, this one sketches the
whole data-and-docs surface of a typical deliverable.

- CLI tool or script: SQLite file or JSON state, no ORM unless queries
  grow, README only.
- Small web app (MVP): one relational engine (often Postgres), a typed
  ORM the language prefers, one migration directory, docs as a handful of
  Markdown pages or just a README.
- Multi-service backend: Postgres as system of record per service, Redis
  for shared cache or rate limits, explicit contracts between services,
  docs site with runbooks per service.
- Content or product site: docs generator over Markdown in the content
  repository; no application database until personalization exists.
- Internal dashboard or admin tool: relational engine with read models
  or views, seeds for demo data, docs focused on data definitions.
- Batch or pipeline job: staging tables plus final tables, idempotent
  steps, and a runbook that names inputs, outputs, and rerun behavior.

Each row is a starting point to confirm with the user, not a mandate;
the pack's rules and checklists own the readiness requirements that sit
on top of whatever stack is chosen.

### 14.14 Pre-flight questions before picking data or docs tooling

Ask these before writing the first schema line or docs page; the answers
usually decide Section 11 and Section 14.13 for you.

- Which engine does the user's platform already run, and who operates
  it?
- What is the expected write volume in the first quarter, honestly?
- Which reads must be fresh (strong) and which may lag (eventual)?
- Is there an existing migration pipeline, and where does it run?
- Who reviews schema changes, and through what process?
- Do docs have an audience beyond the team (public, customers,
  auditors)?
- Is there an existing docs site, theme, or brand to match?
- What is the restore plan today, and has anyone rehearsed it?
- Are there licensing constraints on redistributing the stack?
- What does "done" mean for this task: code merged, deployed, documented,
  or all three?

A task that skips these questions tends to rediscover them during review;
a task that asks them tends to produce diffs reviewers accept on the
first pass.

### 14.15 Sequencing a data-layer build task

A workable order of operations, tuned so that each step's output is the
next step's input:

1. Detect: inventory existing engines, ORMs, migration directories,
   docker services, and docs generators in the repository.
2. Frame: write the workload sentence (who writes, who reads, what must
   survive) and the consistency choice, in the task notes.
3. Model: declare entities, relations, and invariants before opening the
   ORM docs; the model is engine-portable, the config is not.
4. Migrate: generate the first migration, apply it against a scratch
   database, and fix the model until the round trip is clean.
5. Access: write queries through the typed layer; mark raw SQL for
   review.
6. Test: disposable database per test, migration round trip, idempotency
   cases for retried writes.
7. Document: data definitions and runbooks land with the code that
   needs them; wire the docs build into CI if a site exists.
8. Hand over: record the restore plan, the pipeline that applies
   migrations, and the open questions in the task summary.

The order matters less than the habit it encodes: schema, migration, and
usage change together, and the documentation trail is written while the
decisions are fresh rather than reconstructed at review time.

### 14.16 One-page checklist for data and docs tasks

[std] A condensed pass/fail list a build task can run before handing a
diff to review; each line earns its place by catching a real defect class
seen in data and docs work.

Data layer:

- [ ] every invariant the app claims is a constraint in the store
- [ ] schema change ships as a migration generated by the project's tool
- [ ] no applied migration was edited; destructive changes are split and
      expand first
- [ ] indexes exist for every new sort-and-filter query path
- [ ] timestamps carry time zones; identifiers are generated, not typed
      by hand
- [ ] seeds and fixtures build from an empty database without errors
- [ ] retried writes are idempotent (unique keys or upserts)
- [ ] caches touched by the diff have TTLs, namespaces, and an
      invalidation story
- [ ] restore path is written down and was exercised at least once
- [ ] connection strings and credentials come from the environment

Access layer:

- [ ] reads are bounded (limits, projections) and sorted server-side
- [ ] no per-item queries inside loops; batching or joins cover lists
- [ ] multi-step invariants run in a transaction; single writes do not
      open transactions for decoration
- [ ] engine-specific SQL lives in migrations or marked raw-SQL spots

Documentation:

- [ ] docs build passes in strict mode with no new warnings
- [ ] navigation includes the new pages; nothing is orphaned
- [ ] runbooks updated where behavior changed
- [ ] generated pages are marked generated and untouched by hand
- [ ] data definitions (fields, units, states) live where a new engineer
      will find them

Process:

- [ ] the workload sentence (writes, reads, durability) appears in the
      task notes
- [ ] the pipeline that applies migrations is named in the summary
- [ ] open questions are listed, not silently decided

The checklist is deliberately short: if an item cannot be answered
quickly, the task is not done, and the item tells the reviewer where to
look first.
