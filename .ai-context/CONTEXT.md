# Project context — Hominines Origins

This file gives human contributors and coding assistants everything they need to make useful, safe changes to this repository.

Read this file before making any changes.

---

## What this project is

An interactive single-page web application that visualises human evolution from 7.5 million years ago to 2 000 years ago. It runs entirely in the browser — no server and **no build step for the app**.

**Mission:** Make the science of human origins accessible to everyone on Earth, in their own language. The core message is that all humans share a common African ancestor — a scientific fact that, when understood, makes the concept of racial hierarchy impossible to sustain.

---

## Project structure

```
hominines-origins/
├── app/
│   ├── index.html              ← THE ENTIRE APPLICATION (single file; JS/CSS/HTML inline)
│   ├── link-preview.png        ← Image shown when the site is shared (og:image in index.html); not loaded by the app
│   ├── robots.txt              ← Lets every search engine read the site and gives the address of the sitemap
│   ├── text.html               ← Text version for readers and tools without JavaScript (scripts/sync_text_version.js); not loaded by the app
│   ├── sitemap.xml             ← The addresses of the two English pages, for search engines; same as their rel="canonical"
│   ├── BingSiteAuth.xml        ← Proves to Bing Webmaster Tools who owns the site; not loaded by the app; keep its name and content
│   ├── docs/                   ← copies of editorial Markdown for GitHub Pages (scripts/sync_docs.py)
│   └── data/
│       ├── species.json        ← JSON-LD ItemList → runtime SPECIES_DATA (six hominin certainty keys per species)
│       └── events.json         ← JSON-LD ItemList → runtime EVENTS_DATA
├── data/
│   ├── README.md               ← START HERE for the science: reading order, table layout, which layer wins
│   ├── data-schema.md          ← Field-by-field dictionary: JSON-LD keys vs runtime objects
│   ├── Hominins-Morphology-Pigmentation.md
│   │   └── English scientific reference (morphology, pigmentation, debates, DOI; filename has no year — update in place)
│   ├── Prehistoric-Chronology-Scientific-Reference.md
│   │   └── English scientific reference (milestones, evidence, debate, DOI; JSON is what the app loads)
│   └── Country-Coverage.md
│       └── Per-country search index: pointers to the two references, never a second copy of their dates or debate levels
├── docs/
│   ├── README.md               ← Documentation index
│   ├── DATA_LINEAGE.md         ← LIVING policy: the three data layers, flow direction, safeguards
│   ├── STORY_SEQUENCE.md       ← The three timelines and the order of scenes in each story; read before touching Play, stories or arrows
│   ├── RESPECTFUL_REPRESENTATION.md ← Checklist against racist and colonial bias, with its references; go through it before changing what readers see
│   └── ROADMAP.md
├── scripts/
│   ├── sync_embedded.py        ← JSON → embedded mirrors in app/index.html (one-way); --check for CI
│   ├── sync_text_version.js    ← JSON and card texts → app/text.html, the text version; --check in the unit tests
│   ├── sync_docs.py            ← editorial Markdown → app/docs/ (published copies); --check for CI
│   ├── check_dois.py           ← Resolves every cited DOI against Crossref; --quiet for CI
│   └── check_md_json.py        ← Catalogue ids, DOI sets, tokens, dates, measurements, movements Markdown↔JSON
├── tests/
│   ├── run-all.js              ← Run all tests: node tests/run-all.js
│   ├── run-smoke.js            ← Faster check, without the reference images
│   ├── unit.test.js            ← Data integrity, maths, arrow bearings, embedded-fallback parity
│   ├── visual.test.js          ← Layout, contrast, pixel snapshots
│   ├── a11y.test.js            ← ARIA, touch, i18n, play/pause
│   ├── maplibre.test.js        ← Map sources, layers, labels, markers
│   ├── utils/                  ← Shared Playwright setup (harness.js) and PNG comparison (png.js)
│   └── snapshots/              ← Reference PNGs for visual regression
├── .github/                    ← CI and deployment workflows, issue templates, Dependabot
├── .ai-context/
│   └── CONTEXT.md              ← This file (AI / contributor orientation — not human data docs)
├── package.json                ← Dev/test only: Playwright, plus the MapLibre and Prism versions watched by Dependabot
├── README.md
├── CONTRIBUTING.md
├── SECURITY.md
└── LICENSE
```

