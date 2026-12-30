# Timelines and story sequence

What each of the three timelines shows, and the order in which its story is told.
Read this before changing a story text, an arrow or Play.

**Status, 30 December 2026.** Franck agreed with the sequences. The Discovery story is coded
(`DISCOVERY_SCENES` in `app/index.html`). The Hominins and *Homo sapiens* stories are not: they still work as
described in "Why the stories are hard to follow".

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
| Hominins | the species, then each of its movements | the arrow is often drawn before the voice reaches it |
| *Homo sapiens* | a shared text, then up to ten regions | the date moves on during the texts, so arrows appear while another region is being told |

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
"To write" marks a missing sentence.

## Discovery: 20 scenes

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
| 16 | 36,000 | Painted caves and figurines | own | none |
| 17 | 23,000 | From Siberia to America | own | `sapiens-americas / 0` |
| 18 | 13,000 | Then south, to Patagonia | scene | `sapiens-americas / 3`, `/ 5` |
| 19 | 9,000 | Hunter-gatherers become farmers | own | `sapiens-neolithic / 0` |
| 20 | 4,500 | One single species, all over the Earth | own | none |

Two scenes never share a date: the arrows drawn are those of the scenes already reached.
The arrows of a scene appear together, with its first words. Those of *Homo sapiens* stay to the end as thin lines;
those of other species leave with their species. A pause keeps them; moving the needle by hand shows every arrow of
the date again. If the needle is moved during the story, the story goes on from the scene at that date.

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
| 6 | 50,000 | South Asia: Fa-Hien, Dhaba | `sapiens-dispersal / 2`, to write |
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
| 11 | 6,700 | Africa: farmers and herders reach Morocco | `sapiens-africa-later / 2`, then `/ 3`, to write |
| 12 | 5,500 | Central Asia: Botai | none |
| 13 | 5,000 | Africa: sorghum in eastern Sudan | none |

### Living in greater numbers

| # | Years ago | Region | Arrow |
|---|---|---|---|
| 1 | 5,000 | shared text | none |
| 2 | 5,000 | Africa: Lothagam, northern Mali | `sapiens-africa-later / 0`, then `/ 1` |
| 3 | 5,000 | Americas: Caral, and the American Arctic | `sapiens-americas / 6` |
| 4 | 4,900 | East Asia: Liangzhu | `sapiens-neolithic / 1`, to write |
| 5 | 4,500 | South Asia: the Indus cities | `sapiens-bronze / 7`, to write |
| 6 | 4,500 | Europe: Stonehenge | `sapiens-bronze / 0` |
| 7 | 4,000 | West Asia: Ur | none |
| 8 | 4,000 | Central Asia: Tasbas and Begash | `sapiens-bronze / 3`, to write |
| 9 | 4,000 | Southeast Asia: Man Bac | `sapiens-bronze / 6`, to write |
| 10 | 3,400 | Siberia: herders at Lake Baikal | none |
| 11 | 3,000 | Oceania: Teouma | `sapiens-bronze / 9`, to write |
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
