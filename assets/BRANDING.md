# Collestro-Skills brand guide

The brand is deliberately plain: heavy ink typography, hard edges, one red accent.
It should look like a Swiss poster, not a startup landing page — the pack's whole
argument is discipline, and the visual identity carries that.

## Palette

| Token | Hex | Use |
|---|---|---|
| `ink` | `#111111` | Wordmark, icon bars, headline text, box strokes |
| `ink-soft` | `#444444` | Supporting sentences |
| `ink-faint` | `#777777` | Meta lines, footers |
| `red` | `#E11D48` | The only accent: highlights, gates, "-Skills", accent bars |
| `white` | `#FFFFFF` | Backgrounds (light variant), inverted text on dark |

Rules:

- Red is an accent, never a surface. If more than ~10% of a composition is red, it is wrong.
- No gradients, no rounded corners, no drop shadows, no emoji in brand assets.
- On dark backgrounds, ink becomes `#FFFFFF` and red stays `#E11D48` (contrast ≥ 4.4:1 at display sizes).

## Typography

| Face | Weight | Use | License |
|---|---|---|---|
| Archivo Black | 400 (display) | Wordmark, headlines | SIL OFL 1.1 |
| Archivo | 600 (instance of the variable font) | Sub-lines, meta rows | SIL OFL 1.1 |
| System sans (`Archivo, Inter, 'Segoe UI', Arial, sans-serif`) | 400–900 | Labels inside diagrams (browser-rendered) | — |

The wordmark and tagline in the SVG assets are **converted to outlines** (harfbuzz
shaping + fontTools glyph paths), so the logo renders identically everywhere with no
font installed. Diagram text stays live `<text>` with a safe system fallback stack.

## The mark

A geometric **C** built from three ink bars, with a **red square slotting into the
open mouth** — the next skill being collected. Drawn on a 512-unit grid
(64pt margins, 88-unit bars, 160-unit red square, hard corners).

## Files

| File | Size | Purpose |
|---|---|---|
| `logo-light.svg` | horizontal lockup | For light backgrounds |
| `logo-dark.svg` | horizontal lockup | For dark backgrounds |
| `banner.svg` | 1280×640 | Standalone cover (social, slides) |
| `readme-hero-light.svg` | 1280×620 | README header, light mode |
| `readme-hero-dark.svg` | 1280×620 | README header, dark mode |
| `gates-light.svg` | 1160×170 | The seven-gate rail, light mode |
| `gates-dark.svg` | 1160×170 | The seven-gate rail, dark mode |
| `social-preview.png` | 1280×640 | GitHub repo social preview (Settings → Social preview) |
| `favicon.svg` | 512 grid, mark only | Browser tabs; source for every PNG icon |
| `icon.png` | 512×512 | Plugin manifests / app icons |
| `how-it-works-light.svg` | 1160×700 | The routing → execution → gates flow diagram, light mode |
| `how-it-works-dark.svg` | 1160×700 | The same diagram, dark mode |
| `icons/*.svg` | 32 grid | 11 skill glyphs used by the README skills table |
| `../icons/favicon-{96,192,512}.png` | PNG | Referenced by `manifest.json` |

## Regenerating

Assets are generated, not hand-drawn — never edit the SVGs directly:

```bash
python3 scripts/gen_brand.py     # (repo-external script; see the maintenance workspace)
node   scripts/export_pngs.js    # SVG → PNG via sharp
```

If you must tweak by hand: keep the palette above, keep corners sharp, and re-export
the PNGs from the SVG source rather than editing pixels.
