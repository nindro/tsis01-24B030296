# Project memory

## Product intent & audience

- Personal portfolio site for Yernat Zhaxelekov (Ернат), Informational Systems student at KBTU (Almaty), focused on Software Engineering, DevOps, Backend Systems, Hardware/Linux infrastructure.
- Inspired by karpathy.ai and mihaileric.com: single-page, content-first minimalist portfolio.
- Audience: recruiters, internship reviewers, peers; must look professional and safe for public sharing.

## Brand personality & voice

- Minimalist, engineering-focused, understated confidence — close to Karpathy's plain-text aesthetic.
- Trilingual (Kazakh `kk`, Russian `ru`, English `en`) with fully natural translations; no leftover English when KZ/RU selected.

## Visual design & UX direction

- Clean modern minimalist: generous whitespace, single-column reading flow, subtle hover/scroll transitions, prefers-reduced-motion respected.
- Semantic HTML (`header/nav/main/section/footer`), high contrast, visible keyboard focus outlines.
- Inline SVG / CSS visuals preferred; no external image dependencies.
- No horizontal scroll at 375px; language buttons always visible in top navbar (no hamburger needed).
- Subtle scroll-in animations for sections.

## Decisions, constraints & rationale

- Pure static site: vanilla HTML5 + Tailwind via HTTPS CDN + vanilla JS; no backend, no build step — deploys directly to Apache `htdocs/`.
- Files: `index.html`, `style.css`, `translations.js` (structured dictionary), `app.js`. Vite scaffolding was removed.
- i18n: switch buttons use exact `data-testid="lang-kk|lang-ru|lang-en"`; switching updates all text, `<title>`, `<html lang>`, and persists choice in `localStorage`.
- 8 required sections with exact `data-section` attributes: intro, education, subjects, activities, projects, plans, contact, privacy.
- Contact: GitHub link `https://github.com/nindro`; client-side validated form (Name, Email, Message) with localized validation messages and local-only confirmation (no backend send). No phone or address anywhere on the site.
- Privacy statement included: no trackers, no third-party cookies, only `localStorage` for language; content curated for public safety; project descriptions avoid private links/keys.
- Verified programmatically that all translation keys exist across all three languages.

## Open questions & assumptions

- Assume Zhezkazgan school (#13) → KBTU education timeline is current and should stay chronological.
- GitHub link is a placeholder; real repo links/socials may be added later.
- Form submission is currently a local confirmation only — a backend or form service would be needed for real messages.
- Dark mode not yet requested or implemented; may be a future ask.