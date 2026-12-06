# TSIS #01 personal website

## Student

| Field | Value |
| --- | --- |
| Student ID | 24B030296 |
| Name | Yernat Zhaxelekov (Ернат Жакселеков) |
| Group | Tue, 13 - 16 |
| Programme | Information Systems, Kazakh-British Technical University (KBTU), Almaty |

## Links

| What | URL |
| --- | --- |
| Live site (HTTPS) | https://nindro.free.nf |
| Repository | https://github.com/nindro/tsis01-24B030296 |
| Vibe-coding project (Bolt) | https://bolt.new/p/73479971 |
| Release tag | `v1.0` |

## Scope

A static, single-page, trilingual (Kazakh / Russian / English) personal portfolio that presents:
introduction, education, completed coursework, activities, projects, future plans, a safe contact
section and a privacy statement. The site is built with plain HTML, Tailwind CSS (HTTPS Play CDN)
and vanilla JavaScript, with no backend and no build step, so the four files in `src/` are uploaded
as they are to the InfinityFree `htdocs/` folder.

In scope: language switching with persisted choice, dark/light theme, project filtering, scroll spy
and reading progress bar, client-side validated contact form, keyboard and screen-reader support,
375 px mobile layout.

Out of scope: accounts/login, a database, server-side mail delivery, analytics, a CMS.
Full requirements: [docs/01_requirements.md](docs/01_requirements.md) and
[docs/requirements.csv](docs/requirements.csv).

## How to run

The site needs no installation or build.

```bash
cd src && python3 -m http.server 8000
```

Then open http://localhost:8000 (local preview only; the public site is HTTPS). Opening
`src/index.html` directly from disk also works, but `localStorage` may be disabled for `file://`
in some browsers.

Deploy: upload `index.html`, `style.css`, `translations.js` and `app.js` from `src/` to `htdocs/`
in the InfinityFree file manager (see [docs/06_deployment.md](docs/06_deployment.md)).

Acceptance criteria and the test log are in [docs/04_testing.md](docs/04_testing.md) and
[docs/tests.csv](docs/tests.csv).

## Repository map

```
README.md            this file
AGENTS.md            rules for AI agents working in this repo
LICENSES.md          third-party code, icons and services
submission.json      machine-readable submission data
src/                 website files exactly as uploaded to htdocs/
  index.html         markup, 8 data-section blocks, language buttons
  style.css          theme tokens and component styles
  translations.js    kk / ru / en dictionary
  app.js             i18n, theme, filters, scroll spy, form validation
docs/
  01_requirements.md … 08_checkpoints.md   task documents T1–T8
  requirements.csv   FR / NFR / US / AC backlog
  tests.csv          test log (every AC covered)
  diagrams/          Mermaid sources: sitemap, use case, component, wireframes
  evidence/          prompts, first AI output, screenshots, live-check log
ai/                  exchange-01.md … exchange-06.md (AI exchanges)
submission/          01_Report.pdf, 02_Source.txt, 03_AI_Evidence.pdf, 04_Demo.txt, 05_presentation.pptx
```

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.

> In submission.json, `group` must be exactly one of: `Tue, 13 - 16`, `Tue, 16 - 19`, `Thu, 14 - 17`.
