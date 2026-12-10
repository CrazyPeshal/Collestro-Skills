# Volume 5 - Application security and anti-reverse engineering

<a id="volume-5-application-security-and-anti-reverse-engineering"></a>

This volume contains six defense layers and twenty-seven security controls. The layers protect the product at different points: the backend, the build, the runtime, the analysis pipeline, the network, and the brand. The controls are the concrete practices that make those layers real.

Security is a product property, not a compliance checklist. The layers are designed to work together: backend isolation removes the highest-value target, obfuscation raises analysis cost, anti-tamper detects modification, anti-LLM hardening degrades automated reconstruction, network protection prevents interception, and legal protection preserves the brand.

| Layer | Protects | Primary defense |
| --- | --- | --- |
| Layer 1 | Core business logic, algorithms, secret API keys | Keep sensitive logic on secure server APIs |
| Layer 2 | Class names, function names, code readability | R8/ProGuard, Flutter --obfuscate, symbol stripping |
| Layer 3 | APK repackaging, app cloning, Frida hooking | SHA-256 certificate check, Play Integrity API, freeRASP |
| Layer 4 | AI-assisted decompilation with Claude, Ghidra-MCP, JADX-AI | Semantic stripping, opaque predicates, decoy functions |
| Layer 5 | API endpoints, media files, tokens, game assets | SSL pinning, HMAC request signing, AES asset encryption |
| Layer 6 | App name, logo, original UI and illustrations | Trademark registration, copyright archive, DMCA |

## SEC-L1 - Backend Architecture & Secret Isolation

<a id="sec-l1"></a>

| Field | Value |
| --- | --- |
| ID | SEC-L1 |
| Layer | Layer 1 |
| Protects | Core business logic, algorithms, secret API keys |
| Primary defense | Keep sensitive logic on secure server APIs |
| Order | 1 of 6 |

> **Layer purpose**
>
> This layer protects Core business logic, algorithms, secret API keys. The primary defense is: Keep sensitive logic on secure server APIs.

### SEC-L1.1 Why this layer matters

<a id="sec-l1-1-why-this-layer-matters"></a>

Any code running on a user's device can be examined with a debugger, runtime hooking, or a memory dump. If proprietary logic lives only in the client, a copycat can decompile the entire application and reproduce it. Moving that logic to a server changes the economics of theft: the client becomes a display layer, and every valuable action requires a server-side decision.

Defense in depth is the operating principle. A single control can be bypassed, but six layers must be defeated in sequence, and each layer raises the cost and the likelihood of detection. No layer is sufficient alone, and the weakest layer defines the practical security of the product.

### SEC-L1.2 Controls

<a id="sec-l1-2-controls"></a>

| Control | How to implement it |
| --- | --- |
| Move secrets to the server | Remove every private API key, signing secret, payment credential, and service token from the client bundle. Store them in a secret manager and inject them only into server runtime. |
| Treat the client as a display layer | Restrict the client to rendering UI, handling animation, and displaying data returned by authenticated APIs. Do not implement pricing, reward, entitlement, or validation logic in the client. |
| Require server-side authorization | Every sensitive endpoint must verify identity, tenant membership, and permission on the server. Client-side route guards are a convenience, not a control. |
| Use short-lived user tokens | Issue narrowly scoped, short-lived session or access tokens instead of embedding long-lived service credentials in the application. |
| Centralize sensitive operations | Payment verification, subscription validation, reward calculation, and licence checks should live behind a small number of well-audited services. |

### SEC-L1.3 Reference implementation

<a id="sec-l1-3-reference-implementation"></a>

```ts
// Client: sends an intent, never a price
await api.post('/orders', { sku: 'PRO_MONTHLY' });

// Server: computes price, verifies entitlement, and records payment
app.post('/orders', requireAuth, async (req, res) => {
  const price = await pricing.for(req.user.tenantId, req.body.sku);
  const payment = await payments.charge(req.user.id, price);
  await entitlements.activate(req.user.id, req.body.sku);
  res.json({ orderId: payment.id });
});
```

### SEC-L1.4 Threat model

<a id="sec-l1-4-threat-model"></a>

| Threat | Attack vector | Mitigation |
| --- | --- | --- |
| Hardcoded API key in the bundle | Attacker downloads the JavaScript or APK and extracts the key | Move the key to the server and rotate it immediately |
| Client-side price calculation | Attacker modifies the request or the code to pay less | Compute prices and verify payment server-side |
| Admin flag in local storage | Attacker flips the flag to unlock admin UI | Enforce authorization on every server request |
| Embedded service-role credential | Attacker gains full database access | Never ship service credentials; use per-user tokens |

### SEC-L1.5 AI-assisted reverse engineering

<a id="sec-l1-5-ai-assisted-reverse-engineering"></a>

AI-assisted reverse engineering starts by scanning for identifiers, endpoints, and embedded strings. Removing secrets and descriptive names removes the highest-value targets before any tool is involved. The best anti-LLM defense is architectural: if the logic is not in the binary, there is nothing to reconstruct.

AI-assisted reverse engineering changes the economics of attack. Tasks that once required a specialist can now be automated, which means defenses must assume a capable, tool-assisted adversary. The response is not a single clever trick but layered friction: remove high-value targets, raise analysis cost, detect tampering, and keep the most valuable logic on the server where it cannot be extracted.

### SEC-L1.6 Legal and compliance notes

<a id="sec-l1-6-legal-and-compliance-notes"></a>

Contractual confidentiality and trade-secret protections support, but do not replace, technical isolation. Treat server-side logic as a trade secret and restrict access to it.

### SEC-L1.7 Metrics

<a id="sec-l1-7-metrics"></a>

- Percentage of sensitive operations with server-side authorization
- Number of secrets detected in client bundles
- Mean time to rotate a leaked credential

### SEC-L1.8 Rollout

<a id="sec-l1-8-rollout"></a>

Start with an inventory of every client-side secret and pricing decision. Migrate the highest-risk items first, then remove the client code paths entirely.

### SEC-L1.9 Related controls

<a id="sec-l1-9-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| SEC-L2 | Security layer | Build Obfuscation & Symbol Stripping |
| SEC-L5 | Security layer | API Traffic Lock (SSL Pinning) & Asset Encryption |
| PR-062 | Production control | Least Privilege |
| PR-048 | Production control | Input Validation |

### SEC-L1.10 Layer review checklist

<a id="sec-l1-10-layer-review-checklist"></a>

- [ ] The control is implemented in production, not only in a lab build.
- [ ] A red-team test has attempted to bypass it.
- [ ] The control does not break legitimate accessibility or enterprise tooling.
- [ ] Monitoring detects tampering and reports it to a runbook.
- [ ] Documentation explains the threat model and the residual risk.

## SEC-L2 - Build Obfuscation & Symbol Stripping

<a id="sec-l2"></a>

| Field | Value |
| --- | --- |
| ID | SEC-L2 |
| Layer | Layer 2 |
| Protects | Class names, function names, code readability |
| Primary defense | R8/ProGuard, Flutter --obfuscate, symbol stripping |
| Order | 2 of 6 |

> **Layer purpose**
>
> This layer protects Class names, function names, code readability. The primary defense is: R8/ProGuard, Flutter --obfuscate, symbol stripping.

### SEC-L2.1 Why this layer matters

<a id="sec-l2-1-why-this-layer-matters"></a>

Without obfuscation, anyone can open a binary in a beginner decompiler and read the folder structure, function names, and business logic. Obfuscation does not make reverse engineering impossible; it makes static analysis tedious, confusing, and expensive, which raises the cost of copying above the value of the copy for many attackers.

Defense in depth is the operating principle. A single control can be bypassed, but six layers must be defeated in sequence, and each layer raises the cost and the likelihood of detection. No layer is sufficient alone, and the weakest layer defines the practical security of the product.

### SEC-L2.2 Controls

