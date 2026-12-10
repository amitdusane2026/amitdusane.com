# Certifications and Mock Tests — plan

Drafted 3 December 2026 from the discussion with Amit that day. Two new
sections, built from his nine CJA preparation apps (three per exam). Approved,
and **phase 1 is built on `develop`** (3 December 2026): the section front page,
the AD0-E608 exam page, lessons 1.1, 1.3 and 2.4, and the credits page. Amit
judged the design and froze the UI. Unlaunched. See "Decided while building
phase 1" below.

| Exam | Code | Lessons in the app | Mock-test questions | Screenshots |
|---|---|---|---|---|
| CJA Business Practitioner Professional | AD0-E608 | 28, plus How it works, Objectives, Glossary | 170 | 130 image paths |
| CJA Developer Professional | AD0-E610 | 23, plus How it works, Glossary | 117, of which 30 must be replaced | 60 |
| CJA Developer Expert | AD0-E604 | 27, plus How it works, Objectives, Glossary | 198 | 65 |

The three exams share most screenshots: 135 unique image paths in all.
AD2-E904 is out of scope.

---

## 1. Decisions already made

1. **One page per lesson.** No single-page app. Each lesson gets its own URL, for search and for a normal reading journey.
2. **One section design, three exams inside it.** The site gets a fourth section type, `certification`, next to curriculum, procedure and basics. AJO and RTCDP exams would later cost content only.
3. **The app's teaching flow stays.** The problem (a real meeting, real people), then the idea, then step by step, then what to unlearn from Adobe Analytics, exact details, check yourself, takeaway. The Indigo Loom case and the figures stay.
4. **A lesson reads like a book.** No links inside a lesson, no "see Lesson 1.3", no movement between exams. Repeated concepts, screenshots and figures stay repeated, inside one exam and across exams. The only navigation is the contents page and Previous / Next.
5. **Written for the public.** Every note written for Amit alone goes: "your practice test", "Missed twice", "Updated 13 Nov", "What changed on 13 Nov 2026".
6. **Uniform across exams.** Same page set, same lesson parts, same front-page facts for every exam.
7. **The Summary app is not carried over.** Each exam gets three pages instead: **Numbers to know**, **Commonly confused** (the Pairs), and **Exam day** (how to answer, and the traps). Cram cards and flashcards are dropped: they repeat the lessons.
8. **Adobe may be cited in this section.** "Adobe recommends" and official links are correct for exam preparation. This exception belongs to this section only.
9. **Adobe screenshots are used, with credit.** Their GitHub repositories (`AdobeDocs/analytics-platform.en`, `AdobeDocs/experience-platform.en`) are MIT-licensed, and the licence covers "associated documentation files". Its one condition is that the copyright notice and licence text go with the copies. So: a credit line under every screenshot, one page carrying the full licence, and a plain statement that the site is not connected to or endorsed by Adobe. Images are copied onto the site, never loaded from GitHub.
10. **Mock tests are one section for all exams.** The reader picks an exam and sits it under the official settings: question count, time, pass mark, section weights. Nothing about the reader is stored: no history, no past scores, no record of questions seen.
11. **Questions cannot be extracted from the site.** Not from the page source, the stylesheet, the scripts or the network. A small server holds the bank and hands out one exam at a time. The report at the end shows everything: every question the reader saw, their answer, the correct answer, and why.
12. **No question from Adobe's practice tests.** Amit's four documents (200 screenshotted questions) are the exclusion list. Same concept is allowed; same scenario, wording or options is not.

Defaults Amit did not object to, 3 December 2026:

- Official documentation links are removed from inside lessons. A short list of official pages closes each lesson, after the reading. Screenshot credits carry no link.
- The design is built on one exam first, AD0-E608, and judged before the other two follow.
- The mock test behaves like the real exam: countdown, mark for review, move back and forth, submit automatically when time runs out.
- Amit asked for the private repository and the Cloudflare server to be set up as part of this work, not by him.

---

## 2. The Certifications section

### Where it lives

`/certifications/` is the section front page: the three exams as cards, with what each exam is for and who should sit it.

Each exam sits under its own folder, for example `/certifications/cja-business-practitioner/`. The exam code goes in every title and headline, because people search by it ("AD0-E608"). Final titles, seotitles and slugs are fixed in a new naming document, `certifications-map.html`, before any page is built, in the same way `aep-mobile-sdk-map.html` governs the Mobile SDK guide.

