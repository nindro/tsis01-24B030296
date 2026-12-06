---
id: 1
date: 2026-12-06
tool: Bolt (bolt.new), project https://bolt.new/p/73479971
model: Bolt default agent (model name not shown in the Bolt UI)
stage: implementation
---
## Prompt summary

First generation of the whole site. The prompt gives the design references (karpathy.ai,
mihaileric.com), the technical constraints (pure static HTML + Tailwind HTTPS CDN + vanilla JS,
no build step, must run from `htdocs/`), the exact grading selectors (`data-testid="lang-*"`,
eight `data-section` values), the content of every section, the contact-form behaviour and the
accessibility / 375 px rules.

## Exact prompt

Saved verbatim in `docs/evidence/initial_prompt.txt`:

```text
Create a clean, modern, minimalist personal portfolio website inspired by andrej karpathy (karpathy.ai) and mihail eric (mihaileric.com).
TECHNICAL & ARCHITECTURE REQUIREMENTS (CRITICAL):

    Pure static frontend using vanilla HTML5, Tailwind CSS (via HTTPS CDN), and vanilla JavaScript. No backend, no build step required — all files must work directly when uploaded to a static htdocs/ folder on Apache hosting.
    Include <meta charset="utf-8">, <meta name="viewport" content="width=device-width, initial-scale=1.0">, and a meaningful <title>.
    Full trilingual support: Kazakh (kk), Russian (ru), and English (en) stored in a clean structured JS translation dictionary (translations.js).
    Language switcher requirements (MUST match exact selectors):
        Every main view/header must contain visible language buttons with exact attributes: <button data-testid="lang-kk">KZ</button> <button data-testid="lang-ru">RU</button> <button data-testid="lang-en">EN</button>
        If placed inside a mobile hamburger menu on small screens, the mobile menu toggle button MUST have data-testid="menu". Even better: keep the 3 language buttons visible directly in the top navbar on both desktop and 375px mobile screens so they are always accessible.
        Clicking a language button must dynamically update all visible text on the page, update <title>, save the choice in localStorage, and update <html lang="kk"> / <html lang="ru"> / <html lang="en">.
    Content sections (MUST include all 8 sections with exact data-section attributes):
        <section data-section="intro"> — Short introduction: Yernat Zhaxelekov (Ернат), Informational Systems student at KBTU (Almaty, Kazakhstan), focused on Software Engineering, DevOps, Backend Systems, and Hardware/Linux infrastructure.
        <section data-section="education"> — Chronological timeline: Studied in Общеобразовательная Школа №13 in city of Zhezkazgan, currently am studying in Kazakh-British Technical University (KBTU)
        <section data-section="subjects"> — Completed university coursework portfolio with concise descriptions: Web Development (Angular, TypeScript, Django REST Framework), Object-Oriented Programming (Java, UML), Computer Networks & IT Infrastructure (Cisco IOS, VLANs, OSPF, NAT/PAT), System Design & HighLoad Architecture (Kafka, ClickHouse, Saga pattern, CAP theorem).
        <section data-section="activities"> — Hobbies, achievements & extracurriculars: building and troubleshooting custom desktop PCs, self-hosting home lab services (Docker, Tailscale, Immich), retro console hardware restoration & emulation, and studying Mandarin Chinese.
        <section data-section="projects"> — Selected engineering projects with tech stack tags and safe public descriptions (no private links/keys):
            Full-Stack PC Component Marketplace (PostgreSQL, Redis, MinIO, TypeScript)
            Automated CI/CD & Infrastructure Pipeline (GitLab Runner, Docker, systemd, Blue-Green deployment)
            Self-Hosted Home Photo & Media Server (Linux, Docker, Tailscale, Immich)
            Distributed Consensus & Saga Orchestration Prototypes (Python Raft prototype, Java Saga checkout)
        <section data-section="plans"> — Future academic and career plans: completing upcoming university coursework including iOS & Swift development, securing a student internship in DevOps / Backend, and deepening expertise in cloud-native infrastructure.
        <section data-section="contact"> — Safe contact section with GitHub link placeholder (
        https://github.com/nindro
        ), and a client-side validated contact form (Name, Email, Message with localized validation messages in KK/RU/EN and graceful feedback without a backend). Do NOT include any phone number or home address.
        <section data-section="privacy"> — Concise Privacy & Ethics Statement explaining that no personal trackers or third-party cookies are used, only localStorage for language preference, and all personal details are intentionally curated for public safety.
    Accessibility & Responsive Design:
        Zero horizontal scrolling at 375px viewport width (test all grids, tables, and navbars).
        High contrast, semantic HTML (<header>, <nav>, <main>, <section>, <footer>), keyboard focus outlines, and meaningful alt attributes on any SVG/image elements (prefer clean inline SVGs or CSS visuals to avoid broken external image links).
        Subtle, tasteful hover/scroll transitions. Ensure every single string in Kazakh, Russian, and English is natural, grammatically accurate, and completely translated with zero leftover English text when KZ or RU is selected.
```

