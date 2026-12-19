#!/usr/bin/env node
/**
 * Collestro validator — structural gate for the repository (CI runs this on every push/PR).
 * Fails (exit 1) when any of the following is true:
 *   1. A skills/<name>/SKILL.md entry point is missing, lacks frontmatter,
 *      has no "name:" (or the name does not match the folder), or a
 *      description shorter than 40 characters.
 *   2. SKILL.md exceeds its line limit (500; the router collestro-skills: 250);
 *      depth files under skills/<name>/ exceed 5000 lines.
 *   3. Leftover placeholders in skills/**.md or README.md
 *      (UNKNOWN, TBD, TODO, FIXME, XXX, "Lorem ipsum", 待补充, 【…】).
 *   4. A relative .md link inside skills/**.md points at a missing file.
 *   5. manifest.json is missing/unparseable or references missing icon files;
 *      a required brand asset under assets/ is missing.
 *   6. CHANGELOG.md has no entry for the current manifest version.
 *
 * Terminal output:
 *   Interactive TTYs get a coloured checklist with an animated progress bar
 *   (disabled automatically in CI, when piped, or with --no-animation).
 *   Pipes/CI keep the legacy single-line output so scripts stay compatible.
 *
 * Options:
 *   --no-color       Disable ANSI colour (NO_COLOR is also respected).
 *   --no-animation   Coloured static output; no spinner/progress animation.
 *   --plain          Legacy plain output only (same as a non-TTY run).
 *   --ascii          ASCII-only glyphs for the TTY display.
 *   --help, -h       Show this help.
 *   --version, -v    Print the package version.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SKILLS = path.join(ROOT, 'skills');
const args = new Set(process.argv.slice(2));
const ENV = process.env;
const hasArg = (...names) => names.some((name) => args.has(name));

const FLAGS = {
  help: hasArg('--help', '-h'),
  version: hasArg('--version', '-v'),
  plain: hasArg('--plain'),
  noColor: hasArg('--no-color') || hasArg('--plain'),
  noAnimation: hasArg('--no-animation', '--fast') || hasArg('--plain'),
  ascii: hasArg('--ascii'),
};

/* --------------------------------------------------------------- palette */
const ESC = '\x1b[';
const RESET = `${ESC}0m`;
const ERASE_LINE = `${ESC}2K`;

const isLightTerminal = (() => {
  const bg = String(ENV.COLORFGBG || '').split(';').pop();
  if (!bg) return false;
  const n = Number(bg);
  return n === 7 || n >= 9;
})();

const THEME = isLightTerminal
  ? {
      accentA: [190, 18, 60], accentB: [126, 34, 206], accentC: [29, 78, 216],
      successA: [4, 120, 87], successB: [14, 116, 144], successC: [15, 118, 110],
      error: [185, 28, 28], warn: [180, 83, 9], info: [3, 105, 161],
      muted: [82, 82, 91], faint: [113, 113, 122],
    }
  : {
      accentA: [251, 113, 133], accentB: [192, 132, 252], accentC: [96, 165, 250],
      successA: [52, 211, 153], successB: [34, 211, 238], successC: [45, 212, 191],
      error: [248, 113, 113], warn: [251, 191, 36], info: [56, 189, 248],
      muted: [161, 161, 170], faint: [113, 113, 122],
    };

const BASIC = {
  accentA: 'red', accentB: 'magenta', accentC: 'blue',
  successA: 'green', successB: 'cyan', successC: 'cyan',
  error: 'red', warn: 'yellow', info: 'blue', muted: 'white', faint: 'white',
};
const BASIC_CODE = { black: 30, red: 31, green: 32, yellow: 33, blue: 34, magenta: 35, cyan: 36, white: 37 };
const ANSI8_RGB = [
  [0, 0, 0], [205, 49, 49], [13, 188, 121], [229, 229, 16],
  [36, 114, 200], [188, 63, 188], [17, 168, 205], [229, 229, 229],
];

