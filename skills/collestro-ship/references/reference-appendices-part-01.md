# Volume 10 - Reference Appendices (Part 1 of 5)

# Volume 10 - Reference appendices

<a id="volume-10-reference-appendices"></a>

The appendices are the working memory of the manual. They are designed to be copied into documents, tickets, and reviews. Each appendix is self-contained, and each entry is cross-referenced to the volume where the full treatment appears.

## Appendix A: Formula and metric reference

<a id="appendix-a-formula-and-metric-reference"></a>

Formulas in this appendix are descriptive models, not laws of nature. Use them to reason about a trade-off, to estimate an effect, or to define a measurement. Validate the assumptions before applying a formula to a real product.

| ID | Name | Formula | Variables | Note |
| --- | --- | --- | --- | --- |
| F-01 | Fitts's Law | MT = a + b * log2(D / W + 1) | MT movement time; D distance; W target width; a and b empirical constants | Predicts aimed movement time, not decision time. |
| F-02 | Fitts index of difficulty | ID = log2(D / W + 1) | D distance; W target width | Higher values mean harder targeting tasks. |
| F-03 | Fitts throughput | IP = ID / MT | ID index of difficulty; MT movement time | Bits per second; compare only within a consistent setup. |
| F-04 | Hick's Law | RT = a + b * log2(n + 1) | RT reaction time; n number of equally likely choices | Descriptive for simple choice tasks, not full product decisions. |
| F-05 | Miller's Law | Working memory capacity = 7 +/- 2 chunks | Chunk is a meaningful unit | The number is a heuristic; the principle is chunking. |
| F-06 | Cognitive load | Total load = Intrinsic + Extraneous + Germane | Inherent task complexity plus design-imposed load plus productive load | A conceptual model, not a measurable equation in most products. |
| F-07 | Doherty threshold | Response time < 400 ms | Time from action to visible response | Approximate perceptual threshold; feedback can reset the clock. |
| F-08 | Pareto principle | 80% of outcomes = approximately 20% of causes | Outcomes and causes vary by domain | A ranking heuristic, not a fixed ratio. |
| F-09 | Task completion rate | completed tasks / attempted tasks | Define the task boundary precisely | Segment by device and user type. |
| F-10 | Error rate | errors / total attempts | Count user and system errors separately | Silent failures are undercounted. |
| F-11 | Conversion rate | conversions / eligible sessions | Define eligibility carefully | Exclude bots and internal traffic. |
| F-12 | Retention rate | returning users / cohort size | Cohort by start period and channel | Mix shifts can mimic improvement. |
| F-13 | Churn rate | lost customers / starting customers | Separate voluntary and involuntary churn | Use a consistent period. |
| F-14 | NPS | percent promoters - percent detractors | Promoters 9-10; detractors 0-6 | A range from -100 to +100, not a percentage. |
| F-15 | SUS score | standardized 10-item scoring | Alternate positive and negative items; convert to 0-100 | Do not change item wording. |
| F-16 | Apdex | (satisfied + tolerating / 2) / total | Satisfied under threshold; tolerating under four times threshold | Threshold choice matters. |
| F-17 | Availability | successful requests / total requests | Or uptime / total time | Averages hide segment-specific outages. |
| F-18 | Change failure rate | failed deployments / total deployments | Define failure consistently | A key DORA metric. |
| F-19 | MTTR | time from detection to restoration | Use median and tail | Can be gamed by under-reporting incidents. |
| F-20 | Alert precision | actionable alerts / total alerts | Define actionable with the team | Silence is not precision. |
| F-21 | Test coverage | covered lines or branches / total | Coverage is necessary but not sufficient | High coverage with weak assertions is misleading. |
| F-22 | Cache hit rate | cache hits / total requests | Measure per key class | A high hit rate with stale data is harmful. |
| F-23 | Pool utilization | busy connections / max connections | Measure at peak | Sustained high utilization causes queueing. |
| F-24 | p95 latency | 95th percentile response time | The value below which 95% of requests fall | Pair with p99 and error rate. |
| F-25 | Error budget | 1 - SLO | SLO as a fraction of successful requests | Consumption should slow risky change. |
| F-26 | Sample size for proportion | n = (z^2 * p * (1-p)) / e^2 | z confidence; p baseline; e margin of error | Use a power calculation for experiments. |
| F-27 | Lift | (variant - control) / control | Relative change in a metric | Report confidence intervals. |
| F-28 | Cost per task | total model cost / completed tasks | Include retries and support cost | Cheap but wrong answers cost more. |
| F-29 | Token cost | (input tokens * input price) + (output tokens * output price) | Prices per million tokens | Cache hits may be cheaper. |
| F-30 | Retention curve | returning cohort users / initial cohort users by period | Plot by cohort and channel | A flattening curve indicates a stable core. |

### A.1 Metric dictionary

<a id="a-1-metric-dictionary"></a>

Every metric needs a definition, a purpose, an owner, and a guardrail. The dictionary below provides definitions and cautions; teams should adapt the targets to their context.

| ID | Metric | Formula | Definition | Healthy signal | Caveat |
| --- | --- | --- | --- | --- | --- |
| M-01 | Task completion rate | completed tasks / attempted tasks | Share of users who finish a defined task without assistance. | Rises toward 90%+ for critical tasks after redesign. | Can be inflated by making tasks trivial; pair with satisfaction and error rate. |
| M-02 | Time on task | median seconds from task start to success | How long a representative user takes to complete a task. | Lower is better only when completion and error rates hold. | Fast failure looks like efficiency if completion is not segmented. |
| M-03 | Error rate | errors / total attempts | Frequency of user- or system-generated errors per attempt. | Declines after constraint, validation, and recovery improvements. | Under-reports silent failures and abandoned attempts. |
| M-04 | Conversion rate | conversions / eligible sessions | Share of eligible visitors who complete a valuable action. | Improves when friction and ambiguity are removed. | Can be raised by dark patterns; audit for harm. |
| M-05 | Activation rate | users reaching first value / new users | Share of new users who reach the defined aha moment. | Leading indicator of retention. | Definition drift corrupts trend lines; version the definition. |
| M-06 | Retention rate | returning users in period / cohort size | Share of a cohort that returns in a later period. | Cohort curves flatten at a healthy level. | Mix shifts can mimic improvement; segment by acquisition channel. |
| M-07 | Churn rate | lost customers / starting customers | Share of customers lost in a period. | Lower is better, especially for paid cohorts. | Voluntary and involuntary churn require different responses. |
| M-08 | NPS | percent promoters - percent detractors | Loyalty intention measured on a -100 to +100 scale. | Directional benchmark, not a diagnostic. | Small samples and selection bias distort results. |
| M-09 | SUS score | standardized 10-item scoring | Perceived usability score from 0 to 100. | 68 is conventionally cited as average; compare within product over time. | Not an absolute quality certificate; sensitive to sample and context. |
| M-10 | First-click success | correct first clicks / participants | Share of users whose first click matches the intended path. | Above roughly 70-80% predicts task success. | Requires a defensible definition of the correct target. |
| M-11 | Search success rate | successful searches / searches | Share of searches that end in a relevant result click or task success. | Improves with autocomplete, synonyms, and zero-result recovery. | Click-through alone misses satisfied no-click answers. |
| M-12 | Form abandonment | starts - submissions / starts | Share of started forms never submitted. | Falls with fewer fields, clear progress, and inline validation. | Segment by step to locate the failure. |
| M-13 | Error recovery rate | recovered errors / errors shown | Share of error states that lead to a successful retry. | Should approach 100% for recoverable errors. | Requires instrumentation at the error boundary. |
| M-14 | p95 latency | 95th percentile response time | Response time experienced by the slowest 5% of requests. | Target under 400 ms for perceived-instant interactions where feasible. | Percentiles hide outliers; pair with p99 and error rate. |
| M-15 | Apdex | (satisfied + tolerating/2) / total | Application performance index combining satisfaction thresholds. | Trend upward as latency tail shrinks. | Threshold choice is arbitrary without user research. |
| M-16 | Availability | successful requests / total requests | Share of requests served successfully in a period. | Four nines for critical transaction paths, lower for internal tools. | Averages hide regional and segment-specific outages. |
| M-17 | Change failure rate | failed deployments / total deployments | Share of deployments that cause degradation or rollback. | Declines with progressive delivery and automated verification. | Requires an agreed definition of failure. |
| M-18 | Mean time to recovery | time from detection to restoration | How quickly service is restored after an incident. | Lower is better; track median and tail. | Can improve by under-reporting incidents. |
| M-19 | Alert precision | actionable alerts / total alerts | Share of alerts that required human action. | Rises as thresholds and grouping improve. | Silence is not the same as precision. |
| M-20 | Coverage of critical paths | tested critical paths / defined critical paths | Share of critical journeys covered by automated tests. | Approach 100% for checkout, auth, and permissions. | Coverage percentage says nothing about assertion quality. |
| M-21 | Accessibility conformance | passing checks / applicable checks | Share of applicable WCAG success criteria verified. | Target AA conformance for public surfaces. | Automated tooling catches only a subset. |
| M-22 | AI groundedness | supported claims / sampled claims | Share of AI assertions supported by retrieved evidence. | Should rise with retrieval quality and citation enforcement. | Sampling and grader reliability limit comparability. |
| M-23 | AI cost per task | total model cost / completed tasks | Variable AI spend per successful user task. | Should decline as caching and routing improve. | Cheap but wrong answers cost more downstream. |
| M-24 | Undo usage | undo events / destructive actions | Share of destructive actions reversed by the user. | Signals over-triggered or ambiguous destructive flows. | High undo usage may indicate good safety design, not failure. |
| M-25 | Support contact rate | support tickets / active users | How often users need human help. | Declines when self-service recovery improves. | Can be suppressed by hiding contact channels. |