### Pages per exam

| Page | Comes from | Notes |
|---|---|---|
| **Exam front page** | "How these lessons work", "Exam objectives", the exam facts | The facts (questions, minutes, pass mark, section weights), every objective listed against its lesson, the contents in reading order, and a button to the mock test. E610 has no objectives page today; its objective data exists in the app, so it gets one like the others. |
| **Lessons** | The Lessons app | One page each. About 78 across three exams. |
| **Glossary** | The app's glossary lesson | One page. |
| **Numbers to know** | Summary: Numbers | One page. |
| **Commonly confused** | Summary: Pairs | One page. |
| **Exam day** | Summary: Exam eve | One page. |

Plus one site-wide **Credits and licence** page for the screenshots.

Roughly 100 new pages in all. The page-count baseline moves with every page added.

### The lesson page

The app's lesson shape becomes the template, and the layout enforces it so no lesson can drift:

1. Kicker (lesson number, section, weight), headline, reading time, the exam objective it covers.
2. **The problem.** The Indigo Loom story and the people in the meeting.
3. **The idea.** The one thing to remember, the figure, and the key facts.
4. **Step by step.** Each step carries where it lives in the product, the screenshot with its credit, and what to do.
5. **Unlearn from Adobe Analytics.**
6. **Exact details.**
7. **Check yourself.** Short questions with the answer revealed on demand. These are learning, not testing, and none of them may appear in the mock-test bank.
8. **Takeaway.**
9. Official pages for this lesson (the only links), then Previous / Next.

The app's own classes (`story`, `say`, `rule`, `step`, `where`, `shotfig`, `trap`, `unlearn`, `qa`, `take`) map onto one component vocabulary in a new `world-cert.css`, built on the site's existing tokens with only the accent swapped. The site header, fonts, search, print, byline and dark mode come from the global layer as they do for every world.

### Exam-era wording notes

The E608 and E604 lessons carry grey notes where the wording the exam was written in (June 2023) differs from today's product, such as "official" becoming "organization-approved": 82 and 55 mentions of 2023. E610's app had none, so on 4 December 2026 Amit asked for the other two books' 2023 notes to be reused wherever they suit an E610 step, with no new research: 19 notes, labelled "2023 documentation" because they come from both the April and June 2023 notes, each at the end of the step teaching the same thing, and an example on the exam page. Amit's rule for all three books: a passing mention of 2023 in the main text is fine; repeated discussion of the 2023 documentation goes in gray notes, so it does not break the learning flow. These notes help a candidate read an old question correctly, so they become one standard component, **Exam wording**, used wherever it applies. E610 is checked for places where its exam's wording differs from today's product.

### Rules for this section type

Recorded in CLAUDE.md and `site-architecture.md` on 3 December 2026, in phase 0:

| Rule elsewhere on the site | In Certifications |
|---|---|
| Never cite Adobe as the authority | Allowed: "Adobe recommends", official links at the end of a lesson |
| Link concepts to the section that teaches them | No links inside a lesson; repeat instead |
| Screenshots captured by us, two per section | Adobe's documentation screenshots, as many as the step needs, each credited |
| Plain language, the non-native reader | **Unchanged.** The apps already measure well: sentence median 11 to 12, paragraph median 22 to 23, no dashes |
| Second person, no first person | Unchanged. Quoted speech from the Indigo Loom characters is allowed |

### How the lessons are carried over

The figures and screenshots in the apps are built by JavaScript when a lesson opens. So the content is taken from the **rendered** lesson, not the source: each lesson is opened in a browser and its finished markup captured, with figures already drawn. That markup is then cleaned into the component vocabulary, and checked:

- every lesson's step headings in the app against the built page, as the site already does for sections;
- div balance, `diagram-check.js` in both themes, a 390px phone;
- the language measurements, including figure text;
- no link left inside a lesson body;
- no personal notes left (a search for the known phrases).

Screenshots are downloaded once, converted to webp, named for what they show, and stored on the site. The originals and their source paths are kept outside the site folder, as `screenshot-originals/` already does.

### Decided while building phase 1

All on 3 December 2026, on Amit's calls. These supersede anything above that disagrees.