**Counts are deliberately absent from this file.** `app/data/*.json` is the only
place that states how many species and milestones exist; run
`python scripts/sync_embedded.py --check` to print the current figures. See
[`docs/DATA_LINEAGE.md`](../docs/DATA_LINEAGE.md).

---

## Key technical facts

### The app file

`app/index.html` is one self-contained file. All JavaScript, CSS and HTML are inline.

**Do not split it** into separate files without discussion — the single-file architecture is intentional: it means anyone can download one file and run the app offline (with embedded JSON fallbacks when `fetch` fails).

### Runtime data flow

1. **`loadData()`** runs on startup. It `fetch`es [`app/data/species.json`](../app/data/species.json) and [`app/data/events.json`](../app/data/events.json) relative to the page (`./data/...` from `app/index.html`).
2. On success, JSON-LD `itemListElement` arrays are mapped with **`adaptSpecies`** / **`adaptEvent`** into **`SPECIES_DATA`** and **`EVENTS_DATA`** (`let` arrays in script scope — **not** on `window`). **`adaptSpecies`** copies the six `hominin:*DebateLevel` / `hominin:*EvidenceType` keys from each JSON item when present (`HOMININ_CERTAINTY_KEYS`).
3. **`window.__HOMININ_CERTAINTY_READY = true`** is set (tests wait on this flag in the harness), then **`bootApp()`** runs.

If `fetch` fails (`file://`, missing files, strict offline), the same **`_EMBEDDED_SPECIES`** and **`_EMBEDDED_EVENTS`** blobs inside `app/index.html` are used instead. **When you change the JSON files, run `python scripts/sync_embedded.py`** so offline and `file://` users see the same catalogue as HTTP users.