### A.2 Worked calculations

<a id="a-2-worked-calculations"></a>

**Fitts's Law.** A primary button is 120 px wide and 600 px from the cursor. With a = 100 ms and b = 150 ms per bit, ID = log2(600/120 + 1) = log2(6) = 2.585 bits, so MT is approximately 488 ms. Moving the button to 300 px gives ID = log2(3.5) = 1.807 bits and MT is approximately 371 ms. Increasing width to 240 px at the original distance gives ID = log2(3.5) = 1.807 bits, the same improvement as halving the distance.

**Hick's Law.** With a = 200 ms and b = 150 ms per bit, four options produce log2(5) = 2.322 bits and RT is approximately 548 ms. Eight options produce log2(9) = 3.170 bits and RT is approximately 675 ms. The increase from four to eight options costs about 127 ms, but the real cost may be higher because comparison errors rise with similarity.

**Sample size.** To detect a change in a conversion rate from 10% to 12% at 95% confidence and 80% power, a rough calculation requires several thousand sessions per variant. Use a proper power calculator and inflate for bot traffic and multiple comparisons.

**Error budget.** If the SLO is 99.9% availability over 30 days, the error budget is about 43 minutes. A 20-minute incident consumes nearly half the monthly budget. The remaining budget should influence the willingness to take risks in the rest of the month.

## Appendix B: Glossary

<a id="appendix-b-glossary"></a>

The glossary defines the vocabulary used throughout the manual. Terms are defined in the context of product design and engineering; a term may have a different meaning in another field.

### A/B testing

<a id="a-b-testing"></a>

An experiment that compares two or more variants by random assignment to measure a causal effect on a metric.

### Accessibility

<a id="accessibility"></a>

The practice of making products usable by people with a wide range of abilities, often measured against WCAG.

### Activation

<a id="activation"></a>

The point at which a new user first reaches meaningful value in a product.

### Affordance

<a id="affordance"></a>

A visual or physical property that suggests how an object should be used.

### Anchor

<a id="anchor"></a>

An initial value that influences subsequent judgments and estimates.

### Anti-pattern

<a id="anti-pattern"></a>

A common response to a problem that appears helpful but produces worse outcomes.

### Apdex

<a id="apdex"></a>

A standardized application performance index that combines satisfied, tolerating, and frustrated response times.

### Atomic update

<a id="atomic-update"></a>

A database operation that succeeds or fails as a single indivisible unit.

### Aria

<a id="aria"></a>

A set of attributes that convey role, state, and properties to assistive technology.

### Attention

<a id="attention"></a>

The selective focus of cognitive resources on a subset of available information.

### Attribution

<a id="attribution"></a>

The assignment of credit for a conversion to a marketing touchpoint.

### Audit log

<a id="audit-log"></a>

An immutable record of security-relevant actions with actor, target, and timestamp.

### Authentication

<a id="authentication"></a>

The process of verifying that a user or system is who it claims to be.

### Authorization

<a id="authorization"></a>

The process of verifying what an authenticated user or system is allowed to do.

### Autoscaling

<a id="autoscaling"></a>

Automatically adjusting compute capacity in response to demand.

### Availability

<a id="availability"></a>

The proportion of time a system is able to serve requests.

### Backpressure

<a id="backpressure"></a>

A mechanism that limits the rate of incoming work when downstream capacity is insufficient.

### Baseline

<a id="baseline"></a>

A measured reference point used for comparison after a change.

### Batch job

<a id="batch-job"></a>

A unit of work processed as a group rather than individually.

### Breadcrumbs

<a id="breadcrumbs"></a>

A navigation aid showing the user's location in a hierarchy.

### Cache

<a id="cache"></a>

A temporary store of computed or fetched data used to reduce latency and load.

### Cache invalidation

<a id="cache-invalidation"></a>

The process of removing or updating stale cached data when the source changes.

### Canonical URL

<a id="canonical-url"></a>

The preferred address of a page used to avoid duplicate content.

### Card sorting

<a id="card-sorting"></a>

A research method where participants group and label content to reveal mental models.

### Cascading failure

<a id="cascading-failure"></a>

A failure that spreads from one component to others through shared dependencies.

### Certificate pinning

<a id="certificate-pinning"></a>

Restricting accepted server certificates or public keys to known values.

### Change failure rate

<a id="change-failure-rate"></a>

The percentage of deployments that cause a degraded service requiring remediation.

### Chunk

<a id="chunk"></a>

A meaningful unit of information held in working memory.

### Circuit breaker

<a id="circuit-breaker"></a>

A pattern that stops calling a failing dependency to prevent cascading failure.

### Cohort

<a id="cohort"></a>

A group of users sharing a common characteristic or starting period.

### Cognitive load

<a id="cognitive-load"></a>

The mental effort required to process information and perform a task.

### Color contrast

<a id="color-contrast"></a>

The difference in luminance between text and its background.

### Confirmation bias

<a id="confirmation-bias"></a>

The tendency to seek or interpret evidence that supports existing beliefs.

### Content security policy

<a id="content-security-policy"></a>

A browser mechanism that restricts the sources from which resources may load.

### Conversion

<a id="conversion"></a>

A valuable action completed by a user, defined by the product's goals.

### Cookie

<a id="cookie"></a>

A small piece of data stored in the browser and sent with requests to a domain.

### Coverage

<a id="coverage"></a>

The proportion of code or flows exercised by tests.

### Crawl depth

<a id="crawl-depth"></a>

How many clicks a page is from the homepage.

### CSRF

<a id="csrf"></a>

An attack that forces a logged-in user's browser to send an unintended request.

### Dark pattern

<a id="dark-pattern"></a>

A design that manipulates users into actions they would not otherwise choose.

### Dead letter queue

<a id="dead-letter-queue"></a>

A queue that stores messages or jobs that failed processing for inspection and replay.

### Debounce

<a id="debounce"></a>

Delaying an action until a rapid sequence of events has paused.

### Dependency

<a id="dependency"></a>

An external component or service a system relies on.

### Deployment

<a id="deployment"></a>

The process of releasing a version of software to an environment.

### Design system

<a id="design-system"></a>

A reusable set of components, tokens, and guidelines that enforces consistency.

### Destructive action

<a id="destructive-action"></a>

An action that removes or irreversibly changes user data.

