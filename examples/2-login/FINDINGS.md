# Pair 2 — Login form with and without the Security Gate

The same sign-in task, two implementations. The "before" is a typical AI-built form; the "after" is the same form after running the Security Gate (`skills/collestro-secure/SKILL.md`, S1–S7).

## Security Gate findings on `before.html`

| Gate item | Severity | Finding (verbatim location) |
|---|---|---|
| S3 | **BLOCK** | Email persisted to `localStorage` on every failed attempt (`localStorage.setItem('lastEmail', email)`) — PII stored client-side with no need |
| S1 | **BLOCK** | Server-provided detail string echoed into the DOM via `msg.innerHTML = data.detail \|\| 'Something failed'` — an HTML-injection sink driven by server data |
| S4 | **BLOCK** | Account enumeration: distinct messages "No account found for {email}" (404) and "Wrong password for {email}" (401), both echoing the typed address |
| S1 | **BLOCK** | `msg.innerHTML = 'No account found for <b>' + email + '</b>'` — user input concatenated into an HTML sink (stored XSS via crafted "email") |
| S4 | **BLOCK** | Password paste blocked (`onpaste="return false"`) — breaks password managers |
| S4 | WARN | No `autocomplete` attributes; email field is `type="text"` (wrong keyboard on phones) |
| S4 | WARN | Double submit not prevented — button stays enabled during the request |
| S4 | WARN | Input cleared? Not cleared — but on error, focus and values are abandoned (no recovery affordance) |
| S4 | WARN | No visible labels (placeholder-only) — label disappears on input, fails WCAG 3.3.2 |
| S2 | WARN | `target="_blank"` links without `rel="noopener noreferrer"` |
| S7 | NOTE | Network failure message is generic "Network error" with no next step |

## What `after.html` fixes (same gate, same order)

| Fix | Gate item |
|---|---|
| Visible `<label>`s; validation on blur then change; `aria-invalid` | S4 / a11y |
| `autocomplete="email"` / `current-password`; `type="email"`/`type="password"`; paste allowed; hint says so | S4 |
| Show/hide toggle with `aria-label` + `aria-pressed` | S4 |
| One neutral failure message for unknown account **and** wrong password; no server detail echoed; `textContent` only (no HTML sink) | S4 + S1 |
| No `localStorage`/`sessionStorage` — comment in code marks the intent | S3 |
| Submit disabled while pending, restored in `finally`; error focus moved to password with `select()` for fast retry | S4 |
| Neutral links styled normally, no `target="_blank"` needed | S2 |
| Specific network-failure message with a next step ("Check your connection and try again") | S7 |

## The report line (S8) for the after form

```
SECURITY: passed S1-S4 | exceptions: none in artifact | server must still: re-validate credentials, rate-limit by IP+account, use constant-time comparison, hash with bcrypt/argon2, rotate session on login
```

## 60-second verification

1. Open both files side by side.
2. In `before.html`, type a "fake" email with `<img src=x onerror=alert(1)>@x.io` and a wrong password against a mock server that echoes `detail` — the alert fires. In `after.html` the same input renders as inert text.
3. `grep -nE "innerHTML *=|localStorage\.|onpaste=" before.html` → 5 code sites; same command on `after.html` → 0.
4. In `after.html`, paste a password — allowed. Toggle Show — screen readers hear the state change.

Both files are client-only demos: the real enforcement points are server-side, which is exactly what the S8 line above records.
