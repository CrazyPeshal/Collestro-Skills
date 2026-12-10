# Volume 12 - Failure Case Library (309 Failure Cases) (Part 2 of 4)

## Case 88: Autoscaling - Scaling does not trigger

<a id="case-88-autoscaling-scaling-does-not-trigger"></a>

**Context.** This case concerns the symptom "Scaling does not trigger" in the performance & infrastructure control Autoscaling. The control is owned by the platform engineer and is classified as P2.

**Symptom.** Scaling does not trigger

**Cause.** Metric is not a good signal

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Use queue depth or latency instead of CPU.

**Prevention.** Define scaling metrics based on queue depth or request latency. See the full implementation sequence in PR-030.

| Field | Value |
| --- | --- |
| Control | PR-030 - Autoscaling |
| Category | Performance & Infrastructure |
| SLO | Time to scale up: Under 3 minutes |
| First verification | Run a load test and confirm replicas increase. |
| Related controls | PR-018, PR-003, PR-031 |

## Case 89: Autoscaling - Scale-down causes errors

<a id="case-89-autoscaling-scale-down-causes-errors"></a>

**Context.** This case concerns the symptom "Scale-down causes errors" in the performance & infrastructure control Autoscaling. The control is owned by the platform engineer and is classified as P2.

**Symptom.** Scale-down causes errors

**Cause.** Cooldown is too short

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Extend the stabilization window.

**Prevention.** Define scaling metrics based on queue depth or request latency. See the full implementation sequence in PR-030.

| Field | Value |
| --- | --- |
| Control | PR-030 - Autoscaling |
| Category | Performance & Infrastructure |
| SLO | Time to scale up: Under 3 minutes |
| First verification | Run a load test and confirm replicas increase. |
| Related controls | PR-018, PR-003, PR-031 |

## Case 90: Autoscaling - Database connection limit exhausted

<a id="case-90-autoscaling-database-connection-limit-exhausted"></a>

**Context.** This case concerns the symptom "Database connection limit exhausted" in the performance & infrastructure control Autoscaling. The control is owned by the platform engineer and is classified as P2.

**Symptom.** Database connection limit exhausted

**Cause.** Each replica opens many connections

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Use a pooler or reduce pool size.

**Prevention.** Define scaling metrics based on queue depth or request latency. See the full implementation sequence in PR-030.

| Field | Value |
| --- | --- |
| Control | PR-030 - Autoscaling |
| Category | Performance & Infrastructure |
| SLO | Time to scale up: Under 3 minutes |
| First verification | Run a load test and confirm replicas increase. |
| Related controls | PR-018, PR-003, PR-031 |

## Case 91: CDN - Old assets served after deploy

<a id="case-91-cdn-old-assets-served-after-deploy"></a>

**Context.** This case concerns the symptom "Old assets served after deploy" in the performance & infrastructure control CDN. The control is owned by the platform engineer and is classified as P1.

**Symptom.** Old assets served after deploy

**Cause.** Filenames are not content-hashed

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Use content hashes.

**Prevention.** Put static assets behind a CDN. See the full implementation sequence in PR-031.

| Field | Value |
| --- | --- |
| Control | PR-031 - CDN |
| Category | Performance & Infrastructure |
| SLO | Cache hit ratio: Above 90% for static assets |
| First verification | Confirm assets are served from edge locations. |
| Related controls | PR-016, PR-032, PR-023 |

## Case 92: CDN - Origin overloaded during traffic

<a id="case-92-cdn-origin-overloaded-during-traffic"></a>

**Context.** This case concerns the symptom "Origin overloaded during traffic" in the performance & infrastructure control CDN. The control is owned by the platform engineer and is classified as P1.

**Symptom.** Origin overloaded during traffic

**Cause.** HTML is not cached

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Cache static assets and use a CDN for HTML where possible.

**Prevention.** Put static assets behind a CDN. See the full implementation sequence in PR-031.

| Field | Value |
| --- | --- |
| Control | PR-031 - CDN |
| Category | Performance & Infrastructure |
| SLO | Cache hit ratio: Above 90% for static assets |
| First verification | Confirm assets are served from edge locations. |
| Related controls | PR-016, PR-032, PR-023 |

## Case 93: CDN - Cache poisoning

<a id="case-93-cdn-cache-poisoning"></a>

**Context.** This case concerns the symptom "Cache poisoning" in the performance & infrastructure control CDN. The control is owned by the platform engineer and is classified as P1.

**Symptom.** Cache poisoning

**Cause.** Unkeyed headers vary responses

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Configure the cache key carefully.

**Prevention.** Put static assets behind a CDN. See the full implementation sequence in PR-031.

| Field | Value |
| --- | --- |
| Control | PR-031 - CDN |
| Category | Performance & Infrastructure |
| SLO | Cache hit ratio: Above 90% for static assets |
| First verification | Confirm assets are served from edge locations. |
| Related controls | PR-016, PR-032, PR-023 |

## Case 94: Image Optimization - Page weight exceeds 3 MB

<a id="case-94-image-optimization-page-weight-exceeds-3-mb"></a>

**Context.** This case concerns the symptom "Page weight exceeds 3 MB" in the performance & infrastructure control Image Optimization. The control is owned by the frontend engineer and is classified as P1.

**Symptom.** Page weight exceeds 3 MB

**Cause.** Oversized originals

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Generate responsive variants.

**Prevention.** Measure image weight on key pages. See the full implementation sequence in PR-032.

| Field | Value |
| --- | --- |
| Control | PR-032 - Image Optimization |
| Category | Performance & Infrastructure |
| SLO | Largest Contentful Paint: Under 2.5 seconds on mobile |
| First verification | Measure the total image weight per page. |
| Related controls | PR-031, PR-033, PR-018 |

## Case 95: Image Optimization - Layout shift on load

<a id="case-95-image-optimization-layout-shift-on-load"></a>

**Context.** This case concerns the symptom "Layout shift on load" in the performance & infrastructure control Image Optimization. The control is owned by the frontend engineer and is classified as P1.

**Symptom.** Layout shift on load

**Cause.** No width and height attributes

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Reserve space with aspect ratio.

**Prevention.** Measure image weight on key pages. See the full implementation sequence in PR-032.

| Field | Value |
| --- | --- |
| Control | PR-032 - Image Optimization |
| Category | Performance & Infrastructure |
| SLO | Largest Contentful Paint: Under 2.5 seconds on mobile |
| First verification | Measure the total image weight per page. |
| Related controls | PR-031, PR-033, PR-018 |

## Case 96: Image Optimization - Old browsers show broken images

<a id="case-96-image-optimization-old-browsers-show-broken-images"></a>

**Context.** This case concerns the symptom "Old browsers show broken images" in the performance & infrastructure control Image Optimization. The control is owned by the frontend engineer and is classified as P1.

**Symptom.** Old browsers show broken images

**Cause.** No fallback format

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Use picture with a JPEG fallback.

**Prevention.** Measure image weight on key pages. See the full implementation sequence in PR-032.

| Field | Value |
| --- | --- |
| Control | PR-032 - Image Optimization |
| Category | Performance & Infrastructure |
| SLO | Largest Contentful Paint: Under 2.5 seconds on mobile |
| First verification | Measure the total image weight per page. |
| Related controls | PR-031, PR-033, PR-018 |

## Case 97: Bundle Size - Time to interactive exceeds 5 seconds

<a id="case-97-bundle-size-time-to-interactive-exceeds-5-seconds"></a>

**Context.** This case concerns the symptom "Time to interactive exceeds 5 seconds" in the performance & infrastructure control Bundle Size. The control is owned by the frontend engineer and is classified as P1.

**Symptom.** Time to interactive exceeds 5 seconds

**Cause.** Large initial bundle

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Code-split and remove unused code.

**Prevention.** Measure the initial bundle size. See the full implementation sequence in PR-033.

| Field | Value |
| --- | --- |
| Control | PR-033 - Bundle Size |
| Category | Performance & Infrastructure |
| SLO | Initial JavaScript size: Under 200 KB gzipped |
| First verification | Confirm the initial bundle is within budget. |
| Related controls | PR-032, PR-019, PR-031 |

## Case 98: Bundle Size - Waterfall of requests

<a id="case-98-bundle-size-waterfall-of-requests"></a>