### Dirty state

<a id="dirty-state"></a>

A form or document with unsaved changes.

### DNS

<a id="dns"></a>

The system that translates domain names into IP addresses.

### Doherty threshold

<a id="doherty-threshold"></a>

The approximate response time below which interaction feels instantaneous.

### Dwell time

<a id="dwell-time"></a>

The time a user spends on a page or element.

### Edge computing

<a id="edge-computing"></a>

Computing performed close to the user rather than in a central data center.

### Empty state

<a id="empty-state"></a>

The interface shown when no content exists yet.

### Engagement

<a id="engagement"></a>

The depth and frequency of user interaction with a product.

### Error boundary

<a id="error-boundary"></a>

A component that catches rendering errors and displays a fallback.

### Error rate

<a id="error-rate"></a>

The frequency of errors relative to attempts.

### Event tracking

<a id="event-tracking"></a>

Instrumentation that records user or system actions for analysis.

### Experiment

<a id="experiment"></a>

A controlled test of a hypothesis with random assignment.

### Exposure

<a id="exposure"></a>

The number of times a user sees an element or message.

### Extrinsic load

<a id="extrinsic-load"></a>

Mental effort caused by poor design rather than the task itself.

### False positive

<a id="false-positive"></a>

A result that indicates a condition that is not present.

### Feature flag

<a id="feature-flag"></a>

A toggle that enables or disables functionality without redeploying.

### First-click test

<a id="first-click-test"></a>

A test of whether users choose the intended target first.

### Flow

<a id="flow"></a>

A state of deep focus in which challenge matches skill and feedback is immediate.

### Focus ring

<a id="focus-ring"></a>

A visual indicator of the currently focused element for keyboard users.

### Foreign key

<a id="foreign-key"></a>

A database constraint that links a row to a row in another table.

### Form abandonment

<a id="form-abandonment"></a>

Starting a form without completing it.

### Friction

<a id="friction"></a>

Any effort that stands between the user and their goal.

### Funnels

<a id="funnels"></a>

A sequence of steps analyzed to identify drop-off.

### Gestalt

<a id="gestalt"></a>

Principles describing how people visually group elements.

### Graceful degradation

<a id="graceful-degradation"></a>

Maintaining core functionality when part of the system fails.

### Groundedness

<a id="groundedness"></a>

The degree to which AI output is supported by retrieved evidence.

### Hick's law

<a id="hick-s-law"></a>

The relationship between the number of choices and decision time.

### Hit area

<a id="hit-area"></a>

The region in which a pointer or touch activates a control.

### Hypothesis

<a id="hypothesis"></a>

A testable statement predicting an outcome.

### Idempotency

<a id="idempotency"></a>

A property of an operation that produces the same result when repeated.

### Inclusive design

<a id="inclusive-design"></a>

Design that considers the full range of human diversity.

### Information architecture

<a id="information-architecture"></a>

The organization and labeling of content to support findability and understanding.

### Intrinsic load

<a id="intrinsic-load"></a>

Mental effort inherent to the task itself.

### Isolation effect

<a id="isolation-effect"></a>

The tendency for a distinct item to be noticed and remembered.

### Jakob's law

<a id="jakob-s-law"></a>

The tendency for users to expect a product to behave like products they already know.

### Job to be done

<a id="job-to-be-done"></a>

The progress a user is trying to make in a given situation.

### Kill switch

<a id="kill-switch"></a>

An emergency control that disables a feature instantly.

### Landing page

<a id="landing-page"></a>

A page designed to convert a visitor toward a specific action.

### Latency

<a id="latency"></a>

The delay between a request and a response.

### Least privilege

<a id="least-privilege"></a>

Granting only the permissions required for a task.

### Linting

<a id="linting"></a>

Static analysis that enforces code style and detects likely errors.

### Load testing

<a id="load-testing"></a>

Simulating traffic to measure capacity and behavior under demand.

### Localization

<a id="localization"></a>

Adapting content, format, and design to a specific locale.

### Lo-fi prototype

<a id="lo-fi-prototype"></a>

A low-fidelity representation used to test structure and flow.

### Loss aversion

<a id="loss-aversion"></a>

The tendency to feel losses more strongly than equivalent gains.

### Master brand

<a id="master-brand"></a>

The primary identity under which products are presented.

### Mental model

<a id="mental-model"></a>

A user's internal explanation of how a system works.

### Microcopy

<a id="microcopy"></a>

Small text elements such as labels, hints, and error messages.

### Milestone

<a id="milestone"></a>

A significant point of progress in a journey.

### Minimum viable product

<a id="minimum-viable-product"></a>

The smallest version that delivers validated value.

### Mis-tap

<a id="mis-tap"></a>

An unintended activation of a control.

### Modal

<a id="modal"></a>

A dialog that interrupts the current task and requires a response.

### Model evaluation

<a id="model-evaluation"></a>

A systematic assessment of AI output quality against criteria.

### MTTR

<a id="mttr"></a>

Mean time to recovery after an incident.

### N+1 query

<a id="n-1-query"></a>

A pattern where one query triggers one additional query per result.

### Navigation

<a id="navigation"></a>

The structure and controls that help users move through a product.

### Negative space

<a id="negative-space"></a>

The empty space around and between elements.

### Nightly build

<a id="nightly-build"></a>

An automated build and test run scheduled nightly.

### Observer effect

<a id="observer-effect"></a>

The tendency for people to behave differently when observed.

### Offset pagination

<a id="offset-pagination"></a>

Pagination based on skipping a fixed number of rows.

### Onboarding

<a id="onboarding"></a>

The experience that introduces a new user to a product.

### Opaque predicate

<a id="opaque-predicate"></a>

A condition whose value is hard to determine statically but always resolves the same way.

### Open redirect

<a id="open-redirect"></a>

A vulnerability that allows redirecting users to an arbitrary external site.

### Operational excellence

<a id="operational-excellence"></a>

The practice of running systems reliably and improving continuously.

### p95

<a id="p95"></a>

The value below which 95 percent of observations fall.

### Pagination

<a id="pagination"></a>

Dividing content into discrete pages.

### Paradox of the active user

<a id="paradox-of-the-active-user"></a>

The tendency for users to start using software rather than reading instructions.

### Pattern library

<a id="pattern-library"></a>

A collection of reusable design patterns.

### Peak-end rule

<a id="peak-end-rule"></a>

The tendency to judge an experience by its peak and its ending.

### Perceived performance

<a id="perceived-performance"></a>

How fast a system feels, which may differ from measured latency.

### Personas

<a id="personas"></a>

Archetypes representing user segments, based on research.

### Postel's law

<a id="postel-s-law"></a>

Be liberal in what you accept and conservative in what you send.

### Prägnanz

<a id="pr-gnanz"></a>

The tendency to interpret ambiguous shapes in the simplest way.

### Prefetch

<a id="prefetch"></a>

Loading data before it is requested to reduce perceived latency.

### Primary action

<a id="primary-action"></a>

The single most important action on a screen.

### Privacy by design

<a id="privacy-by-design"></a>

Building data protection into systems from the start.

### Progressive disclosure

<a id="progressive-disclosure"></a>

Revealing information or complexity only as it becomes relevant.

### Prompt injection

<a id="prompt-injection"></a>

An attack in which input manipulates an AI model to override instructions.

### Prototype

<a id="prototype"></a>

A preliminary representation used to test a concept.

### Proximity

<a id="proximity"></a>

The Gestalt principle that close elements are perceived as related.

### Pull-to-refresh

<a id="pull-to-refresh"></a>

A gesture that reloads content on mobile.

### Qualitative research

<a id="qualitative-research"></a>

Research focused on understanding reasons, context, and experience.

### Quantitative research

<a id="quantitative-research"></a>

Research focused on measuring frequency, magnitude, and relationships.

### Queue

<a id="queue"></a>

A buffer that holds work until a worker can process it.

### RAGE clicks

<a id="rage-clicks"></a>

Repeated rapid clicks indicating frustration.

### Rate limit

<a id="rate-limit"></a>

