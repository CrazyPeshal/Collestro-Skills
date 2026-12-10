---
name: collestro-secure
description: Use before handing over any code, interface, or release, and whenever the task involves a security review, threat model, hardening, authentication, forms, user input, third-party scripts, secrets, or privacy. Runs a severity-ranked Security Gate (BLOCK, WARN, NOTE) and appends a short security report to the delivery.
---

# Collestro Secure

Security is a gate, not a lecture. This skill makes the minimum bar explicit, checks it with evidence, and states what the server, the infrastructure, or the user must still do. Nothing is delivered until each applicable line has evidence or a stated exception.

**Author:** @CrazyPeshal

## When to activate

- Always, as the last step before handing over UI, front-end, or API code (Gate 5).
- A security review, threat model, or hardening request.
- Anything touching authentication, payments, uploads, user-generated content, or personal data.
- Adding a third-party script, embed, or dependency.

Do not activate to block a one-line typo fix with no data or input surface.

## Workflow

1. **Map the surface.** List inputs, outputs, trust boundaries, secrets, third parties, and who can do what.
2. **Threaten it.** For each boundary ask: spoofing, tampering, repudiation, information disclosure, denial of service, elevation of privilege.
3. **Run the gate** below. Mark each item pass, fail, or not applicable.
4. **Fix BLOCK items.** Fix WARN items or disclose them. Record NOTE items.
5. **Append the security report** (S8) to the delivery.

## Standards

- **Assume hostile input.** Validate on the server; client checks are UX only.
- **Authorize server-side.** Hiding a button is not access control.
- **No secrets on the client, in source, or in logs.**
- **Least privilege** for scripts, frames, cookies, tokens, and permissions.
- **Fail closed and legibly.** Errors say what to do next without leaking internals.
- **Evidence over assertion.** "Sanitized" needs the library and the call site.
- **Disclose exceptions.** A known gap stated at the top is acceptable; a silent gap is not.

## Implementation guidance

## The Security Gate (run before every handover)

Nothing is delivered until each applicable line has evidence or a stated exception. Severity: BLOCK (must fix), WARN (fix or disclose), NOTE (record).

### S1. Output and injection safety (BLOCK)

```
[ ] No innerHTML / outerHTML / insertAdjacentHTML / document.write / dangerouslySetInnerHTML
    with untrusted data. Use textContent, or sanitize with a vetted library (DOMPurify)
[ ] No eval, new Function, string-based setTimeout, or inline event-handler attributes built from data
[ ] Untrusted URLs are validated: allow only http, https, mailto, tel. Reject javascript: and data: in href/src
[ ] User-supplied CSS or style strings are never injected
[ ] JSON embedded in HTML is escaped; no template-string HTML from user input
```

### S2. Links, embeds and third parties (BLOCK/WARN)

```
[ ] target="_blank" links include rel="noopener noreferrer"
[ ] Third-party scripts: pinned version, SRI hash + crossorigin where supported, minimal count
[ ] iframes use sandbox with the narrowest permissions; allow attribute is explicit
[ ] No analytics, fonts, or widgets loaded without need; each remote request is justified
[ ] Dependencies: no abandoned or unpinned packages; note known-vulnerable versions if seen
```

### S3. Secrets and data (BLOCK)

```
[ ] No API keys, tokens, passwords, private URLs or PII in source, comments, logs, or sample data
[ ] No secrets in client-side code; anything secret lives behind a server
[ ] Sample data is synthetic; no real people's names, emails or phone numbers
[ ] Sensitive values are never written to console, URLs, or analytics events
[ ] Artifact context: no localStorage / sessionStorage / cookies; in-memory state only
```

### S4. Forms and auth surfaces (BLOCK/WARN)

```
[ ] Client validation is UX only; the spec states that the server must re-validate and authorize
[ ] Password fields: type=password, autocomplete=current-password / new-password, paste allowed, show/hide toggle
[ ] One-time codes: autocomplete=one-time-code, inputmode=numeric
[ ] Error messages do not reveal whether an account or email exists
[ ] State-changing actions specify CSRF protection and method (POST/PUT/DELETE, never GET)
[ ] Double-submit prevented; idempotency noted for payments and destructive actions
[ ] Payment fields use the provider's hosted fields; never handle raw card data in custom inputs
[ ] File upload UI states type and size limits and notes server-side verification
```

### S5. Browser hardening (WARN, BLOCK for production deliverables)

When the output is a deployable site (not a sandboxed artifact), include or document:

```
Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self';
  img-src 'self' data:; frame-ancestors 'none'; base-uri 'self'; form-action 'self'
Referrer-Policy: strict-origin-when-cross-origin
X-Content-Type-Options: nosniff
Permissions-Policy: camera=(), microphone=(), geolocation=()
Strict-Transport-Security: max-age=63072000; includeSubDomains
Cookies: Secure; HttpOnly; SameSite=Lax (or Strict)
```

