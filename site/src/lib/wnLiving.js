/* The living guard for What's new (Kit v3, kit/docs/whats-new.md item 4): who this archive withholds, in the shape buildPulse({ living }) reads.
   Nothing is typed here. The people are src/data/living.json (written by tools/build_site_data.py from the tree and the kit's living rule; the same file the
   person page draws a living person from, and the lines, story and era gates read), and the line is the kit's own cutoffYear() (this year minus 80: 1946 in 2026),
   the one the people page uses. Plain JS with no Astro or JSON import, so tools/wn_living_check.mjs can run it on a made-up fixture. */
import { cutoffYear } from "@daviddef/archive-kit/lib/person.js";

export function livingGuard(rows, year = null) {
  const paths = [], slugs = [], names = [];
  for (const r of Array.isArray(rows) ? rows : []) {
    if (!r || !r.slug) continue;
    slugs.push(r.slug);
    paths.push("/people/" + r.slug + "/");
    if (r.name) names.push(r.name);
  }
  return { paths, slugs, names, cutoffYear: cutoffYear(year) };
}
