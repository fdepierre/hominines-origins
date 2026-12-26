#!/usr/bin/env python3
"""Resolve every DOI cited in data/, docs/ and app/data/ against Crossref.

Two classes of problem are reported:

* UNRESOLVED - the DOI does not exist on Crossref, so a reader cannot reach the
  source at all.
* MISMATCH   - the DOI resolves, but the first-author surname recorded by
  Crossref does not appear on the citing line. That usually means the DOI points
  at a different paper than the one being cited, which is harder to spot than a
  dead identifier and just as damaging.

An identifier written inside an inline code span (`10.xxxx/yyyy`) is treated as
quoted rather than cited, and is skipped. The validation notes in `data/` rely on
this to discuss identifiers that were found to be wrong; a real citation is
always written as bare text or as a Markdown link.

Requests are paced and retried, because Crossref answers HTTP 429 to bursts.
Verified records are kept in a local cache for CACHE_DAYS, so a later run only
asks for what is new or out of date.

Never edits the documents it reads. Exit status, for CI:
  0  every cited DOI was checked and matches
  1  at least one DOI is UNRESOLVED or MISMATCH
  2  no defect found, but at least one DOI could not be checked
"""
from __future__ import annotations

import argparse
import collections
import glob
import json
import os
import re
import sys
import time
import unicodedata
import urllib.error
import urllib.parse
import urllib.request

DOI_RE = re.compile(r"10\.\d{4,9}/[^\s)\]|,;\"'<>`]+")
CODE_SPAN_RE = re.compile(r"`[^`\n]*`")
TRAILING = ".,;:)\"'`"
HEADERS = {"User-Agent": "hominines-origins-doi-check/1.0 (mailto:contact@lookingforanswers.eu)"}
CACHE_FILE = ".cache/crossref.json"
CACHE_DAYS = 30
REQUEST_INTERVAL = 0.35  # seconds; stays under Crossref's public rate limit
RETRY_WAITS = (2, 5, 15)  # seconds before each new attempt
MAX_RETRY_AFTER = 60
OUTAGE_LIMIT = 3  # consecutive unreachable DOIs before giving up on the rest
SEARCH_PATTERNS = ("data/*.md", "docs/*.md", "app/data/*.json")


def fold(text: str) -> str:
    """Lowercase and strip diacritics so 'Suarez' matches 'Suárez'."""
    decomposed = unicodedata.normalize("NFKD", text)
    return "".join(ch for ch in decomposed if not unicodedata.combining(ch)).lower()


def collect() -> dict[str, list[tuple[str, int, str]]]:
    found: dict[str, list[tuple[str, int, str]]] = collections.defaultdict(list)
    for pattern in SEARCH_PATTERNS:
        for path in glob.glob(pattern):
            with open(path, encoding="utf-8") as handle:
                for lineno, line in enumerate(handle, 1):
                    cited = CODE_SPAN_RE.sub(" ", line)
                    for raw in DOI_RE.findall(cited):
                        found[raw.rstrip(TRAILING)].append((path, lineno, line.strip()))
    return found


def load_cache() -> dict[str, dict]:
    """Return the cached Crossref records that are still recent enough to trust."""
    try:
        with open(CACHE_FILE, encoding="utf-8") as handle:
            records = json.load(handle)
        oldest = time.time() - CACHE_DAYS * 86400
        return {doi: rec for doi, rec in records.items() if rec["checked"] > oldest}
    except (OSError, ValueError, KeyError, TypeError, AttributeError):
        return {}


def save_cache(cache: dict[str, dict]) -> None:
    os.makedirs(os.path.dirname(CACHE_FILE), exist_ok=True)
    with open(CACHE_FILE, "w", encoding="utf-8") as handle:
        json.dump(cache, handle, ensure_ascii=False, indent=1, sort_keys=True)


def fetch(url: str) -> dict:
    """GET a Crossref record, retrying on HTTP 429, server errors and timeouts."""
    for attempt in range(len(RETRY_WAITS) + 1):
        time.sleep(REQUEST_INTERVAL)
        wait = RETRY_WAITS[attempt] if attempt < len(RETRY_WAITS) else None
        try:
            request = urllib.request.Request(url, headers=HEADERS)
            with urllib.request.urlopen(request, timeout=15) as response:
                return json.load(response)["message"]
        except urllib.error.HTTPError as exc:
            if wait is None or (exc.code != 429 and exc.code < 500):
                raise
            retry_after = exc.headers.get("Retry-After") or ""
            if retry_after.isdigit():
                wait = max(wait, min(int(retry_after), MAX_RETRY_AFTER))
        except (OSError, ValueError):
            if wait is None:
                raise
        time.sleep(wait)
    raise AssertionError("unreachable: the last attempt returns or raises")


