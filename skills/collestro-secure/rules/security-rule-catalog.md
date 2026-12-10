# Security Rule Catalog - R-SEC-01 to R-SEC-60

Part of `collestro-secure` (rules/). This catalog is the checkable layer of the skill: sixty numbered rules, each with a severity, a rationale, a verification method, a good and a bad snippet, and one edge case. The Security Gate (S1-S8) in `collestro-secure.md` tells you when to run them; the law file (`laws/security-laws.md`) tells you why they exist. This file tells you exactly what must be true and how to prove it.

Rules are written to be cited. A delivery review can say "S4 fails: R-SEC-29 (state change via GET)", and the fix, the verification, and the reason are one link away. Nothing here is advisory prose; every rule is something a reviewer can check with evidence.

## Table of contents

- [1. How to use this catalog](#1-how-to-use-this-catalog)
- [2. Severity legend](#2-severity-legend)
- [3. Surface mapping (R-SEC-01 to R-SEC-06)](#3-surface-mapping-r-sec-01-to-r-sec-06)
  - [R-SEC-01. Inventory every entry point before enforcing anything](#r-sec-01-inventory-every-entry-point-before-enforcing-anything)
  - [R-SEC-02. Classify every input by trust and provenance](#r-sec-02-classify-every-input-by-trust-and-provenance)
  - [R-SEC-03. Mark every trust boundary with the control that guards it](#r-sec-03-mark-every-trust-boundary-with-the-control-that-guards-it)
  - [R-SEC-04. Map secrets and credentials to their storage](#r-sec-04-map-secrets-and-credentials-to-their-storage)
  - [R-SEC-05. Inventory third-party code and network calls per page](#r-sec-05-inventory-third-party-code-and-network-calls-per-page)
  - [R-SEC-06. Define the actor-action matrix before writing routes](#r-sec-06-define-the-actor-action-matrix-before-writing-routes)
- [4. Output and injection (R-SEC-07 to R-SEC-14)](#4-output-and-injection-r-sec-07-to-r-sec-14)
  - [R-SEC-07. Insert text by default; render HTML only through a vetted sanitizer](#r-sec-07-insert-text-by-default-render-html-only-through-a-vetted-sanitizer)
  - [R-SEC-08. Encode output for the exact context it lands in](#r-sec-08-encode-output-for-the-exact-context-it-lands-in)
  - [R-SEC-09. Allow only safe URL schemes in href, src, and redirects](#r-sec-09-allow-only-safe-url-schemes-in-href-src-and-redirects)
  - [R-SEC-10. Never build executable code from strings](#r-sec-10-never-build-executable-code-from-strings)
  - [R-SEC-11. Parameterize every query; concatenate nothing](#r-sec-11-parameterize-every-query-concatenate-nothing)
  - [R-SEC-12. Escape or isolate JSON embedded in HTML script blocks](#r-sec-12-escape-or-isolate-json-embedded-in-html-script-blocks)
  - [R-SEC-13. Sanitize at render time, not only at store time](#r-sec-13-sanitize-at-render-time-not-only-at-store-time)
  - [R-SEC-14. Treat user-controlled CSS, SVG, and markdown as markup-class hazards](#r-sec-14-treat-user-controlled-css-svg-and-markdown-as-markup-class-hazards)
- [5. Authentication and session (R-SEC-15 to R-SEC-22)](#5-authentication-and-session-r-sec-15-to-r-sec-22)
  - [R-SEC-15. Use one neutral failure message for credential errors](#r-sec-15-use-one-neutral-failure-message-for-credential-errors)
  - [R-SEC-16. Rate-limit and lock out authentication endpoints per identity](#r-sec-16-rate-limit-and-lock-out-authentication-endpoints-per-identity)
  - [R-SEC-17. Rotate session identifiers and invalidate on security events](#r-sec-17-rotate-session-identifiers-and-invalidate-on-security-events)
  - [R-SEC-18. Set Secure, HttpOnly, and SameSite on every cookie](#r-sec-18-set-secure-httponly-and-samesite-on-every-cookie)
  - [R-SEC-19. Validate tokens strictly: algorithm, audience, issuer, expiry](#r-sec-19-validate-tokens-strictly-algorithm-audience-issuer-expiry)
  - [R-SEC-20. Compare secrets in constant time](#r-sec-20-compare-secrets-in-constant-time)
  - [R-SEC-21. Generate every token, code, and identifier with a CSPRNG](#r-sec-21-generate-every-token-code-and-identifier-with-a-csprng)
  - [R-SEC-22. Require step-up for sensitive actions, not just strong login](#r-sec-22-require-step-up-for-sensitive-actions-not-just-strong-login)
- [6. Forms and inputs (R-SEC-23 to R-SEC-30)](#6-forms-and-inputs-r-sec-23-to-r-sec-30)
  - [R-SEC-23. Re-validate and authorize on the server; client checks are UX](#r-sec-23-re-validate-and-authorize-on-the-server-client-checks-are-ux)
  - [R-SEC-24. Validate with a strict schema: types, ranges, formats, unknown fields](#r-sec-24-validate-with-a-strict-schema-types-ranges-formats-unknown-fields)
  - [R-SEC-25. Normalize before comparing or storing](#r-sec-25-normalize-before-comparing-or-storing)
  - [R-SEC-26. Enforce length and size limits before the database does](#r-sec-26-enforce-length-and-size-limits-before-the-database-does)
  - [R-SEC-27. Build credential fields for humans and password managers](#r-sec-27-build-credential-fields-for-humans-and-password-managers)
  - [R-SEC-28. Keep one-time code flows single-use, throttled, and honest](#r-sec-28-keep-one-time-code-flows-single-use-throttled-and-honest)
  - [R-SEC-29. State changes use safe methods with CSRF protection, never GET](#r-sec-29-state-changes-use-safe-methods-with-csrf-protection-never-get)
  - [R-SEC-30. Make payments and destructive actions idempotent and double-submit safe](#r-sec-30-make-payments-and-destructive-actions-idempotent-and-double-submit-safe)
- [7. Secrets and data (R-SEC-31 to R-SEC-36)](#7-secrets-and-data-r-sec-31-to-r-sec-36)
  - [R-SEC-31. Secrets load from a secret manager at runtime, never from source or bundles](#r-sec-31-secrets-load-from-a-secret-manager-at-runtime-never-from-source-or-bundles)
  - [R-SEC-32. Rotate secrets on a schedule and immediately on suspicion](#r-sec-32-rotate-secrets-on-a-schedule-and-immediately-on-suspicion)
  - [R-SEC-33. Hash passwords with a modern memory-hard KDF](#r-sec-33-hash-passwords-with-a-modern-memory-hard-kdf)
  - [R-SEC-34. Encrypt sensitive data at rest with keys stored apart from the data](#r-sec-34-encrypt-sensitive-data-at-rest-with-keys-stored-apart-from-the-data)
  - [R-SEC-35. Storage defaults to private; public access is signed and expiring](#r-sec-35-storage-defaults-to-private-public-access-is-signed-and-expiring)
  - [R-SEC-36. Deletion reaches every copy: caches, exports, indexes, and backups on schedule](#r-sec-36-deletion-reaches-every-copy-caches-exports-indexes-and-backups-on-schedule)
- [8. Third-party and supply chain (R-SEC-37 to R-SEC-42)](#8-third-party-and-supply-chain-r-sec-37-to-r-sec-42)
  - [R-SEC-37. Pin dependencies with committed lockfiles and reproducible builds](#r-sec-37-pin-dependencies-with-committed-lockfiles-and-reproducible-builds)
  - [R-SEC-38. Load third-party scripts with SRI and allowlisted origins](#r-sec-38-load-third-party-scripts-with-sri-and-allowlisted-origins)
  - [R-SEC-39. Vet new dependencies before adoption and record the decision](#r-sec-39-vet-new-dependencies-before-adoption-and-record-the-decision)
  - [R-SEC-40. Scope embedded frames, widgets, and SDKs with allowlists and sandboxing](#r-sec-40-scope-embedded-frames-widgets-and-sdks-with-allowlists-and-sandboxing)
  - [R-SEC-41. Scan dependencies in CI and remediate inside a written SLA](#r-sec-41-scan-dependencies-in-ci-and-remediate-inside-a-written-sla)
  - [R-SEC-42. Authenticate and verify every webhook and vendor callback](#r-sec-42-authenticate-and-verify-every-webhook-and-vendor-callback)
- [9. Headers and transport (R-SEC-43 to R-SEC-48)](#9-headers-and-transport-r-sec-43-to-r-sec-48)
  - [R-SEC-43. Serve HTTPS everywhere and enforce HSTS](#r-sec-43-serve-https-everywhere-and-enforce-hsts)
  - [R-SEC-44. Ship a strict CSP with nonces and no unsafe-inline scripts](#r-sec-44-ship-a-strict-csp-with-nonces-and-no-unsafe-inline-scripts)
  - [R-SEC-45. Send the full security header baseline on every response](#r-sec-45-send-the-full-security-header-baseline-on-every-response)
  - [R-SEC-46. Configure CORS as a server-side allowlist; narrow when credentials flow](#r-sec-46-configure-cors-as-a-server-side-allowlist-narrow-when-credentials-flow)
  - [R-SEC-47. Keep production configuration hardened and debug surfaces off](#r-sec-47-keep-production-configuration-hardened-and-debug-surfaces-off)
  - [R-SEC-48. Mark sensitive responses no-store; keep caches honest](#r-sec-48-mark-sensitive-responses-no-store-keep-caches-honest)
- [10. Privacy (R-SEC-49 to R-SEC-54)](#10-privacy-r-sec-49-to-r-sec-54)
  - [R-SEC-49. Collect the minimum personal data; every field justifies itself](#r-sec-49-collect-the-minimum-personal-data-every-field-justifies-itself)
  - [R-SEC-50. Enforce consent in code, not only in a banner](#r-sec-50-enforce-consent-in-code-not-only-in-a-banner)
  - [R-SEC-51. Provide working export and erasure paths for personal data](#r-sec-51-provide-working-export-and-erasure-paths-for-personal-data)
  - [R-SEC-52. Document every vendor data flow before the data flows](#r-sec-52-document-every-vendor-data-flow-before-the-data-flows)
  - [R-SEC-53. Keep personal data out of URLs, referrers, and client storage](#r-sec-53-keep-personal-data-out-of-urls-referrers-and-client-storage)
  - [R-SEC-54. Pseudonymize telemetry and bound its retention](#r-sec-54-pseudonymize-telemetry-and-bound-its-retention)
- [11. Abuse resilience and operations (R-SEC-55 to R-SEC-60)](#11-abuse-resilience-and-operations-r-sec-55-to-r-sec-60)
  - [R-SEC-55. Rate-limit every expensive or sensitive endpoint by default](#r-sec-55-rate-limit-every-expensive-or-sensitive-endpoint-by-default)
  - [R-SEC-56. Log security events for audit; alert on signals, not noise](#r-sec-56-log-security-events-for-audit-alert-on-signals-not-noise)
  - [R-SEC-57. Fail closed when dependencies fail; degrade, never open](#r-sec-57-fail-closed-when-dependencies-fail-degrade-never-open)
  - [R-SEC-58. Write incident runbooks for the failure modes you can name](#r-sec-58-write-incident-runbooks-for-the-failure-modes-you-can-name)
  - [R-SEC-59. Bound request size, pagination depth, and query cost](#r-sec-59-bound-request-size-pagination-depth-and-query-cost)
  - [R-SEC-60. Put security maintenance on a calendar with owners](#r-sec-60-put-security-maintenance-on-a-calendar-with-owners)
- [12. Tying the catalog to the Security Gate (S1-S7)](#12-tying-the-catalog-to-the-security-gate-s1-s7)
  - [12.1 The mapping table](#121-the-mapping-table)
  - [12.2 How a gate run consumes the catalog](#122-how-a-gate-run-consumes-the-catalog)
  - [12.3 Worked gate run 1: checkout with payments](#123-worked-gate-run-1-checkout-with-payments)
  - [12.4 Worked gate run 2: admin analytics export](#124-worked-gate-run-2-admin-analytics-export)
  - [12.5 Worked gate run 3: marketing landing page with A/B tests](#125-worked-gate-run-3-marketing-landing-page-with-ab-tests)
  - [12.6 What the three runs have in common](#126-what-the-three-runs-have-in-common)
  - [12.7 Cadence: the catalog between gate runs](#127-cadence-the-catalog-between-gate-runs)
  - [12.8 The reviewer's quick reference](#128-the-reviewers-quick-reference)
  - [12.9 Where the deeper material lives](#129-where-the-deeper-material-lives)
  - [12.10 Severity calls in practice](#1210-severity-calls-in-practice)
  - [12.11 Adapting the catalog to context](#1211-adapting-the-catalog-to-context)
  - [12.12 Versioning and scope](#1212-versioning-and-scope)
- [13. The sixty rules in one line each](#13-the-sixty-rules-in-one-line-each)

## 1. How to use this catalog

1. Map the surface first (gate step 1, rules R-SEC-01 to R-SEC-06). The map decides which rules apply; a rule with no surface behind it is marked "not applicable", not silently skipped.
2. During implementation, the applicable rules are acceptance criteria: each one ends in the delivery as pass, fail, or not applicable.
3. During review, cite failures by rule ID and gate item: "S2, R-SEC-38: CDN script without integrity hash". The ID carries the verification method and the rationale.
4. Severity is not a suggestion. BLOCK rules stop handover until fixed or explicitly disclosed at the top of the reply. WARN rules are fixed or disclosed. NOTE rules are recorded.
5. The snippets are minimal, not production-complete: they show the shape a reviewer looks for. Adjust names and structure; keep the property.
6. Every group lists the laws behind it. If a rule seems wrong for your context, argue from the law, and if the law agrees with you, the rule gets a written exception - not a silent skip.
7. New rules enter by the same bar as these sixty: a statement, a rationale, a verification, a good and bad shape, and an edge case. A rule that cannot be verified is a note, not a rule.

## 2. Severity legend

| Severity | Meaning | Handover behavior |
|---|---|---|
| BLOCK | The delivery is not safe to hand over while this fails. | Fix it, or state the exception at the top of the reply with an owner and a date. Silent failure is forbidden. |
| WARN | Real risk, bounded impact, or platform-dependent. | Fix it, or disclose it in the security report. Repeated WARNs on one theme escalate to BLOCK at reviewer discretion. |
| NOTE | Record-keeping: hygiene, future work, ops maturity. | Record it in the security report or the backlog. No handover block. |

Severity mapping to the gate follows the gate's own labels: S1 is BLOCK territory, S2-S4 mix BLOCK and WARN, S5-S7 lean WARN and NOTE. Where this catalog and the gate disagree, the stricter label wins until the skill text is updated.

Two conventions hold across all sixty rules. First, "server" means any component the attacker does not fully control: your API, your queue consumer, your database policy. Second, "untrusted" means anything that crossed a trust boundary: user input, third-party responses, webhook payloads, files, and - for XSS purposes - anything that ever touched the browser.

## 3. Surface mapping (R-SEC-01 to R-SEC-06)

Laws behind this group: 9 (the client is hostile), 12 (authorization is a server concern), 13 (attack surface grows monotonically). Nothing downstream can be checked until the surface is named; these six rules produce the map the gate's step 1 requires, and the map is written into the deliverable, not kept in a reviewer's head.

### R-SEC-01. Inventory every entry point before enforcing anything

**Statement (BLOCK).** Before handover, list every place data or control enters the system in this change: routes, form fields, query parameters, headers, cookies, uploads, queue messages, webhooks, config, and environment. The list is complete or the gate is not run.

**Rationale.** Controls applied to an unmapped surface are applied to a guess. Every injection and broken-authorization incident starts at an entry point somebody did not count, usually the one that arrived with a framework default.

**Verify.** Count the entries in the code (route table, schema definitions, subscription topics) and match against the written list. A diff that adds an endpoint without adding a map row fails this rule.

Good:

```yaml
# surface.yml in the repo - one row per entry point
routes:
  - POST /orders          # body, JSON schema orders.create.v1
  - GET  /orders/:id      # path param, uuid v4
uploads:
  - POST /avatars         # multipart, 1 file, image/*, 2 MB max
consumers:
  - queue: emails.out     # payload schema mail.send.v1
webhooks:
  - POST /hooks/stripe    # signature verified, event schema pinned
```

Bad:

```yaml
# "the framework handles routing" - no list, no schemas,
# and a /debug/reload route nobody remembers adding
```

**Edge case.** Generated or third-party-mounted routes still count: inventory the generated set once per framework version and re-diff on upgrade.

### R-SEC-02. Classify every input by trust and provenance

**Statement (BLOCK).** Each input carries a trust label and its provenance: who can produce it, through which boundary, and whether it has been validated yet. "From our own frontend" is not a trust level; only "validated by schema X at boundary Y" is.

**Rationale.** Injection happens when data is treated by its origin story instead of its actual content. A trust label forces the question at the boundary instead of three layers later.

**Verify.** For each surface row, state the producer (anonymous, user, tenant admin, service, vendor), the boundary crossed, and the validating schema. Inputs lacking both label and schema are findings.

Good:

```ts
// provenance is explicit at the boundary
const body = orderSchema.parse(req.body);   // untrusted -> validated
// downstream code sees only `body`, never raw req.body
```

Bad:

```ts
// "it comes from our own UI" - the UI is a client; clients lie
const total = req.body.total;               // unlabeled, unvalidated
```

**Edge case.** Data that was validated once and then stored keeps its label only while its schema is current; migration re-validation is part of the label.

### R-SEC-03. Mark every trust boundary with the control that guards it

**Statement (WARN).** Every crossing between trust zones - browser to API, service to service, vendor to system, job to database - names its controls: authentication, authorization, validation, rate limit. A boundary with no named control is a finding even if "nothing valuable crosses it yet".

**Rationale.** Boundaries are where mediation (law 5) is enforced; unmapped boundaries are where it silently does not exist. Internal boundaries decay into external ones as architectures grow.

**Verify.** The threat model table (one row per boundary) lists STRIDE threats and the controls. In review, each new hop in the diff adds a row or cites the existing one.

Good:

```text
browser -> API     authn: session cookie   authz: policy gate   rate: 100/min
service -> service authn: mTLS             authz: per-service scopes
vendor  -> API     authn: webhook HMAC     authz: event allowlist
```

Bad:

```text
// "internal network" as the security model for the new service hop
```

**Edge case.** Same-process module boundaries are not trust boundaries; a library API is not a boundary unless it is separately callable (an exported endpoint, a CLI, a plugin API).

### R-SEC-04. Map secrets and credentials to their storage

**Statement (BLOCK).** The surface map names every secret this change touches, where it lives (manager, environment, client bundle), its scope, and its rotation path. Any secret resolved to "in the client" or "in source" fails immediately.

**Rationale.** Secrets are liabilities with a blast radius equal to their scope (law 10); an unlisted secret is one nobody rotates and everybody leaks.

**Verify.** Search the diff and the built output for credential patterns (key prefixes, token formats, connection strings) and match every hit against the map. An unmatched hit is a BLOCK.

Good:

```yaml
secrets:
  - name: payments.api_key
    stored: secret-manager (project payments)
    scope: charges:write only
    rotation: 90 days + on suspicion, runbook linked
    client_exposure: none
```

Bad:

```yaml
secrets:
  - name: payments.api_key
    stored: "frontend .env (inlined at build)"
    rotation: "none yet"
```

**Edge case.** Public identifiers (client IDs, site keys) are not secrets, but they belong on the map too, so reviewers stop arguing about them every release.

### R-SEC-05. Inventory third-party code and network calls per page

**Statement (WARN).** For each page or screen in the deliverable, list third-party scripts, iframes, fonts, APIs, and trackers that execute or load, with the reason each exists. A remote call without a listed reason fails this rule.

**Rationale.** Third parties are supply chain and privacy surface added by the page (law 13); the common failure is a widget installed during a demo that outlives the demo by three years.

**Verify.** Load each page and record requests to third-party origins (devtools network log), then match against the list. Each unmatched origin is a finding; each listed origin must have an owner and a reason.

Good:

```yaml
# page: /checkout
third_party:
  - origin: js.stripe.com
    why: hosted payment fields
    pinned: v3, SRI via provider bundle
    sends_pii: card fields only, none of ours
```

Bad:

```yaml
# network log shows 6 third-party origins; the list has 1
# "the analytics snippet is probably ours?" - probably is not a reason
```

**Edge case.** Lazy-loaded and A/B-injected scripts count; inventory them by reading the code that injects them, not only by loading the default page variant.

### R-SEC-06. Define the actor-action matrix before writing routes

**Statement (BLOCK).** For new or changed functionality, the actors (anonymous, user, privileged user, service) and the actions they may take are written as a matrix before routes are implemented, and each cell maps to the server-side check that enforces it.

**Rationale.** Authorization designed after routes becomes UI decoration (law 12); the matrix forces the decisions where they are cheap and testable.

**Verify.** The matrix exists, every implemented route appears in it, and the authorization tests cover one row per cell for the routes touching money, identity, or data export.

Good:

```yaml
actors: [anonymous, user, admin]
actions:
  create_comment:  { anonymous: no, user: yes, admin: yes }
  delete_comment:  { anonymous: no, user: own-only, admin: yes }
  view_metrics:    { anonymous: no, user: no,  admin: yes }
# every cell above maps to a policy row + a CI test
```

Bad:

```yaml
# routes written first; "we'll figure out admin later"
# later arrives as a client-side route guard
```

**Edge case.** "Own-only" cells need the ownership rule written too (owner column, tenant column), because object-level checks are where matrices go to die.

## 4. Output and injection (R-SEC-07 to R-SEC-14)

Laws behind this group: 9 (the client is hostile), 11 (input validation is a contract), 3 (defense in depth). These rules implement gate item S1: the output side of the contract between your data and the contexts it lands in. The recurring shape: choose the safe default API, and treat every escape hatch as a reviewed exception with a sanitizer or an encoder named.

### R-SEC-07. Insert text by default; render HTML only through a vetted sanitizer

**Statement (BLOCK).** Untrusted data reaches the DOM as text (`textContent`, framework text interpolation), never as markup. Any `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, or framework HTML escape hatch requires a vetted sanitizer at the same layer, named in the code.

**Rationale.** Markup insertion with untrusted data is the stored-XSS factory; text insertion cannot execute, so the default costs nothing and removes the entire class.

**Verify.** Search the diff for the escape hatches. Every hit shows a sanitizer call (for example DOMPurify with an allowlist) in the same expression or a comment naming why the data is trusted by construction.

Good:

```js
commentEl.textContent = comment.body;              // default: safe
// exception, reviewed:
commentEl.innerHTML = DOMPurify.sanitize(comment.html, {
  ALLOWED_TAGS: ['p', 'em', 'strong', 'a'],
  ALLOWED_ATTR: ['href'],
});
```

Bad:

```js
commentEl.innerHTML = `<b>${comment.body}</b>`;    // body is untrusted
```

**Edge case.** Frameworks differ: React escapes text by default and `dangerouslySetInnerHTML` is the hatch; Svelte `{@html}` and Vue `v-html` are the same hatch in costume. The rule is per-hatch, not per-framework.

### R-SEC-08. Encode output for the exact context it lands in

**Statement (BLOCK).** Data is encoded for the sink it reaches: HTML body, HTML attribute, JavaScript string, URL component, or CSS. Context-switching encoders (or safe APIs) at the write site, never a single global "escape" pass.

**Rationale.** Encoded-for-the-wrong-context is the classic bypass: HTML-escaped data inside an attribute delimited by backticks, or a URL-encoded string decoded into an event handler. The context, not the character, decides the encoding.

**Verify.** For each sink in the diff, name the context and the encoder (or safe API) used. Template literals building HTML, JS, or CSS from data fail on sight.

Good:

```js
a.href = `/profile/${encodeURIComponent(user.name)}`;   // URL context
a.textContent = user.name;                              // HTML context
el.style.setProperty('--accent', validatedColor);       // CSS via API
```

Bad:

```js
el.setAttribute('onclick', `track('${user.name}')`);    // JS in attribute
```

**Edge case.** JSON is its own context: inside `<script>` tags, data needs the JSON-in-HTML treatment (R-SEC-12), not HTML encoding, or the quotes break the payload.

### R-SEC-09. Allow only safe URL schemes in href, src, and redirects

**Statement (BLOCK).** Any URL built from untrusted data is parsed, and its scheme is checked against an allowlist (`http`, `https`, `mailto`, `tel`) before it reaches `href`, `src`, `action`, or a redirect target. `javascript:`, `data:` (except reviewed image data URIs), and `vbscript:` are rejected at the assignment, not filtered later.

**Rationale.** Scheme injection bypasses content filters entirely: a `javascript:` href executes without any script tag, and redirect targets are the SSRF-and-phishing doorway.

**Verify.** Find every dynamic URL assignment and redirect; confirm each parses the URL (`new URL(...)`) and tests `protocol` against the allowlist. String matching for `javascript` does not count - encodings and whitespace defeat it.

Good:

```js
function safeUrl(raw) {
  const u = new URL(raw, location.origin);
  return ['http:', 'https:', 'mailto:', 'tel:'].includes(u.protocol)
    ? u.href : null;                 // caller renders nothing on null
}
```

Bad:

```js
a.href = userInput;                  // scheme chosen by the caller
res.redirect(userSuppliedNext);      // open redirect as a bonus
```

**Edge case.** Relative URLs resolve against the current origin - safe by construction; absolute URLs with backslashes, control characters, or unicode lookalikes still parse weirdly, so keep the parse-based check strict.

### R-SEC-10. Never build executable code from strings

**Statement (BLOCK).** No `eval`, `new Function`, string-based `setTimeout`/`setInterval`, dynamic `<script>` injection, or template-built event handlers, with data of any provenance. Configuration that must be dynamic is data-driven (lookups, JSON), not code-generated.

**Rationale.** String-built code executes in your origin with full privilege; CSP can catch it, but CSP is a brake, not a design (law 3). The string-built path is also the favorite target of prototype-pollution and dependency payloads.

**Verify.** Search for `eval(`, `new Function`, `setTimeout(` with a string first argument, and `document.createElement('script')` with composed sources. Every hit is a finding unless the argument is a compile-time constant string.

Good:

```js
const handlers = { save: saveDoc, print: printDoc };
setTimeout(() => handlers[action](), 0);     // data picks, code is fixed
```

Bad:

```js
setTimeout(`do${action}()`, 0);              // action just became code
```

**Edge case.** Some libraries genuinely require strings (template engines, chart DSLs). Isolate them, feed them only developer-authored static templates, and note the exception in the report.

### R-SEC-11. Parameterize every query; concatenate nothing

**Statement (BLOCK).** Database, search, LDAP, and shell invocations take parameters through the driver's binding mechanism. User data never enters a query string, an LDAP filter template, or a shell command, whatever the encoding.

**Rationale.** Encoding cannot keep up with context (second-order injection through stored data proves it); binding removes the parse step where injection lives, which is why this is law 11's strongest form.

**Verify.** Search for string concatenation or template literals feeding `.query(`, `.execute(`, `exec(`, `spawn(`, and ORM `raw(`. Each hit shows parameter binding or a static allowlisted identifier.

Good:

```js
const rows = await db.query(
  'SELECT id, total FROM orders WHERE tenant_id = $1 AND status = $2',
  [req.user.tenantId, 'open'],
);
```

Bad:

```js
const rows = await db.query(
  `SELECT id FROM orders WHERE tenant_id = '${req.user.tenantId}'`,
);
```

**Edge case.** Dynamic identifiers (table names, sort columns) cannot be bound; resolve them through a fixed allowlist map, never through the input value itself.

### R-SEC-12. Escape or isolate JSON embedded in HTML script blocks

**Statement (WARN).** When server-rendered pages embed JSON for client bootstrapping, the JSON is either placed in a non-executable container (`<script type="application/json">` read via `textContent`) or serialized with `<` and other HTML-sensitive characters escaped, so the block cannot break out into markup.

**Rationale.** A raw `</script>` inside a JSON string terminates the block and opens an attacker-controlled one; `<!--` sequences and U+2028/U+2029 break parsers in quieter ways.

**Verify.** Find every embedded-JSON block in server templates; confirm the container type or the escaping helper. `JSON.stringify` alone, inserted into a plain `<script>`, is a finding.

Good:

```html
<script type="application/json" id="boot">
  {"user":{"name":"Ann</script><script>alert(1)</script>"}}
</script>
<script>
  const boot = JSON.parse(document.getElementById('boot').textContent);
</script>
```

Bad:

```html
<script>
  const boot = {"user":{"name":"Ann</script>..."}};  <!-- raw stringify -->
</script>
```

**Edge case.** The same hazard applies to JSON inside attributes and to JSONP-era callbacks, which should simply be retired rather than escaped.

### R-SEC-13. Sanitize at render time, not only at store time

**Statement (BLOCK).** Content that may contain HTML (comments, rich text, imports, migrated data) is sanitized when it is rendered, at the same layer that inserts it, even if it was sanitized on write. Store-time sanitization is a cache, not the control.

**Rationale.** Sanitizers improve, schemas change, and old rows predate every rule you have now (law 15). Render-time sanitization protects existing data from future knowledge automatically.

**Verify.** For each rich-content sink, trace the sanitizer call to the render path. A sink whose only sanitization happened on write is a finding; migrations that bypass either layer are a second finding.

Good:

```js
// render path: markdown -> html -> sanitize, every render
const html = DOMPurify.sanitize(marked.parse(post.body), mdAllowlist);
postEl.innerHTML = html;
```

Bad:

```js
// stored sanitized in 2022 with a different allowlist; rendered as-is
postEl.innerHTML = post.storedHtml;
```

**Edge case.** Very high-traffic render paths may cache the sanitized output keyed by content hash and sanitizer version; the cache invalidates when the sanitizer version changes.

### R-SEC-14. Treat user-controlled CSS, SVG, and markdown as markup-class hazards

**Statement (WARN).** User-supplied style strings, SVG uploads, and markdown render output never reach the page raw. CSS goes through a property allowlist via safe APIs; SVG is served from a separate origin with `Content-Type` and sandboxing headers, or rasterized; markdown is rendered by a library with sanitizer enabled.

**Rationale.** CSS exfiltrates via attribute selectors and backgrounds, SVG carries script, and hand-rolled markdown converters are regex XSS with extra steps. Each is injection wearing a friendly format.

**Verify.** Search for `style=` composition from variables, `.innerHTML` fed by markdown output without a sanitizer, and SVG served from the main origin. Each is a finding with a named exception path.

Good:

```js
el.style.setProperty('--progress', `${clamped}%`);   // API, one property
```

Bad:

```js
el.setAttribute('style', `background:url(${userUrl})`);  // exfil channel
```

**Edge case.** User themes are legitimate: allowlist properties and value formats server-side, deliver as static CSS files, and never interpolate raw values into a shared stylesheet.

## 5. Authentication and session (R-SEC-15 to R-SEC-22)

Laws behind this group: 9 (the client is hostile), 5 (complete mediation), 7 (separation of privilege). This group implements gate item S4: the credential lifecycle - how identity is proven, how proof is carried between requests, and how proof is revoked. The recurring shape: one neutral failure surface, server-side counters on every attempt, and short-lived proof that dies on schedule.

### R-SEC-15. Use one neutral failure message for credential errors

**Statement (BLOCK).** Authentication failures return one message ("Incorrect email or password") for unknown account, wrong password, and disabled account, with a response-time profile that does not distinguish the cases. Password reset confirms delivery conditionally ("if that email exists, we sent a link").

**Rationale.** Differences between the cases are an account-enumeration oracle: the attacker harvests valid emails at scale before touching a single password. Timing leaks are the same oracle without the message.

**Verify.** Request an unknown account and a known account with a wrong password; compare status code, body, and latency percentile. Any stable difference is a finding. Check the reset flow for the same neutrality.

Good:

```js
const user = await db.user.findUnique({ where: { email } });
const ok = user && (await argon2.verify(user.passwordHash, password));
// same body, same status, no early return on unknown user
if (!ok) return res.status(401).json({ error: 'invalid_credentials' });
```

Bad:

```js
if (!user) return res.status(404).json({ error: 'no such account' });
```

**Edge case.** UX pressure will ask for the distinction ("help the user pick the right email"); the neutral message with a link to both flows (login and reset) is the honest compromise.

### R-SEC-16. Rate-limit and lock out authentication endpoints per identity

**Statement (BLOCK).** Login, registration, reset, MFA verify, and token refresh endpoints are rate-limited per account, per source, and per session, with failed-attempt counters on the server. Limits apply inside resolvers and handlers, not only at the edge, so GraphQL aliasing and batched requests cannot multiply attempts.

**Rationale.** Credential stuffing and OTP guessing are throughput games; unbounded attempts win eventually. Per-identity limits survive distributed sources where IP limits fail.

**Verify.** Replay 20 failed logins in 10 seconds from one session and from 5 IPs: the counter must trip in both. For GraphQL, send 50 aliased mutations in one request and confirm the resolver-level counter fires.

Good:

```js
app.post('/2fa/verify', async (req, res) => {
  const attempts = await limiter.hit(`2fa:${req.user.id}`, 5, 300);
  if (attempts > 5) return res.status(429).json({ error: 'locked' });
  // verify + consume code (R-SEC-21 for generation)
});
```

Bad:

```js
// limiter on the HTTP route only; 500 aliased verify2FA
// mutations in one POST body go straight through
```

**Edge case.** Lockouts become denial-of-service against victims if attacker-controlled; prefer exponential backoff plus step-up over hard account lockout, and notify the owner on repeated failures.

### R-SEC-17. Rotate session identifiers and invalidate on security events

**Statement (BLOCK).** The session identifier changes at login (fixation), sessions die on logout, on password or email change, and on MFA removal, and "log out everywhere" revokes all sessions for the account, including refresh tokens and remembered devices.

**Rationale.** A session that outlives its credentials is a parallel credential an attacker can keep alive through the password reset meant to evict it.

**Verify.** Log in, note the session ID, change the password: the old ID must be dead. Repeat for logout and "log out everywhere". A server restart must also invalidate sessions (stateless JWTs need a revocation list to satisfy this rule).

Good:

```js
req.session.regenerate(err => {       // new id post-authentication
  req.session.userId = user.id;
  res.redirect('/dashboard');
});
// password change -> db.sessions.deleteMany({ where: { userId } })
```

Bad:

```js
// sessions are JWTs with 30-day expiry and no revocation list
// "logout" clears the client copy and nothing else
```

**Edge case.** Regenerating on every request is wasteful; rotate on privilege change, login, and password events, and keep absolute plus idle expiry (see PR-055 in `checklists/`).

### R-SEC-18. Set Secure, HttpOnly, and SameSite on every cookie

**Statement (BLOCK).** Every cookie ships with `Secure`, `HttpOnly` (unless the client must read it, in which case it holds no authority), and `SameSite=Lax` or `Strict`, scoped to the narrowest `Domain` and `Path` that works, and prefixed (`__Host-`, `__Secure-`) where the platform supports it.

**Rationale.** Missing flags turn any XSS into session theft and any HTTP downgrade into interception; wildcard domains leak cookies to every subdomain including the ones added later by other teams.

**Verify.** Inspect every `Set-Cookie` in the built output and in the gateway config. A cookie missing a flag is a finding; a wildcard `Domain` needs a written reason in the report.

Good:

```http
Set-Cookie: __Host-sid=9f2c47...; Secure; HttpOnly; SameSite=Lax;
            Path=/; Max-Age=604800
```

Bad:

```http
Set-Cookie: sid=9f2c47...; Domain=.example.com
```

**Edge case.** `SameSite=None` is legitimate for embedded cross-site flows, and it requires `Secure`; anything looser needs the iframe context documented (R-SEC-40).

### R-SEC-19. Validate tokens strictly: algorithm, audience, issuer, expiry

**Statement (BLOCK).** JWT and token verification pins the algorithm (an explicit allowlist, never the token header), checks `aud` and `iss`, rejects expired and not-yet-valid tokens, and treats unknown `kid` values as untrusted. Session tokens carry short expiry and are checked on every request.

**Rationale.** Algorithm confusion (RS256 to HS256), audience swaps between services, and `none`-algorithm forgeries are all failures of "verify" meaning "decode and hope". Strictness is the whole control.

**Verify.** Attempt the confusion attack: take a signed RS256 token, re-sign its header as HS256 with the public key as secret, and send it. The verifier must refuse. Repeat with wrong `aud`, expired `exp`, and missing `kid`.

Good:

```js
const payload = jwt.verify(token, publicKey, {
  algorithms: ['RS256'],            // pinned, not from the header
  issuer: 'auth.internal',
  audience: 'orders-api',
});
```

Bad:

```js
const payload = jwt.decode(token);  // decode is not verify
// or: jwt.verify(token, publicKey)  // alg read from the token
```

**Edge case.** Key rotation: accept a set of pinned current keys, reject unknown `kid`, and keep the previous key only as long as outstanding tokens live.

### R-SEC-20. Compare secrets in constant time

**Statement (WARN).** API keys, webhook signatures, tokens, and reset codes are compared with a constant-time equality function, never `===` or `memcmp` shortcuts that return on the first differing byte.

**Rationale.** Early-return comparison is a timing oracle: response latency maps the secret byte by byte. The attack is quiet, works over networks with careful statistics, and needs no bug but this one.

**Verify.** Search for comparisons of any secret-bearing value with `===`, `==`, `Buffer.compare` without `timingSafeEqual`, and string equality on HMAC digests. Replace each with the platform's constant-time primitive.

Good:

```js
const expected = Buffer.from(secret);
const provided = Buffer.from(sig, 'utf8');
if (expected.length !== provided.length ||
    !crypto.timingSafeEqual(expected, provided)) {
  return res.status(401).json({ error: 'bad signature' });
}
```

Bad:

```js
if (sig === process.env.WEBHOOK_SECRET) { handleWebhook(req); }
```

**Edge case.** Constant-time comparison does not remove all timing signal; keep the comparison on the server and pair it with rate limits (R-SEC-16) so statistics have nothing to sample.

### R-SEC-21. Generate every token, code, and identifier with a CSPRNG

**Statement (BLOCK).** Session IDs, reset tokens, OTPs, API keys, invitation codes, and unguessable resource IDs come from a cryptographic random generator (`crypto.randomBytes`, `crypto.randomUUID`, Web Crypto). `Math.random`, timestamps, counters, and hashed emails are not randomness.

**Rationale.** Predictable tokens let an attacker mint sessions, guess reset links, and enumerate resources without touching a password. This is the quietest full-compromise path in web applications.

**Verify.** Search for `Math.random` in any file that also mentions token, code, key, session, or id; every hit in that context is a finding. Confirm the replacement uses the platform CSPRNG with sufficient entropy (at least 128 bits for tokens).

Good:

```js
const resetToken = crypto.randomBytes(32).toString('base64url');
```

Bad:

```js
const resetToken = Math.random().toString(36).slice(2);   // ~48 bits of nope
```

**Edge case.** Human-typed codes (6-8 digits) are low-entropy by design; they survive only inside rate limiting (R-SEC-16), single-use consumption, and short TTLs - all three, together.

### R-SEC-22. Require step-up for sensitive actions, not just strong login

**Statement (WARN).** Sensitive actions - password or email change, MFA modification, payment initiation, bulk export, admin role grants - require re-authentication or a second factor at action time, even inside an existing session, and the requirement is enforced server-side.

**Rationale.** Ambient sessions live for days and get hijacked; the moment of action is when proof-of-presence matters, which is separation of privilege (law 7) applied per action.

**Verify.** Replay each sensitive action with a stolen-but-valid session cookie (drill in staging): the response must be 401 step-up, not success. Confirm the step-up endpoint is itself rate-limited and its grant is short-lived.

Good:

```js
app.post('/account/email', requireFreshAuth(5 * 60), async (req, res) => {
  // requireFreshAuth: session ok AND password+TOTP within 5 minutes
});
```

Bad:

```js
// change-email happens on the session alone; the attacker
// who borrowed the cookie for 30 seconds owns the account forever
```

**Edge case.** Friction budget (law 8): keep the step-up list to genuinely intolerable actions, and let risk signals (new device, changed amount) decide when it fires instead of always.

## 6. Forms and inputs (R-SEC-23 to R-SEC-30)

Laws behind this group: 11 (input validation is a contract), 2 (fail-safe defaults), 8 (psychological acceptability). This group implements gate item S4: the client validates for usability, the server validates for truth, and the forms are built so password managers, screen readers, and impatient humans all reach the secure path first.

### R-SEC-23. Re-validate and authorize on the server; client checks are UX

**Statement (BLOCK).** Every constraint the UI enforces (required, format, range, length) is re-enforced at the server boundary, and the deliverable states this explicitly in the spec or PR text. A constraint that exists only in the client is a note in the review, not a control.

**Rationale.** Attackers skip the UI, so client-only validation is decoration; users hit it as friction. Declaring the split honestly is what keeps the review from re-litigating it every time.

**Verify.** For each form field in the diff, find the server-side schema entry with the same constraint. Missing entries are findings. Then bypass the client: send the raw request with invalid values and confirm rejection.

Good:

```ts
// client: UX validation for instant feedback
// server: the authority, same constraints, schema-enforced
const parsed = signupSchema.safeParse(req.body);
if (!parsed.success) return res.status(400).json({ fields: ... });
```

Bad:

```html
<input pattern="[0-9]{4}" maxlength="4">  <!-- and nothing server-side -->
```

**Edge case.** Progressive enhancement forms (working without JS) get server validation for free; SPA-only forms are where this rule is most often forgotten.

### R-SEC-24. Validate with a strict schema: types, ranges, formats, unknown fields

**Statement (BLOCK).** Server input parsing uses a schema that pins types, ranges, formats, and enum values, and rejects unknown fields by default. Silent coercion ("false" to false, "1e3" to numbers) is disabled.

**Rationale.** Loose parsing is where mass assignment, prototype pollution, and type-confusion bugs enter; the schema is the contract (law 11) and strictness is what makes it enforceable.

**Verify.** Send each field with a wrong type, an out-of-range value, an extra field, and a duplicate key. All four must be rejected with stable error codes, not coerced or dropped silently.

Good:

```ts
const schema = z.object({
  email: z.string().email().max(254),
  quantity: z.number().int().min(1).max(10),
  role: z.literal('member'),          // not client-choosable
}).strict();                          // unknown fields -> error
```

Bad:

```ts
const { email, quantity, role, ...rest } = req.body;  // trust, spread, ship
```

**Edge case.** Public APIs may tolerate additive unknown fields for forward compatibility; if so, the tolerance is explicit, logged, and versioned - never the parser's silent default.

### R-SEC-25. Normalize before comparing or storing

**Statement (WARN).** Free-text and identifier inputs are normalized (trim, Unicode NFKC, case folding where the domain allows) before comparison, uniqueness checks, and storage, and the normalization rule is part of the contract.

**Rationale.** Unnormalized strings duplicate identities ("Admin" vs "admin"), enable homoglyph cloning, and defeat uniqueness constraints; the truncated-padded "admin" username is the canonical incident.

**Verify.** Register two usernames that differ only by normalization or case; the second must be rejected. Send padded and lookalike variants (Cyrillic 'а') and confirm rejection or canonicalization.

Good:

```js
const handle = req.body.handle.normalize('NFKC').trim();
if (!/^[a-zA-Z0-9_]{3,30}$/.test(handle)) throw new InputError('handle');
```

Bad:

```js
await db.user.create({ data: { handle: req.body.handle } });  // as sent
```

**Edge case.** Display names may legitimately preserve case and unicode; normalize the identity columns, and normalize again anything used in lookups, joins, or filenames.

### R-SEC-26. Enforce length and size limits before the database does

**Statement (WARN).** Every string field carries a server-enforced maximum that is at or below the storage column's limit, and uploads carry size and count limits enforced before buffering. The client may show the same limits, informatively.

**Rationale.** Database truncation is silent corruption and, on padded values, a privilege bug; unbounded uploads are a denial-of-service lever and a disk-full outage on schedule.

**Verify.** Post a value one character over each limit: the API must reject with a clear error before any write. Post a 100 MB file to the avatar endpoint: rejection happens before the bytes are read into memory.

Good:

```js
const upload = multer({
  limits: { fileSize: 2 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, cb) => cb(null, /^image\//.test(file.mimetype)),
});
```

Bad:

```js
// column varchar(50); app never checks; DB truncates
// upload endpoint reads the whole body, then "validates"
```

**Edge case.** Multipart parsing has its own limits (fields, parts, header size); set them explicitly, because default parser limits vary by version and some are unbounded.

### R-SEC-27. Build credential fields for humans and password managers

**Statement (BLOCK).** Password fields use `type="password"`, correct `autocomplete` (`current-password` for login, `new-password` for signup and reset), allow paste, offer a show/hide toggle, and never impose composition theater (forced rotation, charset rules) that fights managers.

**Rationale.** The field is where security meets the human (law 8): every obstruction pushes users toward weaker, reused, written-down secrets, which is the opposite of the field's purpose.

**Verify.** Paste into the field: it works. Check the autocomplete token matches the flow. Confirm the toggle flips `type` and exposes `aria-label` and `aria-pressed`. Any `onpaste="return false"` or `autocomplete="off"` on a credential field is a finding.

Good:

```html
<input type="password" name="password"
       autocomplete="new-password" required minlength="12">
<button type="button" data-toggle aria-label="Show password"
        aria-pressed="false">Show</button>
```

Bad:

```html
<input type="password" onpaste="return false"
       autocomplete="off" pattern="[a-zA-Z0-9]{8,12}">
```

**Edge case.** OTP and code inputs are a sibling case: `autocomplete="one-time-code"`, `inputmode="numeric"`, paste-friendly, single `maxlength` matching the code length.

### R-SEC-28. Keep one-time code flows single-use, throttled, and honest

**Statement (WARN).** OTP flows mark codes consumed on successful use, expire them fast (minutes), throttle resends per recipient, and never reveal whether an account exists in the resend or verify responses.

**Rationale.** Replayed codes defeat the second factor within its validity window; unthrottled resends are both an SMS-cost attack and a harassment vector; confirmation of account existence feeds enumeration.

**Verify.** Use a code successfully, then replay it: rejected. Request 10 resends in a minute: throttled after the third. Verify with a code against an unknown account: the same response shape as for a known one.

Good:

```js
const used = await cache.get(`otp_used:${userId}:${code}`);
if (used) return res.status(400).json({ error: 'invalid_code' });
await cache.set(`otp_used:${userId}:${code}`, 1, 60);   // consume
```

Bad:

```js
if (code === user.currentOtp) { login(); }   // valid for the whole TTL
```

**Edge case.** Deliver codes through channels that re-authenticate the receiver (session-bound deep links where possible); email-only codes are a single factor wearing a second factor's badge.

### R-SEC-29. State changes use safe methods with CSRF protection, never GET

**Statement (BLOCK).** Any action that mutates state (create, update, delete, purchase, settings) is reachable only via POST, PUT, PATCH, or DELETE, carries CSRF protection (token, SameSite-backed origin check, or both), and never appears as a GET link, image src, or redirect target.

**Rationale.** GET is triggered by prefetchers, previews, and anyone who can plant a URL; without CSRF defense, the browser's ambient cookies are the attacker's key (law 9).

**Verify.** List every mutating route in the diff: method is not GET and the CSRF defense is visible in the code. Then attempt a cross-site form post without the token: rejected with 403.

Good:

```js
app.post('/projects/:id/delete', csrfProtection, ownership, handler);
```

Bad:

```html
<a href="/projects/42/delete">Delete</a>   <!-- GET mutation, no CSRF -->
```

**Edge case.** Tokenless API designs using Bearer headers (no ambient cookies) satisfy the intent via origin checks and CORS; document which defense carries the load, and keep it out of the cookie-authenticated surface.

### R-SEC-30. Make payments and destructive actions idempotent and double-submit safe

**Statement (WARN).** Payment, booking, and destructive endpoints accept an idempotency key (or a server-side uniqueness scope) so retries and double clicks produce one effect; the UI disables submit after first click and surfaces the "already done" state honestly.

**Rationale.** Networks retry, users double-click, and timeouts lie about success; without idempotency, a flaky connection becomes a double charge or a double deletion, which is trust damage no exception note repairs.

**Verify.** Send the same request twice with the same idempotency key: one effect, identical second response. Send it with different keys: two effects (proving the key is actually used). Check the UI disables resubmission during flight.

Good:

```js
app.post('/charges', async (req, res) => {
  const once = await db.idempotency.upsert({
    where: { key: req.body.idempotencyKey }, create: { key: req.body.idempotencyKey },
    update: {},
  });
  if (!once.isNew) return res.json(once.previousResult);
});
```

Bad:

```js
await payments.charge(user, amount);   // every retry charges again
```

**Edge case.** The idempotency window needs a TTL long enough to cover realistic retries (hours, not seconds), and keys must be scoped per user so one customer's key cannot replay another's request.

## 7. Secrets and data (R-SEC-31 to R-SEC-36)

Laws behind this group: 10 (secrets are liabilities), 1 (least privilege), 2 (fail-safe defaults), 6 (open design). This group implements gate item S3: where secrets and sensitive data live, how they are protected while stored, and how they stop being stored. The recurring shape: the default is private and managed, every exposure is a dated exception, and every liability can be retired on command.

### R-SEC-31. Secrets load from a secret manager at runtime, never from source or bundles

**Statement (BLOCK).** Secrets MUST be fetched at runtime from a secret manager or a runtime-injected environment the build does not log, and MUST NOT appear in source files, test fixtures, client bundles, container images, or CI output. Build-time inlining of a secret into a client artifact counts as shipping the secret.

**Rationale.** A secret in source is copied by everything that copies code: clones, forks, mirrors, build artifacts, code-search indexes. Law 10 calls secrets liabilities; this rule keeps each one in exactly one place, so its blast radius is one system instead of every checkout of the repository.

**Verify.** Run the secret scanners named in `sources/security-tooling-repos.md` (Gitleaks history scan, TruffleHog with verification) and search the built client output for credential shapes: key prefixes, token formats, connection strings. Every hit is a finding; a verified hit also starts same-day rotation (R-SEC-32).

Good:

```yaml
# server runtime: fetch at boot, hold in memory, never log
payments:
  api_key: ${secrets:payments.api_key}       # resolved by the runtime injector
webhooks:
  signing_secret: ${secrets:hooks.signing_secret}
session:
  signing_key: ${secrets:session.signing_key}
# .env files carry only non-secret config: ports, flags, log levels
```

Bad:

```js
const stripeKey = 'sk_live_51H8xYqZ...';      // in source, in git, in history
// client bundle: const key = import.meta.env.API_SECRET;
// CI log: echo "deploying with token $DEPLOY_TOKEN"
```

**Edge case.** Local development still needs credentials: issue dev-scoped throwaway secrets from the same manager instead of letting production copies drift into .env files, which is where most leaked keys historically lived.

### R-SEC-32. Rotate secrets on a schedule and immediately on suspicion

**Statement (WARN).** Every secret on the R-SEC-04 map carries a rotation policy: a scheduled interval sized to its blast radius, a runbook that rotates without downtime (dual keys, overlap window), and immediate rotation on suspicion or on any scanner hit. A secret that cannot be rotated is itself a finding, because its leak can never be closed.

**Rationale.** Rotation converts a leak from an incident into a non-event. Unrotatable secrets accumulate tenure - law 14's clock never reaches them - and tenure is what turns a leaked key into a month of quiet access.

**Verify.** The rotation log lists, per secret, last rotated and next due; drill one rotation in staging and confirm the runbook's zero-downtime claim holds: the old key still verifies during the overlap while the new one takes over.

Good:

```yaml
rotation:
  - name: payments.api_key
    last: 2026-01-12
    next: 2026-04-12
    runbook: runbooks/rotate-payments.md     # dual-key, 24h overlap
  - name: session.signing_key
    last: 2025-12-01
    next: 2026-03-01
    runbook: runbooks/rotate-session-key.md  # old key verifies, new one signs
```

Bad:

```text
# "That key has been in the manager since 2019; nobody remembers
# the setup and nobody dares touch it."
# That sentence is the finding.
```

**Edge case.** User-held credentials (passkeys, WebAuthn) rotate by re-enrollment: keep enrollment one click so rotation is cheap for users too, or they will quietly never do it.

### R-SEC-33. Hash passwords with a modern memory-hard KDF

**Statement (BLOCK).** Passwords MUST be stored only as hashes from argon2id (bcrypt or scrypt where argon2 is unavailable) with a per-user random salt and current-generation parameters: argon2id at 19 MiB memory, 2 iterations, parallelism 1 or better; bcrypt at cost 12 or higher. Unsalted, fast, or self-designed schemes MUST NOT be used, and stored hashes MUST be rehashed on login when parameters have aged.

**Rationale.** The password hash is the last line of defense after every other control has failed. Memory hardness is what makes GPU farms unprofitable; per-user salts stop precomputation. Published, tested algorithms only - home-made crypto is law 6 violated in one line (PR-054).

**Verify.** Read the set-password and verify-password paths: algorithm and parameters visible in code, a stored row showing a KDF-shaped hash (never a reversible or fixed-width digest), and a rehash-on-login hook with a parameter-version check.

Good:

```js
import argon2 from 'argon2';

const hash = await argon2.hash(password, {
  type: argon2.argon2id,
  memoryCost: 19456,                 // 19 MiB
  timeCost: 2,
  parallelism: 1,
});
// on login: if (argon2.needsRehash(hash, opts)) await rehash(user, password);
```

Bad:

```js
const hash = crypto.createHash('sha256')
  .update(password + 'static-salt-2015')
  .digest('hex');                    // fast, unsalted-in-effect, and done
```

**Edge case.** Legacy hashes (md5, sha1, unsalted) do not get to stay: wrap them in an upgrade layer that verifies the old hash, rehashes with argon2id on the next successful login, and forces a reset when the migration window closes.

### R-SEC-34. Encrypt sensitive data at rest with keys stored apart from the data

**Statement (BLOCK).** Fields classified as sensitive (credentials, session tokens, health, financial, government identifiers) MUST be encrypted at rest with a managed KMS or field-level encryption using published algorithms (AES-256-GCM). Keys MUST live in the key manager - never in the same database, snapshot, or backup as the data they protect - and nonces MUST NOT repeat under one key.

**Rationale.** Disk-level compromise - a leaked backup, a shared snapshot, a misconfigured volume - must not equal record compromise. Separating key from data splits the blast radius in half (law 10); envelope encryption is the standard shape, and published algorithms are law 6 applied.

**Verify.** Sample a sensitive row and confirm ciphertext (no plaintext identifiers); trace the key reference to a KMS alias, not an environment variable next to the database URL; confirm backups are encrypted under a different key than the live store.

Good:

```js
// envelope encryption: a per-record data key, wrapped by the KMS master key
const sealed = await envelope.encrypt(record, {
  kmsKey: 'alias/tenant-data',       // key lives in the KMS, not beside the data
  algorithm: 'aes-256-gcm',
  keyRotation: 90,                   // days; new writes use the current version
});
```

Bad:

```js
const key = process.env.DATA_KEY;            // same .env as DATABASE_URL
const cipher = crypto.createCipheriv('aes-256-ctr', key, FIXED_NONCE);
// one leaked laptop later: ciphertext is a speed bump, not a control
```

**Edge case.** Search and analytics want plaintext: tokenize deterministic fields with per-tenant sub-keys or exclude the field from indexes. Disabling encryption to make search easier is the tail wagging the dog.

### R-SEC-35. Storage defaults to private; public access is signed and expiring

**Statement (BLOCK).** Buckets, blob stores, and file services MUST default to private reads and writes with server-side encryption on. Public access exists only through short-TTL signed URLs or an authorizing proxy; public listing is off; anonymous write is off everywhere. Every exception to private-by-default is a named product decision, not a bucket policy someone copied (law 2).

**Rationale.** Public-by-accident storage is the most common catastrophic data leak there is, and it arrives through defaults, duplicated policies, and console toggles. Fail-safe defaults mean the system refuses first and waits for permission.

**Verify.** Probe the storage endpoints unauthenticated (list, get, put on sample objects); confirm the CDN path uses a private origin with signed delivery. A bucket reachable anonymously is a BLOCK finding with immediate lockdown, not a discussion.

Good:

```js
const url = await storage.signedUrl('invoices/2026/inv_9f2c47.pdf', {
  method: 'GET',
  expiresIn: 15 * 60,                // short, scoped, expiring
});
// bucket posture: no public principals, listing off, encryption on,
// versioning on (deletion is deliberate, not accidental)
```

Bad:

```json
{ "Effect": "Allow", "Principal": "*",
  "Action": "s3:GetObject", "Resource": "arn:aws:s3:::user-uploads/*" }
```

**Edge case.** User-published content (avatars, public posts) is legitimate: serve it through the authorizing proxy or a dedicated public bucket with per-object ACLs, and put it on the inventories (R-SEC-05, R-SEC-52) so reviewers stop rediscovering it.

### R-SEC-36. Deletion reaches every copy: caches, exports, indexes, and backups on schedule

**Statement (WARN).** Deleting personal data MUST propagate to every store that holds it: replicas, caches, search indexes, analytics stores, exported files, and queue messages (bounded TTL). Immutable backups honor deletion on their rotation schedule, and that window is written down. The data map is what makes this verifiable; an unlisted copy is a copy that never gets deleted (law 15).

**Rationale.** Undeleted copies are the quiet breach that follows the polite deletion: the row disappears from the UI while the search index, last week's export, and the message queue keep it alive for months.

**Verify.** Run erasure for a seeded test user, then query each store named in the surface and data maps. The backup policy states the maximum window (for example 35 days) and that number appears, matching reality, in the user-facing privacy documentation (R-SEC-51).

Good:

```js
await erasure.run(userId, {
  stores: ['primary', 'replica', 'search', 'warehouse'],
  caches: purgeKeys(`user:${userId}:*`),
  queueTtl: '24h',
  backups: 'rotates out within 35 days',   // documented window, stated to users
});
```

Bad:

```js
await db.user.delete({ where: { id: userId } });   // five copies remain
```

**Edge case.** Legal holds override deletion, but a hold is an explicit, dated, owner-signed record - not a silent exception that outlives the case that justified it.

## 8. Third-party and supply chain (R-SEC-37 to R-SEC-42)

Laws behind this group: 13 (attack surface grows monotonically), 14 (the patching clock), 9 (the client is hostile). This group implements gate item S2: every dependency, script, embed, and callback is surface added on your behalf, and each one earns its place or loses it. The recurring shape: pinned versions, verified artifacts, vetted adoption, and callbacks that authenticate like any other endpoint.

### R-SEC-37. Pin dependencies with committed lockfiles and reproducible builds

**Statement (BLOCK).** Manifests and lockfiles MUST be committed together, CI MUST install from the lockfile only (frozen or offline mode), and container images and CI actions MUST be pinned by digest or commit SHA where the ecosystem supports it. Two builds of the same commit MUST resolve to the same dependency tree.

**Rationale.** An unpinned build is whatever the registry serves that day - a supply-chain injection lands without any change on your side (law 13). Pinning does not mean never updating; it means updates are reviewable diffs, and law 14's clock runs on schedule instead of by accident.

**Verify.** Confirm the lockfile is present, fresh, and consistent with the manifest; read the CI log for the frozen install line; check Dockerfile FROM lines and action refs for digests and SHAs. A floating tag (`node:latest`) or an unpinned action is a finding.

Good:

```yaml
# CI: install exactly what the lockfile says, scripts disabled
- run: npm ci --ignore-scripts
# Dockerfile: digest-pinned base image
FROM node:22.4.0-bookworm@sha256:8f4d0a91c2...e21
# GitHub Actions: SHA-pinned, version kept as a comment
- uses: actions/checkout@b4ffde65f46336ab99eb5456a0b2b0c14fee25bf # v4.1.1
```

Bad:

```yaml
- run: npm install            # resolves fresh today, differently tomorrow
# FROM node:latest
# - uses: actions/checkout@v4   # mutable tag
```

**Edge case.** Renovate or Dependabot opens the update PRs on the R-SEC-60 cadence; automation plus review is how the lockfile stays current instead of stale and feared.

### R-SEC-38. Load third-party scripts with SRI and allowlisted origins

**Statement (BLOCK).** Every third-party script or stylesheet reference MUST carry an `integrity` attribute matching the pinned version and MUST load from an allowlisted origin; floating paths (`/latest/`, rotating bundles) MUST NOT be referenced directly. Vendors whose bundles genuinely rotate get a documented exception: a first-party proxy that pins and re-serves the bundle, with owner and review date recorded.

**Rationale.** A compromised CDN is a script running in your origin with your users' sessions in reach. Subresource integrity (law 3, containment) makes that compromise inert: the browser refuses bytes that do not match the hash.

**Verify.** Search the built HTML for external `src` and `href`: each has `integrity=`, an allowlisted origin, and a pinned version path. A CDN script without a hash is the canonical S2 finding; `/latest/` is the canonical way it hides.

Good:

```html
<script
  src="https://cdn.jsdelivr.net/npm/chart.js@4.4.1/chart.umd.min.js"
  integrity="sha384-QJ4HFTsUahDRmPghe4m9dkvAow31TUaE1jgvHUQZhb26RvQivB0vXNoXKpMk"
  crossorigin="anonymous"
  defer></script>
<!-- pinned version, verified bytes, allowlisted origin -->
```

Bad:

```html
<script src="https://cdn.example.com/jquery/latest/jquery.min.js"></script>
<!-- no hash, floating version, origin decided by whoever edits the page next -->
```

**Edge case.** SRI breaks on every vendor re-bundle; that friction is the feature. When a vendor rotates continuously, move the hash check into the proxy that fetches and serves the bundle first-party, and record the exception in the R-SEC-05 inventory.

### R-SEC-39. Vet new dependencies before adoption and record the decision

**Statement (WARN).** A new dependency, and its notable transitive weight, MUST be checked before adoption: maintenance activity, known vulnerabilities, install scripts, requested permissions and scopes, license, and whether the standard library or an existing dependency already covers the need. The decision and its reason are recorded in the PR text or the dependency doc.

**Rationale.** Every package is surface added on your behalf (law 13) and a tenant in your build. Vetting is cheap at adoption time and expensive after the package is load-bearing.

**Verify.** New entries in the lockfile diff carry a vetting note (PR text or doc row). Zero notes on new dependencies is a finding; a note that says only "popular" is half a finding.

Good:

```text
PR note: adds zod@3.23.8 for request schema validation (R-SEC-24).
- maintained: 12 releases in 6 months, no open CRITICALs
- no install scripts, no postinstall network calls
- MIT license; zero transitive dependencies
- stdlib alternative considered and rejected: none adequate
```

Bad:

```text
# "npm i left-pad-2" merged with no note.
# Six months later nobody knows why it is there or who approved it.
```

**Edge case.** Dev-only tooling gets a lighter check but still a note: build machines hold deploy secrets (R-SEC-31), so a compromised dev dependency is a production problem.

### R-SEC-40. Scope embedded frames, widgets, and SDKs with allowlists and sandboxing

**Statement (WARN).** Iframes and embedded widgets MUST carry `sandbox` with the minimal token set and `allow` limited to the capabilities the widget needs; `frame-ancestors` controls who may embed your pages; `postMessage` handlers MUST validate `event.origin` against an allowlist and schema-parse the payload before use. Cross-site contexts that need cookies document the SameSite=None decision (R-SEC-18), and SDK keys are the least-scoped the vendor offers (R-SEC-04).

**Rationale.** Embeds are trust boundaries in disguise (law 9): the widget runs with your page's authority unless the browser is told otherwise, and message channels are an injection sink that looks like plumbing.

**Verify.** Every iframe in the diff lists `sandbox` and `allow`; every message listener checks origin before touching data; the CSP carries `frame-ancestors`; vendor SDK keys are checked against the R-SEC-04 map for scope.

Good:

```html
<iframe src="https://maps.vendor.example/embed" sandbox="allow-scripts"
        allow="geolocation" referrerpolicy="no-referrer"
        title="Store locator"></iframe>
<script>
  window.addEventListener('message', ev => {
    if (!ALLOWED_ORIGINS.includes(ev.origin)) return;  // untrusted until proven
    const msg = embedMsgSchema.safeParse(ev.data);
    if (!msg.success) return;
    handleEmbed(msg.data);
  });
</script>
```

Bad:

```html
<iframe src="https://widget.vendor.example"></iframe>
<!-- full capabilities, unknown origin, and a message handler that trusts it -->
```

**Edge case.** `sandbox` without `allow-scripts` breaks most real widgets; remove tokens one at a time and re-test on every vendor SDK upgrade, because vendors add capabilities quietly between versions.

### R-SEC-41. Scan dependencies in CI and remediate inside a written SLA

**Statement (WARN).** CI MUST run a vulnerability scanner on every build (OSV-Scanner source scan with a Trivy cross-check, per `sources/security-tooling-repos.md`), findings MUST be classified reachable versus present-only, and remediation SLAs MUST be written (for example CRITICAL 7 days, HIGH 30) with dated, owned exceptions. Law 14's clock runs on the calendar, not on mood (PR-061).

**Rationale.** A scanner nobody configured to fail is a screensaver; an SLA nobody wrote is an excuse generator. Written deadlines are what turn scanning into patching.

**Verify.** The CI log shows the scan on this build; the SLA document exists; the oldest open CRITICAL is inside its SLA or carries a dated exception with an owner. A CRITICAL older than the SLA with no exception is a WARN that escalates on repeat.

Good:

```yaml
# ci.yml - the build fails when the SLA class finds something new
- run: osv-scanner --lockfile=package-lock.json --format=table
- run: trivy fs --scanners vuln --severity HIGH,CRITICAL .
# SLA (SECURITY.md): CRITICAL 7d, HIGH 30d
# exceptions: dated, owned, reviewed at the R-SEC-60 cadence
```

Bad:

```yaml
# scanner installed, never configured to fail the build
# CRITICAL CVE-2023-4421 "on the backlog" since 2023
```

**Edge case.** No-patch situations get a written mitigation: disable the reachable path, vendor a patched fork, or swap the dependency. "Waiting" alone is not a plan; it is a date the SLA already passed.

### R-SEC-42. Authenticate and verify every webhook and vendor callback

**Statement (BLOCK).** Inbound webhooks MUST verify a signature (HMAC compared in constant time, R-SEC-20) or an authenticated channel before any parsing beyond transport safety; event types MUST be allowlisted; payloads MUST be schema-parsed (R-SEC-24), never trusted; processing MUST be idempotent on event id (R-SEC-30) because vendors retry. Outbound webhook deliveries are signed too (PR-059).

**Rationale.** Webhook endpoints are authenticated endpoints with another door. "The vendor is big" is not authentication (law 11): anyone on the internet can POST to a public URL, and payload trust is how fake payment events move money.

**Verify.** Replay a captured webhook: rejected or deduplicated. Tamper one body byte: signature fails. Send an unknown event type: ignored with a 2xx-with-note or a 400, never processed. Then confirm the outbound side signs its deliveries.

Good:

```js
app.post('/hooks/payments', express.raw({ type: 'application/json' }), (req, res) => {
  const sig = req.header('x-signature');
  if (!verifyHmac(req.body, sig, secrets.hooks.signing_secret)) {
    return res.sendStatus(401);                       // R-SEC-20 compare
  }
  const event = webhookSchema.parse(JSON.parse(req.body));   // allowlisted types
  return idempotentHandle(event);                    // R-SEC-30 on event.id
});
```

Bad:

```js
app.post('/hooks/payments', (req, res) => {
  if (req.body.status === 'paid') markOrderPaid(req.body.orderId);
  // anyone on the internet is the vendor now
});
```

**Edge case.** Vendors without signatures: wrap the channel in mutual authentication (IP allowlist plus mTLS or a shared-secret header you verify), document the weakness in the threat model, and keep the upgrade path named. The boundary gets its R-SEC-03 row either way.

## 9. Headers and transport (R-SEC-43 to R-SEC-48)

Laws behind this group: 2 (fail-safe defaults), 3 (defense in depth), 12 (authorization is a server concern). This group implements gate item S5: the browser-facing and wire-facing posture that no single application bug can undo. The recurring shape: headers are policy the browser enforces for you, transport is the floor everything else stands on, and configuration drift is the attack vector nobody ships on purpose.

### R-SEC-43. Serve HTTPS everywhere and enforce HSTS

**Statement (BLOCK).** All traffic MUST be HTTPS; `Strict-Transport-Security` MUST be sent on every response with a `max-age` of at least 180 days plus `includeSubDomains` (and `preload` once the whole domain tree is committed); plain-HTTP requests MUST redirect before any application logic runs; the built output MUST contain no same-origin `http://` resource references. Mixed content is a failure, not a warning.

**Rationale.** TLS termination is the floor; HSTS is the only header the browser remembers between visits, which is what kills downgrade-and-cookie attacks on the next visit (law 2: the safe state persists).

**Verify.** Request the HTTP and HTTPS forms of every host in the deliverable: the redirect comes first and the header is present on the HTTPS side; scan the built output for `http://` references to same-origin resources; staging gets the same header set as production.

Good:

```nginx
# edge config: every host, staging included
server {
  listen 443 ssl;
  add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
  add_header X-Content-Type-Options "nosniff" always;
}
# plain http answers one thing only: the redirect
server { listen 80; return 301 https://$host$request_uri; }
```

Bad:

```text
# HSTS on the marketing domain only; app.example.com answers
# plain http happily for "internal tools"
# max-age=0 "while we sort out the certificate" - three quarters ago
```

**Edge case.** `preload` is a commitment with slow revocation: send it when every subdomain - including ones other teams will add next year - can be HTTPS, and keep the inclusion review on the R-SEC-60 calendar.

### R-SEC-44. Ship a strict CSP with nonces and no unsafe-inline scripts

**Statement (BLOCK).** Every HTML response MUST carry `Content-Security-Policy`; `script-src` uses nonces or hashes plus `strict-dynamic`; `unsafe-inline` and `unsafe-eval` MUST NOT appear for scripts; `style-src` may be relaxed with a written reason; violation reports are collected somewhere real. Inline event handlers (`onclick=`) in templates fail this rule on sight.

**Rationale.** CSP is the containment layer (law 3) that catches what sanitizers (R-SEC-07) and code review miss, including the dependency-injected script nobody wrote. It is the only control that works when everything upstream has already failed.

**Verify.** Check headers per HTML route; run a smoke pass with the console open and clear all violations; grep templates for inline handlers. A `report-only` policy is allowed only as a dated migration state, not as a permanent residence.

Good:

```text
Content-Security-Policy: default-src 'self';
  script-src 'self' 'nonce-4Rnd0mB1' 'strict-dynamic';
  style-src 'self' 'unsafe-inline';   # reason on file: design tokens
  img-src 'self' data:;               # reviewed image data URIs only (R-SEC-09)
  object-src 'none'; base-uri 'self';
  frame-ancestors 'self'; report-to csp-endpoint
```

Bad:

```text
Content-Security-Policy: script-src 'self' 'unsafe-inline' 'unsafe-eval'
# "because the analytics snippet needs it" - then the CSP protects nobody
# from the snippet's supply chain, which is exactly who it is for
```

**Edge case.** Legacy pages migrate through `Content-Security-Policy-Report-Only` with a deadline on the calendar (R-SEC-60); report-only forever is a WARN finding, because a policy that never bites is decoration.

### R-SEC-45. Send the full security header baseline on every response

**Statement (WARN).** Every response carries the baseline: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` or stricter, frame controls (`frame-ancestors` in CSP, `X-Frame-Options` for legacy clients), `Permissions-Policy` denying unused powerful features, and the Cross-Origin-Opener-Policy / Resource-Policy pair where browser support allows. An absent header needs a written reason, not an omission.

**Rationale.** These headers are one-line controls with real effect: nosniff kills MIME confusion, referrer policy stops URL tokens (R-SEC-53) from leaking to third parties, and COOP/COEP contain cross-window attacks. Cheap insurance is still insurance (law 3).

**Verify.** Header check per route class (HTML, API, static assets); each absent header cites a reason in the report; framework defaults are re-diffed on every major upgrade, because defaults move.

Good:

```text
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=(self)
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Resource-Policy: same-origin
X-Frame-Options: DENY      # legacy clients; CSP already carries frame-ancestors
# set at the edge; per-route overrides live in config next to the route
```

Bad:

```text
# only CORS is configured. The referrer header carries full URLs
# with reset tokens straight to every third-party link target,
# and any site can frame the app for clickjacking.
```

**Edge case.** Set the baseline at the edge or gateway for uniformity and override per route; per-route overrides live in config next to the route, not in a README paragraph nobody diffs.

### R-SEC-46. Configure CORS as a server-side allowlist; narrow when credentials flow

**Statement (BLOCK).** `Access-Control-Allow-Origin` MUST be set by matching the request `Origin` against a server-side allowlist - never by echoing the header value; `Access-Control-Allow-Credentials: true` MUST NOT combine with a wildcard; preflight allowlists (methods, headers) carry only what the first-party client uses (PR-052).

**Rationale.** Reflected CORS with credentials turns every origin on the internet into the user: any page can read authenticated responses as the victim. The allowlist is a server-side decision, not a courtesy echo of whoever asked (law 12).

**Verify.** Send `Origin: https://evil.example` to each CORS route: the response must not echo it alongside credentials; read the code that sets ACAO - it matches against config, it does not interpolate the request header; wildcard use is confined to public, token-free routes.

Good:

```js
const ALLOWED = ['https://app.example.com', 'https://admin.example.com'];

app.use((req, res, next) => {
  const origin = ALLOWED.includes(req.headers.origin) ? req.headers.origin : null;
  if (origin) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');           // caches must key on it
  }
  next();
});
```

Bad:

```js
res.setHeader('Access-Control-Allow-Origin', req.headers.origin);
res.setHeader('Access-Control-Allow-Credentials', 'true');
// any origin on the internet is now "first-party"
```

**Edge case.** Public unauthenticated APIs may safely use `*`: document which routes are in that class and keep them token-free by design - Bearer-header auth lives in a separate, credentialed surface (R-SEC-29 edge case).

### R-SEC-47. Keep production configuration hardened and debug surfaces off

**Statement (BLOCK).** Production MUST run with debug and tooling endpoints off (stack traces, query logging, admin panels, interactive consoles), framework development mode off, default credentials removed, and stack traces in API responses replaced by generic errors with details server-side only (R-SEC-56). Environment differences are documented as a diff, not discovered as an incident.

**Rationale.** Debug surfaces are authenticated-equivalent doors into the server, and they get installed by default more often than by decision - law 2 inverted, because most frameworks' default state is generous. Hardening is a diff you keep, not a mood.

**Verify.** Diff dev versus production configuration and list intentional deltas; probe known debug paths on the production build (they 404); trigger one representative error and confirm the client sees a generic message while the server log carries the detail.

Good:

```yaml
# prod config diff - documented, reviewed, kept
environment: production
debug_toolbar: off
verbose_errors: off            # detail goes to the server log only (R-SEC-56)
default_credentials: removed
admin_panel: off               # reached through VPN + SSO instead
swagger_ui: off                # the OpenAPI spec is internal docs, not a route
```

Bad:

```yaml
# "same image everywhere" - plus FLASK_ENV=development someone set
# in 2023, an open /debug/vars, stack traces in every 500, and
# admin/admin on the staging replica that faces the internet
```

**Edge case.** Incident-time debug toggles get an expiry: a feature flag that auto-offs after N hours plus an audit entry (R-SEC-56). Debug flags without TTLs become permanent residents with production keys.

### R-SEC-48. Mark sensitive responses no-store; keep caches honest

**Statement (WARN).** Responses carrying personal data, session-bound decisions, or tokens MUST send `Cache-Control: no-store` (or `private` with a short, reasoned `max-age`); public assets declare long `max-age` with versioned, immutable URLs; CDN and service-worker rules match the origin's intent for each route class.

**Rationale.** The cache is a copy the application no longer controls: shared proxies, CDNs, and the browser keep serving whatever was cached, to whoever asks next. A cached account page is a data leak with a TTL (law 9: copies leave your mediation).

**Verify.** Inspect `Cache-Control` per route class; confirm authenticated, personal-data routes are `no-store` and the CDN config excludes them; check service workers and client-side caches follow the same rule (token storage per R-SEC-53).

Good:

```text
GET /account          -> Cache-Control: no-store
GET /api/orders/:id   -> Cache-Control: no-store
GET /api/me           -> Cache-Control: no-store
GET /assets/app.*.js  -> Cache-Control: public, max-age=31536000, immutable
# CDN config: authenticated paths excluded from caching entirely
```

Bad:

```text
# CDN caches /account for 60 seconds "for performance".
# User B's account page served to user A: a data leak with a TTL,
# invisible in logs because the CDN answered before the app ran.
```

**Edge case.** Server-side memoization is fine - it is not a shared copy outside your control. The rule bites where a cache lives beyond your authorization checks: CDNs, shared proxies, browsers.

## 10. Privacy (R-SEC-49 to R-SEC-54)

Laws behind this group: 1 (least privilege), 8 (psychological acceptability), 13 (attack surface). This group implements gate item S6: personal data is a liability with feelings, and privacy is least privilege applied to data. The recurring shape: collect less, say honestly what happens to it, enforce the promise in code, and give people working exits.

### R-SEC-49. Collect the minimum personal data; every field justifies itself

**Statement (WARN).** Every personal-data field this change introduces (column, event property, form input) names the feature that consumes it, and the field ships together with that feature. Fields collected "for later" are cut. When the consuming feature dies, the field goes with it (R-SEC-36), not after the next audit.

**Rationale.** Data you never collected cannot leak, cannot be subpoenaed, and cannot drift out of sync with its purpose - law 1 applied to storage. The cheapest compliance control is an empty column.

**Verify.** Each new personal-data field cites its consumer in the PR text; fields without a consumer in the diff are findings; sunset features are checked for orphaned fields in the same change.

Good:

```ts
// signup: email only - the activation email is the consumer
const signup = z.object({
  email: z.string().email().max(254),
});
// phone number requested in review and rejected: no feature consumes it yet
// each field's consumer is named in the PR text (this rule's verify step)
```

Bad:

```ts
// signup collects address, birthday, and government ID
// "we might need them for KYC someday"
// someday is not a feature; storage without a consumer is a liability (law 1)
```

**Edge case.** Regulatory minimums (KYC, invoicing) are legitimate consumers: cite the regulation in the field's justification so the next reviewer does not relitigate it.

### R-SEC-50. Enforce consent in code, not only in a banner

**Statement (WARN).** Where consent is required (tracking cookies, analytics, marketing pixels), nothing loads or fires before the consent signal; the choice is stored, honored on every page, and revocable from the same place it was given; declining is as easy as accepting (law 8). A banner without enforcement is a press release.

**Rationale.** The promise and the code must match - law 11 applied to privacy. Scripts that fire before the click make the banner an admission of guilt rather than a control, and "reject" harder than "accept" is a pattern regulators fine by name.

**Verify.** Load the page with consent declined and the network tab open: no tracking requests fire, no identifiers are set; accept, revoke, reload - the state persists; both buttons are one click and the same size.

Good:

```js
const consent = readConsent();               // stored choice, per category

if (consent.analytics) loadAnalytics();      // nothing loads before the signal
if (consent.marketing) loadPixels();

// banner renders Accept and Reject as equal, adjacent buttons;
// revocation lives in the same panel as the original choice
```

Bad:

```js
loadAnalytics();                             // fires on page load, banner or not
// the banner says "we respect your privacy" while the pixel
// counts the visit; reject is a modal with six toggles off by default
```

**Edge case.** Strictly necessary storage is exempt - classify it in writing (what, why, lifetime), because "necessary" is a category you define and a regulator re-reads.

### R-SEC-51. Provide working export and erasure paths for personal data

**Statement (WARN).** The deliverable states how a person obtains their data and how erasure propagates (primary store, replicas, caches, exports, backups per R-SEC-36, vendor processors per R-SEC-52), and both paths are tested with a real account in staging - not described in a policy document and assumed.

**Rationale.** A privacy right that requires a support ticket and a week is a promise, not a control (law 15: the process has to exist in the system, not in the handbook). Tested paths survive reorganizations; assumed ones do not.

**Verify.** Run export and erasure for a seeded account: the export arrives complete and machine-readable; erasure removes the data in every store the map lists; vendors receive deletion calls or have documented SLAs; the response time is measured and stated.

Good:

```js
// erasure job: fan-out with per-store confirmation
const results = await erasure.run(userId, { stores: STORE_MAP, vendors: VENDOR_MAP });
if (results.pending.some(r => !r.confirmed)) schedule.retry(results.pending);
audit.log({ action: 'gdpr.erase', actor: 'self-service', object: userId });
```

Bad:

```text
# Privacy policy: "Users may request deletion at any time."
# Implementation: an email address that forwards to a former intern,
# and a spreadsheet where the requests go to wait.
```

**Edge case.** Backups cannot be edited in place: the documented rotation window is the honest answer, and it appears in user-facing text (R-SEC-36 edge case). Pretending live deletion from immutable media is a finding about honesty, not storage.

### R-SEC-52. Document every vendor data flow before the data flows

**Statement (WARN).** Personal data sent to a third party (SDKs, processors, crash reporters, CDNs carrying PII in URLs) has a documented row before first send: vendor, data categories, purpose, retention, region, deletion path. New vendor means new row plus review; the runtime network log is cross-checked against the rows - R-SEC-05 inventories the calls, this rule inventories the data.

**Rationale.** A vendor is a permissive trust boundary for data (law 13): once personal data crosses, your incident surface includes their breach. Unlisted flows are the ones that surface in someone else's breach notification.

**Verify.** Capture requests carrying personal data (network log, egress audit) and match each against a documented row; an unmatched flow is a finding and stops until documented; rows without a deletion path are half-findings.

Good:

```yaml
vendors:
  - name: crash-reporter.example
    data: [device_id, app_version, sanitized_stack]   # no emails, no content
    purpose: crash diagnosis
    retention: 90 days
    region: eu-west
    deletion: API call + quarterly purge confirmation
    reviewed: 2026-01 (owner: platform)
```

Bad:

```yaml
# network log: the crash reporter uploads the user's email and
# the last screen's contents. The vendor list has one row:
# "analytics?" - probably is not documentation either.
```

**Edge case.** Incidental flows count: referrer headers carrying tokens to third-party link targets are a data flow - fix them at the source with R-SEC-53 and the Referrer-Policy (R-SEC-45), then mark the row resolved.

### R-SEC-53. Keep personal data out of URLs, referrers, and client storage

**Statement (BLOCK).** Personal identifiers, email addresses, and tokens MUST NOT travel in URLs (path, query, or fragment), MUST NOT leak through referrer headers, and MUST NOT sit in localStorage or sessionStorage when a session cookie or memory-scoped token works. Reset and invitation links carry single-use high-entropy tokens (R-SEC-21) with short TTL - never the email plus a guessable code.

**Rationale.** URLs are the least contained data format there is: browser history, proxy and CDN logs, referrer headers, screenshots, and shoulder surfing all copy them (law 9). Client storage is readable by any XSS that ever happens; authority cookies (R-SEC-18) are not.

**Verify.** Grep routing and template code for identifiers in paths and queries; check `Referrer-Policy` (R-SEC-45); search client storage writes for tokens and identifiers; request a reset link and confirm it carries a random token, not profile data.

Good:

```js
// session-bound, POST, identity in the auth layer - not the URL
router.post('/orders', requireSession, createOrder);
// reset link: /reset/<token from crypto.randomBytes(32)>, TTL 15 min, single use
// client keeps only non-authority UI state; tokens live in the session cookie
```

Bad:

```js
// GET /reset?email=ann@example.com&code=482913
localStorage.setItem('auth', token);        // any XSS reads it forever
// the email travels in the URL into analytics, history, and referrers
```

**Edge case.** Shared deep links to documents are a product decision, not an accident: UUID v4 or better, no enumerable sequence, an expiry, audit logging (R-SEC-56), and the trade-off written in the threat model.

### R-SEC-54. Pseudonymize telemetry and bound its retention

**Statement (WARN).** Analytics and product telemetry use pseudonymous identifiers (never email, phone, or government IDs), carry no raw content fields, and obey a documented retention window enforced by a purge job that actually runs. Server-side detection logging stays minimal and separate - the collision between privacy and detection logging is worked through in `laws/security-laws.md` section 16.12.

**Rationale.** Telemetry is the data store nobody remembers owning and everyone reads eventually; pseudonymization plus retention bounds keep it analysis-useful and breach-boring (law 1: the analyst gets what the analysis needs, not the person).

**Verify.** Sample real telemetry events: no direct identifiers, no content dumps; the retention config exists, and the purge job's last run is logged with a row count; the identifier scheme documents its rotation.

Good:

```js
track('checkout_step', {
  anon_id: pseudonym(session.id),    // rotates quarterly, keyed server-side
  step: 2,
  // no email, no name, no cart contents - just the funnel shape
});
```

Bad:

```js
track('checkout_step', { email: user.email, name: user.name,
  cart: JSON.stringify(cart), keystrokes: buffer });
// retention: "forever, in the vendor's dashboard, and in our export"
```

**Edge case.** Pseudonymization is not anonymity: the mapping key is itself a secret (R-SEC-31) with its own rotation (R-SEC-32), or the pseudonym is a person with extra steps.

## 11. Abuse resilience and operations (R-SEC-55 to R-SEC-60)

Laws behind this group: 15 (security is a process), 14 (the patching clock), 2 (fail-safe defaults), 4 (economy of mechanism). This group implements gate item S7: the system under load, under attack, and under ownership change. The recurring shape: bound everything, log what matters, fail closed, and put the maintenance on a calendar with names on it.

### R-SEC-55. Rate-limit every expensive or sensitive endpoint by default

**Statement (WARN).** Endpoints that are expensive (search, export, report generation) or sensitive (authentication per R-SEC-16, email sending, password reset) MUST carry server-side rate limits keyed by the cheapest stable identity available (user, session, source IP, in that order), enforced inside the handler - not only at the edge proxy, where batching and aliasing bypass them.

**Rationale.** Unbounded endpoints are free denial-of-service: against you when attacked, against your bill when misused. Handler-level limits survive the bypasses that edge-only limits do not - R-SEC-16's GraphQL lesson generalizes to every batched protocol.

**Verify.** Burst-test in staging: 429s arrive before the expensive work runs (rejected requests cost limiter latency, not query latency); the limit key is not client-supplied; email endpoints count per recipient, not per request.

Good:

```js
// the limiter lives in the handler, keyed by a stable identity
const limit = limiter.per('user', { max: 10, window: '1h' });

app.post('/reports', limit, async (req, res) => {
  const budget = await costGuard.begin(req.user.id);   // bounded work per identity
  const report = await generate(req.body, { maxRows: 5000, maxSeconds: 10 });
  res.json(report);
});
```

Bad:

```js
// edge proxy has one global IP limit; the export endpoint
// streams 50 MB per request, unlimited per session
app.post('/exports', auth, exportAll);
// mail endpoint: 10,000 sends to one victim address, all "valid requests"
```

**Edge case.** Limits need headroom for legitimate bursts; couple them to the cost bounds of R-SEC-59 and prefer degradation (queued jobs, smaller pages) over hard refusal when the caller is authenticated and in good standing.

### R-SEC-56. Log security events for audit; alert on signals, not noise

**Statement (WARN).** Authentication successes and failures, privilege changes, step-up completions (R-SEC-22), admin configuration changes, and rate-limit trips are logged server-side with actor, action, object, timestamp, and request id. Logs contain no secrets and no full personal identifiers (R-SEC-54); alerts fire on signals you would want to know about tonight: credential-stuffing bursts, privilege grants outside process, mass exports.

**Rationale.** Detection is the control that works when prevention has already failed, and audit is how incidents become narratives instead of guesses (law 15). The alerting half is what makes the log more than a diary.

**Verify.** Perform one event of each class in staging and find the log line (fields present, no secret patterns - cross-check with the S3 scan); fire one alert rule end to end and time the delivery; confirm audit logs are append-only with their own access rules.

Good:

```js
audit.log({
  actor: req.user.id,
  action: 'role.grant',
  object: targetUser.id,
  request_id: req.id,
  ts: Date.now(),
  before: roleBefore, after: roleAfter,
});
// no tokens, no passwords, no session ids - identifiers and deltas only
```

Bad:

```js
console.log('user logged in', user);
// whole object: token, email, address, password hash
// alerts: "we keep an eye on the dashboard sometimes"
```

**Edge case.** The audit trail must survive the compromise it describes: append-only storage with separate credentials means an attacker with application control cannot erase their own entry (law 15 again - process over state).

### R-SEC-57. Fail closed when dependencies fail; degrade, never open

**Statement (BLOCK).** When an authorization check, policy engine, feature-flag service, or rate limiter cannot be reached, the default MUST be deny for security-relevant decisions; availability recovers through fallbacks that never widen access (cached decision with short TTL, queue-and-retry, read-only mode). Error branches that default to allow MUST NOT exist in authorization code paths.

**Rationale.** Fail-safe defaults (law 2) apply most when things break: an outage that silently opens every door is worse than an outage. The catch-block allow is also the shortest path from a resilience PR to an authorization hole.

**Verify.** In staging, stop the policy service and make requests: denied with a clear error, not served; search authorization code for `catch` blocks whose fallback is `next()` or `true`; confirm every fallback narrows or preserves the decision, never widens it.

Good:

```js
// the decision path: deny unless a fresh, scoped decision exists
async function authorize(req) {
  try {
    const d = await policy.check(req);
    cache.set(`pol:${req.user.id}`, d, 60);
    return d;
  } catch (err) {
    log.warn('policy_unavailable', { request_id: req.id });
    // short-TTL cached decision for low-risk reads only, else closed
    return cache.getFresh(`pol:${req.user.id}`, 60) ?? DENY;
  }
}
```

Bad:

```js
try {
  decision = await policy.check(req);
} catch (err) {
  return next();          // the outage just disabled authorization
}
```

**Edge case.** Distinguish reads from writes: a cached allow for a low-risk read with a short TTL can be a documented exception; writes and privilege decisions have no such exception, whatever the uptime dashboard says.

### R-SEC-58. Write incident runbooks for the failure modes you can name

**Statement (WARN).** For each threat-model row with a plausible incident (key leak, session farm, storage exposure, vendor breach), a runbook exists: the detection signal, the first containment step, the rotation and revocation paths, who declares, and who communicates. Runbooks get tested; an untested runbook is a note, a tested one is a control (law 15).

**Rationale.** Incidents are executed under adrenaline with incomplete information; the runbook is pre-decided thinking. The failure mode is not having no document - it is having a document whose revocation paths stopped existing two reorganizations ago.

**Verify.** Tabletop one runbook per quarter with notes recorded; during the drill, execute the rotation step in staging and confirm it works; check that named roles map to current people (on-call rotation, not hero names).

Good:

```markdown
# runbook: leaked service key
1. signal: scanner hit / vendor notification / usage anomaly alert
2. contain: revoke key in the manager (link); deploy overlap key (R-SEC-32)
3. assess: query audit log for the key's usage window (R-SEC-56 fields)
4. declare: on-call security lead owns the call; comms template linked
5. communicate: status page + affected tenants (query by key id)
6. review: rotate next-due dates; log the timeline; file follow-ups
```

Bad:

```markdown
# "escalate to Bob" - Bob left in March.
# Nobody knows where the revoke button is, and the alert
# that should have fired routes to a channel nobody reads.
```

**Edge case.** Runbooks link exact commands and dashboards (per `sources/security-tooling-repos.md` tooling) so 3 a.m. execution needs memory of nothing - not judgment about which of five similar keys is live.

### R-SEC-59. Bound request size, pagination depth, and query cost

**Statement (WARN).** Request bodies, batch sizes, pagination depth, filter combinations, and GraphQL complexity carry explicit server-side bounds, so one request costs at most a small constant times a normal request. Framework defaults are treated as inherited opinions, not decisions - law 4 applies to your CPU as much as your codebase.

**Rationale.** Unbounded requests are the denial-of-service that requires no botnet: one patient client with `page=9999999` or a 200 MB body can hold the database hostage. R-SEC-26 covers upload sizes; this rule covers everything else that scales.

**Verify.** Send maximum-depth pagination, an oversized batch, and an expensive filter combination: all rejected or degraded within the documented bounds; the bounds are explicit in config; the rejected request's latency is the validation path, not the query.

Good:

```js
const list = await db.order.findMany({
  where: orderFilter.parse(req.query),          // validated combination
  take: Math.min(Number(req.query.take) || 20, 100),   // hard page cap
});
// graphql: depth limit 6, max aliases 5, cost analysis enabled
// batches: /imports accepts max 500 rows, runs as a queued job
```

Bad:

```js
const page = Number(req.query.page) || 1;       // page=9999999 -> full scan
const rows = await db.order.findMany({
  skip: (page - 1) * 10 ** 6,
});
// batch import: no cap, runs inline, holds the connection open
```

**Edge case.** Legitimate bulk consumers get a documented batch API with its own limits and scheduling - not an unbounded loop hole in the same endpoint wearing a bigger page size.

### R-SEC-60. Put security maintenance on a calendar with owners

**Statement (NOTE).** Dependency updates (PR-061), key and secret rotation (R-SEC-32), access reviews (law 1), header and configuration drift checks (S5), and runbook tabletops (R-SEC-58) SHOULD have named owners and review dates on a calendar that every gate run consults. Undated maintenance items are wishes; the calendar is what makes security a process (law 15) instead of a launch-week event.

**Rationale.** Every rule in this catalog decays without maintenance: dependencies age (law 14), keys accumulate tenure, access grows, headers drift. The calendar is the mechanism that keeps the other fifty-nine rules true between gate runs.

**Verify.** The calendar exists with owners and dates; the last three entries carry evidence (merged update PR, rotation log, tabletop notes). An item that has slipped twice is promoted to a WARN finding at the next gate - slipping is a finding about the process, not the item.

Good:

```yaml
# maintenance.yml - consulted at every gate run
- item: dependency updates   owner: platform   cadence: weekly     ref: PR-061
- item: secret rotation      owner: security   cadence: quarterly  ref: R-SEC-32
- item: access review        owner: each-lead  cadence: quarterly  ref: law 1
- item: header drift check   owner: platform   cadence: per-upgrade ref: S5
- item: runbook tabletop     owner: oncall     cadence: quarterly  ref: R-SEC-58
```

Bad:

```yaml
# "We update things when something breaks."
# (something is currently broken)
```

**Edge case.** Automate what can be automated (update bots, rotation jobs, drift diffs) so the calendar holds only the human parts: review, drill, and the decision to accept a risk for one more quarter.

## 12. Tying the catalog to the Security Gate (S1-S7)

The gate in `collestro-secure.md` is the cadence; this catalog is the checklist the cadence runs. Law 15 (security is a process, not a state) is the reason this section exists: a rule checked once and never again is a snapshot, and snapshots rot. What follows maps all sixty rules onto gate items S1-S7 as defined in section 1.3 of `sources/security-tooling-repos.md`, states how a run consumes the map, and walks three deliveries end to end the way a reviewer would - findings, dispositions, verdicts, and the report lines each run ends in.

Two reading conventions for the mapping table. "Primary" rules are the acceptance criteria for that gate item on every change that touches its surface; each rule number is primary for exactly one item, so a finding always has one first home. "Supporting" rules are cross-links: they belong to another item first, but they earn a check here whenever the surface map shows their subject - a CDN script under S2 also triggers the CSP questions of S5, and an export endpoint under S4 also answers S7's limits questions.

### 12.1 The mapping table

| Gate item | Scope | Primary rules | Supporting rules |
|---|---|---|---|
| S1 | Untrusted input handling | R-SEC-01, R-SEC-02, R-SEC-07 to R-SEC-14, R-SEC-23 to R-SEC-25, R-SEC-42 | R-SEC-44, R-SEC-45, R-SEC-46, R-SEC-55, R-SEC-59 |
| S2 | Dependencies and third-party code | R-SEC-05, R-SEC-37 to R-SEC-41, R-SEC-60 | R-SEC-42, R-SEC-52, R-SEC-58 |
| S3 | Secrets, crypto, and storage | R-SEC-04, R-SEC-20, R-SEC-21, R-SEC-31, R-SEC-32, R-SEC-34 to R-SEC-36 | R-SEC-33, R-SEC-54, R-SEC-58 |
| S4 | Authentication and authorization | R-SEC-06, R-SEC-15 to R-SEC-17, R-SEC-19, R-SEC-22, R-SEC-27 to R-SEC-30, R-SEC-33 | R-SEC-20, R-SEC-21, R-SEC-46, R-SEC-51, R-SEC-55 |
| S5 | Configuration and transport | R-SEC-18, R-SEC-43 to R-SEC-48 | R-SEC-26, R-SEC-37, R-SEC-40, R-SEC-53 |
| S6 | Secure design | R-SEC-03, R-SEC-49 to R-SEC-54, R-SEC-57 | R-SEC-22, R-SEC-36, R-SEC-58 |
| S7 | Logging, error handling, resilience | R-SEC-26, R-SEC-55, R-SEC-56, R-SEC-58, R-SEC-59 | R-SEC-16, R-SEC-30, R-SEC-47, R-SEC-48, R-SEC-54, R-SEC-60 |

Read by expansion, the primary column covers all sixty rules exactly once: S1 fourteen, S2 seven, S3 eight, S4 eleven, S5 seven, S6 eight, S7 five. The supporting column is deliberately redundant - real findings rarely respect group boundaries, and the cross-links are how a reviewer moves from "this webhook is unsigned" (S1, R-SEC-42) to "and the vendor needs a data row" (S6, R-SEC-52) without leaving the table.

When this catalog and the gate disagree on severity, section 2's rule holds: the stricter label wins until the skill text is updated. When a rule seems wrong for a context, argue from the law behind it (each group header names its laws); if the law agrees, the exception is written down - owner, date, scope - not silently skipped.

### 12.2 How a gate run consumes the catalog

1. Map the surface first with R-SEC-01 to R-SEC-06. The map decides which rules are applicable; N-A is a written verdict with a reason, not a silent skip.
2. Walk the gate items S1 to S7 in order. For each item, its primary rules are acceptance criteria for this change; its supporting rules are checked when the map shows their subject.
3. For each rule, run the Verify method and record pass, fail, or N-A with the rule ID. Evidence is the method's output - a header, a replay, a scanner line - not a restatement of the rule.
4. Apply section 2's severity behavior: BLOCK stops handover until fixed or disclosed at the top of the reply with an owner and a date; WARN is fixed or disclosed in the report; NOTE is recorded.
5. Cite failures as gate item, rule ID, one line of evidence: "S3, R-SEC-31: webhook signing secret in committed .env.test, Gitleaks hit at line 12".
6. Wire each finding to its fix: the rule's Good snippet is the fix shape, and the re-run covers only the failed rule's Verify method.
7. Exceptions follow the rule's edge case. If the edge case describes your situation, the exception path is already written; if not, the exception needs an owner, a date, and an argument from the law behind the rule.
8. Re-run the gate on every release that touches the mapped surface, and re-map when the surface grows (law 13). The gate is a release checklist, not an annual ritual (law 15).
9. Close the run by feeding the calendar (R-SEC-60): anything that slipped, any WARN disclosed twice, and any exception that expired this cycle becomes next run's first suspect.
10. End with the report line the gate's closing step expects: per-item rollup, BLOCK and WARN counts, and the evidence bundle - the run is not done until the report can be read without the reviewer in the room.

### 12.3 Worked gate run 1: checkout with payments

Context: a storefront adds a checkout flow - coupon field, order notes, hosted payment fields from a vendor SDK, an order history page, and a webhook receiver for payment events. Two-week change, three services touched.

Surface map (R-SEC-01/02):

- Routes: POST /cart/coupon (string, untrusted), POST /checkout (JSON schema v1, untrusted), GET /orders/:id (session user, ownership check), POST /hooks/payments (vendor, HMAC-signed).
- Third-party: payment SDK script from the vendor CDN (SRI candidate), hosted card fields in an iframe (R-SEC-40).
- Secrets: vendor publishable key (client-safe, on the map), webhook signing secret (server-only).
- New stores: order PDFs in object storage (private-by-default candidate).

Run, by gate item:

- S1: R-SEC-24 PASS (strict coupon schema); R-SEC-07 PASS (order notes as text); R-SEC-11 PASS (queries bound). R-SEC-42 FAIL - the webhook compared the signature with `===` (R-SEC-20 cited too); fixed with `timingSafeEqual`, replay test green.
- S2: R-SEC-38 FAIL - the vendor SDK loaded without integrity; the bundle rotates, so the R-SEC-38 edge-case path applies: first-party proxy pins the bundle, exception recorded in the R-SEC-05 inventory. PASS on re-run.
- S3: R-SEC-31 FAIL - webhook signing secret found in a committed `.env.test`; rotated (R-SEC-32), history cleaned, scanner green on re-run. R-SEC-35 PASS - order PDFs served via 15-minute signed URLs.
- S4: R-SEC-29 PASS (purchase via POST with CSRF); R-SEC-30 PASS (idempotency key on payment initiation); R-SEC-22 WARN - stored-card charge skipped step-up; disclosed in the report, ticket scheduled with the law 8 friction budget in mind.
- S5: R-SEC-43 PASS (HSTS present on the new checkout subdomain); R-SEC-44 PASS (nonce CSP on checkout and order pages); R-SEC-48 PASS (`no-store` on order history).
- S6: R-SEC-53 FAIL - sequential order IDs in URLs; replaced with CSPRNG identifiers (R-SEC-21). PASS on re-run. R-SEC-40 PASS - card fields iframe is the vendor's hosted, scoped embed; `allow` list minimal.
- S7: R-SEC-55 PASS (purchase rate-limited per user); R-SEC-56 PASS (payment events audited without PAN data).

Verdict: handover allowed after the BLOCK findings were fixed and re-verified; the report opens with the R-SEC-22 disclosure. Four rules failed first pass - the webhook door, the vendor bundle, the leaked test secret, and the enumerable order ID - and none of the four was visible without the catalog's Verify methods.

Report excerpt:

```text
Verdict: PASS after fix. 2 BLOCK re-verified green; 1 WARN disclosed.
Disclosed: R-SEC-22 stored-card step-up deferred - owner: payments lead,
due: next sprint. Evidence: webhook replay log, gitleaks report,
proxy bundle hash record (S1/S2/S3).
```

### 12.4 Worked gate run 2: admin analytics export

Context: an internal tool adds per-tenant analytics export (CSV, up to 90 days) and introduces an "analyst" role between user and admin, with a worker service reading the analytics store. Access-control change plus a new data path - the heaviest S4 load in this file's examples.

Surface map (R-SEC-01/02):

- Routes: POST /exports (schema, role-gated), GET /exports/:id/download (ownership check).
- Boundaries: one new service hop (worker to warehouse) - threat model row required.
- Secrets: warehouse service token (server-only, rotation due).
- New stores: export bucket (public-read risk: template inheritance).

Run, by gate item:

- S4: R-SEC-06 PASS (actor-action matrix written before routes; the analyst row maps to a policy gate plus tests). R-SEC-17 FAIL - revoking the role left existing sessions alive; sessions now invalidated on role change. R-SEC-19 PASS (service token pinned to issuer, audience, algorithm). R-SEC-22 PASS (export requires fresh auth within 5 minutes).
- S1: R-SEC-24 PASS (export params schema-parsed); R-SEC-23 PASS (server re-validates the date range); R-SEC-25 PASS (tenant identifiers normalized before lookups).
- S3: R-SEC-34 PASS (export files encrypted under a warehouse-side key). R-SEC-35 FAIL - the export bucket carried a public-read policy copied from a template; lockdown applied, signed URLs issued instead.
- S5: R-SEC-46 PASS (CORS allowlist excludes the export origin; downloads are same-origin); R-SEC-48 PASS (`no-store` on download responses).
- S6: R-SEC-03 PASS (new boundary row in the threat model, controls named); R-SEC-49 PASS (export columns reviewed: no fields without a consumer).
- S7: R-SEC-55 FAIL - export endpoint unthrottled; per-tenant limit added (10 per day, 4 concurrent). R-SEC-56 PASS (audit line per export: actor, tenant, range). R-SEC-59 WARN - deep pagination capped at 100 rows per page; disclosed.

Verdict: PASS with one disclosed WARN. The run caught the copied bucket policy and the surviving sessions - the two findings most likely to become next quarter's incident, which is R-SEC-36's point about copies outliving their deletes.

Report excerpt:

```text
Verdict: PASS. 1 WARN disclosed (R-SEC-59 pagination cap raised from
proposal; bounded, documented). Fixed and re-verified: R-SEC-17, R-SEC-35,
R-SEC-55. Evidence: session invalidation test, bucket policy diff,
throttle burst log (S4/S3/S7).
```

### 12.5 Worked gate run 3: marketing landing page with A/B tests

Context: a campaign landing page - a lead form (email only), an A/B framework injecting variants client-side, two analytics tags, and a testimonial carousel iframe. Static page plus one form handler; no server secrets. The lightest-looking delivery in the file, and the one where the privacy rules did the heaviest work.

Surface map (R-SEC-01/02):

- Routes: POST /leads (schema). Static assets from the CDN.
- Third-party: A/B framework (proxied first-party), analytics (consent-gated), carousel iframe (vendor origin).
- Cookies: consent-managed analytics identifiers only.
- No new stores; no server-side secrets touched.

Run, by gate item:

- S1: R-SEC-09 PASS (UTM parameters parsed and rendered as text; no unvalidated URLs reach href); R-SEC-23 PASS (email validated server-side); R-SEC-24 PASS (lead schema strict, unknown fields rejected).
- S2: R-SEC-05 PASS (all origins inventoried with reasons). R-SEC-38 FAIL - the analytics tag referenced `/latest/`; pinned version plus integrity hash applied. R-SEC-40 WARN - the carousel iframe lacked `sandbox`; tightened to `allow-scripts` only.
- S5: R-SEC-44 WARN - CSP is report-only until the A/B framework supports nonces; dated exception (two sprints, named owner) tracked on the R-SEC-60 calendar. R-SEC-45 PASS (baseline headers at the edge).
- S6: R-SEC-50 FAIL - analytics fired before consent on the control variant; the loader now gates on the consent signal and the reject path was tested with the network tab open. R-SEC-49 PASS (email only). R-SEC-54 PASS (pseudonymous funnel ids, 12-month retention, purge job running).
- S7: R-SEC-55 N-A - static page; the lead endpoint is rate-limited at the edge, with the reason documented. An N-A with evidence, not silence.

Verdict: handover after the consent BLOCK fix; two WARNs disclosed (the CSP migration window and the initially loose iframe). Here the gate's privacy and third-party questions did the work - the banner-without-enforcement pattern would have shipped without R-SEC-50's network-tab check.

Report excerpt:

```text
Verdict: PASS after fix. 1 BLOCK re-verified (R-SEC-50 consent gate,
reject path tested); 2 WARN disclosed with owners and dates (R-SEC-44
report-only window, R-SEC-40 iframe sandbox tokens). Evidence: network
logs for both consent states, tag inventory, CSP report sample (S2/S5/S6).
```

### 12.6 What the three runs have in common

First, every failure lived at a boundary the surface map almost missed: a webhook door, a copied bucket policy, a consent signal, a vendor bundle. The rules that fired were rarely the ones the change description made sound urgent; the map, not the changelog, decides where to look.

Second, every fix was rule-shaped: the Good snippet was the fix, and the re-run covered exactly the failed Verify method. Nobody redesigned anything. The catalog's value is that the repair is usually smaller than the debate about the repair.

Third, the disclosures were few, dated, and owned. A WARN with an owner and a date is a plan; the same WARN without them is a hope. The runs produced at most one disclosed WARN each, because most findings were cheaper to fix than to defend.

Fourth, the runs stayed short. None exceeded an afternoon once the map existed. The expensive part of security review is rediscovering what to check; the catalog's job is to make that part zero.

### 12.7 Cadence: the catalog between gate runs

The gate runs per release; the calendar (R-SEC-60) runs between releases. Dependency updates land weekly, rotations fire on their dates, drift checks re-diff framework upgrades, and tabletops exercise the runbooks. A rule that keeps passing quietly is not a wasted check - it is the reason the surface did not grow a finding.

When the surface grows, re-map before re-running: law 13 means every new endpoint, vendor, and store is a new row, and possibly a newly applicable rule. Rules that were N-A on the last run get re-judged against the new map - an N-A is a verdict about a surface, and surfaces change.

The catalog is versioned with the skill. A rule that can no longer be verified gets rewritten or retired at a gate run, by the same bar section 1 sets for new rules: statement, rationale, verification, good and bad shape, edge case. Sixty rules is not a magic number; it is where this catalog stopped being written and started being run.

The catalog ends where it began: the surface map decides, the rules check, the laws explain, and the gate runs again on the next release.

### 12.8 The reviewer's quick reference

The mapping table is the contract; this is the short card a reviewer carries into the code - the three checks per gate item that most often decide a run:

- **S1 untrusted input.** Every new sink names its context and encoder (R-SEC-08); every query is parameterized (R-SEC-11); rich content is sanitized at render time (R-SEC-13).
- **S2 dependencies and third-party.** Lockfile fresh and frozen in CI (R-SEC-37); external scripts carry integrity and pinned versions (R-SEC-38); every webhook verifies before parsing (R-SEC-42).
- **S3 secrets, crypto, storage.** Scanner green on history and build output (R-SEC-31); passwords use a memory-hard KDF (R-SEC-33); nothing sensitive is publicly readable without a signature (R-SEC-35).
- **S4 authentication and authorization.** Failure messages are neutral (R-SEC-15); session identifiers rotate and die on security events (R-SEC-17); mutations are POST/PUT/PATCH/DELETE with CSRF defense (R-SEC-29).
- **S5 configuration and transport.** HSTS present on every host (R-SEC-43); CSP with nonces on HTML routes (R-SEC-44); CORS never echoes the Origin header alongside credentials (R-SEC-46).
- **S6 secure design.** Trust boundaries have named controls (R-SEC-03); consent is enforced in code (R-SEC-50); personal data stays out of URLs and client storage (R-SEC-53).
- **S7 logging, errors, resilience.** Expensive endpoints are rate-limited in the handler (R-SEC-55); security events are audited with alerts on signals (R-SEC-56); authorization fails closed when services fail (R-SEC-57).

### 12.9 Where the deeper material lives

The catalog is the checkable layer, not the whole skill. When a rule's Verify method needs tooling, a template, or a deeper walkthrough, the companion files carry it - link, do not copy:

| Need | File | What it adds |
|---|---|---|
| Tooling and evidence commands | `sources/security-tooling-repos.md` | scanner commands, evidence phrasing, per-item gate checklists |
| Framework mapping | `references/owasp-asvs-threat-modeling.md` | ASVS chapters to gate items; pick verification levels here |
| Boundary walkthroughs | `references/threat-model.md` | the fifteen-minute STRIDE walk that feeds R-SEC-03 |
| Frontend specifics | `references/frontend-checklist.md` | copy-paste-level S1-S7 guidance for deployable frontends |
| Deep controls PR-048 to PR-062 | `checklists/security-production-controls-part-01.md` through `-03.md` | verification matrices, rollout, and anti-patterns per control |
| Exploit-class checks | `checklists/20-advanced-exploit-checks.md` | abuse cases beyond the sixty rules, for red-flavored reviews |
| Native and shipped binaries | `references/application-security-and-anti-re.md` | secret isolation, obfuscation, and RASP layers for the API's client |
| The why behind every rule | `laws/security-laws.md` | the fifteen invariants, their collisions, and worked examples |

The rule of thumb from section 1 applies here too: cite the companion file, do not paste it into the report. If a rule and a companion disagree, the rule wins in this file's scope, and the disagreement is worth a note in the next version.

### 12.10 Severity calls in practice

Severity is a decision with evidence, not a mood. Five recurring calls, and the shape of each decision:

- API key in a committed staging .env, scanner hit: BLOCK plus immediate rotation (R-SEC-31, R-SEC-32). A dated disclosure does not un-leak a key; the fix is the rotation, the disclosure is the honesty.
- CSP still report-only with a deadline on the calendar: WARN, not BLOCK (R-SEC-44 edge case). The policy exists and collects reports; the migration window is owned and dated.
- Client-side-only validation on a marketing form: WARN if the server re-validates what it stores; BLOCK if the server trusts the field (R-SEC-23). The same UI gap is two different severities depending on the server.
- Telemetry retention purge job written but not running: WARN escalating to BLOCK on repeat (R-SEC-54). The promise exists, the enforcement does not; second occurrence means the process, not the job, is the finding.
- Missing rate limit on a beta endpoint holding no personal data: NOTE (R-SEC-55). Bounded surface today; the note tracks it for the release where the data arrives.
- Session not rotated at login: BLOCK (R-SEC-17). Fixation is cheap to fix and expensive to exploit twice.

When the call is genuinely ambiguous, the stricter label wins for one cycle, and the ambiguity goes on the calendar as a catalog question. Severity debates end with evidence attached, or they do not end.

### 12.11 Adapting the catalog to context

The sixty rules are context-independent as statements and context-dependent in emphasis. Six common shapes, and where each one's weight falls:

- Frontend-heavy delivery: R-SEC-07 to R-SEC-14, R-SEC-38, R-SEC-40, R-SEC-44, R-SEC-45, R-SEC-50, R-SEC-53 carry the run; pair with `references/frontend-checklist.md`.
- API or backend-heavy delivery: R-SEC-11, R-SEC-19, R-SEC-24, R-SEC-29, R-SEC-42, R-SEC-46, R-SEC-57 carry the run; sample ASVS chapters per the mapping reference.
- Jobs, queues, and consumers: the queue is an entry point (R-SEC-01), a webhook peer (R-SEC-42), and an abuse surface (R-SEC-55, R-SEC-59) at once.
- Serverless and managed platforms: secrets and configuration shift to platform mechanisms (R-SEC-31, R-SEC-47); boundaries get fuzzier, so name them harder (R-SEC-03).
- Static sites: S1 shrinks to the form and the URL handling; S2, S5, and S6 grow - the third-party inventory (R-SEC-05) carries the run.
- Mobile clients talking to your API: the API side is unchanged; add the client-side layers of `references/application-security-and-anti-re.md` for the shipped binary.

Adaptation changes emphasis, never the statement. A rule marked N-A in one context is usually applicable in the next; the map, not habit, makes that call each run.

### 12.12 Versioning and scope

This catalog is not a penetration test, not a compliance certification, and not a substitute for the threat model - it is the checklist layer that makes the gate's questions checkable. Claiming "we ran the catalog" means the evidence exists, not that the system is unhackable.

Rules change by the same bar section 1 sets for new ones: statement, rationale, verification, good and bad shape, edge case. A rule that cannot be verified is a note, not a rule; a rule that two contexts cannot share gets split; a rule that stopped earning its line at the gate gets retired with a note in the version history.

## 13. The sixty rules in one line each

For review triage and for the moment when someone asks "which rule was that again?" - severity and first gate home in parentheses, the rule's shape in one line. The full statement, verification, snippets, and edge case are one heading away.

- **R-SEC-01** (BLOCK, S1) - Inventory every entry point before enforcing anything: the written map is a deliverable, not a memory exercise.
- **R-SEC-02** (BLOCK, S1) - Classify every input by trust and provenance: "from our own UI" is not a trust level.
- **R-SEC-03** (WARN, S6) - Mark every trust boundary with its controls: a boundary with no named control is a finding.
- **R-SEC-04** (BLOCK, S3) - Map secrets and credentials to their storage: an unlisted secret is one nobody rotates and everybody leaks.
- **R-SEC-05** (WARN, S2) - Inventory third-party code and network calls per page: a remote call without a listed reason fails.
- **R-SEC-06** (BLOCK, S4) - Define the actor-action matrix before routes: authorization designed after routes becomes UI decoration.
- **R-SEC-07** (BLOCK, S1) - Insert text by default; render HTML only through a vetted sanitizer: text insertion cannot execute.
- **R-SEC-08** (BLOCK, S1) - Encode output for the exact context it lands in: the context, not the character, decides the encoding.
- **R-SEC-09** (BLOCK, S1) - Allow only safe URL schemes: parse, allowlist, then assign - string matching does not count.
- **R-SEC-10** (BLOCK, S1) - Never build executable code from strings: dynamic configuration is data, not generated code.
- **R-SEC-11** (BLOCK, S1) - Parameterize every query; concatenate nothing: binding removes the parse step where injection lives.
- **R-SEC-12** (WARN, S1) - Escape or isolate JSON embedded in script blocks: raw stringify inside a plain script tag is a finding.
- **R-SEC-13** (BLOCK, S1) - Sanitize at render time, not only at store time: old rows predate every rule you have now.
- **R-SEC-14** (WARN, S1) - Treat user CSS, SVG, and markdown as markup-class hazards: injection wearing friendly formats.
- **R-SEC-15** (BLOCK, S4) - One neutral failure message for credential errors: differences are an enumeration oracle.
- **R-SEC-16** (BLOCK, S4) - Rate-limit and lock out authentication endpoints per identity: throughput games must not be winnable.
- **R-SEC-17** (BLOCK, S4) - Rotate session identifiers and invalidate on security events: a session outliving its credentials is a parallel credential.
- **R-SEC-18** (BLOCK, S5) - Secure, HttpOnly, and SameSite on every cookie: missing flags turn any XSS into session theft.
- **R-SEC-19** (BLOCK, S4) - Validate tokens strictly - algorithm, audience, issuer, expiry: decode-and-hope is not verification.
- **R-SEC-20** (WARN, S3) - Compare secrets in constant time: early-return comparison maps the secret byte by byte.
- **R-SEC-21** (BLOCK, S3) - Generate tokens, codes, and identifiers with a CSPRNG: predictability is the quietest full compromise.
- **R-SEC-22** (WARN, S4) - Require step-up for sensitive actions: the moment of action is when proof of presence matters.
- **R-SEC-23** (BLOCK, S1) - Re-validate and authorize on the server; client checks are UX: attackers skip the UI.
- **R-SEC-24** (BLOCK, S1) - Validate with a strict schema, unknown fields rejected: loose parsing is where mass assignment enters.
- **R-SEC-25** (WARN, S1) - Normalize before comparing or storing: unnormalized strings duplicate identities.
- **R-SEC-26** (WARN, S7) - Enforce length and size limits before the database does: truncation is silent corruption.
- **R-SEC-27** (BLOCK, S4) - Build credential fields for humans and password managers: every obstruction pushes users toward weaker secrets.
- **R-SEC-28** (WARN, S4) - Keep one-time code flows single-use, throttled, and honest: replayed codes defeat the second factor.
- **R-SEC-29** (BLOCK, S4) - State changes use safe methods with CSRF protection, never GET: anyone can plant a URL.
- **R-SEC-30** (WARN, S4) - Payments and destructive actions idempotent and double-submit safe: networks retry and users double-click.
- **R-SEC-31** (BLOCK, S3) - Secrets load from a secret manager at runtime: a secret in source is copied by everything that copies code.
- **R-SEC-32** (WARN, S3) - Rotate secrets on a schedule and on suspicion: rotation converts a leak into a non-event.
- **R-SEC-33** (BLOCK, S4) - Hash passwords with a modern memory-hard KDF: the hash is the last line after everything else fails.
- **R-SEC-34** (BLOCK, S3) - Encrypt sensitive data at rest, keys apart from data: disk compromise must not equal record compromise.
- **R-SEC-35** (BLOCK, S3) - Storage defaults to private; public access signed and expiring: the system refuses first and waits for permission.
- **R-SEC-36** (WARN, S3) - Deletion reaches every copy on a documented schedule: undeleted copies are the quiet breach.
- **R-SEC-37** (BLOCK, S2) - Pin dependencies with committed lockfiles: an unpinned build is whatever the registry serves that day.
- **R-SEC-38** (BLOCK, S2) - Load third-party scripts with SRI and allowlisted origins: a compromised CDN becomes inert bytes.
- **R-SEC-39** (WARN, S2) - Vet new dependencies and record the decision: vetting is cheap before the package is load-bearing.
- **R-SEC-40** (WARN, S2) - Scope embedded frames, widgets, and SDKs: the widget runs with your page's authority unless told otherwise.
- **R-SEC-41** (WARN, S2) - Scan dependencies in CI, remediate inside a written SLA: written deadlines turn scanning into patching.
- **R-SEC-42** (BLOCK, S1) - Authenticate and verify every webhook and callback: anyone on the internet can POST to a public URL.
- **R-SEC-43** (BLOCK, S5) - Serve HTTPS everywhere and enforce HSTS: HSTS is the only header the browser remembers.
- **R-SEC-44** (BLOCK, S5) - Ship a strict CSP with nonces, no unsafe-inline scripts: the containment layer that works when upstream failed.
- **R-SEC-45** (WARN, S5) - Send the full security header baseline: one-line controls with real effect.
- **R-SEC-46** (BLOCK, S5) - Configure CORS as a server-side allowlist: reflected CORS with credentials turns any origin into the user.
- **R-SEC-47** (BLOCK, S5) - Keep production hardened and debug surfaces off: debug surfaces are doors installed by default.
- **R-SEC-48** (WARN, S5) - Mark sensitive responses no-store; keep caches honest: a cached account page is a leak with a TTL.
- **R-SEC-49** (WARN, S6) - Collect the minimum personal data: the cheapest compliance control is an empty column.
- **R-SEC-50** (WARN, S6) - Enforce consent in code, not only in a banner: the promise and the code must match.
- **R-SEC-51** (WARN, S6) - Provide working export and erasure paths: a privacy right that needs a ticket is a promise.
- **R-SEC-52** (WARN, S6) - Document every vendor data flow before it flows: unlisted flows surface in someone else's breach.
- **R-SEC-53** (BLOCK, S6) - Keep personal data out of URLs, referrers, and client storage: URLs are the least contained data format.
- **R-SEC-54** (WARN, S6) - Pseudonymize telemetry and bound its retention: analysis-useful and breach-boring.
- **R-SEC-55** (WARN, S7) - Rate-limit every expensive or sensitive endpoint: unbounded endpoints are free denial-of-service.
- **R-SEC-56** (WARN, S7) - Log security events for audit and alert on signals: detection works when prevention has failed.
- **R-SEC-57** (BLOCK, S6) - Fail closed when dependencies fail; degrade, never open: an outage that opens every door is worse than an outage.
- **R-SEC-58** (WARN, S7) - Write incident runbooks for the failure modes you can name: the runbook is pre-decided thinking.
- **R-SEC-59** (WARN, S7) - Bound request size, pagination depth, and query cost: no botnet required, just a patient client.
- **R-SEC-60** (NOTE, S2) - Put security maintenance on a calendar with owners: the calendar keeps the other fifty-nine true.
