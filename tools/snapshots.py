#!/usr/bin/env python3
"""Snapshots of the register pages this archive has read, published beside the readings.

    python3 tools/snapshots.py            build site/src/data/snapshots.json from sources/snapshots.psv
    python3 tools/snapshots.py --check    fail if it is stale or a rule is broken

The builder and its rules are the archive kit's, the same in every archive (kit/docs/snapshots.md); this file keeps
the command this archive's notes name. Settings: sources/snapshots.config.json. This archive began the practice on
11 October 2026: an evidence-first archive that says «the register reads...» and shows nothing is asking to be taken
on trust. A snapshot is a reduced picture of the page, linked to its original; not a transcription, not a licence.
"""
import os
import runpy
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TOOL = os.path.join(ROOT, "site", "node_modules", "@daviddef", "archive-kit", "kit", "tools", "snapshots.py")
if not os.path.exists(TOOL):
    sys.exit("snapshots: run `npm ci` in site/ first (the builder is the archive kit's)")
sys.argv = [TOOL, "--root", ROOT] + sys.argv[1:]
runpy.run_path(TOOL, run_name="__main__")
