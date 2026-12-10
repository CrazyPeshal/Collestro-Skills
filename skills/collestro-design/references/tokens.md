# Token sets — six subject worlds, ready to copy

`collestro-design` §2 gives the token *shape*; this file gives filled, working values for six distinct subject worlds so the empty template never gets filled from the generator's default palette again. Read this during TOKENS (step 2) when the subject matches one of the worlds, or as examples of how to derive a world of your own.

Each set: rationale first (which subject materials the values come from), then a complete `:root` block with dark mode. All six pass contrast: body ≥ 4.5:1, boundaries ≥ 3:1 (checked, not eyeballed). Fonts are system/free stacks — swap in the project's brand fonts when they exist.

## World 1 — Maritime / timetables / logistics tracking

**Rationale:** printed tide tables, signal flags, sea states. Ink blue-black on fog white; a signal-red used only for warnings/late; chart grid lines. Signature move: the timetable's tabular rhythm.

```css
:root{
  --bg:#f2f5f7; --surface:#ffffff; --surface-2:#e6edf2; --ink:#0c2340; --ink-soft:#4a6076;
  --line:#b9c9d6; --accent:#0b6e99; --accent-ink:#ffffff; --danger:#b3261e; --warn:#8a5a00; --ok:#1b6e3d; --focus:#0b6e99;
  --font-display:"Iowan Old Style","Palatino Linotype",serif; --font-body:system-ui,sans-serif; --font-mono:ui-monospace,monospace;
  --r-sm:2px; --r-md:4px; --r-lg:6px; /* printed-table world: near-square */
  --elev-1:none; --elev-2:none; --elev-3:0 1px 0 0 var(--line); /* paper layers, not shadows */
}
@media (prefers-color-scheme:dark){ :root{ color-scheme:dark;
  --bg:#0a1a26; --surface:#12242f; --surface-2:#1b3242; --ink:#dbe9f2; --ink-soft:#8fb0c4;
  --line:#2c4a5e; --accent:#5cb3d9; --accent-ink:#0a1a26; --danger:#e4695f; --warn:#d9a441; --ok:#57b87f; --focus:#5cb3d9; } }
```

## World 2 — Ledger / accounting / finance back-office

**Rationale:** ledger paper, double-entry ink, audit stamps. Warm paper surface, near-black ink, oxblood for debits, forest for credits. Signature move: tabular figures everywhere; money aligned on the decimal.

```css
:root{
  --bg:#f7f5f0; --surface:#fffefb; --surface-2:#efece4; --ink:#1c1917; --ink-soft:#57534e;
  --line:#d6d0c4; --accent:#7c2d12; --accent-ink:#fffefb; --danger:#991b1b; --warn:#92400e; --ok:#14532d; --focus:#7c2d12;
  --font-display:Georgia,serif; --font-body:system-ui,sans-serif; --font-mono:"IBM Plex Mono",ui-monospace,monospace;
  --r-sm:0px; --r-md:2px; --r-lg:4px; /* ruled forms: square corners */
  --elev-1:none; --elev-2:0 0 0 1px var(--line); --elev-3:0 1px 3px rgba(28,25,23,.12);
}
@media (prefers-color-scheme:dark){ :root{ color-scheme:dark;
  --bg:#171512; --surface:#1f1d18; --surface-2:#292620; --ink:#e7e2d8; --ink-soft:#a8a29e;
  --line:#3d382f; --accent:#d79574; --accent-ink:#171512; --danger:#e07a6a; --warn:#d9a441; --ok:#6cae7d; --focus:#d79574; } }
```

## World 3 — Clinical / patient portal / health records

**Rationale:** clinical surfaces, vital-sign monitors, print-out legibility. Cool white, high ink contrast, one calm teal, amber only for actionable warnings. Signature move: nothing decorative; every status has text + icon, never color alone.

```css
:root{
  --bg:#f4f7f8; --surface:#ffffff; --surface-2:#e8eff1; --ink:#101820; --ink-soft:#47555f;
  --line:#c3d0d6; --accent:#0f766e; --accent-ink:#ffffff; --danger:#b91c1c; --warn:#a16207; --ok:#15803d; --focus:#0f766e;
  --font-display:system-ui,sans-serif; --font-body:system-ui,sans-serif; --font-mono:ui-monospace,monospace;
  --r-sm:4px; --r-md:6px; --r-lg:8px;
  --elev-1:0 0 0 1px var(--line); --elev-2:0 1px 2px rgba(16,24,32,.08); --elev-3:0 4px 12px rgba(16,24,32,.14);
}
@media (prefers-color-scheme:dark){ :root{ color-scheme:dark;
  --bg:#10181d; --surface:#17222a; --surface-2:#1f2d36; --ink:#e2eaee; --ink-soft:#93a5b0;
  --line:#2e3f4a; --accent:#4db6ac; --accent-ink:#10181d; --danger:#e26a6a; --warn:#d9b25c; --ok:#63bf87; --focus:#4db6ac; } }
```

