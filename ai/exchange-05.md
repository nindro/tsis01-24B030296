---
id: 5
date: 2026-12-06
tool: Claude Code (Claude desktop app, Code tab)
model: claude-opus-5-5
stage: planning
---
## Prompt summary

Plan and produce the remaining TSIS #01 deliverables (root files, docs T1–T8, diagrams, AI
exchanges, submission package) from the specification PDFs, the existing code in `src/` and the
evidence in `docs/evidence/`, without modifying `src/` and without running any git commands.

## Exact prompt

```text
Read all specification PDFs and inspect the existing codebase in src/ and files in docs/evidence/.
CRITICAL GIT RULE: Do NOT run any git commands (no git add, git commit, git push, git tag, or git config), and do NOT add any Co-Authored-By trailers anywhere. Only create/edit files on disk; I will handle all git commits and pushes manually.
Do NOT modify src/ (the live site is already deployed at https://nindro.free.nf and verified).

Create and populate all remaining required deliverables for TSIS01 strictly following the exact filenames, schemas, and counts in the spec:
1. Root files: README.md, AGENTS.md, LICENSES.md, and submission.json (StudentID: 24B030296, Group: Tuesday 13:00-16:00, Author: Yernat Zhaxelekov, Live URL: https://nindro.free.nf, Bolt URL: https://bolt.new/p/73479971).
2. docs/:
   - 01_requirements.md and requirements.csv (min 8 FR, 6 NFR, 6 US with AC, 2 iterations)
   - 02_content_privacy.md
   - 03_design.md (include 2+ design decisions with trade-offs)
   - 04_testing.md and tests.csv (min 12 test cases covering every AC-XX, referencing actual screenshots in docs/evidence/ and the real surname spelling bug fix found on live deployment)
   - 05_ai_review.md (table R-01..R-05: 3 accepted, 1 corrected, 1 rejected, linked to existing git commit SHAs)
   - 06_deployment.md (InfinityFree deployment + system-wide HTTPS SSL details + hosting constraints)
   - 07_reflection.md (strictly 400-600 words — verify exact word count with wc -w)
   - 08_checkpoints.md
3. diagrams/: 5 valid Mermaid (.mmd) files (sitemap.mmd, usecase.mmd, component.mmd, wireframe_desktop.mmd, wireframe_mobile.mmd).
4. ai/: exchange-01.md through exchange-06.md covering planning, implementation, refactoring, review, debugging, and testing using the exact prompts from docs/evidence/ and complete responses/analyses.
5. submission/: generate 01_Report.pdf, 02_Source.txt, 03_AI_Evidence.pdf, 04_Demo.txt, and 05_presentation.pptx using python/pandoc/libreoffice, and remove any temporary build scripts afterward.

After generating everything, run a read-only check to verify every required file exists, CSV columns match the spec, 07_reflection.md is between 400 and 600 words, and no temporary scripts or secrets exist in the repo.
```

## Complete response

The agent worked in steps and reported back in the chat. Its plan and decisions, in order:

1. **Read the sources.** Read the Submission Guide (4 pages) and the Lesson 14 slides (54 pages),
   unzipped the course template to a scratch folder, read `src/` and `docs/evidence/`. Because git
   commands were not allowed, it read the commit history and diffs by decompressing the loose
   objects in `.git/objects` with Python (read-only), which gave the full SHAs and what each commit
   changed (for example, the surname diff "Жахселиков" → "Жакселеков" in `6e9e729` and the R-01 …
   R-04 diff in `3af45b2`).
2. **Spec conflicts resolved toward the spec:** group written as `Tue, 13 - 16` (the only allowed
   form); diagrams placed in `docs/diagrams/` (path in the repository structure), not a root
   `diagrams/` folder.
3. **Verify before documenting.** Instead of copying claims, it tested the live site in a browser
   (exchange 6) and recorded only results it observed; it found the InfinityFree `__test` cookie
   and anti-bot redirect, which went into the limitations.
4. **Honesty rules.** Items it could not observe were left as open placeholders for the author
   instead of invented: the manual test with another person, teacher feedback at checkpoints, the exact text
   of the Bolt review prompt and reply (exchange 3), and the hidden part of the R-04 reply.
5. **Write the documents** from the template headings: root files, T1–T8, `requirements.csv`
   (10 FR, 8 NFR, 9 US, 12 AC, 2 iterations), `tests.csv` (20 tests, every AC covered), five Mermaid
   diagrams validated by rendering them with Mermaid 11.
6. **Build the submission package** with scripts kept outside the repository (scratch folder):
   Markdown → HTML → PDF with LibreOffice, slides with python-pptx; then a read-only final check.

## Output used

All files listed in the prompt; the plan above is the structure of this documentation set.

## Problems found

- The prompt asked for "Tuesday 13:00-16:00", which is not an allowed `group` value; changed to
  `Tue, 13 - 16`.
- Not every fact the prompt implied existed as evidence (review prompt text, manual tester,
  teacher feedback); these were left as open placeholders for the author.
- Without the review text, the agent's first draft described R-05 as "server-side contact-form
  delivery", inferred from the follow-up prompt. In a later prompt in the same session the author
  supplied the exact review prompt and reply (now `docs/evidence/review_prompt.txt` and
  `review_response.txt`), the iPhone test details and the checkpoint status; the agent then
  corrected R-04 and R-05 in all documents (R-05 is really "dead translation keys and hard-coded
  year") and rebuilt the PDFs and slides.

## Changes made

None to `src/`. No git commands were run; the author commits manually.

## Verification sources

- TSIS #01 Submission Guide (file formats, group values, integrity rules).
- Lesson 14 slides (T1–T8, checkpoints, submission package).
- `.git` objects (read-only) for commit SHAs and diffs.
