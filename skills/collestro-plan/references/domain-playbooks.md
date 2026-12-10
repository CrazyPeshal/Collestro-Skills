# Volume 6 - Domain playbooks

<a id="volume-6-domain-playbooks"></a>

This volume applies the laws, states, and controls to thirteen product categories. Each playbook identifies the audience, the primary job, the core screens, the priorities, the anti-patterns, the relevant states, laws, and controls, the metrics, and the governing design principle.

The playbooks are not templates to copy. They are starting points for a conversation about what matters in a category. A category's conventions are part of the user's mental model, but the specific product must differentiate where it creates value.

## DOM-01 - E-commerce

<a id="dom-01"></a>

| Field | Value |
| --- | --- |
| ID | DOM-01 |
| Audience | Shoppers on desktop and mobile with varying intent and trust |
| Order | 1 of 13 |

> **Primary job**
>
> Find the right product, understand the total cost, and complete a purchase without doubt.

### DOM-01.1 Core screens

<a id="dom-01-1-core-screens"></a>

- Product listing
- Product detail
- Cart
- Checkout
- Order confirmation
- Order tracking

### DOM-01.2 Priorities

<a id="dom-01-2-priorities"></a>

- Visible price, availability, and delivery estimate on the listing and detail page.
- Simple variant selection with clear unavailable states.
- Large, reachable primary purchase action.
- Manageable filters with progressive disclosure.
- Strong confirmation with a reference and next step.

### DOM-01.3 Avoid

<a id="dom-01-3-avoid"></a>

- Competing calls to action on the product page.
- Hidden costs revealed late in checkout.
- Tiny remove-item controls next to checkout.
- Confusing shipping and payment steps.

### DOM-01.4 State coverage

<a id="dom-01-4-state-coverage"></a>

| ID | Type | State |
| --- | --- | --- |
| STATE-01 | UI state | Empty State |
| STATE-04 | UI state | Progress State |
| STATE-07 | UI state | Success State |
| STATE-08 | UI state | No Results State |
| STATE-18 | UI state | Timeout State |
| STATE-38 | UI state | Quota / Credit Exhausted |

### DOM-01.5 Relevant laws

<a id="dom-01-5-relevant-laws"></a>

| ID | Type | Law |
| --- | --- | --- |
| LAW-01 | Law | Jakob's Law |
| LAW-02 | Law | Fitts's Law |
| LAW-03 | Law | Hick's Law |
| LAW-06 | Law | Peak-End Rule |
| LAW-31 | Law | Anchoring and Adjustment |
| LAW-33 | Law | Social Proof |

### DOM-01.6 Production controls

<a id="dom-01-6-production-controls"></a>

| ID | Type | Control |
| --- | --- | --- |
| PR-009 | Production control | Race Conditions |
| PR-022 | Production control | Idempotency |
| PR-077 | Production control | Stripe Webhooks |
| PR-078 | Production control | Failed Payments |
| PR-081 | Production control | Sales Tax and VAT |

### DOM-01.7 Metrics

<a id="dom-01-7-metrics"></a>

- Cart-to-checkout conversion
- Checkout abandonment by step
- Payment failure rate
- Order accuracy
- Return rate

### DOM-01.8 Design principle

<a id="dom-01-8-design-principle"></a>

> **Principle**
>
> Reduce uncertainty at every step: the product, the price, the delivery date, and the confirmation.

### DOM-01.9 Review checklist

<a id="dom-01-9-review-checklist"></a>

- [ ] The primary job is achievable without reading documentation.
- [ ] The three highest-traffic states are designed and tested.
- [ ] The primary action is visually dominant on every screen.
- [ ] Errors name the problem and offer a recovery path.
- [ ] The flow is usable on the smallest supported screen and the slowest supported network.
- [ ] Accessibility has been tested with keyboard and screen reader.
- [ ] Metrics exist for the primary job and its main failure modes.

## DOM-02 - Banking and fintech

<a id="dom-02"></a>

| Field | Value |
| --- | --- |
| ID | DOM-02 |
| Audience | Consumers and businesses managing money, often anxious about error and fraud |
| Order | 2 of 13 |

> **Primary job**
>
> Move money, check balances, and understand transactions with certainty and control.

### DOM-02.1 Core screens

<a id="dom-02-1-core-screens"></a>

- Accounts overview
- Transaction history
- Transfer flow
- Bill pay
- Card controls
- Dispute flow

### DOM-02.2 Priorities

<a id="dom-02-2-priorities"></a>

- Clear balance and transaction history with recognizable merchants.
- Simple money-transfer flow with explicit confirmation.
- Clear security feedback and device trust.
- Large controls for critical actions.
- Clear recovery from failed or pending transactions.

### DOM-02.3 Avoid

<a id="dom-02-3-avoid"></a>

- Ambiguous money movement or unclear recipient.
- Hidden fees or exchange-rate surprises.
- Confusing confirmation with a single vague button.
- Small destructive actions near primary actions.

### DOM-02.4 State coverage

<a id="dom-02-4-state-coverage"></a>

