# Web FAQ

Troubleshooting-level answers for the `collestro-web` knowledge base: the questions that come up mid-task, phrased the way they arrive ("why does my checkbox un-check itself", "why is the page white until the API answers"). Every answer is concrete, 6-14 lines, with code where the fix is code.

Where deeper treatment lives:

- `../examples/annotated-react-examples.md` (EX-01..12) - long-form BAD/GOOD walkthroughs of the recurring decisions.
- `../rules/web-rule-catalog.md` (R-WEB-01..60) - the enforceable version of most answers here.
- `../laws/web-architecture-laws.md` (LAW-WEB-01..15) - the principles the rules compress.
- `../checklists/web-gate-checklists.md` - the pass/fail gates that catch these issues before merge.
- `../workflows/web-feature-workflows.md` (WF-WEB-01..09) - the end-to-end recipes.

## Table of contents

- [1. How to use this FAQ](#1-how-to-use-this-faq)
- [2. React (Q-001..Q-016)](#2-react-q-001q-016)
- [3. Next.js (Q-017..Q-028)](#3-nextjs-q-017q-028)
- [4. TypeScript (Q-029..Q-040)](#4-typescript-q-029q-040)
- [5. State (Q-041..Q-049)](#5-state-q-041q-049)
- [6. Data fetching (Q-050..Q-058)](#6-data-fetching-q-050q-058)
- [7. Forms (Q-059..Q-065)](#7-forms-q-059q-065)
- [8. Performance (Q-066..Q-074)](#8-performance-q-066q-074)
- [9. Accessibility (Q-075..Q-081)](#9-accessibility-q-075q-081)
- [10. Testing (Q-082..Q-088)](#10-testing-q-082q-088)
- [11. React, continued (Q-089..Q-101)](#11-react-continued-q-089q-101)
- [12. Next.js, continued (Q-102..Q-107)](#12-nextjs-continued-q-102q-107)
- [13. Operations and troubleshooting (Q-108..Q-119)](#13-operations-and-troubleshooting-q-108q-119)
- [14. Symptom index](#14-symptom-index)

## 1. How to use this FAQ

- Questions are numbered and grouped; the group order matches the skill's workflow. The symptom index in section 11 maps error messages and user-visible misbehavior to question numbers.
- Answers state the mechanism first ("because the effect closes over the first render's value"), then the fix, then the trap to avoid next time. If an answer needs more than 14 lines, it graduated into an example or a rule - those are linked instead of duplicated.
- Code fragments are minimal and assume strict TypeScript. Framework APIs are current as of React 19 / Next.js 15 conventions (async `params`, server actions); older-version differences are noted inline where they bite.
- If an answer here conflicts with a rule in the catalog, the rule wins and the FAQ entry needs a maintenance fix. If neither covers your case, propose the question - the FAQ grows from real incidents, not speculation.

## 2. React (Q-001..Q-016)

The questions below cover component structure, re-renders, effects, and the two classic React bug families: stale closures and leak-prone effects. The catalog's component and state rule groups (R-WEB-01..18) enforce most of these answers in review.

### Q-001 - When should I split a component?

Split when a component accumulates a second responsibility: it both fetches and lays out complex UI, or it owns two unrelated interactions. A second signal is JSX indentation telling you a subtree has its own lifecycle - it takes props nobody else passes, or its own local state that nothing outside reads.

```tsx
// One responsibility: presentation. State and fetching live above.
export function InvoiceList({ invoices }: { invoices: Invoice[] }) {
  return (
    <ul>
      {invoices.map((invoice) => (
        <InvoiceRow key={invoice.id} invoice={invoice} />
      ))}
    </ul>
  );
}
```

Line count is a smell, not a rule: a 60-line component that does one thing is fine; an 80-line component doing three things is not. Splitting also bounds re-render scope - a state tick re-renders only the component that owns the state and its children.

### Q-002 - Why does my component re-render, and how do I confirm it?

A component re-renders when its parent re-renders, when its own state or context changes, or when a store it subscribes to changes. Context is the silent one: a provider re-render re-renders every consumer, regardless of which slice each consumer reads.

```tsx
// Confirm with the React DevTools Profiler: record, interact, read the flame graph.
// Or add a temporary log - renders print, commits do not:
function OrdersTable() {
  console.log('render OrdersTable');   // remove after diagnosing
  return <table>{/* ... */}</table>;
}
```

If the profiler shows a table re-rendering on every keystroke in a sibling input, the culprit is usually a context value rebuilt per render (new object identity) or state lifted too high. Fix the placement or split the context (EX-05) before reaching for `memo`.

### Q-003 - When is React.memo actually worth it?

When a component re-renders often via props that are genuinely equal, and its render is measurably expensive. `memo` does a shallow compare: it saves nothing if callers pass fresh objects or inline functions, and it costs something always.

```tsx
// Worth it: expensive render, stable props.
const Row = memo(function Row({ order, onSelect }: RowProps) {
  return <tr onClick={() => onSelect(order.id)}>{/* 20 cells */}</tr>;
});
// Callers must keep onSelect stable (useCallback) and not build new row objects per render.
```

Measure first (Profiler or Why Did You Render): if the component renders once per interaction, `memo` is noise. The default answer in review is "remove it unless the trace shows this component re-rendering with equal props".

### Q-004 - Infinite re-render loop: how do I find and stop it?

The classic loop: an effect sets state that is also its own dependency, so every render schedules another render.

```tsx
// Loops forever: setResults changes results, which re-triggers the effect.
useEffect(() => {
  setResults(results.map((r) => ({ ...r, tag: deriveTag(r, query) })));
}, [results, query]);   // PROBLEM: writes what it reads
```

Fix by deriving during render instead of storing the derived copy:

```tsx
// No effect, no loop: compute from the source of truth on each render.
const decorated = results.map((r) => ({ ...r, tag: deriveTag(r, query) }));
```

Diagnose systematically: React logs "Maximum update depth exceeded" with the component stack - the effect listed there is the suspect. The other variant is a parent rendering `<Child onChange={() => setX(...)} />` where `setX` in the child's effect updates the parent - break the cycle with the derived-state pattern in Q-046.

### Q-005 - Why does every effect run twice in development?

React StrictMode intentionally mounts, unmounts, and remounts components in development to surface effects that are not cleanup-safe. If your effect breaks when it runs twice, it would break in production too (fast navigation, Suspense retries) - StrictMode is finding the bug early, not causing it.

```tsx
// StrictMode-proof effect: idempotent, with cleanup.
useEffect(() => {
  const controller = new AbortController();
  fetch(url, { signal: controller.signal }).then(setData).catch(ignoreAbort);
  return () => controller.abort();   // first unmount cancels run one; run two succeeds
}, [url]);
```

Never "fix" this by removing StrictMode; fix the effect. In production builds StrictMode double-invocation does not happen, so nothing changes for users.

### Q-006 - SPA memory leaks: listeners and intervals that outlive their component?

Leaks come from subscriptions added without cleanup: `addEventListener`, `setInterval`, `IntersectionObserver`, websocket channels. The component unmounts, the closure keeps its state alive, and handlers fire against unmounted trees.

```tsx
useEffect(() => {
  const onResize = () => setWidth(window.innerWidth);
  window.addEventListener('resize', onResize);
  const id = setInterval(pollStatus, 5_000);
  return () => {                       // every add gets a remove, in the same effect
    window.removeEventListener('resize', onResize);
    clearInterval(id);
  };
}, []);
```

Symptoms in the wild: "the handler fired after I navigated away", growing heap snapshots in the Performance panel's memory recording, or duplicate analytics events after route changes. Rule of thumb: any effect that registers must unregister in its cleanup - the gate's SD-13 item enforces this on every diff.

### Q-007 - Why can't I use the array index as a key?

The key identifies an element across renders; the index identifies a *position*. When items reorder, insert, or filter, index keys make React associate state and DOM with the wrong items.

```tsx
// Broken: checkbox state follows the position, not the item.
{todos.map((t, i) => <TodoRow key={i} todo={t} />)}
// Filter "done" out and row two's checkbox state "belongs" to a different todo now.
```

Use a stable domain id: `key={todo.id}`. Index keys are acceptable only when the list is strictly static (no reorder, insert, or filter ever) - and that condition almost never holds for data-backed lists. For virtualized lists the same rule applies per window: derive the key from the item, not the slot (EX-10's edge case).

### Q-008 - Should I wrap every component in forwardRef?

No. Reach for refs deliberately: focus management, measurement, animation triggers, third-party DOM integration. Most components never need one, and adding ref plumbing "just in case" couples every call site to the DOM contract.

```tsx
// Deliberate exposure with a documented purpose: the parent moves focus here.
export const NameInput = forwardRef<HTMLInputElement, NameInputProps>(function NameInput(props, ref) {
  return <input ref={ref} {...props} />;
});
```

In React 19, function components accept `ref` as a regular prop, so the wrapper disappears - but the judgment stays: expose a ref when a parent has a job for it (EX-09's focus restore is the canonical case), not as a default.

### Q-009 - How do I debounce a value or a callback properly?

Debounce values with a small custom hook; do not debounce inside event handlers with `setTimeout` soup, and never debounce the identity of a callback the effect deps rely on.

```tsx
function useDebouncedValue<T>(value: T, delayMs = 300): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(id);   // cleanup cancels the pending write on every change
  }, [value, delayMs]);
  return debounced;
}
// const query = useDebouncedValue(rawQuery); then feed query to the effect or query key.
```

The trap: debouncing state that a `useEffect` fetch reads is fine, but feeding the *raw* value into a query key while fetching with the debounced one gives you two cache entries per keystroke. Pick one source and put it in the key (EX-06).

### Q-010 - When do I need a portal?

When a subtree must escape its parent's DOM constraints - stacking contexts, `overflow: hidden`, or `transform` ancestors that break fixed positioning - while keeping React context and event bubbling. Modals, tooltips, toasts, and drag layers are the usual cases.

```tsx
import { createPortal } from 'react-dom';

function Toast({ children }: { children: React.ReactNode }) {
  return createPortal(
    <div role="status" className="toast">{children}</div>,
    document.body,   // escapes the overflow-hidden sidebar it lives in
  );
}
```

Portal content still participates in the React tree, so context flows normally - that is the point over raw `appendChild`. Remember the accessibility contract travels with it: a portal'd dialog still needs the focus trap of EX-09.


### Q-011 - How do I share logic between components without hooks going wrong?

Extract a custom hook when *stateful behavior* is duplicated; keep plain functions for pure computation. A hook owns state, effects, and cleanup, and returns data plus stable actions - it never returns JSX and never hides a fetch behind a prop-shaped surprise.

```tsx
// Behavior in one place; components stay thin.
export function useBuildStatus(pipelineId: string, intervalMs = 5_000) {
  const [status, setStatus] = useState<BuildStatus | null>(null);
  useEffect(() => {
    let alive = true;
    const tick = () => fetchBuildStatus(pipelineId).then((s) => { if (alive) setStatus(s); });
    tick();
    const id = setInterval(tick, intervalMs);
    return () => { alive = false; clearInterval(id); };
  }, [pipelineId, intervalMs]);
  return status;
}
```

The rules that keep hooks out of trouble: `use` prefix (the linter enforces the rules of hooks on anything named so), no hooks after early returns, returned callbacks memoized with `useCallback` when consumers list them in deps, and one cleanup per subscription. Full walkthrough with the divergent-copies problem: EX-04.

### Q-012 - My child gets an object prop that "changed" but it doesn't re-render - why?

If the parent mutates the object in place (`order.status = 'paid'`), the prop identity is unchanged, so React skips the re-render entirely - mutation is invisible to the framework.

```tsx
// Broken: mutation, same identity, no re-render.
orders.find((o) => o.id === id).status = 'paid';

// Fixed: new object, new identity.
setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status: 'paid' } : o)));
```

This is the JS-adjacent bug class in React state: arrays from `.sort()` and `.splice()`, `Date` mutations, nested form drafts. The rule is structural sharing instead of mutation - new containers, reused untouched branches. The same discipline is what makes `memo` and cache keys (EX-06) correct, which is why the catalog treats mutation in state as a MUST-level defect.

### Q-013 - Controlled or uncontrolled inputs - how do I choose?

Controlled (value from state) when the UI must react to input: live validation, disabling submit, formatting, cross-field rules. Uncontrolled (default DOM value, read on submit) when you only need the value at the end - and when render cost per keystroke matters on big forms.

```tsx
// Controlled: validation reacts to every edit.
<input value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!emailError} />
// Uncontrolled: read once at submit; the DOM owns the value.
<input name="notes" defaultValue={draft.notes} />
```

Mixing both on the same field (a `value` plus reading `ref.current.value`) produces drift bugs. Hand-rolled forms stay controlled; form libraries manage uncontrolled inputs internally with the same state-machine discipline - either is fine, mixing is not. For the state model around controlled forms, see Q-042 and EX-02.

### Q-014 - useEffect, useLayoutEffect, useInsertionEffect - which one?

`useEffect` for everything asynchronous and external: fetches, subscriptions, timers, title updates. `useLayoutEffect` only when you must measure or mutate the DOM before the browser paints (tooltip positioning, preventing a visible flash) - it blocks paint, so it is the exception, not the default.

```tsx
// Paint-blocking measurement: layout effect, and only this.
useLayoutEffect(() => {
  setOffset(anchorRef.current?.offsetLeft ?? 0);
}, [anchorId]);
// Everything else - data, subscriptions, timers - is useEffect.
```

Wrong-tool symptoms: flicker with `useEffect` measurement (paint happens before the measure), or jank with `useLayoutEffect` doing heavy work (paint blocked). `useInsertionEffect` is for CSS-in-JS libraries injecting styles and is otherwise irrelevant to application code. SSR caveat: `useLayoutEffect` warns on the server; gate it or restructure the measurement client-side.

### Q-015 - How do I animate mount and unmount without a library?

Mount is trivial with CSS; unmount is the problem - the element must stay mounted while the exit animation runs, then be removed. The minimal pattern is a `closing` state plus an `onAnimationEnd` (or timeout) that performs the actual unmount.

```tsx
function useDelayedUnmount(open: boolean, ms = 200) {
  const [mounted, setMounted] = useState(open);
  useEffect(() => {
    if (open) { setMounted(true); return; }
    const id = setTimeout(() => setMounted(false), ms);   // keep mounted while exiting
    return () => clearTimeout(id);
  }, [open, ms]);
  return mounted && { className: open ? 'fade-in' : 'fade-out' };
}
```

Respect `prefers-reduced-motion` by shortening or skipping the animation, and never animate layout properties (width, top) - transform and opacity only (LAW-WEB-05). For dialogs, the exit animation must not delay focus restoration past the first frame (EX-09).

### Q-016 - An error in an event handler skips my error boundary - what do I do?

Error boundaries catch errors thrown during rendering, not in event handlers, async callbacks, or timeouts. Those need local handling: try/catch in the handler, or the mutation's error path if the work is a network call.

```tsx
function onSave() {
  try {
    saveSettings(draft);            // synchronous local work: catch it here
  } catch (err) {
    reportToTelemetry({ region: 'settings save', error: err });
    setError('Saving failed locally - check your connection.');
  }
}
// Network work goes through useMutation, whose onError shows the message - not through a boundary.
```

If the handler's failure genuinely breaks the UI state, set an error state that renders the region's fallback. Boundary placement remains a render-time concern (EX-08): route-level and region-level boundaries for render errors, handler-level try/catch for interaction errors, mutation-level `onError` for server errors. Three regimes, three mechanisms - mixing them is the usual confusion.

## 3. Next.js (Q-017..Q-028)

App Router questions dominate here: boundaries, hydration, caching behavior, and build quirks. The workflow file's WF-WEB-01 (new page) and WF-WEB-08 (SPA migration) carry the step-by-step versions.

### Q-017 - Hydration mismatch: how do I diagnose it systematically?

A hydration mismatch means the server HTML and the first client render disagree. React 19 logs the differing node; older versions dump a whole-tree warning. The causes are almost always in this list: `Date.now()`, `Math.random()`, locale-formatted dates, `window`/`localStorage` reads during render, browser-only conditionals (`window.innerWidth > 768`), or invalid HTML nesting (a `<div>` inside a `<p>`) that the browser rewrites silently.

```tsx
// Mismatch: server renders 12:00, client renders 12:00:01.
return <span>{new Date().toLocaleTimeString()}</span>;

// Fix one: render stable markup, fill volatile values after mount.
const [time, setTime] = useState<string | null>(null);
useEffect(() => setTime(new Date().toLocaleTimeString()), []);
return <span suppressHydrationWarning={time === null ? undefined : undefined}>{time ?? '--:--'}</span>;
```

Diagnosis order: read the mismatch diff React prints, grep the component for the cause list, and only then consider `suppressHydrationWarning` - which silences exactly one node and one level, so it is a scalpel, not a bandage. Anything that must differ between server and client belongs behind an effect-driven state, as above.

### Q-018 - What does 'use client' actually do to my file and its imports?

The directive marks an *entry point*: that file and everything it imports (transitively) compiles into the client bundle and hydrates at runtime. Files without the directive in the same tree stay server-rendered. It does not make a file "dynamic" - it makes it interactive.

```tsx
// page.tsx (server) imports only server-safe modules.
import { AddToCart } from './AddToCart';   // AddToCart.tsx starts with 'use client'
// Everything AddToCart imports - helpers, stores, UI libs - ships to the browser.
```

Two consequences people miss: moving `'use client'` from a leaf to a page root converts the whole page (EX-11 shows the bundle invoice), and importing a "server-only" module from a client file either fails the build (with the `server-only` package) or leaks secrets silently (without it). The boundary decision per file: state, effects, browser APIs, or event handlers needed - otherwise leave it server.

### Q-019 - Can a server component pass a function to a client component?

Only server actions (async functions marked `'use server'`) can cross that boundary, and only as props or imports; regular functions and class instances cannot serialize.

```tsx
// server
import { deleteProjectAction } from './actions';
export default async function Page() {
  return <DeleteButton action={deleteProjectAction} id="p1" />;   // action: a server action reference
}
// client
'use client';
export function DeleteButton({ action, id }: { action: (id: string) => Promise<void>; id: string }) {
  return <button onClick={() => action(id)}>Delete</button>;
}
```

Passing callbacks like `() => setX()` from server to client fails the build with a serialization error - and that error is the boundary working. The data-down/actions-up shape: server components pass *data* down, client components call *actions* up (EX-11).

### Q-020 - How do I share fetched data between server components without prop drilling?

Fetch once in the closest common ancestor and pass plain props down, or - for cross-cutting data - use React's `cache()` to deduplicate the same call made by multiple server components in one request.

```tsx
import { cache } from 'react';
export const getUser = cache(async (id: string) => db.users.byId(id));
// Two server components can call getUser(id) in one request; the fetch runs once.
```

`cache()` deduplicates within a single request only - it is not a client cache. For per-request shared data that is not a fetch (session user, tenant), the same pattern applies. Do not re-create a client-style global store on the server; request scope is the unit. If the data must also be reactive on the client, that is a query-hook island (EX-06), not server fetching.

### Q-021 - Server actions or route handlers - when is each right?

Server actions for mutations initiated by your own UI: they are typed end to end, revalidate automatically, and skip the manual fetch-parse-error contract. Route handlers (`route.ts`) for endpoints consumed outside your React tree: webhooks, mobile apps, third-party integrations, `GET` endpoints other systems poll.

```tsx
// UI mutation: server action.
'use server';
export async function renameProject(id: string, name: string) {
  await authorize('project:rename', id);
  await db.projects.rename(id, name);
  revalidatePath(`/projects/${id}`);
}
// webhook.py POSTs to /api/stripe - that is route.ts territory, not an action.
```

Inside actions, still authorize explicitly (the framework does not do it for you) and return typed error shapes instead of throwing across the boundary. If a route handler and an action would share logic, put the logic in a server module both call - WF-WEB-09's error contract applies to both.

### Q-022 - My page renders dynamically but I expected static - why?

Static rendering breaks when the render path reads something request-specific: `cookies()`, `headers()`, `searchParams`, an uncached fetch, or a dynamic parent segment. The build log tells you which routes are static (`o` marker in Next's route table) - check it, do not assume.

```tsx
// Dynamic because of one widget awaiting a request-scoped call.
export default async function Page() {
  const user = await getUser();   // reads cookies -> whole page dynamic
  // Fix: move the user-specific part behind Suspense and keep the shell static (EX-12).
}
```

Diagnosis: run `next build`, read the route table, then chase the first request-scoped read in the trace. The fix is usually structural: keep static content un-wrapped, isolate dynamic reads in Suspense boundaries, and set `revalidate` deliberately (PM-11's caching contract) rather than accepting accidental dynamism.

### Q-023 - loading.tsx or Suspense - which one, and where?

`loading.tsx` is the segment-level fallback: it covers the whole route while its server tree first resolves. `<Suspense>` is the section-level fallback: it streams one region independently. Use both - the shell answers "the page exists", the sections answer "each part is coming".

```tsx
// app/orders/loading.tsx: skeleton for the whole segment.
// app/orders/page.tsx:
<Suspense fallback={<TableSkeleton />}>
  <OrdersTable />   {/* streams when its query resolves */}
</Suspense>
```

A route with only `loading.tsx` shows one skeleton for everything and ships nothing until the slowest section resolves; a route with only granular Suspense shows the old page frozen during navigation. The pairing rule and the parallel-fetch pattern around it are EX-12's subject; fallback shape (skeletons matching final layout) is a CLS item (PM-08).

### Q-024 - Next.js build passes locally but fails in CI (or the reverse) - why?

Version drift, environment variables, and type generation are the three usual suspects. CI installs from the lockfile - locally you may have a newer minor; a type or API changed underneath. Env vars: CI lacks the ones your local shell exports, so the build takes different branches. Typed routes and Prisma/Next typegen may not have run in CI's order.

```yaml
# CI order that avoids the drift class:
- run: npm ci                 # exact lockfile versions, not npm install
- run: npx next typegen       # or the project's typegen step, before build
- run: npm run build
```

Debug from symmetry: run the *CI command list* locally in a clean shell (`env -i bash` or a fresh container). Whatever fails there is your reproducible failure. The checklist rule is boring and effective: the build command the gate cites (SE-14, PM-21) must be byte-for-byte the same command everywhere.

### Q-025 - How do I keep a client wrapper while its children stay server components?

The 'use client' boundary applies to what a file imports, not to what it receives as props. A server page can render server components and pass them into a client component as children or element props; the wrapper gets already-rendered output and never imports them itself.

```tsx
// page.tsx (server): render the panel on the server, pass the element down.
import { ClientTabs } from './ClientTabs';
import { OrdersPanel } from './OrdersPanel';

export default function Page() {
  return (
    <ClientTabs>
      <OrdersPanel />   {/* stays a server component */}
    </ClientTabs>
  );
}
```

The failure mode is the import: moving `OrdersPanel` into `ClientTabs.tsx` converts it to client code and ships its data plumbing to the browser. Keep interactive shells and their server children in separate files, and pass elements, not module references.

### Q-026 - Where do page titles and descriptions come from, and why is the wrong one showing?

The nearest `metadata` export wins: a page's metadata overrides its layout's, and nested layouts override parents. Static values go in the `metadata` export; per-request values (a record's name) use `generateMetadata`.

```tsx
// app/projects/layout.tsx
export const metadata = { title: { template: '%s - Acme', default: 'Acme' } };

// app/projects/[id]/page.tsx - params is a Promise in Next 15; await it here too.
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return { title: (await getProject(id)).name };
}
```

Two traps: metadata must be exported from the module - a `<title>` set inside the component's JSX does nothing. And a route without its own export inherits the nearest template, which is how "Acme - Acme" doubles happen: the template applied to a title that already contains the brand.

### Q-027 - Why is my next/image shifting layout or shipping the original file?

`next/image` prevents layout shift only when it knows the box: give `width`/`height`, or `fill` inside a sized, positioned parent. Without either, the image renders zero-height until load and the page reflows - the classic CLS source under every hero.

```tsx
// fill variant: the parent must own the box, and sizes must describe the slot.
<div style={{ position: 'relative', height: 240 }}>
  <Image src={hero} alt="" fill sizes="(max-width: 768px) 100vw, 50vw" priority />
</div>
```

Shipped-original symptoms mean the `sizes` attribute is missing (mobile downloads desktop-sized srcset candidates) or the loader is bypassed with a plain `<img>`. Mark only the LCP image `priority` so it skips lazy loading; everything below the fold stays lazy, and `alt` stays descriptive - or empty for decoration.

### Q-028 - Why did a server-only env var end up in the browser bundle?

Anything prefixed `NEXT_PUBLIC_` is inlined into client JavaScript at build time - a compile-time string substitution, not a runtime lookup. A variable with that prefix is public by definition, wherever the .env file sits and whoever loads it.

```bash
NEXT_PUBLIC_API_URL=https://api.example.com   # inlined into client bundles: fine for URLs
STRIPE_SECRET_KEY=sk_live_...                 # no prefix: server-only, never reaches the browser
```

The inverse failure: a server variable read in a client component is `undefined`, and the build may still pass. Guard the boundary with the `server-only` package - importing a marked module from client code fails the build - so nobody "fixes" an undefined variable by adding the public prefix to a secret. Deploy-time values (per-environment URLs, flags) belong in server reads or a validated env module, not in `NEXT_PUBLIC_` by default.

## 4. TypeScript (Q-029..Q-040)

Strict-mode questions dominate this group: typing props and events without `any`, modeling state so impossible states do not compile, and knowing where runtime validation replaces compile-time trust.

### Q-029 - Props typing: interface or type, and what counts as ReactNode?

Either keyword works; what matters is the contract's accuracy. Use `type` when composing unions or intersections, `interface` when a contract is meant to be augmented. For children and arbitrary content, the accurate type is `React.ReactNode`, not `JSX.Element`.

```tsx
type AlertProps = {
  severity: 'info' | 'warn' | 'error';
  children: React.ReactNode;   // strings, numbers, elements, fragments
};
```

`JSX.Element` excludes plain strings, so `<Alert>saved</Alert>` fails under it while being perfectly legal usage. Optional props should say `| undefined` explicitly under exactOptionalPropertyTypes, and a props type past roughly a dozen fields is the split signal from Q-001.

### Q-030 - How do I type event handlers without reaching for any?

Use React's parameterized event types; the element type comes from the generic. Handlers inline on JSX are inferred - annotations are for extracted handlers, where inference would otherwise degrade under noImplicitAny.

```tsx
function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
  setEmail(e.currentTarget.value);   // currentTarget is the bound input; target may be a child
}
// Inline handlers: types flow from the element, no annotation needed.
<form onSubmit={(e) => { e.preventDefault(); save(); }}>
```

The `target` vs `currentTarget` distinction bites most: `target` is where the event originated and is loosely typed, `currentTarget` is the element the handler is bound to and carries the typed value. Casting `(e as any)` erases exactly that help and breaks silently when the element changes.

### Q-031 - My request state is a tangle of booleans - how do I model it?

Replace `isLoading`, `isError`, `hasData` flag combinations with one discriminated union; the compiler then forbids impossible combinations (loading and errored at once) and narrows every read of the payload to the branch where it exists.

```tsx
type RequestState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; message: string };

if (request.status === 'success') render(request.data);   // data exists only in this branch
```

With booleans, `data` is nullable everywhere and every render checks four flags in an order nobody enforces. With the union, adding a state (say `refreshing`) is one variant plus compile errors at every unhandled site - the type change drives the code changes instead of hoping review catches the missed flag.

### Q-032 - satisfies or a type annotation for config objects?

`satisfies` validates against a target type while keeping literal inference; an annotation widens the value to the annotated type immediately. Choose `satisfies` when downstream code depends on the precise shape.

```ts
const routes = {
  home: '/home',
  project: (id: string) => `/projects/${id}`,
} satisfies Record<string, string | ((id: string) => string)>;
routes.project('42');   // still inferred as a function, not a union member
```

The annotation version (`const routes: RouteMap = {...}`) compiles identically today and forgets the literal shapes tomorrow - the first consumer that needs `typeof routes.home` breaks. Rule of thumb: annotations for public API surfaces where widening is intended, `satisfies` for route maps, theme tokens, feature flags, and anything a test asserts on literally.

### Q-033 - How do I type refs so the compiler checks current for me?

`useRef<HTMLDivElement>(null)` gives `RefObject<HTMLDivElement | null>` under React 19 typings: `current` is null until mount and after unmount, and the compiler makes you handle it. The parameterless `useRef<HTMLDivElement>()` overload still compiles but invites assertions later.

```tsx
const boxRef = useRef<HTMLDivElement>(null);
useEffect(() => {
  const box = boxRef.current;   // HTMLDivElement | null
  if (!box) return;             // narrow once; everything below is non-null
  const rect = box.getBoundingClientRect();
}, []);
```

Never write `boxRef.current!` to silence the check: under StrictMode effects run twice (Q-005) and refs detach during unmount, so null at effect time is a real state, not a type inconvenience. The guard is the code; the assertion is the bug.

### Q-034 - API responses: why unknown beats any, and where validation belongs

`any` switches off checking for everything downstream of the response; `unknown` forces one narrow point - the boundary - to prove the shape. That proof is a schema parse, not a type assertion.

```ts
const json: unknown = await res.json();
const parsed = ProjectSchema.safeParse(json);   // zod or similar, at the edge only
if (!parsed.success) throw new ApiContractError(parsed.error);
export type Project = z.infer<typeof ProjectSchema>;   // one source for runtime + types
```

The rule: types describe what was *validated*, not what is *hoped* for. A `Project` built by assertion and one built by parse look identical to callers, but only the second survives a backend change - and the failure is a typed contract error at the boundary instead of an undefined value three screens deep (Q-058 extends this to error responses).

### Q-035 - Why did useState infer the wrong type from my initial value?

Inference uses the initial value: `useState(null)` is null-only, `useState([])` is `never[]`, and the later `setUsers(users)` fails to compile. Annotate whenever the initial value is emptier than the eventual value.

```tsx
const [user, setUser] = useState<User | null>(null);   // not useState(null)
const [users, setUsers] = useState<User[]>([]);        // not useState([])
const [report, setReport] = useState(() => buildReport());   // lazy: computed once
```

The subtle variant is choosing between `null` and `undefined` as the absent marker: pick one per codebase, because consumers write different guards for each and mixed usage doubles every check. The lazy initializer is also the fix for expensive first state - a plain call re-runs on every render even though only the first result is kept.

### Q-036 - How do I type a generic list or table component?

Parameterize on the row type with a constraint where the renderer needs one, and carry a row-id extractor so keys stay domain-based (Q-007). Never fall back to `any[]` - the point is rows and columns agreeing.

```tsx
type TableProps<T> = {
  rows: T[];
  getRowId: (row: T) => string;
  columns: Array<{ key: string; render: (row: T) => React.ReactNode }>;
};

export function Table<T>({ rows, getRowId, columns }: TableProps<T>) {
  return (
    <tbody>
      {rows.map((row) => (
        <tr key={getRowId(row)}>
          {columns.map((c) => <td key={c.key}>{c.render(row)}</td>)}
        </tr>
      ))}
    </tbody>
  );
}
```

Call sites infer `T` from `rows`; if inference fails or widens to `any`, the fix belongs at the caller's loosely typed array, not in a prop annotation. Add the constraint (`T extends { id: string }`) only when a column needs it - unconstrained generics stay reusable.

### Q-037 - Enums or string literal unions?

Prefer literal unions built from `as const` sources: they erase to plain strings, interoperate with JSON and DOM values, and need no import to compare against a literal. Enums generate a runtime object and a parallel value world that JSON never speaks.

```ts
const STATUSES = ['draft', 'review', 'paid'] as const;
type Status = (typeof STATUSES)[number];   // 'draft' | 'review' | 'paid'

function isStatus(v: string): v is Status {
  return (STATUSES as readonly string[]).includes(v);
}
```

The one thing an enum offers that the const does not - a runtime namespace of values - `STATUSES` provides directly, including iteration. If legacy code already uses enums, stop adding them rather than migrating wholesale; mixing both spellings in one domain model is worse than either alone.

### Q-038 - When are as-casts and non-null assertions lies, and what replaces them?

A cast tells the compiler to trust you and removes exactly the check that would have caught the bug. Every `as` and every `!` is a place where runtime reality can diverge from the types with no error anywhere.

```ts
// Lie: the payload is whatever arrived; the cast asserts otherwise.
const { user } = payload as { user: User };

// Honest: prove the shape; the type follows from the proof.
function isUser(v: unknown): v is User {
  return typeof v === 'object' && v !== null && 'id' in v && typeof v.id === 'string';
}
```

Legitimate uses shrink to test fixtures, untyped-library interop, and conversions the compiler cannot infer but the code proves. The review question for every cast is "which runtime check does this replace, and where does it run?" - no answer means write the guard or parse at the boundary (Q-034).

### Q-039 - How do I share types across the server/client boundary?

Put the contract in its own module with no runtime dependencies - types and pure helpers only - and import it from both sides. Contract modules that import server code drag it into client bundles; the `server-only` guard (Q-028) turns that into a build error.

```ts
// contracts/project.ts - no imports from server or client code.
export type ProjectDto = { id: string; name: string; dueDate: string | null };

// Clients derive action results instead of hand-copying them.
export type RenameResult = Awaited<ReturnType<typeof renameProject>>;
```

`Awaited<ReturnType<...>>` keeps the client synchronized with what the action actually returns - hand-written copies drift the first time someone adds an error variant. The DTO also encodes serialization reality: a `Date` becomes a `string` across the boundary, so type what arrives, not what the ORM hands the server.

### Q-040 - "Object is possibly null" everywhere - what is the right fix?

The error means the compiler found a real path where the value is absent; handle that path instead of silencing it. Preference order: restructure so absence cannot occur, narrow with a check, default the value - assertions last, and only at an entry point where presence is genuinely guaranteed.

```tsx
const { id: projectId } = await params;   // Next 15: params is a Promise
if (!projectId) notFound();               // absence handled once, at the entry
return <ProjectEditor id={projectId} />;
```

One assertion at the source ("this route always has an id") is auditable; twenty `!` at usage sites are not, and they spread silence across the file. If null-guards genuinely flood a subtree, the data layer should guarantee presence - load before render, or type the loaded shape separately from the loading shape (Q-031).

## 5. State (Q-041..Q-049)

These answers are about placement and ownership: where a value lives, who writes it, and what it is derived from. Q-042 and Q-046 keep the forward references made by Q-013 and Q-004.

### Q-041 - Where should a piece of state live?

Start at the deepest component that needs it and lift only when a second component proves it. Every level a value climbs widens its re-render blast radius; state parked at the page root "just in case" is how whole-page keystroke re-renders begin (Q-002's flame graph).

```tsx
function Toolbar() {
  // Each control owns its state; the page never re-renders for their internals.
  return (
    <>
      <ExportMenu />
      <SearchInput />
    </>
  );
}
```

Three questions before lifting: does a sibling read it, does a parent act on it, must it outlive this component? If all answers are no, lifting is pure cost. When siblings share it, lift to the common parent - or into the URL (Q-047) when it is view state a user would share or revisit.

### Q-042 - What is the state model for a controlled form?

One source of truth per form: a single draft object, diverging from the saved entity on edit, reconciled on submit, reset on success. Per-field `useState` calls scattered across the component make the submit handler assemble state from ten places and let fields disagree.

```tsx
type Draft = { name: string; due: string };
const [draft, setDraft] = useState<Draft>({ name: '', due: '' });
const update = (patch: Partial<Draft>) => setDraft((d) => ({ ...d, ...patch }));
// Submit sends draft; on success adopt the server-confirmed shape.
```

Two rules keep it honest: copy the saved entity into draft when the form *opens* (keyed by record id, or an effect keyed to the id - never at render time), and after success adopt the server's response rather than assuming the draft landed verbatim. EX-02 walks the full lifecycle including the reset-on-save trap that breaks optimistic confirmations.

### Q-043 - useState or useReducer for this component?

Switch to `useReducer` when the next state depends on the current one through business rules, or when several fields must change together from one event. The reducer concentrates transitions in one testable function; scattered `setState` spreads grow contradiction bugs.

```tsx
type CartAction =
  | { type: 'add'; item: Item }
  | { type: 'remove'; id: string }
  | { type: 'clear' };

function cartReducer(state: Cart, action: CartAction): Cart { /* every transition in one place */ }
const [cart, dispatch] = useReducer(cartReducer, emptyCart);
```

Signals it is time: one handler fires two `setState` calls that must stay consistent, or an invariant ("total equals sum of items") is enforced by convention instead of construction. Pure `useState` remains right for independent single values - a reducer around one boolean is ceremony.
### Q-044 - My context provider re-renders the whole subtree - how do I fix it?

Two mechanisms, in order of frequency: the `value` object is rebuilt every render (new identity wakes every consumer), and consumers that need only a stable slice sit under state that changes constantly. Fix identity first, then split contexts by change rate (EX-05).

```tsx
// State that changes plus actions that never do, in separate providers.
const ThemeContext = createContext<Theme>('light');
const SetThemeContext = createContext<(t: Theme) => void>(() => {});

// Consumers reading only SetThemeContext never re-render when the theme flips.
```

A `useMemo` over the value object only helps if its dependencies are the real, stable inputs - memoizing with unstable deps is theater. When splitting stops scaling (many slices, high frequency), move the state to an external store with selectors (Q-048), or pass children through the provider (Q-098) so static subtrees skip re-rendering entirely.

### Q-045 - I call setState and read the variable right after - why is it stale?

`setState` schedules an update; it does not mutate the binding. The current render's `count` stays the same for the rest of the function body, and React batches multiple set calls from one event into a single render.

```tsx
function handleAdd() {
  setCount(count + 1);   // both lines read the SAME count: net effect +1
  setCount(count + 1);
  console.log(count);    // still the old value in this render
}

// Functional updates chain off the latest queued state: net +2.
setCount((c) => c + 1);
setCount((c) => c + 1);
```

The functional form is mandatory whenever the next value derives from the previous - it is also what survives batching across async boundaries. If you genuinely need the next value within the same event, compute it once from the source (`const next = count + 1; setCount(next); use(next)`) rather than reaching for an effect to "sync" it (Q-046).

### Q-046 - What is the derived-state pattern, exactly?

State computable from existing state or props is not state - it is a render-time expression. Keeping a derived copy in state creates a second source of truth that must be synchronized by hand, and that synchronization is where loops (Q-004) and staleness come from.

```tsx
// Anti-pattern: const filtered = useState(...) plus an effect syncing it with query.
// Pattern: derive during render.
const filtered = items.filter((i) => i.name.includes(query));
// useMemo only for genuinely expensive derivations:
const ranked = useMemo(() => rank(items, weights), [items, weights]);
```

The one sanctioned exception is adjusting state in response to prop changes using the previous-value comparison from the React docs (`if (id !== prevId) { setPrevId(id); setSelection(null); }`), for genuine resets that cannot be expressed as key-based remounting (Q-090). Everything else derives; a stored copy is a defect waiting for its first desync.

### Q-047 - When does state belong in the URL?

View state a user would share, bookmark, or navigate back through - filters, sort, page, tab - belongs in search params. It survives reload, works with the back button, and server components can read it to server-render the exact view.

```tsx
export default async function Page({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const { page } = await searchParams;
  const n = Math.max(1, Number.parseInt(page ?? '1', 10) || 1);   // params are strings, untrusted
  return <ProjectList page={n} />;
}
// Client controls write back: router.push(`/projects?page=${n + 1}`).
```

Keep ephemeral UI state (dropdown open, dirty draft) out of the URL - params are visible, cacheable, and logged. The discipline that pays: validate at the boundary before values reach queries, and treat the URL as the store rather than a mirror that drifts from it.

### Q-048 - When do I need an external store instead of context or props?

When many components across distant trees read slices of one state at different rates and context's all-or-nothing re-render shows in the profiler. External stores subscribe per-selector: a component re-renders only when its selected slice changes.

```ts
const useCart = create<CartStore>((set) => ({
  items: [],
  add: (item) => set((s) => ({ items: [...s.items, item] })),
}));

// Re-renders only when `items` changes identity, not on unrelated writes.
const items = useCart((s) => s.items);
```

Selector discipline is the whole game: a selector returning a fresh object (`(s) => ({ a: s.a, b: s.b })`) re-renders on every store write unless the store's shallow comparator handles it - select primitives or stable references first. Stores are also the right home for state React does not own: websocket connections, audio engines, cross-tab state.

### Q-049 - Can I copy server data into local state after fetching?

Almost never. Query results live in a cache with its own lifecycle - refetch, invalidation, background updates - and copying them into `useState` forks the source of truth: the copy freezes at first render while the cache moves on.

```tsx
// Broken: the local copy drifts from the cache on the first refetch.
const { data } = useQuery({ queryKey: ['project', id], queryFn: fetchProject });
const [name, setName] = useState(data?.name ?? '');   // frozen at mount

// Local state owns only the edit; display reads the cache.
const [draft, setDraft] = useState<string | null>(null);
const shown = draft ?? data?.name ?? '';
```

The legitimate local state is user intent - a draft, a selection, an optimistic value - layered over cached data at render time. After a successful mutation, invalidate the query (Q-051) and drop the intent layer, so the screen agrees with the server without a synchronization effect nobody will maintain.

## 6. Data fetching (Q-050..Q-058)

Three decisions dominate this group: where the fetch runs (server or client), what identifies the data (query keys), and what happens when reality disagrees with the cache - races, retries, optimism.

### Q-050 - Server component fetch or client query hook - how do I decide?

Server by default in the App Router: secrets stay server-side, database latency is intra-datacenter, and the payload ships as rendered HTML. Reach for a client query hook when the data changes with interaction - polling, refetch on focus, optimistic updates - or when the component is interactive anyway (Q-018).

```tsx
// Server: first paint of slowly changing data.
export default async function Page() {
  const projects = await getProjects();   // deduplicated per request via cache() (Q-020)
  return <ProjectTable projects={projects} />;
}
```

The usual endpoint is hybrid: a server shell for stable regions, one query-hook island for the live widget (presence, ticker, autosave). Migrating a whole page to client fetching because one widget polls is EX-11's mistake in data form - move the widget, not the page.

### Q-051 - What makes a good query key?

A query key is the cache address: every variable the request depends on, serialized deterministically, nothing else. Keys that omit a variable serve wrong data after a filter change; keys that embed volatile values (timestamps, random ids) never hit the cache.

```ts
['projects']                                     // the unfiltered list
['projects', { status: 'open', page: 2 }]        // parameterized views
['project', id]                                  // one entity

queryClient.invalidateQueries({ queryKey: ['projects'] });   // list + every parameterized variant
```

Hierarchies are the payoff: invalidating the `['projects']` prefix catches every filtered view, while `['project', id]` targets one detail screen. Build keys through factory functions rather than hand-assembled arrays at call sites - two spellings of one key are two cache entries and a "why is this stale" incident (EX-06).

### Q-052 - My fetch effect sometimes shows the older request's result - what is the fix?

A race: two requests in flight, and the slower earlier one resolves last and overwrites the newer answer. Fast typing in a search box reproduces it within seconds. Cancel superseded requests, or ignore their resolution.

```tsx
useEffect(() => {
  const controller = new AbortController();
  fetch(`/api/search?q=${encodeURIComponent(query)}`, { signal: controller.signal })
    .then((r) => r.json())
    .then(setResults)
    .catch((e) => { if (e.name !== 'AbortError') setError(e); });
  return () => controller.abort();   // dep change or unmount cancels the stale run
}, [query]);
```

A query library does this per query key automatically - one more argument for Q-050's hook island over a hand-rolled effect. The trap inside the fix: catching without filtering abort errors turns every cancellation into a red banner; abort is a normal lifecycle event, not a failure.

### Q-053 - How much loading and error state do I write by hand?

With a query library: almost none - `isPending`, `error`, and `data` arrive per query, and `isFetching` distinguishes first load from background refetch. Hand-rolled fetching is where the boilerplate and the swallowed errors live.

```tsx
const { data, isPending, error, isFetching, refetch } =
  useQuery({ queryKey: ['project', id], queryFn: fetchProject });
if (isPending) return <ProjectSkeleton />;
if (error) return <ErrorState error={error} onRetry={refetch} />;
return <ProjectView project={data} stale={isFetching} />;
```

Two contract points the FAQ treats as non-negotiable: every error state renders, never collapsing into an empty screen; and background refetches dim or badge stale content instead of flashing a skeleton over visible data. Skeletons are for first paint only - swapping real content for a skeleton on refetch is a CLS regression (PM-08).

### Q-054 - How do I poll without burning the battery and the API?

Set an interval on the query and stop when the data settles or the tab hides. Most libraries take `refetchInterval` as a function, which makes the rate state-dependent rather than a fixed drumbeat.

```tsx
useQuery({
  queryKey: ['build', id],
  queryFn: () => fetchBuild(id),
  refetchInterval: (q) => (q.state.data?.done ? false : 3_000),   // stop at terminal state
  refetchIntervalInBackground: false,   // default: pause while the tab is hidden
});
```

Polling is the right tool when websockets are unavailable and seconds matter - not a general refresh habit. The escalation path is interval, then interval with a stop condition, then a push channel. Review flags any interval without a stop condition as a defect in the same class as the uncleaned timer in Q-006.

### Q-055 - Pagination or infinite scroll - and how do I keep the list stable?

Model both as page-parameterized queries; they differ only in the trigger and whether pages accumulate. Infinite scroll appends pages into one list, so keep pages separate under one key (a cursor per page) so a filter change resets cleanly instead of appending onto stale pages.

```tsx
const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
  queryKey: ['items', filter],
  queryFn: ({ pageParam }) => fetchItems({ ...filter, cursor: pageParam }),
  initialPageParam: null as string | null,
  getNextPageParam: (last) => last.nextCursor ?? undefined,
});
```

The classic jank sources: offset-based cursors that duplicate rows when items shift, a sentinel that fires repeatedly while a page loads (gate it on `isFetchingNextPage`), and full-list skeletons on refetch (Q-053). Use opaque cursors, one observer per sentinel, and an inline spinner below the fold.

### Q-056 - How do optimistic updates work, and when do they pay?

Optimism applies the expected result locally before the server confirms, then reconciles: success is confirmed by invalidation, failure restores a snapshot. It pays when the round trip is visible and success is the norm - toggles, reactions, reorder.

```tsx
onMutate: async (todo) => {
  await queryClient.cancelQueries({ queryKey: ['todos'] });   // stop the in-flight refetch
  const prev = queryClient.getQueryData<TodoList>(['todos']);
  queryClient.setQueryData<TodoList>(['todos'], (old) => applyToggle(old, todo));
  return { prev };                                   // becomes onError's context
},
onError: (_e, _v, ctx) => queryClient.setQueryData(['todos'], ctx?.prev),
onSettled: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),
```

Skipping `cancelQueries` is the classic bug: the in-flight refetch lands mid-optimism and overwrites the local change. Rollback restores the snapshot rather than "removing the item" - other rows may have changed meanwhile. For creates where the server shapes the result, skip optimism and show pending state (Q-096) instead.

### Q-057 - What should I prefetch, and when?

Prefetch what the user is likely to need next while the network is otherwise idle: Next.js prefetches `<Link>` destinations in view by default, and query caches prefetch the data behind a navigation target. Hover and focus are the classic explicit triggers.

```tsx
function ProjectLink({ id, children }: { id: string; children: React.ReactNode }) {
  const prefetch = () =>
    queryClient.prefetchQuery({ queryKey: ['project', id], queryFn: () => fetchProject(id) });
  return (
    <Link href={`/projects/${id}`} onMouseEnter={prefetch} onFocus={prefetch}>{children}</Link>
  );
}
```

Do not prefetch everything below the fold on mount - that rebuilds the waterfall you removed, just earlier and less visibly. The measurable signal is navigation p95: target-page queries usually resolved on arrival means the net is cast right; a near-zero cache hit rate means the trigger or the key spelling is wrong (Q-051).

### Q-058 - Which errors should a fetch retry, and which must surface immediately?

Retry transient failures - network errors, 429, 5xx - with capped exponential backoff. Never retry 4xx client errors: 401, 403, 404, and 422 fail identically on every attempt, and retrying them multiplies load while delaying the message the user needs.

```ts
retry: (failureCount, error) => {
  if (error instanceof ApiError && error.status >= 400 && error.status < 500) return false;
  return failureCount < 3;
},
retryDelay: (attempt) => Math.min(1_000 * 2 ** attempt, 15_000),
```

Preserving the status code is the prerequisite: a wrapper that throws on `!res.ok` without attaching it leaves the retry predicate and the UI unable to distinguish "session expired" (redirect to login) from "server on fire" (show a retry button). Write the surfaced-versus-retried contract down next to the error-tracking setup (Q-115) - it is a product decision, not a library default.

## 7. Forms (Q-059..Q-065)

Forms fail in the gaps between keystroke, validation, submit, and server reply. These answers pin down each gap: when validation runs, where the schema lives, what stops a double submit, and how server errors find their field.

### Q-059 - When should each field validate: onChange, onBlur, or onSubmit?

Validate aggressively only after the user had a chance to finish: per-field `onBlur` first, then `onChange` for fields that have already been blurred (errored fields re-validate live), and everything on submit. Judging on the first keystroke reports "invalid" while the user is still typing a plausible value.

```tsx
const [touched, setTouched] = useState<Record<string, boolean>>({});
const errorFor = (field: string) => (touched[field] || submitted ? errors[field] : undefined);

<input
  value={email}
  onBlur={() => setTouched((t) => ({ ...t, email: true }))}
  aria-invalid={!!errorFor('email')}
/>
```

One exception: format-as-you-type (card numbers, phone masks) is presentation, not judgment - format freely, validate on blur or submit. Never clobber input mid-keystroke to show an error; the value is not settled yet and the correction reads as the form fighting the user.

### Q-060 - Where should validation rules live: client, server, or both?

One schema, parsed on both sides. The client copy gives instant feedback and is trivially bypassed; the server parse is the security boundary. Hand-synced rule copies drift, and the copy that drifts first is always the server's - the one that must be right.

```ts
// shared/form-schemas.ts - imported by the component and the server action alike.
export const ProjectSchema = z.object({
  name: z.string().min(1).max(80),
  due: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
});

// Server action: the client shape is a courtesy; this parse is the contract.
const fields = ProjectSchema.safeParse(await request.json());
```

Server-side failures the client schema would have caught must still render as field errors (Q-062), never as a generic toast - "invalid submission" without a field is unfixable from the user's side. When a field's meaning changes, version the schema with the API contract instead of overloading the old shape.

### Q-061 - How do I prevent double submits?

Guard the handler synchronously, not just the button: a `pending` ref blocks re-entry from the first tick, while `disabled` plus `aria-busy` reflect the wait for users. The race is real - a fast double-click or Enter twice lands before any state update commits.

```tsx
const pending = useRef(false);
async function onSubmit(e: React.FormEvent) {
  e.preventDefault();
  if (pending.current) return;      // blocks the second event immediately
  pending.current = true;
  try { await save(draft); } finally { pending.current = false; }
}
<button type="submit" disabled={isPending} aria-busy={isPending}>Save</button>
```

`disabled={isPending}` alone misses the window between the first click and the re-render that flips the flag - which is exactly the window double-clicks occupy. Keep the visual disabled state consistent with `aria-busy` so assistive tech announces the wait instead of reading a silent frozen button.

### Q-062 - How do server errors become messages next to the right field?

Map the server's validation payload back onto the same shape the client schema produces, then render both through one field-error component. Errors that do not map to a field go to a form-level summary - forcing them onto the first field teaches users to ignore messages.

```tsx
type FormErrors = Partial<Record<keyof Draft, string>> & { _form?: string };

const result = await saveProject(draft);   // { ok: false, fieldErrors: { due: 'Past date' } }
if (!result.ok) {
  setErrors({ ...result.fieldErrors, _form: result.message });
  focusFirstInvalid(result.fieldErrors);   // move focus; keyboard users find the break by it
}
```

Agree with the backend on errors keyed by *your* form's field names, not database columns - the mapping layer otherwise grows a dictionary nobody maintains. After a failed submit, focus moves to the first invalid field or the summary (Q-077 wires the announcement); a toast alone fails keyboard and screen-reader users.

### Q-063 - When are form libraries worth it over hand-rolled state?

When the form outgrows trivial: many fields, nested or array fields, schema integration, or measurable per-keystroke render cost. Libraries hold values in refs (uncontrolled DOM) and re-render only subscribers; hand-rolled controlled state re-renders the whole form per keystroke.

```tsx
const { register, handleSubmit, formState: { errors } } = useForm<Draft>({
  resolver: zodResolver(ProjectSchema),   // the same schema the server parses (Q-060)
});

<input {...register('name')} aria-invalid={!!errors.name} />
```

The trade to manage: values live in the DOM, so display logic that must react per keystroke (a live password meter) needs `watch`, which reintroduces renders - keep genuinely reactive fields controlled and the rest registered. Never do both to one field; that is the drift bug from Q-013 in library form.

### Q-064 - How do I structure a multi-step form so users do not lose data?

One accumulated draft, per-step validation, and the step index in the URL - refresh and back then land on the same step with data intact. Local-only state loses everything on refresh; per-step route components drop the draft unless it lives above them or in storage.

```tsx
const steps = ['account', 'profile', 'review'] as const;
const step = Math.max(0, steps.indexOf(stepParam));           // stepParam from searchParams
const next = () => {
  if (validateStep(steps[step], draft)) router.push(`?step=${steps[step + 1]}`);
};
```

Validate per step on Next - never the whole schema, or a later step's error blocks an earlier one. Persist the draft at step boundaries when the flow is long (sessionStorage, keyed and versioned per Q-118) and restore silently on return. The review step renders from the draft alone; re-deriving values per step is where "I entered that differently" bugs live.

### Q-065 - What does correct file-input handling look like?

Validate from the `File` object before any upload starts - type and size client-side, the rest server-side - and keep the selection in state for preview and progress. The `accept` attribute filters the file picker only; programmatic and dragged files ignore it.

```tsx
function onFiles(files: FileList | null) {
  const file = files?.[0];
  if (!file) return;
  if (file.size > 10 * 1024 * 1024) return setError('Maximum 10 MB.');
  if (!['image/png', 'image/jpeg'].includes(file.type)) return setError('PNG or JPEG only.');
  setFile(file);
}
<input type="file" accept="image/png,image/jpeg" onChange={(e) => onFiles(e.target.files)} />
```

Upload through the same mutation and error contract as other writes (Q-058), with byte-level progress for anything that can outlast a couple of seconds. Clear the input's value after a rejected selection (`e.target.value = ''`) so choosing the same file again fires `onChange` - otherwise the user is stuck after one mistake.
## 8. Performance (Q-066..Q-074)

These answers cover interaction latency and loading cost: finding long tasks, debugging INP, virtualizing lists, moving work off the main thread, and keeping bundles from regrowing. Every fix follows a measurement, never a hunch.

### Q-066 - What counts as a long task, and how do I find mine?

Any main-thread task over 50 ms; the browser cannot start handling new input while one runs, so a 300 ms task eats six input opportunities. Find them in the Performance panel (tasks flagged "Long Task") or programmatically with `PerformanceObserver`.

```ts
new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    console.warn('long task', Math.round(entry.duration), 'at', entry.startTime, entry.name);
  }
}).observe({ type: 'longtask', buffered: true });
```

The usual owners in app code: executing a freshly loaded chunk, rendering thousands of nodes in one pass, `JSON.parse` on a large payload, and layout-thrash loops (Q-073). Attribute before optimizing - the observer output and the panel's bottom-up view name the chunk or handler; guessing optimizes the wrong millisecond.

### Q-067 - INP is failing - how do I debug the actual interaction?

INP scores the worst acceptable interaction end to end: input, handler work, render, paint. In the Performance panel, open the Interactions track (enable the Web Vitals instrumentation), pick the slow interaction, and split its latency into the three phases - each phase has a different fix.

```txt
latency = input delay + processing + presentation
- input delay high:  the main thread was busy when the click landed -> chase the long task (Q-066).
- processing high:   the handler does too much synchronously -> defer analytics and layout reads, batch state writes.
- presentation high: the click re-rendered half the page -> shrink render scope (Q-098) before memoizing.
```

Then reproduce the interaction in DevTools throttled to a mid-range phone profile - lab numbers on a desktop lie about the field. Ship against field data (Q-074), not one profile: an INP fix that only helps the traced interaction is not a fix.

### Q-068 - When do I need list virtualization, and what does correct virtualization involve?

When rendering cost shows: hundreds of simple rows or dozens of complex ones is the practical threshold - confirm with the profiler before adopting it. Virtualization renders only the visible window plus overscan; the rest of the data stays out of the DOM.

```tsx
const virtualizer = useVirtualizer({
  count: rows.length,
  getScrollElement: () => scrollRef.current,
  estimateSize: () => 48,   // measured sizes when heights vary; wrong estimates scroll-jump
  overscan: 8,
});

<div ref={scrollRef} style={{ overflow: 'auto', height: 600 }}>
  <div style={{ height: virtualizer.getTotalSize(), position: 'relative' }}>
    {virtualizer.getVirtualItems().map((v) => (
      <div key={rows[v.index].id} style={{ position: 'absolute', top: v.start, height: v.size }}>
        <Row row={rows[v.index]} />
      </div>
    ))}
  </div>
</div>
```

Three correctness points: keys come from the row id, never the window slot (Q-007; EX-10's edge case); variable heights need measurement, not guesses, or scrolling teleports; and browser find-in-page plus the accessibility tree shrink to the window - expose the total count up front and provide a jump-to-row affordance for keyboard users.

### Q-069 - What work belongs in a web worker, and how do I wire one in?

CPU-bound, DOM-free work: parsing large JSON or CSV, file and image transforms, indexing, compression, heavy math. Anything touching the DOM cannot move. The payoff is interaction latency: the long task (Q-066) stops blocking input entirely.

```ts
// worker.ts
self.onmessage = (e: MessageEvent<{ rows: string[] }>) => {
  const parsed = e.data.rows.map(parseRow);   // the expensive part
  self.postMessage(parsed);
};

// main.ts - bundlers resolve this URL form and split the worker file.
const worker = new Worker(new URL('./worker.ts', import.meta.url));
worker.postMessage({ rows: rawLines });
worker.onmessage = (e) => setParsed(e.data);
```

Wrap the postMessage handshake in a promise-returning helper with a request id, or adopt a small RPC layer - raw message passing becomes callback soup fast. Terminate workers when the flow ends (`worker.terminate()`); they are a leak class like Q-006's intervals. Do not move sub-millisecond work: messaging overhead exceeds the work and the user waits longer.

### Q-070 - The bundle grew - how do I find what to split?

Analyze per route with a source-map-aware analyzer (next-bundle-analyzer, rollup-plugin-visualizer): rank modules by contribution to each client route's first load. `next build`'s "First Load JS" per route is the number to watch; the repository-wide total is nearly meaningless.

```tsx
// Heavy and not needed at first paint: import where it is used.
const Chart = dynamic(() => import('./Chart'), { ssr: false, loading: () => <ChartSkeleton /> });

// Or stage the import at the moment of need:
const { openEditor } = await import('./editor');
```

The recurring wins: date and locale libraries imported for one format call, icon packs barrel-imported wholesale, chart and editor stacks under the fold. Split the interaction, not just the module - a lazily imported dependency that still loads on route mount saved nothing (Q-071). Re-run the analyzer after every "small utility" addition; that is how regressions start (Q-114).

### Q-071 - Route-level or component-level code splitting?

Routes are the natural boundary and the framework splits them automatically; do not duplicate that with lazy components that mount immediately anyway. Component-level splitting is for conditional or deferred subtrees: modals, editors, print views, tab panels behind interaction.

```tsx
const ExportDialog = lazy(() => import('./ExportDialog'));

{exportOpen && (
  <Suspense fallback={<DialogSkeleton />}>
    <ExportDialog />
  </Suspense>
)}
```

Anti-patterns: lazy-loading the page hero (delays LCP for nothing), splitting a 2 KB component into its own request (round-trip overhead exceeds the payload), and wrapping everything in lazy "to be safe" - each boundary is a waterfall step and a skeleton-flash risk. Split where the chunk graph shows weight first paint never needed, and reserve the fallback's height so the reveal does not shift layout (PM-08).

### Q-072 - Are my useMemo and useCallback calls earning their cost?

Memoization pays when recomputation is expensive, or when identity stability provably prevents downstream work: a `memo` child, an effect dependency, a query key. It costs memory and comparison work on every render, everywhere, always.

```tsx
// Earns it: aggregation over thousands of rows.
const aggregated = useMemo(() => aggregateOrders(orders), [orders]);

// Theater: trivial compute, no identity-sensitive consumer.
const label = useMemo(() => `${first} ${last}`, [first, last]);
```

The review heuristic: memoize what the profiler flagged, what feeds `memo` children, or what sits in effect and query-key dependencies - skip the rest until measurement says otherwise. The bug class cuts the other way too: a `useMemo` with a missing or unstable dependency returns stale values while looking optimized, which is worse than an honest recompute.

### Q-073 - What is layout thrashing and how do I stop the reflow loop?

Interleaving DOM reads (`offsetWidth`, `getBoundingClientRect`) with writes (`style.height = ...`) forces the browser to recompute layout for every read: write-read-write-read in one frame is N reflows instead of one. Symptoms: jank in scroll and resize handlers, slow animations, long tasks pointing at layout code (Q-066).

```js
// Thrash: each read invalidates the write before it.
rows.forEach((row) => { row.style.height = `${row.getBoundingClientRect().height}px`; });

// Batched: read everything, then write everything.
const heights = rows.map((r) => r.getBoundingClientRect().height);
rows.forEach((r, i) => { r.style.height = `${heights[i]}px`; });
```

Structural fixes beat batching: transform instead of geometry writes (compositor-only, no layout), cached measurements across frames, `ResizeObserver` instead of polling dimensions. For animation the rule is absolute (LAW-WEB-05): transform and opacity only - animating top or left schedules a layout per frame by design.

### Q-074 - How do I keep performance honest: budgets, lab, and field?

Set budgets on the metrics users feel - LCP, INP, CLS, TBT - per route. Measure lab (Lighthouse, controlled device profile) for regression detection and field (RUM, CrUX) for truth, and gate merges on the lab numbers; field data arrives weeks late and lab data lies about real devices, so use both, in that order of trust.

```yaml
# lighthouserc: the gate fails the PR, not a dashboard nobody opens.
assertions:
  categories:performance: ['error', { minScore: 0.9 }]
  largest-contentful-paint: ['error', { maxNumericValue: 2500 }]
  cumulative-layout-shift: ['error', { maxNumericValue: 0.1 }]
```

Make budgets real by tagging field data with route and component region so regressions attribute to code, treating every breach as a defect rather than "tuning later", and re-baselining deliberately with a written reason. A number nobody is on the hook for is decoration; Q-114 is the enforcement half of this answer.

## 9. Accessibility (Q-075..Q-081)

Accessibility failures in review are rarely exotic: focus left behind, errors never announced, custom widgets that ignore the keyboard. This group covers the recurring cases plus the reduced-motion contract and the screen-reader smoke test.

### Q-075 - What must happen to focus when a dialog opens, and when a route changes?

Dialog: focus moves into the dialog on open (first focusable or the header), is trapped while open, and returns to the trigger on close. Route change: focus moves to the new view's heading or main region - otherwise keyboard and screen-reader users stay parked on the now-stale previous view.

```tsx
// Dialog: move focus in; restore on close/unmount.
useEffect(() => {
  if (!open) return;
  const previous = document.activeElement as HTMLElement | null;
  dialogRef.current?.focus();
  return () => previous?.focus();
}, [open]);
```

The recurring review findings behind this answer: a modal that opens with focus still on the trigger behind it, so Tab wanders into hidden content; and SPA navigations that never announce arrival. Give route-level focus a stable target - the `h1` or a `tabIndex={-1}` main region - not "whatever renders first", which may be the skip link (EX-09 owns the dialog contract end to end).

### Q-076 - Building a custom dropdown or listbox: what does keyboard support require?

Follow the ARIA Authoring Practices pattern for the widget instead of inventing one: one tab stop for the whole widget (roving tabindex or `aria-activedescendant`), arrow keys move the active option, Home and End jump, typeahead selects, Enter or Space commits, Escape closes.

```tsx
<ul
  role="listbox"
  tabIndex={0}
  aria-activedescendant={`option-${active}`}
  onKeyDown={(e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((i) => Math.min(i + 1, items.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setActive((i) => Math.max(i - 1, 0)); }
    if (e.key === 'Escape') { setOpen(false); triggerRef.current?.focus(); }
  }}
>
  {items.map((item, i) => (
    <li key={item.id} id={`option-${i}`} role="option" aria-selected={i === active}>{item.label}</li>
  ))}
</ul>
```

The two review killers: a div with onClick that no keyboard can reach, and widgets that manage focus but skip `aria-selected` or `aria-expanded`. Before building any of it, check whether a native `<select>` or `<details>` satisfies the need - native controls are keyboard- and screen-reader-correct by default, and the custom build needs a design justification.

### Q-077 - How do I make form errors actually reach screen-reader users?

Three connections, all required: the label programmatically associated (`htmlFor`), the message linked to the field (`aria-describedby` pointing at the message id), and the state flagged (`aria-invalid`). Submission failures also need an announcement - a live region or a focus move - because silent red text reaches only sighted users who are looking.

```tsx
<label htmlFor="email">Email</label>
<input
  id="email"
  aria-invalid={!!errors.email}
  aria-describedby={errors.email ? 'email-error' : undefined}
/>
<span id="email-error" role="alert">{errors.email}</span>
```

`role="alert"` on a conditionally rendered node announces on appearance; for many errors, announce once via a summary ("3 fields need attention") and move focus to it, letting users walk the list (Q-062). Placeholder text is not a label - it disappears on input and is skipped by some assistive tech; the gate rejects placeholder-as-label on sight.

### Q-078 - How do I announce async updates like toasts and result counts?

With live regions: `role="status"` (polite) for non-urgent confirmations, `role="alert"` (assertive) for failures that block the user's path. The region must exist in the DOM before the message arrives - a node created and filled in the same tick is often never announced.

```tsx
// Persistent region; messages arrive by state change, not node insertion.
<div role="status" aria-live="polite" className="sr-only">{announcement}</div>

// On resolve: setAnnouncement('12 results for "order"') - the settled result.
```

Do not stream per-keystroke refinements into a polite region; announce the settled count, not each intermediate one. Toast libraries differ on whether their container is a live region at all - verify with the DevTools accessibility tree or a real screen reader, because visually-visible-but-unannounced is the default failure mode and it is invisible in code review.

### Q-079 - What does "do not rely on color alone" mean in practice?

Contrast first: text at 4.5:1 minimum (3:1 for large text and UI boundaries), checked with a tool against the rendered colors - gradients, overlays, and image backgrounds make the effective backdrop unpredictable. Then the redundancy rule: every color-coded meaning carries a second channel.

```tsx
// Color alone: a red dot. Redundant: icon, text, and color.
<td>
  <span aria-hidden="true" className="dot dot-fail" />
  <span>Failed - retries exhausted</span>
</td>
```

Focus indicators are part of the same contract: a visible `:focus-visible` style must survive design-system resets - a bare `outline: none` with no replacement is a defect, not a style choice. Links inside body text need underline or weight beyond color, and success or error states pair color with icon and text so the meaning survives grayscale viewing and color vision deficiencies (Q-077 wires the announcement).

### Q-080 - How do I smoke-test a page with a screen reader without becoming an expert?

Learn one repeatable pass: with VoiceOver (macOS) or NVDA (Windows), navigate by headings, then by landmarks, then Tab through interactives. The page passes if a first-time listener can answer three questions: where am I, what just happened, how do I proceed.

```txt
VoiceOver: VO+U opens the rotor (headings, landmarks, links).
NVDA:      NVDA+F7 opens the elements list.
Pass criteria: exactly one h1; header/main/nav/footer landmarks present; every control named;
               decorative images have alt="", informative images describe their content.
```

Pair it with the free checks that catch most defects earlier: keyboard-only traversal (no traps, focus always visible), the DevTools accessibility tree (names and roles present), and an automated scan for the mechanical classes. Automation finds roughly a third of real issues - it is a floor, not a verdict; the manual pass covers what linters cannot see.

### Q-081 - How do I honor prefers-reduced-motion in both CSS and JS?

Gate every non-essential animation: CSS through the media query, JS through a `matchMedia` hook. Non-essential means everything except motion that carries the information itself - a progress fill is essential; a bouncing modal entrance is not.

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

```tsx
function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);   // cleanup per Q-006
  }, []);
  return reduced;
}
```

The hook exists for decisions CSS cannot make: skipping scroll-jacking, replacing parallax with a static layout, shortening the exit animation in Q-015. The setting does not mean "no motion ever" - instant hard cuts can disorient too; prefer short fades when in doubt, and subscribe through `useSyncExternalStore` (Q-089) if the hook lives in many components.

## 10. Testing (Q-082..Q-088)

These answers fix the distribution of effort (what each layer owns), the style of component tests (behavior over implementation), the mocking boundary, and the hygiene that keeps the suite fast and trustworthy.

### Q-082 - What does the test pyramid look like for a front-end codebase?

Mostly fast component and unit tests, a middle band of integration tests around stateful flows (forms, query caches, dialogs), and a thin layer of end-to-end tests for the revenue paths. The inversion - many e2e, few units - is the suite that takes 40 minutes and fails randomly.

```txt
Component/unit (70%): rendering, props, hooks, reducers - milliseconds, run on every save.
Integration   (20%): a form flow with MSW, a query invalidation chain, a dialog flow.
E2E          (10%): signup, checkout, search-to-export. Seeded data, headed debug mode.
```

The allocation rule: push a test down a level whenever the behavior is verifiable without a browser. E2E exists for what only a real browser proves - routing, focus, network timing - and every e2e case must earn its maintenance cost by covering a path the business cannot lose.

### Q-083 - How do I write component tests that survive refactors?

Query and interact the way a user does - by role, label, and text - and assert outcomes the user perceives, not internal state. `getByRole` doubles as an accessibility audit: when the role query fails, the component is usually not semantic (Q-076's problem, caught in test).

```tsx
render(<LoginForm />);
await userEvent.type(screen.getByLabelText('Email'), 'ada@example.com');
await userEvent.click(screen.getByRole('button', { name: 'Sign in' }));
expect(await screen.findByRole('alert')).toHaveTextContent('Invalid credentials');
```

The refactor-fragile habits to avoid: class-name selectors, `container.firstChild` chains, and DOM snapshot tests. Asserting internal flags or spying on `setState` couples the test to the implementation - it breaks on every refactor and protects against nothing, which is the opposite of a test's job.
### Q-084 - Where do I mock the network, and why not at the fetch utility?

At the network boundary, with a service-worker layer (MSW): the component runs its real data path - real fetch wrapper, real query cache, real error handling - against intercepted requests. Mocking the fetch utility skips exactly the code under test.

```ts
const server = setupServer(
  http.get('/api/projects', () => HttpResponse.json([{ id: 'p1', name: 'Apollo' }])),
  http.post('/api/projects', () => HttpResponse.json({ message: 'name taken' }, { status: 422 })),
);
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
```

`onUnhandledRequest: 'error'` turns forgotten endpoints into failures instead of silent empty states - the single highest-leverage setting in the file. Handlers double as fixtures: the same 422 response drives the component test and the storybook error state. Never mock the query hook itself - that tests your mock, not the component.

### Q-085 - Why does my test never see the loading state, and how do I test all three states?

Because `render` plus an immediate assertion races past the pending phase - the promise resolves in a microtask and the assertion only ever sees success. Test each state deliberately: pending via a never-resolving handler, error via a rejecting one, transitions via `findBy*` and `waitFor`.

```tsx
server.use(http.get('/api/projects', () => new Promise(() => {})));   // never resolves
render(<Projects />);
expect(screen.getByRole('status')).toBeInTheDocument();          // skeleton visible

server.use(http.get('/api/projects', () => HttpResponse.json([])));
expect(await screen.findByRole('list')).toBeInTheDocument();     // settles to empty state
```

Avoid mixing synchronous `getBy*` assertions around async updates outside `waitFor` - the `act` warning is the symptom of asserting mid-update. For error states assert the user contract, not the string: message, retry button present, and clicking retry against a recovered handler returns content - that round trip is the behavior.

### Q-086 - My e2e suite is flaky - what are the real fixes?

Flake sources in order of frequency: waiting on arbitrary time, shared mutable test data, animation and timing races, and environment drift. Fix by waiting on state instead of time, isolating data per test, and disabling or waiting out animation.

```ts
// Fragile: await page.waitForTimeout(2000);
// Stable: wait for the state that means done.
await page.getByRole('button', { name: 'Save' }).click();
await expect(page.getByRole('status')).toContainText('Saved');

// Isolation: each test seeds its own user and project through the API, not shared fixture rows.
```

Retries hide flake rather than fix it: allow one retry in CI, but treat any test that needed the retry as failing and bisect it in headed mode. Keep the e2e layer thin (Q-082), seed through APIs instead of the UI, and tag slow network-dependent cases to run on a schedule rather than on every push.

### Q-087 - How do I test error boundaries and error states?

Render a component that throws on demand and assert the boundary's fallback - not the error object. In React 19, error boundaries accept `onCaughtError`, which gives tests a spy hook; in earlier versions, `componentDidCatch` plays the same role.

```tsx
function Bomb({ shouldThrow }: { shouldThrow: boolean }) {
  if (shouldThrow) throw new Error('test explosion');
  return <p>ok</p>;
}

render(
  <ProjectErrorBoundary fallback={<FallbackAlert />}>
    <Bomb shouldThrow />
  </ProjectErrorBoundary>
);
expect(screen.getByRole('alert')).toHaveTextContent(/something went wrong/i);
```

Assert the fallback's user contract: the message, the recovery action, and that clicking retry remounts the subtree (drive it with a handler that stops throwing). The telemetry side is a separate unit test of the reporting module (Q-115) - do not write an e2e against a third-party dashboard to prove errors were reported.

### Q-088 - A bug reached production - what is the testing discipline after the fix?

Write the failing test first, against the reported conditions, and watch it fail for the reported reason; then fix until it passes. The test encodes the incident - a fix without one recreates the incident on the next refactor.

```txt
1. Reproduce: smallest case from the report (route + data + sequence).
2. Encode: e2e if it needs the browser; component or integration otherwise.
3. Watch it fail for the right reason (an assertion failure, not a setup error).
4. Fix, keep the rest green, and name the gap: which layer should have caught this?
```

Step four is the one teams skip and the one that matters: a bug that slipped past component tests but would have been caught by an integration test moves future effort down a level (Q-082). Escaped-bug reviews audit the pyramid, not just the diff.

## 11. React, continued (Q-089..Q-101)

A second React group for what the first sixteen did not cover: the escape hatches (`useSyncExternalStore`, imperative handles, transitions), the React 19 additions (`use`, actions, optimistic UI), and the integration seams with non-React code.

### Q-089 - How do I subscribe to something outside React - a browser API or external store?

With `useSyncExternalStore`: it takes a subscribe function, a snapshot getter, and a server snapshot, and React handles tearing, batching, and StrictMode's double-run. Hand-rolled subscription effects are the version that misses those edge cases.

```tsx
const subscribeOnline = (cb: () => void) => {
  window.addEventListener('online', cb);
  window.addEventListener('offline', cb);
  return () => {
    window.removeEventListener('online', cb);
    window.removeEventListener('offline', cb);
  };
};

function useOnlineStatus(): boolean {
  return useSyncExternalStore(subscribeOnline, () => navigator.onLine, () => true);
}
```

The snapshot getter must return a cached, immutable value: a getter that builds a fresh object per call loops forever, because React sees new identity on every check. This hook is also the correct substrate for media queries - which is why Q-081's reduced-motion hook and any store binding bottom out here.

### Q-090 - How do I reset a component's state without adding an effect?

Change its `key`. React discards a keyed element's entire subtree state when the key changes - a remount from scratch with no effect choreography and no leftover field values. This is the sanctioned reset; effects that copy props into state to fake it are Q-046's anti-pattern.

```tsx
// A fresh editor per project: switching ids remounts Editor with empty state.
<Editor key={projectId} projectId={projectId} />
```

Use it for entity-scoped state (per-id draft, per-item expansion) and wizard restarts. Do not key on values that change per render - computed objects, formatted dates - because remounting every render is a performance bug wearing a reset costume. For partial resets, key the subtree that owns the state, not the page.

### Q-091 - Events on portal content: whose handlers fire, and what do document listeners see?

React portals keep the React tree intact: synthetic events bubble through the React parent chain, so a click inside a portal'd modal still reaches the logical parent's handlers. DOM events, however, propagate through the DOM tree - `document.addEventListener` sees portal content at body level, not at the React parent.

```tsx
// Close-on-outside-click must exclude the portal container too.
useEffect(() => {
  const onDown = (e: MouseEvent) => {
    const target = e.target as Node;
    if (!menuRef.current?.contains(target) && !portalRef.current?.contains(target)) close();
  };
  document.addEventListener('mousedown', onDown);
  return () => document.removeEventListener('mousedown', onDown);
}, []);
```

The classic bug: an outside-click closer that treats the portal'd menu as outside and closes it on its own clicks. The mirror bug: `document`-level handlers assuming everything at body level is unmanaged UI - portal'd dialogs are managed React, and the two worlds collide exactly here (Q-010 covers why the portal exists; this is its event contract).

### Q-092 - When is useImperativeHandle justified?

When a parent must command the child - focus, scroll to row, play or pause - and the child should own how the command executes. It replaces leaking the whole DOM node or child internals; the handle is a narrow, typed API.

```tsx
export type ListHandle = { scrollToId: (id: string) => void };

const List = forwardRef<ListHandle, ListProps>(function List(props, ref) {
  const rows = useRef(new Map<string, HTMLLIElement>());
  useImperativeHandle(ref, () => ({
    scrollToId: (id) => rows.current.get(id)?.scrollIntoView({ block: 'nearest' }),
  }), []);
  return <ul>{/* rows register their nodes into the map */}</ul>;
});
```

Reject designs where the handle becomes a second props channel - a parent mutating child state through methods is state upside down; lift the state instead. Legitimate density: focus management (EX-09), scroll position, media controls, canvas and chart commands. React 19 removes the `forwardRef` boilerplate (ref arrives as a prop) but not the judgment.

### Q-093 - What does Suspense actually do for client data fetching?

Suspense coordinates display while a promise is pending: children that throw a promise suspend, the nearest fallback shows, and resolution reveals content. It does not fetch, cache, or deduplicate - that belongs to the data layer (a query library, or React 19's `use` reading a cached promise).

```tsx
// The promise comes from a cache keyed by id - not from a per-render call.
const ensureProject = (id: string) =>
  queryClient.ensureQueryData({ queryKey: ['project', id], queryFn: () => fetchProject(id) });

function Project({ id }: { id: string }) {
  const project = use(ensureProject(id));   // suspends until resolved; errors go to a boundary
  return <h1>{project.name}</h1>;
}
```

Two integration rules: the promise must be created outside render's repeat path (a query cache or a module-level map) or every render builds a new promise and suspends forever; and thrown errors propagate to an error boundary, not the Suspense fallback - a Suspense-only wrapper shows skeletons for crashes (EX-12 is the server-side twin).

### Q-094 - How do I lazy-load a component, and why does my lazy chunk load immediately?

`React.lazy(() => import('./X'))` splits the module; the chunk loads when the component first renders under a Suspense boundary. If it loads on page load, something renders the lazy component at mount - an unconditional render, a preloaded route, or the boundary inside an always-mounted wrapper.

```tsx
const HeavyChart = lazy(() => import('./HeavyChart'));

// Chunk fetches on first activation of the tab, not on page load.
{tab === 'chart'
  ? <Suspense fallback={<ChartSkeleton />}><HeavyChart /></Suspense>
  : <SummaryTable />}
```

Named-export gotcha: `lazy(() => import('./X').then((m) => ({ default: m.X })))` for anything that is not the default export. Reserve the fallback's height so the reveal does not shift layout (PM-08), keep lazy components out of first paint's render path (Q-071's anti-patterns), and remember Next.js `next/dynamic` is the same mechanism with SSR controls.

### Q-095 - How does useOptimistic work for list updates?

`useOptimistic` layers pending values over state for the duration of a transition: the UI shows the optimistic result immediately, and when the async action settles, real state replaces the layer. Rollback is implicit - if the action fails, the optimistic value disappears with the transition.

```tsx
const [optimisticTodos, addOptimistic] = useOptimistic(
  todos,
  (list, text: string) => [...list, { id: 'pending', text, done: false }],
);

async function submit(text: string) {
  startTransition(async () => {
    addOptimistic(text);    // visible immediately
    await addTodo(text);    // server action; on failure the optimistic row vanishes
  });
}
```

The setter only works inside a transition (`startTransition` or a form action) - called outside one it does nothing, which is the top support question about this hook. It fits toggle-shaped updates cleanly; for changes needing server-generated data (ids, timestamps) or multi-item reconciliation, the query-cache pattern with explicit rollback (Q-056) remains the sturdier tool.

### Q-096 - What replaced the onSubmit-plus-isLoading pattern in React 19 forms?

`useActionState`: pair the form with an action and receive the result state plus a pending flag; React handles submission wiring and progressive enhancement (server-action forms post without JavaScript).

```tsx
const [result, submitAction, isPending] = useActionState(
  async (_prev: SaveResult | null, formData: FormData) => saveProject(formData),
  null,
);

<form action={submitAction}>
  <button disabled={isPending} aria-busy={isPending}>{isPending ? 'Saving...' : 'Save'}</button>
  {result && !result.ok && <p role="alert">{result.message}</p>}
</form>
```

What hand-rolling gives up: automatic pending state, typed actions callable from server components, and the no-JS fallback. The double-submit guard from Q-061 becomes unnecessary (`isPending` covers the window), but the field-error mapping from Q-062 survives unchanged - the action's result shape is where it lives now.

### Q-097 - What is the right effect pattern for wrapping non-React libraries (maps, charts, editors)?

Three effects, three jobs: one init effect (mount the library once, empty deps, destroy in cleanup), one sync effect per data input (call the library's update API when the prop changes), one event wiring effect (subscribe, unsubscribe in cleanup). Never re-init on data change and never mutate the library's DOM from React render.

```tsx
useEffect(() => {
  const map = new MapView({ container: containerRef.current!, style });   // once
  mapRef.current = map;
  return () => map.remove();
}, []);

useEffect(() => { mapRef.current?.setMarkers(markers); }, [markers]);   // data sync
```

The `!` here is the sanctioned exception to Q-040's rule: the init effect's contract guarantees the container exists at that moment, and it reads as one auditable assertion. The failure modes this pattern prevents: duplicate maps after StrictMode remount (cleanup must remove), markers applied before init (optional chaining plus ordering), and listeners surviving unmount (Q-006).

### Q-098 - How do I stop a context provider from re-rendering its static children?

Pass children as a prop through the provider and keep the provider's own state minimal. Children come from *above* the provider, so their elements are created before the provider renders; a stable `value` plus unchanged `children` means React skips re-rendering that subtree.

```tsx
function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');
  const value = useMemo(() => ({ theme, setTheme }), [theme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

// <ThemeProvider><HeavyPage /></ThemeProvider>: the theme flip re-renders consumers only.
```

This composes with Q-044's split-context pattern and is the cheapest fix for the "one context wakes the whole page" profiler flame. It does not help consumers *inside* the passed children - those re-render on context change by design; that is what the subscription is for.

### Q-099 - Render props, HOCs, hooks - which pattern should new code use?

Hooks for stateful reuse (Q-011's rules), plain components and composition for UI reuse. Render props survive in exactly one niche: exposing rendering control of an internal state machine (virtualizers' slot APIs, headless component libraries). HOCs are legacy - wrap instead.

```tsx
// Modern headless pattern: state machine plus render control in one.
const { getRootProps, getItemProps, activeIndex } = useCombobox({ items });

<div {...getRootProps()}>
  {items.map((item, i) => (
    <option key={item.id} {...getItemProps({ item, index: i })} aria-selected={i === activeIndex} />
  ))}
</div>
```

The historical problem each pattern solved: HOCs fought over prop namespaces and hid where props came from; render props nested into arrow-pyramids; hooks replaced both for logic but cannot share render decisions. When a library hands you a headless hook plus spread-props, take it - render-prop inheritance without the nesting.

### Q-100 - Analytics and logging: effect or event handler?

User-intent events (clicks, submissions, route intentions) log in the handler, where the intent exists. Effects are for observations without an event: view impressions, time-on-page, scroll depth - and they must be cleanup-safe so StrictMode's double-run (Q-005) does not double-count in dev or duplicate on remount.

```tsx
useEffect(() => {
  const started = Date.now();
  analytics.view(route);                                          // once per mount
  return () => analytics.duration(route, Date.now() - started);   // cleanup pairs the event
}, [route]);
```

Never log during render - render is not a user action, and it repeats on every cache miss and re-render. The dedupe questions to answer before shipping: what counts the event, and what happens on back-forward-cache restore? Both determine whether the dashboard shows two views per navigation.

### Q-101 - What does startTransition actually change?

It marks updates as non-urgent: React keeps the current, interactive UI responsive and renders the transition update behind it, interrupting if new input arrives. Wrap the state updates that follow expensive renders or fetch-triggered swaps - not the input handler itself, which must stay synchronous.

```tsx
const [isPending, startTransition] = useTransition();

function onQueryChange(raw: string) {
  setQuery(raw);                            // urgent: the input reflects typing now
  startTransition(() => {
    setResults(filter(hugeList, raw));      // non-urgent: heavy list update
  });
}
```

`isPending` drives the dimmed or spinner state while the transition renders (Q-053's staleness rule). Async transitions are also what `useOptimistic` (Q-095) and server-action forms run inside. The failure mode is wrapping everything: urgent updates deferred feel laggy - transitions are for updates the user can wait a frame on, and the profiler (Q-067) says which those are.

## 12. Next.js, continued (Q-102..Q-107)

The remaining App Router surface: route handler caching, middleware scope, the revalidation machinery behind invisible updates, parallel and intercepted routes, upgrades, and self-hosting drift.

### Q-102 - Why does my route handler cache (or not cache), and how do I control it?

In Next 15, `GET` route handlers are uncached by default; caching is opt-in per handler. Handlers that read the request - cookies, headers, searchParams - are dynamic regardless of any flag, because request reads force per-request evaluation (Q-022's rule, applied to handlers).

```ts
// app/api/health/route.ts - static, revalidated hourly:
export const revalidate = 3600;
export async function GET() {
  return Response.json({ ok: true });
}
```

The review checklist: mutation handlers (POST, PUT, DELETE) are always dynamic and should stay that way; a handler marked static must not read the request; and everything between "static" and "per-request" belongs to `revalidate` values or cache tags (Q-104) rather than hand-rolled `Cache-Control` headers the framework may override. Confirm against the build output's route table, which states each handler's mode.

### Q-103 - What can middleware.ts do, and what should never run there?

Middleware runs before routing on every matched request: auth redirects, locale negotiation, header rewrites, experiment bucketing. It executes on the edge runtime with a narrow API - no Node built-ins, no database calls, no heavy computation - and every millisecond is charged to every matched request.

```ts
export function middleware(req: NextRequest) {
  const session = req.cookies.get('session')?.value;
  if (!session && req.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/login', req.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ['/dashboard/:path*'] };
```

Scope with `matcher` - a matcher-less middleware pays for every asset request. Middleware is a gatekeeper, not an authorizer: it checks cookie presence, while the page or server action validates the session itself (Q-021's authorization rule). Keep it side-effect-free; logging in middleware silently multiplies with platform retries.

### Q-104 - I mutated the data and the page still shows the old content - how does revalidation work?

The App Router caches read paths by route and tag; a mutation must invalidate exactly those. `revalidatePath('/projects')` refreshes one route's cache; `revalidateTag('projects')` refreshes every cache entry tagged `projects` across all routes - tags are the cross-cutting tool.

```tsx
'use server';
export async function renameProject(id: string, name: string) {
  await authorize('project:rename', id);
  await db.projects.rename(id, name);
  revalidateTag('projects');          // every read tagged 'projects' refetches
  revalidatePath(`/projects/${id}`);  // plus this specific route
}
```

The three stale-content causes in order of frequency: the mutation ran but nothing revalidated (both the data cache and the client router cache hold the old read), the tag spelling differs between the fetch and the `revalidateTag` call, and `revalidate` timers longer than the data's real freshness requirement. List the read's cache markers from the build output and check the action covers them; if the client also fetches through a query library, its cache needs its own invalidation (Q-051).

### Q-105 - What are parallel and intercepted routes for, and what is the modal trick?

Parallel routes (`@slot` folders) render named sections of one layout independently, each with its own loading and error state. Intercepted routes (`(.)` and `(..)` prefixes) show alternate UI for a route when navigated in-app versus loaded directly - the canonical case is a detail view as a modal over the list, but as a full page on refresh or shared link.

```txt
app/
  @modal/default.tsx               // slot with an empty default
  @modal/(.)photos/[id]/page.tsx   // intercepted: modal when navigated in-app
  photos/[id]/page.tsx             // real page: direct load, refresh, share
```

The payoff is a shareable URL with an overlay-fast in-app experience - no hand-rolled history surgery. The cost is convention load: misnamed slots fall back to defaults quietly, so review must verify both entry paths, click-through and direct URL; the intercepted variant is the one that silently misses.

### Q-106 - How do I upgrade Next.js or React without a week of surprises?

Read the upgrade guide's breaking-changes list first, run the official codemod, then upgrade one major at a time. The recurring App Router tripwires: `params` and `searchParams` became Promises (Next 15), React 19's ref-as-prop and effect cleanup semantics, and changed fetch and route-handler cache defaults (Q-102).

```bash
npx @next/codemod upgrade latest     # mechanical changes first
npm run build && npx next typegen    # the two gates before any manual work
```

Never mix a framework upgrade with feature work in one branch - the diff becomes unreviewable and the regression search space doubles. After the codemod, search for the flagged APIs (`params.`, `searchParams.`, fetch cache options) and let the type errors be the work list. Canary versions belong to the framework team's feedback loop, not the week a release is due.

### Q-107 - Self-hosting or static export: what breaks when I leave the platform defaults?

`output: 'standalone'` produces a minimal Node server bundle for containers; `output: 'export'` produces a static site with hard limits - no server actions, no ISR, no route handlers beyond prerendered GET, no image optimizer service. Image optimization and caching headers then need your proxy's configuration.

```js
// next.config.js
module.exports = {
  output: 'standalone',                      // container-friendly server bundle
  assetPrefix: 'https://cdn.example.com',    // assets from the CDN; HTML from the app
};
```

The self-hosting checklist that prevents the incident ticket: set `assetPrefix` when assets come from a CDN (a mismatch is one cause of the blank screen in Q-116), replicate the caching headers (immutable hashed assets, short-lived HTML), and provide an image loader if `next/image` relied on the platform's optimizer. Verify with `next build && next start` on the target runtime before the deploy pipeline does (Q-024's parity rule).
## 13. Operations and troubleshooting (Q-108..Q-119)

The incident playbook: production symptoms with their fastest diagnosis paths, plus the standing setups - size gates, error tracking, storage versioning - that prevent the recurring ones. Mechanisms live in the earlier answers; each entry here is the field procedure.

### Q-108 - Hydration mismatch reached production - what is the triage procedure?

Reproduce with the same first paint as the report: hard reload with cache disabled, same route, then bisect. The candidate list is Q-017's cause list, plus the two production-only causes: browser extensions injecting DOM before hydration, and third-party scripts (chat widgets, A/B tools) mutating the tree pre-hydration.

```txt
1. Open the page with extensions off (fresh profile): mismatch gone -> extension class; document it.
2. Disable third-party tags one by one: mismatch gone -> that vendor's script; load it after hydration (Q-119).
3. Still failing: route the diff React prints to the component, grep for the cause list from Q-017.
4. Only then: suppressHydrationWarning on the single volatile node, with a comment naming the value.
```

The recurring vendor fix is timing, not markup: inject chat and A/B scripts after hydration (dynamic import in an effect) or confine them to a wrapper they own. Do not ship a wide `suppressHydrationWarning` - it hides the next real mismatch on that subtree, and the next report costs another triage cycle.

### Q-109 - "Maximum update depth exceeded" in production - fastest path to the loop?

Read the component stack in the console entry: React names the component whose update kept scheduling. Then classify the loop into one of three shapes - each has a one-line fix - instead of staring at the whole tree.

```txt
Shape 1: effect writes its own dependency (setX where x is in deps) -> derive during render (Q-004, Q-046).
Shape 2: parent passes a fresh callback; child effect calls it, updating the parent -> stabilize the
         callback (useCallback) or drop the sync effect.
Shape 3: context value rebuilt per render -> consumer effects that write context loop; memoize the
         value and split the context (Q-044).
```

If the stack is unhelpful, binary-search the tree: comment out subtrees until the loop stops - the culprit is the last removed branch. StrictMode amplifies loops in dev but does not create them; a loop that fires only under prod timing usually still exists, just under the frame budget. Fix the shape, not the symptom: raising the update-depth limit is not a fix.

### Q-110 - After a deploy, some users see stale data or a broken app - what is happening?

Two distinct failures: an old HTML shell referencing chunks that no longer exist (lazy navigation after a deploy 404s a chunk), and cached reads disagreeing with the new contract. The standing fixes: chunk-load recovery with one guarded reload, immutable hashed assets with short-lived HTML caching, and cache keys that version with the contract.

```tsx
const reloaded = useRef(false);
useEffect(() => {
  const onError = (e: ErrorEvent) => {
    if (/Loading chunk \d+ failed|dynamically imported module/.test(e.message) && !reloaded.current) {
      reloaded.current = true;
      window.location.reload();
    }
  };
  window.addEventListener('error', onError, true);   // capture: catches resource load errors
  return () => window.removeEventListener('error', onError, true);
}, []);
```

For SPAs, compare a build id on boot: if the running bundle is older than the deployed one, queue a reload at the next navigation boundary rather than mid-interaction - finish the in-flight mutation first. Service workers need their own plan (`skipWaiting` plus `clientsClaim`, or users stay on the old shell until the worker's update cycle). The prevention half is Q-114's gate; the user-facing half is "never strand a session".

### Q-111 - Flash of unstyled content (FOUC) - what causes each flavor?

Flavor one: CSS arrives late - stylesheets loaded with media tricks, async loaders, or CSS-in-JS missing its SSR extraction, so first paint is unstyled. Flavor two: fonts swap late (`font-display: swap` on a slow font) - text reflows rather than going unstyled. Flavor three: a theme or class applies after hydration (dark-mode flash).

```tsx
// Theme flash: set the class before paint, from an inline blocking script.
<script
  dangerouslySetInnerHTML={{ __html:
    "try{var t=localStorage.getItem('theme');document.documentElement.classList.add(t||'light')}catch(e){}" }}
/>
```

Diagnose by flavor: if DevTools shows the stylesheet arriving after paint, fix loading (render-blocking CSS in the head, no `@import` chains); if content is styled then reflows, it is fonts - `font-display: optional` or preload with metrics-matched fallbacks; if a class flickers, inline the pre-paint script above. CSS-in-JS failures show as *all* styles missing on SSR pages - the extraction step is missing from the build, a regression the size gate (Q-114) also catches.

### Q-112 - The heap grows across navigation - how do I prove and locate the leak?

Chrome DevTools Memory panel, three snapshots: baseline after load, after repeating the suspect flow ten times (navigate, open, close), and a third after a forced GC. Growth that survives GC is the leak; the "Detached" filter lists nodes retained after unmount.

```txt
1. Record the allocation timeline while repeating the flow: allocations that never drop are candidates.
2. Snapshot -> filter "Detached" -> expand retainers: the retaining path names the listener/interval/cache.
3. Fix at the retaining site (cleanup per Q-006), then repeat the three-snapshot cycle to confirm flat.
```

The usual retainers: a module-level cache without eviction, a listener registered outside a cleanup-bearing effect, an imperative store subscription, and timers captured in closures. Assert the fix with a heap assertion where the harness supports one; otherwise leave the three-snapshot numbers in the PR - "flat after 10 iterations" is the acceptance criterion.

### Q-113 - Route transitions feel stuck or janky - what is actually happening?

Three mechanisms: the old page stays visible while the next route suspends (missing `loading.tsx` or Suspense at the segment - it reads as frozen, Q-023), a transition wrapper holding the old DOM too long (exit animations without the unmount contract of Q-015), and long tasks on the click-to-render path (Q-066) delaying both paint and hydration.

```txt
Profile one transition in the Performance panel, then match the symptom:
- frozen old page over 300 ms with no skeleton: add segment loading/Suspense (Q-023).
- old page plus a fade during which nothing is interactive: bound the exit animation (Q-015).
- input-delay spike at click time: move pre-navigation work off the critical path (Q-057, Q-066).
```

Also verify links are actually prefetching: hover a link and check the Network panel for the route chunk - a route that fetches its chunk only on click is a dead prefetch. "Back is slow while forward is fast" points at scroll restoration or un-keyed subtrees rebuilding - key route content by pathname so back restores instead of remounting (Q-090).

### Q-114 - Bundle size regressed 30% overnight - how do I catch this class before users do?

A size gate in CI: per-route first-load budgets, diffed against the base branch, failing above threshold. Without the gate, the regression ships and the first signal is a field metric weeks later (Q-074). The gate turns "the bundle grew" from a quarterly surprise into a flagged diff.

```yaml
# size-gate config: the shape matters more than the tool.
routes:
  home: 180        # KB, First Load JS
  projects: 220
  admin: 260
fail-on: "+10%"    # relative to the base branch
```

On a flagged diff, attribute before arguing: the analyzer's per-module diff (Q-070) names the import chain - usually a new dependency pulled in by a barrel file, a utility importing a heavy peer, or a server-only module landing client-side. The gate also guards the extraction regressions from Q-111: a build that stops extracting styles grows the CSS chunk visibly.

### Q-115 - Setting up error tracking: what must be configured beyond installing the SDK?

Six decisions make the tool useful: one SDK init per runtime (client, server, edge), release tagging tied to the deploy commit, source maps uploaded at build and kept private, user and session context attached, expected-error filtering, and sampling for high-volume non-critical events. Skipping any one produces the classic failure: thousands of minified, unreproducible errors nobody can assign.

```ts
Tracker.init({
  dsn: process.env.NEXT_PUBLIC_TRACKER_DSN,
  release: process.env.NEXT_PUBLIC_COMMIT_SHA,
  sampleRate: 1.0,
  tracesSampleRate: 0.2,
  beforeSend: (e) => (isExpected(e) ? null : e),   // surfaced errors are tracked (Q-058); handled ones are not
});
```

Tag errors with route and component region so triage groups by page, and wire boundary-caught render errors into the tracker explicitly (`onCaughtError` or `componentDidCatch` - React does not report boundary catches automatically in every setup, Q-087). Review the inbox against the alert rules weekly; an untriaged pile is worse than no tracker, because it normalizes ignoring errors.

### Q-116 - White screen on production, fine locally - triage order?

A blank page means the root render died or never ran. Triage from the console outward: boot-time script failure, failed chunk load, CSP or header blocking, then a missing mount target. Each has a distinct console and network fingerprint.

```txt
1. Console: SyntaxError or module error at boot -> script not loaded: check CSP headers, MIME type, base path.
2. Network: chunk 404s -> deploy race (Q-110) or wrong assetPrefix (Q-107); check the HTML's script srcs.
3. Console: error thrown during first render -> no boundary above the root: add one plus tracking (Q-115).
4. Silent, empty DOM -> mount target missing or hydration root mismatch: check the root element id and entry.
```

The standing mitigations: a root-level error boundary with a recovery link, boot-error reporting (the tracker's init runs before render, Q-115), and a smoke e2e that loads each route with JavaScript from the production build - the class "blank on prod, fine in dev" is exactly what dev-mode masking (Q-117) hides.

### Q-117 - It works in development but breaks in production - what are the recurring causes?

The recurring five: env vars missing or mis-prefixed at build (Q-028), minification exposing fragile code (name-based lookups, `Function.prototype.name` contracts), `NODE_ENV`-branched logic drifting between environments, cookie and header differences (`secure`, `sameSite`, proxy schemes), and dev-only timing (Q-005's double-run changes races).

```txt
Build parity first: run the production build locally (next build && next start) - half this class dies there.
Then: diff env between environments; find process.env.NODE_ENV branches; check cookie flags against your scheme.
Minification cases: anything matching on function.name or module identity strings needs explicit stable keys.
```

Dev-mode timing deserves its own note: double-run effects, slower renders, and verbose caching make dev a bad replica of prod, so some prod races cannot reproduce locally - the production build on prod-like infrastructure is the only honest copy (Q-024's byte-for-byte rule extended to runtime).

### Q-118 - Data from localStorage is stale or crashes the app after a schema change - how do I store client-side state safely?

Storage entries outlive deploys; anything read from localStorage must be schema-versioned and defensively parsed. The crash flavor: code assumes yesterday's shape (`JSON.parse` succeeds, `.settings.theme` is undefined, render throws). The staleness flavor: defaults changed, but old users keep old values forever.

```ts
const KEY = 'collestro.prefs.v2';   // bump the version on every shape change
function loadPrefs(): Prefs {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = PrefsSchema.safeParse(JSON.parse(raw));   // same boundary discipline as Q-034
    return parsed.success ? parsed.data : DEFAULT_PREFS;
  } catch { return DEFAULT_PREFS; }                          // private mode, quota, corruption
}
```

Rules: version in the key (old versions migrate or die with the key), parse through a schema never a cast, wrap every access (private browsing throws on write), and keep secrets out entirely - localStorage is readable by any script on the origin. In SSR frameworks, storage reads belong behind effects or lazy client init, never first render (Q-017's cause list).

### Q-119 - A third-party script (tag manager, chat widget) broke the page - how do I contain it?

Treat third-party tags as untrusted code with production permissions. Containment layers: load after hydration and ideally after first interaction (not in `<head>`), isolate fragile vendors in workers or iframes where the vendor supports it, and gate each tag behind a feature flag so a broken vendor can be switched off without a deploy.

```tsx
useEffect(() => {
  if (!chatEnabled) return;
  const id = requestIdleCallback(() => {
    import('./chat-vendor').then((m) => m.mountChat(document.body));   // after hydration, when idle
  });
  return () => cancelIdleCallback(id);
}, [chatEnabled]);
```

The recurring incidents: a vendor overriding `Array.prototype` or `window.fetch`, a consent-gating snippet blocking first paint (the FOUC class, Q-111), and DOM injections that cause hydration mismatches (Q-108's extension cause). The review gate: any script tag added to the head needs a written justification - "the vendor said so" is not one.

## 14. Symptom index

What you see - console output, screen behavior, build output - mapped to the question that fixes it. First plausible row wins; entries list the primary question first.

| Symptom | Go to |
| --- | --- |
| "Maximum update depth exceeded" | Q-004, Q-109 |
| Checkbox or row state follows position after filtering | Q-007 |
| Re-renders on every keystroke in a sibling | Q-002, Q-041, Q-098 |
| Handler fires after navigating away; heap grows per route | Q-006, Q-112 |
| Effects run twice in development | Q-005 |
| Exit animation leaves the element stuck or delayed | Q-015 |
| Handler error bypasses the error boundary | Q-016 |
| Modal content escapes layout but focus escapes the dialog | Q-010, Q-075 |
| memo child re-renders despite "equal" props | Q-003, Q-072 |
| Mutated object prop does not re-render the child | Q-012 |
| Debounced search creates a cache entry per keystroke | Q-009, Q-051 |
| Analytics events double after remount or navigation | Q-006, Q-100 |
| Hydration mismatch warning or diff | Q-017, Q-108 |
| Whole page shipped to the client after moving 'use client' | Q-018, Q-025 |
| Serialization error passing props from server to client | Q-019 |
| Same data fetched twice in one request | Q-020 |
| Webhook or external caller needs an endpoint | Q-021 |
| Expected-static route renders dynamically | Q-022, Q-102 |
| One skeleton for everything; old page frozen | Q-023, Q-113 |
| Build differs between local and CI | Q-024, Q-117 |
| Server-rendered child converted to client by an import | Q-025 |
| Wrong or doubled page title and description | Q-026 |
| Layout shift under images | Q-027 |
| Secret or unexpected value in the client bundle | Q-028 |
| `process.env.X` undefined in the browser | Q-028 |
| `<Alert>saved</Alert>` fails to compile | Q-029 |
| Event handler types or e.target surprises | Q-030 |
| Impossible boolean combinations compile | Q-031 |
| Literal type lost from a config object | Q-032 |
| ref.current null complaints; `!` sprinkled | Q-033 |
| API payload shape trusted by assertion | Q-034, Q-118 |
| useState infers null or never[] | Q-035 |
| Generic table loses row typing | Q-036 |
| Enum versus union debate in review | Q-037 |
| Suspicious `as` cast in a diff | Q-038, Q-034 |
| Server/client type drift on action results | Q-039 |
| "Object is possibly null" flood | Q-040 |
| State too high; page-wide re-renders | Q-041 |
| Form draft diverges from the saved entity | Q-042, Q-049 |
| Two setState calls must stay consistent | Q-043 |
| Context wakes unrelated consumers | Q-044, Q-098 |
| Stale read right after setState | Q-045 |
| Derived copy drifting from its source | Q-046 |
| Filters, page, or tab lost on reload or back | Q-047 |
| Distant components need one store slice | Q-048 |
| Screen shows old data after refetch | Q-049, Q-051 |
| Cache misses or wrong data after a filter change | Q-051 |
| Older response overwrites the newer one | Q-052 |
| Errors collapse into an empty screen | Q-053 |
| Polling never stops; API bills climb | Q-054 |
| Infinite scroll duplicates or jumps rows | Q-055 |
| Optimistic update overwritten or never rolled back | Q-056 |
| Navigation waits on data it could have prefetched | Q-057 |
| 401/403 retried in a loop | Q-058 |
| "Invalid" reported while the user is still typing | Q-059 |
| Server accepts what the client rejected (or vice versa) | Q-060 |
| Submit fires twice | Q-061 |
| Server validation shows as a generic toast | Q-062 |
| Whole form re-renders per keystroke | Q-063 |
| Wizard loses data on refresh or back | Q-064 |
| Same file cannot be re-selected after an error | Q-065 |
| Long tasks flagged in the profile | Q-066 |
| INP failing in field data | Q-067 |
| Big list slow to mount or scroll | Q-068 |
| UI freezes during parse or compute | Q-069 |
| Bundle grew after a "small" dependency | Q-070, Q-114 |
| LCP delayed by a lazy-loaded hero | Q-071 |
| useMemo or useCallback with no measurable benefit | Q-072 |
| Scroll or resize handlers jank | Q-073 |
| Field metric regressed, noticed weeks later | Q-074, Q-114 |
| Focus stuck outside the modal or lost after navigation | Q-075 |
| Custom dropdown unreachable by keyboard | Q-076 |
| Errors never announced; placeholder used as label | Q-077 |
| Toasts silent to screen readers | Q-078 |
| Meaning conveyed by color only; invisible focus | Q-079 |
| Screen-reader pass confusing about location or state | Q-080 |
| Animations run for reduced-motion users | Q-081 |
| Suite slow, e2e-heavy, randomly red | Q-082, Q-086 |
| Test breaks on refactor, not on bug | Q-083 |
| Mocks bypass the real data path | Q-084 |
| Loading state never asserted | Q-085 |
| Error boundary fallback untested | Q-087 |
| Bug escaped to production | Q-088 |
| Online or media-query state hardcoded | Q-089 |
| State persists across entity switch | Q-090 |
| Portal menu closes on its own clicks | Q-091 |
| Parent reaching into child internals | Q-092 |
| Suspense falls back forever; new promise per render | Q-093 |
| Lazy chunk loads at page load | Q-094 |
| Optimistic row stuck or missing | Q-095 |
| Hand-rolled pending and error state on forms | Q-096 |
| Duplicate maps or charts after remount | Q-097 |
| Typing feels laggy during big list updates | Q-101 |
| Route handler cached unexpectedly | Q-102 |
| Middleware runs on asset requests; auth relies on it | Q-103 |
| Update invisible after a mutation | Q-104 |
| Intercepted modal missing on refresh or share | Q-105 |
| Upgrade breaks params or fetch defaults | Q-106 |
| Blank screen behind a CDN assetPrefix | Q-107, Q-116 |
| Mismatch only with extensions or third-party tags | Q-108, Q-119 |
| Loop fires only under production timing | Q-109 |
| Chunk 404 or stale app after deploy | Q-110, Q-094 |
| Unstyled first paint or theme flash | Q-111 |
| Detached nodes in the heap snapshot | Q-112 |
| Back button slow; transitions feel frozen | Q-113 |
| No size gate on the diff | Q-114 |
| Unassignable pile of minified errors | Q-115 |
| Blank screen on production only | Q-116 |
| Prod-only failure, dev fine | Q-117, Q-024 |
| localStorage crash or stale prefs after a deploy | Q-118 |
| Page breaks when the tag manager loads | Q-119 |
| Hooks lint error on a helper named without use | Q-011 |
| Modal renders inside an overflow-hidden sidebar | Q-010 |
| Server action or route handler choice in review | Q-021 |
| loading.tsx versus Suspense placement | Q-023 |
| forwardRef boilerplate in a React 19 diff | Q-008, Q-092 |
| Debounce soup in event handlers | Q-009 |
| State fails to reset when a dialog closes | Q-090, Q-075 |
| Children prop type rejects fragments or numbers | Q-029 |
| Strict migration blocked by untyped payloads | Q-034 |
| Reducer grows repetitive switch arms | Q-043 |
| Selector returns a new object on every call | Q-048 |
| Query key spelling drifts between call sites | Q-051 |
| Polling interval added "temporarily" | Q-054 |
| Schema copy edited on one side only | Q-060 |
| Large upload with no progress feedback | Q-065 |
| Worker messaging scattered across callbacks | Q-069 |
| Barrel file import drags a heavy dependency in | Q-070 |
| Focus outline removed "for aesthetics" | Q-079 |
| Timer-based waits appear in a new e2e diff | Q-086 |
| Provider tree nests five levels deep | Q-044, Q-098 |
| Transition never settles; spinner forever | Q-093, Q-104 |
| Analytics view event missing on back-forward restore | Q-100 |
| Default cache assumptions changed after an upgrade | Q-102, Q-106 |
| Static export build fails on a server action | Q-107 |
| Hydration diff points at a vendor chat widget | Q-108, Q-119 |
| index.html cached for days at the CDN | Q-110, Q-107 |
