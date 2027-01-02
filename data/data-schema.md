# Data Schema Reference

This file describes **(1)** JSON-LD fields in `app/data/*.json` and **(2)** the **runtime objects** produced in `app/index.html` by `adaptSpecies()` / `adaptEvent()` after `loadData()`.

Use it when adding or editing catalogue data or tests.

This is the only field-by-field reference in the repository. For the scientific
side of the same data, see [`README.md`](README.md).

---

## JSON-LD source — `app/data/species.json`

Each `itemListElement` entry is a `Species`-shaped node (custom `hominin:` and `taxon:` properties). Important keys:

| Key | Role |
|-----|------|
| `@id` | Slug used as runtime `id` (e.g. `erectus`, `sapiens-africa`) |
| `taxon:scientificName` | Latin binomial → runtime `name` |
| `name` | Object with `fr` / `en` common labels → runtime `common` follows the catalogue language (`en` or `fr`) |
| `hominin:periodStart`, `hominin:periodEnd` | Years BP (negative integers) → `start`, `end` |
| `hominin:color` | Hex lane colour → `color` |
| `hominin:regions` | Broad regions → `regions`. Used to frame the map, not drawn |
| `hominin:fossilSites` | Sites (`lat`/`lng`; note: no `age` in JSON) → `sites`. Optional `hominin:milestone`: `@id` of the milestone of `events.json` about the same find, or the same occupation of the same place. A click on the point then opens the card of that milestone. Two finds of different periods in one place are not linked. → `sites[].milestone`. Optional `hominin:region`: an `id` of `REGIONAL_LANES`, only for a *Homo sapiens* site that the map frames would put in the wrong region. → `sites[].region`. The card of a region (`regionPlaces`) and the card of a species list these places in words, because the map draws them on a canvas that neither the keyboard nor a screen reader can use |
| `hominin:skinDesc`, `hominin:skinColor`, `hominin:skinVariant`, optional `hominin:skinVariantColor`, `hominin:skinSpectrumColors` | Pigmentation → nested `pigmentation.skin` |
| `hominin:skinLater` | Optional `{hominin:from, hominin:color, hominin:desc}`: skin from a date (years BP, negative) to the end of the period, without fur. The panel, the map figure and its card follow the needle (`pigmentationNow()`). → `pigmentation.skin.later` |
| `hominin:mapSkin` | Optional `{hominin:color, hominin:desc}`: colour of the map figure and its text, when `skinVariant` is `spectrum` and one figure cannot show the range. Use the most frequent colour in the cited article. → `pigmentation.skin.onMap` |
| `hominin:meeting` | Optional documented mixing with another species: `{hominin:with, lat, lng, hominin:dateFrom, hominin:dateTo, hominin:debateLevel, hominin:evidenceType, hominin:sources, note}`. Both figures are drawn side by side between the two dates. The note must say whether the place is known. → `meeting` |
| `hominin:eyesDesc`, … | → `pigmentation.eyes` |
| `hominin:hairDesc`, … | → `pigmentation.hair` |
| `hominin:pigmentationCertainty`, `hominin:pigmentationCertLabel` | → `pigmentation.certainty`, `pigmentation.certLabel` |
| `hominin:heightM`, `hominin:heightF`, `hominin:weightM`, `hominin:weightF` (left out when the sexes are not separated: the label then shows no sex sign), `hominin:brain`, `hominin:dimorphism` | → `biometrics.*` |
| `hominin:tools`, `hominin:debate` | Array / string → same names on runtime object |
| `hominin:migrations` | Documented movements only: `{from, to, bend, label, hominin:dateFrom, hominin:dateTo, hominin:debateLevel, hominin:evidenceType, hominin:sources, note}`. `bend` only shapes the drawn curve: its height as a share of the distance, positive to the right of the direction of travel, 0 for a straight line. Dates are negative years. Each `hominin:sources` entry is `"Author et al. (year) DOI"`. Must match the table “Movements shown on the map” of the morphology document. An empty array means that no movement is documented → `migrations` |
| `hominin:taxonomyDebateLevel`, `hominin:taxonomyEvidenceType`, `hominin:behaviorDebateLevel`, `hominin:behaviorEvidenceType`, `hominin:pigmentationDebateLevel`, `hominin:pigmentationEvidenceType` | Uncertainty axes → copied onto runtime object by `adaptSpecies()` (`HOMININ_CERTAINTY_KEYS`) |
| `hominin:lastReviewed` | Optional ISO date (`YYYY-MM-DD`). Copy the editorial **Last reviewed** when the entry is touched. Copied by `adaptSpecies()`. |
| `hominin:taxonomyUncertaintyNote`, `hominin:behaviorUncertaintyNote` | Optional `{en,fr}` notes where two theses coexist. Shown in the matching section of the scientific part of the panel; they **do not** replace `hominin:debate`. `adaptSpecies()` unwraps them with `pickLang()`. |
| `hominin:plainText`, `hominin:plainOpen` | `{en,fr}` texts for beginners: a short summary, then what is still unsettled. See *Plain texts* below. Copied by `adaptSpecies()` as `plainText`, `plainOpen`. |
| `hominin:spokenText` | Optional `{en,fr}` text written to be heard: what the voice says for the species instead of `plainText`. A movement of `hominin:migrations` may have its own, told once its arrow is on the map. See *Spoken texts* below. Copied by `adaptSpecies()` as `spokenText`. |
| `hominin:storyText` | Optional `{en,fr}` text of the short story told in the Discovery view: one to three short sentences, a little more for the last one, which closes the story. It is said in the scenes of `DISCOVERY_SCENES` (`docs/STORY_SEQUENCE.md`) that have no text of their own; a species without a scene is not told there. Copied by `adaptSpecies()` as `storyText`. |
| `hominin:references` | Array of `{name, identifier, hominin:supports}`. `identifier` is a DOI; `name` must include the first-author surname on the **same JSON line** as the DOI (`check_dois.py`). `hominin:supports` is `taxonomy` \| `behavior` \| `pigmentation` \| `debate` \| `chronology` \| `biometrics`. The panel lists the first three under their own topic, and all the others after the open debates. Copied by `adaptSpecies()`. |
| `hominin:lane` | **Present in JSON only** — not copied by `adaptSpecies()`; timeline rows come from `buildTimelineLaneModels()` (see *Timeline layout*) |

