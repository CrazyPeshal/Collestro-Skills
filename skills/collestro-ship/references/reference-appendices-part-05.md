# Volume 10 - Reference Appendices (Part 5 of 5)

## Appendix H: Role guides

<a id="appendix-h-role-guides"></a>

Role guides translate the manual into responsibilities. They are not job descriptions; they are a summary of what each role should own, review, and measure in relation to the product's experience, reliability, and security.

### Product manager

<a id="product-manager"></a>

**Mission.** Own the problem, the outcome, and the trade-offs.

| Cadence | Activity |
| --- | --- |
| Ritual 1 | Weekly review of the top three user problems |
| Ritual 2 | Monthly metric review with guardrails |
| Ritual 3 | Quarterly roadmap and bet review |

| Artifact | Purpose |
| --- | --- |
| Problem brief | Produced or owned by this role. |
| Outcome metric tree | Produced or owned by this role. |
| Decision record | Produced or owned by this role. |
| Roadmap | Produced or owned by this role. |

| Metric | Why it matters |
| --- | --- |
| Activation | Indicator of whether this role's work is effective. |
| Retention | Indicator of whether this role's work is effective. |
| Task completion | Indicator of whether this role's work is effective. |
| Support contacts | Indicator of whether this role's work is effective. |

**Common failure modes.**

- Optimizing feature output over user outcome
- Treating stakeholder volume as evidence
- Skipping the definition of done

### Product designer

<a id="product-designer"></a>

**Mission.** Own the interaction model, hierarchy, states, and copy.

| Cadence | Activity |
| --- | --- |
| Ritual 1 | Weekly critique |
| Ritual 2 | State coverage review before build |
| Ritual 3 | Monthly design system audit |

| Artifact | Purpose |
| --- | --- |
| Flows and prototypes | Produced or owned by this role. |
| State specifications | Produced or owned by this role. |
| Copy decks | Produced or owned by this role. |
| Design decision records | Produced or owned by this role. |

| Metric | Why it matters |
| --- | --- |
| Task completion | Indicator of whether this role's work is effective. |
| Error rate | Indicator of whether this role's work is effective. |
| Accessibility conformance | Indicator of whether this role's work is effective. |
| SUS | Indicator of whether this role's work is effective. |

**Common failure modes.**

- Designing only the happy path
- Confusing visual polish with usability
- Skipping accessibility until the end

### UX researcher

<a id="ux-researcher"></a>

**Mission.** Own evidence quality and synthesis.

| Cadence | Activity |
| --- | --- |
| Ritual 1 | Study planning cadence |
| Ritual 2 | Weekly synthesis with the team |
| Ritual 3 | Quarterly research repository review |

| Artifact | Purpose |
| --- | --- |
| Research plans | Produced or owned by this role. |
| Synthesis reports | Produced or owned by this role. |
| Recordings and clips | Produced or owned by this role. |
| Insight repository | Produced or owned by this role. |

| Metric | Why it matters |
| --- | --- |
| Study participation | Indicator of whether this role's work is effective. |
| Evidence coverage | Indicator of whether this role's work is effective. |
| Decision influence | Indicator of whether this role's work is effective. |
| Time to insight | Indicator of whether this role's work is effective. |

**Common failure modes.**

- Leading participants
- Overgeneralizing from small samples
- Producing reports nobody reads

### Content designer

<a id="content-designer"></a>

**Mission.** Own terminology, microcopy, and clarity.

| Cadence | Activity |
| --- | --- |
| Ritual 1 | Terminology review |
| Ritual 2 | Error message audit |
| Ritual 3 | Localization review |

| Artifact | Purpose |
| --- | --- |
| Style guide | Produced or owned by this role. |
| Copy decks | Produced or owned by this role. |
| Error catalogs | Produced or owned by this role. |
| Glossary | Produced or owned by this role. |

| Metric | Why it matters |
| --- | --- |
| Comprehension | Indicator of whether this role's work is effective. |
| Error recovery | Indicator of whether this role's work is effective. |
| Support contacts | Indicator of whether this role's work is effective. |
| Localization quality | Indicator of whether this role's work is effective. |

**Common failure modes.**

- Writing for the brand instead of the user
- Vague error messages
- Inconsistent terms

### Frontend engineer

<a id="frontend-engineer"></a>

**Mission.** Own interface implementation, state handling, and accessibility.

| Cadence | Activity |
| --- | --- |
| Ritual 1 | Definition of done for states |
| Ritual 2 | Accessibility review |
| Ritual 3 | Performance review |

| Artifact | Purpose |
| --- | --- |
| Components | Produced or owned by this role. |
| State handling | Produced or owned by this role. |
| Tests | Produced or owned by this role. |
| Accessibility annotations | Produced or owned by this role. |

| Metric | Why it matters |
| --- | --- |
| Core Web Vitals | Indicator of whether this role's work is effective. |
| UI crash rate | Indicator of whether this role's work is effective. |
| Accessibility conformance | Indicator of whether this role's work is effective. |
| Task completion | Indicator of whether this role's work is effective. |

**Common failure modes.**

- Building only the happy path
- Ignoring keyboard and screen readers
- Large bundles and layout shift

### Backend engineer

<a id="backend-engineer"></a>

**Mission.** Own domain logic, data integrity, and API behavior.

| Cadence | Activity |
| --- | --- |
| Ritual 1 | API design review |
| Ritual 2 | Query performance review |
| Ritual 3 | Security review |

| Artifact | Purpose |
| --- | --- |
| API contracts | Produced or owned by this role. |
| Schema changes | Produced or owned by this role. |
| Runbooks | Produced or owned by this role. |
| Tests | Produced or owned by this role. |

| Metric | Why it matters |
| --- | --- |
| Latency | Indicator of whether this role's work is effective. |
| Error rate | Indicator of whether this role's work is effective. |
| Data integrity incidents | Indicator of whether this role's work is effective. |
| Change failure rate | Indicator of whether this role's work is effective. |

**Common failure modes.**

- Trusting client input
- Missing authorization
- Unbounded queries

### Security engineer

<a id="security-engineer"></a>

**Mission.** Own threat modeling, controls, and detection.

| Cadence | Activity |
| --- | --- |
| Ritual 1 | Threat model per feature |
| Ritual 2 | Quarterly access review |
| Ritual 3 | Incident drills |

| Artifact | Purpose |
| --- | --- |
| Threat models | Produced or owned by this role. |
| Control matrix | Produced or owned by this role. |
| Audit reports | Produced or owned by this role. |
| Incident plans | Produced or owned by this role. |

| Metric | Why it matters |
| --- | --- |
| Vulnerabilities remediated | Indicator of whether this role's work is effective. |
| Mean time to detect | Indicator of whether this role's work is effective. |
| Least privilege coverage | Indicator of whether this role's work is effective. |
| Audit findings | Indicator of whether this role's work is effective. |

**Common failure modes.**

- Treating security as a gate at the end
- Overly broad permissions
- Ignoring internal threats

### Site reliability engineer

<a id="site-reliability-engineer"></a>

**Mission.** Own observability, capacity, and release safety.

| Cadence | Activity |
| --- | --- |
| Ritual 1 | Weekly error budget review |
| Ritual 2 | Monthly DR drill |
| Ritual 3 | Release review |

| Artifact | Purpose |
| --- | --- |
| SLOs | Produced or owned by this role. |
| Dashboards | Produced or owned by this role. |
| Runbooks | Produced or owned by this role. |
| Postmortems | Produced or owned by this role. |

| Metric | Why it matters |
| --- | --- |
| Availability | Indicator of whether this role's work is effective. |
| MTTR | Indicator of whether this role's work is effective. |
| Change failure rate | Indicator of whether this role's work is effective. |
| Alert precision | Indicator of whether this role's work is effective. |

**Common failure modes.**

- Alert fatigue
- Manual toil
- Untested recovery

### QA engineer

<a id="qa-engineer"></a>

**Mission.** Own test strategy and release evidence.

| Cadence | Activity |
| --- | --- |
| Ritual 1 | Test plan per feature |
| Ritual 2 | Regression review |
| Ritual 3 | Release sign-off |

| Artifact | Purpose |
| --- | --- |
| Test plans | Produced or owned by this role. |
| Automation suites | Produced or owned by this role. |
| Regression reports | Produced or owned by this role. |
| Release checklists | Produced or owned by this role. |

| Metric | Why it matters |
| --- | --- |
| Escaped defects | Indicator of whether this role's work is effective. |
| Coverage of critical paths | Indicator of whether this role's work is effective. |
| Test execution time | Indicator of whether this role's work is effective. |
| Flaky test rate | Indicator of whether this role's work is effective. |

**Common failure modes.**

- Testing only happy paths
- Chasing coverage numbers
- Becoming a release bottleneck

### Engineering manager

<a id="engineering-manager"></a>

**Mission.** Own delivery system, staffing, and risk escalation.

| Cadence | Activity |
| --- | --- |
| Ritual 1 | Weekly delivery review |
| Ritual 2 | Monthly one-on-ones |
| Ritual 3 | Quarterly planning |

| Artifact | Purpose |
| --- | --- |
| Delivery plan | Produced or owned by this role. |
| Risk register | Produced or owned by this role. |
| Team health survey | Produced or owned by this role. |
| Postmortem actions | Produced or owned by this role. |

