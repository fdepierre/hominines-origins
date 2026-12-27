---
name: New translation
about: Improve the French or English text, or report a browser translation problem
title: '[TRANSLATION] '
labels: translation, good first issue
assignees: ''
---

## Language

**Language name:** <!-- e.g. French -->
**Language code (BCP 47):** <!-- e.g. fr -->
**Native speaker?** <!-- Yes / No / Partial -->

## Type of contribution

- [ ] Improve **French** (`fr`) catalogue strings in `app/data/species.json` or `events.json`
- [ ] Improve **English** (`en`) catalogue strings
- [ ] Improve **interface** strings (`TRANSLATIONS` in `app/index.html`, English and French)
- [ ] Report a browser “Translate this page” problem

## Notes

<!-- Do not flatten debates. Homo longi / juluensis, Little Foot, Thomas Quarry I, and Homo naledi funerary claims must stay open in both languages. -->

---

**How to contribute:**

1. The interface is bundled in English and French, in `TRANSLATIONS` in `app/index.html`. Change both together.
2. Scientific narrative lives in JSON `{en,fr}` fields. Edit `fr` there, plain texts included; keep the same epistemic status as `en`, then run `python scripts/sync_embedded.py`.
3. Run `node tests/run-all.js`.
4. Open a pull request.

**Readers in other languages:** keep **Language** on English and use the browser’s **Translate this page**.