**Context.** This case concerns the symptom "Waterfall of requests" in the performance & infrastructure control Bundle Size. The control is owned by the frontend engineer and is classified as P1.

**Symptom.** Waterfall of requests

**Cause.** Nested lazy loading

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Prefetch likely next routes.

**Prevention.** Measure the initial bundle size. See the full implementation sequence in PR-033.

| Field | Value |
| --- | --- |
| Control | PR-033 - Bundle Size |
| Category | Performance & Infrastructure |
| SLO | Initial JavaScript size: Under 200 KB gzipped |
| First verification | Confirm the initial bundle is within budget. |
| Related controls | PR-032, PR-019, PR-031 |

## Case 99: Bundle Size - Bundle grows silently

<a id="case-99-bundle-size-bundle-grows-silently"></a>

**Context.** This case concerns the symptom "Bundle grows silently" in the performance & infrastructure control Bundle Size. The control is owned by the frontend engineer and is classified as P1.

**Symptom.** Bundle grows silently

**Cause.** No size budget

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Add a CI check.

**Prevention.** Measure the initial bundle size. See the full implementation sequence in PR-033.

| Field | Value |
| --- | --- |
| Control | PR-033 - Bundle Size |
| Category | Performance & Infrastructure |
| SLO | Initial JavaScript size: Under 200 KB gzipped |
| First verification | Confirm the initial bundle is within budget. |
| Related controls | PR-032, PR-019, PR-031 |

## Case 100: Error Tracking - Errors are invisible

<a id="case-100-error-tracking-errors-are-invisible"></a>

**Context.** This case concerns the symptom "Errors are invisible" in the performance & infrastructure control Error Tracking. The control is owned by the site reliability engineer and is classified as P0.

**Symptom.** Errors are invisible

**Cause.** No tracking installed

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Install and verify with a test event.

**Prevention.** Install an error-tracking SDK in the frontend and backend. See the full implementation sequence in PR-034.

| Field | Value |
| --- | --- |
| Control | PR-034 - Error Tracking |
| Category | Performance & Infrastructure |
| SLO | Error visibility: 100% of production services reporting |
| First verification | Trigger a test error and confirm it appears with a stack trace. |
| Related controls | PR-035, PR-037, PR-047 |

## Case 101: Error Tracking - Alert noise is overwhelming

<a id="case-101-error-tracking-alert-noise-is-overwhelming"></a>

**Context.** This case concerns the symptom "Alert noise is overwhelming" in the performance & infrastructure control Error Tracking. The control is owned by the site reliability engineer and is classified as P0.

**Symptom.** Alert noise is overwhelming

**Cause.** Grouping and thresholds are wrong

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Tune grouping and alert thresholds.

**Prevention.** Install an error-tracking SDK in the frontend and backend. See the full implementation sequence in PR-034.

| Field | Value |
| --- | --- |
| Control | PR-034 - Error Tracking |
| Category | Performance & Infrastructure |
| SLO | Error visibility: 100% of production services reporting |
| First verification | Trigger a test error and confirm it appears with a stack trace. |
| Related controls | PR-035, PR-037, PR-047 |

## Case 102: Error Tracking - Sensitive data leaks into events

<a id="case-102-error-tracking-sensitive-data-leaks-into-events"></a>

**Context.** This case concerns the symptom "Sensitive data leaks into events" in the performance & infrastructure control Error Tracking. The control is owned by the site reliability engineer and is classified as P0.

**Symptom.** Sensitive data leaks into events

**Cause.** No scrubbing configured

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Scrub PII and secrets.

**Prevention.** Install an error-tracking SDK in the frontend and backend. See the full implementation sequence in PR-034.

| Field | Value |
| --- | --- |
| Control | PR-034 - Error Tracking |
| Category | Performance & Infrastructure |
| SLO | Error visibility: 100% of production services reporting |
| First verification | Trigger a test error and confirm it appears with a stack trace. |
| Related controls | PR-035, PR-037, PR-047 |

## Case 103: Structured Logs - Cannot correlate a failure across services

<a id="case-103-structured-logs-cannot-correlate-a-failure-across-services"></a>

**Context.** This case concerns the symptom "Cannot correlate a failure across services" in the performance & infrastructure control Structured Logs. The control is owned by the site reliability engineer and is classified as P1.

**Symptom.** Cannot correlate a failure across services

**Cause.** No shared request ID

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Propagate a request ID.

**Prevention.** Adopt a structured logging library. See the full implementation sequence in PR-035.

| Field | Value |
| --- | --- |
| Control | PR-035 - Structured Logs |
| Category | Performance & Infrastructure |
| SLO | Log coverage: 100% of services |
| First verification | Confirm logs are valid JSON and searchable by request ID. |
| Related controls | PR-034, PR-036, PR-037 |

## Case 104: Structured Logs - Logs contain passwords

<a id="case-104-structured-logs-logs-contain-passwords"></a>

**Context.** This case concerns the symptom "Logs contain passwords" in the performance & infrastructure control Structured Logs. The control is owned by the site reliability engineer and is classified as P1.

**Symptom.** Logs contain passwords

**Cause.** No scrubbing

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Scrub sensitive fields.

**Prevention.** Adopt a structured logging library. See the full implementation sequence in PR-035.

| Field | Value |
| --- | --- |
| Control | PR-035 - Structured Logs |
| Category | Performance & Infrastructure |
| SLO | Log coverage: 100% of services |
| First verification | Confirm logs are valid JSON and searchable by request ID. |
| Related controls | PR-034, PR-036, PR-037 |

## Case 105: Structured Logs - Log volume is unmanageable

<a id="case-105-structured-logs-log-volume-is-unmanageable"></a>

**Context.** This case concerns the symptom "Log volume is unmanageable" in the performance & infrastructure control Structured Logs. The control is owned by the site reliability engineer and is classified as P1.

**Symptom.** Log volume is unmanageable

**Cause.** No level policy

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Set levels and sampling.

**Prevention.** Adopt a structured logging library. See the full implementation sequence in PR-035.

| Field | Value |
| --- | --- |
| Control | PR-035 - Structured Logs |
| Category | Performance & Infrastructure |
| SLO | Log coverage: 100% of services |
| First verification | Confirm logs are valid JSON and searchable by request ID. |
| Related controls | PR-034, PR-036, PR-037 |

## Case 106: Uptime Monitoring - Outage discovered by customers

<a id="case-106-uptime-monitoring-outage-discovered-by-customers"></a>

**Context.** This case concerns the symptom "Outage discovered by customers" in the performance & infrastructure control Uptime Monitoring. The control is owned by the site reliability engineer and is classified as P0.

**Symptom.** Outage discovered by customers

**Cause.** No external monitoring

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Add external checks.

**Prevention.** Define the critical endpoints to monitor. See the full implementation sequence in PR-036.

| Field | Value |
| --- | --- |
| Control | PR-036 - Uptime Monitoring |
| Category | Performance & Infrastructure |
| SLO | Detection time for a full outage: Under 5 minutes |
| First verification | Stop the service in staging and confirm the alert fires. |
| Related controls | PR-037, PR-038, PR-041 |

## Case 107: Uptime Monitoring - Alert fatigue

<a id="case-107-uptime-monitoring-alert-fatigue"></a>

**Context.** This case concerns the symptom "Alert fatigue" in the performance & infrastructure control Uptime Monitoring. The control is owned by the site reliability engineer and is classified as P0.

**Symptom.** Alert fatigue

**Cause.** Too many low-value checks

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Reduce to critical journeys.

**Prevention.** Define the critical endpoints to monitor. See the full implementation sequence in PR-036.

| Field | Value |
| --- | --- |
| Control | PR-036 - Uptime Monitoring |
| Category | Performance & Infrastructure |
| SLO | Detection time for a full outage: Under 5 minutes |
| First verification | Stop the service in staging and confirm the alert fires. |
| Related controls | PR-037, PR-038, PR-041 |

## Case 108: Uptime Monitoring - Alerts delivered but ignored

<a id="case-108-uptime-monitoring-alerts-delivered-but-ignored"></a>

**Context.** This case concerns the symptom "Alerts delivered but ignored" in the performance & infrastructure control Uptime Monitoring. The control is owned by the site reliability engineer and is classified as P0.

**Symptom.** Alerts delivered but ignored

**Cause.** No escalation policy

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Configure escalation.

**Prevention.** Define the critical endpoints to monitor. See the full implementation sequence in PR-036.

