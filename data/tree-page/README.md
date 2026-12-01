# Roots & Routes (the person-page viewer; the /roots/ page itself is retired)

**23 November 2026 (David: "roots and routes, remove it"):** the page at `/roots/` is gone, replaced estate-wide by the Tree Canvas on recordatlas.org. `/roots/` now redirects to `/trees/`
(Astro `redirects`, `site/astro.config.mjs`). What remains is the bare viewer at `/roots/view.html` (noindex), which the "Where they lived" frames on a person's page load, and
`site/public/roots-links.json`, which says which people have one. `roots.embed.html`, the fragment the page used, was deleted. The text below describes the viewer as it was when it was a page.


Ten views of every person in the archive who has died: hourglass, fan, whole-tree and close-family maps, Atlas map, movements, kinship, place lanes, eras,
lifespans, an Orphans tab, and the five animated views (Night sky, Ink ledger, Household, Generations, Where they lived). It was served at `/roots/` (now retired), and is
bare at `/roots/view.html` for the frames in "Where they lived, and what is still missing" on a person's page (story mode).

| File | What it is | Edit by hand? |
|---|---|---|
| `tree.json` | people, parent links, years, places, routes | no, generated |
| `place_map.json` | each place string with coordinates, country and Record Atlas id | no, generated (see below) |
| `place-additions.json` | place strings decided by hand, each with its reason | yes, with a reason |
| `atlas-data.json` | the Record Atlas slice: outlines, regimes, flags, events, collections | no, generated |
| `roots.html` | the viewer, whole; served bare at `/roots/view.html` for the person-page frames (`roots.embed.html`, the fragment for the old page, was deleted) | no, generated |
| `tree.report.json` | counts, and the 14 people whose dates are not one life | read it |
| `people.ged`, `slugs.json` | intermediates, not committed | no |

## Rebuild

```bash
python3 tools/build-tree-page.py --accept-unique   # rebuild everything and run the page's own checks
python3 tools/build-tree-page.py --check           # exit 1 if the page is older than the data it was built from
```

Needs the Record Atlas checkout (`RECORD_ATLAS`, default `~/Projects/Family Projects/Record Atlas`), read only. The skill's scripts are vendored in
`tools/tree-page/` (the family-tree-page skill, 1.7.5; the one local change is in `tree-views.template.html`: the «Not drawn yet» list, a function named `LISTED`
because the skill has its own `UND`, takes only rows with a name, a reason and a page that are not living, which none of this archive's `undrawn` rows is, so the
tab stays hidden), so CI and other sessions do not depend on `~/.claude`.

## What is and is not on the page

- **The living are on the page as name-and-family-only cards, and the page is noindex (David, 17 November 2026).** The people are `site/src/data/people.json`, which holds
  no living person; the 34 living people the archive already names on its noindex pages (`living.json`) are `living: true` cards in `undrawn`, with the name, the family colour and
  parent/spouse/child links, and **no** year, place, page link, count or sex. `/roots/` and `/roots/view.html` carry `<meta name="robots" content="noindex">` for that reason (so
  no AdSense there either). The converter's floor still drops anybody with no death recorded and a birth year in the last 110 years from the MAPS (106 people). Possible minors
  are not in `living.json` and so are nowhere. The page's own check fails the build on a living person's name on the maps.
- **Colour is the archive's own family** (`family` in people.json, the labels of `families.json`), not a surname spelling. Which spellings are one name is the
  Record Atlas catalogue's to say; nothing here lists them.
