# Volume 9 - Process

<a id="volume-9-process"></a>

This volume describes how the work moves from discovery to operation. It is written for teams that want a repeatable system rather than heroics. Each chapter includes practices, artifacts, and a checklist that can be adapted to the team's size and risk profile.

## Process - Chapter 1: Discovery

<a id="process-chapter-1-discovery"></a>

Discovery reduces uncertainty about the problem, the user, and the context before the team commits to a solution. It is not a phase that produces a document; it is a practice that continues through delivery.

Good discovery produces evidence, not opinions. It answers questions about who the user is, what they are trying to do, what blocks them, and what they currently do instead. The output is a shared understanding that shapes scope and design.

### P1.1 Framing the problem

<a id="p1-1-framing-the-problem"></a>

Start with a problem statement that is specific enough to be tested. 'Users cannot find approved content when preparing a proposal' is better than 'the search is bad'. The statement should describe the situation, the user, and the barrier.

Write the problem from the user's perspective, not the organization's. Avoid embedding a solution in the problem statement. If the statement presupposes a feature, the team has already narrowed the solution space before understanding the problem.

- Describe situation, user, and barrier.
- Avoid solution language.
- Make it testable.
- Connect it to a business outcome.

### P1.2 Generative research

<a id="p1-2-generative-research"></a>

Generative research explores the problem space: how users think, what they do, what frustrates them, and what they value. Interviews, observations, and diary studies are common methods. The goal is to build a mental model, not to validate a feature.

Ask about past behavior rather than hypothetical preferences. People are poor at predicting what they will do but good at describing what they did. Probe for specifics, contradictions, and workarounds.

- Ask about past behavior.
- Probe for specifics and workarounds.
- Include non-users and switchers.
- Record and transcribe sessions.
- Synthesize themes with evidence.

### P1.3 Assumption mapping

<a id="p1-3-assumption-mapping"></a>

Every product idea rests on assumptions: that the problem exists, that it is painful enough, that users will pay, that the solution is feasible, that the channel will reach them. Assumption mapping makes these beliefs explicit and prioritizes them by risk.

For each assumption, define the evidence that would confirm or refute it. Test the riskiest assumptions first with the cheapest method. Do not build a feature to test an assumption that can be tested with an interview or a landing page.

- List assumptions by category.
- Rank by risk and evidence gap.
- Define the cheapest test.
- Run tests before building.
- Update the map as evidence arrives.

### P1.4 Opportunity sizing

<a id="p1-4-opportunity-sizing"></a>

Opportunity sizing estimates the value of solving a problem. It combines the number of affected users, the frequency of the problem, the intensity of the pain, and the business value of the outcome. Sizing is a forecast, not a fact.

Use multiple methods to triangulate: analytics, interviews, support volume, market data, and willingness to pay. Document the assumptions behind the estimate and revisit it as evidence accumulates.

- Estimate affected users and frequency.
- Assess pain intensity.
- Triangulate with multiple sources.
- Document assumptions.
- Revisit as evidence arrives.

### P1.5 Discovery outputs

<a id="p1-5-discovery-outputs"></a>

The outputs of discovery are artifacts that support decisions: a problem brief, personas or job statements, a journey map, an opportunity solution tree, and a prioritized assumption list. They should be concise and evidence-linked.

Share findings broadly. Discovery that stays in a researcher's laptop does not change the product. Present findings in a format that decision makers can use, with clear implications and open questions.

- Problem brief.
- Job statements and personas.
- Journey map.
- Opportunity solution tree.
- Prioritized assumptions.

### P1.6 Chapter checklist

<a id="p1-6-chapter-checklist"></a>

- [ ] The problem statement is specific and testable.
- [ ] At least five user conversations have been completed.
- [ ] Assumptions are listed and ranked.
- [ ] The riskiest assumption has a test plan.
- [ ] Findings are shared with the team.

## Process - Chapter 2: Definition and prioritization

<a id="process-chapter-2-definition-and-prioritization"></a>

Definition turns insight into a committed scope. Prioritization decides what to do first. Both are political as well as analytical: they allocate attention, which is the scarcest resource in a product team.

A good definition is narrow enough to build and wide enough to matter. A good prioritization is explicit about trade-offs and stable long enough for the team to finish something.

### P2.1 Writing the brief

<a id="p2-1-writing-the-brief"></a>

A product brief connects the problem to the outcome and the scope. It includes the target user, the job, the desired outcome, the success metric, the non-goals, and the constraints. It should be one to two pages.

The brief is a living document, not a contract. It should be updated when evidence changes the understanding of the problem. Version it and record why it changed.

- Target user and context.
- Job to be done.
- Desired outcome and metric.
- Scope and non-goals.
- Constraints and dependencies.

