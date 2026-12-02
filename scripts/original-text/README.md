# Importing the original manual text

These scripts pull the unedited text of each original ISWMM section into its web page, under the
outline, between `ORIGINAL-TEXT:START` and `ORIGINAL-TEXT:END` markers. Re-running replaces that
block; nothing else on the page is touched.

**Why OCR is involved:** several DNR PDFs contain hidden text in their text layer (superseded
draft numbers, placeholder notes, pasted letters, an unrelated personal note). It is ordinary text
covered on the page, so it can't be filtered by its properties. `extract_visible.py` takes text
from the PDF's own text layer (exact characters and numbers) but keeps a line only if Tesseract OCR
of the rendered page confirms the line is visible.

## Steps

Expected layout (outside the repository): `<work>/src/pdf/<id>` holds the downloaded DNR files
(ids in `data/sources.yml`), `<work>/ocr/` receives OCR text, `<work>/tools/` holds these scripts.

```bash
# requirements: poppler-utils, tesseract-ocr, pip install pymupdf pyyaml
cd <work>
xargs -P4 -n1 ./tools/ocr_one.sh < tools/ids.txt      # OCR every page (one thread per process)
python3 -I tools/import_original.py /path/to/iowa-stormwater-manual
```

`import_original.py` holds the map from web page to source file and page range.
After importing, search the docs for known hidden strings before committing (see PROJECT_LOG.md).
