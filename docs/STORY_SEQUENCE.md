# Timelines and story sequence

What each of the three timelines shows, and the order in which its story is told.
Read this before changing a story text, an arrow or Play.

**Status, 30 December 2026.** Franck agreed with the sequences. The three stories are coded in `app/index.html`:
`DISCOVERY_SCENES`, `homininScenes()` and `SAPIENS_PERIODS`, all played by `playScenes()`.

The scientific reference for every date and route stays `data/Hominins-Morphology-Pigmentation.md`
(tables "Movements shown on the map" and the regional tables). This file only orders what is already there.

## The three timelines

| View | Range | Rows | Question it answers |
|---|---|---|---|
| Discovery (`simple`) | 7.5 million to 2,000 years ago | nine groups | Who were the hominins? |
| Hominins (`detailed`) | 7.5 million to 2,000 years ago | one per species, *Homo sapiens* on one row | What do we know about each species? |
| *Homo sapiens* (`sapiens`) | 315,000 to 2,000 years ago | ten regions, under four shared periods | How did we people the Earth? |

The scale is logarithmic in all three. The four shared periods may overlap; they are a choice of the application,
not a scientific division.

## Why the stories are hard to follow without scenes

| View | What Play tells | What the arrows do |
|---|---|---|
| Discovery, before the scenes | one or two sentences per species | they appeared at their start date; no sentence mentioned them |
| Hominins, before the scenes | the species, then each of its movements | the arrow was often drawn before the voice reached it |
| *Homo sapiens*, before the scenes | a shared text, then up to ten regions | the date moved on during the texts, so arrows appeared while another region was being told |

The arrows follow the **date**. The voice follows a **queue of texts**. Only scenes tie the two together.

## The rule

A story is a list of **scenes**. A scene has one date, one place, one or two sentences, and usually one arrow.
When a scene has two or three, each is drawn with the sentence that names it, one after the other.

1. The needle moves to the date of the scene, then stops.
2. The place, or the figure, is highlighted.
3. The sentence starts and the arrow is drawn **at the same moment**.
4. When the sentence ends, the arrow stays as a thin line, and the next scene begins.

Consequences:

- During a story, an arrow without a sentence is not drawn. It stays visible when the reader explores alone.
- The needle never moves while a sentence is being said, and never goes back.
- Scenes follow the dates. Two regions with close dates follow the geographic path from Africa, never a ranking.
- An arrow is never told before its earliest date (`hominin:dateFrom`).
- Without the voice, the subtitles follow the same scenes.
- A click still shows silently, and stops the story.

Arrows are written below as `species id / index` in `hominin:migrations`.

## Discovery: 22 scenes

Coded. "Own" means the `hominin:storyText` of the species; the other texts are in `DISCOVERY_SCENES`.

| # | Years ago | Told | Text | Arrow |
|---|---|---|---|---|
| 1 | 7,000,000 | Sahelanthropus, the start in Africa | own | none |
| 2 | 4,100,000 | Lucy and her kind | own | none |
| 3 | 2,400,000 | *Homo habilis* | own | none |
| 4 | 1,800,000 | *Homo erectus*, in Africa and Asia, as far as Java | own | `erectus / 0` |
| 5 | 1,780,000 | People in the Caucasus | scene | `georgicus / 0` |
| 6 | 1,000,000 | Ancient skulls in China | own | none |
| 7 | 700,000 | *Homo heidelbergensis* | own | none: the route is only a model |
| 8 | 400,000 | Neanderthals | own | none |
| 9 | 335,000 | *Homo naledi* | own | none |
| 10 | 315,000 | *Homo sapiens*, in Africa | own | none |
| 11 | 100,000 | *Homo floresiensis* | own | none |
| 12 | 70,000 | We leave Africa for the other continents | own | `sapiens-dispersal / 0` |
| 13 | 50,000 | South Asia, and Australia | scene | `sapiens-dispersal / 1`, `/ 2` |
| 14 | 45,000 | Africa at the same time | own | none |
| 15 | 44,000 | Siberia, and Europe | scene | `sapiens-upper-paleo / 0`, `/ 1` |
| 16 | 36,000 | We live in several regions: China, Australia, Indonesia, France | own | none |
| 17 | 23,000 | From Siberia to America | own | `sapiens-americas / 0` |
| 18 | 13,000 | Then south, to Patagonia | scene | `sapiens-americas / 3`, `/ 5` |
| 19 | 9,000 | Farming begins separately in several regions | own | `sapiens-neolithic / 0` |
| 20 | 5,500 | Farmers also move in China | scene | `sapiens-neolithic / 1` |
| 21 | 5,000 | Herders and other groups move in Africa | scene | `sapiens-africa-later / 0`, `/ 1` |
| 22 | 4,500 | One single species, all over the Earth | own | none |

