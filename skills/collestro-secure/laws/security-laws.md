# Security Laws - Fifteen Invariants for Building, Reviewing, and Defending Systems

Part of `collestro-secure` (laws/). Companions: the Security Gate (S1-S8) in `collestro-secure.md`, the rule catalog in `rules/security-rule-catalog.md`, and the deep checklists under `checklists/` and `references/`. The gate says what to check before handover. This file says why those checks exist, where each underlying principle comes from, and what it looks like when a principle is honored or quietly ignored.

A law is not another checkbox. The gate and the rule catalog can be satisfied by a mechanical pass; the laws are the reasons the mechanical passes exist. When a delivery fails a check and nobody remembers why the check was there, this file is the answer.

## Table of contents

- [0. About these laws](#0-about-these-laws)
- [1. Least privilege](#1-least-privilege)
- [2. Fail-safe defaults](#2-fail-safe-defaults)
- [3. Defense in depth](#3-defense-in-depth)
- [4. Economy of mechanism](#4-economy-of-mechanism)
- [5. Complete mediation](#5-complete-mediation)
- [6. Open design](#6-open-design)
- [7. Separation of privilege](#7-separation-of-privilege)
- [8. Psychological acceptability](#8-psychological-acceptability)
- [9. The client is hostile](#9-the-client-is-hostile)
- [10. Secrets are liabilities](#10-secrets-are-liabilities)
- [11. Input validation is a contract](#11-input-validation-is-a-contract)
- [12. Authorization is a server concern](#12-authorization-is-a-server-concern)
- [13. Attack surface grows monotonically](#13-attack-surface-grows-monotonically)
- [14. The patching clock](#14-the-patching-clock)
- [15. Security is a process, not a state](#15-security-is-a-process-not-a-state)
- [16. Where laws collide](#16-where-laws-collide)

## 0. About these laws

### What counts as a law here

A law, as this file uses the word, is a stable observation about hostile systems: a statement that has held across decades, platforms, and attackers, and that keeps producing the same failure when ignored. Laws are not statutes and not mathematics. Each one can be traded away in a specific situation - but the trade is a decision with a cost, and this file insists the cost be written down.

Laws differ from rules in scope and half-life. A rule such as "escape JSON embedded in script blocks" may become obsolete when a platform changes. A law such as "the client is hostile" survives the platform change, because the next platform is also a thing attackers control one side of.

The two files are designed to be read together. The rule catalog (`rules/security-rule-catalog.md`) carries the checkable statements; this file carries the reasoning. Every rule group there descends from specific laws here, and the mapping below is the bridge.

### Law, rule, checklist: who does what

| Artifact | Question it answers | Half-life | Used when |
|---|---|---|---|
| Security Gate (S1-S8) | Is this delivery safe to hand over? | Long | Before every handover |
| Rule catalog (R-SEC-01..60) | What exactly must be true, and how do I verify it? | Medium | During implementation and review |
| Checklists and references | How do I do this specific thing correctly? | Short | During implementation |
| Laws (this file) | Why does any of this exist, and what happens without it? | Very long | Design, tradeoffs, disagreements |

### Where this file sits in the skill

- `collestro-secure.md` - the workflow and the Security Gate (S1-S8) you run before every handover.
- `rules/security-rule-catalog.md` - the sixty verifiable rules the gate cites, with severity and verification.
- `laws/security-laws.md` - this file: the origins, reasoning, and collision handling behind the rules.
- `references/` - OWASP Top 10 and ASVS mapping, STRIDE threat modeling, frontend checklist, anti-RE volume.
- `checklists/` - the twenty exploit checks and the production control deep dives (PR-048 to PR-062).
- `workflows/` and `sources/` - the six-layer playbook and the tooling repositories with fetch provenance.

When a delivery cites "S4, R-SEC-18, law 12", the chain is: gate item, rule with evidence, and the law that explains why the rule is a BLOCK. Every layer is written down, so the reasoning survives the people who wrote it.

The practical loop: gate step 1 maps the surface, the surface selects rules, rules produce evidence, and when someone asks "why is this rule a BLOCK?", the law behind it is the answer.

### Attribution honesty

This file marks origins honestly. Eight laws descend from Jerome Saltzer and Michael Schroeder's paper "The Protection of Information in Computer Systems" (1975), which collected operating-system design principles that are still the backbone of access-control thinking. One descends from Auguste Kerckhoffs' essay "La cryptographie militaire" (1883). The rest are engineering folklore: statements practitioners repeat because they keep being true, with no single author. Where a named citation circulates (for example, "Weise's law" for the process-not-state maxim) but cannot be confirmed to a primary source, this file says folklore rather than borrowing credibility it cannot verify. Do not upgrade a folklore attribution to a citation without reading the primary source.

| # | Law | Named origin | Status |
|---|---|---|---|
| 1 | Least privilege | Saltzer and Schroeder, 1975 | Documented |
| 2 | Fail-safe defaults | Saltzer and Schroeder, 1975 | Documented |
| 3 | Defense in depth | Industrial and military doctrine (layered defense, IEC 62443 style) | Doctrine, no single author |
| 4 | Economy of mechanism | Saltzer and Schroeder, 1975 | Documented |
| 5 | Complete mediation | Saltzer and Schroeder, 1975 | Documented |
| 6 | Open design | Saltzer and Schroeder, 1975; Kerckhoffs, 1883 | Documented |
| 7 | Separation of privilege | Saltzer and Schroeder, 1975 | Documented |
| 8 | Psychological acceptability | Saltzer and Schroeder, 1975 | Documented |
| 9 | The client is hostile | Web and mobile engineering folklore | Folklore |
| 10 | Secrets are liabilities | Folklore, adjacent to Kerckhoffs 1883 and secret-management practice | Folklore |
| 11 | Input validation is a contract | Design folklore from API practice | Folklore |
| 12 | Authorization is a server concern | Folklore; complete mediation applied to web applications | Folklore with a documented root |
| 13 | Attack surface grows monotonically | Surface metrics: Howard and Wing, "Measuring Relative Attack Surfaces", 2003; the monotonicity phrasing is folklore | Mixed |
| 14 | The patching clock | Folklore; documented kin are Project Zero's 90-day disclosure policy (2014) and the CISA Known Exploited Vulnerabilities catalog | Mixed |
| 15 | Security is a process, not a state | Circulates as "Weise's law"; the closest documented statement is Bruce Schneier, "Security is a process, not a product", Crypto-Gram, May 2000 | Folklore with documented kin |

### How each law is laid out

Each law below has the same eight parts: the statement; origin and observation; why it works; how to apply; a good example; an anti-example; edge cases; common mistakes; and the laws it interacts with. The repetition is deliberate. Security review is repetitive on purpose, and a law file you can scan in the same place every time is worth more than varied prose.

### The fifteen laws in one line each

- **Least privilege.** Grant the minimum that still works, review the grants, revoke the rest.
- **Fail-safe defaults.** Deny unless explicitly permitted; failure lands on the safe side.
- **Defense in depth.** Independent layers, so one failure never equals one breach.
- **Economy of mechanism.** Keep the security design small enough to hold in one head.
- **Complete mediation.** Check authority on every access, not only the first one.
- **Open design.** The system stays safe when the design is public; secrecy lives in keys.
- **Separation of privilege.** Critical actions demand more than one condition.
- **Psychological acceptability.** Protection people cannot use is protection they will bypass.
- **The client is hostile.** Anything outside the server is attacker-controlled until verified.
- **Secrets are liabilities.** Every secret is a future leak; own fewer, rotate faster.
- **Input validation is a contract.** Declare what you accept, enforce it where it counts.
- **Authorization is a server concern.** Hiding a button is not access control.
- **Attack surface grows monotonically.** Every addition stays exposed until someone removes it.
- **The patching clock.** Known vulnerabilities decay your security daily; fixes expire into incidents.
- **Security is a process, not a state.** There is no finish line, only a maintained cadence.

### From laws to rules

The rule catalog implements these laws as verifiable statements. The mapping, so a failed rule can be traced to its reason:

| Law | Implemented by rule group (R-SEC) |
|---|---|
| 1. Least privilege | 31-36 secrets and data; 37-42 third-party scopes |
| 2. Fail-safe defaults | 23-30 forms and inputs (allow-list grammar); 55-60 ops defaults |
| 3. Defense in depth | 07-14 output and injection; 43-48 headers and transport |
| 4. Economy of mechanism | the catalog's size limit: 60 rules, one line of reasoning each |
| 5. Complete mediation | 15-22 auth and session; 55-60 abuse resilience |
| 6. Open design | 31-36 (no secrecy in design); 37-42 (pinned, reviewed suppliers) |
| 7. Separation of privilege | 15-22 (step-up, MFA); 49-54 privacy consents |
| 8. Psychological acceptability | 23-30 forms and inputs; 49-54 privacy and trust |
| 9. The client is hostile | 01-06 surface mapping; 07-14 output and injection |
| 10. Secrets are liabilities | 31-36 secrets and data |
| 11. Input validation is a contract | 23-30 forms and inputs; 07-14 output grammar |
| 12. Authorization is a server concern | 01-06 surface mapping (actor matrix); 15-22 session authority |
| 13. Attack surface grows monotonically | 01-06 surface mapping; 37-42 third-party and supply chain |
| 14. The patching clock | 37-42 third-party and supply chain |
| 15. Security is a process, not a state | the closing section of the catalog: cadence and S1-S7 gates |

### How to use this file

1. When designing a feature, read the laws that touch its trust boundaries and ask which ones the design honors by default.
2. When a gate item or rule feels like bureaucracy, find its law here and re-derive the check from the law; if you cannot, that is a signal the rule needs updating, not that the law is wrong.
3. When two requirements conflict, use section 16, "Where laws collide", instead of inventing an exception silently.
4. When writing a security report exception, name the law being traded away and the compensation applied. "We ship without CSP because the vendor requires inline scripts; law 3 (defense in depth) is compensated by an isolated iframe" is a decision. "CSP omitted" is a hole.
5. When teaching or onboarding, one law per conversation lands better than the whole file.
6. When a rule in the catalog fails repeatedly, check the law above it; the fix may be a habit, not a reminder.

### Reading order by role

- Building a feature: laws 9, 11, and 12 first - they decide where logic, checks, and authority live.
- Reviewing a diff: laws 5, 2, and 1 - mediation, defaults, and scope - catch the most findings per minute.
- Designing infrastructure or CI: laws 1, 3, 10, 13, and 14 - scope, layers, secrets, surface, and clocks.
- Working on privacy, consent, and forms: laws 8 and 11, plus the privacy rules in `rules/security-rule-catalog.md`.
- Setting team policy or process: laws 8, 14, and 15 - they decide friction, cadence, and who the process must serve.

### What these laws are not

They are not legal statutes, not compliance frameworks, and not a substitute for the gate. They do not certify anything. A system can follow every law and still be breached, because laws reduce likelihood and blast radius; they do not promise impossibility. And they are not a license to lecture: the deliverable still ends with the S8 report line, not with philosophy.

They are also not static. When a law's reasoning is falsified by the field, the law is edited and this file's history records why; folklore attributions are upgraded to citations only after a primary source is read.

## 1. Least privilege

> **The law.** Every program, process, account, token, and person should operate with the smallest set of permissions that still lets it complete its job, and no more. Authority that was never granted cannot be abused; authority granted "just in case" eventually is.

One-line version: **grant the minimum, review the grants, revoke the rest.**

### 1.1 Origin and observation

Jerome Saltzer and Michael Schroeder stated this in "The Protection of Information in Computer Systems" (1975) as a design principle: every program and every user of the system should operate using the least set of privileges necessary to complete the job. The idea descends from need-to-know compartments in military organizations, but the 1975 paper grounded it in operating-system machinery and gave it a name that stuck in every field since.

The observation behind it is arithmetic. A compromise can only exercise authority that was granted. A web application whose database account can read one schema leaks one schema when SQL injection lands; the same application using a superuser account loses everything from the same bug. The blast radius of any incident is bounded above by the privileges already in place, and almost never below them.

The paper also warned about the hard half: least privilege is not a setup step, it is a standing condition. Systems drift toward accumulation because every urgent task is easier with broader permissions. The deploy key that got a wildcard in March because staging was broken is the incident report in November. The privilege is forgotten; the exposure is not.

The principle has descendants everywhere: need-to-know compartments, non-root service users, read-only replicas, OAuth scopes, container capability drops, CSP directives. Each is the same idea at a different layer, and a design review is mostly the question of whether someone did this arithmetic honestly for every identity involved. A useful review habit: for each identity, ask what happens if it leaks today. If the honest answer is "everything", the scope review is not finished.

### 1.2 Why it works

It removes entire attack classes instead of mitigating them. An attacker cannot escalate through a permission the system does not hold, cannot pivot with a credential that has nothing to pivot to, and cannot exfiltrate data the service account cannot read. Against unknown vulnerabilities, least privilege is the only control that works before the vulnerability is known.

It converts incidents from disasters into nuisance events. A scoped CI token that can only publish packages turns a leaked token into a release rollback. The same leak on an admin credential turns it into a week of forensics and customer notification.

It also disciplines design. Asking "what is the minimum this service needs?" forces you to name what the service actually does, which surfaces accidental coupling, dead code paths, and credentials nobody remembers creating.

It also fails quietly in the best way: over-privilege rarely causes an incident by itself. It waits, then multiplies the next incident. That delay is why over-privilege is chronically under-prioritized, and why the standing review question is not "are we compromised?" but "how much could the next compromise do?"

### 1.3 How to apply

1. Inventory every identity that holds authority: users, roles, service accounts, API keys, tokens, OAuth grants, cloud roles, CI variables.
2. For each, write down the operations it genuinely performs, from logs and code rather than memory.
3. Write the smallest policy that covers those operations, and nothing else; no wildcards where an exact action works.
4. Separate read from write, and write from administer, even inside one service.
5. Prefer short-lived credentials with automatic expiry over long-lived ones.
6. Give every grant an owner and a review date; a grant nobody owns is a grant nobody revokes.
7. Re-review quarterly and on role change; deletion is a legitimate review outcome.
8. Use break-glass accounts for emergencies, alarm when they are used, and rotate them after each use.
9. Apply the same thinking to data: queries select the columns they need, not SELECT *.
10. Scope client-side authority too: extensions, service workers, and embedded widgets get the narrowest APIs available.
11. Where a platform cannot express fine-grained scopes, shrink the blast radius at the boundary you control - network path, database role, separate project.
12. Write the revocation runbook before the first credential leak, not after it.

### 1.4 Good example

A deployment service that can only push images, never administer the registry:

```yaml
# Scoped CI push policy - the service can deliver, not administer
{
  "Statement": [{
    "Effect": "Allow",
    "Action": [
      "registry:PutImage",
      "registry:GetRepository"
    ],
    "Resource": "arn:registry:prod/team-orders/*"
  }]
}
```

```sql
-- one tier narrower still: the application's database role
GRANT SELECT, INSERT, UPDATE ON orders.* TO 'orders_app';
-- no DROP, no GRANT option, no access to users.* at all
```

If this token leaks, the attacker can pollute the team-orders images, which is bad but bounded, and the audit log names exactly which resources were touched. Recovery is revoking one token and repushing from a clean commit.

### 1.5 Anti-example

The convenience grant that makes every incident a catastrophe:

```json
{
  "Statement": [{
    "Effect": "Allow",
    "Action": "*",
    "Resource": "*"
  }]
}
```

This policy is usually created during a broken deploy and never revisited. The first credential leak now includes billing, DNS, identity, and every bucket in the account. Nothing in the audit trail limits the damage, because nothing limited the authority.

The wildcard also hides intent. Nobody can review what this identity is for, so nobody notices when it starts being used for something new - the grant absorbs its own misuse.

### 1.6 Edge cases

- Legitimate broad roles exist (incident responders, data platform teams). Give them separate, named, audited credentials rather than widening the daily ones.
- Just-in-time elevation with automatic expiry is a valid pattern; the requirement is that elevation is requested, logged, and expires.
- Some platforms make fine-grained scoping awkward. Apply least privilege at the boundary you control (network path, database role, allowlist) and document the residue.
- Local development environments tempt developers into prod-shaped credentials. A leaked laptop should not equal a leaked organization.
- Least privilege interacts with economy of mechanism: ten tightly scoped roles can be harder to audit than three. Scope at the level your team can actually maintain.
- Contractors and integrators: time-box scopes to the contract period and calendar the revocation date at signing.
- Analytics that "needs everything" is usually satisfied by a read-only replica with column-level grants, not by widening the application role.
- Break-glass access belongs in the inventory with an alarm on use and automatic rotation after each use.

### 1.7 Common mistakes

- Scoping a policy once at creation and never reviewing it; systems grow, grants do not shrink by themselves.
- Wildcards in actions while telling yourself the resource list is "the real scope".
- Treating least privilege as an ops-only concern; it applies equally to JS feature flags, OAuth scopes requested by the app, and filesystem permissions.
- Sharing one superuser across services because per-service credentials were "not set up yet".
- Confusing least privilege with zero trust theater: renaming a broad role "least-privilege-role" without changing its policy.
- Auditing role definitions but not the credentials attached to them; the policy is pristine and the token is a year old.
- Trusting provider "least privilege" presets; many start broad and are marketing, not scoping.
- Scoping production carefully while build pipelines and CI variables - where leak rates are highest - stay wide open.
- Reviewing humans' access but not machine access; service accounts outnumber people and are audited less.
- Revoking on offboarding only, when the expensive leaks are the tokens nobody associated with a person at all.

### 1.8 Related laws

- Law 2 (fail-safe defaults): default deny is least privilege at the decision point.
- Law 7 (separation of privilege): splits one strong grant into several weaker conditions.
- Law 13 (attack surface grows monotonically): unused authority is surface that never shrinks on its own.
- Law 15 (security is a process, not a state): grants drift; only a cadence keeps them scoped.
- Law 10 (secrets are liabilities): a smaller scope makes each secret cheaper to lose and faster to rotate.
- Law 7 (separation of privilege): where one role must stay powerful, split its duties into conditions instead of widening its policy.

## 2. Fail-safe defaults

> **The law.** Decide access by permission, not by exclusion. If a check is missing, ambiguous, or fails to run, the default answer is deny - and the system must land on the safe side of any failure it can have.

One-line version: **default to deny; make every yes an explicit yes.**

### 2.1 Origin and observation

Saltzer and Schroeder (1975) phrased it: base access decisions on permission rather than exclusion. The default situation should be lack of access, and the protective scheme should identify conditions under which access is permitted. The alternative - a long list of forbidden things - fails the moment someone adds a thing and forgets to forbid it.

The observation is about how lists behave over time. Deny lists lag: the new bypass technique, the new content type, the new endpoint all arrive before the list that bans them. Allow lists are conservative by construction: the new thing is refused until someone deliberately says yes, and that yes is a reviewed, visible decision.

Real incidents show the same shape repeatedly: a new endpoint is written and works in tests because the developer is an admin; the authorization middleware exists but was never wired to the new route; the storage bucket defaults to public and nobody read the provider's default documentation. Each is a default that landed on the unsafe side.

The idea is older than the paper: doors that lock when power fails, valves that close when pressure drops. Software inherited it slowly because early systems had no hostile network to default against; the internet supplied one, and deny-by-default became the only posture that scales with inputs nobody enumerated.

### 2.2 Why it works

The world is mostly hostile or indifferent, and your code sees far more inputs than you enumerated. An allow-listed posture assumes only enumerated good things happen; a deny-listed posture assumes everything you did not think of is fine. The first assumption can be wrong; the second is wrong on schedule.

Default deny also converts omission into a visible failure. When a route is missing from the policy, requests get 403, which is loud and testable. When a route is missing from a block list, requests succeed, which is silent and untestable. Failures you can see are failures you can fix; failures you cannot see are your next disclosure.

Finally, explicit permission documents intent. An allow list is executable documentation of who is allowed to do what, which is the same artifact an auditor, a new hire, or an incident responder needs.

It is also the cheapest posture to maintain, which surprises teams expecting rigidity. The list of allowed things stays short by construction, while the deny list in a permissive design grows forever and is audited by nobody. Fewer lines to review means fewer chances to miss the one that matters.

### 2.3 How to apply

1. Route every request through a decision point that answers yes or no, and code the no path first.
2. New endpoints, queues, jobs, and buckets start inaccessible; access is added with the change that needs it.
3. Validate inputs against a schema of what is accepted; reject unknown fields rather than ignoring them silently.
4. Write failure paths explicitly: on error, on timeout, on malformed data, the action is not performed.
5. Prefer allow lists for schemes, content types, tags, redirects, and origins; reserve deny lists for the genuinely open-ended.
6. Check provider defaults at creation time (buckets, databases, queues) and flip anything public to private unless there is a written reason.
7. Test the negative path in CI: an unauthorized role must receive a denial on every protected route, including the new ones.
8. When a fail-open behavior is genuinely required, make it explicit, time-boxed, logged, and reviewed like any other change.
9. Give the negative path its own tests, not only the happy path; a 403 nobody has ever observed return is a rumor.
10. Set file, bucket, and topic permissions to the narrowest mode at creation; widen by reviewed change, never in place.
11. In error handlers, treat unknown errors as denial plus logging rather than best-effort continuation.

### 2.4 Good example

An authorization gate where every route must declare its requirement, so an undeclared route denies by construction:

```js
const policy = {
  'GET /orders':    ['orders:read'],
  'POST /orders':   ['orders:write'],
  'DELETE /orders': ['orders:admin'],
};

app.use((req, res, next) => {
  const required = policy[`${req.method} ${req.routePath}`];
  if (!required) {
    return res.status(403).json({ error: 'no policy for route' });
  }
  if (!required.every(p => req.user.scopes.includes(p))) {
    return res.status(403).json({ error: 'insufficient scope' });
  }
  next();
});
```

```yaml
# the same posture in configuration form
bucket:
  public_access: false
  default_encryption: enabled
```

The forgotten route is not exploitable; it is broken loudly, and the fix is one reviewed line of policy.

### 2.5 Anti-example

Inverted logic where the default is permission:

```js
if (user.role !== 'banned' && !user.blocked) {
  renderAdminPanel(req);
}
```

Every future role, flag, or state that is not exactly "banned" or "blocked" - including no role at all - reaches the admin panel. The safe side of the check is the side nobody lands on by default, which is precisely the wrong direction.

The same default usually appears one layer up in the CORS policy (`Access-Control-Allow-Origin: *`) and in a block-public-access flag left untouched. Permissive defaults are rarely alone; they are a posture, and postures replicate.

### 2.6 Edge cases

- Availability is also a safety property. Failing closed on a health-check endpoint can take the whole system down; make the exception explicit and narrow rather than arguing the law away.
- Public static content (fonts, public docs) is "deny by default" with one deliberate yes: the read path is listed, everything else is not.
- Distributed systems fail in partial states; define what a timeout means per call. A payment that times out must not be retried into a double charge, and must not be assumed failed if the debit may have landed.
- Some protocols have no natural deny (DNS, public CDNs); the compensation sits at the edge you do control.
- Fail-safe defaults apply to configuration rollouts too: a malformed policy push should fail deployment, not silently open the site.
- Multi-tenant systems: a new resource starts in its most restrictive tenant scope, even when every existing tenant needed wider settings.
- Migration and backfill jobs fail closed as well: a half-applied migration stops, it does not continue against a partial schema.
- Cookie scoping: a new subdomain does not inherit a wildcard domain cookie by default; scope it explicitly or not at all.

### 2.7 Common mistakes

- Deny lists for inputs (filter the bad characters) instead of allow lists (accept the known-good grammar).
- Defaults set by third-party SDKs accepted without reading them; most public-bucket incidents begin this way.
- A deny-by-default framework switched to permissive in development and shipped unchanged.
- Treating "the middleware exists" as "the middleware is mounted" - verify with a test as an unauthenticated user.
- Fail-closed error handling that leaks the reason ("invalid role: guest") when it should return one neutral denial.
- Testing authorization only as the admin, which exercises the allow path and never the deny path.
- Handling known errors explicitly while unknown errors fall through to success.
- Confusing default deny with hostile UX: the denial still owes the user a reason and a next step.

### 2.8 Related laws

- Law 1 (least privilege): default deny is least privilege expressed at the decision point.
- Law 5 (complete mediation): a default deny only protects if the check actually runs on every access.
- Law 11 (input validation is a contract): the schema is the allow list; unknown fields are not consent.
- Law 12 (authorization is a server concern): the deny must be enforced where the attacker cannot edit it.
- Law 9 (the client is hostile): the server-side default is the one that matters; client defaults are UX.
- Law 14 (the patching clock): a vulnerable dependency is an open default until the patch lands.

## 3. Defense in depth

> **The law.** Place several independent controls between an attacker and the asset, so that a single failure - a bug, a misconfiguration, a leak, a patch delay - is contained instead of becoming a breach. One layer is a point of failure; layers that fail differently are a margin.

One-line version: **one failure must never equal one breach.**

### 3.1 Origin and observation

Layered defense predates computing; it is doctrine from fortification and military practice, and it entered industrial control security formally (the layering in IEC 62443 is a modern statement of it). Computing absorbed it through operating systems, networking, and the web: no single mechanism - no firewall, no sanitizer, no framework - has ever proven sufficient alone.

The observation is empirical: every defensive technique in wide use has been bypassed. Parameterized queries, sanitizers, CSP, TLS, HttpOnly cookies, sandboxes - each has known failure modes, from configuration drift to novel bypass techniques. A defense built on one mechanism inherits that mechanism's full failure rate. A defense built on independent mechanisms inherits the product of their failure rates.

The 1975 principles implicitly assume this posture, and Saltzer and Schroeder's own examples stack controls (mediation plus least privilege plus defaults). The web stack makes the need concrete: a single stored XSS can defeat an application, but it must simultaneously defeat the sanitizer, the CSP, the cookie flags, and the origin sandbox to cause real damage.

Layering also explains why mature platforms converge on the same shapes: an application layer that validates, a platform layer that constrains, and a containment layer that isolates. The names change per stack - WAF, CSP, sandbox; IAM, network policy, jail - but the three roles are stable.

### 3.2 Why it works

Independent failures do not correlate. The sanitizer fails on odd encodings; the CSP holds because it is a header, not a parser; the cookie is unreadable to script regardless of injection. An attacker must defeat each on its own terms, and a shortcut that beats one layer usually does nothing to the next.

Depth also buys time - the most underrated resource in security. Patch windows, log analysis, and incident response all require that the attacker's progress be slow and loud. Layers convert instant compromise into a sequence of detectable events, and detection between layers is what turns an intrusion attempt into a report.

Finally, depth forgives the humans. Reviews miss things; deadlines drop things; a dependency ships a regression. When the design tolerates one missed control, the missed control is an incident avoided instead of an incident happening.

Depth also localizes blame. When a control fails, the postmortem asks why layer N did not hold, which produces a concrete fix. A single-control design produces a philosophical postmortem instead: the control failed, and there was nothing behind it to discuss.

### 3.3 How to apply

1. For each asset, write the chain an attacker must complete, then place at least two controls on different links of the chain.
2. Make layers independent: if two controls share one configuration file, one mistake disables both.
3. Vary the mechanism: validation plus encoding, plus a runtime policy (CSP), plus containment (sandboxed iframe), not three copies of the same regex.
4. Put a detection point between layers - a log on sanitizer failure, an alert on CSP violations, a metric on 403 rates - so a defeated layer is noticed.
5. Treat any layer you cannot verify as absent when judging risk, not as a bonus.
6. Budget the complexity: two strong, different layers beat six fragile ones; depth is not an excuse to pile mechanisms.
7. Re-run the chain analysis when the architecture changes; layers drift out of alignment with the attacks they were placed for.
8. Add at least one passive layer - a header, a cookie flag, a filesystem permission - that protects even when application code forgets.
9. Keep one layer the attacker cannot reconfigure from inside the application, such as platform policy or network rules.
10. Practice failing one layer deliberately in staging; a layer you have never seen trip is a layer you cannot trust.

### 3.4 Good example

One stored-XSS chain, three independent brakes:

```html
<!-- Layer 1: sanitizer at render time (application) -->
<article class="comment"></article>
<script type="module">
  import DOMPurify from '/vendor/purify.es2023.min.mjs';
  const clean = DOMPurify.sanitize(commentHtml,
    { ALLOWED_TAGS: ['p','em','strong','a'], ALLOWED_ATTR: ['href'] });
  document.querySelector('.comment').innerHTML = clean;
</script>
```

```http
# Layer 2: policy header (platform, independent of app code)
Content-Security-Policy: default-src 'self'; script-src 'self'; object-src 'none'
# Layer 3: containment (browser, independent of both)
Set-Cookie: sid=9f2c...; Secure; HttpOnly; SameSite=Lax
```

A sanitizer bypass alone yields script that cannot load external content and cannot read the session cookie. Each brake fails on different inputs, in different layers, maintained by different disciplines.

```text
attack: sanitizer bypass
  -> script runs, but CSP blocks the exfil endpoint     (layer 2 holds)
  -> script runs, but cookies are HttpOnly               (layer 3 holds)
  -> CSP violation alert fires; response starts here     (detection)
```

### 3.5 Anti-example

The single-brake system, stated with confidence:

```js
// "XSS is handled - we sanitize in the util."
res.send(`<div>${sanitize userInput(input)}</div>`);
```

```http
# No CSP. No HttpOnly. No sandbox. One regex stands between the
# internet and every user's session, and it is the same regex
# that the last bypass paper was written about.
```

The comment is not wrong about intent, only about coverage. When the regex misses an encoding, nothing else exists to slow the attack, and the first sign is a customer's fraud report.

Note what is missing: no layer behaves differently when the sanitizer is wrong, and no signal fires that anything happened. The design has one brake, and the brake is also the only alarm.

### 3.6 Edge cases

- Layers can negate each other (a restrictive CSP breaking a needed worker; a sanitizer stripping legitimate markup). Tune them together and record why each allowance exists.
- Redundancy in the same layer (two sanitizers, one parser) adds little; independence is the property that matters.
- Legacy zones may justify fewer layers with compensating controls elsewhere; say so in the security report rather than pretending.
- Defense in depth costs performance and cognitive load; economy of mechanism (law 4) is the counterweight, and the balance is a design decision, not a virtue contest.
- For zero-day-class threats, depth plus fast patching (law 14) is the pair that works; depth alone only delays.
- Performance budgets: every layer costs latency or developer attention; retire layers that no longer face a plausible attack rather than stacking new ones on faith.
- Third-party embeds bring layers you cannot audit; treat them as untrusted and contain them in a sandboxed frame.
- Client binaries live on the attacker's device, so on mobile the server is the layer that must hold; do not count obfuscation as a brake.

### 3.7 Common mistakes

- Counting mechanisms instead of failures: three controls that all die with one misconfigured proxy are one layer.
- Using depth as a reason to skip the first control ("CSP will catch it") - the downstream layer is maintenance, not permission.
- Centralizing all layer configuration in one file, so one typo strips every brake at once.
- Building depth with no detection between layers, converting a slow attack into an equally slow, equally invisible one.
- Applying depth to injection but not to credentials, where one leaked key still equals total compromise.
- Adding layers after each incident without retiring or re-testing old ones, until the stack is a museum.
- Placing the detection layer last, so it is the first thing cut under deadline pressure.
- Using the WAF as the layer for everything and letting the application skip validation entirely.

### 3.8 Related laws

- Law 4 (economy of mechanism): the counterweight; keep the number of layers honest.
- Law 2 (fail-safe defaults): each layer should default to its safe side when uncertain.
- Law 9 (the client is hostile): server-side verification is the innermost layer the client cannot remove.
- Law 14 (the patching clock): depth and patch cadence jointly bound the damage of known bugs.
- Law 13 (attack surface grows monotonically): every added layer is also surface; review depth and surface budget together.
- Law 5 (complete mediation): the innermost layer that matters is the check that runs on every request, not the perimeter.
## 4. Economy of mechanism

> **The law.** Keep the design - and especially the security design - as simple and small as possible. Every extra moving part is one more thing to configure, verify, explain, and eventually misconfigure. Simple systems get reviewed; complicated systems get trusted on faith, which is not a control.

One-line version: **keep it small enough to hold in one head.**

### 4.1 Origin and observation

Saltzer and Schroeder (1975) phrased it directly: keep the design as simple and small as possible. They added a warning that has aged better than most software: complicated protection mechanisms erode confidence even when they are correct, because the people who must use and review them cannot hold the whole design in mind at once.

The observation is about review bandwidth. A check that fits on one screen can be argued about line by line; a security architecture that spans six services, four abstraction layers, and two configuration formats is never fully reviewed by anyone, it is only ever sampled. Attackers, meanwhile, read the whole thing, because they only need one unsampled corner.

The principle is also honest about its enemy: ourselves. Complexity is not added by attackers, it is added by teams - each integration, each framework, each "temporary" wrapper. The mechanism grows until nobody can say what it enforces, and then the question "is this secure?" has no answer at all, only opinions.

Economy of mechanism is the least glamorous principle in the 1975 set, and the most frequently broken, because complexity never arrives labeled as complexity. It arrives as a deadline, a vendor requirement, a special case for one customer. Each addition is locally reasonable; the aggregate is a machine nobody can reason about, defending assets nobody can enumerate.

Teams usually discover the cost during the first serious incident: the responder needs to know, quickly, which control failed and what the effective policy is. In a simple design both answers are one file away; in a complex one the responder is reading a wiki nobody updated.

### 4.2 Why it works

Small systems have small state spaces. Fewer states means fewer of them are wrong, and the wrong ones are reachable by inspection rather than discovered by intrusion. This is why a ten-line CSP is auditable and a 400-line WAF rule set is not: the reviewer's attention is the scarcest resource in security, and economy of mechanism is how you spend it.

Simplicity also removes entire bug classes rather than patching them. A system with no deserialization has no deserialization vulnerabilities; a system with one authentication path has one path to audit and one path to fix when the audit lands. Every abstraction deleted is a CVE category deleted with it.

Finally, simple mechanisms fail legibly. When a four-component pipeline breaks, the break is visible and the fix is obvious. When a forty-component pipeline breaks, it usually still functions - partially, unpredictably - which is the worst failure mode security can have, because the system keeps running while no longer protecting.

There is a testing angle as well. A small mechanism can be property-tested: feed it hostile inputs until it breaks, and the break teaches you something. A sprawling one resists even a checklist, because behavior depends on combinations no test enumerates. Attackers do not enumerate; they probe until a combination behaves.

Simplicity also ages well. Simple mechanisms port across framework upgrades and rewrites, so the investment survives refactors that would strand a bespoke security stack.

### 4.3 How to apply

1. Prefer the platform primitive over the custom build: framework sessions over hand-rolled token logic, database constraints over application-only checks.
2. One way to do each critical thing. Two authentication paths are two attack surfaces, not redundancy.
3. Count the configuration surface: every knob, flag, and environment variable in the security path is a state you must test or explicitly refuse to support.
4. Delete dead code and dead config in the same change that adds the feature; debt compounds in security paths fastest.
5. Keep dependencies few and purposeful; each one imports its own transitive attack surface and patch schedule (law 14).
6. Write the security design in a page. If it does not fit in a page, it does not fit in anyone's head, and that is the finding.
7. Reject cleverness in security code: no obfuscated one-liners, no clever type tricks; security code is read under pressure, often by responders.
8. Centralize checks in one obvious place (middleware, policy module) rather than scattering them across call sites.
9. When adding a control, ask what it replaces; a stack of controls with no removal path is how museums are built.
10. Test the simple design against the threat model, not against every conceivable threat; scope follows the model, not imagination.
11. Keep the threat model beside the design, one page each; if the design page cannot be updated with the threat page, the design has grown past its justification.
12. Prefer readable failure logs over clever silent fallbacks; a simple system says what it refused and why.
13. When a vendor or framework forces complexity you cannot avoid, isolate it: one module, one interface, and never let its idioms leak into policy code.
14. Schedule a deletion review: one hour, once a quarter, spent only removing mechanism.

### 4.4 Good example

One auth gate, one policy file, nothing else on the critical path:

```js
// security-critical path: 3 files total
// 1. middleware/auth.ts - who are you
// 2. policy/routes.ts   - who may do what (the whole policy)
// 3. lib/validate.ts    - what inputs are legal
export const policy = {
  'POST /comments': ['comments:write'],
  'DELETE /comments/*': ['comments:admin'],
};
// and the whole test matrix for the door, three lines long:
//   anonymous       -> 401
//   user            -> 200 on owned rows, 403 elsewhere
//   revoked admin   -> 403 (re-evaluated on every request)
```

A new reviewer reads three files and can state, with evidence, what the application permits. An auditor tests the same three files. An incident responder knows exactly where to look, and a bug fix lands in one place.

### 4.5 Anti-example

The security architecture that grew, nobody knows how:

```text
request -> edge WAF (400 rules, unversioned)
        -> gateway plugin A (checks JWT, sometimes)
        -> gateway plugin B (checks IP, legacy)
        -> app middleware (checks role, duplicated in 5 routes)
        -> service-level check (added last sprint)
        -> DB policy (someone is "looking into it")
        -> shadow lambda (its own copy of the check, drifted)
        -> cron job (no check at all)
        -> vendor webhook (signature verified? undocumented)
```

Each layer was reasonable when added; together they are untestable. Nobody can name the effective policy for a given request, so nobody can say what an attacker can reach - and the WAF rule list has become the actual security model, owned by nobody, reviewed never. The penetration test report wrote itself; the remediation plan did not.

### 4.6 Edge cases

- Distributed systems carry irreducible complexity; apply the law to the security decisions, not the replication topology.
- Some domains are genuinely intricate (payments, cryptography). Use vetted, boring primitives; the complexity should live inside a library you do not have to read, not in your glue code.
- Regulation may force mechanisms you would not choose; isolate compliance machinery from the security core so neither inherits the other's churn.
- Small does not mean naive: a one-line check can be wrong. Economy of mechanism means reviewable, not minimal-by-character-count.
- Legacy systems may be too large to simplify now; freeze their security surface, document it, and stop it from growing (law 13).
- Products sold on configurability face a real tension; the resolution is shipping safe presets (law 2) instead of exposing raw mechanism.
- Cryptographic protocols carry irreducible ceremony; the economy applies to how few of them you use, not to truncating the ones you must.
- Early-stage teams may build simple now and document the boundary where complexity will be allowed to enter later; writing the boundary down is what keeps it honest.

### 4.7 Common mistakes

- Confusing simple with easy: the easy path (another SaaS, another framework) usually adds mechanism while hiding it.
- Keeping two parallel security mechanisms "until we are sure", which becomes forever, with two patch schedules and two failure modes.
- Security by configuration sprawl: hundreds of WAF rules instead of one honest input contract.
- Deleting the documentation of a complex design instead of simplifying the design; the map shrinks, the territory does not.
- Reviewing new complexity enthusiastically and old complexity never; the oldest layer is usually the least understood one.
- Counting lines of code as simplicity; a 50-line regex is not simpler than a 10-line parser.
- Consolidating five scattered checks into one central check while keeping the five call sites, so correctness now depends on remembering five places.
- Equating "simple" with "naive defaults shipped to production"; simple mechanisms still need the threat model applied.

### 4.8 Related laws

- Law 3 (defense in depth): the counterweight; depth without economy becomes an unauditable pile.
- Law 5 (complete mediation): one central check is both simpler and stronger than scattered ones.
- Law 11 (input validation is a contract): a short, strict contract is the simplest mechanism of all.
- Law 13 (attack surface grows monotonically): surface and mechanism grow together; both need pruning.
- Law 15 (security is a process, not a state): a cadence needs procedures a person can actually perform.
- Law 2 (fail-safe defaults): presets are how you sell configurability without selling complexity.
- Law 6 (open design): a simple design is also a design that can survive being public.

## 5. Complete mediation

> **The law.** Check authority on every access to every object - every request, every call, every job - not only at login, not only at the first navigation, and not only where the UI happens to guard. One mediated entry point is not mediation; the unmediated path is the attack.

One-line version: **every access, every time, no remembered yes.**

### 5.1 Origin and observation

Saltzer and Schroeder (1975): every access to every object must be checked for authority. The paper's warning was about caching: a system that validates once and remembers the answer becomes vulnerable whenever that memory outlives the decision it encoded. The classic failures they anticipated are exactly the ones web applications reinvent: sessions that outlive role changes, pages that guard the link but not the route, services that trust the gateway because "requests must have come through it".

The observation is architectural: applications grow unmediated paths the way rooms grow unlatched windows. Each internal endpoint, each queue consumer, each admin RPC added for convenience starts life behind the main gate in spirit and outside it in fact. The path that skips the check is rarely designed in; it is left in.

The phrase "temporarily suspended for performance" appears in nearly every postmortem that involves a stale authorization decision. The suspension was never marked as temporary in code; only a cache expiry hinted at it, and the expiry was set to hours for reasons nobody recorded.

Complete mediation is also the principle most easily faked. A middleware that covers the router but not the resolvers, or the app but not the queue, produces the appearance of a gate with the absence of one. Tests written through the UI pass; tests written against the transport fail.

### 5.2 Why it works

Authorization is a property of the access, not of the actor's first contact. A user who was legitimate at login may be an ex-employee, a demoted admin, or a hijacked session by the next request. Mediation at every access means the decision is made against current truth, not morning truth.

It also removes the "trusted origin" fallacy. When every component checks, the perimeter's promise is irrelevant: an internal caller with no rights gets refused like anyone else. When components trust each other implicitly, one compromised service is a master key to all of them.

Finally, complete mediation makes authorization testable as a property, not an incident. A test matrix of actor x object x action is exhaustive only if the check truly runs everywhere; mediation is what makes the matrix mean anything.

The economics favor it as well. One central check is cheap to maintain compared to the coordinated honesty of dozens of call sites each remembering to check. The scattered pattern fails at exactly the rate of human memory, which is not a security parameter.

Mediation also simplifies forensics. Denial logs from one point produce a coherent story of who attempted what; denials scattered across services produce fragments nobody assembles until after the report.

There is a debugging dividend too: when authority is decided in one place, a wrong decision is fixed in one place. Scattered checks mean scattered fixes, and a fix applied to three of five call sites is worse than none, because it adds false confidence.

### 5.3 How to apply

1. Mount authorization at the lowest layer that sees every access: framework middleware or a policy engine, not individual pages.
2. Make new routes, topics, and jobs deny by default until policy is added (law 2), so forgetting is loud.
3. Check object-level authority (does this user own this record?) inside the data access, not only role checks at the door.
4. Never derive authority from client state: hidden fields, JS flags, route names, or the mere fact that a request arrived.
5. Cache authorization results for milliseconds, not hours, and invalidate on role change, demotion, and revocation.
6. Mediate background paths too: queue consumers, cron jobs, webhooks, and internal RPCs authenticate and authorize like any client.
7. Load-test the mediation; if the check is expensive, make the check cheaper (indexed policy lookups) rather than skipping it.
8. Exercise the full actor x object x action matrix in CI for the routes that touch money, identity, and data export.
9. Log every denial with actor, object, and reason; a mediated system produces a readable map of probing attempts.
10. When an exception exists (a health endpoint, a public asset), list it in one explicit, reviewed table, not in scattered code.
11. Treat every new integration surface (SDK export, webhook, plugin API) as a new front door requiring its own mediation plan.
12. For admin tooling, mediate separately from the product: separate origin, separate session, separate audit log.
13. Where the check is stateful (ownership), fetch and filter in the same transaction as the access, not in a prior request.

### 5.4 Good example

Mediation at the door and at the object:

```js
// door: every request passes through the policy gate
router.use(authorize(policy));

// object: the query itself is scoped to the actor
app.get('/invoices/:id', async (req, res) => {
  const invoice = await db.invoice.findFirst({
    where: { id: req.params.id, tenantId: req.user.tenantId },
  });
  if (!invoice) return res.status(404).json({ error: 'not found' });
  audit.log({ actor: req.user.id, object: req.params.id, action: 'read' });
  res.json(invoice);
});
```

The tenant filter lives in the query itself: there is no separate "canView" call to forget, and a 404 to non-owners avoids confirming that the record exists.

An attacker who guesses another tenant's invoice ID gets a 404, not the document. The route and the row agree, which is what "complete" means in practice.

### 5.5 Anti-example

Mediation that stops at the UI:

```js
// admin page hides the delete button for non-admins
if (user.role !== 'admin') { hide(deleteButton); }

// the endpoint itself - called directly with curl - just acts:
app.post('/api/comments/:id/delete', (req, res) => {
  db.comment.delete({ where: { id: req.params.id } }); // no check
});
```

The UI is decoration; the endpoint is the system. The layout guard runs in the browser before the panel renders; the endpoint never heard of it. Any user with the URL - which is in the bundle, and always was - deletes any comment in the database. The button was never the control.

### 5.6 Edge cases

- Performance-critical paths (streaming, hot loops) may need cached decisions; keep the TTL short and the invalidation instant on revocation.
- Public read-only data still goes through mediation; the policy simply grants "everyone" - explicitly, in one place.
- Third-party SDKs and admin panels often call internal endpoints; enumerate them and mediate them like any other client.
- GraphQL and RPC resolvers bypass router middleware by design; mediate per resolver or per field, not per transport.
- Long-lived connections (WebSockets, SSE) mediate at connect time and then again on privileged actions; a session's authority can change midstream.
- Cached authorization is legitimate at scale when the cache keys on (user, role, object-class) and invalidates on every role change; the failure to avoid is caching the object-level decision.
- Service-to-service calls inside one trust domain still authenticate (mTLS, signed headers), so one compromised pod is not a master key.
- Feature-flagged endpoints bypass mediation surprisingly often because they are mounted late; mount the gate where mounting happens, not where features do.
- Test fixtures and seeds authenticate too; a test that inserts rows directly can mask a missing check that production traffic would have exposed.

### 5.7 Common mistakes

- Guarding the navigation but not the route, or the route but not the method (GET guarded, POST open).
- One middleware for the web app, none for the API, none for the queue consumers.
- Object IDs accepted as authority ("the URL contains the invoice ID, so the caller must own it").
- Authorization cached at login in the session and never re-evaluated after a role change.
- Trusting the gateway or the load balancer as the check, then exposing the service port in an internal network that is less internal than believed.
- Protecting "pages" in a single-page app while the data endpoints are the actual system.
- Authorizing by HTTP verb assumptions: a GET that mutates through cache side effects.
- Mediating reads but not exports, downloads, and analytics queries, which carry the same data through a different door.
- Patching only the endpoint that an incident touched, while the same pattern lives untouched in ten sibling endpoints.

### 5.8 Related laws

- Law 2 (fail-safe defaults): unmediated paths must fail closed, which is what makes omissions loud.
- Law 1 (least privilege): mediation is where the minimum grant is actually enforced.
- Law 9 (the client is hostile): the UI's guard is decoration; the server's check is the control.
- Law 12 (authorization is a server concern): mediation is the mechanism behind the concern.
- Law 4 (economy of mechanism): one central, reviewable check beats scattered partial ones.
- Law 13 (attack surface grows monotonically): every unmediated path is surface that will not shrink by itself.
- Law 12 (authorization is a server concern): the client's job is to be usable, not to enforce.

## 6. Open design

> **The law.** The system must remain secure even when everything about its design is public: algorithms, schemas, code, headers, error shapes. Secrecy is spent only where it belongs - on keys, credentials, and tokens - never on the design itself. A defense that stops working when described is not a defense.

One-line version: **design in the open; secrecy lives in the keys.**

### 6.1 Origin and observation

Auguste Kerckhoffs, "La cryptographie militaire" (1883), stated that a cryptosystem should be secure even if everything about the system, except the key, is public knowledge. Saltzer and Schroeder (1975) generalized it as the open design principle: the security of a mechanism should not depend on the secrecy of its design. Between them lies a century of evidence: systems that depended on hidden design - "security through obscurity" - fell every time the design leaked, and designs leak.

The observation is empirical and grim: source code gets published through leaks, bundles get read by anyone who clicks "view source", firmware gets unpacked, and reverse engineering gets easier every year (AI-assisted analysis is covered in `references/application-security-and-anti-re.md`). Any protection that assumes the attacker never reads the code is a countdown, not a control.

The principle has a corollary teams often miss: open design raises the value of operational secrecy. If the design is public, the key is everything - which is why key management (law 10) is not an implementation detail but the whole ballgame.

Kerckhoffs' original essay listed six principles for military ciphers, and the second became the general rule for security engineering. The first principle - the system must be practically, if not mathematically, undecipherable - is the other half: openness is not a substitute for strength, it is the condition under which strength can be verified.

The modern corollary is that "we are small, nobody will look" is a design error, not an observation. Small systems are enumerated by the same crawlers, leak dumps, and opportunistic scripts as large ones; obscurity protects nothing and hides mistakes.

The discipline also has a documented pedigree in modern cryptography: published algorithms survive decades of analysis precisely because they are public, and the failures cluster among proprietary schemes that avoided scrutiny until an attacker supplied it.

### 6.2 Why it works

Open design survives its own disclosure. A system whose security rests on Argon2id plus a high-entropy secret is indifferent to whether attackers read the source; a system resting on a hidden admin URL collapses the day the URL appears in a public repository. The first can be fixed by rotation; the second must be redesigned under pressure.

Openness also recruits reviewers. Published designs get scrutiny from researchers, competitors, and users, and the scrutiny finds real flaws. Hidden designs get scrutiny only from attackers, who do not file issues.

Finally, open design aligns incentives honestly. When a team knows the design will be read, it builds mechanisms it is willing to defend in public - parameterized queries, standard algorithms, sane defaults - instead of mechanisms it hopes nobody inspects.

Open design changes the failure style too. When a public design fails, it fails at a documented boundary - an expired certificate, a weak key - and the fix is operational. When an obscure design fails, it fails at an undocumented boundary, and the fix is archaeology performed during an incident.

There is a hiring effect as well. Designs that can be written down can be taught; mechanisms that depend on a secret URL cannot be safely explained to a new engineer, so they become single points of human failure.

Open design also settles disputes faster. When the design is written to be read, a disagreement about its safety is resolved by reading rather than by authority; teams stop arguing past each other because the mechanism is inspectable.

### 6.3 How to apply

1. Choose published, vetted algorithms and implementations; the algorithm's name should be an argument for its strength.
2. Store all secrecy in credentials: keys, tokens, passwords, seeds. Nothing else is secret, and nothing else needs to be.
3. Review the built client bundle the way an attacker will: view source, search for endpoints, constants, and logic that assumes privacy.
4. Do not use obscurity as a control: hidden admin routes, unguessable IDs as authorization, disabled directory listings as the access policy.
5. Assume endpoints are known; protect them with authentication and authorization (law 5), which work when the URL is famous.
6. When designing an API, write the documentation you would publish; if the design is embarrassing to document, the design is the problem.
7. Rate limiting and monitoring assume attack; they are legitimate regardless of who knows the design.
8. If a proprietary algorithm is unavoidable (competitive logic, anti-abuse scoring), treat it as an economic speed bump, never as a security boundary, and say so in the threat model.
9. Threat-model the disclosure: assume the repository is public next Tuesday, and check that nothing breaks except key rotation.
10. Prefer standard error shapes and honest status codes; hiding behind unusual responses is obscurity that breaks clients and helps nobody.
11. In public security claims, describe properties (hashing, encryption, least privilege) rather than mechanisms that must stay hidden.
12. Publish a threat model summary; it doubles as onboarding documentation and commits the team to named assumptions.
13. When you inherit an obscure design, open it incrementally: document it, then mediate it, then delete the obscurity.

### 6.4 Good example

A login flow built to be read:

```js
// public by design: the algorithm is the standard, the secret is the data
import argon2 from 'argon2';

app.post('/login', authLimiter, async (req, res) => {
  const user = await db.user.findUnique({ where: { email: req.body.email } });
  const ok = user && await argon2.verify(user.passwordHash, req.body.password);
  const msg = 'Incorrect email or password.';      // same for both paths
  if (!ok) return res.status(401).json({ error: msg });
  startSession(res, user.id);
});
```

An attacker with the full source learns exactly nothing exploitable: the hash is standard, the comparison is constant-time inside the library, the limiter is visible and assumed. Security does not depend on this file being private, because it is not. The same flow survives a hostile code review, a leaked repository, and a new hire reading it on day one - the three disclosures that actually happen.

### 6.5 Anti-example

Security that evaporates on view-source:

```html
<!-- the "hidden" admin route, shipped in the bundle -->
<button onclick="location='/adm9x/panel?debug=1'">Admin</button>

<!-- and the API key it uses, minified but not gone -->
<script>const CFG={k:"sk_live_51H7xQeZv2CpW8LmN"};</script>
<!-- and the scheme only "works" because it is undocumented -->
<script>const MAGIC=0x5f3759df; /* obfuscated auth */</script>
```

Both defenses assume the reader is honest. The route is enumerated by any crawler that follows the string in the bundle; the key is anyone's the moment they press F12. The magic constant is in the same bundle, and the only person who has not read it is the reviewer who trusted obscurity. Obscurity bought days, cost credibility, and will force a redesign mid-incident.

### 6.6 Edge cases

- Obscurity as friction is legitimate when it is not the boundary: nondescript endpoint names reduce casual noise, but real controls sit behind them.
- Anti-abuse and fraud systems often keep scoring details private; that is economic protection (raising attacker cost), not a confidentiality boundary, and the two must not be conflated.
- Closed-source does not mean closed-design: treat any shipped binary as public and apply the law with full force.
- Public cryptography standards occasionally age out (hashes weaken); openness did not fail - the schedule did. Patch and rotate (law 14).
- Some compliance regimes require design disclosure anyway (audits, certifications); open design makes those cheap instead of terrifying.
- Public key material is public by design; do not confuse publishing a public key with leaking a secret - the confusion causes both false alarms and real ones.
- Bug bounty programs assume open design; they turn public scrutiny from a threat into a pipeline, which is the law used deliberately.
- Some vendors ship "security through undocumented APIs"; contractually require that their claims survive a written description of the design.
- Open design does not mean publishing unreviewed changes; review and staging still apply - it means nothing in the design depends on the review never being read.
- Attackers reading your design is neutral. Attackers reading your design faster than your own reviewers is the failure this law prevents.

### 6.7 Common mistakes

- Prefixing admin URLs with a "secret" segment and treating the prefix as authentication.
- Embedding service credentials in mobile or web clients and relying on minification; minification is not encryption.
- Assuming internal networks are private; lateral movement starts exactly where that assumption lives.
- Refusing to document security design "so attackers do not learn it", which mainly guarantees internal reviewers cannot learn it either.
- Rotating a leaked secret but leaving the hidden endpoint it protected in place, assuming the new URL is still unknown.
- Treating "view source" as a compliance step instead of a design input.
- Hardcoding environment-specific hostnames as if they were secrets, which leaks topology without protecting anything.
- Hiding real controls behind NDA language instead of designing them to be defensible in public.
- Publishing a design that was never reviewed, on the assumption that openness alone equals quality; scrutiny must actually happen.
- Treating "security through obscurity" as a slur against any nondescript naming; the failure is dependence on it, not its existence as friction.

### 6.8 Related laws

- Law 10 (secrets are liabilities): open design concentrates all secrecy into keys, which concentrates all risk into management of them.
- Law 5 (complete mediation): when endpoints are assumed known, the per-access check is the actual defense.
- Law 9 (the client is hostile): the client's code is the attacker's documentation.
- Law 14 (the patching clock): open designs age gracefully because their weaknesses are discussable and fixable.
- Law 15 (security is a process, not a state): designs that can be discussed can be improved on a cadence.
- Law 13 (attack surface grows monotonically): obscurity hides surface from your own inventory first.

## 7. Separation of privilege

> **The law.** Protect critical actions with more than one condition. Where the damage of a single compromised factor is intolerable, require two or more independent ones - a second approver, a second factor, a re-authentication, a time delay - so that one theft, one mistake, or one bribe is not sufficient.

One-line version: **important doors need two keys, held by different hands.**

### 7.1 Origin and observation

Saltzer and Schroeder (1975): where possible, a protection mechanism that requires two keys to unlock is more robust than one that allows a single key to provide access. They cite the two-person rule for weapons and nuclear launches - the observation that the most consequential operations in the physical world are gated by multiple independent humans.

The computing translation is everywhere, whether or not teams name it: multi-factor authentication, payment step-up, deletion requiring typed confirmation, production access requiring approval, DNS changes requiring two admins. The common shape is that a single stolen artifact - a password, a laptop, a token, a session - cannot alone produce the critical effect.

The observation behind the law is that single factors fail on schedule. Passwords phish, laptops leak, tokens sit in CI variables, sessions get hijacked, and insiders have bad weeks. None of these is rare enough, at scale, to base a critical control on one of them.

The principle also explains why "one very strong factor" is a trap. Strength and independence are different axes: a 40-character password is strong but still phishable, replayable, and re-used; a cheap second factor that fails differently retires more risk than another dozen characters ever will.

Nuclear doctrine chose two humans not because two people are twice as honest, but because compromising one decision requires the simultaneous failure of two independent systems: the person and the procedure. Software borrowed the shape and kept the justification.

### 7.2 Why it works

Independence is the engine. Two factors that fail together (a password and its recovery answer, both guessable from social media) are one factor wearing a costume. Two that fail separately (a password and a hardware key; an admin and a second admin's approval) force the attacker to defeat distinct systems, people, or channels - each of which adds cost, time, and noise.

Time is the second engine. Many separations introduce delay - an approval queue, a 24-hour hold before a domain transfer, a waiting period after a password reset before sensitive actions unlock. Delay converts theft into a race the defender can win, and gives monitoring a window to fire.

Separation also protects against the honest accident. Most destructive actions in practice are mistakes, not attacks; a second condition catches the misclick, the wrong environment, and the Friday-evening deploy that should have waited.

Separation also disciplines authorization design with a sharper question than "is the user allowed?" - namely "is this request, right now, by this person, with proof?". Ambient sessions answer the first; step-up answers the second, and the second is the question critical actions deserve.

It bounds insider risk without accusing anyone. Two-person approval is not a vote of no confidence; it is the same design assumption that makes code review normal rather than insulting.

There is a product benefit as well: separation forces teams to name the critical actions explicitly, and that list is exactly the surface where UX care, monitoring, and testing pay off most.

### 7.3 How to apply

1. List the actions whose failure is intolerable: payments, deletions, credential changes, exports of bulk data, production access.
2. For each, pick a second condition independent of the first: re-authentication, second approver, hardware key, out-of-band confirmation.
3. Make the factors genuinely independent: different channels, different devices, different humans. A code sent to the same inbox as the password is decoration.
4. Use step-up authentication for sensitive actions rather than weakening the ambient session; the user proves presence exactly when it matters.
5. For organizational actions, require two distinct humans where feasible, with a named fallback and an audited emergency path.
6. Add deliberate delay where irreversible actions are involved (domain transfers, key rotation, data purge), with a visible cancel window.
7. Keep the second condition cheap for the honest user: one tap, one touch, one approval. Friction is a budget (law 8) - spend it on the critical doors.
8. Log every request for the elevated action and every grant of the second condition; separation without audit is theater.
9. Test the separation the way attackers will: steal one factor in a drill and verify the action is still refused.
10. Prefer possession or inherence factors (hardware key, platform authenticator) over knowledge factors for step-up; knowledge factors share the phishing surface with the password.
11. Keep recovery paths under the same separation as the actions they unlock; recovery is the front door attackers prefer.
12. Define the degradation explicitly: when the second factor is unavailable, the action waits - it does not "temporarily" drop to one factor.

### 7.4 Good example

A production export gated by two independent conditions:

```js
app.post('/admin/export/users', requireRole('admin'), async (req, res) => {
  const fresh = await reauthenticateWithin(req, 5 * 60); // second factor:
  if (!fresh) {                                          // recent password + TOTP
    return res.status(401).json({ error: 'step-up required' });
  }
  const approval = await approvals.awaitSecond(req.user.id, 'export_users');
  if (!approval.ok) {
    return res.status(403).json({ error: 'awaiting second approver' });
  }
  audit.log({ actor: req.user.id, action: 'export_users', approver: approval.by });
  streamCsv(res);
});
// drill in staging: steal the session cookie, replay the request,
// expect 401 without the step-up and 403 without the approver
```

A stolen admin session alone produces 401; a stolen session plus a phished password alone produces 403. Both must fail before any data moves, and both failures are logged.

### 7.5 Anti-example

One factor, total power:

```js
app.post('/admin/export/users', (req, res) => {
  if (req.body.adminKey === process.env.ADMIN_KEY) {   // one static secret
    streamCsv(res);                                    // everything, now
  }
});
// the key: in CI variables, three laptops, one shell history,
// and unchanged since 2021
```

The key sits in an environment variable, a CI log, and three laptops. Whoever obtains it once - by leak, phishing, or shoulder-surfing - owns the export forever, silently, with no second opinion and no delay.

### 7.6 Edge cases

- Small teams cannot always provide two humans; compensate with hardware keys, delay windows, and external audit rather than skipping separation entirely.
- Regulatory flows (financial transactions) may mandate their own second conditions; adopt theirs, but keep yours where theirs stops.
- Automated pipelines need separation too: a deploy credential and a signing credential should be distinct, scoped (law 1), and separately rotatable.
- Recovery paths are the classic bypass: a flow that can be reset by email re-creates a single factor. Secure the recovery as strictly as the action.
- Separation can be gamed socially (approving each other's requests); rotate approvers and sample audits for collusion patterns.
- High-frequency critical actions (a trading desk) cannot tolerate two humans per action; separate by capability (signed instructions, dual-signed batches) instead of by person.
- Shared service accounts break person-based separation; bind the second condition to the deployment system's identity instead.
- Time-based factors (TOTP) are the weakest possession factors; prefer WebAuthn where available and treat SMS as a last resort, not a default.
- For AI agents acting on a user's behalf, separation means human confirmation at critical boundaries: the agent holds one factor, the human holds the other.

### 7.7 Common mistakes

- Counting factors that share a channel: SMS code and email link to the same phone or inbox are one factor.
- Adding MFA for login but not for the critical actions, where the ambient session does everything anyway.
- Making step-up so heavy that users disable it, approve everything reflexively, or route around the flow.
- A single break-glass account with all powers and no second condition - the separation exists everywhere except the path attackers will find.
- Treating typed confirmation ("type DELETE") as a factor; it is friction against typos, not against an attacker with the session.
- Approving via the same notification channel that requested the action, so one phish collects both factors.
- Two-person rules with a standing "default approver" who approves everything, which is one person with extra steps.
- Adding hardware keys for the platform team while break-glass credentials stay exempt from everything.
- Implementing step-up in the client only, so the API accepts the action with the ambient session alone.
- Logging the approval but not the request, leaving no evidence of who asked before anyone said yes.

### 7.8 Related laws

- Law 1 (least privilege): separation shrinks what any one grant can do without widening the policy.
- Law 8 (psychological acceptability): the second condition must be cheaper than the risk it retires.
- Law 10 (secrets are liabilities): each extra factor reduces what a single leaked secret can spend.
- Law 15 (security is a process, not a state): approvals and delays are processes; audit keeps them real.
- Law 5 (complete mediation): step-up is mediation applied to moment-of-action authority.
- Law 2 (fail-safe defaults): when the second condition fails, the action waits instead of proceeding.
## 8. Psychological acceptability

> **The law.** The human interface should be designed for ease of use, so that users reliably and routinely apply protection correctly. Protection that people cannot use is protection they will disable, route around, or grind down until someone removes it for them.

One-line version: **if the security is unusable, the workaround is the system.**

### 8.1 Origin and observation

Saltzer and Schroeder (1975) closed their list of principles with this one, and the placement is the point: the seven mechanisms before it only matter if human beings can actually live with them. Their wording: the human interface should be designed for ease of use, so that users correctly and consistently apply the protection provided.

The observation has accumulated decades of evidence since. Forced 90-day password rotation produced "Autumn2024!" and incrementing counters. Paste blocking in password fields fights password managers, so users pick weaker, typeable secrets. Login CAPTCHAs on every attempt train users to solve puzzles reflexively, which is exactly what CAPTCHA-solving farms need. Every one of these controls made the numbers look better in a spreadsheet and the users measurably less safe.

The law is also the honest explanation for many "users are the weakest link" headlines. Users are not the weakest link; unusable security is. When the secure path is also the path of least resistance, the weakest link quietly disappears.

### 8.2 Why it works

Security controls are operated by people under time pressure, distraction, and habit. A control that competes with the user's actual goal loses, because the user can always invent a faster route - the sticky note, the shared account, the personal inbox for recovery codes. Designing the secure path to be the easiest path is not coddling; it is engineering the outcome.

Workarounds are not neutral. Every bypass users invent is an undocumented access path that no threat model covers: passwords in spreadsheets, MFA codes forwarded to family accounts, "the shared login" that outlives three reorganizations. The workaround becomes the real system, and the documented one becomes fiction.

Acceptability is measurable, which makes it manageable. Drop-off on step-up prompts, reset rates, support tickets mentioning "locked out", paste-block complaint volume - all are security telemetry. A control that users abandon is a control you are paying for and not receiving.

The law also predicts where controls will fail. Friction fails first exactly where users have the least time and the most incentive to route around it: checkout, password reset, incident response. Design reviews that ask "who is most rushed when this fires?" find the weak point before attackers do.

### 8.3 How to apply

1. Support password managers fully: allow paste, never block autofill, use `autocomplete` correctly (`current-password`, `new-password`, `one-time-code`).
2. Offer show/hide toggles instead of double-entry for password confirmation on signup.
3. Prefer passkeys and platform authenticators where the audience supports them; they remove the reusable-secret problem rather than nagging about it.
4. Make step-up friction proportional to risk: an unchanged email address updates silently; a bank transfer confirms.
5. Use one neutral, specific error message family; hostile error design ("wrong password") reads as blaming and teaches nothing.
6. Never block paste anywhere a user might paste a credential or a code.
7. Write consent and tracking prompts with equal-weight choices; dark patterns convert consent into a security and trust liability.
8. Default to the secure option where the choice is genuinely equivalent (secure cookie flags, private buckets); reserve prompts for choices that matter.
9. Test flows with real users, including keyboard-only and screen-reader users; inaccessible security is unusable security.
10. Measure the secure path against the workaround: if session length is days because re-login is painful, fix re-login, not the session.
11. Explain the why inline where a control costs effort ("we ask again because payments move money"); a sentence buys more compliance than a lecture.
12. Treat a spike in security-related support tickets as a finding, not as user error.
13. Do not add friction during incidents or outages; the exception path is where workarounds are born.
14. Review security copy for tone: instructions users can follow beat warnings they can only resent.

### 8.4 Good example

A login form that works with, not against, the user's tools:

```html
<form method="post" action="/login">
  <label for="email">Email</label>
  <input id="email" name="email" type="email"
         autocomplete="email" required>

  <label for="pw">Password</label>
  <input id="pw" name="password" type="password"
         autocomplete="current-password" required>

  <button type="button" data-toggle="pw"
          aria-label="Show password" aria-pressed="false">
    Show
  </button>
  <button type="submit">Sign in</button>
</form>
```

Paste works, managers autofill, the toggle keeps long passwords practical, and the server still verifies everything. Nothing here is security theater; everything here removes the reasons users invent workarounds.

### 8.5 Anti-example

The hardened form that manufactures its own attackers:

```html
<input type="password" name="password"
       onpaste="return false"
       maxlength="12"
       pattern="[a-zA-Z0-9]*">
<!-- plus: rotation every 90 days, CAPTCHA on every attempt,
     and account lockout that Anyone Can Trigger Against You -->
```

The maxlength caps passphrases, the pattern bans them, the paste ban fights managers, the rotation guarantees weaker secrets, and the lockout hands attackers a denial-of-service tool. Each line was added "for security"; together they push users toward the weakest passwords they can type.

### 8.6 Edge cases

- High-risk contexts (health, finance, children, enterprise admin) legitimately justify more friction; the budget rises with the stakes, but it does not disappear.
- Accessibility overrides convenience defaults: if a screen reader cannot complete the secure path, the path is broken, not the user.
- Shared and public machines change the calculus: short sessions and step-up matter more, seamless re-login matters less.
- Expert users tolerate (and prefer) more raw control; two speeds are acceptable if the fast path is not the insecure one.
- Consent fatigue is real: every extra prompt spends attention that the next, more important prompt needs.
- Localization: error phrasing that works in one language can become accusatory in another; security copy needs the same review as product copy.
- Regulatory requirements can mandate friction; implement it, but scope it to the regulated step rather than the whole flow.
- Emergency access ("lost device") is where acceptability fails hardest; design it while calm, not during the lockout.
- Dark patterns are the anti-law: they extract consent while destroying the trust that makes future security choices stick.
- Accessibility tools generate their own input patterns and timings; CAPTCHAs and behavioral checks must be tested with assistive technology, or they quietly become discrimination.
- Shared and family devices change assumptions: "keep me signed in" and show/hide toggles need per-device memory, not global defaults.

### 8.7 Common mistakes

- Blaming users for workarounds that the design invited, then adding another control to fight the workaround.
- Blocking password managers because of a breach report about managers, which is a category error with real casualties.
- Measuring only conversion and never measuring bypass; both curves matter.
- Treating friction as free; every prompt spends the same finite budget of user goodwill.
- Shipping security copy written by the strictest reviewer instead of the clearest one.
- Confusing psychological acceptability with making everything optional; the secure default stays default, it just stops being hostile.
- Assuming enterprise buyers speak for end users; admin preferences and user preferences diverge in exactly the risky flows.
- Adding a CAPTCHA to a flow that already has rate limiting, credential checks, and monitoring, and calling it depth (law 3).
- Designing the happy path beautifully and the security path in a ticket queue.
- Skipping the accessibility pass because "security forms are temporary", when they are the only forms some users see.
- Rotating credentials on a schedule that guarantees users will automate the rotation badly.
- Designing the security flow inside the feature sprint with no user contact; the flow is a product surface and gets product treatment.
- Assuming tooltips and placeholders are documentation; nobody reads them on the security path, and the copy that matters is in the error message.

### 8.8 Related laws

- Law 7 (separation of privilege): the second condition must cost less than the risk it retires.
- Law 12 (authorization is a server concern): acceptability applies to the UX of security; the enforcement stays server-side regardless.
- Law 2 (fail-safe defaults): a secure default is acceptable precisely because it demands nothing of the user.
- Law 11 (input validation is a contract): errors are part of the contract; usable errors are part of the security.
- Law 15 (security is a process, not a state): acceptability decays as the product evolves; the cadence re-tests it.

## 9. The client is hostile

> **The law.** Everything outside the server - browsers, mobile apps, desktop clients, scripts, SDKs, and the networks between - is controlled by the attacker and can send anything, in any shape, in any order, for any reason. The server trusts nothing about how a request was produced, only what it contains.

One-line version: **the request is the client; everything else is a rumor.**

### 9.1 Origin and observation

This is engineering folklore rather than a citation: "never trust the client" has been stated in every web, mobile, and game security practice for as long as clients existed. Its documented kin are Scott Culp's "Ten Immutable Laws of Security" (2000) - laws one and two amount to "if an attacker can run code on your machine, it is not your machine" - and the games industry's hard-earned rule that the client lives on the attacker's hardware. The 1975 principles imply it too: complete mediation assumes the requester is untrusted.

The observation is mechanical, not paranoid. DevTools rewrite requests in flight. Proxies mutate anything. APKs are unpacked with free tools, and AI-assisted analysis (see `references/application-security-and-anti-re.md`) has made decompilation a morning task rather than a month. A modified client can - without breaking a sweat - skip validation, change prices, flip flags, replay flows, and call endpoints in orders the UI never produces.

The corollary that surprises teams most: your own first-party JavaScript, once XSS lands, is also "the client". The attacker does not need their own app; a single injected script in your origin is a hostile client wearing your uniform.

The law scales with autonomy: the more a client can do unattended (background sync, agents, integrations), the more the server must assume the worst about what it sends, because there is no human in the loop to notice the absurdity before damage occurs.

### 9.2 Why it works

The client cannot keep secrets. Anything shipped to it - keys, algorithms, endpoints, feature flags - is readable by definition, and anything it "decides" is rewritable. Server-side decisions are the only decisions the attacker cannot edit, which is why pricing, entitlements, validation, and authorization live there and nowhere else.

Treating requests as unverified claims simplifies the model. A request is a sentence from a stranger: possibly true, possibly not, and the server's job is to check the parts it intends to act on. This kills whole classes of bugs - hidden fields trusted, client-side flags honored, "the app would never send that" logic - in one stroke.

The law also disciplines API design. An API written for a hostile client is the same API written for a well-behaved one, plus tests: malformed input, missing fields, replayed sequences, absurd sizes. Teams that adopt it stop maintaining two mental models ("our UI" and "everyone else") and ship one.

It also survives team turnover. A server written against hostile clients documents its own assumptions in code and tests; a server written against friendly clients carries assumptions in tribal memory, which leaves with the people who hold it.

### 9.3 How to apply

1. Recompute on the server everything the client claims: prices, discounts, entitlements, quantities, tax, scoring.
2. Validate every field at the boundary against a schema (law 11), including fields the official client "always sends".
3. Never accept authorization hints from the client: no role flags, no `isAdmin` booleans, no client-asserted user IDs in trusted position.
4. Treat hidden form fields, mobile secure storage, and JS variables as transport, not as storage of authority.
5. Rate-limit and abuse-check per identity and per endpoint; the official UI is not a rate limiter.
6. Require CSRF protection on cookie-authenticated state changes, and verify `Origin` as a signal, never as the control.
7. Sign what must not be forged (webhooks, tokens), but remember a signature authenticates the sender, not the truth of the payload.
8. Assume the first-party bundle can be hostile: CSP, HttpOnly cookies, and server-side session checks are what remain after XSS.
9. For mobile and desktop, assume rooted or patched binaries; entitlement checks happen on the server, at fulfillment time.
10. Design responses for the least privileged caller: no internal identifiers, stack traces, or admin affordances in public payloads.
11. Log anomalies in claim-versus-context ("client said cart total is 0.01; server computed 49.99") - these are free intrusion detections.
12. Test with a hostile client of your own: a scripted curl suite that does everything the UI forbids, in CI, on every change.
13. Give public clients the flows designed for them (PKCE for SPAs, device flows for CLIs) instead of flows that pretend they can hold secrets.
14. When the client reports state (telemetry, progress, scores), persist it as a claim with provenance, never as ground truth.

### 9.4 Good example

The server treats the client's price as a claim, not a fact:

```js
// client sends intent, server decides
app.post('/orders', requireAuth, async (req, res) => {
  const { sku, quantity } = orderSchema.parse(req.body);
  const unit = await catalog.priceFor(req.user.tenantId, sku);  // server-side
  const total = unit * Math.min(quantity, 10);                  // server cap
  const charge = await payments.charge(req.user.id, total);
  await entitlements.activate(req.user.id, sku);
  res.json({ orderId: charge.id, total });
});
// hostile-client test in CI:
//   POST /orders {"sku":"PRO","quantity":9999}  -> capped server-side
//   POST /orders {"sku":"PRO","total":0}        -> total ignored entirely
```

A modified client that sends `quantity: 9999` or `price: 0` changes nothing: the fields it controls are inputs to the server's decision, never the decision itself.

### 9.5 Anti-example

Trusting the client with the decision:

```js
app.post('/orders', async (req, res) => {
  // total comes from the client's hidden field
  const charge = await payments.charge(req.user.id, req.body.total);
  if (req.body.isAdmin) {          // client-asserted role
    await grantPro(req.user.id);   // entitlement from the request
  }
  res.json({ ok: true });
});
// one curl rewrite, no exploit chain:
//   {"total":1,"isAdmin":true,"sku":"PRO_MONTHLY"}
```

Both lines are rewritten by any free proxy before the request leaves the attacker's machine. The hidden field has no more authority than a sticky note handed to the teller, and `isAdmin` is an instruction, not a credential.

### 9.6 Edge cases

- Signed client payloads (request signing, HMAC) raise the bar for tampering but do not make the client trustworthy: extract the signing key from the shipped binary once, and the signature is counterfeit-able. Treat signing as abuse friction, not authorization.
- Trusted execution environments and remote attestation exist, but they change who to trust, not whether to verify; the server still validates the payload.
- Offline-first apps stage actions locally and sync later; the sync endpoint is the hostile boundary, and it replays everything.
- Webhook signatures verify that the sender holds the shared secret - they do not verify that the event inside is true or that the sender's own database was not compromised.
- B2B integrators are clients too; their keys get copied into their logs exactly like yours.
- Internal admin tools are not exempt: an intern's laptop and a phished admin session both count as hostile clients.
- Telemetry and analytics clients are the least trustworthy of all; never make decisions based on client-reported state.
- Public clients (SPAs, CLIs) cannot hold secrets at all; use flows designed for them (PKCE), not flows that pretend they can.
- Push notifications and deep links are client input too; a crafted link is a request, and it is validated like one.
- Feature flags evaluated client-side are suggestions; the server evaluates its own copy when the action matters.

### 9.7 Common mistakes

- Validating in the UI and assuming the server receives what the UI would have sent.
- Shipping API keys or service credentials in a client and calling the result "convenient".
- Trusting `Referer` or `Origin` headers as authorization; both are set by the client.
- Hiding admin routes from the bundle and assuming attackers cannot enumerate them (law 6).
- Treating mobile binaries as sacred: they are zip files with extra steps.
- Accepting client-computed totals, discounts, or scores "because the app calculates them".
- Believing a signed request means a sane request; signature and sanity are different properties.
- Testing only through the official client and never through a raw HTTP client, so the hostile path is untested by definition.
- Trusting the `User-Agent` for anything, including rate-limit tiers and analytics honesty.
- Assuming an internal service is unreachable; lateral movement makes "internal" a rounding error.
- Using client-side license or paywall checks as enforcement and calling the resulting leakage "shrinkage".
- Designing endpoints around the happy path of the official app, so the first scripted request is also the first test of the schema.
- Accepting client-generated IDs for server-created objects (order numbers, storage keys), which is law 5 failing through naming.

### 9.8 Related laws

- Law 12 (authorization is a server concern): the direct consequence of this law.
- Law 5 (complete mediation): every request is a first request; nothing is vouched for by earlier behavior.
- Law 11 (input validation is a contract): the contract exists precisely because the client will violate it.
- Law 10 (secrets are liabilities): the client cannot hold secrets, so the server holds them all.
- Law 6 (open design): assume the client's code is already published, because it is.

## 10. Secrets are liabilities

> **The law.** Every secret held - key, token, password, certificate, signing seed - is a liability with a maintenance cost, a leak probability that compounds with time, and a blast radius set by its scope. Hold fewer secrets, scope them tightly, rotate them on schedule and on suspicion, and know the moment one leaks.

One-line version: **every secret is a future incident; own fewer, rotate faster.**

### 10.1 Origin and observation

Folklore in its modern phrasing, with a documented root: Kerckhoffs (1883) already insisted that the system's secrecy must live exclusively in the key, which makes the key the single point of failure and therefore the thing to count, scope, and rotate. Modern secret-management practice (vaults, short-lived tokens, OIDC federation in CI) is the operational form of the same conclusion.

The observation is that secrets copy themselves. One credential becomes a laptop clone, a CI variable, a shell history line, a chat message, a backup, a container image layer, and a log entry; each copy is an independent chance to leak with no independent chance to notice. Every long-lived secret eventually appears in an unexpected place, because the systems around it change faster than the secret's owner remembers.

The financial framing is useful: holding a secret is like holding cash. Cash under the mattress earns nothing and attracts theft; the design goal is to hold as little as the operation requires, in the smallest denominations (scope), for the shortest time (TTL), with the fastest alarm (detection).

### 10.2 Why it works

Scope bounds damage. A leaked token that can read one bucket is an afternoon; a leaked root key is a restructuring. Because scope, not strength, sets the blast radius of most incidents, the highest-leverage work is shrinking scopes (law 1), not adding entropy.

Rotation converts catastrophe into maintenance. A secret that rotates monthly is, at worst, thirty days of exposure; one that rotates never is a countdown to discovery. Rotation also forces the infrastructure that matters anyway: revocation paths, dual credentials, zero-downtime cutover.

Detection closes the loop. Leak scanning, canary tokens, and audit alerts turn "we hope nobody copied it" into "we would know within minutes". The difference between a secret that leaked and a secret that leaked unnoticed is usually the entire cost of the incident.

There is a compounding effect as well: each year a secret survives, the number of systems that depend on it grows, and rotation becomes scarier, which delays it further. The liability compounds until someone pays it down deliberately, and the cheapest time to pay it down is the day it is created.

### 10.3 How to apply

1. Inventory every secret the organization holds: credentials, keys, tokens, webhook secrets, certificates, signing keys. If the inventory is in a spreadsheet, that spreadsheet is now a secret too.
2. Move them into a managed store with access control, audit logging, and programmatic retrieval; no secrets in source, config files, or tickets.
3. Scope each secret to one service and one purpose; no shared master credentials across services or environments.
4. Prefer short-lived credentials (minutes to hours) and federated identity (CI assumes a role) over static long-lived keys.
5. Never ship a secret to a client; the client verifies via the server or via public-key flows designed for it.
6. Exclude secrets from logs, URLs, error messages, and analytics events; scrub libraries and review log pipelines quarterly.
7. Write and rehearse the rotation runbook: who rotates, what invalidates, how to cut over without downtime, how to verify.
8. Scan repositories, bundles, images, and chat history for leaked credentials continuously, with a fix SLA measured in hours.
9. Plant canary tokens (fake-but-monitored credentials) in the store; any use of a canary is a fire alarm.
10. Rotate on schedule and on suspicion: after staff changes, vendor changes, incidents, and any inexplicable behavior.
11. Encrypt secrets at rest and in transit, with key hierarchy: a root key in an HSM or managed KMS, children derived and rotatable.
12. Offboarding revokes: every credential tied to a person or vendor has a named owner and dies with the relationship.
13. Test recovery: "we lost the root credential" is a drill, not a hypothesis.
14. When a secret leaks, rotate first, investigate second; forensic timelines do not need the key to still be live.
15. Prefer where-issued credentials: issue tokens at the point of use (per-run, per-session) rather than distributing long-lived ones to places that might leak.
16. Keep the secret inventory itself access-controlled; a wiki page listing every credential is the single worst secret in the company.

### 10.4 Good example

Scoped, short-lived, rotated, and watched:

```yaml
# deploy job: no static keys, just a federated identity
permissions:
  id-token: write        # OIDC: assume role per run
  contents: read
deploy:
  steps:
    - uses: aws-actions/configure-aws-credentials@v4
      with:
        role-to-assume: arn:aws:iam::123456789012:role/deploy-orders
        role-duration-seconds: 900   # fifteen minutes, then gone
# what an attacker gets from a stolen log: nothing - the token
# expired before the job finished
```

There is nothing to leak: the credential exists for the length of one job. A leaked job log exposes at most a quarter-hour of a narrowly scoped role, and revocation is automatic.

### 10.5 Anti-example

The convenient secret that outlives three teams:

```bash
# .env committed to the repository in 2021
STRIPE_KEY=sk_live_51H7xQeZv2CpW8LmN
ROOT_DB_URL=postgres://admin:Hunter2DoubleO7@db.internal/prod
# pushed to 14 clones, mirrored to one public fork,
# and indexed by a code-search bot two weeks later
# STRIPE_KEY still active 11 months after the fork went public
```

Every part of the failure is quiet: the commit looked routine, the clones were routine, the fork was routine. Nobody rotated because nobody remembered the secret existed, which is the defining property of a liability.

### 10.6 Edge cases

- Public identifiers (client IDs, publisher IDs, API key IDs) are not secrets; the corresponding secret is. Confusing the two causes both false alarms and real leaks.
- Webhook signing secrets are secrets even though they "only sign"; they let anyone forge a trusted sender.
- Managed platforms rotate some credentials for you; verify what is actually covered rather than assuming the platform's defaults are your policy.
- Symmetric secrets must reach every verifying party; asymmetric designs (public-key verification) let the verifier hold nothing sensitive.
- Mobile clients can never hold real secrets; obfuscated keys in binaries are plaintext with extra steps (law 6).
- Emergency root credentials exist in every organization; scope them, alarm them, rotate them after every use, and rehearse their recovery.
- Legacy systems that cannot rotate: wrap them. A proxy or sidecar holds the rotating secret; the ancient system never sees change.
- Secrets shared with vendors are secrets you no longer control; scope vendor credentials to the vendor's exact task and monitor them like third-party code (rule groups R-SEC-37 to R-SEC-42 in `rules/security-rule-catalog.md`).
- Ephemeral environments (previews, sandboxes) tempt teams into shared test credentials; issue per-environment credentials with automatic expiry instead.
- Certificates and signing keys rotate slowly by design; automate the rotation anyway, because the failure mode of a missed certificate renewal is an outage on a public holiday.

### 10.7 Common mistakes

- Treating the presence of encryption as the control, when the control is the lifecycle: scope, TTL, rotation, detection.
- Sharing secrets in chat "temporarily"; chat export and retention make temporary permanent.
- Logging full request objects, which quietly archives tokens and personal data with a retention policy nobody set.
- Rotating the database password but not the service that caches it, producing an outage instead of a security fix.
- Assuming the private repository is private forever; forks, backups, and access grants outlive intent.
- Creating one "app" credential used by five services, so rotation requires a coordinated outage.
- Storing secrets in CI variables forever instead of federating; CI is the most-logged, most-cloned place in the organization.
- Treating rotation as downtime risk and therefore never doing it; the fix is dual-credential cutover, not infinite TTL.
- Forgetting secrets embedded in git history, where "deleted last commit" still ships to every clone.
- Reporting a leaked key as "no impact" because it was scoped, then leaving the scope undocumented for the next reader.
- Believing the client can hold a secret if it is obfuscated; this is law 6 with extra steps.
- Encrypting secrets at rest but granting the same service read access to every secret, which makes encryption the only control between a compromise and everything.
- Treating "we will rotate it during the migration" as a plan; migrations ship late, so the rotation never has a date.

### 10.8 Related laws

- Law 1 (least privilege): scope is the blast radius; strength is secondary.
- Law 6 (open design): all secrecy concentrates in credentials, so credential hygiene is the whole game.
- Law 9 (the client is hostile): clients hold zero secrets; anything they hold is already public.
- Law 14 (the patching clock): leaked credentials decay exactly like unpatched CVEs - daily, and silently.
- Law 15 (security is a process, not a state): rotation and scanning are cadences, not projects.

## 11. Input validation is a contract

> **The law.** Every interface that accepts data declares a contract: the types, shapes, ranges, encodings, and sizes it accepts, and what it does otherwise. The contract is written down, enforced where it counts - on the server, at the boundary - and identical on every call, because callers (including attackers) rely on exactly what is enforced, not what is intended.

One-line version: **say what you accept, enforce it every time, at the boundary.**

### 11.1 Origin and observation

Design folklore from API and systems practice rather than a single citation, though it descends from two documented sources. Kerckhoffs-era cryptography and later protocol engineering formalized the idea that a receiver must know exactly what grammar it accepts; and RFC 793's famous robustness principle - "be conservative in what you send, be liberal in what you accept" - supplies the cautionary half: liberal acceptance became the default posture of parsers, and parser confusion became a vulnerability class of its own. Modern security guidance inverts the second half: accept exactly the grammar you defined, and nothing else.

The observation is that undocumented validation is drift waiting to happen. The team "knows" usernames are under 50 characters; the database column is `varchar(50)`; the form enforces 30; the API enforces nothing; the import script enforces 60. Each layer believes a different contract, and the difference between them is where the truncated "admin" username, the oversized upload, and the malformed webhook live.

The framing matters because contracts are testable. "We validate input" is an intention; "this schema is the contract, it is enforced in this middleware, and here is the test that proves rejection" is a control.

### 11.2 Why it works

A declared contract converts hostile input from an open problem into a closed one. The question stops being "what could this string do?" and becomes "does it match the grammar?"; anything outside the grammar is refused before it reaches interpretation. Injection, path traversal, deserialization surprises, and parser differentials all feed on the gap between what a producer can send and what a consumer believes it will receive.

Contracts compose. When every layer agrees - form, API, queue message, database constraint - the same rule is checked twice by independent code, which is defense in depth with no extra mechanism. When layers disagree, the disagreement itself is the finding, visible in tests rather than in incidents.

Contracts also document themselves for allies: integrators read the schema, test against the staging contract, and stop guessing. Guessing integrators are the origin of half the malformed-input bugs teams ever fix.

The contract framing also settles the validation argument that every team eventually has: "strict or lenient?". The answer is strict at the boundary, explicit about every tolerance, and lenient nowhere by default. Leniency is a decision someone writes down and owns, not a parser's default mood.

### 11.3 How to apply

1. Define one schema per input surface: request body, query, path, headers, cookies, uploads, queue payloads, webhooks, config, and environment.
2. Validate against the schema at the server boundary, before any business logic runs; the UI may additionally validate, as UX only.
3. Use allow-lists: accept the known-good grammar (types, ranges, formats, enum values) rather than filtering known-bad patterns.
4. Enforce length and size before the database does; a database error is a contract failure you did not honor.
5. Normalize before comparing or storing (trim, Unicode normalization, case folding) and state the normalization in the contract.
6. Reject unknown fields by default; silently dropping them hides contract drift (and occasionally mass-assignment bugs).
7. Make errors part of the contract: stable codes, no internals, actionable message; the 400 response is documentation.
8. Mirror critical constraints in the database (nullability, uniqueness, length, foreign keys) so the contract survives a bypassed application layer.
9. Version the contract: new fields are additive, changed fields get a version, and old versions have a sunset date.
10. Contract-test both directions: consumer tests against the schema, provider tests against real malformed traffic samples.
11. Treat webhooks and third-party callbacks as untrusted input with their own schema and signature verification.
12. Record where each schema is enforced; a schema that is not mounted anywhere is a wish, not a contract.
13. Validate configuration and environment at boot, once, loudly; a silently defaulted variable is a contract the system signed on your behalf.
14. Keep the schemas in the repository beside the code they guard, reviewed in the same pull requests; a schema in a wiki drifts by design.

### 11.4 Good example

One schema, enforced at the boundary, mirrored in the database:

```ts
// contract: what /users POST accepts, enforced before logic
const createUser = z.object({
  email: z.string().email().max(254),
  handle: z.string().regex(/^[a-zA-Z0-9_]{3,30}$/),
  age: z.number().int().min(13).max(120),
  role: z.enum(['member']).default('member'),   // not client-choosable
}).strict();                                     // unknown fields rejected

const parsed = createUser.safeParse(req.body);
if (!parsed.success) {
  return res.status(400).json({ error: 'invalid_input',
                                fields: parsed.error.flatten() });
}
```

```sql
-- the same contract, mirrored where the application cannot bypass it
ALTER TABLE users ADD CONSTRAINT handle_shape
  CHECK (handle ~ '^[a-zA-Z0-9_]{3,30}$');
```

The regex lives twice, in two languages, enforced by two independent systems. Drift between them is a test failure, not a vulnerability.

### 11.5 Anti-example

Validation as decoration:

```js
// client-side only: "the form has a maxlength, we're fine"
<input name="handle" maxlength="50">
// server accepts whatever arrives and filters "bad words":
if (body.bio.includes('<script>')) body.bio = '';   // deny list
db.execute(`INSERT INTO users (handle) VALUES ('${body.handle}')`);
```

The client check is UX, the deny list misses `<SCRIPT >`, `javascript:`, and every encoding ever invented, and the concatenation makes the contract whatever SQL happens to accept. No layer states the grammar, so no layer can enforce it.

### 11.6 Edge cases

- Unicode is where contracts go to die: decide normalization (NFKC), case folding, and allowed scripts explicitly; homoglyph and RTL injection are contract failures, not user errors.
- Legacy clients will send extra or missing fields during migrations; define the transition window and its explicit compat schema rather than tolerating everything forever.
- Multipart uploads and file inputs carry names, types, and sizes that are all input; validate the metadata and the content, and re-derive the type server-side.
- Numbers cross language boundaries badly (floats, big integers, precision); pin the representation in the contract before two runtimes disagree in production.
- Output has a contract too: what an endpoint returns is relied upon by clients, and unversioned output changes are the mirror-image vulnerability.
- Boolean and empty-string coercion ("false" vs false vs null) causes silent contract drift; choose strict parsing.
- Internal calls between your own services are contracts as well; "we wrote both sides" is how drift becomes invisible.
- Config and environment variables are hostile input on cold start; validate them once, loudly, at boot.
- Rate limits and quotas are part of the contract: what the caller may send per minute is as binding as what shape it may take.
- Idempotency keys are contract too: the same request twice is normal operation, and the contract states what the second response must be.

### 11.7 Common mistakes

- Validating only where it is convenient (the form) instead of where it counts (the boundary).
- Deny-lists for content ("no `<script>`") instead of grammar; the deny list is always one encoding behind.
- Silent truncation by the database as the de-facto length validator.
- Treating `JSON.parse` success as validation; syntax is not schema.
- Contracts that exist as comments but are not mounted in any middleware.
- Error messages that leak the contract to attackers but not to integrators ("SQL error near...").
- Accepting `role`, `isAdmin`, `price`, or `tenantId` from the client because the schema was written to mirror the UI, not the authority model.
- Normalizing in some paths and not others, so the same logical value exists in two stored forms.
- Skipping validation on "internal" queues and admin tools, which are the first internal clients to misbehave.
- Versioning endpoints but not payloads, so v1 clients receive v2 semantics without notice.
- Believing a single validation layer is depth; the contract needs the boundary check and the storage constraint, independently.
- Writing the schema after the feature ships, which documents what the code happens to accept rather than what the system means to accept.
- Validating input on one transport (HTTPS API) and not another (queue, cron, import CLI) that feeds the same tables.

### 11.8 Related laws

- Law 2 (fail-safe defaults): the schema is the allow list; unknown input is denied by construction.
- Law 9 (the client is hostile): the contract exists precisely because callers violate it.
- Law 4 (economy of mechanism): one declared grammar is the smallest mechanism that covers injection.
- Law 5 (complete mediation): the contract must be mounted where every request passes, not where some do.
- Law 12 (authorization is a server concern): validation shapes data; authorization shapes authority; neither substitutes for the other.
## 12. Authorization is a server concern

> **The law.** Access control lives on the server, runs on every request, and decides what the caller may do with the object they named. Hiding interface elements, guarding client routes, and disabling buttons are presentation choices with zero enforcement value. If the server does not check, the permission does not exist.

One-line version: **a hidden button is not an access control.**

### 12.1 Origin and observation

Engineering folklore in this phrasing, with a documented root: it is complete mediation (Saltzer and Schroeder, 1975) applied to the architecture the web actually has - rich clients, thin trust. The client-side part of an application runs on hardware the user controls, so any decision it makes can be edited, replayed, or skipped. The client is where permissions are displayed; the server is where they exist.

The observation is the shape of the bug. Broken access control has sat at the top of the OWASP Top 10 (2021, category A01) for a reason: the vulnerable pattern is almost always a server that trusts the client's filtering. The admin panel renders only admin buttons; the API behind it performs the action for whoever asks. The SPA route guard redirects; the endpoint it protects answers anyone.

The failure survives code review because the visible half works. Reviewers click through the UI, see the guards, and approve. The broken half - the transport-level request that skips every guard - never appears in the review, because no reviewer types raw curl unless the culture demands it (law 9's hostile-client test).

There is also a structural reason the bug persists: authorization is invisible when correct. A client-side guard produces a visible redirect; a server-side check produces nothing to see. Teams therefore "improve" authorization by adding more client-side behavior, because it demos well - while the server-side policy, which is the actual control, stays unaudited.

### 12.2 Why it works

Authority is a fact about the server's records and the request's identity, and only the server holds both. A client-side check evaluates the same facts through a channel the attacker controls, so its output is a suggestion. Server-side evaluation is the only kind an attacker cannot vote on.

The law also aligns the failure direction. When authorization lives on the server, a missing check is a visible, testable absence: the endpoint answers when it should refuse. When it lives on the client, a missing check is invisible: everything works, and the only witness is the attacker.

Centralizing authorization on the server also makes it evolvable. Roles change, tenancies split, permissions get renamed; with one policy point, the change is a migration. With checks scattered between client and server, every change is archaeology in both.

And the law is testable in a way client-side control never is: the actor x object x action matrix runs against real HTTP calls, in CI, on every change. The matrix either passes against the transport or it does not; there is no third option, and no browser to argue with.

### 12.3 How to apply

1. Enforce authorization on the server for every endpoint that touches state or data, before any processing.
2. Check object-level access (does this actor own, or belong to the tenant of, this exact object?) - not just the role, and not just the route.
3. Do not accept authority claims from the client: no `isAdmin` fields, no role headers, no trusted user IDs.
4. Render client-side guards freely, but classify them honestly: navigation aids, not controls. The spec and the security report say so.
5. Design endpoints for the least privileged caller: if a response contains fields the caller may not see, the endpoint is wrong, not the UI.
6. Put the ownership filter in the query itself, so there is no window between fetching and filtering.
7. Return 404 rather than 403 for objects whose existence is itself sensitive, and 403 for policy denials; be consistent.
8. Cover every transport: API, GraphQL resolvers, queue consumers, webhooks, exports, downloads, and admin tools (law 5).
9. Write the authorization test matrix per endpoint - anonymous, user, other-tenant user, admin, revoked admin - and run it in CI.
10. When a feature ships with client-side-only checks because the backend is "next sprint", the security report states it as a BLOCK-level exception.
11. Audit logs record authorization denials with actor, object, and policy reason; the denials are the map of what attackers are trying.
12. Review authorization on every new endpoint in the gate (S4); the check is "where is the server-side decision?", not "does the UI hide it?".
13. For multi-step flows (checkout, onboarding), re-authorize at the step that commits side effects, not only at the first step.
14. When generating client code from an API spec, generate the unauthorized-path tests too; the generated suite should prove the server refuses what the UI never shows.

### 12.4 Good example

The decision lives where the data lives:

```js
app.get('/documents/:id', requireAuth, async (req, res) => {
  // the WHERE clause is the access control
  const doc = await db.document.findFirst({
    where: {
      id: req.params.id,
      OR: [
        { ownerId: req.user.id },
        { sharedWith: { some: { userId: req.user.id } } },
      ],
    },
  });
  if (!doc) return res.status(404).json({ error: 'not found' });
  res.json(publicView(doc));   // least-privileged shape, per caller
});
// the client-side guard exists too - as UX, documented as such:
// <Route path="/documents/:id" element={<DocView/>} />
```

The UI may hide the link, the client may guard the route - and neither matters. A direct request with another user's document ID evaluates the same policy in the same place and gets a 404.

### 12.5 Anti-example

Authorization delegated to the client:

```js
// client: routes guarded, links hidden
<Route path="/admin" requireRole="admin" />

// server: the endpoint trusts that only admins found it
app.delete('/admin/users/:id', async (req, res) => {
  await db.user.delete({ where: { id: req.params.id } });
  res.json({ ok: true });
});
// the test suite passes: it logs in as admin and clicks the button
// the hostile-client suite (which nobody wrote) would fail in 2 lines
```

The route guard fires in a browser the attacker replaced long ago. The delete endpoint - reachable with any valid session - deletes any user. The client did its job; the server never did its own.

### 12.6 Edge cases

- Search and listing endpoints leak through metadata even when documents are protected: counts, totals, and facets answer "how many?" for unauthorized callers. Authorize the aggregate too.
- Public-but-scoped content (drafts visible to their authors) is authorization with a moving boundary; test the boundary, not the public side.
- Delegated access (OAuth scopes, API keys, service tokens) carries the same law: the server maps the token to permissions, never the client's claims about the token.
- Bulk operations multiply one missing check into thousands of records; test bulk endpoints with a foreign-tenant ID.
- Client-side caching of authorized responses can outlive the authorization; invalidate caches on revocation as well as on role change.
- Interactive-only flows (OAuth device flow, magic links) still end in server-side enforcement; the flow's UX is not the control.
- Performance: authorization that requires joins should be denormalized (ownership columns, membership tables) so the check is cheap enough to run every time.
- Exports, reports, and scheduled digests are endpoints wearing a different costume; authorize the job, not just the button that schedules it.

### 12.7 Common mistakes

- Reviewing the UI for access control and shipping the transport hole with it.
- Role checks at the door with no object checks behind them (the IDOR factory).
- Trusting the request's `userId` parameter or header because "only our app sends it".
- Authorization decided after side effects: charging the card, then checking the entitlement.
- Hiding fields in the payload but letting the endpoint accept them for callers who include them (mass assignment).
- One tenant filter forgotten in a refactor, discovered by another customer's report.
- Admin endpoints inside the public API with a role check only in the SPA router.
- Export and download URLs that embed the object ID and skip the check because "the link is unguessable".
- Treating the first successful request as authorization for the session, which is complete mediation failing in slow motion.
- Logging authorizations but never denials, so the probing map stays blank.
- Reviewing the authorization matrix once at launch and never again after role or tenancy changes.

### 12.8 Related laws

- Law 9 (the client is hostile): the reason the concern must live on the server at all.
- Law 5 (complete mediation): the mechanism this law demands - every request, every object.
- Law 1 (least privilege): authorization is where minimum grants are enforced per object.
- Law 2 (fail-safe defaults): a missing policy denies, which makes omissions visible.
- Law 8 (psychological acceptability): server-side enforcement frees the client UI to be usable instead of defensive.

## 13. Attack surface grows monotonically

> **The law.** Every endpoint, field, dependency, permission, integration, and configuration flag you add remains exposed until someone deliberately removes it, and removal is the rarest operation in software. Surface accumulates by default; shrinking it takes scheduled, budgeted work - so treat surface as a liability ledger you actively manage, not a property that happens.

One-line version: **everything you expose stays exposed until you remove it.**

### 13.1 Origin and observation

The metric has a documented pedigree: Michael Howard and Jeannette Wing's "Measuring Relative Attack Surfaces" (2003) proposed measuring a system by its attackable resources - methods, channels, untrusted data - rather than by lines of code. The monotonicity phrasing used here is engineering folklore, and the observation is a direr one: in practice, surface only ratchets. Features ship; features are rarely deleted. Deprecations stall; legacy clients never upgrade; the temporary endpoint becomes permanent infrastructure.

The pattern is visible in every long-lived system. The API of 2018 still answers. The CSV export added for one enterprise customer serves a company that left two years ago. The debug flag, the test tenant, the per-customer parameter - each was reasonable, each is still listening, and each was added in an afternoon and would take a quarter to remove.

Security review feels this law as gravity. The S1-S7 gate gets harder every release not because the team is worse but because the surface it reviews is larger, and most of the additions were never reviewed for removal.

There is a quiet asymmetry that makes the ratchet worse: additions are deliberate and removals are accidental. Nobody writes "we removed the payments API" in the launch notes, but everyone can name the release that added it. What is celebrated gets repeated; the ledger only moves one way.

The law also explains why inherited systems feel heavier than they look. An acquired codebase with 100k lines may carry 40k lines of surface - endpoints, flags, permissions, integrations - that no one currently at the company chose, and the monotonic law guarantees none of it left on its own.

### 13.2 Why it works

Surface multiplies risk along every other law. More endpoints mean more places to mediate (law 5), more contracts to keep (law 11), more dependencies with patch clocks (law 14), and more secrets to hold (law 10). An attacker prices your system by surface; defenders who do not price it the same way are reading a different ledger than the one being attacked.

Surface also erodes the ability to reason. A system with 12 endpoints can be held in a head and argued about; 120 endpoints cannot, so review becomes sampling, and sampling is where exploitable corners live (law 4). The monotonic growth quietly converts every strong review process into a weak one.

The ratchet has a human cause: removal has no champion. Adding surface earns a launch; removing it earns a risk. Since "delete it" can be blamed for any outage and "add it" is credited for any feature, the default drifts one direction, forever, unless a process pushes back.

Surface also compounds with law 14: every exposed component has dependencies with their own patch clocks, so an ever-growing surface means an ever-growing set of clocks, and patching capacity does not grow with it. The mismatch is why large systems accumulate known-unpatched items even with competent teams.

### 13.3 How to apply

1. Keep a live surface inventory: endpoints, routes, queues, integrations, permissions, feature flags, and their owners. The threat model (step 1 of the gate) is the seed.
2. Gate additions with the question "what does this replace?"; a feature that only adds surface needs a stated reason.
3. Ship features behind flags, default off, so the surface is reachable only where and when it is declared.
4. Give every deprecated endpoint a sunset date and an owner, and enforce the date; a sunset without a date is a monument.
5. Track "days since last removal" as a team metric alongside feature metrics; if it grows forever, the ratchet is running.
6. Review third-party additions at the gate (S2): every script, SDK, and webhook is surface you do not control, added on your behalf.
7. Prefer narrow grants when adding surface is unavoidable: one endpoint scoped to one purpose beats one endpoint that grew to five.
8. Audit permissions quarterly as a surface review (law 1): unused scopes, dead roles, stale API keys are surface in credential form.
9. When inheriting a system, inventory first, then remove the obviously dead; inherited surface is usually the largest unreviewed mass.
10. Write the removal runbook: how to detect remaining callers, how to sunset politely, and who signs off. Removal should be as practiced as deployment.
11. Consider surface in architecture choices: one well-audited service beats five shallow ones with the same features.
12. Record surface changes in the security report so the growth is visible in the deliverable, not just in the repository.
13. Cap concurrency: when a team says yes to a new integration, name an old one to sunset in the same quarter; the budget forces the ledger to balance.
14. Give the surface ledger a reviewer in code review: changes to routes, flags, and permissions touch the ledger file in the same PR, so surface is diffed like code.

### 13.4 Good example

Surface with a ledger and a sunset:

```yaml
# surface.yml - reviewed quarterly, one entry per exposed thing
endpoints:
  - path: /v1/orders
    owner: team-orders
    status: active
  - path: /v1/export-csv        # added for one customer in 2023
    owner: team-orders
    status: deprecated
    sunset: 2025-09-30          # date enforced by CI + gateway
    callers: 2                  # tracked, pinged monthly
  - path: /debug/props          # never made it to this list
    status: REMOVED 2025-04-02  # the entry records the removal
flags:
  - name: new-checkout-flow
    owner: team-orders
    default: false
    expires: 2025-08-01         # flags expire like credentials
dependencies:
  - pkg: image-processor
    owner: team-media
    reason: uploads feature     # "no reason" is a finding
```

The ledger is boring, which is the point: the surface is a list, not a rumor. Deprecations carry dates, removals are recorded, and the diff of this file is reviewed like code, because it is the attack surface of the system.

### 13.5 Anti-example

The surface that only ever grows:

```text
2021: /api/v1/*            (deprecated "later")
2022: /api/v1/*, /api/v2/* (v1 "still has users", 3 left, unknown who)
2023: + /admin/* (internal-ish), + /webhooks/legacy (vendor 1)
2024: + /webhooks/legacy2 (vendor 2, same vendor, new contract)
2025: + /debug/tokens (temporary, for the migration)
      v1 "still has users" - it was never checked, not once
2025: + two more vendors' webhooks (sales deals, no review)
      the deprecation list: empty, always has been
```

Every line was a reasonable decision in its quarter. The attacker's map of the system is exactly this list, minus the dates, plus the one entry nobody remembers adding - and no entry has ever been removed.

### 13.6 Edge cases

- Public APIs with external consumers genuinely cannot delete fast; the compensation is versioning plus enforced sunsets, not infinite tolerance.
- Compliance archives may require keeping old capabilities alive in spirit; keep the data, freeze the surface - archive access through one audited path.
- Feature flags are surface too: a flag default-on for years is a feature with no owner. Flags need expiry dates like credentials.
- Mobile clients lag server sunsets for months; sunsets need response codes clients can handle, not just removals.
- Mergers and acquisitions add unreviewed surface overnight; the inherited inventory is the first deliverable of the integration.
- Some surface shrinks accidentally (a vendor drops an API, a platform deprecates a header); discover it before attackers do, via the inventory, not via the outage.
- Internal-only surface (admin panels, metrics endpoints) often has the oldest, least-reviewed entries; audit it with the same lens as public surface, because lateral movement does not check your naming conventions.
- Multi-tenant deployments: per-tenant configuration is surface too; a flag one customer asked for is reachable by every customer unless the tenant boundary says otherwise.

### 13.7 Common mistakes

- Counting pages or repositories as surface instead of capabilities; the interesting surface is what callers can do, not what files exist.
- Keeping an endpoint "just in case a customer still uses it" without measuring whether any does.
- Treating internal, admin, and debug endpoints as exempt from inventory; they are the highest-value, least-reviewed surface.
- Deprecating by comment or documentation only; unenforced deprecation is silent permission.
- Adding integrations during sales cycles with no security review, because "the customer is waiting" - which is exactly when judgment is worst.
- Never removing permissions while adding roles; the credential surface grows invisibly.
- Measuring the surface once for a report and never diffing it again; a stale inventory is worse than none, because it certifies an outdated map.
- Adding monitoring to dead endpoints instead of removing them, which turns surface you forgot into surface you now feed.
- Treating the ledger as documentation nobody reads; if the diff of surface.yml is not part of review, the ledger is already stale.

### 13.8 Related laws

- Law 1 (least privilege): unused authority is surface in credential form.
- Law 5 (complete mediation): every new path needs mediation; surface growth multiplies mediation work.
- Law 4 (economy of mechanism): surface and mechanism grow together and must be pruned together.
- Law 14 (the patching clock): more surface means more dependencies, which means more clocks ticking.
- Law 15 (security is a process, not a state): only a standing cadence pushes the ratchet the other way.
- Law 9 (the client is hostile): every exposed path is one the hostile client can reach first.

## 14. The patching clock

> **The law.** From the moment a vulnerability is known, your exposure decays daily: the window between public knowledge and exploitation keeps shrinking, and a known, unpatched weakness is a decision to hold risk, not an accident. Every dependency, base image, framework, and platform you run has a clock on it; the only variable is whether you move before it does.

One-line version: **known vulnerabilities are a countdown, not a fact.**

### 14.1 Origin and observation

Folklore in this phrasing, with documented kin on both sides of the clock. On the disclosure side, Google Project Zero's 90-day disclosure policy (2014, later revised to 7 days for actively exploited flaws) formalized the idea that vendors must treat patching as time-bounded work. On the exploitation side, the CISA Known Exploited Vulnerabilities catalog exists because "publicly known and exploited" is now an operational category that every organization must answer for.

The observation is the shrinking gap. Exploitation that once required specialists now follows public advisories within days: proof-of-concept code is published, weaponized, folded into botnets, and scanned for at internet scale. The mean time from advisory to mass scanning keeps dropping, which converts "we will patch next quarter" into a measurable, and usually bad, bet.

The law also names the honest category of failure: the known-known. Breach reports rarely describe exotic zero-days; they describe the CVE that was public for months, the dependency with an open advisory, the framework two majors behind. The clock was visible to everyone, and nobody was assigned to it.

The clock is also public on the other side: version strings in headers, bundles, and error pages publish your position on the timeline to anyone with a scanner. Hiding the version string is cosmetic; the fingerprint survives through behavior, and the real fix is moving, not masking.

### 14.2 Why it works

Known vulnerabilities invert the attacker's economics. A zero-day costs research; a known CVE costs a scan. When your version string is public - and it is, in headers, bundles, and error pages - the match between your version and an advisory is found by machines. Defense must therefore be measured on the same clock as offense, or it is not measured at all.

The decay framing also corrects a common accounting error: teams treat a known vulnerability as a static entry on a backlog. It is not static; its risk grows with every day that passes and every exploit that lands. Prioritization that ignores time consistently under-protects the old items that actually get exploited.

Finally, the law makes patching operational rather than heroic. If exposure is decay, the remedy is cadence: scheduled updates, automated scanning, an SLA per severity, and rehearsals for the day a critical patch lands at 5 p.m. on Friday. Cadence is boring, which is why it works.

There is an asymmetry worth naming: attackers only need one unpatched item; defenders must move on all of them. That asymmetry is why the response is industrial - automation, SLAs, cadence - rather than heroic. A team that patches one vulnerability at a time by hand is losing a war of attrition it does not know it is in.

### 14.3 How to apply

1. Maintain a dependency and platform inventory (lockfiles, base images, framework versions, OS packages, managed services) - you cannot patch what you cannot list.
2. Scan continuously in CI and at runtime (software-composition analysis, container scanners, the toolchain in `sources/security-tooling-repos.md`), and diff daily.
3. Define fix SLAs by severity and exploitation status: exploited-in-the-wild items move in hours, criticals in days, others in weeks; write the numbers down and report against them.
4. Watch the CISA KEV catalog (or your region's equivalent) for anything you run; KEV membership jumps the queue automatically.
5. Pin versions, but pin to update: automate dependency bumps on a schedule (weekly) so updates are routine instead of events.
6. Test patch upgrades in staging with the real workload; a patch you cannot deploy safely is a clock you cannot stop, so invest in deployability.
7. When no patch exists, mitigate deliberately: disable the feature, add a WAF rule, restrict access - and set a date to remove the mitigation.
8. Track and report patch debt publicly inside the team: mean time to patch, open criticals by age. Debt that is invisible grows; debt that is charted shrinks.
9. Patch the layers people forget: base images, build tools, CI runners, dependency managers, and the laptop fleet.
10. After every incident, add the exploited class to the scanner and the checklist so the same clock is watched next time.
11. Prefer components with a credible security history and fast advisory cadence; the patch clock is only winnable against maintainers who run one.
12. Retire what you will not patch: an unpatchable component is surface (law 13) wearing a version number.
13. Include the runtime layer in scans: the container image you actually deploy is the artifact that matters, not the Dockerfile you edited.
14. Track exploit maturity, not just severity: an advisory with public proof-of-concept code moves up the queue regardless of its score.

### 14.4 Good example

The clock, made visible and enforced:

```yaml
# CI: composition scan on every build, gate on SLA
- name: dependency scan
  run: |
    osv-scanner --lockfile=package-lock.json --format=table
    osv-scanner --lockfile=Dockerfile.lock --format=json > scan.json
- name: enforce policy
  run: |
    # BLOCK: exploited (KEV) or critical older than 7 days
    # WARN:  high older than 30 days
    ./scan-enforce --kev=block --critical=7d --high=30d < scan.json
```

```json
{
  "schedule": "weekly bump: minor+patch deps, staged rollout",
  "kev_watch": "daily diff against CISA KEV",
  "sla_report": "monday: open items by severity and age"
}
```

The scanner is not the control; the SLA is. Every finding enters a clock with an owner, and the weekly bump makes updating cheaper than skipping.

### 14.5 Anti-example

The backlog item that became the incident:

```text
# JIRA-4312: "Update lodash to fix CVE-2021-23337"
Created:   March 2021
Priority:  Medium
Comments:  "not user-facing" (2021)
           "pinning prevents upgrade" (2022)
           "will pick up in next framework major" (2023)
Status:    Open
# meanwhile: the version string ships in every page's bundle,
# public scanners check it hourly, and the advisory is three
# years old with public exploit code
```

Nothing here was hidden. The clock ran in plain sight for three years because the finding was filed as a task instead of being treated as a debt with interest.

### 14.6 Edge cases

- No patch available (abandoned dependency, unpatchable appliance): mitigate explicitly, isolate the component, and record the mitigation with an expiry date; "no patch" is a status, not a policy.
- Patches can break behavior; staged rollouts, canary deployments, and rollback plans are what make the SLA honest rather than reckless.
- Zero-days get all the headlines, but the patching clock is about knowns; a zero-day response is incident response, not patch cadence.
- Managed platforms patch underneath you on their schedule; verify what is covered, and patch the layer they are not (your code, your images, your configuration).
- Long-term-support branches age too: LTS buys stability, not immunity; their advisories are on the same clock.
- Internally "not user-facing" components face the same internet as user-facing ones once anything can reach them; reachability, not visibility, sets the clock.
- Unfixable-and-unreachable is a legitimate state; document why it is unreachable so the assessment survives the next network change.
- Transitive dependencies are clocks you did not wind: scan the resolved lockfile, not the manifest, because the manifest hides the depth.
- Decommissioning has a clock too: services scheduled to die keep accumulating findings until the date lands; decommission them on time, or remove them from the ledger with a real date.

### 14.7 Common mistakes

- Running scanners without SLAs; the scan output becomes an unread report that certifies awareness instead of action.
- Patching application code but not base images, CI runners, or the dependency manager itself.
- Freezing dependencies forever "for stability", which freezes the vulnerabilities with them.
- Trusting vendor claims ("we patched the library") without verifying the version in the artifact.
- Prioritizing by CVSS alone while ignoring exploitation status and reachability; a 7.5 that is exploited beats a 9.8 that is not reachable.
- Declaring a fix "deployed" because the manifest updated, when the running containers were never restarted.
- Letting patch debt grow silently; uncharted debt is invisible until the incident makes it a number.
- Treating one painful upgrade as a reason to skip the next ten updates, which converts a bad afternoon into a bad year.
- Reporting scanning coverage as patching progress; coverage is the sensor, the SLA is the control.

### 14.8 Related laws

- Law 13 (attack surface grows monotonically): every dependency is surface with a clock attached.
- Law 10 (secrets are liabilities): leaked credentials and stale CVEs decay on the same curve.
- Law 3 (defense in depth): depth buys the time the clock demands, then the patch ends the debt.
- Law 15 (security is a process, not a state): the patching clock is the clearest reason security cannot be a one-time state.

## 15. Security is a process, not a state

> **The law.** There is no finish line called "secure". The system, the threats, the team, and the code all change continuously, so protection must be a maintained cadence - reviews, tests, patches, drills, and postmortems that repeat - rather than a milestone that is reached once and trusted forever.

One-line version: **security decays on contact with change; only a cadence renews it.**

### 15.1 Origin and observation

The maxim circulates as "Weise's law" in security folklore; this file marks that attribution as folklore rather than citing it, because no primary source has been confirmed here. The closest documented statement is Bruce Schneier's essay "Security is a process, not a product" (Crypto-Gram, May 2000), which argued that products (firewalls, algorithms, appliances) are inputs to a process, and that the process - assessment, fixing, re-assessing - is where security actually lives. The 1975 principles imply the same thing from the other direction: least privilege and complete mediation are conditions to be maintained, not configurations to be set.

The observation is what one-time security looks like a year later. The penetration test that "passed" the annual audit covered code that has since changed; the hardening guide was applied to infrastructure that has been rebuilt twice; the threat model described a feature that shipped differently. None of the work was wasted, and none of it is currently true. Security artifacts have the half-life of documentation: they decay exactly as fast as the system they describe changes.

The corollary is about how to spend: budgets, hiring, and tooling that buy a state (an audit, a certification, a big push) age immediately; budgets that buy a cadence (review time, scanner maintenance, drill calendars) keep producing. The process is the asset.

The law also reframes incident cost. In a state-buying organization, an incident is a failure of the purchase, and the response is blame. In a process organization, an incident is a loop finding, and the response is a permanent improvement. Same event, different systems, different second incident.

The observation generalizes to people as well: security knowledge held as tribal memory decays with every departure; security knowledge encoded in checklists, scanners, and drills compounds with every run.

### 15.2 Why it works

Everything security depends on changes without asking permission. Code ships daily, dependencies update weekly, people join and leave monthly, infrastructure drifts continuously, and attackers iterate on schedule. A static defense against a moving target loses on autopilot, which is why "we were secure" is always a statement about the past.

A cadence catches change while it is cheap. Review in the pull request, scanning in CI, and the quarterly threat-model refresh each intercept drift when it is still a diff. The same problem found after six months of drift is a project; found in review, it is a comment.

The process also institutionalizes learning. Postmortems feed checklists; incidents tune scanners; drills expose broken runbooks while they are cheap to fix. An organization without the loop repeats its incidents at full price; an organization with the loop amortizes them into improvements.

Cadence also protects the security work itself. A state-based program lives or dies with individual heroics, burnout, and turnover; a cadence distributes the work into the calendar where it survives staff changes, holidays, and the quarter where everything else went wrong.

### 15.3 How to apply

1. Give security a place in the calendar: gate runs at every handover (S1-S8), dependency bumps weekly, access reviews quarterly, threat models at design time and yearly.
2. Wire the gate into CI, not into good intentions: scanners, hostile-client tests, header checks, and secret detection run on every change.
3. Keep the evidence: gate results, scan diffs, review findings, and drill reports live in the repository so the process is auditable by anyone, including your future self.
4. Run the loop after incidents: every incident produces one checklist item, one scanner rule, or one drill - at least one, permanently.
5. Rehearse failure: credential-rotation drills, restore-from-backup drills, and "steal one factor" step-up drills turn plans into muscle memory.
6. Assign owners and dates to every accepted risk; unowned risk is law 13's surface in decision form.
7. Refresh the threat model when the architecture changes and on a slow cadence anyway; stale models filter new threats into invisibility.
8. Keep the process small enough to actually run (law 4): a checklist nobody finishes is a process that exists in name only.
9. Measure the process, not the paperwork: time-to-patch, findings closed per week, drill pass rates. Paperwork measures look busy; metrics show the loop working.
10. Onboard people into the process explicitly; the cadence is culture, and culture transfers only by doing it together.
11. Re-baseline the whole stack yearly - headers, dependencies, secrets, access, surface ledger - because drift accumulates under every individual review.
12. When the process itself fails (an incident the loop should have caught), fix the loop first, then the code.
13. Keep one page that states the current cadence - frequencies, owners, evidence locations - and update it when the loop changes; that page is the process's own inventory.
14. End every security initiative with the question "which recurring item does this become?"; an initiative without a recurring item is a purchase, not a process.

### 15.4 Good example

The cadence, with owners and evidence:

```yaml
# security-cadence.yml - reviewed like code, reported monthly
gates:
  on_every_handover: S1-S8 checklist, evidence in PR description
  on_every_commit:   secret scan, dependency scan, header check
weekly:
  - dependency bumps, staged rollout
  - triage new advisories against the surface ledger
quarterly:
  - access and permission review (owners, scopes, revocations)
  - threat model refresh for changed architecture
  - one drill: rotate a credential / restore a backup
yearly:
  - full re-baseline: headers, secrets, surface, access, training
after_every_incident:
  - one permanent improvement to checklist, scanner, or drill
# every line has a frequency, an owner, and an evidence path
# nothing here is a milestone; everything here repeats
```

The list is unremarkable, which is the point. The process fits in one screen, every line has a frequency and an owner, and the outputs accumulate as evidence instead of as memories.

### 15.5 Anti-example

Security as a purchase, then a memory:

```text
2022: annual penetration test - "passed", report filed
2023: SOC 2 evidence collected - control "patching: yes"
2024: new CTO asks when the threat model was updated: 2021
      gate? "we did security once, we're good"
# since then: 2 framework majors, 14 new endpoints, 3 staff
# changes, 0 reviews - the 2022 "pass" describes a system
# that no longer exists
2025: incident. root cause: a CVE patched industry-wide in 2022,
# present here because the loop never ran
```

Every artifact was real, and every artifact is stale. The organization bought states and never built a loop, so the work decayed silently and the certifications kept asserting a system that had already moved on.

### 15.6 Edge cases

- Compliance frameworks are cadences too when implemented honestly (continuous evidence); they become theater only when treated as annual paperwork.
- Small teams cannot run heavy process; a two-item cadence that runs beats a twelve-item one that does not (law 4 again).
- Big-bang hardening pushes are sometimes necessary (new system, new threat); the mistake is stopping when the push ends, not the push itself.
- Process can overfit to past incidents; the yearly re-baseline and the threat-model refresh are the loop's own anti-drift mechanisms.
- Team turnover is the sharpest decay: the process must live in the repository and the calendar, not in one person's habits.
- Tooling changes, staffing changes, and priorities all shake the cadence; the monthly report is what notices that the loop stopped.
- Vendors and auditors will offer "managed security state" products; buy the review, the scanning, and the fix capacity - not the certificate of a moment.

### 15.7 Common mistakes

- Treating the annual audit as the security program instead of as one measurement of it.
- Confusing certifications with security; the certificate asserts a snapshot, the attacker reads the current system.
- Running the loop only for the flagship product while mobile apps, internal tools, and CI quietly rot.
- Collecting security artifacts (reports, checklists, tickets) without a feedback loop that changes code or config.
- Letting the gate become a formality: boxes ticked without evidence, which is a state claim about a process that stopped.
- Failing to convert incidents into permanent improvements; the same finding should never pay full price twice.
- Assuming the process will be run by whoever notices; cadence needs owners, or it is a wish with a schedule.
- Building a process too heavy to run, then blaming the team for skipping it; the design of the process is a security decision.
- Declaring victory when the loop is designed rather than when it has survived its first bad quarter.

### 15.8 Related laws

- Law 1 (least privilege): grants drift; the review cadence keeps them scoped.
- Law 13 (attack surface grows monotonically): only scheduled removal pushes the ratchet back.
- Law 14 (the patching clock): the purest expression of decay - known risk grows daily until the cadence acts.
- Law 8 (psychological acceptability): a cadence that exhausts the team is rejected like any unusable control.
- Law 4 (economy of mechanism): the process itself must stay simple enough to survive busy quarters.
## 16. Where laws collide

The laws pull against each other on purpose. Most of them defend a different property - confidentiality, integrity, availability, usability, maintainability - and any two properties can trade. A collision is not a bug in the list; it is the shape of a real decision. What is forbidden is resolving a collision silently. This section names the common pairs, why they pull, and the resolution pattern this skill expects, so the trade is written down instead of improvised.

### 16.1 Psychological acceptability vs complete mediation

The pull: complete mediation wants a check on every access; acceptability wants the checks invisible. Push both naively and you get step-up prompts on every action, or - worse - a team that quietly caches decisions for days because the prompts hurt conversion.

Resolution: keep the mediation, redesign the cost. Sessions carry ambient authority; step-up fires only for the critical actions (law 7's list); denial is fast, specific, and rare. Measure prompt drop-off as security telemetry. The mediation never moves to the client; only the friction is tuned.

### 16.2 Economy of mechanism vs defense in depth

The pull: depth wants more layers; economy wants fewer mechanisms. Every incident response tends to add a layer, and every layer added makes the next audit harder, until the stack is unreviewable (law 4's museum).

Resolution: few layers that fail differently. Count layers by failure independence, not by count: a sanitizer, a CSP, and HttpOnly cookies are three; three WAF rules are one. Retire a layer when it no longer faces a plausible attack, and require every new layer to name what it is independent from.

### 16.3 Fail-safe defaults vs availability

The pull: deny-by-default breaks things when the authorization service is down, and some teams respond by fail-opening "temporarily" - which is how fail-open becomes the architecture.

Resolution: decide per path what a timeout means, before the outage. Health checks and public static assets can fail open, explicitly, with logging. Money, identity, and data export fail closed, always. The decision lives in code with a comment, not in a person's judgment at 3 a.m.

### 16.4 Open design vs "security by obscurity" demands

The pull: stakeholders sometimes ask to hide endpoint names, obfuscate the bundle, or keep the design undocumented "for security". Open design says the design must survive being public.

Resolution: distinguish friction from boundary. Obfuscation and nondescript names are fine as speed bumps for casual noise; they are never the control. The answer to the stakeholder is the disclosure test: "assume this is public next Tuesday - what breaks?" If the answer is "key rotation", the design passes. If the answer is "everything", the design needs work, not secrecy.

### 16.5 Separation of privilege vs psychological acceptability

The pull: every second condition adds friction, and the org will ask to remove them one by one until the critical door has one key again.

Resolution: ration friction to the critical list. Keep the list of intolerable actions short and explicit; protect exactly those with two conditions and nothing else. When someone wants to remove a factor, the question is "which intolerable action became single-factor?" - asked in writing, with the risk named.

### 16.6 Least privilege vs operational speed

The pull: scoped credentials are slower to set up, break pipelines, and get bypassed by whoever is on call at midnight. Broad grants are how deadlines get met.

Resolution: make the scoped path the fast path. Federated short-lived credentials, reusable workflow patterns, and pre-scoped role templates remove the setup cost that made people reach for wildcards. For genuine emergencies, break-glass with alarms and automatic expiry - speed with a receipt.

### 16.7 Attack surface vs product growth

The pull: every feature, integration, and customer request adds surface, and "just delete it later" never happens (law 13's ratchet).

Resolution: budget the ledger. Additions and removals are tracked in the same file; every addition names its owner and reason; sunsets have dates enforced by CI. Growth is not forbidden - unmanaged growth is. When a new integration is proposed, an old one is retired in the same quarter.

### 16.8 The patching clock vs economy of mechanism

The pull: pinning dependencies tightly is "simple" (fewer surprises), but pinned-forever is how the clock runs out (law 14). Meanwhile automated bumps feel like churn - the opposite of stability.

Resolution: pin to update, not to freeze. Lockfiles for reproducibility, scheduled bumps for currency, SLAs for the gap. Stability comes from tests and staged rollout, not from stagnation; a version you cannot upgrade safely is a deeper finding than any CVE.

### 16.9 The client is hostile vs psychological acceptability

The pull: hostile-client thinking can leak into the UX as distrust - CAPTCHAs everywhere, paste bans, hostile error copy - which users then route around (law 8).

Resolution: distrust the client on the transport, trust the human in the interface. The server validates and authorizes everything; the UI stays kind, allows paste, supports managers, and writes errors that help. The distrust never becomes visible friction except on actions that genuinely need it.

### 16.10 Security is a process vs economy of mechanism

The pull: every incident suggests a new recurring ritual, and the cadence grows until nobody runs it - the process becomes the museum.

Resolution: the cadence gets the same discipline as code. Every recurring item has an owner, a frequency, evidence, and a reason; items get retired when the threat retires. One in, one out. The process is audited for size on the same quarterly review as everything else.

### 16.11 Secrets are liabilities vs psychological acceptability

The pull: rotation, scope reviews, and credential hygiene are friction for users and operators - forced logouts, new vault tools, expiring tokens - and every bit of that friction invites the workaround (passwords in notes, shared accounts).

Resolution: move the liability off the human. Federated identity, passkeys, and short-lived machine tokens make the secure path invisible; rotation applies to machines first and people rarely. When human-facing rotation is unavoidable, it is scheduled, explained, and paired with working password managers - never a surprise lockout.

### 16.12 Privacy vs security (logging for detection)

The pull: defense wants rich logs; privacy wants minimal data. The collision is real: an audit log that stores full request bodies is both a detection asset and a liability with a retention policy.

Resolution: detect on metadata, not on payloads. Log actor, action, object, result, and correlation ID; redact or hash the content. Where content is genuinely needed (abuse investigation), it is segregated, access-controlled, and short-retained - and the privacy rule set (R-SEC-49 to R-SEC-54) governs it like any other collection. The detection signal survives because abuse almost always shows in metadata first: rates, patterns, and identity are visible without reading a single payload.

### 16.13 Fail-safe defaults vs economy of mechanism

The pull: explicit allow lists are verbose; a short deny list reads simpler. Teams drift to deny lists because they are fewer lines - which is law 4 being applied to the wrong artifact.

Resolution: count states, not lines. An allow list with ten entries has ten behaviors; a deny list has infinite ones you have not written. The economy applies to reasoning, and the allow list is what reasons cheaply. Verbose-but-closed beats terse-but-open, every time.

### 16.14 Separation of privilege vs psychological acceptability in recovery

The pull: recovery paths (lost device, lost second factor) are where strict separation hurts real people the most, and every organization relaxes recovery under pressure - which re-creates the single factor everywhere.

Resolution: design recovery as the critical action it is. Two conditions, a delay window, and a human review step - with the delay used as the detect-and-cancel buffer. Recovery gets the strictest separation precisely because it is the path used by the person least able to prove anything.

### 16.15 The resolution procedure

When two laws collide in a specific decision:

1. Name the properties in tension honestly (confidentiality, integrity, availability, usability, maintainability). Half of all collisions dissolve once the properties are stated; they were not actually in conflict.
2. Identify which law is non-negotiable for this asset. Money, identity, and irreversibility favor mediation, defaults, and separation. Content and conversion favor acceptability and economy. Say which side wins and why, in one sentence.
3. Look for the redesign that pays both: most genuine collisions have a third option (centralize the check, make the scoped path the fast path, fail open only the named safe path). Search for it before trading.
4. If the trade is real, write it down: the exception goes into the security report with the law being traded, the compensation applied, an owner, and a review date.
5. Revisit the trade on the cadence (law 15). An exception without a review date is a decision made once by people who will not be there when it matters.
6. Record the pair that collided in the security report; repeated collisions between the same two laws are a design smell worth escalating, not an incident to absorb.

### 16.16 Summary of collisions

| Pair | Default winner | One-line resolution |
|---|---|---|
| Acceptability vs mediation | mediation | keep the check, hide the cost |
| Economy vs depth | depth (independent) | few layers that fail differently |
| Defaults vs availability | context-dependent | per-path timeout decisions, written down |
| Open design vs obscurity | open design | disclosure test; secrecy in keys only |
| Separation vs acceptability | separation on critical list | ration friction to intolerable actions |
| Least privilege vs speed | least privilege | make the scoped path the fast path |
| Surface vs growth | managed growth | budget the ledger; sunset with dates |
| Patching vs economy | patching | pin to update, never to freeze |
| Hostile client vs UX | hostile client | distrust transport, respect the human |
| Process vs economy | process (small) | one in, one out on the cadence |
| Secrets vs usability | secrets | take liability off the human |
| Privacy vs detection | privacy-preserving detection | log metadata, segregate content |
| Surface vs patching | surface first | fewer components means fewer clocks (law 13) |
| Recovery vs separation | separation | recovery is a critical action; design it so |

Two closing notes. First, when the collision is between security and something that is not a law at all - conversion metrics, launch dates, vendor preferences - the laws win by default, and the burden of argument belongs to the exception. Second, when two laws genuinely cannot both hold, that is not a failure of the list; it is the moment the design decision becomes explicit, which is exactly where it should be.

### 16.17 A worked collision, end to end

Scenario: a checkout flow must add a step-up prompt before payment (law 7), but support reports conversion dropping and the product team asks to remove the prompt entirely (law 8).

Running the procedure: the properties are integrity of payment versus usability of checkout - a real pair, not a confusion. The non-negotiable side is mediation of a money action, so the prompt stays. The redesign search finds the third option: step-up only when risk signals accumulate (new device, changed amount, saved-card reuse), silent confirmation otherwise. The trade and its trigger conditions go into the security report with an owner and a quarterly review date. Conversion recovers because most users never see the prompt; the critical door keeps two factors because the risky users always do. That is the shape of a resolved collision: both laws still standing, the design changed so both could.
