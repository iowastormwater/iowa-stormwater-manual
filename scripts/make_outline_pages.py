"""
Create an outline page for every entry in data/pages.yml that has no file yet.
Never overwrites an existing page. Run from the repo root:

    python3 scripts/make_outline_pages.py
"""
import os
import yaml

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS = os.path.join(ROOT, "docs")

PRACTICE = """# {title}

{summary}

!!! info "This page is an outline"
    The full text is in the original PDF linked in the box above. The headings below show how this
    practice will be organized on the web, using the standard practice template. Winter operations and
    low-salt design are part of each heading, not a separate section.

## At a glance

*Function, Unified Sizing Criteria elements it can meet, typical uses, site limits, relative cost,
maintenance effort and winter performance, in one card.*

## When to use it

*Applications, site limits and special cases. Setbacks link to the shared table on
[Site evaluation and soil testing]({up}infiltration/site-evaluation.md).*

- :material-snowflake: **Winter:** where snow will be stored and plowed, and whether the practice will
  receive salt-laden runoff.

## Design criteria

*Each criterion tagged with its [design emphasis level]({up}about/emphasis-levels.md). Numbers come from
the [design values register]({up}reference/design-values.md), so they match everywhere.*

- :material-snowflake: **Winter:** freeze-proof inlets and outlets, frost depth, salt-tolerant materials,
  and layout choices that reduce the need for salt.

## Sizing

*Method, a link to the calculator, and one Iowa worked example. Shared calculations such as the
[water quality volume]({up}hydrology/water-quality-volume.md) are linked, not repeated.*

## Vegetation and materials

*Plant zones and materials. Plant lists come from the
[native landscaping and vegetation]({up}planning/vegetation.md) database.*

- :material-snowflake: **Winter:** salt tolerance of plants and media; snow load and plow damage.

## Construction

*Only the steps specific to this practice. General requirements are on
[Construction and protection of practices]({up}planning/principles/construction.md).*

## Operation and maintenance

*Schedule table and a short owner or HOA summary.*

- :material-snowflake: **Winter:** snow management, deicer limits, and spring clean-out of winter sand.

## Cost

*Construction and life-cycle cost ranges, with year and source.*

## Credits

*What the practice earns toward Rev, WQv and CPv. See [Credits for site design]({up}hydrology/credits.md).*

## Design checklist

*Generated from the Essential and Target criteria above, so it always matches the text.*

## References
"""

TOPIC = """# {title}

{summary}

!!! info "This page is an outline"
    The full text is in the original source linked in the box above. This page will be converted
    and streamlined in a later phase.
"""

HUB = """# {title}

{summary}

## Pages in this part

{children}
"""


def main():
    with open(os.path.join(ROOT, "data", "pages.yml"), encoding="utf-8") as f:
        pages = yaml.safe_load(f)
    created = 0
    for path, meta in pages.items():
        full = os.path.join(DOCS, path)
        if os.path.exists(full):
            continue
        up = "../" * path.count("/")
        if meta["kind"] == "practice":
            body = PRACTICE.format(up=up, **meta)
        elif meta["kind"] == "hub":
            folder = os.path.dirname(path)
            kids = [(p, m) for p, m in pages.items()
                    if os.path.dirname(p) == folder and p != path]
            children = "\n".join(
                f"- [{m['title']}]({os.path.basename(p)}): {m['summary']}" for p, m in kids
            ) or "*Pages to come.*"
            body = HUB.format(children=children, **meta)
        else:
            body = TOPIC.format(**meta)
        os.makedirs(os.path.dirname(full), exist_ok=True)
        with open(full, "w", encoding="utf-8") as f:
            f.write(body)
        created += 1
    print(f"Created {created} outline pages.")


if __name__ == "__main__":
    main()
