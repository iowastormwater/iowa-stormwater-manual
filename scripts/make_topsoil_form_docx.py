"""Build the Word version of the topsoil management plan form.

Numbers come from data/values/*.yml, the same as the web page
(docs/tools/topsoil-management-plan.md), so rerun this after changing a value:

    pip install python-docx pyyaml
    python3 scripts/make_topsoil_form_docx.py

Writes docs/assets/downloads/topsoil-management-plan-form.docx.
"""
import glob
import os

import yaml
from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "docs", "assets", "downloads", "topsoil-management-plan-form.docx")
PAGE_URL = "Tools > Topsoil management plan"  # replaced with the page address when mkdocs.yml has site_url
BLUE = RGBColor(0x2A, 0x3E, 0x92)

values = {}
for path in sorted(glob.glob(os.path.join(ROOT, "data", "values", "*.yml"))):
    with open(path, encoding="utf-8") as f:
        for item in yaml.safe_load(f) or []:
            values[item["id"]] = item

with open(os.path.join(ROOT, "mkdocs.yml"), encoding="utf-8") as f:
    for line in f:
        if line.startswith("site_url:"):
            PAGE_URL = line.split(":", 1)[1].strip().strip("'\"").rstrip("/") + "/tools/topsoil-management-plan/"


def num(vid):
    x = values[vid]["value"]
    if isinstance(x, float):
        return f"{x:,.4f}".rstrip("0").rstrip(".")
    return str(x)


def v(vid):
    units = values[vid].get("units") or ""
    return f"{num(vid)} {units}".strip() if units != "%" else f"{num(vid)}%"


doc = Document()
sec = doc.sections[0]
sec.page_width, sec.page_height = Inches(8.5), Inches(11)
for side in ("left_margin", "right_margin", "top_margin", "bottom_margin"):
    setattr(sec, side, Inches(0.6))
style = doc.styles["Normal"]
style.font.name = "Arial"
style.font.size = Pt(9.5)
for name in ("Heading 1", "Heading 2"):
    st = doc.styles[name]
    st.font.name = "Arial"
    st.font.color.rgb = BLUE
doc.styles["Heading 1"].font.size = Pt(16)
doc.styles["Heading 2"].font.size = Pt(11.5)


def shade(cell, color="D8F1F9"):
    tcpr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), color)
    tcpr.append(shd)


def para(text, bold=False, size=None, italic=False):
    p = doc.add_paragraph()
    r = p.add_run(text)
    r.bold, r.italic = bold, italic
    if size:
        r.font.size = Pt(size)
    p.paragraph_format.space_after = Pt(3)
    return p


def pairs(rows):
    """Label/blank pairs, two per row. rows: list of (label, label or None)."""
    t = doc.add_table(rows=0, cols=4)
    t.style = "Table Grid"
    for a, b in rows:
        cells = t.add_row().cells
        cells[0].text = a
        shade(cells[0])
        if b is None:
            cells[1].merge(cells[3])
        else:
            cells[2].text = b
            shade(cells[2])
    for row in t.rows:
        row.height = Inches(0.3)
    doc.add_paragraph().paragraph_format.space_after = Pt(2)


def grid(headers, n, numbered=True, height=0.28):
    t = doc.add_table(rows=1, cols=len(headers))
    t.style = "Table Grid"
    for c, h in zip(t.rows[0].cells, headers):
        c.text = h
        shade(c)
        for r in c.paragraphs[0].runs:
            r.bold = True
            r.font.size = Pt(8.5)
    for i in range(n):
        cells = t.add_row().cells
        if numbered:
            cells[0].text = str(i + 1)
    for row in t.rows[1:]:
        row.height = Inches(height)
    doc.add_paragraph().paragraph_format.space_after = Pt(2)


def checks(items):
    for it in items:
        p = doc.add_paragraph("☐  " + it)
        p.paragraph_format.space_after = Pt(1)
        p.paragraph_format.left_indent = Inches(0.15)


h = doc.add_heading("Topsoil management plan", level=1)
para("Iowa Stormwater Management Manual, web edition. Instructions: " + PAGE_URL, italic=True, size=8.5)
para(
    "Keeping topsoil on the site, limiting compaction, and putting topsoil back to full depth are strongly "
    f"recommended. At least {v('sqr_target_depth_in')} of healthy soil is strongly recommended wherever lawn or "
    "plantings will grow. Attach this plan to the SWPPP. Check local codes and ordinances before preparing it.",
    size=9,
)
para(
    "Background. NPDES General Permit No. 2 states: \"The permittee(s) shall minimize soil compaction and, unless "
    "infeasible, preserve topsoil.\" It defines preserving topsoil as: \"topsoil from any areas of the site where "
    "the surface of the ground for the permitted construction activities is disturbed shall remain within the area "
    "covered by the applicable General Permit No. 2 authorization.\" Read the current permit for its full text.",
    size=8.5, italic=True,
)

pairs([
    ("Project name", "Permit or SWPPP no."),
    ("Location (address or parcel)", "Total site area (ac)"),
    ("Owner or developer", "Area to be disturbed (ac)"),
    ("Plan prepared by", "Date"),
    ("Grading contractor", "Local jurisdiction"),
])