A constraint on how often a client may perform an action.

### RCA

<a id="rca"></a>

Root cause analysis, the process of identifying the underlying cause of a failure.

### Recovery point objective

<a id="recovery-point-objective"></a>

The maximum acceptable data loss measured in time.

### Recovery time objective

<a id="recovery-time-objective"></a>

The maximum acceptable time to restore service.

### Red team

<a id="red-team"></a>

A group that simulates adversaries to test defenses.

### Regression

<a id="regression"></a>

A defect introduced by a change that breaks existing behavior.

### Retention

<a id="retention"></a>

The continued use of a product over time.

### Retry with backoff

<a id="retry-with-backoff"></a>

Retrying a failed operation with increasing delays.

### Retro

<a id="retro"></a>

A meeting to reflect on a period of work and identify improvements.

### Retrospective

<a id="retrospective"></a>

A structured review of what went well, what did not, and what to change.

### RLS

<a id="rls"></a>

Row-level security, a database feature that restricts rows by policy.

### Roadmap

<a id="roadmap"></a>

A plan of intended work over time.

### Role

<a id="role"></a>

A set of permissions assigned to a user or service.

### Rollback

<a id="rollback"></a>

Reverting to a previous version after a failed change.

### SaaS

<a id="saas"></a>

Software delivered as a service rather than installed.

### Sample size

<a id="sample-size"></a>

The number of observations in a study or experiment.

### Satisfaction

<a id="satisfaction"></a>

A user's evaluation of an experience.

### Scalability

<a id="scalability"></a>

The ability of a system to handle increased load.

### Scenario

<a id="scenario"></a>

A narrative describing a user in a context pursuing a goal.

### Schema

<a id="schema"></a>

The structure of data, including tables, fields, and types.

### Scope creep

<a id="scope-creep"></a>

Uncontrolled growth of requirements during a project.

### Screen reader

<a id="screen-reader"></a>

Software that reads interface content aloud for blind or low-vision users.

### Scribe

<a id="scribe"></a>

A person who records decisions and actions in a meeting.

### Search relevance

<a id="search-relevance"></a>

How well search results match user intent.

### Security header

<a id="security-header"></a>

An HTTP header that configures browser security behavior.

### Seed data

<a id="seed-data"></a>

Initial data used to populate a development or staging environment.

### Semantic HTML

<a id="semantic-html"></a>

Markup that conveys meaning and structure to browsers and assistive technology.

### Serial position effect

<a id="serial-position-effect"></a>

The tendency to remember the first and last items in a sequence.

### Server-side rendering

<a id="server-side-rendering"></a>

Generating HTML on the server before sending it to the browser.

### Service level indicator

<a id="service-level-indicator"></a>

A measured indicator of service performance.

### Service level objective

<a id="service-level-objective"></a>

A target level for a service indicator.

### Session

<a id="session"></a>

A period of user interaction with a product.

### Session replay

<a id="session-replay"></a>

A recording of a user's interaction with an interface.

### Shadowing

<a id="shadowing"></a>

Observing a user performing a task in their own environment.

### Signifier

<a id="signifier"></a>

A mark or sound that communicates where an action should occur.

### Sitemap

<a id="sitemap"></a>

A list of pages used for navigation and search indexing.

### Skeleton screen

<a id="skeleton-screen"></a>

A placeholder that mimics the layout of incoming content.

### Slip

<a id="slip"></a>

An unintentional error made while attempting a known action.

### Snackbar

<a id="snackbar"></a>

A transient message, usually at the bottom of a screen.

### Social proof

<a id="social-proof"></a>

The influence of others' behavior on one's own judgment.

### Soft delete

<a id="soft-delete"></a>

Marking a record as deleted without erasing it.

### Spend cap

<a id="spend-cap"></a>

A hard limit on spending for a service.

### Sprint

<a id="sprint"></a>

A fixed period of work in an agile process.

### SQL injection

<a id="sql-injection"></a>

An attack that alters database queries through untrusted input.

### SSL pinning

<a id="ssl-pinning"></a>

Restricting trusted certificates or public keys to known values.

### Stakeholder

<a id="stakeholder"></a>

A person with an interest in the outcome of a project.

### Stale data

<a id="stale-data"></a>

Data that no longer reflects the current state of its source.

### Standard deviation

<a id="standard-deviation"></a>

A measure of the spread of a set of values.

### Statistical power

<a id="statistical-power"></a>

The probability of detecting an effect that exists.

### Statistical significance

<a id="statistical-significance"></a>

The likelihood that an observed result is not due to chance.

### Status page

<a id="status-page"></a>

A public page showing the current and historical state of a service.

### Story map

<a id="story-map"></a>

A visual arrangement of user stories by journey and priority.

### Streaming

<a id="streaming"></a>

Delivering content incrementally as it is produced.

### Stub

<a id="stub"></a>

A placeholder implementation used in testing or development.

### Success criteria

<a id="success-criteria"></a>

The conditions that define a successful outcome.

### SUS

<a id="sus"></a>

System Usability Scale, a standardized perceived-usability questionnaire.

### Sway

<a id="sway"></a>

An unintended influence on a participant in a study.

### Switchback

<a id="switchback"></a>

Returning to a previous step after a mistaken selection.

### System prompt

<a id="system-prompt"></a>

Instructions that define an AI model's behavior in a product.

### Tacit knowledge

<a id="tacit-knowledge"></a>

Knowledge that is difficult to articulate or transfer.

### Target size

<a id="target-size"></a>

The physical or logical size of an interactive control.

### Task analysis

<a id="task-analysis"></a>

The study of the steps, decisions, and information involved in completing a goal.

### Task completion

<a id="task-completion"></a>

Finishing a defined task successfully.

### Telemetry

<a id="telemetry"></a>

Automatically collected data about system or user behavior.

### Test coverage

<a id="test-coverage"></a>

The proportion of code exercised by tests.

### Test-driven development

<a id="test-driven-development"></a>

Writing tests before implementation to define behavior.

### Throttle

<a id="throttle"></a>

Limit the rate of an operation.

### Throughput

<a id="throughput"></a>

The amount of work completed per unit of time.

### Time on task

<a id="time-on-task"></a>

The time taken to complete a defined task.

### Timeout

<a id="timeout"></a>

A limit on how long an operation may run.

### Token

<a id="token"></a>

A unit of text processed by a language model, or an authentication credential.

### Token rotation

<a id="token-rotation"></a>

Replacing credentials periodically to limit the impact of theft.

### Tolerance

<a id="tolerance"></a>

An allowable range of variation.

### Tooltips

<a id="tooltips"></a>

Short contextual hints displayed on hover or focus.

### Trace

<a id="trace"></a>

A record of a request's path through a distributed system.

### Trade-off

<a id="trade-off"></a>

A compromise between competing objectives.

### Tree test

<a id="tree-test"></a>

A test of whether users can find items in a text-based hierarchy.

### True negative

<a id="true-negative"></a>

A result that correctly indicates a condition is absent.

### True positive

<a id="true-positive"></a>

A result that correctly indicates a condition is present.

### Trust

<a id="trust"></a>

The user's confidence that a product will behave safely and predictably.

### Two-factor authentication

<a id="two-factor-authentication"></a>

Authentication requiring two independent factors.

### UI state

<a id="ui-state"></a>

A distinct condition of an interface, such as loading, empty, or error.

### Undo

<a id="undo"></a>

A mechanism for reversing a recent action.

### Uptime

<a id="uptime"></a>

The proportion of time a system is operational.

### Usability

<a id="usability"></a>

The ease with which users can achieve their goals.

### Use case

<a id="use-case"></a>

A description of how a user interacts with a system to achieve a goal.

### User journey

<a id="user-journey"></a>

The sequence of experiences a user has while pursuing a goal.

### User research

<a id="user-research"></a>

Systematic investigation of user needs and behavior.

### UX debt

<a id="ux-debt"></a>

The accumulated cost of unresolved usability problems.

### Validation

<a id="validation"></a>

The process of checking that input meets requirements.

### Vanity metric

<a id="vanity-metric"></a>

