#!/usr/bin/env python3
"""Collestro brand asset generator.

Generates the SVG sources (and PNG exports with --png) for the logo lockups,
banner, README hero, gate rail, how-it-works diagram, favicon and app icons.

Fonts are SIL OFL and are not committed. Put ArchivoBlack-Regular.ttf and
Archivo-SemiBold.ttf in a directory and point COLLESTRO_FONTS at it:

    COLLESTRO_FONTS=/path/to/fonts python3 scripts/gen-brand.py
    COLLESTRO_FONTS=/path/to/fonts python3 scripts/gen-brand.py --png

Every piece of text in the assets is converted to glyph outlines, so the SVGs
render identically without the fonts installed.
"""
import argparse
import os
import sys

import uharfbuzz as hb
from fontTools.misc.transform import Transform
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FONT_DIR = os.environ.get("COLLESTRO_FONTS", "")
FONT_FILES = {"black": "ArchivoBlack-Regular.ttf", "semibold": "Archivo-SemiBold.ttf"}

INK = "#111111"
RED = "#E11D48"
PAPER = "#F7F3EC"
WHITE = "#FFFFFF"
MUTED = "#6F6A61"
HAIR = "#D8D1C3"
DARK = "#0E0D0C"
DARK_INK = "#F5F1E8"
DARK_MUTED = "#A39D92"
DARK_HAIR = "#2A2724"


# ---------------------------------------------------------------- typography

class Face:
    def __init__(self, path):
        self.tt = TTFont(path)
        self.upem = self.tt["head"].unitsPerEm
        self.order = self.tt.getGlyphOrder()
        self.glyphs = self.tt.getGlyphSet()
        self.hb = hb.Font(hb.Face(hb.Blob.from_file_path(path)))
        self.hb.scale = (self.upem, self.upem)

    def layout(self, text):
        buf = hb.Buffer()
        buf.add_str(text)
        buf.guess_segment_properties()
        hb.shape(self.hb, buf)
        return [(self.order[i.codepoint], p.x_advance, p.x_offset, p.y_offset)
                for i, p in zip(buf.glyph_infos, buf.glyph_positions)]

    def measure(self, text, size, tracking=0.0):
        scale = size / self.upem
        width = 0.0
        for _, advance, _, _ in self.layout(text):
            width += advance * scale + tracking * size
        return width - (tracking * size if text else 0)

    def path(self, text, size, tracking=0.0, x=0.0, y=0.0):
        scale = size / self.upem
        pen = SVGPathPen(self.glyphs)
        cursor = x
        for name, advance, xoff, yoff in self.layout(text):
            t = Transform(scale, 0, 0, -scale, cursor + xoff * scale, y - yoff * scale)
            self.glyphs[name].draw(TransformPen(pen, t))
            cursor += advance * scale + tracking * size
        return pen.getCommands(), cursor - x


FACES = {}


def face(kind):
    if kind not in FACES:
        if not FONT_DIR:
            sys.exit("Set COLLESTRO_FONTS to a directory containing the Archivo fonts.")
        FACES[kind] = Face(os.path.join(FONT_DIR, FONT_FILES[kind]))
    return FACES[kind]


def text(text, kind, size, x, y, fill, tracking=0.0):
    d, _ = face(kind).path(text, size, tracking, x, y)
    return f'<path d="{d}" fill="{fill}"/>'


def wrap(text, kind, size, max_width, tracking=0.0):
    words = text.split()
    lines, line = [], ""
    for word in words:
        trial = f"{line} {word}".strip()
        if line and face(kind).measure(trial, size, tracking) > max_width:
            lines.append(line)
            line = word
        else:
            line = trial
    if line:
        lines.append(line)
    return lines


# ---------------------------------------------------------------- primitives

def rect(x, y, w, h, fill, extra=""):
    return f'<rect x="{x:g}" y="{y:g}" width="{w:g}" height="{h:g}" fill="{fill}"{extra}/>'


def line(x1, y1, x2, y2, color, width=1, extra=""):
    return f'<line x1="{x1:g}" y1="{y1:g}" x2="{x2:g}" y2="{y2:g}" stroke="{color}" stroke-width="{width:g}"{extra}/>'


def svg(width, height, body, title):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" '
            f'viewBox="0 0 {width} {height}" role="img" aria-label="{title}">'
            f'<title>{title}</title>{body}</svg>')


def grid(width, height, step, color, opacity=0.5):
    out = []
    for x in range(step, width, step):
        out.append(line(x, 0, x, height, color, 1, f' opacity="{opacity}"'))
    for y in range(step, height, step):
        out.append(line(0, y, width, y, color, 1, f' opacity="{opacity}"'))
    return "".join(out)


