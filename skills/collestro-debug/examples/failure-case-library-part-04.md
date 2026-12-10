# Volume 12 - Failure Case Library (309 Failure Cases) (Part 4 of 4)

## Case 264: Analytics - Analytics loads without consent

<a id="case-264-analytics-analytics-loads-without-consent"></a>

**Context.** This case concerns the symptom "Analytics loads without consent" in the user data & privacy control Analytics. The control is owned by the product analyst and is classified as P1.

**Symptom.** Analytics loads without consent

**Cause.** No consent gate

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Gate analytics.

**Prevention.** Define the events that answer product questions. See the full implementation sequence in PR-088.

| Field | Value |
| --- | --- |
| Control | PR-088 - Analytics |
| Category | User Data & Privacy |
| SLO | Analytics PII findings: Zero |
| First verification | Inspect outgoing analytics payloads for PII. |
| Related controls | PR-087, PR-086, PR-034 |

## Case 265: Accessibility - Keyboard users cannot operate a modal

<a id="case-265-accessibility-keyboard-users-cannot-operate-a-modal"></a>

**Context.** This case concerns the symptom "Keyboard users cannot operate a modal" in the user data & privacy control Accessibility. The control is owned by the product designer and is classified as P0.

**Symptom.** Keyboard users cannot operate a modal

**Cause.** No focus trap

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Implement a focus trap.

**Prevention.** Audit against WCAG 2.2 AA. See the full implementation sequence in PR-089.

| Field | Value |
| --- | --- |
| Control | PR-089 - Accessibility |
| Category | User Data & Privacy |
| SLO | WCAG AA conformance: 100% of public flows |
| First verification | Navigate the entire product with a keyboard only. |
| Related controls | PR-089, STATE-34, STATE-26 |

## Case 266: Accessibility - Screen reader announces nothing useful

<a id="case-266-accessibility-screen-reader-announces-nothing-useful"></a>

**Context.** This case concerns the symptom "Screen reader announces nothing useful" in the user data & privacy control Accessibility. The control is owned by the product designer and is classified as P0.

**Symptom.** Screen reader announces nothing useful

**Cause.** Icon buttons lack labels

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Add accessible names.

**Prevention.** Audit against WCAG 2.2 AA. See the full implementation sequence in PR-089.

| Field | Value |
| --- | --- |
| Control | PR-089 - Accessibility |
| Category | User Data & Privacy |
| SLO | WCAG AA conformance: 100% of public flows |
| First verification | Navigate the entire product with a keyboard only. |
| Related controls | PR-089, STATE-34, STATE-26 |

## Case 267: Accessibility - Text is unreadable

<a id="case-267-accessibility-text-is-unreadable"></a>

**Context.** This case concerns the symptom "Text is unreadable" in the user data & privacy control Accessibility. The control is owned by the product designer and is classified as P0.

**Symptom.** Text is unreadable

**Cause.** Low contrast

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Meet 4.5:1.

**Prevention.** Audit against WCAG 2.2 AA. See the full implementation sequence in PR-089.

| Field | Value |
| --- | --- |
| Control | PR-089 - Accessibility |
| Category | User Data & Privacy |
| SLO | WCAG AA conformance: 100% of public flows |
| First verification | Navigate the entire product with a keyboard only. |
| Related controls | PR-089, STATE-34, STATE-26 |

## Case 268: SEO Basics - Pages have duplicate titles

<a id="case-268-seo-basics-pages-have-duplicate-titles"></a>

**Context.** This case concerns the symptom "Pages have duplicate titles" in the user data & privacy control SEO Basics. The control is owned by the frontend engineer and is classified as P2.

**Symptom.** Pages have duplicate titles

**Cause.** Template missing dynamic values

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Use dynamic metadata.

**Prevention.** Write unique titles and descriptions per page. See the full implementation sequence in PR-090.

| Field | Value |
| --- | --- |
| Control | PR-090 - SEO Basics |
| Category | User Data & Privacy |
| SLO | Indexable pages with unique metadata: 100% |
| First verification | Inspect rendered tags for key pages. |
| Related controls | PR-090, PR-031, PR-072 |

## Case 269: SEO Basics - Sitemap missing

<a id="case-269-seo-basics-sitemap-missing"></a>

**Context.** This case concerns the symptom "Sitemap missing" in the user data & privacy control SEO Basics. The control is owned by the frontend engineer and is classified as P2.

**Symptom.** Sitemap missing

**Cause.** No generation

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Generate it.

