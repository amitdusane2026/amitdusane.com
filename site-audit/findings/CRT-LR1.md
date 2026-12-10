# CRT-LR1: Language and house rules, Certification Guides front page and the AD0-E608 book

- **Batch**: CRT-LR1
- **Check**: LR (Language and house rules)
- **Scope**: `amitdusane-site-complete/content/certifications/_index.html` and all 33 files in `amitdusane-site-complete/content/certifications/cja-business-practitioner/`: the exam page, 28 lessons, Glossary, Numbers to know, Commonly confused and Exam day.
- **Files read**: all 34 in scope, read in full as extracted text, with the raw HTML checked at each cited line. Also read: `CLAUDE.md`, `certifications-plan.md`, `static/world-cert.css` (class vocabulary).
- **Machine checks that passed** (not listed below): every description is 110 to 160 characters (range 135 to 160); no em or en dashes; no inline citation markers; no `<a>` inside any lesson body (links are only on the reference pages, which the plan allows); no "see Lesson", no other exam named, no notes addressed to Amit; every class used exists in `world-cert.css` or `chrome.css`; div balance holds in every file; all 28 lessons carry the seven parts in the fixed order; the counts printed on the reference pages are right (120 glossary terms, 73 numbers in 24 groups, 19 confused sets, 26 traps).
- **Findings**: 18 (wrong 2, rule 4, language 12)

---

### 1. Lessons carry a "Lesson" column naming other lessons

- **Severity**: rule
- **Page**: `cja-business-practitioner/choosing-the-correct-component.html:111`; `cja-business-practitioner/workspace-projects-and-panels.html:51`
- **Quote**: `<th>Lesson</th>` … "1.1", "1.3", "4.3 and this lesson" (4.5); "2.4, 2.5", "4.1", "4.4", "not covered" (2.3)
- **Problem**: Two lesson-body tables have a third column that sends the reader to other lessons by number. This is a reference to other lessons inside a lesson, which the book rule forbids. In 2.3 the column also says "not covered", which speaks about the book rather than the product.
- **Evidence**: CLAUDE.md, "Certification is a section type of its own": "A lesson carries no links in its body, no 'see Lesson 1.3'"; certifications-plan.md §1 decision 4, and "Decided while building phase 1": "A lesson's pointers to other lessons are rewritten, not deleted".
- **Confidence**: high
- **Suggested fix**: Delete the Lesson column from both tables. The other columns already carry the content.

### 2. "Let's build them": first person

- **Severity**: rule
- **Page**: `cja-business-practitioner/segments-containers-and-rules.html:44`
- **Quote**: "Ravi needs an Exclude on Person, so staff people disappear with all their data. Let's build them."
- **Problem**: "Let's" is "let us", which is first person plural in narrative prose. It is also the only contraction in the book outside quoted speech and UI labels.
- **Evidence**: CLAUDE.md, Voice > Mechanics: "Second person only. Zero first person."; certifications-plan.md §2 "Rules for this section type": second person, unchanged.
- **Confidence**: high
- **Suggested fix**: "The steps below build them."

### 3. First person in table cells outside quoted speech

- **Severity**: rule
- **Page**: `cja-business-practitioner/exploratory-analysis.html:70`; `cja-business-practitioner/organizing-projects.html:33`
- **Quote**: "I know the dimension and want to dig" / "I am new, or want a quick answer with a chart" / "Find my key projects fast"
- **Problem**: Table rows are written in the reader's first person, with no speaker and no quotation marks, so they are narrative text and not character speech. "Want to dig" is also an idiom.
- **Evidence**: CLAUDE.md, Voice > Mechanics: "Zero first person. The documented exception is quoted speech."
- **Confidence**: medium
- **Suggested fix**: "You know the dimension and want more detail" / "You are new, or want a quick answer with a chart" / "Find your key projects fast"

### 4. Idioms and phrasal verbs in narrative prose

