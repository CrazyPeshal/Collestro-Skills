# Changelog

Semver. "Routing" = which skill a description triggers; "behavior" = what an agent does when a skill runs. Wording-only fixes that cannot change either are patches.

## v3.2.8 (2026-12-19)

Patch release: colour and motion upgrade for the structural validator CLI; validation rules, error messages, and exit codes are unchanged, and the website is untouched. No skill workflow, routing description, or capability changes, so the eval status is unchanged from v3.0.1.

### Changed

- **Validator terminal chrome.** `node scripts/validate.mjs` now draws a framed gradient banner, a per-stage checklist with timings, an animated gradient progress bar and spinner, and an animated success wave on interactive TTYs; failures get an error-coloured banner plus the issue list. Colour depth negotiates truecolor → 256 → 16 colours, with light/dark palettes from `COLORFGBG` and an ASCII glyph fallback (`--ascii`). Controls: `--no-color`, `--no-animation`, `--plain`, `--ascii`, `--help`, `--version`, `NO_COLOR`, and `FORCE_COLOR`. Pipes, CI, and other non-TTY runs keep the legacy single-line `VALIDATOR: OK …` output and exit codes, so scripts and gates stay compatible.
- Version references bumped to 3.2.8 in manifests, plugin/marketplace files, the router skill header, generated adapters/atlas files, README, and CHANGELOG. The website was intentionally not modified.

## v3.2.7 (2026-12-18)

Patch release: Google Search Console verification, sitemap, and structured data for discoverability; no skill workflow, routing description, or capability changes, so the eval status is unchanged from v3.0.1.

### Added

- **Google Search Console verification file.** `docs/google1d436d5a03ab1bd2.html` is served at `https://crazypeshal.github.io/Collestro-Skills/google1d436d5a03ab1bd2.html` for URL-prefix property ownership verification.
- **Sitemap.** `docs/sitemap.xml` lists the canonical landing page (`https://crazypeshal.github.io/Collestro-Skills/`) for submission in Search Console.
- **JSON-LD structured data.** `WebSite`, `Person`, and `SoftwareApplication` schema in `docs/index.html` identify the project name, author, repository, free MIT license, and description for search engines.
- **README live-site link.** Added a prominent `🌐 Live site` link to the landing page in the README navigation row.
- Version references bumped to 3.2.7 in manifests, plugin/marketplace files, the router skill header, generated adapters/atlas files, README, landing-page footer, and CHANGELOG.

## v3.2.6 (2026-12-18)

Patch release: restore dark-mode visuals in the repository README while keeping the landing page light-only; no skill workflow, routing description, or capability changes, so the eval status is unchanged from v3.0.1.

### Fixed

- **README dark-mode visuals restored.** The README `<picture>` blocks again serve dark/light SVG pairs for the banner, before/after proof, seven-gates banner, how-it-works diagram, and footer logo via `prefers-color-scheme`. The before/after fallback now points at `assets/before-after-light.svg` instead of the removed docs PNG export; only the website (`docs/index.html`) is fixed to the light theme.
- **Dark seven-gates banner added.** `assets/gates-dark.svg` is the 1440×810 dark counterpart of `assets/gates-light.svg`, with a charcoal canvas, dark panel/cards, light outline type, and red Security accent (accessible text variants), matching the light layout; outlined text only, no external references. The validator now requires both gates SVGs.
- **Docs clarified.** `assets/BRANDING.md` and `examples/README.md` describe the dark/light SVG pair for the repo and the light-only website separately; the README remains theme-aware.
- Version references bumped to 3.2.6 in manifests, plugin/marketplace files, the router skill header, generated adapters/atlas files, README, landing-page footer, and CHANGELOG.

## v3.2.5 (2026-12-18)

Patch release: footer returns to the dark three-column layout with light polish and no gate rail; no skill workflow, routing description, or capability changes, so the eval status is unchanged from v3.0.1.

### Changed

