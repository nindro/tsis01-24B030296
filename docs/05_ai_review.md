# AI workflow and agentic review

## Context given to the agent

Tools used:

| Stage | Tool | Model |
| --- | --- | --- |
| Implementation, refactoring, review, fixes | Bolt (bolt.new, project https://bolt.new/p/73479971) | Bolt's default agent; the model name was not shown in the UI |
| Live-site testing and documentation | Claude Code (Claude desktop app) | claude-opus-5-5 |

Context engineering — instead of a vague "make me a portfolio", every prompt gave the agent:

1. **Requirements:** the eight sections with their exact `data-section` values and content, the
   three languages, form behaviour, privacy rules (no phone/address)
   — see `docs/evidence/initial_prompt.txt`.
2. **Constraints:** pure static HTML + Tailwind via HTTPS CDN + vanilla JS, no build step, must
   run from `htdocs/` on Apache; inline SVG only; 375 px without horizontal scroll.
3. **Repository map:** the four files `index.html`, `style.css`, `translations.js`, `app.js`
   named explicitly in the refactoring prompt (`docs/evidence/second_prompt.txt`).
4. **Guardrails:** "keep `data-testid="lang-kk|ru|en"` and all 8 `data-section` attributes
   intact" repeated in every follow-up prompt.
5. **Review scope:** a read-only review ("Do NOT edit any files yet") of the four files against
   WCAG accessibility and keyboard navigation, security (XSS, input validation, secrets, HTTP
   links), 375 px responsiveness, the automated test markers, and maintainability / translation
   completeness, returning exactly five findings R-01 … R-05 with severity, file/line context and a
   proposed fix, so each could be accepted, corrected or rejected individually.

Exact review prompt: `docs/evidence/review_prompt.txt`. Full agent reply:
`docs/evidence/review_response.txt` (also in `ai/exchange-03.md`). The decisions were sent back in
the follow-up prompt visible in `docs/evidence/v3_review_fixes.png` (`ai/exchange-04.md`) and
applied in commit `3af45b2`. Each finding was verified by the author in the code and on the live
site (tests in `tests.csv`). The agent also reported no security issues (all dynamic text goes
through `textContent`, no secrets, no `http://` links); this matches the author's checks T-16 … T-18.

## Review findings

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | The skip link is an empty `<a>` with no text and a fixed dark focus style; give it localized text and a theme-aware focus box | accepted | Real accessibility defect: screen readers announced an empty link, and the hard-coded `bg-neutral-900` box did not follow the theme | `3af45b2` — `src/index.html` (`data-t="a11y.skipToContent"`), `src/translations.js` (`a11y` in kk/ru/en), `src/style.css` (`.skip-link:focus`); T-11 |
| R-02 | Form validation errors are not announced to screen readers; mark them `role="alert"`, give them ids and link each input with `aria-describedby` | accepted | Errors appeared visually only; NFR-03 requires announced, linked errors | `3af45b2` — `src/index.html` (3 inputs, 3 error `<p>`); T-07, T-12; `docs/evidence/v3_final_ally.png` |
| R-03 | Kazakh filter label "Жобаларді сүзгілеу" breaks vowel harmony; use "Жобаларды сүзгілеу" | accepted | Checked by the author against Kazakh vowel harmony: the back-vowel stem "жоба" takes "-ды", not "-ді" | `3af45b2` — `src/translations.js` (`kk.filters.label`); T-02 |
| R-04 | Sticky header (estimated by the agent at ~53 px) covers section headings on anchor navigation, and the scroll spy uses a magic `scrollY + 120` offset; add `main > section { scroll-margin-top: 5rem }` and compute the spy offset from the header's actual height *or* share one constant | corrected | Problem confirmed, but the proposal was narrowed: the author required a minimal pure JS/CSS fix with no external libraries and chose the measured-height variant only, dropping the shared-constant option — the agent's own height estimate was wrong (the header measures 57 px on the live site), which is exactly why a hard-coded value would drift | `3af45b2` — `src/style.css` (`main > section { scroll-margin-top }`), `src/app.js` (`headerOffset()`); T-13 |
| R-05 | Dead translation keys and hard-coded year (severity Low): `contact.sending`, `header.name`, `header.tagline` are never read in any language, and the footer hard-codes `2026` in HTML and in `footer.year`; delete the keys or use them, and drive the year from `new Date().getFullYear()` | rejected | Rejected for v1.0. The follow-up prompt summarised it as "out of scope for static htdocs hosting"; the more precise reason is that it has no visible or functional effect for visitors, the year is correct for 2026, and the author did not want another code change across all three dictionaries right before deployment. The clean-up stays in the backlog | No code change; decision in the follow-up prompt (`docs/evidence/v3_review_fixes.png`); keys still present in `src/translations.js`; backlog in `01_requirements.md` |

Summary: 3 accepted (R-01, R-02, R-03), 1 corrected (R-04), 1 rejected (R-05).

## Author's own findings after the review

| Finding | Action | Evidence |
| --- | --- | --- |
| Surname misspelled "Жахселиков" in kk/ru titles and header strings — not caught by the agent | Fixed by the author | `6e9e729`, T-14 → T-15 |
| Footer says "Built by hand" although the code was AI-generated | Logged as a content issue for the next release (src/ frozen for v1.0) | `src/translations.js` `footer.built`, 02_content_privacy.md |
| Beyond R-05: `nav.activities` and `nav.plans` are also unused, and Bolt inserted an `og:image` tag pointing to its default preview image | Logged for clean-up with R-05 | 01_requirements.md backlog |
| InfinityFree sets a `__test` cookie while the privacy text says no cookies are used by the site | Documented as a hosting limitation | 06_deployment.md, live check log |
