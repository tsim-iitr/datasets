# TSim Lab Data Catalogue

This repository holds the dataset catalogue of TSim Lab, IIT Roorkee: **https://tsim-iitr.github.io/datasets**

The catalogue lists the transport datasets the lab holds and what each one covers. It stores no data. To get a dataset, a visitor emails a request from the dataset's page; the lab reviews it and, if approved, replies with a time-limited download link.

- Lab website: https://tsim-iitr.github.io
- Contact: contact@tsim.iitr.ac.in

## How the site is built

A static site with no build step, no backend and no login. Pushing to `main` publishes it through GitHub Pages within a few minutes.

| File | Purpose |
| --- | --- |
| `data/datasets.js` | **All data and settings:** site name, contact details, access conditions, the dataset list and the resources list. |
| `index.html` | Home: search, who the catalogue is for, how access works, categories, recently updated datasets. |
| `data.html` | Catalogue with search and filters. Accepts `?q=`, `?category=`, `?format=`, `?access=`. |
| `dataset.html` | One dataset (`dataset.html?id=<id>`), with the request-by-email button. |
| `access.html` | How to request access, access conditions, and how to contribute a dataset. |
| `resources.html` | Links to the lab website, publications and code. |
| `about.html` | About the lab and the catalogue. |
| `help.html` | Frequently asked questions and contact details. |
| `terms.html`, `privacy.html` | Terms of use and privacy statement. |
| `assets/app.js`, `assets/style.css` | Page logic and styling. The header, footer and navigation are generated in `app.js`. |

## Add or change a dataset

Open `data/datasets.js`, copy one `{ ... }` block inside `DATASETS`, and edit the values.

- `id` must be unique, lowercase, with no spaces. It appears in the page address and in the subject of request emails.
- `access` must be exactly `"Open"` or `"On request"`.
- The Category, Format and Access filters and the home page category tiles are built from the values you use, so keep spelling consistent (`"CSV"` and `"csv"` would appear as two options).
- `updated` should be `YYYY-MM-DD`; the home page shows the three most recent.
- `size` should give the download size, since download links expire.
- Leave unknown fields as `""`; empty fields are hidden.

Items on the Resources page are edited the same way, in `RESOURCES` in the same file.

## Edit page text

Fixed text lives in the HTML pages. Text still to be written is wrapped like this:

```html
<span class="todo">[What to write here.]</span>
```

Replace the whole span with real text. To list everything still unfinished:

```bash
grep -n "TODO\|class=\"todo\"\|Example:\|Placeholder" -r . --include=*.html --include=*.js
```

## Status

The site is live but still being set up, and shows a yellow banner saying so. Remaining:

1. Replace the example datasets with real ones.
2. Replace `accessConditions` and `responseTime` in `data/datasets.js`.
3. Fill the placeholders in `about.html`, `help.html` and `privacy.html`.
4. Have the terms of use and privacy statement approved by the lab. They are generic drafts, not legal text.
5. Set `showSampleNotice: false` in `data/datasets.js` to remove the banner.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` directly in a browser also works.

## Known limits

- Requests use a `mailto:` link, which needs a mail program on the visitor's device. Every request block also shows the address and the text to copy.
- The site keeps no record of requests; the mailbox is the record.
- The dataset list needs JavaScript to display.

## Single-file build

`tools/build_artifact.py` packs the whole site into one HTML file, for previewing it as a single page. It is not needed for the website.

```bash
python3 tools/build_artifact.py /path/to/output.html
```
