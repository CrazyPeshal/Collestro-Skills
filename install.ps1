#!/usr/bin/env pwsh
# Collestro installer (PowerShell) — same operations as bin/collestro.js and install.sh.
# Works on Windows PowerShell 5.1+ and PowerShell 7 (pwsh); needs git only when run outside a clone.
#
# Usage:
#   ./install.ps1 add --tool <id> [options]
#   ./install.ps1 --uninstall --tool <id> [options]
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
#   --help | --version

$ErrorActionPreference = 'Stop'
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$Repo = $ScriptDir
$Cloned = $false
if (-not (Test-Path (Join-Path $Repo 'skills/collestro-skills'))) {
  $Tmp = Join-Path ([System.IO.Path]::GetTempPath()) ("Collestro-" + [Guid]::NewGuid().ToString('N'))
  git clone --depth 1 https://github.com/CrazyPeshal/Collestro-Skills.git $Tmp | Out-Null
  if ($LASTEXITCODE -ne 0) { Write-Error 'collestro: git clone failed - run this from a clone of the repository'; exit 1 }
  $Repo = $Tmp
  $Cloned = $true
}

$ManifestJson = Get-Content -Raw (Join-Path $Repo 'manifest.json')
$Version = if ($ManifestJson -match '"version"\s*:\s*"([^"]+)"') { $Matches[1] } else { '0.0.0' }
$Begin = '<!-- collestro:begin'
$EndMark = '<!-- collestro:end -->'
$BlockRe = '(?s)<!-- collestro:begin.*?<!-- collestro:end -->\r?\n?'
$Utf8 = New-Object System.Text.UTF8Encoding($false)

# ---- tool registry (keep in sync with bin/collestro.js and install.sh)
$ProjectSkills = @{
  claude='.claude/skills'; antigravity='.agents/skills'; zed='.agents/skills'; kilo='.kilo/skills';
  opencode='.opencode/skills'; cursor='.cursor/skills'; windsurf='.windsurf/skills'; cline='.cline/skills';
  roo='.roo/skills'; copilot='.github/skills'; gemini='.gemini/skills'; codex='.agents/skills';
  continue='.agents/skills'; aider='.agents/skills'; universal='.agents/skills'
}
$GlobalSkills = @{
  claude='.claude/skills'; antigravity='.gemini/config/skills'; kilo='.config/kilo/skills';
  opencode='.config/opencode/skills'; cursor='.cursor/skills'; windsurf='.config/devin/skills';
  cline='.cline/skills'; roo='.roo/skills'; copilot='.copilot/skills'; gemini='.gemini/skills';
  codex='.codex/skills'; zed='.agents/skills'; universal='.agents/skills'
}
$InstrFile = @{
  antigravity='AGENTS.md'; kilo='AGENTS.md'; opencode='AGENTS.md'; cursor='AGENTS.md';
  windsurf='AGENTS.md'; cline='AGENTS.md'; roo='AGENTS.md'; codex='AGENTS.md'; zed='AGENTS.md';
  universal='AGENTS.md'; copilot='.github/copilot-instructions.md'; gemini='GEMINI.md'; aider='CONVENTIONS.md'
}
$InstrRouter = @{ copilot='adapters/router-copilot.md'; gemini='adapters/router-gemini.md'; aider='adapters/router-conventions.md' }
$InstrGlobal = @{
  antigravity='.gemini/AGENTS.md'; kilo='.config/kilo/AGENTS.md'; opencode='.config/opencode/AGENTS.md';
  windsurf='.config/devin/AGENTS.md'; zed='.config/zed/AGENTS.md'; copilot='.copilot/copilot-instructions.md';
  gemini='.gemini/GEMINI.md'
}
$NativeTools = @('claude','antigravity','kilo','opencode','cursor','windsurf','cline','roo','copilot','gemini','zed','universal')
$GlobalOnlyNative = @('codex')   # native folders documented at user level only
$RulesTools = @('cursor','windsurf','antigravity','continue')
$RulesDest = @{ cursor='.cursor/rules'; windsurf='.windsurf/rules'; antigravity='.agents/rules'; continue='.continue/rules' }
$AllTools = @('universal','claude','copilot','gemini','aider','continue')
$ToolIds = @('claude','antigravity','kilo','opencode','cursor','windsurf','cline','roo','copilot','gemini','codex','zed','continue','aider','universal')

