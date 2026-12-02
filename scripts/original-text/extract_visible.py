"""
Extract the VISIBLE text of an ISWMM PDF as Markdown.

- Text comes from the PDF's own text layer (exact characters and numbers),
  but a line is kept only if OCR of the rendered page confirms it is visible.
  This drops hidden text (covered draft text, notes) that pdftotext would include.
- Exact duplicate lines at the same position are dropped (duplicated text layers).
- Lines repeated on many pages (running headers/footers) are dropped.
- Headings are detected from font size/bold; paragraphs reflowed.

usage: python3 -I extract_visible.py <pdf-id> <first-page> <last-page> > out.md
       (writes a JSON stats line to stderr)
"""
import difflib
import json
import os
import re
import statistics
import sys

import pymupdf

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PDF = os.path.join(HERE, "src", "pdf")
OCR = os.environ.get("OCR_DIR", os.path.join(HERE, "ocr"))
URL = "https://www.iowadnr.gov/media/{id}/download?inline#page={p}"

TOKEN = re.compile(r"[A-Za-z]{3,}|\d+(?:\.\d+)?")


def norm_tokens(s):
    return [t.lower() for t in TOKEN.findall(s)]


PRIVATE = re.compile("[\ue000-\uf8ff\ufffd]")


def escape_md(s):
    s = PRIVATE.sub("", s)
    s = s.replace("\\", "\\\\")
    for ch in "*_`[]$":
        s = s.replace(ch, "\\" + ch)
    s = s.replace("<", "&lt;").replace(">", "&gt;").replace("{", "&#123;").replace("}", "&#125;")
    s = s.replace("|", "&#124;")
    s = re.sub(r"^(\s*)([#+=!:-])", r"\1\\\2", s)
    s = re.sub(r"^(\s*\d+)([.)])(\s)", r"\1\\\2\3", s)
    return s.strip()


BULLET = re.compile(r"^\s*([\u2022\u25aa\u25cf\u2013\u25e6\uf0b7\uf0a7\u00b7]|o(?=\s))\s*")
NEWPARA = re.compile(r"^\s*(\d{1,2}[.)]\s|[A-Z][.)]\s|[ivx]{1,4}[.)]\s|Step \d|Where:|Note:|NOTE)")


def is_heading(text, size, bold, body):
    return len(text) < 90 and (size >= body + 1.5 or (bold and len(text) < 70 and not text.endswith(".")))


def render_block(ls, body):
    texts = [l["text"] for l in ls]
    avg = sum(len(t) for t in texts) / len(texts)
    # table-like blocks: many short lines with no bullets -> keep line breaks
    if len(ls) >= 4 and avg < 30 and not any(BULLET.match(t) for t in texts):
        return ["  \n".join(escape_md(t) for t in texts), ""]
    paras = []  # list of [kind, text, size, bold]
    pending_bullet = False
    prev = None
    for l in ls:
        t = l["text"].strip()
        if BULLET.fullmatch(t) or t in ("\u2022", "o"):
            pending_bullet = True
            prev = l
            continue
        m = BULLET.match(t)
        gap = prev is not None and (l["bbox"][1] - prev["bbox"][3]) > 0.6 * l["size"]
        heading = is_heading(t, l["size"], l["bold"], body) and len(ls) > 1
        if pending_bullet or m:
            paras.append(["li", t[m.end():] if m else t, l["size"], l["bold"]])
        elif heading or NEWPARA.match(t) or gap or not paras:
            paras.append(["h" if heading else "p", t, l["size"], l["bold"]])
        else:
            last = paras[-1]
            if last[0] == "h":
                paras.append(["p", t, l["size"], l["bold"]])
            elif last[1].endswith("-") and t[:1].islower():
                last[1] = last[1][:-1] + t
            else:
                last[1] = last[1] + " " + t
        pending_bullet = False
        prev = l
    out = []
    for kind, t, size, bold in paras:
        if kind == "h" or (len(paras) == 1 and is_heading(t, size, bold, body)):
            level = "####" if size >= body + 3 else "#####"
            out += [f"{level} {escape_md(t)}", ""]
        elif kind == "li":
            out += [f"- {escape_md(t)}", ""]
        else:
            out += [escape_md(t), ""]
    return out