The arrows drawn are those of the scenes already told.
The arrows of a scene appear together, with its first words. Those of *Homo sapiens* stay to the end as thin lines;
those of other species leave with their species. A pause keeps them; moving the needle by hand shows every arrow of
the date again. If the needle is moved during the story, the story goes on from the scene at that date.

The texts of scenes 16 and 19, and those of the same phases in the Hominins story, name places in several regions.
Their sources are those of the milestones `art-sulawesi-fig`, `lake-mungo`, `yana`, `art-chauvet`, `amur-pottery`, `hoyo-negro`,
`first-farming`, `balsas-maize`, `kuk-new-guinea` and `takarkori-milk`, and, for Tianyuan, Gobero and the crops of China, the
regional tables and section 7b3 of `data/Hominins-Morphology-Pigmentation.md`. Skin colours keep the sources of their phase.

## Hominins: 38 scenes

Coded: `homininScenes()` builds them from `species.json`. One scene per species or phase of *Homo sapiens*, at the date it
appears, with its `hominin:spokenText`; then one scene per movement, at its `hominin:dateFrom`, with the text and the arrow
of that movement. At the same date, the species comes first. A movement much later than its species comes at its own date.

| Species | Movement scenes, and years ago |
|---|---|
| *Homo georgicus* | `georgicus / 0`, 1,850,000 |
| *Homo erectus* | `erectus / 0`, 1,800,000 |
| *Homo heidelbergensis* | `heidelbergensis / 0`, 700,000, told as a hypothesis |
| *Homo sapiens* | seven only (`HOMININS_SAPIENS_MOVEMENTS`): `sapiens-levant / 0`, 130,000; `sapiens-dispersal / 0`, 70,000, `/ 1`, 65,000, and `/ 2` (South Asia) and `/ 3` (East Asia), 60,000; `sapiens-upper-paleo / 1`, 45,000; `sapiens-americas / 0`, 23,000 |
| Neanderthals | `neanderthal / 0`, 59,000 |

About 21 minutes in French, estimated from the length of the texts, not measured.
During Play, Previous and Next go from one scene to the next; outside Play, from one species to the next.

The other *Homo sapiens* movements are told in the *Homo sapiens* view, region by region.

## *Homo sapiens*: 61 scenes

Coded: `scenes` in `SAPIENS_PERIODS`, played as `SAPIENS_SCENES`. Each period opens with its shared text, without an arrow.

### Born in Africa

| # | Years ago | Region | Sentence begins | Arrow |
|---|---|---|---|---|
| 1 | 315,000 | all | shared text | none |
| 2 | 300,000 | Africa | In North Africa, the oldest known Homo sapiens lived at Jebel… | none |
| 3 | 300,000 | other regions | This application shows no trace of Homo sapiens in the other… | none |

### Settling the whole Earth