- **Severity**: language
- **Page**: `segments-containers-and-rules.html:128` ("Three details catch people out"); `report-builder.html:26` ("finance team lives in Excel"); `charts-and-summary-visualizations.html:26` ("a wall of freeform tables"); `business-question-to-components.html:31` ("spot the near-miss options"); `freeform-table.html:34` ("the table at the heart of Analysis Workspace"); `numbers-to-know.html:13` ("Questions often turn on one of these numbers"); `finding-and-reading-components.html:171` ("an administrator has signed off"); `segments-containers-and-rules.html:43` ("They point straight at the container"); `sharing-projects.html:72` ("cuts off people who had the old one"); `exam-day.html:27` ("Mark and move on"); `where-the-data-comes-from.html:34` ("what sits behind it"); `audiences.html:78` ("Worth a journey.")
- **Quote**: "Three details catch people out:"
- **Problem**: Each one is an idiom, a phrasal verb or a figure of speech that a non-native reader has to decode. "Catches people out" is the example CLAUDE.md itself gives of what not to write. "Turn on" can be read as the UI action "turn on", and "Worth a journey" reads as a pun on Journey Optimizer, not as a plain recommendation.
- **Evidence**: CLAUDE.md, "What this site is for": the reader is not a native English speaker; "Plain word over idiom, every time"; Amit's example "catches people out" should be "confuses people".
- **Confidence**: high
- **Suggested fix**: "Three details confuse people:" / "uses Excel for all its reports" / "a page of nothing but freeform tables" / "notice the options that are almost right" / "the main table of Analysis Workspace" / "Many questions depend on one of these numbers" / "has approved" / "They show the container" / "blocks people who had the old one" / "Mark it and go to the next question" / "what is behind it" / "The audience is worth a Journey Optimizer journey."

### 5. Idioms inside the characters' speech

- **Severity**: language
- **Page**: `finding-and-reading-components.html:28` ("While you are at it", "Somebody should clean up"); `mobile-scorecards.html:26` ("When something looks off"); `organizing-projects.html:28` ("takes forever"); `workspace-projects-and-panels.html:29` ("land straight on"); `outliers-and-anomalies.html:29` ("Where will this month's revenue land"); `freeform-table.html:31` ("crashes to zero", "It looks like sales died"); `choosing-a-data-view.html:29` ("differ from ours, by the hour")
- **Quote**: "The US team's daily totals differ from ours, by the hour."
- **Problem**: Quoted speech is allowed to be in the first person, but the plain-language rule still covers every word on the site. "By the hour" is the worst case: it usually means "hourly" or "very fast", but here it means the day boundary is shifted by some hours, so a reader can take the wrong meaning from the problem the lesson then solves.
- **Evidence**: CLAUDE.md, "What this site is for": the non-native reader "governs every word choice in every section"; certifications-plan.md §2 rules table: plain language "Unchanged".
- **Confidence**: medium
- **Suggested fix**: "The US team's daily totals differ from ours, because their days start at a different hour." The others: "Also", "remove them", "looks wrong", "takes a long time", "open directly at", "end", "drops to zero", "It looks like there were no sales".

### 6. India-specific units and terms, not explained

- **Severity**: language
- **Page**: `where-the-data-comes-from.html:26` ("12 lakh … 3 lakh"); `calculated-metrics-builder.html:120` (column heads "Revenue, ₹ lakh"); Indian digit grouping at `attribution-in-reports.html:91` (₹50,00,000), `calculated-metric-functions.html:61` (₹1,20,000), `calculated-metrics-builder.html:36` (₹9,00,000); "IST" without explanation at `choosing-a-data-view.html:56` and `comparing-periods.html:51`
- **Quote**: "People says 12 lakh. We have 3 lakh customers. Which is right?"
- **Problem**: "Lakh" (100,000) and the 2-digit grouping are not known outside South Asia. A reader outside that region cannot tell 12 lakh from 12,000, and the Priya problem depends on the two sizes. "IST" is not explained before it is used to reason about time zones.
- **Evidence**: CLAUDE.md, "What this site is for": "Analogies only from things every human has met … never … anything culture-specific"; "Define a technical term before using it in an argument."
- **Confidence**: medium
- **Suggested fix**: "People says 1.2 million. We have 300,000 customers." Use international grouping (₹5,000,000) and the column head "Revenue, ₹100,000s". "an India Standard Time (IST) data view".

