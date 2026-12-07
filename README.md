# Zhenyuan Zhang — Academic Portal

A fast, single-page academic website built with **Hugo Extended**. It is designed
for graduate applications and research visibility: a concise biography, a
continuously updated news feed, selected publications, an engineering portfolio,
a full CV timeline, and a CV PDF that stays in sync automatically.

- **No Node, Go, or Hugo Modules required** — one `hugo` binary builds the whole site.
- **Light / dark theme**, responsive from 360 px to wide desktop.
- **CV single-source-of-truth**: replace `static/uploads/CV.pdf`, push, done.

![Homepage preview](docs/preview.png)

<p align="center">
  <img src="docs/preview-dark.png" alt="Dark theme" width="49%">
  <img src="docs/preview-mobile.png" alt="Mobile layout" width="24%">
</p>

---

## 1. Local preview

### Install Hugo Extended (≥ 0.158; tested with 0.171.0)

| Platform | Command |
| --- | --- |
| macOS | `brew install hugo` |
| Windows | `winget install Hugo.Hugo.Extended` |
| Ubuntu/Debian | `sudo snap install hugo` |
| Any | Download the **extended** binary from <https://github.com/gohugoio/hugo/releases> |

Check:

```bash
hugo version     # must say "extended"
```

### Windows 11

See the step-by-step Chinese guide: [`docs/WINDOWS-SETUP.md`](docs/WINDOWS-SETUP.md).
It covers Hugo/Git installation, local preview, creating the GitHub repo, pushing,
turning on Pages, and replacing the CV.

### Run

```bash
git clone <your-repo-url>
cd <repo>
hugo server -D            # http://localhost:1313
```

Production build:

```bash
hugo --minify
# output in ./public
```

---

## 2. Project structure

```
.
├── config/_default/
│   ├── config.yaml        # baseURL, language, markup
│   ├── params.yaml        # site description, CV path, appearance
│   └── menus.yaml         # navbar + highlighted CV button
├── content/
│   ├── _index.md
│   ├── authors/admin/_index.md      # ← your profile, bio, links
│   ├── publications/<slug>/index.md # ← one folder per paper
│   ├── projects/<slug>/index.md     # ← one folder per project
│   ├── education/_index.md          # education detail page
│   ├── blog/_index.md               # blog index (Coming soon)
│   ├── visitors/_index.md           # public Umami visitor log
│   └── cv/_index.md                 # CV page
├── data/
│   ├── cv.yaml            # education, experience, honors, service, skills
│   ├── news.yaml          # news feed (newest first)
│   ├── talks.yaml         # talks, posters and live demos
│   └── patents.yaml       # patent applications in the publication archive
├── layouts/               # Hugo templates (no theme dependency)
├── assets/css/main.css    # design tokens + all styles
├── assets/js/main.js      # theme toggle, menu, filters, BibTeX copy
├── static/
│   ├── uploads/CV.pdf     # ← single source of truth for the CV
│   ├── uploads/avatar.jpg # ← real photo, revealed on hover
│   ├── uploads/avatar-first-layer.jpg # ← image shown until hover
│   ├── papers/            # author PDFs and poster PDFs
│   ├── videos/            # self-hosted paper demo videos (MP4)
│   ├── citations/         # combined BibTeX (.bib) for LaTeX
│   ├── images/talks/      # talk / poster / volunteer photos
│   ├── images/            # publication & project figures, OG card
│   ├── fonts/             # self-hosted Inter / Newsreader / JetBrains Mono
│   ├── js/cv-viewer.js    # PDF.js CV preview
│   ├── pdfjs/             # self-hosted PDF.js runtime (CV page only)
│   └── katex/             # self-hosted KaTeX (project pages only)
└── .github/workflows/deploy.yaml
```

---

## 3. Everyday maintenance

### 3.1 Replace the avatar

