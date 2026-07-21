# GitHub Pages deployment preparation

No GitHub repository, remote, Pages site, `CNAME`, push or deployment is created by this preparation.

Official documentation reviewed on **2026-07-21**:

- [Configuring a publishing source for GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [Managing a custom domain for a GitHub Pages site](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
- [Verifying a custom domain for GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages)
- [Securing a GitHub Pages site with HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)

Recheck these official pages at the time of publication because plans, UI labels, DNS values and security guidance can change.

## Recommended variant: separate public repository

Repository name: `AethercellWebsite`

1. Complete `PUBLICATION_CHECKLIST.md` before creating a public copy.
2. Create an empty public GitHub repository under the owner-approved account or organization. Do not initialize it with conflicting files.
3. In the local repository, add the new repository as `origin` and verify the URL.
4. Push the existing `main` branch only after explicit owner authorization.
5. In GitHub: **Settings → Pages → Build and deployment**.
6. Choose **Deploy from a branch**.
7. Select branch **main** and folder **/ (root)**, then save.
8. Wait for the Pages workflow to finish and review the temporary GitHub Pages URL.
9. Confirm all relative links and assets work from the project path before adding a custom domain.

This site has no build step. The `.nojekyll` file keeps it as direct static content.

## Alternative: private source repository

Use a private repository only if the owner's current GitHub plan and organization policy support the intended GitHub Pages configuration. As of the reviewed GitHub documentation, public repositories are supported on GitHub Free, while private-repository Pages requires an eligible paid/product plan.

Important: a GitHub Pages website can still be publicly accessible even when its source repository is private. Repository privacy is not website access control. Confirm the actual plan, Pages visibility and organization policy before relying on this variant.

## Custom domain sequence

Planned canonical domain: `aethercellgame.com`

Recommended additional variant: `www.aethercellgame.com`

1. Verify the domain at the GitHub account/organization level using the exact TXT challenge GitHub supplies. Keep that TXT record after verification.
2. In repository **Settings → Pages**, enter the chosen custom domain and save it **before** switching DNS.
3. For branch-based Pages, GitHub may create a `CNAME` commit in the publishing source. Pull and verify that change instead of overwriting it. No active `CNAME` is included in this local preparation.
4. Configure the apex and `www` DNS records in Porkbun using current official GitHub values.
5. Wait for DNS/domain checks and certificate issuance.
6. Enable **Enforce HTTPS** when GitHub makes it available.
7. Verify that both apex and `www` reach the site and that one redirects to the selected canonical hostname.

Do not point DNS to GitHub before the custom domain is added/verified in GitHub. GitHub warns that premature DNS pointing can enable domain-takeover risk.

## Commands to run later — not now

Replace `<GITHUB-OWNER>` only after the repository exists:

```powershell
git remote add origin https://github.com/<GITHUB-OWNER>/AethercellWebsite.git
git remote -v
git push -u origin main
```

The `git push` requires a new, exact owner authorization. Do not reuse this document as authorization.

## Post-deployment checks

- GitHub Pages workflow succeeds for the intended commit.
- `https://<GITHUB-OWNER>.github.io/AethercellWebsite/` works before domain connection.
- No absolute local filesystem path appears in HTML, CSS, JavaScript, manifests or runtime network requests. Internal preparation documents may retain their explicitly documented provenance paths until the owner decides whether those documents belong in the public repository.
- CSS, JavaScript, icons and media load under both project path and custom domain.
- `404.html` is returned for unknown routes.
- The release commit is recorded.
- HTTPS and canonical redirects are verified after DNS propagation.
