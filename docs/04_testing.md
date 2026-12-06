# Testing, security and quality

Test log: [tests.csv](tests.csv) — 21 tests (20 PASS, 1 FAIL that was fixed and retested).
Raw output of the live-site run: [evidence/live_checks_2026-12-06.txt](evidence/live_checks_2026-12-06.txt).

## Traceability (AC → test → result)

| AC | Requirement | Story | Test(s) | Result |
| --- | --- | --- | --- | --- |
| AC-01 | FR-01 | US-01 | T-01, T-03, T-14 → T-15 | PASS (T-14 FAIL, fixed in 6e9e729) |
| AC-02 | FR-02 | US-02 | T-02, T-15 | PASS |
| AC-03 | FR-03 | US-03 | T-04 | PASS |
| AC-04 | FR-04, NFR-02 | US-04 | T-05, T-21 | PASS |
| AC-05 | FR-04 | US-04 | T-06 | PASS |
| AC-06 | FR-05 | US-05 | T-07 | PASS |
| AC-07 | FR-05 | US-05 | T-08 | PASS |
| AC-08 | FR-07 | US-06 | T-09 | PASS |
| AC-09 | FR-08 | US-07 | T-10 | PASS |
| AC-10 | FR-10 | US-08 | T-11 | PASS |
| AC-11 | NFR-03 | US-08 | T-12 | PASS |
| AC-12 | FR-09 | US-09 | T-13 | PASS |
| — | NFR-01 | — | T-16, T-17, T-18 | PASS |
| — | deployed-site checks | — | T-19, T-20 | PASS |

## Automated checks

Run on 2026-12-06 against the deployed site https://nindro.free.nf (commit 6e9e729), in a
Chromium-based browser (Claude desktop app browser pane) driven by Claude Code with JavaScript
executed in the page. Each check reads the DOM or simulates the user action and records the
result; full output is in `evidence/live_checks_2026-12-06.txt`.

| Check | Method | Result |
| --- | --- | --- |
| Grading markers | `querySelectorAll('[data-section]')`, `[data-testid]` | 8 sections, 3 language buttons |
| `<html lang>` + title per language | click each `lang-*` button, read `documentElement.lang`, `document.title` | kk / ru / en correct |
| Persistence | click RU, `location.reload()` | RU restored, `aria-pressed=true` |
| 375 px layout | viewport emulation 375×812, compare `scrollWidth` | 375 = 375 in KZ and EN |
| Form validation | fill invalid / valid values, dispatch `submit` | localized errors, `aria-invalid`, success text, reset |
| Theme, filters | click and count cards | as expected |
| Anchor offset | click nav link, `getBoundingClientRect().top` | 80 px > 57 px header |
| Mixed content | scan `src`/`href`, `performance.getEntriesByType('resource')` | all HTTPS |
| Certificate | `openssl s_client` | Let's Encrypt, `*.free.nf`, valid to 20 Feb 2027 |
| Secrets in repo | `grep -rniE "password|api[_-]?key|secret|token|BEGIN .*PRIVATE|ghp_|sk-|\+7"` over all files outside `.git` | only documentation text that warns against secrets; no credentials |

Not automated / not covered: scroll-spy highlight (the browser pane was in the background and
throttled scroll events; checked visually in `evidence/v2_updated_ui.png`), Firefox, behaviour
with `localStorage` disabled. iOS Safari was covered by the manual session below (T-21).

## Manual user testing

The author tested each iteration by hand in the Bolt preview and on the live site in all three
languages, light and dark theme, desktop and narrow window. Screenshots:
`v1_initial.png` (iteration 1, RU), `v2_updated_ui.png` (iteration 2, dark, scroll spy),
`v3_final_ally.png` (form success after R-02), `v3_review_fixes.png` (review fixes in Bolt).

**Session with another person (T-21):**

| Field | Value |
| --- | --- |
| Tester | Family member (older sister), an independent external user who did not take part in building the site |
| Date and time | 2026-12-06, 22:05 (UTC+5) |
| Device, browser | Apple iPhone 15, iOS Safari |
| URL tested | https://nindro.free.nf |
| Tasks given | Open the site, switch between KZ, RU and EN, scroll through all sections, use the interactive elements (theme button, project filters, contact form, copy button) |
| Observations | HTTPS page loaded cleanly with no browser warnings; KZ / RU / EN switching worked; the mobile layout fitted the screen with no horizontal overflow; interactive elements responded as expected |
| Result | PASS |
| Defects found / changes made | None found; no changes needed |

## Defects and corrections

| ID | Defect | Found by | Fix | Commit | Retest |
| --- | --- | --- | --- | --- | --- |
| D-01 | Surname misspelled "Жахселиков" in ru/kk `meta.title` and `header.name`; correct form is "Жакселеков" | Author, on the live deployment (T-14) | Corrected 4 strings in `src/translations.js`, re-uploaded | `6e9e729` | T-15 PASS |
| D-02 | Kazakh filter label "Жобаларді сүзгілеу" (wrong vowel harmony) | Agentic review R-03 | Changed to "Жобаларды сүзгілеу" | `3af45b2` | T-02 PASS |
| D-03 | Skip link had no text (empty `<a>`), so it was invisible to screen readers | Agentic review R-01 | Added `data-t="a11y.skipToContent"` in 3 languages and theme-aware focus style | `3af45b2` | T-11 PASS |
| D-04 | Form errors not announced or linked to inputs | Agentic review R-02 | `role="alert"`, ids, `aria-describedby` | `3af45b2` | T-12 PASS |
| D-05 | Nav jumps hid section headings under the sticky header; scroll spy used a fixed 120 px offset | Agentic review R-04 | `scroll-margin-top: 5rem`; offset from real header height | `3af45b2` | T-13 PASS |

## HTTPS, input validation, secrets, authentication, failure handling, backup

- **HTTPS:** the subdomain is covered by InfinityFree's shared Let's Encrypt certificate for
  `*.free.nf`; all assets load over HTTPS (T-16, T-17). Plain `http://` gets no reply.
- **Input validation:** name ≥ 2 characters, e-mail regex `^[^\s@]+@[^\s@]+\.[^\s@]{2,}$`,
  message ≥ 10 characters, all trimmed. Input is never inserted into the page as HTML (only
  `textContent`) and is never sent anywhere, so there is no injection or storage path.
- **Secrets:** none exist (no API, no backend). Repository scan found none (T-18). Hosting and
  GitHub credentials are kept out of screenshots and commits.
- **Authentication:** not used (`has_auth: false`); no restricted content exists.
- **Failure handling:** `localStorage` access is wrapped in `try/catch`; clipboard falls back to
  `execCommand('copy')`; reveal animation is skipped without `IntersectionObserver`; reduced motion
  disables transitions. Known gap: without JavaScript or if the Tailwind CDN fails, sections are
  empty or unstyled.
- **Backup:** source is in the public GitHub repository (tag `v1.0`) and in the Bolt project;
  `src/` matches `htdocs/` (same four files and sizes), so the site can be restored by re-uploading four files.