A measure that looks good but does not inform decisions.

### Variant

<a id="variant"></a>

One version in an experiment.

### Vector search

<a id="vector-search"></a>

Retrieval based on semantic similarity between embeddings.

### Velocity

<a id="velocity"></a>

The amount of work completed per iteration.

### Vertical scroll

<a id="vertical-scroll"></a>

Scrolling up and down rather than side to side.

### Viewport

<a id="viewport"></a>

The visible area of a page on a device.

### Vignette

<a id="vignette"></a>

A short scenario used in research.

### Visual hierarchy

<a id="visual-hierarchy"></a>

The arrangement of elements to signal importance.

### WCAG

<a id="wcag"></a>

Web Content Accessibility Guidelines, the standard for digital accessibility.

### Wayfinding

<a id="wayfinding"></a>

The process of orienting and navigating a space or interface.

### Webhook

<a id="webhook"></a>

An HTTP callback triggered by an event in another system.

### Wireframe

<a id="wireframe"></a>

A low-fidelity layout representation.

### Workload

<a id="workload"></a>

The set of tasks performed in a given context.

### XSS

<a id="xss"></a>

Cross-site scripting, an attack that injects malicious scripts into a page.

### Yield

<a id="yield"></a>

The proportion of input converted into a desired output.

### Zero-result search

<a id="zero-result-search"></a>

A search that returns no matching results.

### Z-index

<a id="z-index"></a>

The stacking order of overlapping elements.

## Appendix C: Pattern catalog

<a id="appendix-c-pattern-catalog"></a>

A pattern is a reusable solution to a recurring design problem. Each entry states the problem, the solution, the context where it applies, and the main risk.

| Pattern | Problem | Solution | When to use | Main risk |
| --- | --- | --- | --- | --- |
| Progressive disclosure | Complexity overwhelms users who only need the core task. | Show essential controls first and reveal advanced options on demand. | Settings, filters, configuration, and admin tools. | Hiding options users cannot find later. |
| Optimistic update | Network latency makes a simple toggle feel broken. | Apply the change immediately, reconcile with the server, and roll back on failure. | Reversible, low-risk actions such as likes and checkboxes. | Using it for irreversible or high-value actions. |
| Skeleton loading | A blank screen during loading feels like a failure. | Render placeholders shaped like the incoming content with a subtle shimmer. | Lists, cards, and detail pages with known layout. | Mismatched dimensions that cause layout shift. |
| Inline validation | Errors discovered at submit are hard to fix. | Validate on blur or submit and show a specific message beside the field. | Forms, signup, checkout, and settings. | Validating on every keystroke and punishing early typing. |
| Empty-state guidance | An empty screen leaves users unsure what to do. | Explain what is missing, why it matters, and provide one primary action. | First-run screens, filtered lists, and new accounts. | Treating a filter zero-result as an empty account. |
| No-results recovery | A failed search dead-ends the user. | Show the query, suggest alternatives, and offer a one-tap reset. | Search, filters, and catalog browsing. | Hiding the active filters that caused the zero result. |
| Sticky actions | The primary action scrolls out of reach. | Keep the primary action visible in a fixed area. | Long forms, checkout, and detail pages. | Covering content or creating overlap on small screens. |
| Saved views | Returning users repeat the same filters. | Let users save and share filter combinations. | Dashboards, tables, and analytics. | Confusing personal and team-wide views. |
| Bulk actions | Selecting items one by one is slow. | Provide checkboxes and a contextual toolbar. | Tables, media libraries, and admin lists. | Irreversible bulk actions without confirmation. |
| Undo window | Accidental deletions are costly. | Delay the destructive commit and offer undo for a few seconds. | Reversible deletions and moves. | Using undo for actions that cannot actually be reversed. |
| Optimistic search | Search results lag behind typing. | Debounce input and show results as they arrive with a loading indicator. | Search, autocomplete, and filtering. | Stale responses overwriting newer queries. |
| Breadcrumb navigation | Users lose their place in a deep hierarchy. | Show the path from the root and allow jumping to ancestors. | Documentation, admin tools, and file systems. | Long breadcrumbs that overflow on mobile. |
| Master-detail layout | Users need context while editing a record. | Show a list on the left and details on the right. | Email, admin consoles, and file managers. | Collapsing poorly on small screens. |
| Step wizard | A long form overwhelms and loses progress. | Split into numbered steps with visible progress and per-step save. | Onboarding, applications, and checkout. | Hiding total steps or resetting data on back navigation. |
| Inline editing | Opening a separate edit page breaks flow. | Allow editing in place with clear save and cancel states. | Tables, profiles, and settings. | Unclear save state or accidental data loss. |
| Confirmation before destructive action | Irreversible actions are easy to trigger. | Show a dialog naming the subject and consequences. | Delete, revoke, transfer, and cancel. | Using confirmation for routine, reversible actions. |
| Permission primer | OS permission prompts are denied without context. | Explain the benefit before triggering the system prompt. | Camera, location, notifications, and microphone. | Requesting permissions at first launch without context. |
| Deferred deep link | Login interrupts the user's intended destination. | Store the destination before authentication and restore it afterward. | Shared links, email links, and mobile deep links. | Open redirects and lost destinations after onboarding. |
| Stale-data indicator | Users assume cached data is current. | Show a timestamp and a refresh action. | Dashboards, analytics, and financial data. | Hiding the timestamp in secondary settings. |
| Sync status | Users do not know whether their work is saved. | Show a persistent local-versus-cloud sync state. | Notes, documents, and collaborative tools. | Claiming saved before the server confirms. |
| Conflict resolution | Simultaneous edits silently overwrite work. | Detect version conflicts and offer merge, overwrite, or save-as-copy. | Collaborative documents and records. | Last-write-wins without notification. |
| Background job with notification | Long tasks block the user. | Enqueue the job, allow navigation, and notify on completion. | Exports, reports, and media processing. | Cancelling the job when the user navigates away. |
| Queue with honest position | Traffic spikes create uncertainty. | Show real position and an estimated wait. | Ticket sales, AI generation, and support queues. | Fake progress and positions that move backward. |
| Rate-limit countdown | Users click repeatedly without knowing why. | Explain the limit and show a live countdown with auto-unlock. | Login, OTP, and API limits. | Permanent lockouts without a recovery path. |
| Partial-success reporting | Batch failures are reported as total failures. | Separate successes from failures and retry only the failed subset. | Uploads, imports, and bulk operations. | Forcing users to repeat successful work. |
| Session-expiry preservation | Re-authentication loses unsaved work. | Persist drafts before prompting and restore them after login. | Long forms, editors, and applications. | Redirecting to the home page and clearing state. |
| Unsaved-changes guard | Navigating away silently discards work. | Warn before leaving and offer save, discard, or stay. | Editors, forms, and configuration. | Warning for read-only views. |
| Read-only fallback | A subscription lapse should not destroy access. | Preserve read and export access while disabling mutations. | Billing, storage, and team workspaces. | Blocking export and holding data hostage. |
| Quota warning | Users hit limits unexpectedly. | Warn at 80% and explain the limit and reset date. | API plans, storage, and AI credits. | Hard blocks without explanation. |
| Deprecation timeline | Removing an API breaks customers. | Publish a sunset date and a migration path. | APIs, features, and plans. | Removing functionality without notice. |
| Streaming output | Waiting for a full AI response feels broken. | Stream tokens and provide a stop control. | AI assistants, transcription, and reporting. | Flooding screen readers with updates. |
| Infinite scroll with end marker | Users cannot tell when content ends. | Show an explicit end state and a back-to-top action. | Feeds, catalogs, and search results. | Endless loading with no end state. |
| Idle timeout warning | A session expires mid-task. | Warn before expiry and allow extension. | Banking, healthcare, and internal tools. | Expiring without warning while the user is typing. |
| Storage management | A full quota blocks uploads without guidance. | Show usage, largest consumers, and cleanup or upgrade paths. | Cloud storage and media libraries. | Silently deleting data to free space. |
| Pull-to-refresh | Refreshing loses scroll position. | Refresh in place and preserve context. | Mobile feeds and lists. | Replacing content with a full-screen loader. |
| Empty-first-run checklist | New users do not know where to start. | Provide a short checklist with one prominent next step. | SaaS onboarding and workspace setup. | Long tours that delay the first task. |
| Launchpad completion | Finishing setup leaves users asking what next. | Summarize achievements and provide a primary entry into the product. | Onboarding and account setup. | Trapping users in a completed wizard. |
| Accessible focus management | Keyboard users lose their place in dialogs. | Trap focus, move it on open, and restore it on close. | Modals, drawers, and menus. | Removing focus outlines without a replacement. |
| Responsive reflow | Layouts break at small widths. | Reflow into a single column and preserve hierarchy. | All web surfaces. | Horizontal scrolling and clipped content. |
| Content grouping | Dense pages overwhelm. | Group related items with spacing and headings. | Settings, dashboards, and forms. | Boxing everything in cards. |
| Direct labeling | Legends force cross-referencing. | Label data directly where possible. | Charts, diagrams, and maps. | Cluttering the visual with too many labels. |
| Search-based navigation | Large catalogs cannot be browsed efficiently. | Provide search, autocomplete, and recent items. | E-commerce, documentation, and admin tools. | Poor relevance and no zero-result recovery. |
| Status page communication | Outages generate support load. | Publish live status and updates independently. | All online services. | Hosting the status page on the failed infrastructure. |
| Blameless postmortem | Incidents repeat without learning. | Document timeline, contributing factors, and actions without blame. | Reliability and security incidents. | Vague actions without owners. |
| Feature flag rollout | A risky release can break all users. | Enable for a small percentage, monitor, and expand. | New features and migrations. | Flags left on permanently. |
| Canary release | A bad deploy reaches everyone at once. | Route a small share of traffic to the new version and compare. | Backend services and APIs. | Insufficient monitoring to detect a bad canary. |
| Blue-green deployment | Rollback requires a rebuild. | Run two environments and switch traffic between them. | Critical services and migrations. | Data schema incompatibility between versions. |
| Read replica scaling | Read load overwhelms the primary. | Route reads to replicas and writes to the primary. | Read-heavy applications. | Replica lag causing stale reads. |
| Outbox pattern | Dual writes to a database and a queue can diverge. | Write the event and the business data in one transaction, then publish. | Event-driven integrations. | Consumers that cannot handle duplicates. |
| Idempotency key | Retries duplicate side effects. | Send a unique key and store the response for replays. | Payments, orders, and mutations. | Keys that expire before retries. |
| Dead-letter handling | Failed jobs disappear or loop. | Cap retries and route failures to an inspectable queue. | Queues and background jobs. | No replay tooling. |
| Circuit breaker | A failing dependency exhausts capacity. | Trip the breaker, fail fast, and probe recovery. | External APIs and services. | Hiding outages without alerting. |
| Graceful degradation | A non-critical failure blanks the page. | Serve cached or default content and hide the affected feature. | Recommendations, search, and analytics. | Silent failures with no monitoring. |
| Health check separation | Liveness depends on a slow database. | Keep liveness cheap and readiness dependency-aware. | Container orchestration. | Restarting healthy instances unnecessarily. |
| Observability baseline | Teams cannot debug production. | Collect logs, metrics, and traces with a shared request ID. | All services. | Sensitive data leaking into telemetry. |
| Threat modeling | Security is reactive. | Model assets, actors, and threats before building. | New features and architecture changes. | Treating it as a one-time exercise. |
| Least privilege | Compromised credentials cause maximum damage. | Scope every service and key to the minimum permission. | Cloud, databases, and APIs. | Over-permissive service accounts. |
| Secrets management | Credentials leak through code or logs. | Use a secret manager and rotate credentials. | All environments. | Secrets in client bundles or Git history. |
| Data retention policy | Data accumulates indefinitely. | Define retention per category and automate deletion. | Analytics, logs, and user data. | Deleting records needed for legal or audit reasons. |
| Incident command | Incidents lack coordination. | Assign an incident commander and clear roles. | Outages and security incidents. | Too many people making changes at once. |

