# Design values register

Every design number the manual's criteria depend on is stored once, here. Pages and calculators
pull their numbers from this register, so changing a value here changes it everywhere in the book.

- <span class="dv-badge dv-badge--adopted">adopted</span> Stated consistently in a current, committee-updated section.
- <span class="dv-badge dv-badge--proposed">proposed</span> Suggested where the original is silent, or stated only in a spreadsheet. Needs committee approval.
- <span class="dv-badge dv-badge--conflict">conflict</span> The original chapters disagree. The value shown is a placeholder, usually from the newest current section, and is flagged in orange wherever it appears until the committee decides. See the [contradictions register](contradictions.md).

!!! tip "How to change a value"
    Edit the value in the matching file under `data/values/` in the
    [project repository](https://github.com/iowastormwater/iowa-stormwater-manual/tree/main/data/values).
    The site rebuilds automatically. See `data/README.md` for the format.

{{ values_table() }}