function Is-Native([string]$Id) {
  if ($NativeTools -contains $Id) { return 'yes' }
  if ($GlobalOnlyNative -contains $Id) { return 'global' }
  return 'no'
}
function VerifyHint([string]$Id) {
  switch ($Id) {
    'claude' { 'run /skills in Claude Code - the 11 collestro skills should be listed' }
    'gemini' { 'run `gemini` then /skills list - the collestro skills should appear' }
    default  { 'ask your agent: "Which collestro skills are installed?"' }
  }
}

# ---- parse arguments (accepts --flag and -Flag spellings)
$Tool=''; $Scope='project'; $Dir=''; $SkillsWant=''; $Mode='native'; $DryRun=$false; $Uninstall=$false
$i = 0
while ($i -lt $args.Count) {
  $raw = '' + $args[$i]
  $a = $raw.ToLower() -replace '^-+',''
  switch -Exact ($a) {
    'add' { }
    'tool'      { if ($i+1 -ge $args.Count) { Write-Error 'collestro: --tool needs a value'; exit 1 }; $Tool = $args[$i+1]; $i++ }
    'scope'     { if ($i+1 -ge $args.Count) { Write-Error 'collestro: --scope needs a value'; exit 1 }; $Scope = $args[$i+1]; $i++ }
    'dir'       { if ($i+1 -ge $args.Count) { Write-Error 'collestro: --dir needs a value'; exit 1 }; $Dir = $args[$i+1]; $i++ }
    'skills'    { if ($i+1 -ge $args.Count) { Write-Error 'collestro: --skills needs a value'; exit 1 }; $SkillsWant = $args[$i+1]; $i++ }
    'mode'      { if ($i+1 -ge $args.Count) { Write-Error 'collestro: --mode needs a value'; exit 1 }; $Mode = $args[$i+1]; $i++ }
    'dry-run'   { $DryRun = $true }
    'uninstall' { $Uninstall = $true }
    'h' {
      Get-Content $PSCommandPath | Select-Object -Skip 1 -First 14 | ForEach-Object { $_ -replace '^#\s?','' }
      exit 0
    }
    'version' { Write-Output $Version; exit 0 }
    default { Write-Error "collestro: unknown argument: $raw (try --help)"; exit 1 }
  }
  $i++
}
if ($Scope -ne 'project' -and $Scope -ne 'global') { Write-Error 'collestro: --scope must be project|global'; exit 1 }
if ($Mode -ne 'native' -and $Mode -ne 'rules') { Write-Error 'collestro: --mode must be native|rules'; exit 1 }
if ($Tool -and $Tool -ne 'all' -and $ToolIds -notcontains $Tool) {
  Write-Error "collestro: --tool must be one of: $($ToolIds -join ' ') all"; exit 1
}
if (-not $Tool -and -not $Uninstall) {
  Write-Error "collestro: --tool is required (one of: $($ToolIds -join ' ') all) - try --help"; exit 1
}

# ---- skill selection
$AllSkills = Get-ChildItem (Join-Path $Repo 'skills') -Directory |
  Where-Object { $_.Name -like 'collestro-*' } |
  Sort-Object Name | Select-Object -ExpandProperty Name