1. Put your photo at `static/uploads/avatar.jpg` (square, ≥ 600 × 600 px).
2. The site starts with `static/uploads/avatar-first-layer.jpg` and cross-fades
   to the real photo when the avatar is hovered (or keyboard-focused). Replace
   that file to change the “first layer”, or remove `avatar_first:` from
   `content/authors/admin/_index.md` to show the photo immediately.
3. If you use a different extension, also update `avatar:` / `avatar_first:` in
   `content/authors/admin/_index.md`.
4. Adjust the focal point by cropping the image before uploading — the site uses
   a circular crop.

### 3.2 Edit the hero / biography / links

Open `content/authors/admin/_index.md`:

- `name`, `name_zh`, `role`, `affiliation`, `lab`, `advisor`
- `bio` — Markdown, two short paragraphs work best
- `interests` — the chips under the bio
- `status` — the “Open to Ph.D. opportunities” card
- `links` — Email / GitHub / ResearchGate / ORCID. Add Google Scholar or
  LinkedIn only once a real profile URL exists; leaving an entry out hides the
  icon completely.

### 3.3 Add a publication

```bash
mkdir content/publications/my-paper-2027
```

Create `content/publications/my-paper-2027/index.md`:

```yaml
---
title: "My Paper Title"
date: 2027-05-01          # used for ordering
year: 2027
authors:
  - "A. Coauthor"
  - "Z. Zhang"           # your name is auto-bolded when it contains "Z. Zhang"
venue: "IEEE International Conference on Robotics and Automation (ICRA)"
venue_short: "IEEE ICRA 2027"
venue_type: "Conference"
pages: "pp. 1–8"
location: "IEEE"
featured: true            # true → shows in “Selected publications” on the home page
image: "images/publications/my-paper.svg"
image_alt: "One-line description of the figure"
abstract: >-
  Two or three sentences describing the contribution.
links:
  - name: "Paper"
    url: "/papers/my-paper-2027.pdf"      # local PDF in static/papers/
  - name: "DOI"
    url: "https://doi.org/..."
  - name: "Code"
    url: "https://github.com/..."
bibtex: |
  @inproceedings{zhang2027mypaper,
    title  = {My Paper Title},
    author = {Coauthor, A. and Zhang, Z.},
    booktitle = {IEEE ICRA},
    year   = {2027}
  }
---
```

Notes

- Images live in `static/images/publications/`. `image:` is the cover used on
  the paper page and the home card.
- For an animated home card, set `image_home:` (GIF fallback) and
  `image_home_webp:` (animated WebP, preferred by modern browsers). The home
  card uses `image_home`; the detail page always uses `image`.
- `video:` / `video_label:` add an optional video button (e.g. a Bilibili URL).
- `bilibili:` accepts the BV id only (e.g. `BV1WvCwzuEQR`) and embeds the
  Bilibili player on the paper page.
- `video_file:` (e.g. `/videos/paper-demo.mp4`) takes precedence over the
  Bilibili embed and renders a self-hosted HTML5 player. `video_poster:` is
  optional; the paper cover is used as the poster by default.
- `equal_contribution: true` adds the `* equal contribution` note.
- `award: "Best Paper Award"` adds an amber badge.
- `featured: false` keeps it in the full list at `/publications/` but off the home page.
- The **BibTeX**, **Paper**, **DOI** and **Scholar** buttons are generated automatically.
- PDFs live in `static/papers/`; use an absolute site path such as
  `/papers/my-paper-2027.pdf` in `links`.
- Only upload PDFs you have the right to redistribute. If the publisher does not
  allow it, use the DOI link instead of a local PDF.

### 3.3b The LaTeX / BibTeX file

There are two layers of citation data:

1. **Per-paper `bibtex:`** in each `content/publications/<slug>/index.md` — this
   is what the **BibTeX** button on the site copies.
2. **One combined file** for LaTeX users:
   `static/citations/zhenyuan-zhang.bib`. It is linked from
   `/publications/` as **Download BibTeX (.bib)** and from every paper page.

