# Tool compatibility

How Collestro-Skills loads in each supported AI coding agent. Every row was checked against the tool's current official documentation on **2026-12-10**; the source page is listed per tool. Conventions change often — re-verify before trusting this table blindly, and see [ADDING-A-TOOL.md](ADDING-A-TOOL.md) to add or update a tool.

The canonical skill format is `skills/<name>/SKILL.md` (YAML frontmatter: `name` + `description`; optional depth folders beside it). Everything a tool needs is generated from that source by `scripts/build-adapters.mjs`; nothing is hand-maintained twice.

## Summary table

| Tool | Native skills | Project path | Global path | Instructions/rules format | Reads AGENTS.md |
|---|---|---|---|---|---|
| Claude Code | yes | `.claude/skills/<name>/SKILL.md` | `~/.claude/skills/<name>/SKILL.md` | `CLAUDE.md` memory files; plugin marketplace via `.claude-plugin/` | no (`CLAUDE.md` instead) |
| Google Antigravity | yes | `.agents/skills/<name>/SKILL.md` | `~/.gemini/config/skills/<name>/SKILL.md` (CLI also `~/.gemini/skills/`) | `.agents/rules/*.md` with `trigger:` frontmatter; `AGENTS.md`/`GEMINI.md` always-on | yes |
| Kilo Code | yes | `.kilo/skills/<name>/SKILL.md` | `~/.config/kilo/skills/<name>/SKILL.md` | `AGENTS.md` (root + per-directory); slash commands `.kilo/commands/*.md` | yes |
| OpenCode | yes | `.opencode/skills/<name>/SKILL.md` (also reads `.claude/skills`, `.agents/skills`) | `~/.config/opencode/skills/<name>/SKILL.md` | `AGENTS.md` (global, root, nested); `opencode.json(c)` `instructions` array | yes |
| Cursor | yes | `.cursor/skills/<name>/SKILL.md` or `.agents/skills/` (also reads `.claude/skills`) | `~/.cursor/skills/`, `~/.agents/skills/` | `.cursor/rules/*.mdc` (`description` / `globs` / `alwaysApply`) | yes |
| Windsurf | yes | `.windsurf/skills/<name>/SKILL.md` (legacy path, still loaded; `.devin/skills/` is the new canonical) | `~/.config/devin/skills/` | `AGENTS.md` always-on; `.devin/rules/*.md` with `trigger:`; legacy `.windsurf/rules/*.md` | yes |
| Cline | yes | `.cline/skills/<name>/SKILL.md` (also reads `.claude/skills`, `.agents/skills`) | `~/.cline/skills/` | `.clinerules/` or `.cline/rules/` (optional `paths:` frontmatter); global rules `~/.cline/rules/` | yes |
| Roo Code | yes | `.roo/skills/<name>/SKILL.md` (also `.agents/skills/`; does **not** read `.claude/skills`) | `~/.roo/skills/` | `.roo/rules/*.md` (no frontmatter, always loaded) | yes (workspace root only) |
| GitHub Copilot | yes | `.github/skills/<name>/SKILL.md` (also reads `.claude/skills`, `.agents/skills`) | `~/.copilot/skills/` or `~/.agents/skills/` | `.github/copilot-instructions.md`; `.github/instructions/*.instructions.md` with `applyTo:` | yes |
| Gemini CLI | yes | `.gemini/skills/<name>/SKILL.md` (`.agents/skills/` is an in-tier alias) | `~/.gemini/skills/` | `GEMINI.md` hierarchy (global `~/.gemini/GEMINI.md`) | no by default (`context.fileName` setting) |
| OpenAI Codex CLI | yes | `.agents/skills/` in the repo (verified from official repo source) | `$CODEX_HOME/skills/` (default `~/.codex/skills/`) | `AGENTS.md` collected from project root down to cwd | yes |
| Zed | yes | `.agents/skills/<name>/SKILL.md` (only; flat layout, no subfolders) | `~/.agents/skills/` | `AGENTS.md` (first-match list: `.rules`, `.cursorrules`, …) | yes |
| Aider | no | — | — | `CONVENTIONS.md` attached via `aider --read CONVENTIONS.md` or `read:` in `.aider.conf.yml` | no |
| Continue | no | — | — | `.continue/rules/*.md` with `name` (+ optional `globs` / `regex` / `alwaysApply`) frontmatter | no |

Legend: "Native skills" = the tool discovers `SKILL.md` folders on its own (progressive disclosure: the agent sees only names + descriptions until a skill matches). For tools marked **no**, Collestro converts each skill into that tool's rules format; the description and trigger conditions are carried over verbatim.

## Per-tool notes and sources

