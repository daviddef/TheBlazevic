# Jure Grandić's children in the Senj death book, two missed baptisms, and three merges

*2 December 2026. The rest of the open items from the Senj births 1878–1894 work, read in the cached books
(Senj deaths 1859–1907, waypoint 9R2D-K6D; Senj births 1878–1894, waypoint 9R2D-JWL). Each entry was cut from the saved
image and read at full size; the death book's name index only said where to look. Nothing is merged on a resemblance:
the three merges are the tree owner's word, on the evidence below.*

## The deaths of Jure Grandić's children

Jure (Juraj, Georgius) Grandić lived at Senj house 508 in the 1870s, and had two wives, Johana née Bašić and, from 1886,
Lucia née Blažević (notes/senj-grandic-papic-2026-11-30.md). The death book gives seven of his children:

| Child | Died | Age as written | Parents as written | Image / entry |
|---|---|---|---|---|
| Petrus | 1 February 1875 | 1 year 7 months | Georgius Grandić, labourer, and Joanna | 229 / 15 |
| Antonius | 31 January 1877 | 8 months | Georgius Grandić, mason, and Joanna nata Bažić | 258 / 10 |
| Toma | 20 December 1882 | 2 days | Juraj Grandić, labourer, and Ivka | 334 / 115 |
| Franjo | 9 September 1883 | 13 | Juraj Grandić, gardener, and Johana | 345 / 97 |
| Nikola | 3 November 1890 | 21½, a theology student | Juraj Grandić, gardener, and the late Ika née Bašić | 433 / 87 |
| Frane Ivan | 28 January 1891 | 3½ | Jure Grandić, road mender, and Luca née Blažević | 437 / 10 |
| Tonica | 10 February 1891 | 2 | Jure Grandić, royal road mender, and Luca née Blažević | 438 / 15 |

Each age agrees with the baptism of the same child (the births books of 1859–77 and 1878–94): Petrus was born on 25 June
1873, Antonius on 30 May 1876, Franciscus on 1 October 1870 and Nikola on 8 May 1869. Five are children the tree holds
(Petrus, Antonius, Franciscus, Ivan Frane and Tonica); their pages now carry the day of death. Toma and Nikola are not in the tree:
Nikola's baptism row in /found/ gains his death, which the faint pencil note on his baptism had already given (3 November 1890,
as a theology student).

- **The name index is wrong on Nikola**: it reads «Mar 1890»; the page says «dne 3. studena», 3 November.
- **Petrus, day figure**: the figure is hard to tell from a 7 against the year's 1 and 7; the burial on 3 February excludes a 7, and the
  index reads 1 February.
- **«Gronica»** (Antonius, cause) is written as it is; no more is read into it.

## Two baptisms the first matching missed

The mother of Matija (born 10 February 1881, image 57 entry 9) and of Toma (born 19 December 1882, image 87 entry 87) is written
«Ivka rodj. Bašić», not Johana, so the matcher did not pair them with Jure and Johana. The husband and the maiden name are the
same, the entries on either side give Johana (Josip 1879, Juraj 1884), Toma's death entry gives the wife as «Ivka», and Ivka is a
short form of Ivana. Both are now in /found/. Matija has a slip over his remarks giving his death at Senj on 6 January 1953 and a
note under it giving a second marriage, as a widower, at Sv. Juraj on 24 May 1925 to Anđa Vrban.

## One more Grandić, read and not attached

Image 620 entry 15 (16 February 1906): «Zorka», 6, a daughter of «Gjure i Lucije Grandić», a day-labourer, pneumonia. The first names
fit Jure and Lucia, and no more than that is written, so she is not put on any page; the births book after 1894 is not read.

## Three merges, on the tree owner's word

On 2 December 2026 the tree's owner confirmed that each of three pairs of tree records is one child. The register evidence is on
/corrections/ for each; the merges are in data/tree-merges.tsv, applied when the pages are built, and the tree file is not edited.

- **Vincenco Papić** (survivor) and **Vicenco Marijan Papić**: one boy, born 15 July 1893, died 16 November 1893. The tree has the
  second record as a girl; the register enters the baptism as a son («zakonit»), so the survivor's sex stands (`sex=keep`).
- **Josip Prpić** (survivor) and the second **Josip Prpić** of 1880: one child, born 18 March 1880 to Marija Prpić. The second record
  was hung on Tone and Marija, who are Marija's parents; the survivor's parents stand and he leaves Tone's and Marija's children
  (`parents=keep`).
- **Josip Anton Blažević** (survivor) and **Joso Blažević**: one child, born 15 January 1894, died 13 May 1895. The second record was on
  a family of «Ivana Blažević» and «Marije»; the survivor's parents stand (`parents=keep`).

`tools/gedcom.py` (`apply_merges`) learnt the two options for this. Without `sex=keep` a different sex still stops the build, and
without `parents=keep` the retired record's parents are still added to the survivor's.

**The second Blažević family** (Ivana Blažević and Marije, with a Vladamir) was a second record of Ivan Blažević and Marija Tomljanović. It is settled in notes/senj-second-blazevic-family-2026-12-02.md. **Left alone, for the tree owner:** the death the tree gives to the Josip born in 1866 is the baby's (/people/josip-prpic-5/ says so).