---

## SPECIES_DATA — runtime array (after `adaptSpecies`)

One object per catalogue entry in `app/data/species.json` — that file states the
count, this document does not. Shape:

```js
{
  id:       String,   // from @id, e.g. "erectus", "sapiens-africa"
  name:     String,   // taxon:scientificName, e.g. "Homo erectus"
  common:   String,   // name, en or fr per the selected language
  plainText: String,  // hominin:plainText, same language
  plainOpen: String,  // hominin:plainOpen, same language
  start:    Number,   // hominin:periodStart (years BP, negative)
  end:      Number,   // hominin:periodEnd (must be > start)
  color:    String,   // Hex for timeline bar
  regions:  Array[{ name, lat, lng, radius, note? }],
  sites:    Array[{ name, lat, lng, note?, milestone?, region? }],  // no age field from JSON adapter
  pigmentation: {
    skin:   { desc, color, variant, variantColor?, spectrumColors? },
    eyes:   { desc, color, variant, variantColor? },
    hair:   { desc, color, variant, variantColor? },
    certainty: String,   // dna-direct | genetic | inference | debate
    certLabel: String,  // short UI label from JSON
  },
  biometrics: {
    heightM: String, heightF: String, weightM: String, weightF: String | undefined,
    brain: String, dimorphism: String,
  },
  tools:      Array[String],
  debate:     String,
  migrations: Array[{ from: [lat,lng], to: [lat,lng], bend, label, note, dateFrom, dateTo, debateLevel, evidenceType, sources: Array[String] }],

  // From species.json, copied in adaptSpecies — use bracket notation:
  "hominin:taxonomyDebateLevel":       String,
  "hominin:taxonomyEvidenceType":     String,
  "hominin:behaviorDebateLevel":      String,
  "hominin:behaviorEvidenceType":     String,
  "hominin:pigmentationDebateLevel":  String,
  "hominin:pigmentationEvidenceType": String,
  "hominin:lastReviewed":             String,  // optional ISO date
  "hominin:taxonomyUncertaintyNote":  String,  // optional; pickLang of {en,fr}
  "hominin:behaviorUncertaintyNote":  String,  // optional; pickLang of {en,fr}
  "hominin:references": Array[{ name, identifier, "hominin:supports" }],
}
```

