---
id: 6
date: 2026-12-06
tool: Claude Code (Claude desktop app, built-in Chromium browser pane + shell)
model: claude-opus-5-5
stage: testing
---
## Prompt summary

Part of the same Claude Code session as exchange 5: before writing `04_testing.md` and
`tests.csv`, test the deployed site https://nindro.free.nf against every acceptance criterion and
the course's automated-check rules, and record only observed results.

## Exact prompt

The instruction came from the session prompt quoted in exchange 5 — the parts that drive testing:

```text
04_testing.md and tests.csv (min 12 test cases covering every AC-XX, referencing actual screenshots in docs/evidence/ and the real surname spelling bug fix found on live deployment)
06_deployment.md (InfinityFree deployment + system-wide HTTPS SSL details + hosting constraints)
```

## Complete response

The agent ran these steps and reported the results (raw output saved verbatim in
`docs/evidence/live_checks_2026-12-06.txt`):

1. `curl -I https://nindro.free.nf/` → connection closed by the server; `curl http://…` → empty
   reply. Conclusion: InfinityFree blocks non-browser clients, so testing must use a real browser.
2. `openssl s_client` → certificate issued by Let's Encrypt YE2 for `free.nf` with SAN `*.free.nf`,
   valid 22 Nov 2026 – 20 Feb 2027.
3. Opened the site in the browser pane (redirected to `/?i=1` by the anti-bot check) and ran
   JavaScript in the page:
   - 8 `data-section` blocks, 3 `data-testid` language buttons, UTF-8, viewport meta, 0 images
     without `alt`, no `http://` src/href, 4 HTTPS resources;
   - clicking KZ / RU / EN set `<html lang>` to kk / ru / en with the correct titles, including
     the corrected surname "Жакселеков";
   - at 375×812, `scrollWidth` = 375 in KZ and EN, all language buttons inside the viewport;
   - console: one warning, "cdn.tailwindcss.com should not be used in production".
4. Functional run (RU): invalid e-mail and short message → localized errors with `role="alert"`,
   `aria-invalid="true"`, `aria-describedby="cf-err-email"`; valid data → localized success text
   and form reset; theme toggle stored `portfolio-theme`; filters showed 2 / 2 / 4 cards;
   KZ skip link "Негізгі мазмұнға өту"; after clicking "Projects" the section top was at 80 px
   below a 57 px header.
5. Reload after choosing RU → page stayed Russian, RU `aria-pressed="true"`.
   `document.cookie` showed `__test=…`, set by InfinityFree, not by the site.
6. Limits stated by the agent: scroll-spy highlighting was not confirmed because the background
   pane throttles scroll events; only Chromium was tested; the real-phone test and the test with
   another person must be done by the author.

## Output used

- `docs/tests.csv` T-01 … T-20 and the traceability table in `docs/04_testing.md`.
- Certificate details and hosting limitations in `docs/06_deployment.md`.
- The `__test` cookie finding in `docs/02_content_privacy.md` and `submission.json`.

## Problems found

- InfinityFree anti-bot challenge blocks `curl` and similar tools (documented limitation).
- Host-set `__test` cookie not mentioned in the site's privacy statement.
- Tailwind Play CDN production warning.
- No defects in the AC behaviour; the earlier surname defect (T-14) was confirmed fixed (T-15).

## Changes made

No code changes (`src/` frozen for v1.0). Findings were added to the documentation and the
backlog.

## Verification sources

- `docs/evidence/live_checks_2026-12-06.txt`
- `docs/evidence/v2_updated_ui.png`, `docs/evidence/v3_final_ally.png`
- TSIS #01 Submission Guide, "Website rules for automated checks".