| ID | Type | State |
| --- | --- | --- |
| STATE-05 | UI state | Error State |
| STATE-10 | UI state | Warning State |
| STATE-17 | UI state | Confirmation State |
| STATE-18 | UI state | Timeout State |
| STATE-29 | UI state | Too Many Requests |
| STATE-31 | UI state | Old Data State |

### DOM-02.5 Relevant laws

<a id="dom-02-5-relevant-laws"></a>

| ID | Type | Law |
| --- | --- | --- |
| LAW-02 | Law | Fitts's Law |
| LAW-09 | Law | Tesler's Law |
| LAW-16 | Law | Selective Attention |
| LAW-32 | Law | Loss Aversion |
| LAW-06 | Law | Peak-End Rule |

### DOM-02.6 Production controls

<a id="dom-02-6-production-controls"></a>

| ID | Type | Control |
| --- | --- | --- |
| PR-008 | Production control | Transactions |
| PR-009 | Production control | Race Conditions |
| PR-010 | Production control | Row Locking |
| PR-022 | Production control | Idempotency |
| PR-077 | Production control | Stripe Webhooks |
| PR-103 | Production control | Disaster Recovery Drills |

### DOM-02.7 Metrics

<a id="dom-02-7-metrics"></a>

- Transfer completion
- Failed payment rate
- Fraud loss rate
- Support contacts per transfer
- Dispute resolution time

### DOM-02.8 Design principle

<a id="dom-02-8-design-principle"></a>

> **Principle**
>
> Certainty before speed: users will accept an extra confirmation step if it protects their money.

### DOM-02.9 Review checklist

<a id="dom-02-9-review-checklist"></a>

- [ ] The primary job is achievable without reading documentation.
- [ ] The three highest-traffic states are designed and tested.
- [ ] The primary action is visually dominant on every screen.
- [ ] Errors name the problem and offer a recovery path.
- [ ] The flow is usable on the smallest supported screen and the slowest supported network.
- [ ] Accessibility has been tested with keyboard and screen reader.
- [ ] Metrics exist for the primary job and its main failure modes.

## DOM-03 - SaaS dashboards

<a id="dom-03"></a>

| Field | Value |
| --- | --- |
| ID | DOM-03 |
| Audience | Professionals completing recurring work with mixed expertise |
| Order | 3 of 13 |

> **Primary job**
>
> Complete the core job quickly, find information, and understand what needs attention.

### DOM-03.1 Core screens

<a id="dom-03-1-core-screens"></a>

- Dashboard
- List or table view
- Detail record
- Settings
- Notifications
- Reports

### DOM-03.2 Priorities

<a id="dom-03-2-priorities"></a>

- Clear primary workflow and a visible next action.
- Search, filters, and saved views for returning users.
- Tables with sensible density and clear row actions.
- Progressive disclosure for advanced configuration.
- Consistent settings organized by user goal.

### DOM-03.3 Avoid

<a id="dom-03-3-avoid"></a>

- Feature overload on the first screen.
- Dense unstructured dashboards with every metric visible.
- Hidden essential actions in overflow menus.
- Confusing permissions and admin boundaries.

### DOM-03.4 State coverage

<a id="dom-03-4-state-coverage"></a>

| ID | Type | State |
| --- | --- | --- |
| STATE-01 | UI state | Empty State |
| STATE-02 | UI state | Loading State |
| STATE-15 | UI state | Partial Success |
| STATE-19 | UI state | Conflict State |
| STATE-21 | UI state | Background Processing |
| STATE-31 | UI state | Old Data State |

### DOM-03.5 Relevant laws

<a id="dom-03-5-relevant-laws"></a>

| ID | Type | Law |
| --- | --- | --- |
| LAW-03 | Law | Hick's Law |
| LAW-04 | Law | Miller's Law |
| LAW-14 | Law | Pareto Principle |
| LAW-15 | Law | Paradox of the Active User |
| LAW-17 | Law | Cognitive Load Theory |
| LAW-34 | Law | Goodhart's Law |

### DOM-03.6 Production controls

<a id="dom-03-6-production-controls"></a>

| ID | Type | Control |
| --- | --- | --- |
| PR-014 | Production control | Pagination |
| PR-023 | Production control | Queues |
| PR-043 | Production control | Feature Flags |
| PR-062 | Production control | Least Privilege |
| PR-083 | Production control | Usage Limits |

### DOM-03.7 Metrics

<a id="dom-03-7-metrics"></a>

- Activation rate
- Weekly active usage
- Task completion on core jobs
- Time to first value
- Feature adoption

### DOM-03.8 Design principle

<a id="dom-03-8-design-principle"></a>

> **Principle**
>
> Design for the recurring job, not the demo: the dashboard should make the next action obvious on day thirty.

### DOM-03.9 Review checklist

<a id="dom-03-9-review-checklist"></a>

- [ ] The primary job is achievable without reading documentation.
- [ ] The three highest-traffic states are designed and tested.
- [ ] The primary action is visually dominant on every screen.
- [ ] Errors name the problem and offer a recovery path.
- [ ] The flow is usable on the smallest supported screen and the slowest supported network.
- [ ] Accessibility has been tested with keyboard and screen reader.
- [ ] Metrics exist for the primary job and its main failure modes.

