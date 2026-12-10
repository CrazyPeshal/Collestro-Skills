# Collestro Web Sources: Backend Framework Repositories

This reference covers thirteen backend and service-layer repositories: four
Python web frameworks, two Node.js frameworks, two PHP frameworks, one
language runtime with strong HTTP conventions (Go), two Rust HTTP layers
(axum and the Rust language itself), the gRPC RPC framework, and the OpenAPI
Specification that most of these tools emit or consume. Each repo was
fetched live from GitHub during this task; the sections below keep
repo-derived facts separate from standard public engineering knowledge.

## Table of contents

- [1. How to read this file](#1-how-to-read-this-file)
- [2. fastapi/fastapi](#2-fastapifastapi)
- [3. django/django](#3-djangodjango)
- [4. pallets/flask](#4-palletsflask)
- [5. expressjs/express](#5-expressjsexpress)
- [6. nestjs/nest](#6-nestjsnest)
- [7. honojs/hono](#7-honojshono)
- [8. laravel/laravel](#8-laravellaravel)
- [9. symfony/symfony](#9-symfonysymfony)
- [10. golang/go](#10-golanggo)
- [11. tokio-rs/axum](#11-tokio-rsaxum)
- [12. rust-lang/rust](#12-rust-langrust)
- [13. grpc/grpc](#13-grpcgrpc)
- [14. OAI/OpenAPI-Specification](#14-oaiopenapi-specification)
- [15. Status table](#15-status-table)
- [16. What was not verified](#16-what-was-not-verified)

## 1. How to read this file

### 1.1 What this file is for

Use this file when a Collestro web task touches the service side: choosing
an API framework, defining a contract, wiring validation and error
responses, or deciding how the server half talks to the frontend half
described in the companion file `frontend-framework-repos.md`. Every repo
gets one numbered section with the same six subsections (N.1 to N.6), so
comparisons stay apples-to-apples.

The backend lens differs from the frontend one: accessibility rarely
applies directly (except where a framework renders HTML), so sections N.4
here lean harder on typed contracts, error semantics, and performance
budgets, while still connecting back to the shared Collestro vocabulary
(server/client state split, strict types, accessibility, performance
budgets, error states).

### 1.2 Status legend

- FETCHED: repository artifacts were downloaded from GitHub on 2026-12-07
  during this task. Everything tagged with a provenance marker in N.1/N.2
  comes from those artifacts.
- UNAVAILABLE: nothing could be retrieved; such a repo would appear only in
  the status table with no content section. All thirteen repos here are
  FETCHED; none are missing.

### 1.3 Provenance tags used below

- (README): quoted or tightly paraphrased from the README file fetched from
  the repo's default branch. Short quotations are verbatim.
- (repo page metadata): the description string and default branch extracted
  from the GitHub repository page during this task.
- (CONTRIBUTING): the repository's contributing guide fetched this session;
  used for process and convention claims.
- (general): standard public knowledge of a mature, well-known tool. It
  appears only in N.3-N.6 and is never attributed to the repository.

### 1.4 How the fetch was done, and its quirks

The GitHub REST API answered HTTP 403 (rate limit) for this environment's
IP, so default branches and descriptions were pulled from repository page
HTML, and file contents came from raw.githubusercontent.com. Quirks that
shaped this file:

- expressjs/express and nestjs/nest name their readme `Readme.md` (capital
  R, lowercase m); plain README.md requests 404 on those repos.
- tokio-rs/axum's root README.md is a 14-byte stub ("axum/README.md"); the
  real readme lives at `axum/README.md` inside the workspace.
- laravel/laravel (branch 13.x) and symfony/symfony (branch 8.3) use
  release-style default branches, which the discovery step found before any
  README request was made.
- grpc/grpc, rust-lang/rust (main), and fastapi/fastapi (master) all fetched
  cleanly at their discovered branches.

### 1.5 Repo-derived versus general knowledge

Sections N.1 and N.2 contain only fetched-fact material with provenance
tags; no claim is invented for a repo that did not say it. Sections N.3 to
N.6 combine community-standard patterns (annotated good/bad code), Collestro
principle mapping, decision guidance, and verification checklists. Where a
statement repeats fetched material it is tagged; where it does not, treat it
as strong default practice to be re-checked against current docs during the
task. The companion frontend file explains the same rule set independently;
the two files share no paragraphs by design.

### 1.6 Fast reading paths

- Choosing a stack: read every N.5 subsection for the shortlist.
- Writing an API contract: OpenAPI (section 14) N.2 plus FastAPI N.2 or
  Nest N.2 for generation paths.
- Error-handling review: each repo's N.4 "error states" bullets and N.6
  mistakes.
- Performance review: Go (section 10), axum (section 11), Hono (section 7),
  and the gRPC deadline guidance (section 13).

## 2. fastapi/fastapi

> Status: FETCHED. README.md (22.8 KB) from branch master plus repo page
> metadata, fetched 2026-12-07.

### 2.1 What it is (repo-derived facts only)

- (README) Banner: "FastAPI framework, high performance, easy to learn,
  fast to code, ready for production".
- (README) "FastAPI is a modern, fast (high-performance), web framework for
  building APIs with Python based on standard Python type hints."
- (repo page metadata) The GitHub description is exactly that banner string;
  default branch is `master`.
- (README) Stated key features, in the README's own words: **Fast** ("Very
  high performance, on par with NodeJS and Go (thanks to Starlette and
  Pydantic)"; "One of the fastest Python frameworks available"),
  **Fast to code** ("Increase the speed to develop features by about 200%
  to 300%"), **Fewer bugs** ("Reduce about 40% of human (developer) induced
  errors"), **Intuitive** ("Great editor support... Completion everywhere"),
  **Easy**, **Short** ("Minimize code duplication"), **Robust** ("Get
  production-ready code. With automatic interactive documentation"), and
  **Standards-based** ("Based on (and fully compatible with) the open
  standards for APIs: OpenAPI (previously known as Swagger) and JSON
  Schema").
- (README) Those percentage claims carry a footnote: "estimation based on
  tests conducted by an internal development team, building production
  applications."
- (README) "FastAPI stands on the shoulders of giants: Starlette for the
  web parts. Pydantic for the data parts."
- (README) Installation is documented with uv first (`uv add
  "fastapi[standard]"`), with a pip fallback noted.
- (README) The "Opinions" section collects endorsements from engineers at
  Microsoft, Uber, Netflix, and Cisco.
- (README) The project cross-promotes Typer as "FastAPI's little sibling...
  the FastAPI of CLIs", and publishes a coverage badge and interactive docs
  at fastapi.tiangolo.com.

### 2.2 What it enforces

- (README) Type hints are the API: parameters, bodies, and responses are
  declared with standard Python type annotations, and the framework derives
  validation, serialization, and documentation from them ("based on
  standard Python type hints").
- (README) OpenAPI and JSON Schema are the output contract: every app emits
  a standards-based description ("fully compatible with the open standards
  for APIs").
- (README) Composition over magic: web plumbing comes from Starlette, data
  contracts from Pydantic, so behavior is traceable to those layers.
- (general) Application-level contract (docs): request/response models are
  Pydantic classes; dependencies are declared with `Depends` and resolved
  per request; validation failures produce structured 422 responses;
  `response_model` filters output fields; async and sync handlers coexist,
  with sync handlers run in a worker pool.
- (general) The `fastapi[standard]` extra pins the blessed toolchain
  (uvicorn, fastapi-cli), so projects get a uniform dev/run experience.

### 2.3 Patterns worth copying

Good: typed contracts, dependency injection, explicit status codes.

```python
from fastapi import Depends, FastAPI, HTTPException, status
from pydantic import BaseModel, Field

app = FastAPI()

class OrderIn(BaseModel):
    sku: str = Field(min_length=3)
    qty: int = Field(gt=0)

class OrderOut(OrderIn):
    id: int

def current_tenant(x_tenant: str = Depends(get_tenant_from_header)) -> str:
    return x_tenant

@app.post("/orders", response_model=OrderOut, status_code=201)
def create_order(order: OrderIn, tenant: str = Depends(current_tenant)):
    created = repo.create(order, tenant)      # typed in, typed out
    return created
```

Bad: untyped routes, manual parsing, and business logic in the handler.

```python
# BAD
@app.post("/orders")
def create_order(request):
    body = json.loads(request.body)           # no validation, no docs
    qty = int(body.get("qty", 1))             # ValueError -> 500
    if tenant_of(request) != "acme":          # auth logic inline
        raise HTTPException(403)
    db.execute("INSERT INTO orders ...")      # handler is the service layer
    return {"ok": True}
```

Notes: declare every input as a Pydantic model or typed parameter so the
OpenAPI document stays truthful; put auth/tenant logic in dependencies so
handlers read like use-cases; return `response_model`-filtered objects
instead of hand-shaped dicts; let validation errors be 422s, and reserve
HTTPException for genuine domain failures.

### 2.4 Laws and principles it embodies

- Strict types: type hints drive validation, docs, and editor support; the
  README's "Intuitive... Completion everywhere" claim exists because the
  types are the source of truth (README + general).
- Server/client state split: FastAPI serves the server half of Collestro's
  split; the emitted OpenAPI document is the shared boundary a typed
  frontend consumes (general, anchored by the README's standards claim).
- Error states: declared response models and status codes, plus structured
  validation errors, make failure a first-class API surface (general).
- Performance budgets: "high performance" is the headline claim
  (README), achieved via Starlette/Pydantic; Collestro adds its own budgets
  rather than trusting vendor numbers (the README footnote itself flags its
  estimates as internal).
- Short/robust bias: "Minimize code duplication" and "production-ready"
  (README) push toward declarative contracts over imperative plumbing.

### 2.5 How to apply it in a Collestro web task

- Reach for it when a task needs a Python HTTP API with validation, typed
  contracts, and generated docs; it is the default choice for ML/service
  APIs in this stack.
- Model the contract first (Pydantic schemas), then handlers, then
  persistence; the schema layer doubles as the OpenAPI deliverable.
- Do NOT reach for it when the task is a server-rendered website with
  forms and sessions (Django/Flask territory), or when the org is
  standardized on Django ORM patterns.
- Do NOT hand-roll validation ahead of Pydantic; duplicated rules rot.
- When a frontend task in the same project needs types, export the OpenAPI
  document into the client generation step instead of re-declaring
  interfaces.

### 2.6 Verification and common mistakes

- Verify: run `pytest` against the app with TestClient; assert the
  generated OpenAPI document matches the agreed contract; check 422 bodies
  for each invalid field in tests.
- Mistake: using bare `dict` bodies, which silently removes validation and
  docs for that endpoint.
- Mistake: business logic inside route functions; move it behind
  dependencies or services so tests can bypass HTTP.
- Mistake: returning ORM objects directly without `response_model`,
  leaking internal fields.
- Mistake: blocking calls (requests, heavy CPU) inside `async def`
  handlers, stalling the event loop; use `def` handlers or run in a pool.
- Mistake: treating the README's 200-300% / 40% figures as guarantees; the
  README marks them as internal-team estimates.

## 3. django/django

> Status: FETCHED. README.rst (2.2 KB) and CONTRIBUTING.rst (1.1 KB) from
> branch main plus repo page metadata, fetched 2026-12-07.

### 3.1 What it is (repo-derived facts only)

- (README) "Django is a high-level Python web framework that encourages
  rapid development and clean, pragmatic design."
- (repo page metadata) GitHub describes it as "The Web framework for
  perfectionists with deadlines."; default branch `main`.
- (README) All documentation lives in the repo's `docs` directory and
  online, with a recommended reading order: install, then the tutorials "in
  order", then deployment, topical guides, HOWTOs, and the reference.
- (README) "Docs are updated rigorously. If you find any problems in the
  docs, or think they should be clarified in any way, please take 30
  seconds to fill out a ticket."
- (README) Contribution entry points: the contributing docs at
  docs.djangoproject.com/en/dev/internals/contributing/, and test-suite
  instructions in docs/internals/contributing/writing-code/unit-tests.txt.
- (README) Sustainability note: "Django's development depends on your
  contributions" and the project asks dependent users to support the
  Django Software Foundation.
- (CONTRIBUTING) Django welcomes "Code patches", "Documentation
  improvements", and "Bug reports and patch reviews".

### 3.2 What it enforces

- (CONTRIBUTING) A hard triage rule: "**Warning: non-trivial pull requests
  (anything more than fixing a typo) without Trac tickets will be
  closed!**"
- (CONTRIBUTING) Trac, not GitHub issues, is the tracker: "Django uses Trac
  to keep track of bugs, feature requests, and associated patches because
  GitHub doesn't provide adequate tooling for its community."
- (README) Documentation quality is treated as part of the product, with a
  ticket channel for doc defects.
- (general) Application-level contract (docs): projects are split into
  apps; models declare schema and are migrated via `makemigrations`/
  `migrate`; requests flow URL dispatcher -> view -> (form/serializer
  validation) -> ORM; templates render server-side HTML; the admin is
  generated from models; `settings.py` separates configuration per
  environment.
- (general) The framework's security defaults (ORM parameterization, CSRF
  middleware, template auto-escaping) are enabled unless explicitly turned
  off, which is why disabling them requires justification in review.

### 3.3 Patterns worth copying

Good: fat models with explicit services, forms for validation, migrations
for schema changes.

```python
class Order(models.Model):
    sku = models.CharField(max_length=64)
    qty = models.PositiveIntegerField()
    shipped = models.BooleanField(default=False)

    def ship(self):
        if self.shipped:
            raise DomainError("already shipped")
        self.shipped = True
        self.save(update_fields=["shipped"])

class ShipForm(forms.ModelForm):
    class Meta:
        model = Order
        fields = ["id"]

def ship_order(request, order_id: int):
    order = get_object_or_404(Order, pk=order_id)
    order.ship()                                  # domain rule in the model
    return redirect("order-detail", order_id)
```

Bad: string-built SQL and view-level spaghetti.

```python
# BAD
def ship_order(request, order_id):
    cursor = connection.cursor()
    cursor.execute(
        "UPDATE orders SET shipped=1 WHERE id = %s" % request.GET["id"]
    )                                             # SQL injection via %s
    order = Order.objects.get(id=order_id)        # duplicated fetch
    order.shipped = True                          # no save(), silent bug
    messages.success(request, "ok")
```

Notes: always use the ORM or parameterized queries; put multi-model
operations in model methods or service functions inside a transaction;
validate with forms/serializers rather than `request.POST` poking; keep
templates for presentation only.

### 3.4 Laws and principles it embodies

- Server/client state split: Django is the server half and often the whole
  app; when a Collestro task pairs Django with a JS frontend, the split
  line is the JSON API layer (DRF or ninja), not the ORM (general).
- Strict types: Python typing plus model fields give schema truth at the
  persistence layer; type hints in views/services are Collestro's
  expectation even though the README does not mandate them (general).
- Error states: `Http404`, `get_object_or_404`, and template-level error
  pages are the built-in failure vocabulary; unhandled exceptions map to
  500 pages with logged tracebacks (general).
- Accessibility: server-rendered templates make a11y a template-authoring
  concern; form helpers render labels and aria attributes, so use them
  instead of hand-writing inputs (general).
- Documentation as law: "Docs are updated rigorously" plus the ticket
  channel (README) encode docs-are-code discipline.
- Process law: ticket-before-PR triage (CONTRIBUTING) keeps review
  attention allocated deliberately.

### 3.5 How to apply it in a Collestro web task

- Reach for Django when the task needs an entire product surface: auth,
  admin, ORM, migrations, templates, and a JSON API in one codebase.
- Prefer Django for content-like, form-heavy, admin-heavy products; prefer
  FastAPI for pure service APIs with typed contracts.
- Do NOT reach for it when the task is a microservice with a handful of
  endpoints and no admin/ORM needs; Flask or FastAPI is lighter.
- Follow the migration discipline: never edit models without a migration;
  never edit applied migrations; review migration output in PRs.
- When the task says "perfectionists with deadlines", read it as the
  project's own promise: batteries included, pragmatic defaults, and docs
  that are meant to be trusted.

### 3.6 Verification and common mistakes

- Verify: `python -m pytest` (or `manage.py test`) green; `manage.py
  makemigrations --check --dry-run` shows no drift; `manage.py check
  --deploy` run with production settings; templates smoke-tested for
  labels/alt text.
- Mistake: building SQL with string formatting instead of ORM or params.
- Mistake: forgetting migrations after model changes, or hand-editing
  applied ones.
- Mistake: business rules only in views, so management commands and admin
  actions bypass them.
- Mistake: disabling CSRF or template auto-escaping locally and letting it
  leak into production settings.
- Mistake: submitting a non-trivial PR without a Trac ticket; per
  CONTRIBUTING it will be closed.

## 4. pallets/flask

> Status: FETCHED. README.md (1.6 KB) from branch main plus repo page
> metadata, fetched 2026-12-07.

### 4.1 What it is (repo-derived facts only)

- (README) "Flask is a lightweight WSGI web application framework. It is
  designed to make getting started quick and easy, with the ability to
  scale up to complex applications."
- (README) Lineage: "It began as a simple wrapper around Werkzeug and
  Jinja, and has become one of the most popular Python web application
  frameworks."
- (README) Philosophy of choice: "Flask offers suggestions, but doesn't
  enforce any dependencies or project layout. It is up to the developer to
  choose the tools and libraries they want to use."
- (README) Extension ecosystem: "There are many extensions provided by the
  community that make adding new functionality easy."
- (README) The canonical example is deliberately small: an `app.py` with
  `@app.route("/")` returning "Hello, World!", run with `flask run`.
- (repo page metadata) GitHub describes it as "The Python micro framework
  for building web applications."; default branch `main`.
- (README) Maintained by the Pallets organization (which also develops
  Werkzeug and Jinja); contributions are routed to Pallets' contributing
  documentation.

### 4.2 What it enforces

- (README) Minimal enforcement as a design stance: suggestions, not
  mandates - no required dependencies beyond the core, no prescribed
  project layout.
- (README) WSGI as the runtime contract; the framework expects a WSGI
  server in front of it in production.
- (general) Application-level contract (docs): routing via decorators
  (`@app.route`), request context globals (`request`, `g`) that are
  actually per-request proxies, Jinja templates with autoescaping,
  blueprints for modular structure, `before/after_request` hooks, and
  `app.errorhandler` for failure mapping.
- (general) Configuration discipline: `app.config` from object/env/files;
  the docs warn against shipping dev defaults (debug mode, secret keys)
  because the built-in server and defaults are explicitly not production
  features.

### 4.3 Patterns worth copying

Good: application factory, blueprints, centralized error handlers.

```python
def create_app(config: str = "config.Default") -> Flask:
    app = Flask(__name__)
    app.config.from_object(config)
    register_blueprints(app)                 # api, web, health
    register_error_handlers(app)

    @app.errorhandler(DomainError)
    def domain_error(err):
        return {"error": str(err)}, 400

    return app
```

Bad: module-level app sprawl and silent failure mapping.

```python
# BAD
app = Flask(__name__)                     # import-time singleton, hard to test
app.config["SECRET_KEY"] = "dev"          # default secret shipped to prod

@app.errorhandler(Exception)
def swallow(err):
    return "error", 200                   # all errors -> 200 with a string
```

Notes: use the factory pattern so tests can build configured apps; split
routes into blueprints per feature; map exceptions to status codes in
errorhandlers, never return 200 for failures; keep the secret key in
environment configuration; run production traffic under a real WSGI server
(gunicorn/uwsgi), not `flask run`.

### 4.4 Laws and principles it embodies

- Explicitness over enforcement: the README's "suggestions, but doesn't
  enforce" is the project's law of least constraint; Collestro's corollary
  is that Flask projects must state their own conventions in-repo
  (README + general).
- Server/client state split: Flask typically renders server-side (Jinja)
  or serves JSON to a JS app; either way, session/cookie state stays
  server-defined and signed (general).
- Strict types: optional via typing and extensions (pydantic/marshmallow);
  untyped Flask handlers are common, so Collestro expects type hints plus
  schema validation at boundaries (general).
- Error states: `errorhandler` registration is the sanctioned pattern;
  consistent JSON error envelopes are a project-level convention Flask
  will not impose for you (general).
- Performance budgets: the framework's job is to stay light; budgets live
  in the app (caching, query counts), not the framework (general).

### 4.5 How to apply it in a Collestro web task

- Reach for Flask when the task needs a small API or a server-rendered
  site without Django's batteries, or when integrating into an existing
  minimal Python service.
- Impose structure deliberately: factories, blueprints, and a `config/`
  hierarchy, because the framework will not impose them for you.
- Do NOT reach for it when the task needs admin, auth, ORM, and migrations
  out of the box (Django), or a typed-contract-first API (FastAPI).
- Do NOT let "micro" mean "no architecture"; the README's scaling promise
  ("scale up to complex applications") assumes you bring it.
- Pair Jinja templates with the accessibility checklist (labels, alt text,
  landmarks) since server rendering makes a11y straightforward here.

### 4.6 Verification and common mistakes

- Verify: `pytest` with factory-built apps; run under gunicorn in staging;
  assert error handlers return proper status codes; check templates for
  autoescaping warnings and label coverage.
- Mistake: mutating module-level state per request; Flask's request
  context exists precisely to avoid that.
- Mistake: shipping debug=True or a committed SECRET_KEY.
- Mistake: one giant `app.py` with no blueprints, becoming untestable.
- Mistake: returning 200 with an error body; clients cannot distinguish
  success from failure.
- Mistake: blocking long tasks inside request handlers instead of a queue
  or background worker.


## 5. expressjs/express

> Status: FETCHED. Readme.md (10.4 KB, note the casing) from branch master
> plus repo page metadata, fetched 2026-12-07.

### 5.1 What it is (repo-derived facts only)

- (README) "Fast, unopinionated, minimalist web framework for Node.js."
- (repo page metadata) The GitHub description matches that line; default
  branch `master`.
- (README) Stated features: "Robust routing"; "Focus on high performance";
  "Super-high test coverage"; "HTTP helpers (redirection, caching, etc)";
  "View system supporting 14+ template engines"; "Content negotiation";
  "Executable for generating applications quickly".
- (README) Runtime requirement: "Node.js 18 or higher is required."
- (README) Philosophy section: "The Express philosophy is to provide small,
  robust tooling for HTTP servers, making it a great solution for single
  page applications, websites, hybrids, or public HTTP APIs."
- (README) "Express does not force you to use any specific ORM or template
  engine. With support for over 14 template engines via
  @ladjs/consolidate, you can quickly craft your perfect framework."
- (README) Governance is visible in the README itself: a Technical
  Committee (TC) and Triagers roster, GitHub Discussions for development
  topics, and an OpenSSF Scorecard badge.
- (README) A "PROTIP" points to the migration guide to v5, and the
  generator (`express(1)`) is documented for quick app scaffolding.

### 5.2 What it enforces

- (README) Minimalism as a contract: robust routing, HTTP helpers, content
  negotiation, and a view layer - and deliberately nothing else; ORMs and
  template engines are user choices.
- (README) Node.js floor of 18 pins the JS feature set consumers may rely
  on.
- (general) Middleware contract (docs): every request flows through an
  ordered chain of `(req, res, next)` functions; a middleware that does not
  call `next()` or respond ends the request; error middleware takes
  `(err, req, res, next)` and must be registered last; routers mount at
  paths and compose the chain per route.
- (general) The framework stays silent about validation, auth, and
  persistence; those arrive as middleware/libraries, which is why
  Collestro review checklists for Express focus on what the project added
  around the core.

### 5.3 Patterns worth copying

Good: modular routers, one error handler, async errors forwarded.

```javascript
// routes/orders.js
import { Router } from "express";

export function orderRouter(repo) {
  const r = Router();
  r.get("/:id", async (req, res, next) => {
    try {
      const order = await repo.find(req.params.id);
      if (!order) return res.status(404).json({ error: "not found" });
      res.json(order);
    } catch (err) {
      next(err);                       // forward to error middleware
    }
  });
  return r;
}

// app.js
app.use("/orders", orderRouter(repo));
app.use((err, req, res, next) => {       // registered last
  log.error(err);
  res.status(err.status || 500).json({ error: "internal error" });
});
```

Bad: silent async failures and scattered status codes.

```javascript
// BAD
app.get("/orders/:id", async (req, res) => {
  const order = await repo.find(req.params.id); // rejection -> unhandled
  res.json(order);                              // crashes the request
});
app.get("/orders/:id/ship", (req, res) => {
  if (!req.user) res.json({ error: "no auth" }); // 200 for auth failure
  shipOrder(req.params.id);
  res.send("ok");                               // send after async work
});
```

Notes: wrap async handlers (try/catch with `next(err)`, or a small
`asyncHandler` helper) since Express does not catch promise rejections for
you in all versions; register exactly one terminal error middleware;
centralize response envelopes; validate inputs at the boundary with a
schema layer before touching the domain.

### 5.4 Laws and principles it embodies

- Server/client state split: Express is a transport layer; Collestro
  treats it as the server boundary that renders HTML (SSR pass-through for
  frontend frameworks, via adapters) or emits JSON for client apps
  (general).
- Strict types: nothing in the framework enforces types; TypeScript with
  typed request handlers (or a typed layer like Hono/Nest) is the
  Collestro expectation on top of Express (general).
- Error states: the `(err, req, res, next)` chain is the official failure
  path; an app without a terminal error handler is incomplete by
  definition (general).
- Performance budgets: "Focus on high performance" is a stated feature
  (README); budgets in practice come from middleware discipline (gzip,
  caching headers, minimal per-request work).
- Unopinionated composition: "you can quickly craft your perfect
  framework" (README) means the project owns its conventions; Collestro
  asks for those conventions to be written down.

### 5.5 How to apply it in a Collestro web task

- Reach for Express when an existing Node service already uses it, when a
  task needs a tiny JSON API with zero ceremony, or when serving an SSR
  framework's output behind an adapter.
- Do NOT reach for it for new mid-size services that want structure,
  DI, and validation out of the box (Nest), or edge-first deployments
  (Hono).
- Keep the middleware chain shallow and ordered; each layer should have
  one job (auth -> validation -> handler).
- When a task mixes SSR and APIs, decide early whether Express owns
  rendering or merely proxies it; mixing both responsibilities in one app
  blurs the server/client split.
- Pin Node >= 18 in engines and CI to honor the README requirement.

### 5.6 Verification and common mistakes

- Verify: `npm test` (the project's own suite is famously high-coverage;
  mirror that for your app); load-test the main route; assert the error
  middleware returns 5xx without leaking stack traces.
- Mistake: async handlers without try/catch -> unhandled rejections and
  hung requests.
- Mistake: responding twice (send inside a callback after `res.json`).
- Mistake: registering error middleware before routes, so it never runs.
- Mistake: using 200 for errors, or leaking `err.stack` to clients.
- Mistake: mounting body parsers after routes, leaving `req.body`
  undefined.

## 6. nestjs/nest

> Status: FETCHED. Readme.md (16.7 KB, capital-R casing) from branch master
> plus repo page metadata and CONTRIBUTING.md (14.3 KB), fetched 2026-12-07.

### 6.1 What it is (repo-derived facts only)

- (README) "A progressive Node.js framework for building efficient and
  scalable server-side applications, from a small API in one file to
  enterprise-grade systems."
- (README) "Nest is a TypeScript framework for building backends on
  Node.js... It gives an application modules, dependency injection, and one
  place each for validation, authentication and error handling, so a
  project keeps its shape as it grows."
- (README) Runtime options: "It runs on Express, Fastify or Node's own
  `node:http`".
- (README) A performance claim with numbers: "On `node:http`, through the
  `NodeAdapter`, Nest handles about 3% fewer requests per second than plain
  Fastify and about 50% more than Express", with a benchmark link in the
  docs.
- (README) Quick start is one command (`npx @nestjs/cli new my-api`), and a
  whole app can be a single file with `@Controller`/`@Get` and
  `NestFactory.create`.
- (README) First-party packages cover most backend needs: authentication,
  authorization, mail, storage, i18n, ORMs (typeorm, drizzle, mongoose,
  sequelize), resilience (retries, timeouts, circuit breakers),
  idempotency keys, transactional outbox, webhooks, locks, workflows,
  queues/scheduling, GraphQL, WebSockets, microservices, OpenAPI,
  configuration, caching, rate limiting, and health checks.
- (README) Migration recipes: "From Express, one route at a time or all at
  once", from Fastify keeping plugins, and "As the backend of a Next.js
  app".
- (README) Agent support is built in: docs are "available as markdown, with
  an index at docs.nestjs.com/llms.txt"; `nest new` projects "come with an
  `AGENTS.md`"; official agent skills install via `npx @nestjs/skills add`.

### 6.2 What it enforces

- (README) An architecture-first stance: "Nest aims to provide an
  application architecture out of the box which allows for effortless
  creation of highly testable, scalable, and loosely coupled and easily
  maintainable applications. The architecture is heavily inspired by
  Angular."
- (README) Modules + DI as the organizing rule; controllers, providers,
  and one place each for validation, authentication, and error handling.
- (README) Decorator metadata is load-bearing: "The Nest CLI compiles it
  with the decorator metadata that constructor injection by type and
  ValidationPipe rely on. Tools that don't emit that metadata, such as
  `tsx`, leave injected dependencies undefined."
- (CONTRIBUTING) Commit messages are strictly formatted: header/body/footer,
  no line over 100 characters, types like `fix(core): ...`, scopes named
  after packages, `BREAKING CHANGE:` footers, and a defined `revert:`
  format - because "we use the git commit messages to generate the Nest
  change log".
- (CONTRIBUTING) "All features or bug fixes must be tested by one or more
  specs (unit tests)."; the test tooling needs Node.js 22.12 or newer
  (published packages support Node >= 20); integration tests require
  Docker.

### 6.3 Patterns worth copying

Good: module boundaries, DTO validation, typed providers.

```typescript
@Module({ providers: [OrdersService], controllers: [OrdersController] })
export class OrdersModule {}

@Controller("orders")
export class OrdersController {
  constructor(private readonly orders: OrdersService) {}

  @Post()
  @HttpCode(201)
  create(@Body() dto: CreateOrderDto): Promise<OrderDto> {
    return this.orders.create(dto);        // validated by global pipe
  }
}

// main.ts
app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
```

Bad: controllers as service layers and unvalidated bodies.

```typescript
// BAD
@Post("orders")
async create(@Body() body: any) {              // any body, no DTO
  const user = await this.db.query("SELECT ..."); // controller owns SQL
  await this.mailer.send(...);                 // controller owns side effects
  await this.orders.create(body);              // validation happens nowhere
  return { ok: true };
}
```

Notes: one module per domain area; controllers translate HTTP to service
calls; services own domain logic and persistence via repository providers;
DTOs + ValidationPipe with `whitelist: true` strip unknown fields; use
exception filters for error envelopes; wire OpenAPI via `@nestjs/swagger`
so the contract stays generated.

### 6.4 Laws and principles it embodies

- Architecture as the product: the README's philosophy line names "the
  architecture" as the unsolved problem Nest exists to solve; DI + modules
  are the law (README).
- Strict types: TypeScript-first, with DI and ValidationPipe depending on
  emitted decorator metadata (README), so "just run with tsx" is a real
  correctness hazard, not a style choice.
- Error states: "one place each for validation, authentication and error
  handling" (README) makes failure handling a designed layer.
- Server/client state split: Nest is explicitly positioned as the backend
  of a Next.js app (migration recipe), i.e., the server half of Collestro's
  split with a documented handoff path (README).
- Performance budgets: the NodeAdapter benchmark (README) frames runtime
  choice (Express vs Fastify vs node:http) as a budget decision.
- Test law: every fix/feature needs specs (CONTRIBUTING).

### 6.5 How to apply it in a Collestro web task

- Reach for Nest when a Node backend will grow beyond a handful of
  endpoints, when multiple teams share one service, or when the task asks
  for DI, queues, websockets, or microservices with first-party support.
- Reach for it specifically as a Next.js backend when the task pairs SSR
  frontend with a structured API (the README documents that recipe).
- Do NOT reach for it for tiny scripts or single-endpoint prototypes; the
  module/DI ceremony outweighs the benefit.
- Do NOT run the built app with plain `tsx`/`swc` configs that drop
  decorator metadata; use the Nest CLI build or matching tsconfig settings.
- Enable the global ValidationPipe on day one; retrofitting validation into
  an untyped API is a painful migration.

### 6.6 Verification and common mistakes

- Verify: `npm run lint`, `npm run test` (unit) and, when integration
  suites exist, Docker-based runs; e2e tests via the CLI template; OpenAPI
  document diffed against the agreed contract.
- Mistake: `any`-typed DTOs; the pipe cannot validate what types do not
  declare.
- Mistake: business logic in controllers; controllers are adapters, not
  services.
- Mistake: circular module dependencies instead of extracting a shared
  module.
- Mistake: disabling `whitelist` and passing raw bodies into services.
- Mistake: ignoring the 100-character commit rule; the changelog generator
  depends on the format.

## 7. honojs/hono

> Status: FETCHED. README.md (3.7 KB) from branch main plus repo page
> metadata, fetched 2026-12-07.

### 7.1 What it is (repo-derived facts only)

- (README) "Hono - means flame in Japanese - is a small, simple, and
  ultrafast web framework built on Web Standards. It works on any
  JavaScript runtime: Cloudflare Workers, Fastly Compute, Deno, Bun,
  Vercel, AWS Lambda, Lambda@Edge, and Node.js."
- (README) Motto: "Fast, but not only fast."
- (repo page metadata) GitHub description: "Web framework built on Web
  Standards"; default branch `main`.
- (README) Stated features: **Ultrafast** ("The router `RegExpRouter` is
  really fast. Not using linear loops"); **Lightweight** ("The `hono/tiny`
  preset is under 12kB. Hono has zero dependencies and uses only the Web
  Standard API"); **Multi-runtime** ("The same code runs on all platforms");
  **Batteries Included** ("built-in middleware, custom middleware, and
  third-party middleware"); **Delightful DX** ("Super clean APIs.
  First-class TypeScript support. Now, we've got 'Types'.")
- (README) The canonical example is three lines of handler code plus
  `export default app`, matching the Workers export convention.
- (README) Four router implementations are credited by name (RegExpRouter,
  SmartRouter, LinearRouter, PatternRouter); docs live at hono.dev; a
  migration guide is kept in docs/MIGRATION.md; MIT licensed.

### 7.2 What it enforces

- (README) Web-standard APIs only: zero dependencies and the Web Standard
  API as the platform surface, which is what makes the same code portable
  across runtimes.
- (README) Smallness as a budget: the `hono/tiny` preset under 12kB sets an
  explicit size expectation.
- (README) Typed handlers: first-class TypeScript support, including the
  "Types" RPC-style helper, so request/response shapes flow through the
  client as types.
- (general) Application contract (docs): handlers receive a single context
  `c` with `c.req`, `c.env`, `c.json()`, `c.text()`; middleware is composed
  with `app.use` (path-scoped) or inline; validators (`@hono/zod-validator`)
  turn schemas into typed inputs; the export-default style is required on
  Workers; Node deployments use adapters.
- (general) Runtime honesty: Node-only APIs (fs, some crypto) do not exist
  on edge runtimes; portable apps stick to Web APIs and runtime-conditional
  code is quarantined.

### 7.3 Patterns worth copying

Good: typed validators, middleware scoping, portable handlers.

```typescript
import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";

const app = new Hono();

const orderSchema = z.object({ sku: z.string().min(3), qty: z.number().int().positive() });

app.use("/api/*", authMiddleware());
app.post("/api/orders", zValidator("json", orderSchema), (c) => {
  const { sku, qty } = c.req.valid("json");      // typed + validated
  return c.json({ id: createOrder(sku, qty) }, 201);
});

export default app;
```

Bad: node-only assumptions and untyped bodies.

```typescript
// BAD
app.post("/api/orders", async (c) => {
  const body = await c.req.json() as any;        // no schema
  const cfg = JSON.parse(readFileSync("cfg.json", "utf8")); // fs: not on Workers
  await heavyCpuHash(body);                      // CPU-bound work on edge
  return c.json({ ok: true });
});
```

Notes: validate with schemas at the boundary; keep handlers Web-API-only;
put long/CPU work on a queue or a Node service, not in an edge handler;
use the environment binding (`c.env`) for secrets and KV/R2/D1 access;
test on at least two runtimes when claiming portability.

### 7.4 Laws and principles it embodies

- Performance budgets: ultrafast routing and the 12kB tiny preset (README)
  are explicit budgets; edge runtimes add CPU/time ceilings, so Collestro
  budgets include "time per request" not just bytes.
- Strict types: first-class TS with typed request/response inference
  (README) makes the handler chain the type boundary.
- Server/client state split: Hono commonly serves the API consumed by
  frontend apps, or SSR inside full-stack frameworks; its typed client
  keeps the two sides in sync (general).
- Error states: middleware-order error handling and helpers like
  `c.json({}, 500)` keep failure responses uniform; on edge runtimes a
  thrown error surfaces as a bare 500 unless caught (general).
- Portability as law: "The same code runs on all platforms" (README);
  runtime-specific code must be isolated, not sprinkled.

### 7.5 How to apply it in a Collestro web task

- Reach for Hono when the task targets Cloudflare Workers/Deno/Bun, or
  when a tiny, fast JSON API with strong types is wanted on Node as well.
- Reach for it for API routes inside edge-deployed frontend apps; the
  export-default style plugs into Workers directly.
- Do NOT reach for it when the task needs Node-native libraries (fs,
  native drivers) without an adapter story, or when the team standardizes
  on Express/Nest middleware ecosystems.
- Keep per-request work small and off-CPU; edge runtimes reward I/O-bound
  handlers and punish CPU-bound ones.
- Prefer `hono/tiny` and lazy middleware imports when the bundle budget is
  tight.

### 7.6 Verification and common mistakes

- Verify: `vitest` (or the runtime's test runner) against handlers via
  `app.request()`; deploy-preview smoke tests on the actual runtime; check
  the 4xx/5xx envelope for invalid bodies and thrown errors.
- Mistake: Node-only imports creeping in; CI should type-check per
  runtime target.
- Mistake: untyped `as any` bodies; the validator exists to prevent this.
- Mistake: CPU-heavy handlers on edge runtimes; move them off the edge.
- Mistake: forgetting `export default app` on Workers, deploying an app
  that never routes.
- Mistake: assuming middleware order is forgiving; a late `app.use("*")`
  auth middleware leaves earlier routes unprotected.

## 8. laravel/laravel

> Status: FETCHED. README.md (3.7 KB) from branch 13.x plus repo page
> metadata, fetched 2026-12-07.

### 8.1 What it is (repo-derived facts only)

- (README) "Laravel is a web application framework with expressive, elegant
  syntax. We believe development must be an enjoyable and creative
  experience to be truly fulfilling. Laravel takes the pain out of
  development by easing common tasks used in many web projects."
- (repo page metadata) The GitHub description continues that sentence:
  "...freeing you to create without sweating the small things."; default
  branch is `13.x`.
- (README) Enumerated capabilities: a "Simple, fast routing engine"; a
  "Powerful dependency injection container"; "Multiple back-ends for
  session and cache storage"; an "Expressive, intuitive database ORM"
  (Eloquent); "Database agnostic schema migrations"; "Robust background job
  processing" (queues); "Real-time event broadcasting".
- (README) "Laravel is accessible, powerful, and provides tools required
  for large, robust applications."
- (README) Learning claims: "the most extensive and thorough documentation
  and video tutorial library of all modern web application frameworks",
  plus Laracasts videos and Laravel Learn walkthroughs.
- (README) Agentic positioning: "Laravel's predictable structure and
  conventions make it ideal for AI coding agents like Claude Code, Cursor,
  and GitHub Copilot. Install Laravel Boost to supercharge your AI
  workflow", with Boost described as providing "15+ tools and skills".
- (README) Security reporting goes by email to the project author, with
  the promise "All security vulnerabilities will be promptly addressed."

### 8.2 What it enforces

- (README) Conventions as the product: routing, container, ORM, migrations,
  queues, and broadcasting are named as the framework's provided answers,
  i.e., the intended path for each concern.
- (README) Predictability is explicit: "predictable structure and
  conventions" is stated as the reason agents work well with Laravel.
- (general) Application contract (docs): requests hit `routes/web.php` or
  `routes/api.php`; controllers stay thin; Form Request classes carry
  validation rules; Eloquent models declare relations and casts; migrations
  are the only sanctioned schema changes; queueable jobs handle async work;
  the container resolves dependencies by type-hint.
- (general) The framework expects its guardrails: mass-assignment
  protection (`$fillable`/`$guarded`), CSRF middleware for web routes, and
  Eloquent parameter binding all default on; bypassing them is a review
  event, not a style choice.

### 8.3 Patterns worth copying

Good: form request validation, Eloquent relations, queueable jobs.

```php
class StoreOrderRequest extends FormRequest
{
    public function rules(): array
    {
        return ["sku" => ["required", "string", "min:3"], "qty" => ["required", "integer", "min:1"]];
    }
}

class Order extends Model
{
    public function items(): HasMany { return $this->hasMany(OrderItem::class); }
}

class ShipOrder implements ShouldQueue
{
    public function handle(ShippingService $shipping): void
    {
        $shipping->dispatch($this->order);     // retries handled by queue
    }
}
```

Bad: raw queries with interpolation and fat controllers.

```php
// BAD
public function store(Request $request)
{
    $sku = $request->input("sku");
    DB::insert("INSERT INTO orders (sku, qty) VALUES ('$sku', {$request->qty}");
    // SQL injection + syntax error + no validation
    Mail::raw("order placed", function ($m) use ($sku) { ... }); // sync, blocks request
}
```

Notes: validate with Form Requests; let Eloquent bind parameters; move
slow work (mail, exports) into queued jobs; scope queries with relations
and query builder instead of string SQL; keep controllers as adapters
between HTTP and domain services.

### 8.4 Laws and principles it embodies

- Server/client state split: Laravel can render Blade views (full-stack
  server state) or serve APIs for Inertia/Vue/React frontends; either way,
  sessions, auth, and queues stay server-side (general).
- Strict types: PHP type hints plus Eloquent casts and typed containers
  are the modern norm; the framework's DI works best with declared types
  (general).
- Error states: the exception handler maps exceptions to responses; report
  vs render separation keeps logs and user-facing errors distinct
  (general).
- Accessibility: Blade templates are fully server-rendered, so semantic
  HTML and form helpers carry the a11y load (general).
- Developer experience as a principle: "development must be an enjoyable
  and creative experience" (README) is stated intent, backed by docs and
  video investment.
- Agentic readiness: Boost + "predictable structure and conventions"
  (README) formalize machine-friendly consistency as a project value.

### 8.5 How to apply it in a Collestro web task

- Reach for Laravel when a task needs a full product backend with auth,
  ORM, queues, and mail, or when a Blade/Inertia frontend ships in the
  same codebase.
- Follow the convention map: routes -> controllers -> form requests ->
  models -> jobs; deviations need a stated reason.
- Do NOT reach for it for a single small JSON endpoint or when PHP is not
  the team language.
- Do NOT write raw string SQL; query builder or Eloquent covers real
  needs, and raw SQL is an injection risk.
- Use migrations for every schema change and `php artisan migrate:status`
  in CI to prove drift-free deploys.

### 8.6 Verification and common mistakes

- Verify: `php artisan test` green; `php artisan migrate:status` shows all
  migrations run; queued jobs processed in a worker during staging checks;
  request validation covered by feature tests.
- Mistake: interpolating variables into SQL; use bindings.
- Mistake: skipping `$fillable` and mass-assigning request data.
- Mistake: doing slow work synchronously (mail, PDF export) in requests.
- Mistake: editing applied migrations instead of adding new ones.
- Mistake: swallowing exceptions in the handler and returning 200s.


## 9. symfony/symfony

> Status: FETCHED. README.md (4.1 KB) and CONTRIBUTING.md (1.0 KB) from
> branch 8.3 plus repo page metadata, fetched 2026-12-07.

### 9.1 What it is (repo-derived facts only)

- (README) "Symfony is a PHP framework for web and console applications and
  a set of reusable PHP components. Symfony is used by thousands of web
  applications and most of the popular PHP projects."
- (repo page metadata) GitHub description: "The Symfony PHP framework";
  default branch `8.3` (a release branch, not main/master).
- (README) Release policy: "Symfony follows the semantic versioning
  strictly, publishes 'Long Term Support' (LTS) versions and has a release
  process that is predictable and business-friendly."
- (README) Documentation map: Getting Started guide, the Symfony Demo
  application, "Symfony The Fast Track" book, Guides and Tutorials,
  Components docs, and a dedicated Best Practices reference.
- (README) Governance: a Code of Conduct with a named CARE Team, a security
  disclosure procedure, a Core Team list, and corporate sponsors (TYPO3,
  Mailtrap, Shopware) listed per release ("Symfony 8.2 is backed by").
- (CONTRIBUTING) Contribution docs are enumerated as separate guides:
  reviewing issues/PRs, reporting a bug, submitting a patch, running
  Symfony tests, the Backwards Compatibility Promise, Coding Standards, and
  Conventions.

### 9.2 What it enforces

- (README + CONTRIBUTING) Backwards compatibility is policy, not habit: the
  "Backwards Compatibility Promise" is a named document every contributor
  is pointed to.
- (README) Strict semver plus LTS windows make upgrade cadence a contract
  with business users.
- (CONTRIBUTING) Coding standards and conventions are external, named
  documents; contributors are expected to read them before patching.
- (general) Application contract (docs): services are wired in
  `services.yaml` with autowiring; controllers return Response objects or
  attribute-described endpoints; Twig renders HTML; forms, validation
  constraints, Messenger (async), and Doctrine ORM integrate as components;
  the dependency container is central - services are plain classes with
  constructor injection.
- (general) Console commands (`bin/console`) are first-class alongside
  HTTP, matching the "web and console applications" description.

### 9.3 Patterns worth copying

Good: services with constructor injection, validation constraints, Twig
for presentation.

```php
final class OrderShipper
{
    public function __construct(
        private OrderRepository $orders,
        private MessengerBus $bus,
    ) {}

    public function ship(int $orderId): void
    {
        $order = $this->orders->find($orderId)
            ?? throw new NotFoundHttpException("order missing");
        $order->markShipped();
        $this->bus->dispatch(new OrderShipped($orderId));
    }
}
```

Bad: container-aware god classes and logic in templates.

```php
// BAD
class OrderManager
{
    public function __construct(private ContainerInterface $c) {}

    public function ship(Request $r): Response
    {
        $mailer = $this->c->get(Mailer::class);   // service locator
        $twig  = $this->c->get("twig");
        return new Response($twig->render("order/ship.twig", [
            "total" => $r->request->get("total") * 1.19,  // domain math in view layer
        ]));
    }
}
```

Notes: inject exact dependencies instead of the container (service
locator hides the graph); keep templates free of arithmetic and
authorization decisions; declare validation as constraints on DTOs;
dispatch slow work through Messenger; lean on the Best Practices doc for
bundle/config structure when a task starts a new app.

### 9.4 Laws and principles it embodies

- Strict types: typed constructor injection plus validation constraints
  make service boundaries explicit; PHP declarations carry the contract
  (general, supported by the Coding Standards doc reference).
- Server/client state split: Symfony serves Twig-rendered pages or JSON
  APIs (API Platform sits on it); either way the container, Doctrine, and
  Messenger are server-side truth (general).
- Error states: exception-to-response mapping via the framework kernel and
  per-exception listeners; NotFoundHttpException-style typed failures keep
  status codes semantic (general).
- Performance budgets: component-level composition (use only what you
  wire) plus prod cache warmup define the budget model (general).
- Stability as law: strict semver, LTS, and the BC Promise (README) are
  the project's core promise to consumers.
- Community governance: Code of Conduct, CARE Team, disclosure procedure
  (README) formalize conduct and security channels.

### 9.5 How to apply it in a Collestro web task

- Reach for Symfony when a PHP task demands long-term maintainability,
  strict releases, or a component-only usage (take Messenger/Twig without
  the full framework).
- Start new apps from the documented structure and Best Practices rather
  than inventing a layout; the framework's conventions are its value.
- Do NOT reach for it when a tiny script-like API suffices (plain PHP or a
  microframework), or when the team has no PHP experience.
- Respect the BC promise in your own module boundaries: deprecate before
  removing, document transitions.
- Prefer attributes and autowiring over manual container wiring for
  readability.

### 9.6 Verification and common mistakes

- Verify: `php bin/phpunit` per the Running Symfony Tests guide; `bin/console
  lint:twig` and `lint:container` (flags missing services); `bin/console
  debug:router` to review the route table in PRs.
- Mistake: injecting the container instead of concrete services.
- Mistake: domain logic in Twig templates or controllers.
- Mistake: bypassing validation constraints with raw `$_POST`-style access.
- Mistake: upgrading across LTS boundaries without reading the BC/upgrade
  notes.
- Mistake: assuming patch releases change behavior; with strict semver the
  surprise is usually a mis-declared dependency.

## 10. golang/go

> Status: FETCHED. README.md (1.5 KB) and CONTRIBUTING.md (1.3 KB) from
> branch master plus repo page metadata, fetched 2026-12-07.

### 10.1 What it is (repo-derived facts only)

- (README) "Go is an open source programming language that makes it easy to
  build simple, reliable, and efficient software."
- (repo page metadata) GitHub description: "The Go programming language";
  default branch `master`.
- (README) Repository identity: "Our canonical Git repository is located at
  https://go.googlesource.com/go. There is a mirror of the repository at
  https://github.com/golang/go."
- (README) License: "the Go source files are distributed under the
  BSD-style license found in the LICENSE file" (unless otherwise noted).
- (README) Contribution path: guidelines at go.dev/doc/contribute; "Note
  that the Go project uses the issue tracker for bug reports and proposals
  only."
- (CONTRIBUTING) Pre-issue etiquette: unsure bug reports go to golang-nuts
  or other forums first, then "it can easily be re-raised in the issue
  tracker".
- (CONTRIBUTING) "The recommended way to file an issue is by running
  `go bug`." Issues must answer five questions (Go version, OS/arch,
  what you did, what you expected, what you saw instead).
- (CONTRIBUTING) Security issues go to security@golang.org per the security
  policy; change proposals follow a dedicated proposal process.

### 10.2 What it enforces

- (README) The language's self-description as law: simple, reliable,
  efficient - Go's features are read through that triple.
- (README + CONTRIBUTING) Strict tracker discipline: bugs and proposals
  only; questions belong in forums.
- (CONTRIBUTING) Reproduction discipline: the five-question issue format
  and `go bug` make reports actionable.
- (general) Language-level contracts (spec and docs): explicit `error`
  returns instead of exceptions; `defer` for cleanup; goroutines plus
  channels for concurrency, coordinated by `context.Context` for
  cancellation; interfaces satisfied structurally (no `implements`);
  exported identifiers capitalized; one canonical formatter (`gofmt`); the
  `go` toolchain covers build, test, vet, and modules.
- (general) HTTP expectations: `net/http` handlers receive
  `*http.Request`/`http.ResponseWriter`; servers wrap handlers in
  middleware by function composition; the standard library is the default
  stack for routing, JSON, and templates in small services.

### 10.3 Patterns worth copying

Good: explicit errors, context propagation, table-driven tests.

```go
func FetchOrder(ctx context.Context, client *http.Client, id string) (*Order, error) {
    req, err := http.NewRequestWithContext(ctx, http.MethodGet, ordersURL+"/" + id, nil)
    if err != nil {
        return nil, fmt.Errorf("build request: %w", err)
    }
    resp, err := client.Do(req)
    if err != nil {
        return nil, fmt.Errorf("fetch order %s: %w", id, err) // wrap, don't swallow
    }
    defer resp.Body.Close()
    if resp.StatusCode == http.StatusNotFound {
        return nil, ErrNotFound                 // sentinel errors for domains
    }
    var o Order
    if err := json.NewDecoder(resp.Body).Decode(&o); err != nil {
        return nil, fmt.Errorf("decode order: %w", err)
    }
    return &o, nil
}
```

Bad: ignored errors and context-free goroutines.

```go
// BAD
resp, _ := client.Do(req)                 // error ignored; nil deref later
go func() {
    saveToDB(order)                       // no context, no cancel, leaks on shutdown
}()
json.NewDecoder(resp.Body).Decode(&o)     // decode error discarded
```

Notes: check and wrap every error (`%w` preserves chains); pass `ctx` as
the first argument through call chains; bound goroutine lifetimes with
contexts and WaitGroups; prefer interfaces declared at the consumer side;
run `go vet`, `gofmt`, and the race detector (`go test -race`) as gates.

### 10.4 Laws and principles it embodies

- Strict types: static typing with structural interfaces and explicit
  errors make failure part of every signature; Go's "reliable" claim
  (README) is operationalized by error-visible code.
- Server/client state split: Go services are the server side; the stdlib
  HTTP surface plus `context` defines the request lifecycle and
  cancellation contract between layers (general).
- Error states: `error` values are the law; panics are for programmer
  errors, not control flow; sentinels and wrapping give structured
  failures (general).
- Performance budgets: "efficient software" (README) plus compiler-level
  control make Go the budget-friendly choice for hot paths; budgets are
  still set per service, not assumed.
- Process discipline: forum-first triage, five-question reports, proposal
  process (CONTRIBUTING) encode how a huge project reviews change.

### 10.5 How to apply it in a Collestro web task

- Reach for Go when a task needs a high-throughput service, CLI, or proxy
  with predictable memory/CPU behavior and a single static binary.
- Start with the standard library (`net/http`, `encoding/json`); adopt
  frameworks only when the task names them or routing complexity demands
  it.
- Do NOT reach for it when the task is CRUD-heavy with rich ORM needs or
  rapid prototyping where Python/Node iterate faster.
- Follow the ecosystem etiquette in issues and PRs: reproduction steps
  first (the five questions), then code.
- Keep goroutine ownership explicit: whoever starts one must know how it
  stops.

### 10.6 Verification and common mistakes

- Verify: `go build ./...`, `go vet ./...`, `go test ./... -race`, and
  `gofmt -l .` output empty; benchmarks (`go test -bench`) for hot paths;
  lint via `staticcheck` where available.
- Mistake: ignoring returned errors (`_ =`), the single most common Go
  defect.
- Mistake: sharing state between goroutines without channels or mutexes;
  run the race detector.
- Mistake: goroutine leaks (no cancellation) that pile up under load.
- Mistake: `err != nil` handled by panicking in library code; return
  errors upward instead.
- Mistake: filing "why does X not work" questions on the tracker; per
  CONTRIBUTING that is forum territory.

## 11. tokio-rs/axum

> Status: FETCHED. axum/README.md (5.1 KB; root README.md is a 14-byte
> stub) and CONTRIBUTING.md (12.6 KB) from branch main plus repo page
> metadata, fetched 2026-12-07.

### 11.1 What it is (repo-derived facts only)

- (README) "`axum` is an HTTP routing and request-handling library that
  focuses on ergonomics and modularity."
- (repo page metadata) GitHub description: "HTTP routing and
  request-handling library for Rust that focuses on ergonomics and
  modularity"; default branch `main`.
- (README) High-level features: "Route requests to handlers with a macro
  free API"; "Declaratively parse requests using extractors"; "Simple and
  predictable error handling model"; "Generate responses with minimal
  boilerplate"; "Take full advantage of the tower and tower-http ecosystem
  of middleware, services, and utilities".
- (README) Differentiator: "axum doesn't have its own middleware system but
  instead uses `tower::Service`. This means axum gets timeouts, tracing,
  compression, authorization, and more, for free. It also enables you to
  share middleware with applications written using hyper or tonic."
- (README) Performance stance: "axum is a relatively thin layer on top of
  hyper and adds very little overhead."
- (README) Safety: "This crate uses `#![forbid(unsafe_code)]` to ensure
  everything is implemented in 100% safe Rust."
- (README) Release state is declared upfront: "We are currently working
  towards axum 0.9 so the main branch contains breaking changes. See the
  0.8.x branch for what's released to crates.io."
- (README) MSRV: "axum's MSRV is set by the `rust-version` field in its
  Cargo.toml." The README contains a complete Router/extractor example with
  serde types and a `StatusCode::CREATED` response.

### 11.2 What it enforces

- (README) Macro-free routing: handlers are plain async functions; routes
  are composed with a builder (`Router::new().route(...)`).
- (README) Extractors as the input contract: function arguments
  (`Json<T>`, `Path<T>`, `State<T>`, headers) declaratively parse and type
  the request.
- (README) Tower as the middleware universe: no bespoke middleware layer;
  timeouts, tracing, compression, authorization come from tower/tower-http.
- (README) Safe-Rust policy: `#![forbid(unsafe_code)]` in the crate.
- (README) Explicit release hygiene: breaking changes live on main with a
  stable 0.8.x branch for released work; keep-a-changelog discipline is
  referenced in CONTRIBUTING.
- (CONTRIBUTING) Commit practice: keep changes small within individual
  commits, "A good commit message should describe what changed and why",
  do not rebase once a PR is open, and expect squashes on landing.

### 11.3 Patterns worth copying

Good: extractors, typed state, tower layers.

```rust
#[derive(Clone)]
struct AppState { repo: Arc<OrderRepo> }

async fn create_order(
    State(state): State<AppState>,
    Json(payload): Json<CreateOrder>,          // validated parse
) -> Result<(StatusCode, Json<Order>), ApiError> {
    let order = state.repo.insert(payload).await?;
    Ok((StatusCode::CREATED, Json(order)))
}

let app = Router::new()
    .route("/orders", post(create_order))
    .layer(TraceLayer::new_for_http())          // tower-http for free
    .with_state(state);
```

Bad: panicking handlers and blocking work on the async runtime.

```rust
// BAD
async fn create_order(Json(body): Json<serde_json::Value>) -> Json<Value> {
    let id = body["id"].as_str().unwrap().to_string(); // panic on bad input
    std::fs::read_to_string("/tmp/cfg.json").unwrap();  // blocking IO in async
    Json(json!({ "ok": true }))
}
```

Notes: parse inputs through typed extractors so bad requests become 4xx,
not panics; return `Result<_, ApiError>` and implement `IntoResponse` for
the error type to keep error responses uniform; use `spawn_blocking` for
CPU or blocking-IO work; share middleware with hyper/tonic services via
tower layers instead of writing bespoke interceptors.

### 11.4 Laws and principles it embodies

- Strict types: the whole request path is typed - extractors, state, and
  responses - so routing errors are compile errors (README feature list +
  general).
- Error states: "simple and predictable error handling model" (README) is
  a stated feature; `Result`-returning handlers plus `IntoResponse` are
  the standard shape.
- Performance budgets: thin-over-hyper with "very little overhead"
  (README) sets the expectation that overhead is opt-in (layers), not
  baked in.
- Server/client state split: axum serves APIs or SSR'd HTML for frontend
  apps; state (`with_state`) is the explicit shared-context channel
  (general).
- Safety as policy: `forbid(unsafe_code)` (README) makes memory safety a
  repository-level rule, not a style preference.

### 11.5 How to apply it in a Collestro web task

- Reach for axum when a Rust task needs an HTTP API with composable
  middleware and strong typing, or when sharing tower middleware with
  tonic gRPC services.
- Prefer tower-http layers (trace, compression, timeout, auth) before
  writing custom middleware.
- Do NOT reach for it when the task is a small prototype where build-time
  cost is not worth it, or when the team has no Rust capacity.
- Watch the branch situation: main targets 0.9 with breaking changes;
  pin the released 0.8.x line for production work (README).
- Model errors as an enum implementing `IntoResponse` from day one;
  retrofitting error shape is disruptive.

### 11.6 Verification and common mistakes

- Verify: `cargo clippy --all-targets -- -D warnings`, `cargo test`,
  `cargo fmt --check`; integration tests via `tower::ServiceExt::oneshot`;
  run under `tokio-console` or tracing spans when hunting latency.
- Mistake: `unwrap()`/`expect()` in handlers; a malformed request becomes
  a panic.
- Mistake: blocking (std fs, heavy CPU) inside async handlers; use
  `spawn_blocking`.
- Mistake: holding a mutex across `.await` points; restructure or use
  async-aware primitives.
- Mistake: building `Router` inside per-request code; construct it once.
- Mistake: tracking main while expecting released behavior; branch rules
  are stated in the README.

## 12. rust-lang/rust

> Status: FETCHED. README.md (3.3 KB) and CONTRIBUTING.md (3.1 KB) from
> branch main plus repo page metadata, fetched 2026-12-07.

### 12.1 What it is (repo-derived facts only)

- (README) "This is the main source code repository for Rust. It contains
  the compiler, standard library, and documentation."
- (repo page metadata) GitHub description: "Empowering everyone to build
  reliable and efficient software."; default branch `main`.
- (README) "Why Rust?" is answered in three bullets: **Performance**
  ("Fast and memory-efficient, suitable for critical services, embedded
  devices, and easily integrated with other languages"); **Reliability**
  ("Our rich type system and ownership model ensure memory and thread
  safety, reducing bugs at compile-time"); **Productivity**
  ("Comprehensive documentation, a compiler committed to providing great
  diagnostics, and advanced tooling including package manager and build
  tool (Cargo), auto-formatter (rustfmt), linter (Clippy) and editor
  support (rust-analyzer)").
- (README) Licensing: dual MIT and Apache-2.0, with portions under
  BSD-style licenses; trademarks are held and protected by the Rust
  Foundation with a published trademark policy.
- (README) Contributor orientation points to CONTRIBUTING.md and the
  rustc-dev-guide for compiler architecture.
- (CONTRIBUTING) Getting-started channel is the "#new members" Zulip
  stream; compiler docs live in the rustc-dev-guide, standard-library docs
  in the std-dev-guide.
- (CONTRIBUTING) Submodule/subtree rule: changes "need to be made against
  the repository corresponding to the submodule, and not the main
  `rust-lang/rust` repository".
- (CONTRIBUTING) An explicit LLM policy exists: "We have a policy for how
  LLMs are allowed to be used in contributions to `rust-lang/rust`",
  hosted on Forge, plus dev-guide guidance for reviewing LLM-created PRs.

### 12.2 What it enforces

- (README) Compile-time safety as the core contract: ownership and the
  type system "ensure memory and thread safety, reducing bugs at
  compile-time" - i.e., the language itself is the first reviewer.
- (README) Toolchain discipline: rustfmt (format), Clippy (lint),
  rust-analyzer (IDE), Cargo (build/package) are the named standard tools.
- (CONTRIBUTING) Process rules: subtree/submodule PR routing, dev-guide
  literacy before compiler work, Zulip as the ask-first channel.
- (CONTRIBUTING) LLM contributions are governed by a written policy, not
  left ad hoc.
- (general) Language contracts (the Book): ownership/move semantics,
  borrowing rules, lifetimes, `Result`/`Option` instead of nulls and
  exceptions, exhaustive `match`, traits as the abstraction layer, and
  `unsafe` as a labeled, reviewable exception.

### 12.3 Patterns worth copying

Good: parse-at-boundary, propagate with `?`, exhaustive matching.

```rust
#[derive(Debug, thiserror::Error)]
enum ApiError {
    #[error("order {0} not found")]
    NotFound(String),
    #[error("db error")]
    Db(#[from] sqlx::Error),
}

async fn ship_order(pool: &PgPool, id: &str) -> Result<ShipReply, ApiError> {
    let row = fetch_order(pool, id).await?;     // Db errors auto-convert
    let reply = row
        .try_into_ship_reply()
        .ok_or_else(|| ApiError::NotFound(id.to_string()))?;
    Ok(reply)
}
```

Bad: `unwrap` chains and clones to fight the borrow checker.

```rust
// BAD
fn total(prices: &Vec<f64>) -> f64 {          // &Vec where &[f64] suffices
    prices.clone().iter().sum()               // needless clone
}
fn main() {
    let cfg = std::fs::read_to_string("cfg.json").unwrap(); // panic path
    let v: Value = serde_json::from_str(&cfg).unwrap();
    println!("{}", v["tax_rate"].as_f64().unwrap());        // three panics
}
```

Notes: convert external input into typed values once, then pass typed
data; return `Result` and use `?`; replace `unwrap` with
`ok_or`/`context`-style conversions; prefer slices (`&[T]`, `&str`) over
owned containers in signatures; run `cargo clippy` and treat its
suggestions as default-apply.

### 12.4 Laws and principles it embodies

- Strict types: the type system and ownership model are the language's
  law (README's Reliability bullet); Collestro's strict-types bar is
  structural in Rust rather than enforced by linters.
- Error states: `Result`/`Option` plus exhaustive matching make
  unhandled failure a compile error; error enums with sources are the
  ecosystem norm (general).
- Performance budgets: "fast and memory-efficient" (README) plus
  zero-cost abstractions let budgets be reasoned about statically;
  measure with benches before optimizing.
- Server/client state split: in web tasks Rust typically serves the API
  (axum) or tooling; concurrency rules (Send/Sync) encode what state may
  cross threads (general).
- Process governance: written LLM policy, subtree routing, ask-first
  channels (CONTRIBUTING) show how a flagship project regulates
  contribution quality.

### 12.5 How to apply it in a Collestro web task

- Reach for Rust when a task needs predictable latency/memory, systems
  tooling, or a shared core called from other languages (via FFI/WASM);
  pair with axum for HTTP services.
- Use the standard toolchain commands as CI gates: fmt, clippy, test,
  build.
- Do NOT reach for it when iteration speed and ecosystem breadth matter
  more than performance, or when no Rust reviewer exists on the team -
  the borrow checker has an onboarding cost.
- Treat `unsafe` as a PR-review event: every block needs a justification
  comment.
- When consuming external crates, pin versions and audit (cargo-audit)
  per supply-chain expectations.

### 12.6 Verification and common mistakes

- Verify: `cargo fmt --check`, `cargo clippy -- -D warnings`, `cargo test`
  (unit + integration), `cargo build --release` for prod parity; run
  `cargo deny`/`cargo audit` where configured.
- Mistake: `unwrap()` in request paths; every panic is a 500.
- Mistake: `String`/`Vec` in signatures where `&str`/`&[T]` belong,
  forcing caller-side allocations.
- Mistake: fighting the borrow checker with `.clone()` everywhere instead
  of restructuring ownership.
- Mistake: silent `let _ = result;` discards of `Result`s.
- Mistake: submitting compiler changes without reading rustc-dev-guide, or
  LLM-assisted PRs that ignore the Forge policy (CONTRIBUTING).


## 13. grpc/grpc

> Status: FETCHED. README.md (4.6 KB) and CONTRIBUTING.md (8.4 KB) from
> branch master plus repo page metadata, fetched 2026-12-07.

### 13.1 What it is (repo-derived facts only)

- (README) "gRPC is a modern, open source, high-performance remote
  procedure call (RPC) framework that can run anywhere. gRPC enables client
  and server applications to communicate transparently, and simplifies the
  building of connected systems."
- (repo page metadata) GitHub description: "C++ based gRPC (C++, Python,
  Ruby, Objective-C, PHP, C#)"; default branch `master`.
- (README) Distribution model: "To maximize usability, gRPC supports the
  standard method for adding dependencies to a user's chosen language"; the
  README enumerates per-language runtimes (NuGet, pub, go get, Maven, npm,
  pecl, pip, gem) and links language-specific repos.
- (README) Repository scope: "This repository contains source code for
  gRPC libraries implemented in multiple languages written on top of a
  shared C++ core library `src/core`." C++, Ruby, Python, PHP, C#-core, and
  Objective-C live here; Java, Kotlin, Go, NodeJS, WebJS, Dart, .NET, and
  Swift have their own repos.
- (README) Support infrastructure: grpc.io docs, a mailing list,
  TROUBLESHOOTING.md, CONCEPTS.md, a performance dashboard fed by daily
  master builds, and precompiled builds published to packages.grpc.io.
- (CONTRIBUTING) PR expectations: "Create small PRs that are narrowly
  focused on addressing a single concern"; provide "a good PR description
  as a record of what change is being made and why"; "Maintain clean commit
  history and use meaningful commit messages" with `rebase -i
  upstream/master` suggested; "All tests need to be passing" before merge.
- (CONTRIBUTING) Unresponsive PRs "will be closed after 2-3 weeks" of no
  author activity; generated-code changes must be a separate
  `regenerate projects` commit; CLA signing is required.

### 13.2 What it enforces

- (README) Proto-first workflow: contracts are `.proto` files; generated
  stubs are the API for every language, which makes the schema the single
  source of truth.
- (README) Polyglot consistency: one C++ core plus per-language runtimes
  aims to keep behavior uniform across languages.
- (CONTRIBUTING) Review economics: small single-concern PRs, clean
  history, and responsive authors are stated merge requirements.
- (general) Wire-level contract (docs): unary and streaming RPCs over
  HTTP/2; deadlines attach to calls and propagate; status codes
  (`OK`, `NOT_FOUND`, `UNAVAILABLE`, ...) are the error vocabulary;
  metadata travels as key-value headers; services declare
  streaming styles in the proto itself.
- (general) Operational expectations: clients must set deadlines
  (the docs call them "very important" to avoid hung calls), servers
  should avoid blocking per call, and interop tests exist across
  languages.

### 13.3 Patterns worth copying

Good: typed stubs, deadlines, proper status mapping.

```protobuf
service OrderService {
  rpc GetOrder(GetOrderRequest) returns (Order);
  rpc WatchOrders(WatchRequest) returns (stream OrderEvent);
}
```

```go
ctx, cancel := context.WithTimeout(ctx, 2*time.Second)
defer cancel()
order, err := client.GetOrder(ctx, &pb.GetOrderRequest{Id: id})
if status.Code(err) == codes.NotFound {          // map codes to domain errors
    return nil, ErrOrderNotFound
} else if err != nil {
    return nil, fmt.Errorf("get order: %w", err)
}
```

Bad: deadline-less calls and string-error returns.

```go
// BAD
order, _ := client.GetOrder(context.Background(), &pb.GetOrderRequest{Id: id})
// no deadline: hangs forever if server stalls; error discarded
return order, errors.New("something went wrong")  // no status code mapping
```

Notes: every call gets a deadline; every error path maps to a gRPC status
code; keep protos backward compatible (never reuse field numbers, add
fields instead of renaming); use streaming only when data is genuinely
continuous; version services in package paths (e.g. `orders.v1`) instead
of breaking wire format.

### 13.4 Laws and principles it embodies

- Strict types: protos generate typed stubs for every language, making the
  API contract mechanically enforced on both sides (README's polyglot
  model + general).
- Server/client state split: gRPC is a clean server-to-server (or
  service-to-client) boundary; Collestro uses it for internal calls and
  keeps HTTP/JSON for browser clients (general).
- Error states: status codes plus deadline semantics are the framework's
  error law; "communicate transparently" (README) presumes callers handle
  failures explicitly.
- Performance budgets: "high-performance" (README) is the headline, and
  HTTP/2 multiplexing plus protobuf encoding are the mechanisms; budgets
  still require deadline discipline to be real.
- Governance: single-concern PRs, clean history, CLA, and closure rules
  (CONTRIBUTING) encode review economics in writing.

### 13.5 How to apply it in a Collestro web task

- Reach for gRPC when services talk to services (internal APIs), when
  streaming matters, or when polyglot teams need one generated contract.
- Do NOT reach for it for browser-facing APIs without a proxy/grpc-web
  plan; JSON/HTTP remains the frontend boundary.
- Keep protos in a dedicated repo/module consumed by both sides; never
  let server code edit generated stubs by hand.
- Set client deadlines by default and review any "infinite" deadline in
  code review.
- When the task mixes REST and gRPC, generate the REST layer from the
  same proto definitions to avoid contract drift.

### 13.6 Verification and common mistakes

- Verify: run the generated interop/contract tests both directions;
  `buf lint` (or protoc lint) on protos; assert status codes in tests;
  check deadline propagation under a slow dependency in staging.
- Mistake: no deadlines on client calls; hangs masquerade as slowness.
- Mistake: reusing or renumbering proto fields; wire breakage follows.
- Mistake: returning generic errors instead of mapped status codes.
- Mistake: per-field chatty RPCs in loops; batch with messages or
  streaming.
- Mistake: mixing generated and hand-written file changes in one commit;
  CONTRIBUTING requires the `regenerate projects` split.

## 14. OAI/OpenAPI-Specification

> Status: FETCHED. README.md (5.9 KB) and CONTRIBUTING.md (32.1 KB) from
> branch main plus repo page metadata, fetched 2026-12-07.

### 14.1 What it is (repo-derived facts only)

- (README) "The OpenAPI Specification is a community-driven open
  specification within the OpenAPI Initiative, a Linux Foundation
  Collaborative Project."
- (repo page metadata) GitHub description: "The OpenAPI Specification
  Repository"; default branch `main`.
- (README) Core definition: "The OpenAPI Specification (OAS) defines a
  standard, programming language-agnostic interface description for HTTP
  APIs. This allows both humans and computers to discover and understand
  the capabilities of a service without requiring access to source code,
  additional documentation, or inspection of network traffic."
- (README) "When properly defined via OpenAPI, a consumer can understand
  and interact with the remote service with a minimal amount of
  implementation logic... the OpenAPI Specification removes guesswork in
  calling a service."
- (README) Use cases: "interactive documentation; code generation for
  documentation, clients, and servers; and automation of test cases."
  Documents are "represented in YAML or JSON formats" and "may be produced
  and served statically or generated dynamically from an application."
- (README) Scope honesty: OAS "does not require rewriting existing APIs"
  and "does not mandate a specific development process such as design-first
  or code-first", while acknowledging it "does not cover every possible
  style of HTTP APIs" despite supporting REST.
- (README) Governance: a Technical Steering Committee (TSC) holds weekly
  calls to review PRs and issues; next-version work happens on the default
  branch and merges to main upon release; build infrastructure is shared
  across OpenAPI Initiative repos via OAI/build-infra; the spec text is
  Apache-2.0 licensed.

### 14.2 What it enforces

- (README) A language-agnostic description contract: capabilities of an
  HTTP API are described in a standard structure so machines and humans
  can consume them without source access.
- (README) Process neutrality: design-first and code-first are both
  legitimate; the spec governs the description, not your workflow.
- (README) Formal governance: specification changes route through issues,
  PRs, weekly TSC review, and a documented release flow.
- (CONTRIBUTING) A 32 KB contributing guide governs spec evolution (the
  README states "The current process for developing the OpenAPI
  Specification is described in the Contributing Guidelines"); release
  candidates and notes are published on the releases page.
- (general) Authoring discipline (docs/conventions): documents declare an
  `openapi` version, `info`, and reusable `components` (schemas, responses,
  parameters); operations declare `operationId`s, request bodies, responses
  per status code, and examples; validators (Spectral, editor linting)
  check documents against the published JSON Schema.

### 14.3 Patterns worth copying

Good: component reuse, declared error responses, examples.

```yaml
openapi: 3.1.0
info: { title: Orders API, version: "1.2.0" }
components:
  schemas:
    Order:
      type: object
      required: [id, sku, qty]
      properties:
        id: { type: string }
        sku: { type: string, minLength: 3 }
        qty: { type: integer, minimum: 1 }
    Error:
      type: object
      properties: { message: { type: string } }
paths:
  /orders/{id}:
    get:
      operationId: getOrder
      parameters:
        - { name: id, in: path, required: true, schema: { type: string } }
      responses:
        "200":
          description: the order
          content:
            application/json:
              schema: { $ref: "#/components/schemas/Order" }
        "404":
          description: missing
          content:
            application/json:
              schema: { $ref: "#/components/schemas/Error" }
```

Bad: schema drift and undocumented failures.

```yaml
# BAD
paths:
  /orders/{id}:
    get:
      responses:
        "200":
          description: ok
          content:
            application/json:
              schema: { type: object }   # shape unknown; client types guess
  # no 404/429/500 declared: errors are a surprise to consumers
  # operationId missing: code generators invent unstable names
```

Notes: define schemas once in components and reference them; declare
every non-2xx the handler can actually produce; give every operation a
stable `operationId`; add examples for generated docs and tests; validate
the document in CI against the official JSON Schema and diff it against
the implemented API.

### 14.4 Laws and principles it embodies

- Strict types: an OAS document is a typed contract for HTTP; JSON Schema
  inside it is the enforcement surface for clients and servers (README
  definition + general).
- Server/client state split: the spec is exactly the boundary document
  between Collestro's server and client halves; both generate from it
  (general).
- Error states: responses are declared per status code; an API whose spec
  omits error responses fails the "understand the capabilities of a
  service" promise (README + general).
- Accessibility: generated interactive documentation (a named use case)
  widens who can consume an API without reading code (README).
- Process law: neutral process, TSC review, release candidates (README)
  show standards-body discipline that Collestro mirrors in contract
  versioning.

### 14.5 How to apply it in a Collestro web task

- Reach for it whenever a task defines or consumes an HTTP API: write the
  document (or generate it from FastAPI/Nest/annotations) and treat it as
  the reviewed deliverable.
- Prefer generating the document from code (FastAPI, Nest swagger) OR
  generating code from the document (design-first), but pick one source of
  truth per project; drift between the two is the classic failure.
- Do NOT hand-maintain a spec that code also defines; automate the diff in
  CI.
- Use the spec to generate typed clients for the frontend so payload
  changes surface at compile time.
- Version API paths (`/v1/`) and document deprecations in the spec rather
  than in chat threads.

### 14.6 Verification and common mistakes

- Verify: validate the document against the official schema (editor,
  Spectral, or CI); redoc/swagger UI renders; contract tests compare
  actual responses to declared schemas; clients regenerate cleanly.
- Mistake: `type: object` placeholders instead of real schemas.
- Mistake: missing error responses (404/422/429/500) - the doc lies.
- Mistake: no `operationId`, causing unstable generated client names.
- Mistake: editing generated artifacts by hand instead of regenerating.
- Mistake: bumping the spec version without checking breaking changes
  against consumers.

## 15. Status table

Legend: FETCHED means the listed artifacts were retrieved from GitHub
during this task (2026-12-07). Bytes are fetched file sizes.

| # | Repo | URL | Status | Notes |
| --- | --- | --- | --- | --- |
| 2 | fastapi/fastapi | https://github.com/fastapi/fastapi | FETCHED | README.md (22.8 KB) from master; no root CONTRIBUTING.md |
| 3 | django/django | https://github.com/django/django | FETCHED | README.rst (2.2 KB) + CONTRIBUTING.rst (1.1 KB) from main |
| 4 | pallets/flask | https://github.com/pallets/flask | FETCHED | README.md (1.6 KB) from main; contributing doc lives off-repo |
| 5 | expressjs/express | https://github.com/expressjs/express | FETCHED | Readme.md (10.4 KB, capital-R casing) from master |
| 6 | nestjs/nest | https://github.com/nestjs/nest | FETCHED | Readme.md (16.7 KB) + CONTRIBUTING.md (14.3 KB) from master |
| 7 | honojs/hono | https://github.com/honojs/hono | FETCHED | README.md (3.7 KB) from main; contributing guide under docs/ (not fetched) |
| 8 | laravel/laravel | https://github.com/laravel/laravel | FETCHED | README.md (3.7 KB) from branch 13.x |
| 9 | symfony/symfony | https://github.com/symfony/symfony | FETCHED | README.md (4.1 KB) + CONTRIBUTING.md (1.0 KB) from branch 8.3 |
| 10 | golang/go | https://github.com/golang/go | FETCHED | README.md (1.5 KB) + CONTRIBUTING.md (1.3 KB) from master; GitHub is a mirror of go.googlesource.com |
| 11 | tokio-rs/axum | https://github.com/tokio-rs/axum | FETCHED | axum/README.md (5.1 KB) + CONTRIBUTING.md (12.6 KB) from main; root README.md is a 14-byte symlink stub |
| 12 | rust-lang/rust | https://github.com/rust-lang/rust | FETCHED | README.md (3.3 KB) + CONTRIBUTING.md (3.1 KB) from main |
| 13 | grpc/grpc | https://github.com/grpc/grpc | FETCHED | README.md (4.6 KB) + CONTRIBUTING.md (8.4 KB) from master |
| 14 | OAI/OpenAPI-Specification | https://github.com/OAI/OpenAPI-Specification | FETCHED | README.md (5.9 KB) + CONTRIBUTING.md (32.1 KB) from main |

All thirteen assigned repos were fetched successfully; none are marked
unavailable, so every repo has a content section above.

## 16. What was not verified

### 16.1 Snapshot limits

- GitHub REST API metadata (stars, topics, license fields, fork counts)
  could not be captured because the API answered HTTP 403 rate-limit
  errors for this environment; only the repository page description and
  default branch were harvested. No star or version numbers appear in this
  file as a result, and none should be added without a re-fetch.
- The snapshot reflects each repo's default branch on 2026-12-07. Release
  branches (laravel 13.x, symfony 8.3) move fast; axum's main is declared
  to contain breaking changes toward 0.9.
- Framework behavior documented only in official docs sites (not fetched)
  is labeled (general) throughout; those docs were not retrieved this
  session.

### 16.2 Per-repo gaps

- fastapi/fastapi: README read to about line 150 of 535; the code example
  tail, Typer/SQLModel mentions beyond that, and release notes were not
  read. Root CONTRIBUTING.md does not exist; contribution guides live in
  docs (not fetched).
- django/django: only the root README.rst and the 33-line CONTRIBUTING.rst
  were fetched; the real contribution guides live in docs/internals (not
  fetched). Framework conventions in 3.2-3.6 are docs knowledge.
- pallets/flask: no root CONTRIBUTING.md; the linked Pallets contributing
  site was not fetched. Application conventions are docs knowledge.
- expressjs/express: README read to about line 158 of 283; the TC/triager
  rosters and license sections were not read.
- nestjs/nest: README read to about line 120 of 207; CONTRIBUTING.md was
  searched for commit/test rules rather than read end to end.
- honojs/hono: docs/CONTRIBUTING.md (the real guide, under docs/) was not
  fetched; only the README was.
- laravel/laravel: the README is the app-skeleton repo's readme; the
  framework repo (laravel/framework) was not fetched, so deep framework
  behavior here is docs knowledge.
- symfony/symfony: CONTRIBUTING.md is a 27-line pointer list; the linked
  standards/BC/best-practices pages were not fetched.
- golang/go: README and CONTRIBUTING are intentionally tiny; the
  contribution guidelines and proposal process live at go.dev (not
  fetched).
- tokio-rs/axum: CONTRIBUTING.md was surveyed via headings and targeted
  search (commit/review sections), not read line by line.
- rust-lang/rust: CONTRIBUTING.md read in full (61 lines), but the Forge
  LLM policy and rustc-dev-guide it references were not fetched.
- grpc/grpc: CONTRIBUTING.md was searched for PR/commit rules; build
  internals were not read. The README's per-language matrix was read.
- OAI/OpenAPI-Specification: the 32 KB CONTRIBUTING.md (spec development
  process) was not read; only its existence and scope are asserted.

### 16.3 What a task must re-verify before relying on it

- Performance claims quoted here (FastAPI's percentage estimates, Nest's
  NodeAdapter benchmark, axum's thin-over-hyper, gRPC's high-performance
  label) are the projects' own statements or docs knowledge, not
  measurements taken in this task.
- Security defaults (Django/Flask/Laravel middleware behavior, Go's
  memory safety profile, Rust's ownership guarantees) are summarized from
  standard knowledge; verify the exact versions in use before relying on
  a default in a security-sensitive task.
- Version-specific APIs (ValidationPipe options, Pydantic v1 vs v2, axum
  0.8 vs 0.9 extractors, OpenAPI 3.0 vs 3.1) shift quickly; the examples
  in N.3 are patterns to adapt, not pinned references.
- Repository structure drift: readmes change name and location (express,
  nest, axum, next.js in the frontend file all demonstrated this); re-run
  the discovery step if this file is updated well after 2026-12-07.
- The (general) tagged material in N.3-N.6 is intentionally unattributed;
  when a task depends on a specific claim, quote the current official doc
  instead of this file.

