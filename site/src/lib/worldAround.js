/* «WHAT WAS HAPPENING AROUND THEM» for one person (kit PersonWorldAround, Kit PR #57 eventsAroundStops): the mass-death events the Record Atlas dates and
   places at somewhere this person is DATED at, in the years they could have been there. It describes the times and never claims the person was touched.

   THE STOPS are only places the archive's own record dates, in order: the birth or baptism place, a dated event in a place (the kinds the era notes use, plus
   marriage), a marriage place with its date, the death place and the burial place (dated by the death year). A year counts only where it is a plain date
   (plainYear: «ABT 1840», «BEF 1850» give none); the birth year may be the year a phrase holds, as the living rule reads it. A place counts only by its FIRST
   comma part (the town) and only where the Atlas slice holds that town under that name; a country or a region in the slice is not a place a person lived at.
   Where the first dated place is not the birth or baptism place, the window starts at that place's own year, not at the birth: nothing is claimed for the
   years before it. A person with no death year is placed only up to the last year the record dates. A stop with no year is not a stop.
   Never called for a living person (the page does not call it) and never for a person born inside the living window. */
import { eventsAroundStops } from "@daviddef/archive-kit/lib/personstory.js";
import { plainYear } from "@daviddef/archive-kit/lib/era.js";
import { gedYear } from "./storyFamily.js";

const KINDS = new Set(["birth", "christening", "baptism", "death", "burial", "residence", "census", "immigration", "naturalisation", "marriage"]);
const yearOf = (d) => { const m = /(\d{4})$/.exec(String(d || "").trim()); return m ? Number(m[1]) : null; };
const plain = (d) => (d ? plainYear(String(d), yearOf(d)) : null);

export function worldFor(p, slice, events) {
  const towns = new Map((slice.places || []).filter((x) => x.n && x.n !== x.cn).map((x) => [x.n, x]));
  const town = (s) => { const first = String(s || "").split(",")[0].trim(); return towns.has(first) ? first : null; };
  const dated = [];   // [name, year, isStart]
  const add = (place, year, start = false) => { const name = town(place); if (name && Number.isInteger(year)) dated.push({ name, year, start, i: dated.length }); };
  const bornYear = gedYear(p.born || p.byear), diedYear = gedYear(p.died || p.dyear);
  add(p.bornPlace, plain(p.born) ?? bornYear, true);
  add(p.baptisedPlace, plain(p.baptised), true);
  for (const e of p.events || []) if (KINDS.has(e.kind)) add(e.place, plain(e.date));
  for (const s of (p.rel && p.rel.spouses) || []) add(s.marriedPlace, plain(s.marriedDate));
  add(p.diedPlace, plain(p.died) ?? diedYear);
  add(p.burial, plain(p.died) ?? diedYear);
  if (!dated.length) return [];
  dated.sort((a, b) => a.year - b.year || (b.start - a.start) || a.i - b.i);
  const stops = [];
  for (const d of dated) if (!stops.length || stops[stops.length - 1].name !== d.name) stops.push({ name: d.name, from: d.year });
  const born = dated[0].start && bornYear ? Math.min(bornYear, dated[0].year) : dated[0].year;
  const last = dated[dated.length - 1].year;
  const end = diedYear ? Math.max(diedYear, last) : last;
  return eventsAroundStops(stops, born, end, slice, events);
}
