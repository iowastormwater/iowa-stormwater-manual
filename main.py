"""
Macros for the ISWMM web manual (mkdocs-macros-plugin).

Single sources of truth (edit these, never the copies on pages):
  data/pages.yml        page number, status, former numbers, source PDFs
  data/sources.yml      original DNR files
  data/values/*.yml     design values (every number a criterion depends on)
  data/conflicts.yml    contradictions between original chapters
  data/glossary.yml     glossary terms (also drive hover definitions)

Use on a page:
  {{ v('gw_separation_ft') }}        -> "4 ft", linked to the register, flagged if unresolved
  {{ v('wq_rainfall_in', 'value') }} -> "1.25" (number only)
"""
import glob
import html
import json
import os

import yaml

ROOT = os.path.dirname(os.path.abspath(__file__))
PDF_URL = "https://www.iowadnr.gov/media/{id}/download?inline"

STATUS_INFO = {
    "current": ("Current", "Committee-updated content exists. The web text must keep its ideas; it may be streamlined."),
    "partly-updated": ("Partly updated", "Some of the source was updated after 2009; the rest is legacy."),
    "legacy": ("Legacy", "Carried over from the 2009 manual and scheduled for update. Where it conflicts with a current chapter, the current chapter governs."),
    "draft": ("Draft", "New or revised content for review. Not adopted."),
    "planned": ("Planned", "No source content exists yet. This page is an outline."),
}
WEB_INFO = {
    "outline": "Web page is an outline only. Read the original PDF for the full text.",
    "imported": "The original text is pulled in, unedited, below the outline. It has not been converted or checked yet.",
    "converted": "Converted for the web; awaiting committee review.",
    "reviewed": "Converted and approved.",
}


def _load(path, default):
    full = os.path.join(ROOT, path)
    if not os.path.exists(full):
        return default
    with open(full, encoding="utf-8") as f:
        data = yaml.safe_load(f)
    return default if data is None else data


def _load_values():
    values = {}
    for path in sorted(glob.glob(os.path.join(ROOT, "data", "values", "*.yml"))):
        with open(path, encoding="utf-8") as f:
            items = yaml.safe_load(f) or []
        for item in items:
            vid = item["id"]
            if vid in values:
                raise ValueError(f"Duplicate design value id '{vid}' in {path}")
            item["_file"] = os.path.relpath(path, ROOT)
            values[vid] = item
    return values


def _fmt_number(x):
    if isinstance(x, float):
        s = f"{x:,.4f}".rstrip("0").rstrip(".")
        return s
    if isinstance(x, int):
        return f"{x:,}" if abs(x) >= 10000 else str(x)
    return str(x)


def _fmt_value(item):
    val = item.get("value")
    if val is None:
        return "[under review]"
    units = item.get("units") or ""
    txt = _fmt_number(val)
    if units in ("%",):
        return f"{txt}%"
    return f"{txt} {units}".strip()


