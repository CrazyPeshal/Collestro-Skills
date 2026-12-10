# Cryptography and Authentication — Depth Reference

Part of `collestro-secure` (references/). Companions: the checkable rules in [rules/security-rule-catalog.md](../rules/security-rule-catalog.md), the reasoning in [laws/security-laws.md](../laws/security-laws.md), the BAD/GOOD pairs in [examples/vulnerability-case-library.md](../examples/vulnerability-case-library.md), the framework mapping in [references/owasp-asvs-threat-modeling.md](owasp-asvs-threat-modeling.md), and the Security Gate (S1-S8) in [collestro-secure.md](../../collestro-secure/SKILL.md).

## Purpose and scope

The rule catalog states what must be true; the case library shows what a failure looks like in code. This file goes one level deeper on cryptography and authentication: the parameters, the wire formats, the flow sequences, and the migration paths behind the rules. Where the catalog says "hash passwords with a modern memory-hard KDF" (R-SEC-33), this file says which KDF, which parameters, why those numbers, what the annotated code looks like, and how to migrate the hashes you already stored. It complements the other files and deliberately does not restate their checklists: cite a rule for verification, cite this file for the design conversation.

Ten sections follow the life of a secret in a web system: passwords are hashed (1), identities become tokens and sessions (2), data is encrypted (3) under keys someone must manage (4) and transport (5) protects everything in flight. All of it stands on randomness (6). Federated identity (7) replaces passwords for many flows. Section 8 collects the mistakes that account for most crypto findings in review, section 9 defines how every claim in the previous sections is proven, and section 10 turns the two most common migrations - hash upgrades and token format changes - into playbooks with rollback notes.

**Version note.** Parameter guidance below reflects public specifications and cheat-sheet guidance as of training knowledge (RFC 9106 for Argon2, the OWASP Password Storage Cheat Sheet tradition for floors, RFC 9700 for OAuth 2.0 security best practice, RFC 8996 deprecating TLS 1.0/1.1). None of these sources were fetched in this pass. Before quoting exact iteration counts or floors in a client deliverable, verify against the current editions; the reasoning in this file survives parameter drift, the numbers may not.

**Conventions.** Code is minimal and synthetic; comments carry the reasoning at the line where it applies. `BAD:` marks the decision that creates exposure, `FIX:` or `GOOD:` marks the correction. Every claim in every section is mapped to a verification method in section 9 - if a claim here cannot be tested by the methods there, it is opinion and says so. Cross-references cite rule IDs (R-SEC-xx) and case numbers (case 01-12) from the companion files rather than restating them.

## Table of contents

