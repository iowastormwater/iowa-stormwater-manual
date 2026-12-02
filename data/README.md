# Data files: the single source of truth

Every number, status and term that appears on more than one page lives here, once.
Pages pull them in with macros, so changing a value here changes it everywhere.

| File | Holds | Used by |
| --- | --- | --- |
| `pages.yml` | Page number, status, former section numbers, source PDFs | Status banner on every page, status dashboard, old-to-new lookup |
| `sources.yml` | The original DNR files (id, title, issue date, format) | PDF links |
| `values/*.yml` | Design values: every number a design criterion depends on | `{{ v('id') }}` on pages, calculators, design values register |
| `conflicts.yml` | Contradictions and errors found in the original chapters | Contradictions register, "Open issues" list on each affected page, flags on design values |
| `glossary.yml` | Glossary terms | Glossary page, hover definitions on every page |

## Design values (`values/*.yml`)

One file per topic (`core-hydrology.yml`, `infiltration.yml`, ...). Each entry:

```yaml
- id: gw_separation_ft          # unique, lowercase_with_underscores, include units suffix where helpful
  name: Minimum separation from the bottom of an infiltration practice to seasonal high groundwater or bedrock
  group: Infiltration           # heading in the register
  value: 4                      # number or short text; null if no value can be chosen yet
  units: ft                     # ft, in, in/hr, hr, %, cf, ac, cfs, fps, "" ...
  status: conflict              # adopted | proposed | conflict
  conflict: C-001               # required when status is conflict
  applies_to: ["7.2", "7.3", "7.4", "8.3"]   # NEW section numbers (see pages.yml)
  source: "7.01 §E (2009); 7.05; 7.08"       # where the value comes from in the ORIGINAL manual
  notes: "Shown value is the most common; see C-001."
```

- **adopted**: stated consistently in a current (committee-updated) section.
- **proposed**: our suggested value where the original is silent or only in a spreadsheet; needs committee approval.
- **conflict**: the original chapters disagree. The value shown is a placeholder (usually from the newest
  current section) and the page shows a flag until the committee decides.

On a page: `{{ v('gw_separation_ft') }}` renders `4 ft` linked to the register (flagged if in conflict);
`{{ v('gw_separation_ft', 'value') }}` renders just `4`.

## Contradictions (`conflicts.yml`)

```yaml
- id: C-001
  topic: Separation from infiltration practice to groundwater or bedrock
  category: criteria            # criteria | rainfall data | policy | calculation error | terminology | cross-reference
  severity: high                # high | medium | low
  sections: ["7.01", "7.02", "7.05", "7.06", "7.07", "7.08", "7.04"]   # ORIGINAL section numbers
  values:
    - {value: "4 ft", where: "7.01 §E; 7.05; 7.08 (2009)"}
    - {value: "2 ft", where: "7.02 exclusion; 7.06; 7.07; 7.04 (2024)"}
  recommendation: "Adopt one value in the shared site evaluation page (7.2)."
  decision: null                # filled in by the committee, e.g. "2 ft adopted 2027-02-10 (committee)"
```

`sections` uses the ORIGINAL numbers so each page's "Open issues" list fills in automatically from the
`formerly` field in `pages.yml`.

## Glossary (`glossary.yml`)

```yaml
- term: Water quality volume
  abbreviations: [WQv]
  definition: The volume of runoff from the 1.25-inch storm that a site must treat...
  hover: Runoff volume from the 1.25-inch water quality storm.   # optional short version for hover
  source: "3.01; 9.14"
  hover_enabled: true           # false for very common words that would over-match
```
