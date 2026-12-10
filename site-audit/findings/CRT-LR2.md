# CRT-LR2 findings

- **Batch**: CRT-LR2
- **Check**: LR (Language and house rules)
- **Scope**: all 28 files in `amitdusane-site-complete/content/certifications/cja-developer-professional/` (the AD0-E610 book: exam page, 23 lessons, glossary, numbers to know, commonly confused, exam day)
- **Files read**: all 28 in scope, in full, including figure and SVG text; `CLAUDE.md` (the sections named in the brief); `content-component-rulebook.html` (prose rules, front matter, checklist); `QA_Rulebook.html`; `certifications-plan.md`.
- **Number of findings**: 21 (wrong 3, rule 5, language 13)

Checked and fine, so not listed: no em or en dashes anywhere (characters and entities); no inline citation markers; no links inside any lesson body (the only `<a>` tags are the lesson pills on the reference pages, which the plan allows); no notes addressed to Amit ("practice test", "Missed", "Updated 13 Nov" all absent); every description is 110 to 160 characters (129 to 158); every class used exists in the site stylesheets; div, details, figure, table, list, p and span tags balance in every file; every lesson carries the seven parts in the fixed order; the glossary hook, the 27 traps on Exam day, the 43 pairs on Commonly confused and the 81 rows on Numbers to know all match their counts (except the glossary body line, finding 8). The certification world's own `c-*` component vocabulary was not judged against the learning-world quick reference, because that table governs the learning world. Quoted speech by the Indigo Loom characters was not counted as first person.

---

### 1
- **Severity**: rule
- **Page**: `amitdusane-site-complete/content/certifications/cja-developer-professional/what-a-connection-needs.html` line 22; also `_index.html` line 200
- **Quote**: "Section 2 started with a finished connection. Now go back one step."
- **Problem**: Lesson 1.1 is the first page of the book (weight 1), so the reader has not seen Section 2. The opener points at another part of the book and assumes an order the book does not have; the exam page's "Section 1 lessons show how it was built. Section 2 starts with what you do next" says the same and contradicts the contents list that follows it.
- **Evidence**: CLAUDE.md, "Certification is a section type of its own": "Each exam is a book, read in order. A lesson carries no ... 'see Lesson 1.3'"; certifications-plan.md decision 4.
- **Confidence**: high
- **Suggested fix**: 1.1: "Indigo Loom's data sits in Adobe Experience Platform (AEP) as datasets: ..." (drop the first two sentences). Exam page: "Section 1 shows how that connection is built. Section 2 then turns it into data views."

### 2
- **Severity**: rule
- **Page**: `.../other-component-settings.html` line 103; `.../where-schemas-and-datasets-live.html` line 82; `.../fields-into-components.html` line 153; `.../building-a-connection.html` line 115; `.../your-first-data-view.html` line 167
- **Quote**: "Two links to earlier lessons." / "Links to earlier lessons" / "Section 5 covers them." / "(Section 2)" / "It is big enough for a lesson of its own."
- **Problem**: Lessons point the reader to other lessons or sections of the book. Two of them literally call themselves "links to earlier lessons", which the plan says were to be rewritten so the sentence carries the content itself.
- **Evidence**: CLAUDE.md, "Each exam is a book, read in order"; certifications-plan.md decision 4 and "A lesson's pointers to other lessons are rewritten, not deleted".
- **Confidence**: high (medium for the 2.1 line)
- **Suggested fix**: 2.5: "Two more facts about No value options." 5.4 step label: "The rest of the left rail". 2.2: "They are set in AEP and are read-only here." 1.5 table: "Then components and settings". 2.1: "It holds many settings. For now, know that it is the third tab, and what it looks like."

