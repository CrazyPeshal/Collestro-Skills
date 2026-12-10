# Volume 10 - Reference Appendices (Part 3 of 5)

## Appendix F: Prompt library

<a id="appendix-f-prompt-library"></a>

The prompts are designed for AI assistants used as thinking partners. They are not substitutes for expertise. Replace the bracketed placeholders with specific context, and review the output against the relevant volume.

### P-01 - Audit a screen for friction

<a id="p-01-audit-a-screen-for-friction"></a>

```text
Act as a senior UX researcher. Review the screen described below. Identify friction in finding, understanding, choosing, moving, waiting, and recovering. For each issue, state the evidence, the likely cause, and a testable fix. Prioritize by user impact and implementation cost. Screen: the relevant screen, user, and task.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-02 - Design a state coverage plan

<a id="p-02-design-a-state-coverage-plan"></a>

```text
Act as a product designer. For the component described below, list every UI state it must support, including empty, loading, partial, error, permission, offline, stale, and destructive states. For each state, specify the message, the primary action, and the accessibility requirement. Component: the relevant screen, user, and task.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-03 - Write an error recovery flow

<a id="p-03-write-an-error-recovery-flow"></a>

```text
Act as a content designer and frontend engineer. For the failure described below, write the user-facing message using the structure: what happened, why, what to do next, and a reference ID. Then list the technical conditions that should trigger it and the recovery path. Failure: the relevant screen, user, and task.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-04 - Stress-test a checkout

<a id="p-04-stress-test-a-checkout"></a>

```text
Act as a conversion strategist and QA lead. List the twenty most likely failure points in the checkout flow below, including payment declines, timeouts, duplicate submissions, session expiry, and tax errors. For each, specify the user-facing state and the server-side control. Flow: the relevant screen, user, and task.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-05 - Threat model a feature

<a id="p-05-threat-model-a-feature"></a>

```text
Act as a security architect. Threat model the feature below using assets, actors, entry points, and abuse cases. Rank the top risks by likelihood and impact, and propose one preventive and one detective control for each. Feature: the relevant screen, user, and task.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-06 - Design a rollback plan

<a id="p-06-design-a-rollback-plan"></a>

```text
Act as a site reliability engineer. For the deployment described below, write a rollback plan covering schema compatibility, feature flags, data migration, traffic shifting, and communication. Include abort criteria and a timeline. Deployment: the relevant screen, user, and task.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-07 - Improve AI grounding

<a id="p-07-improve-ai-grounding"></a>

```text
Act as an AI engineer. Review the retrieval pipeline below and identify why answers may be ungrounded. Propose changes to chunking, retrieval filters, citation requirements, output validation, and evaluation. Pipeline: the relevant screen, user, and task.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-08 - Reduce AI cost

<a id="p-08-reduce-ai-cost"></a>

```text
Act as an AI engineer. Analyze the AI feature below and propose ways to reduce cost without reducing quality: prompt compression, caching, routing to smaller models, context trimming, and batching. Estimate savings for each. Feature: the relevant screen, user, and task.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-09 - Write a design decision record

<a id="p-09-write-a-design-decision-record"></a>

```text
Act as a staff product designer. Write a decision record for the choice below. Include context, options considered, decision, consequences, evidence, and a review date. Choice: the relevant screen, user, and task.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-10 - Plan a usability study

<a id="p-10-plan-a-usability-study"></a>

```text
Act as a UX researcher. Design a moderated usability study for the task below. Include research questions, participants, tasks, success criteria, metrics, and a synthesis plan. Task: the relevant screen, user, and task.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-11 - Audit accessibility

<a id="p-11-audit-accessibility"></a>

```text
Act as an accessibility specialist. Audit the component below for WCAG 2.2 AA issues across semantics, keyboard, contrast, focus, motion, and screen reader behavior. Prioritize fixes by impact. Component: the relevant screen, user, and task.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-12 - Design an empty state

<a id="p-12-design-an-empty-state"></a>

```text
Act as a product designer and content designer. Write three empty-state variations for the screen below: minimal, guided, and import-oriented. For each, provide the heading, body, primary action, and secondary action. Screen: the relevant screen, user, and task.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-13 - Refactor for backend isolation

<a id="p-13-refactor-for-backend-isolation"></a>

```text
Act as a senior application security architect. Identify every secret, pricing decision, and validation rule currently in the client code below. Refactor the architecture so sensitive logic lives on the server and the client consumes authenticated endpoints. Code: the relevant code.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-14 - Harden a mobile build

<a id="p-14-harden-a-mobile-build"></a>

```text
Act as a mobile security engineer. Configure obfuscation, symbol stripping, and log removal for the project below. Provide the exact build configuration and release commands, and explain how to store symbols for crash reporting. Project: the relevant screen, user, and task.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-15 - Design anti-tamper checks

<a id="p-15-design-anti-tamper-checks"></a>

```text
Act as a mobile security engineer. Write runtime tamper detection for the app below: certificate hash verification, installer source verification, root and emulator detection, and debugger detection. Fail gracefully without revealing the checks. Platform: the target platform.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-16 - Protect API traffic

<a id="p-16-protect-api-traffic"></a>

```text
Act as a security engineer. Implement certificate or public-key pinning, HMAC request signing, and secure token storage for the client below. Include a backup pin for certificate rotation and explain the failure modes. Stack: the relevant screen, user, and task.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-17 - Draft a DMCA notice

<a id="p-17-draft-a-dmca-notice"></a>

```text
Act as an intellectual property specialist. Draft a takedown notice for a copycat app that copied the name, icon, and UI described below. Include the evidence needed and the platform-specific submission steps. Case: the relevant screen, user, and task.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-18 - Plan a launch

<a id="p-18-plan-a-launch"></a>

```text
Act as a technical program manager. Build a launch plan for the feature below covering readiness, monitoring, support, communication, rollout stages, and rollback. Feature: the relevant screen, user, and task.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-19 - Write a postmortem

<a id="p-19-write-a-postmortem"></a>

```text
Act as an engineering manager. Write a blameless postmortem for the incident below with timeline, impact, detection, response, contributing factors, and assigned action items. Incident: the relevant screen, user, and task.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-20 - Design an experiment

<a id="p-20-design-an-experiment"></a>

```text
Act as an experimentation specialist. Design an A/B test for the change below. Define the hypothesis, primary metric, guardrails, sample size, duration, and decision rule. Change: the relevant screen, user, and task.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-21 - Audit a design system

<a id="p-21-audit-a-design-system"></a>

```text
Act as a design systems lead. Audit the component library below for inconsistent variants, accessibility gaps, missing states, and documentation gaps. Prioritize fixes. Library: the relevant screen, user, and task.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-22 - Improve a pricing page

<a id="p-22-improve-a-pricing-page"></a>

```text
Act as a pricing strategist. Review the pricing page below for clarity, anchoring, plan differentiation, and trust. Propose a revised structure and copy. Page: the relevant screen, user, and task.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-23 - Reduce form abandonment

<a id="p-23-reduce-form-abandonment"></a>

```text
Act as a form design specialist. Analyze the form below and identify why users abandon. Propose changes to length, grouping, validation, progress, and error recovery. Form: the relevant screen, user, and task.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-24 - Design onboarding

<a id="p-24-design-onboarding"></a>

```text
Act as a product designer. Design an onboarding flow for the product below that reaches first value in under three steps. Include the first value moment, the steps, the skip path, and the completion state. Product: the relevant screen, user, and task.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-25 - Plan observability

<a id="p-25-plan-observability"></a>

```text
Act as a site reliability engineer. Define the logs, metrics, traces, and alerts needed for the service below. Include request IDs, PII scrubbing, and escalation. Service: the relevant screen, user, and task.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-26 - Design a data model

<a id="p-26-design-a-data-model"></a>

```text
Act as a database architect. Design a schema for the domain below, including tables, keys, constraints, indexes, and retention. Explain trade-offs. Domain: the relevant screen, user, and task.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-27 - Write API documentation

<a id="p-27-write-api-documentation"></a>

```text
Act as a technical writer. Document the API below with authentication, request and response schemas, error codes, rate limits, pagination, versioning, and examples. API: the relevant screen, user, and task.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-28 - Create a content style guide

<a id="p-28-create-a-content-style-guide"></a>

```text
Act as a content strategist. Create a style guide for the product below covering voice, terminology, error messages, empty states, and inclusive language. Product: the relevant screen, user, and task.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-29 - Design a notification strategy

<a id="p-29-design-a-notification-strategy"></a>

```text
Act as a product strategist. Design a notification strategy for the product below across email, push, and in-app channels. Define triggers, frequency caps, and opt-outs. Product: the relevant screen, user, and task.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-30 - Audit dark patterns

<a id="p-30-audit-dark-patterns"></a>

```text
Act as an ethics reviewer. Audit the flow below for dark patterns and manipulative design. Identify each pattern, its harm, and a respectful alternative. Flow: the relevant screen, user, and task.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-31 - Prioritize a backlog

<a id="p-31-prioritize-a-backlog"></a>

```text
Act as a product manager. Priorize the backlog below using user impact, frequency, risk, and effort. Identify the top five items and explain the trade-offs. Backlog: the relevant code.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-32 - Plan a migration

<a id="p-32-plan-a-migration"></a>

```text
Act as a database engineer. Plan a zero-downtime migration for the schema change below, including backward compatibility, backfill, validation, and rollback. Change: the relevant screen, user, and task.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-33 - Design a rate limit

<a id="p-33-design-a-rate-limit"></a>

```text
Act as a backend engineer. Design rate limiting for the endpoint below, including dimensions, limits, response headers, retry behavior, and abuse escalation. Endpoint: the relevant screen, user, and task.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-34 - Improve search relevance

<a id="p-34-improve-search-relevance"></a>

```text
Act as a search engineer. Analyze the search experience below and propose improvements to indexing, tokenization, synonyms, ranking, and zero-result handling. Search: the relevant screen, user, and task.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-35 - Design a trust center

<a id="p-35-design-a-trust-center"></a>

```text
Act as a security and compliance lead. Outline a trust center for the product below covering certifications, subprocessors, data retention, and security practices. Product: the relevant screen, user, and task.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-36 - Write a runbook

<a id="p-36-write-a-runbook"></a>

```text
Act as a site reliability engineer. Write a runbook for the alert below, including impact, diagnosis, mitigation, escalation, and rollback. Alert: the relevant screen, user, and task.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-37 - Audit an AI system

<a id="p-37-audit-an-ai-system"></a>

```text
Act as an AI safety engineer. Audit the AI feature below for prompt injection, data leakage, hallucination, bias, cost, and evaluation gaps. Prioritize risks and propose controls. Feature: the relevant screen, user, and task.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-38 - Design a design system

<a id="p-38-design-a-design-system"></a>

```text
Act as a design systems lead. Define tokens, components, states, documentation, and governance for the product below. Product: the relevant screen, user, and task.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-39 - Plan a research repository

<a id="p-39-plan-a-research-repository"></a>