- **The section is "Certification Guides", not "Adobe Certifications".** Tomorrow it may hold Google Analytics or AI exams. Name, fullname, title and the home tile all say "Certification Guides". The URL stays `/certifications/`.
- **Exams group by vendor.** Each exam page carries front matter `vendor: "Adobe"`; the front page prints one heading per vendor ("Adobe certification guides", with a count pill), in the order each vendor's first exam appears. A second vendor costs content only.
- **The front page is a hero and cards.** An indigo hero panel (name, the description, totals for exams, lessons and vendors), the byline, then per vendor a grid of `.k-card` links: exam code, level, official name, lessons / questions / minutes, and a filled "Start the guide" bar. A first version with feature cards, a facts grid and a weights bar on every exam was too cluttered; a second, black on white, did not show what could be clicked. The lessons total sums each exam's `book`, so it counts the whole book, not the lessons written.
- **The home page links each exam directly, one card per exam**, never the section front page. Amit's reason: every other home card opens content, and the returning reader he builds for should not pass an extra page. An exam shows on the home page **only once it has at least one published lesson**. The section front page stays, for search and for a reader browsing vendors.
- **Ask Amit appears on lessons**, not on the exam page or the front page. The overlay's opening line is per section type (`$lede` in `baseof.html`); here it reads "…this lesson, the exam it prepares you for, or how to plan your preparation."
- **A screenshot carries an expand mark** (`.c-frame::after`, ⤢, top right), because on a phone the image is small and nothing else says it opens. HTML-built figures carry none: they reflow to the column. A fixed-width SVG figure would earn one.

**Mock Tests appear on the home page now, as a placeholder.** The fifth column, step 5 of the journey, shows a dashed "In preparation" card that links nowhere. When the Mock Tests world is registered with `shape = "mocktest"`, it maps to that column and the placeholder disappears by itself. It should then expand one card per exam, as Certifications does.

**The AD0-E608 book is complete on `develop`** (3 December 2026): all 28 lessons and the four reference pages, waiting for Amit to read it end to end. Decided while carrying it over:

- **The reference pages close the book, and are shown first.** Glossary, Numbers to know, Commonly confused and Exam day follow the last lesson in Previous / Next and lead back to the exam page at the end. They are placed at the top, on Amit's call of 4 December 2026, because a reader returns to them far more often than to any lesson: two by two under Exam overview in the rail, and as Quick reference cards after Start reading on the exam page.
- **Search covers one exam at a time** (4 December 2026). Inside a book, search reads that exam's own index and says so ("Search AD0-E608"); other exams appear only in the "Also covered in" line. The section front page searches every exam. Glossary terms are results of their own and rank first for their name.
- **They link to lessons; lessons still link nowhere.** Each glossary term, number and pair carries a small pill naming the lesson that teaches it. The book rule governs lessons, and a reference page is a place to look something up, the way the Basics glossary links each word to its topic.
- **A lesson's pointers to other lessons are rewritten, not deleted**, so the sentence still says what the other lesson would have told the reader. Eighteen of them in E608.
- **"The last hour" on Exam day names the pages** ("Read Numbers to know once") instead of the app's tabs.

**The AD0-E610 book is on `develop`** (4 December 2026): 23 lessons and the four reference pages, through the same tools. What was different:

