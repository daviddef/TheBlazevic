/* What is new here, and the archive in numbers: the kit computes it at build time from this archive's own logs (kit/docs/whats-new.md).
   This file is the only Blažević-specific part: which JSON is which, and the one count no log holds.
   corrections.json carries no date, so the corrections give a count but no cards; searched.json is {rows:[...]} with `when`/`outcome`,
   which the kit reads as it stands. */
import { buildPulse } from "@daviddef/archive-kit/lib/pulse.js";
import { loadReceipts } from "@daviddef/archive-kit/lib/receipts.js";
import searched from "../data/searched.json";
import corrections from "../data/corrections.json";
import worklist from "../data/worklist.json";
import people from "../data/people.json";
import living from "../data/living.json";
import snapshots from "../data/snapshots.json";
import { livingGuard } from "./wnLiving.js";

export const pulse = buildPulse({
  searched, corrections, worklist,
  counts: { people: people.length },
  /* the Atlas state of each search row (kit/docs/whats-new-receipts.md): null when the Atlas cannot be reached, never an error */
  receipts: await loadReceipts("blazevic"),
  /* the people this archive withholds (living.json, the kit's cutoff year): out of the people strip, the chips, the feed and every row's "found for" (see lib/wnLiving.js, tools/wn_living_check.mjs) */
  living: livingGuard(living),
  /* the archive's own published snapshot crops: a research row with `snap: "<id>"` shows a small thumbnail of it */
  snapshots: snapshots.rows,
});

/* WHICH DAYS THE PAGE DRAWS AND WHICH WAIT IN FILES (Kit v3 `older`): the kit's window is the last 30 days counted back from the build day. This log has been quiet
   since early December, so the newest four cards, which the header ribbon's panel links to (#d<day> on /whats-new/), can lie just beyond that window, in a file, and
   the link would point at nothing the page itself holds (checkarchive refuses it). So the window is widened, from the data and never typed, to reach the oldest of
   those four days. The page and the older-days route both read this one object (the route must plan the same days as the page). */
const DAYMS = 864e5, dayOf = (iso) => Math.round(Date.parse(iso + "T00:00:00Z") / DAYMS);
const ribbonOldest = pulse.cards.slice(0, 4).reduce((m, c) => (c.iso < m ? c.iso : m), pulse.today);
export const wnPlan = { windowDays: Math.max(30, dayOf(pulse.today) - dayOf(ribbonOldest) + 1) };
