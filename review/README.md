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
