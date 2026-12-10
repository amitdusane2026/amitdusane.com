# ROOT findings

- **Batch**: ROOT
- **Check**: LR (Language and house rules) plus G (Legal and trust)
- **Scope**: the 6 files in `content/mock-tests/` (front matter included), `content/_index.html`, `content/about.html`, `content/credits.html`; the templates that print their words (`layouts/mock-tests/list.html`, `layouts/mockexam/single.html`, `layouts/mockrun/single.html`, `layouts/mockresult/single.html`, `layouts/about/single.html`, `layouts/index.html`, `layouts/credits/single.html`); the site-wide text in `layouts/_default/baseof.html` (footer, About overlay, Ask Amit overlay) and `layouts/partials/` (`byline.html`, `pagedates.html`, `siteheader.html`, `printdoc.html`, `doc-note.html`, `scale.html`, `years.html`, `mockapi.html`, `certdefs.html`); `layouts/partials/schema.html` against the About page. The visible strings in `static/world-mock.js` (the test and result pages) were also read.
- **Files read**: `CLAUDE.md`, `page-metadata-rules.md`, the Mock Tests sections of `certifications-plan.md`, the dash and spelling rules of `content-component-rulebook.html`, the front matter of the three exam pages `content/certifications/*/_index.html`, `hugo.toml` params. The licences of `AdobeDocs/analytics.en`, `analytics-platform.en`, `experience-platform.en`, `platform-learn.en` (all MIT, "© Copyright 2021 Adobe") and `aep-mobile-sdkdocs` (Apache 2.0, COPYRIGHT "© Copyright 2015-2020 Adobe", appendix "Copyright 2023 Adobe") were read through the GitHub API. Every `shot-src` credit line on the site was listed to check the credits page against what is actually published.
- **Findings**: 18 (wrong 4, legal 5, rule 1, language 8)

These checks passed and are not listed below:
- Mock Tests settings: all three start pages say 50 questions in 100 minutes, and the cards, facts box and home tiles read question count, minutes and pass mark from the study guide's `facts`, so they cannot differ from the Certification Guides exam pages (50 / 100 / 36 of 50 for E608 and E610, 33 of 50 for E604).
- All front matter descriptions in scope are 110 to 160 characters (150 to 158). The test and result pages have none and are noindex.
- No em or en dashes in scope. No typed year count: every figure comes from `partials/years.html`; `adobeYears` is a closed period and is allowed by `page-metadata-rules.md`.
- About and `schema.html` list the same five credentials, in the same order (E604, E209, E610, E608, then E904 as a Qualified credential), with the same codes.
- The licence names, repository names and copyright notices on `/credits/` match the repositories. The independence statement is present and plain.
- No guarantee of passing and no "real exam questions" claim anywhere in scope.

---

### 1

- **Severity**: legal
- **Page**: `amitdusane-site-complete/layouts/index.html:269` (home footer), same text at `layouts/_default/baseof.html:292` (About and 404 footer)
- **Quote**: "Product screenshots are Adobe's, from Adobe's documentation, used under the MIT and Apache 2.0 licenses."
- **Problem**: The Adobe Analytics Learning section carries 85 product screenshots in 51 sections, captured from the product (Adobe training account), not taken from Adobe's documentation. The footer tells readers every product screenshot on the site is documentation material under MIT or Apache, which is not true for those 85.
- **Evidence**: `grep 'class="shot-box"' content/adobe-analytics-learning` (85 shots, none with a `shot-src` credit); CLAUDE.md "Screenshots are ours, two per section" and "Capture from the Adobe training account".
- **Confidence**: high
- **Suggested fix**: "Screenshots credited to Adobe's documentation are used under the MIT and Apache 2.0 licenses."

### 2

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/credits.html:24`
- **Quote**: "Two screenshots in the Mobile SDK guide, the Mobile Core and the Consent for Edge Network extension settings, come from the AdobeDocs repository"
- **Problem**: The Mobile SDK guide now carries one Apache-licensed screenshot (Consent for Edge Network, step 10); no Mobile Core screenshot is on the site. The second Apache screenshot is in the Mobile SDK Migration guide (step 7), which this sentence does not name.
- **Evidence**: `shot-src` lines naming "Apache License 2.0": only `content/aep-mobile-sdk/10-handle-consent.html:26` and `content/mobile-sdk-migration/07-update-the-mobile-tag-property.html:32`. CLAUDE.md: of the two from `aep-mobile-sdkdocs`, "one of them remains".
- **Confidence**: high
- **Suggested fix**: "Two screenshots, the Consent for Edge Network extension settings in the Mobile SDK guide and the Mobile SDK migration guide, come from the AdobeDocs repository"

### 3

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/credits.html:11`
- **Quote**: "The product screenshots in the certification guides, the Web SDK migration guide and the Adobe Experience Platform Mobile SDK guide are Adobe's."
- **Problem**: Two more guides carry credited Adobe screenshots that link to this page: Web SDK Implementation (14 credited images) and Mobile SDK Migration (5). A reader arriving from either finds the page naming other guides only.
- **Evidence**: `shot-src` lines in `content/aep-web-sdk/` and `content/mobile-sdk-migration/`, every one linking `/credits/`.
- **Confidence**: high
- **Suggested fix**: "The product screenshots in the certification guides and the four Web SDK and Mobile SDK guides are Adobe's."

