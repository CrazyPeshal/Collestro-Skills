#!/usr/bin/env bash
# Collestro installer (bash) — same operations as bin/collestro.js and install.ps1.
# Works on macOS, Linux, and Git-Bash; needs bash, git (only when run outside a clone), coreutils.
#
# Usage:
#   ./install.sh add --tool <id> [options]
#   ./install.sh --uninstall --tool <id> [options]
#
# Options:
#   --tool <id>     claude|antigravity|kilo|opencode|cursor|windsurf|cline|roo|copilot|
#                   gemini|codex|zed|continue|aider|universal|all
#   --scope         project (default) | global
#   --dir <path>    target project directory (default: cwd)
#   --skills a,b    subset of the 11 skills (default: all)
#   --mode          native (default) | rules
#   --dry-run       print the plan, write nothing
#   --uninstall     remove previously installed files
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO="$SCRIPT_DIR"
CLONED=0
if [ ! -d "$REPO/skills/collestro-skills" ]; then
  TMP="$(mktemp -d)"
  REPO="$TMP/Collestro-Skills"
  git clone --depth 1 https://github.com/CrazyPeshal/Collestro-Skills.git "$REPO" >/dev/null 2>&1
  CLONED=1
fi
VERSION="$(sed -n 's/.*"version"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p' "$REPO/manifest.json" | head -1)"
BEGIN='<!-- collestro:begin'
END_MARK='<!-- collestro:end -->'

TOOL=""; SCOPE="project"; DIR=""; SKILLS_WANT=""; MODE="native"; DRYRUN=0; UNINSTALL=0
next="${2:-}"; i=1
args=("$@")
while [ $i -le $# ]; do
  a="${args[$((i-1))]}"
  case "$a" in
    add) ;;
    --tool) TOOL="${args[$i]:-}"; i=$((i+1)) ;;
    --scope) SCOPE="${args[$i]:-}"; i=$((i+1)) ;;
    --dir) DIR="${args[$i]:-}"; i=$((i+1)) ;;
    --skills) SKILLS_WANT="${args[$i]:-}"; i=$((i+1)) ;;
    --mode) MODE="${args[$i]:-}"; i=$((i+1)) ;;
    --dry-run) DRYRUN=1 ;;
    --uninstall) UNINSTALL=1 ;;
    -h|--help) sed -n '2,17p' "$0" | sed 's/^# \{0,1\}//'; exit 0 ;;
    --version) echo "$VERSION"; exit 0 ;;
    *) echo "collestro: unknown argument: $a (try --help)" >&2; exit 1 ;;
  esac
  i=$((i+1))
done
[ "$SCOPE" = "project" ] || [ "$SCOPE" = "global" ] || { echo "collestro: --scope must be project|global" >&2; exit 1; }
[ "$MODE" = "native" ] || [ "$MODE" = "rules" ] || { echo "collestro: --mode must be native|rules" >&2; exit 1; }

# ---- tool registry (keep in sync with bin/collestro.js and install.ps1)
project_skills() {
  case "$1" in
    claude) echo ".claude/skills" ;;
    antigravity|zed) echo ".agents/skills" ;;
    kilo) echo ".kilo/skills" ;;
    opencode) echo ".opencode/skills" ;;
    cursor) echo ".cursor/skills" ;;
    windsurf) echo ".windsurf/skills" ;;
    cline) echo ".cline/skills" ;;
    roo) echo ".roo/skills" ;;
    copilot) echo ".github/skills" ;;
    gemini) echo ".gemini/skills" ;;
    codex) echo ".agents/skills" ;;
    continue|aider|universal) echo ".agents/skills" ;;
    *) return 1 ;;
  esac
}
global_skills() {
  case "$1" in
    claude) echo ".claude/skills" ;;
    antigravity) echo ".gemini/config/skills" ;;
    kilo) echo ".config/kilo/skills" ;;
    opencode) echo ".config/opencode/skills" ;;
    cursor) echo ".cursor/skills" ;;
    windsurf) echo ".config/devin/skills" ;;
    cline) echo ".cline/skills" ;;
    roo) echo ".roo/skills" ;;
    copilot) echo ".copilot/skills" ;;
    gemini) echo ".gemini/skills" ;;
    codex) echo ".codex/skills" ;;
    zed|universal) echo ".agents/skills" ;;
    *) return 1 ;;
  esac
}
instr_file()    { case "$1" in antigravity|kilo|opencode|cursor|windsurf|cline|roo|codex|zed|universal) echo "AGENTS.md";; copilot) echo ".github/copilot-instructions.md";; gemini) echo "GEMINI.md";; aider) echo "CONVENTIONS.md";; *) return 1;; esac; }
instr_router()  { case "$1" in copilot) echo "adapters/router-copilot.md";; gemini) echo "adapters/router-gemini.md";; aider) echo "adapters/router-conventions.md";; *) return 1;; esac; }
instr_global()  { case "$1" in antigravity) echo ".gemini/AGENTS.md";; kilo) echo ".config/kilo/AGENTS.md";; opencode) echo ".config/opencode/AGENTS.md";; windsurf) echo ".config/devin/AGENTS.md";; zed) echo ".config/zed/AGENTS.md";; copilot) echo ".copilot/copilot-instructions.md";; gemini) echo ".gemini/GEMINI.md";; *) return 1;; esac; }
is_native()     { case "$1" in claude|antigravity|kilo|opencode|cursor|windsurf|cline|roo|copilot|gemini|zed|universal) echo yes;; codex) echo global;; *) echo no;; esac; }
has_rules()     { case "$1" in cursor|windsurf|antigravity|continue) return 0;; *) return 1;; esac; }
rules_dest()    { case "$1" in cursor) echo ".cursor/rules";; windsurf) echo ".windsurf/rules";; antigravity) echo ".agents/rules";; continue) echo ".continue/rules";; esac; }