When you add a paper, update both. You can then cite everything in LaTeX with:

```latex
\bibliographystyle{IEEEtran}
\bibliography{zhenyuan-zhang}
```

### 3.4 Add a project

```bash
mkdir content/projects/my-project
```

`content/projects/my-project/index.md`:

```yaml
---
title: "My Project"
subtitle: "One-line subtitle"
date: 2027-01-10
weight: 60                       # order on the page: lower first
summary: "Short card summary (2–3 lines)."
tags: ["Hardware", "Embedded"]   # filters: Hardware / Simulation / Embedded / Software
status: "Ongoing"
role: "Your role"
cover: "images/projects/my-project.svg"
cover_alt: "Figure description"
links:
  - name: "Paper"
    url: "/publications/my-paper-2027/"
featured: true
---

## Overview

Write freely in Markdown. Headings, lists, tables, images, code and math
(`$...$` / `$$...$$`, rendered with self-hosted KaTeX) all work.
```

Project detail pages are generated automatically at `/projects/my-project/`.

For a bilingual project, set `bilingual: true` and `subtitle_zh`, then wrap
each version in `{{% lang-zh %}}…{{% /lang-zh %}}` / `{{% lang-en %}}…{{% /lang-en %}}`.
The DirectXa page also uses `project-figure` and `project-figrow` shortcodes for
single images and multi-image rows. Its cover is the first image from the
source Word document.
Images for the gallery:

```yaml
gallery:
  - image: "images/projects/photo-1.jpg"
    caption: "Prototype with the tactile skin mounted."
```

### 3.4b Add a patent

Edit `data/patents.yaml`:

```yaml
- title: "A Bi-level Optimization Method for …"
  inventors: ["Q. Li", "Z. Zhang"]
  number: "2026xxxxxxxx.x"
  filed: "2026-03-12"
  status: "Preliminary examination passed"
  type: "Chinese invention patent"
```

Patents render below the publication archive at `/publications/`; “Z. Zhang” is
bolded automatically.

### 3.4c Video, PDF and other media

Raw HTML is allowed in project Markdown (`goldmark.renderer.unsafe: true`):

```html
<video controls playsinline poster="/images/projects/demo-poster.jpg">
  <source src="/videos/demo.mp4" type="video/mp4">
</video>
```

For a GIF, just use normal Markdown and keep it under ~5 MB:

```markdown
![Grasp sequence](/images/projects/demo.gif)
```

### 3.4d Add a talk or presentation

Edit `data/talks.yaml`; the entry appears in the right-hand “Talks &
presentations” panel under Honors:

```yaml
- kind: "talk"           # talk → Talks panel; service → Conference service
  date: "2026.08.19"
  title: "Paper or talk title"
  title_en: ""           # optional English translation under a Chinese title
  event: "IEEE WRC SARA 2026"
  location: "Beijing, China"
  type: "Oral"           # Invited talk · Oral · Poster + flash talk · Volunteer
  role: "Presenter"
  summary: ""            # optional longer description
  note: ""               # optional one-line note
  url: "/publications/..."   # optional paper / slides / recording
  link_label: "Paper"    # label for the link above
  poster: "/papers/posters/my-poster.pdf"      # optional
  poster_label: "Poster PDF"
  programme: "/papers/posters/my-programme.pdf" # optional
  programme_label: "Forum programme"
  image_alt: "Description of the cover photo"
  images:                 # first image = cover; the rest open in a gallery
    - "images/talks/my-talk/01.jpg"
    - "images/talks/my-talk/02.jpg"
```

For a poster, use `type: "Poster + flash talk"` and describe who gave the
oral part in `role`. For volunteer work, use `kind: "service"`; it is rendered
in a separate **Conference service** block.

