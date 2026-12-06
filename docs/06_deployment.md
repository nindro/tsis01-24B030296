# Deployment and launch

## Hosting platforms (all must use HTTPS)

| Platform | Use | URL | HTTPS |
| --- | --- | --- | --- |
| InfinityFree (free plan) | Static hosting of `src/` in `htdocs/` | https://nindro.free.nf | Yes — shared Let's Encrypt certificate |
| GitHub | Public source repository, tag `v1.0` | https://github.com/nindro/tsis01-24B030296 | Yes |
| Bolt (bolt.new) | Vibe-coding project | https://bolt.new/p/73479971 | Yes |
| Tailwind CSS Play CDN | CSS utilities loaded by the page | https://cdn.tailwindcss.com | Yes |

No hosting or domain was bought; the subdomain `nindro.free.nf` is InfinityFree's free subdomain.

### Deployment steps

1. InfinityFree dashboard → Hosting Accounts → create account with free subdomain `nindro.free.nf`.
2. Account → File Manager → open `htdocs/`, delete the default placeholder page.
3. Upload `index.html`, `style.css`, `translations.js`, `app.js` from `src/` (flat, no subfolders).
   Result: `docs/evidence/infinityfree_htdocs.png` (4 items, sizes 13.74 KB, 11.77 KB, 7.83 KB,
   28.28 KB — the same as the files in `src/`).
4. Open `https://nindro.free.nf` and run the checks below.
5. After the surname fix (commit `6e9e729`) the updated files were uploaded again and re-tested (T-15).

### System-wide HTTPS / SSL

InfinityFree provides SSL for its free subdomains automatically: every `*.free.nf` site is served
with one shared wildcard certificate, so no certificate request was needed. Checked on 2026-12-06
with `openssl s_client -connect nindro.free.nf:443 -servername nindro.free.nf`:

| Field | Value |
| --- | --- |
| Issuer | Let's Encrypt, CN = YE2 |
| Subject | CN = free.nf |
| Subject Alternative Names | `*.free.nf`, `free.nf` |
| Valid | 22 Nov 2026 – 20 Feb 2027 (renewed by the host) |

Plain `http://nindro.free.nf` returned an empty reply from the command line; the site is shared
and tested only as `https://`. Every asset the page loads is HTTPS (T-16), and the only external
script is the Tailwind CDN over HTTPS. A custom domain would need its own certificate from the
InfinityFree "SSL Certificates" page; none is used.

## Public URL

https://nindro.free.nf

## Release tag

`v1.0` — created by the author on the final commit of `main` after these documents are committed.
The full 40-character SHA of `v1.0` (`git rev-parse v1.0`) goes into the submission form. The
deployed `src/` corresponds to commit `6e9e729ae8893ac241bf9818455672434d72fa16`; later commits
only add documentation and do not change `src/`.

## Launch date

6 December 2026 (UTC+5). The release live on the site matches commit `6e9e729` (21:14), the
surname fix made after the first live check.

## Screenshots

| File | Shows |
| --- | --- |
| `docs/evidence/infinityfree_htdocs.png` | Deployed files in InfinityFree `htdocs/` |
| `docs/evidence/v1_initial.png` | Iteration 1, Russian, light theme |
| `docs/evidence/v2_updated_ui.png` | Iteration 2, Russian, dark theme, scroll-spy underline |
| `docs/evidence/v3_final_ally.png` | Contact form success message after R-02 |
| `docs/evidence/v3_review_fixes.png` | Bolt applying R-01 … R-04 and skipping R-05 |

## Checks on hosted site

Run on 2026-12-06 on https://nindro.free.nf (details: `docs/evidence/live_checks_2026-12-06.txt`,
tests T-01 … T-21):

- [x] Page opens over HTTPS, valid certificate.
- [x] All three languages: text, `<title>` and `<html lang>` change; Kazakh and Cyrillic characters
      display correctly (UTF-8).
- [x] Language choice survives reload.
- [x] 8 `data-section` blocks and 3 `data-testid` language buttons present.
- [x] 375 px: no horizontal scrolling, language buttons visible.
- [x] Navigation links land below the sticky header.
- [x] Contact form: localized errors, success message, no network request.
- [x] Theme toggle and project filters.
- [x] No `http://` assets; all four files load; 0 images without `alt`; no console errors
      (one Tailwind CDN warning).
- [x] Real phone test: 2026-12-06, 22:05 (UTC+5), Apple iPhone 15, iOS Safari, by an independent
      tester (the author's older sister) — HTTPS without warnings, KZ/RU/EN switching, no horizontal
      overflow, interactive elements working (T-21, PASS).

## Hosting limitations

- **Anti-bot JavaScript check:** InfinityFree serves a JavaScript challenge first, sets a
  `__test` cookie and redirects to `/?i=1`. Browsers pass automatically; `curl`, link checkers and
  some crawlers get the connection closed, so automated graders must use a real browser.
- **Host cookie:** the `__test` cookie is set by the host, not by the site code; the privacy
  statement covers only the site's own storage.
- **Free plan limits:** daily hit limit and CPU/entry-process limits; the account can be suspended
  on overuse; occasional outages (the dashboard shows IP-wide unreachability notices).
- **No server-side mail** is used; the contact form is client-only by design.
- **No custom domain** and no paid SSL; certificate is shared and renewed by InfinityFree.
- **Upload via web File Manager** only (FTP available but not used); no automated deployment.
- **External CDN dependency:** if `cdn.tailwindcss.com` is unavailable, the page loses most layout
  styles.
