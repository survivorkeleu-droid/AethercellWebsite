# Aethercell: Equilibrium website

The public static website for **Aethercell: Equilibrium**, available at
[`aethercellgame.com`](https://aethercellgame.com/).

## Architecture

- Plain semantic HTML, CSS and JavaScript
- Hosted with GitHub Pages and the custom apex domain
- No framework, package manager, build step, backend or database
- No project-operated analytics, cookies, forms, external fonts or automatic embeds
- Responsive AVIF and WebP artwork with a JPEG fallback

## Public pages

- `index.html` — game overview and development boundary
- `vision.html` — long-term game design
- `development.html` — playable prototype, active work and selected milestones
- `media.html` — labeled key art, concept art and identity material
- `about.html` — creator, motivation and project identity
- `imprint.html` — operator and contact information
- `privacy.html` — privacy information for the static GitHub Pages site
- `ki-transparenz/index.html` — German AI transparency, human-control and privacy boundaries
- `ai-transparency.json` — machine-readable transparency state and human gates
- `404.html` — custom not-found page

## Local preview

Run any static HTTP server from the repository root. For example:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000/`.

## Publishing principles

1. Keep asset and navigation paths relative so the static site remains portable.
2. Clearly distinguish playable technical prototypes, active development and long-term vision.
3. Label key art, concept art and identity artwork so it cannot be mistaken for gameplay.
4. Keep the site usable without JavaScript; JavaScript is progressive enhancement only.
5. Do not add trackers, remote fonts, embeds, storage or forms without updating the technical and privacy review.
6. Re-run link, metadata, responsive, accessibility and browser checks after material changes.
