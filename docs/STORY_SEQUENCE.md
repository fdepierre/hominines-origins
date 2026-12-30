# Timelines and story sequence

What each of the three timelines shows, and the order in which its story is told.
Read this before changing a story text, an arrow or Play.

**Status: proposal, 30 December 2026.** The "Today" sections describe the application with pull requests
86, 88 and 91. The sequences are not coded yet: Franck has to agree with them first.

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

## Why the stories are hard to follow today

| View | What Play tells | What the arrows do |
|---|---|---|
| Discovery | one or two sentences per species | they appear at their start date; no sentence mentions them |
| Hominins | the species, then each of its movements | the arrow is often drawn before the voice reaches it |
| *Homo sapiens* | a shared text, then up to ten regions | the date moves on during the texts, so arrows appear while another region is being told |

The arrows follow the **date**. The voice follows a **queue of texts**. Nothing ties the two together.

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
**(90)** marks an arrow of pull request 90, not merged yet. "To write" marks a missing sentence.

## Discovery: 15 scenes

| # | Years ago | Told | Arrow |
|---|---|---|---|
| 1 | 7,000,000 | Sahelanthropus, the start in Africa | none |
| 2 | 4,100,000 | Lucy and her kind | none |
| 3 | 2,400,000 | *Homo habilis* | none |
| 4 | 1,800,000 | *Homo erectus*, in Africa and Asia | `georgicus / 0`, Africa to the Caucasus; sentence to write |
| 5 | 1,000,000 | Ancient skulls in China | none |
| 6 | 700,000 | *Homo heidelbergensis* | none: the route is only a model |
| 7 | 400,000 | Neanderthals | none |
| 8 | 335,000 | *Homo naledi* | none |
| 9 | 315,000 | *Homo sapiens*, in Africa | none |
| 10 | 100,000 | *Homo floresiensis* | none |
| 11 | 70,000 | We leave Africa for the other continents | `sapiens-dispersal / 0` |
| 12 | 45,000 | Europe and Asia; Africa at the same time | `sapiens-upper-paleo / 1` |
| 13 | 23,000 | From Siberia to America | `sapiens-americas / 0` |
| 14 | 15,500 | Then south, to South America | `sapiens-americas / 3` |
| 15 | 9,000 | Hunter-gatherers become farmers, then the closing sentence | `sapiens-neolithic / 0` |

## Hominins

One scene per species, in order of appearance, then one scene for each of its movements.
The movement scene begins only after the species scene has ended, and draws its arrow then.

| Species | Movement scenes |
|---|---|
| *Homo georgicus* | `georgicus / 0` |
| *Homo erectus* | `erectus / 0` |
| *Homo heidelbergensis* | `heidelbergensis / 0`, told as a hypothesis |
| Neanderthals | `neanderthal / 0` |
| *Homo sapiens* | five only: `sapiens-levant / 0`, `sapiens-dispersal / 0` and `/ 1`, `sapiens-upper-paleo / 1`, `sapiens-americas / 0` |

The other *Homo sapiens* movements are told in the *Homo sapiens* view, region by region.

## *Homo sapiens*

Each period opens with its shared text, without an arrow.

### Born in Africa

| # | Years ago | Region | Arrow |
|---|---|---|---|
| 1 | 315,000 | shared text | none |
| 2 | 300,000 | Africa: Jebel Irhoud, then Omo Kibish | none |

### Peopling the Earth

