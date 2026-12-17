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
| Inter | 800 (ExtraBold) | Banner title (`COLLESTRO-` / `SKILLS`) | SIL OFL 1.1 |
| Inter | 500 (Medium) | Banner sub-line (`A COLLECTION OF REUSABLE SKILLS FOR AI AGENTS.`) | SIL OFL 1.1 |
| Archivo Black | 400 | Site headlines | SIL OFL 1.1 |
| Archivo | 400–700 | Sub-lines, meta rows | SIL OFL 1.1 |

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

## Files

| File | Size | Purpose |
|---|---|---|
| `logo-light.svg` | 600×700, mark only | Logo for light backgrounds (`#111111`) |
| `logo-dark.svg` | 600×700, mark only | Logo for dark backgrounds (`#FFFFFF`) |
| `banner.svg` | 1344×756 | Cover / social banner (dark cards, title + subtitle + mark) |
| `readme-hero-light.svg` | 1344×756 | README header, light mode (same cover) |
| `readme-hero-dark.svg` | 1344×756 | README header, dark mode (same cover) |
| `social-preview.png` | 1280×720 | GitHub repo social preview (Settings → Social preview) |
| `favicon.svg` | 512×512 | Rounded dark tile with white puzzle-C; source for all PNG icons |
| `icon.png` | 512×512 | Plugin manifests / app icons |
| `gates-light.svg` / `gates-dark.svg` | 1160×170 | The seven-gate rail |
| `how-it-works-light.svg` / `how-it-works-dark.svg` | 1160×700 | Routing → execution → gates flow diagram |
| `icons/*.svg` | 32 grid | 11 skill glyphs used by the README skills table |
| `../icons/favicon-{96,192,512}.png` | PNG | Referenced by `manifest.json` |

## Updating assets

Assets are generated from the master art, not hand-edited:

```bash
# 1. trace the puzzle-C master into the mark / banner SVGs
# 2. export PNGs
python3 -c "import cairosvg; ..."   # SVG → PNG (cairosvg / sharp)
```

Keep the palette above, keep red out of the mark, and re-export the PNGs from
the SVG source rather than editing pixels.