<a id="sec-l2-2-controls"></a>

| Control | How to implement it |
| --- | --- |
| Ship an Android App Bundle | Upload an .aab rather than a raw .apk and enable Play App Signing so Google manages the signing key and generates optimized, device-specific artifacts. |
| Enable R8 or ProGuard | Set minifyEnabled true and shrinkResources true to remove unused code and rename classes and methods to short symbols. |
| Obfuscate Flutter builds | Build with flutter build appbundle --obfuscate --split-debug-info=./debug-info and store the symbols securely for crash symbolication. |
| Minify and mangle web bundles | Apply production minification, mangling, and control-flow obfuscation. Never publish source maps to a public server. |
| Strip logs and debug strings | Remove console.log, Log.d, verbose errors, and internal URLs from release builds. |

### SEC-L2.3 Reference implementation

<a id="sec-l2-3-reference-implementation"></a>

```gradle
android {
  buildTypes {
    release {
      minifyEnabled true
      shrinkResources true
      proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'), 'proguard-rules.pro'
    }
  }
}
```

### SEC-L2.4 Threat model

<a id="sec-l2-4-threat-model"></a>

| Threat | Attack vector | Mitigation |
| --- | --- | --- |
| Readable business logic in an APK | JADX or apktool decompilation | Enable R8 and test the release build with a decompiler |
| Exposed source maps | Attacker downloads .map files from the web server | Delete source maps from public hosting and upload them only to the error tracker |
| Descriptive function names | Attacker searches for unlockPremium or validateLicense | Rename through obfuscation and remove semantic hints |
| Debug logging in production | Attacker reads logs or discovers endpoints | Strip logs in release builds |

### SEC-L2.5 AI-assisted reverse engineering

<a id="sec-l2-5-ai-assisted-reverse-engineering"></a>

LLM-assisted decompilation depends on semantic clues. Obfuscation removes names and structure that make generated summaries accurate. Combine it with semantic stripping and decoy logic so the reconstructed architecture is plausible but wrong.

AI-assisted reverse engineering changes the economics of attack. Tasks that once required a specialist can now be automated, which means defenses must assume a capable, tool-assisted adversary. The response is not a single clever trick but layered friction: remove high-value targets, raise analysis cost, detect tampering, and keep the most valuable logic on the server where it cannot be extracted.

### SEC-L2.6 Legal and compliance notes

<a id="sec-l2-6-legal-and-compliance-notes"></a>

Obfuscation does not create legal protection by itself, but it supports trade-secret claims by demonstrating reasonable measures to maintain secrecy.

### SEC-L2.7 Metrics

<a id="sec-l2-7-metrics"></a>

- Release build contains no readable secrets
- Symbol stripping verified by decompilation
- Source maps absent from public hosting

### SEC-L2.8 Rollout

<a id="sec-l2-8-rollout"></a>

Enable on the Android and web release pipelines first, verify with a decompiler, then extend to iOS and Flutter.

### SEC-L2.9 Related controls

<a id="sec-l2-9-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| SEC-L1 | Security layer | Backend Architecture & Secret Isolation |
| SEC-L4 | Security layer | Anti-LLM Reverse Engineering Defense |
| PR-033 | Production control | Bundle Size |
| PR-034 | Production control | Error Tracking |

### SEC-L2.10 Layer review checklist

<a id="sec-l2-10-layer-review-checklist"></a>

- [ ] The control is implemented in production, not only in a lab build.
- [ ] A red-team test has attempted to bypass it.
- [ ] The control does not break legitimate accessibility or enterprise tooling.
- [ ] Monitoring detects tampering and reports it to a runbook.
- [ ] Documentation explains the threat model and the residual risk.

## SEC-L3 - Anti-Cloning, Signature Lock & RASP

<a id="sec-l3"></a>

| Field | Value |
| --- | --- |
| ID | SEC-L3 |
| Layer | Layer 3 |
| Protects | APK repackaging, app cloning, Frida hooking |
| Primary defense | SHA-256 certificate check, Play Integrity API, freeRASP |
| Order | 3 of 6 |

> **Layer purpose**
>
> This layer protects APK repackaging, app cloning, Frida hooking. The primary defense is: SHA-256 certificate check, Play Integrity API, freeRASP.

### SEC-L3.1 Why this layer matters

<a id="sec-l3-1-why-this-layer-matters"></a>

The most common mobile app theft is APK repackaging: a copycat decompiles the app, replaces the advertising or payment identifier, and re-uploads the clone. Modifying the APK breaks the original cryptographic signature, so runtime certificate verification causes cloned apps to fail at launch.

Defense in depth is the operating principle. A single control can be bypassed, but six layers must be defeated in sequence, and each layer raises the cost and the likelihood of detection. No layer is sufficient alone, and the weakest layer defines the practical security of the product.

### SEC-L3.2 Controls

<a id="sec-l3-2-controls"></a>

| Control | How to implement it |
| --- | --- |
| Verify the runtime signing certificate | Compute the SHA-256 hash of the current signing certificate at startup and compare it with the official release hash. Store the expected hash obfuscated and split rather than as a plain string. |
| Verify the installer source | Check the installer package name, such as com.android.vending, to detect sideloading and unofficial stores. |
| Integrate Play Integrity and RASP | Use the Play Integrity API and a RASP SDK to detect rooted devices, emulators, debuggers, and dynamic instrumentation tools such as Frida or Xposed. |
| Fail gracefully without leaking | If a check fails, block core API calls and end the session without showing a specific error that helps the attacker locate the control. |
| Rotate detection logic | Change detection heuristics across releases so automated bypass tooling cannot be written once and reused forever. |

### SEC-L3.3 Reference implementation

<a id="sec-l3-3-reference-implementation"></a>

```kotlin
val expected = listOf("a1b2", "c3d4", "e5f6") // split, obfuscated
val actual = signatureHash(packageManager, packageName).chunked(4)
if (actual != expected) {
    telemetry.severe("integrity_failed")
    finishAndRemoveTask()
}
```

### SEC-L3.4 Threat model

<a id="sec-l3-4-threat-model"></a>

| Threat | Attack vector | Mitigation |
| --- | --- | --- |
| Repackaged clone with a different ad ID | Attacker decompiles and re-signs the APK | Runtime signature verification fails on the clone |
| Hooked payment verification | Frida hooks the validation function to always return true | Server-side verification and RASP detection |
| Rooted device with hidden APIs | Attacker bypasses platform restrictions | Play Integrity and root detection |
| Emulator farm | Attacker automates account creation | Emulator detection and server-side rate limits |

### SEC-L3.5 AI-assisted reverse engineering

<a id="sec-l3-5-ai-assisted-reverse-engineering"></a>

AI-generated repackaging scripts look for the integrity check and patch it. Splitting the expected hash, moving the comparison into native code, and mixing real and decoy checks raise the cost of automated patching.

AI-assisted reverse engineering changes the economics of attack. Tasks that once required a specialist can now be automated, which means defenses must assume a capable, tool-assisted adversary. The response is not a single clever trick but layered friction: remove high-value targets, raise analysis cost, detect tampering, and keep the most valuable logic on the server where it cannot be extracted.

### SEC-L3.6 Legal and compliance notes

<a id="sec-l3-6-legal-and-compliance-notes"></a>

Anti-tamper measures should be proportionate and disclosed in the terms where required by platform policy. Do not use them to disable legitimate accessibility tools or device configurations.

### SEC-L3.7 Metrics

<a id="sec-l3-7-metrics"></a>

- Cloned app launches blocked
- Root and hook detections per release
- False-positive rate on legitimate devices

### SEC-L3.8 Rollout

<a id="sec-l3-8-rollout"></a>

Deploy signature verification first, then installer checks, then RASP. Monitor false positives carefully before blocking sessions.

### SEC-L3.9 Related controls