def main():
    fid, first, last = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
    doc = pymupdf.open(os.path.join(PDF, fid))
    last = min(last, doc.page_count)

    pages = []
    sizes = []
    for pno in range(first - 1, last):
        page = doc[pno]
        d = page.get_text("dict", sort=True)
        lines = []
        for b in d["blocks"]:
            if b.get("type") != 0:
                continue
            for ln in b["lines"]:
                text = "".join(sp["text"] for sp in ln["spans"]).strip()
                if not text:
                    continue
                size = max(sp["size"] for sp in ln["spans"])
                bold = all((sp["flags"] & 16) or "Bold" in sp["font"] or "Black" in sp["font"]
                           for sp in ln["spans"] if sp["text"].strip())
                lines.append({"text": text, "size": round(size, 1), "bold": bold,
                              "bbox": ln["bbox"], "block": b["number"]})
                sizes += [round(size, 1)] * len(text)
        pages.append((pno + 1, page.rect, lines))

    body = statistics.median(sizes) if sizes else 10

    # running headers / footers
    def key(t):
        return re.sub(r"\d+", "#", t.lower()).strip()
    counts = {}
    for _, _, lines in pages:
        for k in {key(l["text"]) for l in lines}:
            counts[k] = counts.get(k, 0) + 1
    n = len(pages)
    repeated = {k for k, c in counts.items() if n >= 4 and c >= max(3, 0.4 * n) and len(k) < 120}

    stats = {"id": fid, "pages": n, "lines": 0, "kept": 0, "hidden_dropped": 0, "dup_dropped": 0,
             "header_dropped": 0, "no_ocr_pages": 0}
    out = []
    for pnum, rect, lines in pages:
        ocr_path = os.path.join(OCR, fid, f"{pnum}.txt")
        ocr_text = open(ocr_path, encoding="utf-8", errors="ignore").read() if os.path.exists(ocr_path) else None
        if ocr_text is None:
            stats["no_ocr_pages"] += 1
        ocr_tokens = set(norm_tokens(ocr_text or ""))
        ocr_list = list(ocr_tokens)

        def visible(text):
            toks = norm_tokens(text)
            if not toks:
                return True
            if ocr_text is None:
                return False
            hit = 0
            for t in toks:
                if t in ocr_tokens:
                    hit += 1
                elif len(t) >= 5 and not t[0].isdigit() and difflib.get_close_matches(t, ocr_list, n=1, cutoff=0.8):
                    hit += 1
            return hit / len(toks) >= 0.5

        kept = []
        seen = []
        for l in lines:
            stats["lines"] += 1
            if key(l["text"]) in repeated:
                stats["header_dropped"] += 1
                continue
            dup = False
            for s in seen:
                if s["text"] == l["text"]:
                    a, b = pymupdf.Rect(s["bbox"]), pymupdf.Rect(l["bbox"])
                    inter = (a & b).get_area()
                    if inter > 0.5 * min(a.get_area() or 1, b.get_area() or 1):
                        dup = True
                        break
            if dup:
                stats["dup_dropped"] += 1
                continue
            if not visible(l["text"]):
                stats["hidden_dropped"] += 1
                continue
            seen.append(l)
            kept.append(l)
        stats["kept"] += len(kept)
        kept = [l for l in kept if PRIVATE.sub("", l["text"]).strip()]
        if not kept:
            continue
        leaders = sum(1 for l in kept if re.search(r"\.{5,}", l["text"]))
        if leaders >= 4 and leaders >= 0.25 * len(kept):
            out.append(f"*[PDF page {pnum}]({URL.format(id=fid, p=pnum)}): table of contents, not imported.*")
            out.append("")
            continue

        out.append(f"*[PDF page {pnum}]({URL.format(id=fid, p=pnum)})*")
        out.append("")
        # group into paragraphs by block
        groups = []
        for l in kept:
            if groups and groups[-1][0] == l["block"]:
                groups[-1][1].append(l)
            else:
                groups.append((l["block"], [l]))
        # runs of 4+ short single-line blocks are labels inside a figure or table
        i = 0
        while i < len(groups):
            j = i
            while j < len(groups) and len(groups[j][1]) <= 2 and len(" ".join(l["text"] for l in groups[j][1])) < 45 \
                    and not BULLET.match(groups[j][1][0]["text"]):
                j += 1
            if j - i >= 4:
                labels = "; ".join(escape_md(" ".join(l["text"] for l in g[1])) for g in groups[i:j])
                out.append(f"*(Figure or table text: {labels})*")
                out.append("")
                i = j
                continue
            ls = groups[i][1]
            i += 1
            out.extend(render_block(ls, body))
    sys.stdout.write("\n".join(out).rstrip() + "\n")
    sys.stderr.write(json.dumps(stats) + "\n")


if __name__ == "__main__":
    main()