def _write_abbreviations(glossary):
    """Glossary terms become hover definitions on every page (abbr extension)."""
    lines = ["<!-- Generated from data/glossary.yml by main.py. Do not edit. -->", ""]
    for term in glossary:
        hover = term.get("hover") or term.get("definition", "")
        hover = " ".join(str(hover).split())
        if len(hover) > 220:
            hover = hover[:217].rstrip() + "..."
        for label in [term["term"]] + list(term.get("abbreviations", [])):
            if term.get("hover_enabled", True) and label:
                lines.append(f"*[{label}]: {hover}")
    out = os.path.join(ROOT, "includes", "glossary-abbreviations.md")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    with open(out, "w", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")


def define_env(env):
    pages = _load("data/pages.yml", {})
    sources = _load("data/sources.yml", {})
    values = _load_values()
    conflicts = _load("data/conflicts.yml", [])
    glossary = _load("data/glossary.yml", [])
    glossary = sorted(glossary, key=lambda t: t["term"].lower())
    _write_abbreviations([t for t in glossary if t.get("hover_enabled", True)])

    # pages whose content has not been updated: highlighted yellow in the menu (see overrides/main.html)
    env.conf["extra"]["not_updated_pages"] = [
        "/" + p.replace("index.md", "").replace(".md", "/") for p, m in pages.items()
        if m.get("status") in ("legacy", "planned", "partly-updated")]

    conflicts_by_id = {c["id"]: c for c in conflicts}

    # ---------- helpers ----------
    def rel(target):
        """Link from the current page to a site path like 'reference/design-values/'."""
        url = env.page.url if env.page else ""
        depth = url.count("/") if url else 0
        return "../" * depth + target

    def md(target):
        """Markdown link from the current page's source file to another source file (MkDocs checks these)."""
        here = os.path.dirname(env.page.file.src_path) if env.page else ""
        return os.path.relpath(target, here or ".").replace(os.sep, "/")

    def pdf_link(sid):
        s = sources.get(str(sid), {})
        title = s.get("title", f"File {sid}")
        issued = s.get("issued")
        label = f"{title}" + (f" ({issued})" if issued else "")
        return f"[{label}]({PDF_URL.format(id=sid)})"

    def page_sections(meta):
        return set(str(x).split(" ")[0] for x in meta.get("formerly", []))

    def conflicts_for_meta(meta):
        secs = page_sections(meta)
        path = env.page.file.src_path if env.page else ""
        out = []
        for c in conflicts:
            csecs = set(str(s) for s in c.get("sections", []))
            if c.get("decision"):
                continue
            if (secs & csecs) or path in c.get("pages", []):
                out.append(c)
        return out

    # ---------- page header and footer ----------
    @env.macro
    def v(vid, part="display"):
        """Insert a design value from data/values/*.yml."""
        if vid not in values:
            raise KeyError(f"Unknown design value id '{vid}'. Add it to data/values/*.yml")
        item = values[vid]
        if part == "value":
            return _fmt_number(item.get("value"))
        if part == "units":
            return item.get("units", "")
        status = item.get("status", "adopted")
        text = _fmt_value(item)
        title = item.get("name", vid)
        if status == "conflict" and item.get("conflict") in conflicts_by_id:
            c = conflicts_by_id[item["conflict"]]
            alts = "; ".join(f"{a.get('value')} ({a.get('where')})" for a in c.get("values", []))
            title += f". UNDER REVIEW ({c['id']}): {alts}"
        elif status == "proposed":
            title += " (proposed value)"
        title = html.escape(title, quote=True)
        mark = ' <span class="dv-flag" aria-hidden="true">!</span>' if status == "conflict" else ""
        return (f'<a class="dv dv-{status}" href="{rel("reference/design-values/")}#{vid}" '
                f'title="{title}">{html.escape(text)}{mark}</a>')

    @env.macro
    def page_banner():
        path = env.page.file.src_path
        meta = pages.get(path)
        if not meta:
            return ""
        status = meta.get("status", "legacy")
        label, desc = STATUS_INFO.get(status, (status, ""))
        web = meta.get("web", "outline")
        parts = [f'<div class="iswmm-status iswmm-status--{status}" markdown>']
        num = meta.get("number")
        parts.append(f'<span class="iswmm-status__label">{label}</span>'
                     + (f' <span class="iswmm-status__num">Section {num}</span>' if num else ""))
        parts.append("")
        parts.append(f"{desc} {WEB_INFO.get(web, '')}")
        if meta.get("formerly"):
            parts.append("")
            parts.append("**Formerly:** " + ", ".join(str(x) for x in meta["formerly"]))
        if meta.get("sources"):
            parts.append("")
            parts.append("**Original source:** " + "; ".join(pdf_link(s) for s in meta["sources"]))
        parts.append("</div>")
        parts.append("")
        return "\n".join(parts)

    @env.macro
    def open_issues():
        path = env.page.file.src_path
        meta = pages.get(path)
        if not meta:
            return ""
        found = conflicts_for_meta(meta)
        if not found:
            return ""
        out = ["", f'??? note "Draft review: {len(found)} open item{"s" if len(found) != 1 else ""} for this page"', "",
               "    The original chapters disagree on these points, and each needs a committee decision. "
               "They are tracked in the [contradictions register](" + md("reference/contradictions.md") + ").", ""]
        for c in found:
            out.append(f"    - **[{c['id']}]({md('reference/contradictions.md')}#{c['id'].lower()})**: {c['topic']}. "
                       + "; ".join(f"{a.get('value')} ({a.get('where')})" for a in c.get("values", [])))
        return "\n".join(out) + "\n"

    # ---------- registers ----------
    @env.macro
    def values_table(group=None):
        rows = ["| ID | Design value | Value | Status | Applies to | Source |",
                "| --- | --- | --- | --- | --- | --- |"]
        items = sorted(values.values(), key=lambda i: (i.get("group", ""), i["id"]))
        current_group = None
        out = []
        for item in items:
            if group and item.get("group") != group:
                continue
            if item.get("group") != current_group:
                if out:
                    out.append("")
                current_group = item.get("group")
                out.append(f"### {current_group or 'Other'}")
                out.append("")
                out.extend(rows)
            status = item.get("status", "adopted")
            badge = f'<span class="dv-badge dv-badge--{status}">{status}</span>'
            if status == "conflict" and item.get("conflict"):
                badge += f' [{item["conflict"]}]({md("reference/contradictions.md")}#{item["conflict"].lower()})'
            applies = ", ".join(str(a) for a in item.get("applies_to", []))
            out.append(f'| <span id="{item["id"]}"></span>`{item["id"]}` | {item.get("name","")} '
                       f'| **{_fmt_value(item)}** | {badge} | {applies} | {item.get("source","")} |')
        return "\n".join(out) + "\n"

    @env.macro
    def conflicts_table():
        order = ["criteria", "rainfall data", "policy", "calculation error", "terminology", "cross-reference", "other"]
        open_ = [c for c in conflicts if not c.get("decision")]
        fixes = [c for c in conflicts if c.get("decision") and c.get("resolved_by") == "fix"]
        done = [c for c in conflicts if c.get("decision") and c.get("resolved_by") != "fix"]
        out = ["| Category | Decision needed | Fix during conversion | Resolved | Total |", "| --- | --- | --- | --- | --- |"]
        cats = sorted({c.get("category", "other") for c in conflicts}, key=lambda k: order.index(k) if k in order else 99)
        for k in cats:
            o = sum(1 for c in open_ if c.get("category", "other") == k)
            f_ = sum(1 for c in fixes if c.get("category", "other") == k)
            d = sum(1 for c in done if c.get("category", "other") == k)
            out.append(f"| {k.capitalize()} | {o} | {f_} | {d} | {o + f_ + d} |")
        out.append(f"| **Total** | **{len(open_)}** | **{len(fixes)}** | **{len(done)}** | **{len(conflicts)}** |\n")

        def entry(c):
            r = [f'### {c["id"]}: {c["topic"]} {{ #{c["id"].lower()} }}\n']
            secs = ", ".join(str(s) for s in c.get("sections", []))
            r.append(f"**Severity:** {c.get('severity', '')} &nbsp; **Original sections:** {secs}\n")
            r.append("| Value or text found | Where |\n| --- | --- |")
            for a in c.get("values", []):
                r.append(f"| {a.get('value','')} | {a.get('where','')} |")
            r.append("")
            dec = c.get("decision")
            if dec:
                r.append(f"**Decision:** {dec}\n")
            elif c.get("recommendation"):
                r.append(f"**Recommendation:** {c['recommendation']}\n")
            linked = [vid for vid, it in values.items() if it.get("conflict") == c["id"]]
            if linked:
                r.append("**Design values affected:** " + ", ".join(
                    f"[`{vid}`]({md('reference/design-values.md')}#{vid})" for vid in linked) + "\n")
            if not dec:
                r.append("**Decision:** _Pending._\n")
            return r

        out.append("## Open: decisions needed\n")
        out.append("These are disagreements between current (committee-updated) chapters, between a chapter "
                   "and the design spreadsheets or templates, or on topics only the older chapters cover (so "
                   "there is no newer chapter to default to). Each needs a committee decision.\n")
        for k in cats:
            items = [c for c in open_ if c.get("category", "other") == k]
            if items:
                out.append(f'<h3 class="cat-heading">{k.capitalize()} ({len(items)})</h3>\n')
                for c in items:
                    out.extend(entry(c))
        out.append("## Fix during conversion\n")
        out.append("Calculation errors, broken cross-references and spreadsheet bugs in the newer material. "
                   "They need correcting, not a decision: each will be fixed when its page is converted (and "
                   "shown in a Correction box), or when a web calculator replaces the spreadsheet.\n")
        out.append('??? note "Show items to fix"\n')
        for c in fixes:
            out.extend("    " + line if line else "" for line in "\n".join(entry(c)).split("\n"))
        out.append("")
        out.append("## Resolved\n")
        out.append("Resolved by the project lead's rule (2026-12-02): where an older (2009-era) chapter "
                   "disagrees with a newer committee-updated chapter, the newer chapter governs. Errors that "
                   "exist only in older chapters are superseded and will be replaced when those chapters are "
                   "converted. Kept here as a record.\n")
        out.append('??? note "Show resolved items"\n')
        for c in done:
            out.extend("    " + line if line else "" for line in "\n".join(entry(c)).split("\n"))
        return "\n".join(out)

    @env.macro
    def status_dashboard():
        counts = {}
        for meta in pages.values():
            counts[meta.get("status")] = counts.get(meta.get("status"), 0) + 1
        out = ["| Source status | Pages |", "| --- | --- |"]
        for k, (label, _) in STATUS_INFO.items():
            out.append(f"| {label} | {counts.get(k, 0)} |")
        out.append("")
        out.append("| Section | Page | Source status | Web page | Formerly |")
        out.append("| --- | --- | --- | --- | --- |")
        for path, meta in pages.items():
            label = STATUS_INFO.get(meta.get("status"), (meta.get("status"), ""))[0]
            url = md(path)
            out.append(f"| {meta.get('number','')} | [{meta.get('title')}]({url}) | "
                       f'<span class="dv-badge dv-badge--{meta.get("status")}">{label}</span> | '
                       f"{meta.get('web')} | {', '.join(str(x) for x in meta.get('formerly', []))} |")
        return "\n".join(out) + "\n"

    @env.macro
    def section_lookup():
        rows = []
        for path, meta in pages.items():
            for old in meta.get("formerly", []):
                rows.append((str(old), meta, path))
        rows.sort(key=lambda r: [int(p) if p.isdigit() else p for p in r[0].replace("-", ".").replace(" ", ".").split(".")] if r[0][0].isdigit() else [999, r[0]])
        out = ["| Old section | Now | Page |", "| --- | --- | --- |"]
        for old, meta, path in rows:
            url = md(path)
            out.append(f"| {old} | {meta.get('number','')} | [{meta.get('title')}]({url}) |")
        return "\n".join(out) + "\n"

    @env.macro
    def pdf_table():
        out = ["| File | Issued | Format |", "| --- | --- | --- |"]
        for sid, s in sources.items():
            out.append(f"| [{s['title']}]({PDF_URL.format(id=sid)}) | {s.get('issued','')} | {s.get('format','')} |")
        return "\n".join(out) + "\n"

    @env.macro
    def glossary_page():
        out = []
        letters = sorted({t["term"][0].upper() for t in glossary})
        out.append(" · ".join(f"[{L}](#{L.lower()})" for L in letters) + "\n")
        current = None
        for t in glossary:
            L = t["term"][0].upper()
            if L != current:
                current = L
                out.append(f"\n## {L} {{ #{L.lower()} }}\n")
            abbr = f" ({', '.join(t['abbreviations'])})" if t.get("abbreviations") else ""
            out.append(f"**{t['term']}**{abbr}")
            out.append(f": {t.get('definition','')}")
            if t.get("source"):
                out.append(f"    *Source: {t['source']}*")
            out.append("")
        return "\n".join(out) + "\n"

    @env.macro
    def values_json(*ids):
        data = {}
        for vid in ids:
            it = values[vid]
            data[vid] = {"value": it.get("value"), "units": it.get("units"), "status": it.get("status"),
                         "name": it.get("name")}
        return f'<script>window.ISWMM_VALUES = Object.assign(window.ISWMM_VALUES || {{}}, {json.dumps(data)});</script>'

    @env.macro
    def committee_review_register():
        """List every item highlighted for committee review (class "cr") and every proposed design value."""
        import re, glob
        from markdown.extensions.toc import slugify
        def plain(t):
            t = re.sub(r"\{\{.*?\}\}", "[value]", t)
            t = re.sub(r"<[^>]+>", "", t)
            t = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", t)
            t = re.sub(r"[*_`]|:material-[a-z-]+:", "", t)
            return " ".join(t.split())
        rows, n = [], 0
        for path in sorted(glob.glob("docs/**/*.md", recursive=True)):
            src = os.path.relpath(path, "docs").replace(os.sep, "/")
            if src.startswith(("review/", "archive/")):
                continue
            text = open(path, encoding="utf-8").read()
            if "cr" not in text:
                continue
            lines = text.split("\n")
            title, heading, hid, items = src, "", "", []
            i = 0
            while i < len(lines):
                line = lines[i]
                h = re.match(r"^(#{1,4}) (.+)", line)
                if h:
                    if h.group(1) == "#" and title == src:
                        title = plain(h.group(2))
                    else:
                        heading = plain(re.sub(r"\{.*?\}$", "", h.group(2)))
                        # an explicit id such as { #wetlands } replaces the generated anchor
                        m_id = re.search(r"\{[^}]*#([\w-]+)[^}]*\}\s*$", h.group(2))
                        hid = m_id.group(1) if m_id else ""
                a = re.match(r'^\s*(?:!!!|\?\?\?\+?) [\w-]+ (?:[\w-]+ )*cr(?: [\w-]+)*(?: "(.*)")?', line)
                if a:
                    items.append((heading, hid, plain(a.group(1) or "(box)")))
                for mm in re.finditer(r'class="cr"[^>]*>', line):
                    # text after the tag, up to the closing tag (may span lines)
                    rest = line[mm.end():]
                    j = i
                    while "</span>" not in rest and "</div>" not in rest and j + 1 < len(lines) and j - i < 12:
                        j += 1
                        rest += " " + lines[j]
                    rest = re.split(r"</span>|</div>", rest)[0]
                    items.append((heading, hid, plain(rest)))
                i += 1
            if not items:
                continue
            page_url = md(src)
            for heading, hid, excerpt in items:
                n += 1
                ex = excerpt if len(excerpt) <= 220 else excerpt[:217].rsplit(" ", 1)[0] + "..."
                anchor = (f"#{hid}" if hid else f"#{slugify(heading, '-')}") if heading and "[value]" not in heading else ""
                link = f"[{title}]({page_url}{anchor})"
                where = link + (f"<br><small>{heading}</small>" if heading else "")
                rows.append(f"| {n} | {where} | {ex.replace('|', '/')} |")
        out = [f"**{n} highlighted items** on the pages, and "
               f"**{sum(1 for x in values.values() if x.get('status') == 'proposed')} proposed design values**.", "",
               "## Highlighted text", "", "| # | Page | Item |", "|---|---|---|"] + rows
        out += ["", "## Proposed design values", "",
                "Shown in the same purple wherever they are used. Values that disagree between chapters are in the "
                f"[contradictions register]({md('reference/contradictions.md')}) instead.", "",
                "| Value | Proposed | Source and notes |", "|---|---|---|"]
        for vid, x in sorted(values.items(), key=lambda kv: kv[1].get("name", kv[0]).lower()):
            if x.get("status") != "proposed":
                continue
            note = " ".join(str(s) for s in (x.get("source"), x.get("notes")) if s).replace("|", "/").replace("\n", " ")
            out.append(f"| {x.get('name', vid)} | {html.escape(_fmt_value(x))} | {note} |")
        return "\n".join(out)

    @env.macro
    def counts():
        return {"values": len(values), "conflicts": len(conflicts), "glossary": len(glossary),
                "pages": len(pages),
                "unresolved": sum(1 for c in conflicts if not c.get("decision")),
                "resolved": sum(1 for c in conflicts if c.get("decision") and c.get("resolved_by") != "fix"),
                "fixes": sum(1 for c in conflicts if c.get("resolved_by") == "fix")}


def on_pre_page_macros(env):
    """Add the status banner under the H1 and the open-issues list at the end of every page."""
    md = env.markdown
    if env.page.file.src_path.startswith("index.md"):
        return
    lines = md.split("\n")
    for i, line in enumerate(lines):
        if line.startswith("# "):
            lines.insert(i + 1, "\n{{ page_banner() }}\n")
            break
    else:
        lines.insert(0, "{{ page_banner() }}\n")
    env.markdown = "\n".join(lines) + "\n\n{{ open_issues() }}\n"


def on_post_build(env):
    """Publish the design values register as JSON for calculators (assets/data/design-values.json)."""
    values = _load_values()
    out = {"generated": __import__("datetime").date.today().isoformat(),
           "note": "Design values from the ISWMM web edition register (data/values/*.yml).",
           "values": {vid: {k: v for k, v in item.items() if not k.startswith("_")} for vid, item in values.items()}}
    site_dir = env.conf["site_dir"]
    path = os.path.join(site_dir, "assets", "data", "design-values.json")
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(out, f, separators=(",", ":"), default=str)