## DOM-04 - Social media apps

<a id="dom-04"></a>

| Field | Value |
| --- | --- |
| ID | DOM-04 |
| Audience | People seeking connection, entertainment, and expression |
| Order | 4 of 13 |

> **Primary job**
>
> Discover content, react, share, and maintain a presence with minimal effort.

### DOM-04.1 Core screens

<a id="dom-04-1-core-screens"></a>

- Feed
- Composer
- Post detail
- Profile
- Notifications
- Search

### DOM-04.2 Priorities

<a id="dom-04-2-priorities"></a>

- Clear feed with predictable refresh behavior.
- Easy reactions, comments, and sharing.
- Simple content creation with drafts.
- Clear profile access and account switching.
- Focused navigation with limited destinations.

### DOM-04.3 Avoid

<a id="dom-04-3-avoid"></a>

- Too many competing actions per post.
- Confusing navigation or hidden composer.
- Excessive notifications that train users to ignore them.
- Dark patterns that manipulate posting or sharing.

### DOM-04.4 State coverage

<a id="dom-04-4-state-coverage"></a>

| ID | Type | State |
| --- | --- | --- |
| STATE-02 | UI state | Loading State |
| STATE-27 | UI state | Instant Update & Undo (Optimistic UI) |
| STATE-28 | UI state | Undo State |
| STATE-41 | UI state | Streaming Partial Output |
| STATE-42 | UI state | Infinite Scroll End |
| STATE-45 | UI state | Background Refresh (Pull-to-Refresh) |

### DOM-04.5 Relevant laws

<a id="dom-04-5-relevant-laws"></a>

| ID | Type | Law |
| --- | --- | --- |
| LAW-06 | Law | Peak-End Rule |
| LAW-08 | Law | Von Restorff Effect |
| LAW-11 | Law | Goal-Gradient Effect |
| LAW-18 | Law | Flow |
| LAW-33 | Law | Social Proof |
| LAW-34 | Law | Goodhart's Law |

### DOM-04.6 Production controls

<a id="dom-04-6-production-controls"></a>

| ID | Type | Control |
| --- | --- | --- |
| PR-014 | Production control | Pagination |
| PR-029 | Production control | Debouncing |
| PR-060 | Production control | Upload Limits |
| PR-087 | Production control | Cookie Consent |
| PR-088 | Production control | Analytics |

### DOM-04.7 Metrics

<a id="dom-04-7-metrics"></a>

- Daily active users
- Session length and return rate
- Content creation rate
- Retention by cohort
- Notification opt-out rate

### DOM-04.8 Design principle

<a id="dom-04-8-design-principle"></a>

> **Principle**
>
> Respect attention: engagement that harms users eventually harms the product.

### DOM-04.9 Review checklist

<a id="dom-04-9-review-checklist"></a>

- [ ] The primary job is achievable without reading documentation.
- [ ] The three highest-traffic states are designed and tested.
- [ ] The primary action is visually dominant on every screen.
- [ ] Errors name the problem and offer a recovery path.
- [ ] The flow is usable on the smallest supported screen and the slowest supported network.
- [ ] Accessibility has been tested with keyboard and screen reader.
- [ ] Metrics exist for the primary job and its main failure modes.

## DOM-05 - Travel and booking

<a id="dom-05"></a>

| Field | Value |
| --- | --- |
| ID | DOM-05 |
| Audience | Travelers comparing complex options under time and price pressure |
| Order | 5 of 13 |

> **Primary job**
>
> Find a suitable option, understand the total cost and constraints, and book with confidence.

### DOM-05.1 Core screens

<a id="dom-05-1-core-screens"></a>

- Search
- Results
- Option detail
- Passenger details
- Payment
- Confirmation

### DOM-05.2 Priorities

<a id="dom-05-2-priorities"></a>

- Staged decision-making with clear progress.
- Relevant filters first and advanced filters disclosed.
- Clear price display with taxes and fees.
- Easy date and traveler selection.
- Strong confirmation with itinerary and reference.

### DOM-05.3 Avoid

<a id="dom-05-3-avoid"></a>

- Showing every filter at once.
- Confusing price display that hides fees.
- Difficult date selection or calendar navigation.
- Hidden cancellation and change policies.

### DOM-05.4 State coverage

<a id="dom-05-4-state-coverage"></a>

| ID | Type | State |
| --- | --- | --- |
| STATE-04 | UI state | Progress State |
| STATE-08 | UI state | No Results State |
| STATE-13 | UI state | Session Expired |
| STATE-18 | UI state | Timeout State |
| STATE-33 | UI state | Multi-Step Form |
| STATE-30 | UI state | Waiting in Queue |

### DOM-05.5 Relevant laws

<a id="dom-05-5-relevant-laws"></a>

| ID | Type | Law |
| --- | --- | --- |
| LAW-01 | Law | Jakob's Law |
| LAW-03 | Law | Hick's Law |
| LAW-11 | Law | Goal-Gradient Effect |
| LAW-31 | Law | Anchoring and Adjustment |
| LAW-06 | Law | Peak-End Rule |

