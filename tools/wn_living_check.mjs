// node tools/wn_living_check.mjs [--dist site/dist] : the living guard on What's new (Kit v3: people strip, chips, feed), held to a MADE-UP fixture and,
// when it is there, to the built page. No real person is named here; the fixture's people do not exist.
//
//  1. FIXTURE. A made-up living person (page /people/zz-fixture-living/, name "Zorana Fixturovic") is named in a search row's `for`, in a row's text,
//     and in a was / now chip; a made-up dead person is named beside them. Built with lib/wnLiving.js (the same function lib/pulse.js calls) the living
//     person is in no entry's people, in the people strip, in a was/now chip, in the feed items or in the Atom text, and the dead person still is
//     (so the test is not passing on an empty page). A CONTROL build with no guard shows the living person in all of those: the test can fail.
//     A chip that carries a year on or after the kit's cutoff year goes, and takes its partner with it.
//  2. THIS ARCHIVE'S DATA. src/data/living.json (the same list the person pages and the other gates read) against the real log, built the way
//     lib/pulse.js builds it (no Atlas receipts: they need the network): none of the withheld pages or names is in an entry's people, the strip or the feed.
//     Counts only are printed, never a name.
//  3. THE BUILT SITE (when --dist is given and built): /whats-new/ (and the older-days files, and the feed) hold no withheld page address; the feed is
//     well-formed Atom with no withheld name.
import fs from "fs"; import path from "path"; import { fileURLToPath, pathToFileURL } from "url";

const here = path.dirname(fileURLToPath(import.meta.url));
const site = path.join(here, "..", "site");
const kit = path.join(site, "node_modules", "@daviddef", "archive-kit", "kit", "lib");
const { buildPulse } = await import(pathToFileURL(path.join(kit, "pulse.js")).href);
const { peopleOf, feedEntries, atomFeed } = await import(pathToFileURL(path.join(kit, "wn.js")).href);
const { livingGuard } = await import(pathToFileURL(path.join(site, "src", "lib", "wnLiving.js")).href);

let bad = 0, n = 0;
const ok = (label, cond, detail) => { n++; if (!cond) { bad++; console.log("  FAIL  " + label + (detail ? "\n         " + detail : "")); } else console.log("  ok    " + label); };
const arg = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };

/* -------------------------------------------------------------------- 1. the fixture */
const TODAY = "2026-12-20", YEAR = 2026;
const LIVE_NAME = "Zorana Fixturovic", LIVE_PATH = "/people/zz-fixture-living/";
const DEAD_NAME = "Omar Fixturovic", DEAD_PATH = "/people/zz-fixture-dead/";
const fixtureLiving = [{ slug: "zz-fixture-living", name: LIVE_NAME, town: "Nowhere", country: "Nowhere" }];
const searched = { rows: [
  { src: "Fixture register", what: "baptisms 1880", when: "2026-12-19", outcome: "found", for: [[LIVE_PATH, LIVE_NAME], [DEAD_PATH, DEAD_NAME]], got: "a baptism" },
  { src: "Fixture register", what: "marriages 1900, for " + LIVE_NAME, when: "2026-12-18", outcome: "found", for: [[LIVE_PATH, LIVE_NAME]], got: "a marriage" },
  { src: "Fixture register", what: "deaths 1890", when: "2026-12-17", outcome: "nil" },
] };
const corrections = [
  { date: "2026-12-19", what: "A date was wrong in the tree", wasChip: "born 1850", nowChip: "born 1851" },                                   // fine: both stay
  { date: "2026-12-18", what: "A name was wrong", wasChip: LIVE_NAME, nowChip: "Someone Else" },                                             // names a withheld person: both go
  { date: "2026-12-17", what: "A year was wrong", wasChip: "born 1990", nowChip: "born 1850" },                                              // a year past the cutoff: both go
];
const build = (living) => buildPulse({ searched, corrections, worklist: [], counts: { people: 1 }, today: TODAY, ...(living ? { living } : {}) });
const stripOf = (p) => peopleOf(p.entries, p.guard);
const feedOf = (p) => {
  const items = feedEntries(p, { guard: p.guard, limit: 50, at: (e) => "https://example.test/whats-new/#d" + e.iso });
  return { items, atom: atomFeed(items, { site: "https://example.test/", title: "Fixture", self: "https://example.test/whats-new.atom", page: "https://example.test/whats-new/" }) };
};
const mentions = (s) => s.includes(LIVE_NAME) || s.includes(LIVE_PATH) || s.includes("zz-fixture-living");

const guard = livingGuard(fixtureLiving, YEAR);
ok("the guard comes from the living rows and the kit's cutoff year", guard.paths[0] === LIVE_PATH && guard.slugs[0] === "zz-fixture-living" && guard.names[0] === LIVE_NAME && guard.cutoffYear === YEAR - 80);

