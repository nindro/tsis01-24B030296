# Content, privacy and ethics

## Content inventory (kk, ru, en)

All strings live in `src/translations.js`; every key exists in all three languages.

| Section (`data-section`) | Content | kk | ru | en | Source / owner |
| --- | --- | --- | --- | --- | --- |
| intro | Greeting, programme and university, interests | yes | yes | yes | Author's facts; wording drafted by Bolt, reviewed by author |
| education | School No. 13 (Zhezkazgan) → KBTU (Almaty), no years or grades | yes | yes | yes | Author |
| subjects | 4 completed courses with short descriptions and tech tags | yes | yes | yes | Author's course list |
| activities | PC building, home lab, retro consoles, Mandarin | yes | yes | yes | Author |
| projects | 4 projects with tech tags and category, no links to private repos | yes | yes | yes | Author |
| plans | iOS/Swift course, DevOps/backend internship, cloud-native | yes | yes | yes | Author |
| contact | GitHub link, copy-handle button, client-only form | yes | yes | yes | Author |
| privacy | Statement on trackers, storage and curated data | yes | yes | yes | Author |
| UI text | Nav, theme labels, filter pills, skip link, form errors, footer | yes | yes | yes | Bolt, reviewed |
| Metadata | `<title>` and `<html lang>` per language | yes | yes | yes | Bolt, surname corrected by author |

Non-text items: no photographs, no certificates. Icons (moon, sun, copy, GitHub mark) are inline
SVG; owners and licenses are in [../LICENSES.md](../LICENSES.md).

## Public / private / omitted

| Personal detail | Class | Where / why |
| --- | --- | --- |
| Full name (Yernat Zhaxelekov / Ернат Жакселеков) | Public | Title, footer; needed to identify the portfolio |
| University (KBTU), programme, city (Almaty) | Public | Intro, education |
| Previous school (No. 13) and city (Zhezkazgan) | Public | Required content; no years given |
| Completed courses, hobbies, projects, plans | Public | Required content |
| GitHub username `nindro` | Public | Only contact channel |
| Student ID 24B030296 | Public in repo only | Required by the course for the repository name; not shown on the site |
| E-mail address | Private | Not on the site; the form does not need it |
| Phone number, home address | Omitted | Course rule and personal safety |
| Grades, GPA, documents, certificates | Omitted | Course rule |
| Photos of the author or others | Omitted | Avoids consent and oversharing issues |
| Date of birth, exact study years | Omitted | Not needed; reduces profiling |
| Hosting/GitHub credentials | Private | Never in repo or on site |

## Permissions

No other person is named, quoted or photographed on the site, so no third-party permission is
needed. "Friends' machines" in the activities text names nobody. School and university names are
public institutions used only as facts.

## Risk assessment: oversharing, copyright, false claims, bias, account security

| Risk | Assessment | Action |
| --- | --- | --- |
| Oversharing | Hometown + school + university could help profile the author. | No years, no photos, no phone/address; the home-lab text names no services, IPs or domains. |
| Copyright | Icons are MIT/ISC; Tailwind is MIT; no copied text or images. The `og:image` tag points to Bolt's default preview image. | Licenses listed in LICENSES.md; the og:image reference is a candidate for removal. |
| False claims | AI wrote descriptions from short notes, which can inflate experience. The footer says "Built by hand", but the code was generated with Bolt. | Author checked that every project and course exists as described. The footer wording is logged as a known content issue to correct in the next release (src/ is frozen for v1.0); README, LICENSES and this report state the AI use openly. |
| Bias in generated text | AI tends toward promotional tone and English loanwords in kk/ru; one Kazakh case ending was wrong ("Жобаларді" → "Жобаларды", R-03). | Author reviewed all three languages; tech terms (DevOps, Software Engineering) kept in English on purpose. |
| Account security | Bolt, GitHub and InfinityFree accounts could leak via screenshots or commits. | No credentials in repo or history; the htdocs screenshot shows only file names; 2FA recommended on GitHub. |
| Hosting cookie | InfinityFree adds a `__test` cookie for bot protection (found during live checks). | The site's own code sets no cookies; the privacy text should mention the host cookie in the next release. |

## Contact method

The only public channel is the GitHub profile https://github.com/nindro (link and copy-handle
button). The contact form validates input in the browser and shows a confirmation, but it sends
nothing and stores nothing; the success text says so in all three languages. No e-mail address,
phone or address is published.