def crossref(doi: str) -> tuple[str, str, str, str]:
    """Return (status, title, first-author surname, year).

    Status is "ok" when Crossref answered, "missing" when it answered that the
    identifier does not exist, and "unreachable" when every attempt failed.
    "unreachable" is not a defect in the repository, but it is not a
    verification either: the run ends with exit status 2.
    """
    url = "https://api.crossref.org/works/" + urllib.parse.quote(doi, safe="/.")
    try:
        message = fetch(url)
    except urllib.error.HTTPError as exc:
        if exc.code in (404, 410):
            return "missing", f"HTTP {exc.code}", "", ""
        return "unreachable", f"HTTP {exc.code}", "", ""
    except Exception as exc:
        return "unreachable", type(exc).__name__, "", ""

    title = " ".join((message.get("title") or ["(untitled)"])[0].split())
    title = re.sub(r"<[^>]+>", "", title)
    authors = message.get("author") or []
    surname = authors[0].get("family", "") if authors else ""
    issued = message.get("issued", {}).get("date-parts") or [[]]
    year = str(issued[0][0]) if issued[0] else ""
    return "ok", title, surname, year


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--quiet", action="store_true", help="only print problems")
    args = parser.parse_args()

    found = collect()
    unresolved, mismatched, unreachable = [], [], []

    print(f"{len(found)} unique DOIs cited across {', '.join(SEARCH_PATTERNS)}\n")
    cache = load_cache()
    from_cache = failures_in_a_row = 0
    for doi in sorted(found):
        locations = found[doi]
        if doi in cache:
            record = cache[doi]
            status, title, surname, year = "ok", record["title"], record["surname"], record["year"]
            from_cache += 1
        elif failures_in_a_row >= OUTAGE_LIMIT:
            status, title, surname, year = "unreachable", "skipped, Crossref is not answering", "", ""
        else:
            status, title, surname, year = crossref(doi)
            failures_in_a_row = failures_in_a_row + 1 if status == "unreachable" else 0
            if status == "ok":
                cache[doi] = {"title": title, "surname": surname, "year": year, "checked": time.time()}
        if status == "missing":
            unresolved.append((doi, title, locations))
            print(f"UNRESOLVED  {doi}  ({title})")
            continue
        if status == "unreachable":
            unreachable.append((doi, title))
            print(f"UNREACHABLE {doi}  ({title}) - not verified")
            continue

        context = fold(" ".join(line for _, _, line in locations))
        author_ok = not surname or fold(surname) in context
        if author_ok:
            if not args.quiet:
                print(f"OK          {doi}  {surname} {year} - {title[:70]}")
        else:
            mismatched.append((doi, f"{surname} {year} - {title}", locations))
            print(f"MISMATCH    {doi}  Crossref says: {surname} {year} - {title[:70]}")

    save_cache({doi: record for doi, record in cache.items() if doi in found})

    print()
    if unreachable:
        print(f"=== {len(unreachable)} of {len(found)} DOI(s) could not be checked; run this again later ===\n")

    if unresolved:
        print(f"=== {len(unresolved)} DOI(s) do not resolve ===")
        for doi, detail, locations in unresolved:
            print(f"  {doi}  ({detail})")
            for path, lineno, _ in locations:
                print(f"      {path}:{lineno}")
        print()

    if mismatched:
        print(f"=== {len(mismatched)} DOI(s) whose Crossref record does not match the citing text ===")
        for doi, detail, locations in mismatched:
            print(f"  {doi}")
            print(f"      Crossref: {detail}")
            for path, lineno, _ in locations:
                print(f"      cited at {path}:{lineno}")
        print()

    checked = len(found) - len(unreachable)
    print(f"{checked} of {len(found)} DOIs checked ({from_cache} from the local cache).")
    if unresolved or mismatched:
        return 1
    if unreachable:
        return 2
    print("All cited DOIs resolve and match their citing text.")
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    sys.exit(main())