- **Places are never guessed.** 911 place strings come from `data/era-ground.tsv` (the town and point decided for each string as printed, with country from the
  Atlas's `geo.country_of` on the point); 21 from `place-additions.json`; the rest the Atlas names uniquely. A string that is more than one place, or names a
  country only, stays unresolved: the person is drawn at a relative's birth place (1,852 people, each marked `bpe` so the card carries an asterisk and the profile says "place taken from a relative, not recorded") or, with no relative placed, not drawn (307).
- **Sex is what the record holds.** `people.json` holds M, F or U (29 drawn people are U); the adapter writes U wherever there is no recorded sex and never infers one
  from a name or from the order two parents are listed. The viewer then says parent, child, spouse, sibling, "uncle or aunt" for them.
- **A place of death only where the record has one (1 December 2026, family-tree-page 1.7.5).** `dp` is the place of the register's **death** event and nothing else.
  Never the birth place, a residence or a burial: the register's `died` / `diedPlace` fall back to the burial where there is no death event, and the builder sends
  those to the converter as a burial (year approximate, no place of death). Words after «buried» in a death place, a citation, «(vp)» and «Died young» are not
  quoted (`death_words`). Not drawn by decision (`NO_DEATH_PLACE`): a death the corrections say is another person's, one with no document behind it, and one whose two
  death events name two places. Without a drawn place the person carries `dpu`, and `dpt` the record's own words where it names a place the map cannot show. A residence
  elsewhere is a route stop, never a death place.
- **Years.** `bye` («c.»): estimated from a relative, approximate, bounded or ranged, or from a christening or baptism. `dya` («c.»): a year of death that is
  approximate, bounded, ranged, doubted, or from a burial. `dye` («?»): no year of death is recorded (the converter adds 75 years), or the record says only «after» a
  year. A card born after 1920 that carried `dye` for an approximate death keeps it (the Atlas Tree Canvas reads `dye` there as «may be living»). Same flags on `undrawn` rows.
- **The archive's corrections win over the tree's years** (`YEARS_AS_CORRECTED`, `CARD_NO_DEATH` in the builder): where `corrections.json` gives another year, doubts one
  or says a death is not this person's, the page follows it. The person page still prints the register's value with the correction beside it. Each row is held to the
  register's present value, so the build stops when it changes. **A new correction of a year needs a row here.** Corrections that change only the day or month are not applied.
- **Full dates (`bd`, `dd`, 16 November 2026).** `tree.json` carries, per person and only where a day is known, `bd` (full birth date) and `dd` (full death date): the
  person's `born` / `died` string from `people.json`, byte for byte, in this archive's stored shape (`20 APR 1779`, `9 JUN 1628`: GEDCOM, upper-case month, day not
  padded; the person page shows the same date as `20 Apr 1779`). A year alone, a month and year, or an approximate or ranged date (`ABT`, `BEF`, `AFT`, `TO`, `FROM`,
  `BET`, `EST`, a long month, a note) gets no field: `by` / `dy` and the `bye` / `dya` / `dye` flags carry those. Nor does a christening's or burial's date, or one the
  builder's tables correct or doubt. Dead people only: the people here come from `people.json`,
  which holds no living person, and the converter's 110-year floor drops anyone with no death recorded. The Record Atlas Tree Canvas reads them; nothing else uses them.
- **Corrections count (`cx`, 16 November 2026).** `tree.json` carries, per person and only where it is 1 or more, `cx`: how many rows of `site/src/data/corrections.json`
  name the person (the row's `id`). It is the same filter the person page uses for "N corrections and notes have been recorded against this page", every kind
  counted (corrected, confirmed, upgraded, disputed, note, open), so the two always agree. A count only, never what a row says. 104 people carry it (127 rows); the
  11 people with a correction who are not drawn here, and the ids with no person page, carry none. `corrections.json` is one of the builder's inputs, so
  `--check` fails when a row is added and the tree page was not rebuilt. The Record Atlas Tree Canvas reads it and links to `/corrections/`.
- **Cards for people the maps skip (`undrawn`, 17 November 2026).** `tree.json` has a second list, `undrawn`, which the ten views ignore and the Record Atlas Tree Canvas
  draws as an unplaced card. **Every person the register publishes who is not drawn on the maps is one** (4,488 people in all: 4,060 drawn + 428 cards), and the 34 living are 34 more cards (462), in three kinds:
  (1) **no death recorded and born 1916 or later** (born 1916 to 1945 here; nobody living is in `people.json`): **name and family links only**, no year, place, page link or count,
  and **not** marked living, because nothing says they are (20); (2) a **conflict** (died before born, or over 110 years: not one life): the **death only**, the birth that cannot
  both be true is dropped (14, still listed in `tree.report.json`); (3) everyone else: their **details** (the year the register holds, parent/spouse/child links, page, correction count;
  394, of whom 220 have no year at all). `data/tree-cards.tsv` (`id|kind|why`) lists the people decided by hand: `slip` (a published name with a digit, a bracket or a note in it,
  drawn exactly as published, never hidden: the correction is David's) and `standin` (a record that stands for somebody; also flagged `placeholder: true`, on the map row if it is
  drawn). **Never drawn:** the 42 sorting buckets (`tools/buckets.py`, the `check_site` gate "no sorting buckets published") (the living are cards, above, and are not in `people.json`). Cards link only to people in `tree.json`. Counts are in `tree.report.json` under `undrawn`.
- **Two lives that cannot be one** (died before born, or over 110 years) are not drawn and are listed in `tree.report.json` under `conflicts`.
- **A route** (three or more places) is carried whole where the tree says "From X" on an immigration: Hedviga is Senj, Zimbabwe, South Africa (1975), Johannesburg
  (the arrival is dated, the place of death is not).
  "Zimbabwe" is country-level (the Atlas has no place of that name yet; the point is the centre of its outline) and is said to be so in `place-additions.json`.
