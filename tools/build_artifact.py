#!/usr/bin/env python3
"""Pack the website into one HTML file for publishing as a Claude artifact.

Usage:  python3 tools/build_artifact.py OUTPUT.html

The normal website is untouched. This reads the pages, styles, data and scripts
and writes a single file in which every page is a hidden block shown by
tools/artifact-router.js. The logo stays a separate file (assets/iitr-logo.jpg)
and must be published alongside the page at that same path.
"""
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGES = [  # (file, view name used by the router)
    ("index.html", "home"), ("data.html", "datasets"), ("dataset.html", "dataset"),
    ("access.html", "access"), ("resources.html", "resources"), ("about.html", "about"),
    ("help.html", "help"), ("terms.html", "terms"), ("privacy.html", "privacy"),
]
HEADER = '<header class="site-header" id="site-header"></header>'
FOOTER = '<footer class="site-footer" id="site-footer"></footer>'


def body_of(name: str) -> str:
    """Everything between the shared header and the shared footer of one page."""
    html = (ROOT / name).read_text(encoding="utf-8")
    start = html.index(HEADER) + len(HEADER)
    end = html.index(FOOTER)
    return html[start:end].strip()


def script(path: str) -> str:
    code = (ROOT / path).read_text(encoding="utf-8")
    if "</script" in code.lower():
        sys.exit(f"{path} contains '</script', which cannot be inlined safely")
    return f"<script>\n{code}\n</script>"


def main() -> None:
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    views = "\n".join(f'<div data-view="{view}" hidden>\n{body_of(name)}\n</div>' for name, view in PAGES)
    css = (ROOT / "assets/style.css").read_text(encoding="utf-8")
    out = "\n".join([
        "<!DOCTYPE html>",
        '<html lang="en">',
        "<head>",
        '<meta charset="utf-8">',
        '<meta name="viewport" content="width=device-width, initial-scale=1">',
        "<title>TSim Lab Data Catalogue</title>",
        '<meta name="claude:search" content="Catalogue of transport datasets held by TSim Lab, IIT Roorkee. '
        "Browse, search and filter the dataset list, open a dataset to see what it covers, and copy a ready-made "
        'email to request access. A multi-section site with cards, filters and a light or dark theme.">',
        f"<style>\n{css}\n[hidden] {{ display: none !important; }}\n</style>",
        "</head>",
        "<body>",
        HEADER, views, FOOTER,
        "<script>window.TEG_SPA = true;</script>",
        script("data/datasets.js"), script("assets/app.js"), script("tools/artifact-router.js"),
        "</body>",
        "</html>",
    ])
    pathlib.Path(sys.argv[1]).write_text(out + "\n", encoding="utf-8")
    print(f"wrote {sys.argv[1]} ({len(out) // 1024} KB)")


if __name__ == "__main__":
    main()