### DOM-05.6 Production controls

<a id="dom-05-6-production-controls"></a>

| ID | Type | Control |
| --- | --- | --- |
| PR-020 | Production control | Timeouts |
| PR-022 | Production control | Idempotency |
| PR-077 | Production control | Stripe Webhooks |
| PR-080 | Production control | Proration |
| PR-081 | Production control | Sales Tax and VAT |

### DOM-05.7 Metrics

<a id="dom-05-7-metrics"></a>

- Search-to-booking conversion
- Booking abandonment by step
- Support contacts about pricing
- Change and cancellation rate
- Repeat booking rate

### DOM-05.8 Design principle

<a id="dom-05-8-design-principle"></a>

> **Principle**
>
> The total price and the policy must be visible before the user commits contact or payment details.

### DOM-05.9 Review checklist

<a id="dom-05-9-review-checklist"></a>

- [ ] The primary job is achievable without reading documentation.
- [ ] The three highest-traffic states are designed and tested.
- [ ] The primary action is visually dominant on every screen.
- [ ] Errors name the problem and offer a recovery path.
- [ ] The flow is usable on the smallest supported screen and the slowest supported network.
- [ ] Accessibility has been tested with keyboard and screen reader.
- [ ] Metrics exist for the primary job and its main failure modes.

## DOM-06 - Healthcare apps

<a id="dom-06"></a>

| Field | Value |
| --- | --- |
| ID | DOM-06 |
| Audience | Patients and caregivers managing appointments, medication, and results |
| Order | 6 of 13 |

> **Primary job**
>
> Book care, follow treatment, and understand results without confusion or alarm.

### DOM-06.1 Core screens

<a id="dom-06-1-core-screens"></a>

- Appointment booking
- Medication list
- Results
- Messaging
- Records
- Emergency information

### DOM-06.2 Priorities

<a id="dom-06-2-priorities"></a>

- Plain labels with no unexplained medical jargon.
- Clear appointment status and preparation instructions.
- Simple prescription refill with confirmation.
- Clear result explanation with context and next steps.
- Large critical controls and accessible content.

### DOM-06.3 Avoid

<a id="dom-06-3-avoid"></a>

- Ambiguous medical terminology without explanation.
- Small or unclear actions for critical tasks.
- Confusing consent flows.
- Alarming notifications without context.

### DOM-06.4 State coverage

<a id="dom-06-4-state-coverage"></a>

| ID | Type | State |
| --- | --- | --- |
| STATE-05 | UI state | Error State |
| STATE-09 | UI state | Validation State |
| STATE-13 | UI state | Session Expired |
| STATE-18 | UI state | Timeout State |
| STATE-31 | UI state | Old Data State |
| STATE-34 | UI state | Accessibility State |

### DOM-06.5 Relevant laws

<a id="dom-06-5-relevant-laws"></a>

| ID | Type | Law |
| --- | --- | --- |
| LAW-01 | Law | Jakob's Law |
| LAW-04 | Law | Miller's Law |
| LAW-07 | Law | Aesthetic-Usability Effect |
| LAW-09 | Law | Tesler's Law |
| LAW-16 | Law | Selective Attention |

### DOM-06.6 Production controls

<a id="dom-06-6-production-controls"></a>

| ID | Type | Control |
| --- | --- | --- |
| PR-008 | Production control | Transactions |
| PR-054 | Production control | Password Hashing |
| PR-084 | Production control | Account Deletion |
| PR-085 | Production control | Data Export |
| PR-086 | Production control | Privacy Policy |
| PR-089 | Production control | Accessibility |

### DOM-06.7 Metrics

<a id="dom-06-7-metrics"></a>

- Appointment completion
- Medication adherence
- Result follow-up rate
- Support contacts
- Accessibility conformance

### DOM-06.8 Design principle

<a id="dom-06-8-design-principle"></a>

> **Principle**
>
> Clarity is a clinical safety requirement: ambiguity can cause real harm, not just frustration.

### DOM-06.9 Review checklist

<a id="dom-06-9-review-checklist"></a>

- [ ] The primary job is achievable without reading documentation.
- [ ] The three highest-traffic states are designed and tested.
- [ ] The primary action is visually dominant on every screen.
- [ ] Errors name the problem and offer a recovery path.
- [ ] The flow is usable on the smallest supported screen and the slowest supported network.
- [ ] Accessibility has been tested with keyboard and screen reader.
- [ ] Metrics exist for the primary job and its main failure modes.

## DOM-07 - Educational apps

<a id="dom-07"></a>

| Field | Value |
| --- | --- |
| ID | DOM-07 |
| Audience | Learners with varied backgrounds, motivation, and time |
| Order | 7 of 13 |

> **Primary job**
>
> Make progress, understand the material, and feel a sense of achievement.

### DOM-07.1 Core screens

<a id="dom-07-1-core-screens"></a>

- Course overview
- Lesson
- Quiz
- Progress
- Certificate
- Review

### DOM-07.2 Priorities

<a id="dom-07-2-priorities"></a>