### C.1 Progressive disclosure

<a id="c-1-progressive-disclosure"></a>

**Problem.** Complexity overwhelms users who only need the core task.

**Solution.** Show essential controls first and reveal advanced options on demand.

| Aspect | Detail |
| --- | --- |
| When to use | Settings, filters, configuration, and admin tools. |
| Main risk | Hiding options users cannot find later. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.2 Optimistic update

<a id="c-2-optimistic-update"></a>

**Problem.** Network latency makes a simple toggle feel broken.

**Solution.** Apply the change immediately, reconcile with the server, and roll back on failure.

| Aspect | Detail |
| --- | --- |
| When to use | Reversible, low-risk actions such as likes and checkboxes. |
| Main risk | Using it for irreversible or high-value actions. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.3 Skeleton loading

<a id="c-3-skeleton-loading"></a>

**Problem.** A blank screen during loading feels like a failure.

**Solution.** Render placeholders shaped like the incoming content with a subtle shimmer.

| Aspect | Detail |
| --- | --- |
| When to use | Lists, cards, and detail pages with known layout. |
| Main risk | Mismatched dimensions that cause layout shift. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.4 Inline validation

<a id="c-4-inline-validation"></a>

**Problem.** Errors discovered at submit are hard to fix.

**Solution.** Validate on blur or submit and show a specific message beside the field.

| Aspect | Detail |
| --- | --- |
| When to use | Forms, signup, checkout, and settings. |
| Main risk | Validating on every keystroke and punishing early typing. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.5 Empty-state guidance

<a id="c-5-empty-state-guidance"></a>

**Problem.** An empty screen leaves users unsure what to do.

**Solution.** Explain what is missing, why it matters, and provide one primary action.

| Aspect | Detail |
| --- | --- |
| When to use | First-run screens, filtered lists, and new accounts. |
| Main risk | Treating a filter zero-result as an empty account. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.6 No-results recovery

<a id="c-6-no-results-recovery"></a>

**Problem.** A failed search dead-ends the user.

**Solution.** Show the query, suggest alternatives, and offer a one-tap reset.

| Aspect | Detail |
| --- | --- |
| When to use | Search, filters, and catalog browsing. |
| Main risk | Hiding the active filters that caused the zero result. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.7 Sticky actions

<a id="c-7-sticky-actions"></a>

**Problem.** The primary action scrolls out of reach.

**Solution.** Keep the primary action visible in a fixed area.

| Aspect | Detail |
| --- | --- |
| When to use | Long forms, checkout, and detail pages. |
| Main risk | Covering content or creating overlap on small screens. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.8 Saved views

<a id="c-8-saved-views"></a>

**Problem.** Returning users repeat the same filters.

**Solution.** Let users save and share filter combinations.

| Aspect | Detail |
| --- | --- |
| When to use | Dashboards, tables, and analytics. |
| Main risk | Confusing personal and team-wide views. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.9 Bulk actions

<a id="c-9-bulk-actions"></a>

**Problem.** Selecting items one by one is slow.

**Solution.** Provide checkboxes and a contextual toolbar.

| Aspect | Detail |
| --- | --- |
| When to use | Tables, media libraries, and admin lists. |
| Main risk | Irreversible bulk actions without confirmation. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.10 Undo window

<a id="c-10-undo-window"></a>

**Problem.** Accidental deletions are costly.

**Solution.** Delay the destructive commit and offer undo for a few seconds.

| Aspect | Detail |
| --- | --- |
| When to use | Reversible deletions and moves. |
| Main risk | Using undo for actions that cannot actually be reversed. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.11 Optimistic search

<a id="c-11-optimistic-search"></a>

**Problem.** Search results lag behind typing.

**Solution.** Debounce input and show results as they arrive with a loading indicator.

| Aspect | Detail |
| --- | --- |
| When to use | Search, autocomplete, and filtering. |
| Main risk | Stale responses overwriting newer queries. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.12 Breadcrumb navigation

<a id="c-12-breadcrumb-navigation"></a>