function detectTermLevel() {
  if (ENV.COLORTERM && /truecolor|24bit/i.test(ENV.COLORTERM)) return 3;
  if (ENV.TERM && /(256color|kitty|alacritty|wezterm|ghostty)/i.test(ENV.TERM)) return 2;
  if (ENV.WT_SESSION || ENV.TERM_PROGRAM || ENV.GITHUB_ACTIONS) return 2;
  return 1;
}

const COLOR_LEVEL = (() => {
  if (FLAGS.noColor) return 0;
  if (ENV.NO_COLOR !== undefined && ENV.NO_COLOR !== '') return 0;
  if (ENV.FORCE_COLOR === '0') return 0;
  if (ENV.FORCE_COLOR && ENV.FORCE_COLOR !== '0') {
    const forced = Number(ENV.FORCE_COLOR);
    if (Number.isFinite(forced) && forced >= 1 && forced <= 3) return forced;
    return detectTermLevel();
  }
  if (ENV.TERM === 'dumb') return 0;
  if (!process.stdout.isTTY) return 0;
  return detectTermLevel();
})();

const IS_TTY = Boolean(process.stdout.isTTY);
const IS_CI = Boolean(ENV.CI);
const INTERACTIVE = IS_TTY && COLOR_LEVEL > 0 && !FLAGS.noAnimation && !IS_CI;
const ASCII = FLAGS.ascii || ENV.TERM === 'dumb' || ENV.VALIDATE_ASCII === '1'
  || (process.platform === 'win32' && !ENV.WT_SESSION && !ENV.TERM_PROGRAM);

const G = ASCII
  ? {
      tl: '+', tr: '+', bl: '+', br: '+', h: '-', v: '|',
      check: 'ok', cross: 'x', mark: '*', dot: '-',
      full: '#', empty: '-',
      spinner: ['|', '/', '-', '\\'],
    }
  : {
      tl: '╭', tr: '╮', bl: '╰', br: '╯', h: '─', v: '│',
      check: '✓', cross: '✗', mark: '◈', dot: '·',
      full: '█', empty: '░',
      spinner: ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'],
    };

function nearest8(r, g, b) {
  let best = 0;
  let bestD = Infinity;
  ANSI8_RGB.forEach(([rr, gg, bb], i) => {
    const d = (r - rr) ** 2 + (g - gg) ** 2 + (b - bb) ** 2;
    if (d < bestD) { bestD = d; best = i; }
  });
  return best;
}

function rgbTo256(r, g, b) {
  if (Math.abs(r - g) < 10 && Math.abs(g - b) < 10) {
    if (r < 8) return 16;
    if (r > 248) return 231;
    return Math.round(((r - 8) / 247) * 24) + 232;
  }
  const q = (v) => {
    if (v < 48) return 0;
    if (115 <= v && v <= 155) return 2;
    if (v < 115) return 1;
    return Math.min(5, Math.round((v - 35) / 40));
  };
  return 16 + 36 * q(r) + 6 * q(g) + q(b);
}

/** Paint text with an RGB colour using truecolor → 256 → 16-colour fallback. */
function paint(text, rgb, opts = {}) {
  const value = String(text);
  if (COLOR_LEVEL === 0) return value;
  const codes = [];
  if (opts.bold) codes.push('1');
  if (opts.dim) codes.push('2');
  if (opts.italic) codes.push('3');
  if (opts.underline) codes.push('4');
  if (COLOR_LEVEL >= 3 && rgb) {
    codes.push(`${opts.bg ? 48 : 38};2;${rgb[0]};${rgb[1]};${rgb[2]}`);
  } else if (COLOR_LEVEL === 2 && rgb) {
    codes.push(`${opts.bg ? 48 : 38};5;${rgbTo256(rgb[0], rgb[1], rgb[2])}`);
  } else if (COLOR_LEVEL === 1) {
    if (opts.basic && BASIC_CODE[opts.basic]) codes.push(String(BASIC_CODE[opts.basic]));
    else if (rgb && !opts.noBasic) codes.push(String(30 + nearest8(rgb[0], rgb[1], rgb[2])));
  }
  if (!codes.length) return value;
  return `${ESC}${codes.join(';')}m${value}${RESET}`;
}

