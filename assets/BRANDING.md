# Collestro-Skills brand guide

The brand is deliberate: heavy ink typography, hard edges, one red accent, and a
warm paper ground. It should read like a Swiss poster or a printed manual, not a
startup landing page. The pack argues for discipline, and the identity carries
the same argument: nothing decorative, everything intentional.

## Palette

| Token | Hex | Use |
|---|---|---|
| `ink` | `#111111` | Wordmark, mark, headline text, rules |
| `ink-soft` | `#444444` | Supporting sentences |
| `ink-faint` | `#6F6A61` | Meta lines, captions, footers |
| `red` | `#E11D48` | The only accent: the core square, gate numbers, one headline line |
| `paper` | `#F7F3EC` | Light surface |
| `hairline` | `#D8D1C3` | Rules and grid on paper |
| `dark` | `#0E0D0C` | Dark surface |
| `dark-ink` | `#F5F1E8` | Text and mark on dark |
| `dark-faint` | `#A39D92` | Meta lines on dark |
| `dark-hairline` | `#2A2724` | Rules and grid on dark |

Rules:

- Red is an accent, never a surface. If more than ~10% of a composition is red, it is wrong.
- No gradients, no rounded corners, no drop shadows, no emoji.
- On dark backgrounds, `ink` becomes `dark-ink` and `paper` becomes `dark`; red stays `#E11D48`.
- Grids are hairlines at 30–35% opacity. Frames are 1px, with registration crosses at the corners.

## Typography

| Face | Use | License |
|---|---|---|
| Archivo Black | Wordmark, headlines, numerals | SIL OFL 1.1 |
| Archivo SemiBold | Sub-lines, labels, meta rows | SIL OFL 1.1 |

All text in the exported assets is **converted to glyph outlines** (HarfBuzz shaping,
fontTools glyph paths), so every asset renders identically with no font installed.
Fonts are not committed to the repository.

## The mark

A square **C** with a **red square core**, drawn on a 512-unit grid:

- Outer ring: 384 units (64-unit margin), 88-unit stroke, opening on the right.
- Core: a 136-unit red square, centered.
- Hard corners, no radius.

The C encloses the core: principles collected and held inside a boundary. It stays
legible down to a 16px favicon because it is only two shapes.

The favicon inverts the mark: ink field, paper C, red core.

## Lockup

Horizontal: mark, then `Collestro` in Archivo Black ink, a small red square, then
`Skills` in Archivo Black ink. The red square is the only red in the wordmark.

## Files

| File | Size | Purpose |
|---|---|---|
| `logo-light.svg` | 620×120 | Horizontal lockup, light backgrounds |
| `logo-dark.svg` | 620×120 | Horizontal lockup, dark backgrounds |
| `banner.svg` | 1280×640 | Manifesto cover (social, slides) |
| `readme-hero-light.svg` | 1280×620 | README header, light mode |
| `readme-hero-dark.svg` | 1280×620 | README header, dark mode |
| `gates-light.svg` | 1160×170 | Seven-gate rail, light mode |
| `gates-dark.svg` | 1160×170 | Seven-gate rail, dark mode |
| `how-it-works.svg` | 1160×700 | Routing → execution → gates flow, light |
| `how-it-works-dark.svg` | 1160×700 | Same diagram, dark |
| `social-preview.png` | 1280×640 | GitHub social preview (exported from `banner.svg`) |
| `favicon.svg` | 512 grid | Browser tab mark; source for every PNG icon |
| `icon.png` | 512×512 | Plugin/app icon (exported from `favicon.svg`) |
| `icons/*.svg` | 32 grid | 11 skill glyphs used by the README skills table |
| `../icons/favicon-{96,192,512}.png` | PNG | Referenced by `manifest.json` |

## Regenerating

Assets are generated, never hand-drawn:

```bash
COLLESTRO_FONTS=/path/to/fonts python3 scripts/gen-brand.py       # SVG only
COLLESTRO_FONTS=/path/to/fonts python3 scripts/gen-brand.py --png # SVG + PNG
```

`COLLESTRO_FONTS` must contain `ArchivoBlack-Regular.ttf` and `Archivo-SemiBold.ttf`
(both SIL OFL, downloadable from the Google Fonts repository). PNG export uses
cairosvg. If you must tweak an SVG by hand, keep the palette, keep the corners
sharp, and re-export the PNGs from the SVG rather than editing pixels.