- **Footer restored to the previous three-column layout, slightly refined.** Removed the light colophon card and the seven-gate index rail. The footer is again the ink slab with brand + statement, Repository links, Release metadata, and the motto / Back to top bottom row. Polish: subtle top radial sheen, larger brand lockup, ruled column headings, refined link spacing and hover states, 44px phone link targets, and a bordered pill Back-to-top control. Print styles reset all footer text to ink on white.
- Version references bumped to 3.2.5 in manifests, plugin/marketplace files, the router skill header, generated adapters/atlas files, README, landing-page footer, and CHANGELOG.

## v3.2.4 (2026-12-18)

Patch release: landing-page footer redesign; no skill workflow, routing description, or capability changes, so the eval status is unchanged from v3.0.1.

### Changed

- **Footer redesigned as a light colophon card.** The dark footer slab is replaced by a rounded white panel matching the page's glass surfaces: a mono "Colophon" ledger row with a release pill, a large Archivo Black statement ("Every claim in this pack is a file you can open.") with pack stats, two link columns (Repository, On this page), a seven-gate index rail with Security in the gates banner's red accent, and a compact bottom bar with copyright and Back to top. Layout is 3 columns on desktop, brand + two link columns at ≤960px, and two-column links plus a two-column gate rail with a full-width Reflection card at ≤560px; phone links use 44px touch targets. Only light-theme colors are used.
- Version references bumped to 3.2.4 in manifests, plugin/marketplace files, the router skill header, generated adapters/atlas files, README, landing-page footer, and CHANGELOG.

## v3.2.3 (2026-12-18)

Patch release: landing-page visuals move to vector SVG and the mobile gates graphic is fixed; no skill workflow, routing description, or capability changes, so the eval status is unchanged from v3.0.1.

### Fixed

- **Gates graphic no longer explodes into a cropped image on phones.** The 1920×1080 `<img>` with `width:auto; min-width:960px` resolved to its intrinsic 1920px width inside the mobile frame (the bug in the screenshot). The gates figure is now an inline `<svg>` with two art-directed compositions: a wide 1440×810 seven-card banner above 900px, and a 420×560 compact single-column gate list at ≤900px. There is no horizontal scrolling; vector text stays crisp at every DPR and zoom, with `role="img"`, `<title>`, and `<desc>`.
- **All landing-page graphics are SVG, not PNG images.** `banner-light.svg`, `before-after-light.svg`, and `how-it-works-light.svg` are served from `docs/` and referenced directly; the old `docs/banner-light.png`, `docs/before-after-light.png`, `docs/how-it-works-light.png`, and `docs/gates-light.png` were removed. `docs/social-preview.png` remains only for Open Graph / Twitter cards.
- **`assets/gates-light.svg` re-laid out at 1440×810** with larger relative type, cleaner card spacing, and the clean ink puzzle-C mark, matching the inline wide gates art used by the landing page. `assets/BRANDING.md` and the README tree describe the SVG site assets.
- Version references bumped to 3.2.3 in manifests, plugin/marketplace files, the router skill header, generated adapters/atlas files, README, landing-page footer, and CHANGELOG.

## v3.2.2 (2026-12-18)

Patch release: landing-page theme cleanup and gates-image fix; no skill workflow, routing description, or capability changes, so the eval status is unchanged from v3.0.1.

### Fixed

- **Landing page is light/white themed only.** Removed the dark token palette, the `prefers-color-scheme: dark` fallback, the pre-paint theme script, the header theme toggle button and its JS/localStorage state. `<meta name="color-scheme">` is now `light`, and the page renders the same light theme on every OS/browser setting.
- **Gates image rebuilt as a light-only seven-gates banner.** The old 1160×170 rail is replaced with a 1920×1080 light banner: white outer canvas, soft gray panel, clean ink puzzle-C mark, seven numbered gate cards, and red reserved for the Security gate (with the same Definition→Reflection order and footer copy). Exported to `assets/gates-light.svg` and `docs/gates-light.png`; the dark gates pair (`assets/gates-dark.svg`, `docs/gates-dark.png`) was removed. On ≤720 px the gates frame scrolls horizontally so the cards stay legible.
- **Single light visual per section.** The landing page now references only `banner-light.png`, `before-after-light.png`, `how-it-works-light.png`, and `gates-light.png`; unused dark exports were deleted from `docs/`. README `<picture>` blocks with dark sources were replaced by the light SVGs, and `assets/BRANDING.md` documents the light-only website theme and new gates banner.
- Version references bumped to 3.2.2 in manifests, plugin/marketplace files, the router skill header, generated adapters/atlas files, README, landing-page footer, and CHANGELOG.

