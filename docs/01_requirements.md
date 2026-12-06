# Requirements baseline

The machine-readable backlog with stable IDs is [requirements.csv](requirements.csv)
(10 FR, 8 NFR, 9 US, 12 AC, iterations 1 and 2). This file explains it.

## Target audience

1. **Recruiters and internship coordinators** (DevOps / backend roles in Almaty) who want a quick
   overview of skills and projects, often on a phone.
2. **KBTU teachers and classmates** who check the TSIS #01 deliverable and may read in Kazakh,
   Russian or English.
3. **Friends and the wider community** in Kazakhstan, for whom Kazakh or Russian is the first
   language.

## User goals

| Audience | Goal |
| --- | --- |
| Recruiter | See education, coursework and projects in under a minute; find a safe way to make contact. |
| Teacher | Verify that the required content, three languages, accessibility markers and HTTPS are in place. |
| Any visitor | Read the site in their own language, on any screen size, with keyboard or mouse. |

## Scope

In scope (single static page):

- Sections: intro, education, subjects, activities, projects, plans, contact, privacy (FR-04).
- Language switching kk / ru / en with persisted choice and `<html lang>` updates (FR-01 … FR-03).
- Client-side validated contact form and GitHub link, no private contact data (FR-05, FR-06).
- Iteration 2 enhancements: theme toggle, project filters, scroll spy, progress bar, skip link
  (FR-07 … FR-10).

## Constraints

- Hosting: InfinityFree free plan, static files in `htdocs/`, free subdomain `nindro.free.nf`,
  HTTPS only. No paid hosting or domain.
- Built with a vibe-coding platform (Bolt, free tokens only); no paid subscription.
- No build step: plain HTML, Tailwind via HTTPS CDN, vanilla JavaScript.
- Automated grading markers: `data-testid="lang-kk|lang-ru|lang-en"`, eight `data-section` values,
  `<meta charset="utf-8">`, viewport meta, meaningful `<title>`, no horizontal scroll at 375 px.
- Public repository: no secrets or private personal data.
- Deadline: 6 December 2026, 23:59 (UTC+5).

## Risks

| ID | Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- | --- |
| RK-01 | AI-generated Kazakh/Russian text is ungrammatical or misspells names | High | Medium | Author reviews every string; found and fixed the surname spelling (commit 6e9e729) and a Kazakh case ending (R-03). |
| RK-02 | Generated code removes or renames the grading markers | Medium | High | Guardrails in every prompt; checks in AGENTS.md; live DOM check (docs/evidence/live_checks_2026-12-06.txt). |
| RK-03 | Oversharing personal data | Medium | High | Content classification in 02_content_privacy.md; no phone, address, grades or photos. |
| RK-04 | Free hosting outage or anti-bot page blocks checks | Medium | Medium | Source in GitHub as backup; documented in 06_deployment.md. |
| RK-05 | Mixed content or broken assets after upload | Low | High | Only HTTPS CDN; all four files uploaded flat to `htdocs/` and checked in the browser. |
| RK-06 | Tailwind Play CDN unavailable or slow | Low | Medium | Accepted; theme colours and key layout live in own `style.css`. |

## Exclusions

- Login, registration or any restricted area (`has_auth: false`).
- Database, server-side form delivery, e-mail sending (design decision D4).
- Analytics, cookies set by the site, third-party embeds.
- Photos of the author or other people, certificates, grades.
- Additional languages beyond kk / ru / en.

## Backlog and iterations

Priority: high = must for submission, medium = should, low = could.

### Iteration 1 — MVP (6 Dec 2026, commit `c1c2a7e`)

| Item | Priority | Status |
| --- | --- | --- |
| FR-01, FR-02, FR-03 language switching | high / high / medium | Done |
| FR-04 eight sections | high | Done |
| FR-05 contact form validation | high | Done |
| FR-06 GitHub link | medium | Done (copy button added in iteration 2) |
| NFR-01, NFR-02, NFR-04, NFR-05, NFR-06 | high / medium | Done |

### Iteration 2 — UI/UX and accessibility (6 Dec 2026, commits `e1e4b5e`, `3af45b2`, `6e9e729`)

| Item | Priority | Status |
| --- | --- | --- |
| FR-07 theme toggle | medium | Done (`e1e4b5e`) |
| FR-08 project filters | low | Done (`e1e4b5e`) |
| FR-09 scroll spy, progress bar, anchor offset | low | Done (`e1e4b5e`, offset fixed in `3af45b2`) |
| FR-10 localized skip link | medium | Done (`3af45b2`, R-01) |
| NFR-03 accessible form errors | high | Done (`3af45b2`, R-02) |
| NFR-07, NFR-08 | medium | Done |
| Surname spelling defect in kk/ru | high | Fixed (`6e9e729`) |

### Remaining backlog (not planned for v1.0)

- Self-host a compiled Tailwind CSS file instead of the Play CDN.
- Mobile section menu (`data-testid="menu"`) for the five nav links hidden below 768 px.
- Remove unused translation keys and compute the footer year (R-05, rejected for v1.0), and
  remove the Bolt `og:image` reference.
