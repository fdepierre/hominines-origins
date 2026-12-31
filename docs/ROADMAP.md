# Roadmap

This is a living document. Priorities may shift based on community contributions.

---

## v0.2 — Data extraction ✓ DONE

- [x] Extract `SPECIES_DATA` from `app/index.html` into [`app/data/species.json`](../app/data/species.json)
- [x] Extract `EVENTS_DATA` into [`app/data/events.json`](../app/data/events.json)
- [x] The app `fetch`es these files at load time from `./data/` (with `_EMBEDDED_SPECIES` / `_EMBEDDED_EVENTS` fallbacks when `fetch` fails)
- [x] Benefit: HTTP deployments can update catalogue data by editing JSON only; `scripts/sync_embedded.py` then regenerates the embedded blobs in [`app/index.html`](../app/index.html), and CI checks that they match

## Plain-language texts ✓ DONE

- [x] Short text for beginners on every species and milestone, in English and French
- [x] Scientific description, debate level, evidence type and articles shown after it

## Views and stories ✓ DONE

- [x] Three views of the timeline: Discovery, Hominins, and *Homo sapiens* in ten regions of the world
- [x] A story for each view, told scene by scene, with a voice and subtitles ([sequence](STORY_SEQUENCE.md))
- [x] One *Homo sapiens* card shared by all regions, and one for each region

## v0.3 — Ancient DNA mixing

- [ ] Add a visualisation layer showing Neanderthal DNA % in modern populations
- [ ] Add Denisovan introgression map (South-East Asia, Oceania)
- [ ] Source: published population genetics datasets

## v0.4 — Accessibility

- [ ] Full screen reader support (ARIA live regions for timeline changes)
- [x] Keyboard navigation for the timeline, species rows and milestones
- [ ] Keyboard navigation for the map
- [ ] High-contrast mode (partly done: both themes meet WCAG AA contrast, checked by the tests)
- [ ] Reduced motion mode (partly done: several interface animations and the guided introduction already respect `prefers-reduced-motion`)

## v0.5 — Educator pack

- [ ] Lesson plan templates (primary school, secondary, university)
- [ ] Printable timeline poster
- [ ] Quiz mode (test your knowledge of species and dates)
- [ ] Embed mode (iframe-friendly version)

## v1.0 — Offline / PWA

- [ ] Service worker for offline use
- [ ] Downloadable data package
- [ ] Works without internet access in schools, libraries, remote communities

---

## Ideas under consideration

- Species comparison view (side-by-side biometrics)
- 3D skull viewer (using published 3D scan data)
- Climate overlay (ice ages, sea levels at each time period)
- Wikipedia integration (auto-link species names)
- Citizen science mode (let researchers flag data issues directly in the app)

---

*Open an issue to discuss any of these or propose new ideas.*
