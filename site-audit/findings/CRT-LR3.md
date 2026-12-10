# CRT-LR3 findings

- **Batch:** CRT-LR3
- **Check:** LR (language and house rules)
- **Scope:** `amitdusane-site-complete/content/certifications/cja-developer-expert/` (AD0-E604 book), 32 files
- **Files read:** all 32 content files in full; plus CLAUDE.md, `content-component-rulebook.html`, `QA_Rulebook.html`, `certifications-plan.md` for the rules
- **Number of findings:** 30 (wrong 3, broken 2, rule 5, language 20)

What passed, so it is not re-checked: every description is between 129 and 160 characters; no em or en dashes; no links in any lesson body; no inline citation markers; no notes addressed to Amit; the fixed lesson order (the-problem, the-idea, step-by-step, unlearn-from-aa, exact-details, check-yourself, takeaway) is intact on every lesson; every class used is defined in `world-cert.css`.

All paths below are relative to `amitdusane-site-complete/content/certifications/cja-developer-expert/`.

---

## 1. Glossary says lookup datasets take string fields only

- **Severity:** wrong
- **Page:** `glossary.html` line 90
- **Quote:** "Lookup dataset ... String fields only."
- **Problem:** The glossary contradicts the book's own lessons, which say numeric fields can be lookup keys and values. A reader revising from the glossary learns the wrong rule.
- **Evidence:** `dataset-types.html` lines 55 and 107; `components-tab-and-component-id.html` lines 154 and 238 state numeric keys and values are allowed.
- **Confidence:** high
- **Suggested fix:** "Record data joined to events by Key and Matching key; numeric keys and values allowed."

## 2. Check yourself answer says filtering happens in the datastream

- **Severity:** wrong
- **Page:** `sessions-segments-and-labels.html` line 178
- **Quote:** "(study tip: Adobe documents that bot detection only flags events, and that filtering happens in the datastream or ..."
- **Problem:** Says bot filtering happens in the datastream, which contradicts the same page's statement that datastream bot detection does not drop events.
- **Evidence:** Same page line 52: "does not drop them".
- **Confidence:** medium
- **Suggested fix:** "Bot detection in the datastream only flags events; the Simple Bot Detection derived field can also flag them."

## 3. Figure says five datasets, the table lists six

- **Severity:** wrong
- **Page:** `_index.html` line 169
- **Quote:** "Five datasets"
- **Problem:** The figure text counts five datasets, but the table beneath it lists six, including Ad spend as a summary dataset.
- **Evidence:** The dataset table immediately following the figure on the same page.
- **Confidence:** medium
- **Suggested fix:** "Six datasets", or name the five event, profile and lookup datasets and say the summary dataset is separate.

## 4. Duplicate "The result" heading

- **Severity:** broken
- **Page:** `sessions-segments-and-labels.html` lines 131 and 134
- **Quote:** `<h3>The result</h3>` ... `<h3>The result</h3>`
- **Problem:** Two consecutive identical headings; the Ravi paragraph sits under the first and the real result under the second, so the step reads as having two results.
- **Evidence:** Lines 131 and 134 of the source.
- **Confidence:** high
- **Suggested fix:** Delete the first heading, or move the Ravi paragraph into step 6.

## 5. Reference to an internal figure name

- **Severity:** broken
- **Page:** `component-settings.html` line 162
- **Quote:** "Check the setmap picture."
- **Problem:** "setmap" is an internal figure identifier the reader never sees, so the instruction points at nothing.
- **Evidence:** No visible title on the page reads "setmap".
- **Confidence:** high
- **Suggested fix:** "Check the picture in The idea."

## 6. First person in narration

- **Severity:** rule
- **Page:** `attribution-in-the-data-view.html` lines 76 and 98; `what-a-data-view-is.html` lines 59 and 70
- **Quote:** "in our story"; "Now let's build them."; "We will build Priya's data view first"
- **Problem:** First person plural in the narrator's voice; the site is second person only, and the certification section keeps that rule.
- **Evidence:** CLAUDE.md, Voice > Mechanics ("Second person only. Zero first person") and "Certification is a section type of its own" ("Everything else holds unchanged, including ... second person").
- **Confidence:** high
- **Suggested fix:** "in the Indigo Loom story"; "The next steps build them."; "The steps build Priya's data view first".

## 7. "Two links to other lessons"

