# Volume 15 - Analytics event catalog

<a id="volume-15-analytics-event-catalog"></a>

This volume defines a minimum analytics event catalog for production controls and UI states. Events are named consistently, include the properties needed for diagnosis, and exclude personal data. The catalog is a starting point; adapt event names to the product's existing taxonomy.

Use the same event family for every control. The event name encodes the control identifier so that dashboards and alerts can be generated without a separate mapping. Properties should be enumerated, not free text, and should never contain personal data.

## Control event family

<a id="control-event-family"></a>

| Event pattern | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| control.{id}.checked | Automated verification runs | {id}, result, duration_ms, environment | Track control health |
| control.{id}.failed | Verification fails | {id}, reason, environment, severity | Detect regression |
| control.{id}.reviewed | Manual review completed | {id}, reviewer_role, outcome | Evidence of review |
| control.{id}.remediated | A failure is fixed | {id}, incident_id, duration_ms | Measure recovery |

**Examples.** The first ten controls illustrate the naming convention. Generate the remaining events from the same pattern rather than maintaining a separate list.

| Event | Trigger | Properties |
| --- | --- | --- |
| control.pr-001.checked | Verification runs | PR-001, result, duration_ms |
| control.pr-002.checked | Verification runs | PR-002, result, duration_ms |
| control.pr-003.checked | Verification runs | PR-003, result, duration_ms |
| control.pr-004.checked | Verification runs | PR-004, result, duration_ms |
| control.pr-005.checked | Verification runs | PR-005, result, duration_ms |
| control.pr-006.checked | Verification runs | PR-006, result, duration_ms |
| control.pr-007.checked | Verification runs | PR-007, result, duration_ms |
| control.pr-008.checked | Verification runs | PR-008, result, duration_ms |
| control.pr-009.checked | Verification runs | PR-009, result, duration_ms |
| control.pr-010.checked | Verification runs | PR-010, result, duration_ms |

## State event family

<a id="state-event-family"></a>

Every state should emit at least three events: viewed, action, and abandoned. The viewed event measures frequency, the action event measures recovery, and the abandoned event measures friction. Add an error event when the state itself can fail to render.

| Event pattern | Trigger | Properties | Purpose |
| --- | --- | --- | --- |
| state.{id}.viewed | State becomes visible | screen, context, session_id | Measure frequency |
| state.{id}.action | Primary action activated | action, screen, session_id | Measure recovery |
| state.{id}.abandoned | User leaves without acting | screen, duration_ms, session_id | Measure friction |
| state.{id}.error | State fails to render | error_code, component, session_id | Measure defects |
| state.{id}.duration | State persists beyond the expected duration | duration_ms, screen, session_id | Measure performance |