| Metric | Why it matters |
| --- | --- |
| Predictability | Indicator of whether this role's work is effective. |
| Change failure rate | Indicator of whether this role's work is effective. |
| Retention | Indicator of whether this role's work is effective. |
| Cycle time | Indicator of whether this role's work is effective. |

**Common failure modes.**

- Adding people to late projects
- Confusing busyness with progress
- Ignoring team health

### Founder

<a id="founder"></a>

**Mission.** Own commercial intent and risk appetite.

| Cadence | Activity |
| --- | --- |
| Ritual 1 | Weekly metric review |
| Ritual 2 | Customer conversations |
| Ritual 3 | Monthly strategy review |

| Artifact | Purpose |
| --- | --- |
| Strategy memo | Produced or owned by this role. |
| Priorities | Produced or owned by this role. |
| Risk decisions | Produced or owned by this role. |
| Fundraising narrative | Produced or owned by this role. |

| Metric | Why it matters |
| --- | --- |
| Revenue | Indicator of whether this role's work is effective. |
| Activation | Indicator of whether this role's work is effective. |
| Retention | Indicator of whether this role's work is effective. |
| Runway | Indicator of whether this role's work is effective. |

**Common failure modes.**

- Chasing every opportunity
- Confusing activity with traction
- Delaying hard decisions

## Appendix I: 30-day delivery plan

<a id="appendix-i-30-day-delivery-plan"></a>

The plan below is a template for taking a product from a problem statement to a verified release in thirty days. It assumes a small, cross-functional team with decision authority. Compress or extend the schedule based on risk and scope.

| Day | Focus | Tasks | Output | Definition of done |
| --- | --- | --- | --- | --- |
| 1 | Frame the problem | Write a one-sentence problem statement, Interview three target users, Define the job to be done | Problem brief | The team agrees on the problem and the target user. |
| 2 | Define success | Choose one primary outcome metric, Add two guardrail metrics, Define the baseline | Metric tree | Every metric has a definition, owner, and baseline. |
| 3 | Map the journey | List every step from first visit to value, Mark moments of friction, Identify the first value moment | Journey map | The journey map matches observed behavior. |
| 4 | Audit the competition | Review five direct alternatives, Document strengths and weaknesses, Identify the gap | Competitive brief | The team can articulate a differentiated position. |
| 5 | Define scope | List must-have features, List non-goals, Estimate effort | Scope document | The scope fits the timeline and the risk appetite. |
| 6 | Design the information architecture | Draft the top-level structure, Run a card sort, Validate with a tree test | IA proposal | Users can find the top five destinations. |
| 7 | Sketch the core flow | Wireframe the primary journey, Define every state, Write the first copy deck | Wireframes | The flow covers loading, empty, error, and success. |
| 8 | Test the concept | Run three moderated sessions, Record task success and confusion, Revise the flow | Concept test report | At least four of five participants complete the core task. |
| 9 | Design the system | Define tokens and components, Document states, Define accessibility requirements | Design system foundation | Every component has default, hover, focus, disabled, and error states. |
| 10 | Plan the data model | Define entities and relationships, Identify constraints and indexes, Plan migrations | Schema | The schema supports the core journey without duplication. |
| 11 | Build the API contract | Define endpoints and schemas, Define error envelopes, Document authentication | API contract | The contract covers success, validation, authorization, and rate limits. |
| 12 | Implement authentication | Build signup and login, Add password hashing, Add session expiry | Auth flow | Signup, login, logout, and password reset work end to end. |
| 13 | Implement the core entity | Build the create, read, update, delete flow, Add validation, Add ownership checks | Core CRUD | Users can only access their own data. |
| 14 | Implement the primary flow | Build the main user journey, Handle loading and errors, Preserve input on failure | Primary flow | The primary task completes without a page reload failure. |
| 15 | Add payment or value exchange | Integrate the provider, Verify webhooks, Handle declines | Billing flow | A test payment activates access only through a verified webhook. |
| 16 | Instrument analytics | Define the tracking plan, Implement events, Validate payloads | Analytics plan | Every event has a name, trigger, and PII policy. |
| 17 | Add observability | Structured logs, Error tracking, Uptime monitoring | Monitoring stack | A test error appears with a stack trace and a request ID. |
| 18 | Secure the basics | Validate input, Add security headers, Review permissions | Security checklist | Critical security controls pass verification. |
| 19 | Optimize performance | Add indexes, Add caching where appropriate, Optimize images and bundles | Performance report | Core pages meet the latency and size budgets. |
| 20 | Write tests | Unit tests for business logic, Integration tests for APIs, End-to-end tests for critical flows | Test suite | Critical flows pass in CI on every pull request. |
| 21 | Set up CI/CD | Automate lint, test, and build, Automate staging deploy, Protect the main branch | Pipeline | A failing test blocks merge. |
| 22 | Prepare staging | Mirror production configuration, Seed representative data, Run smoke tests | Staging environment | Staging matches production closely enough to trust. |
| 23 | Run a usability round | Test the working build, Observe five users, Fix the top issues | Usability report | The top three usability issues are fixed and retested. |
| 24 | Run accessibility testing | Keyboard-only pass, Screen reader pass, Contrast audit | Accessibility report | No critical accessibility blockers remain. |
| 25 | Load test | Define peak traffic, Run the load test, Fix the first bottleneck | Load test report | The system handles twice the expected launch peak. |
| 26 | Write documentation | User guide, API documentation, Runbook | Documentation set | A new team member can set up and operate the product. |
| 27 | Prepare support | Write help articles, Define escalation, Brief the support team | Support kit | Support can answer the top ten questions. |
| 28 | Plan the launch | Define rollout stages, Define success and abort criteria, Prepare communication | Launch plan | The team knows when to roll back. |
| 29 | Rehearse failure | Run the rollback, Run the restore, Run the incident drill | DR drill report | Recovery steps are documented and timed. |
| 30 | Launch and review | Deploy to production, Monitor the first hour, Review against the plan | Launch report | Launch metrics are within the defined thresholds. |

### Day 1: Frame the problem

<a id="day-1-frame-the-problem"></a>

1. Write a one-sentence problem statement
2. Interview three target users
3. Define the job to be done

| Output | Definition of done |
| --- | --- |
| Problem brief | The team agrees on the problem and the target user. |

**Daily review.** At the end of each day, confirm the output exists, the definition of done is met, and any blocker is documented with an owner. Do not carry unblockable work forward without escalation.

### Day 2: Define success

<a id="day-2-define-success"></a>

1. Choose one primary outcome metric
2. Add two guardrail metrics
3. Define the baseline

| Output | Definition of done |
| --- | --- |
| Metric tree | Every metric has a definition, owner, and baseline. |

**Daily review.** At the end of each day, confirm the output exists, the definition of done is met, and any blocker is documented with an owner. Do not carry unblockable work forward without escalation.

### Day 3: Map the journey

<a id="day-3-map-the-journey"></a>

1. List every step from first visit to value
2. Mark moments of friction
3. Identify the first value moment

| Output | Definition of done |
| --- | --- |
| Journey map | The journey map matches observed behavior. |

**Daily review.** At the end of each day, confirm the output exists, the definition of done is met, and any blocker is documented with an owner. Do not carry unblockable work forward without escalation.

### Day 4: Audit the competition

<a id="day-4-audit-the-competition"></a>

1. Review five direct alternatives
2. Document strengths and weaknesses
3. Identify the gap

| Output | Definition of done |
| --- | --- |
| Competitive brief | The team can articulate a differentiated position. |

**Daily review.** At the end of each day, confirm the output exists, the definition of done is met, and any blocker is documented with an owner. Do not carry unblockable work forward without escalation.

### Day 5: Define scope

<a id="day-5-define-scope"></a>

1. List must-have features
2. List non-goals
3. Estimate effort

| Output | Definition of done |
| --- | --- |
| Scope document | The scope fits the timeline and the risk appetite. |

**Daily review.** At the end of each day, confirm the output exists, the definition of done is met, and any blocker is documented with an owner. Do not carry unblockable work forward without escalation.

### Day 6: Design the information architecture

<a id="day-6-design-the-information-architecture"></a>

1. Draft the top-level structure
2. Run a card sort
3. Validate with a tree test

| Output | Definition of done |
| --- | --- |
| IA proposal | Users can find the top five destinations. |

**Daily review.** At the end of each day, confirm the output exists, the definition of done is met, and any blocker is documented with an owner. Do not carry unblockable work forward without escalation.

### Day 7: Sketch the core flow

<a id="day-7-sketch-the-core-flow"></a>

1. Wireframe the primary journey
2. Define every state
3. Write the first copy deck

| Output | Definition of done |
| --- | --- |
| Wireframes | The flow covers loading, empty, error, and success. |

**Daily review.** At the end of each day, confirm the output exists, the definition of done is met, and any blocker is documented with an owner. Do not carry unblockable work forward without escalation.

### Day 8: Test the concept

<a id="day-8-test-the-concept"></a>

1. Run three moderated sessions
2. Record task success and confusion
3. Revise the flow

| Output | Definition of done |
| --- | --- |
| Concept test report | At least four of five participants complete the core task. |

