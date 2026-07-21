# Aethercell: Equilibrium website

Static, provider-independent preparation site for **Aethercell: Equilibrium** (`Æthercell: Equilibrium` in the visual wordmark).

## Current state

- Local preparation only; not published.
- All public pages contain `noindex, nofollow`.
- `robots.txt` blocks crawling.
- No cookies, analytics, forms, remote fonts, automatic embeds, framework, package manager, build step, backend or database.
- No `CNAME` file is present.
- Legal pages are visibly marked internal drafts and are not publication-ready.

`noindex` and `robots.txt` are crawler instructions, not access control. Do not upload this repository to a public host until the publication checklist is complete.

## Pages

- `index.html` — home
- `vision.html` — design vision
- `development.html` — selected verified milestones
- `media.html` — labeled media gallery
- `about.html` — neutral project description
- `imprint.html` — internal imprint preparation
- `privacy.html` — internal privacy preparation
- `404.html` — custom not-found page

## Local preview

Run from the repository root with any simple static HTTP server. For example, with Python available:

```powershell
Set-Location 'C:\Users\survi\Projects\AethercellWebsite'
python -m http.server 8000
```

If Python is exposed as `py` instead:

```powershell
py -m http.server 8000
```

Open `http://localhost:8000/`. Stop the server with `Ctrl+C`.

Opening the HTML files directly may work for basic viewing, but the HTTP preview is the required verification path because it matches static hosting behavior more closely.

## Maintenance rules

1. Keep links and asset paths relative so both a project Pages URL and the custom domain can work.
2. Preserve explicit labels for concept art, branding assets and prototype screenshots.
3. Never present planned systems as completed features.
4. Do not add external scripts, fonts, trackers, analytics, embeds, cookies or forms without a privacy and publication review.
5. Do not add a `CNAME` until the repository exists, GitHub Pages is configured and the owner explicitly approves domain connection.
6. Re-run link, HTML, responsive and accessibility checks after every material change.

## Supporting documents

- `ASSET_INVENTORY.md` — source candidates and provenance
- `ASSET_MANIFEST.md` — delivered web variants
- `CONTENT_ACCURACY.md` — claim/evidence boundary
- `LEGAL_INPUTS_REQUIRED.md` — missing owner and legal inputs
- `PUBLICATION_CHECKLIST.md` — required release gate
- `GITHUB_PAGES_DEPLOYMENT.md` — later repository and Pages setup
- `PORKBUN_DNS_SETUP.md` — later DNS setup
- `review/README.md` — local visual review notes
