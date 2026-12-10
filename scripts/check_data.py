"""
Checks the data files before every build (run automatically on GitHub):
- every YAML file parses
- design value ids are unique, and every value in conflict points to a real contradiction
- every value used on a page with {{ v('...') }} exists
- every page in data/pages.yml exists in docs/ and every source id exists in sources.yml
- every page listed under pages: in data/conflicts.yml exists in docs/ (so a moved page keeps its open issues)
- no page in data/pages.yml is in docs/archive/ (retired pages are kept out of the menu and the status lists)
Run from the repo root: python scripts/check_data.py
"""
import glob
import os
import re
import sys

import yaml

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
errors = []


def load(path):
    with open(path, encoding="utf-8") as f:
        return yaml.safe_load(f)


pages = load(os.path.join(ROOT, "data", "pages.yml")) or {}
sources = load(os.path.join(ROOT, "data", "sources.yml")) or {}
conf_path = os.path.join(ROOT, "data", "conflicts.yml")
conflicts = (load(conf_path) or []) if os.path.exists(conf_path) else []
conflict_ids = {c["id"] for c in conflicts}
if len(conflict_ids) != len(conflicts):
    errors.append("Duplicate contradiction ids in data/conflicts.yml")

values = {}
for path in glob.glob(os.path.join(ROOT, "data", "values", "*.yml")):
    for item in load(path) or []:
        vid = item.get("id")
        if vid in values:
            errors.append(f"Duplicate design value id {vid} ({path})")
        values[vid] = item
        if item.get("status") not in ("adopted", "proposed", "conflict"):
            errors.append(f"{vid}: status must be adopted, proposed or conflict")
        if item.get("status") == "conflict" and item.get("conflict") not in conflict_ids:
            errors.append(f"{vid}: conflict id {item.get('conflict')} not found in conflicts.yml")

for path, meta in pages.items():
    if not os.path.exists(os.path.join(ROOT, "docs", path)):
        errors.append(f"pages.yml lists {path} but docs/{path} does not exist")
    for sid in meta.get("sources", []):
        if str(sid) not in sources:
            errors.append(f"{path}: source {sid} not in sources.yml")

for c in conflicts:
    for path in c.get("pages", []) or []:
        if path not in pages and not os.path.exists(os.path.join(ROOT, "docs", path)):
            errors.append(f"conflicts.yml {c['id']} lists page {path}, which is not in docs/ or pages.yml")
        elif path.startswith("archive/"):
            errors.append(f"conflicts.yml {c['id']} lists retired page {path}; point it to the page that replaced it")

for path in pages:
    if path.startswith("archive/"):
        errors.append(f"pages.yml lists retired page {path}; move its formerly codes and sources to the page that replaced it")

for md in glob.glob(os.path.join(ROOT, "docs", "**", "*.md"), recursive=True):
    text = open(md, encoding="utf-8").read()
    for vid in re.findall(r"v\(\s*['\"]([a-z0-9_]+)['\"]", text):
        if vid not in values:
            errors.append(f"{os.path.relpath(md, ROOT)} uses unknown design value '{vid}'")

if errors:
    print("Data check failed:")
    for e in errors:
        print("  -", e)
    sys.exit(1)
print(f"Data check passed: {len(pages)} pages, {len(values)} design values, {len(conflicts)} contradictions.")
