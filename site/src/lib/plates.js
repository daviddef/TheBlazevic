/* THE PLATES (16 December 2026, menu plan, Gallery and Documents): the pictures this archive holds, as the Gallery and Documents pages
 * draw them. Nothing is typed: every row is src/data/media.json (the tree's own media list), checked person by person.
 *
 * THE LIVING RULE IS APPLIED HERE. A picture is drawn only when EVERY person the tree attaches to it may be named: not marked living, not
 * born within the last 80 years with no death recorded (the archive's living window), and with a birth or a death on record at all (a
 * person with neither cannot be told from someone living, so the picture is held back). A held-back picture is counted on the page and
 * not drawn. No name of a person outside that test is printed, and a year from the window on is printed only beside a death.
 */
import media from "../data/media.json";
import { people } from "./people.js";

const CUTOFF = new Date().getFullYear() - 80;
const BY_SLUG = new Map(people.filter((p) => p.slug).map((p) => [p.slug, p]));
const inWindow = (p) => !!p.byear && p.byear >= CUTOFF && !p.dyear && !p.died;
const mayName = (p) => !!p && !p.living && !inWindow(p) && !!(p.byear || p.dyear || p.born || p.died);

const yearOf = (s) => { const m = String(s || "").match(/\b(1[0-9]{3}|20[0-9]{2})\b/); return m ? +m[1] : null; };

export const held = [];
export const plates = [];
for (const m of media) {
  const ps = (m.people || []).map((x) => BY_SLUG.get(x.slug));
  if (!ps.length || ps.some((p) => !mayName(p))) { held.push(m.file); continue; }
  plates.push({
    file: m.file, w: m.w, h: m.h,
    caption: String(m.caption || "").replace(/\.(jpe?g|png)$/i, "").trim(),
    isDoc: m.kind === "document",
    year: yearOf(m.caption),
    people: (m.people || []).map((x) => ({ name: x.name, slug: x.slug, years: x.years })),
  });
}