| State | Viewed | Action | Abandoned |
| --- | --- | --- | --- |
| STATE-01 - Empty State | state.state-01.viewed | state.state-01.action | state.state-01.abandoned |
| STATE-02 - Loading State | state.state-02.viewed | state.state-02.action | state.state-02.abandoned |
| STATE-03 - Saving State | state.state-03.viewed | state.state-03.action | state.state-03.abandoned |
| STATE-04 - Progress State | state.state-04.viewed | state.state-04.action | state.state-04.abandoned |
| STATE-05 - Error State | state.state-05.viewed | state.state-05.action | state.state-05.abandoned |
| STATE-06 - Permission Denied | state.state-06.viewed | state.state-06.action | state.state-06.abandoned |
| STATE-07 - Success State | state.state-07.viewed | state.state-07.action | state.state-07.abandoned |
| STATE-08 - No Results State | state.state-08.viewed | state.state-08.action | state.state-08.abandoned |
| STATE-09 - Validation State | state.state-09.viewed | state.state-09.action | state.state-09.abandoned |
| STATE-10 - Warning State | state.state-10.viewed | state.state-10.action | state.state-10.abandoned |
| STATE-11 - Offline State | state.state-11.viewed | state.state-11.action | state.state-11.abandoned |
| STATE-12 - Reconnecting State | state.state-12.viewed | state.state-12.action | state.state-12.abandoned |
| STATE-13 - Session Expired | state.state-13.viewed | state.state-13.action | state.state-13.abandoned |
| STATE-14 - Unsaved Changes | state.state-14.viewed | state.state-14.action | state.state-14.abandoned |
| STATE-15 - Partial Success | state.state-15.viewed | state.state-15.action | state.state-15.abandoned |
| STATE-16 - Disabled State | state.state-16.viewed | state.state-16.action | state.state-16.abandoned |
| STATE-17 - Confirmation State | state.state-17.viewed | state.state-17.action | state.state-17.abandoned |
| STATE-18 - Timeout State | state.state-18.viewed | state.state-18.action | state.state-18.abandoned |
| STATE-19 - Conflict State | state.state-19.viewed | state.state-19.action | state.state-19.abandoned |
| STATE-20 - Upload / Download State | state.state-20.viewed | state.state-20.action | state.state-20.abandoned |
| STATE-21 - Background Processing | state.state-21.viewed | state.state-21.action | state.state-21.abandoned |
| STATE-22 - Cancelled State | state.state-22.viewed | state.state-22.action | state.state-22.abandoned |
| STATE-23 - Maintenance State | state.state-23.viewed | state.state-23.action | state.state-23.abandoned |
| STATE-24 - First-Time User | state.state-24.viewed | state.state-24.action | state.state-24.abandoned |
| STATE-25 - Completion State | state.state-25.viewed | state.state-25.action | state.state-25.abandoned |
| STATE-26 - Hover / Focus / Pressed | state.state-26.viewed | state.state-26.action | state.state-26.abandoned |
| STATE-27 - Instant Update & Undo (Optimistic UI) | state.state-27.viewed | state.state-27.action | state.state-27.abandoned |
| STATE-28 - Undo State | state.state-28.viewed | state.state-28.action | state.state-28.abandoned |
| STATE-29 - Too Many Requests | state.state-29.viewed | state.state-29.action | state.state-29.abandoned |
| STATE-30 - Waiting in Queue | state.state-30.viewed | state.state-30.action | state.state-30.abandoned |
| STATE-31 - Old Data State | state.state-31.viewed | state.state-31.action | state.state-31.abandoned |
| STATE-32 - Sync State | state.state-32.viewed | state.state-32.action | state.state-32.abandoned |
| STATE-33 - Multi-Step Form | state.state-33.viewed | state.state-33.action | state.state-33.abandoned |
| STATE-34 - Accessibility State | state.state-34.viewed | state.state-34.action | state.state-34.abandoned |
| STATE-35 - Update Required | state.state-35.viewed | state.state-35.action | state.state-35.abandoned |
| STATE-36 - Deferred Deep Link | state.state-36.viewed | state.state-36.action | state.state-36.abandoned |
| STATE-37 - OS Permission Primer | state.state-37.viewed | state.state-37.action | state.state-37.abandoned |
| STATE-38 - Quota / Credit Exhausted | state.state-38.viewed | state.state-38.action | state.state-38.abandoned |
| STATE-39 - Read-Only Mode | state.state-39.viewed | state.state-39.action | state.state-39.abandoned |
| STATE-40 - Deprecation & Sunset Notice | state.state-40.viewed | state.state-40.action | state.state-40.abandoned |
| STATE-41 - Streaming Partial Output | state.state-41.viewed | state.state-41.action | state.state-41.abandoned |
| STATE-42 - Infinite Scroll End | state.state-42.viewed | state.state-42.action | state.state-42.abandoned |
| STATE-43 - Idle Timeout Warning | state.state-43.viewed | state.state-43.action | state.state-43.abandoned |
| STATE-44 - Storage Limit Reached | state.state-44.viewed | state.state-44.action | state.state-44.abandoned |
| STATE-45 - Background Refresh (Pull-to-Refresh) | state.state-45.viewed | state.state-45.action | state.state-45.abandoned |

## Event design principles

<a id="event-design-principles"></a>

