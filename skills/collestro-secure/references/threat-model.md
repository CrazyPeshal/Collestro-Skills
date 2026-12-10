# Threat model in one page — STRIDE with a worked example

Read this when `collestro-secure` step 2 says "threaten it" and the task is bigger than a form — a new feature with a trust boundary, auth, payments, uploads, or third parties. Budget: 15 minutes for a feature, not a workshop.

## The method

1. **Draw the trust boundaries** (plain text is fine):
   `User browser ──▶ our API ──▶ our DB`, plus every extra hop: third-party APIs, webhooks, admin tools, background jobs, file storage.
2. **At each boundary, walk the six STRIDE questions.** For each threat that is plausible, name the control and which Security Gate item (S1–S7) it maps to.
3. Anything you cannot control inside this task goes in the security report as "server must still …".

| Letter | Threat | Ask | Typical control |
|---|---|---|---|
| **S** | Spoofing | Can someone pretend to be another user/system? | Server-side session/token verification, signed webhooks |
| **T** | Tampering | Can data be modified in transit, in the client, or by other tenants? | TLS, server-side authorization per object, integrity hashes (SRI) |
| **R** | Repudiation | Can an action be denied later? | Audit log with actor, action, object, timestamp |
| **I** | Information disclosure | Can data leak to the wrong reader (logs, errors, other tenants, bundles)? | Authz filter before retrieval, no secrets in client, generic error messages |
| **D** | Denial of service | Can one user exhaust resources? | Rate limits, size limits, pagination, timeouts |
| **E** | Elevation of privilege | Can a user gain rights they should not have? | Least privilege, role checks on the server, safe defaults on new endpoints |

## Worked example: "comments with attachments" feature

Feature: logged-in users post comments; comments may include one attached image; admins can delete any comment. Boundaries: `browser → API → DB + object storage`, plus `object storage → browser` (public read URL).

| # | Boundary | STRIDE | Plausible attack | Control | Gate |
|---|---|---|---|---|---|
| 1 | browser→API | S | Forged session cookie | HttpOnly+Secure+SameSite cookies; sessions validated server-side on every request | S4 |
| 2 | browser→API | T | `content` field carries `<script>` (stored XSS for every reader) | Render markdown via a vetted sanitizer with an allowlist, never string-built HTML | S1 |
| 3 | browser→API | T | Attachment `url` set to `javascript:` or another tenant's file | Validate scheme (http/https only) and re-check object ownership server-side | S1, S4 |
| 4 | API→DB | I | Comment list query forgets the tenant filter after refactor | Authorization filter *before* rendering, not client-side; test with two tenants | S4 |
| 5 | API→storage | E | Client picks the storage key → overwrites another user's file | Server generates the key; client sends only bytes + declared type | S4 |
| 6 | storage→browser | I | Public bucket exposes every attachment | Signed, short-lived URLs per object; bucket itself private | S3 |
| 7 | browser→API | D | 10k-char comments or 5GB uploads | Size/type limits enforced server-side (client limits are UX only); rate limit per user | S7 |
| 8 | browser→API | R | "I never posted that" | Audit rows for create/delete with actor IDs | — (record) |
| 9 | API→browser | I | Verbose error leaks SQL/paths | Generic messages, details to server logs only | S7 |

Output of the 15 minutes: this table (or the rows relevant to your feature) + the S8 report line. If rows 4 or 5 exist in your feature and you have no control, that is a **BLOCK**: do not hand over silently.

## Sizing rule

- One form, no storage, one trust boundary → the S1–S4 checklist alone is enough; skip the table.
- Two or more boundaries, third-party calls, files, or money → the table, every row.
- If a row's control is "we'll add it later", the report states the exception with an owner and a date.