Use bracket notation for these keys: `species['hominin:taxonomyDebateLevel']`.

### Hominin certainty enums

| `*DebateLevel` | Meaning (short) |
|----------------|-----------------|
| `STRONG_CONSENSUS` | Strong community agreement on framing |
| `MODERATE_CONSENSUS` | Broad agreement with nuance on details |
| `ACTIVE_DEBATE` | Several serious interpretations coexist |
| `SPECULATIVE_HYPOTHESIS` | Plausible but thinly tested |
| `UNASSESSED` | **Events only.** No editorial synthesis yet for this milestone. Must not be read as consensus or as absence of debate. Forbidden on species entries. |

| `*EvidenceType` | Meaning (short) |
|-----------------|-----------------|
| `DIRECT_DATA` | Direct observation (e.g. ancient DNA, tightly informative remains) |
| `INDIRECT_DATA` | Solid indirect fossil / archaeological context |
| `EVOLUTIONARY_INFERENCE` | Comparative or model-based evolutionary inference |
| `MEDIA_NARRATIVE` | Media-led narrative, weakly tied to primary literature |
| `UNASSESSED` | **Events only.** Evidence type not yet tied to an editorial source. |

Canonical values live on each species object in [`../app/data/species.json`](../app/data/species.json). Tests serve `app/` over HTTP so `fetch` works.

### Pigmentation certainty (`pigmentation.certainty`)

| Value | Meaning |
|-------|---------|
| `dna-direct` | Direct ancient DNA with sequenced MC1R, SLC genes etc. |
| `genetic` | Genetic inference from related populations or statistical modelling |
| `inference` | Morphological or ecological inference |
| `debate` | Actively debated in the literature |

---

## JSON-LD source — `app/data/events.json`

Each `itemListElement` is an `Event` with `hominin:*` fields and `location.geo` for coordinates.

| Key | Role |
|-----|------|
| `@id` | Slug used as runtime `id` |
| `name`, `description` | `{en,fr}` scientific title and description → `label`, `desc` |
| `hominin:category` | One of the categories below, after the claim shown on the card → `category`. It gives the colour. |
| `hominin:region` | Row of the milestone in the Homo sapiens view: an `id` of `REGIONAL_LANES` → `region`. Required on every milestone that view shows. |
| `hominin:icon` | Fallback emoji of the pictogram → `icon` |
| `location.geo` | `latitude` / `longitude` → `lat`, `lng` |
| `hominin:dateYearsBP` | Years BP (negative) → `time` |
| `hominin:dateReference` | Display citation **and** DOI, with the first-author surname on the same line |
| `hominin:debateLevel`, `hominin:evidenceType` | Uncertainty axes for the displayed claim. Required on every event. Copied by `adaptEvent()`. `UNASSESSED` only when the chronology Markdown has no synthesis yet. Such a milestone is shown in every view, and its card says that it is not assessed yet. Never give it a level only to make it look complete. |
| `hominin:lastReviewed` | Optional ISO date. Copied by `adaptEvent()`. |
| `hominin:uncertaintyNote` | Optional `{en,fr}` note (e.g. date vs phylogeny). Shown in the scientific part of the card; does **not** replace `description`. `adaptEvent()` unwraps it with `pickLang()`. |
| `hominin:plainTitle`, `hominin:plainText`, `hominin:plainOpen` | `{en,fr}` texts for beginners: title, short summary, what is still unsettled. See *Plain texts* below. Copied by `adaptEvent()` as `plainTitle`, `plainText`, `plainOpen`. |