### P2.2 Prioritization frameworks

<a id="p2-2-prioritization-frameworks"></a>

Prioritization frameworks are tools for making trade-offs explicit, not formulas for avoiding judgment. RICE, opportunity scoring, and weighted scoring can help, but they can also create false precision. Use them to structure conversation, not to replace it.

Prioritize by user impact, frequency, evidence strength, risk, and effort. Consider the cost of delay and the cost of inaction. A small improvement to a daily task can be worth more than a large improvement to a rare task.

- Score by impact, confidence, and effort.
- Consider frequency and affected users.
- Account for risk and dependencies.
- Revisit priorities as evidence changes.
- Avoid false precision.

### P2.3 Roadmaps and outcomes

<a id="p2-3-roadmaps-and-outcomes"></a>

A roadmap communicates direction and sequence, not a fixed list of features. Outcome-based roadmaps describe the problems to solve and the results to achieve, with features as hypotheses. This gives the team flexibility to change the solution while preserving the goal.

Separate the now, next, and later horizons. Commit only to the now. Communicate confidence levels and dependencies. Update the roadmap when evidence changes the plan.

- Describe outcomes, not only features.
- Separate now, next, and later.
- Communicate confidence and dependencies.
- Update based on evidence.
- Avoid dates without confidence.

### P2.4 Saying no

<a id="p2-4-saying-no"></a>

Scope discipline is the ability to say no to good ideas that do not serve the current outcome. Every addition dilutes attention and increases the cost of change. A roadmap without explicit non-goals will absorb every request.

Say no with a reason and a path. Explain why the idea does not fit the current scope, where it is recorded, and when it will be reconsidered. This preserves relationships and prevents the team from being seen as unhelpful.

- Record every request.
- Explain why it does not fit now.
- Provide a path for reconsideration.
- Protect the team from scope creep.
- Review the backlog quarterly.

### P2.5 Chapter checklist

<a id="p2-5-chapter-checklist"></a>

- [ ] The brief has a user, job, outcome, metric, and non-goals.
- [ ] Priorities are explicit and trade-offs are named.
- [ ] The roadmap is outcome-based.
- [ ] Non-goals are documented.
- [ ] The team can explain why the top three items are the top three.

## Process - Chapter 3: Design

<a id="process-chapter-3-design"></a>

Design is the translation of understanding into an interface. It includes information architecture, interaction design, visual design, content design, and accessibility. The goal is not a beautiful screen but a supported task.

Good design is testable. Every significant decision should be expressed as a hypothesis that can be validated with users before the team invests in implementation.

### P3.1 Information architecture

<a id="p3-1-information-architecture"></a>

Information architecture determines how content is organized, labeled, and connected. It is the skeleton of the product. A beautiful interface on a confusing structure is still confusing.

Use card sorting, tree testing, and search-log analysis to validate structure. Prefer user vocabulary over internal taxonomy. Keep the hierarchy shallow and the labels specific.

- Organize by user goal.
- Validate with card sorting and tree testing.
- Use user vocabulary.
- Keep hierarchy shallow.
- Design for search as well as browse.

### P3.2 Interaction design

<a id="p3-2-interaction-design"></a>

Interaction design defines how users move through tasks: what happens when they act, how the system responds, and how they recover from errors. It is where the laws and states in this manual become concrete.

Design the full state coverage, not only the happy path. Define loading, empty, error, permission, offline, and destructive states. Write the copy and the transitions before implementation.

- Design all states.
- Write the copy deck.
- Define transitions and focus.
- Handle errors and recovery.
- Test with prototypes.

### P3.3 Visual design and hierarchy

<a id="p3-3-visual-design-and-hierarchy"></a>

Visual design creates hierarchy, establishes brand, and supports comprehension. It is not decoration. Every visual choice should communicate meaning: what is most important, what is related, what is actionable, and what is disabled.

Use proximity, similarity, contrast, and alignment deliberately. Establish a type scale and spacing scale. Test hierarchy at a glance and in grayscale. Ensure that visual emphasis matches task priority.

- Establish a type and spacing scale.
- Use hierarchy to guide attention.
- Test in grayscale.
- Ensure contrast and accessibility.
- Keep visual language consistent.

### P3.4 Prototyping and testing

<a id="p3-4-prototyping-and-testing"></a>

Prototypes are tools for learning, not deliverables. Choose the lowest fidelity that answers the question. Paper sketches test structure; interactive prototypes test flow; high-fidelity prototypes test visual hierarchy and copy.

Test with real users before investing in implementation. Five participants can reveal most major usability problems in a single flow. Record findings, prioritize by severity, and iterate.