| Field | Value |
| --- | --- |
| Control | PR-036 - Uptime Monitoring |
| Category | Performance & Infrastructure |
| SLO | Detection time for a full outage: Under 5 minutes |
| First verification | Stop the service in staging and confirm the alert fires. |
| Related controls | PR-037, PR-038, PR-041 |

## Case 109: Alerts - Team misses an outage

<a id="case-109-alerts-team-misses-an-outage"></a>

**Context.** This case concerns the symptom "Team misses an outage" in the reliability & system management control Alerts. The control is owned by the site reliability engineer and is classified as P0.

**Symptom.** Team misses an outage

**Cause.** Alert routed to an unmonitored channel

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Use an on-call rotation.

**Prevention.** Define alert conditions tied to user impact. See the full implementation sequence in PR-037.

| Field | Value |
| --- | --- |
| Control | PR-037 - Alerts |
| Category | Reliability & System Management |
| SLO | Alert acknowledgement time: Under 5 minutes for critical |
| First verification | Trigger a test alert and confirm delivery. |
| Related controls | PR-036, PR-038, PR-047 |

## Case 110: Alerts - Alert storm

<a id="case-110-alerts-alert-storm"></a>

**Context.** This case concerns the symptom "Alert storm" in the reliability & system management control Alerts. The control is owned by the site reliability engineer and is classified as P0.

**Symptom.** Alert storm

**Cause.** Thresholds are too sensitive

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Tune thresholds and group alerts.

**Prevention.** Define alert conditions tied to user impact. See the full implementation sequence in PR-037.

| Field | Value |
| --- | --- |
| Control | PR-037 - Alerts |
| Category | Reliability & System Management |
| SLO | Alert acknowledgement time: Under 5 minutes for critical |
| First verification | Trigger a test alert and confirm delivery. |
| Related controls | PR-036, PR-038, PR-047 |

## Case 111: Alerts - Alerts ignored

<a id="case-111-alerts-alerts-ignored"></a>

**Context.** This case concerns the symptom "Alerts ignored" in the reliability & system management control Alerts. The control is owned by the site reliability engineer and is classified as P0.

**Symptom.** Alerts ignored

**Cause.** No severity differentiation

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Separate critical from informational.

**Prevention.** Define alert conditions tied to user impact. See the full implementation sequence in PR-037.

| Field | Value |
| --- | --- |
| Control | PR-037 - Alerts |
| Category | Reliability & System Management |
| SLO | Alert acknowledgement time: Under 5 minutes for critical |
| First verification | Trigger a test alert and confirm delivery. |
| Related controls | PR-036, PR-038, PR-047 |

## Case 112: Health Checks - Traffic routed to a broken instance

<a id="case-112-health-checks-traffic-routed-to-a-broken-instance"></a>

**Context.** This case concerns the symptom "Traffic routed to a broken instance" in the reliability & system management control Health Checks. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Traffic routed to a broken instance

**Cause.** Health check always returns 200

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Make readiness reflect dependencies.

**Prevention.** Implement liveness and readiness endpoints. See the full implementation sequence in PR-038.

| Field | Value |
| --- | --- |
| Control | PR-038 - Health Checks |
| Category | Reliability & System Management |
| SLO | Health check response time: Under 100 ms |
| First verification | Stop the database and confirm readiness fails. |
| Related controls | PR-036, PR-030, PR-020 |

## Case 113: Health Checks - Instance restarted unnecessarily

<a id="case-113-health-checks-instance-restarted-unnecessarily"></a>

**Context.** This case concerns the symptom "Instance restarted unnecessarily" in the reliability & system management control Health Checks. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Instance restarted unnecessarily

**Cause.** Liveness depends on a slow dependency

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Keep liveness dependency-free.

**Prevention.** Implement liveness and readiness endpoints. See the full implementation sequence in PR-038.

| Field | Value |
| --- | --- |
| Control | PR-038 - Health Checks |
| Category | Reliability & System Management |
| SLO | Health check response time: Under 100 ms |
| First verification | Stop the database and confirm readiness fails. |
| Related controls | PR-036, PR-030, PR-020 |

## Case 114: Health Checks - Health endpoint abused

<a id="case-114-health-checks-health-endpoint-abused"></a>

**Context.** This case concerns the symptom "Health endpoint abused" in the reliability & system management control Health Checks. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Health endpoint abused

**Cause.** Publicly accessible and expensive

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Restrict access and keep it cheap.

**Prevention.** Implement liveness and readiness endpoints. See the full implementation sequence in PR-038.

| Field | Value |
| --- | --- |
| Control | PR-038 - Health Checks |
| Category | Reliability & System Management |
| SLO | Health check response time: Under 100 ms |
| First verification | Stop the database and confirm readiness fails. |
| Related controls | PR-036, PR-030, PR-020 |

## Case 115: Error Boundaries - Entire screen goes white

<a id="case-115-error-boundaries-entire-screen-goes-white"></a>

**Context.** This case concerns the symptom "Entire screen goes white" in the reliability & system management control Error Boundaries. The control is owned by the frontend engineer and is classified as P1.

**Symptom.** Entire screen goes white

**Cause.** No error boundary

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Add boundaries around major regions.

**Prevention.** Wrap major layout regions in error boundaries. See the full implementation sequence in PR-039.

| Field | Value |
| --- | --- |
| Control | PR-039 - Error Boundaries |
| Category | Reliability & System Management |
| SLO | UI crash rate: Under 0.1% of sessions |
| First verification | Throw an error in a widget and confirm the rest of the page remains usable. |
| Related controls | PR-034, PR-040, STATE-05 |

## Case 116: Error Boundaries - Fallback has no recovery

<a id="case-116-error-boundaries-fallback-has-no-recovery"></a>

**Context.** This case concerns the symptom "Fallback has no recovery" in the reliability & system management control Error Boundaries. The control is owned by the frontend engineer and is classified as P1.

**Symptom.** Fallback has no recovery

**Cause.** No retry action

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Provide retry and navigation.

**Prevention.** Wrap major layout regions in error boundaries. See the full implementation sequence in PR-039.

| Field | Value |
| --- | --- |
| Control | PR-039 - Error Boundaries |
| Category | Reliability & System Management |
| SLO | UI crash rate: Under 0.1% of sessions |
| First verification | Throw an error in a widget and confirm the rest of the page remains usable. |
| Related controls | PR-034, PR-040, STATE-05 |

## Case 117: Error Boundaries - Errors are swallowed

<a id="case-117-error-boundaries-errors-are-swallowed"></a>

**Context.** This case concerns the symptom "Errors are swallowed" in the reliability & system management control Error Boundaries. The control is owned by the frontend engineer and is classified as P1.

**Symptom.** Errors are swallowed

**Cause.** No logging

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Log every caught error.

**Prevention.** Wrap major layout regions in error boundaries. See the full implementation sequence in PR-039.

| Field | Value |
| --- | --- |
| Control | PR-039 - Error Boundaries |
| Category | Reliability & System Management |
| SLO | UI crash rate: Under 0.1% of sessions |
| First verification | Throw an error in a widget and confirm the rest of the page remains usable. |
| Related controls | PR-034, PR-040, STATE-05 |

## Case 118: Friendly Error Pages - Stack trace exposed to users

<a id="case-118-friendly-error-pages-stack-trace-exposed-to-users"></a>

**Context.** This case concerns the symptom "Stack trace exposed to users" in the reliability & system management control Friendly Error Pages. The control is owned by the frontend engineer and is classified as P1.

**Symptom.** Stack trace exposed to users

**Cause.** Debug mode enabled in production

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Disable stack traces and use custom pages.

**Prevention.** Create custom 404 and 500 pages. See the full implementation sequence in PR-040.

| Field | Value |
| --- | --- |
| Control | PR-040 - Friendly Error Pages |
| Category | Reliability & System Management |
| SLO | Error page recovery rate: Above 50% navigate to a valid page |
| First verification | Visit an invalid URL and confirm the 404 page renders. |
| Related controls | PR-039, PR-041, STATE-05 |

## Case 119: Friendly Error Pages - Dead-end 404

<a id="case-119-friendly-error-pages-dead-end-404"></a>

**Context.** This case concerns the symptom "Dead-end 404" in the reliability & system management control Friendly Error Pages. The control is owned by the frontend engineer and is classified as P1.

