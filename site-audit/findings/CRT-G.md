# CRT-G findings

- **Batch**: CRT-G
- **Check**: G (Legal and trust)
- **Scope**: all 94 files under `amitdusane-site-complete/content/certifications/`: the section front page and three exam books, `cja-business-practitioner/` (AD0-E608), `cja-developer-professional/` (AD0-E610) and `cja-developer-expert/` (AD0-E604). Also all 135 images they reference under `amitdusane-site-complete/static/img/cert/`, every one viewed, and `content/credits.html`, which the section's credit line links to.
- **Files read**: `CLAUDE.md` (the sections named in the brief), `certifications-plan.md` and `content/credits.html`. All 94 content files were searched by script: every screenshot figure and credit, every Check yourself and predict question (867 `<summary>` elements), every Exam warning box, and phrases about exams, guarantees, affiliation, real names and email addresses. These were read in full: the three exam pages, the three Exam day pages, the front page, two lessons, and the context of every hit. Also read: the templates that render this content (`layouts/certlesson/single.html`, `layouts/certifications/list.html` and the footers in `baseof.html`), `cert-tools/images.json` (the source path of every image) and the `license.md` of both source repositories through the GitHub API.
- **Findings**: 10 (legal 9, rule 1)

These checks passed and are not listed below:
- All 276 screenshot figures carry a `.c-src` credit. The 142 cropped figures say "Part of the ...", and the 134 full ones say "Adobe screenshot: ...".
- All 135 images come from `AdobeDocs/analytics-platform.en` (122) or `AdobeDocs/experience-platform.en` (13), according to `cert-tools/images.json`. GitHub reports both repositories as MIT, with the notice "© Copyright 2021 Adobe. All rights reserved.". That matches the credit lines and `credits.html`.
- Every referenced image exists on disk. No image comes from outside `/img/cert/`.
- `credits.html` carries the independence statement, which is all the section rule asks for. No guarantee, pass rate or "exact questions" claim was found.
- No leftover practice-test material was found: no "Updated 13 Nov", "practice test", "Algorithmic Pruning" or "Service Payment Details".
- Indigo Loom and its staff are fictional, and the exam page says so.
- The Analytics dashboards app is not retired, and the screenshot showing the Adobe Analytics interface is labelled as such.
- Spot-checked sentences read as written for the site, not copied. Where Adobe wording is used, it is quoted and attributed ("Adobe's table, shortened").

**Limit of the practice-test comparison.** Adobe's practice tests and Exam Prep Guides for AD0-E608, AD0-E610 and AD0-E604 are behind an Adobe ID sign-in at certification.adobe.com, not posted publicly. Web searches on distinctive question stems found no public copy to compare against. So findings 1 to 6 rest on signals in the text itself: wrong answer options set out in quotation marks, an "exam question" quoted word for word, and descriptions of how exam items are built. The match could not be proven against the source. All 6 should be checked against the local exclusion list, which this audit was told not to open. If they hold, they also contradict the sentence in `credits.html:13`: "They contain no questions from Adobe's exams or from Adobe's practice tests."

---

### 1

- **Severity**: legal
- **Page**: `amitdusane-site-complete/content/certifications/cja-developer-professional/your-first-data-view.html:244`, the same box at `cja-developer-expert/what-a-data-view-is.html:235`
- **Quote**: "answer options written with AA thinking are often the wrong ones: "create a second connection", "change the timestamp with Data Prep", "set the time zone in the schema""
- **Problem**: Four wrong answers are quoted word for word as "answer options", and with the correct answer they make a complete option set for one time-zone or calendar question. That is how a retold exam or practice-test item looks, and the screening rule fails a question on "the option set".
- **Evidence**: `certifications-plan.md` §1 decision 12 and §4 step 3 ("A question fails if it shares the scenario or the option set with a practice-test question"). CLAUDE.md, "Certification is a section type of its own", last paragraph ("The same rule binds the lessons").
- **Confidence**: medium
- **Suggested fix**: "Exam warning: a different time zone or calendar needs another data view, not a new connection, schema change or project setting."

### 2