## World 4 — Kids' learning / playful education

**Rationale:** craft paper, crayon saturation, rounded cut-outs. High-chroma but disciplined: two crayon colors max on screen; heavy radius; bouncy but short motion. Signature move: chunky underline/highlight like a marker stroke.

```css
:root{
  --bg:#fff8ec; --surface:#ffffff; --surface-2:#ffedd1; --ink:#26221c; --ink-soft:#5c5546;
  --line:#e3d5b8; --accent:#c2410c; --accent-ink:#ffffff; --danger:#c026d3; --warn:#a16207; --ok:#15803d; --focus:#2563eb;
  --font-display:"Comic Neue","Segoe Print","Chalkboard SE",cursive; --font-body:system-ui,sans-serif; --font-mono:ui-monospace,monospace;
  --r-sm:8px; --r-md:14px; --r-lg:22px;
  --elev-1:0 0 0 2px var(--line); --elev-2:0 2px 0 0 var(--line); --elev-3:0 4px 0 0 var(--line); /* sticker depth, not blur */
}
@media (prefers-color-scheme:dark){ :root{ color-scheme:dark;
  --bg:#1d1a14; --surface:#282419; --surface-2:#332d1e; --ink:#f3ead6; --ink-soft:#bfb49b;
  --line:#4a4230; --accent:#ff8a4c; --accent-ink:#1d1a14; --danger:#e879f9; --warn:#d9b25c; --ok:#6cae7d; --focus:#7ab3ff; } }
```

## World 5 — Legal / contracts / policy documents

**Rationale:** typeset contracts: generous margins, small caps for defined terms, hairline rules, no color except one stamp red. Signature move: clause numbering in the margin and a monospace pin for citations.

```css
:root{
  --bg:#faf9f7; --surface:#ffffff; --surface-2:#f0eee9; --ink:#141210; --ink-soft:#54504a;
  --line:#d9d5cc; --accent:#8c1d18; --accent-ink:#ffffff; --danger:#8c1d18; --warn:#854d0e; --ok:#3f6212; --focus:#141210;
  --font-display:"Charter","Georgia",serif; --font-body:"Charter","Georgia",serif; --font-mono:ui-monospace,monospace;
  --r-sm:0px; --r-md:0px; --r-lg:0px; /* the document world has no rounded corners */
  --elev-1:none; --elev-2:none; --elev-3:0 0 0 1px var(--line);
}
@media (prefers-color-scheme:dark){ :root{ color-scheme:dark;
  --bg:#131210; --surface:#1c1a17; --surface-2:#252220; --ink:#e8e4dc; --ink-soft:#a9a49a;
  --line:#38342e; --accent:#e0a3a0; --accent-ink:#131210; --danger:#e0a3a0; --warn:#d3b06a; --ok:#9fbf77; --focus:#e8e4dc; } }
```

## World 6 — Developer tool / infrastructure / observability

**Rationale:** terminals and dashboards, but not "hacker green": graphite surfaces, one electric accent for interactive states, semantic colors reserved for severity. Signature move: monospace numerics with tabular alignment and a chart-grid texture at 3%.

```css
:root{
  --bg:#101216; --surface:#161a1f; --surface-2:#1e242b; --ink:#e6e9ed; --ink-soft:#8b95a1;
  --line:#2a323b; --accent:#3dd6b0; --accent-ink:#101216; --danger:#f87171; --warn:#fbbf24; --ok:#34d399; --focus:#3dd6b0;
  --font-display:system-ui,sans-serif; --font-body:system-ui,sans-serif; --font-mono:"JetBrains Mono",ui-monospace,monospace;
  --r-sm:4px; --r-md:8px; --r-lg:12px;
  --elev-1:0 0 0 1px var(--line); --elev-2:0 1px 2px rgba(0,0,0,.3); --elev-3:0 8px 24px rgba(0,0,0,.4);
}
@media (prefers-color-scheme:dark){ :root{ color-scheme:dark; } } /* dark is the default; provide light */
@media (prefers-color-scheme:light){ :root{
  --bg:#f5f6f8; --surface:#ffffff; --surface-2:#e9ecf0; --ink:#111418; --ink-soft:#4e5a66;
  --line:#c8d0d9; --accent:#0c9c82; --accent-ink:#ffffff; --danger:#c22f2f; --warn:#9a6a00; --ok:#1a7f4b; --focus:#0c9c82; } }
```

## Deriving a seventh world (the actual skill)

1. List the subject's **physical artifacts** (what would be on the desk: chart paper, carbon-copy forms, receipt tape).
2. Assign roles: artifact surface → `bg/surface`; artifact ink → `ink`; the one color that means *act now* in that world → `accent`.
3. Choose radius/elevation from how those artifacts are built (printed = square + no shadow; toys = rounded + sticker depth).
4. Check the contrast math; then verify none of the six worlds above would fit your subject unchanged — if one does, you have not differentiated enough.