### 3
- **Severity**: rule
- **Page**: `.../your-first-data-view.html` lines 61, 65, 73; `.../attribution.html` lines 76, 98; `.../dule-labels-and-policies.html` line 49
- **Quote**: "Now let's build them." / "Here is the map we will walk through." / "We will build Priya's data view first" / "in our story" / "measure our sites or apps"
- **Problem**: First person outside quoted speech. None of these is a character speaking.
- **Evidence**: CLAUDE.md, Voice > Mechanics: "Second person only. Zero first person"; rulebook checklist "Zero I / my / we / our / us outside quoted speech".
- **Confidence**: high
- **Suggested fix**: "Now build them." / "Here is the map of the steps below." / "Build Priya's data view first" / "in this story" / "measure your sites or apps"

### 4
- **Severity**: rule
- **Page**: `.../attribution.html` lines 48, 49, 84; `.../dule-labels-and-policies.html` lines 69, 93 (twice), 94, 162; `.../segments-across-data-sources.html` line 45; `.../finding-component-labels.html` line 95; `.../queries-for-data-quality.html` line 44
- **Quote**: "greyed out at Reporting window" / "(grey bar)" / "the query is cancelled"
- **Problem**: British spellings. The same book writes "gray notes" on its exam page.
- **Evidence**: `content-component-rulebook.html`, prose rules: "American spelling. Throughout."
- **Confidence**: high
- **Suggested fix**: "grayed out", "gray bar", "canceled"

### 5
- **Severity**: rule
- **Page**: `.../dule-labels-and-policies.html` lines 28, 34 (spelled out only at line 104)
- **Quote**: "labels are applied in AEP, at the schema"
- **Problem**: The short form is used in the gray note and in Fact 1 before the lesson spells out "Adobe Experience Platform (AEP)" near the end, in step 5. Every other lesson spells it out at its first mention in prose.
- **Evidence**: certifications-plan.md, "E610 says AEP, spelled out once per lesson ... at its first mention in prose".
- **Confidence**: high
- **Suggested fix**: Line 28: "Adobe Experience Platform (AEP) documentation now rarely uses that name"; line 104: "AEP enforces policies automatically".

### 6
- **Severity**: wrong
- **Page**: `.../dimensions-and-metrics-in-workspace.html` lines 173 to 174
- **Quote**: "Which four groups of factors does it show? ... Query, network, browser and project factors"
- **Problem**: Step 6 of the same lesson says the page compares the project "in three groups" (Network, Browser, Project) and that query factors are ones "the page does not grade". The check question and its answer contradict the lesson, so a reader learns two different answers.
- **Evidence**: The same page, lines 96, 97 and 104.
- **Confidence**: high
- **Suggested fix**: "Which three groups of factors does it show?" / "Network, browser and project factors, each against Adobe's guideline."

### 7
- **Severity**: wrong
- **Page**: `.../ingestion-anomalies.html` line 155
- **Quote**: "No, unless partial ingestion was enabled and errors stayed under the threshold."
- **Problem**: The lesson says that with partial ingestion a batch fails only above the error threshold (line 42). A batch under the threshold therefore does not show Failed, so the "unless" case cannot apply to the batch in the question and confuses the rule.
- **Evidence**: The same page, lines 41 and 42; `previewing-data.html` line 50.
- **Confidence**: medium
- **Suggested fix**: "No. A batch fails as a whole, or above the error threshold with partial ingestion. Correct the data and ingest it again."

### 8
- **Severity**: wrong
- **Page**: `.../glossary.html` line 13
- **Quote**: "81 terms, A to Z, each explained in one or two lines."
- **Problem**: The page lists 80 terms, and its own hook (line 11) says "80 terms".
- **Evidence**: Count of the `dt` entries on the page.
- **Confidence**: high
- **Suggested fix**: "80 terms, A to Z, each explained in one or two lines."

### 9
- **Severity**: language
- **Page**: `.../latency-and-data-availability.html` line 138
- **Quote**: "Ingestion may take up to 4 hours."
- **Problem**: The lesson teaches that the 4 hours is only the second hop and that the total with stitching is up to 5 hours. "Ingestion" without the hop reads as the total time, which is the trap the lesson warns about.
- **Evidence**: The same page, lines 31, 53 and 100.
- **Confidence**: medium
- **Suggested fix**: "The data lake to CJA hop takes up to 4 hours, so up to 5 hours in total."