**Symptom.** Dead-end 404

**Cause.** No navigation or search

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Add recovery links.

**Prevention.** Create custom 404 and 500 pages. See the full implementation sequence in PR-040.

| Field | Value |
| --- | --- |
| Control | PR-040 - Friendly Error Pages |
| Category | Reliability & System Management |
| SLO | Error page recovery rate: Above 50% navigate to a valid page |
| First verification | Visit an invalid URL and confirm the 404 page renders. |
| Related controls | PR-039, PR-041, STATE-05 |

## Case 120: Friendly Error Pages - Error page is not styled

<a id="case-120-friendly-error-pages-error-page-is-not-styled"></a>

**Context.** This case concerns the symptom "Error page is not styled" in the reliability & system management control Friendly Error Pages. The control is owned by the frontend engineer and is classified as P1.

**Symptom.** Error page is not styled

**Cause.** Fallback is the framework default

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Design branded error pages.

**Prevention.** Create custom 404 and 500 pages. See the full implementation sequence in PR-040.

| Field | Value |
| --- | --- |
| Control | PR-040 - Friendly Error Pages |
| Category | Reliability & System Management |
| SLO | Error page recovery rate: Above 50% navigate to a valid page |
| First verification | Visit an invalid URL and confirm the 404 page renders. |
| Related controls | PR-039, PR-041, STATE-05 |

## Case 121: Status Page - Status page is down with the app

<a id="case-121-status-page-status-page-is-down-with-the-app"></a>

**Context.** This case concerns the symptom "Status page is down with the app" in the reliability & system management control Status Page. The control is owned by the site reliability engineer and is classified as P1.

**Symptom.** Status page is down with the app

**Cause.** Hosted on the same infrastructure

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Host it independently.

**Prevention.** Host the status page independently from the main application. See the full implementation sequence in PR-041.

| Field | Value |
| --- | --- |
| Control | PR-041 - Status Page |
| Category | Reliability & System Management |
| SLO | Status page availability: 99.99% |
| First verification | Confirm the status page loads when the main app is down. |
| Related controls | PR-036, PR-047, STATE-23 |

## Case 122: Status Page - Users are not notified

<a id="case-122-status-page-users-are-not-notified"></a>

**Context.** This case concerns the symptom "Users are not notified" in the reliability & system management control Status Page. The control is owned by the site reliability engineer and is classified as P1.

**Symptom.** Users are not notified

**Cause.** No subscription option

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Offer email and RSS.

**Prevention.** Host the status page independently from the main application. See the full implementation sequence in PR-041.

| Field | Value |
| --- | --- |
| Control | PR-041 - Status Page |
| Category | Reliability & System Management |
| SLO | Status page availability: 99.99% |
| First verification | Confirm the status page loads when the main app is down. |
| Related controls | PR-036, PR-047, STATE-23 |

## Case 123: Status Page - Status is inaccurate

<a id="case-123-status-page-status-is-inaccurate"></a>

**Context.** This case concerns the symptom "Status is inaccurate" in the reliability & system management control Status Page. The control is owned by the site reliability engineer and is classified as P1.

**Symptom.** Status is inaccurate

**Cause.** Manual updates lag

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Automate checks where possible.

**Prevention.** Host the status page independently from the main application. See the full implementation sequence in PR-041.

| Field | Value |
| --- | --- |
| Control | PR-041 - Status Page |
| Category | Reliability & System Management |
| SLO | Status page availability: 99.99% |
| First verification | Confirm the status page loads when the main app is down. |
| Related controls | PR-036, PR-047, STATE-23 |

## Case 124: Rollbacks - Rollback fails due to schema changes

<a id="case-124-rollbacks-rollback-fails-due-to-schema-changes"></a>

**Context.** This case concerns the symptom "Rollback fails due to schema changes" in the reliability & system management control Rollbacks. The control is owned by the site reliability engineer and is classified as P0.

**Symptom.** Rollback fails due to schema changes

**Cause.** Migration is not backward-compatible

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Stage destructive changes across releases.

**Prevention.** Keep immutable, versioned release artifacts. See the full implementation sequence in PR-042.

| Field | Value |
| --- | --- |
| Control | PR-042 - Rollbacks |
| Category | Reliability & System Management |
| SLO | Rollback time: Under 5 minutes |
| First verification | Deploy a bad version in staging and confirm rollback restores service. |
| Related controls | PR-004, PR-005, PR-066 |

## Case 125: Rollbacks - Rollback takes too long

<a id="case-125-rollbacks-rollback-takes-too-long"></a>

**Context.** This case concerns the symptom "Rollback takes too long" in the reliability & system management control Rollbacks. The control is owned by the site reliability engineer and is classified as P0.

**Symptom.** Rollback takes too long

**Cause.** Manual process

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Automate and test it.

**Prevention.** Keep immutable, versioned release artifacts. See the full implementation sequence in PR-042.

| Field | Value |
| --- | --- |
| Control | PR-042 - Rollbacks |
| Category | Reliability & System Management |
| SLO | Rollback time: Under 5 minutes |
| First verification | Deploy a bad version in staging and confirm rollback restores service. |
| Related controls | PR-004, PR-005, PR-066 |

## Case 126: Rollbacks - Nobody knows when to roll back

<a id="case-126-rollbacks-nobody-knows-when-to-roll-back"></a>

**Context.** This case concerns the symptom "Nobody knows when to roll back" in the reliability & system management control Rollbacks. The control is owned by the site reliability engineer and is classified as P0.

**Symptom.** Nobody knows when to roll back

**Cause.** No decision criteria

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Define thresholds and owners.

**Prevention.** Keep immutable, versioned release artifacts. See the full implementation sequence in PR-042.

| Field | Value |
| --- | --- |
| Control | PR-042 - Rollbacks |
| Category | Reliability & System Management |
| SLO | Rollback time: Under 5 minutes |
| First verification | Deploy a bad version in staging and confirm rollback restores service. |
| Related controls | PR-004, PR-005, PR-066 |

## Case 127: Feature Flags - Flags accumulate forever

<a id="case-127-feature-flags-flags-accumulate-forever"></a>

**Context.** This case concerns the symptom "Flags accumulate forever" in the reliability & system management control Feature Flags. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Flags accumulate forever

**Cause.** No cleanup process

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Remove flags after release.

**Prevention.** Introduce a flag management system. See the full implementation sequence in PR-043.

| Field | Value |
| --- | --- |
| Control | PR-043 - Feature Flags |
| Category | Reliability & System Management |
| SLO | Flag-driven incidents: Zero per quarter |
| First verification | Toggle a flag in production and confirm behavior changes without deploy. |
| Related controls | PR-042, PR-044, PR-066 |

## Case 128: Feature Flags - Flag service outage breaks the app

<a id="case-128-feature-flags-flag-service-outage-breaks-the-app"></a>

**Context.** This case concerns the symptom "Flag service outage breaks the app" in the reliability & system management control Feature Flags. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Flag service outage breaks the app

**Cause.** No safe default

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Fail to the last known or default state.

**Prevention.** Introduce a flag management system. See the full implementation sequence in PR-043.

| Field | Value |
| --- | --- |
| Control | PR-043 - Feature Flags |
| Category | Reliability & System Management |
| SLO | Flag-driven incidents: Zero per quarter |
| First verification | Toggle a flag in production and confirm behavior changes without deploy. |
| Related controls | PR-042, PR-044, PR-066 |

## Case 129: Feature Flags - Flag exposes unfinished work

<a id="case-129-feature-flags-flag-exposes-unfinished-work"></a>

**Context.** This case concerns the symptom "Flag exposes unfinished work" in the reliability & system management control Feature Flags. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Flag exposes unfinished work

**Cause.** Flag left on accidentally

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Audit flag states regularly.

**Prevention.** Introduce a flag management system. See the full implementation sequence in PR-043.

| Field | Value |
| --- | --- |
| Control | PR-043 - Feature Flags |
| Category | Reliability & System Management |
| SLO | Flag-driven incidents: Zero per quarter |
| First verification | Toggle a flag in production and confirm behavior changes without deploy. |
| Related controls | PR-042, PR-044, PR-066 |

## Case 130: Kill Switches - Cannot disable a runaway feature

<a id="case-130-kill-switches-cannot-disable-a-runaway-feature"></a>