<a id="sec-l3-9-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| SEC-L1 | Security layer | Backend Architecture & Secret Isolation |
| SEC-L2 | Security layer | Build Obfuscation & Symbol Stripping |
| PR-058 | Production control | 2FA |
| PR-059 | Production control | Webhook Signatures |

### SEC-L3.10 Layer review checklist

<a id="sec-l3-10-layer-review-checklist"></a>

- [ ] The control is implemented in production, not only in a lab build.
- [ ] A red-team test has attempted to bypass it.
- [ ] The control does not break legitimate accessibility or enterprise tooling.
- [ ] Monitoring detects tampering and reports it to a runbook.
- [ ] Documentation explains the threat model and the residual risk.

## SEC-L4 - Anti-LLM Reverse Engineering Defense

<a id="sec-l4"></a>

| Field | Value |
| --- | --- |
| ID | SEC-L4 |
| Layer | Layer 4 |
| Protects | AI-assisted decompilation with Claude, Ghidra-MCP, JADX-AI |
| Primary defense | Semantic stripping, opaque predicates, decoy functions |
| Order | 4 of 6 |

> **Layer purpose**
>
> This layer protects AI-assisted decompilation with Claude, Ghidra-MCP, JADX-AI. The primary defense is: Semantic stripping, opaque predicates, decoy functions.

### SEC-L4.1 Why this layer matters

<a id="sec-l4-1-why-this-layer-matters"></a>

Modern reverse engineers feed decompiled source directly into language models to reconstruct architecture in seconds. LLMs rely on semantic clues, recognizable identifiers, and linear control flow. Introducing dead branches, opaque predicates, and decoy logic produces plausible but incorrect reconstructions.

Defense in depth is the operating principle. A single control can be bypassed, but six layers must be defeated in sequence, and each layer raises the cost and the likelihood of detection. No layer is sufficient alone, and the weakest layer defines the practical security of the product.

### SEC-L4.2 Controls

<a id="sec-l4-2-controls"></a>

| Control | How to implement it |
| --- | --- |
| Strip semantic traces | Remove internal comments, descriptive identifiers, debug strings, and human-readable error messages from release binaries. |
| Add opaque predicates | Introduce mathematical conditions that always evaluate to true or false but look complex in static analysis. |
| Introduce decoy functions | Add realistic-looking functions that mimic business logic but never execute in the main path. |
| Apply control-flow indirection | Split key validation across indirection layers so static analyzers cannot summarize intent. |
| Layer on top of obfuscation | Use this as an additional trap on top of symbol stripping, never as a standalone defense. |

### SEC-L4.3 Reference implementation

<a id="sec-l4-3-reference-implementation"></a>

```ts
// Opaque predicate: always true, expensive to reason about statically
const opaque = (x: number) => ((x * x + 7) % 2 === 1) || x > 0;

function validate(input: string) {
  if (!opaque(input.length)) return false; // dead branch
  return input.length > 8 && checksum(input) === EXPECTED;
}
```

### SEC-L4.4 Threat model

<a id="sec-l4-4-threat-model"></a>

| Threat | Attack vector | Mitigation |
| --- | --- | --- |
| LLM summarizes the architecture correctly | Decompiled code is readable and well named | Semantic stripping and obfuscation |
| Decompiler reconstructs license logic | Linear control flow is easy to follow | Control-flow indirection and opaque predicates |
| Attacker copies feature behavior | Decoy functions look more important than the real ones | Decoys and layered validation |

### SEC-L4.5 AI-assisted reverse engineering

<a id="sec-l4-5-ai-assisted-reverse-engineering"></a>

This layer is explicitly adversarial to AI tooling. Its value is economic rather than absolute: it raises the cost of an accurate reconstruction. Pair it with server-side isolation so that even a successful reconstruction does not reveal proprietary logic.

AI-assisted reverse engineering changes the economics of attack. Tasks that once required a specialist can now be automated, which means defenses must assume a capable, tool-assisted adversary. The response is not a single clever trick but layered friction: remove high-value targets, raise analysis cost, detect tampering, and keep the most valuable logic on the server where it cannot be extracted.

### SEC-L4.6 Legal and compliance notes

<a id="sec-l4-6-legal-and-compliance-notes"></a>

Decoy logic must not mislead users or regulators. Keep decoys out of user-facing paths and document their purpose internally.

### SEC-L4.7 Metrics

<a id="sec-l4-7-metrics"></a>

- Accuracy of external AI reconstruction in red-team tests
- Number of semantic hints found in release builds
- Static-analysis time to locate critical functions

### SEC-L4.8 Rollout

<a id="sec-l4-8-rollout"></a>

Apply to the most valuable modules first. Test performance and correctness after every transformation.

### SEC-L4.9 Related controls

<a id="sec-l4-9-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| SEC-L2 | Security layer | Build Obfuscation & Symbol Stripping |
| SEC-L1 | Security layer | Backend Architecture & Secret Isolation |
| PR-034 | Production control | Error Tracking |

### SEC-L4.10 Layer review checklist

<a id="sec-l4-10-layer-review-checklist"></a>

- [ ] The control is implemented in production, not only in a lab build.
- [ ] A red-team test has attempted to bypass it.
- [ ] The control does not break legitimate accessibility or enterprise tooling.
- [ ] Monitoring detects tampering and reports it to a runbook.
- [ ] Documentation explains the threat model and the residual risk.

## SEC-L5 - API Traffic Lock (SSL Pinning) & Asset Encryption

<a id="sec-l5"></a>

| Field | Value |
| --- | --- |
| ID | SEC-L5 |
| Layer | Layer 5 |
| Protects | API endpoints, media files, tokens, game assets |
| Primary defense | SSL pinning, HMAC request signing, AES asset encryption |
| Order | 5 of 6 |

> **Layer purpose**
>
> This layer protects API endpoints, media files, tokens, game assets. The primary defense is: SSL pinning, HMAC request signing, AES asset encryption.

### SEC-L5.1 Why this layer matters

<a id="sec-l5-1-why-this-layer-matters"></a>

When attackers cannot read obfuscated code, they intercept network traffic with a proxy or unzip the package to steal graphics, audio, and level designs. Pinning prevents inspection of API traffic, and encryption protects bundled assets from casual extraction.

Defense in depth is the operating principle. A single control can be bypassed, but six layers must be defeated in sequence, and each layer raises the cost and the likelihood of detection. No layer is sufficient alone, and the weakest layer defines the practical security of the product.

### SEC-L5.2 Controls

<a id="sec-l5-2-controls"></a>

| Control | How to implement it |
| --- | --- |
| Pin certificates or public keys | Pin the backend public-key hash in the client so proxy tools cannot inspect traffic. Include a backup pin so certificate rotation does not brick the app. |
| Sign requests with HMAC | Send a timestamped HMAC signature with every API request to prevent unauthorized clients from copying endpoints. |
| Store tokens securely | Use Android Keystore or iOS Keychain instead of SharedPreferences or UserDefaults. |
| Encrypt bundled assets | Encrypt game art, 3D models, audio, and configuration JSON with AES before bundling and decrypt at runtime. |
| Rotate keys safely | Version encryption keys and support a rotation window so old app versions continue to work during migration. |

### SEC-L5.3 Reference implementation

<a id="sec-l5-3-reference-implementation"></a>

```ts
const pin = ['sha256/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=']; // primary
const backupPin = ['sha256/BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB=']; // rotation

const client = axios.create({
  httpsAgent: new https.Agent({
    checkServerIdentity: (_, cert) => {
      const hash = 'sha256/' + sha256(cert.pubkey.export({ type: 'spki', format: 'der' })).toString('base64');
      return pin.includes(hash) || backupPin.includes(hash);
    },
  }),
});
```

### SEC-L5.4 Threat model

<a id="sec-l5-4-threat-model"></a>