### 10
- **Severity**: language
- **Page**: `.../other-component-settings.html` line 179
- **Quote**: "Check the setmap picture."
- **Problem**: "setmap" is an internal name for the figure. The reader never sees that word and cannot tell which picture is meant.
- **Evidence**: CLAUDE.md, "What this site is for": "Define a technical term before using it".
- **Confidence**: high
- **Suggested fix**: "Check the picture in part 2."

### 11
- **Severity**: language
- **Page**: `.../derived-fields.html` lines 31, 71, 159; `.../fields-into-components.html` lines 64, 152, 226; `.../other-component-settings.html` lines 170, 172; `.../where-to-configure-what.html` lines 34, 124, 137; `.../ingestion-methods.html` lines 118, 119; `.../queries-for-data-quality.html` lines 5, 30; `.../previewing-data.html` line 42; `.../persistence.html` line 37; `.../numbers-to-know.html` line 13; `.../ingestion-anomalies.html` line 41
- **Quote**: "on the fly" / "Out of the box" / "removed for good" / "going forward" / "end of the road" / "a handful of" / "one-off" / "turn on one of these numbers"
- **Problem**: Idioms and phrasal verbs a non-native reader cannot decode. "Questions often turn on one of these numbers" can be read as "switch on"; "happy path", "Go with", "hold on to" and "neat" are the same kind.
- **Evidence**: CLAUDE.md, "Plain word over idiom, every time" and the paragraph before it.
- **Confidence**: high
- **Suggested fix**: "at report time" / "By default" / "removed permanently" / "only for new data" / "the final destination" / "a few" / "single" / "depend on one of these numbers" / "Normal states" / "Use" / "remember" / "A useful detail"

### 12
- **Severity**: language
- **Page**: `.../ingestion-methods.html` lines 22, 80, 107; `.../latency-and-data-availability.html` line 68
- **Quote**: "store tills that export a file each night"
- **Problem**: "Till" is British English for a cash register and a word many non-native readers will not know.
- **Evidence**: `content-component-rulebook.html` "American spelling"; CLAUDE.md "Plain word over idiom".
- **Confidence**: medium
- **Suggested fix**: "store cash registers that export a file each night" (and "register file" elsewhere)

### 13
- **Severity**: language
- **Page**: `.../attribution.html` lines 47, 111; `.../ids-and-stitching.html` lines 80, 82; `.../other-component-settings.html` lines 57, 72, 86, 116, 130; `.../persistence.html` line 47; `.../finding-component-labels.html` line 44
- **Quote**: "tick Set attribution"
- **Problem**: "Tick" for a checkbox is British usage. In American English it is "select" or "check", and the non-native reader is more likely to know "select".
- **Evidence**: `content-component-rulebook.html` "American spelling"; CLAUDE.md "Plain word over idiom".
- **Confidence**: medium
- **Suggested fix**: "select Set attribution"

### 14
- **Severity**: language
- **Page**: `.../your-first-data-view.html` line 248
- **Quote**: "Come back to this part when you revise."
- **Problem**: "Revise" meaning "study again" is British. In American English it means "edit", so the sentence reads as an instruction to change something.
- **Evidence**: `content-component-rulebook.html` "American spelling"; CLAUDE.md "Plain word over idiom".
- **Confidence**: medium
- **Suggested fix**: "Come back to this part when you review."

