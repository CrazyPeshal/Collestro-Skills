#!/usr/bin/env python3
"""Generate Capability Atlas data from the repository's research notes.

The notes under skills/*/sources/ are the evidence base. This tool extracts
specific, sourced statements, normalizes them into capability entries, scores
them, deduplicates, balances categories, and writes four shards plus the
per-source assignment budgets.

It is a development tool, not part of the runtime package. Run from the repo
root:

    python3 scripts/generate-capabilities.py
    node scripts/build-capabilities.mjs
"""
import glob
import json
import math
import re
from collections import Counter, defaultdict

TARGET = 1000
SHARDS = 4
CATEGORY_CAP = 120
CATEGORY_FLOOR = 12
REPO_CAP = 26

# ---------------------------------------------------------------- source data


def read_json(path):
    with open(path, encoding="utf-8") as fh:
        return json.load(fh)


source_doc = read_json("capabilities/sources.json")
sources = source_doc["sources"]
compatible = {s["repo"] for s in sources if s["license_status"] == "compatible"}
source_meta = {s["repo"]: s for s in sources}
redirect = {s["brief_repo"]: s["repo"] for s in sources if s.get("brief_repo")}

PRIOR = {
    "collestro-skills (meta / agent methodology)": "agent-methodology",
    "collestro-secure": "security",
    "collestro-ship": "release",
    "collestro-build / collestro-review (testing, tooling, data)": "testing",
    "collestro-design (UI/UX, motion, components)": "ux",
    "collestro-web (frontend and backend frameworks)": "performance",
    "collestro-ai": "ai-ml",
    "collestro-android": "mobile",
}


ALL_REPOS = set(source_meta) | set(redirect)
TOKEN = re.compile(r"github\.com/([A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+)|`([A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+)`")


def find_repo(lines, start, limit=12):
    for j in range(start, min(start + limit, len(lines))):
        for m in TOKEN.finditer(lines[j]):
            raw = (m.group(1) or m.group(2) or "").rstrip(".,;)")
            resolved = redirect.get(raw, raw)
            if resolved in ALL_REPOS:
                return resolved
    return None


def parse_blocks():
    blocks = []
    for path in sorted(glob.glob("skills/*/sources/*.md")):
        lines = open(path, encoding="utf-8").read().splitlines()
        i = 0
        while i < len(lines):
            line = lines[i]
            repo = None
            level = 0
            h2 = re.match(r"^##\s+\d+\.\s+(.+)$", line)
            h3 = re.match(r"^###\s+(.+)$", line)
            if h2:
                level = 2
                repo = find_repo(lines, i + 1, 30)
            elif h3:
                repo = find_repo(lines, i + 1, 12)
                level = 3 if repo else 0
            if level:
                end = len(lines)
                for j in range(i + 1, len(lines)):
                    if level == 2 and re.match(r"^##\s+", lines[j]):
                        end = j
                        break
                    if level == 3 and re.match(r"^#{1,3}\s+", lines[j]):
                        end = j
                        break
                if repo:
                    blocks.append((repo, path, line.lstrip("#").strip(), lines[i + 1:end]))
                i = end
                continue
            i += 1
    return blocks


def collect_items(body):
    """Return (section, text, kind) for bullets, table rows and prose paragraphs."""
    out = []
    section = None
    current = None

    def flush():
        nonlocal current
        if current:
            out.append((section, current, "bullet"))
            current = None

    for line in body:
        if line.startswith("### ") or line.startswith("#### "):
            flush()
            section = line.split(" ", 1)[1].strip()
            continue
        m = re.match(r"^\s*(?:[-*]|\d+\.)\s+(.*)$", line)
        if m:
            flush()
            current = m.group(1).strip()
            continue
        if not line.strip() or line.startswith(("```", "#", "<", ">")):
            flush()
            continue
        if line.startswith("|"):
            flush()
            if re.match(r"^\|[\s|:-]+\|$", line.strip()):
                continue
            cells = [c.strip() for c in line.strip().strip("|").split("|")]
            if len(cells) >= 2:
                field = cells[0].strip()
                value = " ".join(c for c in cells[1:] if c).strip()
                key = field.lower()
                if value and key not in ("field", "value", "---", "url", "status", "license", "stars", "about description", "repository",
                        "description", "about", "homepage", "community", "releases", "contributing", "docs",
                        "documentation", "support", "contact", "security policy", "platforms", "language"):
                    if key.startswith("what to adopt"):
                        out.append((section, value, "adopt"))
                    elif key.startswith("caution"):
                        out.append((section, f"Avoid {value}", "caution"))
                    elif key.startswith("what it is"):
                        continue
                    else:
                        out.append((section, f"{field}: {value}", "table"))
            continue
        if current:
            current += " " + line.strip()
        else:
            for sentence in re.split(r"(?<=[.!?])\s+(?=[A-Z(])", line.strip()):
                if len(sentence) >= 45:
                    out.append((section, sentence, "prose"))
    flush()
    return out


