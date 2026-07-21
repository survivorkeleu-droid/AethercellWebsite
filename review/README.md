# Local visual review

This folder is reserved for locally generated viewport screenshots and review notes. Image outputs are intentionally ignored by Git so they are not published with the website by accident.

Required review viewports:

- phone: 320 × 568 and 375 × 667
- tablet: 768 × 1024
- desktop: 1366 × 768 and 1920 × 1080

The final local review should check:

- no horizontal scrolling;
- hero crop and text readability;
- navigation with mouse, touch and keyboard;
- visible focus;
- image sizing and labels;
- long headings;
- footer wrapping;
- JavaScript-disabled navigation;
- console errors and missing resources.

Do not commit screenshots unless the owner explicitly decides they should become public project artifacts.

## Review result — 2026-07-21

Rendered through a local HTTP server in Microsoft Edge using exact viewport emulation.

Generated local files:

- `phone-320x568.png`
- `phone-375x667.png`
- `tablet-768x1024.png`
- `desktop-1366x768.png`
- `desktop-1920x1080.png`
- `phone-375x667-no-js.png`

Automated browser observations:

- no horizontal overflow at any required viewport;
- no failed image loads in the active viewport;
- no browser runtime, console, log, network or HTTP errors were detected;
- mobile navigation opened, exposed the correct `aria-expanded` state, and closed with `Escape`;
- without JavaScript, the navigation remained visible and usable;
- all required pages and static support files returned HTTP 200 during the local review.

Visual inspection covered 320 px phone, 375 px phone, 768 px tablet, 1366 px desktop and the JavaScript-free phone capture. The 1920 px capture was generated and passed the same automated checks.

Issue found and fixed during review: the JavaScript-free mobile navigation initially allowed two long labels to crowd one another. The header/navigation flex behavior was adjusted so the fallback navigation receives a full row and two stable columns.

## Final pre-publication review — 2026-07-21

The eight public routes were checked again at 375 × 667 and 1366 × 768 through the local HTTP build. All pages have one H1, no heading-level jumps, no horizontal overflow, the same five-item primary navigation and a footer that remains readable at the mobile breakpoint. The 404 page now uses the shared responsive navigation control and standard footer.

The home-page disclosure `Conceptual visual reference — not gameplay footage.` is a single DOM element. It remains absolutely positioned on desktop and becomes a static element in the Hero copy flow on phones, immediately before the primary action links.

Technical naming audit:

- visible header, Hero and footer wordmarks use `Æthercell: Equilibrium`;
- page titles, descriptions, Open Graph fields, technical accessibility text, manifest data, image alt text and URLs use `Aethercell: Equilibrium` or the ASCII `aethercell` slug;
- no technical head field or image alt text contains `Æthercell`.

At the time of this review, the only visible placeholder tokens remained in `imprint.html` and `privacy.html`. Those legal drafts were inspected but not edited in that pass.

### Favicon comparison

Local, ignored review artifacts:

- `favicon-comparison.html`
- `favicon-comparison-16-32-48.png`

Assessment at native size:

- 16 × 16: the turquoise core and colored outer-ring character remain recognizable; the exact count of seven outer nodes is not reliably distinguishable without magnification;
- 32 × 32: the core and seven-part outer structure remain identifiable, with only fine connector detail softened;
- 48 × 48: the core, seven outer nodes and connecting structure are clearly recognizable.

External links point consistently to `https://www.youtube.com/@AethercellGame` and `https://aethercellgame.itch.io/`. Automated content confirmation reached the YouTube consent page and the itch.io Cloudflare gate, so a final manual signed-out click check is still recommended before publication.

## Public identity and legal content review — 2026-07-21

The owner-confirmed public identity and operator details were integrated after the earlier pre-publication pass. About, Imprint, Privacy and the shared footer were rendered again at 375 × 667 and 1366 × 768 through the local HTTP build.

Review observations:

- no horizontal overflow, broken image, duplicate H1, public placeholder token or browser console warning/error was detected;
- the Iteracat portrait loaded at its intended 640 × 640 intrinsic size and remained separate from the site emblem, wordmark, favicon and navigation;
- the mobile footer kept `contact@aethercellgame.com` fully inside the viewport and displayed the Iteracat / Rech Interactive attribution;
- Imprint displays the confirmed operator and address, and identifies Rech Interactive only as a project/studio label, not as a separate registered company or legal entity;
- Privacy states the current static-site scope, direct-email handling and planned GitHub Pages access-data context, with official provider and supervisory-authority links;
- the final hosting configuration, legal basis, retention details, HTTPS state and any status-dependent legal disclosures still require confirmation before publication.

Local screenshots for this pass are stored in the ignored `review/` workspace output only and are not intended for publication.