- **Practice-test material came out of the lessons, not only the bank.** The E610 Lessons app was revised after Amit's second Adobe practice test. Its twelve "Updated 13 Nov" boxes each retell a practice-test question and the answer Adobe marked, so `capture.js` drops them whole; `support.js` drops the same tag on the reference pages. By hand: four check questions that copy a practice-test question with its options were removed, two (retention, loyalty data) were rewritten as new questions on the same concept, and two facts that exist only as practice-exam answers, Algorithmic Pruning and Service Payment Details, were removed from the lessons and the glossary. Concepts stay; scenarios, wording and options do not.
- **The check questions were screened in Phase 3** (4 December 2026), with the other two books; section 4 has the results.
- **Exam wording is one gray note, labelled "Exam wording"**, the component E608 calls by its date. E610's objectives say "filter" (4.2 and the exam page) and "DULE" (5.1).
- **The objectives are Adobe's full wording**, read from each lesson's objective box; `exam-meta.json` held short labels. Every lesson shows its objective, as in E608. There is no separate objectives page in either book.
- **E610 carries the corrections Amit made while preparing for E604** (4 December 2026). The apps were built in the order E610, E604, E608, and facts the three exams share were corrected in E604 without going back to E610. Ported by hand from the E604 capture: lesson 1.3 takes E604's latency lesson whole (two hops added up: 150, 225 and 300 minutes), less E604's April 2023 note and its retention step, which E610 teaches in 1.1. Elsewhere: the replay window, numeric lookup values, the 53-week 4-5-4 year, the filter chips, the template packaging exception, the binding metric, attribution with one item, the current dataset and sandbox deletion rules and the double-count diagnosis, `COUNT(_id)`, the two concurrency figures, connection name limits, the Data source description, calculated metric and segment limits, and the full list of where calculated metrics are refused. Not ported: Expert-only scope (permissions, usage and licensing, audiences, data view management) and the April 2023 notes. **The four reference pages now carry hand edits on top of `support.js` output**, so regenerating them from the app undoes those. When E604 is carried over, shared facts must read the same in both books; E608, built last, has not been checked against either.
- **E610 says AEP, spelled out once per lesson** (Amit, 4 December 2026). Adobe's own E610 page uses "AEP" in its objectives and section names, so E610 keeps the short form, and each lesson spells it out as "Adobe Experience Platform (AEP)" at its first mention in prose. Page titles, Google descriptions, screenshot credits, drawings and the reference pages are left as they are. E604 and E608 keep "Experience Platform".
- **The exam facts are checked against Adobe's public exam page** (4 December 2026; the page has tabs but needs no sign-in): the pass mark 36 of 50 is right; the audience line now lists Adobe's job titles, and sections 3 and 5 carry Adobe's names, Data Validation and Troubleshooting, and AEP or Platform Administration. The same pages give AD0-E604's facts: 50 questions, 33 to pass, 100 minutes, Expert level, US$225 or US$150 in India.

**The AD0-E604 book is on `develop`** (4 December 2026): 27 lessons and the four reference pages, through the same tools, 33 pages, so the count is 372 and 373. What was different:

- **The app needed the least removing.** The E604 Lessons app has no Updated boxes and no notes addressed to Amit, so `capture.js` dropped nothing. Its check questions were screened in Phase 3 with the other two books, and 13 were rewritten.
- **Pointers to other lessons were rewritten**, 26 of them, as in the other books. The diagnosis table in 3.1 lost its Lesson column; the 2.1 drawing names the Components and Settings tabs instead of lesson numbers; 1.3's line sending the reader to 1.4 now gives the two latency hops itself.
- **The 2023 rule was applied the way E610 applies it.** The April 2023 notes stay gray, 40 of them. Takeaways that ended on a 2023 sentence lost it, two check questions that only quizzed the April 2023 documentation were removed and the rest renumbered, and one question that asked "today and in April 2023" now asks about today. On Numbers to know, fourteen "(April 2023: ...)" asides inside table cells moved into one gray note under each section's table, so that page too carries hand edits on top of `support.js` output. Exam day keeps its five short April 2023 asides: each is a few words, and the page is read the night before.
- **The exam facts come from Adobe's public exam page**: Expert level, 50 questions, 100 minutes, 33 to pass, online proctored, US$225 or US$150 in India, and Adobe's audience list. The four section names and weights (22, 30, 34, 14) match Adobe's.
- **Shared facts were checked against E610**, which was brought in line with E604 the same day. The one difference left was the 53-week year in the 4-5-4 caption, now worded the same in both books. E608 has still not been checked against either.
- **E604 keeps "Experience Platform" and the label "April 2023 documentation"**; E610's AEP spelling is E610's alone.
 Amit named it on 3 December 2026 and asked that nothing be done about it yet.

---

## 3. The Mock Tests section

### Pages

Six pages, agreed with Amit 3 December 2026. Only the four start pages are indexed.

| Page | URL | Indexed | What it holds |
|---|---|---|---|
| **Mock Tests front page** | `/mock-tests/` | Yes | The three exams as cards. The reader picks one. |
| **Exam start page**, one per exam | `/mock-tests/cja-business-practitioner/` and two more | Yes | Questions, minutes, pass mark, section weights, how the mock test works, and **Start**. |
| **The test** | `/mock-tests/test/` | No | Loads questions one at a time from the Worker, under the chosen exam's settings. |
| **The result** | `/mock-tests/result/` | No | Score, pass or fail, score per section, the full review, Download scorecard. |

