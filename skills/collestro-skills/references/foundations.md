# Volume 1 - Foundations

<a id="volume-1-foundations"></a>

This volume establishes the shared vocabulary and the reasoning model used throughout the manual. It explains why products fail, how people process interfaces, how to measure behavior, and how accessibility, performance, security, content, and ethics fit together as first-class design concerns. The chapters are deliberately opinionated: they name trade-offs rather than pretending that every principle can be satisfied simultaneously.

## Foundations - Chapter 1: The friction taxonomy

<a id="foundations-chapter-1-the-friction-taxonomy"></a>

Most product failures are not caused by a missing feature. They are caused by friction that was never named, measured, or owned. Friction is the effort a user spends on something other than their goal: searching for a control, interpreting a label, comparing options, waiting for a response, recovering from an error, or deciding whether to trust the product. Naming the type of friction is the first step toward choosing the right design response.

The taxonomy in this chapter is diagnostic rather than academic. It gives a team a shared language for critique and a way to connect an observation to a law, a state, a control, and a metric. When a user says the product is confusing, the useful question is not how to make it less confusing but which specific friction the user encountered and what evidence would confirm it.

### F1.1 Finding

<a id="f1-1-finding"></a>

Finding friction occurs when the user knows what they want but cannot locate it. The interface may have the right information in the wrong place, the label may not match the user's vocabulary, or the navigation may require the user to understand an internal structure. Finding problems are often invisible to the team because the team already knows where everything lives.

The diagnostic signs are repeated navigation attempts, backtracking, search queries that return zero results, and first-click tests where users choose a plausible but wrong target. The design response is better information architecture, clearer labels, visible search, and recognition aids such as recent items and saved views.

- Users backtrack repeatedly or abandon the navigation path.
- Search logs contain terms that do not match any content.
- First-click accuracy is below 70% on a primary task.
- Users open menus and close them without selecting.

### F1.2 Understanding

<a id="f1-2-understanding"></a>

Understanding friction occurs when the user finds the right element but cannot interpret it. The label may be jargon, the icon may be ambiguous, the status may be unclear, or the mental model may not match the system's model. Understanding problems are often mistaken for user error, especially when the team has internalized the domain.

The diagnostic signs are hesitation before action, support questions about terminology, misinterpretation of status, and users asking for confirmation before acting. The design response is plain language, recognizable icons with labels, clear status, and progressive disclosure that explains only what is needed at the moment.

- Users hesitate for several seconds before clicking.
- Support tickets ask what a label means.
- Users misread a status as success or failure.
- Users ask whether an action is safe before taking it.

### F1.3 Choosing

<a id="f1-3-choosing"></a>

Choosing friction occurs when the user has options but cannot decide. The options may be too numerous, too similar, poorly described, or missing a recommendation. Choice friction is not the same as a lack of options; it is a lack of decision support.

The diagnostic signs are long dwell times on comparison screens, abandonment at pricing, support requests for recommendations, and users choosing the default without understanding it. The design response is a clear recommendation, a reduced visible option set, a comparison table, and a default that fits the majority.

- Users spend more than thirty seconds on a comparison screen without selecting.
- Pricing abandonment is high despite competitive prices.
- Users ask support which plan to choose.
- Users choose the cheapest or first option without reading.

### F1.4 Moving

<a id="f1-4-moving"></a>

Moving friction occurs when the user knows what to do but the action is physically or temporally difficult. Targets may be too small, too far, or too close to a destructive neighbor. The action may require scrolling, switching devices, or repeating the same steps many times.

The diagnostic signs are mis-taps, accidental activations, abandoned forms on mobile, and support requests about where a button is. The design response is larger targets, proximity to the current focus, separation of opposing actions, and bulk or shortcut paths for repeated work.

- Mis-taps occur on primary controls.
- Users scroll to find the primary action.
- Destructive actions sit adjacent to safe actions.
- Power users perform repetitive actions manually.

### F1.5 Waiting

<a id="f1-5-waiting"></a>

Waiting friction occurs when the user cannot tell whether the system is working. The wait may be short but unacknowledged, or long with no estimate. Waiting is expensive because it breaks the connection between intention and result and forces the user to monitor the system.

The diagnostic signs are repeated taps, page abandonment during loading, support questions about whether an action worked, and rage clicks on slow controls. The design response is immediate feedback, skeletons, streaming, progress, honest estimates, and background processing with notification.

- Users tap repeatedly during loading.
- Pages are abandoned during long waits.
- Users ask whether their action was received.
- Spinners run without an end state.

### F1.6 Recovering

<a id="f1-6-recovering"></a>

Recovering friction occurs when something goes wrong and the user cannot return to a good state. The error may be unclear, the input may be lost, the retry may be hidden, or the destructive action may be irreversible. Recovery is where trust is won or lost.

The diagnostic signs are abandonment after an error, support contacts after a failure, repeated retries, and users asking whether their data is safe. The design response is plain error language, preserved input, one-tap retry, undo where possible, and a clear escalation path.

- Users abandon after the first error.
- Form input is cleared on failure.
- There is no retry or undo path.
- Users contact support after a recoverable error.

### F1.7 Trusting

<a id="f1-7-trusting"></a>

Trusting friction occurs when the user cannot assess whether the product is safe, competent, or honest. Trust is built through consistency, transparency, and evidence. It is destroyed by hidden fees, unexpected changes, dark patterns, and failures that are not acknowledged.

The diagnostic signs are abandonment at commitment points, questions about security or privacy, hesitation before payment, and negative reviews that mention feeling misled. The design response is visible evidence, clear pricing, honest limitations, accessible policies, and a consistent experience across states.

- Users abandon at payment or consent.
- Users ask whether the product is secure.
- Reviews mention feeling misled.
- Users hesitate before granting permissions.