- Match fidelity to the question.
- Test with representative users.
- Test the full task, not only screens.
- Record findings with evidence.
- Iterate before building.

### P3.5 Chapter checklist

<a id="p3-5-chapter-checklist"></a>

- [ ] The information architecture is validated.
- [ ] All states are designed and documented.
- [ ] The copy deck is written.
- [ ] Accessibility is considered from the start.
- [ ] The prototype was tested with users.

## Process - Chapter 4: Delivery

<a id="process-chapter-4-delivery"></a>

Delivery is the discipline of turning design into working software without accumulating unreasonable risk. It includes estimation, decomposition, branching, review, testing, and release. The goal is a sustainable flow of small, verifiable changes.

Good delivery is boring. It avoids heroics, protects quality, and makes progress visible. It treats deployment as a routine event rather than a ceremony.

### P4.1 Decomposition and estimation

<a id="p4-1-decomposition-and-estimation"></a>

Large, vague items hide risk. Decompose work into units that can be completed in one to three days. Each unit should produce a testable increment of behavior. Estimation improves when the unit is small enough to understand.

Use historical velocity rather than intuition. Give ranges rather than single points. Re-estimate at milestones as learning accumulates. Separate effort from elapsed time, especially when dependencies are involved.

- Decompose into one-to-three-day units.
- Use historical data.
- Give ranges and confidence.
- Re-estimate at milestones.
- Separate effort from elapsed time.

### P4.2 Branching and review

<a id="p4-2-branching-and-review"></a>

Protect the main branch and use short-lived feature branches. Every change should go through a pull request with at least one reviewer and passing checks. Keep pull requests small enough to review in under thirty minutes.

Code review is a quality and knowledge-sharing practice, not a gate for its own sake. Review for correctness, security, readability, tests, and accessibility. Provide constructive feedback and avoid stylistic nitpicking that does not matter.

- Protect the main branch.
- Use short-lived branches.
- Require one approval and passing checks.
- Keep pull requests small.
- Review for correctness, security, and accessibility.

### P4.3 Testing strategy

<a id="p4-3-testing-strategy"></a>

Testing is a portfolio. Unit tests cover business logic, integration tests cover contracts, end-to-end tests cover critical journeys, and manual testing covers exploratory risk. The mix depends on the product and the risk.

Prioritize tests for the highest-risk and highest-value paths. Do not chase coverage numbers without considering assertion quality. Flaky tests erode trust; fix or remove them quickly.

- Cover business logic with unit tests.
- Test API contracts with integration tests.
- Cover critical journeys end to end.
- Use manual testing for exploration.
- Fix flaky tests immediately.

### P4.4 Release engineering

<a id="p4-4-release-engineering"></a>

Release engineering makes deployment repeatable, observable, and reversible. It includes CI/CD, environment parity, database migrations, feature flags, and rollback. The goal is to make a boring release the default.

Use immutable artifacts and versioned releases. Deploy to staging automatically and to production with approval. Keep database changes backward-compatible for one release. Test rollback regularly.

- Automate the pipeline.
- Mirror production in staging.
- Keep migrations backward-compatible.
- Use feature flags for risky changes.
- Test rollback.

### P4.5 Chapter checklist

<a id="p4-5-chapter-checklist"></a>

- [ ] Work is decomposed into small units.
- [ ] Estimates use historical data.
- [ ] Pull requests are small and reviewed.
- [ ] The test portfolio covers risk.
- [ ] Rollback is tested.

## Process - Chapter 5: QA and release

<a id="process-chapter-5-qa-and-release"></a>

Quality assurance is the practice of providing evidence that the product works as intended before users depend on it. It is not a final gate; it is a continuous activity that starts with requirements and ends with monitoring.

Release is the moment of maximum risk. Preparation, rehearsal, and clear decision criteria reduce the chance of a bad release and the time to recover if one occurs.

### P5.1 Test planning

<a id="p5-1-test-planning"></a>

A test plan defines what will be tested, how, by whom, and with what data. It is derived from risk, not from a template. The highest-risk areas deserve the most thorough testing.

Include functional, integration, performance, security, accessibility, and recovery testing. Define entry and exit criteria. Document the test data and the environment requirements.

- Derive tests from risk.
- Cover functional and non-functional requirements.
- Define entry and exit criteria.
- Prepare realistic test data.
- Document environment requirements.

### P5.2 Regression and smoke testing

<a id="p5-2-regression-and-smoke-testing"></a>

Regression testing verifies that existing behavior still works after a change. Automate the critical paths and run them on every pull request. Smoke testing verifies that the core system works after deployment.

Keep the regression suite fast and reliable. A suite that takes hours will be skipped. Prioritize the tests that catch the most expensive defects.