ALL_TOOLS="universal claude copilot gemini aider continue"
verify_hint() {
  case "$1" in
    claude) echo "run /skills in Claude Code - the 11 collestro skills should be listed" ;;
    gemini) echo "run \`gemini\` then /skills list - the collestro skills should appear" ;;
    *) echo "ask your agent: \"Which collestro skills are installed?\"" ;;
  esac
}

# ---- skill selection
ALL_SKILLS="$(cd "$REPO/skills" && ls -d collestro-*/ | sed 's:/$::' | sort | tr '\n' ' ')"
if [ -n "$SKILLS_WANT" ]; then
  SELECTED=""
  IFS=',' read -ra WANT <<< "$SKILLS_WANT"
  for s in "${WANT[@]}"; do
    s="$(echo "$s" | tr -d '[:space:]')"
    case " $ALL_SKILLS " in *" $s "*) SELECTED="$SELECTED $s" ;; *) echo "collestro: unknown skill \"$s\" (available: $ALL_SKILLS)" >&2; exit 1 ;; esac
  done
  SELECTED="${SELECTED# }"
else
  SELECTED="$ALL_SKILLS"
fi
USES_SUBSET=0
[ -n "$SKILLS_WANT" ] && USES_SUBSET=1

# filter generated skill-index rows + router bullet for subsets
filter_content() { # $1 = content with markers already substituted
  if [ "$USES_SUBSET" = "0" ]; then printf '%s' "$1"; return; fi
  printf '%s\n' "$1" | awk -v sel=" $SELECTED " '{
    if ($0 ~ /^\| `[^`]+` \|/) {
      line=$0; sub(/^\| `/,"",line); sub(/`.*/,"",line);
      if (index(sel, " " line " ") == 0) next;
    } else if ($0 ~ /\(the router\)/ && index(sel, " collestro-skills ") == 0) next;
    print
  }'
}

block_for() { # $1 = skills root for display -> emits marked block with token substituted
  local c; c="$(cat "$REPO/adapters/AGENTS-block.md")"
  c="${c//\[\[SKILLS_ROOT\]\]/$1}"
  filter_content "$c"
}
router_for() { # $1 = template rel path, $2 = skills root
  local c; c="$(cat "$REPO/$1")"
  c="${c//\[\[SKILLS_ROOT\]\]/$2}"
  c="$(filter_content "$c")"
  printf '<!-- collestro:begin v%s (installer-owned block) -->\n%s\n%s\n' "$VERSION" "$(printf '%s' "$c" | sed 's/[[:space:]]*$//')" "$END_MARK"
}

strip_block() { awk "/$BEGIN/{skip=1} !skip{print} /$END_MARK/{skip=0}" "$1"; }
merge_block() { # $1 = target file, $2 = block content
  local existed=0
  [ -f "$1" ] && [ -s "$1" ] && existed=1
  if [ "$DRYRUN" = "1" ]; then
    if [ "$existed" = "1" ]; then echo "  merge into $1 (marked collestro block)"; else echo "  create     $1"; fi
    return
  fi
  mkdir -p "$(dirname "$1")"
  if [ "$existed" = "1" ]; then
    strip_block "$1" > "$1.tmp"
    printf '\n%s\n' "$2" >> "$1.tmp"
    mv "$1.tmp" "$1"
    printf 'M %s\n' "$1"
  else
    printf '# AGENTS.md\n\n%s\n' "$2" > "$1"
    printf 'C %s\n' "$1"
  fi
}

PROJECT_DIR="${DIR:-$PWD}"
PROJECT_DIR="$(cd "$PROJECT_DIR" && pwd)"
manifest_path() {
  if [ "$SCOPE" = "global" ]; then echo "$HOME/.collestro/installed-global.list"
  else echo "$PROJECT_DIR/.collestro/installed-project.list"; fi
}

# ---- uninstall
if [ "$UNINSTALL" = "1" ]; then
  MP="$(manifest_path)"
  [ -f "$MP" ] || { echo "collestro: no install manifest at $MP — nothing to uninstall" >&2; exit 1; }
  if [ "$DRYRUN" = "1" ]; then
    echo "dry run — nothing was removed. Would remove:"
    awk -v t="$TOOL" -v s="$SCOPE" '
      /^# tool=/ { on = (t == "" || t == "all" || $0 ~ ("tool=" t " ")) && $0 ~ ("scope=" s " "); }
      on && /^[FMC] / { print "  - " substr($0, 3) }' "$MP"
    exit 0
  fi
  REMOVED=""
  while IFS= read -r line; do
    kind="${line%% *}" 
    target="${line#* }"
    if [ "$PROJECT_DIR" = "/" ]; then p="$target"; else p="$PROJECT_DIR/$target"; fi
    case "$target" in /*) p="$target" ;; esac
    [ -e "$p" ] || continue
    if [ "$kind" = "F" ]; then
      if [ -d "$p" ]; then rm -rf "$p"; REMOVED="$REMOVED  - $target/\n"; else rm -f "$p"; REMOVED="$REMOVED  - $target\n"; fi
    else
      stripped="$(strip_block "$p" | sed '/./,$!d' | sed -e :a -e '/^\n*$/{$d;N;ba' -e '}')"
      if [ -z "$stripped" ] || [ "$stripped" = "# AGENTS.md" ]; then rm -f "$p"; REMOVED="$REMOVED  - $target (created by collestro, empty after block removal)\n";
      else printf '%s\n' "$stripped" > "$p"; REMOVED="$REMOVED  - $target (block removed, file kept)\n"; continue
      fi
    fi
    # prune empty parents (bounded by the project root, or $HOME for global installs)
    prune_root="$PROJECT_DIR"
    [ "$SCOPE" = "global" ] && prune_root="$HOME"
    parent="$(dirname "$p")"
    while [ "$parent" != "$prune_root" ] && [ "${parent#"$prune_root"/}" != "$parent" ]; do
      rmdir "$parent" 2>/dev/null || break
      parent="$(dirname "$parent")"
    done
  done < <(awk -v t="$TOOL" -v s="$SCOPE" '
      /^# tool=/ { on = (t == "" || t == "all" || $0 ~ ("tool=" t " ")) && $0 ~ ("scope=" s " "); }
      on && /^[FMC] / { print }' "$MP")
  # rewrite manifest without the processed blocks
  TMPM="$(mktemp)"
  awk -v t="$TOOL" -v s="$SCOPE" '
    /^# tool=/ { on = (t == "" || t == "all" || $0 ~ ("tool=" t " ")) && $0 ~ ("scope=" s " "); if (!on) keep=1; else {keep=0; next} }
    /^[FMC] / { if (on) next; }
    { if (keep) print }
    /^# tool=/ { if (!on) print }' "$MP" > "$TMPM" 2>/dev/null || true
  if grep -q "^# tool=" "$TMPM"; then mv "$TMPM" "$MP"; else rm -f "$TMPM"; rm -rf "$(dirname "$MP")"; fi
  echo
  echo "Uninstalled:"
  printf '%b' "$REMOVED"
  exit 0
fi

# ---- install
TOOL_IDS="$TOOL"
[ "$TOOL" = "all" ] && TOOL_IDS="$ALL_TOOLS"
[ -n "$TOOL" ] || { echo "collestro: --tool is required (one of: claude antigravity kilo opencode cursor windsurf cline roo copilot gemini codex zed continue aider universal all) — try --help" >&2; exit 1; }

declare -a PLAN_FILES=()   # lines: "tree|dest" / "block|file" / "content|file"
plan_debug() { echo "$1"; }

if [ "$DRYRUN" = "1" ]; then echo "dry run — nothing was written. Plan (scope=$SCOPE):"; fi
MANIFEST_LINES=""
for id in $TOOL_IDS; do
  native="$(is_native "$id")"
  if [ "$SCOPE" = "global" ]; then
    gdir="$(global_skills "$id" || true)"
    [ -n "$gdir" ] || { echo "note: no global install for $id — skipping"; continue; }
    case "$gdir" in /*) ;; *) gdir="$HOME/$gdir" ;; esac  # registry paths are home-relative
    if [ "$native" != "no" ]; then
      if [ "$DRYRUN" = "1" ]; then echo "  copy tree  $REPO/skills  ->  $gdir"; else
        for s in $SELECTED; do mkdir -p "$gdir"; cp -R "$REPO/skills/$s" "$gdir/$s"; MANIFEST_LINES="$MANIFEST_LINES
F $gdir/$s"; done
      fi
    fi
    ginst="$(instr_global "$id" || true)"
    if [ -n "$ginst" ]; then
      case "$ginst" in /*) ;; *) ginst="$HOME/$ginst" ;; esac
      if router="$(instr_router "$id" || true)" && [ -n "$router" ]; then
        root_for_block="$gdir"
        block="$(router_for "$router" "~/$(global_skills "$id")")"
      else
        block="$(block_for "~/$(global_skills "$id")")"
      fi
      out="$(merge_block "$ginst" "$block")" && MANIFEST_LINES="$MANIFEST_LINES
$out"
    fi
    continue
  fi
  use_rules=0
  if [ "$MODE" = "rules" ] && has_rules "$id"; then use_rules=1; fi
  if [ "$native" = "no" ] && has_rules "$id"; then use_rules=1; fi
  pdir="$(project_skills "$id")"
  if [ "$use_rules" = "1" ]; then pdir=".agents/skills"; fi
  if [ "$native" != "no" ] || [ "$use_rules" = "1" ]; then
    if [ "$DRYRUN" = "1" ]; then echo "  copy tree  $REPO/skills  ->  $PROJECT_DIR/$pdir"; else
      for s in $SELECTED; do mkdir -p "$PROJECT_DIR/$pdir"; cp -R "$REPO/skills/$s" "$PROJECT_DIR/$pdir/$s"; MANIFEST_LINES="$MANIFEST_LINES
F $PROJECT_DIR/$pdir/$s"; done
    fi
  fi
  if [ "$use_rules" = "1" ]; then
    rdest="$(rules_dest "$id")"
    if [ "$DRYRUN" = "1" ]; then echo "  write      $PROJECT_DIR/$rdest/collestro-*.md(c) (rules adapters)"; else
      mkdir -p "$PROJECT_DIR/$rdest"
      for f in "$REPO/adapters/rules/$id/"*; do
        base="$(basename "$f")"; base="${base%.*}"
        case " $SELECTED " in *" $base "*)
          content="$(cat "$f")"; content="${content//\[\[SKILLS_ROOT\]\]/$pdir}"
          printf '%s\n' "$content" > "$PROJECT_DIR/$rdest/$(basename "$f")"
          MANIFEST_LINES="$MANIFEST_LINES
F $PROJECT_DIR/$rdest/$(basename "$f")"
        ;; esac
      done
    fi
  fi
  ifile="$(instr_file "$id" || true)"
  if [ -n "$ifile" ]; then
    if router="$(instr_router "$id" || true)" && [ -n "$router" ]; then
      out="$(merge_block "$PROJECT_DIR/$ifile" "$(router_for "$router" "$pdir")")"
    else
      out="$(merge_block "$PROJECT_DIR/$ifile" "$(block_for "$pdir")")"
    fi
    if [ "$DRYRUN" != "1" ]; then MANIFEST_LINES="$MANIFEST_LINES
$out"; fi
  fi
done

if [ "$DRYRUN" = "1" ]; then echo "dry run complete — nothing was written."; exit 0; fi

MP="$(manifest_path)"
mkdir -p "$(dirname "$MP")"
if [ -f "$MP" ]; then
  awk -v t="$TOOL" -v s="$SCOPE" '
    /^# tool=/ { on = ($0 ~ ("tool=" t " ")) && ($0 ~ ("scope=" s " ")); if (!on) { keep=1; print; } else keep=0; next }
    /^[FMC] / { if (!on) print; next }
    { if (keep && $0 !~ /^# tool=/) print }' "$MP" > "$MP.tmp"
  mv "$MP.tmp" "$MP"
fi
{
  printf '# tool=%s scope=%s skills=%s version=%s date=%s\n' "$TOOL" "$SCOPE" "$(echo "$SELECTED" | tr ' ' ',')" "$VERSION" "$(date +%F)"
  printf '%s\n' "$MANIFEST_LINES" | sed '/^$/d'
} >> "$MP"

echo
echo "Installed Collestro v$VERSION ($TOOL, scope=$SCOPE, $(echo $SELECTED | wc -w | tr -d ' ') skills):"
printf '%s\n' "$MANIFEST_LINES" | sed '/^$/d;s/^[FMC] /  + /'
echo
echo "Verify it works: $(verify_hint "$TOOL")"
[ "$CLONED" = "1" ] && echo "(repository was cloned to a temp directory for this install)"
echo "Uninstall anytime: ./install.sh --uninstall --tool $TOOL$( [ "$SCOPE" = "global" ] && echo ' --scope global' )"