### F1.8 Chapter checklist

<a id="f1-8-chapter-checklist"></a>

- [ ] Name the friction type before proposing a solution.
- [ ] Connect the observation to at least one law and one UI state.
- [ ] Define the metric that would show improvement.
- [ ] Check that the fix does not create a new friction elsewhere.

## Foundations - Chapter 2: Human cognition in interfaces

<a id="foundations-chapter-2-human-cognition-in-interfaces"></a>

Interfaces are cognitive environments. They present information, require decisions, demand memory, and trigger emotional responses. Understanding the basic architecture of attention, memory, and learning explains why some designs feel effortless and others feel exhausting.

This chapter is not a psychology textbook. It is a working model that designers and engineers can use to predict where users will struggle. The model is simplified, but it is sufficient for design decisions, provided it is validated with real users.

### F2.1 Attention is selective

<a id="f2-1-attention-is-selective"></a>

Attention is a limited resource allocated by goals and expectations. A user focused on completing a checkout does not notice a banner at the top of the page, even when the banner is visually prominent. This is not carelessness; it is how attention works.

The practical consequence is that critical information must appear where attention already is, at the moment it is needed. Error messages belong next to the field, warnings belong before the action, and help belongs in context. Peripheral placement is appropriate only for information that is genuinely secondary.

- Users focus on the current goal and filter out unrelated content.
- Important information outside the task path is missed.
- Repeated warnings train users to ignore them.
- Interruptions have a cost even when the content is useful.

### F2.2 Memory is limited and reconstructive

<a id="f2-2-memory-is-limited-and-reconstructive"></a>

Working memory can hold only a few chunks at once. Long forms, dense dashboards, and multi-step workflows consume that capacity. Recognition is cheaper than recall: visible options, recent items, and saved state reduce the need to remember.

Long-term memory is reconstructive. Users do not recall an experience as a continuous recording; they reconstruct it from salient moments. The peak and the end carry disproportionate weight, which is why a strong finish matters and why a frustrating ending can poison an otherwise good experience.

- Reduce simultaneous unrelated decisions.
- Prefer recognition over recall.
- Preserve context across steps and sessions.
- Design the ending as deliberately as the peak.

### F2.3 Cognitive load is cumulative

<a id="f2-3-cognitive-load-is-cumulative"></a>

Cognitive load has three components: intrinsic complexity, extraneous design-imposed load, and germane effort devoted to learning. Designers can reduce extraneous load, sequence intrinsic complexity, and preserve germane effort. They cannot eliminate complexity that is inherent to the task.

Load is cumulative across a session, not only within a screen. Five small frictions can exceed one large friction because each requires a context switch. Consistency, grouping, and plain language reduce the number of separate decisions the user must make.

- Remove unnecessary elements and steps.
- Group related information.
- Sequence complex tasks into digestible steps.
- Preserve explanations needed for a correct mental model.

### F2.4 Learning is driven by doing

<a id="f2-4-learning-is-driven-by-doing"></a>

Users learn by using the product, not by reading instructions. They explore just enough to make progress, then stop learning once the immediate goal is met. This produces stable suboptimal behavior and workarounds that are invisible to the team.

The design response is to make the right action the easiest action, embed guidance at the point of use, and surface shortcuts during normal use. Documentation is for reference and edge cases, not for teaching the basic model.

- Make the first useful action obvious without instructions.
- Teach one action at the moment of need.
- Provide shortcuts that are discoverable during use.
- Formalize effective workarounds as first-class features.

### F2.5 Emotion shapes judgment

<a id="f2-5-emotion-shapes-judgment"></a>

Emotional state affects perception, memory, and decision making. Frustration narrows attention and reduces tolerance for ambiguity. Anxiety increases risk aversion and the need for reassurance. Positive affect increases patience and creative problem solving.

The design response is to reduce uncertainty, provide reassurance at high-stakes moments, and avoid blame. A calm, competent interface helps users stay in a state where they can think clearly, even when the underlying task is complex.

- Reduce uncertainty at commitment points.
- Reassure users that their data is safe.
- Avoid blame in error messages.
- Use motion and celebration deliberately, not decoratively.

### F2.6 Mental models are built, not given

<a id="f2-6-mental-models-are-built-not-given"></a>

A mental model is the user's internal explanation of how a system works. It is built from prior experience, visible structure, feedback, and language. When the product's model matches the user's model, the interface feels intuitive. When it does not, the interface feels arbitrary.

Designers cannot install a mental model directly. They can only create the conditions in which the user builds a useful one: consistent structure, predictable feedback, familiar patterns, and explanations that connect to what the user already knows.

- Use familiar patterns for routine tasks.
- Make system behavior visible and predictable.
- Explain only what users cannot infer.
- Test whether users can predict what the system will do.

### F2.7 Chapter checklist

<a id="f2-7-chapter-checklist"></a>

- [ ] Identify the primary cognitive demand of the screen: attention, memory, decision, or action.
- [ ] Check that critical information is in the attentional path.
- [ ] Reduce simultaneous unrelated decisions.
- [ ] Preserve context across steps.
- [ ] Test whether users can explain the system's behavior.

## Foundations - Chapter 3: Measurement and evidence

<a id="foundations-chapter-3-measurement-and-evidence"></a>

Measurement turns design opinions into decisions. But measurement is not neutral: the choice of metric changes behavior, the choice of sample shapes the conclusion, and the choice of method determines what can be discovered. A mature product team uses multiple methods and treats every number as evidence rather than truth.

This chapter covers the basic vocabulary of evidence, the difference between qualitative and quantitative research, the logic of experimentation, and the discipline of metrics that inform rather than distort.

### F3.1 What counts as evidence

<a id="f3-1-what-counts-as-evidence"></a>

