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
   anything without `END OF FINDINGS` is simply rerun next session. Round 1 (8 agents,
   4 at xhigh) used up the 5-hour usage limit partway through, so prefer 5 or 6 at a
   time when a round holds several facts batches. An agent stopped by the limit can be
   resumed with a message once the limit resets; check its file first, since it may
   already have written `END OF FINDINGS`.
6. **Effort** (Amit's instruction, 9 Dec 2026): check type F runs at `xhigh`, every
   other type at `high`.
7. **Adobe Analytics Learning is out of scope** (Amit's instruction, 9 Dec 2026, before
   the pilot): nothing in it has changed, so it is left untouched and untested. No batch
   reads `content/adobe-analytics-learning/` or the workbooks in `static/templates/`, and
   TECH reports nothing whose source file is in that section. Do not add batches back for it.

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

### Adobe Analytics Learning (144 files): not audited

Removed 9 December 2026 (rule 7). Its 13 batches, AAL-F1 to F6, AAL-LR1 to LR6 and
AAL-G, are not run.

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

### Round 5: the mock-test question bank (added 10 December 2026)

Amit's instruction: check the bank properly, as a round of its own. The bank was screened
for overlap with Adobe's practice tests on 4 December 2026, but **none of its 485 active
questions has ever been fact-checked**: every one carries `checked: null`.

**Where it is checked: the local disk, not the server.** The bank is the private repository
`amitdusane2026/mock-test-bank`, cloned at `C:\Users\amitd\OneDrive\Documents\Claude Code\mock-test-bank`
(`bank/AD0-E608.json`, `AD0-E610.json`, `AD0-E604.json`, `exams.json`). The Worker serves
`worker/src/bank.js`, which is built from those files, so the JSON is the source of truth.
Checking through the server would mean hundreds of signed requests per exam, and the
production Worker is not deployed yet. QB-T confirms the built bundle matches the JSON.
`git fetch` the bank repo before the round and confirm it is level with `origin/main`.

**The bank must never reach the public repository.** Round 5 findings therefore go to
`mock-test-bank/review/audit-2026-12/<ID>.md`, in the private repository, **not** to
`site-audit/findings/`. Only the counts are recorded in this file. The practice-test
transcription, `C:\Users\amitd\OneDrive\Documents\Adobe Certifications Preparation\practice-tests-transcribed.json`,
is read by the G batches but **no Adobe question text is written anywhere**: findings cite
the practice-test entry by its number only, as `screening/` already does.

| ID | Check | Scope (active questions only) |
|---|---|---|
| QB-F1 | F | AD0-E608 section 1 (48) |
| QB-F2 | F | AD0-E608 section 2 (48) |
| QB-F3 | F | AD0-E608 sections 3 and 4 (74) |
| QB-F4 | F | AD0-E610 sections 1 and 2 (65) |
| QB-F5 | F | AD0-E610 sections 3, 4 and 5 (52) |
| QB-F6 | F | AD0-E604 section 1 (46) |
| QB-F7 | F | AD0-E604 section 2 (59) |
| QB-F8 | F | AD0-E604 section 3 (59) |
| QB-F9 | F | AD0-E604 section 4 (34), plus `exams.json` (question count, minutes, pass mark, section names and weights) for all three exams against Adobe's published exam guides |
| QB-G1 | G | AD0-E608, all active questions, against the practice tests |
| QB-G2 | G | AD0-E610, the same |
| QB-G3 | G | AD0-E604, the same |
| QB-T | T | Structure, scripted, all three exams |

**What each check means for a question bank:**

- **F (facts), at `high`**, with the "more precise is not wrong" line. For every question:
  the option marked correct is correct; every option marked wrong is actually wrong; the
  `choose` count matches the number of correct options; the `explanation` and every
  `whyWrong` line are true; no second option could also be defended as correct; the stem
  names the real product behaviour, setting or label. Verify against current Adobe
  documentation for Customer Journey Analytics and Experience Platform. **A wrong answer key
  is the worst fault in the whole audit**, because a reader learns it as true. Severity
  `wrong` covers an answer key, option or explanation that is false; `language` covers a
  stem a non-native reader would misread. Cite each finding by question `id`.
- **G (legal), at `high`.** Compare each active question with every practice-test entry for
  that exam. A question fails if it shares the scenario or the option set with one (the
  rule in `certifications-plan.md` section 4); the same fact in a new scenario passes.
  Also report anything addressed to Amit personally, real names or real companies as
  customers, and wording that implies Adobe endorsement. Cite the bank `id` and the
  practice-test entry number only.
- **T (structure), at `high`.** A script, no judgement: ids unique; every active question has
  `stem`, `options`, `correct`, `choose`, `explanation`, and one `whyWrong` per option;
  `correct` indexes are in range and their count equals `choose`; no duplicate options in
  a question; no two active questions with the same stem; every section has at least
  twice its share of a 50-question paper; `worker/src/bank.js` carries exactly the active
  questions in the JSON; `status` values are only `active`, `retired` or `replace`.

### Site-wide technical

| ID | Check | Scope |
|---|---|---|
| TECH | T | A production build to a scratch folder (command below), crawled. Internal links and anchors that 404, images that do not exist, images without alt text, external links that fail (fetch each unique host's links once), descriptions outside 110 to 160 characters, titles over 70, unbalanced divs, `shot-pending` or `data-newblock` anywhere, pages missing from the sitemap, raw HTML entities visible in titles. **Skip every page built from `content/adobe-analytics-learning/`** (rule 7); a broken link from another section into it is still reported, against the page that carries the link |

Total: 50 batches (5 pilot, 32 in Rounds 1 to 4, 13 in Round 5). The plan first said 49;
the table held 50, 13 were removed with Adobe Analytics Learning, and Round 5 added 13
for the question bank.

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
  those `low`). Do not report a simplification that is true, nor a true statement that
  could only be more precise: report it only if a reader following it would do the wrong
  thing or pick the wrong exam answer (added 10 Dec 2026). Check code samples for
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
  that are not 110 to 160 characters. Report spelling and grammar errors.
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
  output, skipping `/adobe-analytics-learning/` pages. Report each failure with the
  built URL and the source file.

---

## Round 6: triage, after the last batch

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

**Before every launch, re-check numbers and official links** (added after Round 6): dated numbers went stale within weeks (2,000 data views, the Person-scope caution) and four Experience League URLs moved between writing and the audit. Run a facts batch over every page that states a limit, a count or a default, and a link check over every official link, even on content that passed an earlier audit.

---

## Status

| Round | Batches | Status | Findings file(s) | Notes |
|---|---|---|---|---|
| Pilot | MSM-F1, MSM-F2, MSM-LR1, MSM-LR2, MSM-G | done | `MSM-F1.md` (7), `MSM-F2.md` (3), `MSM-LR1.md` (21), `MSM-LR2.md` (21), `MSM-G.md` (2) | 54 findings, 9 Dec 2026 |
| 1 | AMS-F1, AMS-F2, AMS-LR1, AMS-LR2, AMS-G, AWS-F1, AWS-F2, AWS-LR1 | done | `AMS-F1.md` (7), `AMS-F2.md` (7), `AMS-LR1.md` (40), `AMS-LR2.md` (45), `AMS-G.md` (6), `AWS-F1.md` (2), `AWS-F2.md` (4), `AWS-LR1.md` (17) | 128 findings (27 wrong, 2 legal, 31 rule, 68 language), 9 to 10 Dec 2026. The 5-hour usage limit stopped five agents mid-round; four were resumed from where they stopped, AMS-LR1 had already written its file |
| 2 | AWS-LR2, AWS-G, WSM-F1, WSM-F2, WSM-LR1, WSM-LR2, WSM-G, TECH | done | `AWS-LR2.md` (19), `AWS-G.md` (6), `WSM-F1.md` (8), `WSM-F2.md` (10), `WSM-LR1.md` (36), `WSM-LR2.md` (71), `WSM-G.md` (8), `TECH.md` (10) | 168 findings (36 wrong, 1 legal, 8 broken, 48 rule, 75 language), 10 Dec 2026. TECH: 462 pages, no broken internal links. The usage limit stopped WSM-F2 after its file was complete. For triage: `web-sdk-migration/_index.md` and `kb/_index.md` are still Markdown, against the `.html` rule |
| 3 | CRT-F1, CRT-F2, CRT-F3, CRT-F4, CRT-F5, CRT-F6, CRT-G, BASICS-G | done | `CRT-F1.md` (2), `CRT-F2.md` (1), `CRT-F3.md` (3), `CRT-F4.md` (4), `CRT-F5.md` (5), `CRT-F6.md` (7), `CRT-G.md` (10), `BASICS-G.md` (2) | 34 findings (14 wrong, 8 broken, 11 legal, 1 rule), 10 Dec 2026, run in two halves of four to stay inside the usage limit. The second half ran at high, not xhigh, under the "more precise is not wrong" line in the F brief (Amit's call after reading the first half). Split by lesson `weight`: F1 = E608 exam page + lessons 1 to 14, F3 = E610 exam page + lessons 1 to 12, F5 = E604 exam page + lessons 1 to 14; F2, F4, F6 take the remaining lessons plus glossary, numbers-to-know, commonly-confused and exam-day. CRT-G findings 1 to 6 (possible exam content) can only be settled against Amit's local exclusion list |
| 4 | CRT-LR1, CRT-LR2, CRT-LR3, MAB-LR, WEB-LR, MAB-F, WEB-F, ROOT | done | `CRT-LR1.md` (18), `CRT-LR2.md` (21), `CRT-LR3.md` (30), `ROOT.md` (18), `MAB-LR.md` (22), `WEB-LR.md` (17), `MAB-F.md` (9), `WEB-F.md` (3) | 10 Dec 2026, in two halves: 138 findings (28 wrong, 2 broken, 5 legal, 22 rule, 81 language). The usage limit stopped the three CRT-LR agents in the first half; CRT-LR1 had finished its file, LR2 and LR3 were resumed. The Basics facts had never been checked: 12 wrong, all real (Firefox does not shorten cookies; local storage is per origin; Android Studio does not upload to Play; `3.+` is not Adobe advice for production) |
| 5 | QB-T, QB-F1 to QB-F9, QB-G1 to QB-G3 | done | local only, in `mock-test-bank/review/audit-2026-12/` (the bank repo ignores `review/`, so these are never committed; OneDrive holds the copy) | 10 Dec 2026: 66 findings (13 wrong, 12 language, 3 broken, 38 legal). Six answer-key faults. QB-T: the Worker bundle matches the JSON; E610 section 4 is one question short of twice its share. The G batches found 38 questions still close to a practice-test entry, including some 4 December replacements; 2 E608 explanations mention "the June 2023 answer". AD0-E610 exam settings confirmed only against a third-party copy of the exam guide (Adobe page needs sign-in) |
| 6: Triage | `site-audit/triage.md` for the site; the bank's own triage in `mock-test-bank/review/audit-2026-12/triage.md` | done | `triage.md` | 10 Dec 2026. The files hold 522 site findings, not 542 (the round totals above add to 522), so 588 in all. Site: 470 fix, 25 duplicates merged, 23 in ten decisions (D1 to D10), 4 rejected; 12 rules to tighten. Bank: 6 answer keys, 38 overlaps (10 retire, 14 replace), E610 section 4 needs two new questions. Two lesson examples match practice entries outright (CRT-G.4, G.5) and one figure reuses a practice entry's identifiers (CRT-G.8). Amit approved D1 to D10 as recommended. Fixed on `develop` the same day: site commits `43940d2` to `2391940`, the bank in its own repo (`2325d18`: 32 edited, 10 retired, 18 replaced, 2 added). The 12 rules were tightened in the rulebook, `CLAUDE.md`, `certifications-plan.md`, this file and the pre-commit hook. Both open items closed 10 Dec 2026: Amit kept e604-s-15 and the Usage and licensing lesson unchanged (the last-month snapshot reading stands), and Adobe's own exam page confirmed the AD0-E610 settings (50 questions, 36 to pass, 1 hour 40 minutes, the five section weights) |
| Pre-launch re-check (10 Dec 2026) | NUM-GUIDES, NUM-CERT, NUM-BASICS: numbers and dates only, Adobe Analytics Learning excluded | done | `NUM-GUIDES.md` (0), `NUM-CERT.md` (0), `NUM-BASICS.md` (0) | The "before every launch" rule, run for the first time. About 285 numeric claims checked, none contradicted; the CJA guardrails page was dated 9 Dec 2026. The AD0-E610 pass mark the agent could not reach was confirmed from Adobe's exam page earlier the same day. Links had been checked the same day: 221 Adobe links, all 200 |

Mark a batch `done` only when its file ends with `END OF FINDINGS`. Mark a round `done`
when all its batches are. A batch that failed or was cut off stays `todo`.

## Pilot result

Run 9 December 2026, five agents in parallel, 41 files.

| Batch | Effort | Tokens | Minutes | Findings |
|---|---|---|---|---|
| MSM-F1 | xhigh | 238k | 13.5 | 7 wrong |
| MSM-F2 | xhigh | 166k | 7.4 | 3 wrong |
| MSM-LR1 | high | 165k | 2.8 | 7 rule, 14 language |
| MSM-LR2 | high | 145k | 2.7 | 5 rule, 16 language |
| MSM-G | high | 175k | 3.1 | 1 legal, 1 wrong |

**Cost**: about 890k subagent tokens in all, about 22k per page; the round took as long as
its slowest facts batch, 13.5 minutes. **Findings**: 54, about 1.3 per page.

**Usefulness, judged by the orchestrator before triage**: high. Every finding quotes the
page and line, every facts finding cites the source it checked, and each facts file
lists what it verified as correct, which makes triage faster. The facts checks found
real defects a reader would act on: an iOS sample that does not compile
(`addItem` instead of `add`), React Native and Flutter samples that send the customer
ID as ambiguous, a "disable" instruction for processing rules, which cannot be disabled,
and a timeout credited to the wrong extension. The legal check found a screenshot
showing the Visitor container on the step that says to use Visit, and a licence page
that names the wrong Apache-licensed image. The language findings rest on real rulebook
rules (no dashes, American spelling, 110 to 160 character descriptions, no idioms);
a handful are matters of taste ("tick", "agree a threshold") and will be decided in
triage. Two batches reported the same processing-rules fault, which is expected
where the steps and the knowledge base say the same thing; triage merges them.

**Changes to the briefs**: none. The findings were neither noisy nor thin.