**Daily review.** At the end of each day, confirm the output exists, the definition of done is met, and any blocker is documented with an owner. Do not carry unblockable work forward without escalation.

### Day 9: Design the system

<a id="day-9-design-the-system"></a>

1. Define tokens and components
2. Document states
3. Define accessibility requirements

| Output | Definition of done |
| --- | --- |
| Design system foundation | Every component has default, hover, focus, disabled, and error states. |

**Daily review.** At the end of each day, confirm the output exists, the definition of done is met, and any blocker is documented with an owner. Do not carry unblockable work forward without escalation.

### Day 10: Plan the data model

<a id="day-10-plan-the-data-model"></a>

1. Define entities and relationships
2. Identify constraints and indexes
3. Plan migrations

| Output | Definition of done |
| --- | --- |
| Schema | The schema supports the core journey without duplication. |

**Daily review.** At the end of each day, confirm the output exists, the definition of done is met, and any blocker is documented with an owner. Do not carry unblockable work forward without escalation.

### Day 11: Build the API contract

<a id="day-11-build-the-api-contract"></a>

1. Define endpoints and schemas
2. Define error envelopes
3. Document authentication

| Output | Definition of done |
| --- | --- |
| API contract | The contract covers success, validation, authorization, and rate limits. |

**Daily review.** At the end of each day, confirm the output exists, the definition of done is met, and any blocker is documented with an owner. Do not carry unblockable work forward without escalation.

### Day 12: Implement authentication

<a id="day-12-implement-authentication"></a>

1. Build signup and login
2. Add password hashing
3. Add session expiry

| Output | Definition of done |
| --- | --- |
| Auth flow | Signup, login, logout, and password reset work end to end. |

**Daily review.** At the end of each day, confirm the output exists, the definition of done is met, and any blocker is documented with an owner. Do not carry unblockable work forward without escalation.

### Day 13: Implement the core entity

<a id="day-13-implement-the-core-entity"></a>

1. Build the create, read, update, delete flow
2. Add validation
3. Add ownership checks

| Output | Definition of done |
| --- | --- |
| Core CRUD | Users can only access their own data. |

**Daily review.** At the end of each day, confirm the output exists, the definition of done is met, and any blocker is documented with an owner. Do not carry unblockable work forward without escalation.

### Day 14: Implement the primary flow

<a id="day-14-implement-the-primary-flow"></a>

1. Build the main user journey
2. Handle loading and errors
3. Preserve input on failure

| Output | Definition of done |
| --- | --- |
| Primary flow | The primary task completes without a page reload failure. |

**Daily review.** At the end of each day, confirm the output exists, the definition of done is met, and any blocker is documented with an owner. Do not carry unblockable work forward without escalation.

### Day 15: Add payment or value exchange

<a id="day-15-add-payment-or-value-exchange"></a>

1. Integrate the provider
2. Verify webhooks
3. Handle declines

| Output | Definition of done |
| --- | --- |
| Billing flow | A test payment activates access only through a verified webhook. |

**Daily review.** At the end of each day, confirm the output exists, the definition of done is met, and any blocker is documented with an owner. Do not carry unblockable work forward without escalation.

### Day 16: Instrument analytics

<a id="day-16-instrument-analytics"></a>

1. Define the tracking plan
2. Implement events
3. Validate payloads

| Output | Definition of done |
| --- | --- |
| Analytics plan | Every event has a name, trigger, and PII policy. |

**Daily review.** At the end of each day, confirm the output exists, the definition of done is met, and any blocker is documented with an owner. Do not carry unblockable work forward without escalation.

### Day 17: Add observability

<a id="day-17-add-observability"></a>

1. Structured logs
2. Error tracking
3. Uptime monitoring

| Output | Definition of done |
| --- | --- |
| Monitoring stack | A test error appears with a stack trace and a request ID. |

**Daily review.** At the end of each day, confirm the output exists, the definition of done is met, and any blocker is documented with an owner. Do not carry unblockable work forward without escalation.

### Day 18: Secure the basics

<a id="day-18-secure-the-basics"></a>

1. Validate input
2. Add security headers
3. Review permissions

| Output | Definition of done |
| --- | --- |
| Security checklist | Critical security controls pass verification. |

**Daily review.** At the end of each day, confirm the output exists, the definition of done is met, and any blocker is documented with an owner. Do not carry unblockable work forward without escalation.

### Day 19: Optimize performance

<a id="day-19-optimize-performance"></a>

1. Add indexes
2. Add caching where appropriate
3. Optimize images and bundles

| Output | Definition of done |
| --- | --- |
| Performance report | Core pages meet the latency and size budgets. |

**Daily review.** At the end of each day, confirm the output exists, the definition of done is met, and any blocker is documented with an owner. Do not carry unblockable work forward without escalation.

### Day 20: Write tests

<a id="day-20-write-tests"></a>

1. Unit tests for business logic
2. Integration tests for APIs
3. End-to-end tests for critical flows

| Output | Definition of done |
| --- | --- |
| Test suite | Critical flows pass in CI on every pull request. |

**Daily review.** At the end of each day, confirm the output exists, the definition of done is met, and any blocker is documented with an owner. Do not carry unblockable work forward without escalation.

### Day 21: Set up CI/CD

<a id="day-21-set-up-ci-cd"></a>

1. Automate lint, test, and build
2. Automate staging deploy
3. Protect the main branch

| Output | Definition of done |
| --- | --- |
| Pipeline | A failing test blocks merge. |

**Daily review.** At the end of each day, confirm the output exists, the definition of done is met, and any blocker is documented with an owner. Do not carry unblockable work forward without escalation.

### Day 22: Prepare staging

<a id="day-22-prepare-staging"></a>

1. Mirror production configuration
2. Seed representative data
3. Run smoke tests

| Output | Definition of done |
| --- | --- |
| Staging environment | Staging matches production closely enough to trust. |

**Daily review.** At the end of each day, confirm the output exists, the definition of done is met, and any blocker is documented with an owner. Do not carry unblockable work forward without escalation.

### Day 23: Run a usability round

<a id="day-23-run-a-usability-round"></a>

1. Test the working build
2. Observe five users
3. Fix the top issues

| Output | Definition of done |
| --- | --- |
| Usability report | The top three usability issues are fixed and retested. |

**Daily review.** At the end of each day, confirm the output exists, the definition of done is met, and any blocker is documented with an owner. Do not carry unblockable work forward without escalation.

### Day 24: Run accessibility testing

<a id="day-24-run-accessibility-testing"></a>

1. Keyboard-only pass
2. Screen reader pass
3. Contrast audit

| Output | Definition of done |
| --- | --- |
| Accessibility report | No critical accessibility blockers remain. |

**Daily review.** At the end of each day, confirm the output exists, the definition of done is met, and any blocker is documented with an owner. Do not carry unblockable work forward without escalation.

### Day 25: Load test

<a id="day-25-load-test"></a>

1. Define peak traffic
2. Run the load test
3. Fix the first bottleneck

| Output | Definition of done |
| --- | --- |
| Load test report | The system handles twice the expected launch peak. |

**Daily review.** At the end of each day, confirm the output exists, the definition of done is met, and any blocker is documented with an owner. Do not carry unblockable work forward without escalation.

### Day 26: Write documentation

<a id="day-26-write-documentation"></a>

1. User guide
2. API documentation
3. Runbook

| Output | Definition of done |
| --- | --- |
| Documentation set | A new team member can set up and operate the product. |

**Daily review.** At the end of each day, confirm the output exists, the definition of done is met, and any blocker is documented with an owner. Do not carry unblockable work forward without escalation.

### Day 27: Prepare support

<a id="day-27-prepare-support"></a>

1. Write help articles
2. Define escalation
3. Brief the support team

| Output | Definition of done |
| --- | --- |
| Support kit | Support can answer the top ten questions. |

**Daily review.** At the end of each day, confirm the output exists, the definition of done is met, and any blocker is documented with an owner. Do not carry unblockable work forward without escalation.

### Day 28: Plan the launch

<a id="day-28-plan-the-launch"></a>

1. Define rollout stages
2. Define success and abort criteria
3. Prepare communication

| Output | Definition of done |
| --- | --- |
| Launch plan | The team knows when to roll back. |

**Daily review.** At the end of each day, confirm the output exists, the definition of done is met, and any blocker is documented with an owner. Do not carry unblockable work forward without escalation.

### Day 29: Rehearse failure

<a id="day-29-rehearse-failure"></a>

1. Run the rollback
2. Run the restore
3. Run the incident drill

| Output | Definition of done |
| --- | --- |
| DR drill report | Recovery steps are documented and timed. |

**Daily review.** At the end of each day, confirm the output exists, the definition of done is met, and any blocker is documented with an owner. Do not carry unblockable work forward without escalation.

### Day 30: Launch and review

<a id="day-30-launch-and-review"></a>

1. Deploy to production
2. Monitor the first hour
3. Review against the plan

| Output | Definition of done |
| --- | --- |
| Launch report | Launch metrics are within the defined thresholds. |

**Daily review.** At the end of each day, confirm the output exists, the definition of done is met, and any blocker is documented with an owner. Do not carry unblockable work forward without escalation.

## Appendix J: Incident runbooks

<a id="appendix-j-incident-runbooks"></a>