**Context.** This case concerns the symptom "Cannot disable a runaway feature" in the reliability & system management control Kill Switches. The control is owned by the site reliability engineer and is classified as P1.

**Symptom.** Cannot disable a runaway feature

**Cause.** No kill switch

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Add one before launch.

**Prevention.** Identify features with high cost or blast radius. See the full implementation sequence in PR-044.

| Field | Value |
| --- | --- |
| Control | PR-044 - Kill Switches |
| Category | Reliability & System Management |
| SLO | Mitigation time for a critical feature: Under 2 minutes |
| First verification | Flip the switch and confirm the feature disables immediately. |
| Related controls | PR-043, PR-045, PR-037 |

## Case 131: Kill Switches - Switch is hard to find during an incident

<a id="case-131-kill-switches-switch-is-hard-to-find-during-an-incident"></a>

**Context.** This case concerns the symptom "Switch is hard to find during an incident" in the reliability & system management control Kill Switches. The control is owned by the site reliability engineer and is classified as P1.

**Symptom.** Switch is hard to find during an incident

**Cause.** No documentation

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Document and test it.

**Prevention.** Identify features with high cost or blast radius. See the full implementation sequence in PR-044.

| Field | Value |
| --- | --- |
| Control | PR-044 - Kill Switches |
| Category | Reliability & System Management |
| SLO | Mitigation time for a critical feature: Under 2 minutes |
| First verification | Flip the switch and confirm the feature disables immediately. |
| Related controls | PR-043, PR-045, PR-037 |

## Case 132: Kill Switches - Disabling breaks dependent flows

<a id="case-132-kill-switches-disabling-breaks-dependent-flows"></a>

**Context.** This case concerns the symptom "Disabling breaks dependent flows" in the reliability & system management control Kill Switches. The control is owned by the site reliability engineer and is classified as P1.

**Symptom.** Disabling breaks dependent flows

**Cause.** Dependencies are not mapped

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Map dependencies before enabling.

**Prevention.** Identify features with high cost or blast radius. See the full implementation sequence in PR-044.

| Field | Value |
| --- | --- |
| Control | PR-044 - Kill Switches |
| Category | Reliability & System Management |
| SLO | Mitigation time for a critical feature: Under 2 minutes |
| First verification | Flip the switch and confirm the feature disables immediately. |
| Related controls | PR-043, PR-045, PR-037 |

## Case 133: Circuit Breakers - Dependency outage takes down the app

<a id="case-133-circuit-breakers-dependency-outage-takes-down-the-app"></a>

**Context.** This case concerns the symptom "Dependency outage takes down the app" in the reliability & system management control Circuit Breakers. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Dependency outage takes down the app

**Cause.** No circuit breaker

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Add one.

**Prevention.** Identify dependencies whose failure degrades the whole system. See the full implementation sequence in PR-045.

| Field | Value |
| --- | --- |
| Control | PR-045 - Circuit Breakers |
| Category | Reliability & System Management |
| SLO | Time to open a failing dependency: Under 1 minute |
| First verification | Stop the dependency and confirm the breaker opens. |
| Related controls | PR-020, PR-044, PR-046 |

## Case 134: Circuit Breakers - Breaker never closes

<a id="case-134-circuit-breakers-breaker-never-closes"></a>

**Context.** This case concerns the symptom "Breaker never closes" in the reliability & system management control Circuit Breakers. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Breaker never closes

**Cause.** Reset timeout is too long

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Tune the timeout.

**Prevention.** Identify dependencies whose failure degrades the whole system. See the full implementation sequence in PR-045.

| Field | Value |
| --- | --- |
| Control | PR-045 - Circuit Breakers |
| Category | Reliability & System Management |
| SLO | Time to open a failing dependency: Under 1 minute |
| First verification | Stop the dependency and confirm the breaker opens. |
| Related controls | PR-020, PR-044, PR-046 |

## Case 135: Circuit Breakers - Fallback hides the outage

<a id="case-135-circuit-breakers-fallback-hides-the-outage"></a>

**Context.** This case concerns the symptom "Fallback hides the outage" in the reliability & system management control Circuit Breakers. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Fallback hides the outage

**Cause.** No alerting on breaker state

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Alert when the breaker opens.

**Prevention.** Identify dependencies whose failure degrades the whole system. See the full implementation sequence in PR-045.

| Field | Value |
| --- | --- |
| Control | PR-045 - Circuit Breakers |
| Category | Reliability & System Management |
| SLO | Time to open a failing dependency: Under 1 minute |
| First verification | Stop the dependency and confirm the breaker opens. |
| Related controls | PR-020, PR-044, PR-046 |

## Case 136: Fallbacks - Blank page during partial outage

<a id="case-136-fallbacks-blank-page-during-partial-outage"></a>

**Context.** This case concerns the symptom "Blank page during partial outage" in the reliability & system management control Fallbacks. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Blank page during partial outage

**Cause.** No fallback

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Serve cached or default content.

**Prevention.** Identify non-critical features. See the full implementation sequence in PR-046.

| Field | Value |
| --- | --- |
| Control | PR-046 - Fallbacks |
| Category | Reliability & System Management |
| SLO | Availability during dependency failure: Above 99% for core journeys |
| First verification | Disable the dependency and confirm the page still renders. |
| Related controls | PR-045, PR-016, STATE-31 |

## Case 137: Fallbacks - Stale fallback is misleading

<a id="case-137-fallbacks-stale-fallback-is-misleading"></a>

**Context.** This case concerns the symptom "Stale fallback is misleading" in the reliability & system management control Fallbacks. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Stale fallback is misleading

**Cause.** No freshness label

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Label cached content.

**Prevention.** Identify non-critical features. See the full implementation sequence in PR-046.

| Field | Value |
| --- | --- |
| Control | PR-046 - Fallbacks |
| Category | Reliability & System Management |
| SLO | Availability during dependency failure: Above 99% for core journeys |
| First verification | Disable the dependency and confirm the page still renders. |
| Related controls | PR-045, PR-016, STATE-31 |

## Case 138: Fallbacks - Core action depends on a non-critical service

<a id="case-138-fallbacks-core-action-depends-on-a-non-critical-service"></a>

**Context.** This case concerns the symptom "Core action depends on a non-critical service" in the reliability & system management control Fallbacks. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Core action depends on a non-critical service

**Cause.** Coupling is too tight

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Decouple the critical path.

**Prevention.** Identify non-critical features. See the full implementation sequence in PR-046.

| Field | Value |
| --- | --- |
| Control | PR-046 - Fallbacks |
| Category | Reliability & System Management |
| SLO | Availability during dependency failure: Above 99% for core journeys |
| First verification | Disable the dependency and confirm the page still renders. |
| Related controls | PR-045, PR-016, STATE-31 |

## Case 139: Postmortems - Incidents repeat

<a id="case-139-postmortems-incidents-repeat"></a>

**Context.** This case concerns the symptom "Incidents repeat" in the reliability & system management control Postmortems. The control is owned by the engineering manager and is classified as P2.

**Symptom.** Incidents repeat

**Cause.** No postmortem or no follow-up

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Assign and track action items.

**Prevention.** Schedule a review within a few days of the incident. See the full implementation sequence in PR-047.

| Field | Value |
| --- | --- |
| Control | PR-047 - Postmortems |
| Category | Reliability & System Management |
| SLO | Postmortem completion: 100% of P0 incidents |
| First verification | Confirm the timeline matches logs. |
| Related controls | PR-037, PR-047, PR-103 |

## Case 140: Postmortems - Blame dominates the review

<a id="case-140-postmortems-blame-dominates-the-review"></a>

**Context.** This case concerns the symptom "Blame dominates the review" in the reliability & system management control Postmortems. The control is owned by the engineering manager and is classified as P2.

**Symptom.** Blame dominates the review

**Cause.** Culture is punitive

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Use blameless language and focus on systems.

**Prevention.** Schedule a review within a few days of the incident. See the full implementation sequence in PR-047.

| Field | Value |
| --- | --- |
| Control | PR-047 - Postmortems |
| Category | Reliability & System Management |
| SLO | Postmortem completion: 100% of P0 incidents |
| First verification | Confirm the timeline matches logs. |
| Related controls | PR-037, PR-047, PR-103 |

## Case 141: Postmortems - Action items are vague

<a id="case-141-postmortems-action-items-are-vague"></a>

