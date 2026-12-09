# CRT-F4 findings

- **Batch**: CRT-F4
- **Check**: F (Facts)
- **Scope**: the second half of the AD0-E610 book in `amitdusane-site-complete/content/certifications/cja-developer-professional/`, in lesson order, plus its reference pages
- **Files read**: `queries-for-data-quality.html`, `ingestion-anomalies.html`, `previewing-data.html`, `dimensions-and-metrics-in-workspace.html`, `segments-across-data-sources.html`, `business-question-to-components.html`, `dule-labels-and-policies.html`, `finding-component-labels.html`, `datasets-and-schema-paths.html`, `where-schemas-and-datasets-live.html`, `vocabulary-of-aep-and-cja.html`, `glossary.html`, `numbers-to-know.html`, `commonly-confused.html`, `exam-day.html`
- **Number of findings**: 4 (wrong: 4)

Checked against current Experience League pages and found correct (not listed below). **Query Service**: Query Editor behaviour (result count 50 to 1,000, LIMIT over 1,000 ignored in the UI, 50,000-row output, a query is cancelled when you leave the page, only the first query's results show, saved queries visible to all Query Service users), 10-minute ad hoc timeout, `SET drop_system_columns=false` per session, `_acp_system_metadata` logical and `_ACP_BATCHID` physical batches, input and output batch counts need not match, the ROW_NUMBER deduplication pattern and the note on Analytics connector data, and the AA comparison query with its exclusions (exclude_hit, hit_source 0/3/5/7/8/9/10, page_event 53/63) and Data Sources not included. **Ingestion**: the full batch status list including Retained, only Active/Success and Inactive written to master, the three validation levels, the 5% default error threshold, the Error diagnostics toggle shown only with partial ingestion off, Data Prep error handling (null attribute, invalid XDM row not ingested, error recorded), the 4096-character calculated field, mapping dashboard counters and tools, Records deleted including the profile "2 added, 1 deleted" example, skipped-record reasons and the 1 million event rule, 10-minute refresh, dataset and sandbox deletion effects, 10 years back and 1 month ahead for timestamps. **Workspace**: Fallout (segments AND, items OR, Person default, Eventual path default, no touchpoint limit), Flow (5 columns, 10 items, Page as default pathing dimension), Cohort (3 metrics and 10 segments, Rolling calculation from the previous column), the Help > Performance guidelines and the minimum of 5 concurrent queries per organization, full table export (3 to 300 million rows, 10 dimensions and 10 metrics, CSV/JSON/Parquet, destinations, frequencies and report windows, permission, 50,000 for other exports), calculated metrics not in Flow, Fallout, Cohort, Histogram, Attribution panel or Combo charts, default column attribution Last Touch with 30-day lookback, 25 metrics per calculated metric, segment limits (50 containers, 10 nested, 100 rules, 25 components), segment dimension attribution models, required and optional standard components (Session Starts, Session Ends and Time Spent are required; Event Depth exists). **Governance**: the contract, identity, sensitive and partner label definitions (C4 includes C5 to C7), the five Adobe-defined policies that surface in CJA and their effects (C3/C8 block data views, C9 Analytics MCP servers, C12 export, data view with blocked fields cannot be saved, labels not propagated to stitched datasets), all policies disabled by default, Draft status, labels all-or-any, marketing actions OR, consent policies needing a Shield, Manage Usage Labels permission, labels cannot be deleted, dataset-level field labels deprecated, Show Inherited Labels on by default. **Exam**: 50 questions, 100 minutes, 36 of 50 to pass, and the five section weights. Every other "Check yourself" answer in the 15 files was checked and none is marked wrongly apart from findings 1 and 3.

---

### 1

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/certifications/cja-developer-professional/dimensions-and-metrics-in-workspace.html`, lines 173 and 174 (Check yourself, question 8)
- **Quote**: "Which four groups of factors does it show?" ... "Query, network, browser and project factors, each against Adobe's guideline."
- **Problem**: Help > Performance shows three groups: network, browser and project. Query factors are a separate topic on Adobe's optimization page, not a group on that screen. The lesson body (line 97, "It compares your project with Adobe's guideline in three groups") says so too, so the marked answer contradicts its own lesson. A reader who learns "four groups, including query" will pick the wrong option.
- **Evidence**: https://experienceleague.adobe.com/en/docs/analytics-platform/using/technotes/optimizing-performance says "Under Analysis Workspace > Help > Performance, you can see factors that impact your project's performance, including network, browser, and project factors." Query factors are described in their own section of the page, outside the Help > Performance screen.
- **Confidence**: high
- **Suggested fix**: Question: "Which three groups of factors does it show?" Answer: "Network, browser and project factors, each against Adobe's guideline."

### 2

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/certifications/cja-developer-professional/ingestion-anomalies.html`, lines 144, 168 and 170 (Exact details, and Check yourself questions 8 and 9)
- **Quote**: "Which standard dimension tells you which dataset each event came from?" ... "Platform Dataset ID. Break any count down by it."
- **Problem**: The standard dimension is named **Dataset ID** (an optional standard component). "Platform Dataset ID" is not a component name. Every other lesson in this book calls it Dataset ID (segments-across-data-sources, business-question-to-components, fields-into-components), so this page disagrees with the rest of the book. A reader looking for "Platform Dataset ID" among the answer options, or in the data view's component list, will not find it.
- **Evidence**: https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-dataviews/component-reference lists the optional dimension "Dataset ID: Identifier for the Experience Platform dataset that an Event was part of." No component called "Platform Dataset ID" appears.
- **Confidence**: high
- **Suggested fix**: Replace "Platform Dataset ID" with "Dataset ID" on all three lines.

### 3

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/certifications/cja-developer-professional/ingestion-anomalies.html`, line 155 (Check yourself, question 2)
- **Quote**: "No, unless partial ingestion was enabled and errors stayed under the threshold. A failed batch is a terminal state; correct and resubmit."
- **Problem**: The exception cannot happen. With partial ingestion on and errors under the threshold, the batch does not fail: good rows are ingested and the bad rows are set aside. A batch in Failed status has written nothing to the dataset, because only Active/Success and Inactive batches have data written to master. The answer tells the reader a Failed batch can still have delivered rows.
- **Evidence**: https://experienceleague.adobe.com/en/docs/experience-platform/ingestion/batch/troubleshooting: only Active/Success and Inactive statuses have data written to master; Failed is "a terminal state that results from either bad configuration and/or bad data." https://experienceleague.adobe.com/en/docs/experience-platform/ingestion/batch/partial: the error threshold is "the percentage of acceptable errors before the entire batch will fail."
- **Confidence**: high
- **Suggested fix**: "No. A Failed batch writes nothing to the dataset. With partial ingestion under the threshold, the batch would not have failed. Correct and resubmit."

### 4

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/certifications/cja-developer-professional/glossary.html`, line 13
- **Quote**: "81 terms, A to Z, each explained in one or two lines."
- **Problem**: The glossary holds 80 terms (80 `<dt>` entries), which agrees with the page's own front matter hook "80 terms, A to Z". The opening line is off by one. This is minor and costs no exam marks.
- **Evidence**: Counted in the source file: `grep -o '<dt ' glossary.html | wc -l` returns 80. No Adobe documentation applies.
- **Confidence**: high
- **Suggested fix**: "80 terms, A to Z, each explained in one or two lines."

END OF FINDINGS
