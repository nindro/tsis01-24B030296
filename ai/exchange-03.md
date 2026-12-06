---
id: 3
date: 2026-12-06
tool: Bolt (bolt.new), project https://bolt.new/p/73479971
model: Bolt default agent (model name not shown in the Bolt UI)
stage: review
---
## Prompt summary

Strict, read-only agentic code review of the iteration 2 code (`index.html`, `style.css`,
`translations.js`, `app.js`) against WCAG accessibility and keyboard navigation, security, 375 px
responsiveness, the automated test markers, and maintainability / translation completeness. The
agent had to return exactly five findings R-01 … R-05 with severity, file/line context and a
proposed fix, without editing any files.

## Exact prompt

Saved verbatim in `docs/evidence/review_prompt.txt`:

```text
Perform a strict agentic code review of index.html, style.css, translations.js, and app.js against:
- WCAG accessibility & keyboard navigation
- Security (XSS, input validation, no exposed secrets or insecure HTTP links)
- Mobile responsiveness at 375px width
- Automated test markers (data-testid="lang-kk", "lang-ru", "lang-en" and all 8 data-section attributes)
- Maintainability and translation completeness (KK, RU, EN)
Do NOT edit any files yet. List exactly 5 concrete findings (R-01 to R-05) with severity, file/line context, and proposed fixes.
```

## Complete response

Saved verbatim in `docs/evidence/review_response.txt`:

````markdown
I'll review the four files in read-only mode and verify each suspected issue against the actual code before reporting.

Review complete — all findings verified against the actual code (read-only, no edits made).

## Code Review Findings

**R-01 — Skip link is empty and uses hardcoded light-theme colors** · Severity: High (WCAG 2.4.1)
`index.html:27` — the skip link `<a href="#main" data-i18n-skip class="sr-only focus:...">` has **no text content**, and nothing in `app.js` populates `data-i18n-skip`. On keyboard focus, sighted users see a blank dark box (`focus:bg-neutral-900` is also hardcoded, nearly invisible against the `#0d1117` dark background), and screen readers announce nothing. *Fix:* give it a translated label (add e.g. `a11y.skipToContent` to all three languages, applied via the existing `data-t` mechanism) and swap `bg-neutral-900/text-white` for theme variables (`background: var(--accent); color: var(--accent-contrast)`).

**R-02 — Form validation errors are never announced to screen readers** · Severity: High (WCAG 3.3.1/3.3.3)
`index.html:140,146,153` + `app.js` `showFieldError()` — error `<p class="cf-error">` elements are visually toggled but have no `role="alert"` and are not associated with their inputs via `aria-describedby`. The inputs only get `aria-invalid="true"`, so screen-reader users get no error text. *Fix:* add `id="cf-err-name"` etc. to the error paragraphs, wire `aria-describedby="cf-err-name"` on the matching inputs (add/remove alongside `aria-invalid`), and/or give error paragraphs `role="alert"` so changes are announced.

**R-03 — Kazakh grammar error in filter group label** · Severity: Medium (translation correctness)
`translations.js:290` — `"Жобаларді сүзгілеу"` uses a wrong accusative form; correct Kazakh is **"Жобаларды сүзгілеу"**. The label is spoken to assistive tech via `aria-label` on the filter group, so the error is user-visible twice. *Fix:* one-word correction in the kk dictionary.

**R-04 — Sticky header covers section headings on anchor navigation** · Severity: Medium (usability/keyboard)
`style.css` — the header is `sticky top-0` (~53px tall) but no `scroll-margin-top` is set on `main > section`, so clicking a nav link (a keyboard operation) scrolls the section title underneath the header. Related: the scroll-spy threshold in `app.js` (`window.scrollY + 120`) is a magic number that drifts out of sync with the real header height. *Fix:* add `main > section { scroll-margin-top: 5rem; }` and compute the spy offset from the header's actual height (or share one constant).

**R-05 — Dead translation keys and hardcoded year** · Severity: Low (maintainability)
`translations.js` — `contact.sending`, `header.name`, and `header.tagline` (3 keys × 3 languages) are referenced nowhere: `app.js` never reads them, the header renders a hardcoded `Y.Z.`, and the footer hardcodes `2026` in both HTML and the `footer.year` key instead of `new Date().getFullYear()`. Dead keys inflate the parity surface and invite drift. *Fix:* delete the three unused keys, and either use them (render `header.name` in the brand link) or drive the year from `Date` — pick one source of truth.

No security issues found to report: all dynamic strings are inserted via `textContent` (no `innerHTML` sinks), there are no secrets, no insecure HTTP links (GitHub is HTTPS with `rel="noopener noreferrer"`), and the clipboard fallback uses a fixed constant value. All guardrail markers (`data-testid="lang-kk|ru|en"`, 8 `data-section` attributes) are intact, and layout uses no fixed widths that could overflow 375px.

Say the word and I'll apply these five fixes.
````

## Output used

- R-01, R-02, R-03 accepted as proposed.
- R-04 accepted as a problem, with the fix narrowed to the measured-header-height variant in pure
  JS/CSS (corrected).
- R-05 not used for v1.0 (rejected; clean-up kept in the backlog).
- The "no security issues" statement was not taken on trust; it was checked separately (T-16 … T-18).

## Problems found

- R-04 estimated the header at ~53 px; it measures 57 px on the live site. This confirmed that a
  shared constant would drift, so only the measured-height option was kept.
- R-05 is correct but has no effect for visitors; changing all three dictionaries right before
  deployment was not worth the risk.
- R-05 lists three dead keys, but `nav.activities` and `nav.plans` are unused too.
- The review did not catch the misspelled surname in kk/ru ("Жахселиков"), because `header.name`
  is never rendered and the error was only visible in the `<title>` — found later on the live site
  (T-14, commit `6e9e729`).
- The line numbers it cites (for example `index.html:27`, `translations.js:290`) refer to the
  pre-fix files in commit `e1e4b5e`.

## Changes made

Decisions recorded in `docs/05_ai_review.md` (3 accepted, 1 corrected, 1 rejected) and sent to
Bolt in exchange 4.

## Verification sources

- Code inspection of the four files before the fix (commit `e1e4b5e`) and the fix diff (`3af45b2`).
- WCAG 2.4.1 (Bypass Blocks), 3.3.1 (Error Identification); WAI-ARIA `role="alert"` and
  `aria-describedby`.
- Kazakh vowel harmony rule for the accusative suffix (-ды / -ді).
- Live-site measurement of the header height (`docs/evidence/live_checks_2026-12-06.txt`).