- **Severity**: legal
- **Page**: `amitdusane-site-complete/content/certifications/cja-developer-professional/fields-into-components.html:218`, and `cja-developer-expert/components-tab-and-component-id.html:195`
- **Quote**: ""Add a new field to the schema", "create a new event in the implementation" or "ask developers to send a new variable" are usually the wrong answers"
- **Problem**: As in finding 1, a set of distractors is quoted as the wrong answers of a known question type. E604 Exam day repeats it as an exam trap ("send a new variable"). It reads as remembered exam or practice-test options, not as teaching.
- **Evidence**: `certifications-plan.md` §1 decision 12 and §4 step 3. CLAUDE.md, "Certification is a section type of its own", last paragraph.
- **Confidence**: medium
- **Suggested fix**: "Exam warning: if a data view setting can do it, the data view is the answer, not a schema or implementation change."

### 3

- **Severity**: legal
- **Page**: `amitdusane-site-complete/content/certifications/cja-developer-expert/platform-foundations.html:163`, the same figure caption at `cja-developer-expert/stitching.html:33` and `cja-developer-professional/ids-and-stitching.html:33`
- **Quote**: "The exam question "which field is persistent and which is transient?" is answered by one test"
- **Problem**: The caption quotes a specific question and says it is "the exam question". This states that it appears on Adobe's exam, which discloses exam content from someone who sat the exam. It may also retell a practice-test item. Check yourself question 1 in `ids-and-stitching.html:156` asks the same thing.
- **Evidence**: `certifications-plan.md` §1 decision 12. `credits.html:13` says the guides contain no questions from Adobe's exams.
- **Confidence**: medium
- **Suggested fix**: "Which field is persistent and which is transient? One test answers it: is it on every row, or only on some?"

### 4

- **Severity**: legal
- **Page**: `amitdusane-site-complete/content/certifications/cja-business-practitioner/where-the-data-comes-from.html:87-88`
- **Quote**: "Three data views sit on connections keyed on social handle, work email and personal email. Which one? ... the kind of question the exam asks"
- **Problem**: This predict question has a full scenario and a closed set of three options, and the answer says it is "the kind of question the exam asks". It looks like a retold practice-test or exam item. The Phase 3 screening covered the "Check yourself" questions, and this one sits in a step, as a predict box, so it may not have been screened.
- **Evidence**: `certifications-plan.md` §4 "Phase 3" ("Lessons against the practice tests" counts Check yourself questions only) and §1 decision 12.
- **Confidence**: medium
- **Suggested fix**: Check the question against the exclusion list. If it matches, replace the scenario. In any case, cut "the kind of question the exam asks" to "This is reasoning from the identities, not an Adobe rule."

### 5

- **Severity**: legal
- **Page**: `amitdusane-site-complete/content/certifications/cja-business-practitioner/choosing-a-data-view.html:99`
- **Quote**: "Exam questions describe several data views by their sources, identity or retention ... (an ad test with product categories needs ad impressions, sales and product data, not email data)"
- **Problem**: The bracketed example is a concrete scenario, offered as an example of what exam questions contain. It reads like the stem and answer of a real exam or practice-test item.
- **Evidence**: `certifications-plan.md` §1 decision 12.
- **Confidence**: low
- **Suggested fix**: "To choose a data view, check that it contains every source the question needs, uses the right identity, and keeps enough months."

### 6

- **Severity**: legal
- **Page**: `amitdusane-site-complete/content/certifications/cja-developer-expert/workspace-basics.html:29`. Also `cja-developer-professional/business-question-to-components.html:25`, `cja-developer-professional/datasets-and-schema-paths.html:110`, `cja-developer-professional/building-a-connection.html:22`, `cja-developer-professional/exam-day.html:19` and `cja-developer-expert/exam-day.html:26`.
- **Quote**: "Exam questions in this objective look the same: a business problem, then four answer options ... Usually two options measure something close but different."
- **Problem**: Across the books, sentences state what the real exam's items contain. Examples: how many options a question has and how they are built; "a design mistake the exam likes to show"; "the exam will ask you to put the steps in order"; "that option is usually the one Adobe wants"; "if only the older answer is among the options, take it". These are reports from inside the exam. They can conflict with Adobe's candidate confidentiality terms, and they give the reader the impression of insider exam content.
- **Evidence**: The pages listed. `credits.html:13`.
- **Confidence**: low
- **Suggested fix**: Describe the objective, not the exam items: "Questions in this objective start from a business problem. Translate its words exactly into dimensions, metrics and segments."

### 7