| Threat | Attack vector | Mitigation |
| --- | --- | --- |
| Man-in-the-middle proxy reads API traffic | Charles, Proxyman, mitmproxy with a trusted CA | Certificate or public-key pinning |
| Stolen endpoints called by clones | Attacker replays requests from a modified client | HMAC request signing and nonce replay protection |
| Bundled art and audio extracted | Attacker unzips the APK | AES encryption and runtime decryption |
| Tokens read from shared preferences | Attacker accesses the device filesystem | Keystore and Keychain storage |

### SEC-L5.5 AI-assisted reverse engineering

<a id="sec-l5-5-ai-assisted-reverse-engineering"></a>

AI-assisted analysis often begins with captured network traffic because it is easier to read than code. Pinning removes that channel and forces the attacker into the harder static and dynamic analysis paths.

AI-assisted reverse engineering changes the economics of attack. Tasks that once required a specialist can now be automated, which means defenses must assume a capable, tool-assisted adversary. The response is not a single clever trick but layered friction: remove high-value targets, raise analysis cost, detect tampering, and keep the most valuable logic on the server where it cannot be extracted.

### SEC-L5.6 Legal and compliance notes

<a id="sec-l5-6-legal-and-compliance-notes"></a>

Certificate pinning can break enterprise inspection and accessibility tooling. Provide a documented escalation path and comply with platform security guidelines.

### SEC-L5.7 Metrics

<a id="sec-l5-7-metrics"></a>

- Pinning coverage across environments
- Asset extraction attempts detected
- Key rotation success rate

### SEC-L5.8 Rollout

<a id="sec-l5-8-rollout"></a>

Pin in staging first with a backup pin, then production. Encrypt new assets first and backfill high-value content.

### SEC-L5.9 Related controls

<a id="sec-l5-9-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| SEC-L1 | Security layer | Backend Architecture & Secret Isolation |
| SEC-L3 | Security layer | Anti-Cloning, Signature Lock & RASP |
| PR-059 | Production control | Webhook Signatures |
| PR-075 | Production control | SSL Renewal |

### SEC-L5.10 Layer review checklist

<a id="sec-l5-10-layer-review-checklist"></a>

- [ ] The control is implemented in production, not only in a lab build.
- [ ] A red-team test has attempted to bypass it.
- [ ] The control does not break legitimate accessibility or enterprise tooling.
- [ ] Monitoring detects tampering and reports it to a runbook.
- [ ] Documentation explains the threat model and the residual risk.

## SEC-L6 - Name, Logo & Design Legal Protection (Brand Shield)

<a id="sec-l6"></a>

| Field | Value |
| --- | --- |
| ID | SEC-L6 |
| Layer | Layer 6 |
| Protects | App name, logo, original UI and illustrations |
| Primary defense | Trademark registration, copyright archive, DMCA |
| Order | 6 of 6 |

> **Layer purpose**
>
> This layer protects App name, logo, original UI and illustrations. The primary defense is: Trademark registration, copyright archive, DMCA.

### SEC-L6.1 Why this layer matters

<a id="sec-l6-1-why-this-layer-matters"></a>

Technical controls protect code, but the brand is often the most valuable and most easily copied asset. Without registered trademarks and timestamped source proofs, copycats can register the brand and demand removal from app stores, reversing the legitimate owner's position.

Defense in depth is the operating principle. A single control can be bypassed, but six layers must be defeated in sequence, and each layer raises the cost and the likelihood of detection. No layer is sufficient alone, and the weakest layer defines the practical security of the product.

### SEC-L6.2 Controls

<a id="sec-l6-2-controls"></a>

| Control | How to implement it |
| --- | --- |
| Register the trademark | File for the app name and logo in Class 9 (software) and Class 41 (entertainment or gaming) in primary markets. Display TM upon filing and R upon grant. |
| Maintain a timestamped copyright archive | Keep dated archives of Figma designs, vector art, audio, and private Git commit histories. |
| Secure domains and social handles | Register the primary domain and major social handles before public launch. |
| Monitor for infringement | Search app stores and marketplaces periodically for name, icon, and UI copies. |
| Enforce with takedowns | Use DMCA and trademark infringement notices with app stores, marketplaces, and hosting providers. |

### SEC-L6.3 Reference implementation

<a id="sec-l6-3-reference-implementation"></a>

```markdown
## DMCA takedown notice (template)

**To:** legal@platform.example.com
**Subject:** DMCA takedown request - copied application

I am the owner or authorized agent of the copyrighted work described below.

- **Original work:** [App name], version 2.3, published [date]
- **Infringing material:** [URL / store listing]
- **Description:** The infringing application copies the original UI, icon, and source code.
- **Evidence:** Copyright registration [number], timestamped screenshots, source comparison.

I have a good-faith belief that use of the material is not authorized. I request immediate removal.

Signature: [Name, title, date]
```

### SEC-L6.4 Threat model

<a id="sec-l6-4-threat-model"></a>

| Threat | Attack vector | Mitigation |
| --- | --- | --- |
| Copycat registers the brand name | Attacker files a trademark first and demands takedown | Register early in primary markets and keep proof of first use |
| Cloned app published with the same icon | Attacker reuses visual assets | Copyright archive and DMCA notice |
| Parody or comparative use | Attacker claims fair use | Legal counsel and trademark distinctiveness |
| Expired registration | Owner fails to renew | Calendar renewals and monitor |

### SEC-L6.5 AI-assisted reverse engineering

<a id="sec-l6-5-ai-assisted-reverse-engineering"></a>

AI image and code generation makes visual copying cheaper. Timestamped archives and registered marks are the practical defense, because they establish provenance that generated copies cannot match.

AI-assisted reverse engineering changes the economics of attack. Tasks that once required a specialist can now be automated, which means defenses must assume a capable, tool-assisted adversary. The response is not a single clever trick but layered friction: remove high-value targets, raise analysis cost, detect tampering, and keep the most valuable logic on the server where it cannot be extracted.

### SEC-L6.6 Legal and compliance notes

<a id="sec-l6-6-legal-and-compliance-notes"></a>

This layer is inherently legal. Engage a qualified trademark attorney in each target jurisdiction; requirements and classes vary by country.

### SEC-L6.7 Metrics

<a id="sec-l6-7-metrics"></a>

- Trademark registrations filed
- Infringements detected and removed
- Time from detection to takedown

### SEC-L6.8 Rollout

<a id="sec-l6-8-rollout"></a>

File the core mark first, then icon and tagline. Archive every design release from day one.

### SEC-L6.9 Related controls

<a id="sec-l6-9-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| SEC-L1 | Security layer | Backend Architecture & Secret Isolation |
| SEC-L5 | Security layer | API Traffic Lock (SSL Pinning) & Asset Encryption |
| PR-072 | Production control | Changelogs |

### SEC-L6.10 Layer review checklist

<a id="sec-l6-10-layer-review-checklist"></a>

- [ ] The control is implemented in production, not only in a lab build.
- [ ] A red-team test has attempted to bypass it.
- [ ] The control does not break legitimate accessibility or enterprise tooling.
- [ ] Monitoring detects tampering and reports it to a runbook.
- [ ] Documentation explains the threat model and the residual risk.

## Security control catalog

<a id="security-control-catalog"></a>

The catalog below translates the layers into twenty-seven verifiable controls. Each control is written for implementation and audit, not for policy decoration.

## SEC-01 - Hide API keys and secrets

<a id="sec-01"></a>

| Field | Value |
| --- | --- |
| ID | SEC-01 |
| Risk | Critical |
| Order | 1 of 27 |

> **Check**
>
> Ensure no secret API key, password, token, or database URL is visible in shipped code.

### SEC-01.1 Why it matters

<a id="sec-01-1-why-it-matters"></a>

Embedded secrets are extracted in minutes and grant the attacker the same access as the application.

### SEC-01.2 How to implement

<a id="sec-01-2-how-to-implement"></a>