**Prevention.** Write unique titles and descriptions per page. See the full implementation sequence in PR-090.

| Field | Value |
| --- | --- |
| Control | PR-090 - SEO Basics |
| Category | User Data & Privacy |
| SLO | Indexable pages with unique metadata: 100% |
| First verification | Inspect rendered tags for key pages. |
| Related controls | PR-090, PR-031, PR-072 |

## Case 270: SEO Basics - Preview image missing

<a id="case-270-seo-basics-preview-image-missing"></a>

**Context.** This case concerns the symptom "Preview image missing" in the user data & privacy control SEO Basics. The control is owned by the frontend engineer and is classified as P2.

**Symptom.** Preview image missing

**Cause.** No OG image

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Create one.

**Prevention.** Write unique titles and descriptions per page. See the full implementation sequence in PR-090.

| Field | Value |
| --- | --- |
| Control | PR-090 - SEO Basics |
| Category | User Data & Privacy |
| SLO | Indexable pages with unique metadata: 100% |
| First verification | Inspect rendered tags for key pages. |
| Related controls | PR-090, PR-031, PR-072 |

## Case 271: Prompt Injection - System prompt leaked

<a id="case-271-prompt-injection-system-prompt-leaked"></a>

**Context.** This case concerns the symptom "System prompt leaked" in the ai application development control Prompt Injection. The control is owned by the ai engineer and is classified as P0.

**Symptom.** System prompt leaked

**Cause.** No instruction hierarchy

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Add hierarchy and refusal tests.

**Prevention.** Treat all user and retrieved content as untrusted data. See the full implementation sequence in PR-091.

| Field | Value |
| --- | --- |
| Control | PR-091 - Prompt Injection |
| Category | AI Application Development |
| SLO | Prompt injection success rate: Zero in red-team tests |
| First verification | Attempt to reveal the system prompt and confirm refusal or safe handling. |
| Related controls | PR-099, PR-092, PR-101 |

## Case 272: Prompt Injection - Retrieved content triggers tool calls

<a id="case-272-prompt-injection-retrieved-content-triggers-tool-calls"></a>

**Context.** This case concerns the symptom "Retrieved content triggers tool calls" in the ai application development control Prompt Injection. The control is owned by the ai engineer and is classified as P0.

**Symptom.** Retrieved content triggers tool calls

**Cause.** No tool allowlist

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Restrict tools and require approval.

**Prevention.** Treat all user and retrieved content as untrusted data. See the full implementation sequence in PR-091.

| Field | Value |
| --- | --- |
| Control | PR-091 - Prompt Injection |
| Category | AI Application Development |
| SLO | Prompt injection success rate: Zero in red-team tests |
| First verification | Attempt to reveal the system prompt and confirm refusal or safe handling. |
| Related controls | PR-099, PR-092, PR-101 |

## Case 273: Prompt Injection - Secrets in context are exfiltrated

<a id="case-273-prompt-injection-secrets-in-context-are-exfiltrated"></a>

**Context.** This case concerns the symptom "Secrets in context are exfiltrated" in the ai application development control Prompt Injection. The control is owned by the ai engineer and is classified as P0.

**Symptom.** Secrets in context are exfiltrated

**Cause.** Secrets stored in prompts

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Never place secrets in context.

**Prevention.** Treat all user and retrieved content as untrusted data. See the full implementation sequence in PR-091.

| Field | Value |
| --- | --- |
| Control | PR-091 - Prompt Injection |
| Category | AI Application Development |
| SLO | Prompt injection success rate: Zero in red-team tests |
| First verification | Attempt to reveal the system prompt and confirm refusal or safe handling. |
| Related controls | PR-099, PR-092, PR-101 |

## Case 274: Token Costs - AI budget exhausted

<a id="case-274-token-costs-ai-budget-exhausted"></a>

**Context.** This case concerns the symptom "AI budget exhausted" in the ai application development control Token Costs. The control is owned by the ai engineer and is classified as P0.

**Symptom.** AI budget exhausted

**Cause.** No monitoring

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Instrument and alert.

**Prevention.** Instrument token usage per request and user. See the full implementation sequence in PR-092.

| Field | Value |
| --- | --- |
| Control | PR-092 - Token Costs |
| Category | AI Application Development |
| SLO | Cost per completed task: Within the target unit economics |
| First verification | Confirm token usage is recorded for every request. |
| Related controls | PR-093, PR-094, PR-083 |

## Case 275: Token Costs - One user dominates cost