### Plain texts

Every species and milestone opens on a text written for beginners; the scientific description comes after it.
These texts live only in the JSON files, not in the Markdown documents.

- A few short sentences, in both languages: no acronym except DNA, no unexplained technical term, dates in years.
- They say nothing more certain than the scientific description. When that description changes, review them too.
- `plainOpen` keeps the main reservation or debate. An inferred skin, eye or hair colour is said to be inferred.
- For our own species, write "we, *Homo sapiens*" (« nous, les Homo sapiens »), not "humans" or "people". Keep "humans" for other species, or when the species is not established. "We" means the species: never the ancestors of the reader.
- The sentence about agreement between specialists is not written by hand: the app derives it from the debate level.

### English to be translated

Browsers translate the English text into every language other than French. This rule covers the English of the stories (`hominin:storyText`, `hominin:spokenText`, `DISCOVERY_SCENES`, `SAPIENS_PERIODS`) and of the plain texts (`hominin:plainTitle`, `hominin:plainText`, `hominin:plainOpen`), and any new one.

- Write in simple British English that will be machine-translated.
- Use one idea per sentence, under 25 words. The countries listed in brackets count.
- Use active voice and subject-verb-object order. A place or a date may come first.
- Always use the same word for the same concept (see the table).
- Avoid idioms, humour, sentence fragments and unclear pronouns. Do not use "we" for researchers: "we" is *Homo sapiens*. Write statements, not questions; only a title or `plainOpen` may ask a short, complete question. A title may be a short phrase without a verb.
- Define each acronym at first use: in each view for a story, in each `plainText` for a card. DNA: "the molecule that carries genes".
- Use the past tense for past events, and the present for what is known or true today.

| Concept | Write | Not |
|---|---|---|
| Opening of a species | This is… | Meet… |
| Open question | Researchers still debate… | is discussed, do not agree |
| Unknown | Researchers do not know… | nobody knows, we do not know |
| Supposed colour or fur | is an assumption, because… | is assumed |
| Comparison with *Homo sapiens* | our brain, our body | ours, like us |
| Movement of a group | migrate, reach, arrive, journey | spread, set out |
| Animals kept by people | raise animals; herders | keep, herd |
| Growing plants | grow | cultivate |
| Large settlement | city | town |
| Today's name of a place | present-day | what is now |
| Fire made by people | light a fire themselves | on purpose (read as arson in Chinese) |
| Stone points | pointed stone tools | stone points (read as dots or engravings) |
| Milk | the milk of their animals | used milk (read as milk given to the animals) |
| Range of a measurement | 148–177 cm | 148–177 (a translator may add inches) |

A simpler sentence must keep the reservation of the original: "may", "probably" and "about" are never dropped to save words.

### Spoken texts

`hominin:spokenText` is read aloud during Play in the Hominins and Homo sapiens views, with the sentence being read shown as a subtitle. It follows the rules of the plain texts, and:

- Every species, every phase of *Homo sapiens* and every movement has one, with one exception below. It tells more than `storyText`.
- About 35 seconds for a species and 15 for a movement (500 and 220 characters). The arrival of farming and its movement are longer: the first names several regions, the second tells how farmers and hunter-gatherers met.
- The last movement of the last phase closes the detailed story, as the last `storyText` closes the short one. A movement whose arrow appears later (South America to the Caribbean) has no text, or it would be read after the end.
- Fixed order: nickname, scientific name, remarkable traits, height, colours. A point that is not known is left out.
- A phase of *Homo sapiens* gives no height, because those we have come mostly from Europe. It names places in several regions of the world, so that no region stands for all of us.
- One idea per sentence, short enough to be heard once.
- An open question is said to be one that researchers are still discussing or studying, not that "it is debated". In English: "Researchers still debate…".
- A study is named by its year and by what it changes or adds ("a 2026 study changes this idea"). The year is that of the article cited by DOI.
- People migrate or move to new lands; they do not "spread" (in French: émigrer, se déployer, not se répandre).
- An assumed colour is said to be assumed. Eyes are mentioned only when DNA informs on them.
- A movement says who, from where to where, when, and what is not settled.