# ---------------------------------------------------------------- transforms

MARKERS = re.compile(r"\[(?:R|G|D|repo|pub|derived|standard|inferred|author)\]", re.I)
LINK = re.compile(r"\[([^\]]+)\]\([^)]+\)")
SPACE = re.compile(r"\s+")
BAD = re.compile(
    r"\b(README|tarball|archive entries|page sidebar|fetched|star count|stars|"
    r"copyright|the repository is|this file|table of contents|verified in this pass|"
    r"not verified|lorem ipsum|status legend)\b",
    re.I,
)
STOP_TAIL = {"a", "an", "and", "as", "at", "be", "but", "by", "for", "from", "in",
             "into", "is", "it", "its", "of", "on", "or", "over", "per", "so", "than", "and",
             "about", "across", "against", "between", "during", "through", "toward", "under",
             "that", "the", "their", "then", "there", "these", "this", "to", "under",
             "via", "when", "which", "while", "with", "without", "your"}


def clean(text):
    text = MARKERS.sub(" ", text)
    text = LINK.sub(r"\1", text)
    text = text.replace("**", "").replace("__", "").replace("`", "")
    text = re.sub(r"^\s*(?:[-*]|\d+\.)\s+", "", text)
    text = SPACE.sub(" ", text).strip()
    return text


def trim(text, limit=272):
    if len(text) <= limit:
        return text
    window = text[:limit]
    sentence = max(window.rfind(". "), window.rfind("! "), window.rfind("? "))
    if sentence >= 120:
        return window[:sentence + 1]
    cut = max(window.rfind("; "), window.rfind(", "), window.rfind(" "))
    if cut < 80:
        cut = limit
    return window[:cut].rstrip(" ,;:") + "…"


def summarize(text):
    text = clean(text)
    text = re.sub(r"^(?:Collestro|AI) mapping:\s*", "", text, flags=re.I)
    text = re.sub(r"^mapping:\s*", "", text, flags=re.I)
    text = re.sub(r"^Pattern [A-Z0-9]+:\s*", "", text)
    text = re.sub(r"^Good pattern:\s*", "", text, flags=re.I)
    text = re.sub(r"^Bad pattern:\s*", "", text, flags=re.I)
    text = SPACE.sub(" ", text).strip(" -;:")
    if not text:
        return ""
    text = text[0].upper() + text[1:]
    text = trim(text)
    if not text.endswith((".", "!", "?", "…")):
        text += "."
    return text


def first_sentence(text):
    m = re.match(r"(.+?[.!?])(?:\s|$)", text)
    return m.group(1) if m else text


def title_case(text):
    small = {"a", "an", "and", "as", "at", "but", "by", "for", "from", "in", "into",
             "nor", "of", "on", "or", "over", "per", "the", "to", "via", "with", "vs"}
    words = re.findall(r"[A-Za-z0-9][A-Za-z0-9_+./-]*", text)
    out = []
    for i, w in enumerate(words):
        if w.isupper() and len(w) > 1:
            out.append(w)
        elif i > 0 and w.lower() in small:
            out.append(w.lower())
        else:
            out.append(w[:1].upper() + w[1:])
    return " ".join(out)


