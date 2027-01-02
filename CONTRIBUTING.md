# Contributing to Hominines Origins

Thank you for your interest in contributing. This project exists to make the science of human evolution accessible to everyone — please help us keep it accurate, inclusive and respectful.

---

## The golden rule

**Every factual claim must be backed by a peer-reviewed source with a DOI.**

This is not about bureaucracy. It is about trust. The power of this project is that it is scientifically grounded. A user in Jakarta, a teacher in Lagos, a student in Berlin should be able to click through to the original research.

This is enforced, not merely stated. `python scripts/check_dois.py` resolves every DOI cited in `data/`, `docs/` and `app/data/` against Crossref, and fails when an identifier is dead **or** when it resolves to a paper whose first author does not appear in the citing text. The second case matters most: a DOI that points at the wrong article still looks like a working link. The check runs in CI on every pull request.

---

## The non-racist goal

**The app must contain no racist or colonial bias: not in its words, images, colours or map, and not in the choice of sites.** This rule applies to every contribution, by a person or an AI assistant. A pull request that breaks it is not merged.

- We, *Homo sapiens*, are one species that came from Africa. Never rank peoples or regions. Never suggest "progress" from one skin colour, region or way of life to another
- Give each region a fair place. Where data are missing, say so. Do not let readers think that the region was empty
- Do not invent a skin colour, a hair type or any other physical feature. Say what is assumed and what is unknown
- Name the peoples of today with respect. Do not present them as remains of the past

Before you change a text, an image, a colour, an arrow, a filter, the map or the data, go through the checklist of [`docs/RESPECTFUL_REPRESENTATION.md`](docs/RESPECTFUL_REPRESENTATION.md). It also lists the texts on racism and good practice that it comes from. If you have a doubt, say so in the pull request.

---

## Types of contribution

### 1. Scientific data updates

The data lives in `data/` — start at [`data/README.md`](data/README.md), which explains which document to read first, how the summary table is built, and which layer wins when two disagree. The English scientific reference documents there are the editorial source of truth (syntheses from primary literature, not application UI copy). Filenames have **no year stamp** — update them in place when new papers appear, bump **Last reviewed**, then decide whether `app/data/` must change.

