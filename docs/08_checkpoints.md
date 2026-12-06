# Supervision checkpoints

No formal in-class checkpoint reviews with the teacher were conducted before the final
submission, so every checkpoint below is recorded as **Not held**. For each one the file lists the
evidence that was prepared for it and what changed in the project at that stage.

## 01 Requirements

- **Status / teacher feedback:** Not held.
- **Evidence prepared:** audience, goals, constraints, exclusions; public / private / omitted
  classification; user stories with Given/When/Then criteria; prioritized backlog with two
  iterations (`01_requirements.md`, `02_content_privacy.md`, `requirements.csv`).
- **What changed at this stage:** requirements were carried into the initial Bolt prompt word for
  word (sections, selectors, "no phone or address", static hosting).

## 02 Design

- **Status / teacher feedback:** Not held.
- **Evidence prepared:** sitemap, desktop and mobile wireframes, use-case and component diagrams
  (`docs/diagrams/*.mmd`), language-switching mechanism, storage keys, decisions D1–D4
  (`03_design.md`).
- **What changed at this stage:** decided to keep language buttons visible at all widths instead of
  a hamburger menu (D3).

## 03 Prototype

- **Status / teacher feedback:** Not held.
- **Evidence prepared:** first Bolt output (`evidence/first_output.txt`, `evidence/v1_initial.png`),
  commit `c1c2a7e`, repository structure, risks RK-01 … RK-06.
- **What changed at this stage:** iteration 2 prompt (`evidence/second_prompt.txt`): theme toggle,
  filters, scroll spy, progress bar, copy button (commit `e1e4b5e`); Bolt's `.bolt/` folder removed
  from `src/`.

## 04 Quality

- **Status / teacher feedback:** Not held.
- **Evidence prepared:** traceability table and test log (`04_testing.md`, `tests.csv`), agentic
  review R-01 … R-05 (`05_ai_review.md`), defects D-01 … D-05.
- **What changed at this stage:** R-01 … R-04 applied (commit `3af45b2`), R-05 rejected for v1.0;
  surname defect fixed (commit `6e9e729`).

## 05 Launch

- **Status / teacher feedback:** Not held.
- **Evidence prepared:** public URL https://nindro.free.nf over HTTPS, deployment evidence
  (`06_deployment.md`, `evidence/infinityfree_htdocs.png`, `evidence/live_checks_2026-12-06.txt`),
  live-site and iPhone tests (T-01 … T-21), reflection (`07_reflection.md`), presentation
  (`submission/05_presentation.pptx`).
- **What changed at this stage:** documentation completed and the release prepared for the `v1.0`
  tag; no code changes after commit `6e9e729`.