<a id="case-275-token-costs-one-user-dominates-cost"></a>

**Context.** This case concerns the symptom "One user dominates cost" in the ai application development control Token Costs. The control is owned by the ai engineer and is classified as P0.

**Symptom.** One user dominates cost

**Cause.** No per-user limits

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Add quotas.

**Prevention.** Instrument token usage per request and user. See the full implementation sequence in PR-092.

| Field | Value |
| --- | --- |
| Control | PR-092 - Token Costs |
| Category | AI Application Development |
| SLO | Cost per completed task: Within the target unit economics |
| First verification | Confirm token usage is recorded for every request. |
| Related controls | PR-093, PR-094, PR-083 |

## Case 276: Token Costs - Costs grow silently

<a id="case-276-token-costs-costs-grow-silently"></a>

**Context.** This case concerns the symptom "Costs grow silently" in the ai application development control Token Costs. The control is owned by the ai engineer and is classified as P0.

**Symptom.** Costs grow silently

**Cause.** Context is unbounded

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Trim and summarize context.

**Prevention.** Instrument token usage per request and user. See the full implementation sequence in PR-092.

| Field | Value |
| --- | --- |
| Control | PR-092 - Token Costs |
| Category | AI Application Development |
| SLO | Cost per completed task: Within the target unit economics |
| First verification | Confirm token usage is recorded for every request. |
| Related controls | PR-093, PR-094, PR-083 |

## Case 277: Spend Caps - Unexpected bill

<a id="case-277-spend-caps-unexpected-bill"></a>

**Context.** This case concerns the symptom "Unexpected bill" in the ai application development control Spend Caps. The control is owned by the finance lead and is classified as P0.

**Symptom.** Unexpected bill

**Cause.** No hard cap

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Set one.

**Prevention.** Set provider-level spend limits. See the full implementation sequence in PR-093.

| Field | Value |
| --- | --- |
| Control | PR-093 - Spend Caps |
| Category | AI Application Development |
| SLO | Budget overrun incidents: Zero |
| First verification | Confirm the provider hard cap is enabled. |
| Related controls | PR-092, PR-083, PR-095 |

## Case 278: Spend Caps - Service stops silently at the cap

<a id="case-278-spend-caps-service-stops-silently-at-the-cap"></a>

**Context.** This case concerns the symptom "Service stops silently at the cap" in the ai application development control Spend Caps. The control is owned by the finance lead and is classified as P0.

**Symptom.** Service stops silently at the cap

**Cause.** No fallback

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Add a fallback model or message.

**Prevention.** Set provider-level spend limits. See the full implementation sequence in PR-093.

| Field | Value |
| --- | --- |
| Control | PR-093 - Spend Caps |
| Category | AI Application Development |
| SLO | Budget overrun incidents: Zero |
| First verification | Confirm the provider hard cap is enabled. |
| Related controls | PR-092, PR-083, PR-095 |

## Case 279: Spend Caps - Cap too low for launch

<a id="case-279-spend-caps-cap-too-low-for-launch"></a>

**Context.** This case concerns the symptom "Cap too low for launch" in the ai application development control Spend Caps. The control is owned by the finance lead and is classified as P0.

**Symptom.** Cap too low for launch

**Cause.** No forecast

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Estimate usage before launch.

**Prevention.** Set provider-level spend limits. See the full implementation sequence in PR-093.

| Field | Value |
| --- | --- |
| Control | PR-093 - Spend Caps |
| Category | AI Application Development |
| SLO | Budget overrun incidents: Zero |
| First verification | Confirm the provider hard cap is enabled. |
| Related controls | PR-092, PR-083, PR-095 |

## Case 280: Context Limits - Request fails with context length error

<a id="case-280-context-limits-request-fails-with-context-length-error"></a>

**Context.** This case concerns the symptom "Request fails with context length error" in the ai application development control Context Limits. The control is owned by the ai engineer and is classified as P1.

**Symptom.** Request fails with context length error

**Cause.** No trimming

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Summarize and trim.

**Prevention.** Measure token counts before sending. See the full implementation sequence in PR-094.

| Field | Value |
| --- | --- |
| Control | PR-094 - Context Limits |
| Category | AI Application Development |
| SLO | Context overflow errors: Zero |
| First verification | Send a very long conversation and confirm it still works. |
| Related controls | PR-092, PR-098, PR-101 |

## Case 281: Context Limits - Summary loses critical details

<a id="case-281-context-limits-summary-loses-critical-details"></a>

