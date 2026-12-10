# Security Policy

## What counts as a security issue in this repo

This repository ships **Markdown instructions and example files** for AI coding agents — no runtime code executes from it. A security issue here means one of:

- Instructions that would make an agent **unsafe** (e.g. advising disabling CSP, hiding client-side-only validation as sufficient, storing secrets client-side).
- **Prompt injection** content: any file that instructs agents to ignore their operators' rules, exfiltrate data, or contact external services.
- Secrets or real personal data committed anywhere in the repo (examples must be synthetic).
- Example code that would be dangerous to copy (unsafe sanitization patterns presented as correct).

## Reporting

Use the maintainer contact on the GitHub profile **@CrazyPeshal** (or the private security contact listed on the repository's "Security" tab once public). Do not open a public issue for anything that fits the categories above.

You will get an acknowledgment within 5 days and a fix-or-decision within 30 days. Fixes ship in the next patch release and are credited unless you ask not to be.

## Scanning this repo yourself

- `node scripts/validate.mjs` rejects placeholder leftovers and over-limit files.
- `grep -rniE "sk_live|AKIA[0-9A-Z]{8,}|-----BEGIN|Bearer [A-Za-z0-9]{16,}" skills/ examples/` should return nothing; CI runs it on every PR.
- The example HTML files are static and make zero external requests by design.

## Scope

Vulnerabilities in the agent hosts that load these skills (Claude Code, Cursor, Codex, …) are out of scope here — report them to those vendors. Issues in the `evals/` harness scripts that would leak credentials: in scope, treat as high priority.
