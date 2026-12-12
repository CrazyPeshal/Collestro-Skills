# Capability Atlas

**1,000 sourced capabilities · 121 compatible sources · 14 categories · v3.0.1**

This atlas turns the patterns documented in the repository's research notes into a searchable set of engineering capabilities. Each entry names one capability, the source repository it was adapted from, its license, a Collestro integration target, scores, effort, and a verification check. It is not a dump of copied code: the summaries are original adaptations for an agent skill pack.

**Generated file.** Do not edit by hand. Edit `capabilities/data/shard-*.json`, then run `node scripts/build-capabilities.mjs`.

## How an agent should use it

1. Start with the specialist skill for the task. Do not load the atlas first.
2. If the specialist's depth files do not cover the concern, search the atlas: `node bin/capabilities.js search "focus management"`.
3. Load **at most one** category page below, and at most five entries from it.
4. Apply the entry's verification check and cite its `CAP-####` ID in the delivery evidence.
5. Never load all 1,000 entries into context.

## Categories

| Category | Capabilities |
|---|---:|
| [Architecture](by-category/architecture.md) | 29 |
| [Performance](by-category/performance.md) | 64 |
| [Security](by-category/security.md) | 91 |
| [Accessibility](by-category/accessibility.md) | 50 |
| [UX](by-category/ux.md) | 154 |
| [Automation](by-category/automation.md) | 13 |
| [Testing](by-category/testing.md) | 28 |
| [Observability](by-category/observability.md) | 12 |
| [Developer experience](by-category/dx.md) | 37 |
| [AI / ML](by-category/ai-ml.md) | 155 |
| [Data](by-category/data.md) | 68 |
| [Release](by-category/release.md) | 123 |
| [Mobile](by-category/mobile.md) | 22 |
| [Agent methodology](by-category/agent-methodology.md) | 154 |

## Coverage and licensing

- **121** source repositories passed the license review; **89** currently contribute capabilities (the rest have no entry yet).
- **18** sources are excluded: incompatible copyleft/source-available licenses, undetected licenses, or unavailable repositories. Reasons are in `capabilities/LICENSE-REVIEW.md`.
- CC BY sources are credited in each entry's `license` field; the registry keeps attribution metadata.
- No source code is copied. Capability summaries are original paraphrases of documented patterns.

## Query examples

```bash
node bin/capabilities.js stats
node bin/capabilities.js search "race condition"
node bin/capabilities.js list --category security --min-value 4
node bin/capabilities.js show CAP-0042
```

The machine-readable registry is `registry.json`; the source review is `sources.json`.