const ctl = build(null), ctlFeed = feedOf(ctl);
ok("control (no guard): the fixture's living person IS in the entries, the strip and the feed", JSON.stringify(ctl.entries).includes(LIVE_PATH) && stripOf(ctl).some(([h]) => h === LIVE_PATH) && mentions(ctlFeed.atom + JSON.stringify(ctlFeed.items)));
const g = build(guard), gFeed = feedOf(g);
ok("guarded: no entry's `for` holds the living person", !g.entries.some((e) => (e.people ? e.people.list : []).some(([h, nm]) => h === LIVE_PATH || nm === LIVE_NAME)));
ok("guarded: the people strip has the dead person and not the living one", stripOf(g).some(([h]) => h === DEAD_PATH) && !stripOf(g).some(([h, nm]) => h === LIVE_PATH || nm === LIVE_NAME));
ok("guarded: the feed items and the Atom text never say the living person", !mentions(JSON.stringify(gFeed.items) + gFeed.atom), "the withheld person's name or page is in the feed");
ok("guarded: the feed is well-formed Atom with the entries still in it", gFeed.atom.startsWith("<?xml") && gFeed.atom.includes("</feed>") && (gFeed.atom.match(/<entry>/g) || []).length === gFeed.items.length && gFeed.items.length >= 3);
const chips = g.entries.filter((e) => e.kind === "corrected").sort((a, b) => a.iso < b.iso ? 1 : -1);
ok("a was / now chip that is fine stays, both halves", chips[0] && chips[0].wasChip === "born 1850" && chips[0].nowChip === "born 1851");
ok("a chip that names a withheld person goes, and takes its partner", chips[1] && chips[1].wasChip === "" && chips[1].nowChip === "");
ok("a chip with a year on or after the cutoff goes, and takes its partner", chips[2] && chips[2].wasChip === "" && chips[2].nowChip === "");
ok("the control kept those chips (so the two checks above bite)", ctl.entries.filter((e) => e.kind === "corrected").every((e) => e.wasChip && e.nowChip));

/* -------------------------------------------------------------------- 2. this archive's own data */
const J = (f) => JSON.parse(fs.readFileSync(path.join(site, "src", "data", f), "utf8"));
const living = J("living.json");
const real = buildPulse({ searched: J("searched.json"), corrections: J("corrections.json"), worklist: J("worklist.json"), counts: { people: J("people.json").length }, living: livingGuard(living), snapshots: J("snapshots.json").rows });
const slugs = new Set(living.map((r) => r.slug));
const hitsPath = (h) => String(h).split("/").some((s) => slugs.has(s));
ok("this archive's living list is not empty (an empty guard would pass on nothing)", living.length > 0 && slugs.size > 0, "src/data/living.json holds nobody");
ok("the real log, guarded: no entry's `for` is a withheld page (" + real.entries.length + " entries)", !real.entries.some((e) => (e.people ? e.people.list : []).some(([h]) => hitsPath(h))));
const realStrip = peopleOf(real.entries, real.guard);
ok("the real people strip has " + realStrip.length + " people and none is withheld", realStrip.every(([h]) => !hitsPath(h)));
const realFeed = feedOf(real);
ok("the real feed (" + realFeed.items.length + " items) names no withheld page", !living.some((r) => realFeed.atom.includes("/people/" + r.slug + "/")));
const nm = living.filter((r) => r.name && r.name.trim().split(/\s+/).length > 1).map((r) => r.name.toLowerCase());
const realText = (JSON.stringify(real.entries) + realFeed.atom).toLowerCase();
ok("the real entries and the feed hold no withheld full name (" + nm.length + " names tried)", !nm.some((x) => realText.includes(x)));
ok("the real chips carry no year on or after the cutoff (" + real.entries.filter((e) => e.wasChip || e.nowChip).length + " chips)", real.entries.every((e) => ![e.wasChip, e.nowChip].some((c) => (String(c || "").match(/\b(1[5-9]\d\d|20\d\d)\b/g) || []).some((y) => +y >= guard.cutoffYear))));

/* -------------------------------------------------------------------- 3. the built site */
const dist = arg("--dist");
if (dist && fs.existsSync(path.join(dist, "whats-new", "index.html"))) {
  const files = [path.join(dist, "whats-new", "index.html"), path.join(dist, "whats-new.atom")];
  const od = path.join(dist, "whats-new-older");
  if (fs.existsSync(od)) for (const f of fs.readdirSync(od)) files.push(path.join(od, f));
  let bytes = 0, hits = 0, namehits = 0;
  for (const f of files) {
    if (!fs.existsSync(f)) continue;
    const t = fs.readFileSync(f, "utf8"); bytes += t.length;
    for (const r of living) if (t.includes("/people/" + r.slug + "/")) hits++;
    for (const x of nm) if (t.toLowerCase().includes(x)) namehits++;
  }
  ok("the built What's new, its older-days files and its feed (" + files.length + " files) link no withheld page", hits === 0, hits + " link(s)");
  ok("... and name no withheld person in full", namehits === 0, namehits + " name(s)");
  const atomPath = path.join(dist, "whats-new.atom");
  const atom = fs.existsSync(atomPath) ? fs.readFileSync(atomPath, "utf8") : "";
  ok("the built feed is Atom: one feed, entries with absolute links", /^<\?xml/.test(atom) && atom.includes("</feed>") && !/href="\//.test(atom) && (atom.match(/<entry>/g) || []).length > 0);
} else console.log("  --    built site not checked (no --dist, or it is not built)");

console.log(bad ? `\nwn_living_check: ${bad} of ${n} checks FAILED` : `\nwn_living_check: ${n} checks, all ok`);
process.exit(bad ? 1 : 0);