- Continue lesson as the primary action.
- Clear progress and remaining effort.
- Simple quizzes with explanatory feedback.
- Clear completion states and next steps.
- Easy navigation and resume.

### DOM-07.3 Avoid

<a id="dom-07-3-avoid"></a>

- Too many courses before the learner's goal is clear.
- Complex navigation and hidden progress.
- Unclear completion states.
- Assessment without feedback.

### DOM-07.4 State coverage

<a id="dom-07-4-state-coverage"></a>

| ID | Type | State |
| --- | --- | --- |
| STATE-02 | UI state | Loading State |
| STATE-24 | UI state | First-Time User |
| STATE-25 | UI state | Completion State |
| STATE-33 | UI state | Multi-Step Form |
| STATE-42 | UI state | Infinite Scroll End |

### DOM-07.5 Relevant laws

<a id="dom-07-5-relevant-laws"></a>

| ID | Type | Law |
| --- | --- | --- |
| LAW-04 | Law | Miller's Law |
| LAW-11 | Law | Goal-Gradient Effect |
| LAW-12 | Law | Zeigarnik Effect |
| LAW-18 | Law | Flow |
| LAW-30 | Law | Serial Position Effect |

### DOM-07.6 Production controls

<a id="dom-07-6-production-controls"></a>

| ID | Type | Control |
| --- | --- | --- |
| PR-014 | Production control | Pagination |
| PR-023 | Production control | Queues |
| PR-043 | Production control | Feature Flags |
| PR-083 | Production control | Usage Limits |

### DOM-07.7 Metrics

<a id="dom-07-7-metrics"></a>

- Lesson completion
- Course completion
- Retention by cohort
- Quiz attempt success
- Return rate

### DOM-07.8 Design principle

<a id="dom-07-8-design-principle"></a>

> **Principle**
>
> Progress must be visible and honest: learners need to know what they have achieved and what remains.

### DOM-07.9 Review checklist

<a id="dom-07-9-review-checklist"></a>

- [ ] The primary job is achievable without reading documentation.
- [ ] The three highest-traffic states are designed and tested.
- [ ] The primary action is visually dominant on every screen.
- [ ] Errors name the problem and offer a recovery path.
- [ ] The flow is usable on the smallest supported screen and the slowest supported network.
- [ ] Accessibility has been tested with keyboard and screen reader.
- [ ] Metrics exist for the primary job and its main failure modes.

## DOM-08 - AI chat products

<a id="dom-08"></a>

| Field | Value |
| --- | --- |
| ID | DOM-08 |
| Audience | Users with a task, varying familiarity with AI, and low tolerance for ambiguity |
| Order | 8 of 13 |

> **Primary job**
>
> Express intent, get a useful response, and verify or refine it with control.

### DOM-08.1 Core screens

<a id="dom-08-1-core-screens"></a>

- Conversation
- Composer
- Response
- Tool panel
- Settings
- History

### DOM-08.2 Priorities

<a id="dom-08-2-priorities"></a>

- Clear input with obvious send and stop controls.
- Streaming output with a visible working state.
- Copy, regenerate, and new-conversation controls in familiar positions.
- Clear error recovery and retry.
- Transparent limitations and source citations.

### DOM-08.3 Avoid

<a id="dom-08-3-avoid"></a>

- Blank-page problem before the first message.
- Too many tools exposed during basic conversation.
- Unclear AI limitations or overconfidence.
- Ambiguous generated-content status and silent failure.

### DOM-08.4 State coverage

<a id="dom-08-4-state-coverage"></a>

| ID | Type | State |
| --- | --- | --- |
| STATE-02 | UI state | Loading State |
| STATE-05 | UI state | Error State |
| STATE-29 | UI state | Too Many Requests |
| STATE-30 | UI state | Waiting in Queue |
| STATE-41 | UI state | Streaming Partial Output |
| STATE-44 | UI state | Storage Limit Reached |

### DOM-08.5 Relevant laws

<a id="dom-08-5-relevant-laws"></a>

| ID | Type | Law |
| --- | --- | --- |
| LAW-01 | Law | Jakob's Law |
| LAW-10 | Law | Doherty Threshold |
| LAW-17 | Law | Cognitive Load Theory |
| LAW-09 | Law | Tesler's Law |
| LAW-16 | Law | Selective Attention |

### DOM-08.6 Production controls

<a id="dom-08-6-production-controls"></a>

| ID | Type | Control |
| --- | --- | --- |
| PR-020 | Production control | Timeouts |
| PR-091 | Production control | Prompt Injection |
| PR-092 | Production control | Token Costs |
| PR-095 | Production control | Model Fallbacks |
| PR-098 | Production control | Evals |
| PR-099 | Production control | Hallucination Checks |
| PR-101 | Production control | Vector Search |

### DOM-08.7 Metrics

<a id="dom-08-7-metrics"></a>

- Task success rate
- Regeneration rate
- Time to first token
- Cost per task
- Groundedness score
- Retention

### DOM-08.8 Design principle

<a id="dom-08-8-design-principle"></a>

