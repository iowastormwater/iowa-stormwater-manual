"""
Build docs/assets/data/iowa-rainfall-atlas14.json: NOAA Atlas 14 (Volume 8) precipitation frequency depths
for a representative point in each Iowa county, for the rainfall lookup tool.

Source: NOAA Precipitation Frequency Data Server (PFDS), partial duration series, depth, inches.
County points: U.S. Census Bureau Gazetteer internal points (INTPTLAT/INTPTLONG).

When NOAA Atlas 15 is published, point this script at the new data service and rerun; the tool
reads whatever this file contains and shows the source and date.

usage: python3 scripts/fetch_rainfall.py [--gazetteer path/to/2023_gaz_counties_19.txt]
Requires network access to hdsc.nws.noaa.gov (and www2.census.gov unless --gazetteer is given).
"""
import argparse
import ast
import csv
import datetime
import io
import json
import os
import re
import time
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "docs", "assets", "data", "iowa-rainfall-atlas14.json")
GAZ_URL = "https://www2.census.gov/geo/docs/maps-data/data/gazetteer/2023_Gazetteer/2023_gaz_counties_19.txt"
PFDS = ("https://hdsc.nws.noaa.gov/cgi-bin/new/cgi_readH5.py?lat={lat}&lon={lon}"
        "&type=pf&data=depth&units=english&series=pds")
DURATIONS = ["5-min", "10-min", "15-min", "30-min", "60-min", "2-hr", "3-hr", "6-hr", "12-hr", "24-hr",
             "2-day", "3-day", "4-day", "7-day", "10-day", "20-day", "30-day", "45-day", "60-day"]
ARIS = [1, 2, 5, 10, 25, 50, 100, 200, 500, 1000]
UA = {"User-Agent": "iswmm-web-edition rainfall table builder (+https://github.com/iowastormwater/iowa-stormwater-manual)"}


def get(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read().decode("utf-8", errors="replace")


def parse_pfds(text):
    out = {}
    for key in ("quantiles", "upper", "lower"):
        m = re.search(key + r"\s*=\s*(\[\[.*?\]\]);", text, re.S)
        if not m:
            raise ValueError(f"PFDS response missing {key}")
        rows = ast.literal_eval(m.group(1))
        out[key] = [[float(v) for v in row] for row in rows]
    for key in ("region", "volume", "version", "datatype", "unit"):
        m = re.search(key + r"\s*=\s*'([^']*)'", text)
        if m:
            out[key] = m.group(1)
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--gazetteer")
    args = ap.parse_args()
    gaz = open(args.gazetteer, encoding="utf-8").read() if args.gazetteer else get(GAZ_URL)
    rows = list(csv.DictReader(io.StringIO(gaz), delimiter="\t"))
    counties = []
    meta = {}
    for row in rows:
        row = {k.strip(): (v or "").strip() for k, v in row.items()}
        name = row["NAME"].replace(" County", "")
        lat, lon = float(row["INTPTLAT"]), float(row["INTPTLONG"])
        data = parse_pfds(get(PFDS.format(lat=lat, lon=lon)))
        meta = {k: data.get(k) for k in ("region", "volume", "version")}
        counties.append({"county": name, "fips": row["GEOID"], "lat": lat, "lon": lon,
                         "depth_in": data["quantiles"], "upper_in": data["upper"], "lower_in": data["lower"]})
        print(f"{name}: 24-hr 100-yr = {data['quantiles'][9][6]} in")
        time.sleep(1.0)  # be polite to the NOAA server
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    result = {
        "source": "NOAA Atlas 14, Volume 8 (Midwestern States), Precipitation Frequency Data Server",
        "series": "partial duration series (PDS)",
        "units": "inches",
        "point": "Census Bureau 2023 Gazetteer internal point of each county",
        "fetched": datetime.date.today().isoformat(),
        "pfds": meta,
        "durations": DURATIONS,
        "aris_yr": ARIS,
        "note": "Depths are for one representative point per county. For a specific site, use the NOAA PFDS point value.",
        "counties": sorted(counties, key=lambda c: c["county"]),
    }
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(result, f, separators=(",", ":"))
    print(f"Wrote {OUT} ({len(counties)} counties)")


if __name__ == "__main__":
    main()