Evidence is information that reduces uncertainty about a question. A single user interview can be evidence if it reveals a mechanism that was previously unknown. A large analytics dataset can be weak evidence if the metric is defined poorly. The value of evidence depends on its relevance, its validity, and its relationship to the decision.

Triangulation is the practice of combining methods that have different failure modes. Quantitative data shows what happens; qualitative data explains why. Behavioral data shows what users do; attitudinal data shows what they say. Combining them produces a more reliable picture than either alone.

- Define the question before choosing the method.
- Use at least two methods with different failure modes.
- Separate observation from interpretation.
- Report uncertainty and limitations.

### F3.2 Qualitative and quantitative research

<a id="f3-2-qualitative-and-quantitative-research"></a>

Qualitative research is oriented toward understanding mechanisms, context, and meaning. It is good at generating hypotheses and explaining unexpected behavior. Quantitative research is oriented toward measuring frequency, magnitude, and relationships. It is good at testing hypotheses and estimating effects.

The two are not rivals. A typical cycle starts with qualitative discovery, generates a hypothesis, tests it quantitatively, and returns to qualitative research to explain the result. Skipping a step produces either interesting stories with no evidence or precise numbers with no explanation.

- Use qualitative research to understand why.
- Use quantitative research to measure how much.
- Generate hypotheses qualitatively, test them quantitatively.
- Return to qualitative research to explain surprising results.

### F3.3 Metric definitions and validity

<a id="f3-3-metric-definitions-and-validity"></a>

A metric is valid if it measures what it claims to measure. Conversion is valid only if the conversion event reflects real value. Task completion is valid only if the task boundary is defined consistently. Retention is valid only if the cohort definition is stable.

Reliability is separate from validity. A metric can be consistently wrong. Instrumentation bugs, sampling bias, and bot traffic can produce numbers that are stable but meaningless. Validate the pipeline before trusting the trend.

- Write a definition for every metric.
- Version the definition when it changes.
- Segment by device, channel, and user type.
- Audit the pipeline for bots and duplicate events.

### F3.4 Experimentation and causality

<a id="f3-4-experimentation-and-causality"></a>

An experiment estimates causality by random assignment. Randomization distributes unknown confounders across variants, allowing the difference in outcomes to be attributed to the treatment. This is powerful but fragile: interference between users, sample ratio mismatch, and peeking can invalidate the result.

Practical significance matters as much as statistical significance. A tiny effect can be statistically detectable with a large sample and still be worthless. Define the minimum detectable effect before running the test, and decide in advance what result would change the product.

- Define one primary metric and guardrails.
- Calculate sample size before starting.
- Do not peek and stop early.
- Report effect size and confidence interval, not only a p-value.

### F3.5 Metrics that mislead

<a id="f3-5-metrics-that-mislead"></a>

Some metrics are structurally misleading. Time on site rewards confusion. Page views reward pagination. Ticket closure speed rewards superficial answers. Raw signups reward low-quality acquisition. Each metric is a proxy, and every proxy can be optimized at the expense of the outcome it represents.

The defense is a balanced set of metrics, guardrails for harm, and periodic qualitative review. If a metric improves while support contacts, complaints, or churn increase, the metric is lying. Goodhart's law is not a curiosity; it is a design constraint.

- Pair every target with a guardrail.
- Review metrics qualitatively each quarter.
- Retire metrics that no longer inform decisions.
- Ask what behavior the metric rewards.

### F3.6 Building a measurement culture

<a id="f3-6-building-a-measurement-culture"></a>

A measurement culture is not a dashboard culture. It is a set of habits: defining questions, instrumenting behavior, reviewing evidence, and changing decisions. It requires psychological safety so that people can report bad news, and it requires discipline so that data is not collected without a purpose.

Start small. Choose one critical journey, define its funnel, instrument it, and review it weekly. Expand only when the team can act on what it sees. A small set of well-understood metrics is more valuable than a large set of numbers nobody trusts.

- Choose one critical journey to instrument first.
- Review evidence weekly with the team.
- Create a safe channel for bad news.
- Retire metrics that do not change decisions.

### F3.7 Chapter checklist

<a id="f3-7-chapter-checklist"></a>

- [ ] Every metric has a definition, an owner, and a purpose.
- [ ] Every target has a guardrail.
- [ ] Qualitative and quantitative evidence are both present.
- [ ] Experiments have a pre-registered decision rule.
- [ ] Results are reported with limitations.

## Foundations - Chapter 4: Accessibility as a first-class requirement

<a id="foundations-chapter-4-accessibility-as-a-first-class-requirement"></a>

Accessibility is the practice of ensuring that people with disabilities can perceive, understand, navigate, and interact with a product. It is a legal requirement in many jurisdictions, a moral obligation everywhere, and a design discipline that improves the product for everyone.

Accessibility cannot be bolted on at the end. It depends on semantic structure, focus management, contrast, target size, error handling, and content clarity. These are architectural decisions, not polish.

### F4.1 The four principles

<a id="f4-1-the-four-principles"></a>

WCAG organizes accessibility around four principles: perceivable, operable, understandable, and robust. Content must be available to the senses, controls must be usable, the interface must be predictable, and the markup must work with assistive technology.

These principles are testable. Perceivable content has text alternatives and sufficient contrast. Operable interfaces work with keyboard and assistive devices. Understandable interfaces use clear labels and predictable behavior. Robust interfaces use semantic markup that assistive technology can parse.

- Perceivable: text alternatives, captions, contrast, resizable text.
- Operable: keyboard access, no traps, adequate target size, no flashing.
- Understandable: readable text, predictable navigation, clear labels and errors.
- Robust: semantic HTML, correct roles, compatibility with assistive technology.

### F4.2 Semantic structure

<a id="f4-2-semantic-structure"></a>