const c = (text, key, opts = {}) => paint(text, THEME[key], { ...opts, basic: opts.basic || BASIC[key] });
const bold = (text) => paint(text, null, { bold: true });
const dim = (text) => paint(text, null, { dim: true });
const italic = (text) => paint(text, null, { italic: true });

function mixRgb(a, b, t) {
  const k = Math.max(0, Math.min(1, t));
  return [
    Math.round(a[0] + (b[0] - a[0]) * k),
    Math.round(a[1] + (b[1] - a[1]) * k),
    Math.round(a[2] + (b[2] - a[2]) * k),
  ];
}

function sampleGradient(stops, t) {
  const clamped = Math.max(0, Math.min(1, t));
  const scaled = clamped * (stops.length - 1);
  const i = Math.min(stops.length - 2, Math.floor(scaled));
  return mixRgb(stops[i], stops[i + 1], scaled - i);
}

function gradientText(text, stops, opts = {}) {
  const value = String(text);
  if (COLOR_LEVEL === 0) return value;
  if (COLOR_LEVEL === 1) return paint(value, stops[0], { bold: opts.bold, basic: opts.basic || 'magenta' });
  const chars = [...value];
  let out = '';
  let visible = 0;
  const total = Math.max(1, chars.filter((ch) => ch !== ' ').length - 1);
  for (const ch of chars) {
    if (ch === ' ') { out += ch; continue; }
    const rgb = sampleGradient(stops, visible / total);
    out += paint(ch, rgb, { bold: opts.bold });
    visible += 1;
  }
  return out;
}

function waveText(text, stops, phase, opts = {}) {
  const value = String(text);
  if (COLOR_LEVEL === 0) return value;
  if (COLOR_LEVEL === 1) return paint(value, stops[0], { bold: opts.bold, basic: opts.basic || 'green' });
  const chars = [...value];
  const n = chars.length;
  let out = '';
  for (let i = 0; i < n; i += 1) {
    const ch = chars[i];
    if (ch === ' ') { out += ch; continue; }
    const t = ((i / Math.max(1, n - 1)) + phase) % 1;
    const rgb = sampleGradient(stops, t);
    out += paint(ch, rgb, { bold: opts.bold });
  }
  return out;
}

/* ------------------------------------------------------------- terminal */
function terminalWidth() {
  const cols = process.stdout.columns;
  return Math.max(24, Number.isFinite(cols) && cols > 0 ? cols : 80);
}

