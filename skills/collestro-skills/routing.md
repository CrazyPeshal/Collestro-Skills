# Routing rules

Use this file when the main skill's routing table is not enough.

## Decision order

1. **Is the task a bug, a regression, or an intermittent failure?** Route to `collestro-debug`. Do not start with a refactor or a redesign.
2. **Is the task a review of existing code?** Route to `collestro-review`. Add `collestro-build` only if the review requires a fix.
2b. **Does the task touch security, authentication, user input, secrets, or privacy?** Route to `collestro-secure`. Add `collestro-review` for code-level findings.
3. **Is the task primarily visual or interaction design?** Route to `collestro-design`. Add `collestro-web` for implementation and `collestro-secure` for the gate.
4. **Is the task a release, deployment, rollback, or incident?** Route to `collestro-ship`. Add `collestro-debug` for root cause.
5. **Is the task an AI feature, RAG, agent, or prompt?** Route to `collestro-ai`. Add `collestro-review` for quality and safety.
6. **Is the task Android-specific?** Route to `collestro-android`. Add `collestro-build` for tests.
7. **Is the task web-specific?** Route to `collestro-web`. Add `collestro-design` for UI.
8. **Is the task a new feature, a refactor, or an architecture change?** Route to `collestro-plan`, then `collestro-build`.
9. **Is the task ambiguous?** Route to `collestro-plan` and stop at the definition gate.

## Mixed tasks

Most real tasks are mixed. Split them into phases and activate one primary skill per phase:

- **Bug with a UI fix:** `collestro-debug` → `collestro-design` → `collestro-build` → `collestro-review`.
- **Feature with an API and a screen:** `collestro-plan` → `collestro-web` → `collestro-design` → `collestro-build` → `collestro-secure` → `collestro-review`.
- **AI feature with a release:** `collestro-plan` → `collestro-ai` → `collestro-review` → `collestro-ship`.
- **Android feature with a backend:** `collestro-plan` → `collestro-android` → `collestro-build` → `collestro-review`.

## What not to do

- Do not activate `collestro-design` for a backend-only task.
- Do not activate `collestro-ai` for a deterministic algorithm.
- Do not activate `collestro-ship` before the change is verified.
- Do not skip `collestro-secure` for anything that takes input, shows user data, or loads third-party code.
- Do not activate every skill because the task feels important. Importance does not increase context capacity.
- Do not activate a skill whose assumptions do not match the project. State the mismatch and choose another path.

## Stopping rules

Stop the current skill when:

- Its stated outputs exist and have been verified.
- The task changes type (for example, from debugging to design).
- The evidence contradicts the skill's assumptions.
- The context budget is exhausted and a working note is needed.