LEAD = re.compile(
    r"^(?:Prefer|Adopt|Reach for|Use|Treat|Keep|Consider|Remember|Note|"
    r"Common mistake|Mistake|Anti-pattern|Caution|Good pattern|Bad pattern)\b[\s:,-]*",
    re.I,
)
NEG_LEAD = re.compile(r"^(Do not|Don't|Never|Avoid|No)\b[\s:,-]*", re.I)
CLAUSE = re.compile(r"^(When|If|While|Because|Since|Unless|For|Before|After)\b[^,]{0,90},\s*", re.I)
PRONOUN = re.compile(r"^(It|This|That|They|These|Those)\s+(?:is|are|was|were|as|means|does|do|can|should|must)\s+", re.I)


def core_phrase(text):
    text = first_sentence(text)
    text = re.split(r"\s*[;:]\s*", text, maxsplit=1)[0]
    neg = ""
    m = NEG_LEAD.match(text)
    if m:
        neg = "Do Not " if m.group(1).lower() in ("do not", "don't") else m.group(1).title() + " "
        text = text[m.end():]
    text = LEAD.sub("", text)
    text = CLAUSE.sub("", text)
    text = PRONOUN.sub("", text)
    words = text.split()
    while words and words[-1].lower().strip(".,;:") in STOP_TAIL:
        words.pop()
    return neg + " ".join(words)


def make_name(summary, section, attempt=0):
    phrase = core_phrase(summary)
    words = phrase.split()
    limit = 7 + attempt
    words = words[:limit]
    while words and words[-1].lower().strip(".,;:") in STOP_TAIL:
        words.pop()
    name = title_case(" ".join(words)).strip(" .,:;!?()[]")
    name = re.sub(r"^(?:They|It|This|That|These|Those|We|You)\s+(?:Cover|Covers|Mean|Means|Is|Are|Was|Were|Include|Includes|Define|Defines|Provide|Provides|Show|Shows|Give|Gives|Treat|Treats|Make|Makes|Let|Lets|Allow|Allows|Require|Requires|Expect|Expects|Use|Uses|Apply|Applies|Handle|Handles|Support|Supports|State|States)\s+", "", name)
    tail = {"E.g", "Eg", "I.e", "Ie", "Etc", "Per", "Into", "About", "Across", "Against", "Between",
            "During", "Through", "Toward", "Under", "Not", "No", "Also", "Even", "Still", "Just", "Only"}
    parts = name.split()
    while parts and parts[-1] in tail:
        parts.pop()
    name = " ".join(parts)
    if name:
        name = name[0].upper() + name[1:]
    if len(name) > 86:
        name = name[:86].rsplit(" ", 1)[0]
    if name[:1].isdigit() or not name[:1].isalpha():
        return ""
    if len(name.split()) < 2 or re.search(r"[….]|\.\.\.$|'s$", name):
        return ""
    if len(words) < 2:
        return ""
    return name


VERIFY = {
    "security": "Reproduce the failure or attack locally, apply the control, and show the blocked request with its denial.",
    "accessibility": "Complete the flow with keyboard only and a screen reader; confirm focus order, names, and state match the rule.",
    "testing": "Run the affected suite before and after; confirm the new test fails on the old behavior and passes on the fix.",
    "observability": "Trigger the failure in staging and confirm the log, metric, or trace names the cause without reading source.",
    "release": "Run the rollout and the rollback in staging; record the observed state, duration, and recovery path.",
    "mobile": "Run the flow on the oldest supported Android version and a low-memory device; confirm the documented behavior.",
    "ai-ml": "Run the evaluation set and compare pass rate, cost, and latency against the recorded baseline.",
    "data": "Run the change on a representative dataset; confirm constraints, indexes, and rollback behave as documented.",
    "performance": "Measure the affected path before and after with the project's benchmark or profiler; record the delta.",
    "automation": "Run the pipeline from a clean checkout; confirm it fails on a deliberate defect and passes on the fix.",
    "ux": "Test the flow with a first-time user; confirm the documented outcome is reachable without an explanation.",
    "architecture": "Write the decision record with options, trade-offs, and one reversible slice; verify the slice in code.",
    "dx": "Run the command or setup from a clean checkout and confirm the documented output and exit code.",
    "agent-methodology": "Run the task twice in a fresh session; confirm the same evidence, gate outcome, and cited capability ID.",
}

