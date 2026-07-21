# Porkbun DNS setup preparation

No Porkbun, nameserver, DNS, domain or HTTPS setting is changed by this preparation.

Official documentation reviewed on **2026-07-21**:

- [GitHub: Managing a custom domain for a GitHub Pages site](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
- [GitHub: Verifying a custom domain for GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages)
- [Porkbun: How to edit DNS records](https://kb.porkbun.com/article/68-how-to-edit-dns-records)
- [Porkbun: Pointing a domain to hosting with A records](https://kb.porkbun.com/article/54-how-to-use-a-records-to-point-your-domain-at-a-web-host)

Always use the current values from GitHub's official documentation and the exact challenge/target shown in the owner's GitHub account at setup time.

## Safe order of operations

1. Finish the legal, content, asset and technical publication checklist.
2. Create and push the owner-approved GitHub repository.
3. Enable GitHub Pages and verify the temporary `github.io` URL.
4. In GitHub account/organization Pages settings, add `aethercellgame.com` for ownership verification and create the exact TXT record GitHub supplies. Keep the TXT record after verification.
5. In the repository Pages settings, enter the chosen custom domain and save it **before changing hosting DNS**.
6. Export, screenshot or otherwise record all existing Porkbun DNS records before editing.
7. Identify records that affect web hosting only. Do not remove mail, TXT verification, DKIM, DMARC, SPF or unrelated service records merely because they are unfamiliar.
8. Remove or replace conflicting Porkbun parking/default web records, such as an A/ALIAS/CNAME pointing the apex or `www` to Porkbun's parking target (`pixie.porkbun.com` may appear). Confirm each exact target before deletion.
9. Add the GitHub Pages records for the apex and `www` using the current official values.
10. Verify DNS, wait for GitHub's domain check/certificate, then enable **Enforce HTTPS**.

## Current GitHub values for planning only

As of the official GitHub documentation reviewed on 2026-07-21, the apex A records are:

```text
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

The current optional apex AAAA records are:

```text
2606:50c0:8000::153
2606:50c0:8001::153
2606:50c0:8002::153
2606:50c0:8003::153
```

For `www`, GitHub documents a CNAME to the owner's actual Pages host, for example `<GITHUB-OWNER>.github.io`. The owner/account name is not yet confirmed, so no target is invented here.

**Do not copy these planning values blindly. Re-read GitHub's current table at the actual setup time.**

## Likely Porkbun record shapes

The exact Porkbun UI can change. In the current “Manage DNS Records” interface, a record normally has type, host/name, answer/value and TTL.

- Apex A/AAAA or ALIAS/ANAME host: blank or `@`, according to the current Porkbun UI.
- `www` CNAME host: `www`.
- `www` CNAME answer: exact `<GITHUB-OWNER>.github.io` value for the account/organization hosting the Pages repository.
- Verification TXT host/value: copy exactly from GitHub; do not shorten or guess it.

Do **not** create wildcard records such as `*.aethercellgame.com`. GitHub explicitly warns that wildcard DNS records increase takeover risk even when the base domain is verified.

## PowerShell verification

Run after DNS changes, from more than one network if possible:

```powershell
Resolve-DnsName aethercellgame.com -Type A
Resolve-DnsName aethercellgame.com -Type AAAA
Resolve-DnsName www.aethercellgame.com -Type CNAME
Resolve-DnsName _github-pages-challenge-<GITHUB-OWNER>.aethercellgame.com -Type TXT
```

Then verify HTTPS responses and redirects:

```powershell
Invoke-WebRequest https://aethercellgame.com/ -Method Head
Invoke-WebRequest https://www.aethercellgame.com/ -Method Head
```

Replace `<GITHUB-OWNER>` with the exact personal-account or organization name and adjust the TXT hostname to the exact value GitHub provides.

## Propagation and HTTPS expectations

- DNS changes are cached and may take time to propagate; GitHub notes that DNS changes can take up to 24 hours.
- GitHub's HTTPS option may remain unavailable while DNS checks and certificate issuance complete.
- Do not repeatedly change records while normal propagation is still in progress unless the values are demonstrably wrong.
- After HTTPS is enabled, check both apex and `www`, the certificate hostname, canonical redirect, mixed content and all media paths.
- Keep a record of the final DNS values and the date they were verified.