- **Severity:** rule
- **Page:** `component-settings.html` line 103
- **Quote:** "Two links to other lessons."
- **Problem:** A lesson must not refer to another lesson.
- **Evidence:** CLAUDE.md "Certification is a section type of its own" (no "see Lesson 1.3"); `certifications-plan.md` line 26, rule 4.
- **Confidence:** high
- **Suggested fix:** "Two more facts."

## 8. "every other lesson in this section uses it"

- **Severity:** rule
- **Page:** `diagnosis-method.html` line 28
- **Quote:** "Section 3 of the exam is built on this skill, and every other lesson in this section uses it."
- **Problem:** Refers to other lessons, which the book rule forbids.
- **Evidence:** `certifications-plan.md` line 26, rule 4.
- **Confidence:** medium
- **Suggested fix:** "Section 3 of the exam is built on this skill."

## 9. 2023 asides left in takeaways and answers

- **Severity:** rule
- **Page:** `comparing-with-adobe-analytics.html` line 194; `component-shows-nothing.html` lines 209 and 220
- **Quote:** "(2023: Occurrences, and opt_out, in_data_only, bot_id also dropped.)"; "(2023: C8 or C12)"; "(April 2023 documentation: C8 or C12.)"
- **Problem:** Takeaways that ended on a 2023 sentence were meant to lose it; these remain, and give the reader two answers to remember.
- **Evidence:** `certifications-plan.md` line 147.
- **Confidence:** high
- **Suggested fix:** Delete the three asides.

## 10. British spelling "grey" / "greyed"

- **Severity:** rule
- **Page:** about 30 occurrences: `attribution-in-the-data-view.html` 48, 49, 84; `component-shows-nothing.html` 31, 36, 100, 102, 103, 105, 108, 162, 177, 220; `creating-a-connection.html` 59, 140; `credit-in-the-wrong-place.html` 52; `dataset-types.html` 139; `diagnosis-method.html` 42, 43; `segments-across-datasets.html` 47; `sessions-segments-and-labels.html` 108, 109, 112, 188
- **Quote:** "greyed out" / "grey note"
- **Problem:** Non-American spelling, and inconsistent with the same book, which uses "gray" elsewhere.
- **Evidence:** `content-component-rulebook.html` line 688 checklist ("American spelling"); `_index.html` "gray notes"; `exam-day.html` line 47 "gray out"; `commonly-confused.html` "Grayed out".
- **Confidence:** high
- **Suggested fix:** "gray" / "grayed out" throughout.

## 11. British usage: "Agree a model", "any more"

- **Severity:** language
- **Page:** `credit-in-the-wrong-place.html` line 158; `wrong-people-and-session-counts.html` line 148; `missing-skipped-deleted-data.html` line 133
- **Quote:** "Agree a model"; "Agree one session definition"; "any more"
- **Problem:** Transitive "agree" and "any more" as an adverb are British usage; the site writes American English.
- **Evidence:** `content-component-rulebook.html` line 688 ("American spelling").
- **Confidence:** medium
- **Suggested fix:** "Agree on a model"; "Agree on one session definition"; "anymore".

## 12. "can not be overridden"

- **Severity:** language
- **Page:** `component-settings.html` line 123
- **Quote:** "can <b>not</b> be overridden"
- **Problem:** "can not" split for emphasis is non-standard and can read as "is able to not be".
- **Evidence:** Standard spelling is "cannot".
- **Confidence:** medium
- **Suggested fix:** "<b>cannot</b> be overridden".

## 13. "These totals add up Adobe's per-hop guardrails"

- **Severity:** language
- **Page:** `numbers-to-know.html` line 37; `retention-backfill-latency.html` lines 55, 136, 148
- **Quote:** "These totals add up Adobe's per-hop guardrails"
- **Problem:** Ungrammatical use of the phrasal verb "add up"; a reader must read it twice.
- **Evidence:** The four lines quoted.
- **Confidence:** high
- **Suggested fix:** "These totals are the sum of Adobe's per-hop guardrails".

## 14. Undefined abbreviation "SLT"

- **Severity:** language
- **Page:** `retention-backfill-latency.html` line 64
- **Quote:** "SLT"
- **Problem:** Abbreviation used without definition.
- **Evidence:** CLAUDE.md: define a technical term before using it.
- **Confidence:** medium
- **Suggested fix:** "within 90 minutes" (state the target directly).

