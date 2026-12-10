# Frontend security checklist — CSP, SRI, sanitization, auth forms

Read this when the deliverable is a deployable frontend (site, app, landing page) and `collestro-secure` S1–S7 needs concrete copy-paste-level guidance. Gate severity for each item is marked BLOCK/WARN as in the gate.

## 1. Content-Security-Policy (WARN in sandboxed artifacts; BLOCK to omit in production deliverables)

Start from the strictest policy that could work, then loosen only what the app proves it needs:

```
Content-Security-Policy:
  default-src 'self';
  script-src 'self';
  style-src 'self';
  img-src 'self' data:;
  font-src 'self';
  connect-src 'self';
  frame-ancestors 'none';
  base-uri 'self';
  form-action 'self';
  object-src 'none';
```

- **Never** `script-src 'unsafe-inline'` or `'unsafe-eval'` in a production deliverable. If an inline script is unavoidable, use a nonce: `script-src 'self' 'nonce-<random-per-response>'` and put the nonce on every script tag; never reuse a nonce across responses.
- If a vendor demands `unsafe-inline`, isolate it in an iframe with its own policy and say why in the security report.
- Serve the policy as a real HTTP header (meta tags do not cover everything and are too late for some loads).
- Quick self-test: after adding CSP, open the console — every violation is either a dependency you forgot to allowlist or an injected script you just caught.

## 2. Subresource integrity (SRI) — for anything loaded from a CDN (BLOCK when missing on scripts)

```html
<script src="https://cdn.example.com/lib.min.js"
        integrity="sha384-<base64-hash>"
        crossorigin="anonymous"
        referrerpolicy="no-referrer"></script>
```

- Generate the hash: `openssl dgst -sha384 -binary FILE | openssl base64 -A` (or the SRI generator of the CDN). The hash must match the **exact file** you reference — update it on version bumps, which is why versions are pinned first.
- Pin the version in the URL (`lib@1.7.3/lib.min.js`, never `lib@latest`). `@latest` + SRI will break loudly on their next release — that loudness is the point.
- Prefer self-hosting when licensing allows: it removes the third party entirely and is faster than the discussion about pinning.
- Scripts that must stay dynamic (A/B, maps) go last, get `defer`, and get justified in the report (S2: "each remote request is justified").

## 3. Sanitization (S1 — BLOCK)

| Input becomes | Rule |
|---|---|
| Text in HTML | Default safe: `textContent`, React/Vue text interpolation. No action needed. |
| HTML from user input | Vetted sanitizer with an allowlist config (DOMPurify: `DOMPurify.sanitize(html, {ALLOWED_TAGS: [...], ALLOWED_ATTR: [...]})`) — run it **at render time**, not once at store time |
| Markdown | Renderer with sanitizer enabled (`marked` + DOMPurify, or `sanitize: true` equivalents); hand-rolled regex converters are a finding, not a feature |
| URLs | Allowlist schemes `http:, https:, mailto:, tel:`; reject `javascript:`, `data:` (except `data:image/` for explicitly reviewed uploads); parse, don't string-match |
| Style strings | Never from user input. If truly needed, allowlist properties server-side |
| JSON inside `<script>` | `JSON.stringify` + escape `<`, and prefer `textContent` of a `<script type="application/json">` block |

React escape hatch rule: every `dangerouslySetInnerHTML` is a finding in review unless the value provably passed a sanitizer at the same layer. Same for Vue `v-html` and Svelte `{@html …}`.

## 4. Auth forms (S4 — BLOCK/WARN)

```html
<label for="email">Email</label>
<input id="email" name="email" type="email" autocomplete="email" required>
<label for="pw">Password</label>
<input id="pw" name="password" type="password" autocomplete="current-password" required>
<button type="submit">Sign in</button>
```

- `autocomplete`: `current-password` for login, `new-password` for signup/reset; OTP fields get `autocomplete="one-time-code" inputmode="numeric"`. Password managers and paste must work — no `onpaste="return false"` (finding).
- Show/hide password toggles `type` between `password` and `text` and carries `aria-label="Show password"` + `aria-pressed`.
- **Enumeration-safe messages**: one neutral failure message for "wrong password" and "no such account" ("Incorrect email or password."). Same response time profile for both (do not short-circuit the unknown-email path visibly).
- Reset flow: same neutrality; the confirmation page says "if that email exists, we sent a link" — never "sent!" for a non-existent account.
- The form states in comments/PR text what the server must still do: re-validate, authorize, rate-limit, hash with a modern algorithm, rotate sessions after login. Client checks are UX only.
- Disable submit after first click; on failure preserve both fields; error text links to the field via `aria-describedby`.

## 5. Ten-minute final sweep (maps to S1–S7)

1. View-source search the built output for: secrets patterns (`sk_`, `AKIA`, `Bearer `, client IDs that should be server-side), `innerHTML`, `eval(`, `javascript:`.
2. Console clean under CSP; zero mixed-content warnings.
3. Every `target="_blank"` has `rel="noopener noreferrer"`.
4. Every iframe: `sandbox` with minimal allow-list + explicit `allow`.
5. Every form: label visible, autocomplete right, error states preserve input.
6. Report line appended (S8), exceptions at the top of the delivery.