A runbook is a repeatable response to a specific alert. It should be written before the incident, tested during a drill, and updated after every use. Keep it short enough to read under pressure.

### J.1 Error rate spike

<a id="j-1-error-rate-spike"></a>

**Trigger.** Alert fires when the 5xx rate exceeds 5% for five minutes.

**Response.**

1. Confirm the scope: one service or all services

2. Check the latest deployment

3. Inspect error traces and logs by request ID

4. Roll back if the change correlates

5. Scale out if the cause is load

6. Communicate status

**Rollback or recovery.** Roll back to the previous release; disable the feature flag if the blast radius is contained.

**Communication.** Post a status update within fifteen minutes and update every thirty minutes until resolved.

**Post-incident.** Write a blameless postmortem, assign actions, and update this runbook.

### J.2 Database saturation

<a id="j-2-database-saturation"></a>

**Trigger.** Alert fires when connections, CPU, or replica lag exceeds the threshold.

**Response.**

1. Identify the top queries by time and count

2. Check for missing indexes or N+1 patterns

3. Check connection pool saturation

4. Scale the database or add a replica

5. Shed non-critical load

**Rollback or recovery.** Restore the previous configuration; fail over to the replica if the primary is unhealthy.

**Communication.** Notify the team and set expectations for degraded performance.

**Post-incident.** Write a blameless postmortem, assign actions, and update this runbook.

### J.3 Payment provider outage

<a id="j-3-payment-provider-outage"></a>

**Trigger.** Alert fires when payment failures exceed the threshold.

**Response.**

1. Confirm the provider status page

2. Check webhook delivery

3. Verify signature and certificate validity

4. Enable a fallback provider if available

5. Pause non-critical subscription retries

**Rollback or recovery.** Switch to the fallback provider or pause new charges with a clear user message.

**Communication.** Tell users that payments are delayed and that no duplicate charges will be made.

**Post-incident.** Write a blameless postmortem, assign actions, and update this runbook.

### J.4 Certificate expiry

<a id="j-4-certificate-expiry"></a>

**Trigger.** Alert fires thirty days before expiry or when renewal fails.

**Response.**

1. Check the current certificate chain

2. Run the renewal command manually

3. Reload the web server

4. Verify from an external client

**Rollback or recovery.** Fall back to the previous valid certificate while renewing.

**Communication.** No user communication is needed unless an outage occurs.

**Post-incident.** Write a blameless postmortem, assign actions, and update this runbook.

### J.5 Data corruption

<a id="j-5-data-corruption"></a>

**Trigger.** Alert fires from a reconciliation job or a user report.

**Response.**

1. Stop writes to the affected tables

2. Identify the extent and time window

3. Restore from the latest clean backup

4. Replay logs to the recovery point

5. Validate counts and payments

**Rollback or recovery.** Restore to a known-good snapshot and replay transactions.

**Communication.** Notify affected customers with what happened and what was done.

**Post-incident.** Write a blameless postmortem, assign actions, and update this runbook.

### J.6 Security incident

<a id="j-6-security-incident"></a>

**Trigger.** Alert fires from anomaly detection or a report.

**Response.**

1. Declare severity and assign an incident commander

2. Contain: revoke tokens and isolate hosts

3. Preserve evidence and logs

4. Assess data impact and legal obligations

5. Eradicate the root cause

6. Notify regulators and users as required

**Rollback or recovery.** Rotate credentials, patch the vulnerability, and restore from a clean state.

**Communication.** Coordinate all communication through the incident commander and legal counsel.

**Post-incident.** Write a blameless postmortem, assign actions, and update this runbook.

## Appendix K: Cross-reference matrices

<a id="appendix-k-cross-reference-matrices"></a>

The matrices connect laws, states, controls, and roles. They are useful for coverage reviews: if a state has no relevant law or control, the team may be missing a design or operational requirement.

### K.1 Law-to-state coverage

<a id="k-1-law-to-state-coverage"></a>