doc.add_heading("A. Pre-construction topsoil assessment", level=2)
para(
    f"Dig to {v('sd_tmp_check_depth_in')} (or until the soil clearly changes) at least {num('sd_tmp_min_checks')} "
    f"points per site; above {v('sd_tmp_base_area_ac')}, add one point per {v('sd_tmp_extra_check_ac')}. Cover "
    "each soil area and hilltop, side slope and low area. Topsoil is darker, crumbly, loamy and full of roots. "
    f"Ribbon test: under {v('sd_tmp_ribbon_sandy_in')} sandy; over {v('sd_tmp_ribbon_clay_in')} clayey. "
    "Do not check frozen ground.",
    size=8.5,
)
pairs([
    ("Date(s) of checks", "Tools used"),
    ("Web Soil Survey map units", None),
    ("Number of checks", "Ground frozen or very dry? (notes)"),
])
grid(["Point", "Location (GPS or map ref.)", "Slope position", "Cover", "Topsoil depth (in)",
      "Color, texture, structure, roots", "Ribbon (in)", "Photo no."], 10)
pairs([
    ("Average topsoil depth (in)", "Zones with separate averages"),
    ("Area to be stripped (ac)", "Topsoil volume (ac x in x 134 = CY)"),
    ("Organic matter lab result (%), if tested", "Undisturbed area kept (ac)"),
])

doc.add_heading("B. Site map (attach)", level=2)
checks([
    "Depth check points and depths",
    "Undisturbed areas, construction fence and building envelope",
    "Areas to be stripped",
    "Stockpile locations and sediment controls",
    "Haul roads and parking on future pavement",
    "Snow storage areas",
    "Restoration method for each vegetated area",
    "Contours and drainage (or SWPPP map reference)",
])

doc.add_heading("C. Stripping and stockpiles", level=2)
grid(["Stockpile ID and location", "Approx. volume (CY)",
      f"Height (ft, at most {v('sd_tmp_stockpile_max_ht_ft')})", "Sediment barrier",
      "Temporary cover and date", "Winter cover plan"], 3, numbered=False)
checks([
    "Topsoil stripped before other grading, kept separate from subsoil and debris",
    "No stripping when wet (rutting) or frozen",
    "Stockpiles away from streams, inlets, infiltration areas, preserved areas and tree root zones",
    "Stockpiles signed; no snow pushed onto them",
])

doc.add_heading("D. Compaction avoidance", level=2)
checks([
    "Construction fence around undisturbed areas before work starts",
    "Haul roads and parking on future pavement or building pads",
    "Basement spoil kept off lawn areas (house lots)",
    "Tracked or low ground-pressure equipment where practical",
    "No work on vegetated areas when soil is wet or thawing",
])

doc.add_heading("E. Topsoil replacement", level=2)
pairs([
    ("Vegetated area to receive topsoil (ac)",
     f"Planned replaced depth (in; at least the average, {v('sqr_target_depth_in')} strongly recommended)"),
    ("Topsoil needed (ac x in x 134 = CY)", "Surplus (+) or shortfall (-) (CY)"),
    ("Shortfall made up with (compost, imported topsoil; CY and source)", None),
    ("SQR method(s) by area", None),
    ("Who replaces topsoil on house lots, and when", None),
    ("Topsoil leaving the site: reason, volume (CY), destination", None),
])
checks([
    "Subsoil ripped or scarified before topsoil placement",
    f"Stones and debris larger than {v('sd_sqr_stone_max_in')} removed ({v('sd_sqr_stone_max_lawn_in')} in lawns)",
    f"Topsoil placed loosely in lifts of {v('sd_tmp_lift_in')}; not wet or frozen",
    "Seeded or sodded and mulched right away",
])

doc.add_heading("F. Depth check after replacement", level=2)
para(
    f"Recommended: at least {num('sqr_shovel_tests_per_ac')} point per acre and at least {num('sd_tmp_verify_min')} per site, "
    f"chosen at random. Points more than {v('sd_tmp_verify_short_in')} short need more checks around them. "
    "Where restored-soil credit is claimed, also run the penetrometer and organic matter tests in the manual's "
    "soil quality restoration verification. Test moist, unfrozen soil.",
    size=8.5,
)
grid(["Point", "Location", "Replaced depth (in)", "Planned depth (in)", "Penetrometer (psi)",
      "Pass / fix", "Fixed (date)", "Photo no."], 8)

doc.add_heading("G. Sign-off", level=2)
t = doc.add_table(rows=1, cols=4)
t.style = "Table Grid"
for c, txt in zip(t.rows[0].cells, ["Role", "Name", "Signature", "Date"]):
    c.text = txt
    shade(c)
for role in ["Plan prepared by", "Grading contractor", "Owner or developer", "Inspector (replaced depth checked)"]:
    cells = t.add_row().cells
    cells[0].text = role
for row in t.rows[1:]:
    row.height = Inches(0.4)

foot = sec.footer.paragraphs[0]
foot.text = "Topsoil management plan. Values from the ISWMM design values register; see the web page for instructions."
foot.alignment = WD_ALIGN_PARAGRAPH.CENTER
for r in foot.runs:
    r.font.size = Pt(7.5)

doc.core_properties.title = "Topsoil management plan"
doc.core_properties.author = "Iowa Stormwater Management Manual (web edition)"
os.makedirs(os.path.dirname(OUT), exist_ok=True)
doc.save(OUT)
print("Wrote", os.path.relpath(OUT, ROOT))