Semantic HTML is the foundation of accessibility. Headings, lists, landmarks, buttons, and labels convey structure to assistive technology. A div with a click handler may look like a button but behaves like nothing to a screen reader.

Use native controls wherever possible. Native buttons, inputs, selects, and dialogs have built-in keyboard behavior, focus management, and accessible semantics that are difficult to replicate. Custom components require careful ARIA implementation and testing.

- Use one h1 and a logical heading hierarchy.
- Use buttons for actions and links for navigation.
- Associate every input with a label.
- Use landmarks to describe page regions.
- Avoid positive tabindex values.

### F4.3 Keyboard and focus

<a id="f4-3-keyboard-and-focus"></a>

Keyboard access is non-negotiable. Every interactive element must be reachable, operable, and visible in focus order. Focus must move predictably through the interface, and modals must trap focus while open and restore it on close.

Never remove focus outlines without providing an accessible replacement. Focus indicators are essential for keyboard users and for users with attention differences. Use :focus-visible to avoid showing focus rings on mouse clicks while preserving them for keyboard navigation.

- Tab order follows the visual order.
- Focus is visible and high contrast.
- Modals trap focus and restore it on close.
- Escape closes overlays without side effects.
- Custom controls have keyboard equivalents.

### F4.4 Contrast, motion, and visual accessibility

<a id="f4-4-contrast-motion-and-visual-accessibility"></a>

Contrast requirements exist because low vision is common and because contrast affects reading speed for everyone. WCAG AA requires 4.5:1 for normal text and 3:1 for large text and graphical objects. These are minimums, not targets.

Motion can cause vestibular discomfort and seizures. Respect prefers-reduced-motion, avoid flashing content, and provide static alternatives. Do not rely on color alone to convey meaning; pair color with text, icons, or patterns.

- Body text contrast is at least 4.5:1.
- Large text and graphical objects are at least 3:1.
- Color is never the only indicator of meaning.
- Reduced-motion preferences are respected.
- Text remains readable at 200% zoom.

### F4.5 Content and cognitive accessibility

<a id="f4-5-content-and-cognitive-accessibility"></a>

Cognitive accessibility concerns clarity, predictability, and cognitive load. Plain language, consistent navigation, clear headings, and predictable behavior help users with cognitive disabilities and everyone else. Avoid time limits unless they are essential, and provide extensions where possible.

Error messages are a cognitive accessibility issue. A generic 'something went wrong' gives the user nothing to act on. A specific message that names the problem and the fix reduces load and improves recovery.

- Use plain language and short sentences.
- Keep navigation consistent across pages.
- Explain errors with a specific fix.
- Avoid unnecessary time limits.
- Provide a clear way to get help.

### F4.6 Testing and culture

<a id="f4-6-testing-and-culture"></a>

Automated tools catch only a subset of accessibility issues. Manual testing with keyboard and a screen reader is essential. Include users with disabilities in research when possible, and treat accessibility defects with the same severity as functional defects.

Accessibility is a team responsibility. Designers define structure and states, engineers implement semantics and focus, content designers write clear language, QA tests with assistive technology, and product managers protect time for remediation.

- Test with keyboard only before every release.
- Test key flows with at least one screen reader.
- Run automated audits as a supplement, not a substitute.
- Track accessibility defects with severity.
- Include disabled users in research.

### F4.7 Chapter checklist

<a id="f4-7-chapter-checklist"></a>

- [ ] Semantic structure is correct.
- [ ] All functionality works with keyboard.
- [ ] Focus is visible and managed correctly.
- [ ] Contrast meets AA.
- [ ] Color is not the only signal.
- [ ] Reduced motion is supported.
- [ ] Errors are specific and actionable.
- [ ] Screen reader testing was performed.

## Foundations - Chapter 5: Performance and perceived speed

<a id="foundations-chapter-5-performance-and-perceived-speed"></a>

Performance is a user experience feature. Slow products feel broken, erode trust, and lose conversions. But perceived speed is not the same as measured latency: feedback, streaming, and honest progress can make a slow operation feel responsive, while a fast operation with no feedback can feel frozen.

This chapter covers latency budgets, the Doherty threshold, rendering strategies, and the discipline of measuring what users actually experience.

### F5.1 Latency budgets

<a id="f5-1-latency-budgets"></a>

A latency budget allocates time across the components of a request. For a page load, the budget might allocate 100 ms to DNS and connection, 200 ms to the server response, 300 ms to HTML and critical CSS, and 400 ms to the largest contentful paint. The budget makes trade-offs explicit.

Budgets must be enforced in CI, not only documented. A performance budget that does not fail a build is a wish. Track the budget over time and alert when a change pushes a critical metric outside the threshold.

- Define a budget for each critical journey.
- Measure p50, p95, and p99.
- Enforce the budget in CI.
- Alert on regressions, not only on absolute values.

### F5.2 The Doherty threshold and feedback

<a id="f5-2-the-doherty-threshold-and-feedback"></a>

Response times under roughly 400 ms feel instantaneous for many interaction types. Above that threshold, users begin to consciously wait. The exact number varies by task and expectation, but the principle is robust: feedback keeps intention and result connected.

Acknowledge every action within 100 ms. If the result will take longer, show progress immediately. A spinner is better than a blank screen, but a skeleton that matches the incoming layout is better than a spinner because it tells the user what is coming.

- Acknowledge every action within 100 ms.
- Show progress for anything longer than one second.
- Use skeletons that match the final layout.
- Provide an estimate for waits longer than ten seconds.
- Allow the user to leave when the operation can continue in the background.

### F5.3 Rendering and delivery strategies

<a id="f5-3-rendering-and-delivery-strategies"></a>

Server-side rendering improves first paint for content-heavy pages. Client-side rendering improves interactivity for application-like experiences. Static generation is fastest for content that does not change per user. The right choice depends on the page, the user, and the content.

