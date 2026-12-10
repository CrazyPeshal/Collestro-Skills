# Quality gates

Print or copy these checklists. A gate is not passed because it was read; it is passed because the evidence exists.

## Gate 1: Definition

- [ ] The problem is stated in one or two sentences.
- [ ] The target user and context are named.
- [ ] The desired outcome is observable.
- [ ] Scope and non-goals are explicit.
- [ ] Acceptance criteria are written.
- [ ] Risks, unknowns, and dependencies are listed.
- [ ] The first testable slice is identified.

## Gate 2: Design

- [ ] At least two options were considered.
- [ ] The trade-offs are named.
- [ ] The smallest sufficient structure was chosen.
- [ ] Failure modes and recovery are designed.
- [ ] Security, accessibility, and performance were considered.
- [ ] The decision is recorded with a review date.

## Gate 3: Implementation

- [ ] The change is small and focused.
- [ ] The code follows the project's conventions.
- [ ] Loading, empty, error, and edge states are handled.
- [ ] Input is validated and authorization is enforced.
- [ ] No secrets, debug code, or dead code were introduced.
- [ ] The change does not break existing behavior.

## Gate 4: Verification

- [ ] The relevant unit and integration tests pass.
- [ ] The application was run locally.
- [ ] The change was exercised at the boundaries.
- [ ] Failure paths were tested.
- [ ] Console, logs, and network were inspected.
- [ ] Accessibility was checked where the UI changed.
- [ ] Performance was measured where the change is hot.
- [ ] The result was verified on a real device or browser where relevant.

## Gate 5: Security

- [ ] The attack surface and trust boundaries were listed.
- [ ] No unsafe HTML sinks, `eval`, or unvalidated URLs.
- [ ] No secrets, tokens, or real personal data in code, logs, or samples.
- [ ] Forms and auth surfaces are hardened; server-side validation and authorization are stated.
- [ ] Third-party scripts are pinned, minimal, and use integrity checks where supported.
- [ ] Privacy: minimum data collected, consent explicit, no dark patterns.
- [ ] Failure states handle 401, 403, 404, 429, 5xx, and offline with a next step.
- [ ] The security report is appended; exceptions are stated at the top.

## Gate 6: Release

- [ ] The scope and acceptance criteria are confirmed.
- [ ] Monitoring and alerting are live.
- [ ] Rollback or recovery is tested.
- [ ] Support and communication are prepared.
- [ ] The go/no-go decision is recorded.
- [ ] A post-release review is scheduled.

## Gate 7: Reflection

- [ ] The decision and evidence are recorded.
- [ ] What would change the decision is stated.
- [ ] The relevant checklist or skill was updated.
- [ ] The follow-up actions have owners and dates.