def cross(x, y, size, color):
    return (line(x - size, y, x + size, y, color, 1.5)
            + line(x, y - size, x, y + size, color, 1.5))


def chip(label, x, y, fg, bg="none", size=15, pad=12, stroke=None):
    w = face("semibold").measure(label, size, 0.14) + pad * 2
    h = size + pad * 1.4
    extra = f' stroke="{stroke}" stroke-width="1.5"' if stroke else ""
    return (rect(x, y - size, w, h, bg, extra)
            + text(label, "semibold", size, x + pad, y + size * 0.12, fg, 0.14))


# ---------------------------------------------------------------- mark

def mark(size, x=0, y=0, ink=INK, red=RED):
    """Square C with a red core, drawn on a 512 grid."""
    t = 88
    o = 64
    outer = 512 - 2 * o
    s = size / 512
    d = (f"M{o} {o}H{o + outer}V{o + outer}H{o}Z "
         f"M{o + t} {o + t}H{o + outer - t}V{o + outer - t}H{o + t}Z")
    return (f'<g transform="translate({x:g} {y:g}) scale({s:g})">'
            f'<path d="{d}" fill="{ink}" fill-rule="evenodd"/>'
            f'{rect(256 - 68, 256 - 68, 136, 136, red)}</g>')


def lockup(x, y, mark_size=96, ink=INK, red=RED, word="Collestro", suffix="Skills"):
    size = mark_size * 0.66
    parts = [mark(mark_size, x, y, ink, red)]
    tx = x + mark_size + mark_size * 0.34
    w1, adv = face("black").path(word, size, 0, tx, y + mark_size * 0.73)
    parts.append(f'<path d="{w1}" fill="{ink}"/>')
    sq = size * 0.18
    sx = tx + adv + size * 0.16
    parts.append(rect(sx, y + mark_size * 0.73 - size * 0.62, sq, sq, red))
    w2, _ = face("black").path(suffix, size, 0, sx + sq + size * 0.16, y + mark_size * 0.73)
    parts.append(f'<path d="{w2}" fill="{ink}"/>')
    return "".join(parts)


# ---------------------------------------------------------------- compositions

def banner(dark=False):
    W, H = 1280, 640
    bg = DARK if dark else PAPER
    ink = DARK_INK if dark else INK
    muted = DARK_MUTED if dark else MUTED
    hair = DARK_HAIR if dark else HAIR
    body = [rect(0, 0, W, H, bg)]
    body.append(grid(W, H, 64, hair, 0.3))
    body.append(rect(0, 0, W, 10, RED))
    for x, y in ((32, 32), (W - 32, 32), (32, H - 32), (W - 32, H - 32)):
        body.append(cross(x, y, 7, muted))
    body.append(lockup(72, 66, 84, ink, RED))
    body.append(chip("V3.0.0", W - 158, 98, ink, size=14, stroke=ink))
    body.append(line(72, 190, W - 72, 190, hair, 1))

    # manifesto
    body.append(text("A DISCIPLINE,", "black", 78, 72, 292, ink))
    body.append(text("NOT A TEMPLATE.", "black", 60, 72, 362, ink))
    body.append(rect(72, 392, 64, 8, RED))
    tag = wrap("Define before building. Verify before claiming. Gate before shipping.",
               "semibold", 19, 620)
    for i, ln in enumerate(tag):
        body.append(text(ln, "semibold", 19, 72, 438 + i * 26, muted))

    body.append(line(72, 520, 700, 520, hair, 1))
    stats = [("11", "SKILLS"), ("208", "DEPTH FILES"), ("1,000", "CAPABILITIES"),
             ("14", "AGENTS"), ("0", "DEPENDENCIES")]
    x = 72
    for n, label in stats:
        body.append(text(n, "black", 26, x, 560, ink))
        body.append(text(label, "semibold", 10, x, 578, muted, 0.16))
        x += max(face("black").measure(n, 26), face("semibold").measure(label, 10, 0.16)) + 36

    # right field
    body.append(line(752, 224, 752, H - 72, hair, 1))
    body.append(mark(384, 816, 116, ink, RED))
    body.append(text("CAPABILITY ATLAS", "semibold", 11, 816, 556, muted, 0.18))
    body.append(text("EVIDENCE OVER ASSERTION", "semibold", 11, 816, 576, muted, 0.18))
    return svg(W, H, "".join(body), "Collestro-Skills v3.0.0")


