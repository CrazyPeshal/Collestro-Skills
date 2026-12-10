# Adding support for a new AI coding agent

The pack supports 14 agents (see [COMPATIBILITY.md](COMPATIBILITY.md)). This is the recipe for adding a fifteenth. Budget roughly an afternoon: most of the work is verification, not code.

## 1. Verify the tool's current behavior (never trust memory)

Conventions change monthly. Before writing any code, fetch the tool's **official documentation** and record:

1. Does it natively discover `SKILL.md` folders (the [agentskills.io](https://agentskills.io) convention)? Yes/no.
2. Project-level skill directory path(s), exactly as documented.
3. Global/user-level skill directory path(s).
4. The instructions/rules mechanism: file names, directory layout, and the **exact frontmatter fields** (and their semantics — always-on vs description-triggered vs glob-activated).
5. Does it read `AGENTS.md` by default? Project root, nested directories, global path?
6. Hard limits that affect the pack: description length caps (1,024 chars is the strictest we honor), name length caps, body-size or token budgets, single-file-only surfaces.

Quote paths verbatim. Record the doc URL and the date you checked. If a fact cannot be verified, mark it UNKNOWN in COMPATIBILITY.md — the Codex CLI project-skills row is the standing example.

## 2. Classify the tool

| Situation | Adapter strategy |
|---|---|
| Native `SKILL.md` discovery | Copy the full skill folders into the tool's own skills directory (project + global). Full folders, never extracts — depth files and relative links must keep working. |
| Rules files with frontmatter support | Generate per-skill rules from `adapters/rules/` with the description verbatim (description-driven activation, not always-on). |
| Single always-on instructions file | Merge the compact router as a marked block (`collestro:begin`/`collestro:end`) — never overwrite user content. |
| No instruction mechanism at all | Document it in COMPATIBILITY.md as unsupported; do not invent one. |

If the tool reads `AGENTS.md`, the generated router works unchanged — you may need nothing beyond the skills copy.

## 3. Extend the three registry implementations

The installer logic exists three times on purpose (each host runs without the others):

- `bin/collestro.js` — `TOOLS` object (see `project`, `global`, `native`, `instructions`, `rules`, `router`, `verify`)
- `install.sh` — the case functions: `project_skills`, `global_skills`, `instr_file`, `instr_router`, `instr_global`, `is_native`, `has_rules`, `rules_dest`, `verify_hint`
- `install.ps1` — the `Get-*` / `Test-*` functions mirroring the same registry

Keep the three identical field-for-field; the smoke tests prove they agree. Global paths are written **home-relative without `~`** in all three registries.

If the tool needs a rules adapter that no existing format covers, add a generator branch in `scripts/build-adapters.mjs` (follow the `cursor`/`windsurf`/`antigravity`/`continue` patterns — YAML-quote descriptions with `yq()`, keep the `[[SKILLS_ROOT]]` token, one file per skill) and add the directory to the validator's `adapters/rules` check and to the installer's `rules_dest` map.

## 4. Prove it with tests

1. Add a smoke-test block to `scripts/smoke-tests.mjs` asserting the exact project path (follow the `[3]` per-tool spot checks; add the tool to the loop or a dedicated block, and assert the instructions file content if applicable).
2. Regenerate everything: `node scripts/build-adapters.mjs`.
3. Run the full suite locally: `node scripts/validate.mjs && node scripts/check-links.mjs && node scripts/smoke-tests.mjs`.
4. If you can, install into the real tool once and run the verify prompt from the README ("Which collestro skills are installed…"). Note in the PR what you could and could not test live — the Codex row, for instance, was verified from the official repo source because the docs site blocked the research environment.

## 5. Documentation

- Add a row to the summary table and a per-tool section in `docs/COMPATIBILITY.md` (with source URLs and the checked date).
- Add the tool to the README "Works with" badge row and the per-tool install table.
- Update the `--tool` enumerations in `bin/collestro.js --help`, `install.sh`/`install.ps1` headers, and the CHANGELOG.

## 6. The bar for merging

CI green on all three OS matrices, COMPATIBILITY row cites official docs, smoke test proves the paths, and the tool's trigger semantics match how the adapters activate (description-driven where possible; always-on only for router files). Anything less ships as an UNKNOWN row instead of a guess.
