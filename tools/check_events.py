#!/usr/bin/env python3
"""site/src/data/atlas-events.json is the Record Atlas's events table for the places this archive's Roots & Routes slice names (the input of the
«What was happening around them» section on a person page).

    python3 tools/check_events.py            # the check (the build runs it)

With a Record Atlas checkout present (the read-only one, $RECORD_ATLAS or the usual place) the file is compared with what the kit's
tools/build_atlas_events.py would write from the slice and the Atlas, exactly. Without one (CI has none) the file is checked against the slice alone:
every event id any place names is present, with a name, a type and a from and to year. It says which of the two it did.
Rebuild:  python3 site/node_modules/@daviddef/archive-kit/kit/tools/build_atlas_events.py --slice data/tree-page/atlas-data.json --out site/src/data/atlas-events.json
"""
import json, os, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SLICE = os.path.join(ROOT, "data", "tree-page", "atlas-data.json")
OUT = os.path.join(ROOT, "site", "src", "data", "atlas-events.json")
KIT = os.path.join(ROOT, "site", "node_modules", "@daviddef", "archive-kit", "kit", "tools", "build_atlas_events.py")
CANDIDATES = [os.environ.get("RECORD_ATLAS", ""), os.path.expanduser("~/Projects/Family Projects/Record Atlas"),
              os.path.join(os.path.dirname(ROOT), "Record Atlas"),
              "/Volumes/DJ - Crucial - 4TB-SSD/Claude Projects/Family Projects/Record Atlas"]


def main():
    if not os.path.exists(OUT):
        print("check_events: FAIL %s does not exist" % OUT)
        return 1
    have = json.load(open(OUT, encoding="utf-8"))
    atlas = next((c for c in CANDIDATES if c and os.path.exists(os.path.join(c, "data", "mass-death-events.json"))), None)
    if atlas and os.path.exists(KIT):
        r = subprocess.run([sys.executable, KIT, "--check", "--slice", SLICE, "--out", OUT, "--atlas", atlas], capture_output=True, text=True)
        sys.stdout.write(r.stdout)
        sys.stdout.write("check_events: compared with the Atlas checkout\n")
        return r.returncode
    sl = json.load(open(SLICE, encoding="utf-8"))
    want = {i for p in sl["places"] for i in p.get("ev", [])}
    bad = [i for i in sorted(want) if i not in have or not all(k in have[i] for k in ("name", "type", "from", "to")) or not isinstance(have[i]["from"], int) or not isinstance(have[i]["to"], int)]
    extra = sorted(set(have) - want)
    if bad or extra:
        print("check_events: FAIL missing or incomplete: %s; not in the slice: %s" % (bad, extra))
        return 1
    print("check_events: ok %d events cover every id the slice names (no Atlas checkout here: not compared with the Atlas)" % len(have))
    return 0


if __name__ == "__main__":
    sys.exit(main())