const stripAnsi = (s) => String(s).replace(/\x1b\[[0-9;]*m/g, '');
const visibleWidth = (s) => [...stripAnsi(s)].length;

function padVisible(s, width, align = 'left') {
  const gap = Math.max(0, width - visibleWidth(s));
  if (align === 'right') return ' '.repeat(gap) + s;
  return s + ' '.repeat(gap);
}

function truncatePlain(s, max) {
  if (visibleWidth(s) <= max) return s;
  if (max <= 1) return '';
  const chars = [...s];
  return chars.slice(0, max - 1).join('') + '…';
}

function borderLine(left, right, width) {
  const count = Math.max(1, width - 2);
  const inner = gradientText(G.h.repeat(count), [THEME.accentA, THEME.accentB, THEME.accentC], { basic: 'magenta' });
  return `${c(left, 'accentA', { bold: true })}${inner}${c(right, 'accentC', { bold: true })}`;
}

const write = (s) => process.stdout.write(s);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function formatMs(ms) {
  if (!Number.isFinite(ms) || ms < 1) return '<1ms';
  if (ms < 1000) return `${Math.round(ms)}ms`;
  return `${(ms / 1000).toFixed(2)}s`;
}

function readPackageVersion() {
  try {
    const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
    return typeof pkg.version === 'string' ? pkg.version : '';
  } catch {
    return '';
  }
}

/* --------------------------------------------------------- CLI chrome */
function printBanner(version) {
  const cols = terminalWidth();
  const boxW = Math.max(40, Math.min(64, cols - 2));
  const innerW = boxW - 4;

  if (cols < 45) {
    const title = gradientText('Collestro-Skills', [THEME.accentA, THEME.accentB, THEME.accentC], { bold: true, basic: 'magenta' });
    const ver = version ? ` ${dim(`v${version}`)}` : '';
    write(`  ${c(G.mark, 'accentA', { bold: true })} ${title} ${c('validator', 'muted')}${ver}\n`);
    write(`  ${dim(`evidence before claims ${G.dot} 7 gates`)}\n\n`);
    return;
  }

  const mark = c(G.mark, 'accentA', { bold: true });
  const title = gradientText('Collestro-Skills', [THEME.accentA, THEME.accentB, THEME.accentC], { bold: true, basic: 'magenta' });
  const tag = c('validator', 'muted');
  const leftPlain = `  ${G.mark}  Collestro-Skills  validator`;
  const rightPlain = version ? `v${version}` : '';
  const leftStyled = `  ${mark}  ${title}  ${tag}`;
  const rightStyled = version ? c(`v${version}`, 'faint', { dim: true }) : '';
  const spaces = Math.max(1, innerW - visibleWidth(leftPlain) - visibleWidth(rightPlain));
  const line1 = `${leftStyled}${' '.repeat(spaces)}${rightStyled}`;
  const subtitle = dim(`evidence before claims ${G.dot} 7 quality gates`);
  const line2 = `  ${subtitle}`;

  const side = c(G.v, 'accentB', { dim: true });
  write(`${borderLine(G.tl, G.tr, boxW)}\n`);
  write(`${side} ${padVisible(line1, innerW)} ${side}\n`);
  if (innerW >= 34) write(`${side} ${padVisible(line2, innerW)} ${side}\n`);
  write(`${borderLine(G.bl, G.br, boxW)}\n\n`);
}

function printProgress(ratio, label, step, total, frame) {
  const cols = terminalWidth();
  const width = cols - 1;
  const spinnerGlyph = G.spinner[frame % G.spinner.length];
  const spinner = c(spinnerGlyph, 'accentA', { bold: true });
  const pct = `${Math.round(ratio * 100)}%`.padStart(4, ' ');
  const pctStyled = c(pct, ratio >= 1 ? 'successA' : 'accentC', { bold: true });
  const stepText = `${step}/${total}`;
  const labelMax = Math.max(10, Math.min(24, width - 26));
  const safeLabel = truncatePlain(label, labelMax);
  const labelPart = bold(safeLabel);

  const overhead = 2 + 1 + 1 + visibleWidth(safeLabel) + 2 + 2 + 5 + 2 + stepText.length;
  const barWidth = Math.min(32, width - overhead);
  if (barWidth < 10) {
    return `  ${spinner} ${labelPart}  ${pctStyled}`;
  }

  const filled = Math.max(0, Math.min(barWidth, Math.round(ratio * barWidth)));
  let bar = '';
  for (let i = 0; i < barWidth; i += 1) {
    if (i < filled) {
      const rgb = sampleGradient([THEME.accentA, THEME.accentB, THEME.accentC], barWidth > 1 ? i / (barWidth - 1) : 0);
      bar += paint(G.full, rgb, { basic: 'magenta' });
    } else {
      bar += c(G.empty, 'faint', { dim: true });
    }
  }
  return `  ${spinner} ${labelPart}  ${bar}  ${pctStyled}  ${dim(stepText)}`;
}

function clearLine() {
  write(`\r${ERASE_LINE}`);
}

function printStageLine(stage, detail, ms, issueCount) {
  const cols = terminalWidth();
  const mark = issueCount
    ? c(G.cross, 'error', { bold: true })
    : c(G.check, 'successA', { bold: true });
  const labelW = 22;
  const label = padVisible(bold(stage.label), labelW);
  const detailStyled = c(detail, 'muted');
  let line = `  ${mark} ${label} ${detailStyled}`;
  if (issueCount > 0) {
    line += `  ${c(`${issueCount} issue${issueCount === 1 ? '' : 's'}`, 'error', { bold: true })}`;
  } else if (cols >= 72) {
    line += `  ${c(G.dot + ' ' + formatMs(ms), 'faint', { dim: true })}`;
  }
  write(`${line}\n`);
}

async function animateProgress(from, to, label, step, total, frames = 10, frameMs = 15) {
  for (let f = 1; f <= frames; f += 1) {
    const t = f / frames;
    const eased = 1 - (1 - t) ** 3;
    const ratio = from + (to - from) * eased;
    write(`\r${ERASE_LINE}${printProgress(ratio, label, step, total, (step * 4 + f) % G.spinner.length)}`);
    await sleep(frameMs);
  }
}

async function animateSuccess(title, details, frames = 12, frameMs = 18) {
  const stops = [THEME.successA, THEME.successB, THEME.successC, THEME.successA];
  const detailsStyled = details ? `  ${dim(G.dot)}  ${c(details, 'muted')}` : '';
  for (let f = 0; f <= frames; f += 1) {
    const phase = f === frames ? 0 : f / frames;
    const word = f === frames
      ? gradientText(title, [THEME.successA, THEME.successB], { bold: true, basic: 'green' })
      : waveText(title, stops, phase, { bold: true, basic: 'green' });
    write(`\r${ERASE_LINE}  ${c(G.check, 'successA', { bold: true })} ${word}${detailsStyled}`);
    if (f < frames) await sleep(frameMs);
  }
  write('\n');
}

function printFailureBanner(count) {
  const cols = terminalWidth();
  const boxW = Math.max(40, Math.min(64, cols - 2));
  const innerW = boxW - 4;
  const label = `${G.cross}  Validation failed ${G.dot} ${count} problem${count === 1 ? ' needs' : 's need'} attention`;
  const side = c(G.v, 'error', { dim: true });
  const rule = c(G.h.repeat(boxW - 2), 'error', { dim: true });
  write(`${c(G.tl, 'error', { bold: true })}${rule}${c(G.tr, 'error', { bold: true })}\n`);
  write(`${side} ${padVisible(c(label, 'error', { bold: true }), innerW)} ${side}\n`);
  write(`${c(G.bl, 'error', { bold: true })}${rule}${c(G.br, 'error', { bold: true })}\n\n`);
}

function printHelp() {
  const version = readPackageVersion();
  if (COLOR_LEVEL > 0) {
    write(`${gradientText('Collestro-Skills', [THEME.accentA, THEME.accentB, THEME.accentC], { bold: true, basic: 'magenta' })} ${c('validator', 'muted')}${version ? ` ${c(`v${version}`, 'faint', { dim: true })}` : ''}\n\n`);
  } else {
    write(`Collestro-Skills validator${version ? ` v${version}` : ''}\n\n`);
  }
  write(`Usage: node scripts/validate.mjs [options]\n\n`);
  write(`${bold('Checks')}\n`);
  write(`  ${c(G.dot, 'accentA')} 11 skill entry points: frontmatter, folder-matching name, 40+ char description\n`);
  write(`  ${c(G.dot, 'accentA')} SKILL.md line limits (router 250, specialists 500) and depth files (5000)\n`);
  write(`  ${c(G.dot, 'accentA')} Placeholder leftovers in skills/**.md and README.md\n`);
  write(`  ${c(G.dot, 'accentA')} Relative .md links inside skills/**.md resolve to files\n`);
  write(`  ${c(G.dot, 'accentA')} manifest.json fields/icons, CHANGELOG entry, and required brand assets\n\n`);
  write(`${bold('Options')}\n`);
  write(`  ${c('--no-color', 'info')}       Disable ANSI colour (NO_COLOR is also respected)\n`);
  write(`  ${c('--no-animation', 'info')}   Coloured static output; no spinner/progress animation\n`);
  write(`  ${c('--plain', 'info')}          Legacy plain output only\n`);
  write(`  ${c('--ascii', 'info')}          ASCII-only glyphs for the TTY display\n`);
  write(`  ${c('--help, -h', 'info')}       Show this help\n`);
  write(`  ${c('--version, -v', 'info')}    Print the package version\n\n`);
  write(`${bold('Environment')}\n`);
  write(`  ${c('NO_COLOR', 'info')}         Disable colour; ${c('FORCE_COLOR', 'info')} forces colour; ${c('CI', 'info')} keeps output static\n`);
  write(`  Non-TTY output (pipes, CI) is always the legacy plain format.\n`);
}

/* ---------------------------------------------------------- validation */
const CORE_LIMIT = 250;   // the always-loaded router skill
const BODY_LIMIT = 500;   // every other SKILL.md entry point
const REF_LIMIT = 5000;   // depth files under skills/<name>/
const REQUIRED_ASSETS = [
  'assets/logo-light.svg', 'assets/logo-dark.svg', 'assets/banner.svg',
  'assets/social-preview.png', 'assets/favicon.svg', 'assets/icon.png',
  'assets/how-it-works-light.svg', 'assets/gates-light.svg',
  'assets/gates-dark.svg', 'assets/BRANDING.md',
];
const PLACEHOLDERS = [
  /\bUNKNOWN\b/, /\bTBD\b/, /\bTODO\b/, /\bFIXME\b/, /\bXXX\b/,
  /Lorem ipsum (dolor|sit)/i, /待补充/, /【[^】]{1,40}】/,
];

/** @type {{stage: string, message: string}[]} */
const errors = [];
let skillDirs = [];
let depthFiles = [];
let manifestVersion = '';

const addError = (stage, message) => errors.push({ stage, message });

function walk(dir, ext) {
  const out = [];
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, f.name);
    if (f.isDirectory()) out.push(...walk(p, ext));
    else if (!ext || p.endsWith(ext)) out.push(p);
  }
  return out;
}

