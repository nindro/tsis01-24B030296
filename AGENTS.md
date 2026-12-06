# Agent instructions

Instructions for any AI coding agent (Bolt, Claude Code, Copilot, etc.) that edits this repository.

## Scope

- `src/` holds the live website: `index.html`, `style.css`, `translations.js`, `app.js`. It is a
  static single page uploaded unchanged to InfinityFree `htdocs/`. Keep it static: no backend, no
  build step, no package manager, no bundler.
- `docs/`, `ai/` and `submission/` hold the course documentation. Markdown and CSV are the sources;
  the PDFs in `submission/` are built from them and must say the same thing.
- Do not add features listed as out of scope in `docs/01_requirements.md` (accounts, database,
  server-side mail, analytics) without the author's decision.

## Commands

```bash
# local preview
cd src && python3 -m http.server 8000
# quick checks before upload
grep -n 'http://' src/*.html src/*.css src/*.js        # must print nothing (except SVG xmlns)
grep -c 'data-section=' src/index.html                   # must be 8
grep -o 'data-testid="lang-[a-z]*"' src/index.html       # lang-kk, lang-ru, lang-en
```

There is no automated test runner; tests are run in a real browser and logged in `docs/tests.csv`.

## Conventions

- Never rename or remove `data-testid="lang-kk|lang-ru|lang-en"` or any of the eight
  `data-section` values (`intro`, `education`, `subjects`, `activities`, `projects`, `plans`,
  `contact`, `privacy`). If the language buttons ever move into a mobile menu, its toggle must have
  `data-testid="menu"`.
- All visible text lives in `src/translations.js` under the same key in `kk`, `ru` and `en`.
  Add every new key to all three languages. Markup refers to keys with `data-t`, `data-t-placeholder`
  and `data-t-aria`.
- Switching language must update `<html lang>`, `document.title` and `localStorage["portfolio-lang"]`.
- Colours come from CSS variables in `style.css` (`:root` and `html.dark`); do not hard-code colours
  in markup.
- Inline SVG only for icons, with `aria-hidden="true"` when decorative. Every `<img>` needs `alt`.
- Every URL and asset must be HTTPS. No trackers, cookies or third-party scripts beyond Tailwind CDN.
- Spelling of the author's name: **Yernat Zhaxelekov** / **Ернат Жакселеков** (kk and ru).
- Public repository: never commit passwords, API keys, tokens, hosting credentials, phone numbers,
  home address, grades or documents.
- Commit messages follow Conventional Commits (`feat(ui): …`, `fix(i18n): …`). The author makes
  all commits; agents only edit files.

## Acceptance criteria

A change is done when, on the deployed HTTPS site, in all three languages:

1. The three language buttons are visible on desktop and at 375 px, and each click changes all
   text, `<html lang>` and the title (AC-01, AC-02, AC-03).
2. All eight `data-section` blocks are present and the page has no horizontal scroll at 375 px
   (AC-04, AC-05).
3. The contact form shows localized errors for invalid input and a localized success message for
   valid input, without sending data (AC-06, AC-07).
4. Theme, filters, skip link and anchor offsets behave as in AC-08 … AC-12.
5. No `http://` assets, no missing files, no secrets, and the console shows no errors.

The full list is in `docs/requirements.csv`; each AC has at least one row in `docs/tests.csv`.
