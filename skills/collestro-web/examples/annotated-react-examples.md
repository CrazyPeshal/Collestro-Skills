# Annotated React Examples

Long-form worked examples for `collestro-web`. Each example takes one recurring frontend decision, shows the broken version first with the failure mechanism annotated inline as `// PROBLEM:` comments, then the corrected version with the reasoning annotated inline as `// WHY:` comments, and closes with why the difference matters and where the guidance bends.

This file is the worked layer of the knowledge base. The layers around it carry the abstractions; this file carries the judgments:

- `../laws/web-architecture-laws.md` (LAW-WEB-01..15) - why the principles hold across projects and years.
- `../rules/web-rule-catalog.md` (R-WEB-01..60) - the atomic, review-enforceable rules these examples demonstrate.
- `../workflows/web-feature-workflows.md` (WF-WEB-01..09) - how to sequence a whole feature end to end.
- `../checklists/web-gate-checklists.md` - the pass/fail gates a change must clear before merge.
- `../checklists/web-production-controls.md` (PR-031..090) - operational controls after deploy.

Read one example when a review comment or a gate failure points at it. The cross-reference matrix in the closing section maps every rule group and gate to the example that demonstrates it.

## Table of contents

- [1. Annotation convention](#1-annotation-convention)
- [2. EX-01 - Component props API design](#2-ex-01---component-props-api-design)
- [3. EX-02 - useState versus useReducer for form state](#3-ex-02---usestate-versus-usereducer-for-form-state)
- [4. EX-03 - useEffect dependency correctness](#4-ex-03---useeffect-dependency-correctness)
- [5. EX-04 - Custom hook extraction](#5-ex-04---custom-hook-extraction)
- [6. EX-05 - Context splitting versus prop drilling](#6-ex-05---context-splitting-versus-prop-drilling)
- [7. EX-06 - TanStack Query key design and invalidation](#7-ex-06---tanstack-query-key-design-and-invalidation)
- [8. EX-07 - Optimistic update with rollback](#8-ex-07---optimistic-update-with-rollback)
- [9. EX-08 - Error boundary placement](#9-ex-08---error-boundary-placement)
- [10. EX-09 - Accessible dialog pattern](#10-ex-09---accessible-dialog-pattern)
- [11. EX-10 - Accessible combobox pattern](#11-ex-10---accessible-combobox-pattern)
- [12. EX-11 - Next.js server and client boundary decisions](#12-ex-11---nextjs-server-and-client-boundary-decisions)
- [13. EX-12 - Suspense streaming](#13-ex-12---suspense-streaming)
- [14. Cross-reference matrix](#14-cross-reference-matrix)
- [15. Reading paths and maintenance](#15-reading-paths-and-maintenance)

## 1. Annotation convention

Every example follows the same five-part shape, in order:

1. **Context** - the situation that produces the decision, in a few sentences: what is being built, what pressure is acting on it, and what the naive move looks like.
2. **Bad** - a complete, compilable snippet of the common broken version. Not a strawman: this is code that passes review at a glance and fails in production or in the sixth month of maintenance. Inline comments mark each defect as `// PROBLEM:` followed by the *mechanism*, not the verdict.
3. **Good** - the corrected version of the same component, annotated `// WHY:` with the reason and, where one exists, the enforcing rule or law ID.
4. **Why it matters** - the consequences: what breaks, when it breaks, and what it costs to fix later.
5. **Edge cases** - where the guidance bends. A rule stated without its edges gets applied in the wrong place; this section keeps the example honest.

Rules for the annotations themselves:

- A `// PROBLEM:` comment states the mechanism, never just "bad" or "smell". Wrong: `// PROBLEM: flag soup`. Right: `// PROBLEM: 8 orthogonal flags produce 256 render combinations no test suite can enumerate`.
- A `// WHY:` comment states the cause, and cites an ID when the catalog has one, for example `// WHY: keys must include every dependency - LAW-WEB-01`. The prose sections carry the depth; comments point.
- Comments annotate the line they sit on or directly above. If a defect spans a block, the comment sits on the first line of the block.
- JSX comments use the brace form `{/* WHY: ... */}`; all other comments use `//`. No comment is decorative - if it does not teach, it is deleted.

Rules for the code:

- TypeScript, function components, and the hooks API of React 18/19. Data-fetching examples use TanStack Query v5 (`useQuery`, `useMutation`, `queryClient`) because the catalog standardizes on it; the judgments transfer to SWR or RSC loaders.
- Code is minimal but complete: real imports, real JSX, no pseudocode, no `...` eliding the interesting part. If a section of JSX is genuinely uninteresting it is written out anyway, short.
- Snippets assume strict TypeScript (`strict: true`) and the ESLint rules the catalog mandates, including `react-hooks/exhaustive-deps`.
- Names are domain names (`OrderRow`, `invoiceId`), not `foo`, `data2`, or `temp`.

How to use the file in practice:

- In review: when a diff matches an example's triggers, link the example section instead of re-arguing the point. The cross-reference matrix exists for this.
- In a gate run: `../checklists/web-gate-checklists.md` items cite example IDs as evidence shortcuts - "complies as in EX-03" is acceptable evidence for a style item, never for a measured item.
- In onboarding: read EX-01, EX-03, EX-06, EX-11 first; they cover the four decisions that generate most review churn.

What this file is not:

- Not a style guide. Formatting belongs to the project's Prettier config.
- Not a template library to copy wholesale. Each Good block is the *shape* of the answer; the domain types and error handling must be adapted to the project.
- Not a replacement for the rules. When this file and `../rules/web-rule-catalog.md` disagree on a detail, the rule wins and the example gets a maintenance note.

## 2. EX-01 - Component props API design

**Shape:** a presentational component whose props surface grew one flag per feature request.
**Review triggers:** boolean-soup props, `any` at the component boundary, three overlapping callbacks, a presentational component that fetches or decides policy.

### Context

Every props API starts small and accretes. A `UserCard` renders a name and an avatar; three sprints later it takes eleven booleans, a style escape hatch, a theme string, and an `any`-typed user object. The design question is never "how do I pass more data in" but "what contract does this component expose". A good props API is small, typed at the boundary, makes invalid combinations unrepresentable, keeps policy (who may edit, which theme is active) with the caller, and offers a composition slot before it offers a seventh boolean. The example below is the sixth sprint of that component, when the debt is visible but the rewrite is still cheap.

### Bad

```tsx
// BAD: UserCard accumulated one prop per feature request.
import { useEffect, useState, type CSSProperties } from 'react';

type UserCardProps = {
  user: any;                       // PROBLEM: any at the boundary - every caller downstream loses type checking
  showAvatar: boolean;             // PROBLEM: flags multiply - 8 orthogonal booleans are 256 render combinations
  showEmail: boolean;
  compact: boolean;
  highlighted: boolean;
  selectable: boolean;
  selected: boolean;
  isAdmin: boolean;                // PROBLEM: authorization policy leaked into a presentational card
  fetchData?: boolean;             // PROBLEM: a card that conditionally fetches its own data duplicates server state (LAW-WEB-01)
  theme?: string;                  // PROBLEM: untyped string - "dark", "Dark", "dark-v2" all compile
  onSelect?: (user: any) => void;
  onEmailClick?: (email: string) => void;
  onClick?: () => void;            // PROBLEM: three overlapping click-ish callbacks; precedence is undocumented
  style?: CSSProperties;           // PROBLEM: layout escape hatch forces consumers to know internal structure
};

export function UserCard(props: UserCardProps) {
  const {
    user, showAvatar, showEmail, compact, highlighted,
    selectable, selected, isAdmin, fetchData, theme,
    onSelect, onEmailClick, onClick, style,
  } = props;
  const [email, setEmail] = useState('');

  useEffect(() => {                                // PROBLEM: conditional data fetching inside a card component
    if (!fetchData) return;
    let alive = true;
    fetch(`/api/users/${user.id}`)
      .then((r) => r.json())
      .then((d) => { if (alive) setEmail(d.email); });
    return () => { alive = false; };
  }, [fetchData, user.id]);

  const boxClasses = [
    'user-card',
    compact ? 'user-card--compact' : 'user-card--full',  // PROBLEM: flag algebra in the view layer - no one can say which classes combine
    highlighted ? 'user-card--highlighted' : '',
    theme ? `user-card--${theme}` : '',                  // PROBLEM: theme interpolated straight into a class name
  ].join(' ');

  const body = (
    <div className={boxClasses} style={style}>
      {showAvatar && <img src={user.avatarUrl} alt="" width={compact ? 24 : 48} height={compact ? 24 : 48} />}
      <div>
        <h3>{user.name}</h3>
        {showEmail && isAdmin && email && <a href={`mailto:${email}`}>{email}</a>}
        {showEmail && !isAdmin && <span>{email}</span>}
      </div>
    </div>
  );

  if (selectable) {                          // PROBLEM: the same component is secretly three components
    return (
      <button type="button" className={boxClasses} onClick={() => onSelect?.(user)}>
        {body}
      </button>
    );
  }
  return (
    <div onClick={onClick}>{body}</div>      // PROBLEM: div with onClick - invisible to keyboard and screen readers (LAW-WEB-09)
  );
}
```

This compiles, renders, and passes a screenshot review. The failure arrives later: each new requirement adds a prop, the render body becomes flag algebra nobody can reason about, and the test matrix is combinations nobody can enumerate.

### Good

```tsx
// GOOD: two variants, typed; policy stays with the caller; the card only presents.
import type { ReactNode } from 'react';

type User = { id: string; name: string; email: string; avatarUrl: string };

type CompactUserCardProps = {
  size: 'compact';                          // WHY: one discriminating field replaces eight orthogonal booleans
  user: User;
  selected?: boolean;                       // WHY: optional with an internal default keeps call sites honest
  onSelect: (userId: string) => void;       // WHY: one callback per intent, named after the user's action
};

type FullUserCardProps = {
  size: 'full';
  user: User;
  showEmail: boolean;                       // WHY: a single flag is fine; flags smell only when they multiply
  onEmailClick?: (email: string) => void;
  actions?: ReactNode;                      // WHY: a composition slot beats a boolean for caller-specific content
};

export type UserCardProps = CompactUserCardProps | FullUserCardProps;

export function UserCard(props: UserCardProps) {
  const avatarSize = props.size === 'compact' ? 24 : 48;   // WHY: narrow the discriminator once, as data, not in an effect
  const avatar = <Avatar user={props.user} size={avatarSize} />;

  if (props.size === 'compact') {
    const { user, selected = false, onSelect } = props;    // WHY: destructure after narrowing - exact types, no undefined
    return (
      <button
        type="button"
        className="user-card user-card--compact"
        aria-pressed={selected}
        onClick={() => onSelect(user.id)}
      >
        {avatar}
        <span>{user.name}</span>
      </button>
    );
  }

  const { user, showEmail, onEmailClick, actions } = props;
  return (
    <div className="user-card user-card--full">
      {avatar}
      <div>
        <h3>{user.name}</h3>
        {showEmail && (
          onEmailClick
            ? <button type="button" className="link" onClick={() => onEmailClick(user.email)}>{user.email}</button>
            : <a href={`mailto:${user.email}`}>{user.email}</a>
        )}
      </div>
      {actions && <div className="user-card__actions">{actions}</div>}  {/* WHY: the next feature becomes a slot, not a prop */}
    </div>
  );
}

function Avatar({ user, size }: { user: User; size: 24 | 48 }) {
  return <img src={user.avatarUrl} alt="" width={size} height={size} loading="lazy" />;
}
```

The caller decides whether the user may act (it passes `onSelect` or renders the full variant), the card decides only how to present. Adding a feature now means adding a slot at the call site or a variant member - both are compile-time decisions the diff shows.

### Why it matters

- **Test surface.** Eight orthogonal booleans are 256 combinations; a discriminated union has exactly as many variants as the design has. The component tests shrink from "try flags until it looks right" to one test per variant.
- **Refactor safety.** `any` at the boundary silently disconnects the type system for every consumer; a rename then ships as a runtime crash. A typed boundary makes the rename a compile error at each call site.
- **Reuse.** A card that contains authorization logic can only be reused where that policy holds. Policy belongs to the caller; the card renders what it is told is allowed.
- **Behavioral honesty.** A `div` with `onClick` is a button pretending not to be one. If the component is interactive, its API should say so (`onSelect` on a `<button>`), and the DOM should match.
- **Change cost.** Flag algebra concentrates in the render body, so every flag change is a full-file review. Slots and variants localize the change to the call site.

### Edge cases

- **One or two flags are fine.** The smell threshold is three or more orthogonal flags, or any flag that exists to switch between structurally different outputs - that is a variant, model it as one.
- **`style` and `className` passthrough** are acceptable for design-system leaf primitives whose consumers are the design system itself. For product components, offer meaningful props instead.
- **Ref exposure** is sometimes genuinely needed (focus management, measurement). Expose it deliberately with `forwardRef` and a documented contract, not as an accident of implementation.
- **A self-fetching card** is legitimate when the card *is* the feature boundary - a self-contained widget region. Then it should own its loading and error states too, and use the query patterns in EX-06 rather than a `useEffect` fetch.
- **Variants multiplying past about four** suggest composition is the better model: split into smaller components the caller arranges, instead of a union that grows per sprint.
- **Third-party wrappers** (adapting an external component) may need wide, loose props; isolate the looseness in the adapter file so the looseness does not spread inward.

### Cross-references

- `../rules/web-rule-catalog.md` section 2 (Components, R-WEB-01..10) - one responsibility per component and boundary typing rules.
- `../laws/web-architecture-laws.md` LAW-WEB-12 (state placement), LAW-WEB-14 (type model).
- Related examples: EX-05 (where shared configuration belongs instead of props), EX-06 (the self-contained data widget done properly), EX-11 (the same contract question across the server/client boundary).
- Verified by: component design gate (CD items) in `../checklists/web-gate-checklists.md`.

## 3. EX-02 - useState versus useReducer for form state

**Shape:** a signup form with three fields, validation, submit status, and a server error message.
**Review triggers:** one `useState` per field, status modeled as two or three booleans, validation logic that runs in two places, a reset function that re-lists every field.

### Context

`useState` is the right default for independent values. Forms stop being independent values the moment a field's validity depends on another field, a submit locks every field, a server response replaces client errors, and a "clear" action must restore a coherent baseline. At that point the states are one machine with named transitions, and `useReducer` models it: the state shape makes impossible combinations unrepresentable, the actions name the transitions, and the reducer is a pure function you can test without rendering anything. The rule of thumb: when a second `useState` would need to change because the first one changed, move both into a reducer.

### Bad

```tsx
// BAD: one useState per concern; impossible combinations are representable.
import { useState } from 'react';

type Values = { email: string; password: string; confirm: string };

export function SignupFormBad({ signup }: { signup: (v: Values) => Promise<void> }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [confirmError, setConfirmError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);   // PROBLEM: isSuccess, isFailed, isSubmitting are one status
  const [isFailed, setIsFailed] = useState(false);     // PROBLEM: isSuccess && isFailed is representable and will happen

  function validate(values: Values): string[] {
    const problems: string[] = [];
    if (!values.email.includes('@')) problems.push('email');
    if (values.password.length < 12) problems.push('password');
    if (values.confirm !== values.password) problems.push('confirm');
    return problems;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const problems = validate({ email, password, confirm });
    setEmailError(problems.includes('email') ? 'Enter a valid email address.' : null);
    setPasswordError(problems.includes('password') ? 'Use at least 12 characters.' : null);
    setConfirmError(problems.includes('confirm') ? 'Passwords do not match.' : null);
    if (problems.length > 0) return;        // PROBLEM: validate ran here and inside each setter branch - two sources of truth
    setIsSubmitting(true);
    try {
      await signup({ email, password, confirm });
      setIsSubmitting(false);
      setIsSuccess(true);                   // PROBLEM: a retry path added later must remember to reset isFailed here
    } catch (err) {
      setIsSubmitting(false);
      setIsFailed(true);                    // PROBLEM: the UI branch for isFailed has no message because the error was swallowed
      console.error(err);
    }
  }

  function reset() {
    // PROBLEM: nine setters - adding a tenth field cannot be checked by the compiler
    setEmail(''); setPassword(''); setConfirm('');
    setEmailError(null); setPasswordError(null); setConfirmError(null);
    setIsSubmitting(false); setIsSuccess(false); setIsFailed(false);
  }

  if (isSuccess) return <p>Check your inbox to confirm the account.</p>;

  return (
    <form onSubmit={handleSubmit} noValidate>
      <input value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={emailError ? true : undefined} />
      {emailError && <span>{emailError}</span>}
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} aria-invalid={passwordError ? true : undefined} />
      {passwordError && <span>{passwordError}</span>}
      <input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} aria-invalid={confirmError ? true : undefined} />
      {confirmError && <span>{confirmError}</span>}
      <button type="submit" disabled={isSubmitting}>Create account</button>
      {isFailed && <span>Something went wrong. Try again.</span>}
      <button type="button" onClick={reset}>Clear</button>
    </form>
  );
}
```

The bugs this shape produces are predictable: a success banner that survives a later failure, a submit button stuck disabled after an error path forgot one setter, and validation messages that disagree with the values because two code paths compute them.

### Good

```tsx
// GOOD: the form is a state machine; every transition is named and testable.
import { useReducer } from 'react';

type FieldName = 'email' | 'password' | 'confirm';
type Values = Record<FieldName, string>;

type SignupState = {
  status: 'idle' | 'submitting' | 'success' | 'error';   // WHY: one field - isSuccess && isFailed cannot be expressed
  values: Values;
  errors: Partial<Record<FieldName, string>>;
  serverMessage: string | null;                          // WHY: server failure is data, not a second boolean
};

type SignupAction =
  | { type: 'change'; field: FieldName; value: string }
  | { type: 'validate'; errors: Partial<Record<FieldName, string>> }
  | { type: 'submit' }
  | { type: 'resolve' }
  | { type: 'reject'; message: string }
  | { type: 'reset' };

function initialSignupState(): SignupState {
  return { status: 'idle', values: { email: '', password: '', confirm: '' }, errors: {}, serverMessage: null };
}

function validate(values: Values): Partial<Record<FieldName, string>> {
  const errors: Partial<Record<FieldName, string>> = {};
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(values.email)) errors.email = 'Enter a valid email address.';
  if (values.password.length < 12) errors.password = 'Use at least 12 characters.';
  if (values.confirm !== values.password) errors.confirm = 'Passwords do not match.';
  return errors;
}

function signupReducer(state: SignupState, action: SignupAction): SignupState {
  switch (action.type) {
    case 'change': {
      const values = { ...state.values, [action.field]: action.value };
      const errors = { ...state.errors };
      delete errors[action.field];          // WHY: editing a field clears its error - invariant lives in exactly one place
      return { ...state, values, errors, serverMessage: null };
    }
    case 'validate':
      return { ...state, errors: action.errors };
    case 'submit':
      return { ...state, status: 'submitting', serverMessage: null };  // WHY: entering submitting retires the old failure message
    case 'resolve':
      return { ...state, status: 'success' };
    case 'reject':
      return { ...state, status: 'error', serverMessage: action.message };
    case 'reset':
      return initialSignupState();          // WHY: reset is one action; no field can be forgotten
  }
}

export function SignupForm({ signup }: { signup: (v: Values) => Promise<void> }) {
  const [state, dispatch] = useReducer(signupReducer, undefined, initialSignupState);  // WHY: lazy init runs once, not per render

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state.status === 'submitting') return;          // WHY: the status field makes double-submit a one-line guard
    const errors = validate(state.values);
    if (Object.keys(errors).length > 0) {
      dispatch({ type: 'validate', errors });
      return;
    }
    dispatch({ type: 'submit' });
    signup(state.values)
      .then(() => dispatch({ type: 'resolve' }))
      .catch((err: Error) => dispatch({ type: 'reject', message: err.message }));
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="email">Email</label>
      <input
        id="email"
        value={state.values.email}
        onChange={(e) => dispatch({ type: 'change', field: 'email', value: e.target.value })}
        aria-invalid={state.errors.email ? true : undefined}
        aria-describedby={state.errors.email ? 'email-error' : undefined}
      />
      {state.errors.email && <span id="email-error">{state.errors.email}</span>}

      <label htmlFor="password">Password</label>
      <input
        id="password"
        type="password"
        value={state.values.password}
        onChange={(e) => dispatch({ type: 'change', field: 'password', value: e.target.value })}
        aria-invalid={state.errors.password ? true : undefined}
        aria-describedby={state.errors.password ? 'password-error' : undefined}
      />
      {state.errors.password && <span id="password-error">{state.errors.password}</span>}

      <label htmlFor="confirm">Confirm password</label>
      <input
        id="confirm"
        type="password"
        value={state.values.confirm}
        onChange={(e) => dispatch({ type: 'change', field: 'confirm', value: e.target.value })}
        aria-invalid={state.errors.confirm ? true : undefined}
        aria-describedby={state.errors.confirm ? 'confirm-error' : undefined}
      />
      {state.errors.confirm && <span id="confirm-error">{state.errors.confirm}</span>}

      <button type="submit" disabled={state.status === 'submitting'}>
        {state.status === 'submitting' ? 'Creating account...' : 'Create account'}
      </button>
      {state.serverMessage && <p role="alert">{state.serverMessage}</p>}
    </form>
  );
}
```

The reducer is a pure function: `signupReducer(initialSignupState(), { type: 'reject', message: 'Email taken' })` is a one-line unit test, no rendering involved. That testability is the quiet payoff of the pattern.

### Why it matters

- **Impossible states disappear.** Four status values in one field cannot combine wrongly; three booleans can express eight states of which five are nonsense. The type system now guards what code review used to hope for.
- **Transitions are named.** "What happens when the user edits a field after a server error" is answered by reading the `change` case, not by hunting setters across the component.
- **Reset cannot rot.** `reset` returns the initializer; a new field in `SignupState` automatically resets correctly because there is exactly one definition of the initial shape.
- **Async glue shrinks.** The component's event handlers dispatch intent (`submit`, `resolve`, `reject`); they no longer orchestrate nine setters in the right order.
- **The reducer is testable in isolation.** Pure-function tests of state machines catch form bugs - double submit, stale errors, status lockups - far cheaper than end-to-end tests.

### Edge cases

- **Two or three fully independent fields** (a search box, a newsletter email) do not need a reducer; a single `useState` each is clearer.
- **Uncontrolled forms** with many inputs may hit re-render cost with controlled reducer state; that is a performance-gate question - measure first, then consider a form library (the catalog allows React Hook Form or TanStack Form) that keeps the same state-machine discipline internally.
- **Server-state-shaped forms** (editing an entity that is already a query result) should not copy the query into reducer state; see EX-06 and LAW-WEB-01 - keep server data in the query cache and submit deltas.
- **Schema-driven validation** (zod, valibot) slots in cleanly: the `validate` function returns the same `Partial<Record<FieldName, string>>` shape from a schema parse, and the reducer is unchanged.
- **Multi-step forms** extend the status union (`'step-1' | 'step-2' | ...`) or add a `step` field with its own transitions; do not encode steps as booleans.

### Cross-references

- `../rules/web-rule-catalog.md` section 3 (State, R-WEB-11..18) and section 6 (Forms, R-WEB-35..40).
- `../laws/web-architecture-laws.md` LAW-WEB-12 (state placement), LAW-WEB-14 (type model).
- Related examples: EX-07 (form submission as a mutation with optimistic UI), EX-09 (the dialog that hosts a form).
- Verified by: state/data gate (SD items) and form gate (FM items) in `../checklists/web-gate-checklists.md`.

## 4. EX-03 - useEffect dependency correctness

**Shape:** a search-results component that fetches on query change, syncs the document title, and derives display data.
**Review triggers:** missing dependencies, effects that run after every render, object or array dependencies recreated per render, derived state written inside an effect, blanket `eslint-disable` on the deps line.

### Context

`useEffect` is for synchronizing with systems outside React: the network, the DOM, timers, subscriptions. Every value read inside the effect that can change across renders must be declared in the dependency array, because the array *is* the statement of when the effect must re-run. Most effect bugs are one of five kinds: a missing dependency (stale closure), no dependency array (runs after every render), a freshly allocated object or array in the deps (re-runs every render despite identical content), derivation done in an effect instead of during render (extra pass, loop risk), and a fetch without cancellation (response races). The lint rule `react-hooks/exhaustive-deps` catches the first three mechanically; treat its warnings as bugs until proven otherwise.

### Bad

```tsx
// BAD: five dependency mistakes in one component.
import { useEffect, useState } from 'react';
import { config } from './config';
import { countMatches, logImpression, useUser } from './lib';

type Item = { id: string; title: string };

export function SearchResultsBad({ query }: { query: string }) {
  const [results, setResults] = useState<Item[]>([]);

  useEffect(() => {
    fetch(`/api/search?q=${query}`, { headers: { 'x-api-key': config.apiKey } })
      .then((r) => r.json())
      .then((d) => setResults(d.items));
  }, []);                        // PROBLEM: query is read inside but not listed - results are frozen at the first query

  const user = useUser();
  useEffect(() => {
    document.title = `${user.firstName} ${user.lastName} - search`;
  });                            // PROBLEM: no dependency array - runs after every render, including unrelated ones

  const impressionPayload = { page: 1, query };   // PROBLEM: a new object identity on every render
  useEffect(() => {
    const id = setInterval(() => logImpression(impressionPayload), 30_000);
    return () => clearInterval(id);
  }, [impressionPayload]);       // PROBLEM: effect tears down and rebuilds its interval every render

  useEffect(() => {
    setResults(results.map((item) => ({ ...item, matches: countMatches(item.title, query) })));
  }, [results, query]);          // PROBLEM: deriving state inside an effect - and setResults changes results, so this loops

  return (
    <ul>
      {results.map((item) => (
        <li key={item.id}>{item.title}</li>
      ))}
    </ul>
  );
}
```

The fourth effect is the worst: it maps `results` into a new array and stores it back, which changes `results`, which re-triggers the effect. The `matches` count keeps recomputing forever - an infinite re-render that only shows up under profiling or a frozen tab.

### Good

```tsx
// GOOD: derivations happen in render; effects declare exactly when they must re-run; fetches cancel.
import { useEffect, useState } from 'react';
import { config } from './config';
import { countMatches, logImpression } from './lib';

type Item = { id: string; title: string };

export function SearchResults({ query, page }: { query: string; page: number }) {
  const [results, setResults] = useState<Item[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();   // WHY: every effect that fetches owns an AbortController
    fetch(`/api/search?q=${encodeURIComponent(query)}&page=${page}`, { signal: controller.signal })
      .then((r) => r.json())
      .then((d) => setResults(d.items))
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;  // WHY: cancellation is success, not failure
        setFailed(true);
      });
    return () => controller.abort();            // WHY: cleanup cancels the stale request - no cross-query race
  }, [query, page]);                            // WHY: every changing value read inside is listed; config is a module constant

  // WHY: derived data is computed during render - no effect, no extra pass, no loop
  const highlighted =
    results?.map((item) => ({ ...item, matches: countMatches(item.title, query) })) ?? null;

  useEffect(() => {
    document.title = `Search: ${query}`;
  }, [query]);                                  // WHY: the smallest true dependency; the user object was never needed here

  useEffect(() => {
    const payload = { page, query };            // WHY: build per-effect values inside the effect - identity is then stable per run
    const id = setInterval(() => logImpression(payload), 30_000);
    return () => clearInterval(id);
  }, [page, query]);                            // WHY: interval rebuilds only when its inputs actually change

  if (failed) return <p role="alert">Search is unavailable right now.</p>;
  if (results === null) return <p>Loading results...</p>;

  return (
    <ul>
      {highlighted.map((item) => (
        <li key={item.id}>
          {item.title} - {item.matches} matches
        </li>
      ))}
    </ul>
  );
}
```

Three habits in the Good block carry most of the value: compute derivations during render, allocate objects inside the effect rather than in the deps, and pair every fetch with an `AbortController` in cleanup.

### Why it matters

- **Stale closures are silent.** A missing dependency does not throw; it renders yesterday's data. Users see a frozen result set and file "search is broken" with no reproducible error.
- **Over-firing effects cost real money.** An effect that rebuilds a subscription or interval every render leaks timers and churns the network - the interval variant is a common source of duplicate analytics events.
- **Derive, do not sync.** State derived in an effect costs an extra render pass per change and invites loops; the same computation in render is pure and loop-proof by construction.
- **Cancellation is correctness, not polish.** Two in-flight search requests can resolve out of order; without `AbortController` the slower stale response overwrites the fresh one.
- **The lint rule is the verifier.** `react-hooks/exhaustive-deps` flags all three dependency defects mechanically. Disabling it requires a written justification in the PR, per the rule catalog - "it fired" is not a justification.

### Edge cases

- **The "latest value" pattern.** When an effect must read the newest props without re-running (long-lived subscription), store the value in a ref updated during render and disable the rule for that one line with a comment naming the pattern. This is the rare legitimate disable; it needs the pattern name in the comment.
- **Functions as dependencies.** A function prop new every render re-fires the effect. Either the caller memoizes it (`useCallback`) or the effect lists only what it actually uses. Memoizing at the call site to silence the linter is coupling; prefer listing true inputs.
- **Effects that subscribe** (EventSource, WebSocket, media queries) follow the same shape - and often should be `useSyncExternalStore` instead, which makes the subscription contract explicit.
- **Effects are not for events.** "Run when the user clicks" is an event handler, not an effect. Moving click logic into an effect keyed on a counter is a defect, not a pattern.
- **Server components have no effects.** In the App Router, data work moves to server components or loaders; EX-11 shows where the boundary lands. Client effects remain for DOM and browser-API synchronization only.
- **Dependency array length is invariant.** React requires the same number of dependencies on every render of a component; conditional deps arrays are a bug, not a trick.

### Cross-references

- `../rules/web-rule-catalog.md` section 3 (State, R-WEB-11..18) - effect discipline rules.
- `../laws/web-architecture-laws.md` LAW-WEB-13 (re-render locality), LAW-WEB-01 (server state is not client state).
- Related examples: EX-04 (extracting the effect into a reusable hook), EX-06 (replacing the hand-rolled fetch with a query cache), EX-11 (moving the fetch to the server side).
- Verified by: state/data gate (SD items) in `../checklists/web-gate-checklists.md`.

## 5. EX-04 - Custom hook extraction

**Shape:** two components duplicate the same stateful behavior - polling a build status endpoint while the tab is visible.
**Review triggers:** copy-pasted effects across components, divergent copies (one aborts, one does not), behavior that cannot be tested without rendering a whole component, hooks that render JSX or reach into module globals.

### Context

The extraction question is not "is this code long" but "is this *stateful behavior* duplicated or reusable across components". Effects, state, and subscriptions are behavior; JSX is appearance. A custom hook owns behavior and returns data plus actions; the component keeps appearance. The tell-tale that extraction is due is divergence: two copies of a polling effect where one got a visibility fix and the other did not. Extract before the second copy diverges, not after the third appears.

### Bad

```tsx
// BAD: the same polling behavior lives in two components and has already diverged.
import { useEffect, useState } from 'react';
import { fetchBuildStatus, type BuildStatus } from './api';

export function DashboardStatusBad({ pipelineId }: { pipelineId: string }) {
  const [status, setStatus] = useState<BuildStatus | null>(null);

  useEffect(() => {
    let alive = true;
    const tick = () =>
      fetchBuildStatus(pipelineId)
        .then((s) => { if (alive) setStatus(s); })
        .catch(() => { /* PROBLEM: copy one swallows errors silently */ });
    tick();
    const id = setInterval(tick, 5_000);
    return () => { alive = false; clearInterval(id); };
  }, [pipelineId]);

  return <span>{status ? status.state : 'loading'}</span>;   // PROBLEM: keeps polling when the tab is hidden
}

export function DeployBannerBad({ pipelineId }: { pipelineId: string }) {
  const [status, setStatus] = useState<BuildStatus | null>(null);

  useEffect(() => {
    const tick = () =>
      fetchBuildStatus(pipelineId)
        .then((s) => setStatus(s))            // PROBLEM: copy two has no alive flag - a late response can overwrite a newer one
        .catch(() => setStatus(null));
    tick();
    const id = setInterval(tick, 5_000);
    document.addEventListener('visibilitychange', tick);   // PROBLEM: added but never removed - listener leak on unmount
    return () => clearInterval(id);         // PROBLEM: and copy two never pauses while hidden anyway
  }, [pipelineId]);

  return <span>{status ? `Deploy: ${status.state}` : 'Checking...'}</span>;
}
```

Both copies started as the same ten lines. Six months later one pauses on hidden tabs (partially - the listener leaks), one does not, and neither has a test because the behavior is welded inside components.

### Good

```tsx
// GOOD: the behavior lives once in useBuildStatus; components are thin.
import { useEffect, useRef, useState } from 'react';
import { fetchBuildStatus, type BuildStatus } from './api';

type UseBuildStatusOptions = { intervalMs?: number };

export function useBuildStatus(pipelineId: string, options: UseBuildStatusOptions = {}) {
  const { intervalMs = 5_000 } = options;
  const [status, setStatus] = useState<BuildStatus | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const aliveRef = useRef(true);             // WHY: ref survives across renders; guards late async writes

  useEffect(() => {
    aliveRef.current = true;
    setError(null);

    let inFlight = false;
    async function tick() {
      if (inFlight || document.visibilityState === 'hidden') return;  // WHY: pause while hidden, skip overlapped ticks
      inFlight = true;
      try {
        const next = await fetchBuildStatus(pipelineId);
        if (aliveRef.current) setStatus(next);
      } catch (err) {
        if (aliveRef.current) setError(err instanceof Error ? err : new Error('status check failed'));
      } finally {
        inFlight = false;
      }
    }

    tick();
    const id = setInterval(tick, intervalMs);
    const onVisible = () => { if (document.visibilityState === 'visible') tick(); };
    document.addEventListener('visibilitychange', onVisible);

    return () => {                            // WHY: one cleanup - interval, listener, and late writes are all handled
      aliveRef.current = false;
      clearInterval(id);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [pipelineId, intervalMs]);               // WHY: the hook's inputs are its parameters, and they are all listed

  return { status, error } as const;          // WHY: object return - stable shape, easy to extend without breaking callers
}

export function DashboardStatus({ pipelineId }: { pipelineId: string }) {
  const { status, error } = useBuildStatus(pipelineId);
  if (error) return <span role="status">Status unavailable</span>;
  return <span>{status ? status.state : 'loading'}</span>;
}

export function DeployBanner({ pipelineId }: { pipelineId: string }) {
  const { status } = useBuildStatus(pipelineId, { intervalMs: 10_000 });
  return <span>{status ? `Deploy: ${status.state}` : 'Checking...'}</span>;
}
```

The two components are now five lines of appearance each, and the behavior - pauses, cleanup, error surfacing - is fixed once for every future consumer.

### Why it matters

- **Divergence is the default without extraction.** Two copies of an effect *will* drift; the drift is invisible until a bug report against one component is "fixed" and the other still misbehaves.
- **Behavior becomes testable.** The hook is testable directly with `renderHook` from React Testing Library - fake timers advance the interval, visibility is stubbed - without mounting any component.
- **Cleanup is enforceable once.** The leak class (listeners, intervals, subscriptions) is eliminated at the hook boundary; components cannot forget cleanup they never owned.
- **The name documents the contract.** `useBuildStatus(pipelineId, { intervalMs })` states inputs and outputs; the component reading it does not need to know about visibility handling.
- **Extraction bounds re-render scope.** State that lived in two big components now lives in one small hook per consumer, so a status tick re-renders only the banner, not the dashboard.

### Edge cases

- **Extract at the second use, not the first.** A single-use effect extracted into a hook adds indirection with no payoff; the driver is duplication or reuse, not length.
- **No state and no lifecycle means it is a utility, not a hook.** A pure function (`formatBytes`) stays a plain function; wrapping it in `use` naming breaks the rules-of-hooks vocabulary.
- **Hooks do not render JSX.** The moment a "hook" returns elements, it is a component - name and structure it as one.
- **Hooks must be unconditional.** The rules of hooks apply inside custom hooks too: no hooks after early returns, no hooks in loops. The linter checks custom hooks as well as components.
- **Returned callbacks should be stable** (`useCallback` at the hook level) when consumers list them in their own deps; an unstable callback from a hook propagates dependency churn downstream.
- **If the behavior is server-state polling,** consider whether TanStack Query's `refetchInterval` already implements it - do not hand-roll what the data layer provides; see EX-06.

### Cross-references

- `../rules/web-rule-catalog.md` section 2 (Components, R-WEB-01..10) and section 3 (State, R-WEB-11..18).
- `../laws/web-architecture-laws.md` LAW-WEB-12 (state placement), LAW-WEB-13 (re-render locality).
- Related examples: EX-03 (the effect discipline the hook encodes), EX-05 (where the hook result is shared instead of duplicated).
- Verified by: component design gate (CD items) in `../checklists/web-gate-checklists.md`.

## 6. EX-05 - Context splitting versus prop drilling

**Shape:** an app shell that provides user, theme, locale, and cart state to a deep tree, including a table row that needs only the cart count.
**Review triggers:** one context object holding everything, a context value rebuilt every render, consumers re-rendering on unrelated changes, or the opposite - the same prop threaded through five components that never use it.

### Context

Prop drilling and context are both answers to "this state is needed far from where it lives". Drilling is explicit but couples every pass-through component to a prop it ignores; context is decoupling but couples every consumer to the provider's identity churn. The catalog position: drill through two levels freely - explicitness is cheap there; beyond that, or when pass-through components start renaming props for no reason, introduce context. But context only pays off when it is *split by change frequency* and its value identity is stable, because a context update re-renders every consumer of that context. One god-context with a per-render object literal re-renders the entire subscribing tree on any state change - including a theme toggle hitting every table row.

### Bad

```tsx
// BAD: one context to rule them all, with a value rebuilt on every render.
import { createContext, useContext, useState, type ReactNode } from 'react';
import { useSession, useLocale, type Order, type User } from './lib';

type AppContextValue = {
  user: User;
  theme: 'light' | 'dark';
  locale: string;
  cartCount: number;
  setTheme: (t: 'light' | 'dark') => void;
  addToCart: (id: string) => void;
};

const AppContext = createContext<AppContextValue | null>(null);

export function useAppContext(): AppContextValue {
  const ctx = useContext(AppContext);
  if (ctx === null) throw new Error('useAppContext must be used inside AppProvider');  // WHY-style guard kept, placement is the problem
  return ctx;
}

export function AppProviderBad({ children }: { children: ReactNode }) {
  const [user] = useSession();
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [locale] = useLocale();
  const [cartCount, setCartCount] = useState(0);

  const value = {                            // PROBLEM: fresh object identity every render - no consumer can memo out
    user, theme, locale, cartCount, setTheme,
    addToCart: (id: string) => setCartCount((c) => c + 1),
  };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function ThemeToggleBad() {
  const { theme, setTheme } = useAppContext();
  return (
    <button type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
      Switch theme
    </button>
  );
}

export function OrderRowBad({ order }: { order: Order }) {
  const { cartCount } = useAppContext();     // PROBLEM: reads cartCount, but re-renders on every theme toggle too
  return (
    <tr>
      <td>{order.id}</td>
      <td>{order.total}</td>
      <td>{cartCount} items in cart</td>
    </tr>
  );
}
```

With a few hundred `OrderRow` consumers, a theme toggle re-renders all of them. The profiler shows the theme string as the culprit and the fix is structural, not memoization.

### Good

```tsx
// GOOD: contexts split by change frequency; values memoized; theme touches the DOM once, outside React state.
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useSession, type Order, type User } from './lib';

const UserContext = createContext<User | null>(null);
const CartContext = createContext<{ count: number; add: (id: string) => void } | null>(null);

function useNonNull<T>(ctx: React.Context<T | null>, name: string): T {
  const value = useContext(ctx);
  if (value === null) throw new Error(`${name} used outside its provider`);
  return value;
}

export function useUser(): User {
  return useNonNull(UserContext, 'useUser');          // WHY: one consumer hook per context - callers subscribe narrowly
}

export function useCart() {
  return useNonNull(CartContext, 'useCart');
}

export function AppProviders({ children }: { children: ReactNode }) {
  const [user] = useSession();
  const [cartCount, setCartCount] = useState(0);

  const cart = useMemo(                                // WHY: identity stable until cartCount actually changes
    () => ({ count: cartCount, add: (id: string) => setCartCount((c) => c + 1) }),
    [cartCount],
  );

  return (
    <UserContext.Provider value={user}>                {/* WHY: user comes memoized from the session hook */}
      <CartContext.Provider value={cart}>
        {children}
      </CartContext.Provider>
    </UserContext.Provider>
  );
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;    // WHY: theme applies through a data attribute and CSS variables
  }, [theme]);                                         // WHY: components never consume theme from React - zero re-renders on toggle

  return (
    <button
      type="button"
      onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
      data-theme-toggle=""
    >
      Switch theme
    </button>
  );
}

export function OrderRow({ order }: { order: Order }) {
  const { count } = useCart();                         // WHY: subscribes to the cart context only
  return (
    <tr>
      <td>{order.id}</td>
      <td>{order.total}</td>
      <td>{count} items in cart</td>
    </tr>
  );
}

// WHY: shallow drilling is still fine - two levels, explicit, no pass-through renaming
function Sidebar({ user }: { user: User }) {
  return <NavSection user={user} />;
}
function NavSection({ user }: { user: User }) {
  return <span className="nav-user">{user.name}</span>;
}
```

The theme provider is the quiet win: because CSS variables carry the theme, no component subscribes to it, and the toggle re-renders only the button.

### Why it matters

- **Context updates fan out.** Every consumer of a context re-renders when its value identity changes; a god-context turns any state change into a tree-wide re-render.
- **Value identity is the contract.** A memoized value with stable `useMemo`/`useCallback` boundaries is what makes context cheap; without it, splitting contexts changes nothing.
- **Not every global needs React state.** Theme, locale, and feature flags applied through DOM attributes and CSS variables re-render nothing - the cheapest context is the one that does not exist.
- **Drilling is not a sin at shallow depth.** Two explicit levels document data flow better than a context; the cost of context (provider indirection, consumer hooks, identity discipline) is only worth paying past that.
- **Consumer hooks bound the API.** `useCart()` returning a narrow shape keeps call sites stable when the provider's internals change.

### Edge cases

- **Rapidly changing shared state** (keystroke broadcasts, animation values, mouse position) does not belong in context even when split - use an external store (`useSyncExternalStore`, or a store library) so subscribers can select slices.
- **Frequently updating context with expensive consumers:** split read paths further (count vs. actions), or move the expensive consumer to the store approach. Do not reach for `React.memo` first; measure.
- **SSR and default values:** a context default of `null` plus a guard hook beats a fabricated default user that renders wrong data silently.
- **Context in server components:** providers are client components; the App Router boundary rules in EX-11 decide where the provider sits.
- **Multiple instances of the same provider** (per-panel settings) are a feature of narrow contexts and impossible with a god-context - another reason to split.
- **Testing:** narrow contexts make it trivial to wrap a component in a test provider with exactly the state under test.

### Cross-references

- `../rules/web-rule-catalog.md` section 2 (Components, R-WEB-01..10) and section 3 (State, R-WEB-11..18).
- `../laws/web-architecture-laws.md` LAW-WEB-12 (state placement), LAW-WEB-13 (re-render locality).
- Related examples: EX-01 (props API as the alternative contract), EX-04 (hooks as the consumption layer), EX-11 (provider placement in the App Router tree).
- Verified by: component design gate and state/data gate in `../checklists/web-gate-checklists.md`.

## 7. EX-06 - TanStack Query key design and invalidation

**Shape:** a multi-tenant admin console - an orders list with filters and pagination, an order detail panel, and mutations that edit orders.
**Review triggers:** keys that omit filters, tenant, or user; string-concatenated keys; invalidating the entire cache after every mutation; hand-synced caches with `useState` mirrors; `refetchOnWindowFocus` surprises with user-specific data.

### Context

A query key is a cache address. Everything the response depends on - resource, filters, pagination, tenant, current user - must be inside the key, because the cache can only distinguish what the key distinguishes. LAW-WEB-01 says server state is not client state; the query library enforces it only if the key is complete. The second half of the design is invalidation: after a mutation, which cached entries are now stale? Broad invalidation (`invalidateQueries()` with no arguments) is safe and slow; exact writes with `setQueryData` are fast and fragile. The workable pattern is a key factory with hierarchical scopes, targeted invalidation by key shape, and exact writes only where the mutation response is authoritative.

### Bad

```tsx
// BAD: keys that under-specify, and invalidation that over-reaches.
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchOrderDetail, fetchOrders, updateOrderStatus, type Order } from './api';

export function OrdersPanelBad({ tenantId, userId }: { tenantId: string; userId: string }) {
  const [statusFilter, setStatusFilter] = useState<'all' | 'open' | 'shipped'>('all');
  const [page, setPage] = useState(1);

  const orders = useQuery({
    queryKey: ['orders'],                                  // PROBLEM: tenant, user, filter, and page are all missing from the key
    queryFn: () => fetchOrders({ tenantId, userId, status: statusFilter, page }),
  });
  // PROBLEM: switching tenant reuses the cached list of the previous tenant
  // PROBLEM: changing the filter shows a stale list while the fetch lands whenever it lands

  return (
    <section>
      <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as 'all' | 'open' | 'shipped')}>
        <option value="all">All</option>
        <option value="open">Open</option>
        <option value="shipped">Shipped</option>
      </select>
      <ul>
        {orders.data?.items.map((o) => <li key={o.id}>{o.id} - {o.status}</li>)}
      </ul>
    </section>
  );
}

export function useMarkShippedBad() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (order: Order) => updateOrderStatus(order.id, 'shipped'),
    onSuccess: () => {
      qc.invalidateQueries();                              // PROBLEM: invalidates every query in the app - the whole page refetches
    },
  });
}

export function OrderDetailBad({ orderId }: { orderId: string }) {
  const detail = useQuery({
    queryKey: `order-detail-${orderId}`,                   // PROBLEM: string keys cannot be partially matched for invalidation
    queryFn: () => fetchOrderDetail(orderId),
  });
  if (!detail.data) return <p>Loading order...</p>;
  return <h2>Order {detail.data.id}</h2>;
}
```

The under-specified key is a correctness bug, not a style issue: switching tenants shows tenant A's orders under tenant B. The blanket invalidation is a performance bug: one status change refetches every list, detail, and dashboard widget on the page.

### Good

```tsx
// GOOD: a key factory scopes every dimension; invalidation is targeted; exact writes where the response is authoritative.
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchOrderDetail, fetchOrders, updateOrderStatus, type Order, type OrderStatus } from './api';

type OrderFilters = { status: 'all' | 'open' | 'shipped'; page: number };
type OrderListScope = { tenantId: string; userId: string; filters: OrderFilters };

export const orderKeys = {
  all: ['orders'] as const,                                        // WHY: root - lets a logout clear every order query by shape
  lists: () => [...orderKeys.all, 'list'] as const,                // WHY: every list descends from lists() - invalidate all lists at once
  list: (scope: OrderListScope) => [...orderKeys.lists(), scope] as const,
  details: () => [...orderKeys.all, 'detail'] as const,            // WHY: every detail descends from details()
  detail: (orderId: string) => [...orderKeys.details(), orderId] as const,
};

export function OrdersPanel({ tenantId, userId }: { tenantId: string; userId: string }) {
  const [filters, setFilters] = useState<OrderFilters>({ status: 'all', page: 1 });

  const orders = useQuery({
    queryKey: orderKeys.list({ tenantId, userId, filters }),       // WHY: every dependency is in the key - tenant switch is a different cache entry
    queryFn: () => fetchOrders({ tenantId, userId, ...filters }),
    placeholderData: keepPreviousData,                             // WHY: filter changes show the old page while the new one loads, marked as stale
  });

  return (
    <section>
      <select
        value={filters.status}
        onChange={(e) => setFilters((f) => ({ ...f, status: e.target.value as OrderStatus | 'all', page: 1 }))}
        aria-label="Filter orders by status"
      >
        <option value="all">All</option>
        <option value="open">Open</option>
        <option value="shipped">Shipped</option>
      </select>
      <ul>
        {orders.data?.items.map((o) => <li key={o.id}>{o.id} - {o.status}</li>)}
      </ul>
    </section>
  );
}

export function OrderDetail({ orderId }: { orderId: string }) {
  const detail = useQuery({
    queryKey: orderKeys.detail(orderId),                           // WHY: array key - partial matching works for lists() and details()
    queryFn: () => fetchOrderDetail(orderId),
  });
  if (!detail.data) return <p>Loading order...</p>;
  return <h2>Order {detail.data.id}</h2>;
}

export function useMarkShipped() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (order: Order) => updateOrderStatus(order.id, 'shipped'),
    onSuccess: (updated: Order) => {
      qc.setQueryData(orderKeys.detail(updated.id), updated);      // WHY: the mutation response is authoritative for this one entry - write it exactly
      qc.invalidateQueries({ queryKey: orderKeys.lists() });       // WHY: lists may contain this order - invalidate the family, let each list refetch on demand
    },
  });
}

export function useClearUserData() {
  const qc = useQueryClient();
  return () => qc.removeQueries({ queryKey: orderKeys.all });      // WHY: on logout, drop order cache by root shape - no user data lingers
}
```

With the factory, `invalidateQueries({ queryKey: orderKeys.lists() })` matches every list regardless of filters - that is the payoff of hierarchical keys over string keys.

### Why it matters

- **The key is the correctness boundary.** Missing tenant or user in a key serves one user's data to another - a security incident, not a bug (LAW-WEB-01, LAW-WEB-15).
- **Targeted invalidation is the difference between a snappy and a sluggish app.** Blanket invalidation refetches everything visible; hierarchical keys make "this family is stale" a one-line, provably-scoped statement.
- **String keys break partial matching.** The array shape is what lets `lists()` match every list key; string interpolation forfeits the main feature of the cache.
- **`keepPreviousData` makes filter paging feel instant** while keeping the key honest - the old data is visibly stale instead of the UI flashing an empty state.
- **Exact writes need authority.** `setQueryData` is only legitimate when the mutation response is the full new state of that entry; otherwise invalidate and let the query refetch.

### Edge cases

- **Non-serializable values in keys** (Date objects, functions, class instances) hash unpredictably; put primitives or plain objects in keys and serialize deliberately.
- **Key order matters for equality.** `['orders', { a: 1, b: 2 }]` and `['orders', { b: 2, a: 1 }]` hash the same (object keys are sorted), but array element order differs - keep the factory as the single source of key construction.
- **Server-side pagination with cursor tokens:** include the cursor in the scope, or model pages as `[...scope, { cursor }]`; never mutate a cached page in place.
- **Optimistic updates** layer on top of this design - EX-07 shows the full `onMutate`/rollback shape using the same key factory.
- **Dependent queries** (`enabled: !!userId`) still belong under the same factory; the enabled flag gates fetching, the key still contains the user.
- **Multiple QueryClients** (tests, storybook) get the same factory - keys are global identifiers, so two caches must agree on the namespace.

### Cross-references

- `../rules/web-rule-catalog.md` section 4 (Data fetching, R-WEB-19..26).
- `../laws/web-architecture-laws.md` LAW-WEB-01 (server state is not client state), LAW-WEB-02 (cache invalidation), LAW-WEB-15 (security boundary).
- Related examples: EX-07 (optimistic writes on these keys), EX-03 (the hand-rolled fetch this replaces), EX-11 (server-side fetching alternative).
- Verified by: state/data gate (SD items) in `../checklists/web-gate-checklists.md`.

## 8. EX-07 - Optimistic update with rollback

**Shape:** a task list where toggling a task's completion updates the UI immediately, then reconciles with the server.
**Review triggers:** local state mirrors of query data, optimistic writes without rollback, missing `cancelQueries`, refetch storms in `onSuccess`, optimistic writes on destructive or financial actions.

### Context

An optimistic update writes the expected post-mutation state into the cache before the server confirms, so the UI responds at interaction speed. The price is a contract: if the server rejects - or an in-flight refetch lands mid-write - the cache must return to a known-good state, and the user must learn the change did not happen. The canonical TanStack Query sequence in `useMutation` is: `onMutate` cancels competing refetches and snapshots the affected cache slices; the optimistic write happens; `onError` restores the snapshot and surfaces a message; `onSettled` invalidates so the server remains the source of truth. Anything less - especially optimistic writes into `useState` mirrors - reintroduces LAW-WEB-01's duplicated server state, with no recovery path.

### Bad

```tsx
// BAD: optimistic UI built on a local mirror, with no rollback path.
import { useEffect, useState } from 'react';
import { fetchTodos, toggleTodo, type Todo } from './api';

export function TodoListBad() {
  const [todos, setTodos] = useState<Todo[]>([]);      // PROBLEM: a useState mirror of server data - LAW-WEB-01 violation
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTodos().then((t) => { setTodos(t); setLoading(false); });
  }, []);

  async function handleToggle(todo: Todo) {
    setTodos((prev) => prev.map((t) => (t.id === todo.id ? { ...t, done: !t.done } : t)));  // PROBLEM: optimistic write, no snapshot
    try {
      await toggleTodo(todo.id);
    } catch {
      // PROBLEM: catch swallows the failure - the toggle stays flipped in the UI forever
      // PROBLEM: no message, no revert; the user believes the task state changed
    }
  }

  return (
    <ul>
      {loading && <li>Loading...</li>}
      {todos.map((t) => (
        <li key={t.id}>
          <label>
            <input type="checkbox" checked={t.done} onChange={() => handleToggle(t)} />
            {t.title}
          </label>
        </li>
      ))}
    </ul>
  );
}
```

The failure mode is silent divergence: the checkbox says done, the server says not done, and a refetch on the next visit flips it back - users experience the app "changing their data by itself".

### Good

```tsx
// GOOD: optimistic write into the query cache, snapshot rollback, settle-time reconciliation.
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchTodos, toggleTodo, type Todo } from './api';

const todoKeys = {
  all: ['todos'] as const,
  lists: () => [...todoKeys.all, 'list'] as const,
  list: (scope: 'open' | 'done') => [...todoKeys.lists(), scope] as const,
};

export function useTodos(scope: 'open' | 'done') {
  return useQuery({
    queryKey: todoKeys.list(scope),
    queryFn: () => fetchTodos(scope),
  });
}

export function useToggleTodo() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (todo: Todo) => toggleTodo(todo.id, !todo.done),

    onMutate: async (next: Todo) => {
      await qc.cancelQueries({ queryKey: todoKeys.lists() });        // WHY: an in-flight refetch would clobber the optimistic write
      const previousLists = qc.getQueriesData<Todo[]>({ queryKey: todoKeys.lists() });  // WHY: snapshot every list slice the write may touch

      qc.setQueryData<Todo[]>(todoKeys.list('open'), (old) =>
        old
          ? next.done
            ? old.filter((t) => t.id !== next.id)                    // WHY: done tasks leave the open list optimistically
            : old.map((t) => (t.id === next.id ? { ...t, done: false } : t))
          : old,
      );
      qc.setQueryData<Todo[]>(todoKeys.list('done'), (old) =>
        old
          ? next.done
            ? [{ ...next, done: true }, ...old]
            : old.filter((t) => t.id !== next.id)
          : old,
      );

      return { previousLists };                                      // WHY: context carries the snapshot to onError
    },

    onError: (_error: unknown, _todo: Todo, context: { previousLists: [readonly unknown[], Todo[] | undefined][] } | undefined) => {
      context?.previousLists.forEach(([key, data]) => qc.setQueryData(key, data));  // WHY: rollback restores the exact pre-write cache
      qc.getQueryCache().config.onError?.(_error);                   // WHY: route error reporting through the app's single telemetry hook
    },

    onSettled: () => {
      qc.invalidateQueries({ queryKey: todoKeys.lists() });          // WHY: reconcile with the server regardless of outcome - the server wins
    },
  });
}

export function TodoList({ scope }: { scope: 'open' | 'done' }) {
  const todos = useTodos(scope);
  const toggle = useToggleTodo();

  return (
    <ul>
      {todos.data?.map((t) => (
        <li key={t.id}>
          <label>
            <input
              type="checkbox"
              checked={t.done}
              disabled={toggle.isPending}                            // WHY: one in-flight toggle at a time keeps the snapshot model sound
              onChange={() => toggle.mutate(t)}
            />
            {t.title}
          </label>
        </li>
      ))}
    </ul>
  );
}
```

The three hooks (`onMutate`, `onError`, `onSettled`) are the entire contract. Each exists because a specific failure - racing refetch, server rejection, divergence after success - has a named recovery.

### Why it matters

- **Optimism without rollback is lying to the user.** The failed toggle that stays flipped converts a cheap API error into a data-integrity incident the user discovers later.
- **`cancelQueries` is not optional.** TanStack Query refetches on mount and window focus; without cancellation, a refetch landing between the write and the server response erases the optimistic state mid-flight.
- **Snapshots beat inverse writes.** Computing the "undo" transformation is error-prone for non-trivial state; `getQueriesData` snapshots and restores are mechanical and provably exact.
- **`onSettled` keeps the server authoritative.** Even a successful optimistic write can differ from the server's view (timestamps, reordering, server-side filtering); invalidation reconciles without a user-visible flash.
- **Scope of disable matters.** Disabling the control while `isPending` bounds concurrency; allowing parallel toggles requires per-item pending tracking and per-item snapshots.

### Edge cases

- **Financial, destructive, or legal actions** (payments, deletes, consent) should not be optimistic - a pessimistic spinner is the correct UX when being wrong is expensive. Optimism is for low-stakes, high-frequency interactions.
- **Concurrent editors:** if another user can mutate the same entity, optimistic state can silently mask a lost update; add a version field to the mutation and treat version conflicts as rollback-plus-refetch.
- **Offline queues:** optimistic writes plus an offline mutation queue is a system, not a hook - the rollback contract must move to the queue's replay logic.
- **Optimistic entries not yet created** (adding an item) need a temporary ID strategy; generate a client-side ID and reconcile or replace it on settle, otherwise subsequent edits target an ID the server does not know.
- **Rollback UX:** after a rollback, show a toast naming the reverted change ("Changes reverted - connection lost"); silently reverting reads as the app misbehaving.
- **Testing:** the mutation is testable with a failing `mutationFn` mock - assert the cache equals the snapshot after `onError` runs (see the testing gate for the harness shape).

### Cross-references

- `../rules/web-rule-catalog.md` section 4 (Data fetching, R-WEB-19..26).
- `../laws/web-architecture-laws.md` LAW-WEB-01 (server state is not client state), LAW-WEB-02 (cache invalidation), LAW-WEB-11 (latency perception).
- Related examples: EX-06 (the key factory these writes use), EX-02 (form submission without optimism), EX-08 (what happens when the mutation itself throws during render).
- Verified by: state/data gate (SD items) in `../checklists/web-gate-checklists.md`.

## 9. EX-08 - Error boundary placement

**Shape:** a dashboard route with a header, a stats widget, a chart, and a table - where one widget's renderer can throw on malformed data.
**Review triggers:** a single boundary at the app root, boundaries without reset, `catch` blocks that swallow render errors, expectations that boundaries catch event-handler or async errors, fallbacks with no recovery affordance.

### Context

An error boundary is a component that catches errors thrown *while rendering* its descendants and renders a fallback instead of unmounting the tree. Placement decides blast radius: one boundary at the root means any widget bug blanks the whole application; a boundary per independent region means the chart failing leaves the header, stats, and table working. React has no function-component boundary API - boundaries are class components, or `error.tsx` files in the Next.js App Router. The placement rule from the catalog: one boundary per route, plus one per independently failing region (widget, panel, feature island), each with a fallback that names the region and offers a reset.

### Bad

```tsx
// BAD: one root boundary, no reset, silent catches elsewhere.
import { Component, createContext, useContext, type ErrorInfo, type ReactNode } from 'react';
import { DashboardHeader } from './DashboardHeader';
import { StatsWidget } from './StatsWidget';
import { RevenueChart } from './RevenueChart';
import { OrdersTable } from './OrdersTable';

class RootErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error);          // PROBLEM: console-only reporting - nothing reaches telemetry
  }

  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong.</h1>;   // PROBLEM: whole app down, no retry, no region name
    }
    return this.props.children;
  }
}

export function DashboardPageBad() {
  const { startDate } = useContext(DateRangeContext);

  return (
    <RootErrorBoundary>
      <DashboardHeader />
      <StatsWidget />
      <RevenueChart startDate={startDate} />   {/* PROBLEM: a malformed revenue point unmounts the entire dashboard */}
      <OrdersTable />
    </RootErrorBoundary>
  );
}

const DateRangeContext = createContext<{ startDate: string }>({ startDate: '2024-01-01' });

export function RevenueChartBad({ startDate }: { startDate: string }) {
  try {
    return <CanvasChart startDate={startDate} />;
  } catch {
    return null;                 // PROBLEM: try/catch around render does not catch child render errors - and a null return hides the failure
  }
}

function CanvasChart({ startDate }: { startDate: string }) {
  return <div className="chart" data-start={startDate}>Chart canvas</div>;
}
```

Two different misunderstandings appear here: the boundary is so coarse it is useless (everything dies together), and the `try/catch` pretends to be a boundary but does not catch child throws - it only catches synchronous throws in its own body.

### Good

```tsx
// GOOD: route boundary plus per-region boundaries, each with named fallback and reset.
import { Component, useState, type ErrorInfo, type ReactNode } from 'react';
import { DashboardHeader } from './DashboardHeader';
import { StatsWidget } from './StatsWidget';
import { RevenueChart } from './RevenueChart';
import { OrdersTable } from './OrdersTable';

type BoundaryProps = { region: string; children: ReactNode };
type BoundaryState = { error: Error | null };

export class RegionErrorBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): BoundaryState {
    return { error };                                        // WHY: render the fallback from the error itself
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    reportToTelemetry({ region: this.props.region, error, componentStack: info.componentStack });  // WHY: one reporting point, region-tagged
  }

  reset = () => this.setState({ error: null });              // WHY: reset re-renders children; the failing render is attempted again

  render() {
    if (this.state.error) {
      return (
        <section role="alert" aria-label={`${this.props.region} failed`}>
          <p>The {this.props.region} could not be displayed.</p>
          <button type="button" onClick={this.reset}>Try again</button>
        </section>
      );
    }
    return this.props.children;
  }
}

export function DashboardPage({ startDate }: { startDate: string }) {
  const [rangeKey, setRangeKey] = useState('2024-Q1');

  return (
    <RegionErrorBoundary region="dashboard shell">           {/* WHY: the shell still has a boundary - navigation and header errors are caught here */}
      <DashboardHeader />
      <RegionErrorBoundary region="stats widget">            {/* WHY: one boundary per independently failing region */}
        <StatsWidget />
      </RegionErrorBoundary>
      <RegionErrorBoundary region="revenue chart" key={rangeKey}>  {/* WHY: key resets the boundary when the range changes - stale error state cannot survive a data change */}
        <RevenueChart startDate={startDate} />
      </RegionErrorBoundary>
      <RegionErrorBoundary region="orders table">
        <OrdersTable />
      </RegionErrorBoundary>
    </RegionErrorBoundary>
  );
}

export function DateRangePicker({ onChange }: { onChange: (key: string) => void }) {
  return (
    <select
      aria-label="Dashboard date range"
      onChange={(e) => {
        try {
          onChange(e.target.value);                          // WHY: event-handler errors need their own try/catch - boundaries do not fire for events
        } catch (err) {
          reportToTelemetry({ region: 'date range picker', error: err });
        }
      }}
    >
      <option value="2024-Q1">Q1 2024</option>
      <option value="2024-Q2">Q2 2024</option>
    </select>
  );
}

function reportToTelemetry(payload: { region: string; error: unknown; componentStack?: string }) {
  // Replace with the project's telemetry client; shape is stable across implementations.
  window.dispatchEvent(new CustomEvent('app-error', { detail: payload }));
}
```

The chart failing now collapses one region; the header, stats, and table keep working, and the fallback names the region so the report "revenue chart could not be displayed" is actionable.

### Why it matters

- **Blast radius is a design decision.** Without regional boundaries, one malformed data point in one widget is a full-page outage; with them, it is one gray box.
- **Boundaries catch render errors only.** Event handlers, async callbacks, and server-side rendering failures are different regimes - pretending a boundary covers them leaves those errors unhandled.
- **Reset is the difference between a dead end and a recovery.** A fallback with a working "Try again" button turns a crash into a hiccup; without reset, the only exit is a page reload.
- **`key` is the reset that data changes need.** A boundary that caught an error on range A will show that stale fallback for range B unless the key changes - a classic "the error never goes away" report.
- **Telemetry needs the region.` componentDidCatch with a region label turns "white screen" reports into scoped incidents with a component stack.

### Edge cases

- **Next.js App Router:** route segments take `error.tsx` (a client component receiving `error` and `reset()`), which is the same pattern with framework wiring; nest `error.tsx` per segment for regional recovery. Layout errors propagate to the parent segment's boundary.
- **Boundaries do not catch:** errors in event handlers, async code (promises, timeouts), errors thrown in the boundary's own render, and server-component errors (those surface in the nearest `error.tsx`).
- **Hydration mismatches** surface as errors during hydration; a boundary catches them, but the correct fix is the hydration discipline in `faq/web-faq.md`, not a prettier fallback.
- **Error boundaries and Suspense compose:** an error thrown by a suspended child's promise rejection is caught by the nearest boundary above the Suspense - place one per streamed region; see EX-12.
- **Do not wrap loops:** a boundary per list row means hundreds of boundaries; wrap the list, and let the fallback render a list-level message.
- **The boundary must not throw.** Keep `getDerivedStateFromError` and the fallback minimal; a throwing fallback produces a blank screen with no diagnostic.

### Cross-references

- `../rules/web-rule-catalog.md` section 2 (Components, R-WEB-01..10) and section 9 (Testing, R-WEB-55..60) for boundary tests.
- `../laws/web-architecture-laws.md` LAW-WEB-06 (HTML-first progressive enhancement), LAW-WEB-11 (latency perception).
- Related examples: EX-12 (boundaries around streamed regions), EX-07 (mutation errors, which never reach boundaries).
- Verified by: component design gate (CD items) and testing gate (TN items) in `../checklists/web-gate-checklists.md`.

## 10. EX-09 - Accessible dialog pattern

**Shape:** a "Delete project?" confirmation dialog opened from a settings page.
**Review triggers:** a styled `div` overlay with `onClick`, no focus management, background content still tabbable, `Esc` unhandled, focus not restored to the opener, body scroll not locked, missing dialog label.

### Context

A dialog is a contract with the user's attention: while it is open, the rest of the page is inert - visually dimmed, unreachable by keyboard, invisible to the screen reader's virtual cursor - and the dialog itself is labelled, focusable, and escapable. Browsers ship this contract as the native `<dialog>` element (`showModal()` provides focus trapping, `Esc`, and inertness). When a project needs a composed version (styling constraints, animation control), the pattern has seven obligations: correct role and label, `aria-modal`, focus moved in on open, focus trapped while open, `Esc` closes, background inert, and focus restored to the opener on close. Miss any one and keyboard or screen-reader users are stranded in a page whose interactive elements have all disappeared behind a modal they cannot perceive.

### Bad

```tsx
// BAD: a modal that is only a well-styled div.
import { useState } from 'react';
import { projects } from './data';

export function SettingsPageBad() {
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <main>
      <h1>Project settings</h1>
      <button type="button" onClick={() => setConfirmOpen(true)}>Delete project</button>

      {confirmOpen && (
        <div className="overlay" onClick={() => setConfirmOpen(false)}>   {/* PROBLEM: div overlay - no role, no label, no Esc handling */}
          <div className="dialog">
            <h2>Delete project</h2>
            <p>This permanently removes the project and all deploys.</p>
            <button type="button" onClick={() => setConfirmOpen(false)}>Cancel</button>
            <button type="button" className="danger" onClick={() => projects.deleteAll()}>Delete</button>
          </div>
        </div>
      )}
    </main>
  );
}
```

Opening this dialog moves focus nowhere: the screen reader still announces the page behind, `Tab` cycles invisible buttons under the overlay, `Esc` does nothing, and after closing with the mouse the user's focus was never anywhere in particular. Every one of those is a defect, not a nuance.

### Good (native element first)

```tsx
// GOOD: the native dialog element implements the whole contract.
import { useRef } from 'react';

export function DeleteProjectDialog({ onConfirm }: { onConfirm: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button type="button" onClick={() => ref.current?.showModal()}>   {/* WHY: showModal applies inertness and focus trapping for free */}
        Delete project
      </button>
      <dialog
        ref={ref}
        onClose={() => { /* WHY: the close event fires for Esc too - cleanup hooks live here */ }}
        aria-labelledby="delete-title"
      >
        <h2 id="delete-title">Delete project</h2>
        <p>This permanently removes the project and all deploys.</p>
        <form method="dialog">                                          {/* WHY: method=dialog closes the dialog natively */}
          <button type="submit" value="cancel">Cancel</button>
          <button
            type="button"
            className="danger"
            onClick={() => {
              onConfirm();
              ref.current?.close();
            }}
          >
            Delete
          </button>
        </form>
      </dialog>
    </>
  );
}
```

For the composed version - when styling or animation rules out the native element - every obligation must be met by hand:

```tsx
// GOOD: composed dialog meeting all seven obligations.
import { useEffect, useRef, type ReactNode } from 'react';

const FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

export function ModalDialog({
  labelId,
  onClose,
  children,
}: {
  labelId: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<Element | null>(null);

  useEffect(() => {
    openerRef.current = document.activeElement;                       // WHY: obligation 7 - remember the opener before focus moves
    const dialog = dialogRef.current;
    if (!dialog) return;

    const focusables = dialog.querySelectorAll<HTMLElement>(FOCUSABLE);
    (focusables[0] ?? dialog).focus();                                // WHY: obligation 3 - focus enters the dialog immediately

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';                          // WHY: obligation 6a - background scroll is locked

    function onKeydown(event: KeyboardEvent) {
      if (event.key === 'Escape') {                                   // WHY: obligation 5 - Esc closes
        event.stopPropagation();
        onClose();
        return;
      }
      if (event.key === 'Tab') {                                      // WHY: obligation 4 - trap Tab inside the dialog
        const items = Array.from(dialog!.querySelectorAll<HTMLElement>(FOCUSABLE));
        if (items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener('keydown', onKeydown, true);
    return () => {                                                    // WHY: everything the effect added is undone on close
      document.removeEventListener('keydown', onKeydown, true);
      document.body.style.overflow = previousOverflow;
      (openerRef.current as HTMLElement | null)?.focus();             // WHY: obligation 7 - focus returns to the opener
    };
  }, [onClose]);

  return (
    <div className="overlay">
      <div
        ref={dialogRef}
        role="dialog"                                                  // WHY: obligation 1 - the role announces the dialog
        aria-modal="true"                                              // WHY: obligation 2 - virtual cursor is confined here
        aria-labelledby={labelId}                                      // WHY: obligation 1b - the dialog is labelled
        tabIndex={-1}                                                  // WHY: the container itself is focusable as a fallback target
      >
        {children}
      </div>
    </div>
  );
}

export function SettingsPage() {
  return (
    <main>
      <h1>Project settings</h1>
      <p>Projects are permanent workspaces for deploys and environments.</p>
    </main>
  );
}
```

In a real project, the inert background (obligation 6b) is set with the `inert` attribute on the page root while the dialog is open - one line in the effect, `document.getElementById('root')?.setAttribute('inert', '')` and its removal in cleanup.

### Why it matters

- **Keyboard users are stranded without a trap.** With no trap, `Tab` moves through buttons that are visually hidden under the overlay; the user operates UI they cannot see.
- **Screen readers need `role`, `aria-modal`, and a label.** Without them, the dialog is announced as ordinary text and the user does not know an interaction boundary exists.
- **Focus restoration is navigation.** After closing, the user expects to continue from where they were; focus dropped to `body` restarts their journey from the top of the page.
- **`Esc` is a learned convention** across every modal on the web; a dialog without it feels broken to power users and is a WCAG-level failure for keyboard-only flows.
- **Scroll bleed breaks orientation.** The page scrolling behind a modal is disorienting and shifts the overlay; locking body scroll is part of the inertness contract.
- **The native element does all of this.** `showModal()` gives trapping, `Esc`, and inertness natively - prefer it unless the design system specifically requires the composed version.

### Edge cases

- **Nested dialogs** (confirm inside a dialog) must stack traps in order; each new dialog saves and restores the previous focus chain. Prefer redesigning to avoid nesting.
- **Portals:** a dialog rendered through a portal still traps via `document`-level key handling as above; the `inert` attribute must target the app root, not the portal's parent.
- **Animations on open** delay where focus lands; move focus immediately and animate the container, never the focus.
- **Initial focus target:** focus the first focusable element or the dialog container itself; focusing the destructive action by default is an anti-pattern - make "Cancel" the first focusable in confirmations.
- **`alertdialog`** is the correct role when the dialog requires a decision (destructive confirms) and `role="dialog"` for informational content.
- **Production shortcut:** Radix primitives (used by the shadcn pattern in `../sources/web-ecosystem-repos.md`) implement all seven obligations and are the catalog's default when the native element does not fit.

### Cross-references

- `../rules/web-rule-catalog.md` section 8 (Accessibility, R-WEB-49..54).
- `../laws/web-architecture-laws.md` LAW-WEB-09 (accessibility floor).
- Related examples: EX-10 (the other composite ARIA pattern), EX-02 (forms inside dialogs keep their own state machine).
- Verified by: accessibility gate (AX items) in `../checklists/web-gate-checklists.md`.

## 11. EX-10 - Accessible combobox pattern

**Shape:** a city autocomplete field - the user types, a filtered option list opens, keyboard and mouse both select.
**Review triggers:** a custom dropdown driven by mouse events only, an input without `role="combobox"` or `aria-expanded`, selection by index arithmetic with no `aria-activedescendant`, no "no results" announcement, options without stable IDs.

### Context

A combobox is a text input that controls a listbox - the ARIA 1.2 pattern is precise about who plays which role. The input keeps `role="combobox"` with `aria-expanded`, `aria-controls` pointing at the listbox, and `aria-activedescendant` pointing at the highlighted option; the options are `role="option"` elements with stable IDs and `aria-selected`. Because focus stays on the input (the `activedescendant` model), the pattern works with screen readers without moving DOM focus into the list. The keyboard contract: ArrowDown/ArrowUp move the highlight, Home/End jump, Enter selects, Esc closes and restores the query, Tab selects-and-leaves. The filtering is a presentational concern; the accessibility contract above is not negotiable, and each piece maps to a distinct assistive-tech behavior.

### Bad

```tsx
// BAD: a mouse-only autocomplete pretending to be a combobox.
import { useState } from 'react';

type City = { id: string; name: string };
const CITIES: City[] = [
  { id: 'sf', name: 'San Francisco' },
  { id: 'sd', name: 'San Diego' },
  { id: 'sj', name: 'San Jose' },
  { id: 'la', name: 'Los Angeles' },
];

export function CityPickerBad({ onSelect }: { onSelect: (city: City) => void }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);

  const matches = CITIES.filter((c) => c.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="city-picker">
      <input
        value={query}
        onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
        placeholder="City"
      />
      {open && (
        <ul className="city-list">                              {/* PROBLEM: not a listbox - no role, no aria-controls link */}
          {matches.map((c) => (
            <li
              key={c.id}
              onClick={() => { onSelect(c); setQuery(c.name); setOpen(false); }}   // PROBLEM: click-only selection; no keyboard path
            >
              {c.name}
            </li>
          ))}
        </ul>
      )}
      {matches.length === 0 && <span>No cities found</span>}   {/* PROBLEM: not announced - screen reader users never learn the search failed */}
    </div>
  );
}
```

A keyboard user can type but never reach the options: the `li` elements are not focusable, no arrow keys work, and Enter does nothing. The screen-reader user hears an input and, if lucky, some text that appears below it with no relationship announced.

### Good

```tsx
// GOOD: ARIA 1.2 combobox - focus stays on the input; the list is linked and announced.
import { useId, useState } from 'react';

type City = { id: string; name: string };
const CITIES: City[] = [
  { id: 'sf', name: 'San Francisco' },
  { id: 'sd', name: 'San Diego' },
  { id: 'sj', name: 'San Jose' },
  { id: 'la', name: 'Los Angeles' },
];

export function CityPicker({ onSelect }: { onSelect: (city: City) => void }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const listboxId = useId();                                   // WHY: stable, collision-free IDs - the pattern's connective tissue
  const optionId = (index: number) => `${listboxId}-option-${index}`;  // WHY: activedescendant needs an id per option

  const matches = CITIES.filter((c) => c.name.toLowerCase().includes(query.toLowerCase()));

  function select(city: City) {
    onSelect(city);
    setQuery(city.name);
    setOpen(false);
    setActiveIndex(-1);
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();                                // WHY: prevent caret jump; open with highlight on first match
        setOpen(true);
        setActiveIndex((i) => Math.min(i + 1, matches.length - 1));
        break;
      case 'ArrowUp':
        event.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
        break;
      case 'Home':
        if (open) { event.preventDefault(); setActiveIndex(0); }
        break;
      case 'End':
        if (open) { event.preventDefault(); setActiveIndex(matches.length - 1); }
        break;
      case 'Enter':
        event.preventDefault();
        if (open && activeIndex >= 0 && matches[activeIndex]) select(matches[activeIndex]);
        break;
      case 'Escape':
        setOpen(false);                                        // WHY: Esc closes and restores the typed query untouched
        setActiveIndex(-1);
        break;
      case 'Tab':
        if (open && activeIndex >= 0 && matches[activeIndex]) select(matches[activeIndex]);  // WHY: Tab selects and leaves, per the pattern
        break;
    }
  }

  return (
    <div className="city-picker">
      <label htmlFor="city-input">City</label>
      <input
        id="city-input"
        role="combobox"                                        // WHY: the input announces itself as a combobox
        aria-expanded={open}                                   // WHY: state changes are announced without focus moves
        aria-controls={open ? listboxId : undefined}           // WHY: the input owns the listbox it controls
        aria-autocomplete="list"                               // WHY: declares that completion comes from a list of values
        aria-activedescendant={open && activeIndex >= 0 ? optionId(activeIndex) : undefined}  // WHY: the highlight is announced while focus stays on the input
        aria-describedby="city-hint"
        autoComplete="off"
        value={query}
        onChange={(e) => { setQuery(e.target.value); setOpen(true); setActiveIndex(0); }}
        onKeyDown={onKeyDown}
        onBlur={() => { setOpen(false); }}                     // WHY: blur closes; onMouseDown on options prevents blur-before-click races
      />
      <span id="city-hint" className="sr-only">Use up and down arrows to browse matches, Enter to select.</span>
      <span role="status" aria-live="polite" className="sr-only">              {/* WHY: result count changes are announced politely */}
        {open ? `${matches.length} matching cities` : ''}
      </span>
      {open && (
        <ul
          id={listboxId}
          role="listbox"                                      // WHY: the linked listbox role
          aria-label="Matching cities"
        >
          {matches.map((city, index) => (
            <li
              key={city.id}
              id={optionId(index)}                             // WHY: every option has the stable id activedescendant points at
              role="option"                                    // WHY: options are announced as a selectable set
              aria-selected={index === activeIndex}            // WHY: the highlight state is exposed, not guessed by the reader
              className={index === activeIndex ? 'active' : ''}   {/* WHY: visual highlight mirrors the a11y state */}
              onMouseDown={(e) => e.preventDefault()}          // WHY: keeps focus on the input so onBlur does not close before click lands
              onClick={() => select(city)}
            >
              {city.name}
            </li>
          ))}
        </ul>
      )}
      {open && matches.length === 0 && (
        <div className="city-empty">No cities match your search.</div>   {/* WHY: visible empty state; the live region above announces it */}
      )}
    </div>
  );
}
```

Every ARIA attribute here does a job that a screen reader user can hear: open/closed state, list ownership, highlight position, option count.

### Why it matters

- **Keyboard access is the contract.** The pattern exists because mouse-only dropdowns make the feature unusable for keyboard users - and because `aria-activedescendant` lets screen readers announce the moving highlight without DOM focus churn.
- **State must be announced, not visible only.** `aria-expanded`, `aria-selected`, and the live region carry state to assistive tech; a class name carries it only to eyes.
- **Stable IDs are the wiring.** `aria-controls` and `aria-activedescendant` are ID references; `useId` prevents collisions in lists rendered multiple times per page.
- **`onMouseDown` preventDefault is the classic race fix** - without it, the input's blur closes the list before the option's click event fires, and selection silently fails.
- **The live region turns silence into information.** "3 matching cities" and "No cities match" are the two messages a screen-reader user needs; without them the feature reads as "typing does nothing".
- **Empty state is part of the pattern,** not a styling concern: an unannounced empty list is indistinguishable from a broken input.

### Edge cases

- **Async option loading:** while fetching, set `aria-busy="true"` on the listbox container and keep the previous options visible; announcing a spinner requires no extra live region - the status region covers it.
- **Grouped options** (by country): wrap groups in `role="group"` with `aria-labelledby` pointing at the group heading; the flat `optionId` indexing stays per flat list.
- **Long lists:** virtualization is fine as long as option IDs are stable per value (derive from the option's ID, not its render index) - index-derived IDs break when the window scrolls.
- **Free-text allowed** (`aria-autocomplete="both"`): Enter with no highlighted option submits the typed query; the pattern adds an explicit "Use my text" affordance in that case.
- **Mobile:** a native `<select>` with `autoComplete` attributes is often the better mobile control; the combobox pattern is for the desktop-grade search experience, and both can ship behind a match-media decision.
- **Production shortcut:** the same Radix primitives noted in EX-09 implement this pattern; hand-roll only when the design system forbids the dependency.

### Cross-references

- `../rules/web-rule-catalog.md` section 8 (Accessibility, R-WEB-49..54).
- `../laws/web-architecture-laws.md` LAW-WEB-09 (accessibility floor), LAW-WEB-06 (HTML-first progressive enhancement).
- Related examples: EX-09 (dialog focus contract - composes with combobox-in-dialog), EX-05 (the filtered list's data source).
- Verified by: accessibility gate (AX items) in `../checklists/web-gate-checklists.md`.

## 12. EX-11 - Next.js server and client boundary decisions

**Shape:** a product page in the App Router - server-rendered content, one interactive add-to-cart control, one interactive gallery.
**Review triggers:** `'use client'` on a layout or page root, fetching in a client `useEffect` for initial render data, secrets imported into client components, passing functions or class instances as props across the boundary, wrappers that make whole subtrees client for one onClick.

### Context

The App Router's default is server components: they run only on the server, add zero bytes to the bundle, and can talk to the database directly. Client components - anything that imports from a file with `'use client'` at the top - are the islands of interactivity inside that server tree. The boundary decision for each file is therefore: does this file need state, effects, browser APIs, or event handlers? If yes, client; if not, leave it server. The two structural rules that keep boundaries healthy: data flows down (server components fetch and pass serializable props), interactions flow up (client components call server actions). The boundary is also a security line - code in a client component ships to the browser, so a secret imported there is a leak (LAW-WEB-15).

### Bad

```tsx
// BAD: one 'use client' at the top of the page makes everything client.
'use client';                                                    // PROBLEM: the whole subtree - header, content, footer - ships as JS

import { useEffect, useState } from 'react';
import { db } from './db';                                       // PROBLEM: database client bundled for the browser - connection string at risk
import { getProduct, getReviews, type Product } from './api';

export default function ProductPageBad({ slug }: { slug: string }) {
  const [product, setProduct] = useState<Product | null>(null);
  const [reviews, setReviews] = useState<{ rating: number; body: string }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {                                              // PROBLEM: fetching initial-render data in an effect - empty first paint, SEO sees nothing
    db.query('select * from products where slug = $1', [slug])
      .then((p) => setProduct(p.rows[0]));
    getProduct(slug).then((p) => setProduct(p));
    getReviews(slug).then((r) => setReviews(r.items));
    setLoading(false);                                           // PROBLEM: setLoading runs before the promises resolve - the flag lies
  }, [slug]);

  if (loading || !product) return <p>Loading...</p>;

  return (
    <article>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <section>
        <h2>Reviews</h2>
        <ul>
          {reviews.map((r, i) => (
            <li key={i}>{r.rating} - {r.body}</li>
          ))}
        </ul>
      </section>
    </article>
  );
}
```

Three separate failures: the `db` import risks a credential leak, the effect fetch strands the initial render as an empty shell, and every byte of the page is now client JavaScript.

### Good

```tsx
// GOOD: server page fetches and renders; two small client islands own the interactivity.
import { Suspense } from 'react';
import { getProduct, getReviews } from './api';
import { AddToCart } from './AddToCart';
import { ProductGallery } from './ProductGallery';

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProduct(slug);                       // WHY: server component - the DB/API call never ships to the browser

  return (
    <article>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <ProductGallery imageUrls={product.imageUrls} />          {/* WHY: client island - only this file and its imports are hydrated */}
      <AddToCart productId={product.id} price={product.price} />{/* WHY: props cross the boundary as plain data */}
      <Suspense fallback={<p>Loading reviews...</p>}>
        <Reviews slug={slug} />                                 {/* WHY: slower data streams in without blocking the shell - see EX-12 */}
      </Suspense>
    </article>
  );
}

async function Reviews({ slug }: { slug: string }) {
  const reviews = await getReviews(slug);                       // WHY: still server - awaiting inside a Suspense boundary streams this section only
  return (
    <section>
      <h2>Reviews</h2>
      <ul>
        {reviews.map((r) => (
          <li key={r.id}>{r.rating} - {r.body}</li>
        ))}
      </ul>
    </section>
  );
}
```

```tsx
// AddToCart.tsx - the only interactivity, isolated at the leaf.
'use client';                                                   // WHY: declared at the leaf - the whole tree above stays server-rendered

import { useState, useTransition } from 'react';
import { addToCartAction } from './actions';

export function AddToCart({ productId, price }: { productId: string; price: number }) {
  const [pending, startTransition] = useTransition();
  const [added, setAdded] = useState(false);

  return (
    <div>
      <p>${(price / 100).toFixed(2)}</p>
      <button
        type="button"
        disabled={pending}
        onClick={() =>
          startTransition(async () => {                         // WHY: mutations flow up through a server action, not a client fetch wrapper
            await addToCartAction(productId);
            setAdded(true);
          })
        }
      >
        {pending ? 'Adding...' : added ? 'Added' : 'Add to cart'}
      </button>
    </div>
  );
}
```

```tsx
// actions.ts - the action file is the server half of the contract.
'use server';

import { revalidatePath } from 'next/cache';
import { getSessionUser } from './auth';

export async function addToCartAction(productId: string) {
  const user = await getSessionUser();                          // WHY: authorization runs on the server inside the action
  if (!user) throw new Error('Not signed in');
  await db.insertIntoCart(user.id, productId);                  // WHY: the db client stays server-only
  revalidatePath('/cart');
}
```

The interactivity is two small client files; the page body, the reviews, and all data access remain server-rendered with zero client JS.

### Why it matters

- **Every `'use client'` is a bundle invoice.** The directive marks an entry point whose entire import graph is shipped and hydrated; hoisting it to a page root turns a server page into a client app.
- **The boundary is a security line.** Anything imported into a client file is public - database clients, secrets, and admin helpers must stay server-side (LAW-WEB-15).
- **Effects-first fetching is the old SPA telling on itself.** Fetching initial data in `useEffect` ships an empty page, delays LCP, and hides content from crawlers; server components fetch where the data lives.
- **Server actions close the loop.** Mutations go up as typed functions; no hand-rolled API layer re-parsing what the server already knows.
- **Leaf placement keeps hydration cheap.** A page with two 30-line client islands hydrates kilobytes; the same page with a root directive hydrates megabytes.

### Edge cases

- **Providers must be client.** Context, theme toggles, and animation wrappers are client components wrapping server children - the children-as-props pattern keeps the subtree server-rendered: a client `<Providers>` receives server JSX as `children` and never serializes it.
- **Passing JSX down is allowed; functions are not.** A server component may pass rendered elements as props to a client component; it may not pass callbacks or class instances (they cannot serialize).
- **Client components cannot be async.** Awaiting belongs on the server; client components that need fresh data use query hooks (EX-06) or request it via server actions.
- **Interactive shells:** a page whose layout itself reacts to drag events may legitimately be mostly client - the decision is per-file need, not a dogma; the gate evidence is the bundle diff, not the directive count.
- **Secrets in `NEXT_PUBLIC_*` are public by definition** - anything in them is readable in the shipped JS; real secrets stay in server-only modules (`import 'server-only'` guards accidental imports).
- **Version note:** in Next 15, `params` and `searchParams` are promises - awaiting them is the correct server-side pattern shown above; the sync shape is the legacy API.

### Cross-references

- `../rules/web-rule-catalog.md` section 2 (Components, R-WEB-01..10) and section 7 (Performance, R-WEB-41..48).
- `../laws/web-architecture-laws.md` LAW-WEB-03 (hydration cost), LAW-WEB-04 (bundle size), LAW-WEB-15 (security boundary).
- Related examples: EX-12 (streaming the server tree), EX-06 (client-side query islands when the data must be live).
- Workflow: WF-WEB-01 (new App Router page) and WF-WEB-08 (SPA migration) in `../workflows/web-feature-workflows.md`.
- Verified by: component design gate and performance gate in `../checklists/web-gate-checklists.md`.

## 13. EX-12 - Suspense streaming

**Shape:** a product detail page whose shell should ship immediately while slower sections (reviews, related items) stream in.
**Review triggers:** sequential `await` calls before any JSX is returned, one giant Suspense boundary for the whole page, no `loading.tsx` for the segment, a client component that suspends with no boundary above it, fallbacks that flash for already-resolved data.

### Context

Server components turn render order into a data-pipeline decision. A page that awaits three fetches before returning JSX ships nothing until the slowest query lands - a self-inflicted waterfall. Suspense boundaries invert that: wrap each section, kick the promises off in parallel, return the shell immediately, and let each boundary stream its content as its promise resolves. The mechanics: promises started but not awaited are passed as props; the receiving component unwraps them with `use()` (client) or `await` (server) and suspends only that subtree; the nearest `Suspense` fallback shows while the subtree is pending. The design decisions are boundary granularity (per independent section), fallback shape (skeletons matching final layout, per LAW-WEB-10), and which data deserves streaming at all.

### Bad

```tsx
// BAD: three sequential awaits block the entire page behind the slowest one.
import { getProduct, getReviews, getRelated, type Product, type Review } from './api';

export default async function ProductPageBad({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product: Product = await getProduct(slug);      // PROBLEM: awaits one by one - total latency is the sum, not the max
  const reviews: Review[] = await getReviews(slug);     // PROBLEM: reviews fetch starts only after product resolves
  const related = await getRelated(slug);               // PROBLEM: same - three serial round trips before the first byte of UI

  return (
    <article>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <section>
        <h2>Reviews</h2>
        <ul>
          {reviews.map((r) => (
            <li key={r.id}>{r.rating} - {r.body}</li>
          ))}
        </ul>
      </section>
      <aside>
        <h2>Related</h2>
        <ul>
          {related.map((p) => (
            <li key={p.id}>{p.name}</li>
          ))}
        </ul>
      </aside>
    </article>
  );
}
```

Nothing renders until all three fetches finish, so the user stares at the previous page (or a blank one) for the full serial latency. The waterfall is invisible in code review and obvious in the LCP number.

### Good

```tsx
// GOOD: shell first, promises in parallel, one Suspense boundary per independent section.
import { Suspense } from 'react';
import { getProduct, getReviews, getRelated, type Product, type Review } from './api';

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const productPromise: Promise<Product> = getProduct(slug);     // WHY: start every fetch without awaiting - they run in parallel
  const reviewsPromise: Promise<Review[]> = getReviews(slug);
  const relatedPromise: Promise<{ id: string; name: string }[]> = getRelated(slug);

  const product = await productPromise;                          // WHY: only the shell data is awaited here - the slowest non-shell call does not gate the page

  return (
    <article>
      <h1>{product.name}</h1>
      <p>{product.description}</p>

      <Suspense fallback={<ReviewsSkeleton />}>                  {/* WHY: one boundary per independent section - each streams when ready */}
        <Reviews reviewsPromise={reviewsPromise} />
      </Suspense>

      <Suspense fallback={<RelatedSkeleton />}>
        <Related relatedPromise={relatedPromise} />
      </Suspense>
    </article>
  );
}

async function Reviews({ reviewsPromise }: { reviewsPromise: Promise<Review[]> }) {
  const reviews = await reviewsPromise;                          // WHY: awaiting inside the boundary streams this subtree alone
  return (
    <section>
      <h2>Reviews</h2>
      <ul>
        {reviews.map((r) => (
          <li key={r.id}>{r.rating} - {r.body}</li>
        ))}
      </ul>
    </section>
  );
}

function ReviewsSkeleton() {                                     /* WHY: fallback matches the final layout - no shift when content lands (LAW-WEB-10) */
  return (
    <section aria-hidden="true">
      <h2>Reviews</h2>
      <ul>
        <li className="skeleton-line" />
        <li className="skeleton-line" />
        <li className="skeleton-line short" />
      </ul>
    </section>
  );
}

async function Related({ relatedPromise }: { relatedPromise: Promise<{ id: string; name: string }[]> }) {
  const related = await relatedPromise;
  return (
    <aside>
      <h2>Related</h2>
      <ul>
        {related.map((p) => (
          <li key={p.id}>{p.name}</li>
        ))}
      </ul>
    </aside>
  );
}

function RelatedSkeleton() {
  return (
    <aside aria-hidden="true">
      <h2>Related</h2>
      <ul>
        <li className="skeleton-line short" />
        <li className="skeleton-line short" />
      </ul>
    </aside>
  );
}
```

```tsx
// loading.tsx for the route segment - the outermost fallback ships with the shell.
export default function Loading() {
  return (
    <article aria-busy="true">
      <div className="skeleton-title" />
      <div className="skeleton-line" />
      <div className="skeleton-line" />
    </article>
  );
}
```

A client component that receives a streamed promise unwraps it with `use()` instead of `await`:

```tsx
'use client';
import { use } from 'react';
import type { Review } from './api';

export function ReviewsClient({ reviewsPromise }: { reviewsPromise: Promise<Review[]> }) {
  const reviews = use(reviewsPromise);       // WHY: use() suspends this client subtree only - the server shell is already rendered
  return (
    <ul>
      {reviews.map((r) => (
        <li key={r.id}>{r.rating} - {r.body}</li>
      ))}
    </ul>
  );
}
```

### Why it matters

- **Latency compounds or it overlaps.** Three serial awaits cost the sum of three round trips; parallel kickoff plus streaming costs the maximum of one - on a 200 ms database, that is 600 ms versus 200 ms before anything renders.
- **The shell is what the user perceives.** LAW-WEB-11: perceived latency tracks first meaningful paint, not total load; streaming makes the shell paint immediately and fills in the slow sections.
- **Boundary granularity is blast radius.** One giant Suspense boundary means the slowest section holds the whole page hostage to its fallback; per-section boundaries let fast content render while slow content streams.
- **Fallbacks are layout commitments.** A skeleton shaped like the final content prevents the CLS spike when real content replaces it; a one-line "Loading..." is a layout shift generator.
- **`loading.tsx` is the segment-level boundary.** Without it, navigating into the route shows nothing until the first server component resolves; with it, the navigation is instant and the skeleton covers the gap.

### Edge cases

- **Fallback flash:** if data resolves before the shell ships, users may glimpse the skeleton for a frame. Prefer it over fake delays; if it is jarring, await that section directly instead of wrapping it.
- **Error handling inside streamed sections:** a rejected promise in a streamed subtree needs an error boundary above the Suspense - in the App Router, an `error.tsx` per segment; combine as `<ErrorBoundary><Suspense>` pairs as in EX-08.
- **Do not stream tiny data.** A 5 ms config lookup does not need a boundary - awaiting it directly in the shell keeps the code simple; the boundary earns its keep on genuinely slow, independent sections.
- **SEO and streaming:** crawlers index streamed HTML, but verify with the rendered DOM in the SEO gate; do not put load-bearing content only in a client-side effect afterwards.
- **Caching interacts with streaming:** a streamed section is dynamic by nature; if a section never changes, prefer static generation and keep streaming for genuinely dynamic data - check the route's cache contract in `../workflows/web-feature-workflows.md` (WF-WEB-01).
- **Out-of-order streaming** requires a streaming-capable runtime (Node runtime); edge runtimes and some self-hosted setups buffer - verify in a production build, not dev.

### Cross-references

- `../rules/web-rule-catalog.md` section 7 (Performance, R-WEB-41..48).
- `../laws/web-architecture-laws.md` LAW-WEB-03 (hydration cost), LAW-WEB-10 (CLS reservation), LAW-WEB-11 (latency perception).
- Related examples: EX-11 (the server/client split streaming sits inside), EX-08 (error boundaries paired with Suspense).
- Workflow: WF-WEB-01 (new App Router page) in `../workflows/web-feature-workflows.md`.
- Verified by: performance gate (PM items) in `../checklists/web-gate-checklists.md`.

## 14. Cross-reference matrix

Use this matrix in review: find the rule group or gate that flagged a diff, and link the example that demonstrates the judgment. The gate column references the gate IDs in `../checklists/web-gate-checklists.md`; rule groups reference sections of `../rules/web-rule-catalog.md`; laws reference `../laws/web-architecture-laws.md`.

| Example | Rule groups | Laws | Gates | Workflows |
|---|---|---|---|---|
| EX-01 props API design | Components (R-WEB-01..10) | LAW-WEB-12, LAW-WEB-14 | CD | WF-WEB-02 |
| EX-02 useState vs useReducer | State (R-WEB-11..18), Forms (R-WEB-35..40) | LAW-WEB-12, LAW-WEB-14 | SD, FM | WF-WEB-03 |
| EX-03 useEffect dependencies | State (R-WEB-11..18) | LAW-WEB-01, LAW-WEB-13 | SD | WF-WEB-02 |
| EX-04 custom hook extraction | Components (R-WEB-01..10), State (R-WEB-11..18) | LAW-WEB-12, LAW-WEB-13 | CD | WF-WEB-02 |
| EX-05 context splitting | Components (R-WEB-01..10), State (R-WEB-11..18) | LAW-WEB-12, LAW-WEB-13 | CD, SD | WF-WEB-02, WF-WEB-06 |
| EX-06 query keys and invalidation | Data fetching (R-WEB-19..26) | LAW-WEB-01, LAW-WEB-02, LAW-WEB-15 | SD | WF-WEB-04, WF-WEB-09 |
| EX-07 optimistic update with rollback | Data fetching (R-WEB-19..26) | LAW-WEB-01, LAW-WEB-02, LAW-WEB-11 | SD | WF-WEB-03, WF-WEB-04 |
| EX-08 error boundary placement | Components (R-WEB-01..10), Testing (R-WEB-55..60) | LAW-WEB-06, LAW-WEB-11 | CD, TN | WF-WEB-01 |
| EX-09 accessible dialog | Accessibility (R-WEB-49..54) | LAW-WEB-09 | AX | WF-WEB-02 |
| EX-10 accessible combobox | Accessibility (R-WEB-49..54) | LAW-WEB-09, LAW-WEB-06 | AX | WF-WEB-04 |
| EX-11 server/client boundaries | Components (R-WEB-01..10), Performance (R-WEB-41..48) | LAW-WEB-03, LAW-WEB-04, LAW-WEB-15 | CD, PM | WF-WEB-01, WF-WEB-08 |
| EX-12 Suspense streaming | Performance (R-WEB-41..48) | LAW-WEB-03, LAW-WEB-10, LAW-WEB-11 | PM | WF-WEB-01 |

Reverse index by symptom - when a bug report, not a review, starts the investigation:

| Symptom | Start with |
|---|---|
| Results frozen at first query / stale after filter change | EX-03, EX-06 |
| Whole page blanks when one widget fails | EX-08 |
| Theme toggle re-renders the whole table | EX-05 |
| Checkbox flips but server disagrees later | EX-07 |
| Tenant A data visible under tenant B | EX-06 (key scope), LAW-WEB-15 |
| Blank page until the slowest API call lands | EX-12 |
| Keyboard user trapped (or stranded) by a modal | EX-09 |
| Dropdown unusable without a mouse | EX-10 |
| Bundle grew after a page change | EX-11, PM gate |
| Form stuck submitting / contradictory flags | EX-02 |

## 15. Reading paths and maintenance

**Review path.** Reviewer opens a diff, matches it to a matrix row, links the example section in a comment. The example is the argument; the rule is the enforcement; the gate is the record.

**Onboarding path.** Read EX-01, EX-03, EX-06, EX-11 in order - they are the four decisions that generate most review churn (props contracts, effect discipline, cache keys, boundary placement). Then read the laws file's section 1 for how laws, rules, and gates relate, and keep the FAQ (`../faq/web-faq.md`) as the troubleshooting companion.

**Incident path.** After an incident, find the symptom row above, read the example, then find the law it cites and add the mechanism to the retro. The example explains the fix; the law explains why the fix generalizes.

**Maintenance rules for this file:**

- One example per decision shape. If a new example duplicates an existing one except for the domain nouns, extend the existing example's edge cases instead.
- Every code block must remain compilable in isolation: real imports, real types, no pseudocode. When the framework API changes (as `params` becoming a promise did in Next 15), the affected examples get a version note, not a silent rewrite.
- The matrix is the file's contract with the rest of the knowledge base; when the rule catalog adds a rule, check whether an existing example demonstrates it, and if so add the row.
- Adding an example: follow the five-part shape exactly (Context, Bad, Good, Why it matters, Edge cases, Cross-references), annotate with `// PROBLEM:` mechanisms and `// WHY:` reasons, and keep a single example between 140 and 170 lines so the file stays skimmable.