**Problem.** Users lose their place in a deep hierarchy.

**Solution.** Show the path from the root and allow jumping to ancestors.

| Aspect | Detail |
| --- | --- |
| When to use | Documentation, admin tools, and file systems. |
| Main risk | Long breadcrumbs that overflow on mobile. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.13 Master-detail layout

<a id="c-13-master-detail-layout"></a>

**Problem.** Users need context while editing a record.

**Solution.** Show a list on the left and details on the right.

| Aspect | Detail |
| --- | --- |
| When to use | Email, admin consoles, and file managers. |
| Main risk | Collapsing poorly on small screens. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.14 Step wizard

<a id="c-14-step-wizard"></a>

**Problem.** A long form overwhelms and loses progress.

**Solution.** Split into numbered steps with visible progress and per-step save.

| Aspect | Detail |
| --- | --- |
| When to use | Onboarding, applications, and checkout. |
| Main risk | Hiding total steps or resetting data on back navigation. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.15 Inline editing

<a id="c-15-inline-editing"></a>

**Problem.** Opening a separate edit page breaks flow.

**Solution.** Allow editing in place with clear save and cancel states.

| Aspect | Detail |
| --- | --- |
| When to use | Tables, profiles, and settings. |
| Main risk | Unclear save state or accidental data loss. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.16 Confirmation before destructive action

<a id="c-16-confirmation-before-destructive-action"></a>

**Problem.** Irreversible actions are easy to trigger.

**Solution.** Show a dialog naming the subject and consequences.

| Aspect | Detail |
| --- | --- |
| When to use | Delete, revoke, transfer, and cancel. |
| Main risk | Using confirmation for routine, reversible actions. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.17 Permission primer

<a id="c-17-permission-primer"></a>

**Problem.** OS permission prompts are denied without context.

**Solution.** Explain the benefit before triggering the system prompt.

| Aspect | Detail |
| --- | --- |
| When to use | Camera, location, notifications, and microphone. |
| Main risk | Requesting permissions at first launch without context. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.18 Deferred deep link

<a id="c-18-deferred-deep-link"></a>

**Problem.** Login interrupts the user's intended destination.

**Solution.** Store the destination before authentication and restore it afterward.

| Aspect | Detail |
| --- | --- |
| When to use | Shared links, email links, and mobile deep links. |
| Main risk | Open redirects and lost destinations after onboarding. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.19 Stale-data indicator

<a id="c-19-stale-data-indicator"></a>

**Problem.** Users assume cached data is current.

**Solution.** Show a timestamp and a refresh action.

| Aspect | Detail |
| --- | --- |
| When to use | Dashboards, analytics, and financial data. |
| Main risk | Hiding the timestamp in secondary settings. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.20 Sync status

<a id="c-20-sync-status"></a>

**Problem.** Users do not know whether their work is saved.

**Solution.** Show a persistent local-versus-cloud sync state.

| Aspect | Detail |
| --- | --- |
| When to use | Notes, documents, and collaborative tools. |
| Main risk | Claiming saved before the server confirms. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.21 Conflict resolution

<a id="c-21-conflict-resolution"></a>

**Problem.** Simultaneous edits silently overwrite work.

**Solution.** Detect version conflicts and offer merge, overwrite, or save-as-copy.

| Aspect | Detail |
| --- | --- |
| When to use | Collaborative documents and records. |
| Main risk | Last-write-wins without notification. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.22 Background job with notification

<a id="c-22-background-job-with-notification"></a>

**Problem.** Long tasks block the user.

**Solution.** Enqueue the job, allow navigation, and notify on completion.

| Aspect | Detail |
| --- | --- |
| When to use | Exports, reports, and media processing. |
| Main risk | Cancelling the job when the user navigates away. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.23 Queue with honest position

<a id="c-23-queue-with-honest-position"></a>

**Problem.** Traffic spikes create uncertainty.

**Solution.** Show real position and an estimated wait.

| Aspect | Detail |
| --- | --- |
| When to use | Ticket sales, AI generation, and support queues. |
| Main risk | Fake progress and positions that move backward. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.24 Rate-limit countdown

<a id="c-24-rate-limit-countdown"></a>

**Problem.** Users click repeatedly without knowing why.

**Solution.** Explain the limit and show a live countdown with auto-unlock.

| Aspect | Detail |
| --- | --- |
| When to use | Login, OTP, and API limits. |
| Main risk | Permanent lockouts without a recovery path. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.25 Partial-success reporting

<a id="c-25-partial-success-reporting"></a>

**Problem.** Batch failures are reported as total failures.

**Solution.** Separate successes from failures and retry only the failed subset.

| Aspect | Detail |
| --- | --- |
| When to use | Uploads, imports, and bulk operations. |
| Main risk | Forcing users to repeat successful work. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.26 Session-expiry preservation

<a id="c-26-session-expiry-preservation"></a>

**Problem.** Re-authentication loses unsaved work.

**Solution.** Persist drafts before prompting and restore them after login.

| Aspect | Detail |
| --- | --- |
| When to use | Long forms, editors, and applications. |
| Main risk | Redirecting to the home page and clearing state. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.27 Unsaved-changes guard

<a id="c-27-unsaved-changes-guard"></a>

**Problem.** Navigating away silently discards work.

**Solution.** Warn before leaving and offer save, discard, or stay.

| Aspect | Detail |
| --- | --- |
| When to use | Editors, forms, and configuration. |
| Main risk | Warning for read-only views. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.28 Read-only fallback

<a id="c-28-read-only-fallback"></a>

**Problem.** A subscription lapse should not destroy access.

**Solution.** Preserve read and export access while disabling mutations.

| Aspect | Detail |
| --- | --- |
| When to use | Billing, storage, and team workspaces. |
| Main risk | Blocking export and holding data hostage. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.29 Quota warning

<a id="c-29-quota-warning"></a>

**Problem.** Users hit limits unexpectedly.

**Solution.** Warn at 80% and explain the limit and reset date.

| Aspect | Detail |
| --- | --- |
| When to use | API plans, storage, and AI credits. |
| Main risk | Hard blocks without explanation. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.30 Deprecation timeline

<a id="c-30-deprecation-timeline"></a>

**Problem.** Removing an API breaks customers.

**Solution.** Publish a sunset date and a migration path.

| Aspect | Detail |
| --- | --- |
| When to use | APIs, features, and plans. |
| Main risk | Removing functionality without notice. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.31 Streaming output

<a id="c-31-streaming-output"></a>

**Problem.** Waiting for a full AI response feels broken.

**Solution.** Stream tokens and provide a stop control.

| Aspect | Detail |
| --- | --- |
| When to use | AI assistants, transcription, and reporting. |
| Main risk | Flooding screen readers with updates. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.32 Infinite scroll with end marker

<a id="c-32-infinite-scroll-with-end-marker"></a>

**Problem.** Users cannot tell when content ends.

**Solution.** Show an explicit end state and a back-to-top action.

| Aspect | Detail |
| --- | --- |
| When to use | Feeds, catalogs, and search results. |
| Main risk | Endless loading with no end state. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.33 Idle timeout warning

<a id="c-33-idle-timeout-warning"></a>

**Problem.** A session expires mid-task.

**Solution.** Warn before expiry and allow extension.

| Aspect | Detail |
| --- | --- |
| When to use | Banking, healthcare, and internal tools. |
| Main risk | Expiring without warning while the user is typing. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.34 Storage management

<a id="c-34-storage-management"></a>

**Problem.** A full quota blocks uploads without guidance.

**Solution.** Show usage, largest consumers, and cleanup or upgrade paths.

| Aspect | Detail |
| --- | --- |
| When to use | Cloud storage and media libraries. |
| Main risk | Silently deleting data to free space. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.35 Pull-to-refresh

<a id="c-35-pull-to-refresh"></a>

**Problem.** Refreshing loses scroll position.

**Solution.** Refresh in place and preserve context.

| Aspect | Detail |
| --- | --- |
| When to use | Mobile feeds and lists. |
| Main risk | Replacing content with a full-screen loader. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.36 Empty-first-run checklist