CATEGORY_RULES = [
    ("security", r"\b(security|auth|injection|xss|csrf|secret|token|encrypt|tls|rbac|permission|vulnerab|sanitiz|threat|trust boundary|credential|oauth|csp|least privilege)\b"),
    ("accessibility", r"\b(accessib|a11y|aria|keyboard|focus|screen reader|contrast|reduced motion|semantic|wcag|announce)\b"),
    ("testing", r"\b(test|assert|fixture|mock|coverage|regression|e2e|unit test|snapshot|fuzz|pytest|junit|cypress|playwright|vitest)\b"),
    ("observability", r"\b(log|metric|trace|span|alert|monitor|telemetry|dashboard|instrumentation|opentelemetry|prometheus)\b"),
    ("release", r"\b(deploy|rollout|rollback|release|canary|version|semantic version|changelog|go/no-go|incident|ship)\b"),
    ("mobile", r"\b(android|kotlin|compose|activity|fragment|lifecycle|viewmodel|gradle|mobile)\b"),
    ("ai-ml", r"\b(llm|model|inference|embedding|vector|retrieval|rag|prompt|agent|token|training|gpu|transformer|quantiz|finetun)\b"),
    ("data", r"\b(database|sql|query|schema|migration|transaction|index|postgres|sqlite|redis|mongo|storage|warehouse)\b"),
    ("performance", r"\b(performance|latency|cache|bundle|render|memo|throughput|memory|profil|benchmark|n\+1|slow|speed)\b"),
    ("automation", r"\b(automat|lint|format|script|workflow|hook|pipeline|ci\b|github actions|pre-commit)\b"),
    ("ux", r"\b(user|ux|ui|interaction|animation|motion|layout|design|component|color|typography|copy|empty state|loading state)\b"),
    ("architecture", r"\b(architecture|module|boundary|layer|interface|contract|dependency|api design|separation|decoupl|state management)\b"),
    ("dx", r"\b(developer|cli|tooling|config|documentation|onboarding|error message|repository|build|install)\b"),
    ("agent-methodology", r"\b(agent|skill|prompt|context|planning|review|delegat|workflow|eval|verification|evidence)\b"),
]


def classify(text, repo):
    prior = PRIOR.get(source_meta[repo]["group"], "architecture")
    low = text.lower()
    scores = Counter()
    scores[prior] += 1
    for category, pattern in CATEGORY_RULES:
        hits = len(re.findall(pattern, low))
        if hits:
            scores[category] += hits * 2
    best = max(scores.values())
    winners = [c for c, n in scores.items() if n == best]
    return prior if prior in winners else sorted(winners)[0]


def score(text, category):
    low = text.lower()
    value = 3
    if category in {"security", "accessibility", "testing", "release", "data"}:
        value += 1
    if re.search(r"\b(must|never|always|failure|fail|danger|risk|critical|production|breaking)\b", low):
        value += 1
    value = max(2, min(5, value))

    complexity = 2
    if re.search(r"\b(pipeline|architecture|migration|distributed|multi|integration|state|cache|concurrency|schema|module)\b", low):
        complexity += 1
    if re.search(r"\b(infrastructure|kubernetes|training|compiler|cluster|framework|protocol|database)\b", low):
        complexity += 1
    complexity = max(1, min(5, complexity))

    risk = 2
    if category in {"security", "data"}:
        risk += 2
    elif category in {"release", "accessibility", "ai-ml", "mobile"}:
        risk += 1
    if re.search(r"\b(production|data loss|secret|user data|breaking|irreversible)\b", low):
        risk += 1
    risk = max(1, min(5, risk))

    fit = 5 if category in {"security", "accessibility", "testing", "release", "data", "mobile", "ai-ml", "agent-methodology"} else 4
    effort = "S" if complexity <= 2 else ("M" if complexity == 3 else "L")
    return value, complexity, risk, fit, effort


