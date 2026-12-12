# Capability Atlas

The Capability Atlas is a registry of **1,000 engineering capabilities** adapted from the 139 source repositories already documented in [SOURCES.md](../SOURCES.md). It exists so an agent can find a specific, verifiable practice when the specialist skill's depth files do not cover the concern — without loading a thousand entries into context.

- Human catalog: [CATALOG.md](../CATALOG.md)
- Scores and effort: [ROADMAP.md](../ROADMAP.md)
- Batch record: [PROGRESS.md](../PROGRESS.md)
- License review: [LICENSE-REVIEW.md](../capabilities/LICENSE-REVIEW.md)
- Machine registry: `skills/collestro-skills/atlas/registry.json`

## Query the atlas

```bash
node bin/capabilities.js search "focus management" --limit 5
node bin/capabilities.js list --category security --min-value 4 --sort risk
node bin/capabilities.js show CAP-0042
node bin/capabilities.js stats
node bin/capabilities.js validate
```

The same commands are available as the `capabilities` npm bin after installation. All output is local: no network call, no dependency.

### Commands

| Command | What it does |
|---|---|
| `search <terms...>` | Ranks entries by relevance. Every term must match the name, tags, summary, category, slug, or ID. |
| `list` | Filters and sorts the registry. Default order is value × fit. |
| `show <ID\|slug\|name>` | Prints scores, source, license, evidence, integration path, and the verification check. |
| `stats` | Totals, category histogram, effort and license breakdown, top sources. |
| `validate` | Checks count, sequential IDs, unique slugs, valid scores, tags, verification, and integration paths. |

### Filters and flags

| Flag | Values |
|---|---|
| `--category` | `architecture`, `performance`, `security`, `accessibility`, `ux`, `automation`, `testing`, `observability`, `dx`, `ai-ml`, `data`, `release`, `mobile`, `agent-methodology` |
| `--source` | Substring of `owner/repo` |
| `--tag` | A tag such as `focus` or `race-condition` |
| `--license` | Exact SPDX identifier |
| `--min-value` | 1–5 |
| `--max-risk` | 1–5 |
| `--effort` | `S`, `M`, or `L` |
| `--sort` | `relevance`, `value`, `fit`, `risk`, `complexity`, `id` |
| `--limit` | Any non-negative integer |
| `--json` | Machine-readable output |

Exit codes are stable: `0` success, `1` no match or bad usage, `2` invalid registry.

## How an agent should use it

1. Start with the specialist skill. Do not load the atlas first.
2. If the specialist's depth files do not cover the concern, run one `search`.
3. Open **at most one** category page and read **at most five** entries.
4. Apply the entry's verification check and cite its `CAP-####` ID in the delivery evidence.
5. Never load the full registry or catalog into context.

## Entry schema

Each registry entry has these fields:

| Field | Meaning |
|---|---|
| `id` | Stable `CAP-0001`–`CAP-1000`, assigned in file order |
| `slug` / `name` | Unique kebab-case identifier and human title |
| `category` | One of the 14 categories; determines the integration path |
| `source` / `source_url` | Repository from `SOURCES.md` and its URL |
| `license` / `license_status` / `attribution_required` | License review outcome |
| `summary` | 40–280 character original adaptation, not copied text |
| `evidence` | Local research-note file and section that documents the pattern |
| `tags` | 2–5 kebab-case tags |
| `value` | 1–5 leverage: 5 prevents a serious failure or unlocks a core workflow |
| `complexity` | 1–5 implementation size: 1 is a one-line check, 5 spans systems |
| `fit` | 1–5 alignment with a Collestro skill |
| `risk` | 1–5 blast radius if applied carelessly |
| `effort` | `S` under an hour, `M` about a day, `L` multi-day |
| `verification` | One observable check that proves the capability was applied |
| `integration` | The skill or depth file that should carry the rule |
| `status` | `available` for every integrated entry |
| `version_added` | Release that introduced the entry |

## License policy

The pack is MIT. Capabilities are integrated only from permissive sources:

- MIT, Apache-2.0, BSD-2-Clause, BSD-3-Clause, ISC, 0BSD, Unlicense
- CC0-1.0 and public domain
- PostgreSQL License
- CC BY 4.0 and CC BY 3.0 with attribution preserved in the registry

Excluded with a recorded reason:

- Copyleft and source-available licenses: AGPL-3.0, GPL-2.0/3.0, CC BY-SA 4.0, FSL-1.1, SSPL, BUSL
- Undetected or unconfirmed licenses
- Repositories that were unavailable when reviewed

No source code is copied. Every summary is an original adaptation of a documented pattern. The source review is generated into [LICENSE-REVIEW.md](../capabilities/LICENSE-REVIEW.md).

## Maintaining the atlas

Data lives in `capabilities/data/shard-{1..4}.json`; per-source entry budgets live in `capabilities/assignments/`. Source licenses and evidence pointers live in `capabilities/sources.json`.

```bash
node scripts/build-capabilities.mjs          # regenerate registry, catalog, roadmap, progress
node scripts/build-capabilities.mjs --check  # fail on stale generated files or incomplete coverage
node scripts/validate-capabilities.mjs       # structural gate
node scripts/test-capabilities.mjs           # registry + CLI tests
npm test                                     # everything, plus the rest of the repo gates
```

Do not hand-edit generated files: `registry.json`, `CATALOG.md`, `ROADMAP.md`, `PROGRESS.md`, the category pages, and `LICENSE-REVIEW.md` are all outputs of the builder.

To propose a capability, add it to the correct shard with a real source, a real local evidence citation, and a verification check, then run the builder and the full suite.
