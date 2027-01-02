# Roadmap

Last reviewed: 2 January 2027.

What the project has done, what is decided, what is missing, and what is only an idea. An item moves to "Decided" when the maintainer accepts it. There are no dates and no version numbers here: the published versions are on the [releases page](https://github.com/fdepierre/hominines-origins/releases), and the site follows the `stable` branch.

---

## Done

**Data and sources**

- [x] Catalogue in [`app/data/species.json`](../app/data/species.json) and [`app/data/events.json`](../app/data/events.json), with an embedded copy used when loading fails ([data lineage](DATA_LINEAGE.md))
- [x] Debate level and evidence type shown separately for every species and milestone
- [x] Automatic checks: every DOI against Crossref, and the dates and measurements of the app against the reference documents in [`data/`](../data/README.md)
- [x] Search for published traces in every country, with what was found and what was not ([country coverage](../data/Country-Coverage.md))

**What readers see**

- [x] Three views of the timeline: Discovery, Hominins, and *Homo sapiens* in ten regions of the world
- [x] A story for each view, told scene by scene, with a voice and subtitles ([sequence](STORY_SEQUENCE.md))
- [x] One *Homo sapiens* card shared by all regions, and one for each region
- [x] Short text for beginners on every species and milestone, with the scientific part after it
- [x] Milestones from all ten regions, with a filter by category
- [x] Map with finds, probable presence and dated movements, each movement backed by an article
- [x] Short guided introduction
- [x] Help for teachers on the *Homo sapiens* cards: a button copies a request for an AI assistant with the texts of the region
- [x] English and French interface; English texts written so that browsers can translate them

**Respect and inclusion**

- [x] Review of texts, figures, colours, arrows and sites against racist and colonial bias, with a [checklist](RESPECTFUL_REPRESENTATION.md) for every contribution

**Being found**

- [x] Preview image for social networks, sitemap, and the English page as the reference for search engines

## Decided, not done yet

- [ ] Show in the app what was found for each country. The search is done; the app does not use it yet
- [ ] Have the browser translations read by native speakers

New articles are also reviewed at regular intervals. Each review ends in a pull request to `main`.

## Known gaps

- **Screen readers:** the timeline, the species rows, the milestones and the panels are named and work with a keyboard. Changes on the map and in the running story are not announced.
- **Keyboard on the map:** figures can be reached and opened. The find points and the movement arrows cannot.
- **Reduced motion:** the introduction and several interface and map animations follow the system setting, but not all.
- **High contrast:** both themes meet WCAG AA, checked by the tests. There is no separate high-contrast mode.
- **Review by the peoples concerned:** no San or Aboriginal reader has reviewed the app so far.

## Ideas, not decided

Nobody has committed to these. Open an issue before you start on one.

- "What we have in common": a closing page on what all *Homo sapiens* share. The sources are already in [`data/`](../data/Hominins-Morphology-Pigmentation.md)
- Neanderthal and Denisovan DNA in people of today, from published genetic studies. It must not rank peoples or regions (see the [checklist](RESPECTFUL_REPRESENTATION.md))
- Estimated number of hominins in each period, with its uncertainty
- Ice ages and sea levels on the map
- More for teachers: a printable timeline, a quiz, a version to embed in another page
- Side-by-side comparison of species
- 3D skull viewer, from published scans
- Links to Wikipedia from species names
- A way to report a data problem from inside the app

## Not planned

- **Full offline version (PWA).** The project stays one simple web page. The map library, the fonts and the map background are not hosted with the site, so the map needs a connection. The catalogue itself is embedded in the page.

---

*Open an issue to discuss any of these or propose new ideas.*