## v3.2.1 (2026-12-18)

Patch release: landing-page bug fixes; no skill, capability, or routing change, so the eval status is unchanged from v3.0.1.

### Fixed

- **Brand mark was invisible in dark mode**: the shared puzzle-C `<path>` had no `fill`, so it painted default black on the dark header and footer. Both `.brand-mark` and `.foot-brand svg` now set `fill: currentColor`, matching the theme ink on dark and light.
- **Skill search overflowed narrow phones**: the `.search` flex item had no `min-width: 0`, so the input's intrinsic width pushed past the right padding. Added `min-width: 0` / `max-width: 100%` and right padding, shortened the placeholder to `Try “debug”, “security”, “AI”`, and on ≤560 px the filter bar becomes a two-row grid (label + count on row 1, full-width search on row 2).
- **Mobile nav clipped links mid-word**: the horizontally scrolling nav now has edge fade masks, inline safe padding and `scroll-snap` alignment; the active-link scroll is clamped to the scroll range and guards `scrollTo`.
- **Sticky header hid section headings on anchor jumps**: replaced fixed `scroll-margin-top` values with `html { scroll-padding-top: calc(var(--head-h) + 16px) }`. The script measures the real header height into `--head-h` on load, resize and via `ResizeObserver`.
- **Cramped mobile footer**: the two-column footer at ≤560 px is now single-column, with a stacked bottom row so release stats and links no longer wrap into broken fragments.
- Version references bumped to 3.2.1 in manifests, plugin/marketplace files, router skill header, generated adapters/atlas files, README, landing-page footer and CHANGELOG.

## v3.2.0 (2026-12-18)

Docs and visual refresh: monochrome glass landing site; no skill workflow, routing description, or capability changed, so the eval status is unchanged from v3.0.1.

### Changed

- **Landing page (`docs/index.html`) redesigned in a monochrome glass style**: dark `#050506` / light `#E8E8EA` canvases with translucent glass surfaces and a drifting backdrop (solid-surface fallback when `backdrop-filter` is unavailable), an inline SVG icon sprite, section eyebrow labels, icon tiles in the stats/gates/limits blocks, hero value chips, a search-icon filter field, a Gate 4 progress meter, copy-button "Copied" feedback with plugin-specific toast wording, horizontal mobile-nav auto-scroll, rAF-throttled scroll progress, and scroll-reveal animations skipped under reduced motion or no-JS. The v3.1.0 red-accent theme is retired.
- **Preserved from v3.1.0**: self-hosted visuals (`banner-*.png`, `before-after*.png`, `how-it-works-*.png`, `gates-*.png`, `favicon.svg`, `social-preview.png`), auto/light/dark theme toggle (`collestro-theme` only), skill filter, Gate 4 checklist, install tabs, and landmarks/focus/reduced-motion/forced-colors/print styles.
- **Search field focus**: the filter's container now draws a 3px focus outline via `:focus-within`, so the search input has a clear visible focus indicator when its inner outline is suppressed.
- `assets/BRANDING.md` now records the landing-page theme tokens alongside the cover/asset palette.
- Version bumped to 3.2.0 in `package.json`, `manifest.json`, the Claude Code plugin and marketplace manifests, the router skill header, the generated adapters/atlas files, README, the landing page footer, and CHANGELOG.

## v3.1.0 (2026-12-17)

Docs and visual refresh for the public landing site: no skill workflow, routing description, or capability changed, so the eval status is unchanged from v3.0.1.

### Changed