**Context.** This case concerns the symptom "Action items are vague" in the reliability & system management control Postmortems. The control is owned by the engineering manager and is classified as P2.

**Symptom.** Action items are vague

**Cause.** No owners or dates

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Make them specific and tracked.

**Prevention.** Schedule a review within a few days of the incident. See the full implementation sequence in PR-047.

| Field | Value |
| --- | --- |
| Control | PR-047 - Postmortems |
| Category | Reliability & System Management |
| SLO | Postmortem completion: 100% of P0 incidents |
| First verification | Confirm the timeline matches logs. |
| Related controls | PR-037, PR-047, PR-103 |

## Case 142: Input Validation - Malformed data stored

<a id="case-142-input-validation-malformed-data-stored"></a>

**Context.** This case concerns the symptom "Malformed data stored" in the security control Input Validation. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Malformed data stored

**Cause.** Validation only on the client

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Validate server-side.

**Prevention.** Define a schema for every input. See the full implementation sequence in PR-048.

| Field | Value |
| --- | --- |
| Control | PR-048 - Input Validation |
| Category | Security |
| SLO | Invalid input reaching the database: Zero |
| First verification | Send invalid types and oversized payloads and confirm rejection. |
| Related controls | PR-049, PR-050, PR-060 |

## Case 143: Input Validation - Mass assignment changes role

<a id="case-143-input-validation-mass-assignment-changes-role"></a>

**Context.** This case concerns the symptom "Mass assignment changes role" in the security control Input Validation. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Mass assignment changes role

**Cause.** Unknown fields accepted

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Whitelist allowed fields.

**Prevention.** Define a schema for every input. See the full implementation sequence in PR-048.

| Field | Value |
| --- | --- |
| Control | PR-048 - Input Validation |
| Category | Security |
| SLO | Invalid input reaching the database: Zero |
| First verification | Send invalid types and oversized payloads and confirm rejection. |
| Related controls | PR-049, PR-050, PR-060 |

## Case 144: Input Validation - Huge payload exhausts memory

<a id="case-144-input-validation-huge-payload-exhausts-memory"></a>

**Context.** This case concerns the symptom "Huge payload exhausts memory" in the security control Input Validation. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Huge payload exhausts memory

**Cause.** No size limit

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Enforce payload limits.

**Prevention.** Define a schema for every input. See the full implementation sequence in PR-048.

| Field | Value |
| --- | --- |
| Control | PR-048 - Input Validation |
| Category | Security |
| SLO | Invalid input reaching the database: Zero |
| First verification | Send invalid types and oversized payloads and confirm rejection. |
| Related controls | PR-049, PR-050, PR-060 |

## Case 145: SQL Injection - Attacker reads all users

<a id="case-145-sql-injection-attacker-reads-all-users"></a>

**Context.** This case concerns the symptom "Attacker reads all users" in the security control SQL Injection. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Attacker reads all users

**Cause.** Concatenated query

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Use parameters.

**Prevention.** Audit every raw SQL query. See the full implementation sequence in PR-049.

| Field | Value |
| --- | --- |
| Control | PR-049 - SQL Injection |
| Category | Security |
| SLO | SQL injection findings: Zero |
| First verification | Send a payload with quotes and SQL keywords and confirm it is treated as data. |
| Related controls | PR-048, PR-050, PR-062 |

## Case 146: SQL Injection - ORM raw query bypass

<a id="case-146-sql-injection-orm-raw-query-bypass"></a>

**Context.** This case concerns the symptom "ORM raw query bypass" in the security control SQL Injection. The control is owned by the backend engineer and is classified as P0.

**Symptom.** ORM raw query bypass

**Cause.** Raw SQL fragments

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Avoid raw fragments or parameterize them.

**Prevention.** Audit every raw SQL query. See the full implementation sequence in PR-049.

| Field | Value |
| --- | --- |
| Control | PR-049 - SQL Injection |
| Category | Security |
| SLO | SQL injection findings: Zero |
| First verification | Send a payload with quotes and SQL keywords and confirm it is treated as data. |
| Related controls | PR-048, PR-050, PR-062 |

## Case 147: SQL Injection - Second-order injection

<a id="case-147-sql-injection-second-order-injection"></a>

**Context.** This case concerns the symptom "Second-order injection" in the security control SQL Injection. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Second-order injection

**Cause.** Stored input used in later queries

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Parameterize every query.

**Prevention.** Audit every raw SQL query. See the full implementation sequence in PR-049.

| Field | Value |
| --- | --- |
| Control | PR-049 - SQL Injection |
| Category | Security |
| SLO | SQL injection findings: Zero |
| First verification | Send a payload with quotes and SQL keywords and confirm it is treated as data. |
| Related controls | PR-048, PR-050, PR-062 |

## Case 148: XSS - Stored script executes for other users

<a id="case-148-xss-stored-script-executes-for-other-users"></a>

**Context.** This case concerns the symptom "Stored script executes for other users" in the security control XSS. The control is owned by the frontend engineer and is classified as P0.

**Symptom.** Stored script executes for other users

**Cause.** Unescaped user content

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Escape or sanitize.

**Prevention.** Use a framework that escapes by default. See the full implementation sequence in PR-050.

| Field | Value |
| --- | --- |
| Control | PR-050 - XSS |
| Category | Security |
| SLO | XSS findings: Zero |
| First verification | Submit a script payload and confirm it renders as text. |
| Related controls | PR-048, PR-051, PR-052 |

## Case 149: XSS - Rich text editor introduces XSS

<a id="case-149-xss-rich-text-editor-introduces-xss"></a>

**Context.** This case concerns the symptom "Rich text editor introduces XSS" in the security control XSS. The control is owned by the frontend engineer and is classified as P0.

**Symptom.** Rich text editor introduces XSS

**Cause.** Raw HTML is trusted

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Sanitize with an allowlist.

**Prevention.** Use a framework that escapes by default. See the full implementation sequence in PR-050.

| Field | Value |
| --- | --- |
| Control | PR-050 - XSS |
| Category | Security |
| SLO | XSS findings: Zero |
| First verification | Submit a script payload and confirm it renders as text. |
| Related controls | PR-048, PR-051, PR-052 |

## Case 150: XSS - CSP is absent

<a id="case-150-xss-csp-is-absent"></a>

**Context.** This case concerns the symptom "CSP is absent" in the security control XSS. The control is owned by the frontend engineer and is classified as P0.

**Symptom.** CSP is absent

**Cause.** No defense in depth

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Deploy a CSP.

**Prevention.** Use a framework that escapes by default. See the full implementation sequence in PR-050.

| Field | Value |
| --- | --- |
| Control | PR-050 - XSS |
| Category | Security |
| SLO | XSS findings: Zero |
| First verification | Submit a script payload and confirm it renders as text. |
| Related controls | PR-048, PR-051, PR-052 |

## Case 151: CSRF - Forged transfer succeeds

<a id="case-151-csrf-forged-transfer-succeeds"></a>

**Context.** This case concerns the symptom "Forged transfer succeeds" in the security control CSRF. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Forged transfer succeeds

**Cause.** No CSRF protection

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Add tokens and SameSite cookies.

**Prevention.** Use SameSite=Lax or Strict on session cookies. See the full implementation sequence in PR-051.

| Field | Value |
| --- | --- |
| Control | PR-051 - CSRF |
| Category | Security |
| SLO | CSRF findings: Zero |
| First verification | Send a cross-origin request without a token and confirm rejection. |
| Related controls | PR-050, PR-052, PR-055 |

## Case 152: CSRF - Legitimate requests break

<a id="case-152-csrf-legitimate-requests-break"></a>

**Context.** This case concerns the symptom "Legitimate requests break" in the security control CSRF. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Legitimate requests break

**Cause.** Token missing on a form

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Include tokens on all state-changing forms.

**Prevention.** Use SameSite=Lax or Strict on session cookies. See the full implementation sequence in PR-051.

| Field | Value |
| --- | --- |
| Control | PR-051 - CSRF |
| Category | Security |
| SLO | CSRF findings: Zero |
| First verification | Send a cross-origin request without a token and confirm rejection. |
| Related controls | PR-050, PR-052, PR-055 |

## Case 153: CSRF - CORS misconfiguration bypasses protection

<a id="case-153-csrf-cors-misconfiguration-bypasses-protection"></a>