Note any place the design requires loosening these, and why.

### S6. Privacy and trust (WARN)

```
[ ] Collect the minimum; label why each field is needed
[ ] Consent is explicit and reversible; no pre-checked marketing boxes; no dark patterns
[ ] Destructive and irreversible actions say so in plain words and offer undo or export first
[ ] Cookie and tracking notices are honest and equal-weight (Accept and Reject look equivalent)
[ ] Children, health, and financial contexts get stricter defaults
```

### S7. Abuse and resilience (NOTE/WARN)

```
[ ] UI handles rate-limit, 401, 403, 404, 429, 5xx and network failure with a specific message and a next step
[ ] Long, hostile and unicode input (RTL, emoji, 10k characters) cannot break layout or execute
[ ] Clickjacking prevented (frame-ancestors) for anything with sensitive actions
[ ] Timers, listeners and observers are cleaned up on unmount
```

### S8. Security report (always append, 3 lines max)

```
SECURITY: passed C1-C4 | exceptions: <none or list> | server must still: <validate, authorize, rate-limit>
```

If a BLOCK item cannot be satisfied, do not ship it silently: fix it, or deliver with the exception stated at the top of the reply.

---

## Anti-patterns

| Anti-pattern | Why it fails | Correction |
|---|---|---|
| Client-side validation only | Attackers skip the UI. | Re-validate and authorize on the server. |
| `innerHTML` with data | Script injection. | Use `textContent` or a vetted sanitizer. |
| Secrets in the front end | Anyone can read the bundle. | Keep secrets behind a server. |
| Unpinned third-party scripts | Supply-chain compromise. | Pin versions and use SRI. |
| "Account not found" messages | Account enumeration. | Use one neutral message. |
| Security as a final lecture | Ignored. | Short report, fixed BLOCK items. |

## Quality checks

- [ ] The attack surface and trust boundaries were mapped.
- [ ] S1 to S4 pass, or exceptions are stated.
- [ ] S5 headers are included or documented for deployable output.
- [ ] Privacy and abuse paths (S6, S7) were considered.
- [ ] The security report is appended.
- [ ] What the server must still enforce is stated.

## References

- `collestro-review.md` - security pass in code review.
- `collestro-ship.md` - release readiness and incident response.
- `collestro-design.md` - interface craft.
- [collestro-secure/references/owasp-asvs-threat-modeling.md](references/owasp-asvs-threat-modeling.md) - OWASP Top 10 (2021) mapped to the gate, ASVS usage, STRIDE worked example.

## Knowledge base

Deep reference files merged from the Product Operating Manual and uploaded guides:

- [20 Advanced Exploit Checks](checklists/20-advanced-exploit-checks.md)
- [Security Production Controls Part 01](checklists/security-production-controls-part-01.md)
- [Security Production Controls Part 02](checklists/security-production-controls-part-02.md)
- [Security Production Controls Part 03](checklists/security-production-controls-part-03.md)
- [Application Security And Anti Re](references/application-security-and-anti-re.md)
- [Security Skills](rules/security-skills.md)
- [6 Layer Security Playbook](workflows/6-layer-security-playbook.md)

## Expansion library

Deep reference files added in the v2.1.0 knowledge-base expansion pass. Loaded only when the task needs them; the entry point above stays lean.

### Laws (laws/)

Laws and principles: statement, origin, application, examples, anti-examples, edge cases, conflicts.

- [Security laws](laws/security-laws.md)

### Rules (rules/)

Numbered rule catalogs (MUST / SHOULD / MUST NOT) with rationale and verification.

- [Security rule catalog](rules/security-rule-catalog.md)

### Workflows (workflows/)

Step-by-step workflows with decision trees and exit criteria.


### Examples (examples/)

Annotated good/bad examples, case libraries, and worked scenarios.

- [Vulnerability case library](examples/vulnerability-case-library.md)

### Checklists (checklists/)

Printable gate checklists with pass/fail/N-A marking and evidence hints.

- [Security gate expanded](checklists/security-gate-expanded.md)

### References (references/)

Depth references for specific topics.

- [Cryptography and auth depth](references/cryptography-and-auth-depth.md)
- [Frontend checklist](references/frontend-checklist.md)
- [Owasp asvs threat modeling](references/owasp-asvs-threat-modeling.md)
- [Threat model](references/threat-model.md)

### FAQ (faq/)

Frequently asked questions and troubleshooting entries.

- [Security faq](faq/security-faq.md)

### Sources (sources/)

Per-repository source notes (fetched from the linked repos).

- [Security tooling repos](sources/security-tooling-repos.md)