**Context.** This case concerns the symptom "Summary loses critical details" in the ai application development control Context Limits. The control is owned by the ai engineer and is classified as P1.

**Symptom.** Summary loses critical details

**Cause.** Aggressive truncation

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Use structured summaries.

**Prevention.** Measure token counts before sending. See the full implementation sequence in PR-094.

| Field | Value |
| --- | --- |
| Control | PR-094 - Context Limits |
| Category | AI Application Development |
| SLO | Context overflow errors: Zero |
| First verification | Send a very long conversation and confirm it still works. |
| Related controls | PR-092, PR-098, PR-101 |

## Case 282: Context Limits - Costs remain high

<a id="case-282-context-limits-costs-remain-high"></a>

**Context.** This case concerns the symptom "Costs remain high" in the ai application development control Context Limits. The control is owned by the ai engineer and is classified as P1.

**Symptom.** Costs remain high

**Cause.** Context not reduced

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Retrieve fewer, more relevant chunks.

**Prevention.** Measure token counts before sending. See the full implementation sequence in PR-094.

| Field | Value |
| --- | --- |
| Control | PR-094 - Context Limits |
| Category | AI Application Development |
| SLO | Context overflow errors: Zero |
| First verification | Send a very long conversation and confirm it still works. |
| Related controls | PR-092, PR-098, PR-101 |

## Case 283: Model Fallbacks - Feature unavailable during a provider outage

<a id="case-283-model-fallbacks-feature-unavailable-during-a-provider-outage"></a>

**Context.** This case concerns the symptom "Feature unavailable during a provider outage" in the ai application development control Model Fallbacks. The control is owned by the ai engineer and is classified as P1.

**Symptom.** Feature unavailable during a provider outage

**Cause.** No fallback

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Add one.

**Prevention.** Define a primary and fallback model. See the full implementation sequence in PR-095.

| Field | Value |
| --- | --- |
| Control | PR-095 - Model Fallbacks |
| Category | AI Application Development |
| SLO | AI feature availability: Above 99.5% |
| First verification | Disable the primary provider and confirm the fallback responds. |
| Related controls | PR-045, PR-092, PR-096 |

## Case 284: Model Fallbacks - Fallback produces poor results

<a id="case-284-model-fallbacks-fallback-produces-poor-results"></a>

**Context.** This case concerns the symptom "Fallback produces poor results" in the ai application development control Model Fallbacks. The control is owned by the ai engineer and is classified as P1.

**Symptom.** Fallback produces poor results

**Cause.** Model capability mismatch

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Choose a comparable model.

**Prevention.** Define a primary and fallback model. See the full implementation sequence in PR-095.

| Field | Value |
| --- | --- |
| Control | PR-095 - Model Fallbacks |
| Category | AI Application Development |
| SLO | AI feature availability: Above 99.5% |
| First verification | Disable the primary provider and confirm the fallback responds. |
| Related controls | PR-045, PR-092, PR-096 |

## Case 285: Model Fallbacks - Fallback costs more

<a id="case-285-model-fallbacks-fallback-costs-more"></a>

**Context.** This case concerns the symptom "Fallback costs more" in the ai application development control Model Fallbacks. The control is owned by the ai engineer and is classified as P1.

**Symptom.** Fallback costs more

**Cause.** No cost comparison

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Monitor fallback spend.

**Prevention.** Define a primary and fallback model. See the full implementation sequence in PR-095.

| Field | Value |
| --- | --- |
| Control | PR-095 - Model Fallbacks |
| Category | AI Application Development |
| SLO | AI feature availability: Above 99.5% |
| First verification | Disable the primary provider and confirm the fallback responds. |
| Related controls | PR-045, PR-092, PR-096 |

## Case 286: Streaming - No output until completion

<a id="case-286-streaming-no-output-until-completion"></a>

**Context.** This case concerns the symptom "No output until completion" in the ai application development control Streaming. The control is owned by the ai engineer and is classified as P1.

**Symptom.** No output until completion

**Cause.** Streaming not implemented

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Stream.

**Prevention.** Use a streaming API. See the full implementation sequence in PR-096.

| Field | Value |
| --- | --- |
| Control | PR-096 - Streaming |
| Category | AI Application Development |
| SLO | Time to first token: Under 1 second |
| First verification | Confirm the first token appears quickly. |
| Related controls | PR-095, STATE-41, STATE-02 |

## Case 287: Streaming - Screen reader overload

<a id="case-287-streaming-screen-reader-overload"></a>

