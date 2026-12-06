---
id: 4
date: 2026-12-06
tool: Bolt (bolt.new), project https://bolt.new/p/73479971
model: Bolt default agent (model name not shown in the Bolt UI)
stage: debugging
---
## Prompt summary

Apply the review decisions: fix the defects R-01, R-02, R-03 as proposed, fix R-04 (headings hidden
under the sticky header, wrong scroll-spy offset) with a minimal pure JS/CSS approach, skip R-05,
and keep all grading markers intact.

## Exact prompt

As shown at the top of `docs/evidence/v3_review_fixes.png`:

```text
Apply fixes for R-01, R-02, and R-03 exactly as proposed. For R-04, use a minimal pure-JS/CSS approach without external libraries. Ignore R-05 (rejected as out of scope for static htdocs hosting). Keep all data-testid and data-section attributes intact.
```

## Complete response

Bolt's reply (the first part is visible in `docs/evidence/v3_review_fixes.png`; the R-04 line is
below the visible area and was copied from the Bolt chat; the collapsed "Thoughts" block and the
"Plan 5/5" checklist were not expanded):

```text
I'll apply R-01 through R-04 now, keeping all test markers intact.

Plan 5/5

All four fixes are applied and verified; R-05 was skipped as you decided.

- R-01 — The skip link now reads "Skip to main content" (in Kazakh, Russian, or English depending
  on the selected language) and its focus box uses the theme colors, so it's clearly visible in
  both light and dark mode.
- R-02 — Form validation messages are now announced to screen readers: each error is marked to be
  spoken the moment it appears, and each input is explicitly linked to its error message.
- R-03 — Corrected the Kazakh filter label to the proper form "Жобаларды сүзгілеу".
- R-04 — Clicking a nav link now lands the section heading below the sticky header instead of
  underneath it, and the scroll-spy highlight uses the header's real measured height rather than a
  guessed number.
```

## Output used

Commit `3af45b2` ("fix(review): apply R-01 through R-04 accessibility and layout fixes"):

- `index.html`: skip link `data-t="a11y.skipToContent"` + `.skip-link`; inputs get
  `aria-describedby`; error `<p>` elements get ids and `role="alert"`.
- `translations.js`: `a11y.skipToContent` in kk/ru/en; `kk.filters.label` corrected.
- `style.css`: `.skip-link:focus` uses `--accent`; `main > section { scroll-margin-top: 5rem }`.
- `app.js`: `headerOffset()` = header height + 70 instead of a fixed 120 px.

## Problems found

- "Applied and verified" is Bolt's own claim; it was re-checked by hand and later on the live site.
- No regression in the grading markers (checked: 8 sections, 3 language buttons).
- Still not caught: the surname misspelling in kk/ru (fixed by the author in `6e9e729`).

## Changes made

Accepted the patch as is; saved `v3_review_fixes.png` and `v3_final_ally.png` as evidence.

## Verification sources

- Commit `3af45b2` diff.
- `docs/evidence/v3_final_ally.png` (form after R-02).
- Live checks T-11, T-12, T-13, T-02 (`docs/tests.csv`, `docs/evidence/live_checks_2026-12-06.txt`).