function checkPlaceholders(stage, rel, text) {
  for (const re of PLACEHOLDERS) {
    const m = text.match(re);
    if (m) addError(stage, `${rel}: leftover placeholder ${JSON.stringify(m[0].slice(0, 30))}`);
  }
}

function checkRelativeLinks(stage, rel, text, dir) {
  for (const m of text.matchAll(/\]\(([^)#\s]+)\)/g)) {
    const target = m[1];
    if (/^[a-z]+:\/\//i.test(target)) continue; // absolute URL
    if (target.endsWith('.md')) {
      const resolved = path.resolve(dir, target);
      if (!fs.existsSync(resolved)) addError(stage, `${rel}: broken link -> ${target}`);
    }
  }
}

const STAGES = [
  {
    key: 'skills',
    label: 'Skill entry points',
    detail: () => `${skillDirs.length} skill${skillDirs.length === 1 ? '' : 's'}`,
    run() {
      skillDirs = fs.readdirSync(SKILLS, { withFileTypes: true })
        .filter((e) => e.isDirectory()).map((e) => e.name).sort();
      for (const name of skillDirs) {
        const rel = `skills/${name}/SKILL.md`;
        const entry = path.join(SKILLS, name, 'SKILL.md');
        if (!fs.existsSync(entry)) { addError('skills', `${rel}: missing SKILL.md entry point`); continue; }
        const text = fs.readFileSync(entry, 'utf8');
        const fm = /^---\n([\s\S]*?)\n---/.exec(text);
        if (!fm) addError('skills', `${rel}: missing frontmatter block`);
        else {
          const nameM = (/^name:\s*(.+)$/m.exec(fm[1]) || [])[1];
          if (!nameM || !nameM.trim()) addError('skills', `${rel}: frontmatter has no "name:"`);
          else if (nameM.trim() !== name) addError('skills', `${rel}: frontmatter name "${nameM.trim()}" does not match folder "${name}"`);
          const desc = (/^description:\s*(.+)$/m.exec(fm[1]) || [])[1] || '';
          if (desc.trim().length < 40) addError('skills', `${rel}: description too short to trigger reliably (${desc.trim().length} chars)`);
        }
        const lines = text.split('\n').length;
        const limit = name === 'collestro-skills' ? CORE_LIMIT : BODY_LIMIT;
        if (lines > limit) addError('skills', `${rel}: ${lines} lines exceeds the ${limit}-line limit`);
        checkPlaceholders('skills', rel, text);
        checkRelativeLinks('skills', rel, text, path.dirname(entry));
      }
    },
  },
  {
    key: 'depth',
    label: 'Depth libraries',
    detail: () => `${depthFiles.length} depth files`,
    run() {
      depthFiles = walk(SKILLS, '.md').filter((f) => path.basename(f) !== 'SKILL.md');
      for (const file of depthFiles) {
        const text = fs.readFileSync(file, 'utf8');
        const rel = path.relative(ROOT, file);
        const lines = text.split('\n').length;
        if (lines > REF_LIMIT) addError('depth', `${rel}: ${lines} lines exceeds the ${REF_LIMIT}-line limit`);
        checkPlaceholders('depth', rel, text);
        checkRelativeLinks('depth', rel, text, path.dirname(file));
      }
    },
  },
  {
    key: 'manifest',
    label: 'Manifest & changelog',
    detail: () => (manifestVersion ? `v${manifestVersion}` : 'manifest'),
    run() {
      const readmePath = path.join(ROOT, 'README.md');
      if (fs.existsSync(readmePath)) checkPlaceholders('manifest', 'README.md', fs.readFileSync(readmePath, 'utf8'));
      else addError('manifest', 'README.md missing');

      const mfPath = path.join(ROOT, 'manifest.json');
      try {
        const mf = JSON.parse(fs.readFileSync(mfPath, 'utf8'));
        for (const k of ['id', 'name', 'version', 'description']) {
          if (!mf[k]) addError('manifest', `manifest.json: missing "${k}"`);
        }
        if (typeof mf.version === 'string' && mf.version) manifestVersion = mf.version;
        for (const icon of Object.values(mf.icons || {})) {
          if (!fs.existsSync(path.join(ROOT, icon))) addError('manifest', `manifest.json: icon missing -> ${icon}`);
        }
        const clPath = path.join(ROOT, 'CHANGELOG.md');
        if (!fs.existsSync(clPath)) addError('manifest', 'CHANGELOG.md missing');
        else if (!fs.readFileSync(clPath, 'utf8').includes(mf.version)) {
          addError('manifest', `CHANGELOG.md: no entry for version ${mf.version}`);
        }
      } catch (e) {
        addError('manifest', `manifest.json: unparseable (${e.message})`);
      }
    },
  },
  {
    key: 'assets',
    label: 'Brand assets',
    detail: () => `${REQUIRED_ASSETS.length} required files`,
    run() {
      for (const a of REQUIRED_ASSETS) {
        if (!fs.existsSync(path.join(ROOT, a))) addError('assets', `missing required asset -> ${a}`);
      }
    },
  },
];

function plural(n, one, many = `${one}s`) {
  return `${n} ${n === 1 ? one : many}`;
}

function legacySuccessLine() {
  return `VALIDATOR: OK — ${skillDirs.length} skills with SKILL.md entry points, ${depthFiles.length} depth files checked, manifest + changelog + brand assets consistent, no placeholders, no broken plugin links`;
}

async function runValidation() {
  let workMs = 0;
  let prevRatio = 0;
  const total = STAGES.length;

  if (INTERACTIVE) write(`${ESC}?25l`);
  const restoreCursor = () => {
    if (INTERACTIVE) write(`${ESC}?25h`);
  };
  process.once('exit', restoreCursor);
  process.once('SIGINT', () => { restoreCursor(); process.exit(130); });

  for (let i = 0; i < STAGES.length; i += 1) {
    const stage = STAGES[i];
    const step = i + 1;
    const target = step / total;
    const before = errors.length;
    const issueCountFor = () => errors.length - before;

    if (INTERACTIVE) write(`\r${ERASE_LINE}${printProgress(prevRatio, stage.label, step, total, 0)}`);
    const t0 = performance.now();
    stage.run();
    const ms = performance.now() - t0;
    workMs += ms;

    let detail = stage.detail();
    if (stage.key === 'skills' && detail.endsWith('skills') && skillDirs.length === 1) detail = `${skillDirs.length} skill`;
    const stageIssues = issueCountFor();

    if (INTERACTIVE) {
      await animateProgress(prevRatio, target, stage.label, step, total);
      clearLine();
      printStageLine(stage, detail, ms, stageIssues);
    } else {
      printStageLine(stage, detail, ms, stageIssues);
    }
    prevRatio = target;
  }

  if (INTERACTIVE) clearLine();

  const elapsed = workMs;

  if (errors.length) {
    printFailureBanner(errors.length);
    const legacy = `VALIDATOR: ${errors.length} problem(s)`;
    write(`${c(legacy, 'error', { bold: true })}\n`);
    for (const err of errors) {
      write(`  ${c(G.cross, 'error', { bold: true })} ${err.message}\n`);
    }
    if (INTERACTIVE || IS_TTY) {
      write(`\n${dim(`Fix the items above, then rerun `)}${c('node scripts/validate.mjs', 'info')}${dim('.')}\n`);
    }
    restoreCursor();
    process.removeListener('exit', restoreCursor);
    return 1;
  }

  const details = `${plural(skillDirs.length, 'skill')} ${G.dot} ${depthFiles.length} depth files ${G.dot} ${REQUIRED_ASSETS.length} brand assets ${G.dot} ${formatMs(elapsed)}`;
  if (INTERACTIVE) {
    await animateSuccess('ALL CHECKS PASSED', details);
  } else {
    const title = gradientText('ALL CHECKS PASSED', [THEME.successA, THEME.successB], { bold: true, basic: 'green' });
    write(`  ${c(G.check, 'successA', { bold: true })} ${title}  ${dim(G.dot)}  ${c(details, 'muted')}\n\n`);
  }
  write(`${c(legacySuccessLine(), 'successA', { bold: true })}\n`);
  restoreCursor();
  process.removeListener('exit', restoreCursor);
  return 0;
}

/* ------------------------------------------------------------------ main */
async function main() {
  if (FLAGS.help) {
    printHelp();
    return 0;
  }
  if (FLAGS.version) {
    const version = readPackageVersion();
    write(`${version ? `v${version}` : 'unknown'}\n`);
    return 0;
  }

  const fancy = COLOR_LEVEL > 0;
  if (!fancy) {
    // Legacy output for pipes, CI, --plain, and --no-color.
    try {
      for (const stage of STAGES) stage.run();
    } catch (e) {
      console.error(`VALIDATOR: fatal — ${e && e.message ? e.message : e}`);
      return 1;
    }
    if (errors.length) {
      console.error(`VALIDATOR: ${errors.length} problem(s)`);
      for (const err of errors) console.error(`  ✗ ${err.message}`);
      return 1;
    }
    console.log(legacySuccessLine());
    return 0;
  }

  const version = readPackageVersion();
  printBanner(version);

  try {
    return await runValidation();
  } catch (e) {
    if (INTERACTIVE) write(`${ESC}?25h`);
    const legacy = `VALIDATOR: fatal — ${e && e.message ? e.message : e}`;
    write(`${c(legacy, 'error', { bold: true })}\n`);
    return 1;
  }
}

process.exitCode = await main();