- [1. Hashing passwords](#1-hashing-passwords)
  - [1.1 The threat this layer answers](#11-the-threat-this-layer-answers)
  - [1.2 Choosing the algorithm](#12-choosing-the-algorithm)
  - [1.3 Parameters and the numbers behind them](#13-parameters-and-the-numbers-behind-them)
  - [1.4 Peppers: a secret key in front of the hash](#14-peppers-a-secret-key-in-front-of-the-hash)
  - [1.5 Annotated good implementation](#15-annotated-good-implementation)
  - [1.6 Annotated bad implementations](#16-annotated-bad-implementations)
  - [1.7 The verify path](#17-the-verify-path)
  - [1.8 Migrating legacy password hashes](#18-migrating-legacy-password-hashes)
  - [1.9 Interplay with password policy and rate limits](#19-interplay-with-password-policy-and-rate-limits)
  - [1.10 Where the rules live](#110-where-the-rules-live)
- [2. Tokens and sessions](#2-tokens-and-sessions)
  - [2.1 Two token families](#21-two-token-families)
  - [2.2 Session cookies: anatomy and flags](#22-session-cookies-anatomy-and-flags)
  - [2.3 The session lifecycle](#23-the-session-lifecycle)
  - [2.4 Session fixation: annotated flow](#24-session-fixation-annotated-flow)
  - [2.5 JWT anatomy, claims, and claims to avoid](#25-jwt-anatomy-claims-and-claims-to-avoid)
  - [2.6 Algorithm confusion](#26-algorithm-confusion)
  - [2.7 Storage: the XSS versus CSRF trade-off](#27-storage-the-xss-versus-csrf-trade-off)
  - [2.8 Revocation strategies](#28-revocation-strategies)
  - [2.9 Where the rules live](#29-where-the-rules-live)
- [3. Symmetric encryption basics](#3-symmetric-encryption-basics)
  - [3.1 What symmetric encryption gives you, and what it does not](#31-what-symmetric-encryption-gives-you-and-what-it-does-not)
  - [3.2 Choosing the algorithm](#32-choosing-the-algorithm)
  - [3.3 Nonce discipline for AES-GCM](#33-nonce-discipline-for-aes-gcm)
  - [3.4 Annotated good implementation](#34-annotated-good-implementation)
  - [3.5 Annotated bad implementations](#35-annotated-bad-implementations)
  - [3.6 Envelope format and versioning](#36-envelope-format-and-versioning)
  - [3.7 Where the rules live](#37-where-the-rules-live)
- [4. Key management](#4-key-management)
  - [4.1 The key lifecycle](#41-the-key-lifecycle)
  - [4.2 Environment variables versus KMS versus HSM](#42-environment-variables-versus-kms-versus-hsm)
  - [4.3 Envelope encryption, annotated](#43-envelope-encryption-annotated)
  - [4.4 Rotation strategies](#44-rotation-strategies)
  - [4.5 Rotating signing keys](#45-rotating-signing-keys)
  - [4.6 Key compromise playbook](#46-key-compromise-playbook)
  - [4.7 Key separation](#47-key-separation)
  - [4.8 Where the rules live](#48-where-the-rules-live)
- [5. TLS in practice](#5-tls-in-practice)
  - [5.1 Protocol versions](#51-protocol-versions)
  - [5.2 Cipher suite posture](#52-cipher-suite-posture)
  - [5.3 Certificates and renewal](#53-certificates-and-renewal)
  - [5.4 HSTS, staged](#54-hsts-staged)
  - [5.5 Certificate pinning trade-offs](#55-certificate-pinning-trade-offs)
  - [5.6 Common TLS misconfigurations](#56-common-tls-misconfigurations)
  - [5.7 Verifying TLS posture](#57-verifying-tls-posture)
  - [5.8 Where the rules live](#58-where-the-rules-live)
- [6. Randomness](#6-randomness)
  - [6.1 Two families of randomness](#61-two-families-of-randomness)
  - [6.2 What must come from a CSPRNG](#62-what-must-come-from-a-csprng)
  - [6.3 The per-language map](#63-the-per-language-map)
  - [6.4 Annotated good token generation](#64-annotated-good-token-generation)
  - [6.5 Annotated bad token generation](#65-annotated-bad-token-generation)
  - [6.6 Sizing tokens by entropy](#66-sizing-tokens-by-entropy)
  - [6.7 UUIDs and identifiers](#67-uuids-and-identifiers)
  - [6.8 Verifying randomness claims](#68-verifying-randomness-claims)
  - [6.9 Where the rules live](#69-where-the-rules-live)
- [7. OAuth and OIDC flows for web and mobile](#7-oauth-and-oidc-flows-for-web-and-mobile)
  - [7.1 Vocabulary](#71-vocabulary)
  - [7.2 Which flows exist, which are dead](#72-which-flows-exist-which-are-dead)
  - [7.3 Authorization code plus PKCE, annotated](#73-authorization-code-plus-pkce-annotated)
  - [7.4 State, nonce, and verifier: three different jobs](#74-state-nonce-and-verifier-three-different-jobs)
  - [7.5 SPAs and mobile apps](#75-spas-and-mobile-apps)
  - [7.6 Backend-for-frontend](#76-backend-for-frontend)
  - [7.7 Validating tokens at the resource server](#77-validating-tokens-at-the-resource-server)
  - [7.8 Common OAuth mistakes](#78-common-oauth-mistakes)
  - [7.9 Where the rules live](#79-where-the-rules-live)
- [8. Common crypto mistakes gallery](#8-common-crypto-mistakes-gallery)
  - [8.1 How to read the gallery](#81-how-to-read-the-gallery)
  - [8.2 Mistake 01 - ECB mode](#82-mistake-01---ecb-mode)
  - [8.3 Mistake 02 - Static IVs](#83-mistake-02---static-ivs)
  - [8.4 Mistake 03 - MD5 and SHA-1 for security purposes](#84-mistake-03---md5-and-sha-1-for-security-purposes)
  - [8.5 Mistake 04 - Homemade schemes](#85-mistake-04---homemade-schemes)
  - [8.6 Mistake 05 - MAC-then-encrypt orderings](#86-mistake-05---mac-then-encrypt-orderings)
  - [8.7 Mistake 06 - Unauthenticated ciphertext](#87-mistake-06---unauthenticated-ciphertext)
  - [8.8 Mistake 07 - Thin entropy](#88-mistake-07---thin-entropy)
  - [8.9 Mistake 08 - Encryption where hashing was needed](#89-mistake-08---encryption-where-hashing-was-needed)
  - [8.10 Mistake 09 - Counter and nonce management failure](#810-mistake-09---counter-and-nonce-management-failure)
  - [8.11 Mistake 10 - Hardcoded or derived keys](#811-mistake-10---hardcoded-or-derived-keys)
  - [8.12 Gallery cross-references](#812-gallery-cross-references)
- [9. Verification methods](#9-verification-methods)
  - [9.1 Every claim earns an executable proof](#91-every-claim-earns-an-executable-proof)
  - [9.2 Known-answer tests](#92-known-answer-tests)
  - [9.3 Property and invariant tests](#93-property-and-invariant-tests)
  - [9.4 Negative tests](#94-negative-tests)
  - [9.5 Library and version checks](#95-library-and-version-checks)
  - [9.6 Static checks for banned patterns](#96-static-checks-for-banned-patterns)
  - [9.7 Claim-to-test map](#97-claim-to-test-map)
  - [9.8 Recording evidence](#98-recording-evidence)
- [10. Migration playbooks](#10-migration-playbooks)
  - [10.1 The migration method](#101-the-migration-method)
  - [10.2 Playbook A - password hash migration](#102-playbook-a---password-hash-migration)
  - [10.3 Playbook B - token format migration](#103-playbook-b---token-format-migration)
  - [10.4 Playbook C - session and cookie changes](#104-playbook-c---session-and-cookie-changes)
  - [10.5 What makes rollback possible](#105-what-makes-rollback-possible)
  - [10.6 Migration checklist](#106-migration-checklist)
- [11. Quick reference card](#11-quick-reference-card)
  - [11.1 Parameters at a glance](#111-parameters-at-a-glance)
  - [11.2 Decisions at a glance](#112-decisions-at-a-glance)
  - [11.3 The review checklist, condensed](#113-the-review-checklist-condensed)
  - [11.4 Authoritative sources](#114-authoritative-sources)
  - [11.5 Worked mini-reviews](#115-worked-mini-reviews)
  - [11.6 Registers and paper trails](#116-registers-and-paper-trails)
  - [11.7 Re-tune playbook: when parameters drift](#117-re-tune-playbook-when-parameters-drift)
  - [11.8 Symptom index: smells to sections](#118-symptom-index-smells-to-sections)
  - [11.9 How this file pairs with the skill](#119-how-this-file-pairs-with-the-skill)
  - [11.10 Scope boundaries](#1110-scope-boundaries)

## 1. Hashing passwords

Password hashing is the one cryptographic operation almost every web system performs, and the one where parameters - not algorithm choice alone - decide whether a stolen database is a bad week or a company-ending event. This section fixes the decision framework: which algorithm, which parameters, when to add a pepper, what correct code looks like, and how to move off the hashes you already have.

### 1.1 The threat this layer answers

The threat model is narrow and brutal: an attacker obtains your user table (SQL injection, misconfigured backup, insider, leaked dump) and now owns every password record. Password hashing exists to make offline guessing from that dump expensive per guess.

Three properties do the work, and each maps to a physical fact about computers:

1. **Salted** - a unique random value per password, stored alongside the hash. Without it, one precomputed table attacks every account; with it, the attacker must attack each account separately. Salts are not secret and need no protection.
2. **Slow (work factor)** - the hash runs 100-350 milliseconds on your production hardware instead of microseconds. The legitimate path pays the cost once per login; the attacker pays it billions of times.
3. **Memory-hard** - the computation must consume a tunable block of memory. General-purpose GPUs and ASICs parallelize arithmetic beautifully but have little fast memory per core, so memory cost attacks their economic advantage directly. This is the property that separates Argon2 and scrypt from PBKDF2 and bcrypt.

The converse clarifies scope: password hashing does not provide confidentiality (nothing to decrypt - verification is a comparison), does not authenticate messages, and must never be reused as a general-purpose hash. The inverse mistake is just as common: using a fast digest (SHA-256, MD5) for passwords because "hashing is hashing". A password is a low-entropy secret, a low-entropy secret needs an expensive hash, and that is the entire distinction.

For general message digests, key derivations from high-entropy keys, and integrity checks, use SHA-256 and HMAC-SHA-256 and move on; section 8, mistake 03 covers the confusion in detail.

### 1.2 Choosing the algorithm

| Situation | Algorithm | Why |
|---|---|---|
| New system, no constraints | **Argon2id** | Winner of the Password Hashing Competition (2015); memory-hard and side-channel-resistant in its hybrid mode. The default unless something below forbids it. |
| Argon2 unavailable in the stack | **scrypt** | Memory-hard, standardized (RFC 7914), widely available. Slightly trickier parameters (three values that interact). |
| Need FIPS-validated primitives only | **PBKDF2-HMAC-SHA-256** | The only NIST-approved option of the four. Not memory-hard - compensating iterations are mandatory, and say so in the ADR. |
| Interop with a legacy ecosystem that only speaks bcrypt | **bcrypt** | Battle-tested since 1999, deliberately conservative parameter space (cost = 2^rounds). Memory usage is fixed at about 4 KiB, so it offers no memory hardness against GPU rigs. |
| Anything MD5, SHA-1, SHA-256-fast, or homebrew | **Replace it** | See 1.8 and playbook A in section 10. These are not password hashers; the migration section exists precisely for them. |

One decision table covers most projects: Argon2id unless a compliance regime or an ecosystem constraint says otherwise, and the constraint is written down where the next engineer will find it.

### 1.3 Parameters and the numbers behind them

Parameters are the actual security of the system; the algorithm is just the vehicle. The floors below follow the OWASP Password Storage Cheat Sheet tradition and RFC 9106; treat them as minimums, tune upward on your own hardware, and record the decision.

| Algorithm | Minimum today | Comfortable | Notes |
|---|---|---|---|
| Argon2id | memory 19 MiB (19456 KiB), passes t=2, lanes p=1 | memory 46-64+ MiB, t=2-3, p=2 on multi-core | RFC 9106's high-memory recommendation (t=1, p=4, m=2 GiB) is for dedicated password-hashing services, not request threads. |
| scrypt | N=2^17 (131072), r=8, p=1 | N=2^18+ where memory allows | Memory use is about 128 * N * r bytes, so the minimum is roughly 128 MiB per login. |
| bcrypt | cost 10 | cost 12 | Each +1 doubles the work; cost 12 is roughly 250 ms on 2020s server hardware. |
| PBKDF2-HMAC-SHA-256 | 600,000 iterations | 1,000,000+ | Cheaper per guess than the memory-hard options at equal latency - one reason it is the last resort. |

How to reason about the numbers rather than copy them:

- **Target latency, then parameters.** Pick a per-login budget (100-350 ms of KDF time is the common band), measure on production-class hardware, and set parameters to land in the band. A number copied from a blog post that runs 4 seconds on your undersized container is a denial-of-service bug against yourself.
- **Memory before time.** For Argon2 and scrypt, attackers scale time cheaply with parallel cores but not memory. When in doubt, spend the budget on memory.
- **The attacker's math.** An 8-character lowercase password has about 37.6 bits of entropy (26^8 = 2.1 * 10^11, roughly 2^37.6). At 100 billion guesses per second on a fast-hash dump, that is an afternoon. At 10,000 guesses per second (a real Argon2id rig), it is centuries. The parameters do not make strong passwords stronger; they make weak passwords expensive.
- **Re-evaluate on a calendar.** Hardware improves annually in the direction of more parallelism. R-SEC-60 puts security maintenance on a calendar; KDF parameter review belongs on it, annually.
- **Encode parameters in the hash string.** Argon2 and bcrypt embed cost parameters in their encoded output (`$argon2id$v=19$m=19456,t=2,p=1$...`, `$2b$12$...`). Verification must use the parameters stored in the string, never global constants - otherwise upgrading parameters silently breaks every existing account.

### 1.4 Peppers: a secret key in front of the hash

A pepper is a secret value, not stored with the password records, mixed into every hash. The threat it addresses is specific: if the database leaks alone (SQL injection, snapshot), the attacker cannot verify guesses at all, because the offline computation needs the pepper. If the application server also leaks, the pepper is worth nothing - so the pepper moves the trust boundary, it does not remove it.

Two workable constructions:

```text
stored = encode(argon2id(pw, salt, params))            then  HMAC-SHA-256(pepper_key, stored-value) prepended
or
stored = argon2id(pw + pepper, salt, params)           -- concatenation; simpler but changes the password space subtly
```

The HMAC-over-the-hash construction is preferred: it keeps the KDF's parameter encoding intact, makes pepper rotation independent of hash parameters, and avoids the "what happens to special characters in concatenation" questions entirely.

Rules that keep a pepper from becoming a liability:

- The pepper key lives in the KMS or secret manager with the same discipline as any production signing key (section 4). It does not live in the application repository, an environment file committed for convenience, or a CI variable visible to every pipeline.
- Peppers protect password stores, not individual passwords. Document that a full application compromise defeats the pepper; a security report that claims otherwise is wrong.
- Rotation is possible (HMAC the old hash with the old pepper, re-HMAC with the new pepper on next login, or eagerly re-process) but rarely worth eager cost - schedule pepper rotation with the same calm as key rotation in section 4.4, driven by compromise, not by calendar.
- If the team cannot guarantee KMS-grade storage for the pepper, skip the pepper. A pepper in a committed `.env` is a secret with extra steps.

### 1.5 Annotated good implementation

One module owns the policy; nothing else in the codebase may call a KDF directly. This shape is Node with the `argon2` package; the structure maps to any stack.

```js
// password-hash.js - the entire password hashing policy lives here
const argon2 = require('argon2');

// One object defines the cost. When hardware improves, this object changes
// and every NEW hash picks it up; existing hashes upgrade at next login
// through needsRehash (below).
const POLICY = {
  type: argon2.argon2id,  // hybrid mode: argon2i's side-channel resistance
                          // plus argon2d's GPU hostility
  memoryCost: 19456,      // KiB = 19 MiB, the OWASP minimum floor
  timeCost: 2,            // two passes over the memory block
  parallelism: 1,         // lanes; raise alongside memory on multi-core hosts
  hashLength: 32,         // 256-bit output
  saltLength: 16          // 128-bit salt, generated inside the library
};

function assertPolicyLength(password) {
  // Cap length BEFORE hashing. An unbounded password against an expensive
  // KDF is a self-inflicted DoS: an attacker submits 1 MB passwords at the
  // login endpoint and pins every worker. Count code points, not bytes,
  // so multi-byte input does not sneak past the limit.
  const n = [...password].length;
  if (!Number.isInteger(n) || n < 1 || n > 128) {
    throw new Error('password length outside policy');
  }
}

async function hashPassword(password) {
  assertPolicyLength(password);
  // The library generates the salt internally and encodes salt + parameters
  // into the returned string. Nothing here is secret; the encoded string is
  // safe to store in the users table exactly as returned.
  return argon2.hash(password, POLICY);
}

async function verifyPassword(storedHash, password) {
  assertPolicyLength(password);
  // verify() decodes the parameters embedded in storedHash, recomputes the
  // hash with THOSE parameters, and compares in constant time. Never
  // reimplement the comparison; never verify against parameters from config.
  const ok = await argon2.verify(storedHash, password);

  // Rehash-on-login: the user just proved knowledge of the password, which
  // is the only moment an upgrade is possible without asking again.
  // needsRehash compares the stored parameters against current POLICY.
  if (ok && argon2.needsRehash(storedHash, POLICY)) {
    return { ok, upgrade: await hashPassword(password) };
  }
  return { ok, upgrade: null };
}

module.exports = { hashPassword, verifyPassword, POLICY };
```

The caller persists `upgrade` when non-null, logs the upgrade as a security event (R-SEC-56), and moves on. Note what is absent: no hashing anywhere else, no "security question" answer stored with the same call (those are passwords too and get the same treatment), no log line that could contain the password.

### 1.6 Annotated bad implementations

Four shapes that reviews actually find, with the mechanism of failure spelled out.

```js
// BAD 1: fast, unsalted, wrong layer
import crypto from 'crypto';
function storePassword(password) {
  // BAD: SHA-256 is a message digest, not a password KDF. It runs in
  // microseconds, so a stolen dump allows billions of guesses per second
  // per GPU, and the missing salt means one precomputed table covers
  // every account in the database simultaneously.
  return crypto.createHash('sha256').update(password).digest('hex');
}
```

```js
// BAD 2: right algorithm, wrong parameters
const hash = await bcrypt.hash(password, 4);
// BAD: cost 4 means 2^4 = 16 key-schedule rounds - microseconds of work.
// Chosen "to keep tests fast" and never revisited for production. Tests
// should override the policy object, production must never inherit test
// parameters.
```

```js
// BAD 3: stacking fast hashes does not make a KDF
const h = sha256(md5(sha512(password + username)));
// BAD: composition of three fast hashes is one fast hash. No memory
// hardness, no meaningful slowdown, and the username as "salt" is neither
// random nor secret - it adds nothing but confusion.
```

```js
// BAD 4: the pre-hash trap
const digest = crypto.createHash('sha256').update(pw).digest(); // raw bytes
const h = await bcrypt.hash(digest, 12);
// BAD: two distinct problems. First, some bcrypt implementations treat a
// 0x00 byte inside the input as end-of-string, collapsing distinct
// passwords onto the same hash (a real historical bug class). Second, the
// author believes this adds security; it adds a fixed 256-bit input, no
// key, and no memory hardness. If you pre-hash, hex- or base64-encode the
// digest first, use HMAC with a real pepper key (1.4), and document why.
```

The common thread: each BAD runs, passes functional tests, and looks "crypto-ish". Only the parameter and property review in section 9 catches them.

### 1.7 The verify path

Verification is where subtle correctness lives. The checklist:

- **Constant-time comparison only.** Every vetted KDF library's verify function does this internally (argon2, bcrypt, PBKDF2 via `crypto.timingSafeEqual`). Hand-rolled `===` on hex strings leaks a timing oracle by character position. R-SEC-20 is the rule; the mechanism is that early-exit comparison time correlates with the number of matching leading characters, which is enough to verify guesses byte-by-byte in a network-timing attack when the compare spans a network or a per-request thread.
- **Unknown users burn the same work.** When the username does not exist, run a dummy KDF verification against a fixed dummy hash. Otherwise response time distinguishes "user exists with bad password" from "no such user", which is an enumeration oracle working against the neutral-message rule (R-SEC-15).
- **Verify returns a decision, not a value.** Nothing in the response should reflect partial hash state, error internals, or which branch failed.
- **Upgrade is the only write.** A successful verification may rehash (1.5). A failed one writes nothing but the rate-limit counter and the audit log entry.

### 1.8 Migrating legacy password hashes

You inherit MD5 hex strings, SHA-1, phpass, PBKDF2 with 5,000 iterations. The users still need to log in, and you cannot ask anyone for their password. Three strategies exist; the decision table first.

| Strategy | When it works | Cost | Residual weakness |
|---|---|---|---|
| **Transparent upgrade** (verify legacy, then rehash with the new KDF on successful login) | Legacy hash is verifiable in-process and users log in at a normal rate | Low; purely additive code | Dormant accounts keep the weak hash indefinitely - bound the window and force reset stragglers |
| **Wrapped rehash** (store bcrypt(argon2(pw)) or bcrypt(md5(pw)) over the legacy value) | Legacy hash runs in-process; you want one migration flag flip, no per-login branch | Low | The weak hash stays permanently inside the wrapper; effective strength caps at the wrapper; unwrapping later requires the same wrapper forever |
| **Forced reset** | Legacy scheme is unrecoverable (unsalted MD5 of unknown encoding), or the breach clock is already running, or upgrade-window budget expired | High: support load, user friction | None - this is the clean endpoint |

Transparent upgrade is the default play. The annotated shape:

```js
// legacy-verifier.js - one module per legacy format, each with a test vector
const crypto = require('crypto');

const LEGACY = {
  // detection prefix -> verifier function -> true/false
  'plain_md5': (pw, stored) =>
    // timingSafeEqual requires equal lengths: hex MD5 is 32 bytes both sides.
    // BAD-adjacent: this code exists only to retire the format - it is a
    // bridge, not a destination, and the flag below proves it.
    crypto.timingSafeEqual(
      Buffer.from(md5Hex(pw), 'hex'),
      Buffer.from(stored, 'hex')
    ),
  'pbkdf2_low': (pw, stored) =>
    // stored shape: iterations$saltB64$dkB64 - parse, recompute, compare
    pbkdf2VerifyLowIterations(pw, stored)
};

async function verifyAndUpgrade(user, password) {
  const h = user.passwordHash;

  if (h.startsWith('$argon2id$')) {
    return verifyPassword(h, password);          // current scheme: done
  }
  if (h.startsWith('$2')) {
    const ok = await bcrypt.compare(password, h);
    if (ok && bcryptCostOf(h) < POLICY.minBcryptCost) {
      // bcrypt at weak cost: upgrade on the same login (transparent path)
      return { ok, upgrade: await hashPassword(password) };
    }
    return { ok, upgrade: null };
  }

  const legacyKey = detectLegacyFormat(h);        // length, charset, metadata
  const verifier = LEGACY[legacyKey];
  if (!verifier) return { ok: false };            // unknown format: fail closed

  const ok = verifier(password, h);
  if (!ok) return { ok: false };

  // FIX: the one place a password is available in plaintext - convert now.
  // Write the NEW format only, atomically, and log the upgrade as a
  // security event with the account id, never with the password.
  return { ok: true, upgrade: await hashPassword(password) };
}
```

Operational notes that make the difference between a plan and a wish:

- **Detect by shape, not by a "format" column** that was never populated. MD5 hex is 32 lowercase hex characters; SHA-1 is 40; bcrypt starts with `$2a$`, `$2b$`, `$2y$`; Argon2 starts with `$argon2`. Write the detector with tests per shape (section 9.2 uses exactly these as golden vectors).
- **Track the migration with a metric**: percentage of accounts still on legacy format, reported weekly. The migration is done when the number is below your forced-reset threshold (commonly under 1-2% of monthly actives), not when the code ships.
- **Bound the window.** After the agreed horizon (one quarter is common), send reset links to remaining legacy accounts and delete the legacy verifier. A bridge left standing becomes load-bearing.
- **Never wrap and also upgrade blindly.** Wrapping bcrypt(md5(pw)) then later "upgrading" to argon2(md5(pw)) preserves the MD5 core forever. If you wrap, wrap toward the final scheme only, and prefer transparent upgrade in the first place.
- **Double hashing caution**: bcrypt(md5(pw)) means the effective password is the MD5 digest string. Some teams discover this years later when a password with 100+ characters fails mysteriously - the 72-byte bcrypt input cap plus encoding choices interact. Document the wrapper format in the same encoded string where possible, or in the format registry this file's section 10.2 tells you to keep.

### 1.9 Interplay with password policy and rate limits

The KDF and the policy are one system:

- **Length cap before hashing** (1.5) exists because the KDF's cost is the attack surface when input is unbounded. 128 code points covers every real password and every password manager's generator.
- **Rate limiting is the online half of the defense.** The KDF slows offline attacks; per-identity throttling (R-SEC-16) slows online guessing. Neither substitutes for the other, and login endpoints need the limiter precisely because the KDF makes each request expensive - an unthrottled expensive endpoint is a self-DoS.
- **Allow paste, allow passphrases, allow unicode.** Complexity rules that reduce entropy (forcing short-and-symbolic) fight the KDF's purpose. Blocklisting known-breached passwords does more than any character-class rule; NIST-style guidance has said so for years and the rule catalog's R-SEC-27 builds the form around it.
- **Do not pre-hash to "support long passwords"** without reading 1.6 BAD 4 and section 8, mistake 03.

### 1.10 Where the rules live

Verification of this section's claims is owned by: R-SEC-33 (memory-hard KDF, parameters, verification method), R-SEC-27 (credential form behavior), R-SEC-16 (rate limiting), R-SEC-56 (audit events for upgrades and resets). The annotated failure shapes here are parameter-level; whole-feature failures (auth bypass on forgotten endpoints) live in the case library, case 05 and case 07. Migration mechanics continue in section 10.2 with rollback notes this section deliberately does not repeat.

## 2. Tokens and sessions

Authentication state is carried by tokens. Every design decision in this section reduces to one question: where does the server keep its trust, and what does the client carry? Get that wrong and either XSS reads the token, or CSRF rides the cookie, or a stolen token is valid forever. The rule layer owns the flags (R-SEC-17, R-SEC-18, R-SEC-19); this section owns the trade-offs behind them.

### 2.1 Two token families

| Property | Opaque session identifier | Self-contained (JWT) |
|---|---|---|
| What the client holds | Random 128+ bit identifier; the meaning lives server-side | Signed claims; the meaning travels in the token |
| Server state | Session store (DB, Redis) required | None for validity; store only for revocation |
| Revocation | Delete the row - instant | Hard: wait for expiry or run a denylist, which reintroduces state |
| "Who is this?" cost | One lookup per request | Zero lookups, verify signature instead |
| Failure mode when store dies | Users logged out (fail closed) | Users keep working (fail open) until expiry |
| Typical lifetimes | Minutes (idle) to weeks (absolute + rotation) | Access: 5-15 minutes; refresh: hours to days |

The choice is architectural, not aesthetic. Sessions fit server-rendered apps and anything where "log out everywhere, now" is a real requirement. JWTs fit APIs that scale horizontally and cannot afford a shared session lookup, and they are the lingua franca of OAuth (section 7). Hybrid designs are the norm at scale: opaque session cookie for the browser, JWTs machine-to-machine behind the backend.

One principle covers both: **the client carries proof, the server decides.** A token is input (law 2 in [laws/security-laws.md](../laws/security-laws.md)); every request re-runs authorization on the server (R-SEC-23), regardless of what the token claims.

### 2.2 Session cookies: anatomy and flags

The session identifier lives in a cookie, and every cookie attribute is a security decision:

```text
Set-Cookie: __Host-sid=8f3c...base64url; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=1209600
```

```js
// res.cookie('sid', token, { ... }) with each flag's job annotated:
res.cookie('__Host-sid', token, {
  // __Host- prefix: browser refuses the cookie unless Secure, Path=/, and
  // no Domain attribute. Kills subdomain-injection of the session cookie,
  // which is the delivery vehicle of session fixation (2.4).
  secure: true,      // never travels over plaintext; makes passive network
                     // capture useless for this cookie
  httpOnly: true,    // invisible to document.cookie; XSS can ride the
                     // session's requests but cannot exfiltrate the value
  sameSite: 'lax',   // top-level cross-site navigation sends it; cross-site
                     // POSTs do not - the default CSRF posture. 'strict'
                     // for high-value flows; 'none' only with secure:true
                     // and a real cross-site need (R-SEC-18, R-SEC-46)
  path: '/',
  maxAge: 1209600    // 14 days absolute cap; the server enforces idle
                     // expiry independently (2.3)
});
```

Attribute notes reviews actually need:

- **`Domain` left unset** scopes the cookie to the exact host. Setting `Domain=example.com` shares it with every subdomain - an XSS on `blog.example.com` now owns the session of `app.example.com`. Subdomains are inside the trust boundary once you set Domain; most apps do not want that.
- **The `__Host-` and `__Secure-` prefixes** are enforced by browsers, not by your code, which is what makes them robust. `__Host-` requires Secure, Path=/, no Domain; `__Secure-` only requires Secure and allows Domain. Default to `__Host-` for session cookies.
- **HttpOnly does not stop CSRF and SameSite does not stop XSS.** The flags are a pair of complementary defenses; reading them as either/or is the classic review miss.
- **Generation**: the identifier is 128+ bits from a CSPRNG (section 6, R-SEC-21). Predictable identifiers collapse the entire scheme: an attacker who can guess or enumerate session values owns every session.

### 2.3 The session lifecycle

The store holds more than the identifier. A well-formed session record carries: user id, creation time, last-seen time, auth strength at creation (password, MFA), client fingerprint class (not a secret, just for anomaly review), and a status field.

| Event | Required action | Why |
|---|---|---|
| Login succeeds | **Rotate** the identifier: new value, old one invalidated | Fixation defense (2.4); the pre-auth value never carries post-auth authority |
| Privilege change (role added, admin area entered) | Rotate again | A session that watched you become admin should not persist as admin after hijack |
| Password changed / MFA enabled | Invalidate all other sessions for the user | The attacker riding a stolen session must not survive a password change |
| Email changed | Same: invalidate others | Password-reset emails follow the email; stale sessions must not |
| Logout | Destroy server-side record, clear cookie | Client-side deletion alone leaves the value valid - logout must be server-authoritative |
| Idle timeout | Expire (15-30 min for sensitive apps) | Shared machines, kiosks, forgotten tabs |
| Absolute timeout | Expire regardless of activity | Idle timers that reset forever equal no timer |

Rotation has one subtlety worth writing down: rotate **at the moment of authentication**, in the same response that marks the session authenticated. A flow that authenticates first and rotates on the next request leaves a window where a fixed identifier holds authenticated power.

### 2.4 Session fixation: annotated flow

Fixation is the attack where the attacker chooses the session identifier before login and waits for the victim to authenticate under it. The flow, annotated:

```text
BAD flow (vulnerable):
 1. Victim GET /login            server: creates session S1 (or reuses attacker's)
 2. Attacker plants S1           via subdomain cookie injection (Domain=.example.com
                                 without __Host-), a crafted link with ;sid=..., or
                                 an XSS that set document.cookie before redirect
 3. Victim logs in with S1       server: marks S1 authenticated - THE HOLE:
                                 same identifier now means "logged in as victim"
 4. Attacker requests /account   with S1: accepted, full victim authority

GOOD flow (fixed):
 1. Victim GET /login            server: session S1 exists, unauthenticated
 2. Attacker plants S1           same attempts; with __Host- prefix, cookie
                                 injection from sibling subdomains is refused
 3. Victim logs in               server: verifies password, THEN destroys S1,
                                 issues S2, sets __Host- cookie with S2,
                                 marks S2 authenticated
 4. Attacker requests /account   with S1: gone - the store invalidated it
```

The code-level fix is small and absolute:

```js
// BAD: mark the existing session authenticated in place
req.session.userId = user.id;            // attacker-chosen id survives login

// FIX: destroy, regenerate, rebind - the identifier issued before login
// never carries authority issued at login
const payload = { userId: user.id, authStrength: 'mfa' };
req.session.regenerate(err => {          // express-session idiom
  if (err) return res.status(500).end();
  Object.assign(req.session, payload);
  res.redirect('/account');
});
```

Fixation preconditions matter for severity: it needs the attacker to control the identifier value (subdomain injection, permissive parsing, XSS) or a server that accepts identifiers from URLs. The `__Host-` prefix plus reject-identifiers-from-URLs closes both doors; the login-time rotation closes the door that remains.

### 2.5 JWT anatomy, claims, and claims to avoid

A JWT is three base64url segments - header, payload, signature - joined by dots. The signature covers the exact bytes of the first two segments, which is why a modified claim fails verification, and also why the payload itself is only encoded, never encrypted: anyone holding the token can read it.

Registered claims and their honest meaning:

| Claim | Meaning | Enforcement that matters |
|---|---|---|
| `iss` | Issuer identifier | Compare against an exact expected value; a subdomain off is a different issuer |
| `sub` | Subject (user id) | Opaque; never an email (emails change and leak) |
| `aud` | Intended audience | The server MUST require its own value; aud confusion is the token-substitution attack (7.7) |
| `exp` | Expiry, epoch seconds | Enforce with small clock skew (30-60 s); long exp is the root JWT revocation pain |
| `nbf` | Not before | Enforce when present; also catches badly synced issuers |
| `iat` | Issued at | Informational only; freshness comes from exp, not iat |
| `jti` | Token id | Required for denylists and refresh rotation tracking |

Claims and headers to avoid or to distrust, each with the reason:

- **Avoid sensitive data in the payload.** Base64url is encoding, not encryption. PII in a JWT leaks into every log line, browser history, and support ticket that stores the token. Keep the payload to identifiers and expiry.
- **Avoid `alg` trust.** The header names the algorithm, and the header is attacker-visible and pre-verification. Verification must allowlist (2.6), never "verify with whatever alg says".
- **Distrust `jku` and `x5u` header parameters.** They point at key URLs, and an attacker who controls the token can point them at their own key - the library then verifies the attacker's signature with the attacker's key. Fetch keys from configuration or the issuer's JWKS endpoint only.
- **Sanitize `kid`.** The key id selects a key from your own store; treat it as untrusted input (path traversal `kid: ../../dev/null`, SQLi when used in a lookup). Look up by exact match against known ids, fail closed on miss.
- **Avoid long-lived access tokens.** Every revocation problem in 2.8 scales with exp. Five to fifteen minutes is the working band.
- **Avoid authorization decisions smuggled as claims** (`"role": "admin"`) without server-side re-check. The signature proves the issuer said it, at issue time; R-SEC-23 still applies on every request. The claim may serve as a hint, never as the decision.
- **Avoid missing `aud`.** A token valid for service A replayed at service B is the standard cross-service confusion when aud is absent or unenforced.
- **`none` algorithm**: never accept it; section 8 and 2.6 treat it as the canonical negative test.

### 2.6 Algorithm confusion

The canonical JWT break, worth understanding once: the server issues RS256 (asymmetric) tokens. Verification code passes the RSA public key to the library and lets the header choose the algorithm. The attacker takes the public key - public by definition, often published at a JWKS endpoint - signs their own payload with HS256 using the public key bytes as the HMAC secret, and sends `alg: HS256`. The library happily computes HMAC-with-public-key, which the attacker can also compute, and the forged token verifies.

```js
// BAD: the header decides, the caller supplies only a key
jwt.verify(token, publicKeyOrSecret, (err, payload) => { ... });
// BAD mechanism: with no algorithm allowlist, "HS256 + RSA public key as
// HMAC secret" verifies. Same shape accepts alg:none on old libraries.

// FIX: caller declares the algorithm; the header is data, not instruction
const payload = jwt.verify(token, publicKey, {
  algorithms: ['RS256'],           // exact, singular, from configuration
  issuer: EXPECTED_ISS,            // claim checks in the same call
  audience: EXPECTED_AUD,
  clockTolerance: 30               // seconds of skew, not minutes
});
```

Defenses, all four layers worth having:

1. **Allowlist at the verify call** (above) - the primary control.
2. **Key separation**: HMAC keys and RSA keys are never stored in one lookup pool, so "the public key" is not reachable as an HMAC secret by construction.
3. **Library currency**: modern `jsonwebtoken`, `PyJWT` (which requires `algorithms=`), and `jose` reject the confusion by default; pin and update (R-SEC-41).
4. **The negative test** in CI (section 9.4): feed the verifier a HS256-signed token whose HMAC secret is the RS256 public key. It must be rejected. If the test cannot even construct the scenario, the library is current - say so in the evidence.

### 2.7 Storage: the XSS versus CSRF trade-off

Where the token lives decides which attacker gets a shot at it:

| Storage | XSS can read it? | CSRF risk | Notes |
|---|---|---|---|
| `localStorage` | Yes, trivially (`localStorage.getItem`) | None (not auto-sent) | The XSS token-theft default. Persistent across tabs and sessions. |
| `sessionStorage` | Yes | None | Same as localStorage, dies with the tab. |
| JS memory (variable) | Yes, but only while the page holds it | None | Lost on reload; needs a renewal path. |
| Cookie, `HttpOnly` | No (value hidden), requests still ride it | Yes - mitigated by SameSite + CSRF token | The classic server-side choice. |
| BFF pattern (7.6) | No tokens in the browser at all | Cookie-based, same mitigations | Strongest posture for browser-first apps. |

The trade-off in one sentence: cookies auto-attach (CSRF exposure, XSS-proof value), localStorage does not (CSRF-proof, XSS-exposed value). Neither storage removes the other threat; each removes one.

The working hybrid for SPA-plus-API teams - access token in memory, refresh token in an HttpOnly cookie:

```js
// On boot: POST /auth/refresh with the HttpOnly refresh cookie.
// Server validates the cookie (which XSS cannot read), returns a fresh
// 10-minute access token in the JSON body.
let accessToken = null;                    // memory only - dies on reload,
                                           // renewed by the refresh path
async function authedFetch(url, options) {
  if (!accessToken) accessToken = await refreshAccessToken();
  return fetch(url, {
    ...options,
    headers: { ...options.headers, Authorization: `Bearer ${accessToken}` }
  });
}
// 401 handling: clear memory token, try refresh once, then show login.
// Never fall back to persisting the access token anywhere readable.
```

Why this shape wins: the high-value, long-lived secret (refresh token) is HttpOnly - XSS cannot exfiltrate it; the short-lived one (access token) being XSS-readable costs the attacker minutes, not days; and cross-site request forgery against the API is dead because the API takes Bearer headers, not cookies. What remains is XSS impact on the page itself - which is CSP and output-encoding territory (R-SEC-07, R-SEC-44), not token-storage territory.

### 2.8 Revocation strategies

JWTs trade instant revocation for scalability; recover it in layers, cheapest first:

1. **Short exp is the primary revocation.** Ten minutes bounds the damage of any stolen access token to ten minutes. Everything else in this list exists to shorten that bound further for hard events (compromise, firing, privilege drop).
2. **Session/server-side denylist on `jti`.** On logout-everywhere or compromise, insert jti (or a session id claim) into a small denylist checked per request. This reintroduces a lookup, but only for the rare revoked case - a bloom filter or short-TTL cache key keeps the hot path fast.
3. **Token version claim.** A `ver` or `tv` integer per user, embedded at issue and compared against the user record at the resource server. Bump the version to invalidate every token for that user in one UPDATE - the blunt instrument for "log out everywhere now" and the rollback lever for section 10.3.
4. **Refresh token rotation with reuse detection.** Each refresh exchanges the token for a new one and invalidates the old. If the old one is ever presented again, that is theft with a fingerprint: kill the whole token family for that user. This converts a stolen refresh token from "weeks of access" into "one use, then the family dies".

Design the enforcement point honestly: 2-4 require a server-side check per request, which is exactly the state the JWT was adopted to avoid. That is not a contradiction; it is the revocation dial. Decide the position consciously per app class, and write the decision down next to the token format.

### 2.9 Where the rules live

R-SEC-17 (rotation and invalidation events), R-SEC-18 (cookie flags), R-SEC-19 (strict token validation), R-SEC-20 (constant-time compare), R-SEC-21 (CSPRNG identifiers) carry the verifiable statements. Case 12 in the case library shows the accepted-without-verification JWT end to end. The `none` and confusion negative tests are section 9.4 material; cross-site request forgery mechanics and the state-change rule live in R-SEC-29.

## 3. Symmetric encryption basics

Encrypting application data at rest or in transit is a solved problem - solved by AEAD modes with strict nonce discipline and keys from a manager, not by intuition. This section fixes the default (AES-256-GCM), the one rule that governs it (never reuse a nonce under a key), and the annotated shapes for both.

### 3.1 What symmetric encryption gives you, and what it does not

Confidentiality: without the key, the plaintext is unrecoverable in any practical time. That is the whole grant. Encryption does NOT give integrity (ciphertext can be manipulated - see mistake 06), authenticity (anyone with the key could have produced the ciphertext - that is the point of symmetric), key distribution (that is section 4), or access control (the application deciding who may call decrypt is R-SEC-23's job, and no cipher participates).

Modern practice collapses confidentiality and integrity into one primitive: **AEAD** (authenticated encryption with associated data). Use AES-256-GCM by default; ChaCha20-Poly1305 where hardware AES is absent. If you must compose manually, encrypt-then-MAC - and mistake 05 explains why the order is not negotiable.

Two honesty notes for ADRs:

- **AES-GCM is not strongly key-committing**: a crafted ciphertext can validate under multiple keys. Irrelevant for most data-at-rest uses; relevant where the decryptor pays based on the plaintext. AES-GCM-SIV or a key-committing construction is the answer when it matters.
- **GCM has a maximum per-message size** (2^39 - 256 bits, about 64 GiB). Bulk "encrypt the whole table blob" designs should chunk long before that for rotation and streaming reasons anyway.

### 3.2 Choosing the algorithm

| Situation | Choice | Why |
|---|---|---|
| Default, data at rest, TLS-covered APIs | **AES-256-GCM** | Hardware acceleration everywhere, vetted, AEAD |
| Software-only environments (no AES-NI), mobile CPUs | **ChaCha20-Poly1305** | Constant-time by construction, fast without hardware AES |
| Need larger nonce space (high-volume random nonces) | **XChaCha20-Poly1305** where the library offers it | 192-bit nonce makes collisions negligible (3.3) |
| Legacy interop requiring CBC | **AES-256-CBC + HMAC-SHA-256, encrypt-then-MAC** | Only with the MAC, only EtM order, random IV |
| Need deterministic encryption (equivalence joins) | Specialized (SIV modes, or redesign) | Do not improvise; deterministic GCM is an oxymoron |
| ECB, CTR-without-MAC, DES, RC4, "AES-128-ECB because simpler" | **No** | Mistake gallery, items 01 and 06 |

Key length: 256-bit AES is the default; 128-bit AES is defensible where policy says so. What is never defensible is a 256-bit key generated from a password without a KDF, or from a constant (mistake 10).

### 3.3 Nonce discipline for AES-GCM

GCM is CTR mode (confidentiality from a keystream) plus GHASH (authentication). The keystream is AES(key, nonce || counter). **Reusing a nonce under the same key is the single worst event in symmetric crypto practice:**

- Same keystream twice means C1 XOR C2 = P1 XOR P2: the attacker XORs two ciphertexts and gets the XOR of two plaintexts - with known plaintexts (headers, JSON braces), the rest falls out by analysis.
- Worse, nonce reuse leaks the GHASH authentication subkey (H), from which an attacker forges arbitrary ciphertexts that verify. The system silently stops providing integrity at all.

Three disciplines that keep nonce reuse impossible, in order of preference:

1. **Deterministic counter per key.** Nonce = key-usage counter, persisted durably in the same transaction as the ciphertext write. No collision is possible even at billions of messages; the cost is a durable counter store and crash-consistency care (mistake 09 is the failure mode).
2. **Random 96-bit nonce with a hard message cap.** Birthday math on a 96-bit space: collision probability reaches about 2^-32 after 2^32 messages under one key. NIST SP 800-38D therefore caps random-IV GCM at 2^32 encryptions per key - either rekey before the cap or track the count. For most apps (well under a million rows per key) this is trivially safe and needs no counter store.
3. **Derived subkeys.** Per message, derive a fresh key via HKDF(master, random 96-bit salt) and use a zero nonce (or the salt as nonce). Random salt reuse then does not repeat a keystream, because the key differs. This is the pattern behind many "key-wrapped-per-message" designs; it costs one KDF per record.

For high-volume services where 96 bits feels tight, XChaCha20-Poly1305's 192-bit nonce makes random nonces collision-free for any realistic volume.

Whichever discipline is chosen, the nonce is never secret, never derived from a fixed secret, and never "whatever MD5(key) gives" (mistake 02).

### 3.4 Annotated good implementation

Node's `crypto`, the whole contract in one module - encrypt returns one parseable envelope, decrypt fails closed:

```js
// envelope.js - AES-256-GCM with explicit envelope framing
const crypto = require('crypto');

// One byte, bumped on any breaking format change. Migration (10.3) reads it.
const VERSION = 1;
// keyId: which key encrypted this. Rotation (4.4) requires it; storing
// ciphertext without a key reference makes dual-key reads impossible.
const KEY_ID = 'dek-2024-a';

function encrypt(key, plaintext, aad) {
  // Nonce discipline: random 96-bit per message. Defensible because this
  // key encrypts well under 2^32 messages (see 3.3); the count is tracked.
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv,
                                       { authTagLength: 16 });
  // AAD binds the envelope to its context: tenant id, record type, version.
  // Not encrypted, but authenticated - swapping ciphertexts between tenants
  // or record types fails verification instead of decrypting "successfully".
  if (aad) cipher.setAAD(Buffer.from(aad));
  const ct = Buffer.concat([cipher.update(plaintext), cipher.final()]);
  const tag = cipher.getAuthTag();               // 16 bytes, not truncated
  // Envelope: version | keyId | iv | ciphertext | tag. Fixed framing so the
  // parser never guesses lengths; keyId length-prefixed in production code.
  return Buffer.concat([
    Buffer.from([VERSION]),
    Buffer.from(KEY_ID),
    iv, ct, tag
  ]);
}

function decrypt(keyOrKeyFor, envelope, aad) {
  const version = envelope[0];
  if (version !== VERSION) throw new Error('unknown envelope version');
  const keyId = envelope.subarray(1, 1 + KEY_ID.length).toString();
  const key = keyOrKeyFor(keyId);                // key lookup by reference
  if (!key) throw new Error('no key for id');    // fail closed
  const iv = envelope.subarray(1 + KEY_ID.length, 1 + KEY_ID.length + 12);
  const body = envelope.subarray(1 + KEY_ID.length + 12);
  const tag = body.subarray(body.length - 16);
  const ct  = body.subarray(0, body.length - 16);

  const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv,
                                           { authTagLength: 16 });
  if (aad) decipher.setAAD(Buffer.from(aad));
  decipher.setAuthTag(tag);                      // REQUIRED: no tag, no trust
  // final() throws on ANY tampering - wrong tag, wrong AAD, bit flips.
  // Let it throw; a catch that returns partial plaintext would undo
  // everything the tag exists for.
  return Buffer.concat([decipher.update(ct), decipher.final()]);
}

module.exports = { encrypt, decrypt };
```

The key arrives from the key hierarchy in section 4 - a DEK from KMS or env-managed secret at minimum - never from a constant in this file.

### 3.5 Annotated bad implementations

```js
// BAD 1: the static IV
const IV = Buffer.from('0123456789abcdef012345', 'hex'); // module constant
function encryptAll(key, rows) {
  return rows.map(r => encrypt(key, r, IV));
// BAD: every record shares one keystream. XOR of any two ciphertexts is
// XOR of the two plaintexts; for GCM, also GHASH subkey leakage -> forge
// anything. Identical records even encrypt identically (ECB's disease,
// rebuilt by hand).
}
```

```js
// BAD 2: verifying only when it is convenient
function decryptMaybe(key, envelope, aad) {
  try {
    const d = makeDecipher(key, envelope, aad);
    const pt = Buffer.concat([d.update(ct), d.final()]);
    return pt;
  } catch (e) {
    // BAD: tampered input lands here. Returning the pre-final update
    // output "so the page still renders" reopens the oracle the tag closed:
    // an attacker now modifies ciphertext freely and reads error-vs-plaintext.
    return Buffer.concat([makeDecipher(key, envelope, aad).update(ct)]);
  }
}
// FIX: catch, log the security event, return null. Fail closed, always.
```

```js
// BAD 3: one key, two modes, one IV space
const iv = crypto.randomBytes(12);
const gcm = encryptGcm(key, iv, msg);      // same key, same iv length...
const ctr = encryptCtr(key, iv, other);    // ...and CTR reuses the keystream
// BAD: GCM is CTR underneath. Reusing a nonce across GCM and CTR with the
// same key is the same keystream reuse - identical catastrophe. One key,
// one purpose (4.7); counters never shared across modes.
```

### 3.6 Envelope format and versioning

The envelope framing in 3.4 is not cosmetic; it is what makes the rest of this file possible:

- **Version byte** routes parsing across format migrations (10.3's dual-read depends on it).
- **Key id** enables rotation with dual-key reads (4.4) instead of a table-locking re-encrypt.
- **AAD binding** makes record-type and tenant confusion fail loudly rather than decrypt misleadingly.
- **Fixed framing** means the parser never infers boundaries from content - the same principle as strict schemas (R-SEC-24) applied to ciphertext.

A stored ciphertext is data with a schema. Treat changes to the envelope as migrations, with the same playbooks as section 10.

### 3.7 Where the rules live

R-SEC-34 (encrypt at rest, keys apart from data) and R-SEC-04 (secret inventory) carry the verifiable statements; the mistake gallery items 01, 02, 06, 09, 10 cover the failure shapes in one-line annotated form. Key sourcing, rotation, and envelope encryption continue in section 4; the verified-good framing (tag required, AAD bound, fail closed) is testable via the property and negative tests in 9.3-9.4.

## 4. Key management

Every construction above - password peppers, GCM keys, HMAC secrets, JWT signing keys - ends at the same question: where does the key live, and who can press it into service? Key management is the part of cryptography that is mostly operations, which is why it fails in ways that look like ops incidents (rotation outage, expired cert, lost DEK) and occasionally like breaches (key in the repo). This section gives the storage decision, the envelope pattern, and the rotation mechanics.

### 4.1 The key lifecycle

Every key moves through the same stages, and each stage has a failure to name:

1. **Generation** - keys come from a CSPRNG or from a KMS that generates them (section 6). Keys are never derived from passwords without a KDF (1.6 BAD 4), never generated "from" names or timestamps (mistake 10).
2. **Distribution** - how the key reaches the code that uses it: injected at boot from a secret manager, fetched from KMS at call time, or handed over mTLS. Distribution through code repositories is a compromise with extra steps (R-SEC-31).
3. **Storage** - where it rests: process memory, env vars, KMS, HSM. The subject of 4.2.
4. **Use** - which code paths may touch it, least privilege (one key, one purpose - 4.7).
5. **Rotation** - planned replacement on a crypto-period or on demand (4.4).
6. **Destruction** - delete from KMS, drop wrapped copies, and accept that data encrypted only under that key is gone forever. "We lost the only DEK" is unrecoverable by design; backups of wrapped DEKs are therefore part of the backup plan, not an afterthought.

Write the inventory once (R-SEC-04): every key, its purpose, its storage, its crypto-period, its rotation owner. An unlisted key is an unrotated key.

### 4.2 Environment variables versus KMS versus HSM

The honest ranking, best first:

| Tier | What it is | What belongs there |
|---|---|---|
| HSM / cloud KMS with HSM backing | Keys generated, used, and destroyed inside hardware; the process only ever sees wrap/unwrap/sign API calls | Root keys (KEKs), signing keys for anything high-value, password peppers, production DEK masters |
| Managed KMS / secret manager (Secrets Manager, Vault, KMS) | Central store with IAM, audit logs, versioning, rotation support | All production secrets: DEKs, API keys, DB credentials, JWT signing keys |
| Process env vars, injected at boot from a secret manager | A transport, not a store | Acceptable as the delivery channel for non-root secrets; the secret manager remains the source of truth |
| Env vars from committed files (`.env` in repo) | A leak | Nothing. Local dev only, with dummy values |
| Config files, source code, client bundles, CI variables with broad visibility | Leaks with a paper trail | Nothing, ever |

What the KMS tiers buy that env vars do not:

- **The key never sits in process memory or image layers** where crash dumps, heap snapshots, `console.log(config)`, and `docker inspect` can reach it.
- **Audit trail**: every use of the key is an API call with an IAM identity attached - after an incident, "who decrypted what, when" is a query, not an investigation.
- **Rotation becomes a KMS operation** (new key version, same key name) rather than a coordinated redeploy.
- **Blast-radius control**: IAM policy says exactly which services may call wrap/unwrap for which key; an SSRF in an unrelated service does not automatically hold the database key.

Env-var risks worth naming in the ADR: they appear in process listings, child-process inheritance, crash dumps, and accidentally in logs via config dumping; they are copied into every environment (CI, staging, local) with equal fidelity; and they silently end up committed when the transport is a `.env` file someone "just for local" adds. None of these are hypothetical; each is a recurring finding.

Practical division that works for most teams: production secret values live in the secret manager; the app fetches at boot (or per use via KMS API); env vars carry only non-secret configuration and the pointer/identifier of the secret, never the secret itself.

### 4.3 Envelope encryption, annotated

Envelope encryption is the pattern that makes the tiers above workable at scale: data is encrypted under per-record or per-tenant DEKs; each DEK is itself encrypted (wrapped) under a KEK held in KMS. The database stores ciphertext plus wrapped DEK; the KEK never leaves KMS.

```js
// envelope-store.js - one tenant's record, encrypted and decrypted
const kms = require('./kms');                 // thin wrapper over KMS API

async function putRecord(tenantId, plaintext) {
  // 1. Generate a fresh data key LOCALLY (CSPRNG, 32 bytes, section 6) -
  //    generating in the app keeps KMS out of the per-record hot path.
  const dek = crypto.randomBytes(32);
  // 2. Wrap it under the tenant's KEK. KMS sees one call per record-write
  //    batch, not per byte. Cache the wrapped form; it stores with the row.
  const { wrappedDek } = await kms.wrap(tenantKekId(tenantId), dek);
  // 3. Encrypt the data under the DEK with the discipline of 3.3/3.4.
  const envelope = encrypt(dek, plaintext, aadFor(tenantId));
  // 4. Persist ciphertext + wrapped DEK together. Losing either half
  //    loses the record - that coupling IS the security property, and the
  //    reason wrapped DEKs belong in the same backup tier as the data.
  await db.insert({ tenantId, ciphertext: envelope, wrappedDek });
  // 5. Zero the plaintext DEK buffer promptly; the app holds it only for
  //    the write window.
  dek.fill(0);
}

async function getRecord(tenantId, row) {
  // Unwrap is a KMS call - IAM-checked and audited. This is where the
  // authorization story becomes visible: a tenant whose KEK access was
  // revoked cannot read its rows, at the crypto layer, not just the API.
  const dek = await kms.unwrap(tenantKekId(tenantId), row.wrappedDek);
  try {
    return decrypt(dek, row.ciphertext, aadFor(tenantId));
  } finally {
    dek.fill(0);
  }
}
```

What the pattern buys, precisely:

- **Per-tenant blast radius**: compromising one tenant's DEK exposes only that tenant; the KEK never appears in application memory at all.
- **Cheap rotation of data keys**: re-wrapping a DEK under a new KEK is milliseconds and does not touch petabytes of ciphertext. Re-encrypting data is only needed when the DEK itself rotates (4.4).
- **Deletion with teeth**: destroying the KEK or the wrapped DEK makes every encrypted copy - including backups that copied both - unreadable. GDPR-style erasure that must reach backups (R-SEC-36) leans on this property.
- **Auditability**: KMS unwrap calls are the decrypt ledger.

The costs, named so no one is surprised: two crypto operations and one KMS round trip per cold read (cache unwrapped DEKs briefly in memory, with a TTL in seconds), and a KMS outage now affects reads - the fail-closed dependency rule (R-SEC-57) applies.

### 4.4 Rotation strategies

Rotation answers two different threats: **longevity** (keys used for years accumulate exposure to all the people, backups, and logs that touched them) and **compromise** (a key is or may be in wrong hands). Calendar rotation addresses the first; immediate rotation addresses the second. Crypto-periods by key class, as a starting table:

| Key class | Crypto-period | Trigger |
|---|---|---|
| Password pepper / KEK | 1-2 years | Calendar or compromise |
| JWT signing key (RS/EdDSA) | 30-90 days | Calendar, overlap windowed |
| TLS certificate | 60-90 days (automated, e.g. ACME) | Expiry, automated |
| Data DEK | 1 year+ | Calendar, or per-record rewrite events |
| Session token | Not a key; per-session by construction | Continuous |
| API keys / service credentials | 90 days | Calendar |

Mechanics differ by key role:

- **Wrapping keys (KEK)**: rotate by re-wrapping DEKs under the new KEK - cheap, no ciphertext touched. Dual-unwrap during the overlap window.
- **Data DEKs**: rotate by re-encrypting. Choose lazily (re-encrypt on next write, read accepts old and new by key id - this is why 3.6's key id exists) or eagerly (background job re-encrypts; simpler end state, real cost at scale). Lazy is the default; eager when the old key must die on a date.
- **Signing keys**: see 4.5 - the constraint is consumer-side key discovery.

Rules that hold across all of them:

- **Dual-key read window, never dual-key write.** Writes switch to the new key on day one; reads accept both for one overlap period (an expiry horizon for tokens, one write-cycle for data). Two writers means two sources of truth for "current key" - the classic split-brain.
- **Key id travels with the data** (envelope byte, JWKS `kid`, token header). Rotation without references is archaeology.
- **Rotation is rehearsed.** A rotation that has never run is a discovery exercise performed during an outage. R-SEC-32 and R-SEC-58 make it a scheduled, scripted event with rollback notes; section 10.3 applies the same discipline to token formats.

### 4.5 Rotating signing keys

JWT verification happens in services that do not share a database with the issuer, so key rotation is a publishing problem:

1. Generate the new key pair; assign a distinct `kid`.
2. Publish both keys at the JWKS endpoint, old and new, with the old one marked as intended for verification only if your library supports it.
3. Switch issuance to the new key (`kid` in new token headers selects it).
4. Keep the old key published until every token it signed has expired by the longest TTL you issued, plus the refresh horizon. Removing it early turns healthy traffic into 401s for the exact users with the longest-lived tokens.
5. Retire the old key from issuance state and, after the horizon, from publication.

Consumer-side notes: JWKS responses are cacheable (Cache-Control), keys are selected by exact `kid` match (2.5's sanitization rules apply), and a `kid` that is missing from the JWKS is a fail-closed event, not a re-fetch-and-pray loop open to the network (that loop is an SSRF-shaped DoS amplifier against your IdP).

### 4.6 Key compromise playbook

When a key may have leaked (committed to a repo, appeared in logs, exposed in a client bundle, exfiltrated from a worker), the order matters:

1. **Revoke first, investigate second.** Disable the key in KMS, rotate the affected secret, invalidate sessions/tokens bound to it. Minutes of overreaction cost less than minutes of delay.
2. **Assume contents, not just the key.** Anything encrypted under the compromised key during its exposure window is readable; treat that data as disclosed and run the incident process on it.
3. **Rotate dependents**: wrapped DEKs re-wrapped under the new KEK; tokens re-issued (or token-version bumped per user for precision); passwords do NOT need reset if the pepper alone leaked and hashes are intact - but a pepper leak plus a database leak does force the reset conversation.
4. **Re-encrypt what must not remain readable-under-old-key**, using the 4.4 mechanics.
5. **Find the exfiltration path** - git history (the key lives in every commit that touched it; rotation makes history harmless, deletion does not), log stores, CI logs, bundle artifacts. Purge what the retention policy allows and treat the rest as rotated-around.
6. **Post-incident**: move the key class up a tier (env -> KMS) if it leaked through the lower tier, and add the detector (secret scanning in CI) that would have caught it.

### 4.7 Key separation

One key, one purpose. Reuse across purposes turns each purpose into an attack surface for the others: the GCM key reused as CTR key (3.5 BAD 3), the HMAC key reused as a GCM key, the session-signing key reused for password resets. When one master must serve several roles, derive purpose-scoped subkeys:

```js
// HKDF with domain separation strings - cheap and correct
const encKey = hkdf(masterKey, 'collestro/v1/encrypt-at-rest');
const macKey = hkdf(masterKey, 'collestro/v1/webhook-signing');
const jwtKey = hkdf(masterKey, 'collestro/v1/token-signing');
// The info string is a namespace: same master, unrelated subkeys. A bug in
// one use cannot reach the others, and the string doubles as inventory.
```

The info strings are documentation that cannot rot: they say what the key is for, in the place the key is derived.

### 4.8 Where the rules live

R-SEC-31 (secrets from a manager at runtime, never source or bundles), R-SEC-32 (rotation schedule and on-suspicion), R-SEC-04 (secret-to-storage inventory), R-SEC-34 (keys apart from data), R-SEC-36 (deletion reaching backups - the envelope property it leans on is 4.3). The client-bundle leak shape is case 10 in the case library; webhook signing is R-SEC-42.

## 5. TLS in practice

TLS is the transport layer every other control rides on. Most teams get the default right (terminate at the platform, cert auto-renews) and get hurt by the edges: mixed content on one asset, an HSTS rollout skipped, a pinning scheme that bricks clients at rotation. This section covers versions, suites, certificates, HSTS staging, and the pinning trade-off.

### 5.1 Protocol versions

| Protocol | Status | Action |
|---|---|---|
| SSLv3, SSLv2 | Dead (POODLE and predecessors) | Must not negotiate; flag if any endpoint accepts them |
| TLS 1.0 / 1.1 | Formally deprecated (RFC 8996, 2021) | Disable; the last holdouts (old Android webviews, legacy POS) need a dated exception, not silence |
| TLS 1.2 | Acceptable floor | Keep enabled with AEAD suites and forward secrecy |
| TLS 1.3 | Target | Enable everywhere; simpler suite set, 1-RTT handshakes, mandatory FS |

Operational notes: TLS 1.3 removes renegotiation and most suite-choice surface (five AEAD ciphersuites, no CBC, no RSA key exchange); keeping TLS 1.2 for compatibility is fine and still AEAD-and-FS-only; "SSLv3 disabled in the load balancer but the API gateway has defaults" is the kind of gap the verification in 5.7 exists to catch - scan every public endpoint, not the flagship one.

### 5.2 Cipher suite posture

- AEAD suites only: AES-GCM, AES-CTR+Poly1305 (TLS 1.3 names these), ChaCha20-Poly1305.
- Forward secrecy always: ECDHE (or DHE). Static RSA key exchange is a compliance failure and a "capture now, decrypt in ten years" hazard.
- No RC4, no 3DES, no CBC-SHA1 suites, no export anything - these are museum pieces that scanners still find on internal services.
- Certificate: ECDSA P-256 or RSA 2048+; ECDSA handshakes are cheaper on mobile clients.
- Do not hand-tune suite strings unless the platform demands it; modern platform defaults (e.g. Mozilla intermediate profile) are better reviewed than bespoke strings, and the review trail is public.

### 5.3 Certificates and renewal

- **Automate issuance and renewal** (ACME/Let's Encrypt or platform-managed); 90-day lifetimes make manual renewal a guaranteed incident.
- **Monitor expiry independently of automation**: alert at 14 days remaining on every public certificate. Automation failing silently is the scenario; the alert is the control that catches it (R-SEC-58's runbook says what to do when it fires).
- **SAN completeness**: every hostname the client can reach is on the cert - apex, www, API hosts, and the ones only mobile apps hit. Missing SAN is a hard fail on the host it is missing for.
- **Chain completeness**: serve intermediates. "Works in my browser" (which caches or AIA-fetches) and "fails on the Android app" (which does not) is the classic chain-gap signature.
- **Wildcards**: convenient, and one stolen wildcard key is every subdomain at once - pair wildcard keys with the KMS tier of 4.2 and consider per-service certs for high-value hosts.

### 5.4 HSTS, staged

HSTS is the browser-side rule "this origin is HTTPS-only, even if someone asks for HTTP, even if a link says so". It kills the downgrade-and-strip class of MITM (SSL-stripping on open wifi, malicious redirects) and the "user typed http://" gap.

```text
Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
```

Each directive is a commitment with a cost:

- `max-age` - how long the browser enforces. Roll out in stages (below); a too-large max-age applied in error locks the mistake in for that long on every visitor who saw the header.
- `includeSubDomains` - every subdomain, including ones you do not control yet, must be HTTPS-ready. Turning this on with a forgotten internal service is how HSTS causes outages.
- `preload` - opt the domain into the browser-baked list. Effectively irreversible on human timescales (removal takes weeks-to-months through a review queue); every subdomain forever must serve valid TLS, including ones yet to be created.

Staged rollout that avoids the classic outages:

| Stage | Header | Duration | Gate to next |
|---|---|---|---|
| 0 | none | - | Full HTTPS on every host/subdomain, verified |
| 1 | `max-age=300` | 1-2 weeks | No error reports; scan subdomains for plain-HTTP |
| 2 | `max-age=2592000; includeSubDomains` | 1-2 months | Same, plus mobile clients verified |
| 3 | `max-age=31536000; includeSubDomains; preload` | permanent | Deliberate decision to preload, with the subdomain inventory signed off |

Preload additionally requires the one-year max-age, includeSubDomains, and HTTPS on every subdomain, and it is submitted at hstspreload.org. Decide preload like a one-way door, because it is one.

### 5.5 Certificate pinning trade-offs

Pinning says "trust exactly this key, not any CA-signed cert for the name". It defends against one specific threat: a rogue or coerced CA issuing a fraudulent certificate for your domain (the CA system is the web's single point of trust; pinning opts out of trusting all of it). Everything else TLS does, HSTS and CT monitoring already do more cheaply.

| Decision | Reasoning |
|---|---|
| Browser web app: **do not pin** | Browser HPKP is dead (deprecated years ago after bricking scenarios); HSTS+preload plus Certificate Transparency monitoring covers the rogue-CA threat without the outage risk. CT logs make misissuance visible within hours - detectable beats preventable here. |
| Mobile app talking to your own API: **pin, carefully** | The app controls its own TLS stack, the endpoint set is small and stable, and the app can update its pinset. This is the case where pinning earns its cost. |
| Third-party API endpoints: **do not pin** | Their keys rotate on their schedule; pinning outsources your outage to their rotation calendar. |
| Server-to-server internal mTLS: **different mechanism** | Mutual TLS with your own CA is an identity system, not pinning; use it by default inside the mesh. |

When pinning mobile, the rules that prevent the rotation outage:

- **Pin SPKI hashes (subject public key info), not certificates** - certs reissue with the same key; SPKI survives renewal.
- **Pin the leaf AND a backup** (an intermediate you control, or a second leaf key stored offline). One pin whose key dies is an app-killing incident: every user on the installed base is locked out until they update, and they do not all update.
- **Ship a pinset, not a pin**, with the app able to learn new pins from your config endpoint (with the update channel itself authenticated) before the old ones expire.
- **Version the pinset with a rollout plan** (10.4 discipline): publish new pins alongside old, switch, then retire on the installed-base horizon - months, not weeks.

### 5.6 Common TLS misconfigurations

The findings list, in review-frequency order:

1. **Mixed content**: one `http://` script or image on an HTTPS page downgrades the page's security story (and modern browsers block or warn). The scan is cheap; run it in CI.
2. **`NODE_TLS_REJECT_UNAUTHORIZED=0` / `verify=False` / disabled verification "in dev"** shipped to prod: verification off is plaintext with a padlock drawn on it. Ban the env var and the flag at lint level (9.6).
3. **HTTP not redirected to HTTPS**, or redirect without HSTS: the first request is still strippable; redirect plus HSTS is the pair.
4. **Missing intermediates** (5.3).
5. **Debug/proxy overrides** in the trust path: a dev proxy CA installed into the production trust store to "make the SDK work" re-opens interception for every key on the box.
6. **Hostname verification skipped** in hand-rolled clients ("we check the cert, just not the name") - that is interception-friendly.
7. **Expired or near-expiry certs on second-tier hosts** (staging, webhooks callbacks hosts) - the expiry monitor must cover every host, not the marketing site.

### 5.7 Verifying TLS posture

- External scan per endpoint (testssl.sh/sslscan shape) in CI monthly: protocol floor, suite list, FS presence, cert chain, expiry.
- Header check: HSTS present, staged value matches the rollout table, on the redirect responses too (HSTS must be sent on HTTP responses for browsers to see it early - actually on the HTTPS responses including the 301; verify with a header-checking test).
- Mobile builds: pinset exercised against a test endpoint with a swapped cert, proving the pin actually fires (a pin that has never rejected anything is a wish, not a control).
- Certificate Transparency monitoring on the apex domain; alert on any log entry for your names you did not issue.

### 5.8 Where the rules live

R-SEC-43 (HTTPS everywhere, HSTS enforced) and R-SEC-45 (header baseline) carry the verifiable statements; the third-party script angle is R-SEC-38 with SRI. The 9.6 static checks catch the disabled-verification class; the CT/expiry monitors are the operational controls behind R-SEC-58's runbook.

## 6. Randomness

Cryptography's foundation is unpredictability. Nearly every token, key, IV, and salt in this file begins as a call to a random generator - and the difference between the right generator and the convenient one is the difference between 128 bits of security and a token an attacker can compute themselves. This section is short because the correct action is small: use the CSPRNG, always, and know which call that is in your language.

### 6.1 Two families of randomness

**General-purpose PRNGs** exist for simulation, games, and load generation: fast, deterministic given the seed, and statistically fine. `Math.random` in JavaScript (xorshift128+), Java's `java.util.Random` (48-bit LCG), Python's `random` module (Mersenne Twister), C's `rand()`. Their determinism is a feature - and the vulnerability: given a few outputs, an attacker reconstructs internal state and predicts every future output. For `Math.random`, two consecutive 64-bit outputs are enough to recover the state; for Java's Random, the 48-bit seed is brute-forceable from one output in seconds.

**CSPRNGs** draw from the operating system's entropy pool (`/dev/urandom`, `getrandom(2)`, CryptGenRandom): unpredictable even with full knowledge of all previous outputs, reseeded by the OS, and the sole source for anything an attacker must not guess.

The one-line review rule: **if the value's unpredictability is a security property, it comes from the CSPRNG. If an attacker would gain anything by predicting it, it comes from the CSPRNG.** Everything else may use the fast one.

### 6.2 What must come from a CSPRNG

- Session identifiers, CSRF tokens, password-reset tokens, email-verification tokens, API keys, OAuth `state` and `code_verifier`, OIDC `nonce` (section 7).
- All IVs and nonces (3.3), all salts (1.1), all keys of every size.
- TOTP/OTP secrets, recovery codes, one-time codes (R-SEC-28).
- Anything masquerading as a secret in a URL, even "unguessable enough".

And what may use the fast PRNG: UI shuffles, test fixtures, non-security correlation ids, sampling. Writing the distinction into the lint config (9.6) beats hoping it is remembered.

### 6.3 The per-language map

| Language | CSPRNG (use this) | The trap (never for security) |
|---|---|---|
| Node.js | `crypto.randomBytes`, `crypto.randomInt`, `crypto.randomUUID` | `Math.random` |
| Browser / Web Crypto | `crypto.getRandomValues` | `Math.random` |
| Python | `secrets` (`token_bytes`, `token_urlsafe`, `randbelow`); `os.urandom` | `random` module, `uuid1` |
| Java | `java.security.SecureRandom` | `java.util.Random`, `Math.random` |
| Go | `crypto/rand` (`rand.Read`) | `math/rand` |
| Ruby | `SecureRandom` (`random_bytes`, `urlsafe_base64`) | `rand`, `Random.new(seed)` |
| PHP | `random_bytes`, `random_int` | `rand()`, `mt_rand()` |
| Rust | `getrandom` crate / `rand::rngs::OsRng` | seeded `StdRng` for security uses |
| .NET | `RandomNumberGenerator.Fill` | `System.Random` |

Two footnotes: `uuid1` leaks the MAC address and a timestamp - it identifies, not secures. And seeded "secure" generators are not secure: `SecureRandom` is only as CSPRNG as its default seeding; never feed it a seed.

### 6.4 Annotated good token generation

```js
// tokens.js - every security token in the system is born here
const crypto = require('crypto');

function newSessionToken() {
  // 128 bits of CSPRNG output: the floor for unguessable bearer values.
  // randomBytes is the OS CSPRNG; there is no seeding to get wrong.
  const raw = crypto.randomBytes(16);
  // base64url: 22 chars, URL-safe, no padding, 128 bits intact. Hex would
  // need 32 chars for the same entropy - fine, just longer; base64 with
  // '+' and '/' would need URL-encoding and break cookies and links.
  return raw.toString('base64url');
}

function newResetToken() {
  // 256 bits for the tokens that grant the most (password reset): cheap to
  // over-provision, and the token is single-use with a short TTL (R-SEC-28).
  return crypto.randomBytes(32).toString('base64url');
}

function newNumericOtp() {
  // OTPs are USER-ENTERED, so the value must be digits, not base64.
  // crypto.randomInt is uniform over [0, 6^... no - over the half-open
  // range given: [0, 1000000). Never build this with Math.random().toFixed
  // or string slicing; uniformity matters because users type 6 digits and
  // the throttle budget (R-SEC-16) is sized against the ~20-bit space.
  return String(crypto.randomInt(0, 1_000_000)).padStart(6, '0');
}
```

Browser equivalent, for client-generated state/verifier values in section 7:

```js
function randomB64url(bytes = 32) {
  const buf = new Uint8Array(bytes);
  crypto.getRandomValues(buf);                    // Web Crypto CSPRNG
  return btoa(String.fromCharCode(...buf))
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
```

### 6.5 Annotated bad token generation

```js
// BAD 1: the classic
const token = Math.random().toString(36).substring(2);
// BAD: xorshift128+ state is recoverable from a couple of observed outputs;
// every "unguessable" URL, reset link, and session id minted this way is
// computable by an attacker who can see any two tokens. Also: 53 bits of
// float entropy at best, never uniform over the string space.
```

```js
// BAD 2: entropy from time
const token = crypto.createHash('sha256')
  .update(userId + Date.now() + process.pid).digest('hex');
// BAD: everything in the input is known or narrow. userId is public, pid
// is a small number, and Date.now() is within attacker guesswork (they
// triggered the request). Brute force over the timestamp window: seconds.
// A hash of predictable values is predictable; hashing adds no entropy.
```

```js
// BAD 3: the seeded PRNG
const rng = require('seedrandom');
const token = rng(`${userId}`)().toString(36);
// BAD: seeded by the user id - one value, fully known. seedrandom exists
// for reproducible simulation; reproducibility is the opposite of secrecy.
```

The gallery's mistake 07 (thin entropy) is the same family at the parameter level: right generator, too few bits.

### 6.6 Sizing tokens by entropy

Entropy in bits, for a token of length n over an alphabet of size k, is n * log2(k). The table fixes floors by token class:

| Token | Minimum entropy | TTL | Notes |
|---|---|---|---|
| Session identifier | 128 bits | idle 15-30 min, absolute 1-14 d | Section 2.2 |
| CSRF token | 128 bits | session lifetime | Rotates with the session |
| Password reset | 128 bits (128+ preferred) | 15-60 min, single-use | R-SEC-28 |
| Email verification | 128 bits | 24 h, single-use | |
| API key | 128-256 bits | rotate per 4.4 | Prefix it for scanning (`sk_live_`) |
| OAuth state | 128 bits | request lifetime | Section 7.4 |
| 6-digit OTP | ~20 bits (by format) | 3-5 attempts, then re-issue | Throttling carries the security |
| TOTP secret | 160 bits | static | RFC 4226/6238 |

The OTP row deserves its honesty: six digits is twenty bits - guessable in a million tries - which is why OTP endpoints live or die by attempt caps and rate limits (R-SEC-16, R-SEC-28). The format's entropy deficit is bought back with throttling; never with a "longer timeout".

### 6.7 UUIDs and identifiers

UUIDv4 is 122 CSPRNG bits: fine as an unguessable-by-construction resource id (and a common id-token shape), but do not make it the bearer secret for high-value actions - dedicated 128-256-bit tokens cost the same to generate and read better in audits. UUIDv7 and ULID are time-ordered (index-friendly) and thereby leak creation time and ordering; that trade-off is usually acceptable for ids and never acceptable for secrets. Any identifier that appears in URLs must additionally be checked for authorization on every access (R-SEC-23; case 04) - an unguessable id is a mitigation, never the access control.

### 6.8 Verifying randomness claims

- **Static ban**: lint/grep for the trap calls in security-relevant paths (9.6 table); the check is cheap and finds the `Math.random` reset token every time.
- **Provenance test**: for each token-issuing path, a test asserting the value came from the approved helper - grep-level "only tokens.js may call randomBytes" enforced by import rules or an ESLint `no-restricted-imports` style rule.
- **Statistical sanity** (spot check, not proof): histogram a batch of 10,000 outputs for gross bias, assert no duplicates at plausible volumes. This catches seeding disasters; it cannot prove CSPRNG-ness, which is why provenance rules matter more.
- **Uniqueness under concurrency**: a test hammering token generation from parallel workers asserting no collisions - catches generator state-sharing bugs in exotic runtimes.

### 6.9 Where the rules live

R-SEC-21 (CSPRNG for every token, code, and identifier) is the verifiable statement with its own verification method; R-SEC-28 (single-use, throttled one-time codes) and R-SEC-16 (rate limits) carry the OTP compensations. The mistake gallery's item 07 is the parameterized version of this section's failure.

## 7. OAuth and OIDC flows for web and mobile

Federated identity replaces most password flows with one well-specified dance - and replaces them with a different set of ways to get it wrong. This section fixes the vocabulary, kills the dead flows, walks the one flow to use (authorization code with PKCE) step by step with annotations, and ends with the validation rules that make the tokens trustworthy at the resource server.

### 7.1 Vocabulary

- **Resource owner**: the user. **Client**: your application. **Authorization server (AS)**: the identity provider (IdP) - your own, or Auth0/Keycloak/Google-style. **Resource server (RS)**: the API holding the user's data.
- **Authorization code**: the short-lived, single-use value the AS hands back through the browser after the user consents. Exchanged server-to-server for tokens.
- **Access token**: the credential your backend presents to the RS (often a JWT; format intentionally opaque per OAuth). **Refresh token**: the long-lived credential for minting new access tokens; lives server-side or in an HttpOnly cookie, never in browser storage.
- **ID token** (OIDC): a JWT asserting "this user authenticated, here are the identity claims" - consumed by YOUR client, validated by you, at the token endpoint exchange. It is identity evidence, not an API credential; sending it to an API as auth is the misuse listed in 7.8.
- **OIDC** is OAuth 2.0 plus the ID token, `openid` scope, discovery (`.well-known/openid-configuration`), and JWKS - the identity layer on top of the authorization layer.

The one conceptual unlock that prevents most misuse: **the authorization code flow exists so that tokens never travel through the browser.** The browser carries only the code, the code is worthless without the server-held verifier (PKCE), and tokens go point-to-point between your backend and the AS.

### 7.2 Which flows exist, which are dead

| Flow | Status | Use for |
|---|---|---|
| Authorization code + PKCE (RFC 7636) | **The flow** | Server-rendered web apps, SPAs, mobile/native, anything user-facing |
| Authorization code + client secret | Fine for confidential clients | Server-rendered apps with a secret-holding backend; PKCE still recommended on top |
| Client credentials | Fine | Service-to-service, no user involved |
| **Implicit** (`response_type=token`, tokens from the browser) | **Dead.** Removed in OAuth 2.1 drafts; prohibited by the Security BCP (RFC 9700) | Nothing. Migrate to code + PKCE (7.5 for the SPA specifics) |
| **Resource owner password** grant | **Dead** in the same documents | Nothing; it trains users to give apps passwords |
| Device authorization | Fine | TVs, consoles, input-constrained devices |
| JWT bearer / SAML bearer assertions | Niche, fine | Enterprise federation |

Why implicit died, in one paragraph: it returned access tokens through the URL fragment - visible to browser history, extensions, and any script on the page; it had no refresh tokens (no reliable silent renewal); and it had no PKCE-shaped protection, because the token itself WAS the browser-carried payload. Code + PKCE gives SPAs the same single-redirect UX with tokens that never touch the browser, so there is no remaining case for implicit. If a vendor SDK still uses it, that is a finding (R-SEC-39 vetting) and a migration ticket.

### 7.3 Authorization code plus PKCE, annotated

The full sequence for a confidential web client (backend holds the exchange), with the security properties annotated at each step. The diagram, then the steps:

```text
Browser                        Client backend                     Auth server (IdP)
   |                                 |                                    |
   | 1. user clicks "Sign in"        |                                    |
   |------------------------------>  | mint state, code_verifier;         |
   |                                 | set short-lived HttpOnly cookie    |
   |  302  /authorize?...            |                                    |
   |--------------------------------------------------------------->    |
   | 2. user authenticates at IdP    |                                    |
   |    user consents                |                                    |
   |  302  /callback?code&state      |                                    |
   |<---------------------------------------------------------------    |
   | 3. GET /callback?code&state --> | 4. check state;                    |
   |                                 | 5. POST /token with code +         |
   |                                 |    code_verifier (server-to-server)|
   |                                 |----------------------------------->|
   |                                 |   access, refresh, id_token        |
   |                                 |<-----------------------------------|
   |                                 | 6. validate id_token;              |
   |  session cookie                 |    create local session            |
   |<-------------------------------|                                    |
   | 7. API calls: session cookie (or Bearer from backend, 7.6)        |
```

Step annotations - each line is a check a reviewer can verify:

1. **Mint `state`** (128+ bits, CSPRNG - section 6) and `code_verifier` (32 random bytes, base64url: 43 characters). Compute `code_challenge = BASE64URL(SHA256(verifier))`. Store state and verifier in a short-TTL HttpOnly cookie (or server-side session keyed by the pre-login session). TTL: minutes - this cookie has one job.
2. **The `/authorize` request**: `response_type=code`, `client_id`, `redirect_uri` (exact, registered), `scope` (minimum needed), `state`, `code_challenge`, `code_challenge_method=S256`, and for OIDC `scope=openid` plus `nonce` (7.4). The browser now leaves your control; everything after this step is what the IdP does with the user.
3. **The callback** arrives at your registered redirect_uri with `code` and `state`. Your handler is the security boundary again: reject if `state` is absent or mismatched, fail closed.
4. **State check** defeats login CSRF: without it, an attacker can force their AS session onto your user (the victim thinks they logged in as themselves; they are the attacker's account - surveillance and data-confusion follow). Compare exactly, once, then burn the stored value.
5. **Token exchange**: POST to the token endpoint with `grant_type=authorization_code`, `code`, `redirect_uri`, `client_id`, and `code_verifier`. This call is server-to-server TLS (section 5), the code never appears in a URL after this hop, and PKCE's S256 check means an intercepted code (log line, referrer, proxy) is useless without the verifier - which has existed only on your server and in one cookie.
6. **Validate the ID token fully** (signature via the issuer's JWKS with `kid` exact-match, `iss` exact, `aud` = your client_id, `exp` with modest skew, `nonce` equals the value sent in step 2). Only then create the local session.
7. **Create the local session** - your own session identifier, rotated per 2.4, carrying your own claims. The IdP's tokens are not your session; the local session is what your cookies, CSRF, and logout logic all operate on.

PKCE mechanics worth having exactly right: the verifier is CSPRNG output, never derived from time or user id; `S256` is the only method to send (`plain` defeats the point); the verifier is single-use and burned with the code.

### 7.4 State, nonce, and verifier: three different jobs

They look interchangeable and are not:

- **`state`** protects the CLIENT's redirect endpoint from CSRF - it proves the browser that arrived at `/callback` is the browser that started the flow. User-session-scoped.
- **`nonce`** (OIDC) protects the ID TOKEN from replay - the IdP embeds it in the token; you check it at validation. It binds the token response to this authentication attempt, so a captured ID token (from any leak) cannot be replayed into a later login.
- **`code_verifier`** protects the CODE from interception - it proves the presenter of the code is the party that initiated the flow, server-to-server, without anything secret crossing the browser.

The compound rule: send all three (state + nonce + PKCE S256), store all three server-side or in the pre-login cookie, and verify all three independently. A review that finds "we send state so we skip nonce" is a finding, not an optimization.

### 7.5 SPAs and mobile apps

**Public clients hold no secrets.** A client secret in an SPA bundle is case 10's leak with a bigger sign on it; a secret in a mobile binary is recoverable by anyone with the APK. Both app classes therefore run code + PKCE with NO secret, and both need the redirect story right.

SPA specifics:

- Tokens (if the SPA calls APIs directly) live in memory (2.7's hybrid); renewal via refresh token happens through an HttpOnly cookie scoped to the auth backend path - not through localStorage.
- Renewal approaches in order of preference: **BFF (7.6)**, refresh-token-cookie hybrid, or silent re-authorization via iframe against the IdP (works only where third-party cookie policy allows; plan for its decline).
- No implicit anywhere, including "the vendor SDK defaults to it".

Mobile specifics (RFC 8252 is the reference):

- Redirect targets: **claimed HTTPS** (Android App Links / iOS Universal Links) first - only your app can claim your domain; **loopback** (`127.0.0.1` with a dynamic port) second; **custom URL schemes** last (other apps can register the same scheme; that is the interception risk PKCE then has to carry).
- **Use the system browser** (external user agent), never an embedded WebView: the app cannot verify what JS runs in a WebView, cookies are shared across apps' WebViews on Android, and phishing gets a perfect costume.
- PKCE is not optional; it is the protection for the one leg (code through the external browser) that needs it.
- The app talks to YOUR backend with its own tokens; refresh tokens for mobile may be long-lived but MUST be rotated with reuse detection (2.8) - mobile refresh tokens get stolen at realistic rates, and rotation-with-reuse-detection is the control that converts theft into automatic revocation.

### 7.6 Backend-for-frontend

For browser-first apps, the strongest shape removes tokens from the browser entirely: the SPA talks only to its own backend with cookies (SameSite + CSRF per R-SEC-29); the backend holds access and refresh tokens in server-side state, performs all token exchanges and refreshes, and calls downstream APIs. XSS on the SPA then exposes no credential at all (it can act as the user in-session - which CSP and output encoding fight - but cannot steal anything durable). Logout becomes trivial (delete server state), and token revocation lives where the state lives.

The cost: one more service and per-session server state - the same trade 2.1 already priced. For most product teams, BFF is the default answer and direct-token SPAs are the exception that must justify itself in an ADR.

### 7.7 Validating tokens at the resource server

The RS trusts nothing but the verification it performs itself, on every request:

1. **Signature** against the issuer's JWKS, `kid` exact-match, cache with the JWKS cache headers, fail closed on unknown kid (4.5's SSRF note applies to the re-fetch loop).
2. **`iss` exact match** - "the issuer you expect", not "any issuer whose key verifies".
3. **`aud` contains you.** The token-substitution attack: a token minted for service A (valid signature, valid expiry) replayed at service B. With aud enforced, B rejects it; without, B accepts the stranger. For multi-audience tokens, require your audience to be explicitly present.
4. **`exp` (and `nbf`) with modest skew.** Enforce on every request - "we checked at login" is a login-time decision wearing a request's clothes.
5. **Scope/authorization** checked server-side per endpoint (R-SEC-23): the token saying `scope: read` is a claim; the endpoint's check is the decision.
6. **Never accept an ID token as an API credential.** ID tokens are for the client that requested them at the token endpoint (7.1); an API receiving one cannot know which flow minted it or which audience it bound - that is the substitution attack with extra steps.

For opaque access tokens (introspection flows), the same rules apply through the introspection call: active flag, issuer, audience, scope, expiry - all from the introspection response, all checked.

### 7.8 Common OAuth mistakes

Each is a real finding shape; each maps to a step above that prevents it:

- **No `state`** -> login CSRF (step 4). 
- **No PKCE or `plain` method** -> code interception works (step 5).
- **Client secret in an SPA bundle or mobile binary** -> it is public; go secretless (7.5).
- **`redirect_uri` with wildcards or an open-redirect callback** (`/callback?next=<anything>`) -> authorization codes and tokens ride arbitrary redirects; exact-match registered URIs, and validate any post-login `next` against the allowlist of case 08.
- **Tokens in query parameters** -> they land in access logs, referrers, browser history. Tokens travel in TLS-protected bodies (token endpoint) or Authorization headers (API calls), never in URLs.
- **ID token used as API credential** (7.7.6).
- **Refresh tokens without rotation or reuse detection** -> a stolen refresh token is weeks of access (2.8.4).
- **`scope` maximalism** ("request everything, sort later") -> the consent screen lies to the user and the blast radius grows; request the minimum, add scopes deliberately.
- **Post-login redirect handled by client-side logic only** (`router.push(redirect)`) with no server-side validation -> open redirector fused to authentication (case 08).
- **Accepting tokens returned via fragment** (implicit leftovers in a code-flow codebase) -> the flow is dead for a reason; find and remove the path.

### 7.9 Where the rules live

R-SEC-19 (strict token validation: algorithm, audience, issuer, expiry) is the per-token rule; R-SEC-28 (single-use codes) covers the code's discipline; R-SEC-09 (safe URL schemes) and case 08 own the redirect-validation half; R-SEC-53 (no tokens in URLs) owns the transport half. The negative-test set for this section is 9.4; the flow-level verification is 9.7's claim-to-test map.

## 8. Common crypto mistakes gallery

Ten shapes that account for the overwhelming majority of crypto findings in code review. Each entry: the pattern, the mechanism of failure, an annotated BAD, the annotated fix, and what survives the fix. The gallery is deliberately blunt - these are the patterns to pattern-match against in every review.

### 8.1 How to read the gallery

Numbering is stable; cite "gallery item 03" in reviews the way case numbers are cited. Each item's fix is the minimal correct shape, not a full implementation - the full modules live in sections 1-7, and the verification methods in section 9 turn each fix into a test. Severity follows the rule catalog's mapping; every item here that touches stored data or authentication is at minimum a WARN, most are BLOCK.

### 8.2 Mistake 01 - ECB mode

**Pattern.** AES-ECB "because the examples used it" for records, images, or tokens.
**Mechanism.** ECB encrypts each block independently: equal plaintext blocks yield equal ciphertext blocks. Structure leaks - the famous ECB-encrypted penguin is a photo where every 16-byte-equal region stays visible. Token prefixes, record types, and repeated fields all remain legible.

```js
// BAD: structure survives encryption
const cipher = crypto.createCipheriv('aes-256-ecb', key, null);
// BAD: no IV exists in ECB by design - determinism IS the bug. Two users
// with the same "role:admin" field prefix produce ciphertexts that match
// on every shared block; an attacker learns equality without any key.

// FIX: AEAD with a random nonce per message (3.3/3.4); if a genuinely
// deterministic scheme is required (equality joins), use AES-SIV-class
// constructions - designed for it - and document the equality leakage
// you are accepting, because deterministic encryption always leaks it.
const cipher = crypto.createCipheriv('aes-256-gcm', key, iv, { authTagLength: 16 });
```

**Residual.** Even under GCM, encrypted data still leaks length and timing of writes; metadata is not ciphertext. Deterministic needs (searchable encryption) are their own design conversation.

### 8.3 Mistake 02 - Static IVs

**Pattern.** An IV computed once - a constant, an `md5(key)`, a timestamp truncated - then reused across messages under one key.
**Mechanism.** For CBC, IV reuse makes identical plaintext prefixes produce identical ciphertext prefixes. For GCM, it is the catastrophe of 3.3: plaintext XOR leakage plus GHASH subkey disclosure, which ends in universal forgery.

```js
// BAD: one IV for the dataset
const IV = crypto.createHash('md5').update(String(tenantId)).digest().subarray(0, 12);
// BAD: derived from a field that repeats per tenant - every record in the
// tenant shares the nonce. Volume in the millions makes this a live
// forgery-and-recovery condition, not a theoretical one.

// FIX: fresh 96 bits per message from the CSPRNG, or a durable counter
// per key (3.3 discipline 1); with XChaCha20-Poly1305, 192-bit nonces
// make random nonces collision-free at any realistic volume.
const iv = crypto.randomBytes(12);
```

**Residual.** Random nonces need the 2^32-per-key cap tracked (or XChaCha); counters need crash-durability (item 09). There is no discipline-free option - that is the point.

### 8.4 Mistake 03 - MD5 and SHA-1 for security purposes

**Pattern.** MD5 or SHA-1 for password hashing, token derivation, signature verification, "integrity" of security-relevant artifacts.
**Mechanism.** Both are collision-broken (chosen-prefix collisions for MD5 are cheap; SHA-1's are practical) and both are FAST - for low-entropy inputs (passwords), speed is the vulnerability, not the collisions. A 10-GPU rig guesses MD5 at tens of billions per second.

```js
// BAD: three different uses, one root cause
const pwStored = md5(password);                       // passwords: speed kills
const token   = sha1(userId + ':' + expiresAt);       // tokens: predictable input
const sigOk   = md5(body) === md5FromWebhook;         // webhooks: forgeable pairs

// FIX, per use:
// passwords -> Argon2id per section 1 (parameters in 1.3)
// tokens    -> CSPRNG per section 6 (never derived from public values)
// webhooks  -> HMAC-SHA-256 with a shared secret per R-SEC-42
const pwStored = await argon2.hash(password, POLICY);
const token    = crypto.randomBytes(32).toString('base64url');
const sigOk    = hmacVerifySha256(webhookSecret, body, sigBytes);
// File-integrity/dedup hashing with MD5 is a different question - legacy
// formats, non-adversarial uses - and belongs in an ADR, not in auth code.
```

**Residual.** Migrating the stored MD5 password hashes is playbook A (10.2) - the algorithm fix is instant; the stored data takes a login cycle.

### 8.5 Mistake 04 - Homemade schemes

**Pattern.** XOR "encryption" with a repeating key, custom Feistel networks, double-encrypting with two ciphers "for safety", base64 called encryption, inventing a new mode over AES primitives.
**Mechanism.** Repeating-key XOR falls to frequency analysis and known plaintext; homemade modes almost always reuse keystream or drop authentication; composition of two ciphers is one cipher with twice the attack surface and half the review attention. The deepest problem: none of these had an adversary with a cryptanalysis budget - the design was reviewed by the person who wrote it.

```js
// BAD: "military-grade XOR"
function encrypt(key, pt) {
  const k = Buffer.from(key);                     // repeats every 32 bytes
  return Buffer.from(pt.map((b, i) => b ^ k[i % k.length]));
}
// BAD: repeating-key XOR is a first-week exercise; a known plaintext
// (JSON header, magic bytes) recovers the key prefix immediately, and
// every message under the key unrolls from there. No authentication:
// ciphertexts are freely malleable.

// FIX: the vetted library primitive with the discipline of sections 3-4:
const ct = encrypt(dek, plaintext, aad);          // AES-256-GCM, 3.4 shape
// The rule is absolute: cryptography comes from vetted, current libraries
// (R-SEC-39 vetting applies to crypto libs first). If the library does not
// offer it, the answer is a different primitive, not a different prayer.
```

**Residual.** Data already encrypted under a homemade scheme must be treated as plaintext-with-extra-steps during migration: re-encrypt does not restore confidentiality that never existed; assess what was exposed.

### 8.6 Mistake 05 - MAC-then-encrypt orderings

**Pattern.** Computing a MAC over the plaintext, then encrypting plaintext-plus-MAC together (MAC-then-encrypt), usually with CBC - the construction that produced the padding-oracle decade in TLS.
**Mechanism.** In MtE, the receiver must DECRYPT before it can CHECK. Decryption of tampered CBC ciphertext produces padding whose validity leaks through error messages and timing - the padding oracle - letting an attacker decrypt ciphertext byte-by-byte without the key. Encrypt-then-MAC (EtM) inverts it: verify the MAC first over the ciphertext, decrypt only if it verifies, so tampering dies at the door.

```js
// BAD: MAC the plaintext, encrypt both - the oracle structure
const tag = hmacSha256(macKey, plaintext);
const ct = aesCbcEncrypt(encKey, iv, Buffer.concat([plaintext, tag]));
// BAD: decrypt-first-verify-later means every tampered ciphertext reaches
// the padding check; error/timing differences become a decryption oracle.

// FIX 1 (preferred): AEAD - the ordering is correct by construction
const sealed = encrypt(dek, plaintext, aad);      // AES-256-GCM, section 3

// FIX 2 (when the platform forces composition): encrypt-then-MAC,
// MAC over the CIPHERTEXT (and bind iv + version into the MAC input):
const ct = aesCbcEncrypt(encKey, iv, plaintext);
const tag = hmacSha256(macKey, Buffer.concat([version, iv, ct]));
// verify tag FIRST (constant-time), decrypt only on success.
```

**Residual.** Composition still has two keys to manage (4.7 separation) and two chances to misuse lengths; AEAD exists precisely to remove the composer from the loop. Legacy MtE data: re-encrypt under AEAD (10.x mechanics), do not "fix the order in place".

### 8.7 Mistake 06 - Unauthenticated ciphertext

**Pattern.** Using GCM but never calling `setAuthTag`, truncating tags to save bytes, or catching the verification failure and returning plaintext anyway.
**Mechanism.** AEAD's integrity is the tag; skipping or swallowing it leaves a malleable ciphertext that decrypts "successfully" after bit flips (CTR-mode malleability) - an attacker rewrites amounts, roles, and tenant ids without any key.

```js
// BAD: the tag is optional, apparently
const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
const pt = Buffer.concat([decipher.update(ct), decipher.final()]);
// BAD: no setAuthTag. On runtimes that permit this, final() performs no
// authentication - the ciphertext is writable by anyone with access to the
// storage layer, and every "encrypted" field becomes a write primitive.

// FIX: tag required, 16 bytes, verified, and failures are loud (3.4):
decipher.setAuthTag(tagFromEnvelope);             // fail closed on mismatch
// and in the catch: log the security event, return null - never partial
// plaintext. Truncating tags below 16 bytes halves forgery resistance per
// dropped byte; for data at rest, keep the full 16.
```

**Residual.** Storage-layer tampering detection is exactly what the tag buys; it does not buy anything against key compromise (item 10) or against an application that decrypts attacker-controlled envelopes by design (then authorization is the control, R-SEC-23).

### 8.8 Mistake 07 - Thin entropy

**Pattern.** Security tokens from too few bits: 8 hex characters of a hash (32 bits), 4-digit PINs as reset codes, `randomBytes(4)` session ids.
**Mechanism.** Entropy sets the guess space; below roughly 80-90 bits, online guessing becomes feasible with throttling gaps, and below 40 bits it is scriptable against unthrottled endpoints in minutes.

```js
// BAD: a 32-bit "unguessable" link
const linkId = crypto.randomBytes(2).toString('hex');        // 65,536 options
// BAD: enumerate 65k requests and own every document link minted today;
// at 500 req/s that is two minutes of unthrottled noise.

// FIX: 128 bits minimum for bearer values (6.6 table), and the endpoint
// gets a rate limit regardless (R-SEC-16) - the limiter is the backstop
// for every future token someone makes too short.
const linkId = crypto.randomBytes(16).toString('base64url');
```

**Residual.** Short OTP formats (6 digits, ~20 bits) are legitimate user-facing exceptions precisely because throttling carries them (6.6); the residual risk lives entirely in the limiter's correctness.

### 8.9 Mistake 08 - Encryption where hashing was needed

**Pattern.** Storing passwords "encrypted" with an app key, storing API secrets in a reversible column "so support can recover them", hashing replaced by encryption for comparisons.
**Mechanism.** Reversible storage means one key (or one KMS compromise) reveals every credential at once - the exact blast radius hashing was chosen to prevent. Support-recovery features convert a breach of the database AND the key into a breach of every user account, and the key is usually one config value away from the database credentials.

```js
// BAD: passwords you can decrypt
const stored = encrypt(dek, password);            // section 3's own primitive, misused
// BAD: the primitive is fine; the choice is not. A password needs a
// verifier, not a ciphertext - verification never needs the plaintext.

// FIX: hash with the KDF of section 1; the plaintext is never recoverable
// by anyone, including you - that is the feature.
const stored = await argon2.hash(password, POLICY);
// Legitimately reversible secrets (JWT signing keys, webhook secrets,
// third-party API keys) are key-management business (section 4): KMS,
// rotation, audit - and "support can see it" becomes an audited unwrap.
```

**Residual.** Migration means every affected credential is considered disclosed (4.6.2): password resets for humans, rotation for machine secrets. The fix is cheap; the disclosure assessment is the work.

### 8.10 Mistake 09 - Counter and nonce management failure

**Pattern.** A per-key counter or counter-derived nonce that resets on restart, is stored in memory while ciphertexts go to disk, or is shared across replicas.
**Mechanism.** The counter discipline (3.3.1) is only as safe as its durability: a process restart that rewinds the counter reuses nonces under the same key - the 3.3 catastrophe - with no attacker involvement required.

```js
// BAD: the counter lives in the process
let counter = 0;                                  // reset on every deploy
const iv = counterToNonce(++counter);
// BAD: restart at 0 against an unchanged key: instant nonce reuse. With
// three app replicas: three colliding counters, continuously.

// FIX: the counter is durable state, written in the same transaction as
// the ciphertext, or the design moves to random nonces under the 2^32 cap:
const { value } = await db.tx(async t => {
  const c = await t.query('UPDATE nonce_counters SET n = n + 1 WHERE key_id = $1 RETURNING n', [KEY_ID]);
  return { value: c.rows[0].n };
});
const iv = counterToNonce(value);                 // monotonic, crash-safe
```

**Residual.** Durable counters add a write per record and a fail-closed dependency (R-SEC-57); random nonces trade that for cap-tracking. Choose one, write the choice next to the key in the inventory (4.1), and test restart-and-replica behavior explicitly (9.3).

### 8.11 Mistake 10 - Hardcoded or derived keys

**Pattern.** Keys in source ("just for the default env"), keys derived from public constants (`md5(appName)`), config fallbacks like `secret || 'dev-secret'` that survive into production, keys in client bundles.
**Mechanism.** Source is copied: forks, clones, CI caches, support screenshots, public repos after a moment of inattention. A key that any person with repo access already has is not a secret; it is a fact. Derived-from-public keys are constants wearing costumes - the attacker derives them the same way you do.

```js
// BAD: three costumes, one constant
const KEY = process.env.APP_KEY || 'collestro-default-key-v1';
const key = crypto.createHash('md5').update('collestro' + tenantName).digest();
// BAD: the fallback IS the production value for anyone who never set the
// var (and it is in the repo now). The derived key is computable by
// anyone who knows the tenant name - which the attacker chooses.

// FIX: keys come from the key hierarchy (section 4): KMS at runtime,
// fail closed when absent (R-SEC-57) - a missing key is a startup error,
// never a default:
const key = await kms.dataKey(KEY_ID);            // throws if unavailable
// and the static checker (9.6) bans literal-key shapes and the md5-derive
// pattern so the next costume fails review before it fails an audit.
```

**Residual.** After removal from source, the key still lives in git history - history stays harmless only because rotation (4.6.1) retires the leaked value; deletion without rotation is theater.

### 8.12 Gallery cross-references

Items 02, 03, 07, and 10 are parameter-level twins of sections 6 and 4; items 01, 05, 06, and 09 are section 3's discipline seen as failure; items 04 and 08 are the library-and-purpose choices of sections 3 and 1. Every item's fix is testable with 9.3's property tests and 9.4's negative tests; the static shapes are in 9.6. Case 12 (JWT accepted without verification) is the authentication sibling of item 06.

## 9. Verification methods

Everything above is a claim, and a claim without a verification method is a preference (the rule catalog's founding bar, applied here). This section defines how each claim in sections 1-8 becomes evidence: known-answer tests that pin the primitives, property tests that pin the constructions, negative tests that pin the rejections, static checks that pin the patterns, and the claim-to-test map that ties it together for the S8 report.

### 9.1 Every claim earns an executable proof

Four test classes cover the file, each answering a different way to be wrong:

1. **Known-answer tests (KATs)** answer "is the primitive computing what the specification computes?" - they catch broken installs, wrong algorithms, and drifted dependencies.
2. **Property and invariant tests** answer "does OUR construction hold the properties we rely on?" - round trips, tamper detection, nonce uniqueness, upgrade behavior. They test the code between the primitives, which is where this file's bugs live.
3. **Negative tests** answer "does the verifier reject what it must reject?" - the alg confusion token, the flipped tag, the missing audience. Positive tests cannot distinguish "verified" from "accepted"; only rejection tests can.
4. **Static checks** answer "is the pattern banned at the source?" - they run on every commit and find the next `Math.random` reset token before review does.

Evidence lands in the S8 report line (R-SEC-56 discipline): test name, what it proves, and the run that proves it. A test that exists but is not wired into CI proves nothing.

### 9.2 Known-answer tests

Pin the primitives to public vectors. The vectors below are classic, widely reproduced public test values; full official suites come from NIST (ACVP/FIPS test data), the RFCs, and the reference implementations of Argon2/bcrypt/scrypt - pull golden files from those sources and commit them.

```js
// kat.test.js - primitives must match the spec, byte for byte
const crypto = require('crypto');
const assert = require('assert');

assert.strictEqual(
  crypto.createHash('sha256').update('abc').digest('hex'),
  'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'
);  // FIPS 180-4 example vector

assert.strictEqual(
  crypto.createHash('sha256').update('').digest('hex'),
  'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'
);  // the empty-input vector: catches "added a prefix by accident"

assert.strictEqual(
  crypto.createHmac('sha256', 'key')
        .update('The quick brown fox jumps over the lazy dog').digest('hex'),
  'f7bc83f430538424b13298e6aa6fb143ef4d59a1494617599749327d2f4b8c5c'
);  // HMAC-SHA-256 interop vector
```

Block-cipher KATs differ per platform plumbing (padding, streaming), so they are written against a committed golden file:

```js
// aes-kat.test.js - vector from FIPS 197 Appendix C.1, committed as a fixture
const fixture = require('./fixtures/fips197-aes128.json'); // committed golden file
const key = Buffer.from(fixture.key, 'hex');               // 000102...1f
const pt  = Buffer.from(fixture.plaintext, 'hex');         // 00112233...ff
const want = Buffer.from(fixture.ciphertext, 'hex');       // 69c4e0d8...55a
const c = crypto.createCipheriv('aes-128-ecb', key, null).setAutoPadding(false);
const got = Buffer.concat([c.update(pt), c.final()]);
assert.ok(got.equals(want), 'AES-128 does not match FIPS 197 vector');
```

KAT discipline: run them on the pinned library version in CI (R-SEC-37 lockfile discipline makes "pinned" mean something); treat any mismatch as a build-breaker, not a warning; and keep a KAT per security-relevant primitive the app uses - if the app never calls ECB, its KAT is dead weight, delete it and the code.

For Argon2/bcrypt/scrypt, take vectors from the reference implementations' test suites: a hash of a known password under known parameters must verify, and the encoded string must carry exactly the expected parameters (that second check catches the "config overrode the stored parameters" class of 1.3).

### 9.3 Property and invariant tests

The constructions between primitives get properties, asserted at volume:

```js
// property.test.js - invariants of the envelope module (3.4)
const assert = require('assert');

// P1: round trip. encrypt then decrypt returns the plaintext, for sizes
// across block boundaries (0, 1, 15, 16, 17, 1000, 65537 bytes) - the
// off-by-one block cases are where padding/framing bugs live.
for (const size of [0, 1, 15, 16, 17, 1000, 65537]) {
  const pt = Buffer.alloc(size, 7);
  assert.ok(decrypt(keyFor, encrypt(key, pt)).equals(pt), `size ${size}`);
}

// P2: tamper detection. Flip one bit anywhere - ciphertext, tag, or AAD -
// and decrypt MUST throw. Exhaustive for small bodies, sampled for big.
const sealed = encrypt(key, Buffer.from('payload'), 'tenant-a');
for (const pos of samplePositions(sealed)) {
  const bent = Buffer.from(sealed); bent[pos] ^= 0x01;
  assert.throws(() => decrypt(keyFor, bent, 'tenant-a'), `bit ${pos}`);
}

// P3: AAD binding. Same ciphertext with a different context must fail -
// this is the tenant-confusion negative at the construction level.
assert.throws(() => decrypt(keyFor, sealed, 'tenant-b'));

// P4: nonce uniqueness at volume. Encrypt N=10000 times, collect nonces,
// assert all distinct AND assert the count against the key's usage ledger
// (3.3 discipline 2's cap tracking has a test of its own).
const nonces = new Set(range(10000).map(() => parseIv(encrypt(key, pt2))));
assert.strictEqual(nonces.size, 10000);

// P5 (section 1): the upgrade invariant. A hash made under the old policy
// verifies, and verifyPassword() returns a non-null upgrade equal in
// behavior to a fresh hash (it verifies too, and needsRehash says false).
const legacy = makeLegacyPolicyHash('pw');
const { ok, upgrade } = await verifyPassword(legacy, 'pw');
assert.ok(ok && upgrade && (await argon2.verify(upgrade, 'pw')));
assert.strictEqual(argon2.needsRehash(upgrade, POLICY), false);
```

Restart-and-replica testing for 3.3 discipline 1 and 8.10's fix: a test that encrypts, simulates a restart (fresh process state), encrypts again, and asserts no nonce collision - plus a parallel-workers variant. These two tests exist because counter discipline fails exactly at the boundaries a unit test never visits.

### 9.4 Negative tests

The rejection suite - each is a would-be exploit converted into a regression test:

```js
// negative.test.js - verifiers must refuse
// N1: alg none - a token with an unsigned payload, header {"alg":"none"}
assert.throws(() => verify(makeNoneToken()));

// N2: algorithm confusion - HS256 signature whose secret is the RS256
// public key (2.6's exact attack, in CI form)
assert.throws(() => verify(signHS256(payload, rsaPublicKeyBytes)));

// N3: header alg mismatch - a token signed RS256 but with alg rewritten
assert.throws(() => verify(replaceAlg(validToken, 'HS256')));

// N4: wrong audience - token for service A presented to service B
assert.throws(() => verifyRs(tokenFor('svc-a'), { audience: 'svc-b' }));

// N5: expired / not-yet-valid - exp in the past, nbf in the future
assert.throws(() => verifyRs(tokenWithExp(now - 3600)));
assert.throws(() => verifyRs(tokenWithNbf(now + 3600)));

// N6: missing required claims - no aud, no iss, no exp
for (const claim of ['aud', 'iss', 'exp']) {
  assert.throws(() => verifyRs(stripClaim(validToken, claim)));
}

// N7: signature bit flip - the base64url payload/signature edited in place
assert.throws(() => verifyRs(flipOneChar(validToken)));

// N8 (session/OTP, R-SEC-28): a one-time code replayed, a reset token
// reused after use, a token from another user's family
assert.throws(() => consumeOtp(alreadyUsedOtp));
assert.throws(() => consumeReset(alreadyUsedResetToken));

// N9 (flow, section 7): callback with missing or mismatched state;
// PKCE exchange with a wrong verifier; ID token with stale nonce
assert.throws(() => callbackHandler({ code, state: 'wrong' }));
assert.throws(() => tokenExchange({ code, code_verifier: 'bad' }));
assert.throws(() => validateIdToken(idTokenWithOtherNonce));
```

If any N-test cannot be written because the library rejects the construction outright (modern JWT libraries refuse `none` and require algorithm allowlists), that is a pass with evidence: record the library version that makes the test vacuous.

### 9.5 Library and version checks

- **Pinned and locked**: crypto libraries are in the lockfile with exact versions (R-SEC-37); the KAT suite runs against exactly what production installs.
- **Current**: the crypto library list (argon2, bcrypt, jose-family, TLS stack) is small enough to review each upgrade note by hand; crypto-library CVEs are BLOCK-tier (R-SEC-41).
- **Vetted, singular**: one approved library per function, recorded in the ADR (R-SEC-39). Two JWT libraries in one codebase is how the allowlist exists in one and not the other.
- **Nothing implemented in-repo**: a scan proves no cipher mode, no KDF, no MAC is implemented outside the approved library (9.6 carries the check). Import review of the crypto modules is part of S3.

### 9.6 Static checks for banned patterns

Cheap greps, wired into CI, each with the failure it prevents:

| Check (regex shape) | Catches | File/section |
|---|---|---|
| `createHash\('(md5\|sha1)'\)` | mistake 03 | 8.4 |
| `Math\.random` in auth/token/crypto paths (path-scoped lint rule) | mistake 07 family | 6.5 |
| `aes-(128\|256)-ecb` / `'aes.*ecb'` | mistake 01 | 8.2 |
| `createCipheriv\(.*'(cbc\|ctr)'` without a MAC in the same module | unauthenticated composition | 8.6 |
| `NODE_TLS_REJECT_UNAUTHORIZED` / `rejectUnauthorized: false` / `verify\s*=\s*False` | 5.6.2 | 5.7 |
| `=\s*['"][A-Za-z0-9+/]{16,}['"]` next to key/secret/secret names (literal-key heuristic) | mistake 10 | 8.11 |
| `randomBytes\(4\)` (and any < 8) in token-generating modules | thin entropy | 8.8 |
| `\.env` files in the repo / `NEXT_PUBLIC_.*(SECRET\|KEY\|TOKEN)` | secret-in-bundle | 4.2 |
| hardcoded `salting` via fixed strings adjacent to KDF calls (`update\('.*'\)` before hash) | 1.6 BAD shapes | 1.6 |
| `jwt\.verify\(` without an `algorithms` option in the same call | alg confusion | 2.6 |

Path-scoping matters: `Math.random` is legitimate in UI code; the rule fires only in the modules that mint security values. False positives in a security lint teach the team to ignore the lint - tune it like any other signal/noise trade (R-SEC-56).

### 9.7 Claim-to-test map

The table that turns this file into an S8 evidence plan:

| Claim (section) | Test class | Evidence artifact |
|---|---|---|
| KDF matches spec and parameters (1.3) | KAT from reference vectors | kat suite, pinned version |
| Parameters are policy, verification uses stored params (1.3, 1.5) | P5 upgrade invariant + string-parameter assertions | property test output |
| Verify path is constant-time and dummy-burned (1.7) | Code review + timing-sample spot check (documented as review evidence) | review note |
| Legacy formats detected and upgraded (1.8, 10.2) | Fixture tests per format shape + migration metric | test run + weekly metric |
| Session rotation on login (2.4) | Integration test: pre-auth id invalid after login | integration run |
| Cookie flags correct (2.2) | Header assertion in e2e test + 5.7 header check | e2e output |
| JWT validation strict (2.5, 2.6, 7.7) | N1-N7 negative suite | negative run |
| Nonce discipline holds (3.3, 8.10) | P4 uniqueness + restart/replica tests | property test output |
| Tamper fails closed (3.4, 8.6) | P2/P3 property tests | property test output |
| Key references travel with data (3.6, 4.4) | Envelope parse test with unknown key id fails closed | unit test |
| Rotation overlap works (4.4, 4.5) | Dual-key read test during overlap window; old kid still verifies | staging run |
| TLS posture (5) | External scan per endpoint + HSTS header test | scan report |
| Tokens from CSPRNG with floor entropy (6) | Static ban + provenance rule + uniqueness test | lint output |
| OAuth flow defenses present (7.3-7.5) | N9 flow negatives + state/verifier/nonce unit tests | test run |
| Gallery items absent (8) | 9.6 static checks + the item-specific tests above | lint + test output |
| Migration dual-read works (10) | Playbook-specific dual-acceptance tests | test run + metric |

### 9.8 Recording evidence

S8's report line carries: what was claimed, which test proves it, and where the run lives (CI link or committed output). The map in 9.7 is the template - one row per claim, no claim without a row, no row without a run. Where a claim was verified by review rather than execution (constant-time paths, key storage tier), the evidence says so explicitly; review evidence is legitimate, undisclosed-preference evidence is not.

## 10. Migration playbooks

Cryptography ages in two places: the parameters drift as hardware improves, and the formats change as constructions improve. Both changes collide with the same reality - the data already exists, the users already hold tokens, and the system cannot stop while everyone converts. This section is the method, then the two most common playbooks (hash and token migration), plus the cookie-class variant, with rollback notes throughout.

### 10.1 The migration method

Every successful crypto migration in this file's world shares six properties; missing any one is why migrations get stuck at 97%:

1. **Versioned formats first.** Nothing migrates until the stored format is self-describing: the KDF parameter string, the envelope version byte, the token `typ`/`ver` claim, the key id. Dual-acceptance reads the version; without it, migration is guessing.
2. **Write-side switches first.** New writes use the new format from day one of the window. The old format is accepted on read only. Two writers of two formats is two migrations interleaved.
3. **Read-side dual acceptance** for the overlap window: exactly one window, with a named end (a date or a metric threshold), after which the old verifier is removed.
4. **Lazy conversion where the secret permits it** (passwords - the user's next login converts), **eager conversion where it does not** (tokens the user never re-presents; data that must be re-encrypted on a date).
5. **A metric per cohort** - share of records/tokens still in the old format, published weekly. The migration ends when the metric hits the threshold, not when the code ships.
6. **Rehearsed rollback, written next to the plan** (10.5's discipline): what flips back, what data is preserved, what users experience.

Anti-pattern worth naming: the "big bang" - stop the world, re-encrypt everything, cut over. It fails on duration (petabytes), on blast radius (one bug hits every record at once), and on rollback (the old format is gone by the time the bug is found). Every playbook below is designed to avoid needing it.

### 10.2 Playbook A - password hash migration

Target scenario: stored hashes are legacy (MD5, SHA-1, low-iteration PBKDF2, phpass, weak-cost bcrypt); target is Argon2id at the 1.3 policy. Strategies were tabled in 1.8; this is the operational sequence for transparent upgrade, with the others as branches.

**Step 0 - Inventory.** One query per format shape: counts by detection signature (32-hex, 40-hex, `$2a$`/`$2b$`/`$2y$` cost, `pbkdf2:` iterations, `$argon2`). The inventory is the migration's baseline metric; keep it as a committed fixture for the detector tests (9.2).

**Step 1 - Detector module with tests.** The `detectLegacyFormat` function of 1.8, each format proven by a fixture vector generated from a real account shape. The detector is the most bug-prone line of the migration - a false "unknown format" locks the user out at the fail-closed branch, so unknown-format handling is a decision: route to forced-reset review, never to silent reject.

**Step 2 - Write-side switch.** All new registrations and all upgrades write Argon2id only. The legacy verify path remains read-only. If a pepper is part of the target (1.4), it enters here, in the new writes only.

**Step 3 - Transparent upgrade in the verify path.** The 1.8 shape: legacy verify succeeds, then immediately rehash under the new policy and persist. One subtlety that bites: the upgrade write must be idempotent and atomic (single UPDATE by user id), because a double-submitted login must not interleave two upgrades.

**Step 4 - Backfill where the secret permits.** For most legacy hashes there is no plaintext, so backfill means: nothing (wait for logins - the default), or wrapped rehash (1.8) for dormant accounts whose hash shape cannot survive the window, or forced reset. Branch decision per 1.8's table, recorded in the ADR.

**Step 5 - Window and metric.** Weekly cohort metric: `share of accounts whose hash is not $argon2id$`. Publish it (R-SEC-56). Typical shape: steep drop for four weeks (actives convert fast), long tail of dormant accounts.

**Step 6 - Endgame for the tail.** At the threshold (agreed in the ADR; commonly under 1-2% of monthly actives): email reset links to the remainder, delete the legacy verifier module, and drop the legacy detector into the archive with its tests. The bridge is now destroyed - it cannot be load-bearing later.

**Rollback notes (A).**

- The legacy verifier module stays in the repo, flagged off but present, for the whole window. Rollback = flag on: old hashes verify again, upgrades stop. Users experience nothing (their passwords never changed - only the stored verifier did).
- Never delete the legacy hash column before the flag is off AND the metric is at zero AND one full backup-rotation cycle has passed with the new format live. The backup point matters: restores from old backups resurrect legacy-format rows, so the dual-accept path must outlive the backup horizon.
- Downgrade hazard, written down: if the flag is re-enabled after the pepper (1.4) joined in step 2, legacy-path users verify WITHOUT the pepper while upgrade-path users verify WITH it - acceptable (the pepper was a bonus), but record it, because the reverse order (pepper introduced on legacy path) would be a rollback that changes verification semantics.
- The forced-reset branch has its own rollback: reset links are single-use and short-lived (R-SEC-28); a botched reset campaign re-runs with a new batch of links - no irreversible state exists.
- Metrics watch during rollback: login success rate by cohort (legacy-verify vs upgraded), upgrade-write error rate, and the detect-unknown-format count (a spike means the detector has a bug, which is the migration's real emergency).

### 10.3 Playbook B - token format migration

Target scenarios that share one playbook: session store schema change, opaque tokens replacing JWTs (or the reverse), JWT signing algorithm change (HS256 -> RS256/EdDSA per 2.6), or a claim-schema v2 (adding `ver`, audience tightening, jti adoption). The token's difference from the password: users do not re-present it on a schedule you control - the overlap window is therefore governed by expiry, not by logins.

**Step 0 - Decide the marker.** Tokens carry an explicit version: a `ver` claim for JWTs, a prefix for opaque tokens (`v2_`), a `typ` header change. Opaque session rows get a `format` column. Dual-acceptance keys off the marker - never off structure sniffing (the "try parsing as X, fall back to Y" pattern is a fail-open invitation).

**Step 1 - Dual-accept reader.** The verification path gains one branch: read the marker, route to the v1 verifier or the v2 verifier, and log which cohort served the request. Both verifiers run the full strictness of 2.5/7.7 - the legacy verifier is not "less verified", it is "different format".

**Step 2 - Write-side switch under a flag.** Issuance flips to the new format (flag-gated for instant rollback). For JWTs this includes the signing key change (4.5's overlap publishing, if the algorithm changed).

**Step 3 - Refresh-driven conversion** (where refresh tokens exist): each refresh mints v2. The refresh flow is the highest-leverage conversion point in the system - one call converts the whole token family.

**Step 4 - Session-driven conversion** (sessions): rotating on login (2.4's rule, already mandatory) converts sessions at each user's next login; the absolute-timeout ceiling (2.3) bounds how long any v1 session can live.

**Step 5 - Window sized by expiry.** Overlap window = max access-token TTL + max refresh-token lifetime + max session absolute timeout, plus margin. That number - not a calendar guess - is when the v1 verifier can be deleted. For 15-minute access + 14-day refresh + 30-day absolute sessions, the window is about six weeks.

**Step 6 - Endgame.** At window end: delete the v1 verifier branch, drop the marker branch, keep the metric (token-format mix) until flat at zero. Invalidate stragglers by force (bump the token-version claim per user, or expire remaining v1 sessions) rather than extending the window silently.

**Rollback notes (B).**

- The issuance flag is the primary rollback: flip it off, v1 tokens issue again, v1 acceptance is still live during the window - zero user impact, one deploy.
- After window end, v1 acceptance is gone; rollback past that point is "force re-login everywhere" (token-version bump / session wipe). That is the honest rollback for a post-window incident: expensive but bounded, and exactly why the window's end date is a decision, not an accident.
- Algorithm-change rollbacks (2.6's HS256 -> RS256 case) carry a key-specific note: the OLD signing key must remain published at the JWKS endpoint for the full overlap (4.5.4), or rollback converts every outstanding v1 token into a 401 storm.
- Monitor during the window: format mix by day (should be a clean monotonic decay), verification failure rate split by cohort (a spike in v2 failures means the new verifier is strict in a way staging did not exercise - clock skew and audience-string mismatches are the classic two), and refresh-conversion rate (stalled refresh conversion means some client never calls refresh - find it before the window ends).

### 10.4 Playbook C - session and cookie changes

Cookie-name and attribute changes are token-format migrations with one extra constraint: the browser holds the old cookie until it expires or is overwritten, and some changes (the `__Host-` prefix, a cookie rename) make the old and new coexist or force a one-time logout.

- **Attribute tightening** (adding Secure, HttpOnly, SameSite): no rename - set the new attributes on the same name; the browser replaces the cookie on the next response. Zero-logout migration, no window needed. Rollback: revert the attributes (note that SameSite=None requires Secure; loosening is the rollback direction).
- **`__Host-` prefix adoption**: this IS a rename (`sid` -> `__Host-sid`). Old-name sessions keep working during the window (the server accepts both), new-name cookies issue from the next login, old-name cookies are deleted server-side via a Set-Cookie with past expiry at the next request. Window = one absolute-session timeout. Rollback: the old name is still accepted - flip issuance back; the one-time cost users may see is a re-login at the far edge of the window.
- **SameSite default changes** (Lax -> Strict for sensitive apps): no rename, but test the flows that legitimately cross-site (SSO redirects, payment-provider returns) - Strict on those cookies breaks third-party callbacks, which is why the allowlisted partners are in the ADR before the flip. Rollback: flip the attribute back.

### 10.5 What makes rollback possible

Across all three playbooks, the same five properties did the work; they are the checklist for any migration plan that claims rollback:

1. **Dual-accept with an explicit marker** - rollback means "old path still works", which is only true if it was never deleted before its date.
2. **Flags on the write path** - issuance (not acceptance) is the flag-gated side, so rollback is one flip with no data surgery.
3. **No destructive writes during the window** - legacy columns and verifiers survive until the metric and the backup horizon agree they are dead.
4. **Cohort metrics** - rollback triggers are observable (failure rate by cohort, conversion stall), not vibes.
5. **A rehearsed runbook** (R-SEC-58) with the two or three flips written down: what to flip, what users see, what the monitoring should show within minutes.

The pattern to avoid is irreversible-then-hope: deleting the legacy verifier before the window ends, re-encrypting without keeping the old key through the backup horizon, or shipping a token format without a version marker. Each converts a routine rollback into an incident.

### 10.6 Migration checklist

- [ ] Every stored format self-describes (parameter string, version byte, marker claim, key id)
- [ ] Inventory taken and committed as fixtures; detector tested per shape
- [ ] Write-side switch is flag-gated; read-side dual-accept has a named end date
- [ ] Overlap window sized by TTLs, not by calendar hope
- [ ] Cohort metric defined, published weekly, with the threshold that ends the window
- [ ] Rollback flips written in the runbook and rehearsed in staging
- [ ] Legacy verifier/columns survive one full backup-rotation cycle past the window
- [ ] Negative tests (9.4) still pass with BOTH verifiers active
- [ ] Post-window: endgame executed (tail resets, verifier deleted, metric flat at zero)

The playbooks above inherit every rule they cite: R-SEC-33 and 1.8 for the hash layer, R-SEC-19 and 2.6 for tokens, R-SEC-17 for session rotation, R-SEC-32 and 4.4 for keys, R-SEC-28 for reset links, R-SEC-56/58 for metrics and runbooks. Migration is where the skill's pieces stop being separate files and become one timeline - plan it like a release, measure it like an incident, and keep the door open behind you.

## 11. Quick reference card

The whole file compressed to the shape a reviewer keeps open in a second window. Every line here is a link back to the section that earns it; nothing in this card is new material, and any conflict between the card and a section resolves in the section's favor.

### 11.1 Parameters at a glance

| Layer | Setting | Floor | Section |
|---|---|---|---|
| Password KDF | Argon2id (m, t, p) | 19 MiB, t=2, p=1 (OWASP minimum) | 1.3 |
| Password KDF | scrypt (N, r, p) | N=2^17, r=8, p=1 | 1.3 |
| Password KDF | bcrypt cost | 10 minimum, 12 comfortable | 1.3 |
| Password KDF | PBKDF2-HMAC-SHA-256 (last resort) | 600,000 iterations | 1.3 |
| Password length cap before hashing | 128 code points | hard cap | 1.5 |
| Login latency budget | KDF time per login | 100-350 ms | 1.3 |
| Session identifier | CSPRNG bits | 128 bits | 6.6 |
| Reset/verification tokens | CSPRNG bits | 128+ bits, single-use, 15-60 min | 6.6, R-SEC-28 |
| OAuth state / PKCE verifier | CSPRNG bits | 128 bits / 32 bytes base64url | 7.3 |
| GCM nonce | length + discipline | 96 bits, random under 2^32 per key, or durable counter | 3.3 |
| GCM auth tag | length | 16 bytes, always verified | 3.4 |
| Access token TTL | JWT exp | 5-15 minutes | 2.8 |
| JWT clock skew | tolerance | 30-60 seconds | 2.5 |
| JWT algorithms | allowlist | exactly one expected value at the verify call | 2.6 |
| Cookie flags | every session cookie | Secure, HttpOnly, SameSite, __Host- prefix | 2.2 |
| Key crypto-period | signing keys | 30-90 days, overlap-published | 4.4 |
| Key crypto-period | KEK / pepper | 1-2 years or on compromise | 4.4 |
| TLS protocol floor | every public endpoint | TLS 1.2 with AEAD + FS; TLS 1.3 preferred | 5.1 |
| HSTS rollout | max-age stages | 300 -> 30 days -> 1 year; preload is a one-way door | 5.4 |
| Cert renewal | automation + monitor | ACME auto-renew; alert at 14 days remaining | 5.3 |

### 11.2 Decisions at a glance

- Passwords are hashed, never encrypted; reversible credential storage is finding material (8.9).
- One KDF policy object in one module; parameters travel inside the hash string; verify uses stored parameters (1.5).
- The client carries proof, the server decides: a token is input, authorization re-runs per request (2.1, R-SEC-23).
- Cookies auto-attach (CSRF exposure, XSS-proof); localStorage does not (XSS-exposed, CSRF-proof); memory-token plus HttpOnly refresh cookie is the working hybrid (2.7).
- Access tokens are short; revocation is layered: expiry, denylist, version claim, refresh rotation with reuse detection (2.8).
- JWT verification allowlists the algorithm, pins issuer/audience/expiry, fetches keys from configuration or the issuer JWKS - never from header pointers (2.5, 2.6).
- Rotate session identifiers at the moment of authentication, in the same response (2.4).
- AEAD by default (AES-256-GCM, ChaCha20-Poly1305 without AES hardware); manual composition, if forced, is encrypt-then-MAC (3.2, 8.6).
- Nonce reuse under a key is the worst event in symmetric practice; pick one of the three disciplines and track the choice (3.3, 8.10).
- Ciphertext is data with a schema: version, key id, IV, body, tag - and AAD binding for context (3.6).
- Production secrets live in a secret manager or KMS; env vars are a transport, never a store; `.env` files never enter a repository (4.2, R-SEC-31).
- Envelope encryption: per-record DEKs, wrapped under a KMS-held KEK; blast radius and deletion reach backups this way (4.3).
- Dual-key reads, single-key writes; the key id travels with the data (4.4).
- One key, one purpose; shared masters derive subkeys with HKDF and domain-separation strings (4.7).
- HSTS rolls out staged, preload decided like a one-way door because it is one (5.4).
- Pin only mobile-to-own-API; pin SPKI with a backup pin and a pinset rollout; browser HPKP is dead (5.5).
- Every security value is born in a CSPRNG call; `Math.random` is banned in those paths by lint, not by memory (6, 9.6).
- OTPs' 20-bit format is carried by throttling; the limiter is part of the crypto design (6.6).
- Implicit and password grants are dead; authorization code + PKCE is the flow for web, SPA, and mobile alike (7.2).
- ID tokens are identity evidence for your client, never API credentials (7.1, 7.7).
- Migration = versioned formats, write-side switch, dual-read window sized by TTLs, cohort metric, rehearsed rollback (10.1).

### 11.3 The review checklist, condensed

One pass over a delivery, in the order a reviewer actually walks it:

1. **Inventory (S3)**: every secret and key mapped to storage tier (4.2); every crypto call in one approved module per function (9.5).
2. **Passwords (S4)**: memory-hard KDF at policy parameters; constant-time verify; dummy-burn for unknown users; length cap; upgrade path wired (1.3-1.8).
3. **Sessions/tokens (S4)**: CSPRNG ids at 128 bits; flags on every cookie; rotation on login and privilege change; invalidation on password/email change; JWT allowlist + iss/aud/exp enforced; storage choice matches the XSS/CSRF posture (2.2-2.8).
4. **Encryption (S3)**: AEAD, nonce discipline named and tracked, tag verified, AAD bound, envelope versioned and keyed (3.2-3.6).
5. **Keys (S3)**: KMS tier for production; envelope pattern for data; rotation windows and kid/JWKS overlap documented; compromise playbook exists (4).
6. **Transport (S5)**: protocol floor, HSTS staged to the right step, cert monitoring, no disabled verification anywhere (5.1-5.7).
7. **Randomness (S4)**: CSPRNG provenance for every token; entropy floors per 6.6; static bans live (9.6).
8. **OAuth (S4)**: code + PKCE with state and nonce; no implicit leftovers; exact redirect URIs; RS-side validation complete; refresh rotation on (7.3-7.8).
9. **Gallery sweep (S1-S4)**: the ten items of section 8 pattern-matched against the diff.
10. **Evidence (S8)**: claim-to-test rows filled per 9.7; migrations show dual-accept windows and rollback flips per 10.

### 11.4 Authoritative sources

The primary documents behind this file's claims, for verification against current editions (the version note at the top of this file applies: none were fetched in this pass):

- RFC 9106 - Argon2 Memory-Hard Function (parameter recommendations).
- RFC 7914 - scrypt; RFC 2898 - PBKDF2.
- NIST SP 800-38D - GCM (nonce uniqueness requirements and the 2^32 random-IV bound); NIST SP 800-38A - block cipher modes; FIPS 197 - AES (the known-answer vector in 9.2); FIPS 180-4 - SHA (the SHA-256 vectors in 9.2); NIST SP 800-108/56C - KDF guidance; NIST ACVP - official test-vector suites.
- RFC 2104 - HMAC; RFC 6151 and RFC 4270 - hash and keystream-reuse hazard background; RFC 8446 - TLS 1.3; RFC 8996 - TLS 1.0/1.1 deprecation; RFC 7469 - HPKP (the pinning scheme this file declares dead); hstspreload.org - preload requirements.
- RFC 6749 - OAuth 2.0; RFC 6750 - bearer tokens; RFC 7636 - PKCE; RFC 8252 - native apps; RFC 9107 - refresh token rotation; RFC 9207 - authorization code injection defense; RFC 9700 - OAuth 2.0 Security Best Current Practice (implicit/ROPC prohibition, PKCE requirements); OpenID Connect Core 1.0 - ID tokens, nonce, at_hash.
- OWASP cheat sheets - Password Storage, Authentication, Session Management, Key Management, Cryptographic Storage; OWASP ASVS sections 2, 3, 6 - the verification-level expression of this file's claims, mapped in [references/owasp-asvs-threat-modeling.md](owasp-asvs-threat-modeling.md).

Where a source and this file disagree on a number, the current edition of the source wins, the ADR records the new number, and the next revision of this file follows.

### 11.5 Worked mini-reviews

Three compressed review walkthroughs - the card applied to real surfaces, in the order the checklist of 11.3 walks. Each shows the findings a reviewer would raise with severities, the rule or section each finding cites, and the evidence to collect. These are patterns to match, not templates to paste.

#### Mini-review A: the login endpoint

**Surface.** A POST /api/login route: takes email and password, returns a session cookie. Dependencies: users table, rate limiter, audit log.

**Findings as the review raises them:**

| # | Finding | Severity | Cites |
|---|---|---|---|
| A1 | Password verified with SHA-256 hex compare | BLOCK | 1.6 BAD 1, R-SEC-33 |
| A2 | Nonexistent user returns 120 ms faster than existing user | WARN | 1.7 dummy-burn, R-SEC-15 |
| A3 | Session id: 8-char alphanumeric, generated at server start in a module-level variable | BLOCK | 6.5 BAD 1, 8.7, R-SEC-21 |
| A4 | Cookie: Secure only, no HttpOnly, no SameSite, Domain set for parent zone | BLOCK | 2.2, R-SEC-18 |
| A5 | Login marks the pre-auth session authenticated in place | BLOCK | 2.4 fixation, R-SEC-17 |
| A6 | No rate limit; KDF is bcrypt cost 5 "for test speed" (in prod config) | BLOCK | R-SEC-16, 1.6 BAD 2 |
| A7 | Failed-login log line includes the submitted password | BLOCK | R-SEC-56, law 9 |
| A8 | Password length unchecked; endpoint accepts 2 MB bodies | WARN | 1.5 cap, R-SEC-59 |

**The fix set, in priority order:** A1/A6 together - adopt the 1.5 module with policy parameters, cost from the ADR, legacy hashes migrating per 10.2 (most users are new; inventory is small). A3/A4/A5 - the 2.2 cookie shape with `__Host-` prefix and the 2.4 regenerate-on-login flow. A2 - dummy verify against a fixed hash. A7 - the log carries the event, never the credential. A8 - length cap plus body limit at the edge.

**Evidence to collect:** KAT for the KDF path (9.2), the fixture tests per hash format present in the table (9.2), rate-limiter counters visible in a staging test, a regression test asserting identical timing-shape and identical message for unknown-user and bad-password (documented as design evidence plus response-shape test), and the cookie header asserted in an e2e test.

#### Mini-review B: encrypting a PII column at rest

**Surface.** A healthcare-adjacent S3 goal: an `identity_number` column must be encrypted at rest, searchable by exact match for support lookup.

**Findings:**

| # | Finding | Severity | Cites |
|---|---|---|---|
| B1 | AES-256-CBC, IV = first 16 bytes of `md5(identity_number)` | BLOCK | 8.2 static IV, 8.5 derived-from-value, 3.3 |
| B2 | No MAC; ciphertext tampering undetectable | BLOCK | 8.6, 3.1 |
| B3 | Key read from `process.env.IDENTITY_KEY` with a committed default | BLOCK | 8.10, 4.2, R-SEC-31 |
| B4 | Plaintext value also logged by the support-search endpoint's request logger | BLOCK | case 10 sibling, R-SEC-53 |
| B5 | Exact-match search implemented by decrypting every row and comparing in the app | WARN | performance/design - no crypto defect, but it decrypts at scan scale |

**The fix set:** move to the 3.4 envelope - AES-256-GCM, random nonce (row counts are far under the 2^32 cap, tracked in the key register per 3.3.2), AAD binding row type and tenant, key from KMS with envelope wrapping if the column spans tenants (4.3). B5's honest answer: store a second column `identity_number_idx = HMAC-SHA-256(indexKey, normalized_value)` for the exact-match lookup (a deterministic keyed digest - the equality-leakage class 8.2's residual names), and never decrypt for search. B4 - the logger drops the field by schema allowlist, not by hoping.

**Evidence to collect:** P1-P3 property tests over the envelope (9.3), the nonce-cap ledger assertion (P4), KMS unwrap audit shows only the support path calls it, and the search endpoint's test proving it reads only the index column.

#### Mini-review C: a new IdP integration

**Surface.** "Sign in with <vendor>" added to a Next.js app; backend exchange via a route handler; tokens used to call the vendor's API on the user's behalf.

**Findings:**

| # | Finding | Severity | Cites |
|---|---|---|---|
| C1 | `state` generated, stored in localStorage, never compared at callback | BLOCK | 7.3 step 4, login CSRF |
| C2 | No PKCE; vendor flow configured for `plain` | BLOCK | 7.3 step 5, RFC 7636 discipline |
| C3 | ID token forwarded as `Authorization: Bearer` to the vendor's resource API | BLOCK | 7.7.6 |
| C4 | redirect_uri registered as `https://app.example.com/auth/*` | BLOCK | 7.8 wildcards, case 08 |
| C5 | Access token in localStorage; refresh token also in localStorage "for convenience" | BLOCK | 2.7, case 10 class |
| C6 | `scope: openid profile email admin` - the last one "in case we need it" | WARN | 7.8 scope minimalism |

**The fix set:** state and verifier minted per 7.3, stored in the pre-login HttpOnly cookie, compared and burned at callback; PKCE S256; vendor API called with the ACCESS token from the token endpoint (the ID token stays a client-side identity artifact); redirect registered exact-path; tokens in memory with refresh via the 2.7 hybrid; scopes re-requested to the minimum with the ADR noting which feature needs which scope.

**Evidence to collect:** the N9 flow negatives (9.4) wired against the callback handler, a fixture token set from the vendor's documentation for ID-token validation (9.2 discipline applied to their format), and a redirect-resolution test enumerating the allowlist.

#### What the three walks have in common

The findings cluster exactly where the card says they will: generation (A3, C2), transport/storage (A4, C5), verification (A1, C1, C3), and boundary discipline (A5, B4, C4). None of them were exotic; every fix cites a section of this file and a rule of the catalog. That is the intended division of labor - the catalog carries the verdicts, this file carries the reasoning, and the mini-reviews show the join.

### 11.6 Registers and paper trails

Four living documents keep this file honest between reviews; each is small, each has an owner, and each is cited by an S8 report rather than rediscovered by one:

- **The KDF policy ADR** (1.3): algorithm, parameters, latency measured on production-class hardware, the date, and the annual re-evaluation entry. When hardware improves, this document changes first and the code follows.
- **The key inventory register** (4.1, R-SEC-04): every key and secret class - purpose, storage tier, crypto-period, rotation owner, compromise-runbook link, and for GCM keys the nonce discipline and cap tracking. The register is the document a reviewer reads to check 4.2's tiers in minutes.
- **The token format registry** (10.1): every token the system issues - format, version marker, TTLs, verification rules, revocation mechanism. Migration windows reference it; the 10.3 dual-acceptance window is a row in it, with the end date written down before the window opens.
- **The migration log** (10.5): one row per completed migration - what moved, the metric curve's endpoint, when the legacy path was deleted, what the rollback would have been. The log is how the next engineer knows the system's history is deliberate rather than accidental.

Each register earns its keep the same way the registers in the rest of the skill do: a finding's fix is one link away, and an audit's question is one lookup away. A paper trail that lives in someone's head is a register that fails exactly when it is needed.

### 11.7 Re-tune playbook: when parameters drift

Parameters age faster than algorithms. The Argon2id policy written in 2023 is under-powered on 2026 hardware for the same latency budget, and the honest response is a scheduled re-tune, not an emergency migration. This is the fourth playbook - smaller than A and B, and almost entirely invisible to users when done right.

**Why it is invisible.** Argon2, bcrypt, and scrypt encode their parameters inside the stored hash string, and verification uses the stored parameters (1.3, 1.5). Raising the policy therefore breaks nothing: old hashes keep verifying at their old cost, and `needsRehash` upgrades each account at its next login. There is no dual-read window in the section 10 sense, because the format did not change - only the cost curve did.

**The sequence:**

1. **Measure, do not estimate.** Run the current POLICY on production-class hardware, under the production container limits (a sidecar with 256 MiB cannot honor a 46 MiB memory cost safely). Record measured latency and memory.
2. **Pick the new policy against the same latency band** (100-350 ms, 1.3), favoring memory per the reasoning there. Two notes: memory limits and thread pools must be checked before the numbers are chosen, and the rehash-upgrade path doubles the cost for the one request that upgrades (verify old + hash new).
3. **Guard the upgrade spike.** The double-cost upgrade request is rare (once per account) but a mass-login event - a marketing send, a Monday morning - can pile them up. Cap concurrent upgrade writes, or stagger: upgrade at next login, but throttle upgrades per minute at the application layer so the worst case is a slightly slower login, not a worker pool exhausted by hash math.
4. **Ship the POLICY change behind the normal release process.** The metric that matters: share of stored hashes whose encoded parameters match the current policy - the same cohort-shape as playbook A's metric, and reported the same way until it flattens at the new policy.
5. **Update the KDF ADR** (11.6): new parameters, measured latency, date, and the re-tune's trigger for next year.

**Rollback notes.** Reverting the POLICY object restores only the cost of NEW hashes; every hash already written under the higher policy still verifies correctly at its own encoded cost. That is the whole rollback: one config revert, no data migration, no user impact. The one direction with friction is downward - lowering parameters to rescue a constrained environment is legitimate (smaller memory cost, longer time cost can preserve work at fixed memory), but the trade-off belongs in the ADR, not in a panic deploy.

The same re-tune logic applies to the machine classes around it: TLS suites on a schedule (5.1-5.2), signing-key crypto-periods (4.4), and the token TTLs review that follows every incident involving token lifetime. The calendar (R-SEC-60) is the control; the playbook above is the runbook for its most frequent entry.

### 11.8 Symptom index: smells to sections

Review smells that have come up repeatedly, with the deep-dive each one leads to. The smell is what the reviewer sees; the section is what explains and fixes it.

| Smell in review | Likely underlying cause | Go to |
|---|---|---|
| "The hash column is just hex, 32 or 40 chars" | Fast digest stored as a password verifier | 1.1, 1.6, 10.2 |
| "We bump a cost variable in config at deploy time" | Parameters outside the hash string; verification uses config | 1.3, 1.5 |
| "Login is slow but only for some users" | Old-policy hashes upgrading on login (or the KDF DoS in reverse) | 1.5, 11.7 |
| "The token is long, it must be secure" | Base64 of low-entropy or predictable source | 6.5, 6.6 |
| "We store the token client-side so XSS is a non-issue for CSRF" | Trade-off read backwards | 2.7 |
| "Verify call takes the key and trusts the header" | Algorithm confusion exposure | 2.6, 9.4 |
| "IV is generated from the record id / tenant id" | Nonce reuse under one key | 3.3, 8.2 |
| "Decrypt failures are caught and we return the partial result" | Fail-open verification | 3.5 BAD 2, 8.6 |
| "The key is in the .env, but the .env is only in the private repo" | Storage tier misplaced | 4.2, 8.10 |
| "Rotation means re-encrypting everything this weekend" | Missing key ids and dual-read design | 3.6, 4.4, 10.1 |
| "Pinning is on for the web app too" | Dead scheme plus rotation outage risk | 5.5 |
| "It passes on my machine - the cert works in the browser" | Chain or SAN gap on non-browser clients | 5.3, 5.6 |
| "The state parameter is optional, we are the only client" | Login CSRF door left open | 7.3, 7.4 |
| "We use the ID token for the API, it is also a JWT" | Audience/flow confusion | 7.7 |
| "We will migrate the hashes after the rewrite" | Migration deferred past the breach clock | 1.8, 10.2 |
| "Rollback? We would restore from backup" | No dual-accept, no flags - migration was a one-way door | 10.1, 10.5 |

A smell not on this list still resolves the same way: name the security property being claimed, find the section that owns it, and apply its verification method. If no section owns it, the finding is a design conversation, not a checklist item - and probably the seed of the next revision of this file.

### 11.9 How this file pairs with the skill

The division of labor across the skill, so citations land in the right file:

- [rules/security-rule-catalog.md](../rules/security-rule-catalog.md) - the verdicts: sixty checkable rules with severities, verification methods, and snippets. Review findings cite rule IDs first.
- [laws/security-laws.md](../laws/security-laws.md) - the reasoning: why the rules exist, stated as invariants. Arguments about context and exceptions start there.
- [examples/vulnerability-case-library.md](../examples/vulnerability-case-library.md) - the exploitation end-to-end: twelve classes with BAD/GOOD code, preconditions, and residual risk. Case 12 is the authentication failure this file's 2.6 defuses at the parameter level.
- [references/owasp-asvs-threat-modeling.md](owasp-asvs-threat-modeling.md) - the frameworks: gate-to-Top-10 mapping, ASVS levels, STRIDE walkthroughs. Client deliverables cite frameworks through it.
- [checklists/](../checklists/) - the gate runs and operational controls: what to run, in what order, at what cadence.
- This file - the parameters, formats, flows, and migrations: why the numbers are what they are, what the flow looks like step by step, and how to move the deployed system from here to there with the door open behind it.

When a review needs one sentence, cite the rule. When an engineer needs the design conversation, send them here. When a migration needs a plan, start at 10.1 and keep the registers of 11.6 updated - that combination is the difference between a change and a change management exercise.

### 11.10 Scope boundaries

What this file deliberately does not cover, so citations do not wander:

- **Injection and XSS mechanics** - the case library and rules group 4 own output encoding, SQLi, and template safety; this file touches them only where crypto meets them (logged credentials, tokens in URLs).
- **Mobile hardening beyond flows** - native keychain/keystore storage, obfuscation, tamper detection, and anti-reverse-engineering live in [references/application-security-and-anti-re.md](application-security-and-anti-re.md); section 7.5 covers only the OAuth flow-level rules for native apps.
- **Operational controls** - backup hygiene, monitoring SLOs, and the production checklist items behind R-SEC-55 to R-SEC-60 live in the checklists; this file provides the mechanisms (envelope deletion, rotation windows) those controls operate.
- **Asymmetric crypto beyond token signatures** - bespoke P2P encryption, document-signing compliance, and smartcard integrations are specialist reviews; this file's scope stops at JWKS verification and the signature classes the flows above require.
- **Post-quantum migration** - a monitoring item, not a playbook yet. The envelope version byte (3.6) and the token version marker (10.1) are the hooks that will turn it into one when the ecosystem settles.
- **Threat modeling method** - STRIDE walkthroughs and the worked password-reset model live in [references/owasp-asvs-threat-modeling.md](owasp-asvs-threat-modeling.md) and [references/threat-model.md](threat-model.md).

And one adversarial limit stated plainly, matching the case library's convention: every exploit shape in this file is the canonical proof form a defender needs for regression tests - bit flips, replayed codes, confusion tokens - with no tooling beyond what a CI test needs.

---

A closing note on how this file should age. Cryptography files rot in one of two ways: the numbers drift while the prose stays, or the prose stays useful while nobody re-runs the proofs. The version note at the top, the verification methods in section 9, and the calendars in 11.7 are the three counterweights. Re-verify the numbers against current editions when this file is cited in a deliverable; re-run the KATs and negative suites whenever a crypto dependency moves; re-tune the parameters on the calendar, not after an incident. A depth reference that survives its own dates is worth the shelf space - this file is written to be maintained, and the maintenance is a checklist, not a research project.