| Law | Name | Related states (tag overlap) |
| --- | --- | --- |
| LAW-01 | Jakob's Law | STATE-01, STATE-08, STATE-36, STATE-42, STATE-05, STATE-06 |
| LAW-02 | Fitts's Law | STATE-26, STATE-34, STATE-35, STATE-41, STATE-42, STATE-37 |
| LAW-03 | Hick's Law | STATE-03, STATE-09, STATE-13, STATE-14, STATE-16, STATE-33 |
| LAW-04 | Miller's Law | STATE-03, STATE-09, STATE-13, STATE-14, STATE-16, STATE-33 |
| LAW-05 | Postel's Law | STATE-09, STATE-05, STATE-16, STATE-03, STATE-13, STATE-14 |
| LAW-06 | Peak-End Rule | STATE-25, STATE-07, STATE-01, STATE-24, STATE-37, STATE-33 |
| LAW-07 | Aesthetic-Usability Effect | STATE-05, STATE-02, STATE-07, STATE-40, STATE-42, STATE-23 |
| LAW-08 | Von Restorff Effect | STATE-16, STATE-01, STATE-42, STATE-08, STATE-36, STATE-07 |
| LAW-09 | Tesler's Law | STATE-31, STATE-30, STATE-38, STATE-40, STATE-05, STATE-06 |
| LAW-10 | Doherty Threshold | STATE-21, STATE-41, STATE-02, STATE-04, STATE-20, STATE-30 |
| LAW-11 | Goal-Gradient Effect | STATE-33, STATE-25, STATE-24, STATE-03, STATE-16, STATE-01 |
| LAW-12 | Zeigarnik Effect | STATE-33, STATE-13, STATE-14, STATE-24, STATE-25, STATE-36 |
| LAW-13 | Parkinson's Law | STATE-23, STATE-35, STATE-40, STATE-02, STATE-03, STATE-04 |
| LAW-14 | Pareto Principle | STATE-24, STATE-38, STATE-23, STATE-35, STATE-40, STATE-02 |
| LAW-15 | Paradox of the Active User | STATE-01, STATE-24, STATE-36, STATE-25, STATE-33, STATE-37 |
| LAW-16 | Selective Attention | STATE-09, STATE-10, STATE-16, STATE-05, STATE-06, STATE-18 |
| LAW-17 | Cognitive Load Theory | STATE-33, STATE-03, STATE-09, STATE-13, STATE-14, STATE-16 |
| LAW-18 | Flow | STATE-26, STATE-01, STATE-24, STATE-25, STATE-33, STATE-36 |
| LAW-19 | Gestalt Proximity | STATE-26, STATE-34, STATE-03, STATE-09, STATE-13, STATE-14 |
| LAW-20 | Gestalt Similarity | STATE-34, STATE-26, STATE-01, STATE-42, STATE-08, STATE-36 |
| LAW-21 | Gestalt Closure | STATE-26, STATE-34, STATE-35, STATE-37, STATE-45, STATE-01 |
| LAW-22 | Gestalt Continuity | STATE-34, STATE-26, STATE-01, STATE-42, STATE-08, STATE-36 |
| LAW-23 | Gestalt Common Region | STATE-26, STATE-34, STATE-01, STATE-42, STATE-08, STATE-36 |
| LAW-24 | Gestalt Figure/Ground | STATE-26, STATE-34, STATE-42, STATE-41, STATE-01, STATE-07 |
| LAW-25 | Gestalt Uniform Connectedness | STATE-01, STATE-42, STATE-08, STATE-36, STATE-07, STATE-24 |
| LAW-26 | Gestalt Common Fate | STATE-26, STATE-34, STATE-41, STATE-42, STATE-35, STATE-37 |
| LAW-27 | Gestalt Symmetry | STATE-34, STATE-26, STATE-01, STATE-42, STATE-08, STATE-36 |
| LAW-28 | Gestalt Past Experience | STATE-01, STATE-42, STATE-08, STATE-36, STATE-07, STATE-24 |
| LAW-29 | Prägnanz (Occam's Razor for perception) | STATE-01, STATE-42, STATE-08, STATE-36, STATE-07, STATE-24 |
| LAW-30 | Serial Position Effect | STATE-01, STATE-08, STATE-36, STATE-42 |
| LAW-31 | Anchoring and Adjustment | STATE-07, STATE-38, STATE-39, STATE-44, STATE-40, STATE-18 |
| LAW-32 | Loss Aversion | STATE-10, STATE-40, STATE-39, STATE-07, STATE-38, STATE-44 |
| LAW-33 | Social Proof | STATE-24, STATE-38, STATE-07, STATE-40, STATE-01, STATE-34 |
| LAW-34 | Goodhart's Law | STATE-24, STATE-38, STATE-23, STATE-35, STATE-40, STATE-02 |
| LAW-35 | Hyrum's Law | STATE-40, STATE-21, STATE-30, STATE-20, STATE-38, STATE-41 |
| LAW-36 | Chesterton's Fence | STATE-35, STATE-23, STATE-40, STATE-03, STATE-04, STATE-05 |
| LAW-37 | Conway's Law | STATE-20, STATE-23, STATE-15, STATE-19, STATE-31, STATE-32 |
| LAW-38 | Brooks's Law | STATE-23, STATE-35, STATE-40, STATE-02, STATE-03, STATE-04 |
| LAW-39 | Hofstadter's Law | STATE-23, STATE-35, STATE-40, STATE-02, STATE-03, STATE-04 |
| LAW-40 | Mere Exposure Effect | STATE-40, STATE-07, STATE-23, STATE-35, STATE-01, STATE-24 |

### K.2 State-to-control coverage

<a id="k-2-state-to-control-coverage"></a>

| State | Name | Related controls (curated and tag overlap) |
| --- | --- | --- |
| STATE-01 | Empty State | PR-014, PR-090, PR-070, PR-088, PR-029, PR-015 |
| STATE-02 | Loading State | PR-020, PR-023, PR-024, PR-030, PR-096, PR-001 |
| STATE-03 | Saving State | PR-008, PR-022, PR-027, PR-034, PR-029, PR-048 |
| STATE-04 | Progress State | PR-020, PR-023, PR-024, PR-030, PR-096, PR-017 |
| STATE-05 | Error State | PR-039, PR-020, PR-045, PR-055, PR-048, PR-040 |
| STATE-06 | Permission Denied | PR-055, PR-039, PR-020, PR-045, PR-048, PR-040 |
| STATE-07 | Success State | PR-082, PR-079, PR-022, PR-077, PR-080, PR-072 |
| STATE-08 | No Results State | PR-014, PR-070, PR-088, PR-090, PR-040, PR-039 |
| STATE-09 | Validation State | PR-048, PR-039, PR-020, PR-045, PR-055, PR-040 |
| STATE-10 | Warning State | PR-079, PR-022, PR-077, PR-082, PR-013, PR-084 |
| STATE-11 | Offline State | PR-017, PR-016, PR-031, PR-036, PR-013, PR-040 |
| STATE-12 | Reconnecting State | PR-016, PR-017, PR-031, PR-036, PR-001, PR-002 |
| STATE-13 | Session Expired | PR-055, PR-013, PR-004, PR-084, PR-011, PR-051 |
| STATE-14 | Unsaved Changes | PR-013, PR-084, PR-055, PR-004, PR-029, PR-048 |
| STATE-15 | Partial Success | PR-079, PR-022, PR-077, PR-082, PR-040, PR-013 |
| STATE-16 | Disabled State | PR-048, PR-039, PR-020, PR-045, PR-055, PR-040 |
| STATE-17 | Confirmation State | PR-079, PR-022, PR-077, PR-082, PR-013, PR-084 |
| STATE-18 | Timeout State | PR-039, PR-020, PR-045, PR-055, PR-048, PR-040 |
| STATE-19 | Conflict State | PR-013, PR-004, PR-055, PR-084, PR-009, PR-010 |
| STATE-20 | Upload / Download State | PR-020, PR-023, PR-024, PR-030, PR-096, PR-001 |
| STATE-21 | Background Processing | PR-023, PR-096, PR-020, PR-024, PR-030, PR-092 |
| STATE-22 | Cancelled State | PR-035, PR-041, PR-061, PR-075, PR-013, PR-084 |
| STATE-23 | Maintenance State | PR-041, PR-061, PR-075, PR-035, PR-071, PR-072 |
| STATE-24 | First-Time User | PR-090, PR-088, PR-014, PR-070, PR-078, PR-015 |
| STATE-25 | Completion State | PR-079, PR-022, PR-077, PR-082, PR-040, PR-041 |
| STATE-26 | Hover / Focus / Pressed | PR-033, PR-029, PR-035, PR-039, PR-089, PR-096 |
| STATE-27 | Instant Update & Undo (Optimistic UI) | PR-008, PR-022, PR-027, PR-034, PR-013, PR-040 |
| STATE-28 | Undo State | PR-029, PR-033, PR-035, PR-039, PR-013, PR-084 |
| STATE-29 | Too Many Requests | PR-055, PR-039, PR-020, PR-045, PR-048, PR-011 |
| STATE-30 | Waiting in Queue | PR-023, PR-096, PR-020, PR-024, PR-030, PR-099 |
| STATE-31 | Old Data State | PR-016, PR-017, PR-031, PR-036, PR-001, PR-002 |
| STATE-32 | Sync State | PR-017, PR-016, PR-031, PR-036, PR-005, PR-006 |
| STATE-33 | Multi-Step Form | PR-008, PR-022, PR-027, PR-034, PR-029, PR-048 |
| STATE-34 | Accessibility State | PR-035, PR-041, PR-061, PR-075, PR-089, PR-032 |
| STATE-35 | Update Required | PR-041, PR-061, PR-075, PR-035, PR-033, PR-032 |
| STATE-36 | Deferred Deep Link | PR-038, PR-083, PR-092, PR-097, PR-011, PR-051 |
| STATE-37 | OS Permission Primer | PR-038, PR-083, PR-092, PR-097, PR-032, PR-033 |
| STATE-38 | Quota / Credit Exhausted | PR-083, PR-092, PR-097, PR-038, PR-078, PR-088 |
| STATE-39 | Read-Only Mode | PR-017, PR-016, PR-031, PR-036, PR-008, PR-009 |
| STATE-40 | Deprecation & Sunset Notice | PR-041, PR-061, PR-075, PR-035, PR-072, PR-099 |
| STATE-41 | Streaming Partial Output | PR-096, PR-023, PR-020, PR-024, PR-030, PR-089 |
| STATE-42 | Infinite Scroll End | PR-092, PR-097, PR-038, PR-083, PR-089, PR-096 |
| STATE-43 | Idle Timeout Warning | PR-055, PR-048, PR-020, PR-045, PR-039, PR-011 |
| STATE-44 | Storage Limit Reached | PR-083, PR-038, PR-092, PR-097, PR-040, PR-039 |
| STATE-45 | Background Refresh (Pull-to-Refresh) | PR-020, PR-023, PR-024, PR-030, PR-096, PR-032 |

### K.3 Control-to-role coverage

<a id="k-3-control-to-role-coverage"></a>

| Control | Name | Owner | Priority | Effort |
| --- | --- | --- | --- | --- |
| PR-001 | Indexes | Backend engineer | P0 | S |
| PR-002 | N+1 Queries | Backend engineer | P0 | M |
| PR-003 | Connection Pooling | Backend engineer | P1 | S |
| PR-004 | Migrations | Backend engineer | P0 | M |
| PR-005 | Migration Rollbacks | Backend engineer | P0 | M |
| PR-006 | Backups | Site reliability engineer | P0 | S |
| PR-007 | Testing a Restore | Site reliability engineer | P0 | M |
| PR-008 | Transactions | Backend engineer | P0 | M |
| PR-009 | Race Conditions | Backend engineer | P0 | M |
| PR-010 | Row Locking | Backend engineer | P1 | M |
| PR-011 | Unique Constraints | Backend engineer | P0 | S |
| PR-012 | Foreign Keys | Backend engineer | P1 | S |
| PR-013 | Soft Deletes | Backend engineer | P1 | S |
| PR-014 | Pagination | Backend engineer | P1 | S |
| PR-015 | Timezones | Backend engineer | P1 | S |
| PR-016 | Caching | Backend engineer | P1 | M |
| PR-017 | Cache Invalidation | Backend engineer | P0 | M |
| PR-018 | Load Testing | Site reliability engineer | P1 | M |
| PR-019 | Cold Starts | Platform engineer | P2 | M |
| PR-020 | Timeouts | Backend engineer | P0 | S |
| PR-021 | Retries with Backoff | Backend engineer | P1 | S |
| PR-022 | Idempotency | Backend engineer | P0 | M |
| PR-023 | Queues | Backend engineer | P1 | M |
| PR-024 | Background Jobs | Backend engineer | P1 | M |
| PR-025 | Dead Letter Queues | Site reliability engineer | P1 | S |
| PR-026 | Cron Jobs | Site reliability engineer | P2 | S |
| PR-027 | Webhooks | Backend engineer | P1 | M |
| PR-028 | Webhook Retries | Backend engineer | P1 | S |
| PR-029 | Debouncing | Frontend engineer | P2 | S |
| PR-030 | Autoscaling | Platform engineer | P2 | M |
| PR-031 | CDN | Platform engineer | P1 | M |
| PR-032 | Image Optimization | Frontend engineer | P1 | M |
| PR-033 | Bundle Size | Frontend engineer | P1 | M |
| PR-034 | Error Tracking | Site reliability engineer | P0 | S |
| PR-035 | Structured Logs | Site reliability engineer | P1 | S |
| PR-036 | Uptime Monitoring | Site reliability engineer | P0 | S |
| PR-037 | Alerts | Site reliability engineer | P0 | S |
| PR-038 | Health Checks | Backend engineer | P0 | S |
| PR-039 | Error Boundaries | Frontend engineer | P1 | S |
| PR-040 | Friendly Error Pages | Frontend engineer | P1 | S |
| PR-041 | Status Page | Site reliability engineer | P1 | M |
| PR-042 | Rollbacks | Site reliability engineer | P0 | M |
| PR-043 | Feature Flags | Backend engineer | P1 | M |
| PR-044 | Kill Switches | Site reliability engineer | P1 | S |
| PR-045 | Circuit Breakers | Backend engineer | P1 | M |
| PR-046 | Fallbacks | Backend engineer | P1 | M |
| PR-047 | Postmortems | Engineering manager | P2 | M |
| PR-048 | Input Validation | Backend engineer | P0 | M |
| PR-049 | SQL Injection | Backend engineer | P0 | S |
| PR-050 | XSS | Frontend engineer | P0 | M |
| PR-051 | CSRF | Backend engineer | P0 | M |
| PR-052 | CORS | Backend engineer | P0 | S |
| PR-053 | SSRF | Backend engineer | P1 | M |
| PR-054 | Password Hashing | Backend engineer | P0 | S |
| PR-055 | Session Expiry | Backend engineer | P0 | S |
| PR-056 | Token Rotation | Backend engineer | P1 | M |
| PR-057 | OAuth Scopes | Backend engineer | P1 | S |
| PR-058 | 2FA | Backend engineer | P0 | M |
| PR-059 | Webhook Signatures | Backend engineer | P0 | S |
| PR-060 | Upload Limits | Backend engineer | P1 | S |
| PR-061 | Dependency Updates | Backend engineer | P1 | S |
| PR-062 | Least Privilege | Security engineer | P0 | M |
| PR-063 | Git Branches | Engineering manager | P1 | S |
| PR-064 | Code Review | Engineering manager | P1 | S |
| PR-065 | Tests | QA engineer | P0 | L |
| PR-066 | CI/CD | Platform engineer | P1 | M |
| PR-067 | Staging | Platform engineer | P1 | M |
| PR-068 | Dev vs Prod | Platform engineer | P0 | S |
| PR-069 | Preview Deploys | Platform engineer | P2 | M |
| PR-070 | Seed Data | Backend engineer | P2 | S |
| PR-071 | Versioning | Backend engineer | P1 | S |
| PR-072 | Changelogs | Product manager | P2 | S |
| PR-073 | Infrastructure as Code | Platform engineer | P1 | L |
| PR-074 | DNS | Platform engineer | P1 | S |
| PR-075 | SSL Renewal | Platform engineer | P0 | S |
| PR-076 | Email SPF + DKIM | Platform engineer | P1 | S |
| PR-077 | Stripe Webhooks | Backend engineer | P0 | M |
| PR-078 | Failed Payments | Backend engineer | P0 | M |
| PR-079 | Refunds | Backend engineer | P0 | M |
| PR-080 | Proration | Backend engineer | P1 | M |
| PR-081 | Sales Tax and VAT | Finance lead | P1 | M |
| PR-082 | Invoices | Backend engineer | P1 | S |
| PR-083 | Usage Limits | Backend engineer | P1 | M |
| PR-084 | Account Deletion | Backend engineer | P0 | M |
| PR-085 | Data Export | Backend engineer | P0 | M |
| PR-086 | Privacy Policy | Legal counsel | P0 | M |
| PR-087 | Cookie Consent | Legal counsel | P1 | M |
| PR-088 | Analytics | Product analyst | P1 | M |
| PR-089 | Accessibility | Product designer | P0 | L |
| PR-090 | SEO Basics | Frontend engineer | P2 | S |
| PR-091 | Prompt Injection | AI engineer | P0 | L |
| PR-092 | Token Costs | AI engineer | P0 | M |
| PR-093 | Spend Caps | Finance lead | P0 | S |
| PR-094 | Context Limits | AI engineer | P1 | M |
| PR-095 | Model Fallbacks | AI engineer | P1 | M |
| PR-096 | Streaming | AI engineer | P1 | M |
| PR-097 | Provider Rate Limits | AI engineer | P1 | M |
| PR-098 | Evals | AI engineer | P0 | L |
| PR-099 | Hallucination Checks | AI engineer | P0 | L |
| PR-100 | Embeddings | AI engineer | P1 | M |
| PR-101 | Vector Search | AI engineer | P1 | M |
| PR-102 | Caching AI Answers | AI engineer | P2 | M |
| PR-103 | Disaster Recovery Drills | Engineering manager | P0 | L |

### K.4 Security control coverage

<a id="k-4-security-control-coverage"></a>

| Control | Name | Risk | Related controls |
| --- | --- | --- | --- |
| SEC-01 | Hide API keys and secrets | Critical | SEC-L1, PR-062 |
| SEC-02 | Check environment variables | Critical | SEC-01, PR-068 |
| SEC-03 | Check Git history for leaks | Critical | SEC-01, PR-063 |
| SEC-04 | Protect admin pages | Critical | SEC-06, PR-062, STATE-06 |
| SEC-05 | Add secure authentication | Critical | SEC-54, PR-054, PR-058 |
| SEC-06 | Check user permissions | Critical | SEC-04, PR-011, PR-048 |
| SEC-07 | Encrypt data in transit | Critical | PR-075, SEC-L5 |
| SEC-08 | Configure security headers | High | PR-050, PR-051 |
| SEC-09 | Validate and sanitize input | Critical | PR-048, PR-060 |
| SEC-10 | Prevent SQL injection | Critical | PR-049, PR-048 |
| SEC-11 | Prevent cross-site scripting | Critical | PR-050, SEC-08 |
| SEC-12 | Prevent CSRF | High | PR-051, PR-052 |
| SEC-13 | Restrict CORS | High | PR-052, PR-051 |
| SEC-14 | Prevent SSRF | High | PR-053, PR-048 |
| SEC-15 | Hash passwords properly | Critical | PR-054, SEC-05 |
| SEC-16 | Secure session management | Critical | PR-055, PR-056 |
| SEC-17 | Rotate and revoke tokens | High | PR-056, PR-055 |
| SEC-18 | Minimize OAuth scopes | Medium | PR-057, STATE-37 |
| SEC-19 | Enforce 2FA | Critical | PR-058, PR-055 |
| SEC-20 | Verify webhook signatures | Critical | PR-059, PR-027 |
| SEC-21 | Limit file uploads | High | PR-060, PR-048 |
| SEC-22 | Keep dependencies updated | High | PR-061, PR-066 |
| SEC-23 | Apply least privilege | Critical | PR-062, SEC-04 |
| SEC-24 | Log and audit security events | High | PR-035, PR-037 |
| SEC-25 | Rate-limit sensitive endpoints | High | PR-058, STATE-29 |
| SEC-26 | Protect against clickjacking | Medium | SEC-08, PR-050 |
| SEC-27 | Prepare an incident response plan | Critical | PR-103, PR-047 |

### K.5 Domain coverage

<a id="k-5-domain-coverage"></a>

| Domain | Name | States | Controls |
| --- | --- | --- | --- |
| DOM-01 | E-commerce | STATE-01, STATE-04, STATE-07, STATE-08, STATE-18, STATE-38 | PR-009, PR-022, PR-077, PR-078, PR-081 |
| DOM-02 | Banking and fintech | STATE-05, STATE-10, STATE-17, STATE-18, STATE-29, STATE-31 | PR-008, PR-009, PR-010, PR-022, PR-077, PR-103 |
| DOM-03 | SaaS dashboards | STATE-01, STATE-02, STATE-15, STATE-19, STATE-21, STATE-31 | PR-014, PR-023, PR-043, PR-062, PR-083 |
| DOM-04 | Social media apps | STATE-02, STATE-27, STATE-28, STATE-41, STATE-42, STATE-45 | PR-014, PR-029, PR-060, PR-087, PR-088 |
| DOM-05 | Travel and booking | STATE-04, STATE-08, STATE-13, STATE-18, STATE-33, STATE-30 | PR-020, PR-022, PR-077, PR-080, PR-081 |
| DOM-06 | Healthcare apps | STATE-05, STATE-09, STATE-13, STATE-18, STATE-31, STATE-34 | PR-008, PR-054, PR-084, PR-085, PR-086, PR-089 |
| DOM-07 | Educational apps | STATE-02, STATE-24, STATE-25, STATE-33, STATE-42 | PR-014, PR-023, PR-043, PR-083 |
| DOM-08 | AI chat products | STATE-02, STATE-05, STATE-29, STATE-30, STATE-41, STATE-44 | PR-020, PR-091, PR-092, PR-095, PR-098, PR-099, PR-101 |
| DOM-09 | Mobile apps | STATE-02, STATE-11, STATE-26, STATE-35, STATE-37, STATE-45 | PR-020, PR-032, PR-033, PR-075, PR-089 |
| DOM-10 | Landing pages | STATE-01, STATE-07, STATE-09, STATE-34 | PR-032, PR-033, PR-090, PR-087 |
| DOM-11 | Onboarding | STATE-01, STATE-24, STATE-25, STATE-33, STATE-37, STATE-36 | PR-043, PR-070, PR-088 |
| DOM-12 | Settings | STATE-03, STATE-07, STATE-09, STATE-10, STATE-17, STATE-27 | PR-043, PR-055, PR-083 |
| DOM-13 | Search and filtering | STATE-02, STATE-08, STATE-15, STATE-42 | PR-014, PR-029, PR-100, PR-101 |

## Appendix L: Master checklists

<a id="appendix-l-master-checklists"></a>

These checklists consolidate the operational items that must be verified before launch and during routine operation. They are intentionally short enough to review in one sitting and specific enough to act on.

### L.1 Security checklist

<a id="l-1-security-checklist"></a>

- [ ] No API keys, passwords, tokens, or database URLs in source code.
- [ ] No secrets in Git history.
- [ ] All leaked keys revoked and rotated.
- [ ] .env files are ignored by Git.
- [ ] .env.example contains names only.
- [ ] Production and development use separate secrets.
- [ ] No secret appears in the browser bundle.
- [ ] No service-role or admin key is exposed to the client.
- [ ] All sensitive database tables have row-level security or equivalent authorization.
- [ ] Users cannot access or modify other users' data.
- [ ] Admin actions are protected server-side.
- [ ] Input is validated on the server.
- [ ] HTTPS is enabled.
- [ ] Security headers are configured.
- [ ] Sessions expire and can be revoked.
- [ ] Two-factor authentication is required for administrators.
- [ ] Webhook signatures are verified.
- [ ] File uploads are limited in size and type.
- [ ] Dependencies are scanned and updated.
- [ ] Access is reviewed quarterly.
- [ ] Audit logs record security events.
- [ ] Incident response has been rehearsed.

### L.2 Code checklist

<a id="l-2-code-checklist"></a>

- [ ] Unused pages and routes removed.
- [ ] Debug and test pages removed.
- [ ] Mock data removed or clearly separated.
- [ ] Console logs removed or reduced.
- [ ] TO-DO and FIX-ME items reviewed.
- [ ] Production build succeeds.
- [ ] Lint and type checks pass.
- [ ] Dependencies checked for vulnerabilities.
- [ ] Error boundaries wrap major regions.
- [ ] Loading, empty, and error states are implemented.
- [ ] Keyboard and screen reader behavior verified.
- [ ] No hardcoded URLs or credentials.

### L.3 Database checklist

<a id="l-3-database-checklist"></a>

- [ ] Production database is separate from development.
- [ ] Backups enabled and tested.
- [ ] Backup restore tested.
- [ ] Migrations reviewed and reversible.
- [ ] Indexes reviewed for main queries.
- [ ] Connection pooling configured.
- [ ] N+1 queries eliminated on hot paths.
- [ ] Transactions cover multi-step writes.
- [ ] Row locking protects sensitive balances.
- [ ] Unique and foreign key constraints in place.
- [ ] Soft deletes configured where needed.
- [ ] Pagination enforced on list endpoints.
- [ ] Timezones stored in UTC.

### L.4 Deployment checklist

<a id="l-4-deployment-checklist"></a>

- [ ] GitHub repository connected.
- [ ] Production environment variables added.
- [ ] Production build deployed.
- [ ] Custom domain connected.
- [ ] HTTPS working with auto-renewal.
- [ ] Previous deployment can be restored.
- [ ] Deployment is automated from main.
- [ ] Staging mirrors production.
- [ ] Preview deployments work for pull requests.
- [ ] Database migrations are backward-compatible.
- [ ] Rollback has been tested.
- [ ] Feature flags cover risky changes.

### L.5 Testing checklist

<a id="l-5-testing-checklist"></a>

- [ ] Sign-up tested on the live URL.
- [ ] Login tested on the live URL.
- [ ] Password reset tested on the live URL.
- [ ] Core feature tested on the live URL.
- [ ] Payments tested safely.
- [ ] File uploads tested.
- [ ] Mobile tested.
- [ ] Error states tested.
- [ ] Authorization tested.
- [ ] Browser bundle checked for secrets.
- [ ] Accessibility tested with keyboard and screen reader.
- [ ] Performance tested on a throttled network.

### L.6 Monitoring checklist

<a id="l-6-monitoring-checklist"></a>

- [ ] Error tracking enabled.
- [ ] Uptime monitoring enabled.
- [ ] Logs do not contain secrets.
- [ ] Alerts configured and linked to runbooks.
- [ ] Backup monitoring configured.
- [ ] Rollback plan documented.
- [ ] Status page published.
- [ ] Postmortem template ready.
- [ ] On-call rotation assigned.
- [ ] Incident response rehearsed.

## Appendix M: ID index

<a id="appendix-m-id-index"></a>

The index lists every stable identifier in the manual. Use it to reference entries in documents, tickets, and reviews.

| ID | Type | Name |
| --- | --- | --- |
| DOM-01 | Domain | E-commerce |
| DOM-02 | Domain | Banking and fintech |
| DOM-03 | Domain | SaaS dashboards |
| DOM-04 | Domain | Social media apps |
| DOM-05 | Domain | Travel and booking |
| DOM-06 | Domain | Healthcare apps |
| DOM-07 | Domain | Educational apps |
| DOM-08 | Domain | AI chat products |
| DOM-09 | Domain | Mobile apps |
| DOM-10 | Domain | Landing pages |
| DOM-11 | Domain | Onboarding |
| DOM-12 | Domain | Settings |
| DOM-13 | Domain | Search and filtering |
| LAW-01 | Law | Jakob's Law |
| LAW-02 | Law | Fitts's Law |
| LAW-03 | Law | Hick's Law |
| LAW-04 | Law | Miller's Law |
| LAW-05 | Law | Postel's Law |
| LAW-06 | Law | Peak-End Rule |
| LAW-07 | Law | Aesthetic-Usability Effect |
| LAW-08 | Law | Von Restorff Effect |
| LAW-09 | Law | Tesler's Law |
| LAW-10 | Law | Doherty Threshold |
| LAW-11 | Law | Goal-Gradient Effect |
| LAW-12 | Law | Zeigarnik Effect |
| LAW-13 | Law | Parkinson's Law |
| LAW-14 | Law | Pareto Principle |
| LAW-15 | Law | Paradox of the Active User |
| LAW-16 | Law | Selective Attention |
| LAW-17 | Law | Cognitive Load Theory |
| LAW-18 | Law | Flow |
| LAW-19 | Law | Gestalt Proximity |
| LAW-20 | Law | Gestalt Similarity |
| LAW-21 | Law | Gestalt Closure |
| LAW-22 | Law | Gestalt Continuity |
| LAW-23 | Law | Gestalt Common Region |
| LAW-24 | Law | Gestalt Figure/Ground |
| LAW-25 | Law | Gestalt Uniform Connectedness |
| LAW-26 | Law | Gestalt Common Fate |
| LAW-27 | Law | Gestalt Symmetry |
| LAW-28 | Law | Gestalt Past Experience |
| LAW-29 | Law | Prägnanz (Occam's Razor for perception) |
| LAW-30 | Law | Serial Position Effect |
| LAW-31 | Law | Anchoring and Adjustment |
| LAW-32 | Law | Loss Aversion |
| LAW-33 | Law | Social Proof |
| LAW-34 | Law | Goodhart's Law |
| LAW-35 | Law | Hyrum's Law |
| LAW-36 | Law | Chesterton's Fence |
| LAW-37 | Law | Conway's Law |
| LAW-38 | Law | Brooks's Law |
| LAW-39 | Law | Hofstadter's Law |
| LAW-40 | Law | Mere Exposure Effect |
| PR-001 | Production control | Indexes |
| PR-002 | Production control | N+1 Queries |
| PR-003 | Production control | Connection Pooling |
| PR-004 | Production control | Migrations |
| PR-005 | Production control | Migration Rollbacks |
| PR-006 | Production control | Backups |
| PR-007 | Production control | Testing a Restore |
| PR-008 | Production control | Transactions |
| PR-009 | Production control | Race Conditions |
| PR-010 | Production control | Row Locking |
| PR-011 | Production control | Unique Constraints |
| PR-012 | Production control | Foreign Keys |
| PR-013 | Production control | Soft Deletes |
| PR-014 | Production control | Pagination |
| PR-015 | Production control | Timezones |
| PR-016 | Production control | Caching |
| PR-017 | Production control | Cache Invalidation |
| PR-018 | Production control | Load Testing |
| PR-019 | Production control | Cold Starts |
| PR-020 | Production control | Timeouts |
| PR-021 | Production control | Retries with Backoff |
| PR-022 | Production control | Idempotency |
| PR-023 | Production control | Queues |
| PR-024 | Production control | Background Jobs |
| PR-025 | Production control | Dead Letter Queues |
| PR-026 | Production control | Cron Jobs |
| PR-027 | Production control | Webhooks |
| PR-028 | Production control | Webhook Retries |
| PR-029 | Production control | Debouncing |
| PR-030 | Production control | Autoscaling |
| PR-031 | Production control | CDN |
| PR-032 | Production control | Image Optimization |
| PR-033 | Production control | Bundle Size |
| PR-034 | Production control | Error Tracking |
| PR-035 | Production control | Structured Logs |
| PR-036 | Production control | Uptime Monitoring |
| PR-037 | Production control | Alerts |
| PR-038 | Production control | Health Checks |
| PR-039 | Production control | Error Boundaries |
| PR-040 | Production control | Friendly Error Pages |
| PR-041 | Production control | Status Page |
| PR-042 | Production control | Rollbacks |
| PR-043 | Production control | Feature Flags |
| PR-044 | Production control | Kill Switches |
| PR-045 | Production control | Circuit Breakers |
| PR-046 | Production control | Fallbacks |
| PR-047 | Production control | Postmortems |
| PR-048 | Production control | Input Validation |
| PR-049 | Production control | SQL Injection |
| PR-050 | Production control | XSS |
| PR-051 | Production control | CSRF |
| PR-052 | Production control | CORS |
| PR-053 | Production control | SSRF |
| PR-054 | Production control | Password Hashing |
| PR-055 | Production control | Session Expiry |
| PR-056 | Production control | Token Rotation |
| PR-057 | Production control | OAuth Scopes |
| PR-058 | Production control | 2FA |
| PR-059 | Production control | Webhook Signatures |
| PR-060 | Production control | Upload Limits |
| PR-061 | Production control | Dependency Updates |
| PR-062 | Production control | Least Privilege |
| PR-063 | Production control | Git Branches |
| PR-064 | Production control | Code Review |
| PR-065 | Production control | Tests |
| PR-066 | Production control | CI/CD |
| PR-067 | Production control | Staging |
| PR-068 | Production control | Dev vs Prod |
| PR-069 | Production control | Preview Deploys |
| PR-070 | Production control | Seed Data |
| PR-071 | Production control | Versioning |
| PR-072 | Production control | Changelogs |
| PR-073 | Production control | Infrastructure as Code |
| PR-074 | Production control | DNS |
| PR-075 | Production control | SSL Renewal |
| PR-076 | Production control | Email SPF + DKIM |
| PR-077 | Production control | Stripe Webhooks |
| PR-078 | Production control | Failed Payments |
| PR-079 | Production control | Refunds |
| PR-080 | Production control | Proration |
| PR-081 | Production control | Sales Tax and VAT |
| PR-082 | Production control | Invoices |
| PR-083 | Production control | Usage Limits |
| PR-084 | Production control | Account Deletion |
| PR-085 | Production control | Data Export |
| PR-086 | Production control | Privacy Policy |
| PR-087 | Production control | Cookie Consent |
| PR-088 | Production control | Analytics |
| PR-089 | Production control | Accessibility |
| PR-090 | Production control | SEO Basics |
| PR-091 | Production control | Prompt Injection |
| PR-092 | Production control | Token Costs |
| PR-093 | Production control | Spend Caps |
| PR-094 | Production control | Context Limits |
| PR-095 | Production control | Model Fallbacks |
| PR-096 | Production control | Streaming |
| PR-097 | Production control | Provider Rate Limits |
| PR-098 | Production control | Evals |
| PR-099 | Production control | Hallucination Checks |
| PR-100 | Production control | Embeddings |
| PR-101 | Production control | Vector Search |
| PR-102 | Production control | Caching AI Answers |
| PR-103 | Production control | Disaster Recovery Drills |
| RES-01 | Research method | Usability testing |
| RES-02 | Research method | First-click testing |
| RES-03 | Research method | Tree testing |
| RES-04 | Research method | Card sorting |
| RES-05 | Research method | A/B testing |
| RES-06 | Research method | Task-completion analysis |
| RES-07 | Research method | Time-on-task analysis |
| RES-08 | Research method | Error-rate analysis |
| RES-09 | Research method | System Usability Scale |
| RES-10 | Research method | Heatmaps |
| RES-11 | Research method | Session recordings |
| RES-12 | Research method | User interviews |
| RES-13 | Research method | Analytics funnels |
| RES-14 | Research method | Diary studies |
| SEC-01 | Security check | Hide API keys and secrets |
| SEC-02 | Security check | Check environment variables |
| SEC-03 | Security check | Check Git history for leaks |
| SEC-04 | Security check | Protect admin pages |
| SEC-05 | Security check | Add secure authentication |
| SEC-06 | Security check | Check user permissions |
| SEC-07 | Security check | Encrypt data in transit |
| SEC-08 | Security check | Configure security headers |
| SEC-09 | Security check | Validate and sanitize input |
| SEC-10 | Security check | Prevent SQL injection |
| SEC-11 | Security check | Prevent cross-site scripting |
| SEC-12 | Security check | Prevent CSRF |
| SEC-13 | Security check | Restrict CORS |
| SEC-14 | Security check | Prevent SSRF |
| SEC-15 | Security check | Hash passwords properly |
| SEC-16 | Security check | Secure session management |
| SEC-17 | Security check | Rotate and revoke tokens |
| SEC-18 | Security check | Minimize OAuth scopes |
| SEC-19 | Security check | Enforce 2FA |
| SEC-20 | Security check | Verify webhook signatures |
| SEC-21 | Security check | Limit file uploads |
| SEC-22 | Security check | Keep dependencies updated |
| SEC-23 | Security check | Apply least privilege |
| SEC-24 | Security check | Log and audit security events |
| SEC-25 | Security check | Rate-limit sensitive endpoints |
| SEC-26 | Security check | Protect against clickjacking |
| SEC-27 | Security check | Prepare an incident response plan |
| SEC-L1 | Security layer | Backend Architecture & Secret Isolation |
| SEC-L2 | Security layer | Build Obfuscation & Symbol Stripping |
| SEC-L3 | Security layer | Anti-Cloning, Signature Lock & RASP |
| SEC-L4 | Security layer | Anti-LLM Reverse Engineering Defense |
| SEC-L5 | Security layer | API Traffic Lock (SSL Pinning) & Asset Encryption |
| SEC-L6 | Security layer | Name, Logo & Design Legal Protection (Brand Shield) |
| STATE-01 | UI state | Empty State |
| STATE-02 | UI state | Loading State |
| STATE-03 | UI state | Saving State |
| STATE-04 | UI state | Progress State |
| STATE-05 | UI state | Error State |
| STATE-06 | UI state | Permission Denied |
| STATE-07 | UI state | Success State |
| STATE-08 | UI state | No Results State |
| STATE-09 | UI state | Validation State |
| STATE-10 | UI state | Warning State |
| STATE-11 | UI state | Offline State |
| STATE-12 | UI state | Reconnecting State |
| STATE-13 | UI state | Session Expired |
| STATE-14 | UI state | Unsaved Changes |
| STATE-15 | UI state | Partial Success |
| STATE-16 | UI state | Disabled State |
| STATE-17 | UI state | Confirmation State |
| STATE-18 | UI state | Timeout State |
| STATE-19 | UI state | Conflict State |
| STATE-20 | UI state | Upload / Download State |
| STATE-21 | UI state | Background Processing |
| STATE-22 | UI state | Cancelled State |
| STATE-23 | UI state | Maintenance State |
| STATE-24 | UI state | First-Time User |
| STATE-25 | UI state | Completion State |
| STATE-26 | UI state | Hover / Focus / Pressed |
| STATE-27 | UI state | Instant Update & Undo (Optimistic UI) |
| STATE-28 | UI state | Undo State |
| STATE-29 | UI state | Too Many Requests |
| STATE-30 | UI state | Waiting in Queue |
| STATE-31 | UI state | Old Data State |
| STATE-32 | UI state | Sync State |
| STATE-33 | UI state | Multi-Step Form |
| STATE-34 | UI state | Accessibility State |
| STATE-35 | UI state | Update Required |
| STATE-36 | UI state | Deferred Deep Link |
| STATE-37 | UI state | OS Permission Primer |
| STATE-38 | UI state | Quota / Credit Exhausted |
| STATE-39 | UI state | Read-Only Mode |
| STATE-40 | UI state | Deprecation & Sunset Notice |
| STATE-41 | UI state | Streaming Partial Output |
| STATE-42 | UI state | Infinite Scroll End |
| STATE-43 | UI state | Idle Timeout Warning |
| STATE-44 | UI state | Storage Limit Reached |
| STATE-45 | UI state | Background Refresh (Pull-to-Refresh) |

## Appendix N: Reading paths and study plans

<a id="appendix-n-reading-paths-and-study-plans"></a>

The manual supports several study plans. Choose the one that matches your role and the time available.

| Plan | Duration | Sequence | Outcome |
| --- | --- | --- | --- |
| Design foundations | 2 weeks | Volume 1, Volume 2, Volume 3 | Apply laws and states to a live screen. |
| Production readiness | 1 week | Volume 4, Volume 5, Appendix L | Run a release readiness review. |
| Security hardening | 2 weeks | Volume 5, Volume 4 security controls, Appendix K | Complete a threat model and control review. |
| Research practice | 3 weeks | Volume 7, Volume 1, Volume 2 | Design and run a study. |
| New team onboarding | 4 weeks | Volume 1, ID index, role guide, Appendix E | Contribute to design and delivery. |
| Incident readiness | 1 week | Volume 9, Appendix J, Appendix L.6 | Run a tabletop exercise. |
| Launch planning | 1 week | Volume 9, Appendix I, Appendix L | Produce a launch plan. |

## Appendix O: Glossary of symbols and abbreviations

<a id="appendix-o-glossary-of-symbols-and-abbreviations"></a>

| Symbol | Meaning |
| --- | --- |
| MT | Movement time in Fitts's Law |
| RT | Reaction time in Hick's Law |
| ID | Index of difficulty |
| IP | Index of performance |
| D | Distance to target |
| W | Width of target |
| n | Number of choices |
| a, b | Empirical constants |
| SLO | Service level objective |
| SLI | Service level indicator |
| MTTR | Mean time to recovery |
| RTO | Recovery time objective |
| RPO | Recovery point objective |
| PII | Personally identifiable information |
| RLS | Row-level security |
| CSP | Content Security Policy |
| SSRF | Server-side request forgery |
| XSS | Cross-site scripting |
| CSRF | Cross-site request forgery |
| MFA | Multi-factor authentication |
| TOTP | Time-based one-time password |
| DLQ | Dead-letter queue |
| RAG | Retrieval-augmented generation |