1. Scan the repository and build artifacts for high-entropy strings and known key patterns.

2. Move secrets to a secret manager.

3. Rotate every exposed credential.

4. Verify the client bundle contains no secrets.

```bash
gitleaks detect --source . --redact

grep -rnE "(sk_live_|AIza[0-9A-Za-z_-]{35}|-----BEGIN (RSA|EC) PRIVATE KEY-----)" dist/ || true
```

### SEC-01.3 Verification

<a id="sec-01-3-verification"></a>

- Run a secret scanner on the repository and build output.
- Inspect the JavaScript bundle for key patterns.
- Confirm old keys are revoked.

### SEC-01.4 Related controls

<a id="sec-01-4-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| SEC-L1 | Security layer | Backend Architecture & Secret Isolation |
| PR-062 | Production control | Least Privilege |

## SEC-02 - Check environment variables

<a id="sec-02"></a>

| Field | Value |
| --- | --- |
| ID | SEC-02 |
| Risk | Critical |
| Order | 2 of 27 |

> **Check**
>
> Make sure secret values are stored safely and are not exposed to visitors or included in public files.

### SEC-02.1 Why it matters

<a id="sec-02-1-why-it-matters"></a>

Environment variables are a common source of accidental exposure, especially when prefixed for client-side frameworks.

### SEC-02.2 How to implement

<a id="sec-02-2-how-to-implement"></a>

1. Separate public and private variables by naming convention.

2. Document which variables are safe for the client.

3. Scan build output for private values.

4. Use a secret manager instead of .env files in production.

```gitignore
.env
.env.*
!.env.example
```

### SEC-02.3 Verification

<a id="sec-02-3-verification"></a>

- Inspect the client bundle for private variable names or values.
- Confirm .env is gitignored.
- Check that .env.example contains names only.

### SEC-02.4 Related controls

<a id="sec-02-4-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| SEC-01 | Security check | Hide API keys and secrets |
| PR-068 | Production control | Dev vs Prod |

## SEC-03 - Check Git history for leaks

<a id="sec-03"></a>

| Field | Value |
| --- | --- |
| ID | SEC-03 |
| Risk | Critical |
| Order | 3 of 27 |

> **Check**
>
> Find passwords, API keys, or private information accidentally committed in the past.

### SEC-03.1 Why it matters

<a id="sec-03-1-why-it-matters"></a>

Removing a secret from the current version does not remove it from history. Attackers clone repositories and scan every commit.

### SEC-03.2 How to implement

<a id="sec-03-2-how-to-implement"></a>

1. Run a history scanner.

2. Rotate every leaked credential immediately.

3. Rewrite history if the secret is sensitive and the repository is shared.

4. Add pre-commit secret scanning.

```bash
gitleaks detect --source . --log-opts="--all" --report-path leaks.json

# Rotate every credential found, then rewrite history if necessary
```

### SEC-03.3 Verification

<a id="sec-03-3-verification"></a>

- Run gitleaks or trufflehog across the full history.
- Confirm leaked keys are revoked.
- Check that the scanner runs in CI.

### SEC-03.4 Related controls

<a id="sec-03-4-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| SEC-01 | Security check | Hide API keys and secrets |
| PR-063 | Production control | Git Branches |

## SEC-04 - Protect admin pages

<a id="sec-04"></a>

| Field | Value |
| --- | --- |
| ID | SEC-04 |
| Risk | Critical |
| Order | 4 of 27 |

> **Check**
>
> Make sure normal users cannot open admin pages or use admin features without permission.

### SEC-04.1 Why it matters

<a id="sec-04-1-why-it-matters"></a>

Client-side hiding is not authorization. Any user can call the underlying endpoint directly.

### SEC-04.2 How to implement

<a id="sec-04-2-how-to-implement"></a>

1. Enforce role checks on the server for every admin route.

2. Hide admin navigation only as a convenience.

3. Audit all admin endpoints.

4. Log administrative actions.

```ts
app.use('/admin', requireRole('admin'));

app.delete('/admin/users/:id', requireRole('admin'), async (req, res) => {
  await audit.log(req.user.id, 'user.delete', { target: req.params.id });
  await users.softDelete(req.params.id);
  res.status(204).end();
});
```

### SEC-04.3 Verification

<a id="sec-04-3-verification"></a>

- Call an admin endpoint as a normal user and confirm 403.
- Confirm admin UI does not expose data before authorization.
- Check audit logs record admin actions.

### SEC-04.4 Related controls

<a id="sec-04-4-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| SEC-06 | Security check | Check user permissions |
| PR-062 | Production control | Least Privilege |
| STATE-06 | UI state | Permission Denied |

## SEC-05 - Add secure authentication

<a id="sec-05"></a>

| Field | Value |
| --- | --- |
| ID | SEC-05 |
| Risk | Critical |
| Order | 5 of 27 |

> **Check**
>
> Review the login and signup system so attackers cannot log in without valid credentials.

### SEC-05.1 Why it matters

<a id="sec-05-1-why-it-matters"></a>

Authentication is the front door. Weak hashing, missing rate limits, and predictable reset flows lead directly to account takeover.

### SEC-05.2 How to implement

<a id="sec-05-2-how-to-implement"></a>

1. Use Argon2id or bcrypt with an appropriate cost.

2. Rate-limit login attempts.

3. Use secure reset tokens with expiry.

4. Support 2FA.

5. Reject breached passwords.

```ts
const valid = await argon2.verify(user.passwordHash, password);
if (!valid) {
  await rateLimiter.hit(`login:${ip}`);
  return res.status(401).json({ error: 'Invalid credentials' });
}
```

### SEC-05.3 Verification

<a id="sec-05-3-verification"></a>

- Attempt brute force against a test account and confirm lockout.
- Confirm reset tokens expire and are single-use.
- Check password hashing parameters.

### SEC-05.4 Related controls

<a id="sec-05-4-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-054 | Production control | Password Hashing |
| PR-058 | Production control | 2FA |

## SEC-06 - Check user permissions

<a id="sec-06"></a>

| Field | Value |
| --- | --- |
| ID | SEC-06 |
| Risk | Critical |
| Order | 6 of 27 |

> **Check**
>
> Make sure users can only see or change their own data and cannot access another user's private information.

### SEC-06.1 Why it matters

<a id="sec-06-1-why-it-matters"></a>

Broken object-level authorization is one of the most common and damaging vulnerabilities. It exposes private data with a single changed identifier.

### SEC-06.2 How to implement

<a id="sec-06-2-how-to-implement"></a>

1. Scope every query by tenant and owner.

2. Verify object ownership on every read and mutation.

3. Use row-level security where available.

4. Test with two accounts.

```sql
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation ON documents
  USING (tenant_id = current_setting('app.tenant_id')::uuid);
```

### SEC-06.3 Verification

<a id="sec-06-3-verification"></a>

- Log in as user A and request user B's resource by ID; confirm 404 or 403.
- Confirm tenant isolation in multi-tenant data.
- Check row-level security policies.

### SEC-06.4 Related controls

<a id="sec-06-4-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| SEC-04 | Security check | Protect admin pages |
| PR-011 | Production control | Unique Constraints |
| PR-048 | Production control | Input Validation |

## SEC-07 - Encrypt data in transit

<a id="sec-07"></a>

| Field | Value |
| --- | --- |
| ID | SEC-07 |
| Risk | Critical |
| Order | 7 of 27 |

> **Check**
>
> Ensure all traffic uses HTTPS with modern TLS and secure redirects.

### SEC-07.1 Why it matters

<a id="sec-07-1-why-it-matters"></a>

Plaintext traffic exposes credentials, session tokens, and personal data to anyone on the network path.

### SEC-07.2 How to implement

<a id="sec-07-2-how-to-implement"></a>

1. Redirect HTTP to HTTPS.

2. Use modern TLS versions and ciphers.