- Automate critical regression paths.
- Keep the suite fast.
- Run smoke tests after deployment.
- Triage failures quickly.
- Remove obsolete tests.

### P5.3 Accessibility and performance QA

<a id="p5-3-accessibility-and-performance-qa"></a>

Accessibility and performance are release criteria, not optional checks. Test keyboard navigation, screen reader behavior, contrast, and zoom. Measure Core Web Vitals on mid-range devices and throttled networks.

Use automated tools as a supplement, not a substitute. Manual testing with assistive technology is essential. Track accessibility defects with the same severity as functional defects.

- Test keyboard and screen reader.
- Check contrast and zoom.
- Measure Core Web Vitals.
- Test on mid-range devices.
- Track defects with severity.

### P5.4 Release readiness

<a id="p5-4-release-readiness"></a>

Release readiness is a checklist and a decision. It covers functionality, monitoring, rollback, support, documentation, and communication. The decision should be explicit and recorded.

Define go/no-go criteria before the release window. If the criteria are not met, do not release. A delayed release is cheaper than a bad release, especially for products with paying users.

- Functionality is verified.
- Monitoring and alerting are live.
- Rollback is tested.
- Support is briefed.
- Documentation is updated.
- Go/no-go is recorded.

### P5.5 Chapter checklist

<a id="p5-5-chapter-checklist"></a>

- [ ] The test plan is risk-based.
- [ ] Regression tests are automated and fast.
- [ ] Accessibility and performance are verified.
- [ ] Release criteria are met.
- [ ] The go/no-go decision is recorded.

## Process - Chapter 6: Launch

<a id="process-chapter-6-launch"></a>

Launch is not a moment; it is a sequence. A good launch begins before the release and continues through the first days of observation. The goal is to deliver value to users while limiting the blast radius of unknown problems.

The best launch is a non-event: traffic shifts gradually, metrics stay within bounds, and the team watches for surprises. The worst launch is a big-bang deployment with no monitoring and no rollback.

### P6.1 Pre-launch

<a id="p6-1-pre-launch"></a>

Pre-launch is the final verification of readiness. It includes a full regression pass, a load test, a rollback rehearsal, a support briefing, and a communication plan. It is also the last chance to cut scope that is not ready.

Define the launch audience and the rollout stages. Prepare the status page, the support macros, and the incident response plan. Confirm that the on-call person knows the release is happening.

- Run full regression.
- Rehearse rollback.
- Brief support.
- Prepare communication.
- Confirm on-call coverage.

### P6.2 Rollout strategies

<a id="p6-2-rollout-strategies"></a>

Choose a rollout strategy that matches the risk. A canary release exposes a small percentage of traffic and compares metrics. A staged rollout by cohort limits the blast radius. A feature flag allows instant disablement.

Monitor the rollout closely. Define the metrics and thresholds that would trigger a pause or rollback. Do not let enthusiasm override the data. A rollout that looks healthy but has a support spike is not healthy.

- Choose the strategy based on risk.
- Define pause and rollback thresholds.
- Monitor metrics and support.
- Communicate progress.
- Do not skip the canary for high-risk changes.

### P6.3 Launch day

<a id="p6-3-launch-day"></a>

Launch day is an operational event, not a celebration. The team should be focused on monitoring, not on marketing. Have a war room or a shared channel, a clear incident commander, and a decision log.

Communicate early and honestly. If something goes wrong, tell users what happened, what is being done, and when to expect an update. Silence damages trust more than the incident itself.

- Monitor dashboards and alerts.
- Have an incident commander.
- Keep a decision log.
- Communicate early and honestly.
- Avoid unrelated changes during the window.

### P6.4 Post-launch

<a id="p6-4-post-launch"></a>

Post-launch is where learning happens. Review the metrics against the plan, collect user feedback, triage defects, and document what worked and what did not. Update the runbooks and the checklist.

Do not declare success too early. Some problems appear after a few days of usage. Watch retention, support contacts, and performance over a week before closing the launch.

- Review metrics against the plan.
- Collect user feedback.
- Triage and fix defects.
- Update runbooks.
- Watch for delayed effects.

### P6.5 Chapter checklist

<a id="p6-5-chapter-checklist"></a>

- [ ] Pre-launch checks are complete.
- [ ] The rollout strategy matches the risk.
- [ ] Monitoring and rollback are ready.
- [ ] Communication is prepared.
- [ ] Post-launch review is scheduled.

## Process - Chapter 7: Operations

<a id="process-chapter-7-operations"></a>

Operations is the ongoing practice of keeping the product available, performant, and secure. It includes observability, capacity planning, incident response, and continuous improvement. Operations is not a team; it is a responsibility shared by everyone who builds and runs the product.