| # | Years ago | Region | Arrow |
|---|---|---|---|
| 1 | 130,000 | shared text | none |
| 2 | 130,000 | West Asia: Skhul and Qafzeh | `sapiens-levant / 0` |
| 3 | 75,000 | Africa: Blombos | none |
| 4 | 70,000 | Out of Africa, for all other regions | `sapiens-dispersal / 0` |
| 5 | 55,000 | West Asia: Manot | none |
| 6 | 50,000 | South Asia: Fa-Hien, Dhaba | `sapiens-dispersal / 2` **(90)**, to write |
| 7 | 50,000 | Southeast Asia | none: no sourced arrow |
| 8 | 50,000 | Oceania: Madjedbebe | `sapiens-dispersal / 1` |
| 9 | 45,000 | Europe: Ranis | `sapiens-upper-paleo / 1` |
| 10 | 45,000 | Central Asia: Ushbulak | none: no sourced arrow |
| 11 | 45,000 | Siberia: Ust'-Ishim | `sapiens-upper-paleo / 0` |
| 12 | 40,000 | East Asia: Tianyuan | none: no sourced arrow |
| 13 | 23,000 | Americas: from Siberia to Alaska | `sapiens-americas / 0` |
| 14 | 15,500 | Americas: along the Pacific, then to South America | `sapiens-americas / 1`, then `/ 3` |
| 15 | 13,000 | Americas: the ice-free corridor, eastern Brazil, southern Patagonia | `sapiens-americas / 2`, `/ 4`, `/ 5` |

### Farming and herding

| # | Years ago | Region | Arrow |
|---|---|---|---|
| 1 | 11,700 | shared text | none |
| 2 | 11,000 | West Asia: Jerf el Ahmar, Aşıklı Höyük | none |
| 3 | 10,000 | Americas: Llanos de Moxos, Balsas | none |
| 4 | 9,000 | Europe: farmers from Anatolia | `sapiens-neolithic / 0` |
| 5 | 8,000 | East Asia: millet and rice | none |
| 6 | 8,000 | Siberia: Lake Baikal | none |
| 7 | 8,000 | Southeast Asia: Timor and Alor | none |
| 8 | 7,000 | Africa: Takarkori | none |
| 9 | 7,000 | South Asia: Mehrgarh | none |
| 10 | 7,000 | Oceania: Kuk | none |
| 11 | 6,700 | Africa: farmers and herders reach Morocco | `sapiens-africa-later / 2`, then `/ 3` **(90)**, to write |
| 12 | 5,500 | Central Asia: Botai | none |
| 13 | 5,000 | Africa: sorghum in eastern Sudan | none |

### Living in greater numbers

| # | Years ago | Region | Arrow |
|---|---|---|---|
| 1 | 5,000 | shared text | none |
| 2 | 5,000 | Africa: Lothagam, northern Mali | `sapiens-africa-later / 0`, then `/ 1` |
| 3 | 5,000 | Americas: Caral, and the American Arctic | `sapiens-americas / 6` |
| 4 | 4,900 | East Asia: Liangzhu | `sapiens-neolithic / 1` **(90)**, to write |
| 5 | 4,500 | South Asia: the Indus cities | `sapiens-bronze / 7` **(90)**, to write |
| 6 | 4,500 | Europe: Stonehenge | `sapiens-bronze / 0` |
| 7 | 4,000 | West Asia: Ur | none |
| 8 | 4,000 | Central Asia: Tasbas and Begash | `sapiens-bronze / 3` **(90)**, to write |
| 9 | 4,000 | Southeast Asia: Man Bac | `sapiens-bronze / 6` **(90)**, to write |
| 10 | 3,400 | Siberia: herders at Lake Baikal | none |
| 11 | 3,000 | Oceania: Teouma | `sapiens-bronze / 9` **(90)**, to write |
| 12 | 2,000 | closing sentence, for all regions | none |

## Gaps to settle

- **No sourced arrow** reaches Southeast, East or Central Asia during "Peopling the Earth". Do not draw one without
  a peer-reviewed article.
- **Arrows left out of the stories**, visible when exploring: `sapiens-americas / 7`, `sapiens-africa-later / 4`,
  `sapiens-bronze / 1`, `/ 2`, `/ 4`, `/ 5`, `/ 8` and `/ 10`.
- **Ranis is about 47,500 years old**, but the arrow to Europe starts at 45,000. The scene uses 45,000 so that the
  arrow is not told too early; the text keeps the date of the site.
- Some scene dates (Lake Baikal, Timor and Alor, East Asia) only place the scene inside a longer, sourced interval.
- The *Homo sapiens* story takes a little over six minutes today. The new length has to be measured.

## Keeping this file up to date

Change this file in the same pull request as any change to a story text, an arrow, a period or Play.
