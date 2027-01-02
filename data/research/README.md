# Research under review

> **Status:** unreviewed working material prepared by an AI (Perplexity) between 28 December 2026 and 2 January 2027. It is not a source of record, and the application does not show it.

This folder keeps the results of the project's research next to the data, so that nothing found is lost. It contains leads to check, not established facts.

| File | Content |
|---|---|
| [`Country-Findings.md`](Country-Findings.md) | Traces found in 203 countries and territories, with their DOI |
| [`Food-and-Body-Findings.md`](Food-and-Body-Findings.md) | 64 statements on food, farming and the body, with reservations and proposed levels |
| [`Sites-and-Movements-Findings.md`](Sites-and-Movements-Findings.md) | Sites and movements studied but not added, and why |
| [`Research-Sources.md`](Research-Sources.md) | Every publication found that the rest of `data/` did not cite |

Left out on purpose: nine articles on learning methods, which have nothing to do with hominins, and Drive drafts of texts for the application. The guidance drawn from articles on racism and representation is in [`../../docs/RESPECTFUL_REPRESENTATION.md`](../../docs/RESPECTFUL_REPRESENTATION.md).

## Rules

1. The chronology and the species reference prevail over this folder.
2. Before a result moves to a reference document, read the article, check its reservations, choose the debate level and the evidence type with the README definitions, and open a pull request.
3. Never strengthen or drop a reservation when moving a result.
4. A result replaced by a better one stays visible, marked as replaced, with the date.

## How the DOIs were checked

Every DOI linked in this folder was looked up on Crossref on 2 January 2027. The title, first author and year shown in `Research-Sources.md` are those of Crossref. This proves that the publication exists. It does not prove that it says what the notes report.

The automatic test of the repository (`scripts/check_dois.py`) does **not** read this folder: it checks `data/*.md`, `docs/*.md` and `app/data/*.json`. Several hundred more requests would not fit in the time limit of the test. A DOI is therefore checked again by the test as soon as it enters a reference document.
