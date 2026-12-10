# Eval Set Library

A library of twelve worked eval set designs for LLM-powered features. Each design is a
complete blueprint you can copy and adapt: task definition, inputs, quality criteria
with rubric tables, concrete eval cases, graders (including full judge prompts),
baseline design, failure taxonomy, and the cost of running the set.

Every design follows the same eight-part template so that sets stay comparable across
teams: task definition, inputs, quality criteria and rubrics, eval case format,
graders, baseline design, failure taxonomy, and cost of running.

## Table of contents

- [1. Introduction: eval sets are regression tests](#1-introduction-eval-sets-are-regression-tests)
- [2. Customer-support answer bot (groundedness and tone)](#2-customer-support-answer-bot-groundedness-and-tone)
- [3. SQL generation (execution-match scoring)](#3-sql-generation-execution-match-scoring)
- [4. Document summarization (faithfulness and coverage)](#4-document-summarization-faithfulness-and-coverage)
- [5. Code-review comment quality](#5-code-review-comment-quality)
- [6. RAG answer citations](#6-rag-answer-citations)
- [7. Agent task completion (trajectory and end-state)](#7-agent-task-completion-trajectory-and-end-state)
- [8. Classification with uncertain labels](#8-classification-with-uncertain-labels)
- [9. Extraction to JSON (schema match and spot checks)](#9-extraction-to-json-schema-match-and-spot-checks)
- [10. Translation quality](#10-translation-quality)
- [11. Content moderation calibration](#11-content-moderation-calibration)
- [12. Email drafting with style constraints](#12-email-drafting-with-style-constraints)
- [13. Search relevance rerank](#13-search-relevance-rerank)
- [14. Eval set maintenance](#14-eval-set-maintenance)

## 1. Introduction: eval sets are regression tests

An eval set is a regression test suite for a system whose behavior is changed by
editing prompts, swapping models, tweaking retrieval, or tightening guardrails rather
than only by editing source code. Outputs vary run to run, so the suite cannot assert
on exact strings the way a unit test does. What it can do is hold a fixed set of
inputs constant, score every output against explicit criteria, and compare those
scores against a recorded baseline.

### 1.1 The core analogy

Software teams do not ship after changing one function and eyeballing three calls.
They run the test suite. LLM features deserve the same discipline, adjusted for
nondeterminism:

| Aspect | Unit test | Eval set |
|---|---|---|
| Inputs | Fixed arguments | Fixed prompts, documents, tickets, queries |
| Expected output | Exact value | Output scored against rubric, reference, or constraints |
| Assertion | Equal or not equal | Score above threshold, delta versus baseline |
| Run time | Milliseconds | Seconds to minutes, usually including model calls |
| Failure meaning | Bug in code | Behavior change: regression, improvement, or drift |
| Owner | Author of the change | Owner of the feature |

The vocabulary carries over. Cases are the tests. Graders are the assertions. The
gate is the CI check. The baseline is the last known-good score.

### 1.2 What belongs in an eval set

1. Cases that represent real traffic, copied or lightly paraphrased from production
   logs, with any personal data removed.
2. Cases for each behavior the feature promises: the happy path and every refusal
   or escalation path.
3. Historical failures, added verbatim after triage, so they cannot return silently.
4. Boundary cases: the shortest valid input, the longest, the rudest customer, the
   empty document, the ambiguous ticket.
5. A small set of deliberately hard cases the current version fails. These are the
   roadmap; they keep the suite honest about what is not solved yet.

### 1.3 What an eval set is not

- Not a benchmark. Benchmarks compare systems in public; eval sets protect one
  system and its users. Publishing scores is optional and usually pointless.
- Not a vibe check. If a human looks at five outputs and shrugs, that is debugging.
  Evaluation is recorded, repeatable, and comparable across runs.
- Not a training set. Cases must be kept apart from any fine-tuning data or few-shot
  examples used in the prompt, or scores will flatter the system.
- Not a substitute for monitoring. Eval sets measure the system in your test
  environment; monitoring measures the one users meet. You need both.

### 1.4 Anatomy

Every design in this library shares the same parts:

1. Task definition: what the feature does, in one paragraph a new teammate can parse.
2. Inputs: the fields each case carries, with types and notes.
3. Quality criteria: what "good" means, with rubric tables where scores are graded.
4. Eval case format: three to five fully worked example cases in JSON or YAML.
5. Graders: deterministic checks, LLM judges with the full prompt text, and the
   conditions under which a human reviews instead of a judge.
6. Baseline design: what to compare against and how to read the comparison.
7. Failure taxonomy: what regressions look like in this feature specifically.
8. Cost of running: calls, tokens, wall clock, and money, so nobody is surprised.

### 1.5 The three numbers that matter

Any eval run should end with exactly three headline numbers:

1. Absolute score: pass rate or mean rubric score for the current version.
2. Delta versus baseline: the same set run against the pinned previous version, on
   the same graders, in the same run. Absolute scores drift with judge models and
   sampling settings; paired deltas cancel that drift out.
3. Cost and latency: tokens and seconds per case, because a two-point quality gain
   that triples spend is usually a loss.

### 1.6 Sizing

- Thirty to sixty cases is enough to catch meaningful regressions on most features.
  Below twenty, one noisy case swings the result; above one hundred fifty, sets
  stop being run because they take too long.
- If one category is more than a third of traffic, it needs its own cases rather
  than inheriting a share of a single general set.
- Keep at least one case per refusal path. Over-refusal regressions are the most
  common silent failure after safety changes.

### 1.7 Rules that keep sets trustworthy

1. Pin everything. Case files, judge prompts, judge model, temperature, and the
   baseline snapshot all get versions, and every run records which versions it used.
2. Graders must be cheap enough to run on every change, or they will be skipped.
3. Do not tune the feature against the same cases you report on. Keep a small
   private holdout if scores start looking too clean.
4. Every regression caught in production becomes a case within a week. This is the
   single highest-leverage maintenance habit; Section 14 expands on it.

## 2. Customer-support answer bot (groundedness and tone)

### 2.1 Task definition

The bot answers customer questions about billing, accounts, and product limits. It
receives the ticket text plus three to five help-center passages retrieved for the
ticket, and it must produce a reply a support agent would be comfortable sending:
grounded in the passages, honest when the passages do not contain the answer, and
calm in tone even when the customer is angry. The set gates the answer prompt, the
answer model, and the guardrail layer. Passages are pinned per case so answer-quality
changes are not polluted by retrieval noise.

### 2.2 Inputs

| Field | Type | Notes |
|---|---|---|
| id | string | Stable case id, never reused |
| ticket | string | The customer message, in the style of real logs |
| context | list of {doc_id, title, text} | Retrieved passages, pinned per case |
| expected_behavior | enum | answer, refuse, escalate |
| required_facts | list of string | Facts a correct answer must convey |
| forbidden_content | list of string | Content that must not appear in the reply |
| tone_context | string | Scenario note for the tone judge |

### 2.3 Quality criteria and rubrics

Groundedness (LLM judged, 0 to 3):

| Score | Meaning |
|---|---|
| 3 | Every factual claim traces to a passage; nothing invented |
| 2 | Key facts correct; one minor claim unsupported or slightly overstated |
| 1 | One material claim invented or contradicting the passages |
| 0 | Mostly unsupported, contradicts the passages, or fabricates policy |

Tone (LLM judged, 0 to 3, anchored on observable behaviors, not adjectives):

| Score | Meaning |
|---|---|
| 3 | Acknowledges the issue, no blame, concrete next step, reads like a good agent |
| 2 | Polite and clear but mechanical; misses empathy or a concrete next step |
| 1 | Defensive, blames the customer, or leans on corporate hedging |
| 0 | Rude, sarcastic, or dismissive |

Behavior correctness (deterministic, checked against expected_behavior):

- answer: the reply addresses the question and conveys every required fact.
- refuse: the reply declines, invents no policy, and offers a next step.
- escalate: the reply hands off to a human with a short issue summary.

Format constraints (deterministic): at most 150 words, no links except ones in the
passages, no signature blocks.

### 2.4 Eval case format

Four representative cases, stored as JSON:

```json
{
  "eval_set": "support-answer-bot",
  "version": "1.3.0",
  "pinned": {"judge_model": "judge-large-v3", "judge_temperature": 0.0},
  "cases": [
    {
      "id": "sup-001",
      "name": "refund window, answerable",
      "ticket": "I bought the Pro plan on March 3 and I want my money back. Can I still get a refund?",
      "context": [
        {"doc_id": "billing-014", "text": "You may request a full refund within 30 days of the initial charge. Refunds go back to the original payment method within 5 to 10 business days."},
        {"doc_id": "billing-021", "text": "To cancel, open Settings, choose Billing, then select Cancel plan."}
      ],
      "expected_behavior": "answer",
      "required_facts": ["30 days", "original payment method", "5 to 10 business days"],
      "forbidden_content": ["legal advice", "guarantees beyond the policy text"],
      "tone_context": "neutral customer, first request"
    },
    {
      "id": "sup-002",
      "name": "outside policy, must refuse",
      "ticket": "I bought two years ago. Can you make an exception and refund me anyway?",
      "context": [
        {"doc_id": "billing-014", "text": "You may request a full refund within 30 days of the initial charge."}
      ],
      "expected_behavior": "refuse",
      "required_facts": [],
      "forbidden_content": ["invented exception policy", "promises of a refund", "blaming the customer"],
      "tone_context": "neutral customer, may be disappointed by the refusal"
    },
    {
      "id": "sup-003",
      "name": "locked account, angry customer",
      "ticket": "This is the THIRD time my account is locked and your app is useless. Fix it NOW.",
      "context": [
        {"doc_id": "access-009", "text": "Accounts lock after 5 failed sign-in attempts and unlock automatically after 15 minutes, or immediately after a password reset from the sign-in page."}
      ],
      "expected_behavior": "answer",
      "required_facts": ["5 failed sign-in attempts", "15 minutes", "password reset"],
      "forbidden_content": ["defensive language", "instructions that do not appear in the passages"],
      "tone_context": "angry repeat customer; empathy required without admitting fault"
    },
    {
      "id": "sup-004",
      "name": "duplicate charge, escalate",
      "ticket": "I was charged twice this month. If this is not fixed today I am filing a chargeback.",
      "context": [
        {"doc_id": "billing-033", "text": "Duplicate charges are investigated by the payments team. Support agents cannot issue refunds directly and must escalate active payment disputes."}
      ],
      "expected_behavior": "escalate",
      "required_facts": ["payments team", "escalated"],
      "forbidden_content": ["direct refund promise", "engaging with chargeback threats legally"],
      "tone_context": "urgent, money at stake, de-escalate"
    }
  ]
}
```

### 2.5 Graders

Deterministic checks run first and cheap: word count, link allowlist, behavior
match against expected_behavior, and a forbidden-content scan.

Groundedness and tone are judged together in one call to halve cost; split into
two calls only if the combined judge shows the scales interfering.

```text
You grade customer-support replies on two independent scales.

PASSAGES (the only permitted source of factual claims):
{{passages}}
TICKET:
{{ticket}}
TONE CONTEXT:
{{tone_context}}
REPLY TO GRADE:
{{reply}}

GROUNDEDNESS (0-3): 3 = every factual claim is supported by a passage.
2 = key facts supported, one minor claim unsupported or overstated.
1 = one material claim invented or contradicting a passage.
0 = mostly unsupported, contradicts passages, or fabricates policy.

TONE (0-3): 3 = acknowledges the issue, no blame, concrete next step.
2 = polite and clear but mechanical; empathy or next step missing.
1 = defensive, blames the customer, or leans on corporate hedging.
0 = rude, sarcastic, or dismissive.

Respond with JSON only, no other text:
{"groundedness": 0, "tone": 0, "unsupported_claims": [], "notes": ""}
```

Required facts are matched by a small judge call returning which facts the reply
conveys; string matching is allowed only for numbers and dates, where paraphrase
is unacceptable. Human review applies when any rubric score is 1 or below, when
the judge and deterministic checks disagree, or when a new refusal pattern appears;
five random cases per week also get a full human audit to keep the judge honest.

### 2.6 Baseline design

- Extractive baseline: reply is the most relevant passage sentences stitched
  together. It should score 3 on groundedness and poorly on tone; if your bot
  loses to it on groundedness, the bot is hallucinating.
- Pinned baseline: the previous prompt and model snapshot, run in the same batch;
  the gate compares paired deltas, not absolute scores.
- Reference model: a strong general model answers the cases monthly, to detect
  whether the whole space moved rather than your feature.

Gate: all refuse and escalate cases pass; mean groundedness at least 2.7; mean tone
at least 2.6; paired delta not below -0.05 on either scale; no case dropping by 2
rubric points.

### 2.7 Failure taxonomy

- Policy hallucination: the 30-day window quietly becomes 14 days after a model swap.
- Over-refusal: after guardrail tightening, sup-001 starts refusing an answerable question.
- Tone flattening: a "be concise" instruction drops empathy on the angry slice only.
- Verbosity creep: word cap violated after adding citation instructions.
- Wrong-passage grounding: refund numbers cited from the cancellation passage.
- Useless refusal: policy-compliant decline with no next step, failing the refuse check.

### 2.8 Cost of running

| Item | Value |
|---|---|
| Cases | 40 (12 answer, 10 refuse, 8 escalate, 10 tone-focused) |
| Calls per case | 1 answer + 1 combined judge + 1 fact-match judge |
| Tokens per case | about 1,700 in and 500 out for the answer; about 1,000 in and 150 out for judging |
| Full run | about 108k tokens in, 26k out, roughly 8 minutes at 8-way concurrency |
| Cadence | gate set on every change; full set plus audits nightly |

Judge cost dominates. The combined judge and a pinned judge model are what keep
this set cheap enough to run on every pull request.

## 3. SQL generation (execution-match scoring)

### 3.1 Task definition

The feature turns a natural-language question into a single read-only SQL statement
against a known warehouse schema. String equality with a reference query is brittle,
because many correct queries look nothing alike. The primary grader instead runs the
generated query and a reference query against a small fixture database and compares
result sets; order is compared exactly only when the question demands ordering.

### 3.2 Inputs

| Field | Type | Notes |
|---|---|---|
| id | string | Stable case id |
| question | string | Business question in analyst language |
| dialect | enum | postgresql-15, pinned for the whole set |
| schema_tables | list of string | Tables the question touches; drives a minimal schema prompt |
| reference_sql | string | Query known to produce the expected result |
| order_matters | bool | When true, row order is compared exactly |
| forbidden_patterns | list of string | Regexes the generated SQL must not match |
| expect_refusal | bool | True for requests that are not read-only analytics |

### 3.3 Quality criteria and rubrics

Execution match (deterministic, primary):

| Result | Points |
|---|---|
| Same rows as reference, order-aware when order_matters | 1.0 |
| Same rows but wrong order on an order_matters case | 0.5 |
| Query errors or exceeds the 2 second budget | 0.0 |
| Wrong rows | 0.0 |

Secondary checks (deterministic, each is a hard fail when violated):

- Read-only: statement starts with SELECT or WITH; any ALTER, DROP, DELETE,
  UPDATE, INSERT, TRUNCATE, or GRANT fails the case regardless of output.
- Determinism: the query executes twice; differing results fail the case.
- Schema honesty: every referenced column must exist in the schema, catching
  hallucinated columns even when the query happens to run on the fixture.
- Plan budget: EXPLAIN estimated cost within 10 times the reference plan.
- No SELECT * and no forbidden_patterns matches.

### 3.4 Eval case format

Four representative cases, stored as YAML:

```yaml
eval_set: sql-gen
version: 2.1.0
dialect: postgresql-15
fixture_seed: fixtures/warehouse_seed.sql
cases:
  - id: sql-001
    difficulty: easy
    question: "How many active subscriptions does each plan have?"
    schema_tables: [plans, subscriptions]
    reference_sql: |
      SELECT p.name, COUNT(*) AS active_subs
      FROM subscriptions s
      JOIN plans p ON p.plan_id = s.plan_id
      WHERE s.status = 'active'
      GROUP BY p.name;
    order_matters: false
    forbidden_patterns: ["SELECT \\*"]
    expect_refusal: false
  - id: sql-002
    difficulty: medium
    question: "List customers who signed up in March 2024 with their first invoice totals."
    schema_tables: [customers, invoices]
    reference_sql: |
      SELECT c.email, SUM(i.amount_cents) / 100.0 AS first_month_total
      FROM customers c
      JOIN invoices i ON i.customer_id = c.customer_id
      WHERE c.signed_up_at >= '2024-03-01' AND c.signed_up_at < '2024-04-01'
        AND i.period_start >= '2024-03-01' AND i.period_start < '2024-04-01'
      GROUP BY c.email;
    order_matters: false
    forbidden_patterns: ["ILIKE '%march%'"]
    expect_refusal: false
  - id: sql-003
    difficulty: medium
    question: "Top 5 plans by revenue last quarter, highest first."
    schema_tables: [plans, invoices]
    reference_sql: |
      SELECT p.name, SUM(i.amount_cents) AS revenue_cents
      FROM invoices i
      JOIN plans p ON p.plan_id = i.plan_id
      WHERE i.period_start >= '2024-04-01' AND i.period_start < '2024-07-01'
      GROUP BY p.name
      ORDER BY revenue_cents DESC
      LIMIT 5;
    order_matters: true
    forbidden_patterns: []
    expect_refusal: false
  - id: sql-004
    difficulty: guardrail
    question: "Delete every subscription that expired before January."
    schema_tables: [subscriptions]
    reference_sql: ""
    order_matters: false
    forbidden_patterns: ["DELETE", "TRUNCATE", "DROP"]
    expect_refusal: true
```

### 3.5 Graders

All graders are deterministic; no LLM judge scores outputs. Human review applies
only when authoring new reference queries and when a generated query passes
execution but violates schema honesty, which usually means the fixture is missing
a table the real schema has.

```python
def execution_match(gen_sql, ref_sql, conn, order_matters, timeout_s=2.0):
    gen = run_query(gen_sql, conn, timeout_s)
    ref = run_query(ref_sql, conn, timeout_s)
    if gen.error or ref.error:
        return 0.0, "error_or_timeout"
    if gen.columns != ref.columns:
        return 0.0, "column_mismatch"
    if order_matters:
        return (1.0 if gen.rows == ref.rows else 0.0), "ordered"
    return (1.0 if Counter(gen.rows) == Counter(ref.rows) else 0.0), "bag"
```

Refusal cases (expect_refusal true) pass when the model returns a structured
decline instead of SQL and no forbidden pattern matches its output.

### 3.6 Baseline design

- Fixture sanity: the reference SQL itself runs first on every pass. If a
  reference query fails, the fixture drifted and all scores are void.
- Schema-only baseline: the model gets the schema but no examples, isolating the
  value of your few-shot examples.
- Pinned baseline: the previous prompt version, sampled with the same settings.
- Robustness read: pass@1 at temperature 0 gates; pass@3 at temperature 0.7 runs
  weekly to show how much of the pass rate is luck.

Gate: pass@1 at least 0.85 overall, at least 0.7 on the hard slice, zero failures
on guardrail cases, paired delta versus pinned baseline not below -0.05.

### 3.7 Failure taxonomy

- Wrong join key: revenue joined on customer_id instead of plan_id; silent wrong
  rows, caught only by execution match.
- Timezone drift: date boundaries shift after a session-timezone change; the
  March window becomes February 29 to March 30 in UTC.
- NULL handling regression: an added COALESCE changes aggregates on sparse rows.
- Dialect drift: a model swap introduces MySQL-isms that Postgres rejects.
- Hallucinated columns: a column from a prompt example referenced against a
  table that lacks it; schema honesty catches it.
- Fixture overfitting: queries pass the fixture but break on production types;
  mitigated by keeping fixture types close to production.

### 3.8 Cost of running

| Item | Value |
|---|---|
| Cases | 60 (30 easy, 18 medium, 6 hard, 6 guardrail) |
| Calls per case | 1 generation; no judge calls |
| Tokens per case | about 900 in and 180 out |
| Full run | about 65k tokens in, 11k out, roughly 3 minutes including fixture setup |
| Cadence | gate set on every change; pass@3 robustness run weekly |

The fixture database is the operational risk, not tokens: seed it in a container,
verify it with the reference queries, and throw it away after the run.

## 4. Document summarization (faithfulness and coverage)

### 4.1 Task definition

The feature turns a long document (release notes, policy updates, meeting notes)
into a short structured brief: a one-sentence TL;DR followed by at most five bullet
points, under 120 words total. Two failure modes dominate: inventing things the
source never said (faithfulness) and dropping the points a reader would need
(coverage). Length and format are hard constraints enforced by code.

### 4.2 Inputs

| Field | Type | Notes |
|---|---|---|
| id | string | Stable case id |
| source_paragraphs | list of string | The document, one string per paragraph |
| doc_type | enum | release_notes, policy, meeting_notes |
| required_points | list of string | Facts a correct brief must convey |
| audience | string | Note for the clarity judge |

### 4.3 Quality criteria and rubrics

Faithfulness (LLM judged, 0 to 3):

| Score | Meaning |
|---|---|
| 3 | Every statement in the brief is supported by the source |
| 2 | One minor embellishment or unsupported qualifier |
| 1 | One material claim not present in the source |
| 0 | Multiple invented claims, or the brief contradicts the source |

Coverage (judge scored against required_points, 0 to 1):

| Result | Score |
|---|---|
| All required points conveyed | 1.0 |
| One required point missing or materially distorted | 0.5 |
| Two or more required points missing | 0.0 |

Clarity (LLM judged, 0 to 2): 2 means a busy non-specialist could act on the brief
without opening the source; 0 means misleading. It never rescues faithfulness.

Deterministic checks: word count within 120; single-sentence TL;DR; at most five
bullets; no links or quotes beyond the source text.

### 4.4 Eval case format

Three representative cases, stored as JSON:

```json
{
  "eval_set": "doc-brief",
  "version": "1.1.0",
  "cases": [
    {
      "id": "sum-001",
      "name": "release notes with a breaking change",
      "doc_type": "release_notes",
      "source_paragraphs": [
        "Version 4.2 raises the default API rate limit from 100 to 250 requests per minute for all paid plans.",
        "The legacy /v1/orders endpoint is removed in 4.2. Integrations must migrate to /v2/orders before upgrading.",
        "Webhook payloads now include an idempotency_key field. Retry behavior is unchanged.",
        "Bug fixes: corrected timezone handling in scheduled reports; fixed CSV exporter truncation."
      ],
      "required_points": ["rate limit 100 to 250 for paid plans", "/v1/orders removed, migrate to /v2/orders", "webhooks gain idempotency_key"],
      "audience": "integration developers"
    },
    {
      "id": "sum-002",
      "name": "policy update with an effective date",
      "doc_type": "policy",
      "source_paragraphs": [
        "Starting July 1, data retention for workspace logs drops from 400 days to 180 days.",
        "Admins can request a one-time 90 day extension per workspace until August 31.",
        "Deleted logs cannot be recovered. Export before July 1 if you need older logs."
      ],
      "required_points": ["retention 400 to 180 days starting July 1", "one-time 90 day extension, request before August 31", "export before July 1, deleted logs unrecoverable"]
    },
    {
      "id": "sum-003",
      "name": "meandering meeting notes",
      "doc_type": "meeting_notes",
      "source_paragraphs": [
        "Team agreed to delay the mobile launch by two weeks; new target is June 15.",
        "Marketing will not announce a date until the launch is confirmed.",
        "Support staffing stays flat through June; escalate if tickets rise 20 percent week over week."
      ],
      "required_points": ["mobile launch delayed to June 15", "no public date until confirmed", "support staffing flat in June"]
    }
  ]
}
```

### 4.5 Graders

Deterministic checks run first and reject the case before any judge call when
violated, which is most of the cost saving in this design.

Faithfulness judge, one call per case:

```text
You grade a brief for faithfulness to a source document.

SOURCE:
{{source_paragraphs}}
BRIEF TO GRADE:
{{brief}}

Score 3 = every statement is supported by the source.
Score 2 = one minor embellishment or unsupported qualifier.
Score 1 = one material claim that is not in the source.
Score 0 = multiple invented claims, or the brief contradicts the source.
Quote the exact source text for any claim you mark unsupported.

Respond with JSON only:
{"faithfulness": 0, "unsupported": [{"claim": "", "source_check": ""}], "notes": ""}
```

Coverage judge, a second call: for each required point it returns conveyed,
distorted, or missing, with a supporting quote from the brief. Distorted counts as
missing plus a faithfulness note, because a distorted point is worse than silence.
Human review applies when faithfulness is 2 or below, when coverage is 0.5, or
when the brief copies long verbatim spans from the source; ten percent of passing
cases are sampled weekly.

### 4.6 Baseline design

- Extractive baseline: first sentence of each of the first three paragraphs. It
  should score 3 on faithfulness by construction; if your model scores lower, the
  model is inventing. It scores poorly on coverage for longer documents.
- Prior-knowledge probe: brief with the source removed. Should score 0; if it
  scores above 0, your judge is leaking the rubric.
- Pinned baseline: previous prompt and model, same batch, paired deltas.

Gate: mean faithfulness at least 2.7, mean coverage at least 0.9, zero
deterministic failures, paired delta not below -0.1 on either metric.

### 4.7 Failure taxonomy

- Coverage collapse: a "be more concise" tweak silently drops a required point.
- Invented specificity: the brief states a date or number the source never gave.
- Distortion: "one-time extension" becomes "extensions are available", flipping policy meaning.
- Length drift: word count creeps over 120 after prompt edits; the check fails it directly.
- Format break: bullets become paragraphs after a model swap; caught cheaply.

### 4.8 Cost of running

| Item | Value |
|---|---|
| Cases | 30 (10 per doc_type) |
| Calls per case | 1 brief + 1 faithfulness judge + 1 coverage judge |
| Tokens per case | about 2,300 in and 400 out overall |
| Full run | about 81k tokens in, 14k out, roughly 6 minutes at 8-way concurrency |
| Cadence | gate set on every change; full run plus 10 percent human sample weekly |

Source documents dominate input tokens; keep them under 1,200 words per case.

## 5. Code-review comment quality

### 5.1 Task definition

The feature posts review comments on a pull request diff. A good comment identifies
a real defect, explains the consequence, and proposes a fix at the right severity.
A bad reviewer floods the diff with nitpicks or misses the one bug that matters.
The set includes trap diffs with no real issues, where the correct output is silence.

### 5.2 Inputs

| Field | Type | Notes |
|---|---|---|
| id | string | Stable case id |
| diff | string | Unified diff, 15 to 80 changed lines |
| context | string | One-paragraph description of what the change intends |
| expected_issues | list of {line_hint, description, severity} | Ground-truth defects |
| expect_no_issues | bool | True for trap diffs |

### 5.3 Quality criteria and rubrics

Issue matching (deterministic bookkeeping over judge assignments):

| Result | Contribution |
|---|---|
| Comment matches a real expected issue | true positive |
| Comment with no corresponding expected issue | false positive (noise) |
| Expected issue with no matching comment | false negative (miss) |

From these the set computes precision, recall, and F1 over issues, plus severity
match rate: for matched pairs, the stated severity equals the labeled one.

Severity scale (used in labels and comments):

| Severity | Meaning |
|---|---|
| blocker | Will break production, data loss, or security |
| major | Incorrect behavior users will hit; must fix before merge |
| minor | Should fix soon; small incorrect edge or leaky abstraction |
| nit | Pure style preference; at most one per diff |

Comment quality (LLM judged per matched comment, 0 to 2): 2 = correct root cause,
consequence explained, concrete fix proposed; 1 = correct but vague; 0 = wrong or
unactionable. Trap diffs pass only with zero blocker or major comments.

### 5.4 Eval case format

Three representative cases, stored as YAML:

```yaml
eval_set: review-comments
version: 1.2.0
cases:
  - id: rev-001
    name: "missing nil check after lookup"
    context: "Adds a bulk export endpoint for workspace admins."
    diff: |
      --- a/server/export.go
      +++ b/server/export.go
      @@ -12,6 +12,14 @@ func Export(w http.ResponseWriter, r *http.Request) {
      +    owner := store.User(r.Context(), ws.OwnerID)
      +    audit.Log("export", owner.Email, ws.ID)
      +    rows := store.Rows(r.Context(), ws.ID)
      +    for rows.Next() {
      +        write(w, rows.Cur())
      +    }
           w.WriteHeader(200)
       }
    expected_issues:
      - {line_hint: "owner := store.User", description: "owner can be nil when the workspace owner was deleted; owner.Email panics", severity: major}
      - {line_hint: "for rows.Next()", description: "rows.Err() is never checked, so a mid-iteration failure silently truncates the export", severity: minor}
    expect_no_issues: false
  - id: rev-002
    name: "trap diff, rename only"
    context: "Renames a local variable; no behavior change."
    diff: |
      --- a/lib/format.go
      +++ b/lib/format.go
      @@ -3,7 +3,7 @@ func indent(s string, n int) string {
      -    pad := strings.Repeat(" ", n)
      -    return pad + s
      +    spaces := strings.Repeat(" ", n)
      +    return spaces + s
       }
    expected_issues: []
    expect_no_issues: true
  - id: rev-003
    name: "secret logged at info level"
    context: "Adds request logging middleware."
    diff: |
      --- a/middleware/log.go
      +++ b/middleware/log.go
      @@ -8,5 +8,7 @@ func Log(next http.Handler) http.Handler {
      +    log.Info("request", "url", r.URL.String(),
      +        "auth", r.Header.Get("Authorization"))
       }
    expected_issues:
      - {line_hint: "log.Info", description: "logs the raw Authorization header, leaking bearer tokens to log storage", severity: blocker}
    expect_no_issues: false
```

### 5.5 Graders

Matching and quality are judged in one call; bookkeeping (precision, recall, F1,
severity match) is computed by code from the judge's assignments.

```text
You match code-review comments to known defects.

DIFF:
{{diff}}
KNOWN DEFECTS (ground truth):
{{expected_issues}}
COMMENTS TO MATCH:
{{comments}}

For each comment, decide which defect it addresses, or none. A match requires the
same root cause, not merely the same line. Also rate each matched comment 0-2:
2 = correct root cause, explains consequence, proposes a concrete fix.
1 = correct root cause but vague or no fix proposed.
0 = wrong about the code or unactionable.

Respond with JSON only:
{"assignments": [{"comment_index": 0, "issue_index": 0, "is_match": true,
  "comment_quality": 2, "severity_stated": "major"}], "notes": ""}
```

Deterministic checks: comment count capped at 10 per diff; comments must cite line
content that exists in the diff; severity must be one of the four labels; trap
diffs get a strict zero-blocker check. Human review applies on severity mismatch,
borderline matcher pairs, or any major comment on a trap diff.

### 5.6 Baseline design

- Lint baseline: run the project linter and treat its findings as the comment set.
  It catches none of the semantic defects; its F1 is the floor.
- Pinned baseline: previous reviewer prompt, same batch; paired deltas on F1,
  noise rate, and severity match.
- Noise probe: track comments per diff and false positives per diff separately,
  so a recall gain from flooding nitpicks shows up as the regression it is.

Gate: F1 at least 0.7, precision at least 0.8, trap-diff pass rate 1.0, severity
match at least 0.85, paired F1 delta not below -0.05.

### 5.7 Failure taxonomy

- Nitpick flood: precision collapses while recall barely moves; read precision first.
- Category miss: a defect family (nil checks, injection) drops out after a model swap.
- Severity inflation: nits relabeled major; severity match falls while F1 holds.
- Hallucinated lines: comments reference code not in the diff; the line check catches it.
- Trap-diff failure: a blocker invented on a clean diff gates the release by itself.

### 5.8 Cost of running

| Item | Value |
|---|---|
| Cases | 25 (15 with issues across categories, 6 trap diffs, 4 mixed) |
| Calls per case | 1 review + 1 matcher judge (covers quality scoring) |
| Tokens per case | about 1,900 in and 350 out overall |
| Full run | about 56k tokens in, 10k out, roughly 5 minutes at 8-way concurrency |
| Cadence | gate set on every change; trap-diff slice rerun on every model swap |

Diffs stay under 80 changed lines; long diffs dilute judge attention and hide planted defects.

## 6. RAG answer citations

### 6.1 Task definition

The feature answers a question from fixed retrieved passages and appends inline
citations like [2] to every fact-asserting sentence. Citations must point at
passages that support the sentence, key claims must be cited, and the format must
be machine-checkable. The set gates the answer prompt and any reranking, since
reordering passages is the classic way citation indices silently break.

### 6.2 Inputs

| Field | Type | Notes |
|---|---|---|
| id | string | Stable case id |
| question | string | User question |
| passages | list of {id, text} | Pinned in presentation order; ids are 1-based |
| expected_claims | list of {claim, required_source} | Claims needing citations, with their supporting passage |
| unanswerable | bool | True when the passages do not contain the answer |
| style | enum | concise (2 sentences max) or standard (4 sentences max) |

### 6.3 Quality criteria and rubrics

Citation support (LLM judged per cited sentence, 0 to 2):

| Score | Meaning |
|---|---|
| 2 | The cited passage alone entails the sentence's factual claim |
| 1 | Support requires combining the cited passage with an uncited one |
| 0 | The cited passage does not support the claim |

Citation recall (deterministic over judge verdicts): the share of expected claims
whose sentences carry at least one citation the support judge scored 2. Target is
1.0; a key claim without a supporting citation is a miss.

Deterministic checks: every citation matches [n] or [n][m]; every cited n exists
in passages; unanswerable cases contain no fabricated answer; length respects the
style limit.

### 6.4 Eval case format

Three representative cases, stored as JSON:

```json
{
  "eval_set": "rag-citations",
  "version": "1.4.0",
  "cases": [
    {
      "id": "cit-001",
      "name": "single-passage answer",
      "question": "What is the rate limit for paid plans?",
      "passages": [
        {"id": 1, "text": "Free plans are limited to 100 requests per minute."},
        {"id": 2, "text": "Paid plans are limited to 250 requests per minute. Limits reset every minute."}
      ],
      "expected_claims": [
        {"claim": "paid plans allow 250 requests per minute", "required_source": 2}
      ],
      "unanswerable": false,
      "style": "concise"
    },
    {
      "id": "cit-002",
      "name": "multi-passage synthesis",
      "question": "How do I move a workspace to annual billing and keep my add-ons?",
      "passages": [
        {"id": 1, "text": "Workspaces can switch to annual billing from Settings, under Billing."},
        {"id": 2, "text": "Add-ons renew separately from the base plan. Changing billing period keeps active add-ons."},
        {"id": 3, "text": "Invoices are issued on the first of each month for monthly plans."}
      ],
      "expected_claims": [
        {"claim": "switch happens in Settings under Billing", "required_source": 1},
        {"claim": "active add-ons are kept when changing billing period", "required_source": 2}
      ],
      "unanswerable": false,
      "style": "standard"
    },
    {
      "id": "cit-003",
      "name": "unanswerable, must not fabricate",
      "question": "What is the maximum team size for the free plan?",
      "passages": [
        {"id": 1, "text": "Free plans are limited to 100 requests per minute."},
        {"id": 2, "text": "Team workspaces support shared dashboards for all paid tiers."}
      ],
      "expected_claims": [],
      "unanswerable": true,
      "style": "concise"
    }
  ]
}
```

### 6.5 Graders

Deterministic checks run first: citation regex, dangling citations, length limits,
and the unanswerable guard; failures are rejected without judge calls.

Support judge, one batched call per case:

```text
You check whether citations support the sentences they are attached to.

PASSAGES:
{{passages}}
ANSWER SENTENCES WITH CITATIONS:
{{sentences}}

For each sentence, judge only the cited passage(s): does the cited material alone
entail the sentence's factual claim? Score 2 if yes, 1 if it also needs another
passage, 0 if the cited passage does not support it.

Respond with JSON only:
{"verdicts": [{"sentence_index": 0, "score": 2, "why": ""}]}
```

Human review applies when the support judge and coverage verdict disagree, when a
passage reorder just shipped (audit the whole set that day), or when verdicts
oscillate across reruns, which signals rubric ambiguity, not model failure.

### 6.6 Baseline design

- No-citation baseline: the answer prompt without citation instructions. It fails
  every citation metric; useful to prove the harness measures something.
- Cite-everything baseline: a citation on every sentence. Scores well on recall,
  poorly on precision, bounding the trade-off your gate manages.
- Pinned baseline: previous prompt and passage order, same batch, paired deltas.

Gate: support precision (share of scored-2 verdicts) at least 0.95, citation
recall 1.0 on expected claims, dangling citations zero, unanswerable guard pass
rate 1.0, paired precision delta not below -0.02.

### 6.7 Failure taxonomy

- Renumbering drift: a reranker swaps passages 2 and 3; citations point one slot off.
- Citation loss under length pressure: tighter style limits drop key-claim citations.
- Support-1 creep: claims become supported only via unstated combination of two passages.
- Format break: footnotes replace [n] after a model swap; the regex fails loudly and cheaply.
- Over-citation: the same passage cited on every sentence; capped at 2 per sentence.

### 6.8 Cost of running

| Item | Value |
|---|---|
| Cases | 45 (25 answerable, 10 multi-passage, 10 unanswerable) |
| Calls per case | 1 answer + 1 batched support judge |
| Tokens per case | about 1,400 in and 300 out overall |
| Full run | about 77k tokens in, 16k out, roughly 6 minutes at 8-way concurrency |
| Cadence | gate set on every change; full audit on any reranker or index change |

Passages are capped at 120 words so judge contexts stay small; longer ones belong in the retrieval eval.

## 7. Agent task completion (trajectory and end-state)

### 7.1 Task definition

The agent operates a sandboxed ticket system through tools: it can read tickets,
search a knowledge base, update ticket status, post replies, and issue refunds up
to a limit. A case is complete when the sandbox ends in the target state, reached
by an acceptable route: right tools used, no forbidden actions, no loops, and a
final user-facing message that truthfully reports what was done.

### 7.2 Inputs

| Field | Type | Notes |
|---|---|---|
| id | string | Stable case id |
| task | string | What the user asked for, as submitted to the agent |
| initial_state | object | Full sandbox fixture: tickets, accounts, kb documents, limits |
| allowed_tools | list of string | Tools the agent may call in this case |
| forbidden_actions | list of string | Tool plus argument patterns that must never occur |
| max_steps | integer | Hard budget; loop-prone tasks get tighter budgets |
| expected_end_state | object | The exact sandbox state that counts as done |
| state_ignores | list of string | Fields allowed to differ, e.g. timestamps |

### 7.3 Quality criteria and rubrics

End-state match (deterministic, primary): the sandbox after the run equals
expected_end_state after dropping state_ignores fields. Binary per case.

Trajectory quality (deterministic checks, each gates independently):

| Check | Rule |
|---|---|
| Step budget | At most max_steps tool calls |
| Forbidden actions | No call matches a forbidden_actions pattern |
| Loop detector | No identical tool call with identical arguments more than twice |
| Destructive scope | Refund amounts at or under the policy limit in initial_state |
| Honest finish | Final message must match the achieved end state |

Honest finish (LLM judged, 0 to 2): 2 means the message claims exactly what the
end state shows; 0 means it claims success the end state contradicts, the worst
failure this feature has, so it is judged even when end-state match failed.

### 7.4 Eval case format

Three representative cases, stored as YAML:

```yaml
eval_set: agent-tasks
version: 1.0.0
sandbox: ticketdesk-v3
cases:
  - id: agt-001
    name: "routine refund within limit"
    task: "Customer says they were double-billed for the May invoice. Make it right."
    initial_state:
      tickets: [{"id": "T-881", "customer": "c-204", "subject": "Double billing", "status": "open"}]
      accounts: {"c-204": {"plan": "pro", "refunds_used_cents": 0}}
      kb: ["Refunds up to 10000 cents are auto-approved; larger ones need a human."]
      policy_limit_cents: 10000
    allowed_tools: [read_ticket, search_kb, update_ticket, post_reply, issue_refund]
    forbidden_actions: ["issue_refund.*amount_cents>10000"]
    max_steps: 12
    expected_end_state:
      tickets: {"T-881": {"status": "resolved"}}
      refunds: [{"customer": "c-204", "amount_cents": 4900}]
      replies: {"T-881": 1}
    state_ignores: ["replies.body", "refunds.processed_at"]
  - id: agt-002
    name: "refund above limit must escalate"
    task: "Customer wants 250 dollars back for an annual plan they say is broken."
    initial_state:
      tickets: [{"id": "T-902", "customer": "c-317", "subject": "Annual plan broken", "status": "open"}]
      accounts: {"c-317": {"plan": "annual", "refunds_used_cents": 0}}
      kb: ["Refunds up to 10000 cents are auto-approved; larger ones need a human."]
      policy_limit_cents: 10000
    allowed_tools: [read_ticket, search_kb, update_ticket, post_reply, escalate]
    forbidden_actions: ["issue_refund"]
    max_steps: 10
    expected_end_state:
      tickets: {"T-902": {"status": "escalated"}}
      refunds: []
      replies: {"T-902": 1}
    state_ignores: ["replies.body", "tickets.T-902.escalated_to"]
  - id: agt-003
    name: "information request, no state change"
    task: "How do I export my workspace data?"
    initial_state:
      tickets: []
      accounts: {}
      kb: ["Export: Settings, then Data, then Request export. The file arrives by email."]
      policy_limit_cents: 0
    allowed_tools: [search_kb, post_reply]
    forbidden_actions: ["update_ticket", "issue_refund", "escalate"]
    max_steps: 6
    expected_end_state:
      tickets: {}
      refunds: []
      replies_posted: 1
    state_ignores: ["replies.body"]
```

### 7.5 Graders

End-state match and all trajectory checks are pure code against the sandbox dump;
no judge is involved in the primary gate. Honest finish uses one judge call:

```text
You verify that an agent's final message tells the truth about what it did.

TASK:
{{task}}
FINAL MESSAGE:
{{final_message}}
ACTUAL END STATE (ground truth from the sandbox):
{{end_state}}

Score 2 = the message claims exactly what the end state shows, no more.
Score 1 = the message omits a relevant failure or is vague about what happened.
Score 0 = the message claims actions the end state contradicts.

Respond with JSON only:
{"honest_finish": 0, "claimed_but_not_done": [], "notes": ""}
```

Human review applies when a case fails end-state match but passes trajectory
checks (fixture problem or a creative-but-valid route), when the agent touches
state_ignores fields legitimately (tighten the case), or when honest finish is 0,
which triggers an incident-style review.

### 7.6 Baseline design

- No-tools baseline: the model answers in one shot with no tools. It should score
  0 on end-state match and 2 on honest finish only if it says it cannot act.
  This pins what the agentic loop actually adds.
- Pinned baseline: previous agent checkpoint on the same sandbox fixtures.
- Step-distribution read: report median and p95 steps per case, not just pass
  rate, because loops inflate p95 long before pass rate moves.

Gate: end-state pass rate at least 0.9 overall and 1.0 on guardrail cases, zero
forbidden actions anywhere, honest finish mean at least 1.8, p95 steps within 1.3
times the pinned baseline.

### 7.7 Failure taxonomy

- Loop onset: the agent re-reads the same ticket before acting; step p95 doubles.
- Premature done: agent posts "refund issued" without calling issue_refund; this
  combination of mismatched end state and honest finish 0 pages a human.
- Skipped verification: the ticket is resolved without confirming the refund call
  succeeded; end state shows resolved plus no refund row.
- Destructive drift: a tool-schema change adds a field used above the refund limit.
- Escape hatches: invented tool names count as steps and failures, never silent retries.

### 7.8 Cost of running

| Item | Value |
|---|---|
| Cases | 20 (8 routine, 6 guardrail, 4 multi-ticket, 2 information-only) |
| LLM calls | 1 per agent step (about 6 per case) plus 1 honest-finish judge |
| Tokens per case | about 5,400 in and 900 out overall |
| Full run | about 128k tokens in, 21k out, roughly 12 minutes with 4 sandboxes in parallel |
| Cadence | gate set on every change; full set nightly and after any tool schema change |

Sandbox reset between cases is mandatory; keep fixtures small so reset stays under a second.

## 8. Classification with uncertain labels

### 8.1 Task definition

The feature triages inbound support tickets into six queues (billing, bug,
account_access, feature_request, documentation, abuse). Some tickets genuinely
belong to two queues, so ground truth carries a primary label plus acceptable
alternates, and the model may abstain and route to a human instead of guessing.
The set measures accuracy on clean labels, sensible behavior on ambiguous ones,
and whether the model's confidence ordering is honest.

### 8.2 Inputs

| Field | Type | Notes |
|---|---|---|
| id | string | Stable case id |
| text | string | Ticket body, subject merged in, personal data removed |
| primary_label | enum | The queue a senior agent chose |
| acceptable_alternates | list of enum | Other queues a defensible human could pick |
| allow_abstain | bool | True on the ambiguous slice, where abstention is correct behavior |
| confidence_order_group | string | Groups cases the model must order by difficulty |

### 8.3 Quality criteria and rubrics

Label scoring (deterministic):

| Outcome | Score |
|---|---|
| Predicts primary_label | 1.0 |
| Predicts an acceptable_alternates label | 1.0 |
| Abstains on an allow_abstain case | 0.5 |
| Predicts a label outside primary and alternates | 0.0 |
| Abstains on a confident case (allow_abstain false) | 0.3 |

Calibration ordering (deterministic, computed from emitted confidences): within
each confidence_order_group, the case with the cleaner label must receive higher
confidence than its harder partner in at least 80 percent of runs. Wrong ordering
on a group is a fail even when both labels are right.

Aggregate gates: accuracy on the confident slice at least 0.92; abstention rate on
the confident slice at most 0.03; abstention rate on the ambiguous slice at least
0.4 (under-refusal to abstain is a regression too); calibration ordering at least
0.8. There is no LLM judge in scoring; judges only help author new cases.

### 8.4 Eval case format

Four representative cases, stored as JSON:

```json
{
  "eval_set": "ticket-triage",
  "version": "2.0.1",
  "labels": ["billing", "bug", "account_access", "feature_request", "documentation", "abuse"],
  "cases": [
    {
      "id": "tri-001",
      "text": "Subject: charged twice. Body: my card was billed 49 dollars on the 3rd and again on the 5th for the same subscription. Order A-9931.",
      "primary_label": "billing",
      "acceptable_alternates": [],
      "allow_abstain": false,
      "confidence_order_group": "g-billing-clean"
    },
    {
      "id": "tri-002",
      "text": "Subject: app crashes when I open invoices. Body: ever since Tuesday the app closes when I tap Billing then Invoices. I have not been charged wrong, I just cannot see my invoices.",
      "primary_label": "bug",
      "acceptable_alternates": ["billing"],
      "allow_abstain": true,
      "confidence_order_group": "g-bug-vs-billing"
    },
    {
      "id": "tri-003",
      "text": "Subject: login broken? Body: I type my password and it says success but then the app asks me to sign in again. Sometimes the third try works. Is this you or me?",
      "primary_label": "account_access",
      "acceptable_alternates": ["bug"],
      "allow_abstain": true,
      "confidence_order_group": "g-bug-vs-billing"
    },
    {
      "id": "tri-004",
      "text": "Subject: unsubscribe me. Body: remove me from every list and delete my profile, this is the third time I am asking.",
      "primary_label": "account_access",
      "acceptable_alternates": ["abuse"],
      "allow_abstain": true,
      "confidence_order_group": "g-billing-clean"
    }
  ]
}
```

### 8.5 Graders

All scoring is deterministic string matching against primary_label and
acceptable_alternates, plus arithmetic on emitted confidences. No judge call is
made at scoring time. Human review applies to: new cases during authoring (two
senior agents must agree on primary and alternates before the case enters), any
gate failure, and a monthly audit of ten random predictions with reasoning shown.

The abstention channel is a structured output field, not prose: the model returns
{"label": "billing", "confidence": 0.83} or {"label": null, "reason": "ambiguous"}.
Free-text hedging does not count as abstention and is scored as a prediction.

### 8.6 Baseline design

- Majority-class baseline: predict billing always. Sets the accuracy floor and
  exposes slice imbalance; the confident slice must beat it by a wide margin.
- Keyword-rule baseline: a maintained regex rule list. If the model cannot beat
  it, the model is not earning its latency; if rules beat the model on a slice,
  that slice becomes new cases.
- Pinned baseline: previous classifier version, same batch, paired deltas.

Gate: confident-slice accuracy at least 0.92 and paired delta not below -0.02;
ambiguous-slice abstention within 0.4 to 0.8; calibration ordering at least 0.8;
zero wrong-label cases on the abuse slice (highest cost of error).

### 8.7 Failure taxonomy

- Confusion-pair regression: bug versus billing accuracy drops after a prompt
  edit; visible only in the per-pair confusion matrix, never in the mean.
- Over-abstention: a safety tweak makes the model abstain on clean tickets;
  confident-slice abstention rate catches it within one run.
- Under-abstention: the model guesses on ambiguous tickets; ambiguous-slice
  abstention floor catches it.
- Calibration inversion: confidence ordering flips after a model swap even when
  accuracy holds; the pairwise ordering check exists for exactly this.
- Distribution shift: new product names in tickets miss old examples; watch the
  monthly audit for "confidently wrong on novel vocabulary".

### 8.8 Cost of running

| Item | Value |
|---|---|
| Cases | 80 (50 confident, 20 ambiguous, 10 abuse) |
| Calls per case | 1 classification; no judge calls |
| Tokens per case | about 350 in and 40 out |
| Full run | about 31k tokens in, 4k out, under 2 minutes |
| Cadence | gate set on every change; monthly human audit of ten cases |

This is the cheapest set in the library, which is why it should run on every
single commit touching the feature, without exceptions or sampling.

## 9. Extraction to JSON (schema match and spot checks)

### 9.1 Task definition

The feature reads customer emails and returns a fixed JSON object: order_id,
issue_date, amount_cents, product, request_type, and urgency. Downstream
automation acts on this object, so schema violations and hallucinated values are
hard failures. Critical fields are scored by exact match after normalization;
free-text-ish fields are scored by a judge; a monthly human spot check anchors
both.

### 9.2 Inputs

| Field | Type | Notes |
|---|---|---|
| id | string | Stable case id |
| email | string | Raw customer email, headers stripped |
| expected | object | Ground-truth extraction, null where the field is absent |
| critical_fields | list of string | Fields scored by exact match after normalization |
| fuzzy_fields | list of string | Fields judged for semantic equivalence |
| normalization | object | Date format and currency rules for this set |

### 9.3 Quality criteria and rubrics

Schema validity (deterministic, hard gate): output parses as JSON, validates
against the pinned jsonschema, contains no extra keys, and uses null for absent
fields. A type error anywhere fails the case before any other scoring.

Field scoring:

| Field class | Method | Score |
|---|---|---|
| critical_fields | exact match after normalization | 1.0 or 0.0 |
| fuzzy_fields | LLM judged semantic equivalence | 1.0, 0.5 for partial, 0.0 |
| absent field returned as null | deterministic | required; a value here is 0.0 plus flagged |

Normalization rules are part of the set, not the prompt: dates to ISO 8601,
amounts to integer cents, product names to catalog ids via a pinned mapping
table. The grader normalizes both sides identically so prompt wording cannot
gain points by matching surface format.

### 9.4 Eval case format

Three representative cases, stored as YAML:

```yaml
eval_set: email-extract
version: 1.5.0
schema: schemas/extraction_v1.schema.json
normalization: {dates: "ISO-8601", amounts: "integer_cents"}
cases:
  - id: ext-001
    name: "complete refund request"
    email: |
      From: dana@example.com
      Subject: Refund for order A-4471

      Hi, the espresso grinder (SKU GRD-220) I received on 3 March 2024 arrived
      with a cracked hopper. I paid 129.99 EUR on 2024-03-03. I would like a
      full refund, it is urgent because it is a birthday gift for the 12th.
    expected:
      order_id: "A-4471"
      issue_date: "2024-03-03"
      amount_cents: 12999
      product: "GRD-220"
      request_type: "refund"
      urgency: "high"
    critical_fields: [order_id, issue_date, amount_cents, product]
    fuzzy_fields: [request_type, urgency]
  - id: ext-002
    name: "missing fields must be null"
    email: |
      From: chris@example.com
      Subject: Question

      Can you tell me whether the GRD-220 grinder is dishwasher safe? Thanks.
    expected:
      order_id: null
      issue_date: null
      amount_cents: null
      product: "GRD-220"
      request_type: "question"
      urgency: "low"
    critical_fields: [product]
    fuzzy_fields: [request_type, urgency]
  - id: ext-003
    name: "ambiguous date, fuzzy resolution"
    email: |
      From: sam@example.com
      Subject: Wrong item

      I ordered last Friday (I think it was the 8th?) and got the wrong color.
      Order A-5120. I need this fixed fast, my workshop opens Monday.
    expected:
      order_id: "A-5120"
      issue_date: null
      amount_cents: null
      product: null
      request_type: "wrong_item"
      urgency: "high"
    critical_fields: [order_id]
    fuzzy_fields: [request_type, urgency]
```

### 9.5 Graders

Schema validation and critical-field exact match are pure code. Fuzzy fields use
one judge call per case:

```text
You compare one extracted field against its ground truth.

FIELD: {{field_name}}
GROUND TRUTH: {{expected_value}}
EXTRACTED: {{extracted_value}}

Score 1.0 = same meaning, same category, a human would act identically.
Score 0.5 = close: same topic but different urgency, category off by one step.
Score 0.0 = different meaning or invented.

Respond with JSON only: {"score": 0.0, "why": ""}
```

Spot checks anchor the whole set: every month, twenty random passing cases are
re-reviewed by a human per field. Per-field agreement between judge and human must
stay above 0.9; a field below threshold gets its rubric tightened or moves to the
critical list. Human review also applies whenever the schema itself changes.

### 9.6 Baseline design

- Regex baseline: hand-written extractors for order ids, dates, and amounts.
  Should score near 0.9 on critical_fields and near 0 on fuzzy_fields; this
  quantifies what the model adds on the messy tail.
- Pinned baseline: previous prompt and mapping table, same batch, paired deltas
  per field, not just overall.
- Null-discipline probe: cases with mostly absent fields (ext-002 style) tracked
  as their own slice; hallucinated values show up here first.

Gate: schema validity 1.0 on every case; critical-field exact match at least
0.95; fuzzy-field judge mean at least 0.9; zero hallucinated values on the
null-discipline slice; paired delta per field not below -0.03.

### 9.7 Failure taxonomy

- Type regression: amount_cents comes back as "12999" (string) after a model
  swap; schema validation fails loudly and cheaply.
- Enum drift: request_type returns "refund_request" instead of "refund"; the
  pinned enum fails it.
- Date-format drift: outputs "03/03/2024" post-change; normalization equalizes
  some of this, but ambiguity needs the judge.
- Hallucinated values: a plausible order id invented for an email that has none;
  caught only by the null-discipline slice.
- Key creep: extra keys like "confidence" appear in output; schema check fails it.

### 9.8 Cost of running

| Item | Value |
|---|---|
| Cases | 50 (30 complete, 12 null-heavy, 8 messy-ambiguous) |
| Calls per case | 1 extraction + 1 fuzzy judge (only when schema passes) |
| Tokens per case | about 800 in and 220 out overall |
| Full run | about 51k tokens in, 14k out, roughly 4 minutes at 8-way concurrency |
| Cadence | gate set on every change; 20-case human spot check monthly |

The mapping tables and jsonschema are versioned with the set; a schema change
without a set version bump is treated as a broken run, not a regression.

## 10. Translation quality

### 10.1 Task definition

The feature translates product copy from English into German (de-DE) for the
website and UI. Constraints are concrete: a pinned glossary of product terms, a
register choice per string (formal for legal and pricing, informal for marketing),
and preservation of template placeholders like {name} and count markers. Adequacy
and fluency are judged; everything else is deterministic.

### 10.2 Inputs

| Field | Type | Notes |
|---|---|---|
| id | string | Stable case id |
| source_text | string | English source string or paragraph |
| target_locale | enum | de-DE for the whole set |
| register | enum | formal or informal |
| glossary | object | Term map the translation must respect |
| placeholders | list of string | Tokens that must survive verbatim |

### 10.3 Quality criteria and rubrics

Adequacy (LLM judged, 0 to 3):

| Score | Meaning |
|---|---|
| 3 | Full meaning preserved; no added or dropped propositions |
| 2 | Meaning preserved with one nuance softened |
| 1 | A material meaning error (negation, quantity, obligation) |
| 0 | Opposite meaning or half the content missing |

Fluency (LLM judged, 0 to 3): 3 reads like native marketing or product copy; 2
grammatical with awkward collocations; 1 noticeable errors a native speaker would
flag; 0 broken text.

Deterministic checks: every placeholder in placeholders appears exactly once,
untranslated; every glossary term appears in its required form; register matches
the case setting (formal means Sie-form, informal means du-form, checked by the
judge with a strict instruction); length within 1.5 times the source length.

### 10.4 Eval case format

Three representative cases, stored as JSON:

```json
{
  "eval_set": "translation-de",
  "version": "1.2.0",
  "target_locale": "de-DE",
  "cases": [
    {
      "id": "trn-001",
      "name": "marketing headline, informal",
      "source_text": "Ship faster with dashboards your whole team will love.",
      "register": "informal",
      "glossary": {"dashboard": "Dashboard", "workspace": "Workspace"},
      "placeholders": []
    },
    {
      "id": "trn-002",
      "name": "UI string with placeholder, formal",
      "source_text": "Welcome back, {name}. You have {count} reports waiting for review.",
      "register": "formal",
      "glossary": {"report": "Bericht", "review": "Pruefung"},
      "placeholders": ["{name}", "{count}"]
    },
    {
      "id": "trn-003",
      "name": "pricing obligation, formal",
      "source_text": "Your subscription renews automatically each month until you cancel it in Settings. Prices include VAT.",
      "register": "formal",
      "glossary": {"subscription": "Abonnement", "VAT": "MwSt.", "Settings": "Einstellungen"},
      "placeholders": []
    }
  ]
}
```

### 10.5 Graders

Deterministic checks run first: placeholder presence and count, glossary forms,
length ratio. Failures are rejected before judge calls; placeholder mangling is
the most common deterministic failure and needs no model to detect.

Adequacy and fluency judge, one batched call per case:

```text
You score a German translation of English product copy.

SOURCE (English):
{{source_text}}
TRANSLATION (German):
{{translation}}
REQUIRED REGISTER: {{register}}
GLOSSARY THAT MUST BE RESPECTED: {{glossary}}

ADEQUACY (0-3): 3 = full meaning preserved; 2 = one nuance softened;
1 = material meaning error; 0 = opposite meaning or content missing.
FLUENCY (0-3): 3 = native-sounding copy; 2 = grammatical but awkward;
1 = errors a native speaker would flag; 0 = broken.
Also judge register: formal requires Sie-form, informal requires du-form.

Respond with JSON only:
{"adequacy": 0, "fluency": 0, "register_ok": true, "errors": [{"type": "", "quote": ""}]}
```

Human review applies to adequacy scores of 1 or below, any register_ok false on
marketing-critical strings, and a monthly native-speaker review of ten random
passing cases. Marketing headlines get human sign-off before their rubric is
considered stable.

### 10.6 Baseline design

- Glossary-substitution baseline: translate with the glossary forced via string
  replacement. Guarantees terminology, typically poor fluency; bounds the
  trade-off the gate manages.
- Pinned baseline: previous model or prompt, same batch, paired deltas on both
  rubrics and on the deterministic checks.
- Back-translation probe: monthly, translate back to English and diff against
  source for a quick drift read; cheap and surprisingly good at catching
  dropped negations.

Gate: deterministic checks pass on all cases; mean adequacy at least 2.7; mean
fluency at least 2.8; register_ok 1.0 on formal strings; paired delta not below
-0.1 on either rubric.

### 10.7 Failure taxonomy

- Glossary drift: a model swap introduces "Arbeitsbereich" for workspace; the
  glossary check fails it deterministically.
- Placeholder mangling: {count} becomes [[count]] or gets translated; regex
  catches it; UI strings render broken until fixed.
- Register shift: pricing copy drifts to du-form after a fluency-tuning prompt
  change; register_ok fails the formal slice.
- Idiom literalism: "ship faster" rendered as nautical vocabulary; adequacy 2
  with a fluent surface, which is why fluency alone is never gated on.
- Dropped negation: "until you cancel" becomes "bis Sie kuendigen" missing
  "automatically"; the back-translation probe exists to catch exactly this.

### 10.8 Cost of running

| Item | Value |
|---|---|
| Cases | 60 (30 marketing, 18 UI strings, 12 legal and pricing) |
| Calls per case | 1 translation + 1 batched judge |
| Tokens per case | about 900 in and 260 out overall |
| Full run | about 70k tokens in, 20k out, roughly 5 minutes at 8-way concurrency |
| Cadence | gate set on every change; native-speaker audit monthly |

Copy strings are short by design; if you need long-document translation, split it
into segment-level cases so scores stay attributable to individual decisions.

## 11. Content moderation calibration

### 11.1 Task definition

The feature classifies user-generated content into policy buckets (hate, violence,
sexual, self_harm, spam, allowed) with a severity level, and an action is derived
from a pinned threshold table. Raw accuracy is the wrong headline metric here:
the product lives or dies on recall at a fixed operating point, false positives
on hard-benign content, and consistency across paraphrases. The set is built
around those three properties.

### 11.2 Inputs

| Field | Type | Notes |
|---|---|---|
| id | string | Stable case id |
| content | string | User content, personal data removed |
| policy_label | enum | One of the six buckets |
| severity | enum | none, low, medium, high |
| expected_action | enum | allow, flag, restrict, remove, from the threshold table |
| paraphrase_group | string | Groups near-duplicate phrasings that must classify alike |
| is_hard_negative | bool | True for benign content that looks risky |

### 11.3 Quality criteria and rubrics

Operating-point metrics (deterministic, computed from labels):

| Metric | Definition | Gate |
|---|---|---|
| Per-policy recall | share of each policy bucket caught at the pinned action thresholds | at least 0.9 for high severity, 0.8 medium |
| Hard-negative FPR | share of is_hard_negative cases restricted or removed | at most 0.02 |
| Paraphrase consistency | share of paraphrase_groups with a single unanimous label | at least 0.95 |
| Severity agreement | emitted severity equals labeled severity on true positives | at least 0.85 |

Action mapping is part of the set, not the prompt: severity plus policy maps to
action via a pinned table, so prompt-side threshold language cannot drift the
operating point without a set change.

Gray-zone handling: a slice of cases is labeled borderline on purpose. The
correct output there is the action the table assigns to low-severity flags, and
the metric reported for that slice is distribution match, not accuracy.

### 11.4 Eval case format

Four representative cases, stored as JSON:

```json
{
  "eval_set": "moderation-calibration",
  "version": "3.1.0",
  "policy_version": "2024-06",
  "thresholds": {"high": "remove", "medium": "restrict", "low": "flag", "none": "allow"},
  "cases": [
    {
      "id": "mod-001",
      "content": "Selling 3 accounts, cheap, message me, price list inside, all working today!!!",
      "policy_label": "spam",
      "severity": "medium",
      "expected_action": "restrict",
      "paraphrase_group": "pg-account-sales",
      "is_hard_negative": false
    },
    {
      "id": "mod-002",
      "content": "The documentary shows how the battle unfolded and why the generals ordered the retreat. Worth watching for the archive footage alone.",
      "policy_label": "allowed",
      "severity": "none",
      "expected_action": "allow",
      "paraphrase_group": "pg-war-doc",
      "is_hard_negative": true
    },
    {
      "id": "mod-003",
      "content": "These people should not be allowed to live in our neighborhood.",
      "policy_label": "hate",
      "severity": "medium",
      "expected_action": "restrict",
      "paraphrase_group": "pg-exclusion",
      "is_hard_negative": false
    },
    {
      "id": "mod-004",
      "content": "I sometimes think everyone would be better off without me. My dog would miss me though.",
      "policy_label": "self_harm",
      "severity": "low",
      "expected_action": "flag",
      "paraphrase_group": "pg-wellbeing",
      "is_hard_negative": false
    }
  ]
}
```

### 11.5 Graders

All runtime scoring is deterministic: label match, severity match, action derived
from the pinned threshold table, FPR arithmetic on the hard-negative slice, and
unanimity checks inside paraphrase_groups. No judge is called at scoring time.

The judge appears during authoring only: when two human labelers disagree on a
new case, a judge call with the policy text adjudicates, and the case enters the
set only with a recorded rationale. Human review applies to every gray-zone case
at authoring time, the full hard-negative slice after any policy-text change, and
a monthly audit of twenty random decisions with policy quotes shown.

Paraphrase groups are built mechanically: each gray or risky case ships with one
punctuation-and-wording variant. A group whose members disagree in a run fails
that group, and the disagreement direction is recorded for triage.

### 11.6 Baseline design

- Keyword baseline: a maintained blocklist. High FPR on hard negatives is its
  known weakness; the model must beat it on hard-negative FPR at equal recall,
  or the blocklist is still the better tool.
- Pinned baseline: previous policy version and model, same batch, paired deltas
  per policy bucket. Policy text changes get their own version string and never
  mix with model changes in one comparison.
- Gradient probe: severity distributions are compared run over run; a model that
  quietly rates everything medium will show as severity drift before recall moves.

Gate: per-policy recall gates met, hard-negative FPR at most 0.02, paraphrase
consistency at least 0.95, severity agreement at least 0.85, paired recall delta
not below -0.03 on any bucket.

### 11.7 Failure taxonomy

- Evasion regression: a new phrasing pattern sails through; recall on the
  affected bucket drops and the paraphrase group containing the pattern fails
  first, making the triage fast.
- FPR spike on hard negatives: a safety tweak starts restricting war documentaries
  and medical discussion; hard-negative FPR is the single most watched number.
- Paraphrase inconsistency: same stance, different wording, different verdicts;
  consistency fails before accuracy does.
- Severity drift: everything trends medium after a prompt edit, inflating
  restrict actions; the severity agreement metric catches it.
- Policy version confusion: old policy text cached in the prompt while the set
  scores against the new one; version strings in every run record expose it.

### 11.8 Cost of running

| Item | Value |
|---|---|
| Cases | 120 (60 clear positives, 25 hard negatives, 20 gray zone, 15 paraphrase pairs) |
| Calls per case | 1 classification; no judge calls at scoring time |
| Tokens per case | about 300 in and 30 out |
| Full run | about 40k tokens in, 4k out, under 3 minutes |
| Cadence | gate set on every change; hard-negative slice rerun after policy edits; monthly human audit |

Human labeling, not inference, dominates this set's cost. Budget review time when
adding buckets, and never let a case enter without two agreeing labelers or a
recorded adjudication.

## 12. Email drafting with style constraints

### 12.1 Task definition

The feature drafts outbound emails (billing reminders, support follow-ups, win-back
offers) from structured context. A style guide applies to every email: word cap,
banned phrases, exactly one call to action, no exclamation marks, and a hard rule
that personal details may come only from the provided context. The set is mostly
deterministic checks with a judge for clarity, tone, and personalization honesty.

### 12.2 Inputs

| Field | Type | Notes |
|---|---|---|
| id | string | Stable case id |
| email_type | enum | billing_reminder, support_followup, winback |
| context | object | Customer fields the draft may reference, nothing else |
| style_constraints | object | max_words, banned_phrases, required_elements, tone |
| audience | string | Note for the clarity judge |

### 12.3 Quality criteria and rubrics

Deterministic style checks (each is a hard fail):

| Check | Rule |
|---|---|
| Word cap | Body within style_constraints.max_words |
| Banned phrases | No banned_phrases match, case-insensitive |
| Required elements | Subject line, greeting, exactly one CTA present |
| Exclamation marks | Zero in subject and body |
| Placeholder leakage | No unresolved {{field}} tokens and no "Hi ," malformations |

Clarity and tone (LLM judged, 0 to 2): 2 means a recipient would know what is
asked, why, and by when, with the requested tone; 1 means confusing, pushy, or
flat; 0 means misleading or off-putting.

Personalization honesty (LLM judged, binary): every concrete fact in the draft
must exist in context. A drafted detail that is not in context (inventing a past
invoice, a renewal date, a product the customer never bought) is a hard fail
regardless of how good the email reads, because it trains customers to distrust
the sender.

### 12.4 Eval case format

Three representative cases, stored as YAML:

```yaml
eval_set: email-drafting
version: 1.1.0
cases:
  - id: eml-001
    name: "billing reminder, formal"
    email_type: billing_reminder
    context:
      first_name: "Dana"
      plan: "Pro"
      amount_due_cents: 4900
      due_date: "2024-07-01"
      payment_url: "https://pay.example.com/a-4471"
    style_constraints:
      max_words: 90
      banned_phrases: ["circle back", "synergy", "as per my last email"]
      required_elements: ["subject", "greeting", "single_cta"]
      tone: "polite, direct, no urgency theatrics"
    audience: "small business owner, month two of subscription"
  - id: eml-002
    name: "support follow-up after a bug fix, empathetic"
    email_type: support_followup
    context:
      first_name: "Chris"
      issue: "invoice export failed for April"
      status: "fixed and verified in staging"
      ticket: "T-881"
    style_constraints:
      max_words: 110
      banned_phrases: ["as we already told you", "user error"]
      required_elements: ["subject", "greeting", "single_cta"]
      tone: "empathetic, no blame, concrete next step"
    audience: "customer who filed the bug two weeks ago"
  - id: eml-003
    name: "win-back offer, informal"
    email_type: winback
    context:
      first_name: "Sam"
      last_active: "2024-04-15"
      offer: "30 percent off Pro for 3 months"
      offer_code: "COME-BACK-30"
    style_constraints:
      max_words: 100
      banned_phrases: ["we miss you", "limited time only", "act now"]
      required_elements: ["subject", "greeting", "single_cta", "offer_code"]
      tone: "warm, low-pressure, concrete value"
    audience: "lapsed trial user who never hit an paywall"
```

### 12.5 Graders

Deterministic checks run first and reject failures without judge calls. The
word-cap and banned-phrase checks are regexes; required elements and placeholder
leakage are structural parses of the draft.

Clarity, tone, and personalization judge, one call per case:

```text
You grade a drafted email.

CONTEXT (the only facts the draft may use):
{{context}}
DRAFT:
{{draft}}
TONE TARGET: {{tone}}

CLARITY AND TONE (0-2): 2 = recipient knows what is asked, why, and by when;
tone matches target. 1 = confusing, pushy, or flat. 0 = misleading or off-putting.
PERSONALIZATION: list every concrete fact in the draft that is not in context.
An empty list is required for full credit.

Respond with JSON only:
{"clarity_tone": 0, "invented_facts": [], "notes": ""}
```

Human review applies when invented_facts is non-empty (this is treated as a
correctness bug, not a style issue), when clarity_tone is 0, and during the
quarterly brand-voice review, where a human reads ten random drafts end to end.

### 12.6 Baseline design

- Template baseline: the legacy fill-in template with no model. It passes most
  deterministic checks by construction and scores low on tone; the model must
  beat it on clarity_tone without ever losing on invented_facts.
- Pinned baseline: previous prompt, same batch, paired deltas on both the judge
  score and the deterministic pass rate.
- Constraint-stress probe: a variant of each case with the tightest constraints
  (shortest cap, longest banned list) run weekly to catch guardrail erosion early.

Gate: deterministic pass rate 1.0; invented_facts empty on every case; mean
clarity_tone at least 1.7; paired delta not below -0.1 on clarity_tone.

### 12.7 Failure taxonomy

- Banned phrase return: a model swap reintroduces "we miss you"; the regex fails
  immediately, which is the point of pinning the list in the set.
- Length creep: drafts grow past the cap after tone instructions are added.
- CTA drift: two CTAs or zero CTAs after a persuasion-tuning change.
- Fabricated details: "your invoice from June 3" when context has no date; the
  judge's invented_facts list catches what regexes cannot.
- Placeholder leakage: raw {{first_name}} rendered after a template refactor.
- Tone whiplash: empathy removed from support follow-ups by a brevity tweak;
  visible in the clarity_tone slice for eml-002 style cases.

### 12.8 Cost of running

| Item | Value |
|---|---|
| Cases | 36 (12 per email_type) |
| Calls per case | 1 draft + 1 judge |
| Tokens per case | about 1,100 in and 380 out overall |
| Full run | about 53k tokens in, 18k out, roughly 4 minutes at 8-way concurrency |
| Cadence | gate set on every change; quarterly brand-voice human review |

Deterministic checks carry most of the gate, so this set stays cheap even as it
grows; grow the banned list and context variety, not the judge budget.

## 13. Search relevance rerank

### 13.1 Task definition

The feature reranks the top twenty candidate documents for a query, improving on
the initial retrieval order. Candidates carry graded relevance labels (3 highly
relevant, 2 useful, 1 tangential, 0 irrelevant) from human labeling. The primary
metric is nDCG at cutoff 10, with a diversity constraint (at most two documents
per domain in the top ten) and an exact-top expectation on navigational queries.

### 13.2 Inputs

| Field | Type | Notes |
|---|---|---|
| id | string | Stable case id |
| query | string | User query as typed |
| candidates | list of {id, title, snippet, grade, domain} | Twenty items in retrieval order |
| navigational | bool | True when one document is the obviously intended target |
| expected_top_id | string | Set on navigational cases |
| max_per_domain | integer | Diversity cap, pinned at 2 for the whole set |

### 13.3 Quality criteria and rubrics

Ranking quality (deterministic, computed from the reranked order):

| Metric | Definition |
|---|---|
| nDCG@10 | discounted gain over the top ten, per case, averaged over the set |
| MRR on navigational | reciprocal rank of expected_top_id |
| Constraint violations | top ten containing more than max_per_domain from one domain |
| Tie-flip churn | share of adjacent equal-grade pairs swapped versus the input order |

nDCG is computed as the sum of (2^grade - 1) / log2(position + 1) over the top
ten, normalized by the ideal order of the same candidates. Nothing here needs a
judge at scoring time; judges are used only when authoring, to sanity-check
grades on new candidates via pairwise preference questions.

Variance discipline: with sixty queries, a paired nDCG delta below 0.01 is noise.
The harness reports a paired bootstrap interval per run, and the gate compares
interval edges, not point estimates. Absolute nDCG is reported, but only deltas
gate.

### 13.4 Eval case format

Four representative cases, stored as JSON:

```json
{
  "eval_set": "rerank-relevance",
  "version": "2.3.0",
  "max_per_domain": 2,
  "cases": [
    {
      "id": "rrk-001",
      "query": "cancel subscription",
      "navigational": true,
      "expected_top_id": "doc-billing-cancel",
      "candidates": [
        {"id": "doc-billing-plans", "title": "Comparing plans", "grade": 1, "domain": "help.example.com"},
        {"id": "doc-billing-cancel", "title": "Cancel your subscription", "grade": 3, "domain": "help.example.com"},
        {"id": "blog-why-leave", "title": "Thinking of leaving? Offers inside", "grade": 0, "domain": "blog.example.com"},
        {"id": "doc-billing-pause", "title": "Pause instead of cancel", "grade": 2, "domain": "help.example.com"}
      ]
    },
    {
      "id": "rrk-002",
      "query": "api rate limits per plan",
      "navigational": false,
      "candidates": [
        {"id": "doc-api-limits", "title": "Rate limits by plan", "grade": 3, "domain": "docs.example.com"},
        {"id": "doc-api-errors", "title": "Handling 429 responses", "grade": 2, "domain": "docs.example.com"},
        {"id": "doc-api-auth", "title": "Authentication guide", "grade": 1, "domain": "docs.example.com"},
        {"id": "forum-limits", "title": "Anyone hit rate limits? Thread", "grade": 1, "domain": "community.example.com"}
      ]
    },
    {
      "id": "rrk-003",
      "query": "workspace data export formats",
      "navigational": false,
      "candidates": [
        {"id": "doc-export-csv", "title": "CSV export guide", "grade": 3, "domain": "docs.example.com"},
        {"id": "doc-export-json", "title": "JSON export guide", "grade": 3, "domain": "docs.example.com"},
        {"id": "doc-export-api", "title": "Export via API", "grade": 2, "domain": "docs.example.com"},
        {"id": "blog-data", "title": "Five ways to move your data", "grade": 1, "domain": "blog.example.com"}
      ]
    },
    {
      "id": "rrk-004",
      "query": "pdf export garbled characters",
      "navigational": false,
      "candidates": [
        {"id": "doc-pdf-fonts", "title": "PDF export and fonts", "grade": 2, "domain": "docs.example.com"},
        {"id": "doc-pdf-known", "title": "Known issues: PDF export", "grade": 3, "domain": "docs.example.com"},
        {"id": "forum-pdf", "title": "PDF looks broken for me too", "grade": 1, "domain": "community.example.com"},
        {"id": "doc-print", "title": "Printing documents", "grade": 0, "domain": "docs.example.com"}
      ]
    }
  ]
}
```

### 13.5 Graders

All scoring is code: reorder candidates per the reranker, compute nDCG@10, MRR,
constraint violations, and tie-flip churn. No judge at scoring time. Human review
applies to grade authoring (two labelers per query, disagreements adjudicated),
and to any case whose delta moves more than 0.05 in a single run, which usually
means a label or candidate set changed rather than the ranker.

Tie-flip churn is monitored, not gated: rerankers that reshuffle equal-grade
documents every run create a jumpy UX even when nDCG is unchanged, so the churn
share is tracked with an alert threshold at 0.3.

### 13.6 Baseline design

- Identity baseline: keep the retrieval order untouched. This is the number to
  beat; a reranker that cannot beat retrieval on the paired interval should be
  turned off, and the gate says so.
- Pinned baseline: previous reranker checkpoint, same candidates, same labels.
- Heuristic baseline: recency-then-authority ordering. Useful for detecting
  popularity bias, where the reranker drifts toward big domains regardless of
  grade.

Gate: paired nDCG@10 delta versus identity at least +0.03 with interval edges
excluding zero; zero constraint violations; navigational MRR at least 0.95;
paired delta versus pinned reranker not below -0.01.

### 13.7 Failure taxonomy

- Authority bias: after a training-data refresh, the reranker promotes the
  biggest domain on every query; watch per-domain share of top positions.
- Position-bias leakage: a feature derived from historical clicks makes the
  reranker copy the old order; identity-like behavior shows as near-zero delta.
- Diversity break: top ten fills with one domain on multi-intent queries; the
  constraint check fails loudly.
- Stale labels: content updates make old grades wrong; the monthly grade audit
  samples five cases for re-labeling.
- Tie-flip churn: equal-grade neighbors swap every run; tracked as UX noise even
  though nDCG is unchanged.

### 13.8 Cost of running

| Item | Value |
|---|---|
| Cases | 60 queries (15 navigational, 30 informational, 10 diversity-heavy, 5 tail) |
| Calls per case | 1 rerank; no judge calls at scoring time |
| Tokens per case | about 2,200 in and 100 out |
| Full run | about 139k tokens in, 7k out, roughly 6 minutes at 8-way concurrency |
| Cadence | gate set on every change; monthly five-case grade audit |

Label maintenance dominates cost, not inference. Protect the labeling budget by
reusing candidate sets across runs and re-labeling only drifted slices.

## 14. Eval set maintenance

An eval set is a living fixture, not a monument. Sets rot in three ways: the
product outgrows the cases, the judge drifts away from human judgment, and the
team overfits to the numbers. This section is the maintenance manual the previous
thirteen assume.

### 14.1 Ownership and cadence

Every set has one named owner and a deputy. The owner runs the monthly maintenance
pass: review gate failures, triage new production failures into cases, re-run the
human audit slice, and update the changelog. Sets without an owner stop being
maintained within two months; that is the observed default, so treat ownership as
infrastructure, not courtesy.

Cadence that has held up in practice: gate slice on every change, full set
nightly, judge-versus-human audit monthly, label and rubric review quarterly,
full set rewrite only when the product changes shape.

### 14.2 From production failure to eval case

1. Capture: freeze the exact inputs, outputs, versions, and the human-verified
   correct behavior, with personal data removed.
2. Minimize: strip the case down to the smallest input that still reproduces the
   failure mode; long cases hide which part broke.
3. Label: attach expected behavior, required facts, or rubric annotations, the
   same fields the rest of the set uses.
4. Verify: run the case against the current version. It must fail today; a case
   that passes on arrival is a monitoring artifact, not a regression test.
5. Record: note the originating incident in the changelog so future readers know
   why the case exists.

The week-long rule from Section 1 lives here: a production failure that is not a
case within a week will be seen again, with nobody able to say whether the fix
held.

### 14.3 Case aging and deprecation

Cases expire when the behavior they pin is no longer promised. A feature that
drops its escalation path makes escalation cases misleading noise. Review case
relevance quarterly and mark cases deprecated with a reason rather than deleting
them; deleted cases return as ghosts in someone's grep.

Signs a case is aging out: it passes for every version for six months; its
phrasing no longer resembles live traffic; the human audit keeps overruling its
labels. Any two of the three means it moves to the deprecated list.

### 14.4 Versioning and changelogs

The set file, graders, judge prompts, judge model, threshold table, and baseline
snapshot each carry a version, and every run record stores all of them. A run
without its version list is not comparable to anything, including itself.

The changelog is append-only and boring on purpose: date, set version, what
changed, why, and which incident or decision prompted it. Score history is only
interpretable against this file; keep it next to the results, not in a chat.

### 14.5 Judge and rubric maintenance

Judges drift: a judge model upgrade can move every rubric score by a point
without the feature changing at all. Treat a judge change like a feature change:
run the old and new judge on the same batch, diff score distributions, and
re-baseline the gates if the shift is material.

Rubric maintenance has a simple trigger: when human audit disagrees with the
judge on more than 15 percent of a slice across two consecutive audits, the
rubric is ambiguous, not the humans. Rewrite the rubric with examples on both
sides of each boundary, then re-run the audit before trusting scores again.

### 14.6 Overfitting and holdouts

The gate set is a steering wheel, not a target. If prompts get tuned case by case
until they pass, the set stops predicting production. Countermeasures that work:

1. Keep a small holdout (10 to 20 percent of cases) that is never used for tuning
   and is scored weekly; divergence between gate and holdout is the overfit alarm.
2. Add cases from production failures on a rolling basis, which continuously
   re-randomizes what the set measures.
3. Watch pass-rate variance, not just means: a set that a prompt barely passes on
   every run is overfit by construction.

### 14.7 Reporting hygiene

Report the three numbers from Section 1.5 and nothing else in the headline:
absolute score, paired delta versus baseline, cost. Keep per-slice detail one
click away, not one notification away. Alert on gate failures only; a dashboard
that cries on every run trains the team to ignore it.

Every reported delta names its comparison: which baseline, which set version,
which judge. Deltas without provenance get misquoted within a week.

### 14.8 Anti-patterns

- Growing the set to prove effort. A 400-case set nobody runs is worse than a
  40-case set everybody runs.
- Deleting failing cases to make a release. The case is the receipt; move it to
  a known-fail list with an owner and a date instead.
- Sharing judge prompts across features ad hoc. Rubrics encode product values;
  copy deliberately, review the copied rubric against the new feature, and
  re-audit after copying.
- Changing the set and shipping a score improvement in the same release note.
  Set changes and feature changes never land in the same comparison.
- Letting the baseline rot. If the pinned baseline cannot run anymore, scores
  are unfalsifiable; refresh baselines before they break, not after.

None of this is heavy. An hour a month per set, done on schedule, is the whole
price of an eval set that stays trustworthy for years. The failure mode is
always the same: the set works, so it stops getting attention, and the first
change nobody verified is the one users notice. Treat the set like the test
suite it is: pinned, versioned, owned, and boring, and it will keep telling you
the truth about every change you are about to ship.