**Context.** This case concerns the symptom "Screen reader overload" in the ai application development control Streaming. The control is owned by the ai engineer and is classified as P1.

**Symptom.** Screen reader overload

**Cause.** Unthrottled updates

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Throttle announcements.

**Prevention.** Use a streaming API. See the full implementation sequence in PR-096.

| Field | Value |
| --- | --- |
| Control | PR-096 - Streaming |
| Category | AI Application Development |
| SLO | Time to first token: Under 1 second |
| First verification | Confirm the first token appears quickly. |
| Related controls | PR-095, STATE-41, STATE-02 |

## Case 288: Streaming - Partial output is treated as final

<a id="case-288-streaming-partial-output-is-treated-as-final"></a>

**Context.** This case concerns the symptom "Partial output is treated as final" in the ai application development control Streaming. The control is owned by the ai engineer and is classified as P1.

**Symptom.** Partial output is treated as final

**Cause.** No completion marker

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Mark completion clearly.

**Prevention.** Use a streaming API. See the full implementation sequence in PR-096.

| Field | Value |
| --- | --- |
| Control | PR-096 - Streaming |
| Category | AI Application Development |
| SLO | Time to first token: Under 1 second |
| First verification | Confirm the first token appears quickly. |
| Related controls | PR-095, STATE-41, STATE-02 |

## Case 289: Provider Rate Limits - Users see rate-limit errors

<a id="case-289-provider-rate-limits-users-see-rate-limit-errors"></a>

**Context.** This case concerns the symptom "Users see rate-limit errors" in the ai application development control Provider Rate Limits. The control is owned by the ai engineer and is classified as P1.

**Symptom.** Users see rate-limit errors

**Cause.** 429 not handled

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Queue and retry.

**Prevention.** Read rate-limit headers. See the full implementation sequence in PR-097.

| Field | Value |
| --- | --- |
| Control | PR-097 - Provider Rate Limits |
| Category | AI Application Development |
| SLO | 429-related user errors: Under 0.1% |
| First verification | Simulate a 429 and confirm the request is queued and retried. |
| Related controls | PR-095, PR-093, STATE-29 |

## Case 290: Provider Rate Limits - Retry storm

<a id="case-290-provider-rate-limits-retry-storm"></a>

**Context.** This case concerns the symptom "Retry storm" in the ai application development control Provider Rate Limits. The control is owned by the ai engineer and is classified as P1.

**Symptom.** Retry storm

**Cause.** Immediate retries

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Backoff and jitter.

**Prevention.** Read rate-limit headers. See the full implementation sequence in PR-097.

| Field | Value |
| --- | --- |
| Control | PR-097 - Provider Rate Limits |
| Category | AI Application Development |
| SLO | 429-related user errors: Under 0.1% |
| First verification | Simulate a 429 and confirm the request is queued and retried. |
| Related controls | PR-095, PR-093, STATE-29 |

## Case 291: Provider Rate Limits - Batch work starves user requests

<a id="case-291-provider-rate-limits-batch-work-starves-user-requests"></a>

**Context.** This case concerns the symptom "Batch work starves user requests" in the ai application development control Provider Rate Limits. The control is owned by the ai engineer and is classified as P1.

**Symptom.** Batch work starves user requests

**Cause.** No prioritization

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Prioritize interactive traffic.

**Prevention.** Read rate-limit headers. See the full implementation sequence in PR-097.

| Field | Value |
| --- | --- |
| Control | PR-097 - Provider Rate Limits |
| Category | AI Application Development |
| SLO | 429-related user errors: Under 0.1% |
| First verification | Simulate a 429 and confirm the request is queued and retried. |
| Related controls | PR-095, PR-093, STATE-29 |

## Case 292: Evals - Quality regresses silently

<a id="case-292-evals-quality-regresses-silently"></a>

**Context.** This case concerns the symptom "Quality regresses silently" in the ai application development control Evals. The control is owned by the ai engineer and is classified as P0.

**Symptom.** Quality regresses silently

**Cause.** No eval suite

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Build one.

**Prevention.** Collect a representative evaluation set. See the full implementation sequence in PR-098.

| Field | Value |
| --- | --- |
| Control | PR-098 - Evals |
| Category | AI Application Development |
| SLO | Eval pass rate: Above 85% and not declining |
| First verification | Run evals on the current prompt and record a baseline. |
| Related controls | PR-099, PR-091, PR-094 |

## Case 293: Evals - Evals are too easy