$Selected = @()
if ($SkillsWant) {
  foreach ($s in $SkillsWant.Split(',')) {
    $s = $s.Trim()
    if ($AllSkills -notcontains $s) { Write-Error "collestro: unknown skill `"$s`" (available: $($AllSkills -join ' '))"; exit 1 }
    $Selected += $s
  }
} else { $Selected = $AllSkills }
$UsesSubset = [bool]$SkillsWant

# ---- content helpers (same semantics as install.sh / bin/collestro.js)
function Filter-Content([string]$Content) {
  if (-not $UsesSubset) { return $Content }
  $out = @()
  foreach ($line in ($Content -split "`n")) {
    if ($line -match '^\| `([^`]+)` \|') {
      if ($Selected -notcontains $Matches[1]) { continue }
    } elseif ($line.Contains('(the router)') -and ($Selected -notcontains 'collestro-skills')) { continue }
    $out += $line
  }
  return ($out -join "`n")
}
function Block-For([string]$SkillsRoot) {
  $c = Get-Content -Raw (Join-Path $Repo 'adapters/AGENTS-block.md')
  return Filter-Content ($c.Replace('[[SKILLS_ROOT]]', $SkillsRoot))
}
function Router-For([string]$TemplateRel, [string]$SkillsRoot) {
  $c = Get-Content -Raw (Join-Path $Repo $TemplateRel)
  $c = Filter-Content ($c.Replace('[[SKILLS_ROOT]]', $SkillsRoot))
  return "$Begin v$Version (installer-owned block) -->`n$($c.TrimEnd())`n$EndMark"
}
function Strip-Block([string]$Text) { return $Text -replace $BlockRe, '' }

function Merge-Block([string]$File, [string]$Block) {
  $existed = (Test-Path -LiteralPath $File) -and ((Get-Item -LiteralPath $File).Length -gt 0)
  if ($DryRun) {
    if ($existed) { Write-Output "  merge into $File (marked collestro block)" }
    else { Write-Output "  create     $File" }
    return ''
  }
  $dir = Split-Path -Parent $File
  if ($dir) { New-Item -ItemType Directory -Force -Path $dir | Out-Null }
  if ($existed) {
    $stripped = (Strip-Block (Get-Content -Raw -LiteralPath $File)).TrimEnd()
    [System.IO.File]::WriteAllText($File, $stripped + "`n`n" + $Block + "`n", $Utf8)
    Write-Output "M $File"
    return "M $File"
  }
  [System.IO.File]::WriteAllText($File, "# AGENTS.md`n`n" + $Block + "`n", $Utf8)
  Write-Output "C $File"
  return "C $File"
}

$ProjectDir = if ($Dir) { (Resolve-Path -LiteralPath $Dir).Path } else { (Get-Location).Path }
function Manifest-Path {
  if ($Scope -eq 'global') { Join-Path $HOME '.collestro/installed-global.list' }
  else { Join-Path $ProjectDir '.collestro/installed-project.list' }
}
function Abs-Home([string]$P) {
  if ([System.IO.Path]::IsPathRooted($P)) { return $P }
  return Join-Path $HOME $P
}

# ---- parse the manifest into tool-scoped blocks (shared format)
function Manifest-Blocks([string]$Path) {
  $blocks = @()
  if (-not (Test-Path -LiteralPath $Path)) { return $blocks }
  $cur = $null
  foreach ($l in (Get-Content -LiteralPath $Path)) {
    if ($l -like '# tool=*') { $cur = @{ header = $l; lines = @() }; $blocks += $cur }
    elseif ($cur -and $l -match '^[FMC] ') { $cur.lines += $l }
  }
  return $blocks
}
function Block-Selected($Block) {
  $h = $Block.header
  $toolOk = ($Tool -eq '') -or ($Tool -eq 'all') -or ($h -match ('tool=' + [regex]::Escape($Tool) + ' '))
  $scopeOk = $h -match ('scope=' + [regex]::Escape($Scope) + ' ')
  return $toolOk -and $scopeOk
}

# ---- uninstall
if ($Uninstall) {
  $MP = Manifest-Path
  if (-not (Test-Path -LiteralPath $MP)) { Write-Error "collestro: no install manifest at $MP - nothing to uninstall"; exit 1 }
  $blocks = @(Manifest-Blocks $MP)
  $selected = @($blocks | Where-Object { Block-Selected $_ })
  if (-not $selected.Count) { Write-Error "collestro: no manifest entries for tool=$Tool scope=$Scope"; exit 1 }
  if ($DryRun) {
    Write-Output 'dry run - nothing was removed. Would remove:'
    foreach ($b in $selected) { foreach ($l in $b.lines) { Write-Output ('  - ' + $l.Substring(2)) } }
    exit 0
  }
  $removed = @()
  $pruneRoot = if ($Scope -eq 'global') { $HOME } else { $ProjectDir }
  foreach ($b in $selected) {
    foreach ($line in $b.lines) {
      $kind = $line.Substring(0, 1)
      $target = $line.Substring(2)
      if (-not (Test-Path -LiteralPath $target)) { continue }
      if ($kind -eq 'F') {
        if (Test-Path -LiteralPath $target -PathType Container) {
          Remove-Item -Recurse -Force -LiteralPath $target
          $removed += "$target/"
        } else {
          Remove-Item -Force -LiteralPath $target
          $removed += $target
        }
        $parent = Split-Path -Parent $target
        while ($parent -and $parent.StartsWith($pruneRoot) -and $parent -ne $pruneRoot) {
          try { [System.IO.Directory]::Delete($parent) ; $parent = Split-Path -Parent $parent }
          catch { break }
        }
      } else {
        $stripped = (Strip-Block (Get-Content -Raw -LiteralPath $target)).Trim()
        if ($stripped -eq '' -or $stripped -eq '# AGENTS.md') {
          Remove-Item -Force -LiteralPath $target
          $removed += "$target (created by collestro, empty after block removal)"
          $parent = Split-Path -Parent $target
          while ($parent -and $parent.StartsWith($pruneRoot) -and $parent -ne $pruneRoot) {
            try { [System.IO.Directory]::Delete($parent) ; $parent = Split-Path -Parent $parent }
            catch { break }
          }
        } else {
          [System.IO.File]::WriteAllText($target, $stripped + "`n", $Utf8)
          $removed += "$target (block removed, file kept)"
        }
      }
    }
  }
  $kept = @($blocks | Where-Object { -not (Block-Selected $_) })
  if ($kept.Count) {
    $text = (($kept | ForEach-Object { "$($_.header)`n$($_.lines -join "`n")" }) -join "`n`n") + "`n"
    [System.IO.File]::WriteAllText($MP, $text, $Utf8)
  } else {
    Remove-Item -Recurse -Force -LiteralPath (Split-Path -Parent $MP)
  }
  Write-Output ''
  Write-Output 'Uninstalled:'
  foreach ($r in ($removed | Sort-Object -Unique)) { Write-Output ('  - ' + $r) }
  exit 0
}

# ---- install
$ToolIdsSel = if ($Tool -eq 'all') { $AllTools } else { @($Tool) }
if ($DryRun) { Write-Output "dry run - nothing was written. Plan (scope=$Scope):" }
$ManifestLines = @()

foreach ($id in $ToolIdsSel) {
  $nat = Is-Native $id
  if ($Scope -eq 'global') {
    $gdir = $GlobalSkills[$id]
    if (-not $gdir) { Write-Output "note: no global install for $id - skipping"; continue }
    $gdirAbs = Abs-Home $gdir
    if ($nat -ne 'no') {
      if ($DryRun) { Write-Output "  copy tree  $Repo/skills  ->  $gdirAbs" }
      else {
        foreach ($s in $Selected) {
          New-Item -ItemType Directory -Force -Path $gdirAbs | Out-Null
          Copy-Item -Recurse -Force (Join-Path $Repo "skills/$s") (Join-Path $gdirAbs $s)
          $ManifestLines += "F $gdirAbs/$s"
        }
      }
    }
    $ginst = $InstrGlobal[$id]
    if ($ginst) {
      $ginstAbs = Abs-Home $ginst
      $routerT = $InstrRouter[$id]
      if ($routerT) { $block = Router-For $routerT ('~/' + $gdir) } else { $block = Block-For ('~/' + $gdir) }
      $out = Merge-Block $ginstAbs $block
      if ($out) { $ManifestLines += $out }
    }
    continue
  }

  # ---- project scope
  $useRules = $false
  if (($Mode -eq 'rules') -and ($RulesTools -contains $id)) { $useRules = $true }
  if (($nat -eq 'no') -and ($RulesTools -contains $id)) { $useRules = $true }
  $pdir = $ProjectSkills[$id]
  if ($useRules) { $pdir = '.agents/skills' }
  if (($nat -ne 'no') -or $useRules) {
    $pdirAbs = Join-Path $ProjectDir $pdir
    if ($DryRun) { Write-Output "  copy tree  $Repo/skills  ->  $pdirAbs" }
    else {
      foreach ($s in $Selected) {
        New-Item -ItemType Directory -Force -Path $pdirAbs | Out-Null
        Copy-Item -Recurse -Force (Join-Path $Repo "skills/$s") (Join-Path $pdirAbs $s)
        $ManifestLines += "F $pdirAbs/$s"
      }
    }
  }
  if ($useRules) {
    $rdestAbs = Join-Path $ProjectDir $RulesDest[$id]
    if ($DryRun) { Write-Output "  write      $rdestAbs/collestro-*.md(c) (rules adapters)" }
    else {
      New-Item -ItemType Directory -Force -Path $rdestAbs | Out-Null
      foreach ($f in (Get-ChildItem (Join-Path $Repo "adapters/rules/$id") -File)) {
        $base = [System.IO.Path]::GetFileNameWithoutExtension($f.Name)
        if ($Selected -notcontains $base) { continue }   # honor --skills subset
        $content = (Get-Content -Raw $f.FullName).Replace('[[SKILLS_ROOT]]', $pdir)
        [System.IO.File]::WriteAllText((Join-Path $rdestAbs $f.Name), $content, $Utf8)
        $ManifestLines += "F $(Join-Path $rdestAbs $f.Name)"
      }
    }
  }
  $ifile = $InstrFile[$id]
  if ($ifile) {
    $routerT = $InstrRouter[$id]
    if ($routerT) { $block = Router-For $routerT $pdir } else { $block = Block-For $pdir }
    $out = Merge-Block (Join-Path $ProjectDir $ifile) $block
    if ($out) { $ManifestLines += $out }
  }
}

if ($DryRun) { Write-Output 'dry run complete - nothing was written.'; exit 0 }

$MP = Manifest-Path
New-Item -ItemType Directory -Force -Path (Split-Path -Parent $MP) | Out-Null
$kept = @((Manifest-Blocks $MP) | Where-Object { -not (Block-Selected $_) })
$text = ''
if ($kept.Count) {
  $text = (($kept | ForEach-Object { "$($_.header)`n$($_.lines -join "`n")" }) -join "`n`n") + "`n`n"
}
$body = ($ManifestLines | Where-Object { $_ }) -join "`n"
$header = "# tool=$Tool scope=$Scope skills=$($Selected -join ',') version=$Version date=$(Get-Date -Format yyyy-MM-dd)"
[System.IO.File]::WriteAllText($MP, ($text + $header + "`n" + $body + "`n") -replace "`n{3,}", "`n`n", $Utf8)

Write-Output ''
Write-Output "Installed Collestro v$Version ($Tool, scope=$Scope, $($Selected.Count) skills):"
foreach ($l in ($ManifestLines | Where-Object { $_ })) { Write-Output ('  + ' + $l.Substring(2)) }
Write-Output ''
Write-Output "Verify it works: $(VerifyHint $Tool)"
if ($Cloned) { Write-Output '(repository was cloned to a temp directory for this install)' }
$suffix = if ($Scope -eq 'global') { ' --scope global' } else { '' }
Write-Output "Uninstall anytime: ./install.ps1 --uninstall --tool $Tool$suffix"