Streaming and progressive rendering deliver useful content before the entire page is ready. Prioritize above-the-fold content, defer non-critical scripts, and lazy-load below-the-fold media. Avoid layout shift by reserving space for images and embeds.

- Choose rendering strategy per page type.
- Prioritize critical CSS and above-the-fold content.
- Lazy-load non-critical media.
- Reserve space to prevent layout shift.
- Prefetch likely next navigation.

### F5.4 Measuring what users experience

<a id="f5-4-measuring-what-users-experience"></a>

Laboratory metrics do not capture real user experience. Use field metrics such as Largest Contentful Paint, Interaction to Next Paint, Cumulative Layout Shift, and Time to First Byte. Segment by device, network, and geography.

Perceived performance also matters. Ask users whether the product feels fast, and observe whether they wait, tap repeatedly, or abandon. A product can meet every technical budget and still feel slow because feedback is missing or transitions are jarring.

- Measure Core Web Vitals in the field.
- Segment by device and network.
- Track perceived speed through user feedback.
- Correlate performance with conversion and retention.
- Test on mid-range devices and throttled networks.

### F5.5 Chapter checklist

<a id="f5-5-chapter-checklist"></a>

- [ ] A latency budget exists for critical journeys.
- [ ] Every action has immediate feedback.
- [ ] Skeletons match the final layout.
- [ ] Field performance is measured.
- [ ] Throttled-network testing is part of QA.

## Foundations - Chapter 6: Security as a product property

<a id="foundations-chapter-6-security-as-a-product-property"></a>

Security is not a gate at the end of development. It is a property of the product's architecture, interfaces, data flows, and operational practices. Users experience security through trust, privacy, and the absence of unpleasant surprises, not through a compliance badge.

This chapter introduces threat modeling, least privilege, defense in depth, and the secure development practices that make a product resilient rather than merely compliant.

### F6.1 Threat modeling

<a id="f6-1-threat-modeling"></a>

Threat modeling is the practice of identifying assets, actors, entry points, and abuse cases before building a feature. It answers four questions: what are we building, what can go wrong, what are we going to do about it, and did we do a good job.

A lightweight threat model can fit on one page. List the assets, the actors, the entry points, the top five threats, the controls, and the residual risk. Review it during design and again before release.

- Identify assets and data classifications.
- Map actors and trust boundaries.
- List abuse cases, not only use cases.
- Choose preventive and detective controls.
- Document residual risk and owner.

### F6.2 Least privilege and authorization

<a id="f6-2-least-privilege-and-authorization"></a>

Every service, key, and person should have only the permissions required for the job. Over-privileged credentials amplify every incident. Authorization must be enforced on the server for every request, not only in the user interface.

Design permissions around roles and ownership. Use tenant isolation in multi-tenant systems, row-level security where available, and explicit checks on every mutation. Audit access quarterly and remove unused credentials.

- Scope service accounts to the minimum permission.
- Enforce authorization on the server.
- Isolate tenant data.
- Audit access quarterly.
- Revoke unused keys immediately.

### F6.3 Input, output, and injection

<a id="f6-3-input-output-and-injection"></a>

Untrusted input is the entry point for most attacks. Validate type, length, format, and range on the server. Use parameterized queries, escape output, and avoid raw HTML. Apply a content security policy as defense in depth.

Output matters too. Error messages should not leak stack traces, internal URLs, or database details. Logs should not contain secrets or personal data. API responses should not expose fields the user is not authorized to see.

- Validate all input server-side.
- Use parameterized queries.
- Escape and sanitize output.
- Configure a content security policy.
- Scrub logs and error messages.

### F6.4 Sessions, tokens, and identity

<a id="f6-4-sessions-tokens-and-identity"></a>

Authentication is the front door. Use strong password hashing, short-lived sessions, token rotation, and multi-factor authentication for privileged accounts. Provide secure recovery paths that do not weaken the system.

Sessions should expire, rotate on login, and be revocable from all devices. Tokens should be scoped and short-lived. OAuth scopes should be minimal. Every recovery path is a potential attack surface and must be protected accordingly.

- Hash passwords with Argon2id or bcrypt.
- Use short-lived sessions and tokens.
- Rotate tokens and detect reuse.
- Require MFA for administrators.
- Secure account recovery flows.

### F6.5 Defense in depth

<a id="f6-5-defense-in-depth"></a>

No single control is sufficient. A product with strong authentication can still be compromised through a leaked secret, an injected script, or an over-privileged service. Defense in depth combines preventive, detective, and recovery controls so that a single failure does not become a breach.

The six-layer model in this manual is one expression of defense in depth: backend isolation, build obfuscation, anti-tamper, anti-LLM hardening, network protection, and legal brand protection. Each layer addresses a different attack path.

- Combine preventive, detective, and recovery controls.
- Assume every layer can fail.
- Monitor for tampering and anomalies.
- Practice incident response.
- Review controls after every incident.

### F6.6 Chapter checklist

<a id="f6-6-chapter-checklist"></a>

- [ ] A threat model exists for the feature.
- [ ] Authorization is enforced server-side.
- [ ] Secrets are managed and rotated.
- [ ] Input and output are validated.
- [ ] Sessions and tokens are hardened.
- [ ] Incident response has been rehearsed.

## Foundations - Chapter 7: Content design and language

<a id="foundations-chapter-7-content-design-and-language"></a>

Words are the interface. Labels, buttons, errors, empty states, and notifications shape what users understand and what they do. Content design is not decoration; it is a structural discipline that determines whether an interface is comprehensible.

This chapter covers terminology, microcopy, error language, localization, and the content operations that keep language consistent at scale.

### F7.1 Terminology and naming

<a id="f7-1-terminology-and-naming"></a>

