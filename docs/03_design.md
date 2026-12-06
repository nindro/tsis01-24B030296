# Design

## Sitemap and wireframes

The site is one page (`index.html`) with eight anchored sections. Editable Mermaid sources:

| Diagram | File |
| --- | --- |
| Sitemap | [diagrams/sitemap.mmd](diagrams/sitemap.mmd) |
| Desktop wireframe (≥ 768 px) | [diagrams/wireframe_desktop.mmd](diagrams/wireframe_desktop.mmd) |
| Mobile wireframe (375 px) | [diagrams/wireframe_mobile.mmd](diagrams/wireframe_mobile.mmd) |

Desktop: sticky header with logo, five nav links (About, Education, Coursework, Projects, Contact),
theme button and KZ/RU/EN buttons; a single centred column (max-width 48 rem) with the sections
in order; a 2-px reading progress bar on top. Mobile: the nav links are hidden (`hidden md:flex`)
but the theme and language buttons stay in the header, so no hamburger menu and no
`data-testid="menu"` is needed; card grids collapse to one column and filter pills wrap.

All five diagrams were parsed and rendered with Mermaid 11 on 2026-12-06 without errors; the
rendered images are in `submission/01_Report.pdf`.

## UML diagrams

| Diagram | File | Shows |
| --- | --- | --- |
| Use case | [diagrams/usecase.mmd](diagrams/usecase.mmd) | Actors (visitor, recruiter, keyboard/screen-reader user) and UC1–UC7 with «include» relations |
| Component | [diagrams/component.mmd](diagrams/component.mmd) | The four files in `htdocs/`, the modules inside `app.js`, Tailwind CDN, localStorage and GitHub |

Mermaid has no native UML use-case type, so the use-case diagram uses flowchart shapes
(stadium = actor, circle = use case, dotted arrow = «include»).

## Architecture and page structure

Static client-side architecture, no server code:

```
Browser ──HTTPS──> InfinityFree htdocs/
                     index.html       markup + data-t keys
                     style.css        theme tokens, components
                     translations.js  { en, ru, kk } dictionary
                     app.js           behaviour (IIFE, no globals except `translations`)
        ──HTTPS──> cdn.tailwindcss.com (utility classes, compiled in the browser)
```

`index.html` uses landmarks `header > nav`, `main > section × 8`, `footer`. Static text nodes are
empty in the HTML and filled by `app.js` from keys (`data-t="intro.heading"`). Repeated content
(coursework cards, activities, projects, plans, filter pills) is rendered by small functions
(`renderSubjects`, `renderProjects`, …) from arrays in the dictionary, using `textContent` only
(no `innerHTML`), which avoids injection.

## Navigation

- Header links jump to `#intro`, `#education`, `#subjects`, `#projects`, `#contact`.
- `main > section { scroll-margin-top: 5rem }` keeps headings below the 57-px sticky header (R-04).
- Scroll spy: on scroll/resize, the last section whose `offsetTop` is above
  `scrollY + header height + 70` gets `.nav-active`.
- A skip link (first focusable element) jumps to `#main`; its text is localized (R-01).
- Activities and Plans are reached by scrolling; they have no nav link to keep the header short.

## Language switching

1. Initial language: `localStorage["portfolio-lang"]` → else `navigator.language` (kk / ru) → else en.
2. `setLang(lang)` stores the choice and calls `applyStaticText()`, which fills `[data-t]`,
   `[data-t-placeholder]`, `[data-t-aria]` and `[data-nav]`, sets `document.title` and
   `<html lang>` from `meta.htmlLang`, then re-renders lists and filters.
3. Language buttons get `aria-pressed` and an active style.
4. Validation messages are read from the dictionary at validation time, so errors appear in the
   current language.

Terminology is kept consistent: tech names (DevOps, Docker, Kafka …) stay in English in all
languages; school and university names use the official form in each language.

## Storage

| Key | Values | Purpose |
| --- | --- | --- |
| `portfolio-lang` | `kk` / `ru` / `en` | Remember language |
| `portfolio-theme` | `light` / `dark` | Remember theme (an inline script in `<head>` applies it before paint to avoid a flash) |

Nothing else is stored. All `localStorage` calls are wrapped in `try/catch`, so the site still works
when storage is blocked (it falls back to browser language / `prefers-color-scheme`). The contact
form stores and sends nothing.

## Design decisions and trade-offs

### D1 — One static page with a JavaScript dictionary instead of three HTML copies or a backend

- **Chosen:** single `index.html` + `translations.js`; JavaScript swaps text in place.
- **Alternatives:** (a) three static pages `/kk/`, `/ru/`, `/en/`; (b) PHP with server-side i18n on
  InfinityFree.
- **Pros:** one place per string (NFR-06), instant switching without reload, language persists,
  trivial upload to `htdocs/`, no server code to secure.
- **Cons:** text is not in the initial HTML, so search engines and no-JS visitors see empty
  sections; the page depends on JavaScript; only one URL, so a language cannot be shared as a link.
- **Why acceptable:** the audience uses modern browsers, SEO is not a goal for a course
  portfolio, and the grading script runs a real browser.

### D2 — Tailwind Play CDN plus own CSS variables instead of a build step

- **Chosen:** `<script src="https://cdn.tailwindcss.com">` for layout utilities; colours and
  components in `style.css` via CSS variables (`:root` and `html.dark`).
- **Alternatives:** compile Tailwind with the CLI and upload a static CSS file; or write all CSS
  by hand.
- **Pros:** no Node toolchain, matches the "upload as is" constraint; theme switching is one class
  on `<html>`; contrast values live in one place.
- **Cons:** ~100 KB+ script downloaded and run on each visit, styles flash briefly on slow
  networks, a console warning says the CDN is not for production, and the site depends on a third
  party being available.
- **Mitigation / next step:** self-host a compiled Tailwind CSS file (backlog).

### D3 — Language buttons always visible instead of a hamburger menu

- **Chosen:** keep KZ/RU/EN (and theme) in the header at every width; hide only the section links
  on small screens.
- **Pros:** language is reachable in one tap on every screen; satisfies the grading selectors
  without `data-testid="menu"`; less JavaScript.
- **Cons:** no section navigation on phones; header space is tight (verified: 375 px, no overflow).

### D4 — Client-only contact form instead of a mail backend

- **Chosen:** validate and confirm in the browser, state clearly that nothing is sent.
- **Pros:** no personal data collected or stored, no spam handling, no SMTP credentials on free
  hosting.
- **Cons:** messages are not delivered; GitHub is the real channel.

## Reused components

| Component | Where | License |
| --- | --- | --- |
| Tailwind CSS Play CDN | `<head>` of index.html | MIT |
| Feather moon and copy icons | theme button, copy button | MIT |
| Lucide sun icon | theme button | ISC |
| Octicons GitHub mark | contact link | MIT (logo is a GitHub trademark) |

Details and owners: [../LICENSES.md](../LICENSES.md).
