# OWASP Top 10, ASVS, and Threat Modeling — Field Reference

Part of `collestro-secure`. Maps the Security Gate (S1–S8) to recognised frameworks.

**Version note.** The Top 10 list below is the **2021** edition, written from training knowledge. The OWASP/Top10 and OWASP/ASVS repositories were **not fetched** in this pass (see `SOURCES.md`). Before citing category numbers in a deliverable, confirm the current edition at the OWASP project pages; newer editions may renumber or rename categories. ASVS version numbering and chapter lists likewise need verification against the current release.

## Table of contents

1. [OWASP Top 10 (2021) mapped to the gate](#owasp-top-10-2021-mapped-to-the-gate)
2. [Per-category practice](#per-category-practice)
3. [ASVS: how to use it](#asvs-how-to-use-it)
4. [Threat modeling with STRIDE](#threat-modeling-with-stride)
5. [Worked threat model: password reset](#worked-threat-model-password-reset)
6. [Evidence rules](#evidence-rules)
7. [Checklist](#checklist)

## OWASP Top 10 (2021) mapped to the gate

| ID | Category | Gate items |
|---|---|---|
| A01 | Broken Access Control | S4 (server-side authorization), S7 |
| A02 | Cryptographic Failures | S3, S5 (TLS, HSTS, cookie flags) |
| A03 | Injection (includes XSS) | S1 |
| A04 | Insecure Design | Threat model (below), S6 |
| A05 | Security Misconfiguration | S5 |
| A06 | Vulnerable and Outdated Components | S2 (dependencies) |
| A07 | Identification and Authentication Failures | S4 |
| A08 | Software and Data Integrity Failures | S2 (SRI, pinned versions) |
| A09 | Security Logging and Monitoring Failures | S7, `collestro-ship` monitoring |
| A10 | Server-Side Request Forgery | S1 (URL validation), server design |

## Per-category practice

### A01 Broken Access Control
- Enforce authorization on every request on the server, by default deny.
- Check object-level access (does *this* user own *this* record?), not just the route. Insecure direct object references are the common failure.
- Do not rely on hidden buttons or client-side checks.
- Test by replaying requests as a lower-privileged user and as another tenant.

### A02 Cryptographic Failures
- TLS everywhere; HSTS for production sites.
- Do not invent cryptography; use vetted libraries and current algorithms; hash passwords with a slow, salted algorithm (Argon2id, scrypt, or bcrypt).
- Keep secrets out of source and client bundles; rotate on exposure.

### A03 Injection
- Parameterise queries; never concatenate user data into SQL, shell, LDAP, or template strings.
- Output-encode for the context (HTML, attribute, URL, JS). Use `textContent` instead of `innerHTML`; if HTML must be rendered, sanitise with a vetted library.
- Content-Security-Policy as defence in depth, not a substitute.

### A04 Insecure Design
- Missing controls cannot be patched in by code review. Model threats early; define abuse cases ("a user enumerates other users' invoices").
- Limit resource use per user and per tenant.

### A05 Security Misconfiguration
- Remove default accounts, verbose error pages, and unused features.
- Set security headers (see S5); keep environments consistent; scan configuration in CI.

### A06 Vulnerable and Outdated Components
- Maintain a dependency inventory; use lockfiles; scan with a software-composition tool (for example OSV-Scanner or Trivy) in CI; update on a schedule.
- Prefer fewer dependencies. Remove the abandoned ones.

### A07 Identification and Authentication Failures
- Support strong passwords and password managers; allow paste; offer multi-factor authentication.
- Rate-limit and monitor login; use neutral error messages; rotate session identifiers on login; invalidate sessions on logout and password change.

### A08 Software and Data Integrity Failures
- Pin third-party scripts, use Subresource Integrity, verify artifacts and signatures in CI/CD, avoid insecure deserialisation, protect the pipeline.

### A09 Security Logging and Monitoring Failures
- Log authentication events, access-control failures, and input-validation failures with a correlation ID, without secrets or personal data.
- Alert on anomalies; test that alerts fire.

### A10 SSRF
- When the server fetches a user-supplied URL, validate against an allow-list, resolve and re-check IPs (block internal ranges and metadata endpoints), and disable redirects to untrusted hosts.

## ASVS: how to use it

The OWASP Application Security Verification Standard (ASVS) is a list of testable requirements grouped by area (architecture, authentication, session management, access control, validation, cryptography, error handling and logging, data protection, communications, malicious code, business logic, files, API, configuration) and by verification level:

| Level | Intended for |
|---|---|
| 1 | All applications; can be tested largely from outside |
| 2 | Applications handling sensitive data; most business apps |
| 3 | High-value, high-assurance systems |

Practice:
1. Choose a level with the stakeholder, based on data sensitivity.
2. Turn the relevant requirements into acceptance criteria and tests.
3. Record the status per requirement: met, not met (with reason), not applicable.
4. Do not claim "ASVS compliant" without stating level, version, and scope.

## Threat modeling with STRIDE

Four questions (Shostack): What are we working on? What can go wrong? What are we going to do about it? Did we do a good job?

| Letter | Threat | Property violated | Typical mitigations |
|---|---|---|---|
| S | Spoofing | Authentication | Strong auth, signed tokens, mutual TLS |
| T | Tampering | Integrity | Signatures, authorisation, input validation |
| R | Repudiation | Non-repudiation | Audit logs, immutable records |
| I | Information disclosure | Confidentiality | Encryption, access control, error hygiene |
| D | Denial of service | Availability | Rate limits, quotas, timeouts, autoscaling |
| E | Elevation of privilege | Authorization | Least privilege, server-side checks |

Procedure:
1. Draw a data-flow diagram: external entities, processes, data stores, flows, trust boundaries.
2. For each element and boundary crossing, ask the STRIDE questions.
3. Record threats with likelihood, impact, and mitigation owner.
4. Choose mitigations; record accepted risks explicitly.
5. Turn mitigations into tests or checks.

## Worked threat model: password reset

**Flow.** User submits email → server sends a link with a token → user opens the link and sets a new password.

| Threat | STRIDE | Mitigation |
|---|---|---|
| Attacker learns which emails have accounts via different responses | I | Same response and similar timing for known and unknown emails |
| Token guessed or reused | S | 128-bit random token, single use, short expiry, stored hashed |
| Token leaked via Referer or logs | I | `Referrer-Policy: no-referrer` on the reset page; do not log URLs with tokens |
| Account takeover through stale sessions | E | Invalidate sessions and other reset tokens after a successful reset |
| Mass resets flood a victim's inbox | D | Rate limits per account, IP, and device |
| Reset email link points to attacker host via Host-header injection | T | Build the link from configuration, not the request |
| No record of who reset what | R | Audit log entry, notification to the account's email |

## Evidence rules

- "Sanitised" requires naming the library and the call site.
- "Authorised" requires naming the server-side check and the test.
- A finding without a reproduction or code reference is a NOTE, not a BLOCK.
- State what the server must still enforce when the deliverable is front-end only.

## Checklist

- [ ] The surface and trust boundaries were mapped.
- [ ] STRIDE was applied to each boundary.
- [ ] Access control is server-side with object-level checks.
- [ ] Injection and output-encoding paths were reviewed.
- [ ] Dependencies are inventoried and scanned.
- [ ] Logging excludes secrets; alerts exist for auth and access failures.
- [ ] Framework version (Top 10 edition, ASVS version and level) is stated if cited.