---

## EVENTS_DATA — runtime array (after `adaptEvent`)

One object per milestone in `app/data/events.json`. Shape:

```js
{
  id:       String,   // @id slug
  time:     Number,   // hominin:dateYearsBP (negative)
  label:    String,   // name, en or fr per the selected language
  icon:     String,   // emoji; fallback when no pictogram is drawn for the event
  color:    String,   // hex, CATEGORY_COLORS of its category
  desc:     String,   // description, en or fr per the selected language
  category: String,   // neolithic | building | tools | art | burial | migration | phylo
  region:   String,   // hominin:region
  lat:      Number,
  lng:      Number,
  source:   String,   // hominin:dateReference (DOI / citation)
  plainTitle: String, // hominin:plainTitle, en or fr per the selected language
  plainText:  String, // hominin:plainText
  plainOpen:  String, // hominin:plainOpen
  "hominin:debateLevel":   String,  // copied by adaptEvent
  "hominin:evidenceType":  String,
  "hominin:lastReviewed":  String,  // optional ISO date
  "hominin:uncertaintyNote": String, // optional; pickLang of {en,fr}
}
```

### Categories

Each milestone has one category, and each category one colour (`CATEGORY_COLORS`), the same on the timeline, the map and the cards. The card also gives the category in words, so that nothing depends on colour alone. The button beside the views (`initCategoryFilter`) shows one category at a time, on the timeline and on the map, in every view.

| Category | Colour | Shown as | Examples |
|----------|--------|----------|---------|
| `neolithic` | #2e7d32 | Farming and herding | Lahuradewa rice, Altai herders |
| `building` | #b23a1c | Villages, cities and monuments | Indus cities, Stonehenge, Amnya |
| `tools` | #836300 | Tools and skills | Handaxe, fire, pottery, sledges |
| `art` | #7b3fb5 | Art, ornaments and writing | Shell beads, Sulawesi stencils |
| `burial` | #4a5560 | Burials | Tinshemet, Lake Mungo |
| `migration` | #00788a | Journeys and first traces | Footprints, first settlements |
| `phylo` | #b52a68 | Fossils and DNA | Lucy, Jebel Irhoud |

---

## Timeline layout — Discovery, Hominins and Homo sapiens views

`buildTimelineLaneModels()` returns the rows for the current view:

- **Discovery** (`simple`, default): the groups of `SIMPLE_TIMELINE_GROUPS` (early hominins, *H. erectus* s.l., *H. sapiens*, Denisovans and *H. longi*) each take one row; every other species keeps its own, except those of `NOT_IN_DISCOVERY_IDS` (*H. antecessor*, *O. tugenensis*, *H. rudolfensis*, *H. luzonensis*), shown in the Hominins view only. A group is a reading aid, not a lineage. New `sapiens-*` entries join the *H. sapiens* group automatically.
- The *H. sapiens* row has one colour (`laneColor`), which is not a skin tone, and its tooltip does not list the catalogue entries. Skin colour is shown by the figures and the species card, not by the timeline.
- A species whose fur ends on the way (`hominin:skinLater`, *H. erectus*) has its fur drawn up to that date, then its own colour.
- **Hominins** (`detailed`): one row per species. The *H. sapiens* entries are periods and regions of one species, so they share the same single row as in Discovery.
- **Homo sapiens** (`sapiens`): ten rows, one per region (`REGIONAL_LANES`), in the alphabetical order of their names, in English or in French (`regionalLanesByName()`). A page translated by the browser keeps the English order. The timeline then runs from `SAPIENS_VIEW_START` (315 ka) to 2 ka, and the other species and their milestones (`OTHER_SPECIES_EVENT_IDS`) are left out. `presence` gives the stretches of the bar; an `uncertain` stretch is paler. The dates and their sources are in *First known presence of Homo sapiens by region* (`data/Hominins-Morphology-Pigmentation.md`): change both together. A click on a region, on its row or its name on the map, frames it on the map (`zoomToRegion`) without moving the date; the panel then shows a card of `memberIds`, or says that there is none. A new regional card goes in `REGION_CARDS`, which replaces `memberIds` for its region. In Discovery and Hominins, every `sapiens-*` entry opens the same common card (`COMMON_SAPIENS_CARD`, `renderCard()`). Sources of both: *Homo sapiens cards*, in the same document. The milestones stand on the row of their region (`hominin:region`, `layoutRegionMilestones`); the peek spreads those that overlap. The milestones band is then left out. Above the rows and in the panel, four periods shared by all regions (`SAPIENS_PERIODS`) tell the story once for everyone; the panel shows the period of the current date until a card, a region or Play is chosen. Their texts and sources are in *Periods shared by all regions*, in the same document: change both together.

- In Discovery and Hominins, the milestones stand in a band under the species rows, on two rows (`layoutTwoMilestoneRows`). Each goes to the row that has room for it, so its row says nothing about the species or the kind of milestone. A phone keeps a single row.
- Rows are sorted by **`start` descending**: the oldest species gets the **bottom** row in the track.
- The number of `.species-lane` rows must match `buildTimelineLaneModels()`, in every view (see unit tests).
- The view is kept for the browser session (`sessionStorage` `ho_timeline_view_mode`).

---

## Adding a new species — checklist

- [ ] Add or extend the section(s) in `data/Hominins-Morphology-Pigmentation.md` with DOI, evidence type, and debate notes, **add a row to its consolidated summary table**, and list the `@id` in the catalogue identifier map — both are expected to cover every catalogue entry.
- [ ] Add a new `Species` object to `app/data/species.json` (`@id`, periods, regions, sites, sourced `hominin:migrations` or an empty array, the six `hominin:*DebateLevel` / `hominin:*EvidenceType` keys, `hominin:references` with at least one DOI, etc.).
- [ ] Write `hominin:plainText` and `hominin:plainOpen` in English and French (see *Plain texts*).
- [ ] Regenerate the derived copies: `python scripts/sync_embedded.py` and `python scripts/sync_docs.py`.
- [ ] Run `python scripts/check_md_json.py` (identifiers, DOI sets, debate/evidence tokens, dates, measurements, movements).
- [ ] Verify citations: `python scripts/check_dois.py`.
- [ ] Run `node tests/run-all.js`. No count needs updating — the tests read the catalogue size from `app/data/species.json`.

## Adding a new milestone — checklist

- [ ] Add the milestone to `data/Prehistoric-Chronology-Scientific-Reference.md` with `id`, `DebateLevel`, `EvidenceType`, and DOI. Name the first author in the reference cell — `check_dois.py` compares it against Crossref.
- [ ] Add a new `Event` to `app/data/events.json` (`@id`, `hominin:dateYearsBP`, `hominin:debateLevel`, `hominin:evidenceType`, `location`, `description`, …).
- [ ] Write `hominin:plainTitle`, `hominin:plainText` and `hominin:plainOpen` in English and French (see *Plain texts*).
- [ ] Run `python scripts/check_md_json.py` (identifiers, DOI sets, debate/evidence tokens, dates, measurements, movements).
- [ ] Regenerate the derived copies: `python scripts/sync_embedded.py` and `python scripts/sync_docs.py`.
- [ ] Verify citations: `python scripts/check_dois.py`.
- [ ] Run `node tests/run-all.js`. No count needs updating — the tests read the catalogue size from `app/data/events.json`.
