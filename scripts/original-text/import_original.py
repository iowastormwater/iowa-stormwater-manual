"""
Insert the unedited original text of each ISWMM section under its web page outline.
Re-runnable: replaces the block between the ORIGINAL-TEXT markers.

usage: python3 -I import_original.py <repo-root>
"""
import json
import os
import re
import subprocess
import sys

import yaml

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = sys.argv[1]

# page -> list of (file id, first page, last page, label)
MAP = {
    "about/index.md": [("7379", 1, 99, "About the manual")],
    "stormwater-in-iowa/index.md": [("7380", 1, 9, "Old Ch 1 Sec 1 General Information (2009)")],
    "archive/planning/index.md": [("7380", 10, 25, "Old Ch 1 Sec 2 Planning and Design Principles (2009)")],
    "stormwater-in-iowa/regulations.md": [("7380", 26, 35, "Old Ch 1 Sec 3 Stormwater Regulations and Permitting (2009)")],
    "archive/planning/soil-health.md": [("8642", 1, 99, "7.03 Soil Quality Management and Restoration (2016)")],
    "planning/vegetation.md": [("4883", 1, 99, "11 Native Landscaping (2024, draft 3)")],
    "planning/choosing-practices.md": [("7396", 1, 99, "Old Ch 4 Secs 1-3: BMPs, Non-structural BMPs, Selecting Structural BMPs (2009)")],
    "hydrology/index.md": [("7381", 1, 99, "2.01 Overview of Stormwater Hydrology (2009 text)")],
    "archive/hydrology/rainfall.md": [("7385", 1, 99, "2.02 Rainfall and Runoff Analysis (2009 text)")],
    "hydrology/unified-sizing-criteria.md": [("7655", 1, 99, "1.04 Stormwater Management Criteria (2024)"),
                                             ("7367", 1, 99, "3.01 Unified Sizing Criteria (2019)")],
    "hydrology/water-quality-volume.md": [("7389", 1, 99, "3.02 Small Storm Hydrology (2023)")],
    "hydrology/time-of-concentration.md": [("7386", 1, 99, "2.03 Time of Concentration (2009 text)")],
    "hydrology/rational-method.md": [("7387", 1, 99, "2.04 Rational Method (2009 text)")],
    "hydrology/curve-number-tr55.md": [("7388", 1, 99, "2.05 NRCS TR-55 Methodology (2009 text)")],
    "archive/hydrology/hydrographs.md": [("7390", 1, 99, "2.06 Runoff Hydrograph Determination (2009 text)")],
    "archive/hydrology/lid-hydrology.md": [("7391", 1, 99, "2.07 LID Hydrology (2009 text)")],
    "hydrology/downstream-assessment.md": [("7395", 1, 99, "9.07 Downstream Hydrologic Assessment (2009 text)")],
    "pretreatment/index.md": [("7368", 1, 99, "5.01 Pretreatment Practices (2024)")],
    "pretreatment/grass-swales.md": [("7656", 1, 99, "5.02 Grass Swales (2024)")],
    "pretreatment/filter-strips.md": [("7657", 1, 99, "5.03 Vegetative Filter Strip (2024)")],
    "pretreatment/forebays.md": [("7658", 1, 99, "5.04 Sediment Forebay (2024)")],
    "pretreatment/hydrodynamic-separators.md": [("7659", 1, 99, "5.05 Hydrodynamic Devices (2024)")],
    "conveyance/bioswales.md": [("8641", 1, 99, "7.07 Bioswales (2016)")],
    "archive/conveyance/open-channels.md": [("7402", 1, 9, "Old Ch 15 Sec 1 Channel Types and Structures (2009)")],
    "components/hydraulics.md": [("7402", 10, 99, "Old Ch 15 Sec 2 Open Channel Flow (2009)")],
    # 7.01 (file 7397) was dropped from infiltration/index.md on 2026-12-10; the hub is now a short summary.
    "infiltration/site-evaluation.md": [("8643", 1, 99, "7.02 Soils Testing Requirements for Infiltration Practices (revised 2025)")],
    "infiltration/trenches.md": [("8638", 1, 99, "7.05 Infiltration Trenches (2009)")],
    "infiltration/basins.md": [("8639", 1, 99, "7.08 Infiltration Basins (2009)")],
    "infiltration/permeable-pavement.md": [("7399", 1, 99, "8 Permeable Pavement Systems (2017-2019)")],
    "filtration/bioretention.md": [("8640", 1, 99, "7.06 Bioretention Systems (2020)")],
    "filtration/planters-tree-trenches.md": [("7661", 1, 99, "7.04 Tree Filter Systems / Stormwater Planters and Tree Trenches (2024)")],
    "filtration/sand-filters.md": [("7398", 1, 99, "Old Ch 6 Secs 1-3 Sand Filters (2009)")],
    "detention/index.md": [("7369", 1, 99, "9.01 Stormwater Detention BMPs (2019)")],
    "detention/storage-estimating.md": [("7370", 1, 99, "9.02 Methods to Estimate Required Detention Storage (2019)")],
    "detention/dry-detention.md": [("7374", 1, 99, "9.09 Traditional Dry Detention (2019)"),
                                   ("7375", 1, 99, "9.10 Extended Dry Detention (2019)")],
    "detention/wet-ponds.md": [("7376", 1, 99, "9.11 Wet Ponds (2019)")],
    "detention/wetlands.md": [("7373", 1, 99, "9.08 Constructed Stormwater Wetlands")],
    "detention/underground.md": [("8932", 1, 99, "9.13 Underground Detention (2024)")],
    "detention/retrofits.md": [("7377", 1, 99, "9.12 Detention Retrofits (2019)")],
    "reuse/green-roofs.md": [("7403", 1, 99, "6.02 Green Roofs (2015)")],
    "reuse/rainwater-harvesting.md": [("9759", 1, 99, "6.03 Rainwater Harvesting (2025)")],
    "components/outlets.md": [("7372", 1, 99, "9.04 Design and Modeling of Outlet Controls (2021)")],
    "components/storage-routing.md": [("7371", 1, 99, "9.03 Storage Routing for Final Detention Design (2019)"),
                                      ("7392", 1, 99, "Old Ch 3 Sec 10 Channel and Reservoir Routing (2009 text)")],
    "archive/components/channel-routing.md": [("7392", 1, 99, "Old Ch 3 Sec 10 Channel and Reservoir Routing (2009 text)")],
    "components/water-balance.md": [("7394", 1, 99, "9.05 Water Balance Calculations (2009 text)")],
    "plans/stormwater-management-plan.md": [("7366", 1, 99, "1.05 Stormwater Management Plan (2020)")],
    "plans/specifications.md": [("7416", 1, 99, "ISWMM Design Standards Specifications (2023)")],
    "reference/references.md": [("7404", 1, 99, "13 References (2009)")],
}