Terminology is a product decision. The words used for objects and actions become the user's vocabulary. Inconsistent terms force translation and create ambiguity. A project, workspace, and team should not be used interchangeably unless they are genuinely the same concept.

Build a glossary early. Define each term, its plural, its abbreviation, and when not to use it. Validate terms with users through search logs, interviews, and comprehension tests. Avoid internal jargon and acronyms unless the audience uses them.

- Maintain a product glossary.
- Use one term per concept.
- Prefer user vocabulary over internal taxonomy.
- Test comprehension with target users.
- Localize terms with professional review.

### F7.2 Microcopy and action labels

<a id="f7-2-microcopy-and-action-labels"></a>

Action labels should describe the outcome, not the mechanism. 'Save changes' is better than 'Submit'. 'Delete project' is better than 'Confirm'. 'Invite teammate' is better than 'Next'. Specific verbs reduce hesitation and errors.

Microcopy should be short, but not at the cost of clarity. A three-word label that users misunderstand is worse than a six-word label they understand. Test labels with first-click and comprehension tests.

- Use verb-plus-object labels.
- Avoid generic labels such as OK and Submit.
- Describe the consequence for destructive actions.
- Keep labels consistent across screens.
- Test labels with real users.

### F7.3 Error language

<a id="f7-3-error-language"></a>

An error message has one job: help the user recover. It should state what happened, why, and what to do next. It should not blame the user, expose technical details, or leave the user without a next step.

The formula is: what happened plus why plus how to fix it. 'Payment failed because the card was declined. Try another card or contact your bank.' That message is specific, actionable, and honest. Compare it with 'An error occurred', which gives the user nothing.

- State what happened in plain language.
- Explain why when it helps recovery.
- Provide one clear next action.
- Avoid blame and jargon.
- Include a reference ID for support.

### F7.4 Localization and internationalization

<a id="f7-4-localization-and-internationalization"></a>

Localization is not translation. It adapts formats, dates, currencies, names, and cultural references. Internationalization is the architectural work that makes localization possible: externalized strings, pluralization rules, right-to-left support, and text expansion.

Design layouts for text expansion of 30-40%. Test with the longest supported locale. Avoid embedding text in images. Use locale-aware formatting for dates, numbers, and currency. Review translations with native speakers, not only machine translation.

- Externalize all user-facing strings.
- Support pluralization and gender where relevant.
- Design for text expansion.
- Use locale-aware formatting.
- Test with native speakers.

### F7.5 Content operations

<a id="f7-5-content-operations"></a>

Content quality decays without operations. Establish a style guide, a glossary, a review process, and an owner for each content surface. Audit content quarterly for outdated information, inconsistent terms, and errors.

Content design should be involved early. Retrofitting copy after the interface is built produces awkward labels and missed opportunities for guidance. Treat content design as part of the design system, not as a final polish step.

- Maintain a style guide and glossary.
- Assign a content owner per surface.
- Audit content quarterly.
- Involve content design early.
- Measure comprehension and support contacts.

### F7.6 Chapter checklist

<a id="f7-6-chapter-checklist"></a>

- [ ] Terminology is consistent.
- [ ] Action labels describe outcomes.
- [ ] Errors explain cause and fix.
- [ ] Localization is designed in.
- [ ] Content has an owner and an audit cadence.

## Foundations - Chapter 8: Design systems and consistency

<a id="foundations-chapter-8-design-systems-and-consistency"></a>

A design system is the product's grammar: tokens, components, patterns, and guidelines that make consistency possible at scale. It is not a component library alone. A true design system includes documentation, governance, and a shared language between design and engineering.

Consistency reduces learning cost, improves accessibility, and speeds delivery. But consistency is not sameness. A good system knows when to standardize and when to allow variation.

### F8.1 Tokens and foundations

<a id="f8-1-tokens-and-foundations"></a>

Tokens are the smallest design decisions: color, spacing, typography, radius, elevation, and motion. Defining them as named values creates a shared vocabulary and makes systematic change possible.

Start with a small set of tokens and extend when needed. Semantic tokens such as surface, text-primary, and danger are more useful than raw values because they encode intent. Document accessibility constraints for each token, such as contrast requirements.

- Define semantic tokens, not only raw values.
- Document contrast and usage constraints.
- Use a spacing scale.
- Version tokens deliberately.

### F8.2 Components and states

<a id="f8-2-components-and-states"></a>

A component is not complete until every state is designed: default, hover, focus, active, disabled, loading, error, and empty. A button that looks perfect in its default state but has no focus or error state is not a finished component.

Document anatomy, variants, accessibility requirements, and usage guidelines. Include code examples and do/don't guidance. A component without documentation is a screenshot that engineers must reverse engineer.

- Design every state for every component.
- Document anatomy and variants.
- Include accessibility requirements.
- Provide code examples.
- Define when not to use the component.

### F8.3 Patterns and guidelines

<a id="f8-3-patterns-and-guidelines"></a>

Patterns are reusable solutions to recurring problems: empty states, error recovery, confirmation, filtering, and navigation. Guidelines explain when to use a pattern and when to deviate.

Patterns should be validated with research, not invented in isolation. A pattern that works in one product may not transfer to another context. Document the evidence and the limitations.

- Document recurring patterns.
- Explain when to use and when not to use.
- Validate patterns with research.
- Version patterns and communicate changes.

### F8.4 Governance and adoption

<a id="f8-4-governance-and-adoption"></a>

A design system without governance becomes a museum. Assign owners, define a contribution process, review changes, and measure adoption. Communicate changes through release notes and migration guides.

Adoption is a product problem, not a mandate. Make the system easier to use than the alternative. Provide good documentation, working code examples, and support for teams migrating legacy interfaces.

- Assign system owners.
- Define a contribution process.
- Measure adoption.
- Communicate changes with migration guides.
- Deprecate components deliberately.