3. Enable HSTS after validating HTTPS.

4. Monitor certificate expiry.

```nginx
server {
  listen 80;
  server_name example.com;
  return 301 https://$host$request_uri;
}

server {
  listen 443 ssl http2;
  add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
}
```

### SEC-07.3 Verification

<a id="sec-07-3-verification"></a>

- Confirm HTTP redirects to HTTPS.
- Scan the TLS configuration.
- Check HSTS is present on production responses.

### SEC-07.4 Related controls

<a id="sec-07-4-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-075 | Production control | SSL Renewal |
| SEC-L5 | Security layer | API Traffic Lock (SSL Pinning) & Asset Encryption |

## SEC-08 - Configure security headers

<a id="sec-08"></a>

| Field | Value |
| --- | --- |
| ID | SEC-08 |
| Risk | High |
| Order | 8 of 27 |

> **Check**
>
> Set headers such as Content-Security-Policy, X-Content-Type-Options, and Referrer-Policy.

### SEC-08.1 Why it matters

<a id="sec-08-1-why-it-matters"></a>

Security headers provide defense in depth against XSS, clickjacking, and content-type sniffing even when application code has flaws.

### SEC-08.2 How to implement

<a id="sec-08-2-how-to-implement"></a>

1. Define a Content Security Policy.

2. Set X-Content-Type-Options to nosniff.

3. Set frame-ancestors or X-Frame-Options.

4. Configure Referrer-Policy and Permissions-Policy.

5. Test with a security header scanner.

```nginx
add_header Content-Security-Policy "default-src 'self'; img-src 'self' https:; frame-ancestors 'none'" always;
add_header X-Content-Type-Options "nosniff" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;
```

### SEC-08.3 Verification

<a id="sec-08-3-verification"></a>

- Scan production with securityheaders.com or equivalent.
- Confirm the CSP does not break legitimate features.
- Check that headers are present on all responses.

### SEC-08.4 Related controls

<a id="sec-08-4-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-050 | Production control | XSS |
| PR-051 | Production control | CSRF |

## SEC-09 - Validate and sanitize input

<a id="sec-09"></a>

| Field | Value |
| --- | --- |
| ID | SEC-09 |
| Risk | Critical |
| Order | 9 of 27 |

> **Check**
>
> Validate every input on the server for type, length, format, and range.

### SEC-09.1 Why it matters

<a id="sec-09-1-why-it-matters"></a>

Unvalidated input is the entry point for injection, corruption, and denial of service.

### SEC-09.2 How to implement

<a id="sec-09-2-how-to-implement"></a>

1. Define schemas.

2. Reject unknown fields.

3. Normalize before storage.

4. Enforce payload size limits.

5. Return generic errors without internals.

```ts
const schema = z.object({
  email: z.string().email().max(254),
  name: z.string().min(1).max(100),
}).strict();
```

### SEC-09.3 Verification

<a id="sec-09-3-verification"></a>

- Send malformed and oversized payloads.
- Send unexpected fields.
- Confirm error messages do not leak stack traces.

### SEC-09.4 Related controls

<a id="sec-09-4-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-048 | Production control | Input Validation |
| PR-060 | Production control | Upload Limits |

## SEC-10 - Prevent SQL injection

<a id="sec-10"></a>

| Field | Value |
| --- | --- |
| ID | SEC-10 |
| Risk | Critical |
| Order | 10 of 27 |

> **Check**
>
> Use parameterized queries and an ORM for all database access.

### SEC-10.1 Why it matters

<a id="sec-10-1-why-it-matters"></a>

SQL injection can expose, alter, or destroy the entire database.

### SEC-10.2 How to implement

<a id="sec-10-2-how-to-implement"></a>

1. Ban string concatenation in queries.

2. Use parameterized queries or an ORM.

3. Apply least-privilege database permissions.

4. Scan code for raw SQL.

```ts
await db.query('SELECT * FROM users WHERE email = $1', [email]);
```

### SEC-10.3 Verification

<a id="sec-10-3-verification"></a>

- Send injection payloads and confirm they are treated as data.
- Search for string concatenation in query builders.
- Review database permissions.

### SEC-10.4 Related controls

<a id="sec-10-4-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-049 | Production control | SQL Injection |
| PR-048 | Production control | Input Validation |

## SEC-11 - Prevent cross-site scripting

<a id="sec-11"></a>

| Field | Value |
| --- | --- |
| ID | SEC-11 |
| Risk | Critical |
| Order | 11 of 27 |

> **Check**
>
> Escape user content and sanitize any HTML that must be rendered.

### SEC-11.1 Why it matters

<a id="sec-11-1-why-it-matters"></a>

XSS can steal sessions, redirect users, and spread malware.

### SEC-11.2 How to implement

<a id="sec-11-2-how-to-implement"></a>

1. Use framework escaping by default.

2. Avoid raw HTML sinks.

3. Sanitize with an allowlist.

4. Deploy a CSP.

5. Test stored and reflected payloads.

```tsx
<div>{userComment}</div>
```

### SEC-11.3 Verification

<a id="sec-11-3-verification"></a>

- Submit script payloads and confirm they render as text.
- Search for dangerouslySetInnerHTML.
- Confirm the CSP blocks inline scripts.

### SEC-11.4 Related controls

<a id="sec-11-4-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-050 | Production control | XSS |
| SEC-08 | Security check | Configure security headers |

## SEC-12 - Prevent CSRF

<a id="sec-12"></a>

| Field | Value |
| --- | --- |
| ID | SEC-12 |
| Risk | High |
| Order | 12 of 27 |

> **Check**
>
> Protect state-changing requests with CSRF tokens and SameSite cookies.

### SEC-12.1 Why it matters

<a id="sec-12-1-why-it-matters"></a>

A malicious site can trigger actions using the user's authenticated session.

### SEC-12.2 How to implement

<a id="sec-12-2-how-to-implement"></a>

1. Set SameSite cookies.

2. Add anti-CSRF tokens.

3. Verify Origin headers.

4. Require re-authentication for sensitive actions.

```ts
app.use(csrf({ cookie: true }));
```

### SEC-12.3 Verification

<a id="sec-12-3-verification"></a>

- Send a cross-origin request without a token and confirm rejection.
- Confirm SameSite attributes.
- Test legitimate form submissions.

### SEC-12.4 Related controls

<a id="sec-12-4-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-051 | Production control | CSRF |
| PR-052 | Production control | CORS |

## SEC-13 - Restrict CORS

<a id="sec-13"></a>

| Field | Value |
| --- | --- |
| ID | SEC-13 |
| Risk | High |
| Order | 13 of 27 |

> **Check**
>
> Allow only known origins to call the API with credentials.

### SEC-13.1 Why it matters

<a id="sec-13-1-why-it-matters"></a>

A wildcard CORS policy with credentials lets any website read authenticated responses.

### SEC-13.2 How to implement

<a id="sec-13-2-how-to-implement"></a>

1. Use an explicit origin allowlist.

2. Avoid reflecting arbitrary origins.

3. Do not combine credentials with a wildcard.

4. Test preflight requests.

```ts
app.use(cors({ origin: ['https://app.example.com'], credentials: true }));
```

### SEC-13.3 Verification

<a id="sec-13-3-verification"></a>

- Send a request from an unlisted origin and confirm it is blocked.
- Confirm legitimate origins work.
- Check credentials are not wildcarded.

### SEC-13.4 Related controls

<a id="sec-13-4-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-052 | Production control | CORS |
| PR-051 | Production control | CSRF |

## SEC-14 - Prevent SSRF

<a id="sec-14"></a>

| Field | Value |
| --- | --- |
| ID | SEC-14 |
| Risk | High |
| Order | 14 of 27 |

> **Check**
>
> Block user-supplied URLs from reaching internal metadata and private networks.

### SEC-14.1 Why it matters