def hero(dark=False):
    W, H = 1280, 620
    bg = DARK if dark else PAPER
    ink = DARK_INK if dark else INK
    muted = DARK_MUTED if dark else MUTED
    hair = DARK_HAIR if dark else HAIR
    body = [rect(0, 0, W, H, bg), grid(W, H, 64, hair, 0.3)]
    body.append(rect(0, 0, 14, H, RED))
    body.append(lockup(64, 56, 84, ink, RED))
    body.append(text("A disciplined, evidence-based skill pack for AI coding agents.",
                     "semibold", 21, 64, 210, muted, 0.01))
    body.append(text("Define before building.", "black", 58, 64, 300, ink))
    body.append(text("Verify before claiming.", "black", 58, 64, 360, ink))
    body.append(text("Gate before shipping.", "black", 58, 64, 420, RED))
    gates = ["DEFINITION", "DESIGN", "IMPLEMENT", "VERIFY", "SECURE", "RELEASE", "REFLECT"]
    x = 64
    for i, g in enumerate(gates):
        body.append(rect(x, 480, 150, 54, "none", f' stroke="{hair}" stroke-width="1.5"'))
        body.append(text(f"{i + 1:02d}", "black", 18, x + 14, 502, RED))
        body.append(text(g, "semibold", 11, x + 14, 521, ink, 0.12))
        x += 164
    body.append(text("11 SKILLS · 208 DEPTH FILES · 1,000 CAPABILITIES · 14 AGENTS · 0 DEPENDENCIES",
                     "semibold", 13, 64, 584, muted, 0.14))
    # right mark
    body.append(mark(250, 985, 215, ink, RED))
    body.append(line(985, 490, 1216, 490, hair, 1))
    return svg(W, H, "".join(body), "Collestro-Skills")


def gates(dark=False):
    W, H = 1160, 170
    bg = DARK if dark else PAPER
    ink = DARK_INK if dark else INK
    muted = DARK_MUTED if dark else MUTED
    hair = DARK_HAIR if dark else HAIR
    names = ["Definition", "Design", "Implementation", "Verification", "Security", "Release", "Reflection"]
    body = [rect(0, 0, W, H, bg)]
    cell = W / 7
    for i, name in enumerate(names):
        x = i * cell
        if i:
            body.append(line(x, 24, x, H - 24, hair, 1))
        body.append(text(f"{i + 1:02d}", "black", 30, x + 22, 62, RED))
        body.append(text(name, "semibold", 16, x + 22, 92, ink))
        for j, (label, filled) in enumerate((("PASS", True), ("FAIL", False), ("N/A", False))):
            bx = x + 22 + j * 58
            if filled:
                body.append(rect(bx, 112, 10, 10, ink))
            else:
                body.append(rect(bx, 112, 10, 10, "none", f' stroke="{ink}" stroke-width="1.5"'))
            body.append(text(label, "semibold", 9, bx + 15, 121, muted, 0.1))
    body.append(rect(0, H - 6, W, 6, RED))
    return svg(W, H, "".join(body), "The seven Collestro quality gates")