Good operations makes the product boring in the best sense: predictable, observable, and recoverable. Bad operations turns every deployment into a gamble.

### P7.1 Observability

<a id="p7-1-observability"></a>

Observability is the ability to understand the system's state from its outputs. It requires logs, metrics, and traces, correlated by a shared request ID. Without observability, debugging is guesswork.

Instrument the critical journeys, not only the infrastructure. Track latency, error rate, saturation, and business outcomes. Scrub sensitive data. Create dashboards and alerts that lead to action.

- Collect logs, metrics, and traces.
- Correlate with a request ID.
- Scrub sensitive data.
- Alert on user impact.
- Link alerts to runbooks.

### P7.2 Capacity and cost

<a id="p7-2-capacity-and-cost"></a>

Capacity planning matches resources to demand. It includes traffic forecasting, autoscaling, database capacity, and third-party quotas. Running out of capacity during a traffic spike is an outage.

Cost is a capacity constraint. Track unit economics: cost per request, per user, per AI task. Set budgets and alerts. Optimize the largest cost drivers rather than chasing small savings.

- Forecast traffic and capacity.
- Configure autoscaling.
- Monitor database capacity.
- Track unit economics.
- Set budgets and alerts.

### P7.3 Incident response

<a id="p7-3-incident-response"></a>

Incident response is the practice of restoring service and learning from failure. It requires roles, communication, runbooks, and postmortems. The first priority is restoration, not root cause.

Assign an incident commander, a communications lead, and a technical lead. Keep a timeline. Communicate with users. After restoration, write a blameless postmortem with assigned actions.

- Assign roles.
- Keep a timeline.
- Communicate with users.
- Restore service first.
- Write a postmortem.

### P7.4 Continuous improvement

<a id="p7-4-continuous-improvement"></a>

Continuous improvement is the habit of reviewing operations, identifying toil and risk, and making small changes. It includes postmortem actions, error budget reviews, and architecture improvements.

Allocate time for improvement work. Track toil and automate repetitive tasks. Review the top incidents quarterly and invest in the changes that prevent recurrence.

- Review postmortem actions.
- Track toil.
- Automate repetitive tasks.
- Review incidents quarterly.
- Invest in prevention.

### P7.5 Chapter checklist

<a id="p7-5-chapter-checklist"></a>

- [ ] Observability covers critical journeys.
- [ ] Capacity and cost are monitored.
- [ ] Incident roles are assigned.
- [ ] Postmortems are completed.
- [ ] Improvement work is scheduled.

## Process - Chapter 8: Incident response and postmortems

<a id="process-chapter-8-incident-response-and-postmortems"></a>

Incidents are inevitable. The difference between a resilient team and a fragile one is not the absence of incidents but the speed and quality of response. Preparation, roles, and communication matter more than individual brilliance.

The goal of incident response is to restore service, preserve evidence, communicate honestly, and learn. The goal of a postmortem is to change the system so the incident does not repeat.

### P8.1 Severity and roles

<a id="p8-1-severity-and-roles"></a>

Define severity levels based on user impact, not on technical drama. A sev-1 is a broad outage or data loss; a sev-2 is significant degradation; a sev-3 is a minor issue. The severity determines the response.

Assign an incident commander who owns coordination, a technical lead who owns diagnosis, and a communications lead who owns user updates. Do not let everyone make changes at once.

- Define severity levels.
- Assign incident commander, technical lead, and communications lead.
- Establish a communication channel.
- Record a timeline.

### P8.2 Detection and triage

<a id="p8-2-detection-and-triage"></a>

Detection comes from monitoring, user reports, or internal observation. Triage determines severity, scope, and immediate actions. The first question is not why but what is affected and how to stop the bleeding.

Check the most recent change first. Deployments, configuration changes, and dependency failures are the most common causes. Use the request ID and the timeline to correlate.

- Check the most recent change.
- Determine scope and impact.
- Prioritize restoration.
- Preserve logs and evidence.

### P8.3 Mitigation and recovery

<a id="p8-3-mitigation-and-recovery"></a>

Mitigation reduces impact: roll back, scale out, disable a feature, fail over, or block traffic. Recovery restores normal service. The two are not the same; mitigation may be temporary while the root cause is fixed.

Communicate at every stage. Tell users what is happening, what they can do, and when to expect an update. Silence creates anxiety and support load.

- Choose the fastest mitigation.
- Communicate at every stage.
- Preserve evidence.
- Confirm recovery with metrics.

### P8.4 Postmortems

<a id="p8-4-postmortems"></a>

A postmortem is a blameless analysis of what happened, why, and how to prevent recurrence. It includes a timeline, impact, detection, response, contributing factors, and action items with owners.

