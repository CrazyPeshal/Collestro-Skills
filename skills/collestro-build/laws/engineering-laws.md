# Engineering Laws — Field Reference

Part of `collestro-build`, also used by `collestro-plan` and `collestro-review`. Each law is a heuristic with a known origin and known limits. Use them to ask better questions, not to end arguments.

## Table of contents

1. [SOLID](#solid)
2. [DRY](#dry)
3. [KISS](#kiss)
4. [YAGNI](#yagni)
5. [Conway's Law](#conways-law)
6. [Hyrum's Law](#hyrums-law)
7. [Gall's Law](#galls-law)
8. [Brooks's Law](#brookss-law)
9. [Goodhart's Law](#goodharts-law)
10. [Law of Demeter](#law-of-demeter)
11. [CAP theorem](#cap-theorem)
12. [Amdahl's Law](#amdahls-law)
13. [Tension map](#tension-map)
14. [Review prompts](#review-prompts)

---

## SOLID

Five object-oriented design principles gathered by Robert C. Martin (c. 2000); the acronym is credited to Michael Feathers.

### S — Single Responsibility
**Definition.** A module should have one reason to change (Martin later phrased it as "one actor").
**Apply.** Split code that serves different stakeholders: billing rules and report formatting change for different reasons.
**Good.** `InvoiceCalculator` computes totals; `InvoicePrinter` formats them.
**Bad.** `Invoice` computes tax, writes PDFs, and sends email.
**Edge.** Over-splitting creates many tiny classes with scattered logic. Cohesion matters more than count.
**Verify.** Ask "who asks for this to change?" If the answer has two names, split.

### O — Open/Closed
**Definition.** Software entities should be open for extension but closed for modification (Bertrand Meyer, 1988; reinterpreted by Martin around abstractions).
**Apply.** Introduce a seam (interface, strategy, plugin point) where variation is real and recurring.
**Good.** A payment processor interface with provider implementations added without editing checkout.
**Bad.** A growing `switch(type)` edited for every new type, or an interface created for a single implementation "just in case".
**Edge.** Extension points are guesses about the future; add them after the second case, not before the first.

### L — Liskov Substitution
**Definition.** Subtypes must be substitutable for their base types without altering correctness (Barbara Liskov, 1987).
**Apply.** A subclass must accept at least what the base accepts (no stronger preconditions) and guarantee at least what the base guarantees (no weaker postconditions).
**Good.** `ReadOnlyList` does not inherit from `List` if it throws on `add`; use a narrower interface.
**Bad.** `Square extends Rectangle` where setting width also changes height breaks callers.
**Edge.** Languages with exceptions blur contracts; document them.

### I — Interface Segregation
**Definition.** Clients should not depend on methods they do not use.
**Apply.** Prefer small, role-specific interfaces.
**Good.** `Reader` and `Writer` separately.
**Bad.** A 30-method `Service` interface that every test double must implement.
**Edge.** In Go-style structural typing the consumer defines the interface, which makes this natural.

### D — Dependency Inversion
**Definition.** High-level policy should not depend on low-level detail; both depend on abstractions.
**Apply.** The domain defines the port; infrastructure implements it. Inject dependencies.
**Good.** `OrderService` depends on `OrderRepository` (interface owned by the domain).
**Bad.** `OrderService` constructs a database client directly.
**Edge.** Do not invert everything; stable, standard-library dependencies need no wrapper.

**Common mistakes (SOLID overall).** Treating principles as rules, creating abstraction layers with a single implementation, and applying OO vocabulary to code that is better as functions and data.

---

## DRY

**Definition.** "Every piece of knowledge must have a single, unambiguous, authoritative representation within a system" (Hunt and Thomas, *The Pragmatic Programmer*).
**Key point.** DRY is about duplicated *knowledge*, not duplicated text. Two code blocks that look alike but change for different reasons are not a DRY violation.
**Apply.** Extract when the duplicate encodes the same rule (tax rate, validation, schema); generate code from a single schema.
**Good.** One definition of an API schema generating client types and docs.
**Bad.** Merging two similar functions via flags and conditionals into a single hard-to-read function ("wrong abstraction", Sandi Metz).
**Rule of thumb.** Tolerate duplication until the third occurrence ("rule of three"), then check that the pieces change together.
**Verify.** Change the rule in one place: how many places must be edited?

---

## KISS

**Definition.** Keep it simple; prefer the simplest design that works.
**Origin.** Attributed to Kelly Johnson, Lockheed Skunk Works (aircraft that an average mechanic could repair in the field).
**Apply.** Choose plain functions, data structures, and standard libraries before frameworks and patterns.
**Good.** A cron job and a table for a nightly report.
**Bad.** An event-sourced microservice mesh for the same task.
**Edge.** Simple is not the same as easy or familiar. Simple means few interleaved concepts (Rich Hickey, "Simple Made Easy").
**Verify.** Explain the design to a new teammate in five minutes; list moving parts.

---

## YAGNI

**Definition.** Do not build capability until it is needed. From Extreme Programming (Ron Jeffries, Kent Beck).
**Apply.** Implement today's requirement; keep the design easy to change.
**Good.** A single configuration constant until a second value is actually needed.
**Bad.** A pluggable multi-tenant permission framework for an app with one user.
**Edge.** YAGNI does not forbid designing for known near-term needs, writing tests, or keeping code clean. Things that are expensive to retrofit (data migrations, public APIs, security boundaries) deserve earlier thought.
**Verify.** For each new abstraction, name the requirement that needs it this sprint.

---

## Conway's Law

**Definition.** Organisations design systems that mirror their communication structures (Melvin Conway, 1968).
**Apply.** Treat team boundaries as architecture. If you want a modular system, shape teams around modules (the "inverse Conway manoeuvre").
**Good.** A stream-aligned team owns a service end to end.
**Bad.** A frontend team, a backend team, and a database team that must coordinate on every feature, producing a layered architecture and long lead times.
**Edge.** Communication structure includes informal and cross-company relationships.
**Verify.** Draw the system and the org chart; compare the boundaries.

---

## Hyrum's Law

**Definition.** With enough users of an API, it does not matter what you promise in the contract: all observable behaviours of your system will be depended on by somebody (Hyrum Wright).
**Apply.** Treat observable behaviour (ordering, error text, timing, undocumented fields) as part of the interface for widely used APIs; randomise unspecified behaviour (e.g. map iteration order) to discourage reliance; version deliberately; deprecate with notice.
**Good.** Go randomises map iteration so code cannot depend on order.
**Bad.** Fixing an undocumented quirk in a popular library and breaking thousands of callers.
**Edge.** Small internal APIs with few callers can be changed freely; the law bites with scale.
**Verify.** Run contract and compatibility tests against the old and new versions.

---

## Gall's Law

**Definition.** A complex system that works is invariably found to have evolved from a simple system that worked. A complex system designed from scratch never works and cannot be patched up to make it work (John Gall, *Systemantics*).
**Apply.** Build the thinnest end-to-end slice first, then grow it.
**Good.** A walking skeleton: one request through UI, API, database, and deployment.
**Bad.** Months building a platform before any feature runs.
**Edge.** Known-good building blocks (databases, queues) are themselves evolved systems; composing proven parts is not "from scratch".
**Verify.** Can you run the whole thing today, however small?

---

## Brooks's Law

**Definition.** Adding manpower to a late software project makes it later (Fred Brooks, *The Mythical Man-Month*, 1975).
**Why.** Onboarding cost and communication paths grow (n(n−1)/2).
**Apply.** Reduce scope or move the date; add people early and only for separable work.
**Edge.** Applies to tightly coupled work. Genuinely parallel tasks scale better.
**Verify.** Estimate onboarding time and coordination overhead before adding staff.

---

## Goodhart's Law

**Definition.** When a measure becomes a target, it ceases to be a good measure (commonly attributed to Goodhart, paraphrased by Marilyn Strathern).
**Apply.** Pair each metric with a counter-metric (velocity with quality; coverage with mutation score or escaped defects); review metrics for gaming; keep some measures informational.
**Good.** Track deployment frequency together with change-failure rate.
**Bad.** Mandating 90% line coverage and receiving assertion-free tests.
**Edge.** Targets are still useful when they are hard to game and tied to outcomes.
**Verify.** Ask "how could we hit this number while making things worse?"

---

## Law of Demeter

**Definition.** A unit should talk only to its immediate friends (Ian Holland, Northeastern University, 1987). Often written as "only one dot".
**Apply.** Do not reach through objects (`order.getCustomer().getAddress().getCity()`); ask the object that owns the data or expose the needed operation.
**Good.** `order.shippingCity()`.
**Bad.** Long chains that couple the caller to the internal structure of several classes.
**Edge.** Fluent builders and data structures (pure data, DTOs) are not violations in spirit; chains over plain data are fine.
**Verify.** If an intermediate type changes, how many callers break?

---

## CAP theorem

**Definition.** A distributed data store cannot simultaneously guarantee Consistency (linearizability), Availability (every non-failing node responds), and Partition tolerance (Eric Brewer's conjecture, 2000; proven by Gilbert and Lynch, 2002).
**Practical reading.** Partitions will happen, so during a partition you choose between consistency and availability for the affected operations.
**Apply.** Decide per operation: payments and inventory decrement favour consistency; feeds and counters can favour availability with eventual consistency.
**Good.** A CP system rejecting writes during a partition for ledger entries; an AP system serving possibly stale product listings.
**Edge.** CAP describes behaviour during a partition. When there is no partition, the trade-off is latency vs consistency (Abadi's PACELC). Many systems offer tunable consistency per request.
**Common mistakes.** Labelling a whole product "CP" or "AP"; ignoring latency.
**Verify.** Test behaviour under injected network partitions.

---

## Amdahl's Law

**Definition.** The speed-up from parallelising a task is limited by its serial portion. For parallel fraction *p* and *n* processors: speedup = 1 / ((1 − p) + p / n) (Gene Amdahl, 1967).
**Worked numbers.** If 90% of work is parallel (p = 0.9): n = 10 gives about 5.3×; n = 100 gives about 9.2×; the limit is 10×.
**Apply.** Profile first; optimise the largest serial fraction; reduce locks and shared state.
**Good.** Removing a global lock that serialised 20% of request time.
**Bad.** Doubling cores for a workload that is 50% serial.
**Edge.** Gustafson's Law notes that larger problems scale with more processors; Amdahl assumes a fixed problem size.
**Verify.** Measure the serial fraction with a profiler or scaling experiment.

---

## Tension map

| Pair | Tension | Resolution |
|---|---|---|
| DRY vs KISS | Abstraction removes repetition but adds indirection | Duplicate until the third use; extract only shared knowledge |
| YAGNI vs Open/Closed | Extension points are speculative | Add the seam after the second concrete case |
| Conway vs Gall | Org shape vs evolution | Evolve the system and the teams together |
| Goodhart vs measurement | Targets distort | Use paired metrics and outcomes |
| Hyrum vs YAGNI | Anything observable becomes contract | Keep public surfaces small; document and test them |

## Review prompts

1. Which law is being invoked, and what evidence supports it in this case?
2. What is the cost of the abstraction compared to the duplication?
3. Which behaviours are observable by callers, and are they intended?
4. Which metric is being targeted, and what is its counter-metric?
5. Where is the serial bottleneck, measured rather than guessed?