### F8.5 Chapter checklist

<a id="f8-5-chapter-checklist"></a>

- [ ] Semantic tokens are defined.
- [ ] Every component has every state.
- [ ] Accessibility is documented.
- [ ] Patterns have usage guidance.
- [ ] Governance and adoption are measured.

## Foundations - Chapter 9: Ethics, trust, and dark patterns

<a id="foundations-chapter-9-ethics-trust-and-dark-patterns"></a>

Products shape behavior. That power creates responsibility. Ethical design is not only about avoiding illegal manipulation; it is about respecting user autonomy, being honest about trade-offs, and avoiding patterns that benefit the business at the user's expense.

Trust is the compound interest of ethical decisions. It is built slowly through consistency and transparency, and it is destroyed quickly by deception. This chapter provides a vocabulary for recognizing and resisting dark patterns.

### F9.1 What makes a pattern dark

<a id="f9-1-what-makes-a-pattern-dark"></a>

A dark pattern is a design that manipulates users into actions they would not choose if the options were presented clearly and honestly. Common examples include hidden costs, forced continuity, difficult cancellation, fake urgency, confirm-shaming, and privacy zoning.

The test is not whether the pattern increases conversion. It is whether the user would choose the same action if the interface were neutral. If the answer is no, the pattern is exploiting rather than persuading.

- Hidden costs and sneaky fees.
- Forced continuity and difficult cancellation.
- Fake countdowns and scarcity.
- Confirm-shaming and preselected options.
- Privacy zoning and confusing consent.
- Roach motel and trick questions.

### F9.2 Consent and transparency

<a id="f9-2-consent-and-transparency"></a>

Consent must be informed, specific, and freely given. Bundled consent is not consent. Preselected checkboxes are not consent. A privacy policy that no one can read does not produce informed consent.

Transparency means explaining what data is collected, why, who it is shared with, and how long it is kept. It also means explaining the consequences of an action before the user takes it, especially for irreversible or financial decisions.

- Make consent specific and unbundled.
- Do not preselect optional consent.
- Explain data use in plain language.
- Disclose consequences before action.
- Provide a way to withdraw consent.

### F9.3 Respecting autonomy

<a id="f9-3-respecting-autonomy"></a>

Respecting autonomy means giving users control over their experience, their data, and their attention. It means making cancellation as easy as signup, providing export and deletion, and avoiding manipulative urgency.

Autonomy also means allowing users to make choices the business would not prefer. A product that only offers the path the business wants is not respecting autonomy; it is engineering compliance.

- Make cancellation as easy as signup.
- Provide data export and deletion.
- Avoid false urgency.
- Allow users to skip onboarding.
- Respect notification preferences.

### F9.4 Building trust

<a id="f9-4-building-trust"></a>

Trust is built through competence, honesty, and consistency. Competence means the product works. Honesty means the product does not mislead. Consistency means the product behaves predictably across time and states.

Trust is also built through evidence: security practices, transparency reports, clear policies, and responsive support. A trust center is not a substitute for good behavior, but it communicates the behavior that exists.

- Make the product work reliably.
- Be honest about limitations and pricing.
- Behave predictably across states.
- Publish clear policies.
- Respond to incidents openly.

### F9.5 Ethical review in practice

<a id="f9-5-ethical-review-in-practice"></a>

Ethical review is a lightweight process that asks whether a design respects autonomy, avoids harm, and is honest. It can be a checklist in design critique, a question in product review, or a dedicated review for high-risk features.

The review should consider vulnerable users, unintended consequences, and long-term effects. A pattern that is harmless for an expert may be harmful for a first-time user or a person in crisis.

- Review high-risk flows for dark patterns.
- Consider vulnerable users.
- Assess long-term effects.
- Document ethical trade-offs.
- Provide an escalation path for concerns.

### F9.6 Chapter checklist

<a id="f9-6-chapter-checklist"></a>

- [ ] No hidden costs or forced continuity.
- [ ] Consent is specific and unbundled.
- [ ] Cancellation is as easy as signup.
- [ ] Data export and deletion are available.
- [ ] Ethical trade-offs are documented.

## Foundations - Chapter 10: Product thinking and trade-offs

<a id="foundations-chapter-10-product-thinking-and-trade-offs"></a>

Product thinking is the discipline of connecting user problems to business outcomes through designed interventions. It requires understanding the job to be done, choosing a narrow scope, defining success, and making trade-offs explicit.

No product can optimize everything. Speed, depth, simplicity, power, privacy, and cost compete. A mature team names the trade-off, chooses deliberately, and measures the consequence.

### F10.1 Jobs to be done

<a id="f10-1-jobs-to-be-done"></a>

A job to be done describes the progress a user is trying to make in a situation. It is stable in a way that features are not. People do not want a drill; they want a hole. They do not want a word processor; they want to communicate an idea.

Job statements should include the situation, the motivation, and the expected outcome. 'When I am preparing a client proposal under time pressure, I want to reuse approved content, so I can deliver faster without legal risk.' That statement is specific, actionable, and testable.

- Describe the situation, motivation, and outcome.
- Focus on progress, not features.
- Validate the job with interviews.
- Use the job to evaluate scope.

### F10.2 Scope and sequencing

<a id="f10-2-scope-and-sequencing"></a>

Scope is the set of outcomes the product commits to deliver in a period. Good scope is small enough to finish and large enough to matter. Sequencing is the order in which outcomes are delivered, chosen to maximize learning and reduce risk.

Cut scope by outcome, not by feature count. A smaller number of complete outcomes is better than a larger number of half-built features. Define what will not be built and why, so that the team does not relitigate the decision every sprint.

- Define outcomes, not feature lists.
- Cut scope by outcome.
- Sequence for learning and risk.
- Document non-goals.

