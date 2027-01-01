#!/usr/bin/env python3
"""Check that catalogue JSON matches editorial Markdown tokens.

Compares:

* every species/event ``@id`` to a Markdown catalogue ``id``
* JSON DOIs to the DOI set of the paired Markdown row or footnote list
* event ``hominin:debateLevel`` / ``hominin:evidenceType`` to Markdown tokens
* species taxonomy / behavior / pigmentation DebateLevel and EvidenceType tokens
  to the catalogue identifier map
* event ``hominin:dateYearsBP`` to the Markdown Date cell (it must fall inside
  one of the dates or ranges printed there)
* species ``hominin:periodStart`` / ``periodEnd`` to the Period column of the
  consolidated summary table
* species heights, weight and brain volume to that same table, in English and in
  French
* species ``hominin:migrations`` to the table of movements shown on the map:
  same movements in the same order, coordinates, dates, tokens and DOIs

Measurements are compared on their main figures. Text in parentheses (spread,
method, specimen) is not compared and stays a matter for review. A weight
without a slash in the table means that the sexes are not separated: the entry
then has no ``hominin:weightF``.

Editorial-only rows (id ``—`` or empty) are ignored. ``UNASSESSED`` is allowed
on events only when the Markdown row says so.

Read-only. Non-zero exit when any class of mismatch is non-empty.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SPECIES_JSON = ROOT / "app" / "data" / "species.json"
EVENTS_JSON = ROOT / "app" / "data" / "events.json"
CHRONOLOGY_MD = ROOT / "data" / "Prehistoric-Chronology-Scientific-Reference.md"
MORPHOLOGY_MD = ROOT / "data" / "Hominins-Morphology-Pigmentation.md"

DOI_RE = re.compile(r"10\.\d{4,9}/[^\s)\]|,;\"'<>`]+")
TRAILING = ".,;:)\"'`"
FOOTNOTE_DEF_RE = re.compile(r"^\[\^([^\]]+)\]:\s*(.*)$")
EDITORIAL_IDS = {"", "—", "-", "–", "n/a", "na"}
DEBATE_VALUES = {
    "STRONG_CONSENSUS",
    "MODERATE_CONSENSUS",
    "ACTIVE_DEBATE",
    "SPECULATIVE_HYPOTHESIS",
    "UNASSESSED",
}
EVIDENCE_VALUES = {
    "DIRECT_DATA",
    "INDIRECT_DATA",
    "EVOLUTIONARY_INFERENCE",
    "MEDIA_NARRATIVE",
    "UNASSESSED",
}


def dois_in(text: str) -> set[str]:
    return {raw.rstrip(TRAILING) for raw in DOI_RE.findall(text)}


def split_row(line: str) -> list[str]:
    line = line.strip()
    if line.startswith("|"):
        line = line[1:]
    if line.endswith("|"):
        line = line[:-1]
    return [cell.strip() for cell in line.split("|")]


def is_separator(cells: list[str]) -> bool:
    return bool(cells) and all(re.fullmatch(r":?-{3,}:?", c.replace(" ", "")) for c in cells if c)


def parse_tables(text: str) -> list[dict[str, str]]:
    rows: list[dict[str, str]] = []
    lines = text.splitlines()
    i = 0
    while i < len(lines):
        if "|" not in lines[i]:
            i += 1
            continue
        header = split_row(lines[i])
        if i + 1 >= len(lines) or not is_separator(split_row(lines[i + 1])):
            i += 1
            continue
        keys = [h.strip() for h in header]
        i += 2
        while i < len(lines) and "|" in lines[i] and not is_separator(split_row(lines[i])):
            cells = split_row(lines[i])
            record = {keys[j]: cells[j] if j < len(cells) else "" for j in range(len(keys))}
            rows.append(record)
            i += 1
    return rows


def catalogue_id(row: dict[str, str]) -> str:
    return (row.get("id") or "").strip()


def is_catalogue(row: dict[str, str]) -> bool:
    return catalogue_id(row).lower() not in EDITORIAL_IDS


def chronology_index(text: str) -> dict[str, dict]:
    found: dict[str, dict] = {}
    for row in parse_tables(text):
        if "DebateLevel" not in row or "EvidenceType" not in row:
            continue
        if not is_catalogue(row):
            continue
        cid = catalogue_id(row)
        blob = " ".join(row.values())
        found[cid] = {
            "debate": row.get("DebateLevel", "").strip().strip("`"),
            "evidence": row.get("EvidenceType", "").strip().strip("`"),
            "dois": dois_in(blob),
            "date": row.get("Date", ""),
        }
    return found


def footnote_dois(text: str) -> dict[str, set[str]]:
    found: dict[str, set[str]] = {}
    for line in text.splitlines():
        match = FOOTNOTE_DEF_RE.match(line.strip())
        if not match:
            continue
        found[match.group(1)] = dois_in(match.group(2))
    return found


UNIT_YEARS = {"ma": 1_000_000, "ka": 1_000}
NUMBER = r"\d+(?:\.\d+)?"
DATE_RE = re.compile(
    rf"(?P<a>{NUMBER})\s*(?P<ua>Ma|ka)?"
    rf"(?:\s*(?:–|to)\s*~?(?P<b>{NUMBER}))?"
    rf"(?:\s*±\s*(?P<pm>{NUMBER}))?"
    r"\s*(?P<u>Ma|ka)\b"
)
CAL_BP_RE = re.compile(r"(\d{1,3}(?:,\d{3})+)–(\d{1,3}(?:,\d{3})+)\s*cal BP")
MISSING_RE = re.compile(r"not documented|n/a", re.IGNORECASE)
MEASURE_COLS = ("Height M/F (cm)", "Weight M/F (kg)", "Brain (cm³)")
JSON_MISSING = {"en": "not documented", "fr": "non documenté"}


def without_parentheses(text: str) -> str:
    return re.sub(r"\([^)]*\)", "", text)


def half_step(number: str) -> float:
    """Half of the last printed digit: 1.77 stands for 1.765 to 1.775."""
    decimals = len(number.partition(".")[2])
    return 0.5 * 10**-decimals if decimals else 0.0


def date_ranges(text: str) -> list[tuple[float, float]]:
    """Every date or range of a cell, as (older, younger) years before present."""
    found: list[tuple[float, float]] = []
    for match in DATE_RE.finditer(text):
        last = UNIT_YEARS[match["u"].lower()]
        first = UNIT_YEARS[match["ua"].lower()] if match["ua"] else last
        old = float(match["a"]) * first
        young = float(match["b"]) * last if match["b"] else old
        if match["pm"]:
            margin_old = margin_young = float(match["pm"]) * last
        elif match["b"]:
            margin_old = margin_young = 0.0
        else:
            margin_old = margin_young = half_step(match["a"]) * first
        found.append((old + margin_old, young - margin_young))
    for old, young in CAL_BP_RE.findall(text):
        found.append((float(old.replace(",", "")), float(young.replace(",", ""))))
    return found


def figures(text: str) -> list[float]:
    """Main figures of a measurement, whatever the thousands separator."""
    text = without_parentheses(text)
    text = re.sub(r"(?<=\d)[,\s\u00a0\u202f](?=\d{3}(?!\d))", "", text)
    return [float(n) for n in re.findall(NUMBER, text.replace("cm³", ""))]


def qualifier(text: str) -> str:
    match = re.search(r"[>≥<≤]", without_parentheses(text))
    return match.group(0) if match else ""


def measure(text: str) -> tuple[str, list[float]] | None:
    """None when the value is not documented."""
    main = without_parentheses(text)
    if MISSING_RE.search(main) and not figures(main):
        return None
    return qualifier(text), figures(text)


def summary_index(text: str) -> dict[str, dict[str, str]]:
    found: dict[str, dict[str, str]] = {}
    for row in parse_tables(text):
        if "Period" in row and MEASURE_COLS[0] in row and is_catalogue(row):
            found[catalogue_id(row)] = row
    return found


def check_event_date(item: dict, cell: str) -> list[str]:
    eid = item["@id"]
    ranges = date_ranges(cell)
    if not ranges:
        return [f"event {eid}: no readable date in Markdown {cell!r}"]
    years = -item["hominin:dateYearsBP"]
    if any(young <= years <= old for old, young in ranges):
        return []
    return [f"event {eid}: dateYearsBP {years} is outside Markdown {cell!r}"]


def check_period(item: dict, cell: str) -> list[str]:
    sid = item["@id"]
    start, end = -item["hominin:periodStart"], -item["hominin:periodEnd"]
    ranges = date_ranges(without_parentheses(cell))
    if len(ranges) != 1:
        return [f"species {sid}: no single readable period in Markdown {cell!r}"]
    if "–" in without_parentheses(cell):
        same = tuple(round(years) for years in ranges[0]) == (start, end)
    else:  # a single date must fall inside the catalogue period
        same = end <= sum(ranges[0]) / 2 <= start
    if same:
        return []
    return [f"species {sid}: period {start}–{end} years BP != Markdown {cell!r}"]


def check_measurements(item: dict, row: dict[str, str]) -> list[str]:
    sid = item["@id"]
    problems: list[str] = []
    male_h, _, female_h = without_parentheses(row[MEASURE_COLS[0]]).partition(" / ")
    male_w, _, female_w = without_parentheses(row[MEASURE_COLS[1]]).partition(" / ")
    expected = {
        "hominin:heightM": male_h,
        # one value without a slash means that the sexes are not separated
        "hominin:heightF": female_h or "Not documented",
        "hominin:weightM": male_w,
        "hominin:weightF": female_w or "Not documented",
        "hominin:brain": row[MEASURE_COLS[2]],
    }
    pooled = not female_w and measure(male_w) is not None
    if pooled == ("hominin:weightF" in item):
        problems.append(f"species {sid}: hominin:weightF must exist only when the table separates the sexes")
    for key, cell in expected.items():
        if key not in item and key == "hominin:weightF":
            continue
        want = measure("n/a" if cell.strip() in EDITORIAL_IDS else cell)
        for lang, missing in JSON_MISSING.items():
            shown = (item.get(key) or {}).get(lang, "")
            got = None if shown.lower().startswith(missing) else measure(shown)
            if got is not None and not got[1] and want is not None and not want[1]:
                continue  # wording such as "≥ H. sapiens", without a figure
            if got != want:
                problems.append(
                    f"species {sid}: {key} ({lang}) {shown!r} != Markdown {cell.strip()!r}"
                )
    return problems


SPECIES_TOKEN_COLS = (
    ("TaxonomyDebateLevel", "hominin:taxonomyDebateLevel"),
    ("TaxonomyEvidenceType", "hominin:taxonomyEvidenceType"),
    ("BehaviorDebateLevel", "hominin:behaviorDebateLevel"),
    ("BehaviorEvidenceType", "hominin:behaviorEvidenceType"),
    ("PigmentationDebateLevel", "hominin:pigmentationDebateLevel"),
    ("PigmentationEvidenceType", "hominin:pigmentationEvidenceType"),
)


def morphology_index(text: str) -> dict[str, dict]:
    notes = footnote_dois(text)
    found: dict[str, dict] = {}
    for row in parse_tables(text):
        if "Footnotes" not in row:
            continue
        if not is_catalogue(row):
            continue
        cid = catalogue_id(row)
        dois: set[str] = set()
        for token in re.split(r"[,;]", row.get("Footnotes", "")):
            key = token.strip()
            if not key:
                continue
            if key not in notes:
                dois.add(f"MISSING_FOOTNOTE:{key}")
                continue
            dois |= notes[key]
        tokens = {
            json_key: row.get(md_col, "").strip().strip("`")
            for md_col, json_key in SPECIES_TOKEN_COLS
        }
        found[cid] = {"dois": dois, "tokens": tokens}
    return found


COORDS_RE = re.compile(r"\[(-?\d+(?:\.\d+)?), (-?\d+(?:\.\d+)?)\]")
MOVEMENT_COLS = ("Departure", "Arrival", "Date", "Articles")


def movement_index(text: str) -> dict[str, list[dict[str, str]]]:
    """Rows of the movements table, by species, in the order of the document."""
    found: dict[str, list[dict[str, str]]] = {}
    for row in parse_tables(text):
        if all(col in row for col in MOVEMENT_COLS) and is_catalogue(row):
            found.setdefault(catalogue_id(row), []).append(row)
    return found


def check_movements(
    item: dict, rows: list[dict[str, str]], notes: dict[str, set[str]]
) -> list[str]:
    sid = item["@id"]
    moves = item.get("hominin:migrations") or []
    if len(moves) != len(rows):
        return [f"species {sid}: {len(moves)} movement(s) in JSON, {len(rows)} in Markdown"]
    problems: list[str] = []
    for number, (move, row) in enumerate(zip(moves, rows), 1):
        where = f"species {sid}: movement {number}"
        for key, col in (("from", "Departure"), ("to", "Arrival")):
            match = COORDS_RE.search(row[col])
            if not match or [float(n) for n in match.groups()] != [float(n) for n in move[key]]:
                problems.append(f"{where}: {key} {move[key]} != Markdown {row[col]!r}")
        years = (-(move.get("hominin:dateFrom") or 0), -(move.get("hominin:dateTo") or 0))
        ranges = date_ranges(row["Date"])
        if len(ranges) != 1:
            problems.append(f"{where}: no single readable date in Markdown {row['Date']!r}")
        elif "–" in row["Date"]:
            if tuple(round(y) for y in ranges[0]) != years:
                problems.append(f"{where}: date {years} != Markdown {row['Date']!r}")
        elif years[0] != years[1] or not ranges[0][1] <= years[0] <= ranges[0][0]:
            problems.append(f"{where}: date {years} != Markdown {row['Date']!r}")
        for key, col, valid in (
            ("hominin:debateLevel", "DebateLevel", DEBATE_VALUES),
            ("hominin:evidenceType", "EvidenceType", EVIDENCE_VALUES),
        ):
            value = move.get(key)
            if value not in valid or value == "UNASSESSED" or value != row.get(col):
                problems.append(f"{where}: {key} JSON {value!r} != Markdown {row.get(col)!r}")
        cited = dois_in(" ".join(move.get("hominin:sources") or []))
        expected: set[str] = set()
        for note in re.findall(r"\[\^([^\]]+)\]", row["Articles"]):
            expected |= notes.get(note, {f"MISSING_FOOTNOTE:{note}"})
        if not cited:
            problems.append(f"{where}: no article with a DOI")
        if cited != expected:
            problems.append(f"{where}: DOIs {sorted(cited)} != Markdown {sorted(expected)}")
    return problems


def json_event_dois(item: dict) -> set[str]:
    return dois_in(item.get("hominin:dateReference") or "")


def json_species_dois(item: dict) -> set[str]:
    dois: set[str] = set()
    for ref in item.get("hominin:references") or []:
        if isinstance(ref, dict):
            dois |= dois_in(json.dumps(ref, ensure_ascii=False))
        else:
            dois |= dois_in(str(ref))
    for move in (item.get("hominin:migrations") or []) + [item.get("hominin:meeting") or {}]:
        dois |= dois_in(" ".join(move.get("hominin:sources") or []))
    return dois


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--quiet", action="store_true", help="only print problems")
    args = parser.parse_args()

    species = json.loads(SPECIES_JSON.read_text(encoding="utf-8"))["itemListElement"]
    events = json.loads(EVENTS_JSON.read_text(encoding="utf-8"))["itemListElement"]
    chrono = chronology_index(CHRONOLOGY_MD.read_text(encoding="utf-8"))
    morphology_text = MORPHOLOGY_MD.read_text(encoding="utf-8")
    morpho = morphology_index(morphology_text)
    summary = summary_index(morphology_text)
    movements = movement_index(morphology_text)
    notes = footnote_dois(morphology_text)

    problems: list[str] = []

    event_ids = [item["@id"] for item in events]
    species_ids = [item["@id"] for item in species]

    for eid in event_ids:
        if eid not in chrono:
            problems.append(f"event {eid}: no chronology Markdown row with this id")
    for cid in sorted(chrono):
        if cid not in event_ids:
            problems.append(f"chronology id {cid}: no events.json entry")

    for sid in species_ids:
        if sid not in morpho:
            problems.append(f"species {sid}: no morphology catalogue-map row")
    for cid in sorted(morpho):
        if cid not in species_ids:
            problems.append(f"morphology id {cid}: no species.json entry")

    for item in events:
        eid = item["@id"]
        row = chrono.get(eid)
        if not row:
            continue
        dl = item.get("hominin:debateLevel")
        et = item.get("hominin:evidenceType")
        if dl not in DEBATE_VALUES:
            problems.append(f"event {eid}: invalid debateLevel {dl!r}")
        if et not in EVIDENCE_VALUES:
            problems.append(f"event {eid}: invalid evidenceType {et!r}")
        if dl != row["debate"]:
            problems.append(
                f"event {eid}: debateLevel JSON {dl!r} != Markdown {row['debate']!r}"
            )
        if et != row["evidence"]:
            problems.append(
                f"event {eid}: evidenceType JSON {et!r} != Markdown {row['evidence']!r}"
            )
        problems.extend(check_event_date(item, row["date"]))
        extra = json_event_dois(item) - row["dois"]
        if extra:
            problems.append(f"event {eid}: JSON DOI not in Markdown row: {sorted(extra)}")
        if dl == "UNASSESSED" and et != "UNASSESSED":
            problems.append(f"event {eid}: UNASSESSED debateLevel with assessed evidenceType")
        if et == "UNASSESSED" and dl != "UNASSESSED":
            problems.append(f"event {eid}: UNASSESSED evidenceType with assessed debateLevel")

    for sid in sorted(set(movements) - set(species_ids)):
        problems.append(f"movement id {sid}: no species.json entry")

    for item in species:
        sid = item["@id"]
        problems.extend(check_movements(item, movements.get(sid, []), notes))
        if sid in summary:
            problems.extend(check_period(item, summary[sid]["Period"]))
            problems.extend(check_measurements(item, summary[sid]))
        else:
            problems.append(f"species {sid}: no row in the consolidated summary table")
        row = morpho.get(sid)
        if row is None:
            continue
        allowed = row["dois"]
        missing_notes = sorted(x for x in allowed if x.startswith("MISSING_FOOTNOTE:"))
        if missing_notes:
            problems.append(f"species {sid}: {', '.join(missing_notes)}")
        allowed_dois = {d for d in allowed if not d.startswith("MISSING_FOOTNOTE:")}
        extra = json_species_dois(item) - allowed_dois
        if extra:
            problems.append(
                f"species {sid}: JSON DOI not in mapped footnotes: {sorted(extra)}"
            )
        if not dois_in(json.dumps(item.get("hominin:references") or [], ensure_ascii=False)):
            problems.append(f"species {sid}: hominin:references has no DOI")
        for key in (
            "hominin:taxonomyDebateLevel",
            "hominin:behaviorDebateLevel",
            "hominin:pigmentationDebateLevel",
        ):
            if item.get(key) == "UNASSESSED":
                problems.append(f"species {sid}: UNASSESSED is forbidden on species ({key})")
        for md_col, json_key in SPECIES_TOKEN_COLS:
            md_val = row["tokens"].get(json_key, "")
            js_val = item.get(json_key)
            if not md_val:
                problems.append(f"species {sid}: Markdown missing {md_col}")
                continue
            valid = DEBATE_VALUES if json_key.endswith("DebateLevel") else EVIDENCE_VALUES
            if md_val not in valid:
                problems.append(f"species {sid}: invalid Markdown {md_col} {md_val!r}")
            if js_val not in valid:
                problems.append(f"species {sid}: invalid JSON {json_key} {js_val!r}")
            if md_val and js_val != md_val:
                problems.append(
                    f"species {sid}: {json_key} JSON {js_val!r} != Markdown {md_val!r}"
                )

    if not args.quiet:
        print(
            f"{len(event_ids)} events, {len(species_ids)} species; "
            f"{len(chrono)} chronology ids, {len(morpho)} morphology ids\n"
        )
    if problems:
        for line in problems:
            print(f"MISMATCH  {line}")
        print(f"\n{len(problems)} correspondence problem(s).")
        return 1
    if not args.quiet:
        print("OK  Markdown and JSON catalogue identifiers, DOIs, tokens, dates, measurements and movements agree.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