<a id="case-293-evals-evals-are-too-easy"></a>

**Context.** This case concerns the symptom "Evals are too easy" in the ai application development control Evals. The control is owned by the ai engineer and is classified as P0.

**Symptom.** Evals are too easy

**Cause.** Cases lack real examples

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Use production samples.

**Prevention.** Collect a representative evaluation set. See the full implementation sequence in PR-098.

| Field | Value |
| --- | --- |
| Control | PR-098 - Evals |
| Category | AI Application Development |
| SLO | Eval pass rate: Above 85% and not declining |
| First verification | Run evals on the current prompt and record a baseline. |
| Related controls | PR-099, PR-091, PR-094 |

## Case 294: Evals - Judge is unreliable

<a id="case-294-evals-judge-is-unreliable"></a>

**Context.** This case concerns the symptom "Judge is unreliable" in the ai application development control Evals. The control is owned by the ai engineer and is classified as P0.

**Symptom.** Judge is unreliable

**Cause.** Single LLM grader

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Use multiple graders and human spot checks.

**Prevention.** Collect a representative evaluation set. See the full implementation sequence in PR-098.

| Field | Value |
| --- | --- |
| Control | PR-098 - Evals |
| Category | AI Application Development |
| SLO | Eval pass rate: Above 85% and not declining |
| First verification | Run evals on the current prompt and record a baseline. |
| Related controls | PR-099, PR-091, PR-094 |

## Case 295: Hallucination Checks - Confident but wrong answer

<a id="case-295-hallucination-checks-confident-but-wrong-answer"></a>

**Context.** This case concerns the symptom "Confident but wrong answer" in the ai application development control Hallucination Checks. The control is owned by the ai engineer and is classified as P0.

**Symptom.** Confident but wrong answer

**Cause.** No grounding

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Retrieve and cite.

**Prevention.** Retrieve authoritative sources. See the full implementation sequence in PR-099.

| Field | Value |
| --- | --- |
| Control | PR-099 - Hallucination Checks |
| Category | AI Application Development |
| SLO | Groundedness score: Above 0.9 on eval set |
| First verification | Check that factual claims include citations. |
| Related controls | PR-098, PR-101, PR-091 |

## Case 296: Hallucination Checks - Broken JSON

<a id="case-296-hallucination-checks-broken-json"></a>

**Context.** This case concerns the symptom "Broken JSON" in the ai application development control Hallucination Checks. The control is owned by the ai engineer and is classified as P0.

**Symptom.** Broken JSON

**Cause.** No schema validation

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Validate and retry.

**Prevention.** Retrieve authoritative sources. See the full implementation sequence in PR-099.

| Field | Value |
| --- | --- |
| Control | PR-099 - Hallucination Checks |
| Category | AI Application Development |
| SLO | Groundedness score: Above 0.9 on eval set |
| First verification | Check that factual claims include citations. |
| Related controls | PR-098, PR-101, PR-091 |

## Case 297: Hallucination Checks - Citations are fabricated

<a id="case-297-hallucination-checks-citations-are-fabricated"></a>

**Context.** This case concerns the symptom "Citations are fabricated" in the ai application development control Hallucination Checks. The control is owned by the ai engineer and is classified as P0.

**Symptom.** Citations are fabricated

**Cause.** No source verification

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Only cite retrieved documents.

**Prevention.** Retrieve authoritative sources. See the full implementation sequence in PR-099.

| Field | Value |
| --- | --- |
| Control | PR-099 - Hallucination Checks |
| Category | AI Application Development |
| SLO | Groundedness score: Above 0.9 on eval set |
| First verification | Check that factual claims include citations. |
| Related controls | PR-098, PR-101, PR-091 |

## Case 298: Embeddings - Relevant content is not retrieved

<a id="case-298-embeddings-relevant-content-is-not-retrieved"></a>

**Context.** This case concerns the symptom "Relevant content is not retrieved" in the ai application development control Embeddings. The control is owned by the ai engineer and is classified as P1.

**Symptom.** Relevant content is not retrieved

**Cause.** Poor chunking or embedding model

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Tune chunk size and evaluate.

**Prevention.** Choose an embedding model. See the full implementation sequence in PR-100.

| Field | Value |
| --- | --- |
| Control | PR-100 - Embeddings |
| Category | AI Application Development |
| SLO | Retrieval recall: Above 0.8 on eval set |
| First verification | Search with a synonym and confirm the relevant chunk is returned. |
| Related controls | PR-101, PR-099, PR-092 |