## 15. "₹1 lakh"

- **Severity:** language
- **Page:** `permissions-and-access.html` line 24
- **Quote:** "₹1 lakh"
- **Problem:** "lakh" is a regional number unit a global reader may not know.
- **Evidence:** CLAUDE.md: nothing culture-specific.
- **Confidence:** high
- **Suggested fix:** "₹100,000".

## 16. "store tills" / "till file"

- **Severity:** language
- **Page:** `platform-foundations.html` lines 24, 141, 207; `retention-backfill-latency.html` line 68
- **Quote:** "store tills"; "till file"
- **Problem:** "till" is British and unfamiliar to many non-native readers.
- **Evidence:** CLAUDE.md: plain word, nothing culture-specific; American English.
- **Confidence:** medium
- **Suggested fix:** "store point-of-sale (POS) systems"; "POS file".

## 17. "Favors the closer" / "Favors the opener"

- **Severity:** language
- **Page:** `attribution-in-the-data-view.html` lines 64 and 65
- **Quote:** "Favors the closer"; "Favors the opener"
- **Problem:** Sales jargon; a non-native reader will not map "closer" and "opener" to last and first touch.
- **Evidence:** CLAUDE.md: plain word over idiom.
- **Confidence:** medium
- **Suggested fix:** "Favors the last touch"; "Favors the first touch".

## 18. Idioms

- **Severity:** language
- **Page / Quote / Suggested fix:**
  - `changing-and-deleting-safely.html` 31: "blast radius" -> "reach"
  - `diagnosis-method.html` 145: "one black box" -> "one hidden step"
  - `component-settings.html` 155; `changing-and-deleting-safely.html` 149: "for good" -> "permanently"
  - `substring-and-derived-fields.html` 31: "on the fly" -> "when the report runs"
  - `comparing-with-adobe-analytics.html` 105: "baked in" -> "already applied"
  - `components-tab-and-component-id.html` 62: "Out of the box" -> "By default"
  - `components-tab-and-component-id.html` 203: "out-of-the-box tags" -> "Adobe-provided tags"
  - `component-settings.html` 153; `substring-and-derived-fields.html` 186: "going forward" -> "only for new data"
  - `platform-foundations.html` 5, 29: "ground floor" -> "foundation"
  - `missing-skipped-deleted-data.html` 151: "The happy path" -> "The normal path"
- **Problem:** Idioms a non-native reader cannot decode from the words.
- **Evidence:** CLAUDE.md, "What this site is for": plain word over idiom, every time.
- **Confidence:** high

## 19. Phrasal verbs

- **Severity:** language
- **Page / Quote / Suggested fix:**
  - `permissions-and-access.html` 20: "pile up" -> "increase"
  - `creating-a-connection.html` 71: "work out" -> "calculate"
  - `persistence-and-binding.html` 37: "hold on to" -> "remember"
  - `calculated-metrics.html` 155; `changing-and-deleting-safely.html` 154 (three times); `commonly-confused.html` 54: "rules out" -> "excludes"
  - `diagnosis-method.html` 55: "rule out" -> "exclude"
  - `publishing-audiences.html` 5, 30: "goes over" -> "is sent"
  - `query-service-qa-scripts.html` around 136 and 148: "hand off" / "handed off" -> "give to" / "given to"
- **Problem:** Phrasal verbs whose meaning is not the sum of their words.
- **Evidence:** CLAUDE.md, "What this site is for": idioms and phrasal verbs are what a non-native reader cannot decode.
- **Confidence:** high

## 20. Figurative wording

- **Severity:** language
- **Page:** `persistence-and-binding.html` lines 32, 55, 69; `credit-in-the-wrong-place.html` line 58; `journey-visualizations.html` line 30; `diagnosis-method.html` line 190
- **Quote:** "two knobs"; "paint the whole session"; "The cross-channel part is free"; "look down / look up"
- **Problem:** Metaphors a non-native reader may read literally; "free" suggests cost, and "look up" reads as "search".
- **Evidence:** CLAUDE.md: plain word over idiom.
- **Confidence:** medium
- **Suggested fix:** "two settings"; "apply to the whole session"; "comes automatically"; "check downstream / check upstream".

## 21. "curates the component out"

