# 🌍 Hominines Origins

**A research-paper data collection assisted by AI, and an interactive app generated from that knowledge.**

### ▶ Try it online: <https://ho.lookingforanswers.eu/>

Nothing to install. In English and French, on a computer, tablet or phone.

[![Live app](https://img.shields.io/badge/Live%20app-open%20now-orange)](https://ho.lookingforanswers.eu/)
[![License: MIT](https://img.shields.io/badge/Code-MIT-green)](LICENSE)
[![License: CC BY 4.0](https://img.shields.io/badge/Data-CC%20BY%204.0-blue)](https://creativecommons.org/licenses/by/4.0/)
[![Tests](https://github.com/fdepierre/hominines-origins/actions/workflows/test.yml/badge.svg?branch=main&event=push)](https://github.com/fdepierre/hominines-origins/actions/workflows/test.yml)
[![Fork this](https://img.shields.io/badge/Fork%20this-please-blueviolet)](https://github.com/fdepierre/hominines-origins/fork)

---

## Introduction

> [!WARNING]
> **Experimental - Draft for comments**
>
> **Experimental · AI-generated · Verify sources**
>
> This project is experimental. Its data and texts were compiled with the help of AI and **have not been validated by expert scientists**. Check the cited papers before relying on or reusing any claim. Corrections and comments are welcome: [open an issue](https://github.com/fdepierre/hominines-origins/issues).

Hominines Origins is a structured collection of data extracted from research papers with the help of AI. The application is generated from that knowledge to make hominine species, fossil sites, migrations, pigmentation evidence, and cultural milestones easier to explore.

The goal is to keep the data traceable, correctable, and reusable. Every factual claim must be linked to a peer-reviewed source with a DOI.

---

## What this project shows

Hominines Origins is an interactive web application that visualises the full story of human evolution — from the oldest hominins in the catalogue (Miocene, ~7 Ma) to us, *Homo sapiens*, about 2,000 years ago.

- **Where** each hominine species was found (points), with a halo for probable presence nearby
- **When** — a logarithmic timeline spanning 7.5 million years, the only scale that makes both timescales visible at once
- **How they looked** — skin, eye and hair colour, from ancient DNA where it exists; for most species it is inferred, and the app says so
- **How they moved** — dated arrows, drawn only when a peer-reviewed article supports the departure, the arrival and the date; dashed when the movement is debated
- **What they made and did** — milestones for tools, fire, art, burials, journeys, farming, villages, cities and writing, with a filter by kind

**Three views, three stories.** The same map and timeline can be read in three ways:

| View | What it shows | Its story |
|------|---------------|-----------|
| **Discovery** (at the start) | Related species share a row | A short story, about 4 minutes |
| **Hominins** | One row per species | The detailed story, species by species |
| ***Homo sapiens*** | One row for each of ten regions of the world, from 315,000 years ago, under four periods shared by all regions | How we, *Homo sapiens*, peopled the Earth, region by region |

The four periods are a choice of the application, not a scientific division. They overlap, and they never rank regions or ways of life. *Homo sapiens* has one card shared by all regions, and one card for each region.

**Plain words first, science next.** Each species and milestone opens on a short text for beginners. The scientific description, the level of debate, the type of evidence and the articles come after it: further down the species panel, or behind a small arrow on a milestone card.

The application runs entirely in the browser. No server, no database, no login. Download the file and the timeline, species panel and milestones work offline; the map needs a connection, and a message takes its place without one.

**Play** tells the story of the view, scene by scene: the timeline waits at a date, the voice tells the scene, and its arrows appear with the sentence. **Previous** and **Next** go from one scene to another. Each story ends with a word from the author, presented as an opinion and kept apart from the science. A click on a figure, a milestone or an arrow shows it in silence; the headphones button of a species card reads that card.

The stories use the voices already installed in your browser or device. The sentence being read is shown at the bottom of the map. The introduction is read aloud too. The switch of the welcome panel and the **Voice** button of the timeline turn the voice off. On a page translated by the browser, the translated text is read, if the device has a voice for that language. Some browsers use online voices: the text is then sent to the maker of the browser.

---

## The data

This project has two layers of data, each with a distinct role.

### `data/` — Scientific sources (human-readable)

English scientific reference documents written for humans: researchers, teachers, contributors. These are the **editorial source of truth** — citable, correctable, editable without touching application code. They are syntheses from primary literature.

Start at [`data/README.md`](data/README.md): it explains which document to read first, how the tables are built, and where the field-by-field data dictionary lives.

| File | Contents |
|------|----------|
| [`Hominins-Morphology-Pigmentation.md`](data/Hominins-Morphology-Pigmentation.md) | Morphology, biometrics, pigmentation, confidence framework, active debates — with DOI |
| [`Prehistoric-Chronology-Scientific-Reference.md`](data/Prehistoric-Chronology-Scientific-Reference.md) | Chronological milestones (tools, fire, art, burials, migrations, farming, domestication, monuments — with DOI, evidence type, and debate notes). Keep in sync with [`app/data/events.json`](app/data/events.json). |
| [`Country-Coverage.md`](data/Country-Coverage.md) | Index of the search made for each country: where to read about it, or why nothing is shown yet |

### `app/data/` — Machine-readable data (JSON-LD)

W3C JSON-LD files derived from the English scientific reference documents above. These are what the application actually loads at runtime via `fetch()`. The format follows the [JSON-LD](https://json-ld.org/) standard with `@context` referencing schema.org, TDWG Darwin Core, and a local hominines vocabulary.

| File | Contents |
|------|----------|
| [`app/data/species.json`](app/data/species.json) | Catalogue entries in JSON-LD: plain texts for beginners, pigmentation, biometrics, fossil sites, migrations, tools, debates, scientific uncertainty fields. Narrative fields use `en` as the source language in the running app (parallel `fr` is a bundled translation). |
| [`app/data/events.json`](app/data/events.json) | Chronological milestones in JSON-LD: plain texts for beginners, GeoCoordinates, `hominin:dateYearsBP`, DOI references. Same pattern: English-first in the UI, bundled `fr` in the data. |

**How many entries are there?** The JSON files are the answer — no prose in this
repository states a count, on purpose. Counts drift the moment the catalogue
grows, so `app/data/` wins by definition (see
[`docs/DATA_LINEAGE.md`](docs/DATA_LINEAGE.md)). To read the current figures:

```bash
python scripts/sync_embedded.py --check   # prints "N species, M events"
```

### The relationship between the two

```
data/*.md          ←  humans edit this (English scientific reference — editorial truth)
    ↓ derive (manual)
app/data/*.json    ←  app reads this (executable truth)
```

When new research is published:
1. Update the relevant English `.md` file in `data/` with the finding, evidence type, debate notes, and DOI
2. Update the corresponding entry in `app/data/` (`species.json` and/or `events.json`) to reflect the change (species rows include the six `hominin:*DebateLevel` / `hominin:*EvidenceType` certainty fields and `hominin:references`; events include `hominin:debateLevel` / `hominin:evidenceType`). Review the plain texts too (`hominin:plainTitle`, `hominin:plainText`, `hominin:plainOpen`): they exist only in the JSON and must not say more than the scientific description
3. Regenerate the embedded mirrors so offline and `file://` users see the same catalogue: `python scripts/sync_embedded.py`. Never hand-edit `_EMBEDDED_SPECIES` / `_EMBEDDED_EVENTS` inside [`app/index.html`](app/index.html) — the next sync overwrites them. Then rewrite [`app/text.html`](app/text.html), the text version that AI assistants and other tools can read without running JavaScript: `node scripts/sync_text_version.js`
4. If `README.md`, `data/README.md` or one of the two reference documents changed, copy it into the app for GitHub Pages: `python scripts/sync_docs.py`
5. Verify correspondence and the citation you added: `python scripts/check_md_json.py` then `python scripts/check_dois.py`
6. Run `node tests/run-all.js` to verify nothing is broken

Many JSON-LD narrative fields carry both `en` and `fr`, and the **interface is bundled in English and French** too. One burger **Language** control switches both together. A French browser starts in French, any other in English; `?lang=fr` or `?lang=en` in the address sets the starting language. The choice applies to the current view and is not stored. In English the page is marked `translate="yes"` so the browser’s **Translate this page** can localise it into the other languages that the browser offers; in French it is marked `translate="no"` so a page translator does not rewrite the curated debates. Continent labels follow the selected language; country names use the browser’s `Intl.DisplayNames`.

---

## Scientific Uncertainty Framework

Palaeontology and palaeoanthropology are empirical sciences, but not all claims rest on the same quality of evidence. A fossil can be measured directly. A burial practice can only be inferred from context. A skin colour can only be modelled from evolutionary theory when no ancient DNA survives. Treating all these claims as equally certain would misrepresent the science.

This catalogue uses two axes to qualify every piece of information **by domain** (taxonomy, behaviour, pigmentation), so that users can distinguish between what is solidly established, what is actively debated among specialists, and what is mainly a narrative product of media coverage.

---

## What leads to scientific consensus in hominin classification

Consensus in palaeoanthropology builds up through a convergence of independent lines of evidence, each with its own limitations and biases. No single study is sufficient. The process typically involves:

**Fossil description and morphometry**
A new taxon is proposed when a set of anatomical traits distinguishes it from known species. The initial description is reviewed by the journal's referees, then challenged or confirmed by independent teams re-examining the same material or finding new specimens. Agreement on the morphological diagnosis is the first step toward consensus.

**Chronological anchoring**
Radiometric dating (U-series, ESR, cosmogenic nuclides, palaeomagnetism) places the fossils in time. Multiple independent dating methods applied to the same site, yielding convergent ages, significantly strengthen a claim. A single date from a single method remains provisional.

**Phylogenetic placement**
Where does the new species fit in the hominin tree? This is often the most contested part. Cladistic analyses depend on which characters are included, how they are coded, and which outgroups are chosen. Disagreements here are normal and healthy; they do not undermine the existence of the species itself.

**Behavioural and cultural interpretation**
Claims about tool use, symbolic behaviour, burial practices or fire control require a higher evidentiary standard than morphological description. Taphonomic analysis must rule out natural explanations for the observed patterns. Experimental replication helps. Independent teams replicating the same contextual analysis at the same site is the gold standard. This step is where the gap between media coverage and scientific consensus tends to be widest.

**Genetic evidence**
When ancient DNA is recoverable, it provides direct evidence for taxonomy, pigmentation, population structure and admixture. When it is not (as for most pre-100 ka specimens), inferences must rely on evolutionary models, which carry considerably more uncertainty.

A claim reaches `STRONG_CONSENSUS` when several of these lines converge and have survived repeated independent scrutiny. It stays at `ACTIVE_DEBATE` when specialists publish substantive critiques that have not yet been answered conclusively.

---

## Uncertainty axes

Every species entry in `app/data/species.json` carries these fields for each of the three domains (taxonomy, behaviour, pigmentation). A milestone in `app/data/events.json` carries one pair, for the claim it displays:

- `hominin:*DebateLevel` — how settled the scientific debate is on that specific claim
- `hominin:*EvidenceType` — what kind of evidence the claim rests on

### `hominin:debateLevel`

| Value | Meaning |
|-------|---------|
| `STRONG_CONSENSUS` | Multiple independent peer-reviewed studies converge on the same conclusion. Existing critiques are minority positions and do not challenge the core result. |
| `MODERATE_CONSENSUS` | Most specialists agree on the general interpretation, but legitimate debates persist on details: precise scenario, exact ancestor, numerical parameters. No fundamental controversy, just unresolved nuance. |
| `ACTIVE_DEBATE` | Teams are publishing opposing, well-argued interpretations in peer-reviewed journals. No position has yet stabilised the consensus. Both sides have serious data and arguments. This signals active science, not vague uncertainty. |
| `SPECULATIVE_HYPOTHESIS` | The interpretation rests on very indirect inferences, weak analogies or models poorly constrained by data. Often overrepresented in media relative to its actual standing in the scientific literature. Not necessarily wrong — it may become `ACTIVE_DEBATE` if new data emerge. |
| `UNASSESSED` | **Events only.** No editorial synthesis yet for this milestone. Must not be read as consensus or as absence of debate. Forbidden on species entries. |

### `hominin:evidenceType`

| Value | Meaning |
|-------|---------|
| `DIRECT_DATA` | Based on direct fossil description and measurement, radiometric dating, documented stratigraphic context. The link between observation and conclusion is short and traceable to primary description papers. |
| `INDIRECT_DATA` | Based on secondary indicators: taphonomic context, spatial distribution of remains, comparison with modern or fossil analogues. One additional interpretive step is required, but the underlying observations remain tangible. |
| `EVOLUTIONARY_INFERENCE` | Based on phylogenetic, genetic or ecological models, without direct data on the taxon in question. Typical for pigmentation when no ancient DNA is available, or for behaviours inferred by analogy with closely related species. |
| `MEDIA_NARRATIVE` | The interpretation circulates mainly through press releases, public lectures, videos or social media rather than robust scientific syntheses. Flagging this value documents the gap between popular narrative and the actual state of the literature. It is not necessarily factually wrong — it is a question of proportionality and nuance. |
| `UNASSESSED` | **Events only.** Evidence type not yet tied to an editorial source. |

---

## The application

A single HTML file: [`app/index.html`](app/index.html).

**No build step. No runtime npm dependencies. No framework.** Open [`app/index.html`](app/index.html) in a browser over HTTP (or a static server) — it works. The repo includes **`package.json`** **only** for the tests (Playwright) and so that Dependabot watches the versions of MapLibre and Prism.

| Dependency | Role |
|------------|------|
| [MapLibre GL JS](https://maplibre.org/maplibre-gl-js/docs/) 6.23.1 | Interactive vector world map (lazy-loaded from CDN with SRI; a message replaces the map if it cannot load) |
| [Prism](https://prismjs.com/) 1.30.0 | JSON syntax highlighting in the data viewer only (deferred CDN, guarded — unhighlighted JSON if it fails) |
| Atkinson Hyperlegible Next + Mono | Typography (Google Fonts CDN; system fonts if it fails) |

The map needs WebGL2 and a recent browser: Safari / iOS 16.4, Chrome 94, Firefox 114 or later. In an older one a message replaces the map; the timeline and the species panel still work.

The interface and the scientific catalogue are available in **English and French**, switched together by the burger **Language** control (see [above](#the-relationship-between-the-two)). For another language, keep English and use **Translate this page** in Chrome, Edge, Firefox or Safari; the languages on offer depend on the browser. Editorial Markdown is English only and is read on GitHub; the app links to the repository.

---

## Tests

Four automated non-regression suites. The runner prints the authoritative case
count and per-suite result; a full run takes about three minutes
(`npm run test:smoke` is a faster check without the reference images).

```bash
npm ci                            # once — installs Playwright
npx playwright install chromium   # once — downloads the browser
node tests/run-all.js             # run all four suites
```

The suites drive a real browser against the app served over HTTP. The **UI
shell** (timeline, panel, FR/EN strings) is self-contained and works with no
network; **MapLibre, fonts and Prism** still load from CDNs, so a dropped
connection shows a message in place of the map and fallback typography, and the
timeline still plays. The a11y suite includes outage cases that assert it.

On Linux (including WSL) Chromium needs a few system libraries. If it fails to
start, install them once with `npx playwright install --with-deps chromium`
(needs sudo), which is what CI does. The Python gates below are plain standard
library and work on any Python ≥ 3.9.

| Suite | What it catches |
|-------|-----------------|
| Unit | Broken species/events data, exact catalogue counts, embedded-fallback parity, wrong arrow direction, timeline math, skin periods |
| Visual | Missing UI elements, WCAG contrast, layout; PNG diff against reference images (per-OS baselines, `npm run test:update-snapshots` to refresh) |
| A11y | Play/pause, FR/EN i18n, welcome hints (`locale` es/fr/en), touch targets, tablet layout |
| MapLibre | Map sources and layers, neutral basemap, app-managed labels, walking figures, event markers |

Four data-integrity gates run in CI before the browser suites:

```bash
python scripts/sync_embedded.py --check   # JSON ↔ embedded mirrors agree
python scripts/check_md_json.py           # Markdown ids, DOIs, tokens, dates, measurements, movements
python scripts/sync_docs.py --check       # editorial Markdown copies in app/docs/
python scripts/check_dois.py              # every cited DOI resolves and matches its text
```

---

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md).

The short version:
- Researchers: update `data/` English scientific reference documents with new findings and a DOI
- Translators: improve the `{en,fr}` catalogue strings in `app/data/*.json`, or the bundled French interface strings in `app/index.html`; other languages rely on the browser’s **Translate this page** (see [CONTRIBUTING.md](CONTRIBUTING.md))
- Developers: fix a bug, improve the UI, open an issue first for big changes
- Educators: tell us what doesn't work for your classroom

All contributions welcome. No contribution too small.

---

## Project context

A complete context file for contributors lives at [`.ai-context/CONTEXT.md`](.ai-context/CONTEXT.md).

It covers the architecture, data structures, what not to change and why, and a set of ready-to-use task templates. Use it to make safe, consistent changes to this repository.

The documentation index is [`docs/README.md`](docs/README.md). The data schema is in [`data/data-schema.md`](data/data-schema.md). Runtime data is loaded from `app/data/*.json` via `loadData()` in `app/index.html`, with embedded fallbacks when `fetch` fails — run `python scripts/sync_embedded.py` when you change JSON. The non-regression tests will tell you if you broke something. Please verify any DOI you add — do not invent or guess citation identifiers.

---

## Roadmap

- [x] Extract data into JSON-LD files (`app/data/species.json`, `app/data/events.json`)
- [x] Scientific Uncertainty Framework — per-domain debate and evidence fields
- [x] Plain-language texts for every species and milestone, in English and French
- [x] Three views (Discovery, Hominins, *Homo sapiens* by region), each with a story read aloud
- [ ] Ancient DNA mixing visualisation (Neanderthal % in modern populations by region)
- [ ] Offline / PWA mode
- [ ] Educator pack with lesson plans and printable materials
- [ ] Full screen reader support

See [`docs/ROADMAP.md`](docs/ROADMAP.md) for the full list.

---

## Credits

Scientific data compiled from published research, with priority to recent papers (2022–2026).
Key sources: *Nature*, *Science*, *PNAS*, *Journal of Human Evolution*, *Current Biology*, Reich Lab, Copenhagen Centre for GeoGenetics, Leipzig MPI.
Full bibliography: [`docs/scientific-references.md`](docs/scientific-references.md).

---

## Licence

- **Code** (HTML/CSS/JS): [MIT License](LICENSE) — use it for anything
- **Scientific data** (`data/`): [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) — share and adapt with attribution

---

*"The story of humanity is not a story of races. It is a story of migrations."*

*Fork it. Translate it. Correct it. Teach with it. Make it better.*
*All that is asked is that the science stays honest and the welcome stays open.*