**Context.** This case concerns the symptom "CORS misconfiguration bypasses protection" in the security control CSRF. The control is owned by the backend engineer and is classified as P0.

**Symptom.** CORS misconfiguration bypasses protection

**Cause.** Credentials allowed from any origin

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Restrict CORS.

**Prevention.** Use SameSite=Lax or Strict on session cookies. See the full implementation sequence in PR-051.

| Field | Value |
| --- | --- |
| Control | PR-051 - CSRF |
| Category | Security |
| SLO | CSRF findings: Zero |
| First verification | Send a cross-origin request without a token and confirm rejection. |
| Related controls | PR-050, PR-052, PR-055 |

## Case 154: CORS - Any site can read user data

<a id="case-154-cors-any-site-can-read-user-data"></a>

**Context.** This case concerns the symptom "Any site can read user data" in the security control CORS. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Any site can read user data

**Cause.** Wildcard origin with credentials

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Use an explicit allowlist.

**Prevention.** List the origins that legitimately need access. See the full implementation sequence in PR-052.

| Field | Value |
| --- | --- |
| Control | PR-052 - CORS |
| Category | Security |
| SLO | CORS misconfiguration findings: Zero |
| First verification | Send a request from an unlisted origin and confirm it is blocked. |
| Related controls | PR-051, PR-055, PR-048 |

## Case 155: CORS - Legitimate partner blocked

<a id="case-155-cors-legitimate-partner-blocked"></a>

**Context.** This case concerns the symptom "Legitimate partner blocked" in the security control CORS. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Legitimate partner blocked

**Cause.** Origin omitted

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Add the exact origin.

**Prevention.** List the origins that legitimately need access. See the full implementation sequence in PR-052.

| Field | Value |
| --- | --- |
| Control | PR-052 - CORS |
| Category | Security |
| SLO | CORS misconfiguration findings: Zero |
| First verification | Send a request from an unlisted origin and confirm it is blocked. |
| Related controls | PR-051, PR-055, PR-048 |

## Case 156: CORS - Preflight fails

<a id="case-156-cors-preflight-fails"></a>

**Context.** This case concerns the symptom "Preflight fails" in the security control CORS. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Preflight fails

**Cause.** Methods or headers not allowed

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Configure allowed methods and headers.

**Prevention.** List the origins that legitimately need access. See the full implementation sequence in PR-052.

| Field | Value |
| --- | --- |
| Control | PR-052 - CORS |
| Category | Security |
| SLO | CORS misconfiguration findings: Zero |
| First verification | Send a request from an unlisted origin and confirm it is blocked. |
| Related controls | PR-051, PR-055, PR-048 |

## Case 157: SSRF - Metadata credentials leaked

<a id="case-157-ssrf-metadata-credentials-leaked"></a>

**Context.** This case concerns the symptom "Metadata credentials leaked" in the security control SSRF. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Metadata credentials leaked

**Cause.** Internal URL fetch allowed

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Block private ranges and metadata endpoints.

**Prevention.** Validate and allowlist URL schemes and hosts. See the full implementation sequence in PR-053.

| Field | Value |
| --- | --- |
| Control | PR-053 - SSRF |
| Category | Security |
| SLO | SSRF findings: Zero |
| First verification | Submit http://169.254.169.254 and confirm it is blocked. |
| Related controls | PR-048, PR-052, PR-062 |

## Case 158: SSRF - Redirect bypass

<a id="case-158-ssrf-redirect-bypass"></a>

**Context.** This case concerns the symptom "Redirect bypass" in the security control SSRF. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Redirect bypass

**Cause.** Redirects are followed blindly

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Validate every redirect target.

**Prevention.** Validate and allowlist URL schemes and hosts. See the full implementation sequence in PR-053.

| Field | Value |
| --- | --- |
| Control | PR-053 - SSRF |
| Category | Security |
| SLO | SSRF findings: Zero |
| First verification | Submit http://169.254.169.254 and confirm it is blocked. |
| Related controls | PR-048, PR-052, PR-062 |

## Case 159: SSRF - DNS rebinding bypass

<a id="case-159-ssrf-dns-rebinding-bypass"></a>

**Context.** This case concerns the symptom "DNS rebinding bypass" in the security control SSRF. The control is owned by the backend engineer and is classified as P1.

**Symptom.** DNS rebinding bypass

**Cause.** Resolution occurs after validation

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Resolve and connect to the validated address.

**Prevention.** Validate and allowlist URL schemes and hosts. See the full implementation sequence in PR-053.

| Field | Value |
| --- | --- |
| Control | PR-053 - SSRF |
| Category | Security |
| SLO | SSRF findings: Zero |
| First verification | Submit http://169.254.169.254 and confirm it is blocked. |
| Related controls | PR-048, PR-052, PR-062 |

## Case 160: Password Hashing - Plaintext passwords in the database

<a id="case-160-password-hashing-plaintext-passwords-in-the-database"></a>

**Context.** This case concerns the symptom "Plaintext passwords in the database" in the security control Password Hashing. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Plaintext passwords in the database

**Cause.** No hashing

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Hash with Argon2id.

**Prevention.** Use Argon2id or bcrypt with an appropriate cost factor. See the full implementation sequence in PR-054.

| Field | Value |
| --- | --- |
| Control | PR-054 - Password Hashing |
| Category | Security |
| SLO | Password hashing coverage: 100% of credentials |
| First verification | Confirm stored values are hashes, not passwords. |
| Related controls | PR-055, PR-056, PR-058 |

## Case 161: Password Hashing - Fast hashes enable cracking

<a id="case-161-password-hashing-fast-hashes-enable-cracking"></a>

**Context.** This case concerns the symptom "Fast hashes enable cracking" in the security control Password Hashing. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Fast hashes enable cracking

**Cause.** Cost factor too low

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Raise the cost factor.

**Prevention.** Use Argon2id or bcrypt with an appropriate cost factor. See the full implementation sequence in PR-054.

| Field | Value |
| --- | --- |
| Control | PR-054 - Password Hashing |
| Category | Security |
| SLO | Password hashing coverage: 100% of credentials |
| First verification | Confirm stored values are hashes, not passwords. |
| Related controls | PR-055, PR-056, PR-058 |

## Case 162: Password Hashing - Password appears in logs

<a id="case-162-password-hashing-password-appears-in-logs"></a>

**Context.** This case concerns the symptom "Password appears in logs" in the security control Password Hashing. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Password appears in logs

**Cause.** Logging of request bodies

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Redact sensitive fields.

**Prevention.** Use Argon2id or bcrypt with an appropriate cost factor. See the full implementation sequence in PR-054.

| Field | Value |
| --- | --- |
| Control | PR-054 - Password Hashing |
| Category | Security |
| SLO | Password hashing coverage: 100% of credentials |
| First verification | Confirm stored values are hashes, not passwords. |
| Related controls | PR-055, PR-056, PR-058 |

## Case 163: Session Expiry - Session never expires

<a id="case-163-session-expiry-session-never-expires"></a>

**Context.** This case concerns the symptom "Session never expires" in the security control Session Expiry. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Session never expires

**Cause.** No absolute timeout

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Set one.

**Prevention.** Set idle and absolute session lifetimes. See the full implementation sequence in PR-055.

| Field | Value |
| --- | --- |
| Control | PR-055 - Session Expiry |
| Category | Security |
| SLO | Session lifetime compliance: 100% of session types |
| First verification | Confirm an idle session expires within the configured window. |
| Related controls | PR-054, PR-056, STATE-13, STATE-43 |

## Case 164: Session Expiry - User cannot log out a lost device

<a id="case-164-session-expiry-user-cannot-log-out-a-lost-device"></a>

**Context.** This case concerns the symptom "User cannot log out a lost device" in the security control Session Expiry. The control is owned by the backend engineer and is classified as P0.

**Symptom.** User cannot log out a lost device

**Cause.** No global revocation

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Add logout-all.

**Prevention.** Set idle and absolute session lifetimes. See the full implementation sequence in PR-055.

| Field | Value |
| --- | --- |
| Control | PR-055 - Session Expiry |
| Category | Security |
| SLO | Session lifetime compliance: 100% of session types |
| First verification | Confirm an idle session expires within the configured window. |
| Related controls | PR-054, PR-056, STATE-13, STATE-43 |

## Case 165: Session Expiry - Session fixation