Analytics quality is determined by design, not by volume. A small, well-defined event catalog is more useful than a large, inconsistent one. The principles below apply to every event, whether it describes a UI state or a production control.

- One event means one thing. Do not overload an event with multiple meanings depending on context.
- Name the object and the action, such as project.created or checkout.started.
- Use snake_case for event names and property names, and keep the taxonomy stable.
- Include the context needed to interpret the event: screen, variant, session, and cohort.
- Enumerate properties rather than passing free text; free text cannot be analyzed reliably.
- Exclude personal data by default. If a join is required, use a pseudonymous identifier.
- Version the taxonomy and document breaking changes before shipping them.

**Anti-patterns.** Tracking every click produces noise. Tracking only page views produces blindness. Tracking the event name without properties produces ambiguity. Tracking a success event before the server confirms success produces false metrics.

## Tracking plan template

<a id="tracking-plan-template"></a>

A tracking plan is the contract between product, engineering, and analytics. Every event in production should appear in the plan with an owner and a purpose. The table below is a minimum template.

| Field | Purpose | Example |
| --- | --- | --- |
| Event name | Stable identifier | checkout.payment.submitted |
| Trigger | When the event fires | User taps the pay button |
| Properties | Context and dimensions | amount, currency, payment_method, step |
| Owner | Person accountable for accuracy | Payments PM |
| Purpose | Decision the event supports | Diagnose payment abandonment |
| PII policy | Whether personal data is allowed | No payment details; amount only |
| Version | Taxonomy version | v1 |

## Domain event examples

<a id="domain-event-examples"></a>

The examples below show how the same event design principles apply across domains. Use them as patterns, not as a complete catalog.

| Domain | Event | Properties | Decision supported |
| --- | --- | --- | --- |
| Authentication | auth.login.succeeded | method, device, mfa_used | Measure friction and security |
| Onboarding | onboarding.step.completed | step, skipped, time_ms | Measure activation |
| Checkout | checkout.step abandoned | step, reason, cart_value | Diagnose drop-off |
| Payments | payment.failed | reason, provider, amount, retryable | Improve recovery |
| AI assistant | ai.response.completed | model, tokens_in, tokens_out, grounded | Measure cost and quality |
| Collaboration | document.conflict.resolved | resolution, actor_count | Measure conflict frequency |
| Search | search.zero_results | query_length, filters_count | Improve search quality |
| Account | account.deleted | reason, tenure_days | Understand churn |

## Analytics governance

<a id="analytics-governance"></a>

Governance keeps the catalog useful as the product grows. Without it, events accumulate, definitions drift, and dashboards become unreliable.

- Assign an owner for the taxonomy and for each domain.
- Review the catalog quarterly for unused, duplicate, or ambiguous events.
- Deprecate events with a notice period and a migration note.
- Validate event schemas in CI before release.
- Document changes in a changelog that analysts can read.
- Track the cost of instrumentation and remove events that no longer inform decisions.

## Analytics QA

<a id="analytics-qa"></a>

Instrumentation is software and must be tested. The most common failures are duplicate events, missing context, bot traffic, and events that fire before the action actually succeeds.

| Failure | Detection | Fix |
| --- | --- | --- |
| Duplicate events | Compare event counts with server records | Add a client event ID and deduplicate |
| Missing context | Inspect properties for null values | Make required properties non-nullable |
| Bot traffic | Segment by user agent and behavior | Filter bots before analysis |
| Premature success event | Compare with server confirmation | Fire the event from the server response |
| PII leakage | Scan payloads for patterns | Scrub and move to pseudonymous IDs |
| Taxonomy drift | Compare event names across releases | Enforce the schema in CI |

## Privacy rules

<a id="privacy-rules"></a>

- Do not include names, email addresses, phone numbers, payment details, or free-text user content in event properties.
- Use stable pseudonymous identifiers where join is required.
- Respect consent settings and regional rules.
- Document the purpose of every event and retire events that no longer inform decisions.
- Review the catalog quarterly for PII and drift.