- **Landing site rebuilt on the new Collestro-Skills brand** (`docs/index.html`): retired the old red/white/black editorial theme (red top bar, square cards, offset receipt shadow, typographic-only comparison) and replaced it with the canonical dark-first look (near-black canvas `#1B1D20`, rounded `#131418` cards, white puzzle-C mark, plain white wordmark, red `#E11D48` reserved for small accents) plus a warm-paper light theme (`#F4F3EF`). The page keeps its interactive parts — auto/light/dark theme toggle, skill filter, Gate 4 checklist, install tabs with copy buttons, scroll progress and active-section nav — and now embeds the new banner, before/after proof, how-it-works, and seven-gates visuals with dark/light variants.
- **Site assets exported into `docs/`** so the page is self-contained on GitHub Pages: `banner-{dark,light}.png`, `before-after.png` / `before-after-light.png`, `how-it-works-{dark,light}.png`, `gates-{dark,light}.png`, `social-preview.png`, and `favicon.svg`. Open Graph and Twitter cards now point at the Pages-hosted `social-preview.png` instead of `raw.githubusercontent.com`.
- **Social preview corrected to 1344×756** (`assets/social-preview.png`) to match the banner's 16:9 export and the documented dimension in `assets/BRANDING.md`.
- Version references bumped to 3.1.0 in `package.json`, `manifest.json`, the Claude Code plugin and marketplace manifests, the router skill header, the generated adapters/atlas files, the README, and the landing page.

## v3.0.3 (2026-12-17)

Patch release: fixes a Node ESM resolution bug in two runnable examples; no skill, capability, or routing change.

### Fixed

- **Example scripts failed under the root `"type": "module"` package.** `examples/3-debug/verify.js` and `examples/5-review/csv-demo.js` are CommonJS on purpose, but Node treated them as ES modules and rejected `require()`. Added `examples/3-debug/package.json` and `examples/5-review/package.json` with `"type": "commonjs"` so `cd examples/3-debug && node verify.js` and the CSV verification one-liner work as documented.
- README pair 3 command now spells out the working directory; `package.json` homepage now points at the GitHub Pages site.

## v3.0.2 (2026-12-17)

Docs and visual refresh: no skill workflow, routing description, or capability changed, so the eval status is unchanged from v3.0.1.

### Changed

- **README rewrite**: rebuilt around the hero banner and the before/after proof banner, with a sticky-style navigation row, at-a-glance stats, three install paths, a side-by-side "without the pack / with the pack" comparison, five-pair proof table, failure-to-countermeasure table, skills table with icons, gates rail, agent compatibility badges, measured eval status, honest limitations, FAQ, repository tree, roadmap, and credits. Fixed the stale version badge (`3.0.0` → `3.0.2`).
- **Before/after proof banners** (`assets/before-after-dark.svg`, `assets/before-after-light.svg`): rebuilt to match the canonical upload — near-black outer canvas and dark card, light paper after specimen in both themes, white circular arrow medallion between panels, white metric arrow (`90 → 100`), red reserved for accents. The light variant uses a paper canvas with an ink medallion and themed after specimen. `docs/before-after.png` is now a 1344×756 export of the dark banner used as the Markdown fallback.
- **Hero banners** (`assets/banner-{dark,light}.svg`, `assets/banner.svg`, `assets/readme-hero-{dark,light}.svg`): refreshed night/paper palettes and a bottom meta line (`11 SKILLS · 7 GATES · 1,000 CAPABILITIES · 14 AGENTS`). `assets/social-preview.png` re-exported at 1280×720 from the dark banner.
- `assets/BRANDING.md` updated with the new banner composition and exact PNG sizes; `docs/index.html` version strings bumped to 3.0.2.
- Version references bumped to 3.0.2 in `package.json`, `manifest.json`, `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`, the router skill header, generated adapters, and the README.

## v3.0.1 (2026-12-12)

Docs-only patch: no skill, routing table, or capability changed, so the eval status is unchanged from v3.0.0 (see its release notes for the numbers).

### Added

- [CREDITS.md](CREDITS.md) — every source repository credited by name with its license and its Atlas contribution count, including the CC BY sources that require attribution; linked from the README credits line and INDEX.

### Fixed

- **Atlas version history**: `scripts/build-capabilities.mjs` now preserves each capability's `version_added` from the existing registry instead of stamping the current pack version onto all 1,000 entries on every rebuild. The registry's top-level `version` still follows the pack.
- **Asset rename fallout**: the README hero, the validator's required-asset list, and `assets/BRANDING.md` now point at `assets/how-it-works-light.svg`; the asset refresh renamed the file and deleted the old one.
- Version references bumped to 3.0.1 in `package.json`, `manifest.json`, the Claude Code plugin and marketplace manifests, the router skill header, and the README.

