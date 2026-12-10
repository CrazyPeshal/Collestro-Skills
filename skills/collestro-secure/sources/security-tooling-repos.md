# Security Tooling Sources - OWASP and Scanning Tooling

Part of the `collestro-secure` skill (sources directory). This file is a deep
reference on the OWASP documentation projects and the open-source scanning
tools that the Collestro Security Gate (items S1-S7) relies on for evidence.

All repository content summarized here was fetched live from GitHub
(raw README content per repository, plus small machine-readable artifacts the
projects publish from those same repositories) at the time this file was
authored. Every repository assigned to this file was fetched successfully;
there are no "unavailable" entries, but the status legend and the status table
in Section 13 still document the process so future refreshes keep the same
discipline.

## Table of contents

- [1. How to read this file](#1-how-to-read-this-file)
- [2. OWASP CheatSheetSeries](#2-owasp-cheatsheetseries)
- [3. OWASP ASVS](#3-owasp-asvs)
- [4. OWASP Top10](#4-owasp-top10)
- [5. OWASP NodeGoat](#5-owasp-nodegoat)
- [6. OWASP juice-shop](#6-owasp-juice-shop)
- [7. Semgrep](#7-semgrep)
- [8. OSV-Scanner](#8-osv-scanner)
- [9. Gitleaks](#9-gitleaks)
- [10. Trivy](#10-trivy)
- [11. TruffleHog](#11-trufflehog)
- [12. Toolchain integration for Collestro](#12-toolchain-integration-for-collestro)
- [13. Status table](#13-status-table)
- [14. What was not verified](#14-what-was-not-verified)

## 1. How to read this file

### 1.1 Status legend

Every repository assigned to this file was fetched. Sections 2-11 exist
because and only because the underlying fetch succeeded. If a future refresh
cannot fetch a repo, the rule is:

- The repo keeps exactly one row in the Section 13 status table marked
  `unavailable`.
- Its content section is deleted (or never written). An unavailable repo gets
  no content, no "recalled from memory" paragraphs, no invented structure,
  stats, or claims. Nothing may be attributed to a repo that was not read.
- Standard public knowledge about a well-known tool (for example, what a
  Semgrep rule file syntactically looks like) may still be used in the
  general-knowledge parts of this file, but it must never be presented as
  "the repo says".

Fetched status per repo (details in Section 13):

| # | Repo | Status | Branch used for raw README |
|---|------|--------|----------------------------|
| 1 | OWASP/CheatSheetSeries | fetched | master |
| 2 | OWASP/ASVS | fetched | master |
| 3 | OWASP/Top10 | fetched | master |
| 4 | OWASP/NodeGoat | fetched | master |
| 5 | OWASP/juice-shop | fetched | master of juice-shop/juice-shop (canonical; see note) |
| 6 | semgrep/semgrep | fetched | master |
| 7 | google/osv-scanner | fetched | main |
| 8 | gitleaks/gitleaks | fetched | master |
| 9 | aquasecurity/trivy | fetched | main |
| 10 | trufflesecurity/trufflehog | fetched | main |

Note on OWASP/juice-shop: the OWASP path now points to the canonical
`juice-shop/juice-shop` repository (the GitHub org for the project is
`juice-shop`). The fetch used the canonical repository's `master` branch and
its README self-identifies as the OWASP Juice Shop project. This is a naming
observation, not a content difference.

### 1.2 Source legend

Statements in this file carry one of three markers so a reader can tell how
much weight to give them:

- `[R]` Repository-derived: read directly in the fetched repository content
  (README, or an artifact the repository itself publishes, such as the ASVS
  CSV or the Top 10 site page the repo README links to). Citeable as
  "the repository/README states ...".
- `[D]` Derived data: a list, count, or name extracted mechanically from a
  repository-published artifact (for example, chapter names parsed out of the
  ASVS 5.0.0 CSV, or cheat sheet titles parsed from the official index page
  generated from the CheatSheetSeries repo). Factual at fetch time; can drift
  as the projects evolve.
- `[G]` General engineering knowledge: standard public knowledge of a
  well-known tool or practice (for example, Semgrep rule YAML syntax, Trivy
  exit-code conventions). Not attributed to any repository. Verify against
  the tool's current docs before treating a detail as binding.

Rules used while writing:

- No paragraph is duplicated between sections.
- No emoji, ASCII-safe text only.
- Nothing is attributed to "the repo says" unless it is marked `[R]` or `[D]`.
- Quantities that drift over time (star counts, release numbers, sheet counts)
  are stated as "at fetch time".

### 1.3 The Collestro Security Gate items (S1-S7)

This knowledge base expresses its security gate as items S1-S7. Companion
reference files (for example, `references/owasp-asvs-threat-modeling.md` and
`references/threat-model.md`) use the following working convention, which this
file adopts for every mapping table:

| Item | Scope shorthand | Covers |
|------|-----------------|--------|
| S1 | Untrusted input handling | Injection (SQL, NoSQL, OS command, LDAP, template), XSS, SSRF, path traversal, deserialization, sanitization, output encoding |
| S2 | Dependencies and third-party code | Vulnerable/old components, lockfiles, SRI, pinned versions, justified remote requests, software supply chain |
| S3 | Secrets, crypto, and storage exposure | Hardcoded credentials, weak or missing cryptography, key management, publicly readable storage buckets/files |
| S4 | Authentication and authorization | Login flows, session management, password handling, access control, IDOR, tenant isolation |
| S5 | Configuration and transport hardening | Security headers, HSTS, cookie flags, TLS configuration, environment consistency, server/framework misconfiguration |
| S6 | Secure design | Threat modeling, trust boundaries, abuse cases, minimal data exposure by design |
| S7 | Logging, error handling, resilience | Audit logging, alerting, generic error messages, rate limiting, DoS-resistant limits |

Where an OWASP artifact does not fit one item cleanly, the mapping tables
below say so explicitly rather than forcing a fit.

### 1.4 How evidence is phrased

When a Collestro report cites this file:

- Cite the upstream source (project + URL), not this file alone, whenever the
  claim originates from `[R]`/`[D]` material.
- Mark tool output as evidence with the tool name, version if known, command
  used, and date run. This file explains what the evidence looks like; it is
  not itself evidence.
- Never copy long upstream text into a report; link the sheet, requirement, or
  docs page instead. Upstream licenses (CC BY-SA for the OWASP docs, LGPL for
  Semgrep, Apache-2.0 for Trivy and NodeGoat, AGPL-3.0 for TruffleHog, MIT for
  Juice Shop) make short quotation with attribution fine but wholesale copying
  undesirable.

## 2. OWASP CheatSheetSeries

Repository: https://github.com/OWASP/CheatSheetSeries (fetched: master branch README)

### 2.1 What it is

- `[R]` The repository is the official repository of the OWASP Cheat Sheet
  Series project. Its stated focus: "providing good security practices for
  builders in order to secure their applications."
- `[R]` It carries the OWASP "flagship" project badge in the README.
- `[R]` Content is licensed Creative Commons Attribution-ShareAlike 4.0
  (CC BY-SA 4.0).
- `[R]` The README states that the cheat sheets are read and referenced from
  the project's official website (cheatsheetseries.owasp.org), and that the
  Markdown files in the repository "are the working sources and aren't
  intended to be referenced in any external documentation, books or
  websites." Practical consequence for Collestro reports: cite the
  cheatsheetseries.owasp.org URL of a sheet, not the raw GitHub Markdown file.
- `[R]` Project leaders named in the README at fetch time: Jim Manico,
  Jakub Mackowski, Gabriel Corona. (Non-ASCII characters in personal names
  are upstream data; keep them out of Collestro artifacts.)
- `[R]` History captured in the README: from 2014 to 2018 the project was
  hosted on the OWASP Wiki ("V1"); from 2019 it has been hosted on GitHub
  ("V2").
- `[R]` The README documents an offline build: a ZIP archive of the offline
  website can be downloaded from the official site
  (cheatsheetseries.owasp.org/bundle.zip), which is useful for gates run in
  air-gapped environments.
- `[R]` The README documents how the site is built and linted locally:
  `make generate-site` then `make serve` (port 8000), linting via
  `npm run lint-markdown` and `npm run lint-terminology` (with `-fix`
  variants), and container builds with Docker (`docker build -t
  cheatsheetseries .` then `docker run --name cheatsheetseries -p 8000:8000
  cheatsheetseries`) or the equivalent Podman commands.
- `[G]` The project is the de facto companion to the OWASP Top 10 and ASVS:
  where those give you the "what" (a category of risk, a verifiable
  requirement), the cheat sheets give the "how" (concrete prevention patterns,
  header values, code-level guidance).

### 2.2 What the sheets cover

`[D]` The official website index (generated from this repository) listed 143
cheat sheet titles at fetch time. The exact count grows over time; treat the
number as a snapshot. Grouped into working families (grouping below is
`[G]` editorial structure; the sheet titles are `[D]`):

Authentication, passwords, and identity:

- Authentication
- Authentication Patterns
- Choosing and Using Security Questions
- Credential Stuffing Prevention
- Forgot Password
- Multifactor Authentication
- Passkey Security
- Password Storage
- Identity Propagation Patterns
- User Privacy Protection

Authorization and access control:

- Access Control
- Authorization
- Authorization Patterns
- Authorization Decisions And Output Handling
- Authorization Policy And Data Distribution
- Authorization Regression Testing
- Authorization Testing Automation
- Insecure Direct Object Reference Prevention
- Mass Assignment
- Transaction Authorization
- Abuse Case

Session, cookies, and browser-to-server trust:

- Session Management
- Cross-Site Request Forgery Prevention
- Clickjacking Defense
- CORS Security
- Cookie Theft Mitigation
- HTTP Headers
- HTTP Strict Transport Security
- Pinning
- Unvalidated Redirects and Forwards
- XS Leaks

Injection and input handling:

- Injection Prevention
- Injection Prevention in Java
- SQL Injection Prevention
- NoSQL Security
- LDAP Injection Prevention
- OS Command Injection Defense
- Query Parameterization
- Input Validation
- Email Validation and Verification
- Path Traversal Prevention
- Deserialization
- Prototype Pollution Prevention
- Server Side Request Forgery Prevention
- Server Side Template Injection Prevention
- XML External Entity Prevention
- XPath Injection Prevention
- Bean Validation
- File Upload
- Content Security Policy
- Cross Site Scripting Prevention
- DOM based XSS Prevention
- DOM Clobbering Prevention
- XSS Filter Evasion

Cryptography and transport:

- Cryptographic Storage
- Key Management
- Post Quantum Cryptography
- TLS Cipher String
- Transport Layer Protection
- Transport Layer Security
- SAML Security
- JSON Web Token
- OAuth2
- Workload Identity Federation
- Zero Trust Architecture

APIs and services:

- GraphQL
- gRPC Security
- REST Security
- REST Assessment
- Web Service Security
- WebSocket Security
- Webhook Security
- Django REST Framework
- Microservices Security
- Micro Frontend Security
- Multi Tenant Security
- Serverless FaaS Security
- Third Party Payment Gateway Integration
- Third Party Javascript Management
- Server Side Document and Media Rendering

Framework and language guides:

- Django Security
- FastAPI Security
- Laravel
- Nextjs Security
- React Security
- Ruby on Rails
- Symfony
- JAAS
- Java Security
- JavaScript and TypeScript Security
- PHP Configuration
- DotNet Security
- Nodejs Security

Infrastructure, cloud, containers, and CI/CD:

- CI CD Security
- GitHub Actions Security
- NPM Security
- Docker Security
- NodeJS Docker
- Kubernetes Security
- Infrastructure as Code Security
- Network Segmentation
- Secure Cloud Architecture
- Subdomain Takeover Prevention
- Virtual Patching
- Web Cache Security

Supply chain and dependencies:

- Software Supply Chain Security
- Vulnerable Dependency Management
- Dependency Graph SBOM
- Secrets Management

AI and LLM security:

- AI-Powered Advertising Systems Security
- AI Agent Security
- AML Sanctions AI Agent Payments
- LLM Prompt Injection Prevention
- RAG Security
- Secure AI Model Ops
- Secure Coding with AI
- MCP Security

Process, logging, error handling, and operations:

- Error Handling
- Logging
- Logging Vocabulary
- Secure Code Review
- Secure Product Design
- Secure Application Development
- Security Terminology
- Threat Modeling
- Attack Surface Analysis
- Business Logic Security
- Denial of Service
- Bot Management and Anti-Automation
- Vulnerability Disclosure
- Legacy Application Management
- (Vulnerable Dependency Management is listed under Supply chain above.)

Specialized domains:

- Automotive Security
- Drone Security
- Mobile Application Security
- HTML5 Security
- Database Security
- Microservices based Security Arch Doc
- HTTP Request Smuggling Prevention
- Web Frontend Security

Two cautions when using the list:

- `[G]` The family grouping above is editorial. The project itself publishes
  the sheets as a flat index; do not claim the project uses these categories.
- `[D]` Sheet titles change and sheets are added or merged. Always re-check
  the live index (cheatsheetseries.owasp.org) when citing a sheet by name.

### 2.3 How to use the sheets during a Collestro security gate

`[G]` The sheets are remediation and verification references, not scan
results. The working pattern inside a Collestro gate:

1. Trigger: a gate item is in scope (for example S1 because the deliverable
   renders user content).
2. Select the sheet(s) that match the gate item using the mapping in 2.4.
3. Extract the mandatory controls: most sheets contain a "Rules" or
   "Guardrails" style list plus concrete anti-patterns. Convert each control
   into a gate check: "done / not done / not applicable" with a pointer to
   the code or config that proves it.
4. Verify, then cite: the report line cites the sheet URL plus the local
   evidence (file, line, config value). Never cite a sheet as proof by
   itself; the sheet defines what good looks like, the evidence shows the
   deliverable meets it.
5. For gaps, paste the minimal fix pattern from the sheet (short quotation is
   acceptable under CC BY-SA with attribution) or paraphrase it, and link the
   sheet for full context.

Practical notes:

- `[R]` Cite the official site URL, not the repo Markdown file (the README
  says the Markdown files are working sources).
- `[G]` When two sheets overlap (for example "Cross Site Scripting
  Prevention" and "DOM based XSS Prevention"), cite the one that matches the
  actual failure mode found; do not stack sheet citations for emphasis.
- `[G]` The offline ZIP bundle makes the sheets usable in client environments
  where the reviewer has no internet access; store it with the gate toolkit
  and record the download date.

### 2.4 Mapping sheets to gate items S1-S7

`[G]` Working mapping (one primary item per sheet; sheets often help adjacent
items too):

| Gate item | Primary sheets |
|-----------|----------------|
| S1 untrusted input | Injection Prevention; SQL Injection Prevention; NoSQL Security; LDAP Injection Prevention; OS Command Injection Defense; Query Parameterization; Input Validation; Path Traversal Prevention; Deserialization; Prototype Pollution Prevention; Server Side Request Forgery Prevention; Server Side Template Injection Prevention; XML External Entity Prevention; XPath Injection Prevention; Cross Site Scripting Prevention; DOM based XSS Prevention; DOM Clobbering Prevention; XSS Filter Evasion; Content Security Policy; File Upload; Email Validation and Verification; Bean Validation; Mass Assignment |
| S2 dependencies and third-party code | Software Supply Chain Security; Vulnerable Dependency Management; Dependency Graph SBOM; NPM Security; Third Party Javascript Management; GitHub Actions Security; CI CD Security |
| S3 secrets, crypto, storage | Secrets Management; Cryptographic Storage; Key Management; Post Quantum Cryptography; TLS Cipher String; Transport Layer Security; Transport Layer Protection; Password Storage; JSON Web Token; Database Security |
| S4 authn/authz | Authentication; Authentication Patterns; Multifactor Authentication; Passkey Security; Password Storage; Forgot Password; Credential Stuffing Prevention; Choosing and Using Security Questions; Session Management; Access Control; Authorization; Authorization Patterns; Authorization Decisions And Output Handling; Authorization Policy And Data Distribution; Insecure Direct Object Reference Prevention; Transaction Authorization; SAML Security; OAuth2; Identity Propagation Patterns |
| S5 config and transport | HTTP Headers; HTTP Strict Transport Security; Clickjacking Defense; CORS Security; Cookie Theft Mitigation; Pinning; PHP Configuration; Docker Security; NodeJS Docker; Kubernetes Security; Infrastructure as Code Security; Network Segmentation; Secure Cloud Architecture; Web Cache Security |
| S6 secure design | Threat Modeling; Attack Surface Analysis; Abuse Case; Business Logic Security; Secure Product Design; Secure Cloud Architecture; Zero Trust Architecture; Multi Tenant Security; Microservices based Security Arch Doc |
| S7 logging, errors, resilience | Logging; Logging Vocabulary; Error Handling; Denial of Service; Bot Management and Anti-Automation; Vulnerability Disclosure; Virtual Patching; Legacy Application Management |
| Cross-cutting (AI-era deliverables) | LLM Prompt Injection Prevention; RAG Security; AI Agent Security; Secure AI Model Ops; Secure Coding with AI; MCP Security; AI-Powered Advertising Systems Security |

Sheets that do not map to a single gate item (use as general review aids):
Unvalidated Redirects and Forwards (S1 or S4 depending on impact), XS Leaks
(S5/S6), HTTP Request Smuggling Prevention (S5), WebSocket Security (S1/S5),
Subdomain Takeover Prevention (S2/S5), User Privacy Protection (S6).

### 2.5 Verification workflow (sheet to evidence)

`[G]` Repeat this loop per sheet used in a gate:

1. Name the sheet and its official URL in the gate worksheet.
2. List its controls as checklist rows; mark each BLOCK (mandatory) or WARN
   (strongly recommended) using the same severity language as the rest of the
   gate.
3. For each control, record: status, evidence pointer, and notes. Evidence
   pointer examples: `src/api/comments.ts:88 (sanitizer allowlist)`,
   `nginx.conf:12-20 (headers)`, `docker-compose.yml (no privileged: true)`.
4. If a control is not applicable, state why in one sentence ("no file upload
   feature exists"), so a reviewer can audit the judgment.
5. Summarize at gate level: N controls checked, M passed, K gaps, with gaps
   phrased as findings (see 2.6).
6. Store the filled worksheet under the deliverable's report directory so the
   gate is reproducible.

### 2.6 How to phrase findings that reference a cheat sheet

`[G]` Template:

```
[Title] Stored user markdown rendered without allowlist sanitization
Item: S1 (untrusted input handling)
Reference: OWASP Cheat Sheet Series, "Cross Site Scripting Prevention"
(https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)
Evidence: src/render/markdown.ts:41 builds HTML via string concatenation.
Impact: attacker-controlled content can execute script in every reader's
browser (stored XSS).
Fix: render through a vetted sanitizer with an allowlist; follow the sheet's
"Unsafe sinks" and output encoding rules.
Severity: BLOCK (per gate severity rules).
```

Rules of thumb:

- One sheet reference per finding, the one that defines the fix pattern.
- Quote at most a line or two from the sheet; link instead of copying.
- Keep the sheet name exactly as published so searches work.

## 3. OWASP ASVS

Repository: https://github.com/OWASP/ASVS (fetched: master branch README, plus
the CSV artifact published at the v5.0.0 tag)

### 3.1 What ASVS is

- `[R]` "The primary aim of the OWASP Application Security Verification
  Standard (ASVS) Project is to provide an open application security standard
  for web apps and web services of all types."
- `[R]` "Originally launched in 2008 through a global community
  collaboration, the ASVS defines a comprehensive set of security requirements
  for designing, developing, and testing modern web applications and
  services."
- `[R]` Version history captured in the README: ASVS 4.0 released 2019, minor
  update v4.0.3 in 2021, and Version 5.0 "Released LIVE on stage at Global
  AppSec EU Barcelona 2025".
- `[R]` The latest stable version at fetch time is 5.0.0 (dated May 2025),
  published as PDF, Word, and CSV documents pinned at the `v5.0.0` tag, plus
  the tag's Git branch itself.
- `[R]` The master branch is described as the "bleeding edge version" that
  may contain in-progress changes; the next release target stated in the
  README was a patch release, version 5.0.1.
- `[R]` The project content is licensed CC BY-SA 4.0.
- `[R]` Project leaders named in the README at fetch time: Daniel Cuthbert,
  Josh Grossman, and Elar Lang, supported by a named working group.
- `[D]` Community translations of 5.0.0 listed in the README include Turkish,
  Russian, French, Korean, Persian (Farsi), Brazilian Portuguese, Indonesian,
  Arabic, Simplified Chinese, Traditional Chinese (Taiwan), and Polish. The
  README notes translations are a best effort and asks the community to
  correct them.
- `[G]` ASVS is the verification-side standard: the Top 10 tells you which
  risk classes matter most; ASVS turns each into hundreds of concrete
  "Verify that ..." requirements you can pass or fail a deliverable against.

### 3.2 How the standard is structured

`[R]` Each requirement has an identifier in the format
`<chapter>.<section>.<requirement>`, where each element is a number; the
README gives `1.11.3` as an example of the shape and `1.2.5` as a concrete
requirement identifier.

`[D]` Parsed from the 5.0.0 English CSV published by the repository at fetch
time: 17 chapters and 80 sections. Chapter list (chapter id, chapter name):

| ID | Chapter name |
|----|--------------|
| V1 | Encoding and Sanitization |
| V2 | Validation and Business Logic |
| V3 | Web Frontend Security |
| V4 | API and Web Service |
| V5 | File Handling |
| V6 | Authentication |
| V7 | Session Management |
| V8 | Authorization |
| V9 | Self-contained Tokens |
| V10 | OAuth and OIDC |
| V11 | Cryptography |
| V12 | Secure Communication |
| V13 | Configuration |
| V14 | Data Protection |
| V15 | Secure Coding and Architecture |
| V16 | Security Logging and Error Handling |
| V17 | WebRTC |

`[D]` Example section structure inside a chapter (from the same CSV):
Chapter V1 "Encoding and Sanitization" contains section V1.1 "Encoding and
Sanitization Architecture" and section V1.2 "Injection Prevention"; the
latter holds requirement V1.2.1 ("Verify that output encoding for an HTTP
response ...") and similar items.

`[R]` The CSV also carries an `L` column; the README's "How To Reference
ASVS Requirements" section and the requirement-level markings together are
how the standard expresses levels (see 3.3). `[G]` The conventional reading
is that every requirement is assigned to level 1, 2, or 3; the CSV row for a
requirement states the level it belongs to.

`[G]` Reading the hierarchy: chapter = security domain (authentication,
authorization, cryptography, ...); section = sub-topic inside the domain;
requirement = a single verifiable statement. Example trace: V1 (Encoding and
Sanitization) -> V1.2 (Injection Prevention) -> V1.2.5 (a specific command
injection requirement).

### 3.3 Levels L1, L2, L3 and how to pick one

`[G]` Standard public interpretation of ASVS levels (long-established in the
standard's own documentation tradition):

- L1 (baseline): the minimum. Appropriate for applications where threats are
  typical and data is low-value; essentially "every web app should pass L1".
- L2 (standard): the recommended level for applications that handle business
  data, user data with real consequences (health, finance, personal data), or
  are exposed to many users. Most Collestro deliverables with a backend and
  user accounts sit here.
- L3 (high assurance): for high-value targets where the impact of failure is
  severe (critical infrastructure, large financial systems, tightly scoped
  military-style requirements). Adds deeper design review, more advanced
  controls, and stronger process demands.

How to pick a level for a Collestro gate:

1. Default to L1 as the floor; nothing ships below L1.
2. Escalate to L2 when the deliverable stores or processes personal data,
   payment data, health data, credentials for third-party services, or acts
   on behalf of multiple tenants.
3. Escalate to L3 only when the client explicitly demands high assurance, and
   record the justification in the report.
4. State the chosen level once, up front, in the gate report ("verified
   against ASVS 5.0.0 L2"), because every finding then inherits the context.

`[G]` Practical scoping advice: ASVS is large; at L2 do not attempt to
re-verify every requirement on every deliverable. Use the gate mapping in
3.4 to identify the chapters in play for the deliverable's actual feature
set, verify those deeply, and mark out-of-scope chapters "not applicable"
with a reason.

### 3.4 Mapping ASVS chapters to the Collestro Security Gate

`[G]` Working mapping between the 5.0 chapter list and gate items S1-S7:

| ASVS chapter | Primary gate item(s) | Notes |
|--------------|----------------------|-------|
| V1 Encoding and Sanitization | S1 | Injection prevention, output encoding, canonicalization |
| V2 Validation and Business Logic | S1, S6 | Input validation; business-logic abuse falls under design review |
| V3 Web Frontend Security | S1, S2 | Client-side rendering, third-party scripts, DOM risks |
| V4 API and Web Service | S1, S4, S5 | API surface: input handling plus authz plus config |
| V5 File Handling | S1, S3 | Upload validation; storage exposure |
| V6 Authentication | S4 | Login, credentials, MFA, recovery |
| V7 Session Management | S4 | Session tokens, cookies, timeouts |
| V8 Authorization | S4 | Access control and tenant isolation |
| V9 Self-contained Tokens | S3, S4 | JWT-style token integrity and crypto |
| V10 OAuth and OIDC | S4 | Federation flows, token handling |
| V11 Cryptography | S3 | Algorithms, keys, random generation |
| V12 Secure Communication | S3, S5 | TLS configuration and enforcement |
| V13 Configuration | S5 | Server, framework, environment hardening |
| V14 Data Protection | S3, S6 | Classification, storage, minimization |
| V15 Secure Coding and Architecture | S6, S1 | Architecture review, safe patterns |
| V16 Security Logging and Error Handling | S7 | Audit logging, generic errors |
| V17 WebRTC | S5 | Specialized transport; usually "not applicable" |

Two-way usage:

- Gate-to-ASVS: for each gate item, the table gives the chapters whose
  requirements should be sampled when building evidence.
- ASVS-to-gate: when a full ASVS review was requested, each chapter's pass
  rate rolls up into the matching gate item summary.

`[G]` Chapters V9, V10, and V17 are conditional: if the deliverable uses no
self-contained tokens, no OAuth/OIDC, and no WebRTC, mark them not applicable
rather than failing the gate.

### 3.5 How to cite ASVS in a report

`[R]` The README's "How To Reference ASVS Requirements" section is explicit:

- Identifiers may change between versions, so other documents, reports, or
  tools should use the format `v<version>-<chapter>.<section>.<requirement>`.
- The `v` preceding the version number should always be lowercase.
- Example given by the README: `v5.0.0-1.2.5` means "the 5th requirement in
  the 'Injection Prevention' section of the 'Encoding and Sanitization'
  chapter from version 5.0.0".
- If identifiers are used without the version element, they are assumed to
  refer to the latest ASVS content, which the README flags as problematic
  over time. Always include the version.

`[R]` The README quotes requirement V1.2.5 (5.0.0) as: "Verify that the
application protects against OS command injection and that operating system
calls use parameterized OS queries or use contextual command line output
encoding."

`[G]` Report citation patterns:

Finding references a requirement:

```
Item: S1
Standard: ASVS v5.0.0-1.2.5 (command injection prevention)
Evidence: src/tools/exec.ts:22 interpolates user input into a shell string.
```

Pass statement:

```
Authorization: verified against ASVS v5.0.0 chapter V8 sections V8.1-V8.3
(sampled 14 requirements at L2; all pass; evidence in worksheet rows 40-53).
```

Scoping statement (report header):

```
Verification level: ASVS 5.0.0 L2. Chapters V9, V10, V17 not applicable
(deliverable has no self-contained tokens, no OAuth/OIDC, no WebRTC).
```

`[G]` Discipline rules:

- Always the lowercase-v version-prefixed form in machine-readable contexts.
- In prose, either "ASVS v5.0.0-6.2.1" or "ASVS 5.0.0 requirement V6.2.1" is
  acceptable; pick one style per report and stay consistent.
- Do not paraphrase a requirement into a stronger or weaker claim; quote or
  link it, then state separately how the deliverable was verified against it.

### 3.6 Working an ASVS-based verification

`[G]` Sequence that works inside a Collestro gate:

1. Choose the level (3.3) and record it.
2. From the feature inventory, decide which chapters are in scope (3.4).
3. Pull the requirement text for in-scope sections from the CSV/PDF of the
   pinned version. Never verify against a paraphrase from memory.
4. For each requirement, classify: PASS (with evidence pointer), FAIL
   (finding), N/A (reason), or DEFER (documented follow-up with date).
5. Roll up: per chapter, per gate item, then overall.
6. Any FAIL becomes a finding with severity per gate rules and an ASVS
   citation (3.5).

`[G]` Common failure patterns worth sampling first, because they recur:
missing output encoding (V1), missing server-side authorization checks per
object (V8), session invalidation gaps (V7), weak key storage (V11), verbose
error responses (V16), per-environment configuration drift (V13).

## 4. OWASP Top10

Repository: https://github.com/OWASP/Top10 (fetched: master branch README;
the 2025 category list was read from the official page the README links to)

### 4.1 What the list is

- `[R]` The repository is the "Official OWASP Top 10 Document Repository".
- `[R]` Release status stated in the README at fetch time: OWASP Top 10:2025
  is RELEASED (final), linked at owasp.org/Top10/2025/; the 2021 edition is
  SUPERSEDED (owasp.org/Top10/2021/); the 2017 edition is HISTORIC, with its
  documents still hosted in the repository.
- `[R]` The README names five co-leaders of the project (Andrew van der
  Stock, Brian Glas, Neil Smithline, Tanya Janca, Torsten Gigler) and points
  feedback and issues at the repository's issue tracker.
- `[G]` The OWASP Top 10 is an awareness document: a ranked list of the most
  significant application security risk categories, produced from incident
  and data contributions across the industry. It is a communication and
  prioritization tool, not a requirements catalog (ASVS plays that role) and
  not a test suite.

### 4.2 The Top 10:2025 categories

`[D]` Category list for the 2025 edition, extracted from the official 2025
page that the repository README links:

| ID | Category (2025) |
|----|-----------------|
| A01 | Broken Access Control |
| A02 | Security Misconfiguration |
| A03 | Software Supply Chain Failures |
| A04 | Cryptographic Failures |
| A05 | Injection |
| A06 | Insecure Design |
| A07 | Authentication Failures |
| A08 | Software or Data Integrity Failures |
| A09 | Security Logging and Alerting Failures |
| A10 | Mishandling of Exceptional Conditions |

`[D]` The page also exposes a "Next Steps" section (path prefix X01) beyond
the ranked ten; treat anything beyond A01-A10 as guidance material, not part
of the ranked list.

`[G]` What each category means in practice, and the gate item that addresses
it:

- A01 Broken Access Control: users can act outside their intended
  permissions (IDOR, missing function-level checks, tenant leaks).
  Gate: S4 (primary), S1 where URL/file access validation is the issue.
- A02 Security Misconfiguration: insecure defaults, open debug endpoints,
  missing hardening, permissive CORS/headers, verbose errors.
  Gate: S5 (primary), S7 for error verbosity.
- A03 Software Supply Chain Failures: vulnerable or compromised dependencies,
  build pipelines, and third-party code. Gate: S2.
- A04 Cryptographic Failures: weak or absent encryption, poor key handling,
  plaintext secrets. Gate: S3.
- A05 Injection: SQL/NoSQL/command/template/other injection including XSS
  in its injection framing. Gate: S1.
- A06 Insecure Design: missing or flawed design-level controls; abuse cases
  not considered. Gate: S6.
- A07 Authentication Failures: credential stuffing, weak passwords, broken
  session handling after login. Gate: S4.
- A08 Software or Data Integrity Failures: unsigned updates, untrusted
  deserialization, missing SRI on third-party scripts. Gate: S2 (integrity
  of third-party code), S1 (deserialization).
- A09 Security Logging and Alerting Failures: no audit trail, alerts nobody
  watches, logs that leak secrets. Gate: S7.
- A10 Mishandling of Exceptional Conditions: error paths that leak
  information, fail open, or crash safely-but-loudly. Gate: S7, with S1
  consequences when error content is attacker-influenced.

### 4.3 2021 vs 2025 naming (for older reports)

`[G]` The 2021 edition used different names and orderings; the companion file
`references/owasp-asvs-threat-modeling.md` maps the 2021 set. Visible
differences a reader should know when reconciling older reports:

| 2021 | 2025 successor |
|------|----------------|
| A01 Broken Access Control | A01 Broken Access Control |
| A02 Cryptographic Failures | A04 Cryptographic Failures |
| A03 Injection (includes XSS) | A05 Injection |
| A04 Insecure Design | A06 Insecure Design |
| A05 Security Misconfiguration | A02 Security Misconfiguration |
| A06 Vulnerable and Outdated Components | folded into A03 Software Supply Chain Failures |
| A07 Identification and Authentication Failures | A07 Authentication Failures |
| A08 Software and Data Integrity Failures | A08 Software or Data Integrity Failures |
| A09 Security Logging and Monitoring Failures | A09 Security Logging and Alerting Failures |
| A10 Server-Side Request Forgery | folded into broader categories (SSRF is an input-validation and design failure) |
| (no equivalent) | A10 Mishandling of Exceptional Conditions |

`[G]` Rule: always state the edition year when citing a category ("Top 10:2025 A03"),
because the same ID letter means different things across editions.

### 4.4 Using the Top 10 inside a Collestro gate

`[G]` Roles the list plays:

1. Coverage checklist: after a gate completes, tick off which of the ten
   categories the review actually examined. Any category with no examination
   note is a review gap, not a pass.
2. Report taxonomy: findings are tagged with a category ID so trend lines
   across deliverables are comparable.
3. Client communication: the list is the vocabulary non-specialist
   stakeholders know; map gate items to it in the executive summary.

Suggested gate-to-Top10 rollup table for reports:

| Gate item | Top 10:2025 categories covered |
|-----------|-------------------------------|
| S1 | A05 Injection; part of A08 (deserialization); part of A10 |
| S2 | A03 Software Supply Chain Failures; part of A08 (integrity of third-party code) |
| S3 | A04 Cryptographic Failures |
| S4 | A01 Broken Access Control; A07 Authentication Failures |
| S5 | A02 Security Misconfiguration |
| S6 | A06 Insecure Design |
| S7 | A09 Security Logging and Alerting Failures; A10 Mishandling of Exceptional Conditions |

### 4.5 How to phrase findings with a Top 10 tag

`[G]` Template:

```
[F-042] Tenant A user can list Tenant B invoices by ID enumeration
Gate item: S4
OWASP Top 10:2025 A01 (Broken Access Control)
Evidence: GET /api/invoices/{id} returns records without an ownership check
(repro: two test tenants, IDs 1001 vs 2002).
Fix: enforce object-level authorization server-side on every read.
Severity: BLOCK.
```

Rules:

- One category ID per finding; pick the dominant risk class.
- Use the 2025 names for new reports; only use 2021 names when reconciling
  historical work, and say so.
- Do not inflate: a finding is tagged by what actually failed, not by the
  scariest nearby category.

## 5. OWASP NodeGoat

Repository: https://github.com/OWASP/NodeGoat (fetched: master branch README)

### 5.1 What it is

- `[R]` NodeGoat "provides an environment to learn how OWASP Top 10 security
  risks apply to web applications developed using Node.js and how to
  effectively address them."
- `[R]` The application bundles a tutorial page that explains the OWASP Top
  10 vulnerabilities and how to fix them; when the app runs, the tutorial is
  served at `http://localhost:4000/tutorial` (or the configured port).
- `[R]` The README points to a hosted demo instance of the app
  (nodegoat.herokuapp.com) described as "A Vulnerable Node.js App for Ninjas
  to exploit, toast, and fix", and recommends setting up your own copy to fix
  and test vulnerabilities, with the hint: "Look for comments in the source
  code."
- `[R]` The database is pre-seeded with known accounts: admin/Admin_123,
  user1/User1_123, user2/User2_123; new users can also be added through the
  sign-up page.
- `[R]` License: Apache License v2.0 (code), stated in the README.
- `[G]` NodeGoat is a deliberately vulnerable teaching application. It is
  training material, not production code and not a scanner. Its value to a
  gate workflow is as a calibration target: run your tools against it, watch
  them find real flaws in a small codebase, and confirm your evidence
  pipeline works end to end.

### 5.2 Setup options (as the README documents them)

Option 1 - run locally:

1. Install Node.js; the README states NodeGoat requires Node v8 or above.
2. Clone the repository: `git clone https://github.com/OWASP/NodeGoat.git`
3. Install packages: `npm install`
4. Set up MongoDB, either a local install (start `mongod`) or a remote
   MongoDB Atlas free tier cluster (M0 Sandbox): enable network access from
   your IP, add a database user, and set the `MONGODB_URI` environment
   variable to the cluster's connection string
   (`mongodb://<username>:<password>@<cluster>/<dbname>?ssl=true&...`).
5. Seed the database: `npm run db:seed` (uses the "development" config by
   default; a config can be passed as an argument).
6. Start the server: `npm start` (application at http://localhost:4000/) or
   `npm run dev` with nodemon, which auto-restarts on changes and serves at
   http://localhost:5000/.
7. Configuration: default port 4000 and MongoDB at localhost:27017; change
   via the `PORT` and `MONGODB_URI` environment variables; other settings
   live in the config file the README links to (`config/env/all.js`).

Option 2 - run with Docker:

1. Install docker and docker compose.
2. Clone the repository and `cd` into it.
3. Build the images: `docker-compose build`
4. Run the app and database together: `docker-compose up` (application at
   http://localhost:4000/). The README notes the repository includes the
   Dockerfile and docker-compose.yml needed to set up and connect the app
   and its database instance.

Option 3 - deploy to Heroku:

1. Set up a publicly accessible MongoDB Atlas cluster (M0 Sandbox), enable
   network access from anywhere (CIDR 0.0.0.0/0), and add a database user.
2. Deploy via the README's Heroku deploy button, setting the `MONGODB_URI`
   config var to the Atlas connection string.
3. The README recommends forking the repository first so you can fix
   vulnerabilities in your own fork, then deploy and test it on Heroku.

`[G]` For Collestro training sessions, Option 2 (docker compose) is the
fastest reproducible path; keep the stack on an internal machine and tear it
down after the exercise.

### 5.3 How to use it for practice and training

`[G]` A working session pattern for reviewers new to the gate:

1. Read, then exploit: use the built-in tutorial page to read about a risk
   class, then exploit that class against the running app (the seeded
   accounts make login-required flows testable).
2. Fix, then retest: the source comments (the README's own hint) mark the
   vulnerable spots; patch one, re-run your tooling or manual check, and
   confirm the finding disappears.
3. Scan: run the gate's tools (Semgrep, Trivy, gitleaks) against the
   NodeGoat checkout. Findings here are ground truth, which makes NodeGoat
   an excellent smoke test for scanner configuration before pointing it at a
   real deliverable.
4. Debrief: map each exploited flaw to a gate item using the table in 5.4,
   so training experience transfers directly into gate vocabulary.

### 5.4 Mapping NodeGoat's vulnerability classes to gate checks

`[R]` The README scopes the project to the OWASP Top 10 for Node.js
applications; it does not publish a per-lesson checklist in the README
itself. `[G]` The Top 10 classes the project teaches map onto the gate as
follows (class list expressed as the OWASP Top 10 risk names, which is the
project's stated scope):

| Taught risk class (OWASP Top 10 concept) | Gate item | Check to practice |
|------------------------------------------|-----------|-------------------|
| Injection (SQL/NoSQL/command) | S1 | Verify query parameterization and command argument arrays; scan with Semgrep rules for string-built queries |
| XSS | S1 | Check output encoding and sanitizer allowlists in rendered views |
| Broken access control / IDOR | S4 | Confirm server-side ownership checks per object |
| Authentication and session weaknesses | S4 | Review password storage, session flags, and invalidation |
| Insecure deserialization | S1 | Find deserialization of untrusted input; prefer data-only formats |
| Sensitive data exposure (crypto, storage) | S3 | Check TLS enforcement, secret storage, and public bucket/file settings |
| Security misconfiguration | S5 | Review headers, debug endpoints, environment defaults |
| Vulnerable components | S2 | Run the dependency scanner; reconcile with lockfile state |
| Logging and monitoring gaps | S7 | Confirm audit logs exist and do not leak secrets; errors are generic |
| SSRF / unvalidated redirects | S1 | Validate outbound URL construction and redirect targets |

`[G]` Because NodeGoat's exact lesson set evolves with the app, treat the
table as a mapping of risk classes, and let the built-in tutorial page be
the authoritative lesson list at whatever version you deploy.

### 5.5 Cautions

- `[G]` Never expose NodeGoat (or any training app) to the public internet.
  It is deliberately vulnerable; a public deployment is an open door.
- `[R]` The seeded accounts are documented and weak by design
  (admin/Admin_123 and similar); assume any NodeGoat instance is
  attacker-owned.
- `[G]` The Heroku option places the app on a public URL; use it only for
  short, scheduled exercises, and rotate/delete the Atlas credentials after.
- `[G]` Node.js v8 is the README's floor but is far past end-of-life; run a
  current LTS Node in practice, and note the mismatch when a student
  environment cannot upgrade.

## 6. OWASP juice-shop

Repository: https://github.com/OWASP/juice-shop (fetched: README from the
canonical `juice-shop/juice-shop` repository, master branch)

### 6.1 What it is

- `[R]` The README describes OWASP Juice Shop as "probably the most modern
  and sophisticated insecure web application", usable "in security trainings,
  awareness demos, CTFs and as a guinea pig for security tools", and says it
  "encompasses vulnerabilities from the entire OWASP Top Ten along with many
  other security flaws found in real-world applications".
- `[R]` It carries the OWASP flagship project badge.
- `[R]` Project leaders named in the README: Bjorn Kimminich (bkimminich) and
  Jannik Hollenbach (J12934).
- `[R]` License: MIT; the README notes the program is free software under the
  MIT license with copyright by Bjoern Kimminich and the OWASP Juice Shop
  contributors.
- `[R]` The official project page is owasp-juice.shop, which the README
  points to for "a detailed introduction, full list of features and
  architecture overview".
- `[R]` There is an official companion guide ebook, "Pwning OWASP Juice
  Shop", published under CC BY-NC-ND 4.0 and available free (PDF, Kindle,
  ePub on LeanPub; browsable online at pwning.owasp-juice.shop). The README
  states the guide gives "a complete overview of all vulnerabilities found in
  the application including hints how to spot and exploit them" and includes
  "complete step-by-step solutions to every challenge" in the appendix.
- `[R]` The README also documents that the companion guide covers custom
  re-branding, CTF support, and a trainer's guide.
- `[R]` Some challenges require an AI/LLM provider to work properly; the
  README points to the "Setting up external dependencies" section of its
  running documentation for configuring local or cloud AI providers.

### 6.2 Setup options (as the README documents them)

From sources:

1. Install node.js (see the version table below).
2. `git clone https://github.com/juice-shop/juice-shop.git --depth 1` (or
   clone your own fork).
3. `cd juice-shop`
4. `npm install` (only before first start or after source changes).
5. `npm start`
6. Browse to http://localhost:3000

Packaged distributions:

1. Install a 64-bit node.js on Windows, macOS, or Linux.
2. Download `juice-shop-<version>_<node-version>_<os>_x64.zip` (or `.tgz`)
   from the latest release.
3. Unpack, `cd` in, `npm start`, browse to http://localhost:3000
4. `[R]` The README notes each packaged distribution includes binaries for
   `sqlite3` and `libxmljs2` bound to the OS and node.js version that
   `npm install` ran on.

Docker container:

1. `docker pull bkimminich/juice-shop`
2. `docker run --rm -p 127.0.0.1:3000:3000 bkimminich/juice-shop`
3. Browse to http://localhost:3000

Vagrant:

1. Install Vagrant and VirtualBox.
2. Clone the repository; `cd vagrant && vagrant up`.
3. Browse to 192.168.56.110.

Demo instance: the README links http://demo.owasp-juice.shop and warns it is
"a deployment-test and sneak-peek instance only", that you are not supposed
to use it for your own hacking endeavours, with no guaranteed uptime.

`[D]` Node.js support table in the README at fetch time: 26.x supported and
tested; 25.x supported (partial, untested); 24.x supported and tested and the
version packaged for distributions and Docker images (`latest` from master,
`snapshot` from develop); 23.x and below 22.x unsupported.

### 6.3 How to use it in security reviews and training

`[G]` Three recurring uses inside Collestro work:

1. Tool validation ("guinea pig", the README's own phrase): before running a
   scanner stack against a client deliverable, run it against Juice Shop and
   confirm it produces sensible findings (XSS, injection, access control
   issues). A scanner that finds nothing in Juice Shop is misconfigured.
2. Reviewer training: its challenge-based design gives measurable progress;
   the companion guide provides hints and full solutions, which lets a
   senior reviewer run a session without preparing material.
3. Demo and awareness: for client workshops, the realistic storefront makes
   abstract risk classes concrete (a working checkout, search, profile, and
   admin area, all flawed on purpose).

`[R]` For CTF use, the README documents CTF support (score submission modes)
in the companion guide, and the project publishes a dedicated CTF-service
ecosystem around it. `[G]` For short internal sessions, the built-in score
board reachable from the app UI is usually enough; enable the CTF modes only
when running a scored event.

### 6.4 Mapping challenge classes to gate checks

`[R]` The README scopes its vulnerability coverage to "the entire OWASP Top
Ten along with many other security flaws found in real-world applications",
and states the full vulnerability list lives in the companion guide. `[G]`
Mapping by risk class (the guide is authoritative for the exact challenge
list):

| Challenge class (by risk family) | Gate item | What the reviewer practices |
|----------------------------------|-----------|------------------------------|
| Injection (SQL/NoSQL) through search, login, product reviews | S1 | Confirming parameterized queries and safe ORM usage |
| XSS (reflected, stored, DOM) in search, baskets, profiles | S1 | Output encoding and sanitizer bypass detection |
| Broken access control (admin panels, other users' data, IDOR) | S4 | Server-side authorization per object |
| Authentication flaws (weak reset, brute-forceable codes) | S4 | Credential and recovery flow review |
| Cryptographic issues (weak hashing, leaked keys, forged tokens) | S3 | Key management and token validation review |
| Sensitive data exposure (logs, comments, metadata) | S3, S7 | Log hygiene and data minimization review |
| Security misconfiguration (headers, debug artifacts) | S5 | Header and deployment hygiene checks |
| Vulnerable components (front-end libraries with known CVEs) | S2 | Dependency scanning and SBOM reading |
| API abuse (B2B endpoints, REST/GraphQL quirks) | S1, S4 | Schema validation and object-level authz |
| Client-side tampering (price manipulation, coupon abuse) | S6 | Trusting the server, never the client |

### 6.5 Cautions

- `[G]` Run Juice Shop only on isolated or internal networks. It is
  intentionally vulnerable; the demo instance's own README warning ("not
  supposed to use this instance for your own hacking endeavours") applies
  doubly to any instance you stand up.
- `[R]` The README's Docker example binds the port to 127.0.0.1; follow that
  pattern rather than exposing 0.0.0.0.
- `[G]` Keep the version of Juice Shop pinned per exercise and note it in
  session notes; challenge sets change between releases.
- `[G]` Some challenges depend on an external AI/LLM provider (per the
  README); for offline training, plan around those challenges being absent
  or configure a local provider as its documentation describes.

## 7. Semgrep

Repository: https://github.com/semgrep/semgrep (fetched: master branch README)

### 7.1 What it does

- `[R]` The README's tagline: "Code scanning at ludicrous speed."
- `[R]` "Semgrep is a fast, open-source, static analysis tool that searches
  code, finds bugs, and enforces secure guardrails and coding standards."
  It supports 30+ languages and can run in an IDE, as a pre-commit check, and
  as part of CI/CD workflows.
- `[R]` "Semgrep is semantic grep for code." The README contrasts it with
  plain grep: searching for the string `2` matches only `2` with grep, while
  Semgrep would match `x = 1; y = x + 1` when searching for `2`. Rules look
  like the code you already write: "no abstract syntax trees, regex
  wrestling, or painful DSLs."
- `[R]` "Semgrep analyzes code locally on your computer or in your build
  environment: by default, code is never uploaded."
- `[R]` License of the open-source CLI: LGPL-2.1 (per the README's license
  link).
- `[G]` In gate terms, Semgrep is the SAST (static application security
  testing) workhorse: fast enough to run per commit, cheap enough to run on
  every deliverable, and precise enough to encode project-specific rules
  ("this project must never call X").

### 7.2 The ecosystem and its limits

`[R]` The README describes the ecosystem as:

- Semgrep Community Edition (CE): "The open-source program analysis engine at
  the heart of everything. Suitable for ad-hoc use cases with a high
  tolerance for false positives - think consultants, security auditors, or
  pentesters."
- Semgrep AppSec Platform: orchestration for SAST, SCA, and secrets scanning
  across an organization, with policy customization and CI provider
  integrations (GitHub, GitLab, CircleCI, and more; free and paid tiers).
- Semgrep Code (SAST): the product layer for code vulnerability scanning,
  with remediation guidance.
- Semgrep Supply Chain: "A high-signal dependency scanner that detects
  reachable vulnerabilities in open source third-party libraries and
  functions" (12 languages across 15 package managers per the README).
- Semgrep Secrets: secrets detection using semantic analysis, entropy
  analysis, and validation.
- Semgrep Assistant: AI triage/remediation layer (the README quantifies its
  own claims; treat vendor numbers as marketing until verified locally).
- Semgrep MCP Server: a Model Context Protocol server (`semgrep mcp`) that
  lets AI coding assistants run scans; the README also documents a plugin
  ecosystem for editors.

`[R]` The README is explicit about the CE limitation that matters most for
gates: "in security contexts, Semgrep Community Edition will miss many true
positives as it can only analyze code within the boundaries of a single
function or file." Cross-file and cross-function data-flow analysis is a
platform capability. Collestro gates that run only CE must state this scope
limitation in the report.

`[R]` Rule sources beyond your own files: the Semgrep Registry (described as
2,000+ community-driven rules covering security, correctness, and dependency
vulnerabilities) and the Semgrep Playground (an online editor for writing and
sharing rules).

`[R]` Metrics behavior: using remote configuration from the Registry (for
example `--config=p/ci`) reports pseudonymous rule metrics to semgrep.dev;
with local config files, metrics are sent only when logged in; Registry
metrics can be disabled with `--metrics=off`. For client environments with
strict data-flow rules, run with `--metrics=off` and record that choice.

### 7.3 Language support (README list)

`[D]` Semgrep Code languages listed in the README: Apex, Bash, C, C++, C#,
Clojure, Dart, Dockerfile, Elixir, HTML, Go, Java, JavaScript, JSX, JSON,
Julia, Jsonnet, Kotlin, Lisp, Lua, OCaml, PHP, Python, R, Ruby, Rust, Scala,
Scheme, Solidity, Swift, Terraform, TypeScript, TSX, YAML, XML, and a
"Generic" mode (ERB, Jinja, etc.).

`[G]` The Generic mode matters for gates: it allows pattern rules over
arbitrary text (config files, templates) where no parser exists.

### 7.4 Installation and basic usage

`[R]` Installation paths documented in the README:

```
# macOS: preferred via pipx or uv
pipx install semgrep
uv tool install semgrep
# best-effort on macOS
brew install semgrep
# Ubuntu/WSL/Linux/macOS
python3 -m pip install semgrep
# without installation, via Docker
docker run -it -v "${PWD}:/src" semgrep/semgrep semgrep login
docker run -e SEMGREP_APP_TOKEN=<TOKEN> --rm -v "${PWD}:/src" semgrep/semgrep semgrep ci
```

`[R]` Core commands from the README:

- `semgrep login` - optional; unlocks Supply Chain, Pro rules (600+ rules
  written by the Semgrep security research team per the README), and the Pro
  engine.
- `semgrep ci` - scan the current project in the CI context.
- `semgrep -e '$X == $X' --lang=py path/to/src` - ad-hoc expression search
  (the README's own example: a check for Python `==` comparisons where both
  sides are identical, a potential bug).

`[G]` Common local invocations used in gates:

```
# scan with a specific ruleset from the registry
semgrep scan --config=p/default .

# scan with local custom rules plus a registry ruleset
semgrep scan --config=rules/collestro.yml --config=p/owasp-top-ten .

# machine-readable output for the gate report
semgrep scan --config=p/default --sarif --output=semgrep.sarif .

# scan only files changed against main (diff-aware run)
semgrep scan --config=p/default --baseline-commit=origin/main .
```

`[G]` Verify exact flags against `semgrep --help` for the installed version;
flag surfaces shift between releases, and this file does not certify any
specific flag set.

### 7.5 Rule-writing basics (annotated examples)

`[G]` The following syntax is standard public knowledge of Semgrep rule
files, not content read from the repository. Rules live in YAML files with a
`rules:` top-level list. Each rule needs: `id` (unique, conventionally
dotted, e.g. `collestro.python.no-exec`), `languages`, `message`, and a
matching block; `severity` selects ERROR, WARNING, or INFO.

Example 1 - simple match with a metavariable and auto-fix:

```yaml
rules:
  - id: collestro.python.no-exec
    languages: [python]
    message: >
      Do not pass user-controlled strings to exec(). Use an explicit allowlist
      or a non-string API instead.
    severity: ERROR
    pattern: exec($EXPR)
    fix: raise NotImplementedError("exec() is banned in this codebase")
```

Reading it: `$EXPR` is a metavariable that binds any expression; `pattern`
matches that AST node anywhere in scanned Python; `fix` is Semgrep's
suggested replacement (applicable interactively or via autofix mode).

Example 2 - negatives and metavariable regex (fewer false positives):

```yaml
rules:
  - id: collestro.js.no-eval-outside-sandbox
    languages: [javascript, typescript]
    message: eval() is banned outside the vendored sandbox module.
    severity: ERROR
    patterns:
      - pattern: eval($X)
      - pattern-not: eval("static string")
      - metavariable-regex:
          metavariable: $X
          regex: ^(?!.*sandbox).*$
```

Reading it: `patterns` requires every sub-pattern to hold;
`pattern-not` excludes safe shapes; `metavariable-regex` constrains what `$X`
may look like. Careful: the negative pattern shown is an example shape, not a
generally correct eval policy; write negatives from your codebase reality.

Example 3 - taint mode (source-to-sink tracking within CE's file scope):

```yaml
rules:
  - id: collestro.py.express-sandbox-run-taint
    mode: taint
    languages: [javascript, typescript]
    message: User-controlled data reaches vm.runInNewContext (code execution).
    severity: ERROR
    pattern-sources:
      - pattern: req.body
      - pattern: req.query
    pattern-sinks:
      - pattern: vm.runInNewContext($CODE, ...)
    pattern-sanitizers:
      - pattern: sanitize($CODE)
```

Reading it: `pattern-sources` marks where untrusted data enters;
`pattern-sinks` marks dangerous consumers; `pattern-sanitizers` marks calls
that make data safe. CE tracks these within a file/function; cross-file
reachability requires the platform engine (`[R]` as stated in 7.2).

Example 4 - project-specific guardrail (generic mode over config text):

```yaml
rules:
  - id: collestro.config.no-privileged-containers
    languages: [generic]
    message: privileged: true is not allowed in Collestro deployment files.
    severity: WARNING
    pattern: privileged: true
    paths:
      include:
        - "*.yml"
        - "*.yaml"
```

`[G]` Rule-writing discipline for the gate toolkit:

- One rule, one intent, one message that states the fix direction.
- Prefix rule ids with the project or org namespace to avoid registry
  collisions.
- Start rules in WARNING, promote to ERROR after a week of triage shows the
  signal is real; nothing kills a scanning program faster than noisy ERRORs.
- Keep a `tests/` pair per rule (a file that must match, a file that must
  not); Semgrep's own ecosystem convention supports test files alongside
  rules.
- Review registry rules before adopting them as gate-blocking; registry
  severity is not Collestro severity until you say so.

### 7.6 CI integration

`[G]` Minimal GitHub Actions wiring (illustrative; pin versions and verify
actions against their upstream READMEs before use):

```yaml
name: semgrep-gate
on: [pull_request]
jobs:
  semgrep:
    runs-on: ubuntu-latest
    container:
      image: semgrep/semgrep
    steps:
      - uses: actions/checkout@v4
      - run: semgrep scan --config=p/default --metrics=off --sarif --output=semgrep.sarif
      - name: store report
        uses: actions/upload-artifact@v4
        with:
          name: semgrep-sarif
          path: semgrep.sarif
```

`[R]` The README notes that when Semgrep is integrated into CI and
configured to scan pull requests, it "will only report issues introduced by
that pull request; this lets you start using Semgrep without fixing or
ignoring pre-existing issues." `[G]` That diff-aware behavior is what makes
per-PR gating acceptable to delivery teams; combine it with a periodic
full-history scan for the backlog.

`[G]` Pre-commit wiring (pre-commit framework) keeps the fastest rules in
the developer loop:

```yaml
repos:
  - repo: local
    hooks:
      - id: semgrep-fast
        name: semgrep fast rules
        entry: semgrep scan --config rules/fast.yml --error --quiet
        language: system
        types: [python]
```

Keep the pre-commit set tiny (seconds, not minutes); everything else belongs
in CI.

### 7.7 Using results as gate evidence

`[G]` A Semgrep run becomes gate evidence when it is:

1. Reproducible: the exact command, ruleset, and tool version are recorded
   in the report (`semgrep 1.x.y, --config=p/default, commit <sha>`).
2. Machine-readable: SARIF or JSON output archived with the report.
3. Triaged: every ERROR/WARNING row classified PASS-after-fix, TRUE
   POSITIVE (finding), FALSE POSITIVE (with reason), or IGNORED (with
   approval and expiry).
4. Scoped: the report states CE's single-file analysis boundary when CE was
   used (`[R]` limitation quoted in 7.2), and whether registry rules, custom
   rules, or both ran.

`[G]` Mapping Semgrep severities to gate severities:

| Semgrep severity | Default gate treatment |
|------------------|------------------------|
| ERROR | BLOCK candidate; confirm, then raise as blocking finding |
| WARNING | WARN candidate; fix or justify |
| INFO | Note in report; not a gate blocker |

`[G]` Anti-patterns to avoid:

- Treating scanner silence as proof of security (CE scope limits; rules
  unknown to the codebase).
- Auto-merging autofixes without review; a fix rule that changes behavior
  can introduce a functional bug.
- Writing rules that encode the bug you already found (helpful for
  regression tests, but the gate still needs breadth from registry rules).

## 8. OSV-Scanner

Repository: https://github.com/google/osv-scanner (fetched: main branch README)

### 8.1 What it does

- `[R]` "Use OSV-Scanner to find existing vulnerabilities affecting your
  project's dependencies." It is "an officially supported frontend to the
  OSV database" and a CLI interface to OSV-Scalibr, connecting a project's
  dependency list with the vulnerabilities that affect them.
- `[R]` Supported scope listed in the README: languages C/C++, Dart, Elixir,
  Go, Java, JavaScript, PHP, Python, R, Ruby, Rust; package managers npm,
  pip, yarn, maven, go modules, cargo, gem, composer, nuget "and others";
  OS packages on Linux systems; container images; plus guided remediation
  that recommends package version upgrades based on criteria such as
  dependency depth, minimum severity, fix strategy, and return on investment.
- `[R]` The scanner uses the OSV-Scalibr library under the hood; the README
  asks for feature requests where a language or package manager is not yet
  supported.
- `[R]` Underlying database benefits claimed in the README: OSV.dev covers
  most open source language and OS ecosystems (including Git advisories);
  each advisory comes from an open authoritative source (the README names
  GitHub Security Advisories, the RustSec Advisory Database, and Ubuntu
  security notices); anyone can suggest improvements to advisories; and the
  OSV format stores affected versions unambiguously in machine-readable form
  that maps precisely onto a developer's package list.
- `[G]` In gate terms, OSV-Scanner is the S2 (dependencies) evidence
  generator: it answers "which of the packages this project pins are known
  vulnerable, and are those vulnerable functions actually called?"

### 8.2 Usage

`[R]` Installation: prebuilt binaries from the GitHub releases page are the
recommended method; alternatively build from source with
`go install github.com/google/osv-scanner/v2/cmd/osv-scanner@latest`.

`[R]` Core commands shown in the README:

```
# recursive source scan for supported package files
osv-scanner scan source -r /path/to/your/dir

# container image scan
osv-scanner scan image my-image-name:tag

# license scan against an allowed list
osv-scanner --licenses="MIT,Apache-2.0" path/to/directory

# offline scan against a local copy of the OSV database
osv-scanner --offline --download-offline-databases ./path/to/your/dir

# guided remediation (npm example)
osv-scanner fix --max-depth=3 --min-severity=5 --ignore-dev \
    --strategy=in-place -L path/to/package-lock.json
```

`[R]` Notable capabilities documented in the README:

- Call analysis: determines whether a vulnerable function is actually used,
  "resulting in fewer false positives, and actionable alerts".
- Vendored C/C++ code detection for vulnerability scanning.
- 11+ language ecosystems and 19+ lockfile types supported (check the
  documentation page for the current list).
- Container scanning is layer-aware, covering OS packages for Alpine, Debian,
  and Ubuntu base images plus language artifacts (Go, Java, Node, Python).
- Guided remediation strategies: `in-place` for npm lockfiles, `relock` for
  npm manifests, `override` for Maven `pom.xml`; available headless or
  interactive. The README warns the `fix` command can trigger package
  manager scripts or external registry access on untrusted projects.

`[R]` Privacy posture stated in the README: queries go to the OSV.dev API
(package names, versions, ecosystems, file hashes) and the deps.dev API
(dependency resolution, container image metadata, license information,
deprecation checks); "No source code is transmitted." Native registry
queries (Maven Central, npm registry, PyPI) may occur for dependency
resolution. `[G]` For strict-client environments, the offline mode plus a
pre-downloaded database keeps dependency evidence generation fully local.

### 8.3 Evidence in the dependency checks (S2)

`[G]` The gate consumes OSV-Scanner output like this:

1. Run: record the exact command, binary version, and commit scanned.
2. Archive: keep JSON output (the scanner's machine-readable reporting) with
   the report; include the summary table in the gate worksheet.
3. Classify each finding:
   - Reachable (call analysis says the vulnerable function is used): BLOCK
     candidate; fix or mitigating-control review required.
   - Present but not reachable: WARN; track with an upgrade plan.
   - Dev-only dependency: lower priority; note whether it ships in
     production artifacts.
4. Verify version reality: scanner results reflect lockfiles/manifests; a
   stale lockfile makes results stale. Re-run after any dependency change.
5. Roll into the S2 statement: "N known vulnerable packages, M reachable,
   K fixed in this cycle; full output archived."

`[G]` Practical notes:

- Pair with a lockfile-integrity check (pinned versions, committed lockfiles)
  because the scanner can only be as fresh as the inputs.
- A clean scan does not mean "no vulnerable dependencies exist"; it means
  "none known to the OSV database at scan time with these inputs" - phrase
  the report line that way.
- Container scans and source scans answer different questions; run both when
  the deliverable ships an image.

## 9. Gitleaks

Repository: https://github.com/gitleaks/gitleaks (fetched: master branch README)

### 9.1 What it does

- `[R]` "Gitleaks is a tool for detecting secrets like passwords, API keys,
  and tokens in git repos, files, and whatever else you wanna throw at it via
  `stdin`."
- `[R]` Maintenance status stated in the README at fetch time: "Gitleaks is
  feature complete. I'm not merging new features into Gitleaks. Future
  releases will be security patches only," with the author's focus moving to
  a separate project. `[G]` Implication for the toolkit: Gitleaks remains a
  solid, stable choice; plan a periodic review of alternatives when the
  toolkit is refreshed.
- `[R]` A sample finding in the README shows the report shape: Finding (the
  matched text), Secret, RuleID, Entropy, File, Line, Commit, Author, Email,
  Date, and a Fingerprint of the form
  `<commit>:<file>:<rule-id>:<line>`.
- `[G]` In gate terms, Gitleaks is one of the two secrets scanners (the other
  being TruffleHog, Section 11): fast, regex-based, repository-history aware,
  and straightforward to wire into pre-commit and CI.

### 9.2 Usage patterns

`[R]` Installation: Homebrew (`brew install gitleaks`), Docker
(`zricethezav/gitleaks` on Docker Hub or `ghcr.io/gitleaks/gitleaks`), from
source with `make build`, or binaries from the releases page.

`[R]` Scanning commands (v8 CLI; the README notes v8.19.0 deprecated the old
`detect`/`protect` commands, which remain available but hidden):

```
# scan git history (uses git log -p under the hood)
gitleaks git -v

# scan a commit range
gitleaks git -v --log-opts="--all commitA..commitB" path_to_repo

# scan a directory or file
gitleaks dir -v path_to_directory_or_file

# stream content through stdin
cat some_file | gitleaks -v stdin
```

`[R]` Reporting and behavior flags documented in the README's usage output:

- `--report-format` accepts json, csv, junit, sarif, or template;
  `--report-path` writes the report.
- `--exit-code` defaults to 1 when leaks are found (CI-friendly).
- `--redact` redacts secrets from logs and stdout (optionally a percentage).
- `--baseline-path` uses a baseline report so only new findings appear.
- `--max-archive-depth` and `--max-decode-depth` enable nested archive and
  recursive decoding scans; `--max-target-megabytes` skips oversized files.
- `--enable-rule` restricts the run to specific rule ids.
- `.gitleaksignore` (path configurable via `--gitleaks-ignore-path`) holds
  per-fingerprint ignores; `gitleaks:allow` comments mark inline exceptions
  (`--ignore-gitleaks-allow` overrides them).

`[R]` Baseline workflow documented in the README:

```
gitleaks git --report-path gitleaks-report.json
gitleaks git --baseline-path gitleaks-report.json --report-path findings.json
```

After the second run, `findings.json` contains only new issues.

`[R]` Pre-commit integration: install pre-commit, add a
`.pre-commit-config.yaml` entry for the gitleaks hook (the README's example
pins `rev: v8.24.2`), run `pre-commit autoupdate` then `pre-commit install`.
A commit carrying a secret then fails with "Detect hardcoded secrets ... Failed".
The README also documents skipping via `SKIP=gitleaks git commit ...` - and
therefore `[G]` gates must not treat pre-commit as a security boundary, only
as a developer convenience; CI runs the authoritative scan.

### 9.3 Configuration and rules

`[R]` Configuration file precedence, from the README: 1) `--config/-c`, 2)
`GITLEAKS_CONFIG` env var (file path), 3) `GITLEAKS_CONFIG_TOML` env var
(file content), 4) `.gitleaks.toml` in the target path; otherwise the
default config built into the binary.

`[R]` Rule anatomy from the README's configuration example:

- `id`, `description` - identity and human-readable text.
- `regex` - a Go regex used to detect the secret (the README notes Go's
  regex engine does not support lookaheads).
- `secretGroup` - capture group index holding the secret.
- `entropy` - minimum Shannon entropy for the captured group.
- `path` - regex over file paths, usable standalone or with `regex`.
- `keywords` - pre-regex fast filter strings (the README recommends strings
  that are part of the identifier or unique to the rule).
- `tags` - metadata for reporting.
- `[[rules.allowlists]]` - per-rule allowlists with `condition` (OR/AND),
  `commits`, `paths`, `regexes` (with `regexTarget` of secret/match/line),
  and `stopwords`; global `[[allowlists]]` tables take higher precedence.
- `[extend]` - `useDefault = true` extends the built-in config, or extend a
  path; `disabledRules` names rules to drop when extending.

`[R]` The README also documents composite rules (v8.28.0): a primary rule
plus `[[rules.required]]` auxiliary rules, with optional `withinLines` /
`withinColumns` proximity constraints, so multi-part secrets are only
reported when their parts co-occur near each other.

`[G]` Custom-rule starter for a project-specific token shape:

```toml
title = "collestro gitleaks config"

[extend]
useDefault = true

[[rules]]
id = "collestro-internal-token"
description = "Collestro internal service token"
regex = '''cstr_[a-z0-9]{32}'''
keywords = ["cstr_"]
tags = ["internal"]
```

Extending the default config (rather than replacing it) keeps upstream rule
coverage while adding org-specific detectors.

### 9.4 Secrets policy and evidence in S3

`[G]` Gate policy (S3, secrets handling):

1. Hard fail: any secret with valid-looking structure in source or history
   is a BLOCK finding until rotated or proven fake.
2. Rotation before removal: deleting a secret from HEAD does not un-leak
   history; rotation/revocation is the actual fix, history rewrite is a
   secondary hygiene step.
3. Baselines are debt: a baseline file is a list of accepted leaks; it
   requires named approval and a review date, and its contents are reported
   as "known accepted exposure".
4. Redact in artifacts: run CI reports with `--redact` so the gate report
   never becomes itself a leak channel.
5. Test data counts: fake-looking credentials in fixtures are still findings
   unless clearly marked and structurally invalid; prefer obviously-fake
   sentinel values documented in the repo.

`[G]` Evidence line template for the report:

```
S3 secrets scan: gitleaks git -v --redact --report-path gl.json (v8.x.y)
Result: 0 findings; baseline: none; config: extended default (org token rule).
```

or, when findings exist:

```
S3 secrets scan: 1 finding (RuleID sidekiq-secret style pattern in
legacy/config.py:23, commit <sha>). Rotated 2026-12-07; history rewrite
scheduled; finding marked BLOCK until rotation confirmed.
```

`[G]` Division of labor with TruffleHog (Section 11): Gitleaks gives cheap,
fast, high-coverage regex detection over history and worktrees; TruffleHog
adds live verification against provider APIs. Run both in release gates:
Gitleaks pre-commit/CI for speed, TruffleHog at release time for verified
truth about which exposed credentials still work.

## 10. Trivy

Repository: https://github.com/aquasecurity/trivy (fetched: main branch README)

### 10.1 What it does

- `[R]` "Trivy is a comprehensive and versatile security scanner. Trivy has
  *scanners* that look for security issues, and *targets* where it can find
  those issues."
- `[R]` Targets (what Trivy can scan), quoted from the README: container
  image; filesystem; git repository (remote); virtual machine image;
  Kubernetes.
- `[R]` Scanners (what Trivy can find there), quoted from the README: OS
  packages and software dependencies in use (SBOM); known vulnerabilities
  (CVEs); IaC issues and misconfigurations; sensitive information and
  secrets; software licenses.
- `[R]` "Trivy supports most popular programming languages, operating
  systems, and platforms"; the README points to its "Scanning Coverage" page
  for the complete list.
- `[R]` Trivy is an Aqua Security open source project, Apache-2.0 licensed
  per the README's license badge.
- `[G]` In gate terms, Trivy is the release-gate all-rounder: one binary that
  covers vulnerability scanning, misconfiguration checks, secrets, SBOM, and
  licenses across images, filesystems, and Kubernetes. Where OSV-Scanner is
  the S2 dependency specialist, Trivy covers S2 plus much of S5 (IaC
  misconfiguration) and contributes to S3 (secrets) with one tool.

### 10.2 Installation and scanning modes

`[R]` Installation examples from the README: `brew install trivy`;
`docker run aquasec/trivy`; binaries from the GitHub releases page.
Integration ecosystem named in the README: trivy-action (GitHub Actions),
trivy-operator (Kubernetes operator), a VS Code plugin, and more on the
ecosystem page.

`[R]` General usage shape given in the README:

```
trivy <target> [--scanners <scanner1,scanner2>] <subject>
```

`[R]` Examples from the README:

```
# scan a container image for vulnerabilities
trivy image python:3.4-alpine

# scan a filesystem for vulnerabilities, secrets, and misconfigurations
trivy fs --scanners vuln,secret,misconfig myproject/

# summarize a Kubernetes cluster
trivy k8s --report summary cluster
```

`[G]` Mode-by-mode gate usage (details verified against the installed
version's `trivy --help`; flag shapes below are standard public knowledge):

- `trivy image <ref>`: before release, scan the exact image digest that will
  ship, not the tag, so the evidence is tied to an immutable artifact.
- `trivy fs <dir>`: scan the repo working tree for lockfile-based dependency
  findings, IaC misconfigurations (Dockerfile, Terraform, Kubernetes YAML),
  and secrets in one pass.
- `trivy repo <url>`: scan a remote git repository without cloning it
  yourself; useful for third-party code review.
- `trivy k8s --report summary cluster`: for deliverables deployed to
  Kubernetes, a cluster-level rollup complements per-artifact scans.
- SBOM generation (`trivy image --format cyclonedx --output sbom.json <ref>`
  or similar) produces a dependency inventory that doubles as S2 evidence
  and a client deliverable.

### 10.3 Severity handling and gate policy

`[G]` Trivy reports severities on the conventional scale (CRITICAL, HIGH,
MEDIUM, LOW, and unknown) for vulnerability findings and comparable severities
for misconfigurations. Standard public knowledge for handling:

- Fail-the-build flags: `--exit-code 1` makes Trivy exit non-zero when
  findings match the severity threshold; `--severity CRITICAL,HIGH` filters
  what is reported (and, combined with `--exit-code`, what fails the build).
- Ignore files: a `.trivyignore` file (or `--ignorefile`) lists findings to
  suppress by CVE/vuln ID, optionally with a comment recording the reason
  and expiry; treat every ignore entry as accepted risk with an owner and a
  review date.
- Database freshness: Trivy downloads vulnerability databases; pin or cache
  the DB in CI (cache directories or `--cache-dir`), and record the DB
  update time in the evidence, because a week-old database silently narrows
  the finding set.
- `--ignore-unfixed`: findings with no fixed version available can be
  excluded from blocking; keep them in the report with a "no fix available"
  note instead of hiding them.

`[G]` Suggested release-gate policy:

| Finding class | Threshold | Action |
|---------------|-----------|--------|
| Image vulns | CRITICAL reachable in shipped image | BLOCK release; fix or justify |
| Image vulns | HIGH | WARN; fix within the next cycle |
| Misconfig (IaC) | ERROR-level checks | BLOCK; fix config |
| Secrets | any | BLOCK; rotate and remove (see Sections 9/11) |
| License | copyleft in distributed artifacts | WARN; legal review if applicable |
| unknown severity | any | Triage manually; never auto-fail |

### 10.4 Evidence in release gates

`[G]` A Trivy-based gate record contains:

1. Command and version: `trivy image --severity HIGH,CRITICAL --exit-code 1
   --format json --output trivy.json <image>@<digest>` (trivy x.y.z).
2. The archived JSON (and, where the client wants it, a rendered table in
   the report).
3. Triage table: finding ID, severity, package, fixed version, status
   (FIXED / ACCEPTED with expiry / UNFIXED noted).
4. Database timestamp: when the vuln DB was last updated for the scan.
5. Roll-up line for the gate summary, e.g. "S2/S5 release scan: 0 CRITICAL,
   2 HIGH (accepted with expiry 2027-01-15), IaC checks pass".

`[G]` Combining with OSV-Scanner: they overlap on dependencies. Choose one
as the S2 numeric source of truth (OSV-Scanner for lockfile-precision and
call analysis; Trivy for image-plus-fs breadth) and use the other as a
cross-check at release time; never report both counts as if they measured
the same thing.

### 10.5 Cautions

- `[R]` The README warns that canary builds (generated on every push to
  main, available as Docker Hub / GitHub / ECR images and binaries) "might
  have critical bugs, so they are not recommended for use in production."
  Use stable releases in gate pipelines.
- `[G]` Scan the artifact you ship. Scanning a locally rebuilt image with
  different tags or base layers can produce evidence that does not match
  production.
- `[G]` First runs are slow (database download); pre-warm caches in CI to
  keep gate latency predictable.

## 11. TruffleHog

Repository: https://github.com/trufflesecurity/trufflehog (fetched: main
branch README)

### 11.1 What it does

- `[R]` The README's one-line definition: "Find leaked credentials." It
  calls TruffleHog "the most powerful secrets Discovery, Classification,
  Validation, and Analysis tool" and defines "secret" as "a credential a
  machine uses to authenticate itself to another machine. This includes API
  keys, database passwords, private encryption keys, and more."
- `[R]` The four capabilities, as described in the README:
  - Discovery: can look for secrets in many places including Git, chats,
    wikis, logs, API testing platforms, object stores, filesystems and more.
  - Classification: classifies over 800 secret types, mapping them back to
    the specific identity they belong to (AWS secret? Stripe secret?
    Postgres password? SSL private key?).
  - Validation: for every secret it can classify, it can log in to confirm
    whether that secret is live - "This step is critical to know if there's
    an active present danger or not."
  - Analysis: for roughly 20 of the most commonly leaked credential types,
    it can send many requests to learn who created the secret, what
    resources it can access, and what permissions it has.
- `[R]` v3 background from the README: a complete rewrite in Go with over
  700 credential detectors that support active verification against their
  respective APIs, native scanning support for GitHub, GitLab, Docker,
  filesystems, S3, GCS, CircleCI, and Travis CI, instant private-key
  verification against millions of GitHub users and billions of TLS
  certificates using the Driftwood technology, and availability as a GitHub
  Action and pre-commit hook.
- `[R]` License per the README badge: AGPL-3.0.
- `[G]` In gate terms, TruffleHog is the verification-grade secrets scanner:
  it does not just pattern-match, it tests candidate credentials against the
  real provider APIs and tells you which ones actually work, which converts
  a "maybe leaked" report into "this key is live, rotate now".

### 11.2 Verified versus unverified secrets

`[R]` The README defines credential verification and its three result
statuses:

- "verified": Credential confirmed as valid and active by API testing.
- "unverified": Credential detected but not confirmed valid (may be invalid,
  expired, or verification disabled).
- "unknown": Verification attempted but failed due to errors, such as a
  network or API failure.

`[R]` As an example, the README notes the AWS credential detector performs a
`GetCallerIdentity` API call against the AWS API to verify whether an AWS
credential is active. The README also explains what a verified private key
means: TruffleHog confirmed the credential is valid by testing it against
the service's API (for private keys, that the key works live for SSH or SSL
authentication).

`[G]` Gate treatment by status:

| Status | Meaning | Gate action |
|--------|---------|-------------|
| verified | The credential works right now | BLOCK: rotate immediately; incident process if production data could be reachable |
| unverified | Pattern matched; validity unknown | BLOCK candidate: treat as leaked until proven fake; rotate cheaply rather than argue |
| unknown | Verification could not run | WARN: re-run with network access; never quietly drop |

`[G]` Because verification makes live API calls, two operational notes:
ensure the scanning host can reach provider APIs (or accept `unverified`
status only), and be aware verification intentionally uses the credentials
it finds - run it against your own org's sources, never against third-party
repositories you do not own.

### 11.3 Usage

`[R]` Installation paths from the README: Homebrew (`brew install
trufflehog`), Docker (`trufflesecurity/trufflehog`), binary releases,
compile from source (`go install`), or the install script (with optional
cosign signature verification via the `-v` flag). The README documents
artifact verification with cosign-signed checksums.

`[R]` Scan sources are subcommands; the README lists: git, github, gitlab,
huggingface, docker, s3, filesystem (files and directories), syslog,
circleci, travisci, gcs (Google Cloud Storage), postman, jenkins,
elasticsearch, stdin, and multi-scan.

`[R]` Quick-start commands quoted in the README:

```
# scan a repo for only verified secrets
trufflehog git https://github.com/trufflesecurity/test_keys --results=verified

# scan a GitHub org for verified secrets
trufflehog github --org=trufflesecurity --results=verified

# exclude archived repos from an org scan
trufflehog github --org=trufflesecurity --exclude-archived

# verified secrets as JSON
trufflehog git https://github.com/trufflesecurity/test_keys --results=verified --json

# include issue and PR comments in a GitHub scan
trufflehog github --repo=https://github.com/trufflesecurity/test_keys --issue-comments --pr-comments

# scan an S3 bucket for high-confidence results
trufflehog s3 --bucket=<bucket name> --results=verified,unknown

# scan local files or directories
trufflehog filesystem path/to/file1.txt path/to/dir

# scan a local git repo (run from the parent directory)
trufflehog git file://test_keys --results=verified,unknown

# scan a Docker image (registry, local daemon, or tarball)
trufflehog docker --image trufflesecurity/secrets --results=verified
trufflehog docker --image docker://new_image:tag --results=verified
trufflehog docker --image file://path_to_image.tar --results=verified
```

`[R]` CI scanning pattern documented in the README: set `--since-commit` to
the default branch people merge into (for example "main"), `--branch` to the
PR's branch name (pullable from CI platform variables such as CIRCLE_BRANCH
or TRAVIS_PULL_REQUEST_BRANCH), and `--fail` to return an 183 exit code if
valid credentials are found:

```
trufflehog git file://. --since-commit main --branch feature-1 --results=verified,unknown --fail
```

`[R]` Output formats: `--json` streams JSON lines; `--sarif` produces SARIF
(the README notes GitHub code scanning understands SARIF natively, surfacing
findings inline on pull request diffs and in the Security tab, and notes
SARIF results are buffered in memory and written at the end since SARIF is a
single JSON document).

`[R]` Inline suppression and audit: if the scanned source supports line
numbers, a `trufflehog:ignore` comment on the secret's line ignores it;
`--no-ignore-tag` reports results even when the line carries the ignore
comment, which the README notes is useful for reviewing previously accepted
findings.

`[R]` Security behavior for local scanning worth knowing: to guard against
malicious git configs in local scanning (the README cites CVE-2025-41390),
TruffleHog clones local git repositories to a temporary directory before
scanning; `--clone-path` picks a custom path, and `--trust-local-git-config`
skips the safety clone (README says to do this only for trusted repos).

`[R]` Experimental capability named in the README: `github-experimental
--object-discovery` enumerates deleted and hidden commits (cross-fork object
references) and scans them; the README notes enumeration can take from 20
minutes to a few hours depending on repository size.

### 11.4 Gate workflow

`[G]` Release-gate sequence:

1. Run with verification enabled against the deliverable's repo:
   `trufflehog git file://. --since-commit main --results=verified,unknown
   --json --redact` (record version and command).
2. Treat verified as BLOCK and start rotation within the same day; record
   rotation confirmation in the finding.
3. Treat unverified as BLOCK candidate: rotate unless provably fake
   (structural invalidity or documented sentinel values).
4. Re-run unknowns with network access; drop nothing silently.
5. Archive JSON output (redacted) with the report; the raw output contains
   live credentials and must never leave the secure artifact store
   unredacted.
6. For org-wide sweeps (quarterly), use the `github --org=<org>` scan with
   `--exclude-archived` and compare against the previous quarter's baseline.

`[G]` Pairing with Gitleaks: Gitleaks pre-commit/CI (fast regex, no network);
TruffleHog at release (verification, org sweeps). A finding that appears in
both should be reported once, with TruffleHog's verification status as the
authoritative severity driver.

## 12. Toolchain integration for Collestro

`[G]` This section is Collestro engineering practice: which tool answers
which gate item, in what order to run them, and how the CI wiring looks.
It integrates the tool-specific sections above; nothing here is attributed
to any repository.

### 12.1 Which tool for which gate item

| Gate item | Primary tool | Secondary tool | Manual complement |
|-----------|--------------|----------------|-------------------|
| S1 untrusted input | Semgrep (registry p/owasp-top-ten + custom rules) | NodeGoat/Juice Shop as training calibration, not scans | Cheat sheets: injection/XSS/SSRF prevention; ASVS V1, V2, V5 |
| S2 dependencies and third-party code | OSV-Scanner (source, call analysis) | Trivy (fs/image, SBOM); Semgrep Supply Chain if licensed | ASVS V3/V14 sampling; cheatsheets: Software Supply Chain Security, Vulnerable Dependency Management |
| S3 secrets, crypto, storage | TruffleHog (verified secrets) | Gitleaks (fast history/worktree scan); Trivy (fs secrets scanner) | ASVS V11/V12; cheatsheets: Secrets Management, Cryptographic Storage, Key Management |
| S4 authentication and authorization | Semgrep (authz rules, e.g. missing ownership checks patterns) | - | ASVS V6/V7/V8; Top10 A01/A07 framing; NodeGoat/Juice Shop drills |
| S5 configuration and transport | Trivy (misconfig/IaC scanners) | Semgrep (generic-mode config rules) | ASVS V13; cheatsheets: HTTP Headers, HSTS, Docker/Kubernetes Security |
| S6 secure design | - (no scanner; human work) | threat-model workshop per `references/threat-model.md` | ASVS V15; cheatsheets: Threat Modeling, Abuse Case, Business Logic Security |
| S7 logging, errors, resilience | Semgrep (verbose-error/leaky-log rules) | Trivy k8s (cluster posture, if applicable) | ASVS V16; cheatsheets: Logging, Error Handling, Denial of Service |

Notes:

- No tool claims S6; design review stays human, with the threat model as the
  artifact.
- S1 has the weakest scanner coverage (CE's single-file boundary, Section
  7.2); manual verification of data flows remains mandatory for gate
  confidence.
- The two vulnerable-apps (NodeGoat, Juice Shop) are training and tool
  calibration assets. They never appear in a client gate record.

### 12.2 Order of operations

`[G]` Pre-commit (developer machine, seconds):

1. Gitleaks hook (new-staged-content mode).
2. Semgrep fast rules (tiny, curated rule file).

`[G]` Pull-request CI (minutes, blocking):

1. Checkout with full history for secrets coverage.
2. Gitleaks over the diff range vs the base branch.
3. Semgrep diff-aware scan (`--baseline-commit` equivalent) with the standard
   ruleset; ERROR findings block the PR.
4. OSV-Scanner source scan; reachable vulns block the PR.
5. Trivy fs scan (vuln + misconfig + secret) as a cross-check.

`[G]` Release gate (per deliverable, blocking):

1. Freeze the artifact: record commit SHA and image digest.
2. Semgrep full scan (not diff-aware) - archive SARIF/JSON.
3. Gitleaks full history scan - archive JSON.
4. OSV-Scanner source scan - archive JSON.
5. Trivy image scan on the exact shipping digest - archive JSON + SBOM.
6. TruffleHog with verification on the repo (and image, if the deliverable
   ships one) - archive redacted JSON.
7. Manual gate items: ASVS sampling per Section 3.6, cheat sheet worksheets
   per Section 2.5, threat model check per Section S6.
8. Compose the report: per-item rollups (S1-S7), findings with severity, and
   the evidence bundle.

Why this order:

- Cheap and noisy first (regex, fast SAST) so developers get feedback in
  seconds; verified-but-slow work (TruffleHog network calls) last.
- Secrets rotation timing: TruffleHog runs before report composition so a
  verified secret can trigger rotation the same day.
- The exact-digest image scan must come after the image is built and before
  it is pushed to production registries.

`[G]` Periodic (weekly or quarterly):

1. Org-wide TruffleHog sweep (`github --org=<org> --exclude-archived`).
2. Baseline review: gitleaks baseline, `.trivyignore`, `.gitleaksignore`,
   `trufflehog:ignore` comments - every entry needs an owner and an expiry.
3. Rule review: promote/demote Semgrep severities; retire rules with no
   hits in a quarter unless they are compliance-required.
4. Tool version refresh: update each scanner, re-run against the training
   apps (NodeGoat/Juice Shop) as a smoke test.

### 12.3 CI wiring example (combined gate workflow)

`[G]` Illustrative GitHub Actions workflow for the PR stage. Pin action
versions after checking each action's current upstream documentation; this
block is a structural example, not a tested template:

```yaml
name: security-gate-pr
on: [pull_request]

jobs:
  secrets:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - name: gitleaks (diff)
        run: |
          gitleaks git -v --redact \
            --log-opts="--all origin/${{ github.base_ref }}.." \
            --report-path gitleaks-pr.json
  sast:
    runs-on: ubuntu-latest
    container:
      image: semgrep/semgrep
    steps:
      - uses: actions/checkout@v4
      - name: semgrep (diff-aware, standard ruleset)
        run: |
          semgrep scan --config=p/default --metrics=off \
            --sarif --output=semgrep-pr.sarif
  deps:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: osv-scanner source scan
        run: osv-scanner scan source -r . --format json --output osv.json
  fs-hardening:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: trivy fs (vuln + misconfig)
        run: |
          trivy fs --scanners vuln,misconfig \
            --severity HIGH,CRITICAL --exit-code 1 .
```

`[G]` Release-gate job additions (same file or a release workflow):

```yaml
  release-secrets-verified:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - name: trufflehog (verified only, redacted JSON)
        run: |
          trufflehog git file://. \
            --since-commit main \
            --results=verified,unknown \
            --json --redact --fail
  release-image:
    runs-on: ubuntu-latest
    needs: [secrets, sast, deps, fs-hardening, release-secrets-verified]
    steps:
      - name: trivy image scan on shipping digest
        run: |
          trivy image --severity HIGH,CRITICAL --exit-code 1 \
            --format json --output trivy-image.json \
            "${{ env.SHIPPING_IMAGE }}@${{ env.IMAGE_DIGEST }}"
```

`[G]` Other CI platforms: keep the same stage order and artifact names; the
tools are all plain binaries and run identically in GitLab CI, CircleCI, or
Jenkins; only the checkout semantics (full history for gitleaks) need care.

### 12.4 Evidence bundle layout

`[G]` One folder per gate run, archived with the deliverable report:

```
gate-evidence/
  2026-12-07/
    meta.txt                 # commit SHA, image digest, tool versions, DB timestamps
    semgrep.sarif            # full SAST results
    semgrep-triage.md        # human triage of each ERROR/WARNING
    gitleaks.json            # secrets (redacted)
    osv-scanner.json         # dependency findings
    trivy-image.json         # image vulns + misconfig
    trivy-sbom.json          # SBOM of the shipping artifact
    trufflehog-redacted.json # verified/unverified secrets
    asvs-worksheet.md        # sampled requirements with PASS/FAIL/N-A
    cheatsheets-worksheet.md # sheet controls with evidence pointers
    threat-model-check.md    # S6 review notes
```

Naming rules: ISO dates, one folder per run, redacted-only artifacts for
anything containing secret-shaped content, and `meta.txt` written first so a
partial run is still attributable.

### 12.5 Command card

`[G]` Quick reference for the reviewer on duty (verify flags against the
installed versions):

```
# SAST
semgrep scan --config=p/default --metrics=off --sarif --output=semgrep.sarif .

# secrets - fast
gitleaks git -v --redact --report-path gitleaks.json
gitleaks dir -v --redact --report-path gitleaks-worktree.json .

# secrets - verified
trufflehog git file://. --since-commit main --results=verified,unknown --json --redact

# dependencies
osv-scanner scan source -r .
osv-scanner --offline --download-offline-databases .   # air-gapped variant

# image / filesystem / k8s all-rounder
trivy image --severity HIGH,CRITICAL --exit-code 1 <image>@<digest>
trivy fs --scanners vuln,secret,misconfig .
trivy k8s --report summary cluster

# SBOM
trivy image --format cyclonedx --output sbom.json <image>@<digest>
```

### 12.6 Training stack wiring

`[G]` Keep NodeGoat and Juice Shop in a dedicated lab compose file, rebuilt
on demand, never on the CI runners that hold client secrets:

```
# lab/docker-compose.yml (sketch)
services:
  nodegoat:
    build: ../training/nodegoat
    ports:
      - "127.0.0.1:4000:4000"
  juice-shop:
    image: bkimminich/juice-shop:latest   # pin the tag per exercise
    ports:
      - "127.0.0.1:3000:3000"
```

Use them in onboarding: run the whole PR-stage toolchain against each,
confirm expected findings appear (calibration), then exploit-and-fix
sessions per Sections 5.3 and 6.3.

## 13. Status table

`[R]`/`[D]` Fetch status for all assigned repositories. "Branch" is the
branch from which the raw README was fetched; raw.githubusercontent.com
returns 404 for a branch that does not exist, which is how each repo's
default branch was located.

| Repo | Assigned URL | Status | Branch fetched | Fetch notes |
|------|--------------|--------|----------------|-------------|
| OWASP/CheatSheetSeries | https://github.com/OWASP/CheatSheetSeries | fetched | master | main returned 404; master fetched (99-line README). Official-site index also read (143 sheet titles at fetch time). |
| OWASP/ASVS | https://github.com/OWASP/ASVS | fetched | master | main returned 404; master fetched (89-line README). v5.0.0 CSV artifact also fetched from the version tag (17 chapters, 80 sections parsed). |
| OWASP/Top10 | https://github.com/OWASP/Top10 | fetched | master | main returned 404; master fetched (34-line README). The 2025 category list was read from the official page the README links (owasp.org/Top10/2025/). |
| OWASP/NodeGoat | https://github.com/OWASP/NodeGoat | fetched | master | main returned 404; master fetched (162-line README). |
| OWASP/juice-shop | https://github.com/OWASP/juice-shop | fetched | master (of juice-shop/juice-shop) | OWASP path and raw main/master returned 404 for direct raw fetch; the canonical repository is juice-shop/juice-shop (OWASP/juice-shop redirects there). 246-line README fetched. |
| semgrep/semgrep | https://github.com/semgrep/semgrep | fetched | master | main returned 404; master fetched (237-line README). |
| google/osv-scanner | https://github.com/google/osv-scanner | fetched | main | main fetched directly (187-line README). |
| gitleaks/gitleaks | https://github.com/gitleaks/gitleaks | fetched | master | main returned 404; master fetched (631-line README including full configuration documentation). |
| aquasecurity/trivy | https://github.com/aquasecurity/trivy | fetched | main | main fetched directly (147-line README). |
| trufflesecurity/trufflehog | https://github.com/trufflesecurity/trufflehog | fetched | main | main fetched directly (919-line README). |

Supplementary artifacts read (all repository- or project-published):

| Artifact | Source | Used for |
|----------|--------|----------|
| ASVS 5.0.0 English CSV | raw.githubusercontent.com/OWASP/ASVS at tag v5.0.0 | Chapter/section names, requirement structure (Section 3.2) |
| OWASP Top 10:2025 page | owasp.org/Top10/2025/ (linked by repo README) | Category names A01-A10 (Section 4.2) |
| Cheat Sheet Series site index | cheatsheetseries.owasp.org (generated from the repo) | Sheet title list (Section 2.2) |

Unavailable repositories: none. Every assigned repository was fetched.

## 14. What was not verified

`[G]` Explicit list of things this file does NOT claim to have verified, so
future maintainers know where to re-check:

1. GitHub repository metadata (stars, forks, open issues, last-commit dates)
   was not captured: the GitHub REST API rate limit blocked anonymous API
   queries during fetch. Only raw file content and HTML pages were used.
2. No tool was executed during authoring. Every command example in this file
   is quoted from repository documentation (`[R]`) or standard public
   knowledge (`[G]`) and was not run against a live checkout here. Flag
   surfaces change between releases; re-verify with `--help` before scripting
   against them.
3. Latest release versions of the scanners (Semgrep, OSV-Scanner, Gitleaks,
   Trivy, TruffleHog) were not checked at authoring time; where this file
   mentions a version (for example Gitleaks pre-commit `rev: v8.24.2` from
   its README example), it is the version the repository itself used in its
   documentation, not a "current version" claim.
4. The ASVS level semantics of the CSV `L` column were observed (values 1-3
   present per requirement) but the full level-assignment policy was not
   read from the standard document itself; the L1/L2/L3 descriptions in
   Section 3.3 are standard public interpretation.
5. The OWASP Top 10:2025 category descriptions (per-category detail pages)
   were not read; only the category names and page links were extracted.
   Section 4.2's "what it means" text is general knowledge, not a summary of
   the upstream pages.
6. The cheat sheet count (143) and the sheet title list are a snapshot from
   the official index at fetch time; the project adds and merges sheets
   continuously.
7. Juice Shop's challenge list was not fetched; Section 6.4 maps risk
   families, not actual challenges, and defers to the companion guide as the
   authoritative challenge catalog.
8. NodeGoat's per-lesson content was not fetched; the built-in tutorial page
   is the authoritative lesson list, and Section 5.4 maps OWASP Top 10 risk
   classes, which is the project's stated scope.
9. Vendor-quantified claims quoted from the Semgrep README (percentages for
   false-positive reduction, Assistant agreement rates, counts of Pro rules
   and registry rules) are reproduced as what the repository states, not as
   independently verified measurements.
10. The Gitleaks maintenance status (feature-complete, security-patches-only,
    author focus shifting to a separate project) is a README statement at
    fetch time; the project's actual trajectory may change.
11. CI example blocks in Section 12.3 are structural illustrations; action
    versions and runner images were not tested, and each action's upstream
    documentation should be checked before adoption.
12. Licenses were taken from README badges and license sections at fetch
    time (ASVS/Top10/CheatSheetSeries CC BY-SA 4.0; NodeGoat Apache-2.0;
    Juice Shop MIT; Semgrep LGPL-2.1; Trivy Apache-2.0; TruffleHog AGPL-3.0;
    Gitleaks license file referenced but not fetched). For legal decisions,
    read the actual LICENSE files at the pinned commit.
13. The `OWASP/juice-shop` to `juice-shop/juice-shop` canonicalization was
    observed through fetch behavior (404 on OWASP raw paths, 200 on the
    juice-shop org path) and the canonical README's self-identification; the
    redirect was not separately verified through the GitHub UI.
14. Nothing in this file verifies the security posture of the Collestro
    deliverables themselves; it documents sources, tools, and workflows.
    Gate conclusions require the evidence bundles described in Section 12.4.

## Appendix A. Refresh procedure for this file

`[G]` This file decays as the upstream projects move. The following
procedure reproduces it. Budget: one working session; no special access
required.

A.1 Re-fetch the assigned repositories:

1. For each repository, try the raw README on `main`, then `master`:
   - https://raw.githubusercontent.com/<owner>/<repo>/main/README.md
   - https://raw.githubusercontent.com/<owner>/<repo>/master/README.md
2. Record which branch succeeded and the byte/line count. A repo where both
   attempts fail is marked `unavailable`: keep its row in Section 13, delete
   its content section, and write nothing about it from memory.
3. If an OWASP path 404s on both branches, check whether the project moved
   organizations (the juice-shop case in Section 13); use the canonical
   repository and note the move in the status table.

A.2 Re-fetch the supplementary artifacts:

1. ASVS CSV from the current stable version tag
   (pattern: raw.githubusercontent.com/OWASP/ASVS at tag
   `v<version>`/`<version-folder>`/docs_en/...csv). Re-parse chapter and
   section names; update Section 3.2 and the citation example in 3.5 if the
   version changed.
2. OWASP Top 10 page for the current edition (the repo README links it).
   Update Section 4.2 and the 2021-vs-2025 table in 4.3 if a new edition
   landed.
3. Cheat sheet index from cheatsheetseries.owasp.org. Re-count the sheet
   titles; update Section 2.2 and the count statement in its preamble.

A.3 Verify claims that carry the fetch-time qualifier:

- Section 3.1 (latest stable ASVS version and next target).
- Section 4.1 (which Top 10 edition is released/superseded).
- Section 9.1 (Gitleaks maintenance status).
- Section 13 (all rows).

A.4 Re-check tool flag examples:

- Run each tool's `--help` in a scratch container for the version the
  toolkit pins; correct any drift in Sections 7.4, 8.2, 9.2, 10.2, and 11.3.
- The `[R]`-marked commands quoted from READMEs stay as quoted (they are
  historical quotes), but the `[G]` command card in Section 12.5 must match
  the pinned versions.

A.5 Consistency pass before finishing:

1. Status legend in 1.1 still matches Section 13.
2. Every `[R]`/`[D]` claim still traces to a fetched artifact.
3. No emoji, ASCII-safe, balanced code fences (count them).
4. Anchored TOC links still resolve to the section headings.
5. Line count remains within the 2400-2800 target; trim or expand the
   appendix rather than cutting tool facts.

A.6 Change log discipline:

- Add one line at the top of this appendix per refresh:
  "Refreshed <date>: branch notes changed for <repos>, ASVS version moved
  to <x>, Top 10 edition moved to <y>." Do not rewrite history silently.

## Appendix B. Glossary of terms used in this file

`[G]` Definitions as used by Collestro (general engineering usage; not
quoted from any repository):

- ASVS (Application Security Verification Standard): OWASP's catalog of
  verifiable application security requirements, organized in
  chapters/sections/requirements with three levels.
- BLOCK / WARN: the gate's two operative severities. BLOCK stops the
  release until fixed or explicitly accepted by the named approver; WARN
  requires a fix plan or justification in the report.
- Baseline (gitleaks sense): an archived report of known findings; later
  scans report only findings not present in the baseline. Baselines are
  accepted-risk inventories, not fixes.
- Call analysis / reachability: analysis that determines whether the
  vulnerable function of a dependency is actually invoked by the project;
  the difference between "present" and "actionable" dependency findings.
- Cheat sheet: a short OWASP guidance document defining prevention patterns
  for one risk class; the working unit of the CheatSheetSeries project.
- CTF (capture the flag): challenge-scored security exercise format; Juice
  Shop supports it natively.
- CVE: common vulnerabilities and exposures identifier for a known
  vulnerability; the unit Trivy and OSV databases report on.
- Dataflow/taint analysis: tracking untrusted data from sources to sinks;
  Semgrep implements a taint rule mode (CE scope: within a file/function).
- Default branch: the branch GitHub serves by default; raw README fetches
  try `main` then `master` (see Section 13 for what each repo used).
- Evidence bundle: the archived, named set of tool outputs and worksheets
  that backs a gate report (Section 12.4).
- Finding: a triaged tool output row (or manual review result) recorded in
  a gate report with severity and evidence pointer.
- Flagship (OWASP): OWASP's project classification for its most mature,
  strategically important projects; CheatSheetSeries and Juice Shop carry
  it in their READMEs.
- Gate item (S1-S7): the seven Collestro Security Gate scopes defined in
  Section 1.3.
- IaC (infrastructure as code): machine-readable infrastructure definitions
  (Dockerfile, Terraform, Kubernetes manifests) that Trivy's misconfig
  scanner can audit.
- Lockfile: the package manager's resolved-dependency record (for example
  package-lock.json, go.mod/go.sum entries, Cargo.lock); the primary input
  for dependency scanners.
- OSV: the open vulnerability schema and database (osv.dev) that
  OSV-Scanner queries; advisories carry machine-readable affected-version
  ranges.
- Rule (Semgrep): a YAML-declared pattern/taint rule with id, severity,
  message, and matching logic; deployed via local files or the registry.
- Rule (Gitleaks): a TOML-declared regex detector with optional entropy,
  path, keyword, and allowlist configuration.
- SARIF: the static analysis results interchange format; the machine-
  readable output several of these tools emit, understood natively by
  GitHub code scanning.
- SAST: static application security testing; source-level scanning, the
  Semgrep role in the toolkit.
- SCA: software composition analysis; dependency-level scanning, the
  OSV-Scanner role (with Trivy overlap).
- SBOM: software bill of materials; the generated dependency inventory of a
  shipped artifact (Trivy can emit one).
- Secret (TruffleHog definition, paraphrased): a credential a machine uses
  to authenticate to another machine - API keys, database passwords,
  private keys.
- Statuses for secrets: verified (tested live and working), unverified
  (detected, validity unknown), unknown (verification could not run).
- Threat model: the S6 artifact identifying trust boundaries, threats, and
  controls; see `references/threat-model.md` in this skill.
- Training app: a deliberately vulnerable application (NodeGoat, Juice
  Shop) used for practice and tool calibration, never deployed publicly.
- Trust boundary: a border where data crosses between components with
  different privilege (browser to API, API to database, storage to
  browser); the unit of threat modeling.
- Verification worksheet: the per-sheet or per-requirement checklist with
  PASS/FAIL/N-A statuses and evidence pointers (Sections 2.5, 3.6).

End of file.

## Appendix C. Gate-day one-page checklist

`[G]` A condensed, printable sequence for the reviewer running the release
gate end to end. Each line names the action, the tool or artifact, and the
gate item it feeds. Print or paste into the gate ticket; mark each row
DONE / BLOCKED / N-A with initials.

Preconditions (before any tool run):

1. Record deliverable identity: commit SHA, image digest, release tag.
   (feeds: all items)
2. Confirm the working copy is clean and the full history is present
   (secrets scans need it). (feeds: S3)
3. Confirm tool versions and vulnerability DB timestamps; write them into
   meta.txt. (feeds: evidence bundle)

S1 untrusted input handling:

4. Run the full Semgrep scan with the standard ruleset; triage ERROR rows.
5. Manually trace data flows the scanner cannot see cross-file: every place
   user input reaches a query, a shell, a template, or a redirect.
6. Confirm sanitizer allowlist coverage for any rendered rich content.
7. Fill the injection-family cheat sheet worksheet rows; note N-A reasons.

S2 dependencies and third-party code:

8. Run OSV-Scanner source scan; classify reachable vs present-only findings.
9. Run Trivy fs scan as a cross-check; reconcile count differences in notes.
10. Verify lockfiles are committed and consistent with manifests.
11. Verify SRI/pinning on any third-party script referenced by frontend code.

S3 secrets, crypto, storage:

12. Run Gitleaks full-history scan (redacted output archived).
13. Run TruffleHog with verification; start same-day rotation for anything
    verified.
14. Review key management: where keys live, rotation age, randomness of
    generation.
15. Confirm storage objects default to private; signed URLs where public
    access is required.

S4 authentication and authorization:

16. Sample ASVS V6/V7/V8 requirements at the chosen level; record PASS/FAIL.
17. Test one IDOR-style check per major object type (two-tenant or
    two-user repro).
18. Verify session invalidation on logout and privilege change.
19. Fill the authorization cheat sheet worksheet rows.

S5 configuration and transport hardening:

20. Run Trivy misconfig scanner over IaC; triage ERROR-level checks.
21. Verify security headers and HSTS in the deployed configuration, not
    just the repo defaults.
22. Diff dev/staging/prod configuration; list intentional deltas.
23. Confirm cookie flags on every session-bearing cookie.

S6 secure design:

24. Confirm the threat model exists for the deliverable's current shape and
    that each boundary still has its named controls.
25. Walk the six STRIDE questions per boundary (see
    references/threat-model.md); attach notes.

S7 logging, error handling, resilience:

26. Verify audit logging covers auth events, privilege changes, and
    admin actions; confirm no secrets in logs (cross-check gitleaks
    findings in log-config code).
27. Trigger one representative error path; confirm the response is generic
    and details went to server logs only.
28. Confirm rate limits on expensive endpoints (auth, search, exports).

Evidence closure:

29. Assemble the evidence bundle per Section 12.4 layout.
30. Compose per-item rollups; raise findings with severity and Top 10 / ASVS
    citations.
31. Second-reader pass: one other reviewer re-reads every BLOCK finding and
    the N-A justifications.
32. Sign-off line recorded with date, level (ASVS L1/L2/L3), and the tool
    version list.

`[G]` If any BLOCK row cannot close before the deadline, the gate outcome is
"BLOCKED" and the delivery decision moves to the named approver; the report
still ships, with the open rows and their expiry dates listed.

End of appendices.