**`file://`** may block or restrict `fetch`; use a local static server or the Playwright harness (serves `app/` over **http://127.0.0.1**).

### Other script-scope values (not on `window`)

```js
let SPECIES_DATA   // Filled by loadData(); one entry per catalogue species
let EVENTS_DATA    // Filled by loadData(); one entry per milestone
TIMELINE_MIN       // const — -7500000 (years BP, negative)
TIMELINE_MAX       // const — -2000 (years BP — the "2 ka" tick, where the last catalogue period ends)
```

**No Eurocentric period names in the app:** Mesolithic, Neolithic, Bronze Age, Iron Age and similar names describe mostly Europe. Texts shown by the app say what people did and when instead. The editorial Markdown may keep them, as in the cited articles. Catalogue ids such as `sapiens-neolithic` are internal. Species cards also describe tools in plain words ("stone points and flakes") instead of industry names (Oldowan, Mousterian, Middle Stone Age); milestones about a named culture keep and explain its name. For the spread of humans, the app says "peopling" ("peuplement", "Peupler la Terre"), not "dispersal".

**Timeline rows:** `buildTimelineLaneModels()` builds the rows. The **Discovery** view (`simple`, default) merges some species into the groups of `SIMPLE_TIMELINE_GROUPS`; the **Hominins** view (`detailed`) shows one row per species, with a single one for all `sapiens-*` entries; the **Homo sapiens** view (`sapiens`) shows one row per region (`REGIONAL_LANES`, in the alphabetical order of the names) on a timeline that starts at 315 ka (`timelineStart`), and a click on a region frames it on the map (`zoomToRegion`). Its panel tells one of four periods shared by all regions (`SAPIENS_PERIODS`): a beginning but no end, the same story for everyone, and never a ranking of regions or ways of life. The oldest row is at the bottom. There is **no** `LANE_ASSIGNMENTS` object in code. JSON may still contain **`hominin:lane`** on items; **`adaptSpecies` does not copy it** into the runtime object — treat it as legacy / documentation-only unless you extend the adapter.

Full field lists: [`data/data-schema.md`](../data/data-schema.md).

### Reading order: plain text first, science next

The text for beginners (`plainText`, plus `plainTitle` on milestones) comes before the science. Keep that order.

- **Milestone card** (timeline and map): plain text only, then an arrow button (`.evidence-toggle`) that unfolds the scientific part (`eventEvidenceHtml()`). The button has no visible text but has a name for screen readers.
- **Point of the map** (a site of a species): when `hominin:milestone` links it to a milestone, a click opens that milestone card, with the name of the site and a button to the species card. Any other point opens the species card.
- **Species panel** (`renderPanel()`): figure and measurements, colours, plain text, then the scientific part (`speciesEvidenceHtml()`), all visible by scrolling. It has one section per domain (pigmentation, taxonomy, behaviour), each with its debate level in words.
- Colours whose evidence type is `EVOLUTIONARY_INFERENCE` are labelled “(assumed)”.
- The sentence about agreement between specialists comes from the debate level (`plainAgree_*` in `TRANSLATIONS`). Do not write it by hand.
- Do not add content that is reachable by hover only.

Writing rules: [`data/data-schema.md`](../data/data-schema.md#plain-texts).

### Map library

MapLibre 6 ships ES modules only, in two files plus a stylesheet. `MAPLIBRE_CDN` pins the version and **three SRI hashes** (library, worker, CSS): recompute all three when the version changes, and keep `package.json` on the same version (a unit test checks it).

### Timeline scale

The timeline uses a **logarithmic scale** (log10 of absolute year value). This is not a bug. It is the only way to show both "7.5 million years ago" and "3 000 years ago" on the same screen in a meaningful way.

Functions: `linearToTime(t)` and `timeToLinear(time)` — do not change these without updating all tests.

### Map signs: point, halo, arrow

One rule for every species. **Point**: found here. **Halo** around each point: probable presence nearby, a drawing convention and not a measured range (`hominin:regions` is not drawn). **Arrow**: a movement whose departure, arrival and date are supported by a peer-reviewed article with a DOI; solid for a consensus, dashed for `ACTIVE_DEBATE` or `SPECULATIVE_HYPOTHESIS`. An arrow appears when the needle reaches its `hominin:dateFrom` and stays, with its date, until the species leaves the map. When a species is picked on the timeline, all its arrows show, whatever the date. Arrows are schematic curves (`movementPath()`), not routes. Never add an arrow only because two fossils lie in two places. Figures appear and walk during Play and when the needle is moved by hand (`moveNeedleTo()`, to use for any user action instead of `setTime()`); a species without a documented movement appears but does not walk.

Movements live in the table “Movements shown on the map” of `data/Hominins-Morphology-Pigmentation.md` and in `hominin:migrations`; `check_md_json.py` compares them.

### Arrow direction (migration paths)

`getBearing(from, to)` returns a compass bearing in degrees (0 = North, 90 = East, 180 = South, 270 = West). The CSS triangle uses `border-bottom` which points up by default, so `rotate(bearing)` correctly points the arrowhead in the direction of travel. Do NOT add or subtract 180.

Longitude deltas that feed `getBearing` (and the migration curve / walking-figure interpolation) **must** go through `normaliseLngDelta` / `unwrapLng` / `migrationEnd`. Without that wrap, a Beringia crossing (69°E → 120°W) reads as west across Europe instead of east across the Pacific. Do not replace those helpers with a raw `to.lng - from.lng`.

### Internationalisation

**Goal:** any visitor should be able to read the app in **their** language. Two mechanisms work together:

1. **Browser page translation** (Chrome / Edge / Safari / Firefox “Translate this page”) — path for every UI language other than English and French. `applyDocumentSourceLang()` sets `<html lang="en" translate="yes">` in English and `<html lang="fr" translate="no">` in French; keep `translate="yes"` in English. Do **not** blanket `translate="no"` on panels or map chrome. Reserve `translate="no"` for machine-stable islands (`#json-code`, **Latin taxon names**, the language `<select>`, and bundled French catalogue narrative).

   **Translate button:** a browser set to a language other than English or French gets help in its own language (`TRANSLATE_HELP`, `translateHelpMode`), on the welcome panel, the map and the menu. Chrome and Edge with the Translator API get a button: `pageTranslator` translates the page inside the browser, including texts written later, and sets `<html lang>` as the browsers' own translators do. Firefox on a computer gets an arrow towards the translation icon of the address bar (`placeTranslateArrow()`: an approximate place, because a page cannot know where the icon is). Every other case gets a sentence about the browser menu. The choice is kept in `localStorage` (`ho_translate`) until the visitor goes back to English.

2. **Bundled English and French** (`#catalogue-lang-select`, `?lang=fr|en`) — switches the interface (`TRANSLATIONS`) and the JSON `{en,fr}` fields together, via `setCatalogueLang()`, `pickLang()` and `relocaliseData()`. A French browser (`navigator.language` starting with `fr`) starts in **Français**, any other in English. `?lang=` sets the starting language, and the visitor’s selection wins over it for the current view only: nothing is stored, and old `ho_catalogue_lang` keys are removed. Missing `{fr,en}` fields fall back to **English**.

The `TRANSLATIONS` object holds the interface strings in **English and French**; add or change both together. Do not add a third bundled UI language — use browser page translation.

**Search engines:** only the English pages are listed, `index.html` and `text.html` (`rel="canonical"` and `sitemap.xml`), because browsers translate from it. Do not add `hreflang` links or a French address to the sitemap.

**Help for teachers:** every *Homo sapiens* card ends with "Do you teach?" (`teacherHelpHtml()`). Its button copies a request for an AI assistant (`TEACHER_PROMPT`) together with the texts of one region (`teacherText()`), because an assistant often reads only the beginning of a long page. It also gives the links to `app/text.html` and to three files of `data/` on GitHub (a link to the folder could not be opened by ChatGPT), for an assistant that can open them. The request must keep its limits: one species, no ranking of peoples, debate levels copied as they are, no fact or article from elsewhere.

**Text version:** AI assistants and some search tools read a page without running JavaScript, so the cards are also written as plain English HTML in `app/text.html`, a separate page that keeps `index.html` light. The menu, a `<noscript>` at the top of `index.html` and the sitemap link to it. `scripts/sync_text_version.js` writes it from the JSON files and from the texts in `app/index.html` (`REGIONAL_LANES`, `SAPIENS_PERIODS`, `COMMON_SAPIENS_CARD`, `REGION_CARDS`, English `TRANSLATIONS`): run it after changing any of them, and never edit the page by hand. It tells *Homo sapiens* with the common card and the region cards, not with the `sapiens-*` entries.

Any HTML built from JSON for MapLibre popups/markers or `#band-tooltip` must go through **`bandTipEscapeHtml()`**; roster names use **`scientificNameHtml()`** (`translate="no"`).

Page translators do not all behave alike, so:
- Name a container whose content changes with **`aria-labelledby`**, not `aria-label`: with `aria-label`, Google’s translator stops translating what is added to it later.
- Text that changes many times per second must keep its words in a separate node (see `updateTimeLabel()`), otherwise it falls back to English while the timeline plays.
- Keep `Ma` / `ka` in `translate="no"` when they stand alone (`formatTimeHtml()`, timeline ticks).
- To know whether the page is translated, call `pageIsTranslated()`: Firefox changes `lang` but adds no class.

### Theme

The app has dark and light modes controlled by `data-theme` on `<html>`. The visitor’s saved choice (`localStorage` `ho_theme`) wins; without one, the app follows the operating system setting (`prefers-color-scheme`), and falls back to light. CSS variables are defined in `:root` (dark) and `[data-theme="light"]`. Both modes must pass WCAG AA contrast (≥ 4.5:1).

### npm / Playwright

The **application** has no npm dependency at runtime. MapLibre, Prism and Google Fonts still load from CDNs (with SRI on the MapLibre and Prism files); the static DOM text is English, and `applyTranslations()` replaces it in French. The **repository** uses **`package.json`** and Playwright for automated tests. Contributors run `npx playwright install chromium` once, then `node tests/run-all.js` (or `npm test`).

---

## Data update workflow

When new research is published:

1. Update the relevant English scientific reference Markdown file in `data/` (see [`data/README.md`](../data/README.md) for the reading order and table conventions).
2. Update the corresponding JSON-LD in `app/data/` (`species.json` and/or `events.json` as appropriate). For species, keep the six certainty keys and `hominin:references` on the same object as the rest of the catalogue data. For events, set `hominin:debateLevel` and `hominin:evidenceType` (use `UNASSESSED` only when the chronology Markdown has no synthesis yet). Review the plain texts in both languages: no script compares them with the Markdown.
3. Regenerate the text version, `node scripts/sync_text_version.js`, and the embedded mirrors: `python scripts/sync_embedded.py`. Never hand-edit **`_EMBEDDED_SPECIES`** / **`_EMBEDDED_EVENTS`** — the next sync overwrites them.
4. If `README.md`, `data/README.md` or a reference document changed, copy it into the app: `python scripts/sync_docs.py`. Never hand-edit **`app/docs/`**.
5. Verify correspondence and citations: `python scripts/check_md_json.py` then `python scripts/check_dois.py`.
6. Run tests: `node tests/run-all.js`.
7. If the visual layout changed intentionally, update snapshots: `UPDATE_SNAPSHOTS=1 node tests/visual.test.js`.
8. Open a pull request to `main` with the DOI of the new source. The site is published from `stable` only (see [`CONTRIBUTING.md`](../CONTRIBUTING.md#branches-and-publication)).

**Rule:** Every factual claim must have a DOI. If you cannot find a DOI, do not add the claim. Do not label it `debate` or `inference` to get around a missing source. Do not strengthen or silently drop epistemic qualifications when mirroring into JSON.

**A DOI that resolves is not automatically the right DOI.** `scripts/check_dois.py`
also compares the first author recorded by Crossref against the citing text,
because a live link to the wrong paper is harder to notice than a dead one.

---

## Non-regression tests

Always run before committing:

```bash
python scripts/sync_embedded.py --check   # JSON ↔ embedded mirrors agree
node scripts/sync_text_version.js --check # text version matches the catalogue
python scripts/sync_docs.py --check       # editorial Markdown copies in app/docs/
python scripts/check_md_json.py           # Markdown ids, DOIs, tokens, dates, measurements, movements
python scripts/check_dois.py              # every cited DOI resolves and matches
node tests/run-all.js                     # four browser suites
```

The browser tests require Node.js and Playwright Chromium. Install once with:

```bash
npx playwright install chromium
```

Tests are written in plain Node.js — no test framework dependency. Four suites
(unit, visual, a11y, MapLibre) take about three minutes; the Python gates are
near-instant apart from the Crossref lookups. Catalogue counts are asserted
against `app/data/*.json` rather than hard-coded, so growing the catalogue does
not require editing tests.

---

## What not to do

- Do not split `app/index.html` into multiple files without explicit instruction.
- Do not change `linearToTime` / `timeToLinear` without updating all timeline tests.
- Do not assume `SPECIES_DATA` / `EVENTS_DATA` live on `window` — they are `let` in script scope (some play helpers are exposed on `window` intentionally; data arrays are not).
- Do not remove scientific debates from the data — uncertainty is part of the science.
- Do not use the word "race" as a biological category anywhere in the codebase.
- Do not hallucinate DOI references — always verify citations with `python scripts/check_dois.py` before adding them.
- Do not write species or milestone counts into prose, badges or tests. `app/data/*.json` states them; everything else reads them.
- Do not change the arrow rotation formula (`rotate(bearing)`) — the current formula is correct. Longitude wrapping (`normaliseLngDelta` / `unwrapLng`) is a separate concern; do not confuse the two.

---

## Typical AI-assisted tasks

### Improving a French catalogue translation

"In `app/data/species.json`, improve the `fr` string for `hominin:debate` on `@id` `longi` without making the controversy more definite than the English. Do not add a third bundled UI language — English and French are bundled, and other languages use browser page translation."

### Updating a species' pigmentation data

"In `app/data/species.json`, find the `Species` item with `@id` `heidelbergensis`. Update the `hominin:skinDesc` / related fields from [new paper DOI]. Mirror the change in `data/Hominins-Morphology-Pigmentation.md`. Run `python scripts/sync_embedded.py` and `python scripts/sync_docs.py`, then `node tests/run-all.js`."

### Adding a new cultural milestone

"Add a new `Event` to `app/data/events.json`: e.g. earliest seafaring [DOI], with `hominin:category`, `hominin:icon`, GeoCoordinates, and `description` / `name` `fr`/`en`. Add the same milestone to `data/Prehistoric-Chronology-Scientific-Reference.md`. Run `python scripts/sync_embedded.py` and `python scripts/sync_docs.py`, then `node tests/run-all.js`."

### Fixing a visual bug

"The timeline needle is not visible in light mode. Look at the CSS for `#timeline-full-needle` and check if the colour is set as a CSS variable — it should use `var(--color-primary)` which is defined for both themes."

---

## Key design decisions

The live app is at: `https://ho.lookingforanswers.eu/`  
Source code: `https://github.com/fdepierre/hominines-origins`

- Single HTML file architecture (intentional).
- Logarithmic timeline (intentional, not a bug).
- Catalogue loaded from JSON-LD on disk, with embedded mirrors for fetch failure.
- Cool, high-contrast interface palette (dark and light); warm tones are reserved for the data (skin, species, fire, bone).
- Magenta (`--demo-*` variables) is reserved for the guided introduction, so that its callouts stand out from the map.
- Fur is drawn as a coat (`furCoatSVG()`), dense or partial, not as hatching.
- Fonts: Atkinson Hyperlegible Next, and Atkinson Hyperlegible Mono for the JSON view (Google Fonts CDN).
- Atlas look: square corners, no shadows or glow, sentence-case labels, one drawn pictogram per milestone, an object, a fossil or a trace and never a standing person, because a figure on the map always means a species (`EVENT_PICTOGRAMS`, by event id; `GLYPH_PICTOGRAMS` is the fallback for new events) instead of emoji.
- Milestone band: hovering it, or touching it on a tablet, opens a magnified row of the nearby milestones (`_eventsPeek`). The band, under the species rows, has two rows of milestones (`layoutTwoMilestoneRows`); the peek shows the nearby ones of both on a single row. In the Homo sapiens view the milestones stand on the row of their region, and the peek shows those of one row; there it opens after a short stop of the pointer (`EVENTS_PEEK_DWELL`), so that a pointer can cross the rows. Phones have a single row, and use the list of the large sheet instead of the peek.
- Mobile, unfolded timeline: the needle is fixed in the centre and a wider timeline slides under it (`panMobileTimeline`); only rows crossing the window are listed.
- Voice (`NARRATION` in `app/index.html`): on by default; only a choice to turn it off is stored (`ho_voice`). During Play, the browser's speech synthesis tells the story of the view. Discovery view: the scenes of `DISCOVERY_SCENES`, in the order of `docs/STORY_SEQUENCE.md`; the needle waits at the date of a scene while it is told, and its arrows appear with its first words (`_storyArrowsOnly`). Hominins view: `homininScenes()`, built from the data: the `spokenText` of each species (or its `plainText` when it has none) as it appears, then a scene for each of its movements at the date of its arrow (five only for Homo sapiens). Homo sapiens view: `SAPIENS_SCENES`, told by the same engine (`playScenes`): each period opens with its common text, then its scenes, by date; the region told is marked in the panel, on its row and on the map (`markToldRegion`), and lists of several countries in brackets are shown but not spoken. During Play, Previous and Next go from one scene to the next. Outside Play they go from one period to the next in the Homo sapiens view (`stepPeriod`), and from one species to the next in the Hominins view (`stepSpecies`). These buttons (`#story-steps`) are in the bar of the views, centred under the text on the map (`placeStorySteps`), and do not move with its length; on phones, on each side of the sheet handle. In the Discovery view these buttons appear once Play has been pressed. The needle waits while a scene is told. Browsers may refuse to speak before a click: that is not a missing voice (`blocked`), the next click tries again.
- Voice, introduction and subtitles: the switch of the welcome panel and the Voice button are one setting (`setNarration`). Each bubble of the introduction is read (`narrateIntroduction`) and stays until the voice has finished (`afterBubble`); the voice can be muted at any moment. Its Previous and Next buttons look like those of the stories (`.story-step`); each step can be entered from either side (`runStep`). `#voice-subtitle` shows the sentence of a species being read, so the panel never has to scroll; it appears at once when the voice has already worked, without waiting for the voice to start; the bubbles, already on display, have no subtitle. Without the voice, Play still shows the subtitles, at reading pace. Both stories begin by saying that they were generated by AI and not validated by scientific experts (`tellStoryWarning`). The timeline view chooses the story: short in Discovery, detailed in Hominins, by period in Homo sapiens. After the last scene, the voice tells a word from the author (`tellClosingWord`): a hope for the future, always introduced as an opinion and never mixed with the sourced texts. Its longer version is in the menu, under The project. At the end Play stops, the menu button is shown pressed and the menu opens beside the page (`endStory`).
- One figure per inhabited region, in the three views (`syncRegionFigures`): where the figure of no Homo sapiens card stands at the date of the needle (`figureRestsAt`, `regionAtPoint`), the region gets its own, in its known or inferred skin colour (`skin` in `REGIONAL_LANES`, copied by hand from data/Hominins-Morphology-Pigmentation.md). Otherwise a region that people never left would look empty as soon as a card walks away. In the Homo sapiens view a click does the same as the region name, and the panel says what the colour rests on; in the other views it opens the common card.
- One rule: a click shows, a button tells. A click on a figure, a milestone, an arrow, a row or a region shows it in silence. The headphones button of the species card (`toggleCardReading`) reads that card only and does not move the date; a second press stops it. Every milestone card has the same button (`toggleMilestoneReading`), also when the card comes from a point of the map: it reads the title, the date and the plain text, then what is unsettled if that part is unfolded. Pressed on a card that is only hovered, it pins the card first. It reads aloud even when the Voice button is off, because the text is already on display. Closing the card stops the reading. The small tooltips of points, arrows and figures have no button, because they leave with the pointer: the card that opens on a click has one. Play tells the story of the view from the date of the needle, or from the beginning at the end of the timeline. Previous and Next read aloud only during Play.
- While a story runs, a click on the map, a pictogram or the timeline stops it, then does its own work without reading anything (`initStoryStopOnClick`). Moving or zooming the map does not stop it. When the needle is moved, by mouse, finger or keyboard, the story goes on from the new date with the species there told from its beginning (`narrateAfterJump`, `speciesToTell`).
- Menu: the Tutorial section (introduction, then one story per view), then how we know. The texts about each species are in its card, under the pigmentation, not in the menu. Opening it pauses Play; closing it without a choice resumes. Nothing plays by itself: on a returning visit, after or on leaving the introduction, and at the end of a story, the menu is open beside the page (`openBurgerMenu(true)`), which stays in use; a click outside closes it and acts at once. On a phone it then shows only its tiles.
- Voice on a page translated by the browser: the text to read is put in `#voice-text`, which is clipped but on screen because Firefox translates only what is on screen. The voice reads what the translator left there, in the language of `narrationLang()`.
- Mobile timeline is a bottom sheet with three heights (`setMobileSheet`: folded, medium, large). Play, date, marker and handle keep the same look and place at every height; the large one lists the milestones of the visible window (`renderMobileMilestones`).
- Map: MapLibre GL JS with neutral vector styling and app-managed labels.
- No frontend build tool and no SPA framework; optional **`npm`** only for the test runner.