## Case 299: Embeddings - Search is slow

<a id="case-299-embeddings-search-is-slow"></a>

**Context.** This case concerns the symptom "Search is slow" in the ai application development control Embeddings. The control is owned by the ai engineer and is classified as P1.

**Symptom.** Search is slow

**Cause.** No approximate index

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Use an ANN index.

**Prevention.** Choose an embedding model. See the full implementation sequence in PR-100.

| Field | Value |
| --- | --- |
| Control | PR-100 - Embeddings |
| Category | AI Application Development |
| SLO | Retrieval recall: Above 0.8 on eval set |
| First verification | Search with a synonym and confirm the relevant chunk is returned. |
| Related controls | PR-101, PR-099, PR-092 |

## Case 300: Embeddings - Costs are high

<a id="case-300-embeddings-costs-are-high"></a>

**Context.** This case concerns the symptom "Costs are high" in the ai application development control Embeddings. The control is owned by the ai engineer and is classified as P1.

**Symptom.** Costs are high

**Cause.** Embeddings regenerated unnecessarily

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Cache and deduplicate.

**Prevention.** Choose an embedding model. See the full implementation sequence in PR-100.

| Field | Value |
| --- | --- |
| Control | PR-100 - Embeddings |
| Category | AI Application Development |
| SLO | Retrieval recall: Above 0.8 on eval set |
| First verification | Search with a synonym and confirm the relevant chunk is returned. |
| Related controls | PR-101, PR-099, PR-092 |

## Case 301: Vector Search - Private data leaks into answers

<a id="case-301-vector-search-private-data-leaks-into-answers"></a>

**Context.** This case concerns the symptom "Private data leaks into answers" in the ai application development control Vector Search. The control is owned by the ai engineer and is classified as P1.

**Symptom.** Private data leaks into answers

**Cause.** No authorization filter

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Filter by tenant and ACL.

**Prevention.** Apply metadata filters before similarity search. See the full implementation sequence in PR-101.

| Field | Value |
| --- | --- |
| Control | PR-101 - Vector Search |
| Category | AI Application Development |
| SLO | Cross-tenant retrieval incidents: Zero |
| First verification | Attempt to retrieve another tenant's document and confirm it is filtered out. |
| Related controls | PR-100, PR-099, PR-048 |

## Case 302: Vector Search - Irrelevant chunks retrieved

<a id="case-302-vector-search-irrelevant-chunks-retrieved"></a>

**Context.** This case concerns the symptom "Irrelevant chunks retrieved" in the ai application development control Vector Search. The control is owned by the ai engineer and is classified as P1.

**Symptom.** Irrelevant chunks retrieved

**Cause.** Threshold too low

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Raise the threshold and rerank.

**Prevention.** Apply metadata filters before similarity search. See the full implementation sequence in PR-101.

| Field | Value |
| --- | --- |
| Control | PR-101 - Vector Search |
| Category | AI Application Development |
| SLO | Cross-tenant retrieval incidents: Zero |
| First verification | Attempt to retrieve another tenant's document and confirm it is filtered out. |
| Related controls | PR-100, PR-099, PR-048 |

## Case 303: Vector Search - Hybrid search missing

<a id="case-303-vector-search-hybrid-search-missing"></a>

**Context.** This case concerns the symptom "Hybrid search missing" in the ai application development control Vector Search. The control is owned by the ai engineer and is classified as P1.

**Symptom.** Hybrid search missing

**Cause.** Exact IDs not matched

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Combine vector and keyword search.

**Prevention.** Apply metadata filters before similarity search. See the full implementation sequence in PR-101.

| Field | Value |
| --- | --- |
| Control | PR-101 - Vector Search |
| Category | AI Application Development |
| SLO | Cross-tenant retrieval incidents: Zero |
| First verification | Attempt to retrieve another tenant's document and confirm it is filtered out. |
| Related controls | PR-100, PR-099, PR-048 |

## Case 304: Caching AI Answers - Users receive another tenant's answer

<a id="case-304-caching-ai-answers-users-receive-another-tenant-s-answer"></a>

**Context.** This case concerns the symptom "Users receive another tenant's answer" in the ai application development control Caching AI Answers. The control is owned by the ai engineer and is classified as P2.

**Symptom.** Users receive another tenant's answer

**Cause.** Cache key omits tenant

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Include tenant and permissions.

**Prevention.** Identify repeatable query types. See the full implementation sequence in PR-102.