<a id="c-36-empty-first-run-checklist"></a>

**Problem.** New users do not know where to start.

**Solution.** Provide a short checklist with one prominent next step.

| Aspect | Detail |
| --- | --- |
| When to use | SaaS onboarding and workspace setup. |
| Main risk | Long tours that delay the first task. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.37 Launchpad completion

<a id="c-37-launchpad-completion"></a>

**Problem.** Finishing setup leaves users asking what next.

**Solution.** Summarize achievements and provide a primary entry into the product.

| Aspect | Detail |
| --- | --- |
| When to use | Onboarding and account setup. |
| Main risk | Trapping users in a completed wizard. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.38 Accessible focus management

<a id="c-38-accessible-focus-management"></a>

**Problem.** Keyboard users lose their place in dialogs.

**Solution.** Trap focus, move it on open, and restore it on close.

| Aspect | Detail |
| --- | --- |
| When to use | Modals, drawers, and menus. |
| Main risk | Removing focus outlines without a replacement. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.39 Responsive reflow

<a id="c-39-responsive-reflow"></a>

**Problem.** Layouts break at small widths.

**Solution.** Reflow into a single column and preserve hierarchy.

| Aspect | Detail |
| --- | --- |
| When to use | All web surfaces. |
| Main risk | Horizontal scrolling and clipped content. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.40 Content grouping

<a id="c-40-content-grouping"></a>

**Problem.** Dense pages overwhelm.

**Solution.** Group related items with spacing and headings.

| Aspect | Detail |
| --- | --- |
| When to use | Settings, dashboards, and forms. |
| Main risk | Boxing everything in cards. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.41 Direct labeling

<a id="c-41-direct-labeling"></a>

**Problem.** Legends force cross-referencing.

**Solution.** Label data directly where possible.

| Aspect | Detail |
| --- | --- |
| When to use | Charts, diagrams, and maps. |
| Main risk | Cluttering the visual with too many labels. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.42 Search-based navigation

<a id="c-42-search-based-navigation"></a>

**Problem.** Large catalogs cannot be browsed efficiently.

**Solution.** Provide search, autocomplete, and recent items.

| Aspect | Detail |
| --- | --- |
| When to use | E-commerce, documentation, and admin tools. |
| Main risk | Poor relevance and no zero-result recovery. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.43 Status page communication

<a id="c-43-status-page-communication"></a>

**Problem.** Outages generate support load.

**Solution.** Publish live status and updates independently.

| Aspect | Detail |
| --- | --- |
| When to use | All online services. |
| Main risk | Hosting the status page on the failed infrastructure. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.44 Blameless postmortem

<a id="c-44-blameless-postmortem"></a>

**Problem.** Incidents repeat without learning.

**Solution.** Document timeline, contributing factors, and actions without blame.

| Aspect | Detail |
| --- | --- |
| When to use | Reliability and security incidents. |
| Main risk | Vague actions without owners. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.45 Feature flag rollout

<a id="c-45-feature-flag-rollout"></a>

**Problem.** A risky release can break all users.

**Solution.** Enable for a small percentage, monitor, and expand.

| Aspect | Detail |
| --- | --- |
| When to use | New features and migrations. |
| Main risk | Flags left on permanently. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.46 Canary release

<a id="c-46-canary-release"></a>

**Problem.** A bad deploy reaches everyone at once.

**Solution.** Route a small share of traffic to the new version and compare.

| Aspect | Detail |
| --- | --- |
| When to use | Backend services and APIs. |
| Main risk | Insufficient monitoring to detect a bad canary. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.47 Blue-green deployment

<a id="c-47-blue-green-deployment"></a>

**Problem.** Rollback requires a rebuild.

**Solution.** Run two environments and switch traffic between them.

| Aspect | Detail |
| --- | --- |
| When to use | Critical services and migrations. |
| Main risk | Data schema incompatibility between versions. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.48 Read replica scaling

<a id="c-48-read-replica-scaling"></a>

**Problem.** Read load overwhelms the primary.

**Solution.** Route reads to replicas and writes to the primary.

| Aspect | Detail |
| --- | --- |
| When to use | Read-heavy applications. |
| Main risk | Replica lag causing stale reads. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.49 Outbox pattern

<a id="c-49-outbox-pattern"></a>

**Problem.** Dual writes to a database and a queue can diverge.

**Solution.** Write the event and the business data in one transaction, then publish.

| Aspect | Detail |
| --- | --- |
| When to use | Event-driven integrations. |
| Main risk | Consumers that cannot handle duplicates. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.50 Idempotency key

<a id="c-50-idempotency-key"></a>

**Problem.** Retries duplicate side effects.

**Solution.** Send a unique key and store the response for replays.

| Aspect | Detail |
| --- | --- |
| When to use | Payments, orders, and mutations. |
| Main risk | Keys that expire before retries. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.51 Dead-letter handling

<a id="c-51-dead-letter-handling"></a>

**Problem.** Failed jobs disappear or loop.

**Solution.** Cap retries and route failures to an inspectable queue.

| Aspect | Detail |
| --- | --- |
| When to use | Queues and background jobs. |
| Main risk | No replay tooling. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.52 Circuit breaker

<a id="c-52-circuit-breaker"></a>

**Problem.** A failing dependency exhausts capacity.

**Solution.** Trip the breaker, fail fast, and probe recovery.

| Aspect | Detail |
| --- | --- |
| When to use | External APIs and services. |
| Main risk | Hiding outages without alerting. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.53 Graceful degradation

<a id="c-53-graceful-degradation"></a>

**Problem.** A non-critical failure blanks the page.

**Solution.** Serve cached or default content and hide the affected feature.

| Aspect | Detail |
| --- | --- |
| When to use | Recommendations, search, and analytics. |
| Main risk | Silent failures with no monitoring. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.54 Health check separation

<a id="c-54-health-check-separation"></a>

**Problem.** Liveness depends on a slow database.

**Solution.** Keep liveness cheap and readiness dependency-aware.

| Aspect | Detail |
| --- | --- |
| When to use | Container orchestration. |
| Main risk | Restarting healthy instances unnecessarily. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.55 Observability baseline

<a id="c-55-observability-baseline"></a>

**Problem.** Teams cannot debug production.

**Solution.** Collect logs, metrics, and traces with a shared request ID.

| Aspect | Detail |
| --- | --- |
| When to use | All services. |
| Main risk | Sensitive data leaking into telemetry. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.56 Threat modeling

<a id="c-56-threat-modeling"></a>

**Problem.** Security is reactive.

**Solution.** Model assets, actors, and threats before building.

| Aspect | Detail |
| --- | --- |
| When to use | New features and architecture changes. |
| Main risk | Treating it as a one-time exercise. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.57 Least privilege

<a id="c-57-least-privilege"></a>

**Problem.** Compromised credentials cause maximum damage.

**Solution.** Scope every service and key to the minimum permission.

| Aspect | Detail |
| --- | --- |
| When to use | Cloud, databases, and APIs. |
| Main risk | Over-permissive service accounts. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.58 Secrets management

<a id="c-58-secrets-management"></a>

**Problem.** Credentials leak through code or logs.

**Solution.** Use a secret manager and rotate credentials.

| Aspect | Detail |
| --- | --- |
| When to use | All environments. |
| Main risk | Secrets in client bundles or Git history. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.59 Data retention policy

<a id="c-59-data-retention-policy"></a>

**Problem.** Data accumulates indefinitely.

**Solution.** Define retention per category and automate deletion.

| Aspect | Detail |
| --- | --- |
| When to use | Analytics, logs, and user data. |
| Main risk | Deleting records needed for legal or audit reasons. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |

### C.60 Incident command

<a id="c-60-incident-command"></a>

**Problem.** Incidents lack coordination.

**Solution.** Assign an incident commander and clear roles.

| Aspect | Detail |
| --- | --- |
| When to use | Outages and security incidents. |
| Main risk | Too many people making changes at once. |
| Review question | Does this pattern reduce effort without removing necessary control, and does it work in every state? |