```text
Act as a UX research operations lead. Design a research repository taxonomy, consent process, and synthesis workflow for a team of the size below. Team: the relevant screen, user, and task.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

### P-40 - Prepare for an incident

<a id="p-40-prepare-for-an-incident"></a>

```text
Act as an incident commander. Create an incident response drill for the scenario below, including roles, injects, decision points, and success criteria. Scenario: the relevant screen, user, and task.
```

**Review before use.** Confirm that the output is consistent with the law, state, or control it references. Reject suggestions that rely on hidden manipulation, inaccessible interaction, or unverified claims.

## Appendix G: Question bank

<a id="appendix-g-question-bank"></a>

The question bank is a study and review tool. Use it to prepare for design critiques, interviews, release reviews, or self-assessment. Each question points to the entry that contains the answer.

### G.1 Law review questions

<a id="g-1-law-review-questions"></a>

#### LAW-01 - Jakob's Law

<a id="law-01-jakob-s-law"></a>

1. **State Jakob's Law in one sentence without using the word usability.**  
   *Answer pointer:* LAW-01 in Volume 2.

2. **Describe a real interface where Jakob's Law is violated and the user pays the cost.**  
   *Answer pointer:* LAW-01 in Volume 2.

3. **What is the strongest evidence for Jakob's Law, and what is its main limitation?**  
   *Answer pointer:* LAW-01 in Volume 2.

4. **How would you measure whether applying Jakob's Law worked?**  
   *Answer pointer:* LAW-01 in Volume 2.

5. **When would it be correct to ignore Jakob's Law?**  
   *Answer pointer:* LAW-01 in Volume 2.

6. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-01 in Volume 2.

#### LAW-02 - Fitts's Law

<a id="law-02-fitts-s-law"></a>

7. **State Fitts's Law in one sentence without using the word usability.**  
   *Answer pointer:* LAW-02 in Volume 2.

8. **Describe a real interface where Fitts's Law is violated and the user pays the cost.**  
   *Answer pointer:* LAW-02 in Volume 2.

9. **What is the strongest evidence for Fitts's Law, and what is its main limitation?**  
   *Answer pointer:* LAW-02 in Volume 2.

10. **How would you measure whether applying Fitts's Law worked?**  
   *Answer pointer:* LAW-02 in Volume 2.

11. **When would it be correct to ignore Fitts's Law?**  
   *Answer pointer:* LAW-02 in Volume 2.

12. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-02 in Volume 2.

#### LAW-03 - Hick's Law

<a id="law-03-hick-s-law"></a>

13. **State Hick's Law in one sentence without using the word usability.**  
   *Answer pointer:* LAW-03 in Volume 2.

14. **Describe a real interface where Hick's Law is violated and the user pays the cost.**  
   *Answer pointer:* LAW-03 in Volume 2.

15. **What is the strongest evidence for Hick's Law, and what is its main limitation?**  
   *Answer pointer:* LAW-03 in Volume 2.

16. **How would you measure whether applying Hick's Law worked?**  
   *Answer pointer:* LAW-03 in Volume 2.

17. **When would it be correct to ignore Hick's Law?**  
   *Answer pointer:* LAW-03 in Volume 2.

18. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-03 in Volume 2.

#### LAW-04 - Miller's Law

<a id="law-04-miller-s-law"></a>

19. **State Miller's Law in one sentence without using the word usability.**  
   *Answer pointer:* LAW-04 in Volume 2.

20. **Describe a real interface where Miller's Law is violated and the user pays the cost.**  
   *Answer pointer:* LAW-04 in Volume 2.

21. **What is the strongest evidence for Miller's Law, and what is its main limitation?**  
   *Answer pointer:* LAW-04 in Volume 2.

22. **How would you measure whether applying Miller's Law worked?**  
   *Answer pointer:* LAW-04 in Volume 2.

23. **When would it be correct to ignore Miller's Law?**  
   *Answer pointer:* LAW-04 in Volume 2.

24. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-04 in Volume 2.

#### LAW-05 - Postel's Law

<a id="law-05-postel-s-law"></a>

25. **State Postel's Law in one sentence without using the word usability.**  
   *Answer pointer:* LAW-05 in Volume 2.

26. **Describe a real interface where Postel's Law is violated and the user pays the cost.**  
   *Answer pointer:* LAW-05 in Volume 2.

27. **What is the strongest evidence for Postel's Law, and what is its main limitation?**  
   *Answer pointer:* LAW-05 in Volume 2.

28. **How would you measure whether applying Postel's Law worked?**  
   *Answer pointer:* LAW-05 in Volume 2.

29. **When would it be correct to ignore Postel's Law?**  
   *Answer pointer:* LAW-05 in Volume 2.

30. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-05 in Volume 2.

#### LAW-06 - Peak-End Rule

<a id="law-06-peak-end-rule"></a>

31. **State Peak-End Rule in one sentence without using the word usability.**  
   *Answer pointer:* LAW-06 in Volume 2.

32. **Describe a real interface where Peak-End Rule is violated and the user pays the cost.**  
   *Answer pointer:* LAW-06 in Volume 2.

33. **What is the strongest evidence for Peak-End Rule, and what is its main limitation?**  
   *Answer pointer:* LAW-06 in Volume 2.

34. **How would you measure whether applying Peak-End Rule worked?**  
   *Answer pointer:* LAW-06 in Volume 2.

35. **When would it be correct to ignore Peak-End Rule?**  
   *Answer pointer:* LAW-06 in Volume 2.

36. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-06 in Volume 2.

#### LAW-07 - Aesthetic-Usability Effect

<a id="law-07-aesthetic-usability-effect"></a>

37. **State Aesthetic-Usability Effect in one sentence without using the word usability.**  
   *Answer pointer:* LAW-07 in Volume 2.

38. **Describe a real interface where Aesthetic-Usability Effect is violated and the user pays the cost.**  
   *Answer pointer:* LAW-07 in Volume 2.

39. **What is the strongest evidence for Aesthetic-Usability Effect, and what is its main limitation?**  
   *Answer pointer:* LAW-07 in Volume 2.

40. **How would you measure whether applying Aesthetic-Usability Effect worked?**  
   *Answer pointer:* LAW-07 in Volume 2.

41. **When would it be correct to ignore Aesthetic-Usability Effect?**  
   *Answer pointer:* LAW-07 in Volume 2.

42. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-07 in Volume 2.

#### LAW-08 - Von Restorff Effect

<a id="law-08-von-restorff-effect"></a>

43. **State Von Restorff Effect in one sentence without using the word usability.**  
   *Answer pointer:* LAW-08 in Volume 2.

44. **Describe a real interface where Von Restorff Effect is violated and the user pays the cost.**  
   *Answer pointer:* LAW-08 in Volume 2.

45. **What is the strongest evidence for Von Restorff Effect, and what is its main limitation?**  
   *Answer pointer:* LAW-08 in Volume 2.

46. **How would you measure whether applying Von Restorff Effect worked?**  
   *Answer pointer:* LAW-08 in Volume 2.

47. **When would it be correct to ignore Von Restorff Effect?**  
   *Answer pointer:* LAW-08 in Volume 2.

48. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-08 in Volume 2.

#### LAW-09 - Tesler's Law

<a id="law-09-tesler-s-law"></a>

49. **State Tesler's Law in one sentence without using the word usability.**  
   *Answer pointer:* LAW-09 in Volume 2.

50. **Describe a real interface where Tesler's Law is violated and the user pays the cost.**  
   *Answer pointer:* LAW-09 in Volume 2.

51. **What is the strongest evidence for Tesler's Law, and what is its main limitation?**  
   *Answer pointer:* LAW-09 in Volume 2.

52. **How would you measure whether applying Tesler's Law worked?**  
   *Answer pointer:* LAW-09 in Volume 2.

53. **When would it be correct to ignore Tesler's Law?**  
   *Answer pointer:* LAW-09 in Volume 2.

54. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-09 in Volume 2.

#### LAW-10 - Doherty Threshold

<a id="law-10-doherty-threshold"></a>

55. **State Doherty Threshold in one sentence without using the word usability.**  
   *Answer pointer:* LAW-10 in Volume 2.

56. **Describe a real interface where Doherty Threshold is violated and the user pays the cost.**  
   *Answer pointer:* LAW-10 in Volume 2.

57. **What is the strongest evidence for Doherty Threshold, and what is its main limitation?**  
   *Answer pointer:* LAW-10 in Volume 2.

58. **How would you measure whether applying Doherty Threshold worked?**  
   *Answer pointer:* LAW-10 in Volume 2.

59. **When would it be correct to ignore Doherty Threshold?**  
   *Answer pointer:* LAW-10 in Volume 2.

60. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-10 in Volume 2.

#### LAW-11 - Goal-Gradient Effect

<a id="law-11-goal-gradient-effect"></a>

61. **State Goal-Gradient Effect in one sentence without using the word usability.**  
   *Answer pointer:* LAW-11 in Volume 2.

62. **Describe a real interface where Goal-Gradient Effect is violated and the user pays the cost.**  
   *Answer pointer:* LAW-11 in Volume 2.

63. **What is the strongest evidence for Goal-Gradient Effect, and what is its main limitation?**  
   *Answer pointer:* LAW-11 in Volume 2.

64. **How would you measure whether applying Goal-Gradient Effect worked?**  
   *Answer pointer:* LAW-11 in Volume 2.

65. **When would it be correct to ignore Goal-Gradient Effect?**  
   *Answer pointer:* LAW-11 in Volume 2.

66. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-11 in Volume 2.

#### LAW-12 - Zeigarnik Effect

<a id="law-12-zeigarnik-effect"></a>

67. **State Zeigarnik Effect in one sentence without using the word usability.**  
   *Answer pointer:* LAW-12 in Volume 2.

68. **Describe a real interface where Zeigarnik Effect is violated and the user pays the cost.**  
   *Answer pointer:* LAW-12 in Volume 2.

69. **What is the strongest evidence for Zeigarnik Effect, and what is its main limitation?**  
   *Answer pointer:* LAW-12 in Volume 2.

70. **How would you measure whether applying Zeigarnik Effect worked?**  
   *Answer pointer:* LAW-12 in Volume 2.

71. **When would it be correct to ignore Zeigarnik Effect?**  
   *Answer pointer:* LAW-12 in Volume 2.

72. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-12 in Volume 2.

#### LAW-13 - Parkinson's Law

<a id="law-13-parkinson-s-law"></a>

73. **State Parkinson's Law in one sentence without using the word usability.**  
   *Answer pointer:* LAW-13 in Volume 2.

74. **Describe a real interface where Parkinson's Law is violated and the user pays the cost.**  
   *Answer pointer:* LAW-13 in Volume 2.

75. **What is the strongest evidence for Parkinson's Law, and what is its main limitation?**  
   *Answer pointer:* LAW-13 in Volume 2.

76. **How would you measure whether applying Parkinson's Law worked?**  
   *Answer pointer:* LAW-13 in Volume 2.

77. **When would it be correct to ignore Parkinson's Law?**  
   *Answer pointer:* LAW-13 in Volume 2.

78. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-13 in Volume 2.

#### LAW-14 - Pareto Principle

<a id="law-14-pareto-principle"></a>

79. **State Pareto Principle in one sentence without using the word usability.**  
   *Answer pointer:* LAW-14 in Volume 2.

80. **Describe a real interface where Pareto Principle is violated and the user pays the cost.**  
   *Answer pointer:* LAW-14 in Volume 2.

81. **What is the strongest evidence for Pareto Principle, and what is its main limitation?**  
   *Answer pointer:* LAW-14 in Volume 2.

82. **How would you measure whether applying Pareto Principle worked?**  
   *Answer pointer:* LAW-14 in Volume 2.

83. **When would it be correct to ignore Pareto Principle?**  
   *Answer pointer:* LAW-14 in Volume 2.

84. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-14 in Volume 2.

#### LAW-15 - Paradox of the Active User

<a id="law-15-paradox-of-the-active-user"></a>

85. **State Paradox of the Active User in one sentence without using the word usability.**  
   *Answer pointer:* LAW-15 in Volume 2.

86. **Describe a real interface where Paradox of the Active User is violated and the user pays the cost.**  
   *Answer pointer:* LAW-15 in Volume 2.

87. **What is the strongest evidence for Paradox of the Active User, and what is its main limitation?**  
   *Answer pointer:* LAW-15 in Volume 2.

88. **How would you measure whether applying Paradox of the Active User worked?**  
   *Answer pointer:* LAW-15 in Volume 2.

89. **When would it be correct to ignore Paradox of the Active User?**  
   *Answer pointer:* LAW-15 in Volume 2.

90. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-15 in Volume 2.

#### LAW-16 - Selective Attention

<a id="law-16-selective-attention"></a>

91. **State Selective Attention in one sentence without using the word usability.**  
   *Answer pointer:* LAW-16 in Volume 2.

92. **Describe a real interface where Selective Attention is violated and the user pays the cost.**  
   *Answer pointer:* LAW-16 in Volume 2.

93. **What is the strongest evidence for Selective Attention, and what is its main limitation?**  
   *Answer pointer:* LAW-16 in Volume 2.

94. **How would you measure whether applying Selective Attention worked?**  
   *Answer pointer:* LAW-16 in Volume 2.

95. **When would it be correct to ignore Selective Attention?**  
   *Answer pointer:* LAW-16 in Volume 2.

96. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-16 in Volume 2.

#### LAW-17 - Cognitive Load Theory

<a id="law-17-cognitive-load-theory"></a>

97. **State Cognitive Load Theory in one sentence without using the word usability.**  
   *Answer pointer:* LAW-17 in Volume 2.

98. **Describe a real interface where Cognitive Load Theory is violated and the user pays the cost.**  
   *Answer pointer:* LAW-17 in Volume 2.

99. **What is the strongest evidence for Cognitive Load Theory, and what is its main limitation?**  
   *Answer pointer:* LAW-17 in Volume 2.

100. **How would you measure whether applying Cognitive Load Theory worked?**  
   *Answer pointer:* LAW-17 in Volume 2.

101. **When would it be correct to ignore Cognitive Load Theory?**  
   *Answer pointer:* LAW-17 in Volume 2.

102. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-17 in Volume 2.

#### LAW-18 - Flow

<a id="law-18-flow"></a>

103. **State Flow in one sentence without using the word usability.**  
   *Answer pointer:* LAW-18 in Volume 2.

104. **Describe a real interface where Flow is violated and the user pays the cost.**  
   *Answer pointer:* LAW-18 in Volume 2.

105. **What is the strongest evidence for Flow, and what is its main limitation?**  
   *Answer pointer:* LAW-18 in Volume 2.

106. **How would you measure whether applying Flow worked?**  
   *Answer pointer:* LAW-18 in Volume 2.

107. **When would it be correct to ignore Flow?**  
   *Answer pointer:* LAW-18 in Volume 2.

108. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-18 in Volume 2.

#### LAW-19 - Gestalt Proximity

<a id="law-19-gestalt-proximity"></a>

109. **State Gestalt Proximity in one sentence without using the word usability.**  
   *Answer pointer:* LAW-19 in Volume 2.

110. **Describe a real interface where Gestalt Proximity is violated and the user pays the cost.**  
   *Answer pointer:* LAW-19 in Volume 2.

111. **What is the strongest evidence for Gestalt Proximity, and what is its main limitation?**  
   *Answer pointer:* LAW-19 in Volume 2.

112. **How would you measure whether applying Gestalt Proximity worked?**  
   *Answer pointer:* LAW-19 in Volume 2.

113. **When would it be correct to ignore Gestalt Proximity?**  
   *Answer pointer:* LAW-19 in Volume 2.

114. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-19 in Volume 2.

#### LAW-20 - Gestalt Similarity

<a id="law-20-gestalt-similarity"></a>

115. **State Gestalt Similarity in one sentence without using the word usability.**  
   *Answer pointer:* LAW-20 in Volume 2.

116. **Describe a real interface where Gestalt Similarity is violated and the user pays the cost.**  
   *Answer pointer:* LAW-20 in Volume 2.

117. **What is the strongest evidence for Gestalt Similarity, and what is its main limitation?**  
   *Answer pointer:* LAW-20 in Volume 2.

118. **How would you measure whether applying Gestalt Similarity worked?**  
   *Answer pointer:* LAW-20 in Volume 2.

119. **When would it be correct to ignore Gestalt Similarity?**  
   *Answer pointer:* LAW-20 in Volume 2.

120. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-20 in Volume 2.

#### LAW-21 - Gestalt Closure

<a id="law-21-gestalt-closure"></a>

121. **State Gestalt Closure in one sentence without using the word usability.**  
   *Answer pointer:* LAW-21 in Volume 2.

122. **Describe a real interface where Gestalt Closure is violated and the user pays the cost.**  
   *Answer pointer:* LAW-21 in Volume 2.

123. **What is the strongest evidence for Gestalt Closure, and what is its main limitation?**  
   *Answer pointer:* LAW-21 in Volume 2.

124. **How would you measure whether applying Gestalt Closure worked?**  
   *Answer pointer:* LAW-21 in Volume 2.

125. **When would it be correct to ignore Gestalt Closure?**  
   *Answer pointer:* LAW-21 in Volume 2.

126. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-21 in Volume 2.

#### LAW-22 - Gestalt Continuity

<a id="law-22-gestalt-continuity"></a>

127. **State Gestalt Continuity in one sentence without using the word usability.**  
   *Answer pointer:* LAW-22 in Volume 2.

128. **Describe a real interface where Gestalt Continuity is violated and the user pays the cost.**  
   *Answer pointer:* LAW-22 in Volume 2.

129. **What is the strongest evidence for Gestalt Continuity, and what is its main limitation?**  
   *Answer pointer:* LAW-22 in Volume 2.

130. **How would you measure whether applying Gestalt Continuity worked?**  
   *Answer pointer:* LAW-22 in Volume 2.

131. **When would it be correct to ignore Gestalt Continuity?**  
   *Answer pointer:* LAW-22 in Volume 2.

132. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-22 in Volume 2.

#### LAW-23 - Gestalt Common Region

<a id="law-23-gestalt-common-region"></a>

133. **State Gestalt Common Region in one sentence without using the word usability.**  
   *Answer pointer:* LAW-23 in Volume 2.

134. **Describe a real interface where Gestalt Common Region is violated and the user pays the cost.**  
   *Answer pointer:* LAW-23 in Volume 2.

135. **What is the strongest evidence for Gestalt Common Region, and what is its main limitation?**  
   *Answer pointer:* LAW-23 in Volume 2.

136. **How would you measure whether applying Gestalt Common Region worked?**  
   *Answer pointer:* LAW-23 in Volume 2.

137. **When would it be correct to ignore Gestalt Common Region?**  
   *Answer pointer:* LAW-23 in Volume 2.

138. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-23 in Volume 2.

#### LAW-24 - Gestalt Figure/Ground

<a id="law-24-gestalt-figure-ground"></a>

139. **State Gestalt Figure/Ground in one sentence without using the word usability.**  
   *Answer pointer:* LAW-24 in Volume 2.

140. **Describe a real interface where Gestalt Figure/Ground is violated and the user pays the cost.**  
   *Answer pointer:* LAW-24 in Volume 2.

141. **What is the strongest evidence for Gestalt Figure/Ground, and what is its main limitation?**  
   *Answer pointer:* LAW-24 in Volume 2.

142. **How would you measure whether applying Gestalt Figure/Ground worked?**  
   *Answer pointer:* LAW-24 in Volume 2.

143. **When would it be correct to ignore Gestalt Figure/Ground?**  
   *Answer pointer:* LAW-24 in Volume 2.

144. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-24 in Volume 2.

#### LAW-25 - Gestalt Uniform Connectedness

<a id="law-25-gestalt-uniform-connectedness"></a>

145. **State Gestalt Uniform Connectedness in one sentence without using the word usability.**  
   *Answer pointer:* LAW-25 in Volume 2.

146. **Describe a real interface where Gestalt Uniform Connectedness is violated and the user pays the cost.**  
   *Answer pointer:* LAW-25 in Volume 2.

147. **What is the strongest evidence for Gestalt Uniform Connectedness, and what is its main limitation?**  
   *Answer pointer:* LAW-25 in Volume 2.

148. **How would you measure whether applying Gestalt Uniform Connectedness worked?**  
   *Answer pointer:* LAW-25 in Volume 2.

149. **When would it be correct to ignore Gestalt Uniform Connectedness?**  
   *Answer pointer:* LAW-25 in Volume 2.

150. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-25 in Volume 2.

#### LAW-26 - Gestalt Common Fate

<a id="law-26-gestalt-common-fate"></a>

151. **State Gestalt Common Fate in one sentence without using the word usability.**  
   *Answer pointer:* LAW-26 in Volume 2.

152. **Describe a real interface where Gestalt Common Fate is violated and the user pays the cost.**  
   *Answer pointer:* LAW-26 in Volume 2.

153. **What is the strongest evidence for Gestalt Common Fate, and what is its main limitation?**  
   *Answer pointer:* LAW-26 in Volume 2.

154. **How would you measure whether applying Gestalt Common Fate worked?**  
   *Answer pointer:* LAW-26 in Volume 2.

155. **When would it be correct to ignore Gestalt Common Fate?**  
   *Answer pointer:* LAW-26 in Volume 2.

156. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-26 in Volume 2.

#### LAW-27 - Gestalt Symmetry

<a id="law-27-gestalt-symmetry"></a>

157. **State Gestalt Symmetry in one sentence without using the word usability.**  
   *Answer pointer:* LAW-27 in Volume 2.

158. **Describe a real interface where Gestalt Symmetry is violated and the user pays the cost.**  
   *Answer pointer:* LAW-27 in Volume 2.

159. **What is the strongest evidence for Gestalt Symmetry, and what is its main limitation?**  
   *Answer pointer:* LAW-27 in Volume 2.

160. **How would you measure whether applying Gestalt Symmetry worked?**  
   *Answer pointer:* LAW-27 in Volume 2.

161. **When would it be correct to ignore Gestalt Symmetry?**  
   *Answer pointer:* LAW-27 in Volume 2.

162. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-27 in Volume 2.

#### LAW-28 - Gestalt Past Experience

<a id="law-28-gestalt-past-experience"></a>

163. **State Gestalt Past Experience in one sentence without using the word usability.**  
   *Answer pointer:* LAW-28 in Volume 2.

164. **Describe a real interface where Gestalt Past Experience is violated and the user pays the cost.**  
   *Answer pointer:* LAW-28 in Volume 2.

165. **What is the strongest evidence for Gestalt Past Experience, and what is its main limitation?**  
   *Answer pointer:* LAW-28 in Volume 2.

166. **How would you measure whether applying Gestalt Past Experience worked?**  
   *Answer pointer:* LAW-28 in Volume 2.

167. **When would it be correct to ignore Gestalt Past Experience?**  
   *Answer pointer:* LAW-28 in Volume 2.

168. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-28 in Volume 2.

#### LAW-29 - Prägnanz (Occam's Razor for perception)

<a id="law-29-pr-gnanz-occam-s-razor-for-perception"></a>

169. **State Prägnanz (Occam's Razor for perception) in one sentence without using the word usability.**  
   *Answer pointer:* LAW-29 in Volume 2.

170. **Describe a real interface where Prägnanz (Occam's Razor for perception) is violated and the user pays the cost.**  
   *Answer pointer:* LAW-29 in Volume 2.

171. **What is the strongest evidence for Prägnanz (Occam's Razor for perception), and what is its main limitation?**  
   *Answer pointer:* LAW-29 in Volume 2.

172. **How would you measure whether applying Prägnanz (Occam's Razor for perception) worked?**  
   *Answer pointer:* LAW-29 in Volume 2.

173. **When would it be correct to ignore Prägnanz (Occam's Razor for perception)?**  
   *Answer pointer:* LAW-29 in Volume 2.

174. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-29 in Volume 2.

#### LAW-30 - Serial Position Effect

<a id="law-30-serial-position-effect"></a>

175. **State Serial Position Effect in one sentence without using the word usability.**  
   *Answer pointer:* LAW-30 in Volume 2.

176. **Describe a real interface where Serial Position Effect is violated and the user pays the cost.**  
   *Answer pointer:* LAW-30 in Volume 2.

177. **What is the strongest evidence for Serial Position Effect, and what is its main limitation?**  
   *Answer pointer:* LAW-30 in Volume 2.

178. **How would you measure whether applying Serial Position Effect worked?**  
   *Answer pointer:* LAW-30 in Volume 2.

179. **When would it be correct to ignore Serial Position Effect?**  
   *Answer pointer:* LAW-30 in Volume 2.

180. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-30 in Volume 2.

#### LAW-31 - Anchoring and Adjustment

<a id="law-31-anchoring-and-adjustment"></a>

181. **State Anchoring and Adjustment in one sentence without using the word usability.**  
   *Answer pointer:* LAW-31 in Volume 2.

182. **Describe a real interface where Anchoring and Adjustment is violated and the user pays the cost.**  
   *Answer pointer:* LAW-31 in Volume 2.

183. **What is the strongest evidence for Anchoring and Adjustment, and what is its main limitation?**  
   *Answer pointer:* LAW-31 in Volume 2.

184. **How would you measure whether applying Anchoring and Adjustment worked?**  
   *Answer pointer:* LAW-31 in Volume 2.

185. **When would it be correct to ignore Anchoring and Adjustment?**  
   *Answer pointer:* LAW-31 in Volume 2.

186. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-31 in Volume 2.

#### LAW-32 - Loss Aversion

<a id="law-32-loss-aversion"></a>

187. **State Loss Aversion in one sentence without using the word usability.**  
   *Answer pointer:* LAW-32 in Volume 2.

188. **Describe a real interface where Loss Aversion is violated and the user pays the cost.**  
   *Answer pointer:* LAW-32 in Volume 2.

189. **What is the strongest evidence for Loss Aversion, and what is its main limitation?**  
   *Answer pointer:* LAW-32 in Volume 2.

190. **How would you measure whether applying Loss Aversion worked?**  
   *Answer pointer:* LAW-32 in Volume 2.

191. **When would it be correct to ignore Loss Aversion?**  
   *Answer pointer:* LAW-32 in Volume 2.

192. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-32 in Volume 2.

#### LAW-33 - Social Proof

<a id="law-33-social-proof"></a>

193. **State Social Proof in one sentence without using the word usability.**  
   *Answer pointer:* LAW-33 in Volume 2.

194. **Describe a real interface where Social Proof is violated and the user pays the cost.**  
   *Answer pointer:* LAW-33 in Volume 2.

195. **What is the strongest evidence for Social Proof, and what is its main limitation?**  
   *Answer pointer:* LAW-33 in Volume 2.

196. **How would you measure whether applying Social Proof worked?**  
   *Answer pointer:* LAW-33 in Volume 2.

197. **When would it be correct to ignore Social Proof?**  
   *Answer pointer:* LAW-33 in Volume 2.

198. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-33 in Volume 2.

#### LAW-34 - Goodhart's Law

<a id="law-34-goodhart-s-law"></a>

199. **State Goodhart's Law in one sentence without using the word usability.**  
   *Answer pointer:* LAW-34 in Volume 2.

200. **Describe a real interface where Goodhart's Law is violated and the user pays the cost.**  
   *Answer pointer:* LAW-34 in Volume 2.

201. **What is the strongest evidence for Goodhart's Law, and what is its main limitation?**  
   *Answer pointer:* LAW-34 in Volume 2.

202. **How would you measure whether applying Goodhart's Law worked?**  
   *Answer pointer:* LAW-34 in Volume 2.

203. **When would it be correct to ignore Goodhart's Law?**  
   *Answer pointer:* LAW-34 in Volume 2.

204. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-34 in Volume 2.

#### LAW-35 - Hyrum's Law

<a id="law-35-hyrum-s-law"></a>

205. **State Hyrum's Law in one sentence without using the word usability.**  
   *Answer pointer:* LAW-35 in Volume 2.

206. **Describe a real interface where Hyrum's Law is violated and the user pays the cost.**  
   *Answer pointer:* LAW-35 in Volume 2.

207. **What is the strongest evidence for Hyrum's Law, and what is its main limitation?**  
   *Answer pointer:* LAW-35 in Volume 2.

208. **How would you measure whether applying Hyrum's Law worked?**  
   *Answer pointer:* LAW-35 in Volume 2.

209. **When would it be correct to ignore Hyrum's Law?**  
   *Answer pointer:* LAW-35 in Volume 2.

210. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-35 in Volume 2.

#### LAW-36 - Chesterton's Fence

<a id="law-36-chesterton-s-fence"></a>

211. **State Chesterton's Fence in one sentence without using the word usability.**  
   *Answer pointer:* LAW-36 in Volume 2.

212. **Describe a real interface where Chesterton's Fence is violated and the user pays the cost.**  
   *Answer pointer:* LAW-36 in Volume 2.

213. **What is the strongest evidence for Chesterton's Fence, and what is its main limitation?**  
   *Answer pointer:* LAW-36 in Volume 2.

214. **How would you measure whether applying Chesterton's Fence worked?**  
   *Answer pointer:* LAW-36 in Volume 2.

215. **When would it be correct to ignore Chesterton's Fence?**  
   *Answer pointer:* LAW-36 in Volume 2.

216. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-36 in Volume 2.

#### LAW-37 - Conway's Law

<a id="law-37-conway-s-law"></a>

217. **State Conway's Law in one sentence without using the word usability.**  
   *Answer pointer:* LAW-37 in Volume 2.

218. **Describe a real interface where Conway's Law is violated and the user pays the cost.**  
   *Answer pointer:* LAW-37 in Volume 2.

219. **What is the strongest evidence for Conway's Law, and what is its main limitation?**  
   *Answer pointer:* LAW-37 in Volume 2.

220. **How would you measure whether applying Conway's Law worked?**  
   *Answer pointer:* LAW-37 in Volume 2.

221. **When would it be correct to ignore Conway's Law?**  
   *Answer pointer:* LAW-37 in Volume 2.

222. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-37 in Volume 2.

#### LAW-38 - Brooks's Law

<a id="law-38-brooks-s-law"></a>

223. **State Brooks's Law in one sentence without using the word usability.**  
   *Answer pointer:* LAW-38 in Volume 2.

224. **Describe a real interface where Brooks's Law is violated and the user pays the cost.**  
   *Answer pointer:* LAW-38 in Volume 2.

225. **What is the strongest evidence for Brooks's Law, and what is its main limitation?**  
   *Answer pointer:* LAW-38 in Volume 2.

226. **How would you measure whether applying Brooks's Law worked?**  
   *Answer pointer:* LAW-38 in Volume 2.

227. **When would it be correct to ignore Brooks's Law?**  
   *Answer pointer:* LAW-38 in Volume 2.

228. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-38 in Volume 2.

#### LAW-39 - Hofstadter's Law

<a id="law-39-hofstadter-s-law"></a>

229. **State Hofstadter's Law in one sentence without using the word usability.**  
   *Answer pointer:* LAW-39 in Volume 2.

230. **Describe a real interface where Hofstadter's Law is violated and the user pays the cost.**  
   *Answer pointer:* LAW-39 in Volume 2.

231. **What is the strongest evidence for Hofstadter's Law, and what is its main limitation?**  
   *Answer pointer:* LAW-39 in Volume 2.

232. **How would you measure whether applying Hofstadter's Law worked?**  
   *Answer pointer:* LAW-39 in Volume 2.

233. **When would it be correct to ignore Hofstadter's Law?**  
   *Answer pointer:* LAW-39 in Volume 2.

234. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-39 in Volume 2.

#### LAW-40 - Mere Exposure Effect

<a id="law-40-mere-exposure-effect"></a>

235. **State Mere Exposure Effect in one sentence without using the word usability.**  
   *Answer pointer:* LAW-40 in Volume 2.

236. **Describe a real interface where Mere Exposure Effect is violated and the user pays the cost.**  
   *Answer pointer:* LAW-40 in Volume 2.

237. **What is the strongest evidence for Mere Exposure Effect, and what is its main limitation?**  
   *Answer pointer:* LAW-40 in Volume 2.

238. **How would you measure whether applying Mere Exposure Effect worked?**  
   *Answer pointer:* LAW-40 in Volume 2.

239. **When would it be correct to ignore Mere Exposure Effect?**  
   *Answer pointer:* LAW-40 in Volume 2.

240. **Which of your current screens is most exposed to this principle?**  
   *Answer pointer:* LAW-40 in Volume 2.

### G.2 UI state review questions

<a id="g-2-ui-state-review-questions"></a>

#### STATE-01 - Empty State

<a id="state-01-empty-state"></a>

241. **When exactly does Empty State appear, and what condition must be true?**  
   *Answer pointer:* STATE-01 in Volume 3.

242. **What are the three anatomy elements of Empty State?**  
   *Answer pointer:* STATE-01 in Volume 3.

243. **What is the most common mistake teams make with Empty State?**  
   *Answer pointer:* STATE-01 in Volume 3.

244. **How would you test Empty State with a screen reader?**  
   *Answer pointer:* STATE-01 in Volume 3.

#### STATE-02 - Loading State

<a id="state-02-loading-state"></a>

245. **When exactly does Loading State appear, and what condition must be true?**  
   *Answer pointer:* STATE-02 in Volume 3.

246. **What are the three anatomy elements of Loading State?**  
   *Answer pointer:* STATE-02 in Volume 3.

247. **What is the most common mistake teams make with Loading State?**  
   *Answer pointer:* STATE-02 in Volume 3.

248. **How would you test Loading State with a screen reader?**  
   *Answer pointer:* STATE-02 in Volume 3.

#### STATE-03 - Saving State

<a id="state-03-saving-state"></a>

249. **When exactly does Saving State appear, and what condition must be true?**  
   *Answer pointer:* STATE-03 in Volume 3.

250. **What are the three anatomy elements of Saving State?**  
   *Answer pointer:* STATE-03 in Volume 3.

251. **What is the most common mistake teams make with Saving State?**  
   *Answer pointer:* STATE-03 in Volume 3.

252. **How would you test Saving State with a screen reader?**  
   *Answer pointer:* STATE-03 in Volume 3.

#### STATE-04 - Progress State

<a id="state-04-progress-state"></a>

253. **When exactly does Progress State appear, and what condition must be true?**  
   *Answer pointer:* STATE-04 in Volume 3.

254. **What are the three anatomy elements of Progress State?**  
   *Answer pointer:* STATE-04 in Volume 3.

255. **What is the most common mistake teams make with Progress State?**  
   *Answer pointer:* STATE-04 in Volume 3.

256. **How would you test Progress State with a screen reader?**  
   *Answer pointer:* STATE-04 in Volume 3.

#### STATE-05 - Error State

<a id="state-05-error-state"></a>

257. **When exactly does Error State appear, and what condition must be true?**  
   *Answer pointer:* STATE-05 in Volume 3.

258. **What are the three anatomy elements of Error State?**  
   *Answer pointer:* STATE-05 in Volume 3.

259. **What is the most common mistake teams make with Error State?**  
   *Answer pointer:* STATE-05 in Volume 3.

260. **How would you test Error State with a screen reader?**  
   *Answer pointer:* STATE-05 in Volume 3.

#### STATE-06 - Permission Denied

<a id="state-06-permission-denied"></a>

261. **When exactly does Permission Denied appear, and what condition must be true?**  
   *Answer pointer:* STATE-06 in Volume 3.

262. **What are the three anatomy elements of Permission Denied?**  
   *Answer pointer:* STATE-06 in Volume 3.

263. **What is the most common mistake teams make with Permission Denied?**  
   *Answer pointer:* STATE-06 in Volume 3.

264. **How would you test Permission Denied with a screen reader?**  
   *Answer pointer:* STATE-06 in Volume 3.

#### STATE-07 - Success State

<a id="state-07-success-state"></a>

265. **When exactly does Success State appear, and what condition must be true?**  
   *Answer pointer:* STATE-07 in Volume 3.

266. **What are the three anatomy elements of Success State?**  
   *Answer pointer:* STATE-07 in Volume 3.

267. **What is the most common mistake teams make with Success State?**  
   *Answer pointer:* STATE-07 in Volume 3.

268. **How would you test Success State with a screen reader?**  
   *Answer pointer:* STATE-07 in Volume 3.

#### STATE-08 - No Results State

<a id="state-08-no-results-state"></a>

269. **When exactly does No Results State appear, and what condition must be true?**  
   *Answer pointer:* STATE-08 in Volume 3.

270. **What are the three anatomy elements of No Results State?**  
   *Answer pointer:* STATE-08 in Volume 3.

271. **What is the most common mistake teams make with No Results State?**  
   *Answer pointer:* STATE-08 in Volume 3.

272. **How would you test No Results State with a screen reader?**  
   *Answer pointer:* STATE-08 in Volume 3.

#### STATE-09 - Validation State

<a id="state-09-validation-state"></a>

273. **When exactly does Validation State appear, and what condition must be true?**  
   *Answer pointer:* STATE-09 in Volume 3.

274. **What are the three anatomy elements of Validation State?**  
   *Answer pointer:* STATE-09 in Volume 3.

275. **What is the most common mistake teams make with Validation State?**  
   *Answer pointer:* STATE-09 in Volume 3.

276. **How would you test Validation State with a screen reader?**  
   *Answer pointer:* STATE-09 in Volume 3.

#### STATE-10 - Warning State

<a id="state-10-warning-state"></a>

277. **When exactly does Warning State appear, and what condition must be true?**  
   *Answer pointer:* STATE-10 in Volume 3.

278. **What are the three anatomy elements of Warning State?**  
   *Answer pointer:* STATE-10 in Volume 3.

279. **What is the most common mistake teams make with Warning State?**  
   *Answer pointer:* STATE-10 in Volume 3.

280. **How would you test Warning State with a screen reader?**  
   *Answer pointer:* STATE-10 in Volume 3.

#### STATE-11 - Offline State

<a id="state-11-offline-state"></a>

281. **When exactly does Offline State appear, and what condition must be true?**  
   *Answer pointer:* STATE-11 in Volume 3.

282. **What are the three anatomy elements of Offline State?**  
   *Answer pointer:* STATE-11 in Volume 3.

283. **What is the most common mistake teams make with Offline State?**  
   *Answer pointer:* STATE-11 in Volume 3.

284. **How would you test Offline State with a screen reader?**  
   *Answer pointer:* STATE-11 in Volume 3.

#### STATE-12 - Reconnecting State

<a id="state-12-reconnecting-state"></a>

285. **When exactly does Reconnecting State appear, and what condition must be true?**  
   *Answer pointer:* STATE-12 in Volume 3.

286. **What are the three anatomy elements of Reconnecting State?**  
   *Answer pointer:* STATE-12 in Volume 3.

287. **What is the most common mistake teams make with Reconnecting State?**  
   *Answer pointer:* STATE-12 in Volume 3.

288. **How would you test Reconnecting State with a screen reader?**  
   *Answer pointer:* STATE-12 in Volume 3.

#### STATE-13 - Session Expired

<a id="state-13-session-expired"></a>

289. **When exactly does Session Expired appear, and what condition must be true?**  
   *Answer pointer:* STATE-13 in Volume 3.

290. **What are the three anatomy elements of Session Expired?**  
   *Answer pointer:* STATE-13 in Volume 3.

291. **What is the most common mistake teams make with Session Expired?**  
   *Answer pointer:* STATE-13 in Volume 3.

292. **How would you test Session Expired with a screen reader?**  
   *Answer pointer:* STATE-13 in Volume 3.

#### STATE-14 - Unsaved Changes

<a id="state-14-unsaved-changes"></a>

293. **When exactly does Unsaved Changes appear, and what condition must be true?**  
   *Answer pointer:* STATE-14 in Volume 3.

294. **What are the three anatomy elements of Unsaved Changes?**  
   *Answer pointer:* STATE-14 in Volume 3.

295. **What is the most common mistake teams make with Unsaved Changes?**  
   *Answer pointer:* STATE-14 in Volume 3.

296. **How would you test Unsaved Changes with a screen reader?**  
   *Answer pointer:* STATE-14 in Volume 3.

#### STATE-15 - Partial Success

<a id="state-15-partial-success"></a>

297. **When exactly does Partial Success appear, and what condition must be true?**  
   *Answer pointer:* STATE-15 in Volume 3.

298. **What are the three anatomy elements of Partial Success?**  
   *Answer pointer:* STATE-15 in Volume 3.

299. **What is the most common mistake teams make with Partial Success?**  
   *Answer pointer:* STATE-15 in Volume 3.

300. **How would you test Partial Success with a screen reader?**  
   *Answer pointer:* STATE-15 in Volume 3.

#### STATE-16 - Disabled State

<a id="state-16-disabled-state"></a>

301. **When exactly does Disabled State appear, and what condition must be true?**  
   *Answer pointer:* STATE-16 in Volume 3.

302. **What are the three anatomy elements of Disabled State?**  
   *Answer pointer:* STATE-16 in Volume 3.

303. **What is the most common mistake teams make with Disabled State?**  
   *Answer pointer:* STATE-16 in Volume 3.

304. **How would you test Disabled State with a screen reader?**  
   *Answer pointer:* STATE-16 in Volume 3.

#### STATE-17 - Confirmation State

<a id="state-17-confirmation-state"></a>

305. **When exactly does Confirmation State appear, and what condition must be true?**  
   *Answer pointer:* STATE-17 in Volume 3.

306. **What are the three anatomy elements of Confirmation State?**  
   *Answer pointer:* STATE-17 in Volume 3.

307. **What is the most common mistake teams make with Confirmation State?**  
   *Answer pointer:* STATE-17 in Volume 3.

308. **How would you test Confirmation State with a screen reader?**  
   *Answer pointer:* STATE-17 in Volume 3.

#### STATE-18 - Timeout State

<a id="state-18-timeout-state"></a>

309. **When exactly does Timeout State appear, and what condition must be true?**  
   *Answer pointer:* STATE-18 in Volume 3.

310. **What are the three anatomy elements of Timeout State?**  
   *Answer pointer:* STATE-18 in Volume 3.

311. **What is the most common mistake teams make with Timeout State?**  
   *Answer pointer:* STATE-18 in Volume 3.

312. **How would you test Timeout State with a screen reader?**  
   *Answer pointer:* STATE-18 in Volume 3.

#### STATE-19 - Conflict State

<a id="state-19-conflict-state"></a>

313. **When exactly does Conflict State appear, and what condition must be true?**  
   *Answer pointer:* STATE-19 in Volume 3.

314. **What are the three anatomy elements of Conflict State?**  
   *Answer pointer:* STATE-19 in Volume 3.

315. **What is the most common mistake teams make with Conflict State?**  
   *Answer pointer:* STATE-19 in Volume 3.

316. **How would you test Conflict State with a screen reader?**  
   *Answer pointer:* STATE-19 in Volume 3.

#### STATE-20 - Upload / Download State

<a id="state-20-upload-download-state"></a>

317. **When exactly does Upload / Download State appear, and what condition must be true?**  
   *Answer pointer:* STATE-20 in Volume 3.

318. **What are the three anatomy elements of Upload / Download State?**  
   *Answer pointer:* STATE-20 in Volume 3.

319. **What is the most common mistake teams make with Upload / Download State?**  
   *Answer pointer:* STATE-20 in Volume 3.

320. **How would you test Upload / Download State with a screen reader?**  
   *Answer pointer:* STATE-20 in Volume 3.

#### STATE-21 - Background Processing

<a id="state-21-background-processing"></a>

321. **When exactly does Background Processing appear, and what condition must be true?**  
   *Answer pointer:* STATE-21 in Volume 3.

322. **What are the three anatomy elements of Background Processing?**  
   *Answer pointer:* STATE-21 in Volume 3.

323. **What is the most common mistake teams make with Background Processing?**  
   *Answer pointer:* STATE-21 in Volume 3.

324. **How would you test Background Processing with a screen reader?**  
   *Answer pointer:* STATE-21 in Volume 3.

#### STATE-22 - Cancelled State

<a id="state-22-cancelled-state"></a>

325. **When exactly does Cancelled State appear, and what condition must be true?**  
   *Answer pointer:* STATE-22 in Volume 3.

326. **What are the three anatomy elements of Cancelled State?**  
   *Answer pointer:* STATE-22 in Volume 3.

327. **What is the most common mistake teams make with Cancelled State?**  
   *Answer pointer:* STATE-22 in Volume 3.

328. **How would you test Cancelled State with a screen reader?**  
   *Answer pointer:* STATE-22 in Volume 3.

#### STATE-23 - Maintenance State

<a id="state-23-maintenance-state"></a>

329. **When exactly does Maintenance State appear, and what condition must be true?**  
   *Answer pointer:* STATE-23 in Volume 3.

330. **What are the three anatomy elements of Maintenance State?**  
   *Answer pointer:* STATE-23 in Volume 3.

331. **What is the most common mistake teams make with Maintenance State?**  
   *Answer pointer:* STATE-23 in Volume 3.

332. **How would you test Maintenance State with a screen reader?**  
   *Answer pointer:* STATE-23 in Volume 3.

#### STATE-24 - First-Time User

<a id="state-24-first-time-user"></a>

333. **When exactly does First-Time User appear, and what condition must be true?**  
   *Answer pointer:* STATE-24 in Volume 3.

334. **What are the three anatomy elements of First-Time User?**  
   *Answer pointer:* STATE-24 in Volume 3.

335. **What is the most common mistake teams make with First-Time User?**  
   *Answer pointer:* STATE-24 in Volume 3.

336. **How would you test First-Time User with a screen reader?**  
   *Answer pointer:* STATE-24 in Volume 3.

#### STATE-25 - Completion State

<a id="state-25-completion-state"></a>

337. **When exactly does Completion State appear, and what condition must be true?**  
   *Answer pointer:* STATE-25 in Volume 3.

338. **What are the three anatomy elements of Completion State?**  
   *Answer pointer:* STATE-25 in Volume 3.

339. **What is the most common mistake teams make with Completion State?**  
   *Answer pointer:* STATE-25 in Volume 3.

340. **How would you test Completion State with a screen reader?**  
   *Answer pointer:* STATE-25 in Volume 3.

#### STATE-26 - Hover / Focus / Pressed

<a id="state-26-hover-focus-pressed"></a>

341. **When exactly does Hover / Focus / Pressed appear, and what condition must be true?**  
   *Answer pointer:* STATE-26 in Volume 3.

342. **What are the three anatomy elements of Hover / Focus / Pressed?**  
   *Answer pointer:* STATE-26 in Volume 3.

343. **What is the most common mistake teams make with Hover / Focus / Pressed?**  
   *Answer pointer:* STATE-26 in Volume 3.

344. **How would you test Hover / Focus / Pressed with a screen reader?**  
   *Answer pointer:* STATE-26 in Volume 3.

#### STATE-27 - Instant Update & Undo (Optimistic UI)

<a id="state-27-instant-update-undo-optimistic-ui"></a>

345. **When exactly does Instant Update & Undo (Optimistic UI) appear, and what condition must be true?**  
   *Answer pointer:* STATE-27 in Volume 3.

346. **What are the three anatomy elements of Instant Update & Undo (Optimistic UI)?**  
   *Answer pointer:* STATE-27 in Volume 3.

347. **What is the most common mistake teams make with Instant Update & Undo (Optimistic UI)?**  
   *Answer pointer:* STATE-27 in Volume 3.

348. **How would you test Instant Update & Undo (Optimistic UI) with a screen reader?**  
   *Answer pointer:* STATE-27 in Volume 3.

#### STATE-28 - Undo State

<a id="state-28-undo-state"></a>

349. **When exactly does Undo State appear, and what condition must be true?**  
   *Answer pointer:* STATE-28 in Volume 3.

350. **What are the three anatomy elements of Undo State?**  
   *Answer pointer:* STATE-28 in Volume 3.

351. **What is the most common mistake teams make with Undo State?**  
   *Answer pointer:* STATE-28 in Volume 3.

352. **How would you test Undo State with a screen reader?**  
   *Answer pointer:* STATE-28 in Volume 3.

#### STATE-29 - Too Many Requests

<a id="state-29-too-many-requests"></a>

353. **When exactly does Too Many Requests appear, and what condition must be true?**  
   *Answer pointer:* STATE-29 in Volume 3.

354. **What are the three anatomy elements of Too Many Requests?**  
   *Answer pointer:* STATE-29 in Volume 3.

355. **What is the most common mistake teams make with Too Many Requests?**  
   *Answer pointer:* STATE-29 in Volume 3.

356. **How would you test Too Many Requests with a screen reader?**  
   *Answer pointer:* STATE-29 in Volume 3.

#### STATE-30 - Waiting in Queue

<a id="state-30-waiting-in-queue"></a>

357. **When exactly does Waiting in Queue appear, and what condition must be true?**  
   *Answer pointer:* STATE-30 in Volume 3.

358. **What are the three anatomy elements of Waiting in Queue?**  
   *Answer pointer:* STATE-30 in Volume 3.

359. **What is the most common mistake teams make with Waiting in Queue?**  
   *Answer pointer:* STATE-30 in Volume 3.

360. **How would you test Waiting in Queue with a screen reader?**  
   *Answer pointer:* STATE-30 in Volume 3.

#### STATE-31 - Old Data State

<a id="state-31-old-data-state"></a>

361. **When exactly does Old Data State appear, and what condition must be true?**  
   *Answer pointer:* STATE-31 in Volume 3.

362. **What are the three anatomy elements of Old Data State?**  
   *Answer pointer:* STATE-31 in Volume 3.

363. **What is the most common mistake teams make with Old Data State?**  
   *Answer pointer:* STATE-31 in Volume 3.

364. **How would you test Old Data State with a screen reader?**  
   *Answer pointer:* STATE-31 in Volume 3.

#### STATE-32 - Sync State

<a id="state-32-sync-state"></a>

365. **When exactly does Sync State appear, and what condition must be true?**  
   *Answer pointer:* STATE-32 in Volume 3.

366. **What are the three anatomy elements of Sync State?**  
   *Answer pointer:* STATE-32 in Volume 3.

367. **What is the most common mistake teams make with Sync State?**  
   *Answer pointer:* STATE-32 in Volume 3.

368. **How would you test Sync State with a screen reader?**  
   *Answer pointer:* STATE-32 in Volume 3.

#### STATE-33 - Multi-Step Form

<a id="state-33-multi-step-form"></a>

369. **When exactly does Multi-Step Form appear, and what condition must be true?**  
   *Answer pointer:* STATE-33 in Volume 3.

370. **What are the three anatomy elements of Multi-Step Form?**  
   *Answer pointer:* STATE-33 in Volume 3.

371. **What is the most common mistake teams make with Multi-Step Form?**  
   *Answer pointer:* STATE-33 in Volume 3.

372. **How would you test Multi-Step Form with a screen reader?**  
   *Answer pointer:* STATE-33 in Volume 3.

#### STATE-34 - Accessibility State

<a id="state-34-accessibility-state"></a>

373. **When exactly does Accessibility State appear, and what condition must be true?**  
   *Answer pointer:* STATE-34 in Volume 3.

374. **What are the three anatomy elements of Accessibility State?**  
   *Answer pointer:* STATE-34 in Volume 3.

375. **What is the most common mistake teams make with Accessibility State?**  
   *Answer pointer:* STATE-34 in Volume 3.

376. **How would you test Accessibility State with a screen reader?**  
   *Answer pointer:* STATE-34 in Volume 3.

#### STATE-35 - Update Required

<a id="state-35-update-required"></a>

377. **When exactly does Update Required appear, and what condition must be true?**  
   *Answer pointer:* STATE-35 in Volume 3.

378. **What are the three anatomy elements of Update Required?**  
   *Answer pointer:* STATE-35 in Volume 3.

379. **What is the most common mistake teams make with Update Required?**  
   *Answer pointer:* STATE-35 in Volume 3.

380. **How would you test Update Required with a screen reader?**  
   *Answer pointer:* STATE-35 in Volume 3.

#### STATE-36 - Deferred Deep Link

<a id="state-36-deferred-deep-link"></a>

381. **When exactly does Deferred Deep Link appear, and what condition must be true?**  
   *Answer pointer:* STATE-36 in Volume 3.

382. **What are the three anatomy elements of Deferred Deep Link?**  
   *Answer pointer:* STATE-36 in Volume 3.

383. **What is the most common mistake teams make with Deferred Deep Link?**  
   *Answer pointer:* STATE-36 in Volume 3.

384. **How would you test Deferred Deep Link with a screen reader?**  
   *Answer pointer:* STATE-36 in Volume 3.

#### STATE-37 - OS Permission Primer

<a id="state-37-os-permission-primer"></a>

385. **When exactly does OS Permission Primer appear, and what condition must be true?**  
   *Answer pointer:* STATE-37 in Volume 3.

386. **What are the three anatomy elements of OS Permission Primer?**  
   *Answer pointer:* STATE-37 in Volume 3.

387. **What is the most common mistake teams make with OS Permission Primer?**  
   *Answer pointer:* STATE-37 in Volume 3.

388. **How would you test OS Permission Primer with a screen reader?**  
   *Answer pointer:* STATE-37 in Volume 3.

#### STATE-38 - Quota / Credit Exhausted

<a id="state-38-quota-credit-exhausted"></a>

389. **When exactly does Quota / Credit Exhausted appear, and what condition must be true?**  
   *Answer pointer:* STATE-38 in Volume 3.

390. **What are the three anatomy elements of Quota / Credit Exhausted?**  
   *Answer pointer:* STATE-38 in Volume 3.

391. **What is the most common mistake teams make with Quota / Credit Exhausted?**  
   *Answer pointer:* STATE-38 in Volume 3.

392. **How would you test Quota / Credit Exhausted with a screen reader?**  
   *Answer pointer:* STATE-38 in Volume 3.

#### STATE-39 - Read-Only Mode

<a id="state-39-read-only-mode"></a>

393. **When exactly does Read-Only Mode appear, and what condition must be true?**  
   *Answer pointer:* STATE-39 in Volume 3.

394. **What are the three anatomy elements of Read-Only Mode?**  
   *Answer pointer:* STATE-39 in Volume 3.

395. **What is the most common mistake teams make with Read-Only Mode?**  
   *Answer pointer:* STATE-39 in Volume 3.

396. **How would you test Read-Only Mode with a screen reader?**  
   *Answer pointer:* STATE-39 in Volume 3.

#### STATE-40 - Deprecation & Sunset Notice

<a id="state-40-deprecation-sunset-notice"></a>

397. **When exactly does Deprecation & Sunset Notice appear, and what condition must be true?**  
   *Answer pointer:* STATE-40 in Volume 3.

398. **What are the three anatomy elements of Deprecation & Sunset Notice?**  
   *Answer pointer:* STATE-40 in Volume 3.

399. **What is the most common mistake teams make with Deprecation & Sunset Notice?**  
   *Answer pointer:* STATE-40 in Volume 3.

400. **How would you test Deprecation & Sunset Notice with a screen reader?**  
   *Answer pointer:* STATE-40 in Volume 3.

#### STATE-41 - Streaming Partial Output

<a id="state-41-streaming-partial-output"></a>

401. **When exactly does Streaming Partial Output appear, and what condition must be true?**  
   *Answer pointer:* STATE-41 in Volume 3.

402. **What are the three anatomy elements of Streaming Partial Output?**  
   *Answer pointer:* STATE-41 in Volume 3.

403. **What is the most common mistake teams make with Streaming Partial Output?**  
   *Answer pointer:* STATE-41 in Volume 3.

404. **How would you test Streaming Partial Output with a screen reader?**  
   *Answer pointer:* STATE-41 in Volume 3.

#### STATE-42 - Infinite Scroll End

<a id="state-42-infinite-scroll-end"></a>

405. **When exactly does Infinite Scroll End appear, and what condition must be true?**  
   *Answer pointer:* STATE-42 in Volume 3.

406. **What are the three anatomy elements of Infinite Scroll End?**  
   *Answer pointer:* STATE-42 in Volume 3.

407. **What is the most common mistake teams make with Infinite Scroll End?**  
   *Answer pointer:* STATE-42 in Volume 3.

408. **How would you test Infinite Scroll End with a screen reader?**  
   *Answer pointer:* STATE-42 in Volume 3.

#### STATE-43 - Idle Timeout Warning

<a id="state-43-idle-timeout-warning"></a>

409. **When exactly does Idle Timeout Warning appear, and what condition must be true?**  
   *Answer pointer:* STATE-43 in Volume 3.

410. **What are the three anatomy elements of Idle Timeout Warning?**  
   *Answer pointer:* STATE-43 in Volume 3.

411. **What is the most common mistake teams make with Idle Timeout Warning?**  
   *Answer pointer:* STATE-43 in Volume 3.

412. **How would you test Idle Timeout Warning with a screen reader?**  
   *Answer pointer:* STATE-43 in Volume 3.

#### STATE-44 - Storage Limit Reached

<a id="state-44-storage-limit-reached"></a>

413. **When exactly does Storage Limit Reached appear, and what condition must be true?**  
   *Answer pointer:* STATE-44 in Volume 3.

414. **What are the three anatomy elements of Storage Limit Reached?**  
   *Answer pointer:* STATE-44 in Volume 3.

415. **What is the most common mistake teams make with Storage Limit Reached?**  
   *Answer pointer:* STATE-44 in Volume 3.

416. **How would you test Storage Limit Reached with a screen reader?**  
   *Answer pointer:* STATE-44 in Volume 3.

#### STATE-45 - Background Refresh (Pull-to-Refresh)

<a id="state-45-background-refresh-pull-to-refresh"></a>

417. **When exactly does Background Refresh (Pull-to-Refresh) appear, and what condition must be true?**  
   *Answer pointer:* STATE-45 in Volume 3.

418. **What are the three anatomy elements of Background Refresh (Pull-to-Refresh)?**  
   *Answer pointer:* STATE-45 in Volume 3.

419. **What is the most common mistake teams make with Background Refresh (Pull-to-Refresh)?**  
   *Answer pointer:* STATE-45 in Volume 3.

420. **How would you test Background Refresh (Pull-to-Refresh) with a screen reader?**  
   *Answer pointer:* STATE-45 in Volume 3.

### G.3 Production control review questions

<a id="g-3-production-control-review-questions"></a>

#### PR-001 - Indexes

<a id="pr-001-indexes"></a>

421. **What failure does Indexes prevent?**  
   *Answer pointer:* PR-001 in Volume 4.

422. **What is the first production symptom if Indexes is missing?**  
   *Answer pointer:* PR-001 in Volume 4.

423. **How would you verify Indexes in production?**  
   *Answer pointer:* PR-001 in Volume 4.

424. **Which role owns Indexes, and who is the backup?**  
   *Answer pointer:* PR-001 in Volume 4.

425. **How does Indexes interact with PR-002?**  
   *Answer pointer:* PR-001 in Volume 4.

#### PR-002 - N+1 Queries

<a id="pr-002-n-1-queries"></a>

426. **What failure does N+1 Queries prevent?**  
   *Answer pointer:* PR-002 in Volume 4.

427. **What is the first production symptom if N+1 Queries is missing?**  
   *Answer pointer:* PR-002 in Volume 4.

428. **How would you verify N+1 Queries in production?**  
   *Answer pointer:* PR-002 in Volume 4.

429. **Which role owns N+1 Queries, and who is the backup?**  
   *Answer pointer:* PR-002 in Volume 4.

430. **How does N+1 Queries interact with PR-003?**  
   *Answer pointer:* PR-002 in Volume 4.

#### PR-003 - Connection Pooling

<a id="pr-003-connection-pooling"></a>

431. **What failure does Connection Pooling prevent?**  
   *Answer pointer:* PR-003 in Volume 4.

432. **What is the first production symptom if Connection Pooling is missing?**  
   *Answer pointer:* PR-003 in Volume 4.

433. **How would you verify Connection Pooling in production?**  
   *Answer pointer:* PR-003 in Volume 4.

434. **Which role owns Connection Pooling, and who is the backup?**  
   *Answer pointer:* PR-003 in Volume 4.

435. **How does Connection Pooling interact with PR-001?**  
   *Answer pointer:* PR-003 in Volume 4.

#### PR-004 - Migrations

<a id="pr-004-migrations"></a>

436. **What failure does Migrations prevent?**  
   *Answer pointer:* PR-004 in Volume 4.

437. **What is the first production symptom if Migrations is missing?**  
   *Answer pointer:* PR-004 in Volume 4.

438. **How would you verify Migrations in production?**  
   *Answer pointer:* PR-004 in Volume 4.

439. **Which role owns Migrations, and who is the backup?**  
   *Answer pointer:* PR-004 in Volume 4.

440. **How does Migrations interact with PR-005?**  
   *Answer pointer:* PR-004 in Volume 4.

#### PR-005 - Migration Rollbacks

<a id="pr-005-migration-rollbacks"></a>

441. **What failure does Migration Rollbacks prevent?**  
   *Answer pointer:* PR-005 in Volume 4.

442. **What is the first production symptom if Migration Rollbacks is missing?**  
   *Answer pointer:* PR-005 in Volume 4.

443. **How would you verify Migration Rollbacks in production?**  
   *Answer pointer:* PR-005 in Volume 4.

444. **Which role owns Migration Rollbacks, and who is the backup?**  
   *Answer pointer:* PR-005 in Volume 4.

445. **How does Migration Rollbacks interact with PR-004?**  
   *Answer pointer:* PR-005 in Volume 4.

#### PR-006 - Backups

<a id="pr-006-backups"></a>

446. **What failure does Backups prevent?**  
   *Answer pointer:* PR-006 in Volume 4.

447. **What is the first production symptom if Backups is missing?**  
   *Answer pointer:* PR-006 in Volume 4.

448. **How would you verify Backups in production?**  
   *Answer pointer:* PR-006 in Volume 4.

449. **Which role owns Backups, and who is the backup?**  
   *Answer pointer:* PR-006 in Volume 4.

450. **How does Backups interact with PR-007?**  
   *Answer pointer:* PR-006 in Volume 4.

#### PR-007 - Testing a Restore

<a id="pr-007-testing-a-restore"></a>

451. **What failure does Testing a Restore prevent?**  
   *Answer pointer:* PR-007 in Volume 4.

452. **What is the first production symptom if Testing a Restore is missing?**  
   *Answer pointer:* PR-007 in Volume 4.

453. **How would you verify Testing a Restore in production?**  
   *Answer pointer:* PR-007 in Volume 4.

454. **Which role owns Testing a Restore, and who is the backup?**  
   *Answer pointer:* PR-007 in Volume 4.

455. **How does Testing a Restore interact with PR-006?**  
   *Answer pointer:* PR-007 in Volume 4.

#### PR-008 - Transactions

<a id="pr-008-transactions"></a>

456. **What failure does Transactions prevent?**  
   *Answer pointer:* PR-008 in Volume 4.

457. **What is the first production symptom if Transactions is missing?**  
   *Answer pointer:* PR-008 in Volume 4.

458. **How would you verify Transactions in production?**  
   *Answer pointer:* PR-008 in Volume 4.

459. **Which role owns Transactions, and who is the backup?**  
   *Answer pointer:* PR-008 in Volume 4.

460. **How does Transactions interact with PR-009?**  
   *Answer pointer:* PR-008 in Volume 4.

#### PR-009 - Race Conditions

<a id="pr-009-race-conditions"></a>

461. **What failure does Race Conditions prevent?**  
   *Answer pointer:* PR-009 in Volume 4.

462. **What is the first production symptom if Race Conditions is missing?**  
   *Answer pointer:* PR-009 in Volume 4.

463. **How would you verify Race Conditions in production?**  
   *Answer pointer:* PR-009 in Volume 4.

464. **Which role owns Race Conditions, and who is the backup?**  
   *Answer pointer:* PR-009 in Volume 4.

465. **How does Race Conditions interact with PR-008?**  
   *Answer pointer:* PR-009 in Volume 4.

#### PR-010 - Row Locking

<a id="pr-010-row-locking"></a>

466. **What failure does Row Locking prevent?**  
   *Answer pointer:* PR-010 in Volume 4.

467. **What is the first production symptom if Row Locking is missing?**  
   *Answer pointer:* PR-010 in Volume 4.

468. **How would you verify Row Locking in production?**  
   *Answer pointer:* PR-010 in Volume 4.

469. **Which role owns Row Locking, and who is the backup?**  
   *Answer pointer:* PR-010 in Volume 4.

470. **How does Row Locking interact with PR-008?**  
   *Answer pointer:* PR-010 in Volume 4.

#### PR-011 - Unique Constraints

<a id="pr-011-unique-constraints"></a>

471. **What failure does Unique Constraints prevent?**  
   *Answer pointer:* PR-011 in Volume 4.

472. **What is the first production symptom if Unique Constraints is missing?**  
   *Answer pointer:* PR-011 in Volume 4.

473. **How would you verify Unique Constraints in production?**  
   *Answer pointer:* PR-011 in Volume 4.

474. **Which role owns Unique Constraints, and who is the backup?**  
   *Answer pointer:* PR-011 in Volume 4.

475. **How does Unique Constraints interact with PR-004?**  
   *Answer pointer:* PR-011 in Volume 4.

#### PR-012 - Foreign Keys

<a id="pr-012-foreign-keys"></a>

476. **What failure does Foreign Keys prevent?**  
   *Answer pointer:* PR-012 in Volume 4.

477. **What is the first production symptom if Foreign Keys is missing?**  
   *Answer pointer:* PR-012 in Volume 4.

478. **How would you verify Foreign Keys in production?**  
   *Answer pointer:* PR-012 in Volume 4.

479. **Which role owns Foreign Keys, and who is the backup?**  
   *Answer pointer:* PR-012 in Volume 4.

480. **How does Foreign Keys interact with PR-004?**  
   *Answer pointer:* PR-012 in Volume 4.

#### PR-013 - Soft Deletes

<a id="pr-013-soft-deletes"></a>

481. **What failure does Soft Deletes prevent?**  
   *Answer pointer:* PR-013 in Volume 4.

482. **What is the first production symptom if Soft Deletes is missing?**  
   *Answer pointer:* PR-013 in Volume 4.

483. **How would you verify Soft Deletes in production?**  
   *Answer pointer:* PR-013 in Volume 4.

484. **Which role owns Soft Deletes, and who is the backup?**  
   *Answer pointer:* PR-013 in Volume 4.

485. **How does Soft Deletes interact with PR-012?**  
   *Answer pointer:* PR-013 in Volume 4.

#### PR-014 - Pagination

<a id="pr-014-pagination"></a>

486. **What failure does Pagination prevent?**  
   *Answer pointer:* PR-014 in Volume 4.

487. **What is the first production symptom if Pagination is missing?**  
   *Answer pointer:* PR-014 in Volume 4.

488. **How would you verify Pagination in production?**  
   *Answer pointer:* PR-014 in Volume 4.

489. **Which role owns Pagination, and who is the backup?**  
   *Answer pointer:* PR-014 in Volume 4.

490. **How does Pagination interact with PR-001?**  
   *Answer pointer:* PR-014 in Volume 4.

#### PR-015 - Timezones

<a id="pr-015-timezones"></a>

491. **What failure does Timezones prevent?**  
   *Answer pointer:* PR-015 in Volume 4.

492. **What is the first production symptom if Timezones is missing?**  
   *Answer pointer:* PR-015 in Volume 4.

493. **How would you verify Timezones in production?**  
   *Answer pointer:* PR-015 in Volume 4.

494. **Which role owns Timezones, and who is the backup?**  
   *Answer pointer:* PR-015 in Volume 4.

495. **How does Timezones interact with PR-004?**  
   *Answer pointer:* PR-015 in Volume 4.

#### PR-016 - Caching

<a id="pr-016-caching"></a>

496. **What failure does Caching prevent?**  
   *Answer pointer:* PR-016 in Volume 4.

497. **What is the first production symptom if Caching is missing?**  
   *Answer pointer:* PR-016 in Volume 4.

498. **How would you verify Caching in production?**  
   *Answer pointer:* PR-016 in Volume 4.

499. **Which role owns Caching, and who is the backup?**  
   *Answer pointer:* PR-016 in Volume 4.

500. **How does Caching interact with PR-017?**  
   *Answer pointer:* PR-016 in Volume 4.

#### PR-017 - Cache Invalidation

<a id="pr-017-cache-invalidation"></a>

501. **What failure does Cache Invalidation prevent?**  
   *Answer pointer:* PR-017 in Volume 4.

502. **What is the first production symptom if Cache Invalidation is missing?**  
   *Answer pointer:* PR-017 in Volume 4.

503. **How would you verify Cache Invalidation in production?**  
   *Answer pointer:* PR-017 in Volume 4.

504. **Which role owns Cache Invalidation, and who is the backup?**  
   *Answer pointer:* PR-017 in Volume 4.

505. **How does Cache Invalidation interact with PR-016?**  
   *Answer pointer:* PR-017 in Volume 4.

#### PR-018 - Load Testing

<a id="pr-018-load-testing"></a>

506. **What failure does Load Testing prevent?**  
   *Answer pointer:* PR-018 in Volume 4.

507. **What is the first production symptom if Load Testing is missing?**  
   *Answer pointer:* PR-018 in Volume 4.

508. **How would you verify Load Testing in production?**  
   *Answer pointer:* PR-018 in Volume 4.

509. **Which role owns Load Testing, and who is the backup?**  
   *Answer pointer:* PR-018 in Volume 4.

510. **How does Load Testing interact with PR-030?**  
   *Answer pointer:* PR-018 in Volume 4.

#### PR-019 - Cold Starts

<a id="pr-019-cold-starts"></a>

511. **What failure does Cold Starts prevent?**  
   *Answer pointer:* PR-019 in Volume 4.

512. **What is the first production symptom if Cold Starts is missing?**  
   *Answer pointer:* PR-019 in Volume 4.

513. **How would you verify Cold Starts in production?**  
   *Answer pointer:* PR-019 in Volume 4.

514. **Which role owns Cold Starts, and who is the backup?**  
   *Answer pointer:* PR-019 in Volume 4.

515. **How does Cold Starts interact with PR-020?**  
   *Answer pointer:* PR-019 in Volume 4.

#### PR-020 - Timeouts

<a id="pr-020-timeouts"></a>

516. **What failure does Timeouts prevent?**  
   *Answer pointer:* PR-020 in Volume 4.

517. **What is the first production symptom if Timeouts is missing?**  
   *Answer pointer:* PR-020 in Volume 4.

518. **How would you verify Timeouts in production?**  
   *Answer pointer:* PR-020 in Volume 4.

519. **Which role owns Timeouts, and who is the backup?**  
   *Answer pointer:* PR-020 in Volume 4.

520. **How does Timeouts interact with PR-021?**  
   *Answer pointer:* PR-020 in Volume 4.

#### PR-021 - Retries with Backoff

<a id="pr-021-retries-with-backoff"></a>

521. **What failure does Retries with Backoff prevent?**  
   *Answer pointer:* PR-021 in Volume 4.

522. **What is the first production symptom if Retries with Backoff is missing?**  
   *Answer pointer:* PR-021 in Volume 4.

523. **How would you verify Retries with Backoff in production?**  
   *Answer pointer:* PR-021 in Volume 4.

524. **Which role owns Retries with Backoff, and who is the backup?**  
   *Answer pointer:* PR-021 in Volume 4.

525. **How does Retries with Backoff interact with PR-020?**  
   *Answer pointer:* PR-021 in Volume 4.

#### PR-022 - Idempotency

<a id="pr-022-idempotency"></a>

526. **What failure does Idempotency prevent?**  
   *Answer pointer:* PR-022 in Volume 4.

527. **What is the first production symptom if Idempotency is missing?**  
   *Answer pointer:* PR-022 in Volume 4.

528. **How would you verify Idempotency in production?**  
   *Answer pointer:* PR-022 in Volume 4.

529. **Which role owns Idempotency, and who is the backup?**  
   *Answer pointer:* PR-022 in Volume 4.

530. **How does Idempotency interact with PR-009?**  
   *Answer pointer:* PR-022 in Volume 4.

#### PR-023 - Queues

<a id="pr-023-queues"></a>

531. **What failure does Queues prevent?**  
   *Answer pointer:* PR-023 in Volume 4.

532. **What is the first production symptom if Queues is missing?**  
   *Answer pointer:* PR-023 in Volume 4.

533. **How would you verify Queues in production?**  
   *Answer pointer:* PR-023 in Volume 4.

534. **Which role owns Queues, and who is the backup?**  
   *Answer pointer:* PR-023 in Volume 4.

535. **How does Queues interact with PR-024?**  
   *Answer pointer:* PR-023 in Volume 4.

#### PR-024 - Background Jobs

<a id="pr-024-background-jobs"></a>

536. **What failure does Background Jobs prevent?**  
   *Answer pointer:* PR-024 in Volume 4.

537. **What is the first production symptom if Background Jobs is missing?**  
   *Answer pointer:* PR-024 in Volume 4.

538. **How would you verify Background Jobs in production?**  
   *Answer pointer:* PR-024 in Volume 4.

539. **Which role owns Background Jobs, and who is the backup?**  
   *Answer pointer:* PR-024 in Volume 4.

540. **How does Background Jobs interact with PR-023?**  
   *Answer pointer:* PR-024 in Volume 4.

#### PR-025 - Dead Letter Queues

<a id="pr-025-dead-letter-queues"></a>

541. **What failure does Dead Letter Queues prevent?**  
   *Answer pointer:* PR-025 in Volume 4.

542. **What is the first production symptom if Dead Letter Queues is missing?**  
   *Answer pointer:* PR-025 in Volume 4.

543. **How would you verify Dead Letter Queues in production?**  
   *Answer pointer:* PR-025 in Volume 4.

544. **Which role owns Dead Letter Queues, and who is the backup?**  
   *Answer pointer:* PR-025 in Volume 4.

545. **How does Dead Letter Queues interact with PR-023?**  
   *Answer pointer:* PR-025 in Volume 4.

#### PR-026 - Cron Jobs

<a id="pr-026-cron-jobs"></a>

546. **What failure does Cron Jobs prevent?**  
   *Answer pointer:* PR-026 in Volume 4.

547. **What is the first production symptom if Cron Jobs is missing?**  
   *Answer pointer:* PR-026 in Volume 4.

548. **How would you verify Cron Jobs in production?**  
   *Answer pointer:* PR-026 in Volume 4.

549. **Which role owns Cron Jobs, and who is the backup?**  
   *Answer pointer:* PR-026 in Volume 4.

550. **How does Cron Jobs interact with PR-025?**  
   *Answer pointer:* PR-026 in Volume 4.

#### PR-027 - Webhooks

<a id="pr-027-webhooks"></a>

551. **What failure does Webhooks prevent?**  
   *Answer pointer:* PR-027 in Volume 4.

552. **What is the first production symptom if Webhooks is missing?**  
   *Answer pointer:* PR-027 in Volume 4.

553. **How would you verify Webhooks in production?**  
   *Answer pointer:* PR-027 in Volume 4.

554. **Which role owns Webhooks, and who is the backup?**  
   *Answer pointer:* PR-027 in Volume 4.

555. **How does Webhooks interact with PR-028?**  
   *Answer pointer:* PR-027 in Volume 4.

#### PR-028 - Webhook Retries

<a id="pr-028-webhook-retries"></a>

556. **What failure does Webhook Retries prevent?**  
   *Answer pointer:* PR-028 in Volume 4.

557. **What is the first production symptom if Webhook Retries is missing?**  
   *Answer pointer:* PR-028 in Volume 4.

558. **How would you verify Webhook Retries in production?**  
   *Answer pointer:* PR-028 in Volume 4.

559. **Which role owns Webhook Retries, and who is the backup?**  
   *Answer pointer:* PR-028 in Volume 4.

560. **How does Webhook Retries interact with PR-027?**  
   *Answer pointer:* PR-028 in Volume 4.

#### PR-029 - Debouncing

<a id="pr-029-debouncing"></a>

561. **What failure does Debouncing prevent?**  
   *Answer pointer:* PR-029 in Volume 4.

562. **What is the first production symptom if Debouncing is missing?**  
   *Answer pointer:* PR-029 in Volume 4.

563. **How would you verify Debouncing in production?**  
   *Answer pointer:* PR-029 in Volume 4.

564. **Which role owns Debouncing, and who is the backup?**  
   *Answer pointer:* PR-029 in Volume 4.

565. **How does Debouncing interact with PR-016?**  
   *Answer pointer:* PR-029 in Volume 4.

#### PR-030 - Autoscaling

<a id="pr-030-autoscaling"></a>

566. **What failure does Autoscaling prevent?**  
   *Answer pointer:* PR-030 in Volume 4.

567. **What is the first production symptom if Autoscaling is missing?**  
   *Answer pointer:* PR-030 in Volume 4.

568. **How would you verify Autoscaling in production?**  
   *Answer pointer:* PR-030 in Volume 4.

569. **Which role owns Autoscaling, and who is the backup?**  
   *Answer pointer:* PR-030 in Volume 4.

570. **How does Autoscaling interact with PR-018?**  
   *Answer pointer:* PR-030 in Volume 4.

#### PR-031 - CDN

<a id="pr-031-cdn"></a>

571. **What failure does CDN prevent?**  
   *Answer pointer:* PR-031 in Volume 4.

572. **What is the first production symptom if CDN is missing?**  
   *Answer pointer:* PR-031 in Volume 4.

573. **How would you verify CDN in production?**  
   *Answer pointer:* PR-031 in Volume 4.

574. **Which role owns CDN, and who is the backup?**  
   *Answer pointer:* PR-031 in Volume 4.

575. **How does CDN interact with PR-016?**  
   *Answer pointer:* PR-031 in Volume 4.

#### PR-032 - Image Optimization

<a id="pr-032-image-optimization"></a>

576. **What failure does Image Optimization prevent?**  
   *Answer pointer:* PR-032 in Volume 4.

577. **What is the first production symptom if Image Optimization is missing?**  
   *Answer pointer:* PR-032 in Volume 4.

578. **How would you verify Image Optimization in production?**  
   *Answer pointer:* PR-032 in Volume 4.

579. **Which role owns Image Optimization, and who is the backup?**  
   *Answer pointer:* PR-032 in Volume 4.

580. **How does Image Optimization interact with PR-031?**  
   *Answer pointer:* PR-032 in Volume 4.

#### PR-033 - Bundle Size

<a id="pr-033-bundle-size"></a>

581. **What failure does Bundle Size prevent?**  
   *Answer pointer:* PR-033 in Volume 4.

582. **What is the first production symptom if Bundle Size is missing?**  
   *Answer pointer:* PR-033 in Volume 4.

583. **How would you verify Bundle Size in production?**  
   *Answer pointer:* PR-033 in Volume 4.

584. **Which role owns Bundle Size, and who is the backup?**  
   *Answer pointer:* PR-033 in Volume 4.

585. **How does Bundle Size interact with PR-032?**  
   *Answer pointer:* PR-033 in Volume 4.

#### PR-034 - Error Tracking

<a id="pr-034-error-tracking"></a>

586. **What failure does Error Tracking prevent?**  
   *Answer pointer:* PR-034 in Volume 4.

587. **What is the first production symptom if Error Tracking is missing?**  
   *Answer pointer:* PR-034 in Volume 4.

588. **How would you verify Error Tracking in production?**  
   *Answer pointer:* PR-034 in Volume 4.

589. **Which role owns Error Tracking, and who is the backup?**  
   *Answer pointer:* PR-034 in Volume 4.

590. **How does Error Tracking interact with PR-035?**  
   *Answer pointer:* PR-034 in Volume 4.

#### PR-035 - Structured Logs

<a id="pr-035-structured-logs"></a>

591. **What failure does Structured Logs prevent?**  
   *Answer pointer:* PR-035 in Volume 4.

592. **What is the first production symptom if Structured Logs is missing?**  
   *Answer pointer:* PR-035 in Volume 4.

593. **How would you verify Structured Logs in production?**  
   *Answer pointer:* PR-035 in Volume 4.

594. **Which role owns Structured Logs, and who is the backup?**  
   *Answer pointer:* PR-035 in Volume 4.

595. **How does Structured Logs interact with PR-034?**  
   *Answer pointer:* PR-035 in Volume 4.

#### PR-036 - Uptime Monitoring

<a id="pr-036-uptime-monitoring"></a>

596. **What failure does Uptime Monitoring prevent?**  
   *Answer pointer:* PR-036 in Volume 4.

597. **What is the first production symptom if Uptime Monitoring is missing?**  
   *Answer pointer:* PR-036 in Volume 4.

598. **How would you verify Uptime Monitoring in production?**  
   *Answer pointer:* PR-036 in Volume 4.

599. **Which role owns Uptime Monitoring, and who is the backup?**  
   *Answer pointer:* PR-036 in Volume 4.

600. **How does Uptime Monitoring interact with PR-037?**  
   *Answer pointer:* PR-036 in Volume 4.

#### PR-037 - Alerts

<a id="pr-037-alerts"></a>

601. **What failure does Alerts prevent?**  
   *Answer pointer:* PR-037 in Volume 4.

602. **What is the first production symptom if Alerts is missing?**  
   *Answer pointer:* PR-037 in Volume 4.

603. **How would you verify Alerts in production?**  
   *Answer pointer:* PR-037 in Volume 4.

604. **Which role owns Alerts, and who is the backup?**  
   *Answer pointer:* PR-037 in Volume 4.

605. **How does Alerts interact with PR-036?**  
   *Answer pointer:* PR-037 in Volume 4.

#### PR-038 - Health Checks

<a id="pr-038-health-checks"></a>

606. **What failure does Health Checks prevent?**  
   *Answer pointer:* PR-038 in Volume 4.

607. **What is the first production symptom if Health Checks is missing?**  
   *Answer pointer:* PR-038 in Volume 4.

608. **How would you verify Health Checks in production?**  
   *Answer pointer:* PR-038 in Volume 4.

609. **Which role owns Health Checks, and who is the backup?**  
   *Answer pointer:* PR-038 in Volume 4.

610. **How does Health Checks interact with PR-036?**  
   *Answer pointer:* PR-038 in Volume 4.

#### PR-039 - Error Boundaries

<a id="pr-039-error-boundaries"></a>

611. **What failure does Error Boundaries prevent?**  
   *Answer pointer:* PR-039 in Volume 4.

612. **What is the first production symptom if Error Boundaries is missing?**  
   *Answer pointer:* PR-039 in Volume 4.

613. **How would you verify Error Boundaries in production?**  
   *Answer pointer:* PR-039 in Volume 4.

614. **Which role owns Error Boundaries, and who is the backup?**  
   *Answer pointer:* PR-039 in Volume 4.

615. **How does Error Boundaries interact with PR-034?**  
   *Answer pointer:* PR-039 in Volume 4.

#### PR-040 - Friendly Error Pages

<a id="pr-040-friendly-error-pages"></a>

616. **What failure does Friendly Error Pages prevent?**  
   *Answer pointer:* PR-040 in Volume 4.

617. **What is the first production symptom if Friendly Error Pages is missing?**  
   *Answer pointer:* PR-040 in Volume 4.

618. **How would you verify Friendly Error Pages in production?**  
   *Answer pointer:* PR-040 in Volume 4.

619. **Which role owns Friendly Error Pages, and who is the backup?**  
   *Answer pointer:* PR-040 in Volume 4.

620. **How does Friendly Error Pages interact with PR-039?**  
   *Answer pointer:* PR-040 in Volume 4.

#### PR-041 - Status Page

<a id="pr-041-status-page"></a>

621. **What failure does Status Page prevent?**  
   *Answer pointer:* PR-041 in Volume 4.

622. **What is the first production symptom if Status Page is missing?**  
   *Answer pointer:* PR-041 in Volume 4.

623. **How would you verify Status Page in production?**  
   *Answer pointer:* PR-041 in Volume 4.

624. **Which role owns Status Page, and who is the backup?**  
   *Answer pointer:* PR-041 in Volume 4.

625. **How does Status Page interact with PR-036?**  
   *Answer pointer:* PR-041 in Volume 4.

#### PR-042 - Rollbacks

<a id="pr-042-rollbacks"></a>

626. **What failure does Rollbacks prevent?**  
   *Answer pointer:* PR-042 in Volume 4.

627. **What is the first production symptom if Rollbacks is missing?**  
   *Answer pointer:* PR-042 in Volume 4.

628. **How would you verify Rollbacks in production?**  
   *Answer pointer:* PR-042 in Volume 4.

629. **Which role owns Rollbacks, and who is the backup?**  
   *Answer pointer:* PR-042 in Volume 4.

630. **How does Rollbacks interact with PR-004?**  
   *Answer pointer:* PR-042 in Volume 4.

#### PR-043 - Feature Flags

<a id="pr-043-feature-flags"></a>

631. **What failure does Feature Flags prevent?**  
   *Answer pointer:* PR-043 in Volume 4.

632. **What is the first production symptom if Feature Flags is missing?**  
   *Answer pointer:* PR-043 in Volume 4.

633. **How would you verify Feature Flags in production?**  
   *Answer pointer:* PR-043 in Volume 4.

634. **Which role owns Feature Flags, and who is the backup?**  
   *Answer pointer:* PR-043 in Volume 4.

635. **How does Feature Flags interact with PR-042?**  
   *Answer pointer:* PR-043 in Volume 4.

#### PR-044 - Kill Switches

<a id="pr-044-kill-switches"></a>

636. **What failure does Kill Switches prevent?**  
   *Answer pointer:* PR-044 in Volume 4.

637. **What is the first production symptom if Kill Switches is missing?**  
   *Answer pointer:* PR-044 in Volume 4.

638. **How would you verify Kill Switches in production?**  
   *Answer pointer:* PR-044 in Volume 4.

639. **Which role owns Kill Switches, and who is the backup?**  
   *Answer pointer:* PR-044 in Volume 4.

640. **How does Kill Switches interact with PR-043?**  
   *Answer pointer:* PR-044 in Volume 4.

#### PR-045 - Circuit Breakers

<a id="pr-045-circuit-breakers"></a>

641. **What failure does Circuit Breakers prevent?**  
   *Answer pointer:* PR-045 in Volume 4.

642. **What is the first production symptom if Circuit Breakers is missing?**  
   *Answer pointer:* PR-045 in Volume 4.

643. **How would you verify Circuit Breakers in production?**  
   *Answer pointer:* PR-045 in Volume 4.

644. **Which role owns Circuit Breakers, and who is the backup?**  
   *Answer pointer:* PR-045 in Volume 4.

645. **How does Circuit Breakers interact with PR-020?**  
   *Answer pointer:* PR-045 in Volume 4.

#### PR-046 - Fallbacks

<a id="pr-046-fallbacks"></a>

646. **What failure does Fallbacks prevent?**  
   *Answer pointer:* PR-046 in Volume 4.

647. **What is the first production symptom if Fallbacks is missing?**  
   *Answer pointer:* PR-046 in Volume 4.

648. **How would you verify Fallbacks in production?**  
   *Answer pointer:* PR-046 in Volume 4.

649. **Which role owns Fallbacks, and who is the backup?**  
   *Answer pointer:* PR-046 in Volume 4.

650. **How does Fallbacks interact with PR-045?**  
   *Answer pointer:* PR-046 in Volume 4.

#### PR-047 - Postmortems

<a id="pr-047-postmortems"></a>

651. **What failure does Postmortems prevent?**  
   *Answer pointer:* PR-047 in Volume 4.

652. **What is the first production symptom if Postmortems is missing?**  
   *Answer pointer:* PR-047 in Volume 4.

653. **How would you verify Postmortems in production?**  
   *Answer pointer:* PR-047 in Volume 4.

654. **Which role owns Postmortems, and who is the backup?**  
   *Answer pointer:* PR-047 in Volume 4.

655. **How does Postmortems interact with PR-037?**  
   *Answer pointer:* PR-047 in Volume 4.

#### PR-048 - Input Validation

<a id="pr-048-input-validation"></a>

656. **What failure does Input Validation prevent?**  
   *Answer pointer:* PR-048 in Volume 4.

657. **What is the first production symptom if Input Validation is missing?**  
   *Answer pointer:* PR-048 in Volume 4.

658. **How would you verify Input Validation in production?**  
   *Answer pointer:* PR-048 in Volume 4.

659. **Which role owns Input Validation, and who is the backup?**  
   *Answer pointer:* PR-048 in Volume 4.

660. **How does Input Validation interact with PR-049?**  
   *Answer pointer:* PR-048 in Volume 4.

#### PR-049 - SQL Injection

<a id="pr-049-sql-injection"></a>

661. **What failure does SQL Injection prevent?**  
   *Answer pointer:* PR-049 in Volume 4.

662. **What is the first production symptom if SQL Injection is missing?**  
   *Answer pointer:* PR-049 in Volume 4.

663. **How would you verify SQL Injection in production?**  
   *Answer pointer:* PR-049 in Volume 4.

664. **Which role owns SQL Injection, and who is the backup?**  
   *Answer pointer:* PR-049 in Volume 4.

665. **How does SQL Injection interact with PR-048?**  
   *Answer pointer:* PR-049 in Volume 4.

#### PR-050 - XSS

<a id="pr-050-xss"></a>

666. **What failure does XSS prevent?**  
   *Answer pointer:* PR-050 in Volume 4.

667. **What is the first production symptom if XSS is missing?**  
   *Answer pointer:* PR-050 in Volume 4.

668. **How would you verify XSS in production?**  
   *Answer pointer:* PR-050 in Volume 4.

669. **Which role owns XSS, and who is the backup?**  
   *Answer pointer:* PR-050 in Volume 4.

670. **How does XSS interact with PR-048?**  
   *Answer pointer:* PR-050 in Volume 4.

#### PR-051 - CSRF

<a id="pr-051-csrf"></a>

671. **What failure does CSRF prevent?**  
   *Answer pointer:* PR-051 in Volume 4.

672. **What is the first production symptom if CSRF is missing?**  
   *Answer pointer:* PR-051 in Volume 4.

673. **How would you verify CSRF in production?**  
   *Answer pointer:* PR-051 in Volume 4.

674. **Which role owns CSRF, and who is the backup?**  
   *Answer pointer:* PR-051 in Volume 4.

675. **How does CSRF interact with PR-050?**  
   *Answer pointer:* PR-051 in Volume 4.

#### PR-052 - CORS

<a id="pr-052-cors"></a>

676. **What failure does CORS prevent?**  
   *Answer pointer:* PR-052 in Volume 4.

677. **What is the first production symptom if CORS is missing?**  
   *Answer pointer:* PR-052 in Volume 4.

678. **How would you verify CORS in production?**  
   *Answer pointer:* PR-052 in Volume 4.

679. **Which role owns CORS, and who is the backup?**  
   *Answer pointer:* PR-052 in Volume 4.

680. **How does CORS interact with PR-051?**  
   *Answer pointer:* PR-052 in Volume 4.

#### PR-053 - SSRF

<a id="pr-053-ssrf"></a>

681. **What failure does SSRF prevent?**  
   *Answer pointer:* PR-053 in Volume 4.

682. **What is the first production symptom if SSRF is missing?**  
   *Answer pointer:* PR-053 in Volume 4.

683. **How would you verify SSRF in production?**  
   *Answer pointer:* PR-053 in Volume 4.

684. **Which role owns SSRF, and who is the backup?**  
   *Answer pointer:* PR-053 in Volume 4.

685. **How does SSRF interact with PR-048?**  
   *Answer pointer:* PR-053 in Volume 4.

#### PR-054 - Password Hashing

<a id="pr-054-password-hashing"></a>

686. **What failure does Password Hashing prevent?**  
   *Answer pointer:* PR-054 in Volume 4.

687. **What is the first production symptom if Password Hashing is missing?**  
   *Answer pointer:* PR-054 in Volume 4.

688. **How would you verify Password Hashing in production?**  
   *Answer pointer:* PR-054 in Volume 4.

689. **Which role owns Password Hashing, and who is the backup?**  
   *Answer pointer:* PR-054 in Volume 4.

690. **How does Password Hashing interact with PR-055?**  
   *Answer pointer:* PR-054 in Volume 4.

#### PR-055 - Session Expiry

<a id="pr-055-session-expiry"></a>

691. **What failure does Session Expiry prevent?**  
   *Answer pointer:* PR-055 in Volume 4.

692. **What is the first production symptom if Session Expiry is missing?**  
   *Answer pointer:* PR-055 in Volume 4.

693. **How would you verify Session Expiry in production?**  
   *Answer pointer:* PR-055 in Volume 4.

694. **Which role owns Session Expiry, and who is the backup?**  
   *Answer pointer:* PR-055 in Volume 4.

695. **How does Session Expiry interact with PR-054?**  
   *Answer pointer:* PR-055 in Volume 4.

#### PR-056 - Token Rotation

<a id="pr-056-token-rotation"></a>

696. **What failure does Token Rotation prevent?**  
   *Answer pointer:* PR-056 in Volume 4.

697. **What is the first production symptom if Token Rotation is missing?**  
   *Answer pointer:* PR-056 in Volume 4.

698. **How would you verify Token Rotation in production?**  
   *Answer pointer:* PR-056 in Volume 4.

699. **Which role owns Token Rotation, and who is the backup?**  
   *Answer pointer:* PR-056 in Volume 4.

700. **How does Token Rotation interact with PR-054?**  
   *Answer pointer:* PR-056 in Volume 4.

#### PR-057 - OAuth Scopes

<a id="pr-057-oauth-scopes"></a>

701. **What failure does OAuth Scopes prevent?**  
   *Answer pointer:* PR-057 in Volume 4.

702. **What is the first production symptom if OAuth Scopes is missing?**  
   *Answer pointer:* PR-057 in Volume 4.

703. **How would you verify OAuth Scopes in production?**  
   *Answer pointer:* PR-057 in Volume 4.

704. **Which role owns OAuth Scopes, and who is the backup?**  
   *Answer pointer:* PR-057 in Volume 4.

705. **How does OAuth Scopes interact with PR-056?**  
   *Answer pointer:* PR-057 in Volume 4.

#### PR-058 - 2FA

<a id="pr-058-2fa"></a>

706. **What failure does 2FA prevent?**  
   *Answer pointer:* PR-058 in Volume 4.

707. **What is the first production symptom if 2FA is missing?**  
   *Answer pointer:* PR-058 in Volume 4.

708. **How would you verify 2FA in production?**  
   *Answer pointer:* PR-058 in Volume 4.

709. **Which role owns 2FA, and who is the backup?**  
   *Answer pointer:* PR-058 in Volume 4.

710. **How does 2FA interact with PR-055?**  
   *Answer pointer:* PR-058 in Volume 4.

#### PR-059 - Webhook Signatures

<a id="pr-059-webhook-signatures"></a>

711. **What failure does Webhook Signatures prevent?**  
   *Answer pointer:* PR-059 in Volume 4.

712. **What is the first production symptom if Webhook Signatures is missing?**  
   *Answer pointer:* PR-059 in Volume 4.

713. **How would you verify Webhook Signatures in production?**  
   *Answer pointer:* PR-059 in Volume 4.

714. **Which role owns Webhook Signatures, and who is the backup?**  
   *Answer pointer:* PR-059 in Volume 4.

715. **How does Webhook Signatures interact with PR-027?**  
   *Answer pointer:* PR-059 in Volume 4.

#### PR-060 - Upload Limits

<a id="pr-060-upload-limits"></a>

716. **What failure does Upload Limits prevent?**  
   *Answer pointer:* PR-060 in Volume 4.

717. **What is the first production symptom if Upload Limits is missing?**  
   *Answer pointer:* PR-060 in Volume 4.

718. **How would you verify Upload Limits in production?**  
   *Answer pointer:* PR-060 in Volume 4.

719. **Which role owns Upload Limits, and who is the backup?**  
   *Answer pointer:* PR-060 in Volume 4.

720. **How does Upload Limits interact with PR-048?**  
   *Answer pointer:* PR-060 in Volume 4.

#### PR-061 - Dependency Updates

<a id="pr-061-dependency-updates"></a>

721. **What failure does Dependency Updates prevent?**  
   *Answer pointer:* PR-061 in Volume 4.

722. **What is the first production symptom if Dependency Updates is missing?**  
   *Answer pointer:* PR-061 in Volume 4.

723. **How would you verify Dependency Updates in production?**  
   *Answer pointer:* PR-061 in Volume 4.

724. **Which role owns Dependency Updates, and who is the backup?**  
   *Answer pointer:* PR-061 in Volume 4.

725. **How does Dependency Updates interact with PR-061?**  
   *Answer pointer:* PR-061 in Volume 4.

#### PR-062 - Least Privilege

<a id="pr-062-least-privilege"></a>

726. **What failure does Least Privilege prevent?**  
   *Answer pointer:* PR-062 in Volume 4.

727. **What is the first production symptom if Least Privilege is missing?**  
   *Answer pointer:* PR-062 in Volume 4.

728. **How would you verify Least Privilege in production?**  
   *Answer pointer:* PR-062 in Volume 4.

729. **Which role owns Least Privilege, and who is the backup?**  
   *Answer pointer:* PR-062 in Volume 4.

730. **How does Least Privilege interact with PR-057?**  
   *Answer pointer:* PR-062 in Volume 4.

#### PR-063 - Git Branches

<a id="pr-063-git-branches"></a>

731. **What failure does Git Branches prevent?**  
   *Answer pointer:* PR-063 in Volume 4.

732. **What is the first production symptom if Git Branches is missing?**  
   *Answer pointer:* PR-063 in Volume 4.

733. **How would you verify Git Branches in production?**  
   *Answer pointer:* PR-063 in Volume 4.

734. **Which role owns Git Branches, and who is the backup?**  
   *Answer pointer:* PR-063 in Volume 4.

735. **How does Git Branches interact with PR-064?**  
   *Answer pointer:* PR-063 in Volume 4.

#### PR-064 - Code Review

<a id="pr-064-code-review"></a>

736. **What failure does Code Review prevent?**  
   *Answer pointer:* PR-064 in Volume 4.

737. **What is the first production symptom if Code Review is missing?**  
   *Answer pointer:* PR-064 in Volume 4.

738. **How would you verify Code Review in production?**  
   *Answer pointer:* PR-064 in Volume 4.

739. **Which role owns Code Review, and who is the backup?**  
   *Answer pointer:* PR-064 in Volume 4.

740. **How does Code Review interact with PR-063?**  
   *Answer pointer:* PR-064 in Volume 4.

#### PR-065 - Tests

<a id="pr-065-tests"></a>

741. **What failure does Tests prevent?**  
   *Answer pointer:* PR-065 in Volume 4.

742. **What is the first production symptom if Tests is missing?**  
   *Answer pointer:* PR-065 in Volume 4.

743. **How would you verify Tests in production?**  
   *Answer pointer:* PR-065 in Volume 4.

744. **Which role owns Tests, and who is the backup?**  
   *Answer pointer:* PR-065 in Volume 4.

745. **How does Tests interact with PR-066?**  
   *Answer pointer:* PR-065 in Volume 4.

#### PR-066 - CI/CD

<a id="pr-066-ci-cd"></a>

746. **What failure does CI/CD prevent?**  
   *Answer pointer:* PR-066 in Volume 4.

747. **What is the first production symptom if CI/CD is missing?**  
   *Answer pointer:* PR-066 in Volume 4.

748. **How would you verify CI/CD in production?**  
   *Answer pointer:* PR-066 in Volume 4.

749. **Which role owns CI/CD, and who is the backup?**  
   *Answer pointer:* PR-066 in Volume 4.

750. **How does CI/CD interact with PR-065?**  
   *Answer pointer:* PR-066 in Volume 4.

#### PR-067 - Staging

<a id="pr-067-staging"></a>

751. **What failure does Staging prevent?**  
   *Answer pointer:* PR-067 in Volume 4.

752. **What is the first production symptom if Staging is missing?**  
   *Answer pointer:* PR-067 in Volume 4.

753. **How would you verify Staging in production?**  
   *Answer pointer:* PR-067 in Volume 4.

754. **Which role owns Staging, and who is the backup?**  
   *Answer pointer:* PR-067 in Volume 4.

755. **How does Staging interact with PR-066?**  
   *Answer pointer:* PR-067 in Volume 4.

#### PR-068 - Dev vs Prod

<a id="pr-068-dev-vs-prod"></a>

756. **What failure does Dev vs Prod prevent?**  
   *Answer pointer:* PR-068 in Volume 4.

757. **What is the first production symptom if Dev vs Prod is missing?**  
   *Answer pointer:* PR-068 in Volume 4.

758. **How would you verify Dev vs Prod in production?**  
   *Answer pointer:* PR-068 in Volume 4.

759. **Which role owns Dev vs Prod, and who is the backup?**  
   *Answer pointer:* PR-068 in Volume 4.

760. **How does Dev vs Prod interact with PR-067?**  
   *Answer pointer:* PR-068 in Volume 4.

#### PR-069 - Preview Deploys

<a id="pr-069-preview-deploys"></a>

761. **What failure does Preview Deploys prevent?**  
   *Answer pointer:* PR-069 in Volume 4.

762. **What is the first production symptom if Preview Deploys is missing?**  
   *Answer pointer:* PR-069 in Volume 4.

763. **How would you verify Preview Deploys in production?**  
   *Answer pointer:* PR-069 in Volume 4.

764. **Which role owns Preview Deploys, and who is the backup?**  
   *Answer pointer:* PR-069 in Volume 4.

765. **How does Preview Deploys interact with PR-066?**  
   *Answer pointer:* PR-069 in Volume 4.

#### PR-070 - Seed Data

<a id="pr-070-seed-data"></a>

766. **What failure does Seed Data prevent?**  
   *Answer pointer:* PR-070 in Volume 4.

767. **What is the first production symptom if Seed Data is missing?**  
   *Answer pointer:* PR-070 in Volume 4.

768. **How would you verify Seed Data in production?**  
   *Answer pointer:* PR-070 in Volume 4.

769. **Which role owns Seed Data, and who is the backup?**  
   *Answer pointer:* PR-070 in Volume 4.

770. **How does Seed Data interact with PR-067?**  
   *Answer pointer:* PR-070 in Volume 4.

#### PR-071 - Versioning

<a id="pr-071-versioning"></a>

771. **What failure does Versioning prevent?**  
   *Answer pointer:* PR-071 in Volume 4.

772. **What is the first production symptom if Versioning is missing?**  
   *Answer pointer:* PR-071 in Volume 4.

773. **How would you verify Versioning in production?**  
   *Answer pointer:* PR-071 in Volume 4.

774. **Which role owns Versioning, and who is the backup?**  
   *Answer pointer:* PR-071 in Volume 4.

775. **How does Versioning interact with PR-072?**  
   *Answer pointer:* PR-071 in Volume 4.

#### PR-072 - Changelogs

<a id="pr-072-changelogs"></a>

776. **What failure does Changelogs prevent?**  
   *Answer pointer:* PR-072 in Volume 4.

777. **What is the first production symptom if Changelogs is missing?**  
   *Answer pointer:* PR-072 in Volume 4.

778. **How would you verify Changelogs in production?**  
   *Answer pointer:* PR-072 in Volume 4.

779. **Which role owns Changelogs, and who is the backup?**  
   *Answer pointer:* PR-072 in Volume 4.

780. **How does Changelogs interact with PR-071?**  
   *Answer pointer:* PR-072 in Volume 4.

#### PR-073 - Infrastructure as Code

<a id="pr-073-infrastructure-as-code"></a>

781. **What failure does Infrastructure as Code prevent?**  
   *Answer pointer:* PR-073 in Volume 4.

782. **What is the first production symptom if Infrastructure as Code is missing?**  
   *Answer pointer:* PR-073 in Volume 4.

783. **How would you verify Infrastructure as Code in production?**  
   *Answer pointer:* PR-073 in Volume 4.

784. **Which role owns Infrastructure as Code, and who is the backup?**  
   *Answer pointer:* PR-073 in Volume 4.

785. **How does Infrastructure as Code interact with PR-068?**  
   *Answer pointer:* PR-073 in Volume 4.

#### PR-074 - DNS

<a id="pr-074-dns"></a>

786. **What failure does DNS prevent?**  
   *Answer pointer:* PR-074 in Volume 4.

787. **What is the first production symptom if DNS is missing?**  
   *Answer pointer:* PR-074 in Volume 4.

788. **How would you verify DNS in production?**  
   *Answer pointer:* PR-074 in Volume 4.

789. **Which role owns DNS, and who is the backup?**  
   *Answer pointer:* PR-074 in Volume 4.

790. **How does DNS interact with PR-075?**  
   *Answer pointer:* PR-074 in Volume 4.

#### PR-075 - SSL Renewal

<a id="pr-075-ssl-renewal"></a>

791. **What failure does SSL Renewal prevent?**  
   *Answer pointer:* PR-075 in Volume 4.

792. **What is the first production symptom if SSL Renewal is missing?**  
   *Answer pointer:* PR-075 in Volume 4.

793. **How would you verify SSL Renewal in production?**  
   *Answer pointer:* PR-075 in Volume 4.

794. **Which role owns SSL Renewal, and who is the backup?**  
   *Answer pointer:* PR-075 in Volume 4.

795. **How does SSL Renewal interact with PR-074?**  
   *Answer pointer:* PR-075 in Volume 4.

#### PR-076 - Email SPF + DKIM

<a id="pr-076-email-spf-dkim"></a>

796. **What failure does Email SPF + DKIM prevent?**  
   *Answer pointer:* PR-076 in Volume 4.

797. **What is the first production symptom if Email SPF + DKIM is missing?**  
   *Answer pointer:* PR-076 in Volume 4.

798. **How would you verify Email SPF + DKIM in production?**  
   *Answer pointer:* PR-076 in Volume 4.

799. **Which role owns Email SPF + DKIM, and who is the backup?**  
   *Answer pointer:* PR-076 in Volume 4.

800. **How does Email SPF + DKIM interact with PR-077?**  
   *Answer pointer:* PR-076 in Volume 4.

#### PR-077 - Stripe Webhooks

<a id="pr-077-stripe-webhooks"></a>

801. **What failure does Stripe Webhooks prevent?**  
   *Answer pointer:* PR-077 in Volume 4.

802. **What is the first production symptom if Stripe Webhooks is missing?**  
   *Answer pointer:* PR-077 in Volume 4.

803. **How would you verify Stripe Webhooks in production?**  
   *Answer pointer:* PR-077 in Volume 4.

804. **Which role owns Stripe Webhooks, and who is the backup?**  
   *Answer pointer:* PR-077 in Volume 4.

805. **How does Stripe Webhooks interact with PR-059?**  
   *Answer pointer:* PR-077 in Volume 4.

#### PR-078 - Failed Payments

<a id="pr-078-failed-payments"></a>

806. **What failure does Failed Payments prevent?**  
   *Answer pointer:* PR-078 in Volume 4.

807. **What is the first production symptom if Failed Payments is missing?**  
   *Answer pointer:* PR-078 in Volume 4.

808. **How would you verify Failed Payments in production?**  
   *Answer pointer:* PR-078 in Volume 4.

809. **Which role owns Failed Payments, and who is the backup?**  
   *Answer pointer:* PR-078 in Volume 4.

810. **How does Failed Payments interact with PR-077?**  
   *Answer pointer:* PR-078 in Volume 4.

#### PR-079 - Refunds

<a id="pr-079-refunds"></a>

811. **What failure does Refunds prevent?**  
   *Answer pointer:* PR-079 in Volume 4.

812. **What is the first production symptom if Refunds is missing?**  
   *Answer pointer:* PR-079 in Volume 4.

813. **How would you verify Refunds in production?**  
   *Answer pointer:* PR-079 in Volume 4.

814. **Which role owns Refunds, and who is the backup?**  
   *Answer pointer:* PR-079 in Volume 4.

815. **How does Refunds interact with PR-078?**  
   *Answer pointer:* PR-079 in Volume 4.

#### PR-080 - Proration

<a id="pr-080-proration"></a>

816. **What failure does Proration prevent?**  
   *Answer pointer:* PR-080 in Volume 4.

817. **What is the first production symptom if Proration is missing?**  
   *Answer pointer:* PR-080 in Volume 4.

818. **How would you verify Proration in production?**  
   *Answer pointer:* PR-080 in Volume 4.

819. **Which role owns Proration, and who is the backup?**  
   *Answer pointer:* PR-080 in Volume 4.

820. **How does Proration interact with PR-077?**  
   *Answer pointer:* PR-080 in Volume 4.

#### PR-081 - Sales Tax and VAT

<a id="pr-081-sales-tax-and-vat"></a>

821. **What failure does Sales Tax and VAT prevent?**  
   *Answer pointer:* PR-081 in Volume 4.

822. **What is the first production symptom if Sales Tax and VAT is missing?**  
   *Answer pointer:* PR-081 in Volume 4.

823. **How would you verify Sales Tax and VAT in production?**  
   *Answer pointer:* PR-081 in Volume 4.

824. **Which role owns Sales Tax and VAT, and who is the backup?**  
   *Answer pointer:* PR-081 in Volume 4.

825. **How does Sales Tax and VAT interact with PR-080?**  
   *Answer pointer:* PR-081 in Volume 4.

#### PR-082 - Invoices

<a id="pr-082-invoices"></a>

826. **What failure does Invoices prevent?**  
   *Answer pointer:* PR-082 in Volume 4.

827. **What is the first production symptom if Invoices is missing?**  
   *Answer pointer:* PR-082 in Volume 4.

828. **How would you verify Invoices in production?**  
   *Answer pointer:* PR-082 in Volume 4.

829. **Which role owns Invoices, and who is the backup?**  
   *Answer pointer:* PR-082 in Volume 4.

830. **How does Invoices interact with PR-081?**  
   *Answer pointer:* PR-082 in Volume 4.

#### PR-083 - Usage Limits

<a id="pr-083-usage-limits"></a>

831. **What failure does Usage Limits prevent?**  
   *Answer pointer:* PR-083 in Volume 4.

832. **What is the first production symptom if Usage Limits is missing?**  
   *Answer pointer:* PR-083 in Volume 4.

833. **How would you verify Usage Limits in production?**  
   *Answer pointer:* PR-083 in Volume 4.

834. **Which role owns Usage Limits, and who is the backup?**  
   *Answer pointer:* PR-083 in Volume 4.

835. **How does Usage Limits interact with PR-038?**  
   *Answer pointer:* PR-083 in Volume 4.

#### PR-084 - Account Deletion

<a id="pr-084-account-deletion"></a>

836. **What failure does Account Deletion prevent?**  
   *Answer pointer:* PR-084 in Volume 4.

837. **What is the first production symptom if Account Deletion is missing?**  
   *Answer pointer:* PR-084 in Volume 4.

838. **How would you verify Account Deletion in production?**  
   *Answer pointer:* PR-084 in Volume 4.

839. **Which role owns Account Deletion, and who is the backup?**  
   *Answer pointer:* PR-084 in Volume 4.

840. **How does Account Deletion interact with PR-085?**  
   *Answer pointer:* PR-084 in Volume 4.

#### PR-085 - Data Export

<a id="pr-085-data-export"></a>

841. **What failure does Data Export prevent?**  
   *Answer pointer:* PR-085 in Volume 4.

842. **What is the first production symptom if Data Export is missing?**  
   *Answer pointer:* PR-085 in Volume 4.

843. **How would you verify Data Export in production?**  
   *Answer pointer:* PR-085 in Volume 4.

844. **Which role owns Data Export, and who is the backup?**  
   *Answer pointer:* PR-085 in Volume 4.

845. **How does Data Export interact with PR-084?**  
   *Answer pointer:* PR-085 in Volume 4.

#### PR-086 - Privacy Policy

<a id="pr-086-privacy-policy"></a>

846. **What failure does Privacy Policy prevent?**  
   *Answer pointer:* PR-086 in Volume 4.

847. **What is the first production symptom if Privacy Policy is missing?**  
   *Answer pointer:* PR-086 in Volume 4.

848. **How would you verify Privacy Policy in production?**  
   *Answer pointer:* PR-086 in Volume 4.

849. **Which role owns Privacy Policy, and who is the backup?**  
   *Answer pointer:* PR-086 in Volume 4.

850. **How does Privacy Policy interact with PR-087?**  
   *Answer pointer:* PR-086 in Volume 4.

#### PR-087 - Cookie Consent

<a id="pr-087-cookie-consent"></a>

851. **What failure does Cookie Consent prevent?**  
   *Answer pointer:* PR-087 in Volume 4.

852. **What is the first production symptom if Cookie Consent is missing?**  
   *Answer pointer:* PR-087 in Volume 4.

853. **How would you verify Cookie Consent in production?**  
   *Answer pointer:* PR-087 in Volume 4.

854. **Which role owns Cookie Consent, and who is the backup?**  
   *Answer pointer:* PR-087 in Volume 4.

855. **How does Cookie Consent interact with PR-086?**  
   *Answer pointer:* PR-087 in Volume 4.

#### PR-088 - Analytics

<a id="pr-088-analytics"></a>

856. **What failure does Analytics prevent?**  
   *Answer pointer:* PR-088 in Volume 4.

857. **What is the first production symptom if Analytics is missing?**  
   *Answer pointer:* PR-088 in Volume 4.

858. **How would you verify Analytics in production?**  
   *Answer pointer:* PR-088 in Volume 4.

859. **Which role owns Analytics, and who is the backup?**  
   *Answer pointer:* PR-088 in Volume 4.

860. **How does Analytics interact with PR-087?**  
   *Answer pointer:* PR-088 in Volume 4.

#### PR-089 - Accessibility

<a id="pr-089-accessibility"></a>