<a id="case-165-session-expiry-session-fixation"></a>

**Context.** This case concerns the symptom "Session fixation" in the security control Session Expiry. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Session fixation

**Cause.** Identifier not rotated on login

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Rotate the session ID.

**Prevention.** Set idle and absolute session lifetimes. See the full implementation sequence in PR-055.

| Field | Value |
| --- | --- |
| Control | PR-055 - Session Expiry |
| Category | Security |
| SLO | Session lifetime compliance: 100% of session types |
| First verification | Confirm an idle session expires within the configured window. |
| Related controls | PR-054, PR-056, STATE-13, STATE-43 |

## Case 166: Token Rotation - Stolen token remains valid

<a id="case-166-token-rotation-stolen-token-remains-valid"></a>

**Context.** This case concerns the symptom "Stolen token remains valid" in the security control Token Rotation. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Stolen token remains valid

**Cause.** Long-lived non-rotating token

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Rotate and shorten lifetimes.

**Prevention.** Issue short-lived access tokens. See the full implementation sequence in PR-056.

| Field | Value |
| --- | --- |
| Control | PR-056 - Token Rotation |
| Category | Security |
| SLO | Token lifetime: Access tokens under 15 minutes |
| First verification | Refresh a token and confirm the old one is invalidated. |
| Related controls | PR-054, PR-055, PR-057 |

## Case 167: Token Rotation - Refresh token reuse undetected

<a id="case-167-token-rotation-refresh-token-reuse-undetected"></a>

**Context.** This case concerns the symptom "Refresh token reuse undetected" in the security control Token Rotation. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Refresh token reuse undetected

**Cause.** No family tracking

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Track token families.

**Prevention.** Issue short-lived access tokens. See the full implementation sequence in PR-056.

| Field | Value |
| --- | --- |
| Control | PR-056 - Token Rotation |
| Category | Security |
| SLO | Token lifetime: Access tokens under 15 minutes |
| First verification | Refresh a token and confirm the old one is invalidated. |
| Related controls | PR-054, PR-055, PR-057 |

## Case 168: Token Rotation - User is logged out unexpectedly

<a id="case-168-token-rotation-user-is-logged-out-unexpectedly"></a>

**Context.** This case concerns the symptom "User is logged out unexpectedly" in the security control Token Rotation. The control is owned by the backend engineer and is classified as P1.

**Symptom.** User is logged out unexpectedly

**Cause.** Rotation race condition

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Allow a short grace window.

**Prevention.** Issue short-lived access tokens. See the full implementation sequence in PR-056.

| Field | Value |
| --- | --- |
| Control | PR-056 - Token Rotation |
| Category | Security |
| SLO | Token lifetime: Access tokens under 15 minutes |
| First verification | Refresh a token and confirm the old one is invalidated. |
| Related controls | PR-054, PR-055, PR-057 |

## Case 169: OAuth Scopes - App requests full account access

<a id="case-169-oauth-scopes-app-requests-full-account-access"></a>

**Context.** This case concerns the symptom "App requests full account access" in the security control OAuth Scopes. The control is owned by the backend engineer and is classified as P1.

**Symptom.** App requests full account access

**Cause.** Broad scopes copied from an example

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Narrow scopes to the minimum.

**Prevention.** List the data or actions the integration needs. See the full implementation sequence in PR-057.

| Field | Value |
| --- | --- |
| Control | PR-057 - OAuth Scopes |
| Category | Security |
| SLO | Scope minimization coverage: 100% of integrations |
| First verification | Review requested scopes against actual usage. |
| Related controls | PR-056, PR-058, STATE-37 |

## Case 170: OAuth Scopes - Integration breaks after scope reduction

<a id="case-170-oauth-scopes-integration-breaks-after-scope-reduction"></a>

**Context.** This case concerns the symptom "Integration breaks after scope reduction" in the security control OAuth Scopes. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Integration breaks after scope reduction

**Cause.** Scope was actually needed

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Restore only the required scope.

**Prevention.** List the data or actions the integration needs. See the full implementation sequence in PR-057.

| Field | Value |
| --- | --- |
| Control | PR-057 - OAuth Scopes |
| Category | Security |
| SLO | Scope minimization coverage: 100% of integrations |
| First verification | Review requested scopes against actual usage. |
| Related controls | PR-056, PR-058, STATE-37 |

## Case 171: OAuth Scopes - Users abandon consent

<a id="case-171-oauth-scopes-users-abandon-consent"></a>

**Context.** This case concerns the symptom "Users abandon consent" in the security control OAuth Scopes. The control is owned by the backend engineer and is classified as P1.

**Symptom.** Users abandon consent

**Cause.** Permissions look excessive

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Explain and minimize.

**Prevention.** List the data or actions the integration needs. See the full implementation sequence in PR-057.

| Field | Value |
| --- | --- |
| Control | PR-057 - OAuth Scopes |
| Category | Security |
| SLO | Scope minimization coverage: 100% of integrations |
| First verification | Review requested scopes against actual usage. |
| Related controls | PR-056, PR-058, STATE-37 |

## Case 172: 2FA - Account takeover after password leak

<a id="case-172-2fa-account-takeover-after-password-leak"></a>

**Context.** This case concerns the symptom "Account takeover after password leak" in the security control 2FA. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Account takeover after password leak

**Cause.** 2FA not enabled

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Require it for admins and offer it to all users.

**Prevention.** Support TOTP authenticator apps. See the full implementation sequence in PR-058.

| Field | Value |
| --- | --- |
| Control | PR-058 - 2FA |
| Category | Security |
| SLO | 2FA adoption: 100% of admin accounts |
| First verification | Enroll a test account and confirm codes are accepted. |
| Related controls | PR-055, PR-056, STATE-29 |

## Case 173: 2FA - User locked out after losing device

<a id="case-173-2fa-user-locked-out-after-losing-device"></a>

**Context.** This case concerns the symptom "User locked out after losing device" in the security control 2FA. The control is owned by the backend engineer and is classified as P0.

**Symptom.** User locked out after losing device

**Cause.** No backup codes or recovery

**Detection signal.** The first signal is often a support contact or a drop in a downstream metric. Trace it back to the control before changing anything.

**Remediation.** Provide backup codes and a recovery flow.

**Prevention.** Support TOTP authenticator apps. See the full implementation sequence in PR-058.

| Field | Value |
| --- | --- |
| Control | PR-058 - 2FA |
| Category | Security |
| SLO | 2FA adoption: 100% of admin accounts |
| First verification | Enroll a test account and confirm codes are accepted. |
| Related controls | PR-055, PR-056, STATE-29 |

## Case 174: 2FA - SMS interception

<a id="case-174-2fa-sms-interception"></a>

**Context.** This case concerns the symptom "SMS interception" in the security control 2FA. The control is owned by the backend engineer and is classified as P0.

**Symptom.** SMS interception

**Cause.** SMS is the only factor

**Detection signal.** Monitor the signal described in the operational detection section of the control. If the signal is not instrumented, the failure will be discovered by users first.

**Remediation.** Prefer authenticator apps.

**Prevention.** Support TOTP authenticator apps. See the full implementation sequence in PR-058.

| Field | Value |
| --- | --- |
| Control | PR-058 - 2FA |
| Category | Security |
| SLO | 2FA adoption: 100% of admin accounts |
| First verification | Enroll a test account and confirm codes are accepted. |
| Related controls | PR-055, PR-056, STATE-29 |

## Case 175: Webhook Signatures - Fake payment activates a plan

<a id="case-175-webhook-signatures-fake-payment-activates-a-plan"></a>

**Context.** This case concerns the symptom "Fake payment activates a plan" in the deployment & development workflow control Webhook Signatures. The control is owned by the backend engineer and is classified as P0.

**Symptom.** Fake payment activates a plan

**Cause.** Signature not verified

**Detection signal.** Look for a change in the metric associated with this control, then confirm it against logs and traces before acting.

**Remediation.** Verify signatures.

**Prevention.** Use the provider's signing secret. See the full implementation sequence in PR-059.

| Field | Value |
| --- | --- |
| Control | PR-059 - Webhook Signatures |
| Category | Deployment & Development Workflow |
| SLO | Unsigned webhook acceptance: Zero |
| First verification | Send a request with an invalid signature and confirm rejection. |
| Related controls | PR-027, PR-028, PR-077 |