<a id="sec-14-1-why-it-matters"></a>

SSRF can expose cloud credentials and internal services.

### SEC-14.2 How to implement

<a id="sec-14-2-how-to-implement"></a>

1. Allowlist schemes and hosts.

2. Resolve DNS and block private ranges.

3. Disable redirects to unapproved hosts.

4. Apply network policies.

```ts
if (isPrivateIp(await resolveHost(url.hostname))) throw new Error('Blocked host');
```

### SEC-14.3 Verification

<a id="sec-14-3-verification"></a>

- Request http://169.254.169.254 and confirm it is blocked.
- Test a redirect to an internal address.
- Check DNS rebinding behavior.

### SEC-14.4 Related controls

<a id="sec-14-4-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-053 | Production control | SSRF |
| PR-048 | Production control | Input Validation |

## SEC-15 - Hash passwords properly

<a id="sec-15"></a>

| Field | Value |
| --- | --- |
| ID | SEC-15 |
| Risk | Critical |
| Order | 15 of 27 |

> **Check**
>
> Store passwords using Argon2id or bcrypt with a unique salt and a suitable cost factor.

### SEC-15.1 Why it matters

<a id="sec-15-1-why-it-matters"></a>

Weak hashing turns a database breach into mass credential exposure.

### SEC-15.2 How to implement

<a id="sec-15-2-how-to-implement"></a>

1. Use Argon2id with tuned parameters.

2. Generate a unique salt per password.

3. Never log passwords.

4. Rehash legacy hashes on login.

```ts
const hash = await argon2.hash(password, { type: argon2.argon2id, memoryCost: 65536, timeCost: 3 });
```

### SEC-15.3 Verification

<a id="sec-15-3-verification"></a>

- Inspect stored hashes.
- Measure hash time.
- Confirm no plaintext passwords appear in logs.

### SEC-15.4 Related controls

<a id="sec-15-4-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-054 | Production control | Password Hashing |
| SEC-05 | Security check | Add secure authentication |

## SEC-16 - Secure session management

<a id="sec-16"></a>

| Field | Value |
| --- | --- |
| ID | SEC-16 |
| Risk | Critical |
| Order | 16 of 27 |

> **Check**
>
> Use secure, HttpOnly, SameSite cookies with reasonable expiry and rotation.

### SEC-16.1 Why it matters

<a id="sec-16-1-why-it-matters"></a>

Session theft is equivalent to account takeover.

### SEC-16.2 How to implement

<a id="sec-16-2-how-to-implement"></a>

1. Set HttpOnly, Secure, and SameSite.

2. Rotate session IDs on login.

3. Set idle and absolute timeouts.

4. Provide logout-all.

```ts
res.cookie('session', token, { httpOnly: true, secure: true, sameSite: 'lax', maxAge: 12 * 60 * 60 * 1000 });
```

### SEC-16.3 Verification

<a id="sec-16-3-verification"></a>

- Inspect cookie attributes.
- Confirm session ID rotates on login.
- Test expiry and logout-all.

### SEC-16.4 Related controls

<a id="sec-16-4-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-055 | Production control | Session Expiry |
| PR-056 | Production control | Token Rotation |

## SEC-17 - Rotate and revoke tokens

<a id="sec-17"></a>

| Field | Value |
| --- | --- |
| ID | SEC-17 |
| Risk | High |
| Order | 17 of 27 |

> **Check**
>
> Issue short-lived access tokens and rotate refresh tokens with reuse detection.

### SEC-17.1 Why it matters

<a id="sec-17-1-why-it-matters"></a>

Long-lived tokens increase the impact of theft and make revocation difficult.

### SEC-17.2 How to implement

<a id="sec-17-2-how-to-implement"></a>

1. Shorten access token lifetime.

2. Rotate refresh tokens.

3. Detect reuse and revoke the family.

4. Provide an admin revocation tool.

```ts
const { accessToken, refreshToken } = await rotateRefreshToken(oldToken);
```

### SEC-17.3 Verification

<a id="sec-17-3-verification"></a>

- Refresh a token and confirm the old one is invalid.
- Reuse an old token and confirm family revocation.
- Confirm revocation is immediate.

### SEC-17.4 Related controls

<a id="sec-17-4-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-056 | Production control | Token Rotation |
| PR-055 | Production control | Session Expiry |

## SEC-18 - Minimize OAuth scopes

<a id="sec-18"></a>

| Field | Value |
| --- | --- |
| ID | SEC-18 |
| Risk | Medium |
| Order | 18 of 27 |

> **Check**
>
> Request only the permissions the integration needs.

### SEC-18.1 Why it matters

<a id="sec-18-1-why-it-matters"></a>

Broad scopes amplify the damage of a compromised integration.

### SEC-18.2 How to implement

<a id="sec-18-2-how-to-implement"></a>

1. Map required data to scopes.

2. Remove unused scopes.

3. Explain permissions in plain language.

4. Review scopes in audits.

```ts
scopes: ['openid', 'email', 'profile']
```

### SEC-18.3 Verification

<a id="sec-18-3-verification"></a>

- Compare requested scopes to actual usage.
- Confirm the consent screen explains each permission.
- Remove unused scopes and retest.

### SEC-18.4 Related controls

<a id="sec-18-4-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-057 | Production control | OAuth Scopes |
| STATE-37 | UI state | OS Permission Primer |

## SEC-19 - Enforce 2FA

<a id="sec-19"></a>

| Field | Value |
| --- | --- |
| ID | SEC-19 |
| Risk | Critical |
| Order | 19 of 27 |

> **Check**
>
> Require two-factor authentication for administrators and offer it to all users.

### SEC-19.1 Why it matters

<a id="sec-19-1-why-it-matters"></a>

A second factor prevents account takeover after credential theft.

### SEC-19.2 How to implement

<a id="sec-19-2-how-to-implement"></a>

1. Support TOTP.

2. Provide backup codes.

3. Require for admins.

4. Offer recovery for lost devices.

```ts
const valid = authenticator.verify({ token, secret: user.totpSecret });
```

### SEC-19.3 Verification

<a id="sec-19-3-verification"></a>

- Enroll a test account and confirm codes work.
- Confirm backup codes are single-use.
- Check that admins cannot disable 2FA.

### SEC-19.4 Related controls

<a id="sec-19-4-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-058 | Production control | 2FA |
| PR-055 | Production control | Session Expiry |

## SEC-20 - Verify webhook signatures

<a id="sec-20"></a>

| Field | Value |
| --- | --- |
| ID | SEC-20 |
| Risk | Critical |
| Order | 20 of 27 |

> **Check**
>
> Validate provider signatures on every incoming webhook.

### SEC-20.1 Why it matters

<a id="sec-20-1-why-it-matters"></a>

Unsigned webhooks allow fake payment events and unauthorized state changes.

### SEC-20.2 How to implement

<a id="sec-20-2-how-to-implement"></a>

1. Use the provider signing secret.

2. Verify over the raw body.

3. Reject missing signatures.

4. Rotate secrets periodically.

```ts
const event = stripe.webhooks.constructEvent(req.rawBody, sig, secret);
```

### SEC-20.3 Verification

<a id="sec-20-3-verification"></a>

- Send an invalid signature and confirm rejection.
- Send a valid signed event and confirm processing.
- Confirm the raw body is used.

### SEC-20.4 Related controls

<a id="sec-20-4-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-059 | Production control | Webhook Signatures |
| PR-027 | Production control | Webhooks |

## SEC-21 - Limit file uploads

<a id="sec-21"></a>

| Field | Value |
| --- | --- |
| ID | SEC-21 |
| Risk | High |
| Order | 21 of 27 |

> **Check**
>
> Restrict file size and type, and validate content rather than extension.

### SEC-21.1 Why it matters

<a id="sec-21-1-why-it-matters"></a>