### Claude Code — native, plus plugin marketplace
- Skills: project `.claude/skills/<name>/SKILL.md`, personal `~/.claude/skills/<name>/SKILL.md`. Frontmatter: `description` required; `name` optional; `disable-model-invocation`, `allowed-tools` optional. Invoked automatically when relevant or via `/skill-name`.
- Plugins can bundle skills from the plugin's `skills/` directory; `skills` in `.claude-plugin/plugin.json` **adds** to that default. This repository is itself a Claude Code marketplace: `/plugin marketplace add CrazyPeshal/Collestro-Skills`, then `/plugin install collestro-skills@collestro-skills`.
- Claude Code does not read `AGENTS.md`; for a plain clone of this repository the generated `CLAUDE.md` serves as the router.
- Sources: code.claude.com/docs/en/skills, code.claude.com/docs/en/plugins/create-marketplace, code.claude.com/docs/en/plugins/manifest-reference.

### Google Antigravity — native, `.agents/` is the home
- Skills: `<workspace>/.agents/skills/<name>/SKILL.md` (parent folders up to the repo root are also scanned; legacy `.agent/skills` kept for compatibility). Global: `~/.gemini/config/skills/`; the CLI additionally reads `~/.gemini/skills/` and `~/.gemini/antigravity-cli/skills/`.
- Frontmatter: `description` required, `name` optional (defaults to folder name). Recommended bounds: name ≤ 64 chars, description ≤ 1,024 chars, body < 500 lines. Per-read ceiling 800 lines / 45 KiB; aggregate customization budget 20,000 tokens — the Collestro router + 3–5 specialists per task fits comfortably, loading all 11 at once would not.
- Rules: `.agents/rules/*.md` with `trigger: always_on | model_decision | glob | manual` (+ `description:`, `globs:`). `AGENTS.md`/`GEMINI.md` are always-on without frontmatter.
- Google's own "Workflows to skills" migration page confirms workflows are the legacy mechanism here — we generate rules + skills, not workflows.
- Sources: antigravity.google/docs/skills, antigravity.google/docs/rules, antigravity.google/docs/customization-discovery.

