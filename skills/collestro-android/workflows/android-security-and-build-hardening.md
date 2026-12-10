# Android Security, Anti-Cloning & Build Hardening Guide

Synthesized from the *Application Security Playbook* (6 Defense Layers) and *Product Operating Manual* Volume 5 & SK-46.

## Layer 1: Backend Architecture & Secret Isolation

1. **Zero client secrets**: Never store API keys, database URLs, Stripe/payment secrets, signing keys, or pricing/entitlement logic in `BuildConfig`, `strings.xml`, `local.properties` bundled into APKs, or Kotlin constants.
2. **Server-enforced business logic**: Move subscription validation, quota checks, scoring, and unlockable feature flags to authenticated backend endpoints. Treat the Android client strictly as a display and input layer.
3. **Play Integrity + server verification**: Verify Play Integrity tokens on your backend before issuing session tokens or unlocking sensitive endpoints.

## Layer 2: Build Obfuscation & Symbol Stripping (.aab + R8/ProGuard)

1. **Always ship `.aab` (Android App Bundle)** with Play App Signing enabled; never distribute raw unsigned or debug-keyed `.apk` files.
2. **Enable R8 full mode and resource shrinking** in `app/build.gradle.kts`:
   - `isMinifyEnabled = true`
   - `isShrinkResources = true`
   - `proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")`
3. **Strip logs in release builds**: Configure R8 `-assumenosideeffects` to strip `android.util.Log` (`d`, `v`, `i`, `w`) in release builds so tokens, PII, and internal endpoints never leak to `logcat`.
4. **Upload mapping files** (`mapping.txt`) to Google Play Console / Crashlytics so stack traces remain readable internally while staying opaque to attackers.
5. **Flutter / NDK**: If using Flutter, build with `--obfuscate --split-debug-info=./debug-info`; if using native C/C++ via NDK, strip debug symbols (`stripReleaseDebugSymbols`) and avoid exporting unnecessary JNI symbols.

## Layer 3: Anti-Cloning, Signature Lock & RASP

1. **Runtime APK Signature Verification**:
   - Compute your release signing certificate SHA-256 fingerprint.
   - Store the expected digest in split/obfuscated form (or verify against server-provided challenge) rather than a single plain string literal.
   - Verify `PackageInfo.signingInfo` (API 28+) / `signatures` at startup and fail closed or degrade safely if tampered.
2. **Installer Package Verification**: Check `InstallSourceInfo.installingPackageName` (API 30+) against `com.android.vending` (Google Play) for production builds distributed exclusively via Play Store.
3. **RASP (Runtime Application Self-Protection)**:
   - Integrate Google Play Integrity API for device integrity, app recognition, and account licensing checks.
   - Use **freeRASP** (Talsec) or equivalent to detect root/Magisk, Frida/Xposed hooking, emulator environments, debugger attachment (`Debug.isDebuggerConnected()`), and repackaging.

## Layer 4: Anti-LLM Reverse Engineering Defense

Modern attackers feed decompiled JADX/APKTool output directly into LLMs to reconstruct business logic:
1. **Semantic stripping**: Let R8 rename internal classes, methods, and packages (`-repackageclasses`) so decompiled code loses domain nouns (`BillingValidator`, `PremiumGate`).
2. **Opaque predicates & control-flow flattening** for sensitive local license/integrity checks so static LLM summarization cannot trivially isolate the branch condition.
3. **Decoy / honeypot methods**: Avoid leaving clean, self-documenting helper names in security-critical modules.

## Layer 5: API Traffic Lock (SSL Pinning) & Encrypted Storage

1. **Certificate / Public-Key Pinning (OkHttp `CertificatePinner`)**:
   - Pin the **SubjectPublicKeyInfo (SPKI) SHA-256 hash** of your leaf or intermediate CA, **plus at least one backup pin** to avoid bricking users during certificate rotation.
   - Configure `network_security_config.xml` with `cleartextTrafficPermitted="false"` globally in release builds.
2. **Request signing**: Add HMAC-SHA256 request signing or short-lived ephemeral tokens for high-value endpoints to raise the bar against replay and proxy tampering.
3. **Android Keystore & Encrypted Storage**:
   - Store session tokens, refresh tokens, and encryption keys using Android Keystore-backed AES-256-GCM (`EncryptedSharedPreferences` or Jetpack DataStore + Tink AEAD).
   - Never store tokens or PII in plain `SharedPreferences`, SQLite without SQLCipher (when offline PII is sensitive), or external storage.

## Layer 6: Exported Components, Deep Links & Release Checklist

1. **Manifest hardening**: Set `android:exported="false"` on all `Activity`, `Service`, `BroadcastReceiver`, and `ContentProvider` components unless explicitly required. Protect any exported component with signature-level permissions or strict intent validation.
2. **App Links verification**: Use `android:autoVerify="true"` with `/.well-known/assetlinks.json` for HTTPS App Links, and validate all incoming deep-link parameters before navigating or mutating state.
3. **Release verification checklist**:
   - [ ] `android:debuggable="false"` and `android:allowBackup="false"` (or explicit backup rules excluding sensitive keys).
   - [ ] `cleartextTrafficPermitted="false"` in `network_security_config.xml`.
   - [ ] R8 `isMinifyEnabled = true` and `isShrinkResources = true` verified on release `.aab`.
   - [ ] OkHttp `CertificatePinner` configured with primary + backup SPKI pins.
   - [ ] Play Integrity API + runtime signature check active in release builds.
   - [ ] All tokens stored via Android Keystore / Tink AEAD, never plain `SharedPreferences`.