- **Severity**: legal
- **Page**: `amitdusane-site-complete/content/certifications/cja-developer-expert/workspace-basics.html:59`, image `static/img/cert/cja-create-metric-from-selection.webp`, also full frame at `cja-developer-expert/diagnosis-method.html:111` and `cja-developer-professional/dimensions-and-metrics-in-workspace.html:37`
- **Quote**: "Owner Eric Matisoff" (text in the screenshot, top right)
- **Problem**: Several full-frame screenshots show the names of real Adobe staff as owners or recipients:
  - Eric Matisoff in `cja-create-metric-from-selection`.
  - Kristin Ward in `cja-calculated-metric-builder`, full frame at `cja-developer-expert/calculated-metrics.html:51`, `cja-developer-expert/changing-and-deleting-safely.html:73` and `cja-developer-professional/where-to-configure-what.html:72`, with a highlight box on that corner.
  - Rob In der Maur in `cja-filter-ca-tablet-stacked` and `cja-filter-dimension-attribution` (`segments-containers-and-rules.html:166,180`), `cja-projectinfo` (`workspace-projects-and-panels.html:85`) and `cja-read-only-project-receiver` (`sharing-projects.html:86`).
  - "Matthew Coe…" and "Andrew Dow…" in `cja-share-filter-dialog` (`annotations-and-component-management.html:113`).
  - The user name "surbhik" in `cja-projects` (`organizing-projects.html:41`).

  These are real people's names, republished on a third-party site. Adobe blurred owners in other screenshots of the same set (`cja-filters-manager`, `cja-calculated-metric-germany-total-percentage`).
- **Evidence**: The images viewed in `static/img/cert/`. The brief's personal-data check.
- **Confidence**: medium
- **Suggested fix**: Crop the owner and recipient areas out, or blur them, in the served webp files, as Adobe did in its other screenshots.

### 8

- **Severity**: legal
- **Page**: `amitdusane-site-complete/content/certifications/cja-developer-professional/ids-and-stitching.html:106`, the same figure at `cja-developer-expert/stitching.html:104` and `cja-developer-expert/wrong-people-and-session-counts.html:91`
- **Quote**: "Identity graph for cookie 12345 jane.doe@gmail.com tom.smith@gmail.com"
- **Problem**: The worked example uses real-domain Gmail addresses. Plausible personal addresses like these probably belong to real people, so the page publishes them next to a stitching story. Other lessons in the same books use the reserved `example.com` domain (`zoe@example.com`, `adam@example.com`).
- **Evidence**: RFC 2606 reserves `example.com` for this purpose. In-section precedent: `cja-developer-professional/ids-and-stitching.html:173`.
- **Confidence**: low
- **Suggested fix**: "jane.doe@example.com" and "tom.smith@example.com". The alphabetical order, which the example relies on, stays the same.

### 9

- **Severity**: rule
- **Page**: `amitdusane-site-complete/content/certifications/cja-business-practitioner/sharing-projects.html:86`, image `static/img/cert/cja-read-only-project-receiver.webp`
- **Quote**: "Tower modules ... Mosquito Damage Module ... Scorpion Damage Module" (text in the screenshot)
- **Problem**: The screenshot reports on tower-defence game data, not on any business. Other images carry odd test names in the same way:
  - "Bodea - CJA for B2B (TEMPORARY)" and "[X] Product Analytics" in `cja-projects` (`organizing-projects.html:41`).
  - "Luke 2 Data view" and "Russ 2 data view" in `cja-shared-metrics-dimensions` (`changing-and-deleting-safely.html:58`, `where-to-configure-what.html:58`).
  - "Ares Stage Validation Co." with a Staging badge in `cja-add-dataset` and `cja-add-dataset-preview`.

  The site's rule says to reject screenshots with silly test data.
- **Evidence**: CLAUDE.md, "Certification is a section type of its own", screenshot paragraph: "Reject a candidate image that shows an old product name, a retired SDK, or test data with a silly name".
- **Confidence**: low
- **Suggested fix**: Crop `cja-read-only-project-receiver` to the menu bar and panel header that the caption describes, or replace it with another read-only screenshot from the same documentation page.

### 10

- **Severity**: legal
- **Page**: `amitdusane-site-complete/content/certifications/_index.html` (front page), where `layouts/certifications/list.html:39` renders the heading
- **Quote**: "Adobe certification guides"
- **Problem**: The vendor heading on the section front page reads as a product name, "Adobe certification guides", and sits on an indigo hero with a seal-like rosette. That can be read as Adobe's own or officially sanctioned study guides. The independence statement is only on the linked credits page.
- **Evidence**: The brief's check for wording that implies affiliation. `credits.html:13`.
- **Confidence**: low
- **Suggested fix**: "Guides to Adobe certifications"

END OF FINDINGS
