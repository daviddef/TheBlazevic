#!/usr/bin/env python3
"""The source-linking pass of the build: the kit's sourcelink.py over the built HTML, held to this archive's rule for Trove.

    python3 tools/sourcelink_pass.py          # the build in ARCHIVE_OUT (default site/dist)

The kit's tool links the record numbers, films, printed identifiers and register volumes the pages name (rules in
site/node_modules/@daviddef/archive-kit/kit/docs/source-links.md; this archive's own are in site/src/data/source-links.json).

ONE RULE OF THIS ARCHIVE'S ON TOP (30 November 2026): a Trove article is linked only when the records table holds it, because
check:rec holds every Trove link on the site to the source data. An article number that is only printed on a page stays as text;
the pass says how many.
"""
import json
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = os.path.join(ROOT, "site")
DATA = os.path.join(SITE, "src", "data")
KIT = os.path.join(SITE, "node_modules", "@daviddef", "archive-kit", "kit", "tools", "sourcelink.py")
DIST = os.path.join(SITE, os.environ.get("ARCHIVE_OUT") or "dist")
TROVE = re.compile(r'<a class="src-link"[^>]*? href="(https://nla\.gov\.au/nla\.news-[a-z]+\d+)"[^>]*>(.*?)</a>', re.S)

code = subprocess.call([sys.executable, KIT, "--dist", DIST, "--root", ROOT] + sys.argv[1:])
if code or "--check" in sys.argv:
    sys.exit(code)

with open(os.path.join(DATA, "records.json"), encoding="utf-8") as fh:
    table = {r["url"] for r in json.load(fh)["records"] if r.get("kind") == "trove"}
with open(os.path.join(DATA, "trove.json"), encoding="utf-8") as fh:
    source = fh.read()
dropped = 0


def keep(m):
    global dropped
    if m.group(1) in table and m.group(1) in source:
        return m.group(0)
    dropped += 1
    return m.group(2)


for folder, _dirs, files in os.walk(DIST):
    for name in files:
        if not name.endswith(".html"):
            continue
        path = os.path.join(folder, name)
        with open(path, encoding="utf-8", errors="surrogateescape", newline="") as fh:
            page = fh.read()
        new = TROVE.sub(keep, page)
        if new != page:
            with open(path, "w", encoding="utf-8", errors="surrogateescape", newline="") as fh:
                fh.write(new)
print("sourcelink: %d Trove link(s) taken off again: the records table does not hold the article" % dropped)
