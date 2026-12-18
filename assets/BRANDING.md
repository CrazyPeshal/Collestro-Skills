# Collestro-Skills brand guide

The brand is a dark, quiet cover with heavy sans typography and one white mark:
a **C-shaped ring of six interlocking puzzle pieces** — skills that connect and
fit together. The whole identity argues discipline and craft, so the visuals stay
plain: dark charcoal surfaces, white letterforms, no noise.

## Palette

| Token | Hex | Use |
|---|---|---|
| `ink` | `#111111` | Wordmark and mark on light backgrounds, favicon tile |
| `ink-soft` | `#3F3F3F` | Supporting sentences |
| `ink-faint` | `#6B6B6B` | Meta lines, footers |
| `red` | `#E11D48` | UI accent only: highlights, gates, links, buttons |
| `night` | `#242529` | Banner canvas behind the cards |
| `night-card` | `#131416` | Left card surface on the banner |
| `night-panel` | `#1F2024` | Right panel behind the puzzle mark |
| `white` | `#FFFFFF` | The puzzle-C mark on dark surfaces, text on dark |

Rules:

- In the logo and banner, the mark is pure white on dark, or `#111111` on light — never red.
- Red stays a UI accent (≤ ~10% of any composition). It is not part of the puzzle mark.
- No gradients on the mark, no drop shadows, no emoji in brand assets.
- Keep corners rounded on cover surfaces (cards, favicon tile); keep the mark's puzzle seams crisp.

## Typography

| Face | Weight | Use | License |
|---|---|---|---|
| Inter | 400–700 | Before/after specimens, meta labels and UI type | SIL OFL 1.1 |
| Cormorant Garamond | 700 | Headline inside the before/after after-specimen only | SIL OFL 1.1 |
| Archivo Black | 400 | Site headlines | SIL OFL 1.1 |
| Archivo | 100–900 (variable) | Site body, labels and UI; embedded in `docs/index.html` | SIL OFL 1.1 |

All text in the SVG assets is **converted to outlines**, so every asset renders
identically everywhere with no font installed. Diagram text stays live `<text>`
with a safe system fallback stack.

## The mark

A geometric **C** open on the right, built from six jigsaw pieces arranged in a
ring: an outer contour of ~700 units on a 600×700 canvas, with knobs and sockets
between pieces and the ring gap at the right mouth. The silhouette reads as a
"C" at favicon size and as a puzzle at banner size.

Traced from the supplied master logo art; paths are smooth cubic Béziers with
`fill-rule="evenodd"`, flat fill only.

The **How Collestro works** diagram (`how-it-works-dark.svg` / `how-it-works-light.svg`)
is also self-contained SVG: four border cards (Task, Meta-Skill, Specialists, Delivery)
with flat traced icons (terminal, gear, puzzle, shield), arrow rows, two stage pills
(Depth Libraries, Quality Gates + Evidence) and a dashed feedback loop from Delivery
back to Meta-Skill. Dark uses the night palette above; light uses paper `#F4F3EF`,
white cards, ink strokes and ink icons.

The **before/after proof banner** (`before-after-dark.svg` / `before-after-light.svg`)
puts the generic purple-gradient landing page next to the Collestro design pass on the
same ferry brief, with a Lighthouse accessibility **90 → 100** metric. Dark uses a
near-black canvas (`#1F2022`) and card (`#131418`), a white puzzle-C mark beside the
title, and keeps the after specimen light paper even on the dark banner — the before
panel stays off-brand on purpose. Light uses a paper canvas, white card, ink mark, and a
dark arrow medallion. Both use a circular arrow medallion between the panels (white with
a dark glyph on dark, ink with a white glyph on light) and a matching metric arrow; red
is reserved for the LIVE dot, status accents, and labels.

## Files