### 7. The abbreviations AA and CJA are never spelled out in the lessons

- **Severity**: language
- **Page**: all 28 lessons, for example `business-question-to-components.html:153` (h2 "Unlearn from AA", table head "AA habit") and `:24` (first use of "CJA"); exam page `_index.html` drawing label "AEP DATASETS"
- **Quote**: `<h2 id="unlearn-from-aa"><span class="c-n">4</span>Unlearn from AA</h2>`
- **Problem**: Every lesson uses "AA" in a heading and a table head, and most never write "Adobe Analytics (AA)". "Customer Journey Analytics" never appears in the body of 26 of the 28 lessons. A reader who lands on one lesson from search meets both abbreviations without an explanation. The exam page drawing uses "AEP", which the E608 book otherwise avoids.
- **Evidence**: CLAUDE.md, "What this site is for": "Define a technical term before using it"; the completed-site rule in "Section anatomy" (the reader arrived from a search engine); CLAUDE.md names the lesson part "unlearn from Adobe Analytics"; certifications-plan.md (E610 spells AEP out once per lesson, while E604 and E608 keep "Experience Platform").
- **Confidence**: medium
- **Suggested fix**: Heading "Unlearn from Adobe Analytics" and table head "Adobe Analytics habit". Write "Customer Journey Analytics (CJA)" at the first use in each lesson. Use "EXPERIENCE PLATFORM DATASETS" in the drawing.

### 8. Commentary on Adobe's documentation pages in the lesson body

- **Severity**: language
- **Page**: about 40 places. The heaviest are `freeform-table.html:115-117` (three paragraphs of "wording warning" and "wording conflict"); `attribution-in-reports.html:58, 60, 123`; `attribution-models.html:81`; `calculated-metric-functions.html:60, 146`; `choosing-the-correct-component.html:51`; `curating-project-data.html:42, 45`; `date-ranges.html:60, 86, 89`; `downloading-sending-scheduling.html:77, 124`; `outliers-and-anomalies.html:74, 82, 94, 131`; `audiences.html:38, 51, 94, 103`; `annotations-and-component-management.html:134`; `report-builder.html:80`; `sharing-projects.html:49, 54`; `organizing-projects.html:47`; `mobile-scorecards.html:89`; `segments-containers-and-rules.html:117`; `exploratory-analysis.html:114`; `workspace-projects-and-panels.html:97`; `charts-and-summary-visualizations.html:92`
- **Quote**: "The Curate projects page's own description of it, curating to the components in use, is hidden in a comment."
- **Problem**: These sentences discuss which Adobe page says what, text "hidden in its source", a screenshot "Adobe has hidden", and "apparently a find-and-replace slip". The reader has not read those pages, cannot tell which one "the same page" or "today's page" means, and has to read each sentence twice. Several then give no answer (attribution-in-reports 60, choosing-the-correct-component 51, workspace-projects-and-panels 97). At `downloading-sending-scheduling.html:77` a plain paragraph outside the gray note discusses the 2023 page.
- **Evidence**: CLAUDE.md, "What this site is for": the non-native reader, and no sentence a reader must read twice; certifications-plan.md §2 "Exam-era wording notes": "repeated discussion of the 2023 documentation goes in gray notes, so it does not break the learning flow".
- **Confidence**: medium
- **Suggested fix**: Give the answer the lesson stands behind in one plain sentence. Where an exam option may follow the other wording, put it in one short gray note, for example: "Some Adobe pages say the model ignores the allocation; if an option says that, it is reading that page." Remove remarks about hidden source text, hidden screenshots and editing slips.