Talk photos go in `static/images/talks/`. The first image in `images:` is the
cover; if there is more than one, a native **“N photos”** disclosure opens a
thumbnail grid (no JavaScript). Poster PDFs go in `static/papers/posters/`.
Images are optimised to max 1200 px / JPEG quality 80 for fast loading.

### 3.5 Update the news feed

Edit `data/news.yaml` (newest first):

```yaml
- date: "2027-05-02"
  tag: "Paper"        # Paper · Patent · Award · Talk · Milestone
  text: "Our paper **...** was accepted to **ICRA 2027**."
  link: ""            # optional URL
```

The home page shows the latest six in a scrollable panel; the rest expand with
one click.

### 3.6 Update the CV (the important one)

**Only one file matters:**

```bash
cp ~/Downloads/my-new-cv.pdf static/uploads/CV.pdf
git add static/uploads/CV.pdf
git commit -m "Update CV"
git push
```

That is the entire workflow. It automatically updates:

1. the file served at `/uploads/CV.pdf`;
2. the download filename (`Zhenyuan_Zhang_CV.pdf`, set in `params.yaml`);
3. the “Last updated: YYYY-MM-DD” text on the `/cv/` page and in the footer.

How the date works

- Locally, `layouts/partials/cv-meta.html` calls Hugo's `os.Stat` on
  `static/uploads/CV.pdf` and formats its modification time.
- In GitHub Actions a fresh checkout resets mtimes to “now”, so the workflow
  computes the PDF's **last commit date** with `git log -1 --format=%cs` and
  writes it to `data/cv_meta.yaml` before building. `cv-meta.html` reads that
  file first, then falls back to `os.Stat`.
- Need a manual override? Set `cv.last_updated: "2027-01-15"` in
  `config/_default/params.yaml`.

The CV button in the navbar opens `/cv/` in a new tab. That page renders the PDF
with a self-hosted PDF.js viewer (works on mobile browsers without a PDF plugin)
and offers a one-click download that renames the file.

### 3.7 Deploy to GitHub Pages

1. Create a repository on GitHub (e.g. `zhenyuan-academic-site`).
2. Push this folder to the `main` branch.
3. In **Settings → Pages → Build and deployment**, choose **GitHub Actions**.
4. In `config/_default/config.yaml`, set `baseURL` to your final URL
   (`https://<username>.github.io/<repo>/`). The workflow overrides it anyway,
   but it keeps local absolute links correct.
5. Every push to `main` now builds and deploys via
   `.github/workflows/deploy.yaml`.

**Custom domain?** Add a file `static/CNAME` containing the domain
(e.g. `zhenyuanzhang.com`) and configure the DNS records at your registrar.

---

## 4. Design notes

- **Typography** — Newsreader (display), Inter (UI/body), JetBrains Mono
  (metadata). All self-hosted, no Google Fonts request.
- **Color** — warm paper white / near-black ink / deep academic blue, with a
  dark theme that keeps the same contrast ratios.
- **Layout** — 1160 px content column, 12-column-feeling asymmetric grids,
  hairline borders, almost no shadows. Cards only where content is genuinely
  card-like.
- **Motion** — one pulse on the availability dot, short hover lifts. Everything
  is disabled under `prefers-reduced-motion`.
- **Heavy assets are page-scoped** — PDF.js (~4 MB with CMaps/fonts) loads only
  on `/cv/`; KaTeX (~1.5 MB) only on project detail pages.
- **Accessibility** — skip link, focus rings, semantic landmarks, `aria-pressed`
  on filters, keyboard-operable disclosures, AA-contrast text.

Design tokens live at the top of `assets/css/main.css`; change `--accent` and the
two theme blocks to re-skin the whole site.

---

## 5. Content provenance

All text in this repository was derived from Zhenyuan Zhang's CV. A few links
are intentionally omitted (Google Scholar, LinkedIn) because no profile URLs
were available; GitHub, ResearchGate and ORCID point to the real profiles. The
`Fall 2027` status line is a default —
edit it in `content/authors/admin/_index.md`.