| # | Years ago | Region | Sentence begins | Arrow |
|---|---|---|---|---|
| 1 | 130,000 | all | shared text | none |
| 2 | 130,000 | West Asia | In the Levant, we, Homo sapiens, lived at Skhul and Qafzeh… | `sapiens-levant / 0` |
| 3 | 75,000 | Africa | In southern Africa, we, Homo sapiens, pierced shells at Blombos, South… | none |
| 4 | 70,000 | Africa | Then groups left Africa for the other continents. Studies date this… | `sapiens-dispersal / 0` |
| 5 | 55,000 | West Asia | We, Homo sapiens, were also present at Manot, in the Levant,… | none |
| 6 | 50,000 | South Asia | One team argues that groups from East Africa followed the coasts… | `sapiens-dispersal / 2` |
| 7 | 50,000 | South Asia | In Sri Lanka, we, Homo sapiens, lived in Fa-Hien Cave about… | none |
| 8 | 50,000 | Southeast Asia | We, Homo sapiens, lived in Southeast Asia 50,000 years ago. Some… | none |
| 9 | 50,000 | Oceania | Groups from Southeast Asia reached Australia. Researchers still debate the date.… | `sapiens-dispersal / 1` |
| 10 | 45,000 | Europe | In Western Europe, we, Homo sapiens, lived at Ranis, Germany, about… | none |
| 11 | 45,000 | Europe | Other groups arrived from Southwest Asia, about 45,000 to 38,000 years… | `sapiens-upper-paleo / 1` |
| 12 | 45,000 | Central Asia | In eastern Kazakhstan, tools from Ushbulak are about 45,000 years old.… | none |
| 13 | 45,000 | Siberia | In western Siberia, Russia, a man lived at Ust’-Ishim about 45,000… | `sapiens-upper-paleo / 0` |
| 14 | 45,000 | East Asia | We, Homo sapiens, may have reached East Asia from the south. DNA… | `sapiens-dispersal / 3` |
| 15 | 45,000 | East Asia | Another route is possible, in the north, from the Altai… | `sapiens-upper-paleo / 2` |
| 16 | 40,000 | East Asia | In northern China, a person lived at Tianyuan, near Beijing, about… | none |
| 17 | 38,000 | East Asia | About 38,000 years ago, we, Homo sapiens, crossed the sea to… | `sapiens-upper-paleo / 3` |
| 18 | 23,000 | Americas | Groups went from Siberia to Alaska, when the sea was lower.… | `sapiens-americas / 0` |
| 19 | 16,000 | Americas | These groups may have gone south along the Pacific coast. | `sapiens-americas / 1` |
| 20 | 15,000 | Americas | Then groups reached South America, about 15,500 to 14,000 years ago. | `sapiens-americas / 3` |
| 21 | 13,500 | Americas | In North America, we, Homo sapiens, lived at least 13,500 years… | none |
| 22 | 13,000 | Americas | Other groups reached eastern Brazil and southern Patagonia. | `sapiens-americas / 4`, `sapiens-americas / 5` |

### Farming and herding

| # | Years ago | Region | Sentence begins | Arrow |
|---|---|---|---|---|
| 1 | 11,700 | all | shared text | none |
| 2 | 11,000 | West Asia | In the Levant, we, Homo sapiens, grew cereals that were still… | none |
| 3 | 10,000 | Americas | In Amazonia, we, Homo sapiens, grew manioc and squash in the… | none |
| 4 | 9,000 | Europe | Farmers arrived in Europe from Anatolia (Turkey). | `sapiens-neolithic / 0` |
| 5 | 9,000 | Europe | Thousands of years later, in Western Europe, hunter-gatherers and farmers were neighbours. | none |
| 6 | 8,000 | Siberia | In southern Siberia, Russia, we, Homo sapiens, hunted deer and fished… | none |
| 7 | 8,000 | East Asia | In northern China, we, Homo sapiens, grew millet. In eastern China,… | none |
| 8 | 8,000 | Southeast Asia | In the islands of Southeast Asia, hunter-gatherers lived on Timor and… | none |
| 9 | 7,000 | Africa | In the Sahara, herders used milk at Takarkori, Libya, about 7,000… | none |
| 10 | 7,000 | Africa | In northern Morocco, farmers from the Iberian Peninsula mixed with the… | `sapiens-africa-later / 2` |
| 11 | 7,000 | South Asia | In the Indus region, we, Homo sapiens, lived by farming at… | none |
| 12 | 7,000 | Oceania | In Melanesia, we, Homo sapiens, grew bananas and yams about 7,000… | none |
| 13 | 6,700 | Africa | On the coast of Morocco, some people had ancestors mostly from… | `sapiens-africa-later / 3` |
| 14 | 6,000 | East Asia | Farmers from the Yellow River region settled in the high valleys… | `sapiens-neolithic / 1` |
| 15 | 5,500 | Central Asia | In northern Kazakhstan, we, Homo sapiens, lived at Botai about 5,500… | none |

### Living in larger communities