def how_it_works(dark=False):
    W, H = 1160, 700
    bg = DARK if dark else PAPER
    ink = DARK_INK if dark else INK
    muted = DARK_MUTED if dark else MUTED
    hair = DARK_HAIR if dark else HAIR
    body = [rect(0, 0, W, H, bg), grid(W, H, 58, hair, 0.3)]
    body.append(text("HOW IT WORKS", "semibold", 12, 48, 66, muted, 0.22))
    body.append(text("Collestro-Skills", "black", 30, 48, 104, ink))
    body.append(line(48, 132, W - 48, 132, hair, 1))

    stages = [
        ("01", "TASK", "A feature, a fix, a review, or a bug hunt enters the router."),
        ("02", "ROUTE", "The router picks 3-5 specialists; nothing else loads."),
        ("03", "EXECUTE", "Each specialist runs its workflow against its depth library."),
        ("04", "GATES", "Seven quality gates: pass, fail, or N-A, each with evidence."),
        ("05", "DELIVER", "The handover states what ran, what failed, and what remains."),
    ]
    box_w, box_h, gap = 196, 196, 34
    x0, y0 = 48, 200
    for i, (n, title, sub) in enumerate(stages):
        x = x0 + i * (box_w + gap)
        body.append(rect(x, y0, box_w, box_h, bg, f' stroke="{ink}" stroke-width="2"'))
        body.append(rect(x, y0, 10, 10, RED))
        body.append(text(n, "black", 40, x + 18, y0 + 58, RED))
        body.append(text(title, "black", 22, x + 18, y0 + 96, ink))
        for k, ln in enumerate(wrap(sub, "semibold", 12, box_w - 36)):
            body.append(text(ln, "semibold", 12, x + 18, y0 + 126 + k * 17, muted))
        if i < len(stages) - 1:
            ax = x + box_w + 6
            body.append(line(ax, y0 + box_h / 2, ax + gap - 14, y0 + box_h / 2, ink, 2))
            body.append(f'<path d="M{ax + gap - 14} {y0 + box_h / 2 - 5}l10 5-10 5z" fill="{ink}"/>')

    # depth library under EXECUTE
    lib_x = x0 + 2 * (box_w + gap) + 18
    lib_y = y0 + box_h + 44
    body.append(line(lib_x + 80, y0 + box_h, lib_x + 80, lib_y, hair, 1.5))
    for k in range(3):
        body.append(rect(lib_x + 20 + k * 10, lib_y + k * 16, 120, 14, bg, f' stroke="{ink}" stroke-width="1.5"'))
    body.append(text("DEPTH LIBRARY", "semibold", 11, lib_x + 20, lib_y + 76, ink, 0.18))
    body.append(text("loads only when a skill points at it", "semibold", 11, lib_x + 20, lib_y + 92, muted))

    # feedback loop: deliver -> route
    route_cx = x0 + 1 * (box_w + gap) + box_w / 2
    deliver_cx = x0 + 4 * (box_w + gap) + box_w / 2
    loop_y = 560
    body.append(f'<path d="M{deliver_cx} {y0 + box_h}V{loop_y}H{route_cx}V{y0 + box_h}" fill="none" stroke="{RED}" stroke-width="2" stroke-dasharray="7 6"/>')
    body.append(f'<path d="M{route_cx - 5} {y0 + box_h + 12}l5-10 5 10z" fill="{RED}"/>')
    body.append(text("A ROUTING FAILURE BECOMES AN EVAL PROMPT", "semibold", 11, route_cx + 16, loop_y - 10, RED, 0.16))

    # bottom evidence strip
    body.append(line(48, 616, W - 48, 616, hair, 1))
    body.append(text("EVERY CLAIM MUST BE BACKED BY EVIDENCE IN THE REPO", "semibold", 12, 48, 650, ink, 0.18))
    for i in range(7):
        body.append(rect(W - 48 - (7 - i) * 26, 640, 16, 16, RED if i == 4 else ink))
    return svg(W, H, "".join(body), "How Collestro works")


def favicon():
    d = (f"M64 64H448V448H64Z M152 152H360V360H152Z")
    return svg(512, 512,
               rect(0, 0, 512, 512, INK)
               + f'<path d="{d}" fill="{PAPER}" fill-rule="evenodd"/>'
               + rect(188, 188, 136, 136, RED),
               "Collestro-Skills")


def logo(dark=False):
    ink = DARK_INK if dark else INK
    W, H = 620, 120
    return svg(W, H, lockup(0, 8, 104, ink, RED), "Collestro-Skills")


# ---------------------------------------------------------------- output

OUTPUTS = {
    "assets/logo-light.svg": lambda: logo(False),
    "assets/logo-dark.svg": lambda: logo(True),
    "assets/banner.svg": lambda: banner(False),
    "assets/readme-hero-light.svg": lambda: hero(False),
    "assets/readme-hero-dark.svg": lambda: hero(True),
    "assets/gates-light.svg": lambda: gates(False),
    "assets/gates-dark.svg": lambda: gates(True),
    "assets/how-it-works.svg": lambda: how_it_works(False),
    "assets/how-it-works-dark.svg": lambda: how_it_works(True),
    "assets/favicon.svg": favicon,
}

PNG_OUTPUTS = {
    "assets/social-preview.png": ("assets/banner.svg", 1280),
    "assets/icon.png": ("assets/favicon.svg", 512),
    "icons/favicon-96x96.png": ("assets/favicon.svg", 96),
    "icons/favicon-192x192.png": ("assets/favicon.svg", 192),
    "icons/favicon-512x512.png": ("assets/favicon.svg", 512),
}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--png", action="store_true", help="also export PNGs with cairosvg")
    parser.add_argument("--only", default="", help="comma-separated substrings of output paths")
    args = parser.parse_args()
    only = [s for s in args.only.split(",") if s]
    written = []
    for rel, fn in OUTPUTS.items():
        if only and not any(o in rel for o in only):
            continue
        doc = fn()
        path = os.path.join(ROOT, rel)
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, "w", encoding="utf-8") as fh:
            fh.write(doc + "\n")
        written.append(rel)
    if args.png:
        import cairosvg
        for rel, (source, width) in PNG_OUTPUTS.items():
            if only and not any(o in rel for o in only):
                continue
            path = os.path.join(ROOT, rel)
            os.makedirs(os.path.dirname(path), exist_ok=True)
            cairosvg.svg2png(url=os.path.join(ROOT, source), write_to=path, output_width=width)
            written.append(rel)
    print(f"BRAND: wrote {len(written)} file(s)")
    for rel in written:
        print(f"  {rel}")


if __name__ == "__main__":
    main()