TAG_LEXICON = {
    "focus": "focus", "keyboard": "keyboard", "aria": "aria", "screen reader": "screen-reader",
    "contrast": "contrast", "accessib": "accessibility", "semantic": "semantics",
    "cache": "caching", "latency": "latency", "bundle": "bundles", "render": "rendering",
    "memory": "memory", "throughput": "throughput", "gpu": "gpu", "benchmark": "benchmark",
    "token": "tokens", "embedding": "embeddings", "vector": "vectors", "retrieval": "retrieval",
    "inference": "inference", "model": "models", "prompt": "prompts", "agent": "agents",
    "test": "testing", "assert": "assertions", "fixture": "fixtures", "regression": "regression",
    "log": "logging", "metric": "metrics", "trace": "tracing", "alert": "alerting",
    "monitor": "monitoring", "telemetry": "telemetry",
    "secret": "secrets", "auth": "auth", "permission": "permissions", "rbac": "rbac",
    "injection": "injection", "sanitiz": "sanitization", "encrypt": "encryption",
    "tls": "tls", "csrf": "csrf", "xss": "xss", "vulnerab": "vulnerabilities",
    "deploy": "deployment", "rollout": "rollout", "rollback": "rollback", "release": "release",
    "pipeline": "pipeline", "migration": "migrations", "schema": "schema",
    "query": "queries", "sql": "sql", "database": "database", "index": "indexes",
    "transaction": "transactions", "module": "modules", "boundary": "boundaries",
    "interface": "interfaces", "contract": "contracts", "dependency": "dependencies",
    "api": "api", "design": "design", "component": "components", "animation": "animation",
    "motion": "motion", "layout": "layout", "color": "color", "type": "typography",
    "cli": "cli", "config": "configuration", "document": "documentation",
    "error": "errors", "android": "android", "compose": "compose", "kotlin": "kotlin",
    "lifecycle": "lifecycle", "state": "state", "offline": "offline",
    "concurren": "concurrency", "queue": "queues", "stream": "streams",
}
STOPWORDS = {"this", "that", "with", "from", "into", "when", "then", "than", "have",
             "must", "should", "only", "also", "each", "they", "their", "there", "which",
             "what", "will", "your", "more", "most", "some", "such", "does", "make",
             "using", "used", "use", "same", "very", "just", "like", "over", "under"}


def tags_for(text, category):
    low = text.lower()
    tags = []
    for needle, tag in TAG_LEXICON.items():
        if needle in low and tag not in tags:
            tags.append(tag)
    if category not in tags:
        tags.append(category)
    for word in re.findall(r"[a-z][a-z0-9-]{4,}", low):
        if len(tags) >= 5:
            break
        if word in STOPWORDS or word in tags:
            continue
        tags.append(word)
    return tags[:5]


KEEP_SECTION = re.compile(r"(enforce|pattern|law|principle|verification|mistake|rule|checklist|caution|anti|practice|configuration|usage|verif)", re.I)
DESCRIPTIVE = re.compile(r"(what it is|how to apply|cross-reference|status|legend|table of contents)", re.I)
CODEISH = re.compile(r"(#\s|\{\}|=>|==|\|\||kubectl |docker |sum\(|curl |npm |pip |import |function\(|</?[a-z]+>|^\s*[a-z_]+:\s*\S+)", re.I)
DANGLING = re.compile(r"\b(and|or|of|to|with|for|from|in|on|by|as|at|the|a|an|per|into|than|via)\.$", re.I)
QUOTED = re.compile(r'^["“]')


def make_entry(repo, path, section, text, kind):
    section = section or ""
    if kind == "prose" and not (KEEP_SECTION.search(section) and not DESCRIPTIVE.search(section)):
        return None
    raw = clean(text)
    if raw[:1] in ('"', "'", "(", ")", "-", "|", ">", "#", "`"):
        return None
    summary = summarize(text)
    IMPERATIVE = re.compile(r"^(?:keep|use|verify|check|add|set|run|prefer|adopt|ensure|make|write|read|pin|test|review|document|avoid|never|do)\b", re.I)
    if kind == "adopt" and not summary.lower().startswith(("adopt", "keep", "use", "prefer")):
        summary = "Adopt " + summary
    elif kind == "caution" and not IMPERATIVE.match(summary):
        summary = "Avoid " + summary
    minimum = 45
    if len(summary) < minimum:
        return None
    if BAD.search(summary):
        return None
    if summary.count(" — ") > 2:
        return None
    if len(summary.split()) < 6:
        return None
    if DANGLING.search(summary):
        return None
    if QUOTED.search(summary):
        return None
    if CODEISH.search(raw):
        return None
    if summary.count('"') % 2 == 1:
        return None
    if summary.count("(") != summary.count(")"):
        return None
    if re.match(r"^(It|This|That) means\b", summary, re.I):
        summary = re.sub(r"^(It|This|That) means\s*", "", summary, flags=re.I)
        summary = summary[0].upper() + summary[1:] if summary else summary
    category = PRIOR.get(source_meta[repo]["group"], "architecture") if kind in ("adopt", "caution") else classify(summary, repo)
    name = make_name(summary, section)
    if len(name) < 3:
        return None
    value, complexity, risk, fit, effort = score(summary, category)
    return {
        "slug": re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-"),
        "name": name,
        "category": category,
        "source": repo,
        "summary": summary,
        "evidence": f"{path} §{section or repo}",
        "tags": tags_for(summary, category),
        "value": value,
        "complexity": complexity,
        "risk": risk,
        "fit": fit,
        "effort": effort,
        "verification": VERIFY[category],
        "_kind": kind,
        "_section": section or "",
        "_score": value * 3 + fit + (1 if kind == "bullet" else 0),
    }


