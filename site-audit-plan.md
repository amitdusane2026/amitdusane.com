# Pre-launch site audit

Started 9 December 2026, at Amit's request, before the single production launch.
Independent agents check every page and only report. Nothing is fixed until every
batch has finished and the findings have been triaged.

**To resume in any session: read this file, run the next `todo` batches in the
status table, and update the table.** Nothing else from earlier sessions is needed.

---

## Rules for the whole audit

1. **Agents are read-only.** The only file an agent writes is its own findings file,
   `site-audit/findings/<ID>.md`. No content, template, CSS or supporting document is
   edited during the audit.
2. **A batch is done only when its findings file exists** and ends with the line
   `END OF FINDINGS`. A file without that line means the agent was cut off: rerun the batch.
3. **After every round, update the status table and commit** this file and
   `site-audit/` to `develop`. Never `main`. Never `--no-verify`.
4. **Fixes start only after the last batch.** Then the orchestrator writes
   `site-audit/triage.md` (see Triage below), Amit decides on the judgement calls,
   and the fixes are applied in one pass.
5. **Run up to 8 agents at a time**, in the background. If a session ends mid-round,
   anything without `END OF FINDINGS` is simply rerun next session.
6. **Effort** (Amit's instruction, 9 Dec 2026): check type F runs at `xhigh`, every
   other type at `high`.

---

## Check types

| Code | Check | What it looks for | Effort |
|---|---|---|---|
| **F** | Facts | Technical claims that are wrong, outdated or contradicted by Adobe's current documentation: product behaviour, setting names, API and method names, code that would not run, defaults, limits, retired features named as current | xhigh |
| **LR** | Language and house rules | Language a non-native reader cannot follow, plus breaches of the rules for that section type | high |
| **G** | Legal and trust | Screenshot credits and licences, trademark wording, anything implying Adobe endorses the site, copied text, exam or practice-test content, personal data, claims that could mislead | high |
| **T** | Technical | Broken links, missing images or alt text, front matter, structure, sitemap, metadata. Mostly scripted, one agent site-wide | high |

**Every brief tells the agent to find what is WRONG or BROKEN, never what is missing.**
Amit's standing ruling: coverage reviews only ever recommend additions, and additions
drift the site toward a reference document. A finding that says "could also cover X"
is discarded in triage.

---

## Batches

Page counts are content files, 9 December 2026 (437 files; the home page `_index.html`,
`about.html` and `credits.html` sit at the content root).

### Pilot: Mobile SDK Migration (41 files), run first

Measure cost per page and the usefulness of the findings before the rest.
After the pilot, revise the briefs below if findings were noisy or thin, and record
the measured cost in the Pilot result section.

| ID | Check | Scope |
|---|---|---|
| MSM-F1 | F | `content/mobile-sdk-migration/*.html` (steps, front page, references) |
| MSM-F2 | F | `content/mobile-sdk-migration/kb/` |
| MSM-LR1 | LR | `content/mobile-sdk-migration/*.html` |
| MSM-LR2 | LR | `content/mobile-sdk-migration/kb/` |
| MSM-G | G | `content/mobile-sdk-migration/` (all) |

### The other three step-by-step guides

| ID | Check | Scope |
|---|---|---|
| AMS-F1, AMS-F2 | F | `aep-mobile-sdk/*.html` ; `aep-mobile-sdk/kb/` |
| AMS-LR1, AMS-LR2 | LR | same split |
| AMS-G | G | `aep-mobile-sdk/` |
| AWS-F1, AWS-F2 | F | `aep-web-sdk/*.html` ; `aep-web-sdk/kb/` |
| AWS-LR1, AWS-LR2 | LR | same split |
| AWS-G | G | `aep-web-sdk/` |
| WSM-F1, WSM-F2 | F | `web-sdk-migration/*.html` ; `web-sdk-migration/kb/` |
| WSM-LR1, WSM-LR2 | LR | same split |
| WSM-G | G | `web-sdk-migration/` |

### Adobe Analytics Learning (144 files)

| ID | Check | Scope |
|---|---|---|
| AAL-F1, AAL-LR1 | F, LR | `adobe-analytics-learning/foundations/` (25) |
| AAL-F2, AAL-LR2 | F, LR | `adobe-analytics-learning/collect/` (30) |
| AAL-F3, AAL-LR3 | F, LR | `adobe-analytics-learning/shape/` (24) |
| AAL-F4, AAL-LR4 | F, LR | `adobe-analytics-learning/analyze/`, first half of its module folders in order (about 21) |
| AAL-F5, AAL-LR5 | F, LR | `adobe-analytics-learning/analyze/`, second half (about 22) |
| AAL-F6, AAL-LR6 | F, LR | `adobe-analytics-learning/deliver/` (20) plus the section's root files and glossary |
| AAL-G | G | whole section: screenshots, downloadable workbooks in `static/templates/`, copied text |

### Certification Guides (94 files)

| ID | Check | Scope |
|---|---|---|
| CRT-F1, CRT-F2 | F | `certifications/cja-business-practitioner/`, split in two by lesson order |
| CRT-F3, CRT-F4 | F | `certifications/cja-developer-professional/`, split in two |
| CRT-F5, CRT-F6 | F | `certifications/cja-developer-expert/`, split in two |
| CRT-LR1, CRT-LR2, CRT-LR3 | LR | one per exam folder, plus `certifications/_index.html` with LR1 |
| CRT-G | G | whole section. **Highest legal risk on the site**: no question from Adobe's exams or practice tests, every Adobe screenshot credited, independence statement present |

### Basics, Mock Tests and the root pages

| ID | Check | Scope |
|---|---|---|
| MAB-F, MAB-LR | F, LR | `mobile-app-basics/` (16) |
| WEB-F, WEB-LR | F, LR | `website-basics/` (14) |
| ROOT | LR + G | `mock-tests/` (6), `_index.html`, `about.html`, `credits.html`, the site footers in `layouts/partials/`. Checks that the About page and its structured data (`layouts/partials/schema.html`) make the same claims |
| BASICS-G | G | `mobile-app-basics/` and `website-basics/` together |

### Site-wide technical

| ID | Check | Scope |
|---|---|---|
| TECH | T | A production build to a scratch folder (command below), crawled. Internal links and anchors that 404, images that do not exist, images without alt text, external links that fail (fetch each unique host's links once), descriptions outside 110 to 160 characters, titles over 70, unbalanced divs, `shot-pending` or `data-newblock` anywhere, pages missing from the sitemap, raw HTML entities visible in titles |

Total: 49 batches (5 pilot, 44 after).

---

## The agent brief

Every agent gets this, with its ID, check type and scope filled in. Paths are relative
to `C:\Users\amitd\OneDrive\Documents\Claude Code\Adobe Analytics`.

> You are auditing part of amitdusane.com, a Hugo site of practitioner-level Adobe
> content, before it goes live. You are independent: you did not write these pages
> and have no reason to defend them. **You only report. Do not edit, create or delete
> any file except your findings file.**
>
> Batch: `<ID>`. Check: `<type>`. Scope: `<paths under amitdusane-site-complete/content/>`.
>
> Read first: `CLAUDE.md` (sections "What this site is for", "Voice", "Each section
> type has its own rules", "Section anatomy", "Component quick reference"), then the
> material listed for your check type below. Content files are raw HTML with YAML
> front matter.
>
> **Find what is wrong or broken. Do not report what is missing, and do not suggest
> additions or extra coverage.** Wrong is worse than incomplete; incomplete is
> acceptable. Do not report the visual design, which is frozen. Do not report a rule
> breach the rules themselves allow (each section type has its own rules; check which
> one applies before reporting).
>
> Write your findings to `site-audit/findings/<ID>.md`: a short header (batch, scope,
> files read, number of findings), then one entry per finding:
>
> - **Severity**: `wrong` (a reader would be misled or their implementation would
>   break), `legal`, `broken`, `rule`, or `language`
> - **Page**: the file path and line number
> - **Quote**: the exact text, at most 25 words
> - **Problem**: one or two sentences
> - **Evidence**: for a fact, the Adobe documentation URL you checked and what it says;
>   for a rule, the rule's location in CLAUDE.md or the rulebook
> - **Confidence**: high, medium or low
> - **Suggested fix**: the corrected wording, kept as short as the original
>
> If you check something and it is fine, do not list it. If you find nothing, say so.
> Finish the file with the line `END OF FINDINGS`. Then reply with the number of
> findings by severity and nothing else.

**Added per check type:**

- **F**: Verify every specific technical claim against current Adobe documentation on
  experienceleague.adobe.com or developer.adobe.com (and the AEP Mobile SDK docs at
  developer.adobe.com/client-sdks). Prioritise claims a reader would act on: settings,
  defaults, method names, code, limits, behaviour. Report only claims you found
  contradicted, or claims you could not verify that would cause harm if wrong (mark
  those `low`). Do not report a simplification that is true. Check code samples for
  syntax and API names that do not exist. Note: on this site the prose deliberately
  states facts on its own authority without citing Adobe; that is not a fault.
- **LR**: Also read `content-component-rulebook.html` and `QA_Rulebook.html`. The reader
  is not a native English speaker: report idioms, phrasal verbs, culture-specific
  analogies, undefined terms used before they are explained, and sentences a reader
  would need to read twice. Report breaches of: no first person; no citing Adobe as the
  authority (except in Certification Guides, where it is allowed); no "previous section",
  "next", "earlier we saw" or any wording that assumes a reading journey (except
  Previous/Next navigation in Certification Guides); no inline citation markers;
  component markup that does not match the quick reference; front matter descriptions
  that are not 110 to 160 characters. **In `adobe-analytics-learning/` do not report
  paragraph or sentence length**: that corpus keeps its older register on purpose.
  Report spelling and grammar errors in all sections.
- **G**: Also read `credits.html`. Report: an Adobe screenshot without a credit line
  under it, or a credit naming the wrong source or licence; wording that implies Adobe
  affiliation, endorsement or sponsorship; trademarks used as if generic; text that
  appears copied from Adobe or another source rather than written; anything that looks
  like a question from an Adobe exam or practice test; real personal data, client names
  or real company names presented as customers; guarantees or claims that could
  mislead (for example "you will pass"). Report screenshot test data with silly names.
- **T**: Build with
  `hugo --gc --source amitdusane-site-complete --destination <scratch>/audit-build --cacheDir <scratch>/audit-hc`
  (never into `public/`, and never with `--minify`), expect 462 pages, and crawl the
  output. Report each failure with the built URL and the source file.

---

## Triage, after the last batch

The orchestrator (not an agent) reads every findings file and writes
`site-audit/triage.md` in three lists:

1. **Fix**: confirmed errors. The orchestrator re-verifies every `wrong` finding against
   the documentation itself before it goes here.
2. **Amit decides**: judgement calls, with a one-line recommendation each.
3. **Rejected**: each with a one-line reason (not wrong, rule does not apply, asks for an
   addition, duplicate).

Amit reviews list 2. Then the fixes go in as one pass on `develop`, with the normal
build, page-count and div-balance checks, and the completion tracker is updated.
Only then is a production launch proposed.

---

## Status

| Round | Batches | Status | Findings file(s) | Notes |
|---|---|---|---|---|
| Pilot | MSM-F1, MSM-F2, MSM-LR1, MSM-LR2, MSM-G | todo | | |
| 1 | AMS-F1, AMS-F2, AMS-LR1, AMS-LR2, AMS-G, AWS-F1, AWS-F2, AWS-LR1 | todo | | |
| 2 | AWS-LR2, AWS-G, WSM-F1, WSM-F2, WSM-LR1, WSM-LR2, WSM-G, TECH | todo | | |
| 3 | AAL-F1, AAL-F2, AAL-F3, AAL-F4, AAL-F5, AAL-F6, AAL-G, ROOT | todo | | |
| 4 | AAL-LR1, AAL-LR2, AAL-LR3, AAL-LR4, AAL-LR5, AAL-LR6, MAB-F, WEB-F | todo | | |
| 5 | CRT-F1, CRT-F2, CRT-F3, CRT-F4, CRT-F5, CRT-F6, CRT-G, BASICS-G | todo | | |
| 6 | CRT-LR1, CRT-LR2, CRT-LR3, MAB-LR, WEB-LR | todo | | |
| Triage | `site-audit/triage.md` | todo | | |

Mark a batch `done` only when its file ends with `END OF FINDINGS`. Mark a round `done`
when all its batches are. A batch that failed or was cut off stays `todo`.

## Pilot result

(To be filled after the pilot: usage consumed, findings per page, how many were useful,
and any changes made to the briefs.)