When updating data:
- Add or update the DOI reference and evidence / debate notes in the relevant English file under `data/`
- Mirror substantive changes in `app/data/` (`species.json`, `events.json`) — that is what the app loads at runtime
- After any change to `app/data/*.json`, run `python scripts/sync_embedded.py`. It regenerates the `_EMBEDDED_*` blobs in `app/index.html`; never edit them by hand, CI fails when they differ
- After the same change, or a change to the region and period texts in `app/index.html`, run `node scripts/sync_text_version.js`. It rewrites `app/text.html`, the text version that AI assistants can read; never edit it by hand, a unit test fails when it differs
- After any change to `README.md`, `data/README.md` or the two reference documents, run `python scripts/sync_docs.py`. It regenerates `app/docs/`; never edit those copies by hand
- Set the two uncertainty axes separately, with the definitions in [`README.md`](README.md#uncertainty-axes): the **debate level** (do specialists agree?) and the **evidence type** (what does the claim rest on?). Indirect evidence does not by itself mean an active debate
- When you hesitate between two debate levels, take the less affirmative one and say so in the pull request
- If the scientific community is divided, represent both positions
- Review the plain texts of the entry (`hominin:plainTitle`, `hominin:plainText`, `hominin:plainOpen`), in English and French. They exist only in the JSON and must not say more than the scientific description. Rules: [`data/data-schema.md`](data/data-schema.md#plain-texts)
- Do not remove debate entries — science works by exposing uncertainty, not hiding it
- Do not strengthen, simplify, or silently drop epistemic qualifications when moving a claim from the reference document into JSON

### 2. Translations (interface vs catalogue)

**Interface:** bundled in English and French, in the `TRANSLATIONS` object of `app/index.html`. Change both languages together. For any other language, readers use the browser’s **Translate this page** feature; the root document stays `translate="yes"` in English on purpose.

**Catalogue narrative:** `{en,fr}` fields in `app/data/species.json` and `events.json`. Improve the `fr` strings there — do not flatten debates. The English of the stories and of the plain texts is written to be machine-translated: follow [`data/data-schema.md`](data/data-schema.md#english-to-be-translated). The burger **Language** control switches the interface and the catalogue together.

**Editorial Markdown:** English only. It is read on GitHub, and `scripts/sync_docs.py` publishes a copy in `app/docs/`. Do not add a parallel French Markdown source of truth.

For one-off classroom use, French readers can set **Language** to Français; for other languages, tell users to keep English and run **Translate this page**.

#### Browser “Translate this page” — manual QA (before a release)

Chrome / Edge / Firefox can translate the static DOM; **MapLibre DOM markers/popups** and the **#band-tooltip** panel are filled in JavaScript, so behaviour varies by browser and timing.

1. Set the browser UI to a language you do not maintain (e.g. Spanish).
2. Open the app over HTTP, keep **Language** on English (the French view is marked `translate="no"`), then run **Translate this page**.
3. Check: burger labels, timeline play/pause, **map cards** (sites, milestones), **timeline** tooltips (species rows), milestone cards with their scientific part unfolded, and the whole side panel after selecting a species.
4. Confirm **Latin taxon names** still look correct (they are marked `translate="no"` or escaped where injected).
5. In Chrome or Edge on a computer, go back to English and use the **translate button** of the welcome panel or of the menu instead. Its words, and the sentences for the other browsers, are in `TRANSLATE_HELP`: corrections by native speakers are welcome.
6. If a string shows raw HTML entities or a missing key, fix the template (prefer `bandTipEscapeHtml()` / `scientificNameHtml()` in `app/index.html`) rather than loosening `translate="yes"` on `<html>`.

### 3. UI and code improvements

Before making significant changes to the interface:
- Open an issue describing what you want to change and why
- Wait for a response — someone may already be working on it

For bug fixes, just open a pull request with a clear description.

Run the test suite before submitting:
```bash
node tests/run-all.js
```

If you change the visual layout intentionally, update the snapshots:
```bash
npm run test:update-snapshots
git add tests/snapshots/*-reference-*.png
```

Reference snapshots are **per operating system** (`…-reference-linux.png`,
`…-reference-win32.png`) because text rasterisation differs between platforms.
Update the baseline for the platform you run on and leave the others alone; a
platform with no baseline yet generates one on its first local run. In CI a missing
baseline is a failure.

### 4. Issues and feedback

Opening an issue is a contribution. Good issues include:
- A specific claim that appears wrong (with a counter-source if you have one)
- A translation error
- A layout problem on a specific device
- A suggestion for a missing species or migration route
- Accessibility feedback

---

## Tone and values

This project is explicitly non-political and inclusive.

- Do not use the word "race" as a biological category — it has no scientific validity in modern genomics
- Represent scientific debates faithfully — do not cherry-pick findings that support a particular narrative
- All peoples, all regions of the world deserve equal representation in the data
- The framing is always: we are one species, shaped by migration, adaptation and mixing

See also [The non-racist goal](#the-non-racist-goal).

If you see content that violates these values, open an issue.

---

## Branches and publication

| Branch | Role |
|--------|------|
| `main` | Integration. Every pull request targets this branch. |
| `stable` | Published version. The site is deployed from this branch only. |

1. Work on a branch and open a pull request to `main`. Both `main` and `stable` are protected and require the `test` check.
2. To publish, the maintainer opens a pull request from `main` to `stable`.
3. Merging it runs the full test suite again, then deploys `app/` to <https://ho.lookingforanswers.eu/> (`.github/workflows/static.yml`). Nothing is deployed if a test fails.

A change merged into `main` is therefore not online until it reaches `stable`.

---

## Language on GitHub

Write in **English** on GitHub: pull request titles and descriptions, commit messages, branch names, issues and comments. This also applies to coding assistants, whatever language they are prompted in.

French stays in the bundled French text of the app (see [Translations](#2-translations-interface-vs-catalogue)).

---

## Pull request checklist

- [ ] Tests pass: `node tests/run-all.js`
- [ ] Data lineage intact: `python scripts/sync_embedded.py --check`
- [ ] Text version up to date: `node scripts/sync_text_version.js --check`
- [ ] Published editorial copies: `python scripts/sync_docs.py --check`
- [ ] Markdown↔JSON correspondence: `python scripts/check_md_json.py`
- [ ] Citations verified: `python scripts/check_dois.py`
- [ ] New data has DOI references
- [ ] No claims about "racial" biology
- [ ] No racist or colonial bias: checked against [`docs/RESPECTFUL_REPRESENTATION.md`](docs/RESPECTFUL_REPRESENTATION.md)
- [ ] If layout changed: snapshots updated
- [ ] Description explains what changed and why
- [ ] Title, description, commits and branch name are in English

---

## Assisted contributions

Contributions prepared with help from generative tools are welcome. See [`.ai-context/CONTEXT.md`](.ai-context/CONTEXT.md) for architecture, constraints, and safe task patterns.

When using any assistant to update scientific data, always verify DOI references and citations manually — generated identifiers can be wrong or invented.

---

*This project follows the [Contributor Covenant](https://www.contributor-covenant.org/) code of conduct.*