## Complete response

Saved verbatim in `docs/evidence/first_output.txt` (Bolt's chat reply; the generated files are in
commit `c1c2a7e`):

```text
I'll build this as a pure static site (HTML + Tailwind CDN + vanilla JS, no backend — as you specified). Let me first check the existing project files.

The project is a bare Vite starter, but you need a pure static site with no build step — so I'll replace the scaffolding with plain `index.html`, `translations.js`, `app.js`, and `style.css` that work when uploaded directly to `htdocs/`.

Now the HTML — all 8 sections, always-visible language buttons in the top bar, and semantic markup.

Now the JavaScript for language switching and rendering, plus the stylesheet.

Cleaning up two details and verifying everything loads.

The edit left `clearFormFeedback` outside the form scope — fixing it back inside.

All content checks pass. Removing the now-unneeded build setup so the project is purely static.

Your portfolio site is ready — a clean, Karpathy-style minimalist single page with just five files, no build step needed. Upload `index.html`, `style.css`, `translations.js`, and `app.js` straight to your `htdocs/` folder and it works.

What it includes:

- **Three languages (KZ / RU / EN)** — buttons stay visible in the top bar at all times, including on 375px phones (no hamburger menu needed, so no `data-testid="menu"` was required). Switching updates every text on the page, the browser tab title, and remembers your choice for next visit.
- **All 8 sections** — About, Education (school in Zhezkazgan → KBTU timeline), Coursework (4 cards with tech tags), Activities, Projects (4 cards with tech stacks), Plans, Contact, and Privacy & Ethics statement.
- **Contact form** — validates Name, Email, and Message with localized error messages in all three languages, shows a friendly confirmation, and since there's no backend it simply confirms locally without sending data anywhere. Your GitHub link points to `github.com/nindro`; no phone or address anywhere.
- **Design & accessibility** — semantic HTML, keyboard focus outlines, subtle scroll-in animations (respecting reduced-motion settings), a language-aware title per language, and a layout that stays within screen width on phones. I verified programmatically that every translated string exists in all three languages with none missing.

One note: the language switcher test attributes (`data-testid="lang-kk"` etc.) and `data-section` markers are all in place exactly as you specified, so any automated checking of those selectors will pass.
```

## Output used

- All four files: `index.html`, `style.css`, `translations.js`, `app.js` (commit `c1c2a7e`).
- Structure: single page, eight sections, dictionary-based i18n, client-side form validation.
- Decision to keep the language buttons visible at 375 px instead of a hamburger menu (became D3).

## Problems found

- Bolt left its own `.bolt/` folder (`config.json`, `memory.md`) inside the project; it is not part
  of the website and was removed from `src/` in commit `e1e4b5e`.
- The skip link was an empty `<a>` without text (found later in review, R-01).
- Form errors were not announced to screen readers (R-02).
- The Kazakh filter label and the Cyrillic surname were not checked by the agent; the surname
  spelling was wrong in kk/ru (found on the live site, fixed in `6e9e729`).
- The reply claims "any automated checking of those selectors will pass" — a claim, not evidence;
  it was verified separately on the live site (T-06).
- The footer text says "Built by hand", which is inaccurate for generated code.

## Changes made

- Kept the generated code as the iteration 1 baseline (commit `c1c2a7e`).
- Saved the exact prompt, the reply and a screenshot (`docs/evidence/v1_initial.png`).

## Verification sources

- `docs/evidence/v1_initial.png` — RU version rendered in the browser.
- Live checks T-01 … T-06 (`docs/tests.csv`, `docs/evidence/live_checks_2026-12-06.txt`).
- Course requirements: TSIS #01 Submission Guide, "Website rules for automated checks".
