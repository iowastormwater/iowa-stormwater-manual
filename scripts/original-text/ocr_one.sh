#!/bin/bash
# usage: ocr_one.sh <pdf-id> ; renders each page at 200 dpi and OCRs it
id=$1; out=ocr/$id; mkdir -p $out
n=$(pdfinfo src/pdf/$id | awk '/^Pages/{print $2}')
for p in $(seq 1 $n); do
  [ -s $out/$p.txt ] && continue
  pdftoppm -r 200 -gray -f $p -l $p -png src/pdf/$id $out/tmp-$p >/dev/null 2>&1
  img=$(ls $out/tmp-$p*.png 2>/dev/null | head -1)
  [ -n "$img" ] && OMP_THREAD_LIMIT=1 tesseract "$img" $out/$p -l eng --psm 3 >/dev/null 2>&1
  rm -f $out/tmp-$p*.png
done
echo "done $id $n"