START = "<!-- ORIGINAL-TEXT:START (generated; do not edit by hand) -->"
END = "<!-- ORIGINAL-TEXT:END -->"

INTRO = """## Original text (unedited)

Click below to open the text of the original section.

!!! warning "Unedited text from the original manual"
    This is the text of the original section, pulled in automatically so reviewers can see where
    the content lands in the new structure. It has **not** been edited, checked or reorganized, and
    it may contain extraction errors. Tables, equations and figures do not convert well, and some
    table values and figure labels are left out on purpose (only text confirmed visible on the page
    is kept). Use the **PDF page** links to see the original page. Numbers here are not linked to the
    [design values register]({up}reference/design-values.md), and contradictions in this text are
    tracked in the [contradictions register]({up}reference/contradictions.md).
"""


def main():
    stats = []
    pages = yaml.safe_load(open(os.path.join(REPO, "data", "pages.yml"), encoding="utf-8"))
    for path, sources in MAP.items():
        if pages.get(path, {}).get("web") in ("converted", "reviewed"):
            continue  # converted pages no longer carry the original text
        full = os.path.join(REPO, "docs", path)
        text = open(full, encoding="utf-8").read()
        text = re.sub(re.escape(START) + r".*?" + re.escape(END) + r"\n?", "", text, flags=re.S).rstrip() + "\n"
        up = "../" * path.count("/")
        parts = [START, "", INTRO.format(up=up)]
        for fid, a, b, label in sources:
            r = subprocess.run([sys.executable, "-I", os.path.join(HERE, "extract_visible.py"), fid, str(a), str(b)],
                               capture_output=True, text=True)
            if r.returncode != 0:
                raise SystemExit(f"{fid}: {r.stderr}")
            st = json.loads(r.stderr.strip().splitlines()[-1])
            st["page"] = path
            stats.append(st)
            pdf = f"https://www.iowadnr.gov/media/{fid}/download?inline"
            body = f"[Open the original PDF]({pdf})\n\n" + r.stdout.rstrip()
            parts.append(f'??? quote "From {label}"')
            parts.append("")
            parts.extend(("    " + line) if line.strip() else "" for line in body.split("\n"))
            parts.append("")
        parts.append(END)
        with open(full, "w", encoding="utf-8") as f:
            f.write(text + "\n" + "\n".join(parts) + "\n")
    json.dump(stats, open(os.path.join(HERE, "..", "import_stats.json"), "w"), indent=1)
    tot = {k: sum(s[k] for s in stats) for k in ("pages", "lines", "kept", "hidden_dropped", "dup_dropped", "header_dropped", "no_ocr_pages")}
    print(json.dumps(tot))


if __name__ == "__main__":
    main()