Unbounded uploads can exhaust storage, crash parsers, or execute malicious code.

### SEC-21.2 How to implement

<a id="sec-21-2-how-to-implement"></a>

1. Enforce size limits.

2. Allowlist MIME types.

3. Validate content by signature.

4. Store outside the web root.

5. Scan uploads.

```ts
const upload = multer({ limits: { fileSize: 10 * 1024 * 1024 } });
```

### SEC-21.3 Verification

<a id="sec-21-3-verification"></a>

- Upload an oversized and a disallowed file.
- Rename an executable to an allowed extension and confirm rejection.
- Check storage location and served content type.

### SEC-21.4 Related controls

<a id="sec-21-4-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-060 | Production control | Upload Limits |
| PR-048 | Production control | Input Validation |

## SEC-22 - Keep dependencies updated

<a id="sec-22"></a>

| Field | Value |
| --- | --- |
| ID | SEC-22 |
| Risk | High |
| Order | 22 of 27 |

> **Check**
>
> Patch known vulnerabilities promptly and remove unused packages.

### SEC-22.1 Why it matters

<a id="sec-22-1-why-it-matters"></a>

A single vulnerable dependency can compromise the entire application.

### SEC-22.2 How to implement

<a id="sec-22-2-how-to-implement"></a>

1. Enable automated scanning.

2. Review findings weekly.

3. Prioritize critical and high severity.

4. Test upgrades in staging.

5. Remove unused dependencies.

```bash
npm audit --audit-level=high
```

### SEC-22.3 Verification

<a id="sec-22-3-verification"></a>

- Run a dependency audit.
- Confirm critical findings are remediated within policy.
- Check for unused packages.

### SEC-22.4 Related controls

<a id="sec-22-4-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-061 | Production control | Dependency Updates |
| PR-066 | Production control | CI/CD |

## SEC-23 - Apply least privilege

<a id="sec-23"></a>

| Field | Value |
| --- | --- |
| ID | SEC-23 |
| Risk | Critical |
| Order | 23 of 27 |

> **Check**
>
> Grant only the permissions required for each service, key, and person.

### SEC-23.1 Why it matters

<a id="sec-23-1-why-it-matters"></a>

Over-privileged credentials amplify every incident.

### SEC-23.2 How to implement

<a id="sec-23-2-how-to-implement"></a>

1. Inventory service accounts and keys.

2. Remove wildcard permissions.

3. Scope cloud roles.

4. Review access quarterly.

```yaml
bindings:
  - role: roles/storage.objectViewer
    members: [serviceAccount:api-reader@example.iam.gserviceaccount.com]
```

### SEC-23.3 Verification

<a id="sec-23-3-verification"></a>

- Attempt an out-of-scope operation and confirm denial.
- Review wildcard permissions.
- Confirm unused keys are revoked.

### SEC-23.4 Related controls

<a id="sec-23-4-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-062 | Production control | Least Privilege |
| SEC-04 | Security check | Protect admin pages |

## SEC-24 - Log and audit security events

<a id="sec-24"></a>

| Field | Value |
| --- | --- |
| ID | SEC-24 |
| Risk | High |
| Order | 24 of 27 |

> **Check**
>
> Record authentication, authorization, and administrative events with enough context to investigate.

### SEC-24.1 Why it matters

<a id="sec-24-1-why-it-matters"></a>

Without audit logs, breaches cannot be detected, scoped, or attributed.

### SEC-24.2 How to implement

<a id="sec-24-2-how-to-implement"></a>

1. Log login, logout, password change, and permission changes.

2. Include actor, target, IP, and timestamp.

3. Protect logs from tampering.

4. Alert on anomalous patterns.

```ts
await audit.log({ actor: user.id, action: 'login.success', ip: req.ip, at: new Date() });
```

### SEC-24.3 Verification

<a id="sec-24-3-verification"></a>

- Trigger a login and confirm the event is logged with context.
- Confirm logs are access-controlled and immutable.
- Check that alerts fire on suspicious activity.

### SEC-24.4 Related controls

<a id="sec-24-4-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-035 | Production control | Structured Logs |
| PR-037 | Production control | Alerts |

## SEC-25 - Rate-limit sensitive endpoints

<a id="sec-25"></a>

| Field | Value |
| --- | --- |
| ID | SEC-25 |
| Risk | High |
| Order | 25 of 27 |

> **Check**
>
> Throttle authentication, password reset, OTP, and expensive endpoints.

### SEC-25.1 Why it matters

<a id="sec-25-1-why-it-matters"></a>

Rate limits prevent brute force, credential stuffing, and resource exhaustion.

### SEC-25.2 How to implement

<a id="sec-25-2-how-to-implement"></a>

1. Identify sensitive endpoints.

2. Apply per-IP and per-account limits.

3. Return 429 with Retry-After.

4. Escalate repeated abuse.

```ts
app.use('/auth', rateLimit({ windowMs: 60_000, max: 10, standardHeaders: true }));
```

### SEC-25.3 Verification

<a id="sec-25-3-verification"></a>

- Send rapid requests and confirm throttling.
- Check the Retry-After header.
- Confirm legitimate users are not blocked.

### SEC-25.4 Related controls

<a id="sec-25-4-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-058 | Production control | 2FA |
| STATE-29 | UI state | Too Many Requests |

## SEC-26 - Protect against clickjacking

<a id="sec-26"></a>

| Field | Value |
| --- | --- |
| ID | SEC-26 |
| Risk | Medium |
| Order | 26 of 27 |

> **Check**
>
> Prevent the application from being embedded in an untrusted frame.

### SEC-26.1 Why it matters

<a id="sec-26-1-why-it-matters"></a>

Clickjacking tricks users into clicking hidden actions.

### SEC-26.2 How to implement

<a id="sec-26-2-how-to-implement"></a>

1. Set frame-ancestors in the CSP.

2. Add X-Frame-Options DENY as a fallback.

3. Test embedding in an iframe.

```nginx
add_header Content-Security-Policy "frame-ancestors 'none'" always;
add_header X-Frame-Options "DENY" always;
```

### SEC-26.3 Verification

<a id="sec-26-3-verification"></a>

- Embed the app in an iframe and confirm it is blocked.
- Inspect the CSP and X-Frame-Options headers.

### SEC-26.4 Related controls

<a id="sec-26-4-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| SEC-08 | Security check | Configure security headers |
| PR-050 | Production control | XSS |

## SEC-27 - Prepare an incident response plan

<a id="sec-27"></a>

| Field | Value |
| --- | --- |
| ID | SEC-27 |
| Risk | Critical |
| Order | 27 of 27 |

> **Check**
>
> Document how to detect, contain, eradicate, and recover from a security incident.

### SEC-27.1 Why it matters

<a id="sec-27-1-why-it-matters"></a>

Without a plan, the first hour of an incident is wasted on coordination rather than containment.

### SEC-27.2 How to implement

<a id="sec-27-2-how-to-implement"></a>

1. Define severity levels and roles.

2. Create contact and escalation paths.

3. Write playbooks for common scenarios.

4. Run tabletop exercises.

5. Review and update quarterly.

```markdown
## Security incident checklist
- [ ] Declare severity and assign incident commander
- [ ] Contain: revoke tokens, isolate hosts, block IPs
- [ ] Preserve evidence: logs, snapshots, timelines
- [ ] Assess data impact and legal obligations
- [ ] Notify affected users and regulators where required
- [ ] Eradicate root cause and patch
- [ ] Recover and monitor
- [ ] Write postmortem and track actions
```

### SEC-27.3 Verification

<a id="sec-27-3-verification"></a>

- Run a tabletop exercise.
- Confirm contacts are current.
- Check that playbooks cover data breach, credential leak, and DDoS.

### SEC-27.4 Related controls

<a id="sec-27-4-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-103 | Production control | Disaster Recovery Drills |
| PR-047 | Production control | Postmortems |