### 9. The Share with anyone lesson contradicts itself on changing the date range

- **Severity**: wrong
- **Page**: `cja-business-practitioner/sharing-projects.html:76` and `:91`
- **Quote**: "Recipients see segments applied during curation and can change the date range" (76) / "A Share with anyone recipient can only view the project, without interacting" (91)
- **Problem**: Step 3 says these recipients can change the date range, and step 4 says they can only view. Each sentence then quotes the other page as the exception. A candidate cannot tell which answer to give, and the lesson's own Result row (107) adds a date range drop-down for them, which is only needed if the step 4 claim is true.
- **Evidence**: CLAUDE.md, "Give opinions, not options"; QA_Rulebook consistency within a page.
- **Confidence**: medium
- **Suggested fix**: State one answer in both places, with the other reading in one gray note.

### 10. A yearly schedule option is named "by day of the month" but described by weekday

- **Severity**: wrong
- **Page**: `cja-business-practitioner/downloading-sending-scheduling.html:74`
- **Quote**: "Send yearly by day of the month | A day of the week, week of the month and month"
- **Problem**: The label and its description do not agree. The description is the "by day of the week" option, and the next row, "Send yearly by specific date", already covers a day of the month. A candidate who memorizes the table learns an option name that does not match what it does.
- **Evidence**: The table's own pattern: the monthly rows pair "by day of the week" with "the second Monday" and "by day of the month" with "the 1st".
- **Confidence**: medium
- **Suggested fix**: "Send yearly by day of the week | A day of the week, week of the month and month"

### 11. Ungrammatical sentence about PDF rendering

- **Severity**: language
- **Page**: `cja-business-practitioner/downloading-sending-scheduling.html:58`
- **Quote**: "Past 5 minutes, you are offered to email it instead."
- **Problem**: "You are offered to email it" is not grammatical English, and "Past 5 minutes" is unclear.
- **Evidence**: Task brief: report grammar errors; CLAUDE.md plain-language rule.
- **Confidence**: high
- **Suggested fix**: "After 5 minutes, Workspace offers to email it to you instead."

### 12. "exclude and and exclude or" reads as a typo

- **Severity**: language
- **Page**: `cja-business-practitioner/sequential-segments.html:118`
- **Quote**: "first match (the Women page or the Men page, then checkout), exclude and and exclude or (did not visit a set of pages"
- **Problem**: The names of Adobe's two examples are set as plain lower-case words, so "and and" looks like a doubled word and the sentence has to be read twice.
- **Evidence**: CLAUDE.md, "What this site is for": the non-native reader.
- **Confidence**: high
- **Suggested fix**: "First match (…), Exclude AND and Exclude OR (…)", or "the examples called Exclude AND and Exclude OR".

### 13. Sentences a reader needs to read twice

- **Severity**: language
- **Page**: `calculated-metrics-builder.html:86`; `quick-segments-and-where-to-apply.html:99`; `attribution-in-reports.html:70`
- **Quote**: "Metrics are the only single components." / "a Silver column would show Gold and Silver, which is nobody." / "Applied when no other attribution exists, a model covers the whole column tree."
- **Problem**: The first does not say what "single" means. The second calls a column "nobody". The third puts the condition first and the subject late, which is the shape CLAUDE.md names as the main cause of re-reading.
- **Evidence**: CLAUDE.md, Voice > Mechanics: "Put the subject at the front. One idea per sentence."
- **Confidence**: medium
- **Suggested fix**: "Only metrics go into the definition on their own; everything else wraps metrics in a container." / "a Silver column would count people who are both Gold and Silver, which is nobody." / "If the table has no other attribution, the model applies to the whole column, breakdowns included."

### 14. "Today, Wednesday 2 Dec 2026" ties a worked example to one day

