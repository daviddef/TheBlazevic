# Blazevic's ADAPTER for the kit's tools/build_looked.py (kit/docs/looked-standard.md): the only archive-specific part of «Where we have looked».
# Its register rows are already {src, what, when, outcome, tags[]}, its people carry bornPlace/baptisedPlace/... fields. This archive used to carry its own
# copy of the builder (tools/build_looked.py); the kit's was made from it and gives the same file, so the copy was removed on 26 Dec 2026.
# Rebuild (needs the Record Atlas checkout, read-only), from the archive root:
#     python3 site/node_modules/@daviddef/archive-kit/kit/tools/build_looked.py --root . --adapter tools/looked_adapter.py
import io, json, os
OUT = "site/src/data/looked.json"
INPUTS = ["site/src/data/searched.json", "site/src/data/people.json", "site/src/data/families.json", "site/src/data/living.json",
          "data/tree-page/atlas-data.json", "data/tree-page/place_map.json"]
PLACE_ALIAS = {"krmpotevodice": "krmpote"}
NOT_WANTED = ("ahn",)
def jl(root, rel):
    with io.open(os.path.join(root, rel), encoding="utf-8") as fh: return json.load(fh)
def load(root):
    S = jl(root, "site/src/data/searched.json"); P = jl(root, "site/src/data/people.json")
    people = []
    for p in P:
        strings = [p.get(k) for k in ("bornPlace", "baptisedPlace", "diedPlace", "burial")] + [e.get("place") for e in p.get("events", [])] + [r.get("marriedPlace") for r in (p.get("rel") or {}).get("spouses", [])]
        people.append({"surname": p.get("surname"), "places": strings})
    return {"rows": S["rows"], "holdings": S["holdings"], "people": people,
            "families": [{"slug": f["slug"], "label": f["label"]} for f in jl(root, "site/src/data/families.json")],
            "living_names": [x["name"] for x in jl(root, "site/src/data/living.json") if x.get("name")],
            "atlas_places": jl(root, "data/tree-page/atlas-data.json")["places"], "place_map": jl(root, "data/tree-page/place_map.json")}