def unique_name(entry, names, attempt=0):
    base = make_name(entry["summary"], entry["_section"], attempt)
    candidate = base
    suffix = 0
    while candidate.lower() in names:
        suffix += 1
        if suffix > 3:
            short = entry["source"].split("/")[1]
            candidate = f"{base} ({short}{'' if suffix == 4 else ' ' + str(suffix)})"
        else:
            candidate = make_name(entry["summary"], entry["_section"], attempt + suffix)
        if len(candidate) > 86:
            candidate = candidate[:86].rsplit(" ", 1)[0]
    return candidate


# ---------------------------------------------------------------- generation


def main():
    blocks = parse_blocks()
    by_repo = defaultdict(list)
    for repo, path, heading, body in blocks:
        if repo in compatible:
            by_repo[repo].append((path, heading, body))

    raw = []
    for repo, group in by_repo.items():
        for path, heading, body in group:
            for section, text, kind in collect_items(body):
                section = section or heading
                parts = [text]
                if kind == "bullet" and "; " in text:
                    clauses = [c.strip() for c in text.split("; ")]
                    if len(clauses) >= 2 and all(len(c) >= 55 for c in clauses):
                        parts = clauses
                for part in parts:
                    entry = make_entry(repo, path, section, part, kind)
                    if entry:
                        raw.append(entry)

    best = {}
    for entry in raw:
        key = re.sub(r"[^a-z0-9]+", " ", entry["summary"].lower()).strip()
        if key not in best or entry["_score"] > best[key]["_score"]:
            best[key] = entry
    pool = list(best.values())

    # Near-duplicates: first nine significant words.
    seen = set()
    unique = []
    for entry in sorted(pool, key=lambda e: (-e["_score"], e["source"], e["name"])):
        key = " ".join(re.findall(r"[a-z0-9]+", entry["summary"].lower())[:9])
        if key in seen:
            continue
        seen.add(key)
        unique.append(entry)

    # Per-repo cap first, then a soft second pass.
    per_repo = Counter()
    selected, deferred = [], []
    for entry in unique:
        if per_repo[entry["source"]] < REPO_CAP:
            per_repo[entry["source"]] += 1
            selected.append(entry)
        else:
            deferred.append(entry)
    for entry in deferred:
        if len(selected) >= TARGET:
            break
        if per_repo[entry["source"]] >= REPO_CAP + 10:
            continue
        per_repo[entry["source"]] += 1
        selected.append(entry)

    # Category balance: keep the best per category up to the cap, then backfill.
    by_cat = defaultdict(list)
    for entry in selected:
        by_cat[entry["category"]].append(entry)
    kept, overflow = [], []
    for category, items in by_cat.items():
        items.sort(key=lambda e: (-e["_score"], -e["value"], e["source"]))
        kept.extend(items[:CATEGORY_CAP])
        overflow.extend(items[CATEGORY_CAP:])
    # Backfill round-robin across categories so one category cannot dominate.
    queues = defaultdict(list)
    for entry in overflow:
        queues[entry["category"]].append(entry)
    for items in queues.values():
        items.sort(key=lambda e: (-e["_score"], -e["value"]))
    order_cats = [c for c, _ in CATEGORY_RULES]
    while len(kept) < TARGET and any(queues.values()):
        for category in order_cats:
            if len(kept) >= TARGET:
                break
            if queues[category]:
                kept.append(queues[category].pop(0))
    if len(kept) > TARGET:
        kept.sort(key=lambda e: (-e["_score"], -e["value"], e["source"]))
        kept = kept[:TARGET]

    # Category floor: move the best-matching entries from overfull categories.
    counts = Counter(e["category"] for e in kept)
    for category in [c for c, _ in CATEGORY_RULES]:
        while counts[category] < CATEGORY_FLOOR:
            donors = [e for e in kept if e["category"] != category and counts[e["category"]] > CATEGORY_FLOOR + 10]
            if not donors:
                break
            pattern = dict(CATEGORY_RULES)[category]
            donor = max(donors, key=lambda e: (len(re.findall(pattern, e["summary"].lower())), e["_score"]))
            counts[donor["category"]] -= 1
            donor["category"] = category
            donor["verification"] = VERIFY[category]
            donor["tags"] = tags_for(donor["summary"], category)
            counts[category] += 1

    if len(kept) < TARGET:
        raise SystemExit(f"not enough capabilities: {len(kept)} < {TARGET}")

    # Unique names and slugs.
    names, slugs, final = set(), set(), []
    for entry in sorted(kept, key=lambda e: (e["source"], -e["_score"], e["name"])):
        name = unique_name(entry, names)
        slug = re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")
        if slug in slugs:
            continue
        names.add(name.lower())
        slugs.add(slug)
        entry["name"] = name
        entry["slug"] = slug
        final.append(entry)

    if len(final) < TARGET:
        raise SystemExit(f"not enough unique capabilities: {len(final)} < {TARGET}")
    final = final[:TARGET]

    # Order for readable shards: domain group, then source, then score.
    order = {s["repo"]: i for i, s in enumerate(sources)}
    domain_order = {"agent-methodology": 0, "security": 1, "release": 2, "testing": 3,
                    "ux": 4, "performance": 5, "ai-ml": 6, "mobile": 7}
    final.sort(key=lambda e: (domain_order.get(PRIOR.get(source_meta[e["source"]]["group"], ""), 9),
                              order.get(e["source"], 999), -e["_score"], e["name"]))
    chunk = math.ceil(len(final) / SHARDS)
    for shard in range(SHARDS):
        rows = final[shard * chunk:(shard + 1) * chunk]
        clean_rows = [{k: v for k, v in row.items() if not k.startswith("_")} for row in rows]
        with open(f"capabilities/data/shard-{shard + 1}.json", "w", encoding="utf-8") as fh:
            json.dump(clean_rows, fh, indent=2, ensure_ascii=False)
            fh.write("\n")
        print(f"shard-{shard + 1}: {len(clean_rows)}")

    # Assignment budgets mirror the generated data exactly.
    per_source = Counter(e["source"] for e in final)
    shard_repos = defaultdict(list)
    for shard in range(SHARDS):
        for repo in sorted({e["source"] for e in final[shard * chunk:(shard + 1) * chunk]}):
            shard_repos[shard + 1].append(repo)
    assigned = set()
    for shard, repos in shard_repos.items():
        rows = []
        for repo in repos:
            if repo in assigned:
                continue
            assigned.add(repo)
            meta = source_meta[repo]
            rows.append({
                "repo": repo,
                "url": meta["url"],
                "group": meta["group"],
                "license": meta["license"],
                "license_status": meta["license_status"],
                "attribution_required": meta["attribution_required"],
                "evidence_files": meta["evidence_files"],
                "entry_count": per_source[repo],
            })
        with open(f"capabilities/assignments/shard-{shard}.json", "w", encoding="utf-8") as fh:
            json.dump({"shard": shard, "entries": sum(r["entry_count"] for r in rows), "repos": rows}, fh, indent=2)
            fh.write("\n")

    print("categories:", dict(Counter(e["category"] for e in final)))
    print("sources:", len(per_source), "of", len(compatible))
    print("kinds:", dict(Counter(e["_kind"] for e in final)))
    print("min/max per source:", min(per_source.values()), max(per_source.values()))


if __name__ == "__main__":
    main()