**One start page per exam, because people search by exam**, such as "AD0-E608 practice test". A page about one exam, carrying its own title, facts and settings, can rank for that search, where one shared page would compete for all three and do each worse. Each exam front page in Certifications links to its own start page. The cost is one click: front page, exam page, Start.

**The test and result pages are kept out of search.** Their content arrives from the Worker after the reader starts, so a crawler sees an empty frame, and a result means nothing to anyone who did not sit the test. Both carry `noindex`, stay out of the sitemap and out of site search. They are shared by all three exams, as the Worker is.

**The report passes from test to result inside the tab.** It is held in that tab's session storage, so reloading the result page still shows it, and closing the tab removes it. A result link opened anywhere else shows "Start a mock test" instead of an empty page. Leaving the test page while the clock runs asks the reader to confirm first.

### What the reader sees

- One question at a time, with the question count, a countdown, **Mark for review**, and Previous / Next.
- Questions with more than one answer say how many to pick, as the real exam does.
- At the end, or when time runs out: the score, pass or fail, a score per exam section, and the full review: each question, the reader's answer, the correct answer, why it is correct, and why each wrong option is wrong.
- **Download scorecard**: the same report as a PDF. The first build uses the site's print system (Save as PDF), with no library. A real file download can be added if that proves clumsy on a phone.

Reloading the test page keeps the exam running. Closing the tab ends it. Nothing survives between attempts.

### Why it needs a server

The site is fixed files on GitHub Pages. Anything a fixed page can show has already been downloaded, and can be read in the browser's developer tools. So the bank never goes to the browser in one piece. A Cloudflare Worker holds it and gives out one exam at a time.

### How the server works

It keeps nothing. No database, no accounts.

1. **Start.** The browser sends the exam code. The Worker draws questions at random, in each section's official share, and returns a **signed token**: the question list, the start time and the deadline, signed with a secret only the Worker knows. The token holds IDs, not questions or answers.
2. **Question.** The browser asks for question *n* with the token. The Worker checks the signature and the deadline, and returns that question and its options only. No answer.
3. **Submit.** The browser sends the token and the answers. The Worker checks the signature and the time, marks the answers, and returns the full report for those questions only.

Because the token is signed, it cannot be edited to ask for other questions or more time.

**The limits, stated plainly.** A reader can screenshot every question they see. Someone who sits the same exam many times will slowly see most of its bank. Both are true of every online practice test. A larger bank is the only real answer, which is why each exam should grow toward 150 questions and more. Cloudflare's free plan allows 100,000 requests a day, which is about 1,900 complete attempts.

### Where things live

| What | Where | Why |
|---|---|---|
| The question bank and the Worker code | **A new private GitHub repository** under `amitdusane2026` | `amitdusane2026/amitdusane.com` is **public**. Anything committed there can be downloaded. |
| The running Worker | Amit's Cloudflare account, on a `workers.dev` address | `amitdusane.com` DNS is at Namecheap and points at GitHub Pages. A `workers.dev` address needs no DNS change on the live domain. |
| The signing secret | A Cloudflare Worker secret | Never in either repository. |
| The 200 transcribed practice-test questions | Amit's local preparation folder only | They are Adobe's material. They are a checklist and never enter any repository. |
| The six `/mock-tests/` pages | The public site repository | They hold no questions, only the exam settings and the code that talks to the Worker. |

The Worker answers only `https://amitdusane.com`, plus `localhost` and the staging address for a separate development Worker, so testing never uses the production bank's address.

### One-time setup that needs Amit

I can create the private repository with the GitHub access already on this machine. Cloudflare is different: connecting the command-line tool to his account opens a Cloudflare sign-in and permission page in his browser, and **that approval has to be his**. It happens once, at the start of phase 4.

---

## 4. The question bank

### One record per question

Everything Amit listed already exists in the apps.