### 4

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/layouts/about/single.html:61`, and `layouts/partials/schema.html:44`
- **Quote**: "Adobe Customer Journey Analytics Business Practitioner"
- **Problem**: The credential is named without its tier. The site's own AD0-E608 exam page gives the official name as "Adobe Customer Journey Analytics Business Practitioner Professional", and the other three entries on About use full names with the tier.
- **Evidence**: `content/certifications/cja-business-practitioner/_index.html:13` (`official`).
- **Confidence**: medium
- **Suggested fix**: "Adobe Customer Journey Analytics Business Practitioner Professional" (in both files)

### 5

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/layouts/mockexam/single.html:67` (all three mock start pages)
- **Quote**: "Read the {{ .Params.exam }} study guide</a>, one lesson per exam objective."
- **Problem**: None of the three guides has one lesson per objective: E608 has 12 objectives and 28 lessons, E610 21 and 23, E604 11 and 27.
- **Evidence**: `objectives` and `book` lists in `content/certifications/*/_index.html`.
- **Confidence**: high
- **Suggested fix**: "Read the {{ .Params.exam }} study guide</a>, which covers every exam objective."

### 6

- **Severity**: legal
- **Page**: `amitdusane-site-complete/content/mock-tests/_index.html:11`
- **Quote**: "Nothing about you is stored. There are no accounts and no past scores"
- **Problem**: On production every page, this one included, loads Google Analytics 4, which sets cookies and records the visit. An absolute "nothing about you is stored" is a privacy claim the site does not keep.
- **Evidence**: `layouts/partials/head.html:64-86` (gtag on every page served from amitdusane.com; no exclusion for `/mock-tests/`).
- **Confidence**: medium
- **Suggested fix**: "Your answers and scores are not stored. There are no accounts and no past scores"

### 7

- **Severity**: legal
- **Page**: `amitdusane-site-complete/layouts/mock-tests/list.html:23`, and `content/mock-tests/_index.html:5` (seotitle)
- **Quote**: "Adobe mock tests" / "Adobe Certification Mock Tests: Timed CJA Practice Exams"
- **Problem**: Both read as mock tests made or offered by Adobe, on the section a searcher is most likely to mistake for an official product. Nothing on the Mock Tests pages states the site is independent.
- **Evidence**: brief, G check (wording that implies Adobe affiliation or endorsement); `content/credits.html:13` is the only independence statement and the mock pages do not link it.
- **Confidence**: medium
- **Suggested fix**: "Mock tests for Adobe exams" / "Mock Tests for Adobe Certification: Timed CJA Practice Exams"

### 8

- **Severity**: legal
- **Page**: `amitdusane-site-complete/content/mock-tests/cja-business-practitioner.html:3`, same pattern at `cja-developer-professional.html:3` and `cja-developer-expert.html:3`
- **Quote**: "AD0-E608 Practice Test: CJA Business Practitioner Mock Exam"
- **Problem**: "Practice Test" is the name of Adobe's own official preparation product for each exam, and the site elsewhere refers to "Adobe's practice tests". As the first words of a search result, beside the exam code, it can read as the official practice test.
- **Evidence**: `content/credits.html:13` and `content/mock-tests/_index.html:11` ("Adobe's practice tests").
- **Confidence**: low
- **Suggested fix**: "AD0-E608 Mock Exam: Independent CJA Business Practitioner Practice"

### 9

- **Severity**: legal
- **Page**: `amitdusane-site-complete/layouts/index.html:266`, `layouts/_default/baseof.html:291`, `layouts/partials/schema.html:2` (all from `hugo.toml` `jobTitle`)
- **Quote**: "© {{ now.Year }} Amit G Dusane · Adobe Experience Platform Architect"
- **Problem**: A title that begins with "Adobe", in title case, next to "seven of them at Adobe", can be read as a current job at Adobe, on a site that states it is independent of Adobe.
- **Evidence**: `content/credits.html:13`; `layouts/about/single.html:27` already writes the lower-case role "Adobe Experience Platform architect".
- **Confidence**: low
- **Suggested fix**: "Adobe Experience Platform architect" (lower case, as on About), or "Architect, Adobe Experience Platform"