## v3.0.0 (2026-12-12 — the Capability Atlas)

### Added — 1,000 sourced capabilities

- **Capability Atlas**: 1,000 capability entries derived from the 139 repositories already logged in [SOURCES.md](SOURCES.md) — not a new external list. Each entry names one capability, its source repository, license, category, value/complexity/risk/fit scores, effort, Collestro integration target, and a concrete verification check. Entries are original adaptations of the documented patterns; no source code is copied.
- **License review**: all 139 sources checked. 121 permissive sources contribute capabilities (MIT, Apache-2.0, BSD, ISC, PostgreSQL, public domain, CC0, CC BY). 18 are excluded with a recorded reason — copyleft/source-available licenses (AGPL/GPL/CC BY-SA/FSL), undetected licenses that could not be confirmed, and unavailable repositories. Two brief URLs that had moved (`OWASP/juice-shop`, `readthedocs/sphinx`) were resolved to their current repositories. Full table: [capabilities/LICENSE-REVIEW.md](capabilities/LICENSE-REVIEW.md).
- **`capabilities` CLI** (`bin/capabilities.js`, wired as an npm bin): `search` (AND-ranked across name, tags, summary, category), `list` (category/source/tag/license/value/risk/effort filters, six sort orders), `show` (scores, evidence, verification, integration path), `stats` (category histogram, license and source breakdown), and `validate`. JSON output, deterministic exit codes, no network calls.
- **Generated artifact chain**: `scripts/build-capabilities.mjs` turns `capabilities/data/shard-*.json` into the 1,000-entry registry, per-category pages, [CATALOG.md](CATALOG.md), [ROADMAP.md](ROADMAP.md), and [PROGRESS.md](PROGRESS.md). `scripts/validate-capabilities.mjs` is the structural gate (exact count, sequential IDs, unique slugs/names/summaries, licensed sources, real evidence files and sections, integration paths, assignment budgets). `scripts/test-capabilities.mjs` covers registry invariants and CLI behavior. All three run in `npm test`.
- **Router integration**: `collestro-skills` now tells agents to query the atlas only when the specialist depth files do not cover a concern, load at most five entries, cite the `CAP-####` ID, and run the entry's verification. The atlas is discovery, not a second prompt dump.
- **Progress discipline**: entries were produced in four 250-entry shards and are reported as 40 batches of 25 in [PROGRESS.md](PROGRESS.md), with a coverage check against the per-source assignment budgets.

## v2.2.0 (2026-12-11 — works with 14 AI coding agents)

### Added — multi-agent compatibility (2026-12-11)

