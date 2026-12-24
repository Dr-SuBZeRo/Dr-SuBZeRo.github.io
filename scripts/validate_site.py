#!/usr/bin/env python3
"""Validate local links/assets and XML/SVG documents in this static site."""
from __future__ import annotations

from html.parser import HTMLParser
from pathlib import Path
import sys
import xml.etree.ElementTree as ET
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
SKIP_SCHEMES = {"http", "https", "mailto", "tel", "data"}
ERRORS: list[str] = []


class LinkParser(HTMLParser):
    def __init__(self, file: Path) -> None:
        super().__init__(convert_charrefs=True)
        self.file = file

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = dict(attrs)
        for attr in ("href", "src", "poster"):
            value = values.get(attr)
            if value:
                check_link(self.file, value)
        srcset = values.get("srcset")
        if srcset:
            for part in srcset.split(","):
                url = part.strip().split(" ")[0]
                if url:
                    check_link(self.file, url)


def check_link(source: Path, raw: str) -> None:
    raw = raw.strip()
    if raw.lower().startswith("javascript:"):
        ERRORS.append(f"{source.relative_to(ROOT)}: dangerous javascript: URL")
        return
    if not raw:
        return
    if raw.startswith("#"):
        frag = raw[1:]
        if frag and f'id="{frag}"' not in source.read_text(encoding="utf-8", errors="ignore"):
            ERRORS.append(f"{source.relative_to(ROOT)}: missing fragment target: {raw}")
        return
    parsed = urlsplit(raw)
    if parsed.scheme.lower() in SKIP_SCHEMES or parsed.netloc:
        return
    path = unquote(parsed.path)
    if not path:
        return
    target = (ROOT / path.lstrip("/")) if path.startswith("/") else (source.parent / path)
    try:
        target = target.resolve()
        target.relative_to(ROOT.resolve())
    except (OSError, ValueError):
        ERRORS.append(f"{source.relative_to(ROOT)}: path escapes repository: {raw}")
        return
    if target.is_dir():
        target = target / "index.html"
    if not target.exists():
        ERRORS.append(f"{source.relative_to(ROOT)}: missing local target: {raw}")


def main() -> int:
    html_files = sorted(ROOT.rglob("*.html"))
    xml_files = sorted(ROOT.rglob("*.xml")) + sorted(ROOT.rglob("*.svg"))

    for file in html_files:
        parser = LinkParser(file)
        try:
            parser.feed(file.read_text(encoding="utf-8"))
            parser.close()
        except (OSError, UnicodeError) as exc:
            ERRORS.append(f"{file.relative_to(ROOT)}: cannot read HTML: {exc}")

    for file in xml_files:
        try:
            ET.parse(file)
        except (ET.ParseError, OSError, UnicodeError) as exc:
            ERRORS.append(f"{file.relative_to(ROOT)}: invalid XML: {exc}")

    if ERRORS:
        print("Static-site validation failed:")
        for error in ERRORS:
            print(f" - {error}")
        return 1

    print(f"Validated {len(html_files)} HTML files and {len(xml_files)} XML/SVG files.")
    print("All local href/src/poster targets exist.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