### 10

- **Severity**: rule
- **Page**: `amitdusane-site-complete/layouts/_default/baseof.html:351` (Ask Amit panel on steps, KB articles, Basics topics and certification lessons)
- **Quote**: "How to reach me"
- **Problem**: First person on content pages. The house rule allows "I" and "me" on the About page only.
- **Evidence**: CLAUDE.md "Second person only. Zero first person"; `content-component-rulebook.html` checklist "Zero I / my ... outside quoted speech".
- **Confidence**: low
- **Suggested fix**: "How to reach Amit"

### 11

- **Severity**: language
- **Page**: `amitdusane-site-complete/layouts/about/single.html:103`
- **Quote**: "Flow visualisations"
- **Problem**: British spelling. The site uses American spelling throughout ("visualizations" on the exam pages and in the E608 book).
- **Evidence**: `content-component-rulebook.html` "American spelling: Throughout".
- **Confidence**: high
- **Suggested fix**: "Flow visualizations"

### 12

- **Severity**: language
- **Page**: `amitdusane-site-complete/layouts/index.html:176` (home page subgroup heading)
- **Quote**: "Migrating older Adobe setup"
- **Problem**: Missing article: the singular noun needs "an", or the noun should be plural.
- **Evidence**: grammar.
- **Confidence**: high
- **Suggested fix**: "Migrating an older Adobe setup"

### 13

- **Severity**: language
- **Page**: `amitdusane-site-complete/layouts/about/single.html:34`
- **Quote**: "What I kept running into is that the documentation answers how"
- **Problem**: "Kept running into" is a phrasal-verb idiom, and the sentence delays its subject behind a "what" clause. A non-native reader has to decode both.
- **Evidence**: CLAUDE.md, "That reader is not a native English speaker" (plain word over idiom).
- **Confidence**: medium
- **Suggested fix**: "I found again and again that the documentation answers how"

### 14

- **Severity**: language
- **Page**: `amitdusane-site-complete/layouts/about/single.html:107`
- **Quote**: "the parts that did not get replaced so much as deepened ... the thing half of Workspace now rests on"
- **Problem**: "Not X so much as Y" and "the thing half of Workspace rests on" are figurative constructions a non-native reader needs to read twice.
- **Evidence**: CLAUDE.md, "That reader is not a native English speaker"; "Put the subject at the front. One idea per sentence."
- **Confidence**: medium
- **Suggested fix**: "Some parts were not replaced but grew deeper: Data Warehouse and data feeds, and segmentation, which grew from a filter into the base of most of Workspace."

### 15

- **Severity**: language
- **Page**: `amitdusane-site-complete/layouts/about/single.html:108`
- **Quote**: "which of its rough edges are deliberate"
- **Problem**: "Rough edges" is an idiom.
- **Evidence**: CLAUDE.md, plain word over idiom.
- **Confidence**: medium
- **Suggested fix**: "which of its limits are deliberate"

### 16

- **Severity**: language
- **Page**: `amitdusane-site-complete/layouts/about/single.html:85`
- **Quote**: "The platform I grew up with"
- **Problem**: "Grew up with" is a phrasal-verb idiom used figuratively for a career, in a heading.
- **Evidence**: CLAUDE.md, plain word over idiom.
- **Confidence**: low
- **Suggested fix**: "The platform I learned on"

### 17

- **Severity**: language
- **Page**: `amitdusane-site-complete/layouts/about/single.html:34`, same words at `layouts/_default/baseof.html:321` (About overlay, every page)
- **Quote**: "meant to sit beside the official documentation rather than in front of it"
- **Problem**: A spatial metaphor for "complement, not replace". "In front of it" is ambiguous to a non-native reader (before it in time, or blocking it).
- **Evidence**: CLAUDE.md, plain word over idiom.
- **Confidence**: low
- **Suggested fix**: "meant to be read with the official documentation, not instead of it"

### 18

- **Severity**: language
- **Page**: `amitdusane-site-complete/content/mock-tests/_index.html:10`, same phrase at `layouts/mockexam/single.html:45`
- **Quote**: "questions drawn from each exam section in its official share"
- **Problem**: "In its official share" is an unusual phrase for "in the same proportion as the real exam", and a non-native reader is unlikely to decode it on first reading.
- **Evidence**: CLAUDE.md, "That reader is not a native English speaker".
- **Confidence**: low
- **Suggested fix**: "questions from each exam section in the same proportion as the real exam"

END OF FINDINGS