Focus on systemic causes rather than individual mistakes. If a person made an error, ask what in the system allowed the error and why it was not caught. Assign concrete actions and track them to completion.

- Schedule within a few days.
- Reconstruct the timeline.
- Identify contributing factors without blame.
- Assign actions with owners.
- Share broadly.

### P8.5 Learning and drills

<a id="p8-5-learning-and-drills"></a>

Learning requires rehearsal. Run tabletop exercises for realistic scenarios, test rollback and restore, and review the results. A plan that has never been exercised is a hypothesis.

Track the completion of postmortem actions. If actions are not completed, the same incident will recur. Review the top incidents quarterly and invest in prevention.

- Run tabletop exercises.
- Test rollback and restore.
- Track action completion.
- Review incidents quarterly.
- Invest in prevention.

### P8.6 Chapter checklist

<a id="p8-6-chapter-checklist"></a>

- [ ] Severity levels are defined.
- [ ] Roles are assigned.
- [ ] Mitigation and recovery are distinguished.
- [ ] Postmortems are blameless and tracked.
- [ ] Drills are scheduled.

## Process - Chapter 9: Growth and retention

<a id="process-chapter-9-growth-and-retention"></a>

Growth is the result of delivering value to more users, not the result of adding features. Retention is the result of continuing to deliver value over time. A product that retains poorly cannot grow sustainably.

Growth work should start with the core value loop: does the product deliver something users come back for? Acquisition tactics amplify a product; they do not fix one.

### P9.1 Activation and first value

<a id="p9-1-activation-and-first-value"></a>

Activation is the point at which a new user first experiences meaningful value. It is the strongest leading indicator of retention. Define the activation moment precisely and instrument it.

Reduce the time to first value. Remove steps that do not contribute to the outcome. Use progressive onboarding, sensible defaults, and templates. Measure the percentage of new users who reach the moment.

- Define the activation moment.
- Instrument the funnel.
- Reduce time to first value.
- Remove non-essential steps.
- Measure activation by cohort.

### P9.2 Retention and habit

<a id="p9-2-retention-and-habit"></a>

Retention measures whether users return. It is influenced by the value of the product, the frequency of the need, and the presence of alternatives. A retention curve that flattens indicates a stable core.

Segment retention by acquisition channel, device, and user type. A blended average can hide a declining core. Improve the product before adding retention tactics; notifications cannot save a product that does not deliver value.

- Segment retention by cohort.
- Identify the stable core.
- Improve the core value loop.
- Use notifications sparingly.
- Measure voluntary and involuntary churn.

### P9.3 Referral and network effects

<a id="p9-3-referral-and-network-effects"></a>

Referral grows a product when users have a reason to invite others and the invitation is easy. The best referral programs reward both sides and align with the product's value. Forced or deceptive referral programs damage trust.

Network effects exist when the product becomes more valuable as more people use it. Not every product has network effects; do not manufacture them. Design collaboration and sharing features only where they add real value.

- Make referral easy and valuable.
- Reward both sides.
- Avoid deceptive mechanics.
- Build network effects only where they add value.
- Measure referral quality, not only volume.

### P9.4 Monetization and pricing

<a id="p9-4-monetization-and-pricing"></a>

Pricing is a product decision. It communicates value, segments users, and funds the business. Price should be tied to the value delivered, not only to the cost of delivery. Test pricing with real users and real willingness to pay.

Avoid dark patterns in pricing: hidden fees, fake discounts, forced continuity, and difficult cancellation. Transparent pricing builds trust and reduces churn. Offer a clear free or entry tier when it serves acquisition and activation.

- Tie price to value.
- Test willingness to pay.
- Disclose all fees.
- Make cancellation easy.
- Offer a clear entry tier.

### P9.5 Metrics for growth

<a id="p9-5-metrics-for-growth"></a>

Growth metrics should be balanced: acquisition, activation, retention, revenue, and referral. A single metric can be gamed. Track cohorts, not only aggregates. Separate voluntary and involuntary churn.

Avoid vanity metrics such as total signups or page views without context. Use metrics that inform decisions: activation rate, retention by cohort, revenue per user, and referral rate. Pair every growth metric with a quality guardrail.

- Balance acquisition, activation, retention, revenue, and referral.
- Track cohorts.
- Separate voluntary and involuntary churn.
- Pair growth with quality guardrails.
- Retire vanity metrics.

### P9.6 Chapter checklist

<a id="p9-6-chapter-checklist"></a>

- [ ] The activation moment is defined and instrumented.
- [ ] Retention is segmented by cohort.
- [ ] Referral is aligned with value.
- [ ] Pricing is transparent.
- [ ] Growth metrics have guardrails.

