# Publication checklist

The current repository is intentionally **not approved for publication or indexing**.

> `noindex`, `nofollow` and `robots.txt` are crawler instructions, not access control. Anyone who receives a public URL may still access and share the site. Do not upload sensitive or unfinished material to a public host.

## 1. Owner decisions and legal readiness

- [ ] Complete every applicable remaining item in `LEGAL_INPUTS_REQUIRED.md`.
- [x] Incorporate the confirmed operator name, address, contact email, developer identity and project/studio label.
- [x] Remove public placeholder tokens and internal draft banners from the imprint and privacy notice.
- [ ] Obtain appropriate legal review for imprint and privacy content in the actual jurisdiction.
- [x] Confirm the website operator and responsible contact: Mike Rech / contact@aethercellgame.com.
- [x] Confirm Rech Interactive as a project/studio label only, without claiming a separate registered legal entity.

## 2. Content accuracy

- [ ] Re-check `CONTENT_ACCURACY.md` against the exact NovaRuntime state being described.
- [ ] Ensure every implemented/planned distinction is still correct.
- [ ] Confirm no release date, completion percentage or unavailable download is implied.
- [ ] Confirm the former working title does not appear as the current public name.
- [ ] Confirm no unapproved personal pseudonym or company claim appears.
- [ ] Review all English copy for owner-approved tone and terminology.

## 3. Asset release

- [ ] Complete the owner/rightsholder approval column in `ASSET_INVENTORY.md`.
- [x] Add the owner-approved Iteracat developer portrait to the About page and keep it separate from official project branding.
- [ ] Confirm `ACQ Icon.png` is the approved canonical emblem.
- [ ] Confirm public promotional use of the ChatGPT-generated conceptual landscape.
- [ ] Approve the exact favicon, crop, watermark, WebP variants and Open Graph card.
- [ ] Approve every visible caption and alt text.
- [ ] If prototype screenshots are added, inspect them for local names, paths, diagnostics, private data and unapproved UI.
- [ ] Show only media approved for public release.

## 4. Technical verification

- [ ] Serve the final commit over local HTTP and test every page.
- [ ] Test 320×568, 375×667, 768×1024, 1366×768 and 1920×1080.
- [ ] Re-check keyboard navigation, focus visibility, skip links, heading structure, alt text and reduced motion.
- [ ] Test with JavaScript disabled; primary navigation and content must remain usable.
- [ ] Confirm no horizontal scrolling or layout shifts.
- [ ] Check browser console and network panel for errors and unexpected third-party requests.
- [ ] Validate HTML/CSS using current validators.
- [ ] Re-run internal-link and missing-file checks.
- [ ] Confirm images have appropriate dimensions, responsive sources and lazy loading outside the hero.
- [ ] Confirm the final total size is acceptable.

## 5. Remove the temporary no-index state

Only after explicit owner approval and when the public URL is ready:

- [ ] Change every public page from `<meta name="robots" content="noindex, nofollow">` to the approved indexing directive or remove the tag.
- [ ] Replace `robots.txt` `Disallow: /` with the approved production policy, normally allowing public pages.
- [ ] Add the sitemap location to production `robots.txt` if desired: `Sitemap: https://aethercellgame.com/sitemap.xml`.
- [ ] Recheck that draft/legal warnings and internal-only content are gone before allowing indexing.
- [ ] Verify canonical and Open Graph URLs use the final preferred HTTPS hostname.
- [ ] Submit or monitor indexing only after HTTPS and canonical redirects work.

## 6. GitHub repository and Pages

- [ ] Create a separate GitHub repository named `AethercellWebsite` under the approved account/organization.
- [ ] Choose public repository (recommended for the simplest GitHub Pages path) or confirm a paid plan that supports the intended private-repository Pages setup.
- [ ] Add the GitHub remote locally.
- [ ] Push `main` only after a separate, exact owner authorization.
- [ ] Verify the pushed commit and absence of secrets/local paths.
- [ ] Configure Pages: “Deploy from a branch” → `main` → `/ (root)`.
- [ ] Verify the temporary `*.github.io` site before connecting the custom domain.

## 7. Custom domain, DNS and HTTPS

- [ ] Verify ownership of `aethercellgame.com` in GitHub account/organization Pages settings using the exact TXT value GitHub provides; retain the TXT record.
- [ ] Enter the approved custom domain in repository Pages settings before changing DNS.
- [ ] Decide the canonical host: recommended apex `aethercellgame.com`, with `www.aethercellgame.com` configured as its variant.
- [ ] Inspect and back up all current Porkbun DNS records.
- [ ] Preserve mail and verification records unless an informed decision says otherwise.
- [ ] Remove/replace only conflicting parking or web-host records.
- [ ] Add the exact GitHub Pages A/AAAA/ALIAS and `www` CNAME values shown by current official GitHub documentation at setup time.
- [ ] Do not use wildcard DNS records.
- [ ] Verify DNS with `Resolve-DnsName` as documented in `PORKBUN_DNS_SETUP.md`.
- [ ] Wait for GitHub's domain check and certificate issuance.
- [ ] Enable “Enforce HTTPS” when available.
- [ ] Verify apex/`www` redirect behavior, certificate validity and mixed-content absence.

## 8. Release record

- [ ] Record owner authorization, release commit hash and publication date.
- [ ] Record the final DNS values and screenshots of GitHub Pages/Porkbun configuration.
- [ ] Retain a local backup of the released source.
- [ ] Perform a post-publication smoke check from a separate network/device.