- Compatibility research for 14 agents, each row checked against the tool's **current official documentation** (2026-12-10, sources cited per row): [docs/COMPATIBILITY.md](docs/COMPATIBILITY.md). Primary targets Claude Code, Google Antigravity, Kilo Code, and OpenCode; plus Cursor, Windsurf, Cline, Roo Code, GitHub Copilot, Gemini CLI, OpenAI Codex CLI, Zed, Aider, and Continue. Native `SKILL.md` discovery confirmed for 12 of 14; Aider and Continue have no skill discovery and get rules/router conversions that carry the description and trigger conditions over verbatim.
- Generated adapters in `adapters/`, produced by `scripts/build-adapters.mjs` from the canonical `skills/*/SKILL.md` frontmatter (nothing hand-maintained twice): per-skill rules for Cursor (`.cursor/rules/*.mdc`, description-driven), Windsurf (`.windsurf/rules/*.md`, `trigger:` frontmatter), Google Antigravity (`.agents/rules/*.md`, `trigger: model_decision`), and Continue (`.continue/rules/*.md`); resolved routers `adapters/AGENTS-block.md`, `router-copilot.md`, `router-gemini.md`, `router-conventions.md`; the repo entry points `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, and `.github/copilot-instructions.md` are generated from the same source.
- Installers for every platform, one registry each (same flags, same manifest format): `install.sh` (bash — macOS/Linux/Git-Bash), `install.ps1` (PowerShell), and `bin/collestro.js` (Node, wired as the npm bin so `npx github:CrazyPeshal/Collestro-Skills` works). Flags: `--tool` (14 tool ids + `universal`/`all`), `--scope project|global`, `--skills a,b`, `--mode native|rules`, `--dry-run`, `--uninstall` (manifest-driven via `.collestro/installed-*.list`). Always-on instruction files are merged as marked `collestro:begin`/`collestro:end` blocks — existing user content is never overwritten. Registry parity fixes surfaced by the smoke tests: Kilo Code's global skill directory corrected to `~/.config/kilo/skills/` (the documented `~/.config/kilo/` config root), and Aider no longer copies the skill tree in `bin/collestro.js` (no skill discovery — router instructions only), matching the other two installers.
- Claude Code packaging: `.claude-plugin/plugin.json` + `.claude-plugin/marketplace.json` — the repository is its own marketplace (`/plugin marketplace add CrazyPeshal/Collestro-Skills`, then `/plugin install collestro-skills@collestro-skills`).
- CI (`validate.yml`): three-OS matrix (ubuntu/macos/windows), a generated-adapters drift check (`build-adapters.mjs` output must match the committed files), and installer smoke tests (`scripts/smoke-tests.mjs`) running alongside the existing validators.
- Docs: README "Works with" section with per-tool install commands and verify prompts; `docs/ADDING-A-TOOL.md` (the recipe for a fifteenth agent); CONTRIBUTING wiring for the adapter generator and smoke tests.

## v2.1.0 (2026-12-10 — first public release of the repository)

### Added — repository release (2026-12-10)

- Repository published at `github.com/CrazyPeshal/Collestro-Skills`. Skill entry points moved into their folders as `skills/<name>/SKILL.md` (the agent-host convention — every skill folder now carries a SKILL.md with `name:` + `description:`); 117 cross-file links in depth files and 198 depth-library links inside entry points updated to the new layout; the validator, the eval harness, README install commands, INDEX, and issue templates all follow the new structure.
- Brand assets under `assets/` (SVG-first, text converted to outlines so the mark renders identically everywhere): logo-light/logo-dark, 1280×640 banner + social-preview.png, favicon.svg, 512×512 icon.png, a how-it-works diagram, and `assets/BRANDING.md` (palette: ink `#111111` + red `#E11D48`, Archivo Black). Defects fixed in passing: the manifest's "512" icon was actually 384px (now a real 512px export) and the 209KB root favicon.svg is replaced by a 456-byte generated mark.
- Documentation: README rebuilt (banner, badges, skills table, how-it-works diagram, install table, roadmap, credits); `docs/getting-started.md` added; Contributor Covenant 2.1 replaces the home-grown conduct page; SECURITY, CONTRIBUTING, RELEASE_PLAN refreshed for the new layout.
- CI: `scripts/check-links.mjs` (relative targets + GitHub-slug anchors + best-effort external check on README/docs); the frontmatter CI step now checks only `skills/*/SKILL.md` entry points (the old check walked every depth file and would have failed on the workflow's first run); dependabot watches GitHub Actions; `.gitignore`, `.gitattributes`, `.editorconfig` added; feature-request issue template added alongside the existing bug report and skill proposal templates.

### Added — knowledge-base expansion pass (2026-12-07)

- 102 new depth files across the 11 skills (laws, rule catalogs, workflows, annotated example libraries, gate checklists, templates, FAQs, depth references, per-repository source notes), taking the pack from ~121,400 to ~336,500 lines of Markdown. `collestro-design` passes the 60,000-lines-per-skill target; exact counts and the reason the other skills fall short are in REPORT.md.
- All 139 brief repositories re-attempted: 136 fetched and documented in per-repo `sources/` notes (what it is, what it enforces, patterns, how to apply, verification); 3 unavailable (openpencil/openpencil, VoltAgent/awesome-design, readthedocs/sphinx) are logged with status lines only — nothing invented. SOURCES.md regenerated with per-group counts.
- Entry points gained an "Expansion library" section (entry points stay under the 500-line limit); INDEX.md, README, SOURCES.md updated; manifest renamed to `manifest.json` (matches the validator and the README install note) and display name set to `Collestro-Skills`.
- Quality gates: `scripts/validate.mjs` passes on all 204 skill files; duplicate-paragraph scan over the new files found 3 real cross-file code-block repeats, which were rewritten; wrong-depth relative links repaired (64); residual old-spelling typos in 8 new files fixed; placeholder-token prose mentions reworded so the validator gate passes without weakening it.

### Added — knowledge-base pass (rename + depth files)

- Renamed the package from the earlier single-r spelling to **Collestro** in every path, skill name, manifest field, README, eval run folder, and cross-reference (verified with a case-insensitive grep for the old spelling).
- Depth files: `collestro-design/laws/{ux-laws,gestalt,information-architecture,accessibility}.md`, `collestro-build/laws/engineering-laws.md`, `collestro-secure/references/owasp-asvs-threat-modeling.md`, `collestro-skills/sources/superpowers.md`.
- `SOURCES.md` (ingestion status for all 138 repositories in the brief: 1 fetched, 137 not fetched), `INDEX.md`, `REPORT.md`.
- `scripts/validate.mjs`: depth files under `skills/*/` may now run to 5,000 lines; SKILL entry points keep their 500-line (core: 250) limits.
- The 60,000-lines-per-skill target was **not** met. See `REPORT.md` for exact counts and the reason.

### Added — maintenance pass (evidence: AUDIT.md, evals/)

- `AUDIT.md` — full read-only audit of v2.0.0: inventory, per-skill trigger/overlap scores, the ten weakest instructions quoted with line numbers, rule-duplication map, gap analysis.
- `evals/` — 30-prompt eval set (20 clear, 5 ambiguous, 5 no-trigger), scorer with deterministic assertion checks, two-phase runner mirroring lazy skill loading, rubric with honest limitations and the verified CLI `-s` size limitation. Raw outputs committed under `evals/runs/` (baseline 30/30, route 30/30, execution 6/30 at session cutoff — resumable per `evals/HANDOFF.md`).
- `examples/` — five verifiable before/after pairs: landing page (Lighthouse 13.7.0, accessibility 90 → 100, screenshots 375/1440), login form (11 Security Gate findings, 4 BLOCK), debug workflow (runnable regression test: buggy 1/4 vs fixed 4/4), slice plan (problem → options → decision → verified slices), PR review (8 BLOCK/WARN/NOTE findings with a reproducible CSV-injection demo).
- Depth packs as `references/` files, pointed at by their owning skills:
  - `collestro-debug/references/playbooks.md`, `collestro-build/references/testing.md`, `collestro-ship/references/release.md`, `collestro-secure/references/threat-model.md`, `collestro-secure/references/frontend-checklist.md`, `collestro-design/references/anti-default.md`, `collestro-design/references/tokens.md`
- Packaging: README, LICENSE (MIT), CONTRIBUTING, CODE_OF_CONDUCT, SECURITY, `.github/` templates + CI workflow, `scripts/validate.mjs` (gate checked by its own run), RELEASE_PLAN.

### Fixed

- `manifest.json` version 2.0.0 → 2.1.0 (added files and packaging; skill bodies unchanged in this session).

### Planned, not yet applied (evidence collected, edits queued in evals/HANDOFF.md)

- `collestro-secure.md` S8 report line references phantom gate sections `C1-C4` (the gate is S1–S7) — audit-verified defect; edit queued.
- `collestro-review.md` lacks the BLOCK/WARN/NOTE output contract — queued.
- `collestro-skills.md` meta description over-triggers on trivial technical questions (measured: p27 git-rebase → plan, p29 regex → build in the route phase) — queued.
- Gates lack pass/fail/N-A marking; duplicate gate checklists in meta + quality-gates — queued for dedup.
- `collestro-design.md` empty token template, stray `---` seam, dual workflow definitions — queued.
- `collestro-debug.md` "rank at least three hypotheses" filler-pressure, `collestro-plan.md` "one to two days" slice sizing, `collestro-build.md` no-test-runner path — queued.