- **Severity:** language
- **Page:** `component-shows-nothing.html` line 131; `permissions-and-access.html` line 154
- **Quote:** "curates the component out"
- **Problem:** Invented phrasal construction; the meaning has to be guessed.
- **Evidence:** CLAUDE.md: plain word over idiom.
- **Confidence:** medium
- **Suggested fix:** "hides the component from non-admins".

## 22. Undefined "master"

- **Severity:** language
- **Page:** `missing-skipped-deleted-data.html` line 151
- **Quote:** "written to master"; "Retained out of master"
- **Problem:** "master" is internal jargon never defined in the book.
- **Evidence:** CLAUDE.md: define a technical term before using it.
- **Confidence:** medium
- **Suggested fix:** "the dataset's main storage".

## 23. Undefined psql command "\d"

- **Severity:** language
- **Page:** `query-service-qa-scripts.html` line 57
- **Quote:** "with more detail than \d"
- **Problem:** Compares against a psql command the lesson never introduces.
- **Evidence:** CLAUDE.md: define a term before using it.
- **Confidence:** low
- **Suggested fix:** Delete "with more detail than \d".

## 24. April 2023 notes written in the present tense

- **Severity:** language
- **Page:** `component-shows-nothing.html` line 123; `wrong-people-and-session-counts.html` line 80
- **Quote:** "Adobe applies the Contains data filter by default"; "The feature is Cross-Channel Analytics"
- **Problem:** Gray historical notes in the present tense read as current fact; the first contradicts line 119 of the same page.
- **Evidence:** `component-shows-nothing.html` line 119.
- **Confidence:** medium
- **Suggested fix:** Past tense: "applied", "was".

## 25. Sentence that must be read twice

- **Severity:** language
- **Page:** `stitching.html` line 98
- **Quote:** "Only when graph linking rules ... does the last authenticated user win"
- **Problem:** Inverted long sentence followed by a parenthetical about two Adobe pages disagreeing; the subject arrives late.
- **Evidence:** CLAUDE.md Voice: put the subject at the front, one idea per sentence.
- **Confidence:** medium
- **Suggested fix:** "With graph linking rules ..., the last authenticated user wins." Move the parenthetical to its own sentence or remove it.

## 26. Grammar in exam-day

- **Severity:** language
- **Page:** `exam-day.html` lines 20 and 59
- **Quote:** "Choose two, or a plural such as steps or settings, is the same signal."; "Only the matching rows is an Event container"
- **Problem:** Quoted phrases used as subjects without quotation marks, so the grammar breaks.
- **Evidence:** The two lines quoted.
- **Confidence:** high
- **Suggested fix:** "'Choose two', or a plural such as steps or settings, gives the same signal."; "'Only the matching rows' means the Event container".

## 27. "a limited access"

- **Severity:** language
- **Page:** `permissions-and-access.html` line 178; `commonly-confused.html` line 29
- **Quote:** "add his own people to a limited CJA access"; "Adds people to a limited access"
- **Problem:** "access" is uncountable; the phrase is ungrammatical.
- **Evidence:** The two lines quoted.
- **Confidence:** high
- **Suggested fix:** "to a profile with limited access".

## 28. Figure text reads "If you need Needed in"

- **Severity:** language
- **Page:** `changing-and-deleting-safely.html` line 128
- **Quote:** "If you need | Needed in Flow, Fallout, Cohort table or Histogram"
- **Problem:** The row label and cell combine into "If you need Needed in ...".
- **Evidence:** Line 128 figure text.
- **Confidence:** medium
- **Suggested fix:** "A metric in Flow, Fallout, Cohort table or Histogram".

## 29. "Flow forward only"

- **Severity:** language
- **Page:** `commonly-confused.html` line 66
- **Quote:** "Flow forward only"
- **Problem:** "Flow" can be read as the Flow visualization in a page about commonly confused items.
- **Evidence:** Line 66.
- **Confidence:** medium
- **Suggested fix:** "Carry forward only".

## 30. "deleted rows leave reportable rows"

- **Severity:** language
- **Page:** `usage-and-licensing.html` line 38
- **Quote:** "deleted rows leave reportable rows"
- **Problem:** "leave" can mean "remain behind" or "exit"; the sentence must be read twice.
- **Evidence:** Line 38.
- **Confidence:** medium
- **Suggested fix:** "deleted rows no longer count as reportable rows".

END OF FINDINGS