> **Principle**
>
> The interface must make model uncertainty legible: users need to know when output is complete, sourced, and safe to use.

### DOM-08.9 Review checklist

<a id="dom-08-9-review-checklist"></a>

- [ ] The primary job is achievable without reading documentation.
- [ ] The three highest-traffic states are designed and tested.
- [ ] The primary action is visually dominant on every screen.
- [ ] Errors name the problem and offer a recovery path.
- [ ] The flow is usable on the smallest supported screen and the slowest supported network.
- [ ] Accessibility has been tested with keyboard and screen reader.
- [ ] Metrics exist for the primary job and its main failure modes.

## DOM-09 - Mobile apps

<a id="dom-09"></a>

| Field | Value |
| --- | --- |
| ID | DOM-09 |
| Audience | People using one hand, on the move, on small screens and variable networks |
| Order | 9 of 13 |

> **Primary job**
>
> Complete a task quickly with minimal input and reliable feedback.

### DOM-09.1 Core screens

<a id="dom-09-1-core-screens"></a>

- Home
- Primary flow
- Detail
- Search
- Profile
- Settings

### DOM-09.2 Priorities

<a id="dom-09-2-priorities"></a>

- Bottom navigation for primary destinations.
- Large touch targets within thumb reach.
- One primary action per screen.
- Predictable back behavior.
- Clear feedback and offline handling.

### DOM-09.3 Avoid

<a id="dom-09-3-avoid"></a>

- Tiny targets and crowded toolbars.
- Primary actions in far upper corners on large phones.
- Dense screens with too much simultaneous content.
- Confusing custom gestures without discoverable alternatives.

### DOM-09.4 State coverage

<a id="dom-09-4-state-coverage"></a>

| ID | Type | State |
| --- | --- | --- |
| STATE-02 | UI state | Loading State |
| STATE-11 | UI state | Offline State |
| STATE-26 | UI state | Hover / Focus / Pressed |
| STATE-35 | UI state | Update Required |
| STATE-37 | UI state | OS Permission Primer |
| STATE-45 | UI state | Background Refresh (Pull-to-Refresh) |

### DOM-09.5 Relevant laws

<a id="dom-09-5-relevant-laws"></a>

| ID | Type | Law |
| --- | --- | --- |
| LAW-01 | Law | Jakob's Law |
| LAW-02 | Law | Fitts's Law |
| LAW-10 | Law | Doherty Threshold |
| LAW-19 | Law | Gestalt Proximity |
| LAW-24 | Law | Gestalt Figure/Ground |

### DOM-09.6 Production controls

<a id="dom-09-6-production-controls"></a>

| ID | Type | Control |
| --- | --- | --- |
| PR-020 | Production control | Timeouts |
| PR-032 | Production control | Image Optimization |
| PR-033 | Production control | Bundle Size |
| PR-075 | Production control | SSL Renewal |
| PR-089 | Production control | Accessibility |

### DOM-09.7 Metrics

<a id="dom-09-7-metrics"></a>

- Task completion on mobile
- Crash-free rate
- App store rating
- Retention
- Offline recovery rate

### DOM-09.8 Design principle

<a id="dom-09-8-design-principle"></a>

> **Principle**
>
> Design for the hand, the pocket, and the network: thumb reach, interruptions, and weak connectivity are the default conditions.

### DOM-09.9 Review checklist

<a id="dom-09-9-review-checklist"></a>

- [ ] The primary job is achievable without reading documentation.
- [ ] The three highest-traffic states are designed and tested.
- [ ] The primary action is visually dominant on every screen.
- [ ] Errors name the problem and offer a recovery path.
- [ ] The flow is usable on the smallest supported screen and the slowest supported network.
- [ ] Accessibility has been tested with keyboard and screen reader.
- [ ] Metrics exist for the primary job and its main failure modes.

## DOM-10 - Landing pages

<a id="dom-10"></a>

| Field | Value |
| --- | --- |
| ID | DOM-10 |
| Audience | Visitors with low context, high skepticism, and short attention |
| Order | 10 of 13 |

> **Primary job**
>
> Understand the value and take the next step without friction.

### DOM-10.1 Core screens

<a id="dom-10-1-core-screens"></a>

- Hero
- Benefits
- Social proof
- Features
- Pricing
- Footer

### DOM-10.2 Priorities

<a id="dom-10-2-priorities"></a>

- Clear headline and primary call to action.
- Benefits before features.
- Specific social proof.
- Simple form with one primary action.
- Clear next step after submission.

### DOM-10.3 Avoid

<a id="dom-10-3-avoid"></a>

- Multiple competing calls to action.
- Too much information before the value is clear.
- Confusing navigation and modal overload.
- Vague claims without evidence.

### DOM-10.4 State coverage

<a id="dom-10-4-state-coverage"></a>

| ID | Type | State |
| --- | --- | --- |
| STATE-01 | UI state | Empty State |
| STATE-07 | UI state | Success State |
| STATE-09 | UI state | Validation State |
| STATE-34 | UI state | Accessibility State |

### DOM-10.5 Relevant laws

<a id="dom-10-5-relevant-laws"></a>

