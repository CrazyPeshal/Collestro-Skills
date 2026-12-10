# Security Gate Expanded - Tech-Specific Pass/Fail Checklists for S1-S7

Part of `collestro-secure` (checklists/). Companions: the Security Gate (S1-S8) and workflow in [collestro-secure.md](../../collestro-secure/SKILL.md), the checkable rules in [rules/security-rule-catalog.md](../rules/security-rule-catalog.md), the reasoning in [laws/security-laws.md](../laws/security-laws.md), and the worked BAD/GOOD pairs in [examples/vulnerability-case-library.md](../examples/vulnerability-case-library.md).

The main gate is stack-neutral: it says what must be true before any handover. This file adapts the same seven check areas to eight concrete stacks - Express/Node, Next.js, Django, FastAPI, Android, AI features, static frontends, and third-party integrations - as printable checklists with a mark next to every line and an evidence hint saying what proof looks like.

## Table of contents

- [1. Scope and relationship to the gate](#1-scope-and-relationship-to-the-gate)
- [2. Severity model recap](#2-severity-model-recap)
- [3. Marking convention and the honest N/A](#3-marking-convention-and-the-honest-na)
- [4. Gate A - Express or Node backend](#4-gate-a---express-or-node-backend)
- [5. Gate B - Next.js full-stack](#5-gate-b---nextjs-full-stack)
- [6. Gate C - Django backend](#6-gate-c---django-backend)
- [7. Gate D - FastAPI backend](#7-gate-d---fastapi-backend)
- [8. Gate E - Android app](#8-gate-e---android-app)
- [9. Gate F - AI feature](#9-gate-f---ai-feature)
- [10. Gate G - Static site and frontend-only deliverables](#10-gate-g---static-site-and-frontend-only-deliverables)
- [11. Gate H - Third-party integration](#11-gate-h---third-party-integration)
- [12. Assembling the S8 report](#12-assembling-the-s8-report)
- [13. Cross-references](#13-cross-references)

## 1. Scope and relationship to the gate

The Security Gate in [collestro-secure.md](../../collestro-secure/SKILL.md) defines seven check areas plus the report line: S1 output and injection safety, S2 links and third parties, S3 secrets and data, S4 forms and auth surfaces, S5 browser and transport hardening, S6 privacy and trust, S7 abuse and resilience, S8 the report. Those areas are stack-neutral by design, which is their strength and their weakness: "no innerHTML with untrusted data" is universally true, but the evidence differs between a Next.js server component, a Django template, and an Android WebView.

This file exists so the reviewer never has to translate. Each gate below restates S1-S7 in the vocabulary of one stack, adds the stack's own traps, and defines what evidence counts. The main gate remains the authority: where this file and the main gate disagree, the stricter line wins, and a mismatch is a bug in this file to be fixed.

Which gate to run is decided by the deliverable, not by preference:

| Deliverable | Run these gates |
|---|---|
| Express/Node API | Gate A |
| Next.js app with API routes or server actions | Gate B (covers its client surface; add Gate A habits for API routes) |
| Django service | Gate C |
| FastAPI service | Gate D |
| Android application | Gate E |
| Feature that calls a model or exposes AI tools | Gate F, alongside the gate for the hosting stack |
| Static site, landing page, client-only app | Gate G |
| Anything adding a vendor SDK, webhook, or OAuth flow | Gate H, alongside the gate for the hosting stack |

Multi-gate deliverables are normal: a Next.js app with Stripe webhooks runs Gates B and H; an AI chat feature inside a FastAPI service runs Gates D and F. Each gate is marked independently, and section 12 says how the results merge into the single S8 report line.

## 2. Severity model recap

Every line in every gate below carries a severity. The labels are the main gate's labels, unchanged:

| Severity | Meaning | Handover behavior |
|---|---|---|
| BLOCK | The delivery is not safe to hand over while this fails. | Fix it, or state the exception at the top of the reply with an owner and a date. Silent failure is forbidden. |
| WARN | Real risk, bounded impact, or platform-dependent. | Fix it, or disclose it in the security report. Repeated WARNs on one theme may be escalated to BLOCK at reviewer discretion. |
| NOTE | Record-keeping: hygiene, future work, ops maturity. | Record it in the security report or the backlog. No handover block. |

Mapping to the seven areas follows the main gate: S1 is BLOCK territory, S2-S4 mix BLOCK and WARN, S5-S7 lean WARN and NOTE. In this file each line's severity is printed in the line itself so a printable copy is self-contained.

Two conventions from [rules/security-rule-catalog.md](../rules/security-rule-catalog.md) hold here too. "Server" means any component the attacker does not fully control - the API, the queue consumer, the database policy. "Untrusted" means anything that crossed a trust boundary: user input, third-party responses, webhook payloads, files, and for XSS purposes anything that ever touched the browser.

## 3. Marking convention and the honest N/A

### 3.1 How to mark

Each line is printed as a checkbox followed by a mark slot:

```
- [ ] A-S1-01  <the check>  ( PASS | FAIL | N-A )
      Evidence: <what proof looks like, where to get it>
```

Exactly one of PASS, FAIL, N-A is marked per line. The mark travels with evidence:

- **PASS** requires the evidence named on the Evidence line, or better. "Looks fine" is not a mark; a header dump, a test run, a grep with zero hits, a config file is.
- **FAIL** requires one sentence saying what was found. FAIL is not failure of the reviewer; it is the finding that goes into the report with severity, owner, and date.
- **N-A** requires the validity test in 3.2 to pass, and the Evidence line still gets filled - with the reason the surface does not exist.

### 3.2 The honest N/A test

N/A is a claim, not an escape. Before marking N/A, the line must satisfy this test:

> The surface this line checks does not exist in this deliverable.

Not "does not exist yet" - a feature that is planned but unbuilt makes the line FAIL or a scope note, because the deliverable will grow into it and the gate result would age into a lie. Not "does not apply because we use a different library" without naming what the equivalent surface and equivalent control are - that is a PASS with different evidence, or a FAIL. Not "we always handle that elsewhere" without pointing at where - that is an exception to disclose, not an N/A.

Honest N/A examples:

- `A-S2-02` (SRI on CDN scripts) is N/A for an API that serves JSON and zero scripts - the surface is absent.
- `A-S4-08` (payment hosted fields) is N/A when the deliverable touches no payments - say so in the evidence line.
- `E-S2-01` (cleartext traffic config) is N/A only if the app's manifest and config genuinely exclude network traffic of that class, which is rare; write what you checked.

Dishonest N/A examples, seen too often:

- Marking CSRF lines N/A because "the frontend uses fetch" - fetch does not exempt cookie-driven mutations.
- Marking authorization lines N/A because "auth is handled by the platform" - name the platform mechanism and show it, or the line is FAIL.
- Marking rate-limit lines N/A because "we will add limits before launch" - that is FAIL with an owner and a date, or a disclosed WARN.

### 3.3 Evidence pack per gate

Each gate below opens with an evidence pack: the small set of artifacts that satisfy most Evidence lines at once. Collect the pack once, mark the lines against it, and attach it (or its paths) to the delivery. An evidence pack that cannot be produced is itself a finding: it usually means the check was never run, which is the exact failure the main gate exists to prevent.

### 3.4 Severity discipline on merged deliverables

When several gates apply, severity propagates: a BLOCK in any applicable gate blocks the handover. WARNs accumulate in the report. The S8 line stays one line per the main skill; section 12 shows the merge.

## 4. Gate A - Express or Node backend

**Applies to:** Express 4/5 services, plain Node HTTP services, and API-only backends behind a reverse proxy.
**Assumptions:** cookie or token sessions; a relational database through a parameterizing driver; server-side rendering is minimal or absent.
**Evidence pack:** route inventory output; one unauthenticated probe run (per case 05); `curl -sI` header dump of a live response; dependency audit output; the CSRF/auth middleware wiring file; one sample log line after scrubbing.

### 4.1 S1 - Output and injection safety

- [ ] A-S1-01  Template engines keep autoescape on everywhere; no `<%- %>` (ejs) or `|safe` (nunjucks/pug unescape) receives user-influenced data. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: view files grep for `<%-` and `| safe` - zero hits, or each hit traced to vetted, sanitized input.
- [ ] A-S1-02  No route builds HTML by string concatenation or template literals in `res.send`. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: grep routes and controllers for `` res.send(` `` and for `+ '<'` - zero hits outside a real template layer.
- [ ] A-S1-03  JSON responses stay JSON: `res.json` with correct content type; no HTML fragments assembled for client-side innerHTML. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: spot-check the main read endpoints' content-type headers.
- [ ] A-S1-04  Redirect targets are validated by one shared validator (case 08 pattern); no raw `res.redirect(req.query...)` or `res.redirect(req.body.next)`. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: grep `res.redirect(` - every call site goes through the validator or a constant.
- [ ] A-S1-05  User-influenced URLs stored or returned pass a scheme allowlist (http, https, mailto); `javascript:` and `data:` never leave the server. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the URL validation helper and its test with hostile schemes.
- [ ] A-S1-06  Any rich-text rendering done server-side (emails, PDFs, feeds) runs through a vetted sanitizer with an explicit allowlist. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the sanitizer call site with its allowlist config.
- [ ] A-S1-07  SQL and shell surfaces: every query is parameterized or built through the ORM; every `child_process` use is lint-blocked or constant-string only. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: grep for concatenated SQL strings and for `exec(`/`spawn(` with template arguments.
- [ ] A-S1-08  Object-merge or deserialization utilities refuse prototype-reaching keys (case 11 pattern). Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the merge helper's blocked-key test in CI.

### 4.2 S2 - Links, embeds, third parties and supply chain

- [ ] A-S2-01  Dependencies are pinned in package.json, the lockfile is committed, and `npm ci` (not install) is the install path. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: package.json diff discipline; lockfile present; CI uses npm ci.
- [ ] A-S2-02  Dependency audit runs in CI (`npm audit`, OSV-Scanner, or Trivy) and findings are triaged, not ignored. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the pipeline step and its latest report.
- [ ] A-S2-03  CORS is an explicit origin allowlist; reflecting any origin with credentials is forbidden. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the CORS config file; a probe request with a foreign origin showing refusal.
- [ ] A-S2-04  Outbound HTTP calls to services set timeouts and response-size expectations. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the HTTP client wrapper with timeout settings.
- [ ] A-S2-05  Server-rendered pages that include third-party scripts pin versions and use SRI. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the script tags with `integrity` and pinned URLs; N-A if no server-rendered HTML exists.
- [ ] A-S2-06  No abandoned or unpinned packages carry security-relevant duties (auth, crypto, parsing). Severity WARN. ( PASS | FAIL | N-A )
      Evidence: dependency review note for the auth/crypto/parsing set.

### 4.3 S3 - Secrets and data

- [ ] A-S3-01  No API keys, tokens, passwords, or connection strings in source, comments, fixtures, or tests. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: secret scan (Gitleaks or TruffleHog) over the diff and the history for new files.
- [ ] A-S3-02  `.env` files are gitignored; secrets reach the process only through environment or a secret manager. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: `.gitignore` entry; no committed env file in history for the new files.
- [ ] A-S3-03  Logs scrub credentials, tokens, and PII (pino redact, morgan skip, custom scrubber). Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: one captured log line of a login request showing the scrub; the redact config.
- [ ] A-S3-04  Error responses are generic; stack traces and internal hosts go to logs, not to clients (production mode set). Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: `NODE_ENV=production` in deploy config; one intentional error probe returning a generic body.
- [ ] A-S3-05  Sample and seed data is synthetic - no real names, emails, or phone numbers. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the seed files reviewed; generator functions rather than dumps.
- [ ] A-S3-06  Sensitive values never reach URLs, analytics events, or third-party payloads beyond their purpose. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: review of outbound payload builders; no token fields in query strings.

### 4.4 S4 - Forms, auth and access control

- [ ] A-S4-01  Every route touching per-user data authorizes per object: the ownership or tenant clause is inside the retrieval query (case 04 pattern). Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the two-account adversarial test run; route-by-route check of list and fetch endpoints.
- [ ] A-S4-02  Authentication middleware is mounted at privileged mount points, before the routers it protects; no guard depends on registration order. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the app assembly file; the route-inventory test passing in CI.
- [ ] A-S4-03  A route-inventory test asserts every non-public route refuses unauthenticated requests. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the test file and its latest CI run.
- [ ] A-S4-04  Input validation with a schema (zod, joi, valibot) on body, query, and params of every mutating route. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the validation middleware or per-route schemas; one hostile-payload test.
- [ ] A-S4-05  Passwords hashed with argon2id or bcrypt at a documented cost; no reversible storage anywhere. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the hashing call site; the cost constant.
- [ ] A-S4-06  Session cookies: HttpOnly, Secure, SameSite=Lax or Strict; session id rotated at login. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: cookie dump from a logged-in request; the login rotation code.
- [ ] A-S4-07  Cookie-session mutations require a CSRF token (case 09 pattern) or an equivalent origin-proof mechanism. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the csrf middleware wiring; a token-less mutation probe returning 403.
- [ ] A-S4-08  State changes use POST/PUT/PATCH/DELETE only; no mutating GET. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: route table review; grep for state writes inside GET handlers.
- [ ] A-S4-09  Auth endpoints (login, register, reset) are rate-limited per identity and per IP; errors are enumeration-neutral. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the limiter config; one probe of the reset flow with a nonexistent address.
- [ ] A-S4-10  Uploads: size and count caps, content-type sniffing, server-generated storage keys (case 06 pattern). Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the upload route; one oversized and one type-spoofed upload probe.
- [ ] A-S4-11  Payments use the provider's hosted fields; raw card data never touches custom inputs; webhooks verify signatures. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the payment integration review; the webhook signature check. N-A if no payments.

### 4.5 S5 - Transport, headers and hardening

- [ ] A-S5-01  Security headers set by helmet or equivalent: CSP, HSTS, nosniff, Referrer-Policy, frame-ancestors. Severity BLOCK for production deployables; WARN in sandboxed artifacts. ( PASS | FAIL | N-A )
      Evidence: `curl -sI` of a live response showing each header.
- [ ] A-S5-02  CSP has no `unsafe-inline` or `unsafe-eval` for scripts; nonce-based where inline is unavoidable. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the CSP header value; console clean under policy on the main pages.
- [ ] A-S5-03  TLS terminates correctly; `trust proxy` matches the real proxy chain so secure-cookie logic holds. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: proxy config; one request over HTTP redirected to HTTPS.
- [ ] A-S5-04  Admin and internal surfaces are not internet-exposed (VPN, allowlist, or mTLS at the edge). Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the edge config; an external probe of the admin prefix.
- [ ] A-S5-05  Request body and parameter limits set (`express.json({ limit })`, query parser simple or qs-safe). Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the body-parser config; one oversized request rejected with 413.

### 4.6 S6 - Privacy and trust

- [ ] A-S6-01  Data minimization: every stored PII field has a named purpose; the inventory is written. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the field-purpose table or schema annotations.
- [ ] A-S6-02  Deletion or anonymization works for the data this change touches, including backups strategy. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the deletion routine and its test; the retention note.
- [ ] A-S6-03  Sensitive actions write audit rows with actor, action, object, timestamp. Severity NOTE. ( PASS | FAIL | N-A )
      Evidence: one audit row from a real action in a test run.
- [ ] A-S6-04  Consent-gated fields (marketing) are explicit, reversible, and never pre-checked. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the signup schema and UI contract. N-A if no marketing surface.

### 4.7 S7 - Abuse, resilience and logging

- [ ] A-S7-01  Global and per-route rate limits exist; search and auth endpoints have tighter budgets. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: limiter config; a burst probe receiving 429.
- [ ] A-S7-02  Pagination caps and query limits prevent full-table responses. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the clamp code; a max-page probe.
- [ ] A-S7-03  Upstream and database calls have timeouts; a hung dependency produces a 5xx quickly, not a hung worker. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: client timeout config; one fault-injection or timeout test.
- [ ] A-S7-04  401/403/404/429 responses are uniform and do not distinguish between absent and forbidden objects. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: probes against foreign and nonexistent ids showing identical bodies.
- [ ] A-S7-05  Structured logs carry request ids; 5xx spikes alert someone; long/unicode input does not crash handlers. Severity NOTE. ( PASS | FAIL | N-A )
      Evidence: one request-id log line; the alerting rule; one 10k-char fuzz probe.
- [ ] A-S7-06  Graceful shutdown and idempotent queue handling exist for background work. Severity NOTE. ( PASS | FAIL | N-A )
      Evidence: the shutdown handler; the consumer's idempotency key design. N-A if no queues.

### 4.8 Gate A extras

```js
// Reference shape: the two wiring lines that decide most of Gate A's BLOCKs.
app.use('/api/admin', requireAuth, requireRole('admin'), adminRouter); // mount-point guard
app.use('/api', requireCsrf);                                          // mutation origin-proof
```

- [ ] A-EX-01  The service runs as a non-root user with a read-only filesystem where possible. Severity NOTE. ( PASS | FAIL | N-A )
      Evidence: container or service definition.
- [ ] A-EX-02  Dependency-driven eval is absent: no `eval`, `new Function`, or string-based dynamic require in application code. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: grep across source, not node_modules.

### 4.9 Gate A report line

```text
SECURITY: Gate A (S1-S7) passed | exceptions: <none or list> | server must still: <rate-limit, edge headers, infra least privilege>
```

## 5. Gate B - Next.js full-stack

**Applies to:** Next.js applications using the app router, pages router, server actions, and route handlers.
**Assumptions:** React server components by default; some client components; cookies via `next/headers`; possible middleware.ts.
**Evidence pack:** grep results for `dangerouslySetInnerHTML` and `NEXT_PUBLIC_`; the middleware file; one server-action and one route-handler authz walkthrough; `next.config.js` headers block; cookie dump from a logged-in request.

### 5.1 S1 - Output and injection safety

- [ ] B-S1-01  No `dangerouslySetInnerHTML` (or `v-html`-equivalent escape hatch) without a sanitizer pass in the same layer. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: grep across `app/`, `components/`, `pages/` - every hit traced to a DOMPurify-processed value.
- [ ] B-S1-02  Markdown or rich text renders through a vetted parser plus allowlist sanitizer at render time (case 02 pattern). Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the render component; the sanitizer config with explicit tag and attribute lists.
- [ ] B-S1-03  URLs from data (links in feeds, avatars, canonical tags) pass a scheme allowlist before landing in `href` or `src`. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the URL helper; hostile-scheme test.
- [ ] B-S1-04  JSON embedded in scripts uses `<script type="application/json">` plus JSON escaping, or the framework's serialization; no hand-built script bodies. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the embedding pattern used; no string-concatenated JSON.
- [ ] B-S1-05  Server actions validate and sanitize arguments with a schema before use. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the zod (or equivalent) schema in each action; one hostile-payload test.
- [ ] B-S1-06  Route handlers that proxy or fetch external content apply SSRF controls (case 07 pattern). Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the fetch wrapper with scheme and host checks. N-A if no user-supplied URLs are fetched.
- [ ] B-S1-07  `searchParams` and dynamic params never interpolate into scripts, styles, or HTML strings. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: grep for template literals embedding searchParams into non-text sinks.

### 5.2 S2 - Third parties and embeds

- [ ] B-S2-01  `next/script` usages are pinned to versions, carry explicit `strategy`, and each is justified. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the script inventory; one line of justification each.
- [ ] B-S2-02  `next/image` `remotePatterns` (or `domains`) is an explicit allowlist. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the config block.
- [ ] B-S2-03  External links in rendered content carry `rel="noopener noreferrer"` where `target="_blank"` is used. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: component grep for `target="_blank"`.
- [ ] B-S2-04  iframes render with `sandbox` and explicit minimal `allow`. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: each iframe element reviewed. N-A if no iframes.
- [ ] B-S2-05  Dependencies pinned; audits triaged in CI. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: lockfile committed; audit step output.

### 5.3 S3 - Secrets and data

- [ ] B-S3-01  Nothing secret carries the `NEXT_PUBLIC_` prefix; an audit of all prefixed variables is on record. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: grep `NEXT_PUBLIC_` across the repo; each variable classified as public-by-design.
- [ ] B-S3-02  Client components receive no tokens or secrets through props, layout, or the embedded flight payload. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the data-flow review of client component props.
- [ ] B-S3-03  Server-only modules use `import 'server-only'` (or equivalent guard) where they hold secrets. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the guard imports on credential-touching modules.
- [ ] B-S3-04  Route handlers do not log authorization headers or cookies; scrubbers cover request logging. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: one sample log line post-scrub.
- [ ] B-S3-05  Environment files are gitignored; deployment secrets live in platform env config. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: `.gitignore`; a secret scan over the diff.

### 5.4 S4 - Forms, auth and access control

- [ ] B-S4-01  `middleware.ts` is treated as routing glue, not authorization: every route handler and server action re-checks auth and object ownership server-side. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: one walkthrough of each sensitive action showing the in-handler check (case 04 pattern).
- [ ] B-S4-02  Server actions and route handlers that mutate state carry CSRF defenses: SameSite cookies plus action origin checks or explicit tokens. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: cookie flags dump; the mutation probe without token/origin returning refusal.
- [ ] B-S4-03  `cookies()` mutations set HttpOnly, Secure, SameSite explicitly; no token in a JS-readable cookie unless the pattern requires it (csrf echo cookie). Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: cookie dump from a logged-in session.
- [ ] B-S4-04  Per-user cached data (`fetch` caching, `revalidate`, unstable_cache) is not shared across users; authed fetches use `cache: 'no-store'` or user-scoped keys. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the caching review; one two-user test proving isolation.
- [ ] B-S4-05  Post-auth redirects validate `next` parameters with one shared safe-path validator (case 08 pattern). Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the validator; probes with absolute and scheme-relative targets.
- [ ] B-S4-06  Uploads generate storage keys server-side; signed upload URLs are scoped by user, path, type, and expiry. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the upload route; one foreign-path upload attempt refused. N-A if no uploads.
- [ ] B-S4-07  Auth provider config (next-auth or equivalent): secret from env, `trustHost` explicitly set, callbacks reviewed. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the auth config file.
- [ ] B-S4-08  Rate limiting exists on mutating route handlers (gateway or in-app). Severity WARN. ( PASS | FAIL | N-A )
      Evidence: limiter config; a burst probe.

### 5.5 S5 - Headers and hardening

- [ ] B-S5-01  `next.config.js` (or platform config) sets HSTS, nosniff, Referrer-Policy, frame-ancestors; `poweredByHeader: false`. Severity BLOCK for production deployables. ( PASS | FAIL | N-A )
      Evidence: the headers block; `curl -sI` of a deployed page.
- [ ] B-S5-02  CSP deployed, ideally nonce-based; no `unsafe-eval`; console clean under policy. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: header value; console screenshot or CSP report log.
- [ ] B-S5-03  Deployment platform enforces HTTPS with redirects. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: one HTTP probe redirected.

### 5.6 S6 - Privacy and trust

- [ ] B-S6-01  Analytics and third-party embeds have a purpose note; consent gating exists where tracking cookies are used. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the consent component; equal-weight accept/reject.
- [ ] B-S6-02  Per-user data displayed is minimized per screen; no bulk PII dumps in payloads for convenience. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: one page payload inspection.

### 5.7 S7 - Abuse, resilience and logging

- [ ] B-S7-01  Error boundaries render generic messages; server errors do not leak stack internals to clients. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: one induced error in production mode.
- [ ] B-S7-02  Mutating actions are rate-limited and idempotent where repeat submits are possible. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the idempotency design for the main write path.
- [ ] B-S7-03  Long, hostile, unicode input survives forms and search without layout breakage or 500s. Severity NOTE. ( PASS | FAIL | N-A )
      Evidence: one 10k-character fuzz probe.
- [ ] B-S7-04  Request logs carry ids and scrub credentials; 5xx alerting exists. Severity NOTE. ( PASS | FAIL | N-A )
      Evidence: log line sample; alert rule.

### 5.8 Gate B extras

```js
// Reference shape: middleware is glue; the action is the boundary.
export async function updateEmail(formData) {
  const parsed = schema.safeParse(Object.fromEntries(formData)); // validate
  const session = await auth();                                  // authenticate
  await requireOwnership(session.user.id, parsed.data.userId);   // authorize
  // FIX: all three happen inside the action, not in middleware alone.
}
```

### 5.9 Gate B report line

```text
SECURITY: Gate B (S1-S7) passed | exceptions: <none or list> | server must still: <rate-limit, CSP rollout, cache isolation audit>
```

## 6. Gate C - Django backend

**Applies to:** Django applications and services, including Django REST Framework deployments.
**Assumptions:** the ORM is the default data path; templates render HTML; session auth; admin enabled or planned.
**Evidence pack:** `manage.py check --deploy` output; settings security block; one template with `|safe` audit; the DRF permission classes; cookie dump; admin hardening note.

### 6.1 S1 - Output and injection safety

- [ ] C-S1-01  Template autoescape is untouched; `|safe` appears only on values proven sanitized upstream, each hit commented. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: grep `|safe` across templates; per-hit justification.
- [ ] C-S1-02  JSON inside script tags uses the `json_script` filter, never string interpolation into scripts. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: template grep for script blocks with `{{`.
- [ ] C-S1-03  Raw SQL uses parameter binding (`cursor.execute(sql, params)`); no f-string or `%`-formatted queries. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: grep `cursor.execute` and `.raw(` - all calls show params lists.
- [ ] C-S1-04  `mark_safe` calls are audited; each wraps sanitizer output or trusted constants. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: grep `mark_safe` with per-call justification.
- [ ] C-S1-05  User-supplied URLs stored in models are validated (URLField or explicit validator) before rendering into `href`. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the model field definitions and validators.

### 6.2 S2 - Third parties and supply chain

- [ ] C-S2-01  `ALLOWED_HOSTS` is an explicit list per environment; no wildcard in production. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: settings per environment.
- [ ] C-S2-02  Static files served from a CDN or the framework's collector; CDN scripts carry SRI. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the base template's script tags.
- [ ] C-S2-03  Dependencies pinned (requirements with versions or lock); audit output triaged. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: requirements file; pip-audit or safety output.
- [ ] C-S2-04  Embedded third-party widgets justify themselves and are sandboxed iframes where possible. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: widget inventory. N-A if none.

### 6.3 S3 - Secrets and data

- [ ] C-S3-01  `SECRET_KEY` comes from the environment; settings modules contain no credentials. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: settings review; secret scan over the repo.
- [ ] C-S3-02  `DEBUG=False` in all non-dev environments; error pages are the generic 500. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: env config; an intentional 404/500 probe.
- [ ] C-S3-03  Logs scrub PII and tokens; the LOGGING config and any Sentry `before_send` show the scrub. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: config excerpt; one sample line.
- [ ] C-S3-04  Sample data in fixtures is synthetic. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: fixtures reviewed.
- [ ] C-S3-05  `ADMINS`/`MANAGERS` and error-report email targets are internal only. Severity NOTE. ( PASS | FAIL | N-A )
      Evidence: settings excerpt.

### 6.4 S4 - Forms, auth and access control

- [ ] C-S4-01  CsrfViewMiddleware is present and no `csrf_exempt` exists without a written exception. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: grep `csrf_exempt` - zero or documented per-hit exceptions.
- [ ] C-S4-02  `SESSION_COOKIE_SECURE`, `SESSION_COOKIE_HTTPONLY`, `SESSION_COOKIE_SAMESITE` are set. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: settings excerpt; cookie dump.
- [ ] C-S4-03  Object-level authorization in views or DRF: `get_queryset` filters by owner/tenant; DRF permission classes enforce object perms. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the two-account adversarial test run.
- [ ] C-S4-04  `@login_required` or `LoginRequiredMixin` on every private view; admin is 2FA-protected and IP-restricted where possible. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: URL-module review; admin hardening note.
- [ ] C-S4-05  Password hasher is Argon2 or bcrypt (first entry of `PASSWORD_HASHERS`). Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: settings excerpt.
- [ ] C-S4-06  Upload validation: size limits (`DATA_UPLOAD_MAX_MEMORY_SIZE`, `FILE_UPLOAD_MAX_MEMORY_SIZE`), type sniffing, storage keys generated server-side. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: settings and the upload view. N-A if no uploads.
- [ ] C-S4-07  Rate limiting on auth and write endpoints (django-ratelimit or DRF throttles). Severity WARN. ( PASS | FAIL | N-A )
      Evidence: throttle classes; burst probe result.
- [ ] C-S4-08  Password reset messages are enumeration-neutral. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: probe of the reset flow with a nonexistent address.

### 6.5 S5 - Headers and hardening

- [ ] C-S5-01  `manage.py check --deploy` passes with warnings resolved or documented. Severity BLOCK for production deployables. ( PASS | FAIL | N-A )
      Evidence: the command output attached.
- [ ] C-S5-02  `SECURE_SSL_REDIRECT`, `SECURE_HSTS_SECONDS` (>= 31536000 with includeSubDomains), `SECURE_CONTENT_TYPE_NOSNIFF`, `SECURE_REFERRER_POLICY`, `X_FRAME_OPTIONS` are set. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: settings excerpt; response header dump.
- [ ] C-S5-03  CSP is deployed (via middleware) with no unsafe-inline for scripts. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: header value; console clean under policy.

### 6.6 S6 - Privacy and trust

- [ ] C-S6-01  Admin bulk views do not expose PII beyond purpose; log entries avoid sensitive fields. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: admin config review.
- [ ] C-S6-02  Deletion flows cover models touched by this change. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the deletion routine test.

### 6.7 S7 - Abuse, resilience and logging

- [ ] C-S7-01  DRF throttles and view-level limits bound heavy endpoints. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: throttle config; burst probe.
- [ ] C-S7-02  Pagination (`PAGE_SIZE`) is capped on all list endpoints. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: paginator config; max-page probe.
- [ ] C-S7-03  Request ids in logs; 5xx alerting wired. Severity NOTE. ( PASS | FAIL | N-A )
      Evidence: log sample; alert rule.

### 6.8 Gate C extras

```python
# Reference shape: settings that decide most of Gate C's BLOCKs.
SESSION_COOKIE_SECURE = True
SESSION_COOKIE_HTTPONLY = True
SESSION_COOKIE_SAMESITE = "Lax"
SECURE_SSL_REDIRECT = True
SECURE_HSTS_SECONDS = 31536000
SECURE_HSTS_INCLUDE_SUBDOMAINS = True
SECURE_CONTENT_TYPE_NOSNIFF = True
X_FRAME_OPTIONS = "DENY"
```

### 6.9 Gate C report line

```text
SECURITY: Gate C (S1-S7) passed | exceptions: <none or list> | server must still: <edge headers, admin network restriction, backup policy>
```

## 7. Gate D - FastAPI backend

**Applies to:** FastAPI services (async or sync), typically behind a proxy, with Pydantic models as contracts.
**Assumptions:** SQLAlchemy/SQLModel or similar ORM; Pydantic v2; JWT or session auth; OpenAPI docs exist by default.
**Evidence pack:** route table with response models; dependency-injection auth walkthrough; settings module; `curl -sI` header dump; one docs-URL probe in production config; log scrub sample.

### 7.1 S1 - Output and injection safety

- [ ] D-S1-01  Every route declares `response_model` (or a typed return model) so output shape is a contract; sensitive fields are excluded at the model, not by convention. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the route table showing response models; one model with an excluded field.
- [ ] D-S1-02  Raw SQL via `text()` uses bound parameters; no f-string SQL anywhere. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: grep `text(` and f-string query patterns - all parameterized.
- [ ] D-S1-03  Jinja2 or other template rendering keeps autoescape on; no `|safe` on user data. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: environment config; template grep. N-A if no server-side templates.
- [ ] D-S1-04  User-influenced URLs are scheme-validated before storage or return (case 01/08 pattern). Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the URL validator and its tests.
- [ ] D-S1-05  Any server-side rich-text rendering passes an allowlist sanitizer (case 02 pattern). Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the sanitizer call site. N-A if no rich text is rendered.
- [ ] D-S1-06  OpenAPI docs are disabled or authenticated in production (`docs_url=None` or gateway-gated); schemas and examples contain no secrets. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the app setup; a docs-URL probe in production config.
- [ ] D-S1-07  Merge/deserialization utilities refuse prototype-style dangerous keys where JSON folds into objects (case 11 pattern). Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the utility's blocked-key test. N-A if no such utility exists.

### 7.2 S2 - Third parties and supply chain

- [ ] D-S2-01  Dependencies pinned (lock file or exact pins); audit output triaged (pip-audit, OSV). Severity WARN. ( PASS | FAIL | N-A )
      Evidence: requirements or lock; audit report.
- [ ] D-S2-02  CORS is an explicit allowlist; `allow_credentials=True` only with exact origins, never wildcards. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the CORS setup; a foreign-origin probe.
- [ ] D-S2-03  Outbound HTTP (httpx) uses timeouts and bounded responses. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the client factory with timeout settings.
- [ ] D-S2-04  Background tasks and queues validate payloads; no user URLs fetched without SSRF controls (case 07 pattern). Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the task handlers; the fetch guard. N-A if no such surface.

### 7.3 S3 - Secrets and data

- [ ] D-S3-01  Settings come from pydantic-settings or env; `.env` is gitignored; no secrets in code or OpenAPI examples. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: settings module; secret scan.
- [ ] D-S3-02  Logs and uvicorn access logs scrub authorization headers and PII. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: one access-log line post-scrub; the scrub filter.
- [ ] D-S3-03  Error handlers return generic bodies; tracebacks never reach clients (uvicorn without debug, no `--reload` in prod). Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: deploy config; one induced error probe.
- [ ] D-S3-04  Sample data is synthetic. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: fixtures reviewed.

### 7.4 S4 - Forms, auth and access control

- [ ] D-S4-01  Authentication is a dependency (OAuth2 scheme); protected routers include it in their dependencies. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the router wiring; the route-inventory probe (case 05 pattern).
- [ ] D-S4-02  Authorization is per object: the owner or tenant filter is inside the query, and `user_id` never comes from the request body for authz decisions. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: two-account adversarial test run.
- [ ] D-S4-03  JWT verification pins algorithms, issuer, and audience (case 12 pattern); `decode`-only middleware is absent. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the jwt verify call with its options; the refusal tests.
- [ ] D-S4-04  Password hashing uses passlib argon2/bcrypt with documented cost. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the hashing call site.
- [ ] D-S4-05  Pydantic models validate every input body and query set; extra fields are forbidden or explicitly tolerated with reason. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the input models; one hostile-payload test.
- [ ] D-S4-06  Cookie-session mutations carry CSRF defenses; header-token APIs verify scheme and expiry (SameSite plus token where cookies drive auth). Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the csrf middleware or token design; a token-less probe.
- [ ] D-S4-07  Uploads stream with size caps, sniffed types, server-side storage keys. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the upload endpoint; one oversized probe. N-A if no uploads.
- [ ] D-S4-08  Rate limiting (slowapi or gateway) on auth and heavy routes. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: limiter config; burst probe.
- [ ] D-S4-09  Mutations are POST/PUT/PATCH/DELETE; no state change over GET. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: route table review.

### 7.5 S5 - Headers and hardening

- [ ] D-S5-01  Security headers (HSTS, nosniff, Referrer-Policy, frame-ancestors, CSP if HTML is served) set via middleware or proxy. Severity BLOCK for production deployables. ( PASS | FAIL | N-A )
      Evidence: `curl -sI` of a live response.
- [ ] D-S5-02  TLS termination verified; secure cookie flags set when cookies are used. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: proxy config; cookie dump.
- [ ] D-S5-03  Admin or debug routes are not exposed; docs and metrics endpoints are gated. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: external probe of `/docs`, `/metrics`, any debug prefix.

### 7.6 S6 - Privacy and trust

- [ ] D-S6-01  Response models exclude fields without display purpose; PII inventory written. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the model review; the field-purpose table.
- [ ] D-S6-02  Deletion and anonymization cover this change's models. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the deletion routine test.

### 7.7 S7 - Abuse, resilience and logging

- [ ] D-S7-01  Pagination limits enforced in query models (`le=100` style). Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the query model; a max-page probe.
- [ ] D-S7-02  Timeouts on upstream calls; a hung dependency yields a fast 5xx. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the timeout config; one fault test.
- [ ] D-S7-03  Structured logging with request ids; 429/401/403 responses uniform. Severity NOTE. ( PASS | FAIL | N-A )
      Evidence: log sample; response probe comparison.
- [ ] D-S7-04  Long and unicode input survives validation without 500s. Severity NOTE. ( PASS | FAIL | N-A )
      Evidence: one fuzz probe.

### 7.8 Gate D extras

```python
# Reference shape: JWT verification with the pins that matter (jose).
jwt.decode(
    token,
    public_key,
    algorithms=["RS256"],                       # pinned; 'none' impossible
    issuer="https://auth.example.com",          # bound
    audience="api.example.com",                 # bound
    options={"require": ["exp", "iss", "aud"]}, # expiry and claims enforced
)
```

### 7.9 Gate D report line

```text
SECURITY: Gate D (S1-S7) passed | exceptions: <none or list> | server must still: <docs gating, rate limits at edge, key rotation runbook>
```

## 8. Gate E - Android app

**Applies to:** Android applications (native Kotlin/Java, or hybrid wrappers where the webview carries the surface).
**Assumptions:** release builds are what ship; Google Play or enterprise distribution; a backend exists and owns the real decisions.
**Evidence pack:** merged manifest export; network security config; storage code review (shared preferences usage); ProGuard/R8 config; one release APK inspected for exported components and cleartext flags.
Mobile-specific deep material: [references/application-security-and-anti-re.md](../references/application-security-and-anti-re.md) (six defense layers) and [workflows/6-layer-security-playbook.md](../workflows/6-layer-security-playbook.md). This gate cites them rather than repeating.

### 8.1 S1 - Output and injection safety

- [ ] E-S1-01  WebView JavaScript stays disabled unless the screen needs it; enabled cases are enumerated. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: grep `setJavaScriptEnabled` with per-call justification.
- [ ] E-S1-02  `addJavascriptInterface` is absent, or the bridged surface is minimal and validated. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: grep and the bridge review. N-A if no JS bridge.
- [ ] E-S1-03  WebView content is app-controlled or restricted (allowlist hosts); no loadUrl of intent extras or link targets without validation. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the loadUrl call sites and the URL validation helper.
- [ ] E-S1-04  Deep links validate host, scheme, and parameters; extras from links are never trusted for authorization decisions. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the deep-link handler; one hostile-link probe.
- [ ] E-S1-05  Intents: no implicit trust of extras for security decisions; `pendingIntent` uses `FLAG_IMMUTABLE`. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: grep `PendingIntent` for mutability flags.

### 8.2 S2 - Third parties and supply chain

- [ ] E-S2-01  Third-party SDKs are pinned and inventoried; each has a purpose note. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the dependency list with annotations.
- [ ] E-S2-02  Cleartext traffic is disabled platform-wide (`networkSecurityConfig` with `cleartextTrafficPermitted="false"`). Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the XML config; the manifest not setting `usesCleartextTraffic=true`.
- [ ] E-S2-03  Embedded webviews and external browser flows pin expected hosts where OAuth is involved. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the auth flow config; redirect allowlist.
- [ ] E-S2-04  Dependencies scanned for known CVEs; build uses current toolchain. Severity NOTE. ( PASS | FAIL | N-A )
      Evidence: scan output.

### 8.3 S3 - Secrets and data

- [ ] E-S3-01  No secrets in code, `strings.xml`, `build.gradle`, or shipped assets; API keys live behind the backend (law 10, layer 1 of the anti-re volume). Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: secret scan of the app module and resources; the backend-proxy pattern for credentialed calls.
- [ ] E-S3-02  Tokens and sensitive values stored in EncryptedSharedPreferences or Keystore-backed storage, never plain SharedPreferences or files. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: storage code review; grep for plain preference writes of tokens.
- [ ] E-S3-03  Logs contain no tokens or PII in release builds (R8 strips or scrubber removes). Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the logging policy; one release-build log inspection.
- [ ] E-S3-04  `android:allowBackup=false` or backup rules exclude sensitive data; clipboard handling for sensitive fields is restricted. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: manifest and rules file.
- [ ] E-S3-05  Screenshots of sensitive screens handled (FLAG_SECURE) where policy requires. Severity NOTE. ( PASS | FAIL | N-A )
      Evidence: the flag usage. N-A if product decides otherwise, with note.

### 8.4 S4 - Forms, auth and access control

- [ ] E-S4-01  All components declare `exported` explicitly; exported components are minimal and validated. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: merged manifest export; each exported component justified.
- [ ] E-S4-02  Sensitive actions gate on biometric or device credential (BiometricPrompt) with server-side re-verification for high-value operations. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the biometric flow; the server step-up call.
- [ ] E-S4-03  Session tokens expire and refresh with rotation; logout clears server-side session too. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the auth manager; the logout path.
- [ ] E-S4-04  Authorization decisions come from the server per object; the client hides UI but never decides access (law 12). Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the API design review; one hidden-UI probe showing server refusal.
- [ ] E-S4-05  Permissions are least privilege; runtime requests carry purpose strings. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the manifest permission list with justifications.
- [ ] E-S4-06  Certificate pinning (where used) has a backup pin and a rotation plan; pinning failures fail closed. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the pinset config and rotation note. N-A if not pinned, with reason.

### 8.5 S5 - Hardening and transport

- [ ] E-S5-01  Release build: `debuggable=false`, R8/ProGuard obfuscation on, mapping files stored securely (layer 2 of the anti-re volume). Severity WARN. ( PASS | FAIL | N-A )
      Evidence: build config; one release artifact inspected.
- [ ] E-S5-02  TLS only (per 8.2-02); no custom trust managers that accept all certs. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: grep for TrustManager overrides; network config.
- [ ] E-S5-03  Anti-tamper and integrity checks (Play Integrity API or equivalent) considered for sensitive apps (layer 3). Severity NOTE. ( PASS | FAIL | N-A )
      Evidence: the decision record; integration if present.

### 8.6 S6 - Privacy and trust

- [ ] E-S6-01  Data collection disclosed; third-party SDK data flows reviewed against purpose. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the SDK data-flow table.
- [ ] E-S6-02  Account deletion available in-app where store policy requires. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the deletion flow.

### 8.7 S7 - Abuse and resilience

- [ ] E-S7-01  Crash reporting scrubs PII; crash payloads reviewed. Severity NOTE. ( PASS | FAIL | N-A )
      Evidence: the crash reporter config.
- [ ] E-S7-02  Malformed server responses and hostile deep-link input cannot crash the app or bypass flows. Severity NOTE. ( PASS | FAIL | N-A )
      Evidence: fuzz probes on parsers and link handlers.

### 8.8 Gate E extras and report line

- [ ] E-EX-01  Backend isolation holds: business rules and secrets are server-side; the client is a display layer (layer 1). Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the architecture review; the credentialed-call proxy pattern.

```text
SECURITY: Gate E (S1-S7) passed | exceptions: <none or list> | server must still: <object authz, token revocation, integrity verdicts honored>
```

## 9. Gate F - AI feature

**Applies to:** any feature that sends data to a language model, exposes tools or function-calling to a model, renders model output, or builds retrieval (RAG) over user content. Runs alongside the gate for the hosting stack, not instead of it.
**Assumptions:** the model provider is a third party; prompts and outputs cross trust boundaries in both directions; the model is not an adversary to defend against with prompts alone - it is an untrusted component whose output and tool use must be constrained.
**Evidence pack:** the system prompt and tool definitions; the tool-call validation code; the PII masking layer; provider data-retention configuration; one injection-probe run against the feature; token and cost caps config.
The S1-S7 mapping here is deliberate: prompt injection is an S1-class input problem with S4-class consequences; PII in prompts is S3/S6; tool abuse is S7.

### 9.1 S1 - Model output and injection

- [ ] F-S1-01  Model output is treated as untrusted data: it never reaches `innerHTML`, `dangerouslySetInnerHTML`, or template HTML without the case 02 sanitizer pipeline. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the render path for model output; grep for HTML sinks fed by model content.
- [ ] F-S1-02  Tool and function calls emitted by the model are schema-validated before execution; malformed arguments fail closed. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the validation schema per tool; one malformed-call test.
- [ ] F-S1-03  Instructions retrieved from content (web pages, documents, user text) cannot trigger tool calls by themselves; tool triggering requires the application layer, not the content layer. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the architecture note distinguishing instructions from data; one injection-probe run showing refusal.
- [ ] F-S1-04  System prompts are stored and versioned in code, not assembled from user input; "ignore previous instructions" style probes are a regression suite, not a hope. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the prompt file in the repo; the injection regression test list.
- [ ] F-S1-05  Model-generated code, SQL, or shell is never executed without a sandbox and explicit human trigger. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the execution path or its absence.

### 9.2 S2 - Model provider as third party

- [ ] F-S2-01  Provider SDK pinned; provider endpoints fixed (never user-specified base URLs). Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the SDK version; the client factory.
- [ ] F-S2-02  Web-fetch or browsing tools apply the SSRF controls of case 07 to every fetched URL, including redirects. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the fetch guard module; probe results against internal addresses. N-A if the feature cannot fetch URLs.
- [ ] F-S2-03  Retrieved content (RAG sources, fetched pages) is quarantined as data: rendered through sanitizers, never interpreted as instructions for other components. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the ingestion pipeline's sanitization step.
- [ ] F-S2-04  Provider data-retention and training-use settings reviewed and set to the product's stated policy. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the provider config screenshot or setting; the policy note.

### 9.3 S3 - Secrets and PII in prompts

- [ ] F-S3-01  No secrets (API keys, tokens, credentials) enter prompts, system or user, and none are readable by tools unless scoped per call. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the prompt assembly review; the tool credential scoping.
- [ ] F-S3-02  PII is masked or minimized before leaving for the provider, with a documented masking layer. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the masking module; before/after sample.
- [ ] F-S3-03  Prompt and response logging follows a written policy: what is stored, for how long, who can read it, and how deletion works. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the policy note; the log store config.
- [ ] F-S3-04  Provider API keys are server-side only (case 10 pattern); no keys in client bundles or app packages. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: bundle and repo scan.

### 9.4 S4 - Authorization of model actions

- [ ] F-S4-01  Tool calls execute with the calling user's identity and permissions; the model cannot grant rights it was not given. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the tool executor using the user session, not a service account, for user-scoped tools.
- [ ] F-S4-02  Retrieval (RAG) filters documents by the user's permissions before the model sees them; cross-user leakage through retrieval is tested with two accounts. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the retrieval scoping code; the two-user test.
- [ ] F-S4-03  Destructive tools (send email, delete, pay, publish) require explicit user confirmation with a summary of the exact action before execution. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the confirmation UI and the executor's check.
- [ ] F-S4-04  Tool allowlists are per feature: a chat assistant cannot reach admin tools because they exist in the codebase. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the per-feature tool registry.
- [ ] F-S4-05  Output-bearing decisions (refund approvals, content publication) keep a human review step per product policy. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the workflow diagram or code path.

### 9.5 S5 - Platform hardening for the AI surface

- [ ] F-S5-01  The hosting surface (web app, API) passes its own gate's S5 lines; the AI feature adds none of: inline scripts, eval, dynamic HTML. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the hosting gate's S5 marks.
- [ ] F-S5-02  Provider traffic is TLS, server-to-server, with timeouts and bounded response sizes. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the client config.

### 9.6 S6 - Transparency and consent

- [ ] F-S6-01  Users are told when content is AI-generated and when their input is processed by a model provider; consent covers sensitive categories. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the disclosure copy; the consent record.
- [ ] F-S6-02  Consequential outputs (medical, legal, financial tone) carry appropriate disclaimers and stricter defaults per the main gate's S6. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the copy review.
- [ ] F-S6-03  Users can opt out of model processing for their content where the product allows alternatives. Severity NOTE. ( PASS | FAIL | N-A )
      Evidence: the settings path or the product decision note.

### 9.7 S7 - Abuse, cost and tool abuse

- [ ] F-S7-01  Per-user rate limits and token/cost caps bound generation; a runaway loop or a chatty user cannot drain budget. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the limiter and cap config; one burst probe.
- [ ] F-S7-02  Tool abuse is bounded: per-tool quotas, domain allowlists for fetch tools, file-access scoped to user-owned resources, no raw SQL or admin tools exposed. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the quota config; the tool registry review.
- [ ] F-S7-03  Prompt-injection attempts are logged as a signal (not just tolerated), feeding detection. Severity NOTE. ( PASS | FAIL | N-A )
      Evidence: the detection rule or log query.
- [ ] F-S7-04  Provider outages fail closed with a clear degraded-mode message; no silent fallback to weaker models without disclosure. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the error path; the fallback policy note.

### 9.8 Gate F extras

```text
Reference shape: the capability design that makes prompt injection survivable.

  user input -> masking layer -> prompt assembly (static system prompt)
             -> model -> structured output -> schema validation
             -> tool executor (user identity, allowlist, quotas, confirmation)

The model sits between validators. Nothing the model says executes without
passing the application's own gates - the prompt is not the control.
```

### 9.9 Gate F report line

```text
SECURITY: Gate F (S1-S7) passed | exceptions: <none or list> | server must still: <retention config audit, cost caps at provider, injection telemetry review>
```

## 10. Gate G - Static site and frontend-only deliverables

**Applies to:** static sites, landing pages, marketing sites, client-only single-page apps with no first-party backend in this deliverable.
**Assumptions:** everything ships to the browser; there is no server here to validate, authorize, rate-limit, or hold secrets - which is precisely what limits the claims this deliverable may make.
**Evidence pack:** view-source sweep output of the built site; `curl -sI` header dump of the deployed page; the host's headers config file; the console output under CSP; the form-service configuration.
This gate exists as much for what it refuses to claim as for what it checks. The claim discipline table below is the heart of it.

### 10.1 What can and cannot be claimed

| Claim about this deliverable | Verdict | Why |
|---|---|---|
| "Client-side validation improves UX" | Allowed | True by definition, if phrased as UX only. |
| "Input is validated" (unqualified) | Forbidden | There is no server here to validate anything. |
| "Login is secure" with client-only auth | Forbidden | Client-only "auth" is theater; it is a finding, not a feature. |
| "Secrets are not in the bundle" | Allowed only after the S3 sweep | And only if true at build time, every build. |
| "Rate-limited" | Forbidden | No rate limiter exists client-side that an attacker cannot skip. |
| "Protected by CSP" | Allowed if headers deploy | And CSP is a layer, not a claim of safety. |
| "Payments are safe because we use the provider's hosted fields" | Allowed | Correct claim, correctly scoped to the provider. |
| "Spam-proof forms" | Forbidden unless provider enforces | Say "forms are handled by X, which enforces Y". |
| "No data collection" | Allowed only if literally true | Every third-party script is data collection; audit first. |

The rule behind the table: a static deliverable may claim properties of its own code, never properties of infrastructure it does not have. If a forbidden claim is tempting, the honest fix is scope: "the backend for X is out of scope for this deliverable and must provide Y" - stated in the S8 report's server-must-still slot.

### 10.2 S1 - Output and injection safety

- [ ] G-S1-01  No `innerHTML`, `outerHTML`, `insertAdjacentHTML`, or `document.write` receives untrusted data (URL params, storage, fetch responses). Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: grep over the built bundle for the sinks; each hit traced to constant or sanitized input.
- [ ] G-S1-02  Markdown or rich text renders through a vetted parser plus allowlist sanitizer at render time (case 02 pattern). Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the render module's sanitizer call. N-A if no rich text.
- [ ] G-S1-03  URL-derived values never land in `href` or `src` without a scheme allowlist; `javascript:` and `data:` cannot appear from user input. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the URL helper; hostile-scheme probes in tests.
- [ ] G-S1-04  No `eval`, `new Function`, or string-based `setTimeout` anywhere in shipped code. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: grep the built output.
- [ ] G-S1-05  JSON embedded in the page uses script-type blocks with escaping, not string interpolation into executable script. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the embedding pattern used.

### 10.3 S2 - Links, embeds and third parties

- [ ] G-S2-01  Every `target="_blank"` link carries `rel="noopener noreferrer"`. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: grep over source; one rendered-page check.
- [ ] G-S2-02  Third-party scripts are pinned to versions and carry SRI hashes with `crossorigin`. Severity BLOCK for analytics and tag managers. ( PASS | FAIL | N-A )
      Evidence: the script tags with integrity attributes; pinned URLs.
- [ ] G-S2-03  Each third-party script, font, or widget is justified in one line; the count is minimal. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the justification list next to the script inventory.
- [ ] G-S2-04  iframes (maps, video, embeds) carry `sandbox` with minimal permissions and explicit `allow`. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: each iframe element reviewed.
- [ ] G-S2-05  npm dependencies for the build are pinned; the built output contains no abandoned widget code. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: lockfile; dependency audit.

### 10.4 S3 - Secrets and data

- [ ] G-S3-01  No API keys, tokens, or secrets of any kind in the bundle, including "build-time" keys and form-service keys meant to be secret. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: view-source sweep for key patterns; the build config audit for exposed env prefixes.
- [ ] G-S3-02  Forms that submit to a service (form endpoints) use submit-only endpoints, not key-carrying client calls; any key the provider requires client-side is publishable by design and documented. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the form integration review.
- [ ] G-S3-03  No `localStorage`/`sessionStorage`/cookies are used at all, or only for explicitly reviewed non-sensitive state. Severity BLOCK in sandboxed artifacts per main skill. ( PASS | FAIL | N-A )
      Evidence: grep for storage APIs; the purpose list.
- [ ] G-S3-04  Sample data shown on the site is synthetic - no real names, emails, phones. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: content review.

### 10.5 S4 - Forms and auth surfaces

- [ ] G-S4-01  Any login or signup surface in a static deliverable is a finding: client-only "auth" cannot protect anything and must be flagged for a backend. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the surface inventory; the S8 report notes the backend requirement if such a surface was requested.
- [ ] G-S4-02  Forms POST to a provider or serverless function; the provider performs validation, spam protection, and delivery. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the provider config; the form action target.
- [ ] G-S4-03  Client validation exists for UX and is labeled as UX only in code comments or docs; the server (provider) is stated as the validation authority. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the comment or doc line.
- [ ] G-S4-04  Payment fields use the provider's hosted fields; no raw card inputs. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the payment integration. N-A if no payments.
- [ ] G-S4-05  Error states preserve input; success/failure messaging is honest about what happened. Severity NOTE. ( PASS | FAIL | N-A )
      Evidence: one failed-submit probe.

### 10.6 S5 - Headers and transport

- [ ] G-S5-01  The host deploys security headers (CSP, HSTS, nosniff, Referrer-Policy, frame-ancestors) via `_headers`, `vercel.json`, or the platform equivalent. Severity BLOCK for production deployables. ( PASS | FAIL | N-A )
      Evidence: the host config file; `curl -sI` of the deployed URL.
- [ ] G-S5-02  CSP has no `unsafe-inline` for scripts, or nonce-based where inline is required. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the header value; console clean under policy.
- [ ] G-S5-03  HTTPS enforced with redirect; no mixed content warnings. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: console output; one HTTP probe.

### 10.7 S6 - Privacy and trust

- [ ] G-S6-01  Cookie or tracking notice is honest and equal-weight (accept and reject equivalent); no pre-checked consent. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the banner component review.
- [ ] G-S6-02  Analytics are load-gated behind consent where claimed. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the gating code path.

### 10.8 S7 - Abuse and resilience

- [ ] G-S7-01  Failure states (form provider down, script blocked) degrade gracefully with a visible message. Severity NOTE. ( PASS | FAIL | N-A )
      Evidence: one probe with the provider blocked.
- [ ] G-S7-02  No rate-limit, anti-abuse, or uptime claims appear in copy; abuse handling is attributed to the provider or noted as server-must-still. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: copy review; the S8 server-must-still line.

### 10.9 Gate G quick sweep and report line

```text
# Printable quick sweep (from references/frontend-checklist.md, extended to G):
# 1. view-source search: sk_, AKIA, Bearer, key=, token=, password   -> expect zero
# 2. view-source search: innerHTML, eval(, javascript:, document.write -> expect zero
# 3. curl -sI the deployed URL: CSP, HSTS, nosniff, Referrer-Policy present
# 4. console open under CSP: zero violations on every page
# 5. every target="_blank" has rel="noopener noreferrer"
# 6. every iframe has sandbox + minimal allow
# 7. every form names its provider and the provider's duties
```

```text
SECURITY: Gate G (S1-S7) passed | exceptions: <none or list> | server must still: <form validation, spam protection, auth backend if surfaces exist, rate limits at host>
```

## 11. Gate H - Third-party integration

**Applies to:** any deliverable that adds a vendor SDK, consumes a vendor API, receives webhooks, or delegates identity to an OAuth/OIDC provider. Runs alongside the gate for the hosting stack.
**Assumptions:** the vendor is a trust boundary in both directions; webhook payloads and tokens are untrusted until verified; the vendor's availability is not this system's availability.
**Evidence pack:** the vendor inventory table; one webhook probe with a tampered signature; the OAuth flow config (redirect URIs, scopes, state); the key storage and rotation note; the outbound client timeouts.

### 11.1 Vendor inventory (fill before marking)

```text
# One row per vendor - the inventory is a deliverable, not a wiki page.
| Vendor | Purpose | Data sent | Data received | Keys stored where | Webhooks | Failure mode |
|        |         |           |               |                   |          |              |
```

- [ ] H-INV-01  Every vendor has a row with purpose, data flows, key storage, and failure mode. Severity NOTE. ( PASS | FAIL | N-A )
      Evidence: the completed table above.

### 11.2 S1 - Untrusted payloads and output

- [ ] H-S1-01  Webhook payloads are treated as untrusted data: parsed, validated against an event schema, and never interpolated into logs, HTML, or SQL raw. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the handler's schema validation; a hostile-payload probe.
- [ ] H-S1-02  Vendor responses rendered anywhere in the product pass the stack's S1 rendering rules (sanitizer, textContent). Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the render path for vendor data.
- [ ] H-S1-03  Log injection: vendor identifiers and free-text fields are escaped or structured before logging. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: one log line with hostile vendor text.

### 11.3 S2 - SDKs and embedded surfaces

- [ ] H-S2-01  SDK versions pinned; upgrade notes reviewed (patching clock, law 14). Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the dependency pin; the changelog note.
- [ ] H-S2-02  Vendor-hosted scripts and widgets carry SRI where supported and load with explicit strategy. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the script tags or the SDK loader config.
- [ ] H-S2-03  Vendor iframes (checkout, verification) use sandbox and minimal allow attributes. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the embed review. N-A if no vendor iframes.

### 11.4 S3 - Keys and data sharing

- [ ] H-S3-01  Vendor API keys live server-side (case 10 pattern); no vendor secrets in client bundles or app packages. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: bundle and repo scan; the server proxy pattern.
- [ ] H-S3-02  Webhook signing secrets are stored server-side, rotated on schedule, and never embedded in URLs. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the secret storage; the rotation runbook.
- [ ] H-S3-03  Data sent to the vendor is minimized to the purpose; the DPA or subprocessor note is on file. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the payload builder review; the legal note.

### 11.5 S4 - Webhooks, OAuth and tokens

- [ ] H-S4-01  Webhook signatures verified with HMAC comparison in constant time; signature failures fail closed with 4xx, never 200. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the verify code; a tampered-signature probe returning refusal.
- [ ] H-S4-02  Replay protection: timestamp tolerance enforced (per vendor spec) and idempotency keys make duplicate deliveries harmless. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the tolerance constant; the idempotency store; a replay probe.
- [ ] H-S4-03  OAuth `state` parameter is generated server-side, stored, and validated; redirect_uri values are exact-match allowlisted at the provider. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the flow config; a state-mismatch probe.
- [ ] H-S4-04  PKCE used for public clients; scopes requested are minimal and checked at use. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the scope list; the code exchange config.
- [ ] H-S4-05  ID tokens and access tokens verified per case 12 (pinned algorithms, issuer, audience) before trust. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the verify call; the refusal tests.
- [ ] H-S4-06  `email_verified` (or equivalent) is required before linking accounts by email; unverified identities never merge into existing users. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the linking logic; a takeover probe with an unverified provider identity.
- [ ] H-S4-07  Token exchange happens server-side; client-side only ever holds short-lived or scoped tokens it needs. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: the exchange endpoint; the client token surface.

### 11.6 S5 - Transport and network

- [ ] H-S5-01  All vendor traffic is TLS; webhook endpoints are HTTPS with valid certificates. Severity BLOCK. ( PASS | FAIL | N-A )
      Evidence: endpoint config; one curl probe.
- [ ] H-S5-02  Outbound calls to vendors have timeouts, bounded retries with backoff, and do not run on the request path where latency matters. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the client wrapper; the queue design.

### 11.7 S6 - Privacy and subprocessors

- [ ] H-S6-01  Deletion propagates: deleting a user in this system removes or anonymizes their data at the vendor, per the vendor's API. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the deletion propagation job or its documented absence with owner.
- [ ] H-S6-02  The vendor list is current; subprocessor changes trigger a review. Severity NOTE. ( PASS | FAIL | N-A )
      Evidence: the inventory table's review date.

### 11.8 S7 - Resilience and failure handling

- [ ] H-S7-01  Vendor outages fail closed or degrade explicitly; payments, auth, and other critical flows state their fallback. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the circuit-breaker or fallback config.
- [ ] H-S7-02  Webhook handlers respond quickly (enqueue then 2xx) or process idempotently fast; slow vendors cannot tie up the receiver. Severity WARN. ( PASS | FAIL | N-A )
      Evidence: the handler's timing; the queue.
- [ ] H-S7-03  Vendor status monitoring and alerting exist for the integrations this change adds. Severity NOTE. ( PASS | FAIL | N-A )
      Evidence: the monitor config.

### 11.9 Gate H extras and report line

```js
// Reference shape: webhook signature verification that survives the probes.
const expected = crypto
  .createHmac('sha256', process.env.VENDOR_WEBHOOK_SECRET) // server-side secret only
  .update(rawBody)                                         // raw body, not re-serialized JSON
  .digest('hex');
const a = Buffer.from(expected);
const b = Buffer.from(String(req.get('x-vendor-signature') || '').replace(/^sha256=/, ''));
if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
  return res.status(403).json({ error: 'invalid signature' }); // fail closed
}
```

```text
SECURITY: Gate H (S1-S7) passed | exceptions: <none or list> | server must still: <key rotation, vendor status page monitoring, subprocessor review>
```

## 12. Assembling the S8 report

### 12.1 The format

The main skill fixes the report as a three-slot line, appended to every delivery:

```text
SECURITY: passed C1-C4 | exceptions: <none or list> | server must still: <validate, authorize, rate-limit>
```

When this file's gates run, the slots fill as follows:

1. **Passed** - list the gates and areas that passed: `Gate A (S1-S7)`, `Gate H (S1-S7)`. If only part of an area passed, that part's failures belong in exceptions instead.
2. **Exceptions** - every FAIL or WARN not fixed, with owner and date: `H-S4-02 replay tolerance pending (owner: ops, date: 2025-01-15)`. BLOCK failures cannot be exceptions: fix or do not hand over.
3. **Server must still** - the obligations collected from N/A-by-omission and from the gates' residual duties: validation, authorization, rate limiting, header deployment, key rotation, vendor monitoring.

### 12.2 Worked examples

```text
SECURITY: Gate A + Gate H passed | exceptions: A-S5-02 CSP rollout pending (owner: infra, 2025-02-01) | server must still: rate-limit /api/search, rotate webhook secret quarterly
```

```text
SECURITY: Gate B passed, Gate G passed | exceptions: none | server must still: form provider validation, rate limits at host, auth backend before any login surface ships
```

```text
SECURITY: Gate D passed, Gate F passed | exceptions: F-S3-03 prompt log retention policy draft (owner: product, 2025-01-20) | server must still: provider retention config audit, injection telemetry review, cost caps
```

### 12.3 Rules for the merge

- One line per delivery, regardless of how many gates ran. If a delivery genuinely needs more room, the detail lives in the attached evidence pack; the line stays one line.
- Severity escalation is allowed, never silently de-escalated: a WARN repeated across gates on the same theme becomes a BLOCK in review.
- The exceptions slot is where honesty lives. An empty exceptions slot with unfixed FAILs is a misrepresentation, which is worse than any vulnerability class in the case library.

## 13. Cross-references

| File | Use it when |
|---|---|
| [collestro-secure.md](../../collestro-secure/SKILL.md) | Running the main gate; the S1-S8 definitions this file adapts |
| [rules/security-rule-catalog.md](../rules/security-rule-catalog.md) | Turning a failed line into a verifiable rule with a check method |
| [laws/security-laws.md](../laws/security-laws.md) | Explaining why a line exists when a team wants to argue it away |
| [examples/vulnerability-case-library.md](../examples/vulnerability-case-library.md) | Showing the failure and fix in code for a failed line |
| [references/frontend-checklist.md](../references/frontend-checklist.md) | CSP, SRI, sanitization, and auth-form details behind Gates B and G |
| [references/threat-model.md](../references/threat-model.md) | Sizing the threat model before choosing which gates run |
| [references/owasp-asvs-threat-modeling.md](../references/owasp-asvs-threat-modeling.md) | Mapping findings to OWASP categories and ASVS levels |
| [references/application-security-and-anti-re.md](../references/application-security-and-anti-re.md) | Mobile hardening depth behind Gate E |
| [workflows/6-layer-security-playbook.md](../workflows/6-layer-security-playbook.md) | The six-layer defense architecture Gate E summarizes |
| [checklists/20-advanced-exploit-checks.md](../checklists/20-advanced-exploit-checks.md) | The twenty additional exploit checks beyond this file's gates |
| [checklists/security-production-controls-part-01.md](../checklists/security-production-controls-part-01.md) | Operational controls PR-048 onward, behind S4/S6/S7 lines |
| [checklists/security-production-controls-part-02.md](../checklists/security-production-controls-part-02.md) | Session, storage, and operational depth |
| [checklists/security-production-controls-part-03.md](../checklists/security-production-controls-part-03.md) | Least privilege and deployment workflow depth |
| [sources/security-tooling-repos.md](../sources/security-tooling-repos.md) | The scanners (Gitleaks, Trivy, OSV, Semgrep) behind the evidence packs |

## Appendix A - A filled marking example

This appendix shows one gate marked honestly end to end, so the marking convention in section 3 has a concrete model. The example is a small static marketing site with a contact form on a form service, deployed to a static host. Gate G applies; no other gate does.

### A.1 The deliverable

```text
Deliverable: marketing site, 6 pages, one contact form (form-service endpoint),
             one analytics script (pinned, SRI), deployed via static host config.
Not in scope: user accounts, payments, any first-party backend.
```

### A.2 The marks

- [x] G-S1-01  No HTML sink receives untrusted data.  ( PASS )
      Evidence: grep over build output for innerHTML/document.write/eval - zero hits.
- [x] G-S1-02  No markdown rendering exists.  ( N-A )
      Evidence: no rich-text surface in the deliverable; content is static HTML.
- [x] G-S1-03  No URL-derived href/src from user input.  ( PASS )
      Evidence: all links are constants in source; no query-parameter-driven rendering.
- [x] G-S1-04  No eval or new Function.  ( PASS )
      Evidence: grep over built bundle - zero hits.
- [x] G-S1-05  No JSON embedded in scripts.  ( N-A )
      Evidence: no state hydration; pages are static.
- [x] G-S2-01  target="_blank" links carry noopener.  ( PASS )
      Evidence: 3 such links in source, all carry rel="noopener noreferrer".
- [x] G-S2-02  Third-party scripts pinned with SRI.  ( PASS )
      Evidence: analytics script pinned to exact version with sha384 integrity attribute.
- [x] G-S2-03  Each third-party request justified.  ( PASS )
      Evidence: one line per script in the delivery notes; total count is 1.
- [x] G-S2-04  No iframes.  ( N-A )
      Evidence: none in the deliverable.
- [x] G-S2-05  Build dependencies pinned.  ( PASS )
      Evidence: lockfile committed; audit step in CI with zero unresolved highs.
- [x] G-S3-01  No secrets in bundle.  ( PASS )
      Evidence: view-source sweep for key patterns - zero hits; no build-env secrets exposed.
- [x] G-S3-02  Form uses provider submit endpoint, not a key-carrying client call.  ( PASS )
      Evidence: form action points at provider endpoint; provider key is server-managed.
- [x] G-S3-03  No storage APIs used.  ( PASS )
      Evidence: grep localStorage/sessionStorage/document.cookie - zero hits.
- [x] G-S3-04  Sample data synthetic.  ( PASS )
      Evidence: testimonial names are fictional; addresses are example.com domains.
- [x] G-S4-01  No login surface exists.  ( N-A )
      Evidence: no auth surface; the S8 line still notes a backend is required if one is added.
- [x] G-S4-02  Form posts to provider; provider validates and spam-filters.  ( PASS )
      Evidence: provider dashboard config; spam filter enabled.
- [x] G-S4-03  Client validation labeled UX-only.  ( PASS )
      Evidence: comment above the form handler states the provider is the validation authority.
- [ ] G-S4-04  Payment fields via hosted provider.  ( N-A )
      Evidence: no payments in the deliverable.
- [x] G-S4-05  Form failure state degrades gracefully.  ( PASS )
      Evidence: probe with provider endpoint blocked shows visible error message; input preserved.
- [x] G-S5-01  Host deploys security headers.  ( FAIL )
      Evidence: curl -sI shows HSTS and CSP missing; nosniff present; Referrer-Policy missing.
- [ ] G-S5-02  CSP without unsafe-inline.  ( FAIL )
      Evidence: header absent entirely; blocked on the host config change above.
- [x] G-S5-03  HTTPS enforced.  ( PASS )
      Evidence: HTTP probe redirects; console shows no mixed content.
- [x] G-S6-01  No tracking notice needed (single analytics script, cookieless).  ( PASS )
      Evidence: provider is cookieless; the claim is documented next to the script justification.
- [x] G-S6-02  Analytics gated behind consent where claimed.  ( N-A )
      Evidence: no consent-gated tracking; the cookieless provider requires no banner under policy.
- [x] G-S7-01  Failure states degrade gracefully.  ( PASS )
      Evidence: same probe as G-S4-05.
- [x] G-S7-02  No abuse-handling claims in copy.  ( PASS )
      Evidence: copy review; the S8 line attributes validation and spam control to the provider.

### A.3 The resulting report line

```text
SECURITY: Gate G passed with fixes pending | exceptions: G-S5-01/G-S5-02 host headers missing (owner: infra, date: 2025-01-12) | server must still: form provider validation and spam control, rate limits at host, auth backend before any login surface is added
```

### A.4 What the example teaches

- N-A appears five times, each with a one-line reason a reviewer can verify by looking. None of them hides a real surface.
- The FAIL is disclosed with owner and date, not fixed in silence and not left out of the report. Because S5 in a static deliverable is BLOCK for production, the delivery either waits for the header change or ships with the exception stated at the top of the reply - the main gate allows the second only with the disclosure.
- The evidence lines are artifacts, not adjectives: greps with zero hits, a curl output, a config file. Every one could be re-run by a reviewer in a minute.
- The report line merges two FAILs into one exception entry because they share one root cause and one owner; the line stays one line.

## Appendix B - Quick-sweep commands per stack

The commands below produce the evidence pack for each gate's most-failed lines. They are starting points: a reviewer extends them with the project's own paths. Nothing here replaces running the gate; it only makes the first pass fast.

### B.1 Gate A and general Node

```bash
# sinks and dynamic code in application source
rg -n "innerHTML|document\.write|eval\(|new Function" src/ --glob '!node_modules'
# concatenated SQL
rg -n "query\(\s*['\"\`].*\+" src/
# redirect targets
rg -n "res\.redirect\(" src/
# secrets patterns
rg -n "sk_|AKIA|BEGIN (RSA|EC|OPENSSH) PRIVATE KEY|Bearer [A-Za-z0-9]" src/
# header dump for S5
curl -sI https://app.example.test/ | rg -i "content-security|strict-transport|x-content-type|referrer|frame"
# dependency audit
npm audit --omit=dev
```

### B.2 Gate B (Next.js)

```bash
# client-boundary audit
rg -n "dangerouslySetInnerHTML" app/ components/ pages/
# public-env audit: every hit must be public-by-design
rg -n "NEXT_PUBLIC_" app/ components/ lib/ next.config.js
# server action and handler authorization shape
rg -n "export async function" app/actions/
rg -n "cookies\(\)" app/ lib/
# middleware inventory
rg -n "matcher" middleware.ts
# headers config check
rg -n "headers\(\)|poweredByHeader" next.config.js
```

### B.3 Gate C (Django)

```bash
# settings security block
rg -n "SESSION_COOKIE|SECURE_|ALLOWED_HOSTS|X_FRAME" */settings*.py
# escape hatches
rg -n "\|safe|mark_safe|csrf_exempt" --glob "*.py" --glob "*.html"
# raw SQL
rg -n "cursor\.execute\(|\.raw\(" --glob "*.py"
# deploy check
python manage.py check --deploy
```

### B.4 Gate D (FastAPI)

```bash
# response models present
rg -n "@router\.(get|post|put|delete)" app/ -A 2 | rg "response_model"
# f-string SQL
rg -n "text\(f|execute\(f" app/
# jwt pins
rg -n "algorithms|decode\(" app/ | rg -v "verify"
# cors
rg -n "allow_origins|allow_credentials" app/
# docs gating
rg -n "docs_url|redoc_url" app/
```

### B.5 Gate E (Android)

```bash
# exported components
rg -n "exported" app/src/main/AndroidManifest.xml
# webview and bridge
rg -n "setJavaScriptEnabled|addJavascriptInterface|loadUrl" app/src/main/java/
# cleartext and backup
rg -n "usesCleartextTraffic|allowBackup|cleartextTrafficPermitted" app/src/main/
# storage and logging
rg -n "getSharedPreferences|Log\.[dviwe]\(" app/src/main/java/
# secrets in resources
rg -n "api_key|secret|password" app/src/main/res/values/
```

### B.6 Gate G (static)

```bash
# build the bundle first, then sweep the output directory
rg -n "innerHTML|document\.write|eval\(" dist/
rg -n "sk_|AKIA|api_key|apikey|token=" dist/
rg -n "target=\"_blank\"" src/ ; # each hit must pair with noopener
curl -sI https://site.example.test/
```

### B.7 Gate H (integrations)

```bash
# webhook verification presence
rg -n "timingSafeEqual|hmac|signature" src/ | rg -i "webhook"
# oauth config
rg -n "redirect_uri|state|pkce|scope" src/ | rg -i "auth"
# outbound client hygiene
rg -n "timeout|signal:" src/ | rg -i "fetch|httpx|axios"
# vendor key surface
rg -n "VENDOR|STRIPE|SLACK|GITHUB" src/ | rg -v "process\.env|os\.environ"
```

## Appendix C - From FAIL to report line: triage

A FAIL is the beginning of work, not the end of a review. This appendix is the triage procedure that turns a failed line into either a fix, a disclosed exception, or a scope statement - and nothing else.

### C.1 The four outcomes of a FAIL

1. **Fix now.** The fix is small, local, and testable within the delivery. Do it, re-run the evidence line, mark PASS. This is the default and should cover most FAILs.
2. **Disclose with owner and date.** The fix needs work outside this delivery (infra change, vendor support, product decision). The line stays FAIL; the exception enters the S8 line with an owner and a date; the delivery may proceed only if the severity allows it (WARN and NOTE; BLOCK requires either the fix or the stated exception at the top of the reply per the main gate).
3. **Rescope.** The surface exists in the deliverable but the product decision is that it should not - remove the surface. The line becomes N-A with the removal noted, or PASS on the reduced surface.
4. **Escalate.** The FAIL reveals a pattern, not an instance (three unguarded routes, not one). Escalate severity for the class, and let the case library or the rule catalog receive the finding.

### C.2 Triage table for the most common FAILs

| Failed line | Usual root cause | Fastest honest fix | If not fixed now |
|---|---|---|---|
| A/B/D-S1 (HTML sink) | convenience rendering | textContent or sanitizer at that call site | BLOCK - do not ship |
| A-S4-02 (mount order) | middleware mounted late | wrap the mount point | BLOCK - do not ship |
| A/B-S4-04 / C-S4-03 / D-S4-02 (object authz) | query lacks owner clause | add clause + two-account test | BLOCK - do not ship |
| A/B-S4-06, C-S4-06 (CSRF/cookies) | SameSite none, no token | Lax + token middleware | BLOCK - do not ship |
| D-S4-03 / H-S4-05 (JWT pins) | decode or header-chosen alg | pin algorithms, issuer, audience | BLOCK - do not ship |
| A/B/G-S3-01 (secrets in bundle) | build-env prefix misuse | server proxy + rotate the key | BLOCK until rotated; rotation is not optional |
| A-S5-01/B-S5-01/G-S5-01 (headers) | host config never applied | headers config file + deploy | BLOCK in production; disclose with date |
| S4 rate-limit lines | gateway never configured | limiter middleware or edge rule | WARN - disclose with owner |
| S6 deletion lines | no routine exists | write routine + test | WARN - disclose; privacy clock matters |
| S7 log/monitoring lines | logging exists, alerts do not | one alert rule | NOTE - record |

### C.3 Writing the exception text

An exception is a sentence a future reader can act on:

```text
<line id> <one-clause description> (owner: <who>, date: <when>, blocker: <what is needed>)
```

Good: `A-S5-01 HSTS absent (owner: infra, 2025-01-15, blocker: proxy config change window)`.
Bad: `headers pending`, `we know about this`, `will fix later` - none of these names an owner, a date, or a blocker, so none of them is an exception; they are silent gaps wearing a hat.

### C.4 When the reviewer and builder disagree

Disagreements resolve through the layers: the line cites a rule in [rules/security-rule-catalog.md](../rules/security-rule-catalog.md), the rule cites a law in [laws/security-laws.md](../laws/security-laws.md), and the law explains the failure mode. If the argument defeats the law for this context, the outcome is a written exception with the reasoning attached - the same artifact as C.3, plus the argument. If the argument only defeats the rule's example, the rule stands and the evidence adapts. What never happens: the line is skipped without text.

## Appendix D - Choosing and combining gates

### D.1 Decision table

| Question | If yes | If no |
|---|---|---|
| Does the deliverable have a first-party server component? | It is a stack gate: A, B, C, or D by framework | Consider Gate G |
| Does the deliverable render UI in a browser? | Add Gate G's S1-S3 habits (or Gate B for Next.js) | Mark browser lines N-A with the surface noted |
| Does the deliverable ship or wrap a mobile app? | Gate E applies | N-A the mobile lines |
| Does the feature call a model provider or expose model tools? | Gate F applies alongside the stack gate | N-A the F lines |
| Does the deliverable add vendor SDKs, webhooks, or OAuth? | Gate H applies alongside the stack gate | N-A the H lines |
| Are there payments? | The payment lines are BLOCK in every applicable gate | Mark payment lines N-A |

### D.2 Combination examples

| Deliverable | Gates to mark | Notes |
|---|---|---|
| Next.js app with Stripe webhooks and Google OAuth | B + H | B covers rendering and API routes; H covers webhook signatures and OAuth state |
| FastAPI service behind an AI chat feature with web-fetch tools | D + F | F's SSRF lines borrow case 07; D carries headers and auth |
| Django admin tool, internal only | C | S5 lines adapt to internal exposure; document the VPN assumption |
| Express API for a mobile app's backend | A + E (client half) | A owns the server; E's S4-04 marks what the server must own |
| Landing page with a newsletter form | G | Provider carries validation, spam, delivery duties |
| React SPA calling a partner's API directly | G + H | No first-party server: G claims discipline is critical; H covers the partner boundary |

### D.3 Severity across combinations

Each gate marks independently; the delivery's report merges them. Two rules keep merged reports honest:

1. A surface checked by two gates is checked once for evidence but marked in both gates if both apply - the marks must agree, and a disagreement is itself a finding.
2. The server-must-still slot collects from every gate; duplicate obligations merge, and the final list is deduplicated but never trimmed for tone.

## Appendix E - Honest-marking worked notes

### E.1 Three N/A marks that pass the honesty test

- `B-S2-04 iframes: N-A` - "no iframe elements exist in the component tree; grep over app/ and components/ returns zero hits."
- `D-S4-07 uploads: N-A` - "no upload route exists; the route table shows no multipart handling."
- `E-S5-03 anti-tamper: N-A` - "pre-release internal build; Play Integrity integration is scheduled with the store release; recorded as NOTE in the report."

### E.2 Three N/A marks that fail the honesty test, corrected

- `C-S4-01 csrf_exempt audit: N-A ("we use DRF")` - wrong: DRF still serves views subject to CSRF when session-authenticated. Corrected to PASS with the audit output, or FAIL with the found exemptions.
- `A-S4-01 object authz: N-A ("the platform handles it")` - wrong until the platform mechanism is named and shown. Corrected to PASS with the mechanism named, or FAIL.
- `H-S4-01 webhook signatures: N-A ("the vendor signs, we trust")` - wrong: the whole point is that the receiver verifies. Corrected to FAIL, then fixed.

### E.3 The "not built yet" trap

A feature planned but absent at handover time makes its lines FAIL, not N-A, unless the report states the scope boundary explicitly: "auth is out of scope for this delivery; Gate A S4 lines were run against the two existing routes only; the remaining routes enter through a future gate run." Scope statements are honest; future-claims are not. The distinction is checkable: a scope statement describes what was marked; a future claim describes what will be marked later, which is a promise, and promises are not evidence.

## Appendix F - Adding a stack gate

New frameworks appear; this file grows by the same bar as the original eight. A stack gate earns a section when a team ships in that stack repeatedly, not for a one-off project.

### F.1 The structure a new gate must follow

1. **Header:** applies-to, assumptions, evidence pack. The evidence pack names artifacts, not intentions.
2. **S1-S7 subsections** in order, in the stack's vocabulary, with the same mark format `( PASS | FAIL | N-A )` and an Evidence line on every item.
3. **Stack extras** for the traps the S1-S7 frame does not naturally cover (mobile components, AI specifics, vendor boundaries).
4. **A report line template** for the gate.
5. **A quick-sweep command block** for Appendix B style first passes.

### F.2 The bar for each line

A line enters the gate when all five hold:

- It maps to one of S1-S7 (or is an explicitly justified stack extra).
- Its evidence is producible by a reviewer in minutes, not by trust.
- Its severity follows the main gate's mapping, and stricter is allowed.
- It does not duplicate another line in the same gate.
- It fails visibly when violated - the case library or a real incident demonstrates the failure.

### F.3 What does not belong in a gate

Style preferences, performance advice, architecture opinions, and anything a reviewer cannot check. Those live in other skills. A gate line that cannot fail is decoration, and decoration dilutes the marks that matter.

## Appendix G - Maintenance and cross-file sync

This file adapts S1-S7 from [collestro-secure.md](../../collestro-secure/SKILL.md); edits in either place carry sync obligations.

### G.1 Sync points

| Change | Where it must be reflected |
|---|---|
| New case in [examples/vulnerability-case-library.md](../examples/vulnerability-case-library.md) | The matching gate lines' evidence hints, and section 13 if a new file is referenced |
| New rule group in [rules/security-rule-catalog.md](../rules/security-rule-catalog.md) | The gate lines that implement it, cited by group |
| Severity change in the main gate | Every line in this file carrying that severity |
| New stack adopted by teams | A new gate section per Appendix F |
| A line that cannot fail in practice | Remove it; decoration dilutes marks |

### G.2 Change discipline

- Gate line IDs are stable (prefix letter plus S-number); renaming a line breaks citations in reports, so renames happen only with a migration note in this appendix.
- New lines append at the end of their S subsection with the next free number; renumbering within a subsection is forbidden unless nothing cites the old numbers.
- Every new line needs an Evidence hint; a line without evidence is a belief, and beliefs do not gate handovers.

### G.3 Relationship to the other layers, restated

The main gate owns the definitions. The rule catalog owns verification. The laws own reasoning. The case library owns shapes. This file owns the stack-specific printable form. When two files disagree on severity, the stricter wins; when they disagree on content, the closer-to-the-main-gate file wins; when neither resolves it, the disagreement is a bug to fix in both files, and the fix lands in the same change.

## Appendix H - Severity escalation and de-escalation

### H.1 Escalation triggers

A WARN becomes BLOCK when any of these hold:

- The same theme fails in three or more places (a pattern, not a slip).
- The WARN's failure has already produced an incident or a near-miss in this product.
- The WARN protects data categories the main gate's S6 marks as sensitive (children, health, financial).
- The delivery's purpose is precisely the thing the WARN protects (a payments deliverable with a WARN on payment fields is a contradiction).

A NOTE becomes WARN when the note's subject moves from hygiene to exposure: an audit log that was missing is hygiene; an audit log that exists but records tokens is exposure.

### H.2 De-escalation rules

De-escalation is rare and requires text:

- The surface genuinely cannot exist (test environments, sandboxed artifacts) - the main gate already scopes S5 for sandboxed artifacts, and this file follows it.
- A compensating control exists and is evidenced (an edge WAF rate limit covers an in-app limiter gap). The compensating control's evidence is recorded on the line.
- The product decision is documented and owned - this produces an exception, not a lower severity; the mark stays FAIL and the report carries it.

What never de-escalates: BLOCK items from S1-S4 in a production deliverable. The only path is fix, rescope, or the top-of-reply disclosure the main gate permits.

### H.3 Worked escalation

Consider three WARNs on rate limiting across one delivery: the login endpoint, the search endpoint, and a webhook receiver. Individually bounded, together they say "abuse resilience was not designed". The reviewer escalates the theme to one BLOCK: "abuse resilience absent as a class", and the fix is one limiter design covering all three, not three one-off limiters. The escalation is recorded in the report line as an exception with the class name, not the three instances.

## Appendix I - Evidence packs, consolidated

Each gate's header lists its evidence pack; this appendix restates them in one place so a reviewer can prepare once before marking any gate. Artifacts, not adjectives: every entry is a file, an output, or a capture that can be attached to the delivery.

### I.1 Gate A (Express / Node)

```text
1. Route inventory: output of the route-listing script or framework route map.
2. Unauthenticated probe run: every non-public route returning 401/403/404/405.
3. Header dump: curl -sI of a live response (CSP, HSTS, nosniff, referrer).
4. Dependency audit: npm audit or OSV output, triaged.
5. Middleware wiring: the app assembly file showing mount-point guards.
6. Cookie dump: one logged-in response's Set-Cookie lines.
7. Log sample: one request line post-scrub.
8. Secret scan: gitleaks/TruffleHog output over the diff.
```

### I.2 Gate B (Next.js)

```text
1. dangerouslySetInnerHTML audit: grep output with per-hit justification.
2. NEXT_PUBLIC_ audit: grep output with public-by-design classification.
3. middleware.ts: the file, plus the in-handler authz walkthrough for two actions.
4. Cookie dump: logged-in session flags.
5. Header dump: deployed response headers including CSP.
6. Cache isolation: the two-user test for authed cached data.
7. Auth config: the provider setup file (next-auth or equivalent).
```

### I.3 Gate C (Django)

```text
1. manage.py check --deploy output.
2. Settings security block excerpt.
3. |safe and mark_safe audit: grep output with per-hit justification.
4. Raw SQL audit: cursor.execute and .raw call sites showing bound params.
5. DRF permission classes or view mixins for object-level checks.
6. Two-account adversarial test run.
7. Cookie dump: session and csrf cookie flags.
```

### I.4 Gate D (FastAPI)

```text
1. Route table with response_model per route.
2. JWT verify call with pinned options; refusal test output.
3. CORS config and foreign-origin probe result.
4. Settings module (pydantic-settings) without secrets.
5. Header dump of a live response.
6. Docs-URL probe in production config.
7. Log scrub sample.
```

### I.5 Gate E (Android)

```text
1. Merged manifest export: exported components and flags.
2. Network security config file.
3. Storage review: token and preference storage code.
4. R8/ProGuard config and one release artifact inspection.
5. Permission list with purpose strings.
6. Deep-link handler and hostile-link probe results.
7. Anti-re layer decision record (see the anti-re reference volume).
```

### I.6 Gate F (AI feature)

```text
1. System prompt file (versioned in the repo).
2. Tool registry with schemas and per-feature allowlist.
3. Tool executor identity and confirmation flow.
4. PII masking module and before/after sample.
5. Provider retention/training-use settings.
6. Injection-probe run results.
7. Rate and cost cap configuration.
```

### I.7 Gate G (static)

```text
1. Build-output sweep: sinks and secret patterns with zero hits.
2. Deployed header dump.
3. Host headers config file (_headers, vercel.json, or equivalent).
4. Script inventory with pinning and SRI notes.
5. Form provider configuration.
6. Console output under CSP.
```

### I.8 Gate H (integrations)

```text
1. Vendor inventory table (section 11.1) completed.
2. Webhook signature verify code and tampered-signature probe result.
3. Replay/idempotency design and probe.
4. OAuth flow config: redirect URIs, scopes, state handling.
5. Token verification call per case 12.
6. Key storage and rotation runbook.
7. Outbound client timeout and retry configuration.
```

## Appendix J - S1-S7 across gates: the key lines at a glance

The matrix shows, for each S area, the lines that most often decide the mark in each gate. It is a review aid, not a substitute for running the full gate.

| S | Gate A | Gate B | Gate C | Gate D | Gate E | Gate F | Gate G | Gate H |
|---|---|---|---|---|---|---|---|---|
| S1 | A-S1-02 concat HTML | B-S1-01 escape hatches | C-S1-01 \|safe | D-S1-01 response models | E-S1-01 webview JS | F-S1-01 output rendering | G-S1-01 sinks | H-S1-01 payload trust |
| S2 | A-S2-03 CORS | B-S2-01 next/script | C-S2-01 ALLOWED_HOSTS | D-S2-02 CORS | E-S2-02 cleartext | F-S2-02 fetch tool SSRF | G-S2-02 SRI | H-S2-01 SDK pins |
| S3 | A-S3-01 secret scan | B-S3-01 NEXT_PUBLIC_ | C-S3-01 SECRET_KEY | D-S3-01 settings | E-S3-01 no embedded keys | F-S3-02 PII masking | G-S3-01 bundle sweep | H-S3-01 keys server-side |
| S4 | A-S4-02 mount guards | B-S4-01 middleware is glue | C-S4-03 get_queryset | D-S4-02 per-object authz | E-S4-01 exported | F-S4-01 tool identity | G-S4-01 no fake auth | H-S4-01 webhook signatures |
| S5 | A-S5-01 helmet | B-S5-01 config headers | C-S5-01 check --deploy | D-S5-01 middleware headers | E-S5-01 R8 | F-S5-01 host gate | G-S5-01 host headers | H-S5-01 TLS |
| S6 | A-S6-01 minimization | B-S6-01 consent | C-S6-01 admin PII | D-S6-01 model exclusions | E-S6-01 SDK data flows | F-S6-01 disclosure | G-S6-01 banner | H-S6-01 deletion propagation |
| S7 | A-S7-01 rate limits | B-S7-01 error boundaries | C-S7-01 throttles | D-S7-01 pagination | E-S7-02 hostile input | F-S7-02 tool quotas | G-S7-02 no false claims | H-S7-01 fail closed |

Reading the matrix: find the delivery's gates, read the intersection cells, and mark those lines first - they are historically where the marks go wrong. The full S subsections still run; the matrix only orders the work.

## Appendix K - Printing and running a gate

### K.1 The run procedure

1. **Select the gates** (Appendix D). Write the selection at the top of the marking copy: "Gates B and H, Next.js app with Stripe webhooks".
2. **Collect the evidence packs** (Appendix I). Attach them or their paths to the delivery. Do not start marking before the packs exist; marking from memory is how N/A abuse starts.
3. **Mark line by line**, one mark each, evidence line filled. Use the quick sweeps (Appendix B) for speed, then verify the decisive lines individually.
4. **Triage FAILs** (Appendix C): fix, disclose with owner and date, rescope, or escalate.
5. **Merge into the S8 line** (section 12). One line per delivery.
6. **Archive**: the marked copy with evidence paths becomes part of the delivery record. Future gates diff against it; a line that regresses from PASS to FAIL without a code reason is a process finding.

### K.2 Print conventions

- Keep the `( PASS | FAIL | N-A )` slots intact when printing so marks are legible in hard copy.
- Fill evidence lines with artifact paths or short outputs, not prose summaries; a path re-runs, a summary persuades.
- If a gate is printed for a release checklist, add the delivery id and date in the header; anonymous checklists lose their chain of custody.

### K.3 Time expectations

Rough, honest numbers for a feature-sized delivery:

| Step | Time |
|---|---|
| Gate selection | 2 minutes |
| Evidence pack collection | 10-20 minutes (first run per repo; 5 after the pack exists) |
| Marking one gate | 15-30 minutes |
| Triage and fixes | dominated by the actual fixes |
| Report line | 2 minutes |

A gate run that takes two minutes is a gate run that did not happen. The times above are the honest shape of the work; teams that consistently do it faster usually have a standing evidence pack and a clean prior run - which is the intended end state.

### K.4 Who runs the gate

The builder runs it before handover (main skill's Gate 5). A reviewer re-runs the decisive lines on delivery review, especially the BLOCK lines and any line the report marks as exception. The reviewer's re-run is what keeps the first run honest; it does not need to be exhaustive, it needs to be unpredictable.

## Appendix L - A filled marking example for Gate H

The example: a Next.js application adding Stripe as a payment provider - checkout via hosted fields, webhooks for fulfillment, no OAuth. Gates B and H apply; this appendix shows only the H marks.

### L.1 Vendor inventory

```text
| Vendor | Purpose            | Data sent            | Data received      | Keys stored where      | Webhooks            | Failure mode        |
| Stripe | payments, receipts | amount, currency, id | payment events     | server env (webhook secret, API key) | checkout.session.*, charge.* | fail closed, queue retries |
```

### L.2 The marks

- [x] H-INV-01  Inventory completed.  ( PASS )
      Evidence: the table above, reviewed in the delivery notes.
- [x] H-S1-01  Webhook payloads validated against the event schema.  ( PASS )
      Evidence: handler parses with the pinned event schema; unknown event types are acked and dropped by class.
- [x] H-S1-02  Vendor-rendered data passes rendering rules.  ( PASS )
      Evidence: receipts render amounts and ids only, through text interpolation.
- [x] H-S1-03  Log injection handled.  ( PASS )
      Evidence: structured logs; event ids are the only vendor free-text logged.
- [x] H-S2-01  SDK pinned.  ( PASS )
      Evidence: stripe package pinned exact in package.json; changelog reviewed for the version bump.
- [ ] H-S2-02  Vendor scripts with SRI.  ( N-A )
      Evidence: checkout uses Stripe hosted page redirect; no vendor script in our bundle.
- [ ] H-S2-03  Vendor iframes.  ( N-A )
      Evidence: no vendor iframes; hosted fields are on the provider's page.
- [x] H-S3-01  Keys server-side.  ( PASS )
      Evidence: API key read from server env; bundle scan shows no key patterns; client calls our API route only.
- [x] H-S3-02  Webhook secret stored server-side, rotation runbook exists.  ( PASS )
      Evidence: secret in platform env; rotation runbook doc linked in the delivery notes.
- [x] H-S3-03  Data minimized; DPA on file.  ( PASS )
      Evidence: payload builder sends amount, currency, and order id only; DPA link recorded.
- [x] H-S4-01  Webhook signatures verified constant-time, fail closed.  ( PASS )
      Evidence: verify code uses the vendor library's constant-time check; tampered-signature probe returns 400.
- [x] H-S4-02  Replay protection and idempotency.  ( PASS )
      Evidence: event id stored with unique constraint; duplicate delivery probe processed exactly once.
- [ ] H-S4-03  OAuth state and redirect_uri.  ( N-A )
      Evidence: no OAuth in this delivery; provider login is out of scope.
- [ ] H-S4-04  PKCE for public clients.  ( N-A )
      Evidence: no OAuth flows exist.
- [ ] H-S4-05  Token verification per case 12.  ( N-A )
      Evidence: no vendor tokens are consumed; session auth is unchanged.
- [ ] H-S4-06  email_verified before account linking.  ( N-A )
      Evidence: no identity linking in this delivery.
- [x] H-S4-07  Exchange happens server-side.  ( PASS )
      Evidence: session creation for checkout occurs in the API route; client receives a url, not tokens.
- [x] H-S5-01  TLS everywhere.  ( PASS )
      Evidence: webhook endpoint is HTTPS with valid cert; platform enforces TLS.
- [x] H-S5-02  Outbound calls bounded.  ( PASS )
      Evidence: SDK calls wrapped with timeout; fulfillment runs from the webhook queue, not the request path.
- [x] H-S6-01  Deletion propagation designed.  ( PASS )
      Evidence: customer records are ids only; deletion job voids records at the vendor via API.
- [x] H-S6-02  Vendor list current.  ( PASS )
      Evidence: inventory reviewed this delivery.
- [x] H-S7-01  Vendor outage fails closed.  ( PASS )
      Evidence: checkout returns a clear unavailable state on provider errors; no local fallback path exists.
- [x] H-S7-02  Webhook handlers enqueue quickly.  ( PASS )
      Evidence: handler validates, stores, enqueues, returns 2xx; processing is asynchronous and idempotent.
- [x] H-S7-03  Vendor monitoring.  ( PASS )
      Evidence: status page integrated with the ops alert channel.

### L.3 The resulting line

```text
SECURITY: Gate H passed, Gate B passed | exceptions: none | server must still: webhook secret rotation on schedule, checkout rate limits at edge, refund flow gate run before launch
```

### L.4 What the example teaches

- Six N-A marks, every one tied to a missing surface the delivery genuinely does not contain, each with a sentence that survives review.
- The evidence lines reference artifacts: a probe returning 400, a unique constraint, a runbook link. A skeptical reviewer can verify each in minutes.
- The report line's server-must-still slot carries forward the obligations that outlive the code: rotation, edge limits, and the next gate run for the refund flow.

## Appendix M - Glossary

Terms used in this file, kept short and checkable. Where a term has a deeper treatment elsewhere in the skill, the pointer follows.

- **BLOCK / WARN / NOTE** - the main gate's severities; see section 2 and [collestro-secure.md](../../collestro-secure/SKILL.md).
- **Evidence pack** - the artifact set collected before marking a gate; see section 3.3 and Appendix I.
- **Honest N/A** - a mark backed by the absence of the checked surface, provable in one sentence; see section 3.2.
- **Mount-point guard** - auth middleware bound to the same mount expression as the router it protects; see Gate A S4-02 and case 05.
- **Object-level authorization** - the per-object ownership or tenant check inside retrieval; see case 04 and law 12.
- **Complete mediation** - every request to a sensitive operation passes the checkpoint, by construction; see law 5.
- **Synchronizer token** - a CSRF token stored server-side and echoed in a header only first-party script can set; see case 09.
- **Parameterization** - values transported separately from SQL grammar at the protocol level; see case 03.
- **Allowlist sanitizer** - a sanitizer configured with explicit permitted tags and attributes, run at render time; see case 02.
- **Scheme allowlist** - URL validation by parsing and comparing the protocol against a fixed set; see case 01.
- **SSRF** - server-side request forgery; the server fetches attacker-chosen destinations; see case 07.
- **DNS rebinding** - a name that resolves differently between check and connect; see case 07's residual risk.
- **Prototype pollution** - writing through `__proto__` or `constructor.prototype` to mutate inherited state process-wide; see case 11.
- **IDOR** - insecure direct object reference; identifiers select objects without ownership checks; see case 04.
- **Open redirect** - a redirect to an attacker-controlled destination through a trusted domain; see case 08.
- **JWKS** - a JSON web key set published by an identity provider; see case 12.
- **PKCE** - proof key for code exchange, required for public OAuth clients; see Gate H S4-04.
- **Fail closed** - refusing the operation when a control cannot complete its check; see law 2 and Gate H S7-01.
- **Server-must-still** - the S8 slot carrying obligations that outlive the code change; see section 12.
- **Scope statement** - an explicit, checkable boundary of what a gate run marked; see Appendix E.3.

## Appendix N - Gate lines to case library mapping

For every gate line that cites a worked code shape, the case in [examples/vulnerability-case-library.md](../examples/vulnerability-case-library.md) carries the full BAD/GOOD pair. This table is the reverse index of the case library's section 15.6.

| Case | Gate lines that implement it |
|---|---|
| 01 reflected XSS | G-S1-01, G-S1-03; B-S1-03; A-S1-05 |
| 02 stored markdown XSS | B-S1-02, G-S1-02, F-S1-01; A-S1-06; D-S1-05 |
| 03 SQL injection | A-S1-07, C-S1-03, D-S1-02 |
| 04 IDOR | A-S4-01, B-S4-01, C-S4-03, D-S4-02, E-S4-04 |
| 05 forgotten endpoint | A-S4-02, A-S4-03; D-S4-01 |
| 06 path traversal | A-S4-10, B-S4-06, C-S4-06, D-S4-07 |
| 07 SSRF | B-S1-06, D-S2-04, F-S2-02 |
| 08 open redirect | A-S1-04, B-S4-05 |
| 09 CSRF | A-S4-07, B-S4-02, C-S4-01, D-S4-06 |
| 10 secrets in bundle | A-S3-01, B-S3-01, G-S3-01, F-S3-04, H-S3-01, E-S3-01 |
| 11 prototype pollution | A-S1-08, D-S1-07 |
| 12 JWT unverified | D-S4-03, H-S4-05; A-S4 context |

A failed line should open its case, apply the fix, run the case's test recipe, and only then re-mark. A line that fails twice for the same case needs the pattern escalated per Appendix H.

## Appendix O - Marking mistakes that recur

Collected from reviews; each is the correction, not a scolding.

- **Marking from memory.** "We do that" without the artifact. Correction: the evidence line requires a path, output, or capture. If the artifact takes longer than the fix, fix it.
- **The blanket N-A.** One sentence marking a whole S area not applicable. Correction: N/A is per line, each with its own absence proof.
- **The aspirational PASS.** Marking PASS for a control that exists in a branch, a config, or a plan but not in the deployed deliverable. Correction: the gate marks the deliverable as it will be handed over; branches are not deliverables.
- **The silent exception.** Fixing nothing and reporting "all passed". Correction: exceptions are the report's honesty slot; an empty slot with known FAILs is misrepresentation, worse than the vulnerability.
- **The double count.** The same root cause reported as three FAILs to look thorough, or one FAIL hiding three to look clean. Correction: mark lines as they are; the report line merges exceptions by root cause, and the triage note says so.
- **The framework trust.** "The framework prevents that" without naming the mechanism and showing it. Correction: name it (Rails escapes by default, React escapes text nodes) and show the case where the framework's escape hatch was not used.
- **The scope creep gate.** Running Gate E for a web delivery because "mobile is coming". Correction: gate the deliverable; record the future gate as scope, per Appendix E.3.

## Closing

The Security Gate earns its keep in one minute at handover, and this file is the version of that minute per stack. The marks are cheap, the evidence is real, the honest N/A is respectable, and the report line is one sentence long. Everything heavy - laws, rules, cases, threat models - exists so the minute is grounded, not so it can be replaced by an afternoon.

Run the gate for the deliverable that exists, mark what is checkable, disclose what is not, and state what the server must still do. That is the whole discipline; the rest of this skill is the proof it works.

## Appendix P - Reading the evidence: depth guide

Evidence lines name artifacts. This appendix says what a reviewer should actually check inside each artifact type, so "attached" is not confused with "verified".

### P.1 Header dumps

A `curl -sI` output proves deployment, not correctness. Check: CSP contains no `unsafe-inline` or `unsafe-eval` for scripts; HSTS carries a long max-age and includeSubDomains; frame-ancestors is present for anything with sensitive actions; the headers come from the deployed URL, not localhost. A header dump from a staging host proves staging's config only.

### P.2 Grep outputs

A zero-hit grep proves absence only for the pattern searched. Check: the glob covers the directories that ship; the pattern includes the obvious evasions (case variants, concatenation); hits are each traced, not bulk-dismissed. The strongest form is the grep plus a one-line disposition per hit.

### P.3 Test runs

A test run proves the tests pass, not that the tests test. Check: the adversarial cases are hostile (two accounts for authz, forged tokens for verification, tampered signatures for webhooks); assertions are on refusal shapes, not just status codes; the run is from CI, not a laptop, so it is repeatable.

### P.4 Config excerpts

A settings block proves intent, not deployment. Check: the excerpt matches the deployed environment (not a dev settings module); overrides in platform config are considered; secrets visible in the excerpt are redacted before attaching anywhere.

### P.5 Cookie dumps

Check: HttpOnly and Secure present on session cookies; SameSite matches the CSRF design; no session-bearing cookie is JS-readable; cookie names survive prefix rules where used (`__Host-`).

### P.6 Probe results

A probe (unauthenticated route sweep, tampered signature, hostile URL) proves refusal behavior. Check: the probe ran against the deployed environment; refusals are uniform (same body, same timing shape); the probe list matches the surfaces added by this delivery, not last quarter's.

### P.7 Scan outputs

Secret scans and dependency audits prove the scanner ran on the right input. Check: the scan covers the diff and, for secrets, the history of new files; findings are triaged with dispositions, not just present; the tool's ignore file has not quietly absorbed the findings.

## Appendix Q - From lines to pipeline: CI integration

Checklists mark intentions; pipelines enforce them. These mappings turn the most mechanical lines into CI gates so the human run starts from a passing baseline.

### Q.1 Directly automatable lines

| Line class | CI mechanism | Gate lines covered |
|---|---|---|
| Secret scanning | Gitleaks/TruffleHog step over diff and history | A-S3-01, B-S3-05, G-S3-01, H-S3-01 |
| Dependency audit | npm audit / pip-audit / OSV step with threshold | A-S2-02, B-S2-05, C-S2-03, D-S2-01 |
| Route authz probe | integration test sweeping routes without credentials | A-S4-03, D-S4-01 |
| Object authz adversarial test | two-account test suite run in CI | A-S4-01, C-S4-03, D-S4-02 |
| Token refusal tests | forged-token test suite | D-S4-03, H-S4-05 |
| Merge pollution fuzz | prototype-shaped payload tests | A-S1-08 |
| SSRF guard tests | internal-address probe suite | B-S1-06, D-S2-04, F-S2-02 |
| Bundle sweep | build artifact scan for sink and key patterns | G-S1-01, G-S3-01 |
| Header presence | deploy smoke test asserting header values | A-S5-01, B-S5-01, G-S5-01 |

### Q.2 Human-judgment lines

Lines requiring product or architectural judgment (minimization purpose, consent quality, claim honesty, threat model fit) stay human. The pipeline can remind (a checklist template in the PR) but cannot decide. The split is deliberate: automation owns refusal proofs, humans own honesty.

### Q.3 Wiring discipline

- CI gates fail builds; they never warn-and-pass by default. A suppression needs a comment with owner and date, mirroring the exception format.
- The route-inventory and adversarial suites run on every PR that touches routes or auth, not nightly.
- Artifact scans run after the build, against the built output, not the source alone.

## Appendix R - Team rollout

Adopting the gates takes three passes, not one memo.

### R.1 Pass one: instrument

Collect evidence packs for the existing main deliverables (Appendix I). Expect FAILs; they are the inventory of real work. Do not fix everything in pass one; mark honestly.

### R.2 Pass two: fix the BLOCKs

BLOCK-class findings from the pass-one marks get scheduled and fixed, oldest and most-recurring first. The case library supplies fixes and test recipes. Teams typically clear most of Gate A's S4 and the header work here.

### R.3 Pass three: automate

Wire Appendix Q's automatable lines into CI. After pass three, the human gate run shrinks to the judgment lines and the diff-only surfaces, and the evidence pack regenerates itself as a by-product of the pipeline.

### R.4 Signs the rollout is working

- The S8 line's exceptions slot shrinks over releases without being emptied dishonestly.
- N/A marks come with absence proofs by default.
- New endpoints arrive with their surface-map rows and their adversarial tests at the same time as the code.
- Reviews argue from laws and cases instead of taste; disagreements produce written exceptions.

## Appendix S - Short FAQ

**"The framework does this by default - do I still mark the line?"** Yes. Mark PASS with the mechanism named. Defaults also change between versions; the mark records that you checked.

**"Our backend is a managed platform (Supabase, Firebase, etc.) - which gate runs?"** The stack gate for the client surface (usually G or B), plus Gate H for the platform boundary, plus the platform's own security rules marked as the server side: the rules file (row-level security, storage rules) is where the object-authorization lines live, and the two-account test applies there exactly as written.

**"Internal-only tool - can we skip S5 headers?"** No, but severity and content adapt: the mark documents the internal boundary (VPN, SSO fronting). Headers that still apply cheaply (nosniff, frame-ancestors) stay; internet-only concerns (HSTS preload) may be scoped with the boundary named.

**"The gate blocks a demo delivery."** The main gate's own scoping applies: sandboxed artifacts get S5 as WARN, and honest scoping replaces claims. Demos with real data or real auth surfaces are not demos for gate purposes.

**"Can we run one big gate instead of several?"** No - the gates exist because evidence and traps differ per stack. Run each applicable gate; merge into one S8 line.

**"Who owns the exceptions after handover?"** The owner named in the exception text. An exception without an owner is not an exception; Appendix C.3 is the format.

**"Where do new findings go?"** Case library for reusable code shapes, rule catalog for verifiable statements, this file for stack-specific lines. Appendix F of the case library and Appendix F here describe the bar for each.

## Appendix T - Where each gate usually fails first

A reviewer's shortlist, gathered from the failure patterns the case library documents. Reading the relevant rows before marking saves a full pass.

### T.1 Stack gates

| Gate | The first failure, usually | The line that catches it |
|---|---|---|
| A (Express/Node) | Object fetches without the owner clause; mounts before guards | A-S4-01, A-S4-02 |
| B (Next.js) | `dangerouslySetInnerHTML` on CMS or model content; middleware treated as authorization | B-S1-01, B-S4-01 |
| C (Django) | `csrf_exempt` on a convenience view; settings drift between environments | C-S4-01, C-S5-01 |
| D (FastAPI) | Missing response_model exposing fields; JWT verified with header-chosen algorithm | D-S1-01, D-S4-03 |
| E (Android) | Tokens in plain SharedPreferences; exported components by habit | E-S3-02, E-S4-01 |
| F (AI) | Model output rendered raw; tools executing with service identity | F-S1-01, F-S4-01 |
| G (static) | A form-service key shipped client-side; headers never configured on the host | G-S3-02, G-S5-01 |
| H (integrations) | Webhook receiver trusting payloads without signature checks; OAuth state skipped | H-S4-01, H-S4-03 |

### T.2 Reading the shortlist honestly

The shortlist is a prior, not a verdict: a clean first failure on these lines is a good sign, and an unusual failure elsewhere deserves more attention than a usual one here. Unfamiliar failure shapes are where Appendix C.1's fourth outcome - escalate the class - most often applies, because unfamiliar usually means a trust boundary nobody mapped.

## Appendix U - Record templates

### U.1 Gate run record

```text
Delivery: <id / title>
Date: <date>
Gates run: <letters>
Evidence pack: <paths or attachments>
Marks: <attached marked copy; PASS x, FAIL y, N-A z per gate>
Report line: <the S8 line>
```

### U.2 Exception record

```text
Line: <gate-line id>
Description: <one clause>
Severity: <as marked>
Owner: <who>
Target date: <when>
Blocker: <what is needed>
Compensating control: <if any, with evidence path>
```

### U.3 Escalation record

```text
Theme: <the recurring failure class>
Instances: <line ids and deliveries>
Decision: escalated to <severity> by <who>, date <when>
Action: <the class-level fix, e.g. one limiter design covering three endpoints>
```

### U.4 Scope statement

```text
Out of scope for this gate run: <surfaces explicitly excluded>
Boundary of the run: <what was marked, in which routes/files>
Re-entry: <which gate runs when the excluded surface arrives>
```

The four templates cover the records a gate run can produce. Anything else - long narratives, screenshots of dashboards, meeting notes - attaches to the delivery, not to the record; the record stays four short blocks a future reader can scan.

End of the expanded Security Gate checklists.

## Appendix V - Ten-line minimum gates for fast re-runs

The full gates are the authority; these ten-line extracts exist for re-runs between releases, where the question is "did anything we already control regress?" A minimum gate never substitutes for a full gate run on a new surface; it only re-verifies standing controls.

### V.1 Gate A minimum

- [ ] A-MIN-01  Mount-point guards unchanged; route inventory probe still passes.  ( PASS | FAIL | N-A )
      Evidence: probe test run output.
- [ ] A-MIN-02  No new concatenated SQL or string-built HTML.  ( PASS | FAIL | N-A )
      Evidence: grep over the diff.
- [ ] A-MIN-03  New routes authorize per object.  ( PASS | FAIL | N-A )
      Evidence: two-account test for each new object type.
- [ ] A-MIN-04  Cookie flags unchanged.  ( PASS | FAIL | N-A )
      Evidence: cookie dump.
- [ ] A-MIN-05  Security headers still deployed.  ( PASS | FAIL | N-A )
      Evidence: header dump.
- [ ] A-MIN-06  Secret scan over the diff.  ( PASS | FAIL | N-A )
      Evidence: scanner output.
- [ ] A-MIN-07  Rate limits cover new endpoints.  ( PASS | FAIL | N-A )
      Evidence: limiter config diff.
- [ ] A-MIN-08  Logs still scrubbed.  ( PASS | FAIL | N-A )
      Evidence: one sample line.

### V.2 Gate B minimum

- [ ] B-MIN-01  No new `dangerouslySetInnerHTML` without sanitizer.  ( PASS | FAIL | N-A )
      Evidence: grep over the diff.
- [ ] B-MIN-02  No new `NEXT_PUBLIC_` secrets.  ( PASS | FAIL | N-A )
      Evidence: grep plus classification.
- [ ] B-MIN-03  New actions and handlers validate and authorize inside the boundary.  ( PASS | FAIL | N-A )
      Evidence: per-action walkthrough for the diff.
- [ ] B-MIN-04  New per-user data is not cached across users.  ( PASS | FAIL | N-A )
      Evidence: cache usage review for the diff.
- [ ] B-MIN-05  Headers unchanged.  ( PASS | FAIL | N-A )
      Evidence: header dump.

### V.3 Gate G minimum

- [ ] G-MIN-01  Bundle sweep: sinks and secrets.  ( PASS | FAIL | N-A )
      Evidence: scan of built output.
- [ ] G-MIN-02  Third-party scripts unchanged, pinned, SRI intact.  ( PASS | FAIL | N-A )
      Evidence: script inventory diff.
- [ ] G-MIN-03  Headers still deployed.  ( PASS | FAIL | N-A )
      Evidence: header dump.
- [ ] G-MIN-04  No new storage usage.  ( PASS | FAIL | N-A )
      Evidence: grep over the diff.
- [ ] G-MIN-05  No new claim-violating copy (auth, validation, rate limits).  ( PASS | FAIL | N-A )
      Evidence: copy diff review.

### V.4 Gate H minimum

- [ ] H-MIN-01  Webhook signature verification unchanged and fail closed.  ( PASS | FAIL | N-A )
      Evidence: tampered-signature probe.
- [ ] H-MIN-02  Idempotency holds for new event types.  ( PASS | FAIL | N-A )
      Evidence: replay probe.
- [ ] H-MIN-03  No new vendor keys client-side.  ( PASS | FAIL | N-A )
      Evidence: scan of client artifacts.
- [ ] H-MIN-04  New scopes minimal and checked at use.  ( PASS | FAIL | N-A )
      Evidence: scope diff review.
- [ ] H-MIN-05  Outbound timeouts cover new calls.  ( PASS | FAIL | N-A )
      Evidence: client wrapper diff.

## Appendix W - Honest limitations of this file

- The gates name specific libraries (helmet, DOMPurify, zod, marked, jose, passlib, pydantic) because evidence needs concrete shapes. Equivalents satisfy the same lines; the Evidence hint is what a reviewer checks, not the brand.
- Severity labels for S5-S7 follow the main gate's lean toward WARN and NOTE; a team operating a regulated product will find the labels conservative, and the main gate's own advice applies: stricter is allowed, weaker is not.
- The Android gate summarizes the anti-re volume rather than replacing it; a mobile team shipping to production reads both.
- The AI gate reflects the current practice where capability design, not prompt wording, is the control. Provider behavior changes faster than checklists; the lines are written against the boundary (what leaves, what returns, what executes) rather than against specific provider features, and the retention/consent lines need re-verification per provider policy change.
- Static-host header capabilities differ by platform; where a platform cannot set a header, the line's evidence records the limitation and the S8 report carries it as an exception with an owner, not as a silent PASS.

End of file.

## Appendix X - S8 line library

Prebuilt report lines for the delivery shapes teams hit most often. Copy, fill, and adjust; the format rules in section 12.3 still apply.

```text
# Pure frontend, no first-party server
SECURITY: Gate G passed | exceptions: none | server must still: form provider validation, spam control, rate limits at host
```

```text
# Express API, first release
SECURITY: Gate A passed | exceptions: A-S7-01 per-route limiter tuning pending (owner: <who>, date: <when>) | server must still: edge headers, DB least privilege, backup policy
```

```text
# Next.js app with OAuth provider
SECURITY: Gate B + Gate H passed | exceptions: none | server must still: provider token revocation check, CSP rollout, rate limits on auth routes
```

```text
# Django service adding a payments vendor
SECURITY: Gate C + Gate H passed | exceptions: C-S4-07 throttle tuning pending (owner: <who>, date: <when>) | server must still: webhook secret rotation, admin network restriction, refund flow gate run
```

```text
# FastAPI service adding an AI assistant with web tools
SECURITY: Gate D + Gate F passed | exceptions: F-S3-03 prompt retention policy finalization (owner: <who>, date: <when>) | server must still: provider retention audit, cost caps at provider, injection telemetry
```

```text
# Android release
SECURITY: Gate E passed | exceptions: E-S5-03 Play Integrity verdicts deferred to store release (owner: <who>, date: <when>) | server must still: object authz per request, token revocation, integrity verdict enforcement
```

```text
# A delivery with one BLOCK deferred - the disclosure form the main gate requires
SECURITY: BLOCK disclosed: A-S5-01 header deployment blocked on infra change (owner: <who>, date: <when>); Gate A otherwise passed | exceptions: as stated | server must still: headers before public launch, rate limits
```

The library covers shapes, not situations; when a delivery mixes shapes, merge lines from the closest two and keep the three-slot format.

## Appendix Y - Reviewer checklist for the gate run itself

Before accepting a delivered gate run, the reviewer checks the run, not just the marks:

- [ ] Y-01  The gate selection matches the deliverable (Appendix D).  ( PASS | FAIL )
      Evidence: the run record's gates line.
- [ ] Y-02  The evidence pack exists and paths resolve.  ( PASS | FAIL )
      Evidence: open two artifacts at random.
- [ ] Y-03  Every N/A carries an absence proof that survives one skeptical read.  ( PASS | FAIL )
      Evidence: sample three N/A marks.
- [ ] Y-04  BLOCK lines were re-verified independently, at least one surprise line too.  ( PASS | FAIL )
      Evidence: the reviewer's own probe or dump.
- [ ] Y-05  Exceptions name owners, dates, and blockers.  ( PASS | FAIL )
      Evidence: the exception records per Appendix U.2.
- [ ] Y-06  The S8 line is one line and its slots are non-empty and honest.  ( PASS | FAIL )
      Evidence: the line itself.
- [ ] Y-07  Regressions from the prior run's marks are explained.  ( PASS | FAIL )
      Evidence: diff against the archived marked copy.

A reviewer who finds the run itself failing marks that finding in the delivery review; a gate run that cannot be trusted is a process BLOCK, because every downstream control relied on it.

End of appendices.

## Appendix Z - Consolidated line index

Every line ID in this file, grouped by gate with severity and a short tag, for quick citation in reviews ("A-S4-02: mount-point guard"). Where several lines in one group share severity and theme tightly, they are compressed into one row covering the range; the full text lives in the gate section.

### Z.1 Gate A - Express / Node

| Line(s) | Severity | Tag |
|---|---|---|
| A-S1-01 to A-S1-08 | BLOCK | autoescape, no concat HTML, JSON purity, redirect validator, URL schemes, rich-text sanitizer, SQL/shell, prototype keys |
| A-S2-01, A-S2-02 | WARN | dependency pinning and audit |
| A-S2-03 | BLOCK | CORS allowlist |
| A-S2-04 to A-S2-06 | WARN | outbound timeouts, SRI on rendered scripts, package hygiene |
| A-S3-01 to A-S3-06 | BLOCK | secret scan, env handling, log scrub, generic errors, synthetic seeds, no sensitive URL/analytics payloads |
| A-S4-01 to A-S4-03 | BLOCK | object authz, mount-point guards, route-inventory test |
| A-S4-04 to A-S4-06 | BLOCK | schema validation, password hashing, cookie flags |
| A-S4-07, A-S4-08 | BLOCK | CSRF token, mutation methods |
| A-S4-09 | WARN | auth rate limits, neutral errors |
| A-S4-10, A-S4-11 | BLOCK | upload validation, hosted payment fields |
| A-S5-01 to A-S5-05 | BLOCK/WARN | helmet headers, CSP strictness, TLS and proxy trust, admin exposure, body limits |
| A-S6-01 to A-S6-04 | WARN/NOTE | minimization, deletion, audit rows, consent |
| A-S7-01 to A-S7-06 | WARN/NOTE | rate limits, pagination, timeouts, uniform refusals, logging, queue idempotency |
| A-EX-01, A-EX-02 | NOTE/WARN | non-root runtime, no dynamic eval |

### Z.2 Gate B - Next.js

| Line(s) | Severity | Tag |
|---|---|---|
| B-S1-01 to B-S1-07 | BLOCK/WARN | escape hatches, markdown pipeline, URL schemes, JSON embedding, action validation, SSRF on proxies, searchParams sinks |
| B-S2-01 to B-S2-05 | WARN | script pinning, image allowlist, noopener, iframe sandbox, dependency audit |
| B-S3-01 to B-S3-05 | BLOCK/WARN | NEXT_PUBLIC audit, client props, server-only imports, log scrub, env hygiene |
| B-S4-01 to B-S4-08 | BLOCK/WARN | in-handler authz, CSRF, cookie flags, cache isolation, safe redirects, scoped uploads, provider config, rate limits |
| B-S5-01 to B-S5-03 | BLOCK/WARN | headers, CSP, HTTPS |
| B-S6-01, B-S6-02 | WARN | consent gating, payload minimization |
| B-S7-01 to B-S7-04 | WARN/NOTE | error boundaries, idempotency, fuzz probes, request ids |

### Z.3 Gate C - Django

| Line(s) | Severity | Tag |
|---|---|---|
| C-S1-01 to C-S5-05 (S1 group) | BLOCK/WARN | autoescape, json_script, bound SQL, mark_safe audit, model URL validation |
| C-S2-01 to C-S2-04 | BLOCK/WARN | ALLOWED_HOSTS, CDN SRI, dependency pins, widgets |
| C-S3-01 to C-S3-05 | BLOCK/NOTE | SECRET_KEY, DEBUG off, log scrub, fixtures, admin mail |
| C-S4-01 to C-S4-08 | BLOCK/WARN | CSRF middleware, cookie flags, object authz, view guards, hashers, uploads, throttles, neutral reset |
| C-S5-01 to C-S5-03 | BLOCK/WARN | check --deploy, secure settings, CSP |
| C-S6-01, C-S6-02 | WARN | admin PII, deletion flows |
| C-S7-01 to C-S7-03 | WARN/NOTE | throttles, pagination, request ids |

### Z.4 Gate D - FastAPI

| Line(s) | Severity | Tag |
|---|---|---|
| D-S1-01 to D-S1-07 | BLOCK/WARN | response models, bound SQL, autoescape, URL schemes, rich text, docs gating, prototype keys |
| D-S2-01 to D-S2-04 | WARN/BLOCK | dependency pins, CORS, outbound timeouts, queue and SSRF |
| D-S3-01 to D-S3-04 | BLOCK | settings, log scrub, generic errors, synthetic data |
| D-S4-01 to D-S4-09 | BLOCK/WARN | auth dependency, per-object authz, JWT pins, hashing, input models, CSRF, uploads, rate limits, methods |
| D-S5-01 to D-S5-03 | BLOCK/WARN | headers, TLS cookies, docs exposure |
| D-S6-01, D-S6-02 | WARN | model exclusions, deletion |
| D-S7-01 to D-S7-04 | WARN/NOTE | pagination, timeouts, logging, fuzz |

### Z.5 Gate E - Android

| Line(s) | Severity | Tag |
|---|---|---|
| E-S1-01 to E-S1-05 | BLOCK | webview JS, bridge, loadUrl, deep links, intents |
| E-S2-01 to E-S2-04 | WARN/BLOCK | SDK pins, cleartext config, auth hosts, CVE scan |
| E-S3-01 to E-S3-05 | BLOCK/WARN/NOTE | no embedded keys, encrypted storage, log policy, backup rules, FLAG_SECURE |
| E-S4-01 to E-S4-06 | BLOCK/WARN | exported components, biometric step-up, token rotation, server authz, permissions, pinning |
| E-S5-01 to E-S5-03 | WARN/BLOCK/NOTE | R8 and debuggable, TLS only, anti-tamper |
| E-S6-01, E-S6-02 | WARN | data disclosure, deletion |
| E-S7-01, E-S7-02 | NOTE | crash scrub, parser fuzz |
| E-EX-01 | BLOCK | backend isolation |

### Z.6 Gate F - AI feature

| Line(s) | Severity | Tag |
|---|---|---|
| F-S1-01 to F-S1-05 | BLOCK/WARN | output rendering, tool schemas, instruction/data split, prompt hygiene, no code execution |
| F-S2-01 to F-S2-04 | WARN/BLOCK | SDK pinning, fetch-tool SSRF, retrieval quarantine, retention settings |
| F-S3-01 to F-S3-04 | BLOCK/WARN | no secrets in prompts, PII masking, logging policy, keys server-side |
| F-S4-01 to F-S4-05 | BLOCK/WARN | tool identity, retrieval scoping, destructive confirmation, tool allowlists, human review |
| F-S5-01, F-S5-02 | WARN | host S5, provider transport |
| F-S6-01 to F-S6-03 | WARN/NOTE | disclosure, disclaimers, opt-out |
| F-S7-01 to F-S7-04 | WARN/BLOCK/NOTE | cost caps, tool quotas, injection telemetry, fail closed |

### Z.7 Gate G - Static / frontend-only

| Line(s) | Severity | Tag |
|---|---|---|
| G-S1-01 to G-S1-05 | BLOCK/WARN | sinks, markdown, URL schemes, dynamic code, JSON embedding |
| G-S2-01 to G-S2-05 | WARN/BLOCK | noopener, SRI, justification, iframes, build deps |
| G-S3-01 to G-S3-04 | BLOCK | bundle secrets, form endpoints, storage APIs, synthetic content |
| G-S4-01 to G-S4-05 | BLOCK/WARN/NOTE | no client-only auth, provider forms, UX-only label, hosted payments, failure states |
| G-S5-01 to G-S5-03 | BLOCK/WARN | host headers, CSP, HTTPS |
| G-S6-01, G-S6-02 | WARN | consent honesty, gating |
| G-S7-01, G-S7-02 | NOTE/WARN | graceful failure, no false claims |

### Z.8 Gate H - Third-party integration

| Line(s) | Severity | Tag |
|---|---|---|
| H-INV-01 | NOTE | vendor inventory |
| H-S1-01 to H-S1-03 | BLOCK/WARN | payload validation, render rules, log injection |
| H-S2-01 to H-S2-03 | WARN | SDK pins, SRI, iframe sandbox |
| H-S3-01 to H-S3-03 | BLOCK/WARN | keys server-side, webhook secrets, data minimization |
| H-S4-01 to H-S4-07 | BLOCK/WARN | signature verify, replay idempotency, OAuth state, PKCE, token verify, email linking, server exchange |
| H-S5-01, H-S5-02 | BLOCK/WARN | TLS, timeouts and retries |
| H-S6-01, H-S6-02 | WARN/NOTE | deletion propagation, subprocessor currency |
| H-S7-01 to H-S7-03 | WARN/NOTE | fail closed, fast handlers, monitoring |

### Z.9 Minimum-gate lines

| Line(s) | Tag |
|---|---|
| A-MIN-01 to A-MIN-08 | standing-control re-verification for Express |
| B-MIN-01 to B-MIN-05 | standing-control re-verification for Next.js |
| G-MIN-01 to G-MIN-05 | standing-control re-verification for static |
| H-MIN-01 to H-MIN-05 | standing-control re-verification for integrations |

The index is complete as of this file's writing. New lines append to their gate section first and to this index in the same change, per Appendix G.
