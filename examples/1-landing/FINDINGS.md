# Pair 1 — Generic AI landing vs the Collestro pass

Same brief (ferry timetable app landing page), two implementations. Every claim below is checkable by opening the files.

## Files

- `before.html` — the generic AI page
- `after.html` — the Collestro version
- `screenshots/before-375.png`, `before-1440.png`, `after-375.png`, `after-1440.png`
- `lighthouse/lh-before.json`, `lighthouse/lh-after.json` — full Lighthouse output (13.7.0, Chromium 1200, headless, localhost over HTTP)

## Lighthouse (real numbers, single sample)

| Category | before | after |
|---|---|---|
| Performance | 100 | 100 |
| Accessibility | **90** | **100** |
| Best practices | 96 | 96 |

Honest reading: for two single-file static pages, performance is a tie — do not buy this pair for speed. The measurable win is accessibility (the `color-contrast` audit fails on before: white text at `opacity:.92` over the purple gradient; after passes every accessibility audit), plus the design difference, which you judge yourself from the screenshots.

## What changed and why (anti-default fingerprints → fixes)

Documented from the actual markup; each maps to a fingerprint in `skills/collestro-design/references/anti-default.md`:

| # | Before (fingerprint) | After (fix) |
|---|---|---|
| 1 | F2 purple gradient hero `linear-gradient(135deg,#7C3AED,#2563EB)` | Surface color at full opacity; the live departures board is the hero because that artifact is the product |
| 2 | F1 Inter everywhere, weights 400/700/800 | Timetable serif for display (Iowan/Palatino stack), system sans for UI, tabular numerals for times |
| 3 | F4 ALL-CAPS tracked eyebrow "· Features ·" + middots | Deleted — no eyebrow carries information here |
| 4 | F3 three identical rounded cards + emoji icons | Replaced by the one artifact users need: the departures table, with a tide callout aside |
| 5 | F9 rounded invented stats "10,000+ users / 99.9% / 3x faster" | Real, checkable content: specific departure times, delay reasons, tide height 2.1 m, disruptions phone number |
| 6 | F10 stock copy "Say goodbye to… / Unlock… / Seamless… / Lightning Fast" | Domain copy: "Gale warning in force until 18:00 — island route subject to cancellation" |
| 7 | F8 testimonial band + gradient CTA slab | Cut; footer carries the operational facts (terminal hours, disruptions line) |
| 8 | Centered everything, uniform rhythm | Left-aligned data table world; dense board + airy aside |
| 9 | No state/reduced-motion/focus handling | `prefers-reduced-motion` honored (one 420ms entrance), `:focus-visible` ring, skip link, dark mode via tokens, `color-scheme` set |
| 10 | Decorative ❤️ footer | Removed |

## 60-second verification

1. `open before.html` — recognize it. `open after.html` — judge it.
2. Set your OS to dark mode and reload `after.html` — the palette re-derives from tokens, not an inversion.
3. Lighthouse yourself: `npx lighthouse http://localhost:8123/after.html --only-categories=accessibility` after `python3 -m http.server 8123` in this folder (Lighthouse rejects `file://`).
4. `grep -c "terracotta\|Say goodbye\|Seamless" after.html` → 0.

## 375px behavior

Both pages scroll horizontally 0px at 375px (measured via Playwright: `scrollWidth - clientWidth = 0` for both). The after page drops the Pier column on phones — data prioritized, not squished.