### 15
- **Severity**: language
- **Page**: `.../latency-and-data-availability.html` lines 56, 64; `.../ids-and-stitching.html` line 51; `.../dule-labels-and-policies.html` lines 93, 139; `.../where-schemas-and-datasets-live.html` lines 35, 142; `.../vocabulary-of-aep-and-cja.html` line 100; `.../business-question-to-components.html` line 167; `.../where-to-configure-what.html` lines 29, 112; XDM throughout from `what-a-connection-needs.html` line 30
- **Quote**: "within the 90-minute SLT" / "not contractual SLAs" / "Analytics MCP servers" / "ML-assisted" / "VRS = data view" / "AOV" / "RTCDP"
- **Problem**: Abbreviations used without being spelled out. XDM is expanded only on the glossary page, never in a lesson.
- **Evidence**: CLAUDE.md, "Define a technical term before using it in an argument".
- **Confidence**: high
- **Suggested fix**: "within the 90-minute service level target" / "not contractual service level agreements" / "AI assistants that connect through MCP (Model Context Protocol)" / "assisted by machine learning" / "virtual report suite = data view" / "average order value" / "Real-Time Customer Data Platform" / "Experience Data Model (XDM)" at first use

### 16
- **Severity**: language
- **Page**: `.../ingestion-anomalies.html` lines 41, 157
- **Quote**: "Retained out of master" / "have data written to master" / "Promotion hit an error and is being retried"
- **Problem**: "master" and "promotion" are internal batch terms that the lesson never explains, so the batch states and the Retrying answer cannot be understood.
- **Evidence**: CLAUDE.md, "Define a technical term before using it in an argument".
- **Confidence**: medium
- **Suggested fix**: "written to the dataset" / "Writing the batch to the dataset hit an error and is being retried"

### 17
- **Severity**: language
- **Page**: `.../other-component-settings.html` line 123; `.../your-first-data-view.html` line 255
- **Quote**: "Metric formatting can not be overridden" / "Connection can then not be deleted."
- **Problem**: "can not" should be "cannot", and the second sentence has broken word order and no article.
- **Evidence**: Standard grammar; the brief asks for grammar errors.
- **Confidence**: high
- **Suggested fix**: "Metric formatting cannot be overridden" / "The connection then cannot be deleted."

### 18
- **Severity**: language
- **Page**: `.../where-to-configure-what.html` line 103
- **Quote**: "If you need" / "Needed in Flow, Fallout, Cohort table or Histogram"
- **Problem**: The last card of the decision figure reads "If you need Needed in Flow...", which is broken grammar.
- **Evidence**: The other five cards in the same figure follow "If you need" with a noun phrase.
- **Confidence**: high
- **Suggested fix**: "A metric in Flow, Fallout, Cohort table or Histogram"

### 19
- **Severity**: language
- **Page**: `.../commonly-confused.html` line 29
- **Quote**: "\"Orders based on loyalty tier\": what follows \"based on\" is the breakdown, so profile."
- **Problem**: The pair is Event dataset versus Summary dataset, but the second half of the test is about a profile dataset, so the reader cannot see how it separates the two.
- **Evidence**: The page's own heading (line 27) and intro: "Each set ends on the one test that tells them apart".
- **Confidence**: medium
- **Suggested fix**: "Tell them apart: No Person ID and aggregated numbers: summary. One row per thing that happened to a person: event."

### 20
- **Severity**: language
- **Page**: `.../numbers-to-know.html` lines 13, 30, 127
- **Quote**: "in 13 groups, in the order the lessons teach them"
- **Problem**: The groups are not in lesson order (Workspace, lessons 4.x, comes before Query Service and the second Ingestion group, lessons 3.x), and two groups carry the same heading, "Ingestion", for different lessons.
- **Evidence**: The page's group headings and lesson pills.
- **Confidence**: medium
- **Suggested fix**: "in 13 groups, roughly in lesson order", and rename the second group "Data quality checks"

### 21
- **Severity**: language
- **Page**: `.../business-question-to-components.html` line 30
- **Quote**: "Four people, one week." (cards: Asha, Ravi, Meera, John)
- **Problem**: Ravi (the BI developer) and Meera (the app product manager) are cast members in every lesson. Here they appear as shoppers, which a reader following the case can misread.
- **Evidence**: `_index.html` lines 193 to 198, the cast list.
- **Confidence**: low
- **Suggested fix**: Replace Ravi and Meera with two new shopper names, for example Kabir and Sara.

END OF FINDINGS