The resume PDF in `static/uploads/CV.pdf` is the Chinese CV supplied at build
time. Replace it with an English version for international applications if you
have one.


---

## 6. Relationship to Hugo Blox (Academic CV)

The information architecture deliberately follows the **Hugo Blox Academic CV**
template: `config/_default/{config,params,menus}.yaml`, one folder per
publication, one folder per project, a featured/selected split, and a
person profile with education / experience / awards.

The templates themselves are self-contained Hugo templates rather than the
Hugo Blox `kit` module. This was a deliberate trade-off for a portfolio site:

- **Build time** ~0.1 s locally and ~10 s on GitHub Pages, versus minutes for a
  Tailwind v4 + Hugo Modules build.
- **No Go or Node dependency** in CI, no module proxy failures, no lockfile drift.
- Full control over the CV sync, PDF.js viewer, filters and typography.

If you later want the official Blox blocks, the `content/` and `data/` files can
be reused almost unchanged.

---

## 7. Troubleshooting

**All links point to `YOUR-USERNAME.github.io` / CSS is missing after deploy.**
Set `baseURL` in `config/_default/config.yaml` to your real Pages URL. The
workflow also passes `--baseURL` from `actions/configure-pages`.

**Internal links:** always wrap site paths with
`{{ partial "url.html" "/papers/example.pdf" }}` (or a variable) instead of
writing a raw `href="/papers/..."`. A project page is served from
`https://<user>.github.io/<repo>/`, so root-absolute links skip the repository
name and return 404. The helper adds the correct base path and leaves external
URLs untouched.

**The CV date says today after deployment.**
`os.Stat` reads the file's mtime, which a fresh clone resets. The workflow writes
`data/cv_meta.yaml` from the PDF's last commit date before building. If you build
elsewhere (Netlify, Cloudflare), add an equivalent step or set
`cv.last_updated` manually.

**A publication/project page is missing.**
Each item must be a **page bundle**: `content/publications/<slug>/index.md`, not
`content/publications/<slug>.md`.

**The image is not found.**
Images are referenced from `static/`, so use `images/...` (no leading `static/`)
in front matter.

**Chinese glyphs look different.**
Latin text uses the self-hosted fonts; Chinese falls back to the reader's system
fonts (`PingFang SC`, `Noto Sans SC`, `Microsoft YaHei`). The CV PDF embeds its
own fonts.


---

## 8. Search visibility

Every publication page now emits Google Scholar `citation_*` tags and a
`ScholarlyArticle` JSON-LD block with the full author list, DOI, PDF URL and a
link from Zhenyuan Zhang to this homepage. The site also ships `robots.txt` and
a generated `sitemap.xml`.

After deploying:

1. Add the site to **Google Search Console** and **Bing Webmaster Tools**.
2. Submit `https://<user>.github.io/<repo>/sitemap.xml` and request indexing for
   each publication URL.
3. Create/claim a **Google Scholar** profile and add this homepage as the
   website. Link the same papers from **ResearchGate**, **ORCID** and the lab
   page (`https://tusz-agdr.github.io/`).
4. Ask coauthors or the lab to link to the individual paper pages, not only the
   homepage. Inbound links are the main long-term ranking signal.
5. Expect weeks to months; new GitHub Pages sites usually rank slowly even with
   perfect on-page metadata.

## 9. Third-party assets

- **Hugo** — Apache-2.0.
- **Inter**, **Newsreader**, **JetBrains Mono** — SIL Open Font License 1.1.
  Files are self-hosted in `static/fonts/`.
- **PDF.js** (`static/pdfjs/`) — Apache-2.0. Used only on `/cv/`.
- **KaTeX** (`static/katex/`) — MIT. Used only on project detail pages.
- All figures, the monogram avatar, and the Open Graph card in this repository
  were generated for this project and can be replaced freely.