| File | Size | Purpose |
|---|---|---|
| `logo-light.svg` | 600×700, mark only | Logo for light backgrounds (`#111111` ink) |
| `logo-dark.svg` | 600×700, mark only | Logo for dark backgrounds (`#FFFFFF` mark) |
| `banner-dark.svg` | 1344×756 | Cover banner, dark: charcoal cards, white type + white mark |
| `banner-light.svg` | 1344×756 | Cover banner, light: paper/white cards, ink type + dark panel |
| `banner.svg` | 1344×756 | Default cover (same as `banner-dark.svg`) |
| `readme-hero-light.svg` | 1344×756 | README header, light mode (same as `banner-light.svg`) |
| `readme-hero-dark.svg` | 1344×756 | README header, dark mode (same as `banner-dark.svg`) |
| `social-preview.png` | 1344×756 | GitHub repo social preview (Settings → Social preview), native export from the dark banner |
| `favicon.svg` | 512×512 | Rounded dark tile with white puzzle-C; source for all PNG icons |
| `icon.png` | 512×512 | Plugin manifests / app icons |
| `gates-light.svg` | 1440×810 | Light seven-gates banner: white canvas, ink cards/type, red Security accent (README light mode) |
| `gates-dark.svg` | 1440×810 | Dark seven-gates banner: charcoal canvas, dark cards, light type, red Security accent (README dark mode) |
| `how-it-works-dark.svg` | 1344×756 | "How Collestro works" flow: Task → Meta-Skill → Specialists → Delivery, dark |
| `how-it-works-light.svg` | 1344×756 | Same flow on a light paper card with ink art |
| `before-after-dark.svg` | 1344×756 | Before/after proof banner, dark canvas, light after specimen, white medallion |
| `before-after-light.svg` | 1344×756 | Before/after proof banner, paper canvas, ink medallion, themed after specimen |
| `../docs/banner-light.svg` | 1344×756 | Light cover banner served by the landing page (copy of `banner-light.svg`) |
| `../docs/before-after-light.svg` | 1344×756 | Light before/after proof served by the landing page (copy of `before-after-light.svg`) |
| `../docs/how-it-works-light.svg` | 1344×756 | Light flow figure served by the landing page (copy of `how-it-works-light.svg`) |
| `../docs/social-preview.png` | 1344×756 | Open Graph / Twitter card image (raster required by social platforms) |
| `icons/*.svg` | 32 grid | 11 skill glyphs used by the README skills table |
| `../icons/favicon-{96,192,512}.png` | PNG | Referenced by `manifest.json` |

## Website theme (`docs/index.html`)

The GitHub Pages landing page is **light-only** (`color-scheme: light`): `#E8E8EA`
canvas, white glass surfaces with a `backdrop-filter` blur (and a solid `--surface`
fallback), ink accents (`#09090B`), an inline SVG icon sprite, and scroll-reveal
motion that is skipped under `prefers-reduced-motion` or no-JS. There is no dark
palette, no `prefers-color-scheme` switch, and no theme toggle. The landing page
uses SVG graphics only: `docs/banner-light.svg`, `docs/before-after-light.svg`, and
`docs/how-it-works-light.svg` are light exports of the brand SVGs above, and the
seven-gates figure is an inline responsive SVG with a wide 1440×810 card banner
(above 900px) and a compact 420×560 single-column gate list (≤900px), a clean ink
puzzle-C mark, and red reserved for the Security gate. `docs/social-preview.png` is
the only raster asset left, reserved for Open Graph / Twitter cards. The standalone
`assets/gates-light.svg` and `assets/gates-dark.svg` (both 1440×810) are the
self-contained outlined-text versions for the README. The README is theme-aware:
its `<picture>` blocks serve the dark or light SVG assets through
`prefers-color-scheme`, while the landing page itself stays fixed to the light
theme.

## Updating assets

Assets are generated from the master art, not hand-edited:

```bash
# 1. trace the puzzle-C master into the mark / banner SVGs
# 2. export PNGs
python3 -c "import cairosvg; ..."   # SVG → PNG (cairosvg / sharp)
```

Keep the palette above, keep red out of the mark, and re-export the PNGs from
the SVG source rather than editing pixels.