| # | Years ago | Region | Sentence begins | Arrow |
|---|---|---|---|---|
| 1 | 5,000 | all | shared text | none |
| 2 | 5,000 | Africa | In East Africa, herders built a large cemetery together at Lothagam,… | `sapiens-africa-later / 0` |
| 3 | 5,000 | Africa | Groups who spoke Bantu languages gradually migrated south from western Central… | `sapiens-africa-later / 1` |
| 4 | 5,000 | Siberia | In southern Siberia, Russia, we, Homo sapiens, lived by hunting and… | none |
| 5 | 5,000 | Siberia | Further west, in the Altai Mountains, herders arrived from the steppe… | `sapiens-bronze / 1` |
| 6 | 5,000 | Americas | In the far north, another group from Siberia, the Paleo-Inuit, reached… | `sapiens-americas / 6` |
| 7 | 4,900 | East Asia | In eastern China, near the lower Yangtze River, Liangzhu was a… | none |
| 8 | 4,500 | Africa | In the Sahara, in northern Mali, pearl millet gradually became a… | none |
| 9 | 4,500 | Americas | In the Andes and along their coast, we, Homo sapiens, built… | none |
| 10 | 4,500 | Europe | In northwestern Europe, we, Homo sapiens, built Stonehenge, England, in several… | none |
| 11 | 4,500 | Europe | In central Europe, groups arrived from the steppe north of the… | `sapiens-bronze / 0` |
| 12 | 4,500 | South Asia | In the Indus region, large cities grew. Two examples are Mohenjo-daro,… | none |
| 13 | 4,200 | Southeast Asia | In the islands of Southeast Asia, farmers sailed from Taiwan to… | `sapiens-bronze / 11` |
| 14 | 4,000 | West Asia | In Mesopotamia, the city of Ur, in southern Iraq, was large… | none |
| 15 | 4,000 | Central Asia | In the mountains of eastern Kazakhstan, at Tasbas and Begash, herders… | none |
| 16 | 4,000 | Central Asia | Further south, a few people lived near the cities of the… | `sapiens-bronze / 3` |
| 17 | 4,000 | Southeast Asia | In mainland Southeast Asia, farmers from the north mixed with hunter-gatherers… | `sapiens-bronze / 6` |
| 18 | 3,800 | South Asia | In eastern India, some people also had ancestors from Southeast Asia.… | `sapiens-bronze / 7` |
| 19 | 3,400 | Siberia | Near Lake Baikal, herders arrived about 3,400 years ago. | none |
| 20 | 3,000 | Oceania | In Melanesia, seafarers settled at Teouma, Vanuatu, about 3,000 years ago.… | `sapiens-bronze / 9` |
| 21 | 2,200 | closing sentence | We are all Homo sapiens, one single species. We come from… | none |

Several scenes share a date: the needle waits, and the arrows come one sentence at a time. The arrows already told stay
as thin lines without their dates, so the map stays readable near 3,000 years ago. The panel shows the scenes of a region
as one text. During Play, Previous and Next go from one scene to the next; outside Play, from one period to the next.
On a phone, in the three stories, the map slides to the arrow, the region or the finds being told, and comes closer when the
arrow would be only a few pixels long. While the story plays, earlier arrows and the milestones are paler.

## Gaps to settle

- **No sourced arrow** reaches Central Asia during "Settling the whole Earth". Do not draw one without a peer-reviewed
  article. For Southeast Asia, one 2026 article (Shipton, 10.1002/evan.70027) proposes a movement from South Asia as a
  new hypothesis. It is kept in reserve, like Taiwan to the Ryukyu Islands (Kaifu, 10.1126/sciadv.adv5507).
- **The two routes to East Asia are told together**, the southern one, then the northern one. Neither is presented as
  the only one.
- **Arrows left out of the stories**, visible when exploring: `sapiens-americas / 2` and `/ 7`,
  `sapiens-africa-later / 4`, `sapiens-bronze / 2`, `/ 4`, `/ 5`, `/ 8` and `/ 10`.
- **Ranis is about 47,500 years old**, but the arrow to Europe starts at 45,000. The scene uses 45,000 so that the
  arrow is not told too early; the text keeps the date of the site.
- Some scene dates (Lake Baikal, Timor and Alor, East Asia) only place the scene inside a longer, sourced interval.
- The *Homo sapiens* story is longer than before: about 9 min 50 s in French, measured with a
  simulated voice (a little over six minutes before the scenes). In English it took 8 min 30 s; the plain English of
  31 December 2026 is about 14% longer, so expect a little under 10 minutes (estimated, not measured).

## Keeping this file up to date

The English of the stories follows *English to be translated* in `data/data-schema.md`.
Change this file in the same pull request as any change to a story text, an arrow, a period or Play.
