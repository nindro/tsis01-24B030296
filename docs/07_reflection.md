# Reflection (400-600 words)

## From first prompt to launch

I started with one long prompt to Bolt (`docs/evidence/initial_prompt.txt`). Instead of asking for
"a nice portfolio", I listed the eight sections with their exact `data-section` values, the
language-button selectors, the static-hosting constraint and the privacy rules. Bolt's first output
was already usable: four files, all sections, three languages and a validated contact form. It
removed the Vite starter on its own, which matched my "no build step" constraint.

The second iteration was a UI and accessibility pass: dark theme, project filters, scroll spy,
reading progress bar and a copy-handle button. The most useful step was the agentic review. I
asked the agent to number its findings, which made it easy to accept R-01 to R-03, correct R-04
and reject R-05. R-05 asked me to delete unused translation keys and compute the footer year. It
was correct but invisible to visitors, so I deferred it.

The biggest change from the first prompt was not visual. At the start I thought of the site as the
product; by the end the product was the site plus the evidence that each requirement had been met.

## What I verified

I did not trust the agent's statement that "all checks pass". After deployment I checked the live
site in a real browser: every `data-section`, every language with its `<html lang>` and title,
reload persistence, 375 px width, form errors and success text, theme, filters and anchor offsets.
I also checked the certificate and looked for `http://` assets. This found a defect that neither
Bolt nor the review noticed: my surname was spelled "Жахселиков" in Russian and Kazakh. A model
cannot know how a personal name is spelled, and the mistake was only visible in the browser tab
title, so it slipped past a quick visual check. I fixed it (commit 6e9e729) and retested.

The review also showed that generated Kazakh needs a native check: one vowel-harmony error in a
filter label survived the first version.

## Remaining limitations

- The contact form does not deliver messages; GitHub is the real channel.
- Tailwind comes from the Play CDN, which is not meant for production and makes the layout depend
  on a third party and on JavaScript.
- All text is inserted by JavaScript, so search engines and no-JS visitors see empty sections.
- On phones the section links are hidden; only language and theme buttons remain.
- InfinityFree's anti-bot check sets a `__test` cookie and blocks non-browser clients, which my
  privacy statement does not mention.
- The footer says "Built by hand", which is not accurate for AI-generated code.
- Automated tests ran in Chromium and one manual test in iOS Safari; Firefox was not checked.

## Next improvement

The next release should replace the Play CDN with a compiled, self-hosted Tailwind file and render
the default language directly into the HTML, so the page works without JavaScript and loads
faster. In the same release I would correct the footer wording, mention the host cookie in the
privacy statement, add a small mobile section menu with `data-testid="menu"`, and remove unused
translation keys. I would also write a short automated browser test (for example with Playwright)
for the grading markers, so every future change is checked in seconds instead of by hand.

The main lesson is that vibe coding moves the effort from writing code to specifying, reviewing
and verifying it. The agent produced a working site in minutes, but only my own testing on the
deployed site showed whether it was correct.
