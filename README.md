# TSim Lab data catalogue

Source of https://tsim-iitr.github.io/datasets

A static website listing the lab's datasets. Visitors browse the list and request access by email. There is no backend, no login, and no data stored on the site.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home: search, counts, audiences, how access works, categories, recent datasets. |
| `data.html` | Catalogue with search and filters. Accepts `?q=`, `?category=`, `?format=`, `?access=`. |
| `dataset.html` | One dataset (`dataset.html?id=<id>`), with the request-by-email button. |
| `access.html` | How to request access, access conditions, and how to contribute a dataset. |
| `resources.html` | Guides, publications and tools. |
| `about.html` | About the lab. |
| `help.html` | Frequently asked questions and contact details. |
| `terms.html`, `privacy.html` | Terms of use and privacy statement (drafts). |

`assets/app.js` and `assets/style.css` hold the page logic and styling. The header, footer and navigation are generated in `app.js`, so a new page or a renamed link is changed there once.

## Where to edit

**`data/datasets.js`** holds everything that is data:

- `SITE`: name, organisation, logo (`assets/iitr-logo.jpg`), contact email, address, response time, access conditions.
- `DATASETS`: one `{ ... }` block per dataset.
- `RESOURCES`: one block per item on the Resources page.

**The HTML pages** hold the fixed text. Placeholder text is wrapped like this:

```html
<span class="todo">[What to write here.]</span>
```

Replace the whole span with real text. To list every remaining placeholder:

```bash
grep -n "TODO\|class=\"todo\"\|Example:\|Placeholder" -r . --include=*.html --include=*.js
```

## Add or change a dataset

Copy one block inside `DATASETS` and edit the values.

- `id` must be unique, lowercase, with no spaces.
- `access` must be exactly `"Open"` or `"On request"`.
- The Category, Format and Access filters, the home page counts and the category tiles are built from the values you use, so keep spelling consistent (`"CSV"` and `"csv"` would appear as two options).
- `updated` should be `YYYY-MM-DD`; the home page shows the three most recent.
- Leave unknown fields as `""`; empty fields are hidden.

## Before going live

1. Confirm `contactEmail` (currently `contact@tsim.iitr.ac.in`) reaches a monitored mailbox. The address is visible to anyone, so expect some spam.
2. Replace the example datasets and resources.
3. Replace `accessConditions` and `responseTime`; confirm `name`, `shortName`, `organisation`, `contactAddress`.
4. Fill the placeholders in `about.html`, `help.html`, `terms.html`, `privacy.html`.
5. Have the terms of use and privacy statement approved by the lab. They are generic drafts, not legal text.
6. Set `showSampleNotice: false` to remove the yellow banner.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` directly in a browser also works.

## Deploy

Copy the whole folder (the `.claude` folder is not needed) to any web server, or push it to a GitHub repository and enable GitHub Pages. No build step.

## Limits of this design

- Requests use a `mailto:` link, which needs a mail program on the visitor's device. Every request block also shows the address and the text to copy.
- There is no record of requests on the site; the mailbox is the record.
- The dataset list needs JavaScript to display.

## Artifact version

The site is also published as a single-page Claude artifact for previewing and sharing with the lab. It is built from the same files:

```bash
python3 tools/build_artifact.py /path/to/output.html
```

The output must be republished after any edit for the artifact to change. `tools/` is needed only for this build, not for the website.