| Field | Meaning |
|---|---|
| `id` | Stable ID, never reused |
| `exam` | AD0-E608, AD0-E610, AD0-E604 |
| `section`, `objective` | Exam section and objective number |
| `topic` | The lesson it belongs to, as text |
| `stem` | The question |
| `options` | The answer options |
| `correct` | Index or indexes of the right answers |
| `choose` | How many to pick (1 for single answer) |
| `explanation` | Why the correct answer is correct |
| `whyWrong` | One line per wrong option |
| `checked` | Date it was last checked against Adobe's documentation |
| `status` | `active` or `retired` (`replace` while a failed question waits for its replacement) |

The bank's own README lists the fields added during screening: `screen`, `replaces`, `replacedBy`, `previous`.

Exam settings (count, minutes, pass mark, section weights) sit in one small file per exam, checked against Adobe's published exam guide.

### Preparing the bank

1. **Extract** each app's questions into the record above. The source flags, update tags and personal notes are dropped.
2. **Transcribe** the 200 practice-test screenshots into a private list. They are images with no text, so this is done by reading each one.
3. **Screen** every mock-test question and every lesson "Check yourself" question against that list. An automatic word-overlap score flags anything close, and each flag is judged by hand. **A question fails if it shares the scenario or the option set with a practice-test question.** Testing the same fact through a new scenario and new wrong options passes.
4. **Replace** the 30 E610 questions modeled on the practice test, and anything else that fails, with new questions on the same objectives.
5. **Rewrite for the public.** "Priya asks" style scenarios stay. Anything addressed to Amit goes.
6. **Check balance.** Every section must have enough questions for its share of a 50-question exam, with room to spare, so two attempts do not repeat most of the paper.
7. **Separate from the lessons.** No mock-test question may also appear in a lesson's "Check yourself".
8. **Screen the lessons beyond Check yourself** (added after the December 2026 audit). Every worked example and every predict question inside a step is screened against the practice tests too: two predict questions matched practice entries outright. And a lesson never says what the exam "asks", "likes" or "wants"; it teaches the fact.
9. **When a stem changes, read every option, every whyWrong line and the explanation again.** The audit found six wrong answer keys and a dozen questions whose feedback described an older stem (a whyWrong about 1 March on a June question, "his" for Meera, "First Touch" options under a Linear stem), all left behind by rewrites. Fixes go through `tools/apply-audit.js`, which keeps the old stem and options under `previous` and resets `checked`.

### Phase 3, done 4 December 2026, awaiting Amit's review

- **Where things are.** The bank is `amitdusane2026/mock-test-bank`, **private**, at `5320711`. The practice-test transcription (200 questions, by Windows OCR, then read) is `Adobe Certifications Preparation/practice-tests-transcribed.json` in Amit's local preparation folder, and is in no repository. Screening reports quote Adobe's questions, so they stay outside every repository; the bank keeps only IDs and reasons in `screening/`.
- **Bank against the practice tests.** 44 questions failed: E604 36, E608 7, E610 1. **The E604 bank mirrors the practice test far more than the app admits**: it marks no question as modelled on it, yet 36 share an option set. Those 44, plus the 30 E610 questions the app already marked as modelled on the practice test, 74 in all, are retired and replaced with new questions on the same objectives. E610 questions built on facts that exist only as practice-exam answers were replaced with other facts from the same objective, not with the same fact reworded.
- **Lessons against the practice tests.** 47 Check yourself questions failed and were rewritten on the site: E608 23, E604 13, E610 11.
- **Bank against the lessons.** This was the large one. Both were built from the same objectives in the same apps, so **185 active bank questions asked what a lesson question asks**, often in nearly the same words. Each keeps its fact and options and has a new scenario and wording, with the old stem kept under `previous`. Same fact, new question passes, as with the practice tests. The line was drawn by hand from a word-overlap ranking, and below it questions share facts with lessons by design.
- **Balance.** Active: E604 198, E608 170, E610 117. Against a 50-question paper every section has at least twice its share; E610 section 4 is the thinnest, 15 against 8 needed per paper.
- **Every rewritten or new question carries `checked: null`**: written from the lessons, which were checked against Adobe's documentation, but not itself checked yet.

### Phase 4, built 5 December 2026, on `develop`