| Field | Value |
| --- | --- |
| Control | PR-102 - Caching AI Answers |
| Category | AI Application Development |
| SLO | Cache hit rate: Above 30% for repetitive workloads |
| First verification | Ask the same question twice and confirm the cache is used. |
| Related controls | PR-092, PR-016, PR-099 |

## Case 305: Caching AI Answers - Stale answer after source update

<a id="case-305-caching-ai-answers-stale-answer-after-source-update"></a>

**Context.** This case concerns the symptom "Stale answer after source update" in the ai application development control Caching AI Answers. The control is owned by the ai engineer and is classified as P2.

**Symptom.** Stale answer after source update

**Cause.** No invalidation

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Invalidate on source change.

**Prevention.** Identify repeatable query types. See the full implementation sequence in PR-102.

| Field | Value |
| --- | --- |
| Control | PR-102 - Caching AI Answers |
| Category | AI Application Development |
| SLO | Cache hit rate: Above 30% for repetitive workloads |
| First verification | Ask the same question twice and confirm the cache is used. |
| Related controls | PR-092, PR-016, PR-099 |

## Case 306: Caching AI Answers - Cache hit rate is low

<a id="case-306-caching-ai-answers-cache-hit-rate-is-low"></a>

**Context.** This case concerns the symptom "Cache hit rate is low" in the ai application development control Caching AI Answers. The control is owned by the ai engineer and is classified as P2.

**Symptom.** Cache hit rate is low

**Cause.** Queries are too varied

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Normalize and use semantic caching cautiously.

**Prevention.** Identify repeatable query types. See the full implementation sequence in PR-102.

| Field | Value |
| --- | --- |
| Control | PR-102 - Caching AI Answers |
| Category | AI Application Development |
| SLO | Cache hit rate: Above 30% for repetitive workloads |
| First verification | Ask the same question twice and confirm the cache is used. |
| Related controls | PR-092, PR-016, PR-099 |

## Case 307: Disaster Recovery Drills - Team freezes during a real outage

<a id="case-307-disaster-recovery-drills-team-freezes-during-a-real-outage"></a>

**Context.** This case concerns the symptom "Team freezes during a real outage" in the disaster recovery control Disaster Recovery Drills. The control is owned by the engineering manager and is classified as P0.

**Symptom.** Team freezes during a real outage

**Cause.** No rehearsal

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Run drills.

**Prevention.** Write a recovery runbook covering each failure scenario. See the full implementation sequence in PR-103.

| Field | Value |
| --- | --- |
| Control | PR-103 - Disaster Recovery Drills |
| Category | Disaster Recovery |
| SLO | Recovery time objective: Under 1 hour for a full regional failure |
| First verification | Run a tabletop exercise and record gaps. |
| Related controls | PR-006, PR-007, PR-047 |

## Case 308: Disaster Recovery Drills - Secrets unavailable during recovery

<a id="case-308-disaster-recovery-drills-secrets-unavailable-during-recovery"></a>

**Context.** This case concerns the symptom "Secrets unavailable during recovery" in the disaster recovery control Disaster Recovery Drills. The control is owned by the engineering manager and is classified as P0.

**Symptom.** Secrets unavailable during recovery

**Cause.** No offline copy

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Store encrypted break-glass credentials.

**Prevention.** Write a recovery runbook covering each failure scenario. See the full implementation sequence in PR-103.

| Field | Value |
| --- | --- |
| Control | PR-103 - Disaster Recovery Drills |
| Category | Disaster Recovery |
| SLO | Recovery time objective: Under 1 hour for a full regional failure |
| First verification | Run a tabletop exercise and record gaps. |
| Related controls | PR-006, PR-007, PR-047 |

## Case 309: Disaster Recovery Drills - Runbook is outdated

<a id="case-309-disaster-recovery-drills-runbook-is-outdated"></a>

**Context.** This case concerns the symptom "Runbook is outdated" in the disaster recovery control Disaster Recovery Drills. The control is owned by the engineering manager and is classified as P0.

**Symptom.** Runbook is outdated

**Cause.** No review after changes

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Update quarterly.

**Prevention.** Write a recovery runbook covering each failure scenario. See the full implementation sequence in PR-103.

| Field | Value |
| --- | --- |
| Control | PR-103 - Disaster Recovery Drills |
| Category | Disaster Recovery |
| SLO | Recovery time objective: Under 1 hour for a full regional failure |
| First verification | Run a tabletop exercise and record gaps. |
| Related controls | PR-006, PR-007, PR-047 |