- **Severity**: language
- **Page**: `cja-business-practitioner/date-ranges.html:88`
- **Quote**: "Today, Wednesday 2 Dec 2026, that gives Monday 23 Nov to Sunday 29 Nov 2026."
- **Problem**: "Today" is true on one day only. Read on any other date, it says the wrong thing about when "today" is, in a lesson about rolling dates.
- **Evidence**: CLAUDE.md completed-site rule (write for a reader who arrives at any time); plain language.
- **Confidence**: medium
- **Suggested fix**: "Run on Wednesday 2 Dec 2026, that gives Monday 23 Nov to Sunday 29 Nov 2026."

### 15. "ANDed" and "ORed" used as verbs

- **Severity**: language
- **Page**: `exam-day.html:46`; `journey-visualizations.html:120`, `:154`
- **Quote**: "In a fallout touchpoint, segments are ANDed; items are ORed."
- **Problem**: Programmer jargon made into verbs. A non-native reader may not recognize them, and the same lesson already says it plainly at line 48 ("joined with AND … with OR").
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom.
- **Confidence**: medium
- **Suggested fix**: "In a fallout touchpoint, segments are joined with AND; items with OR."

### 16. Figure captions are paragraphs, not one sentence

- **Severity**: rule
- **Page**: `freeform-table.html:50` (six sentences, about 90 words); three-sentence captions at `segments-containers-and-rules.html:37, 167`, `sequential-segments.html:32`, `calculated-metric-functions.html:34, 108`, `curating-project-data.html:51`, `annotations-and-component-management.html:36`
- **Quote**: "An Indigo Loom freeform table. The three Sessions rows add up to more than 48,200: one session can view several categories…"
- **Problem**: The freeform-table caption does the explaining that the paragraphs after it do again (Fact 2 and the check question at 120 repeat it), which is the caption-duplicates-prose fault. The screenshot "Look at:" captions are not included here.
- **Evidence**: CLAUDE.md, "A figure carries labels, not prose": figcaption, "One takeaway … One sentence"; "All three saying the same thing is the failure".
- **Confidence**: medium
- **Suggested fix**: "An Indigo Loom freeform table: rows can add up to more than the total." Let Fact 2 and step 4 do the explaining.

### 17. "adhoc" and "ad hoc" in the same lesson, and "Off-line"

- **Severity**: language
- **Page**: `quick-segments-and-where-to-apply.html:65` ("ad hoc filter") against `:122` and `:172` ("adhoc"); `calculated-metrics-builder.html:108` ("adhoc"); `report-builder.html:110` ("Off-line mode")
- **Quote**: "A filter created in the calculated metric builder from a dimension was called an adhoc filter"
- **Problem**: The standard spelling is "ad hoc", and one lesson uses both forms for 2023 terms. "Off-line" is not the American spelling, which is "offline".
- **Evidence**: Task brief: American spelling, spelling errors.
- **Confidence**: low (Adobe's 2023 page may have printed "Adhoc"; if so, keep it only inside the quotation marks)
- **Suggested fix**: "an ad hoc filter" outside quotes; "Offline mode".

### 18. Check-yourself items that are fragments or read as instructions

- **Severity**: language
- **Page**: `attribution-in-reports.html:133` (Q1); `date-ranges.html:145` (Q7); `date-ranges.html:133` (Q1); `attribution-models.html:139` (Q6)
- **Quote**: "Compare Last Touch, First Touch and Linear for one metric and one dimension, with charts built for you?"
- **Problem**: Q1 is an order with a question mark, so it does not say what is being asked. "One dimension's metric for two different months, side by side?" is not clear about what is wanted. Telegraphic questions are harder for a non-native reader than complete ones.
- **Evidence**: Task brief: grammar in Check yourself questions; CLAUDE.md plain language.
- **Confidence**: low
- **Suggested fix**: "Which panel compares Last Touch, First Touch and Linear for one metric and one dimension, with charts built for you?" / "How do you show one metric for two different months, side by side, in one table?"

END OF FINDINGS