- **The six pages are built** and sit in the certification shell as a world of their own (`shape = "mocktest"` in `hugo.toml`), borrowing `world-cert.css`, with `world-mock.js` for the test and the result. The front page and the three start pages are indexed. The test and the result carry `noindex`, `_build: list: never` and `sitemap: disable`, so they are out of the sitemap, the home hints and search. There is **no search** on any Mock Tests page (Amit, 5 December 2026): a mock test is for checking yourself, and a reader who wants to learn goes to the guides or courses. The header's search button is hidden there and no search script loads. Each exam page in Certification Guides links its mock test under Start reading, and the home page's fifth column now shows one card per test.
- **Which Worker a build talks to** is `partials/mockapi.html`: `hugo server` uses `apilocal` (the Node copy, `worker/dev-server.mjs` in the bank repo), a production baseURL uses `api`, and anything else, staging included, uses `apidev`. **Both `api` and `apidev` are empty until the Workers are deployed**, and an empty value makes the start page say mock tests are not switched on in this copy, rather than fail on press.
- **The first full sitting found a real flaw.** Every correct answer in the bank is stored first, and the Worker served options in stored order, so always picking A scored 43 of 45. The Worker now shuffles each question's options per attempt and carries the order, signed, in the token (bank repo `3073dc7`). Always picking A now scores about chance, and the Worker test asserts it does not pass. **Any future bank tool must keep in mind that stored position means nothing to the reader.**
- **Checked locally against the Node Worker**: start, 50 questions answered, marked and navigated, the two-answer limit, reload mid-test, finish, the result with filters, the print copy (all questions, no controls), dark mode, the empty test and result pages, and a 375px phone with no sideways scroll.
- **Both Workers are deployed** (5 December 2026, after Amit approved the Cloudflare sign-in): `https://mock-tests-dev.amitdusane.workers.dev` answers localhost and staging, `https://mock-tests.amitdusane.workers.dev` answers amitdusane.com only, and each refuses the other's origin. Each has its own random `SIGNING_SECRET`, generated and piped straight into Cloudflare, never printed or stored. To redeploy after a bank change: `node tools/build-worker.js`, then from `worker/`, `npx wrangler deploy --env=""` and `npx wrangler deploy --env production`.

---

## 5. Order of work

Each phase ends at a point where Amit reads or judges something. Nothing launches without his word.

| Phase | Work | Ends when |
|---|---|---|
| **0. Names and rules** | `certifications-map.html` (titles, seotitles, slugs, descriptions for every page); the rules table above written into CLAUDE.md and `site-architecture.md`. Drafted 3 December 2026 | Amit approves the names |
| **1. Template, on AD0-E608** | The section's registry entries in `hugo.toml`, the capture-and-clean tooling, `world-cert.css`, the layouts (section front, exam front, lesson, glossary, numbers, pairs, exam day, credits), screenshot pipeline. First the exam front page and three lessons. | **Amit judges the design.** Then the remaining E608 pages are carried over, and Amit reads E608 |
| **2. AD0-E610 and AD0-E604** | The same pipeline. E610 gains its objectives page and an exam-wording check | Amit reads both |
| **3. The question bank** | Section 4 above, all three exams | Amit reviews the replaced questions and the screening results |
| **4. Mock Tests** | Private repository, Worker, development and production deployments (Amit approves the Cloudflare connection), the six `/mock-tests/` pages, the report, the scorecard | Amit sits one full mock test per exam |
| **5. Launch** | Home-page tiles for both sections, final build checks, then a launch decision | Amit says so, in that session |

Phase 3 depends on nothing in phases 1 and 2 and could run alongside them.

**Changed 5 December 2026, by Amit: one review, at the end, on staging.** The "Ends when" column above no longer gates each phase. Every phase is built on `develop` and lands on `amitdusane-stage.pages.dev`; Amit reviews the whole site there in his own time, after all of it is built, together with the other unlaunched work. Production follows in one launch, on his word. Phase 4 therefore goes ahead without waiting for the Phase 3 review, and Amit sits the mock tests on staging. The pre-launch checks run on 5 December passed and are worth repeating before that launch.

**Launch is tied to the rest of `develop`.** Website Basics, the Mobile SDK rail rebuild, the Why? panel fix and Basics search are already waiting on `develop`. A normal launch ships all of them together. Shipping Certifications alone would mean the hotfix route CLAUDE.md describes. That choice belongs to phase 5.