## Process - Chapter 10: Continuous improvement

<a id="process-chapter-10-continuous-improvement"></a>

Continuous improvement is the discipline of learning from evidence and changing the system. It requires a steady cadence of review, a safe environment for bad news, and a willingness to retire work that no longer serves the outcome.

Improvement is not a project with an end date. It is a set of habits: retrospectives, metric reviews, postmortems, and small experiments. The goal is to make the system better at producing good outcomes.

### P10.1 Retrospectives

<a id="p10-1-retrospectives"></a>

A retrospective is a structured review of what went well, what did not, and what to change. It should be blameless and action-oriented. The output is a small number of concrete changes with owners.

Vary the format to avoid fatigue. Focus on the system, not on individuals. Follow up on previous actions. If the same issue recurs, escalate it rather than repeating the same conversation.

- Hold retrospectives regularly.
- Keep them blameless.
- Produce concrete actions with owners.
- Follow up on previous actions.
- Escalate recurring issues.

### P10.2 Metric reviews

<a id="p10-2-metric-reviews"></a>

Metric reviews connect the numbers to decisions. Review the primary metrics, the guardrails, and the trends. Ask what changed, why, and what to do next. Avoid drowning in dashboards.

Segment by cohort and channel. Look for divergences between segments. Investigate anomalies rather than dismissing them. Document the interpretation and the decision.

- Review primary metrics and guardrails.
- Segment by cohort and channel.
- Investigate anomalies.
- Document interpretation and decisions.
- Retire unused metrics.

### P10.3 Experimentation cadence

<a id="p10-3-experimentation-cadence"></a>

A regular experimentation cadence builds learning. Prioritize experiments by expected information value and cost. Run them long enough to reach significance. Document the result and the decision.

Not every decision needs an experiment. Use experiments when the change is significant, measurable, and uncertain. Use qualitative research when the question is about understanding rather than magnitude.

- Maintain an experiment backlog.
- Prioritize by information value.
- Pre-register the decision rule.
- Run long enough for significance.
- Document results.

### P10.4 Technical debt and refactoring

<a id="p10-4-technical-debt-and-refactoring"></a>

Technical debt is the future cost of quick decisions. Some debt is strategic; some is negligence. The difference is whether the team has a plan to repay it and whether the interest is visible.

Track debt explicitly. Allocate a portion of each cycle to reduction. Prioritize debt that slows delivery, causes incidents, or blocks accessibility and security. Avoid large rewrites unless the cost of change is prohibitive.

- Track debt explicitly.
- Allocate time for reduction.
- Prioritize high-interest debt.
- Avoid large rewrites.
- Measure the cost of change.

### P10.5 Knowledge management

<a id="p10-5-knowledge-management"></a>

Knowledge management preserves what the team learns. It includes documentation, decision records, runbooks, and onboarding materials. Good documentation reduces bus factor and speeds recovery.

Write documentation for the reader, not for the author. Keep it close to the code or the workflow. Review it quarterly. Treat outdated documentation as a defect.

- Document decisions and architecture.
- Maintain runbooks.
- Keep onboarding materials current.
- Review quarterly.
- Treat outdated docs as defects.

### P10.6 Chapter checklist

<a id="p10-6-chapter-checklist"></a>

- [ ] Retrospectives produce actions.
- [ ] Metric reviews inform decisions.
- [ ] Experiments have a cadence.
- [ ] Technical debt is tracked.
- [ ] Documentation is current.

## Process - Chapter 11: Delivery metrics and review cadence

<a id="process-chapter-11-delivery-metrics-and-review-cadence"></a>

Delivery metrics answer a simple question: is work flowing predictably and safely? They are not a productivity score for individuals. Used well, they reveal bottlenecks, queues, and risk. Used badly, they create gaming and anxiety.

This chapter covers the four DORA metrics, work in progress, cycle time, predictability, and the review cadence that turns measurement into improvement.

### P11.1 The four DORA metrics

<a id="p11-1-the-four-dora-metrics"></a>

Deployment frequency measures how often the team releases. Lead time for changes measures how long a commit takes to reach production. Change failure rate measures the percentage of deployments that cause degradation. Mean time to recovery measures how quickly service is restored after an incident.

These metrics are leading indicators of organizational performance, not individual performance. A team with high deployment frequency but a high change failure rate is releasing risk, not value. A team with low lead time but poor recovery is fragile.

- Track deployment frequency, lead time, change failure rate, and MTTR.
- Segment by service and team, not by individual.
- Pair speed metrics with stability metrics.
- Review trends, not single weeks.

### P11.2 Work in progress and cycle time

<a id="p11-2-work-in-progress-and-cycle-time"></a>