| ID | Type | Law |
| --- | --- | --- |
| LAW-06 | Law | Peak-End Rule |
| LAW-08 | Law | Von Restorff Effect |
| LAW-29 | Law | Prägnanz (Occam's Razor for perception) |
| LAW-33 | Law | Social Proof |
| LAW-30 | Law | Serial Position Effect |

### DOM-10.6 Production controls

<a id="dom-10-6-production-controls"></a>

| ID | Type | Control |
| --- | --- | --- |
| PR-032 | Production control | Image Optimization |
| PR-033 | Production control | Bundle Size |
| PR-090 | Production control | SEO Basics |
| PR-087 | Production control | Cookie Consent |

### DOM-10.7 Metrics

<a id="dom-10-7-metrics"></a>

- Bounce rate
- Conversion rate
- Qualified signups
- Time to first action
- Scroll depth

### DOM-10.8 Design principle

<a id="dom-10-8-design-principle"></a>

> **Principle**
>
> One page, one promise, one action: clarity beats cleverness when attention is scarce.

### DOM-10.9 Review checklist

<a id="dom-10-9-review-checklist"></a>

- [ ] The primary job is achievable without reading documentation.
- [ ] The three highest-traffic states are designed and tested.
- [ ] The primary action is visually dominant on every screen.
- [ ] Errors name the problem and offer a recovery path.
- [ ] The flow is usable on the smallest supported screen and the slowest supported network.
- [ ] Accessibility has been tested with keyboard and screen reader.
- [ ] Metrics exist for the primary job and its main failure modes.

## DOM-11 - Onboarding

<a id="dom-11"></a>

| Field | Value |
| --- | --- |
| ID | DOM-11 |
| Audience | New users deciding whether the product is worth their time |
| Order | 11 of 13 |

> **Primary job**
>
> Reach first value quickly and understand what to do next.

### DOM-11.1 Core screens

<a id="dom-11-1-core-screens"></a>

- Welcome
- Setup steps
- First task
- Permission primer
- Invite teammate
- Completion

### DOM-11.2 Priorities

<a id="dom-11-2-priorities"></a>

- First useful action as the primary path.
- Progressive disclosure and sensible defaults.
- Skippable setup with progress preserved.
- Contextual help at the moment of need.
- Clear completion and launchpad.

### DOM-11.3 Avoid

<a id="dom-11-3-avoid"></a>

- Long upfront tutorials.
- Forced account creation before value.
- Too many permissions requested early.
- Hidden skip controls.

### DOM-11.4 State coverage

<a id="dom-11-4-state-coverage"></a>

| ID | Type | State |
| --- | --- | --- |
| STATE-01 | UI state | Empty State |
| STATE-24 | UI state | First-Time User |
| STATE-25 | UI state | Completion State |
| STATE-33 | UI state | Multi-Step Form |
| STATE-37 | UI state | OS Permission Primer |
| STATE-36 | UI state | Deferred Deep Link |

### DOM-11.5 Relevant laws

<a id="dom-11-5-relevant-laws"></a>

| ID | Type | Law |
| --- | --- | --- |
| LAW-11 | Law | Goal-Gradient Effect |
| LAW-12 | Law | Zeigarnik Effect |
| LAW-15 | Law | Paradox of the Active User |
| LAW-18 | Law | Flow |
| LAW-40 | Law | Mere Exposure Effect |

### DOM-11.6 Production controls

<a id="dom-11-6-production-controls"></a>

| ID | Type | Control |
| --- | --- | --- |
| PR-043 | Production control | Feature Flags |
| PR-070 | Production control | Seed Data |
| PR-088 | Production control | Analytics |

### DOM-11.7 Metrics

<a id="dom-11-7-metrics"></a>

- Activation rate
- Time to first value
- Onboarding completion
- Day-7 retention
- Skip rate

### DOM-11.8 Design principle

<a id="dom-11-8-design-principle"></a>

> **Principle**
>
> Teach only what users cannot infer, and let them touch value as early as possible.

### DOM-11.9 Review checklist

<a id="dom-11-9-review-checklist"></a>

- [ ] The primary job is achievable without reading documentation.
- [ ] The three highest-traffic states are designed and tested.
- [ ] The primary action is visually dominant on every screen.
- [ ] Errors name the problem and offer a recovery path.
- [ ] The flow is usable on the smallest supported screen and the slowest supported network.
- [ ] Accessibility has been tested with keyboard and screen reader.
- [ ] Metrics exist for the primary job and its main failure modes.

## DOM-12 - Settings

<a id="dom-12"></a>

| Field | Value |
| --- | --- |
| ID | DOM-12 |
| Audience | Users adjusting the product to their needs, often infrequently |
| Order | 12 of 13 |

> **Primary job**
>
> Find the right preference, change it safely, and confirm it worked.

### DOM-12.1 Core screens

<a id="dom-12-1-core-screens"></a>

- Account
- Security
- Notifications
- Appearance
- Privacy
- Billing
- Help

### DOM-12.2 Priorities

<a id="dom-12-2-priorities"></a>

- Organize by user goal, not internal system.
- Clear labels and sensible defaults.
- Immediate feedback on changes.
- Clear destructive actions with confirmation.
- Search for long settings lists.

### DOM-12.3 Avoid

<a id="dom-12-3-avoid"></a>

- Internal-system organization.
- Long unstructured lists.
- Hidden destructive actions.
- Changes that do not take effect immediately.

### DOM-12.4 State coverage

<a id="dom-12-4-state-coverage"></a>

| ID | Type | State |
| --- | --- | --- |
| STATE-03 | UI state | Saving State |
| STATE-07 | UI state | Success State |
| STATE-09 | UI state | Validation State |
| STATE-10 | UI state | Warning State |
| STATE-17 | UI state | Confirmation State |
| STATE-27 | UI state | Instant Update & Undo (Optimistic UI) |

### DOM-12.5 Relevant laws

<a id="dom-12-5-relevant-laws"></a>

| ID | Type | Law |
| --- | --- | --- |
| LAW-01 | Law | Jakob's Law |
| LAW-04 | Law | Miller's Law |
| LAW-14 | Law | Pareto Principle |
| LAW-32 | Law | Loss Aversion |

### DOM-12.6 Production controls

<a id="dom-12-6-production-controls"></a>

| ID | Type | Control |
| --- | --- | --- |
| PR-043 | Production control | Feature Flags |
| PR-055 | Production control | Session Expiry |
| PR-083 | Production control | Usage Limits |

### DOM-12.7 Metrics

<a id="dom-12-7-metrics"></a>

- Settings task completion
- Support contacts about settings
- Change success rate
- Feature adoption

### DOM-12.8 Design principle

<a id="dom-12-8-design-principle"></a>

> **Principle**
>
> Settings are a product surface, not a dumping ground: every option should be understandable and reversible.

### DOM-12.9 Review checklist

<a id="dom-12-9-review-checklist"></a>

- [ ] The primary job is achievable without reading documentation.
- [ ] The three highest-traffic states are designed and tested.
- [ ] The primary action is visually dominant on every screen.
- [ ] Errors name the problem and offer a recovery path.
- [ ] The flow is usable on the smallest supported screen and the slowest supported network.
- [ ] Accessibility has been tested with keyboard and screen reader.
- [ ] Metrics exist for the primary job and its main failure modes.

## DOM-13 - Search and filtering

<a id="dom-13"></a>

| Field | Value |
| --- | --- |
| ID | DOM-13 |
| Audience | Users looking for a specific item or a small set of options |
| Order | 13 of 13 |

> **Primary job**
>
> Find the right item quickly and recover when the query fails.

### DOM-13.1 Core screens

<a id="dom-13-1-core-screens"></a>

- Search input
- Autocomplete
- Results
- Active filters
- No results

### DOM-13.2 Priorities

<a id="dom-13-2-priorities"></a>

- Search input with autocomplete and recent searches.
- Relevant filters with sorting.
- Active-filter chips and one-tap clear.
- Clear result hierarchy.
- Helpful no-results recovery.

### DOM-13.3 Avoid

<a id="dom-13-3-avoid"></a>

- Too many filters at once.
- Tiny remove-filter icons.
- Confusing result ordering.
- No explanation for zero results.

### DOM-13.4 State coverage

<a id="dom-13-4-state-coverage"></a>

| ID | Type | State |
| --- | --- | --- |
| STATE-02 | UI state | Loading State |
| STATE-08 | UI state | No Results State |
| STATE-15 | UI state | Partial Success |
| STATE-42 | UI state | Infinite Scroll End |

### DOM-13.5 Relevant laws

<a id="dom-13-5-relevant-laws"></a>

| ID | Type | Law |
| --- | --- | --- |
| LAW-03 | Law | Hick's Law |
| LAW-04 | Law | Miller's Law |
| LAW-05 | Law | Postel's Law |
| LAW-16 | Law | Selective Attention |
| LAW-30 | Law | Serial Position Effect |

### DOM-13.6 Production controls

<a id="dom-13-6-production-controls"></a>

| ID | Type | Control |
| --- | --- | --- |
| PR-014 | Production control | Pagination |
| PR-029 | Production control | Debouncing |
| PR-100 | Production control | Embeddings |
| PR-101 | Production control | Vector Search |

### DOM-13.7 Metrics

<a id="dom-13-7-metrics"></a>

- Search success rate
- Zero-result rate
- Search abandonment
- Filter usage
- Time to result

### DOM-13.8 Design principle

<a id="dom-13-8-design-principle"></a>

> **Principle**
>
> Search is a conversation: every empty result and every filter should help the user refine rather than fail.

### DOM-13.9 Review checklist

<a id="dom-13-9-review-checklist"></a>

- [ ] The primary job is achievable without reading documentation.
- [ ] The three highest-traffic states are designed and tested.
- [ ] The primary action is visually dominant on every screen.
- [ ] Errors name the problem and offer a recovery path.
- [ ] The flow is usable on the smallest supported screen and the slowest supported network.
- [ ] Accessibility has been tested with keyboard and screen reader.
- [ ] Metrics exist for the primary job and its main failure modes.