### F10.3 Trade-offs and decision quality

<a id="f10-3-trade-offs-and-decision-quality"></a>

Every significant decision involves trade-offs. A team that does not name them will make the trade-off implicitly, often in favor of the loudest voice or the shortest-term metric. Naming the trade-off makes the decision auditable.

A good decision record includes context, options, decision, consequences, evidence, and a review date. It does not need to be long. It needs to be honest about uncertainty and clear about who decided.

- Name the trade-off explicitly.
- Consider at least two alternatives.
- Record the decision and consequences.
- Set a review date.
- Separate reversible from irreversible decisions.

### F10.4 Outcomes over output

<a id="f10-4-outcomes-over-output"></a>

Output is what the team produces. Outcomes are what changes for users or the business. A team can ship every feature on the roadmap and still fail if the outcomes do not improve. Tracking output creates the illusion of progress.

Measure outcomes at the level of user behavior: activation, retention, task completion, error rate, and support contacts. Use output metrics only as leading indicators, not as goals.

- Define the outcome before the output.
- Measure user behavior, not feature count.
- Use output metrics as leading indicators.
- Review outcomes quarterly.

### F10.5 Continuous discovery

<a id="f10-5-continuous-discovery"></a>

Product discovery is not a phase. It is a continuous practice of talking to users, reviewing evidence, and testing assumptions. Teams that stop discovering eventually build for an outdated mental model.

Weekly touchpoints with users, regular metric reviews, and small experiments keep the team connected to reality. Discovery does not require a large research team; it requires a habit.

- Talk to users weekly.
- Review metrics weekly.
- Test assumptions with small experiments.
- Share findings broadly.
- Update the roadmap based on evidence.

### F10.6 Chapter checklist

<a id="f10-6-chapter-checklist"></a>

- [ ] The job to be done is documented.
- [ ] Scope is defined by outcomes and non-goals.
- [ ] Trade-offs are named.
- [ ] Outcomes are measured separately from output.
- [ ] Discovery is continuous.

## Foundations - Chapter 11: Research synthesis and decision-making

<a id="foundations-chapter-11-research-synthesis-and-decision-making"></a>

Research produces raw observations, not decisions. Synthesis turns those observations into themes, and decision-making turns themes into action. The gap between a study and a shipped change is usually not a lack of data but a lack of synthesis and ownership.

This chapter covers synthesis methods, evidence strength, decision records, and the communication practices that keep research from becoming theater. It is written for teams that want research to change the product, not only to decorate a deck.

### F11.1 Synthesis methods

<a id="f11-1-synthesis-methods"></a>

Affinity mapping groups observations into themes by similarity. Thematic analysis goes further and names the mechanism behind each theme. Journey mapping places observations in sequence and reveals where friction accumulates. The method should match the question, not the researcher's preference.

Synthesis is iterative. Read the data, group it, name the groups, test the names against the data, and revise. Do not stop at the first set of themes; the first pass usually reflects the discussion guide rather than the participants' experience.

- Use affinity mapping to find patterns across observations.
- Use thematic analysis to name mechanisms.
- Use journey mapping to locate friction in sequence.
- Test themes against negative cases.
- Keep raw evidence attached to every claim.

### F11.2 Evidence strength

<a id="f11-2-evidence-strength"></a>

Not all findings are equal. A pattern observed across twelve participants is stronger than a preference expressed by one. A behavior observed in a real task is stronger than a stated intention. A finding that changes a decision is more valuable than a finding that confirms the team's existing plan.

Label findings by confidence: high, medium, or low. High confidence means multiple observations from representative users in realistic tasks. Medium means some observations with plausible mechanisms. Low means a single observation or a hypothesis worth testing.

- Label findings by confidence.
- Separate observation from interpretation.
- Prefer behavior over stated preference.
- Look for negative cases that disconfirm the theme.
- State what would change your mind.

### F11.3 Decision records

<a id="f11-3-decision-records"></a>

A decision record connects research to action. It states the decision, the evidence, the alternatives considered, the consequences, and the review date. It is short enough to read in five minutes and specific enough to audit later.

Decision records prevent the team from relitigating the same choice every quarter. They also reveal when a decision was based on weak evidence, which is useful when the decision needs revisiting.

- Record the decision and the evidence.
- List alternatives considered.
- State consequences and trade-offs.
- Set a review date.
- Name the decision owner.

### F11.4 Communicating findings

<a id="f11-4-communicating-findings"></a>

Research findings must be communicated in the language of the decision maker. A thirty-slide deck of observations will not change a roadmap. A one-page brief with three findings, two implications, and one recommendation will.

Lead with the decision, not the method. State what the team should do, why, and what evidence supports it. Put the method and limitations in an appendix. Invite disagreement and record the decision.

- Lead with the decision.
- Limit the brief to one page.
- Separate findings from implications.
- Invite disagreement.
- Record the decision and owner.

### F11.5 Avoiding research theater

<a id="f11-5-avoiding-research-theater"></a>

Research theater is the practice of conducting studies to validate a decision that has already been made. It consumes time, creates the appearance of rigor, and teaches the organization that research does not matter.

Avoid it by defining the decision before the study, stating what result would change the plan, and being willing to cancel or change the study if the decision is already fixed. If the decision is fixed, say so and do not run a study.

- Define the decision before the study.
- State what result would change the plan.
- Do not run a study to validate a fixed decision.
- Publish the decision and the evidence.
- Track whether research changed the product.

### F11.6 Chapter checklist

<a id="f11-6-chapter-checklist"></a>

- [ ] The research question is tied to a decision.
- [ ] Findings are labeled by confidence.
- [ ] Negative cases were sought.
- [ ] The brief leads with the decision.
- [ ] A decision record exists with an owner and review date.