Work in progress is the amount of started but unfinished work. High WIP increases context switching, delays feedback, and hides bottlenecks. Limiting WIP exposes the constraint and improves flow.

Cycle time is the elapsed time from start to finish. It is more actionable than velocity because it includes waiting, review, and QA. Measure the distribution, not only the average, because the tail is where predictability dies.

- Limit work in progress per person and per team.
- Measure cycle time from start to done.
- Segment by work type.
- Reduce waiting, not only active work.

### P11.3 Predictability

<a id="p11-3-predictability"></a>

Predictability is the consistency of delivery against a commitment. It is not the same as speed. A team that commits to five items and delivers five is more predictable than a team that commits to ten and delivers six.

Improve predictability by breaking work down, reducing dependencies, and making blockers visible. Do not improve it by sandbagging estimates or hiding unfinished work.

- Compare committed versus delivered scope.
- Make blockers visible.
- Break work into smaller units.
- Avoid sandbagging.

### P11.4 Review cadence

<a id="p11-4-review-cadence"></a>

Metrics without a review cadence are decoration. Review delivery metrics weekly at the team level, monthly at the program level, and quarterly with leadership. Use the review to identify one constraint and one experiment.

The review should be blameless and action-oriented. If the same bottleneck appears for three consecutive reviews, escalate it rather than repeating the same conversation.

- Review weekly, monthly, and quarterly.
- Identify one constraint per review.
- Assign one experiment per constraint.
- Escalate recurring bottlenecks.

### P11.5 Chapter checklist

<a id="p11-5-chapter-checklist"></a>

- [ ] The four DORA metrics are tracked.
- [ ] WIP is limited.
- [ ] Cycle time is measured by work type.
- [ ] Predictability is compared with commitments.
- [ ] A review cadence exists and is attended.

## Process - Chapter 12: Team topology and ownership

<a id="process-chapter-12-team-topology-and-ownership"></a>

Team topology determines how work flows and where ownership lives. A team organized around components creates handoffs and local optimization. A team organized around a value stream can deliver end-to-end and own the outcome.

This chapter covers team types, ownership boundaries, and the practices that prevent diffusion of responsibility. It is written for leaders who are designing or redesigning a product organization.

### P12.1 Team types

<a id="p12-1-team-types"></a>

Stream-aligned teams own a slice of the user journey end to end. Platform teams provide internal services that multiple stream-aligned teams consume. Enabling teams help other teams adopt a capability. Complicated-subsystem teams own a specialized component that requires deep expertise.

Most organizations need a mix. The mistake is to create too many enabling or subsystem teams, which creates handoffs, or to treat every function as a platform, which creates bottlenecks.

- Organize around value streams where possible.
- Keep platform teams small and service-oriented.
- Use enabling teams temporarily, not permanently.
- Avoid component teams with no end-to-end ownership.

### P12.2 Ownership boundaries

<a id="p12-2-ownership-boundaries"></a>

Ownership requires a named owner, a defined boundary, and the authority to make changes within it. A boundary without authority is a suggestion. A team without a boundary will collide with other teams.

Define ownership for code, data, interfaces, and operational metrics. Document the boundary in a team charter and review it when the organization changes.

- Assign a named owner for every capability.
- Define the boundary in writing.
- Give the owner authority to change it.
- Review boundaries after reorganizations.

### P12.3 Collaboration contracts

<a id="p12-3-collaboration-contracts"></a>

Teams collaborate through explicit contracts: APIs, service-level objectives, documentation, and escalation paths. Implicit contracts create friction and blame when something breaks.

A collaboration contract should define what is provided, what is expected, how changes are communicated, and how conflicts are resolved. Keep it lightweight and review it regularly.

- Define interfaces and SLOs between teams.
- Document the expected behavior.
- Communicate changes in advance.
- Define an escalation path.

### P12.4 Avoiding diffusion of responsibility

<a id="p12-4-avoiding-diffusion-of-responsibility"></a>

When everyone is responsible, no one is responsible. Diffusion appears as unowned bugs, ambiguous roadmaps, and decisions that are repeatedly reopened. The fix is not more process but clearer ownership.

Audit ownership quarterly. For each capability, ask who can approve a change, who is paged when it fails, and who decides the roadmap. If the answer is 'the team', name a person or a role.

- Audit ownership quarterly.
- Name a person or role, not only a team.
- Define who is paged for each service.
- Escalate unowned capabilities.

### P12.5 Chapter checklist

<a id="p12-5-chapter-checklist"></a>

- [ ] Every capability has a named owner.
- [ ] Team boundaries are documented.
- [ ] Interfaces and SLOs exist between teams.
- [ ] On-call ownership is explicit.
- [ ] Ownership is reviewed quarterly.
