# The second Blažević family is the first one

*2 December 2026. The last open item of the Senj births 1878–1894 work: a second couple in the tree, «Ivana Blažević» and «Marije»,
with a son Vladamir, who might be a second record of Ivan Blažević and Marija née Tomljanović. Read in the cached Senj death book
(waypoint 9R2D-K6D, image 605). The tree's owner asked for it to be settled on the evidence, and it is.*

## The entry

Senj deaths 1859–1907, image 605, entry 16 (cut from the saved image and read at full size; snapshot
[/snapshots/#senj-death-1905-02-vladimir-blazevic](/snapshots/#senj-death-1905-02-vladimir-blazevic)):

> 1905, 8 February. «Blažević Vladimir», a son («sin»), «Financ. nadstražara Ivana Blaževića i supruge mu Marije», Senj, Roman
> Catholic, «4 god.». Cause «Rachitis»; no sacraments entered; buried at Sv. Vid on 10 February; the burier «Nikola Franki», chaplain.

The name index copies it as «Vladimir Blažević», age 4, parents «Ivana Blažević» and «Marije». The tree spells him «Vladamir»,
born 1901 (the age at death taken back) and died 1905, with a death citation to this very image; it had no day.

## Why the couple is the one already in the tree

- **The names are the genitive.** «Ivana Blaževića» is the genitive of Ivan Blažević, and «supruge mu Marije» is the genitive of Marija: a parents
  column writes the father's and the mother's names in the case the sentence needs. The index has copied them as a man called Ivana and a woman
  called Marije with no surname. The death of Joso (Josip Anton) in 1895 (image 490 entry 45) wrote them the same way, and the tree's owner had
  already confirmed that child as the one baptised to Ivan Blažević and Marija née Tomljanović (births image 255 entry 6).
- **The man's work agrees.** Ivan Blažević is a finance guard («financijalni stražar», 1885; «kr. fin. mornar», 1888; «financ. stražar», 1890) at
  Senj in the baptisms of his children, and «Financ. nadstražar», an overseer of the finance guard, in 1905; in 1906 the death of his son Mate calls
  him a retired finance guard, with Marija (deaths image 624 entry 41).
- **There is no other Ivan.** The births book of 1878–1894 has five entries with a father called Ivan Blažević at Senj, all of them the
  finance guard and Marija née Tomljanović (images 128, 156, 194, 226 and 255). Senj baptisms on film stop at 1894 (see the search register), so the birth of 1901 is not read; the
  death entry is the evidence.

## What the tree held, and what is published

| In the tree | Published as |
|---|---|
| «Ivana Blažević», recorded as a man, on a family of an unnamed father and an unnamed mother with thirteen other children (Anton 1835, Gerga 1837 and eleven without dates) | the same man as Ivan Blažević; he stays on his own parents' family, and leaves that family's children (`parents=keep`) |
| «Marije», no surname | the same woman as Marija Tomljanović |
| Vladamir Blažević, 1901–1905, on the second couple | a child of Ivan and Marija, with the day of his death, 8 February 1905, and the cause |

The two families the couple had in the tree are one family with six children (Josip 1885, Ivan 1888, Mate 1890, Marijan 1891, Josip Anton 1894,
Vladimir 1901). `tools/gedcom.py` (`apply_merges`) now pools two families that name the same two spouses after a merge; without it a page would
list the wife twice. The merge rows are in `data/tree-merges.tsv`.

## Two things this settles

- **/impossible/ — the case that prompted the sex-against-name check was a false alarm.** «Ivana Blažević», recorded M, is the man, and M is right; the
  name was a case form. The check's other findings are not touched, and the page now says so.
- **Given names.** «Marije» is now an attested form of Maria in the Atlas (the genitive, written after «supruge mu»). «Ivana» as the genitive of Ivan is not
  added: «Ivana» is already the woman's name there, and making it case-by-case would weaken it.

## Left for the tree owner

- Vladimir's birth in 1901 (Senj baptisms on film stop at 1894). The tree's year is the age taken back from 1905.
- The records of the unnamed father and mother of the family of thirteen: they are placeholders («Unknown Sorting Working Blažević»), not people;
  nothing here supports them.