### Kilo Code — native, plus slash commands
- Skills: project `.kilo/skills/<name>/SKILL.md`, global `~/.config/kilo/skills/` (Kilo's documented global config root — the same home as its `kilo.jsonc` and `commands/`); compatibility dirs `.agents/skills/` and `.claude/skills/` (project and home) are also scanned. Frontmatter: `name` (required, ≤ 64 chars, lowercase/hyphen), `description` (required, ≤ 1,024 chars), optional `license`, `compatibility`, `metadata`.
- `AGENTS.md` at project root (uppercase; `AGENT.md` fallback) plus per-directory files loaded on access; global `~/.config/kilo/AGENTS.md`; extra sources via `kilo.jsonc` `instructions`.
- Rules: `.kilo/rules/*.md` wired through the `instructions` array in `kilo.jsonc` (project root; global config `~/.config/kilo/kilo.jsonc`); the legacy `.kilocode/rules/` directory still loads. Re-verified against kilo.ai/docs/customize/custom-rules on 2026-12-11.
- Slash commands: `.kilo/commands/*.md` (optional frontmatter `description`, `agent`, `model`, `variant`, `subtask`) invoked as `/filename`. We generate one per skill so a task can be forced into a skill explicitly.
- Sources: kilo.ai/docs/customize/skills, kilo.ai/docs/customize/agents-md, kilo.ai/docs/customize/custom-instructions, kilo.ai/docs/customize/workflows.

### OpenCode — native, reads Claude-style skills directly
- Skills: project `.opencode/skills/` plus **`.claude/skills/` and `.agents/skills/` read directly**; global `~/.config/opencode/skills/` plus `~/.claude/skills/` and `~/.agents/skills/`. Frontmatter is optional at runtime, but a skill without `description` is not advertised to the model; `disable-model-invocation: true` (or `metadata.opencode/autoinvoke: false`) makes it manual-only. Skill IDs 1–64 chars.
- `AGENTS.md`: global `~/.config/opencode/AGENTS.md`, project root, and nested directories (leaf files load with root); `CLAUDE.md` is the per-directory fallback; extra sources via `instructions` in `opencode.json(c)`.
- Sources: opencode.ai/docs/skills, opencode.ai/docs/instructions.

### Cursor — native skills; rules are `.mdc` only
- Skills: `.cursor/skills/` and `.agents/skills/` (recursive; `.cursor/skills/` picked up anywhere in the repo), and for compatibility `.claude/skills/`, `.codex/skills/`, `~/.claude/skills/`, `~/.codex/skills/`. Skills follow the agentskills.io standard (`name` must match folder, `description` drives relevance, optional `paths`, `disable-model-invocation`).
- Rules: `.cursor/rules/*.mdc` — a plain `.md` there is ignored. Frontmatter semantics: `alwaysApply: true` = always included; `false` + `globs` = auto-attach on matching files; `false` + `description` = agent pulls the rule in when relevant (this is the mode Collestro uses, so trigger conditions stay description-driven); no fields = only when `@`-mentioned. Keep rules under 500 lines.
- Global "User Rules" are a UI setting, not a file — nothing to install globally except skills.
- Sources: docs at cursor.com/docs (currently served via docs.grok.com/build), pages `agents-window/skills` and `agents-window/rules`.

### Windsurf — native skills; docs now live under Cognition/Devin
- Skills: `.devin/skills/` is the current canonical project path; the legacy `.windsurf/skills/` and `.agents/skills/` (plus `.kiro/skills/`) are still read; global `~/.config/devin/skills/` (Windows `%APPDATA%\devin\skills\`), also `~/.agents/skills/` and `~/.codeium/windsurf/skills/`.
- Always-on instructions: `AGENTS.md` (root and per-directory), legacy `.windsurfrules`, `CLAUDE.md`. Rule files: `.devin/rules/*.md` with `trigger: always_on | glob | model_decision | manual | agent` (+ `globs:`); the legacy `.windsurf/rules/*.md` still loads. Global: `~/.config/devin/AGENTS.md`.
- We install to `.windsurf/skills/` (the path Windsurf users know, still documented as loaded) and note `.devin/` equivalents in the installer summary.
- Sources: docs.devin.ai/desktop/devin-local/customizations (canonical target of docs.windsurf.com/windsurf/cascade/skills), docs.devin.ai/cli/extensibility/rules, docs.devin.ai/cli/extensibility/skills.

### Cline — native skills
- Skills: `.cline/skills/` (recommended), plus `.clinerules/skills/`, `.claude/skills/`, `.agents/skills/`; global `~/.cline/skills/` (Windows `C:\Users\<user>\.cline\skills\`). Frontmatter: `name` must match the folder, `description` ≤ 1,024 chars. Skills also work as slash commands. A global skill with the same name wins over a project skill.
- Rules: `.clinerules/` or `.cline/rules/`; no frontmatter = always active (context cost), optional `paths:` globs for conditional activation. Global rules: `~/Documents/Cline/Rules` and `~/.cline/rules`.
- Sources: docs.cline.bot/customization/skills, docs.cline.bot/customization/cline-rules, docs.cline.bot/getting-started/config.

### Roo Code — native skills
- Skills: `.roo/skills/` and `.agents/skills/` (plus mode-specific `skills-{mode}/` variants); **does not read `.claude/skills`**; global `~/.roo/skills/` and `~/.agents/skills/`. Constraints: name 1–64 chars lowercase/hyphens, description 1–1,024 chars, name must match folder; symlinks supported.
- Rules: `.roo/rules/` (recursive, alphabetical, always loaded, no frontmatter) and mode-specific `.roo/rules-{mode}/`; fallbacks `.roorules`, legacy `.clinerules`. Global `~/.roo/rules/`. Because Roo rules are always loaded, the repo ships a single compact router rule, not one rule per skill.
- `AGENTS.md` at workspace root is auto-loaded (VS Code setting `roo-cline.useAgentRules` disables it).
- Sources: docs.roocode.com (currently served via roocodeinc.github.io/Roo-Code), pages features/skills and features/custom-instructions.

### GitHub Copilot — native skills, three accepted locations
- Skills: `.github/skills/`, `.claude/skills/`, `.agents/skills/` in the repo; personal `~/.copilot/skills/` or `~/.agents/skills/` (CLI). Frontmatter: `name` (required), `description` (required), optional `license`, `allowed-tools`.
- Repo-wide instructions `.github/copilot-instructions.md`; path-specific `.github/instructions/*.instructions.md` with `applyTo:` globs; personal instructions are a github.com UI setting, or `~/.copilot/copilot-instructions.md` for Copilot CLI. `AGENTS.md`, `CLAUDE.md`, `GEMINI.md` are read by the cloud agent, code review, and VS Code chat.
- Custom agents: `.github/agents/<name>.md`, body ≤ 30,000 chars — not used by Collestro (skills already provide per-task invocation).
- Sources: docs.github.com/en/copilot (agent-skills, custom-instructions, customization-cheat-sheet, custom-agents-configuration).

### Gemini CLI — native skills; AGENTS.md only with a settings change
- Skills: `.gemini/skills/` in the workspace (`.agents/skills/` is an in-tier alias that wins), user `~/.gemini/skills/` (alias `~/.agents/skills/`); extensions can bundle skills too. Frontmatter: `name` + `description`, per the agentskills.io standard; activation goes through an `activate_skill` tool call with user consent; `/skills list` to inspect.
- Memory: `GEMINI.md` hierarchy (global `~/.gemini/GEMINI.md`, workspace + parents). `AGENTS.md` is **not** read by default — only if `context.fileName` in `settings.json` includes it.
- Sources: github.com/google-gemini/gemini-cli docs (cli/skills.md, cli/creating-skills.md, cli/gemini-md.md, reference/configuration.md).

### OpenAI Codex CLI — AGENTS.md first, repo-level skills via `.agents/`
- `AGENTS.md` is read by default and collected from the project root (found by walking up to a `.git` marker) down to the current directory; global `~/.codex/AGENTS.md`.
- Skills: repo-level `.agents/skills/<name>/SKILL.md` (verified in the official repo source, `ext/skills/src/host_roots.rs` — skill roots are the config-folder `skills/` per config layer plus `.agents/skills` in the home directory and the repo); user skills live under `$CODEX_HOME/skills` (default `~/.codex/skills`); frontmatter `name` ≤ 100 chars and `description` ≤ 500 chars per the v1 docs (re-verify against developers.openai.com/codex/skills, which blocks automated fetches from research environments). The skills catalog is injected after AGENTS.md with a token budget (~2% of context by default); the `[skills]` config table can add extra roots or disable skills by name/path.
- Sources: github.com/openai/codex (docs/skills.md, docs/agents_md.md, source `codex-rs`); developers.openai.com/codex/skills was not reachable from the research environment (403) — marked as the one row to re-verify by hand.

### Zed — native skills, one directory only
- Skills: `<worktree>/.agents/skills/` and `~/.agents/skills/` — nothing else; flat layout (no nested category folders). Frontmatter: `name` (≤ 64 chars), `description` (≤ 1,024 chars), optional `disable-model-invocation`. The skills catalog has a 50 KB budget for names + descriptions.
- Instructions: first-match project list (`.rules`, `.cursorrules`, `.windsurfrules`, `.clinerules`, `.github/copilot-instructions.md`, `AGENT.md`, `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`); global `~/.config/zed/AGENTS.md`.
- Sources: zed.dev/docs/ai/skills, zed.dev/docs/ai/instructions.

### Aider — no skill system (converted fallback)
- No SKILL.md concept. Instructions come from any Markdown file attached with `aider --read CONVENTIONS.md`, a `/read` command, or persisted in `.aider.conf.yml` (`read: [CONVENTIONS.md]`, searched in git root, cwd, and home).
- The installer writes `CONVENTIONS.md` with the router content and prints the exact `--read` line to add. Trigger conditions live in the descriptions; Aider has no automatic matching, so it relies on the user attaching the file.
- Sources: aider.chat/docs/usage/conventions.html, aider.chat/docs/config/aider_conf.html.

### Continue — no skill system (converted fallback)
- Rules: `.continue/rules/*.md` (project, version-controlled) with `name` (required) plus optional `globs`, `regex`, `description`, `alwaysApply`; files load in lexicographical order. `config.yaml` `rules:` also accepts named objects and remote `uses:` references. Rules do not apply to autocomplete or apply-flows.
- Collestro generates one rule per skill (`name: collestro-<skill>`), description intact, body pointing at the canonical skill folder.
- Sources: docs.continue.dev/customize/rules, docs.continue.dev/customize/deep-dives/rules.

## What this means for installs

- **Native skill tools** (Claude Code, Antigravity, Kilo, OpenCode, Cursor, Windsurf, Cline, Roo, Copilot, Gemini CLI, Zed): the installer copies the full skill folders into the tool's own skills directory, so depth files and relative links keep working from every install location.
- **AGENTS.md tools** (all of the above except Claude Code and Gemini-by-default): the installer writes the generated router into `AGENTS.md` — a marked block it owns, leaving any existing content untouched (or appending to your global file at the documented path).
- **Converted fallbacks** (Aider, Continue): rules/router files only, because there is no skill discovery to plug into.
- The shared `.agents/skills/` directory is the lowest-common-denominator location for project installs: Cursor, Windsurf, Cline, Roo, Copilot, Gemini CLI, Zed, Kilo, OpenCode, Antigravity, and Codex all read it (Claude Code does not, which is why `--tool all` also writes `.claude/skills/`).

## Constraints the adapters respect

- Claude Code: description ≤ 1,024 chars keeps every tool happy at the strictest documented cap (Antigravity/Cline/Roo/Windsurf/Zed/Kilo/Cursor all cap at 1,024; Codex caps at 500 — the router file AGENTS.md carries the detail there).
- Skill bodies stay under 500 lines (validator-enforced), inside Antigravity's recommended bound and Cursor's rules best practice.
- Rules adapters use description-driven activation (`alwaysApply: false` + description for Cursor; `trigger: model_decision` for Antigravity/Windsurf) so nothing is force-fed into context on every turn; always-on files (copilot-instructions.md, GEMINI.md, CONVENTIONS.md, `.roo`/`.clinerules` router rules) are compact routers by design.
