# CRT-F6: Facts audit, AD0-E604 book, second half and reference pages

- **Batch:** CRT-F6
- **Check:** F (Facts)
- **Scope:** `amitdusane-site-complete/content/certifications/cja-developer-expert/`: diagnosis-method.html, query-service-qa-scripts.html, missing-skipped-deleted-data.html, wrong-people-and-session-counts.html, component-shows-nothing.html, credit-in-the-wrong-place.html, comparing-with-adobe-analytics.html, usage-and-licensing.html, workspace-basics.html, journey-visualizations.html, segments-across-datasets.html, calculated-metrics.html, publishing-audiences.html, glossary.html, numbers-to-know.html, commonly-confused.html, exam-day.html
- **Files read:** all 17, in full
- **Number of findings:** 7 (wrong 2, broken 5)

**Verified and found correct** (against Experience League, December 2026): the exam format (50 questions, 100 minutes, 33 to pass, weights 22/30/34/14); Data preview over 90 days and "still backfilling"; the DULE "Forbidden" error and its fix; the Query Service limits (10 min, 50,000 rows, LIMIT 0, 5 concurrent, UI result count 50 to 1,000, CJA packaging of 5 users and 1 running query); quoting rules; the stitching preflight (95% and 5% over 7 days); the Bad ID definition (over 1 million events a month across the connection, future events discarded); the deletion and sandbox reset rules; the Platform Dataset ID FAQ example (3,830, 7,650, 3,825, 5 skipped); the timestamp range (10 years back, 1 month ahead); latency (90 minutes, over 50 million rows, 4 hours with stitching, 24-hour backfill rule, 7 and 30 days); the 5% partial ingestion threshold; the Connection details widgets, 10-minute charts and the 13 August 2021 note; the field-based stitching example (3 devices, 4 people, then 2), the 50,000-transition limit, alphabetical ID on equal timestamps, graph-based lexicographic and last-authenticated rules; the stitching package table (5/15/50 datasets, 13/13/25 months, 1/7/14/30-day lookback); session timeout units and the 30-minute and 3-month guidance; include exclude (Match options, case sensitive on by default, before attribution and segments); labels C2, C3, C8, C9, C12, the violation dialog and stitched-dataset labels; persistence allocations, expirations, the 90-day custom time and the Original/Most recent restriction; attribution models, the two-touch splits, the 7-day half-life, containers, lookback options and custom time units; the worked Time Decay, U, J and Inverse J figures; the default Last Touch 30-day column model; the data feed exclusions and the Total records query; the Most recent allocation recommendation; Data Sources not in CJA; Select for multiple report suites and for cross-channel sequential segments; the Usage metrics, the 13-month example, July 2024 and September 2024 dates and Detail breakdown options; the overage example; rows per person, rows per day and row size; the full table export (destinations, CSV/JSON/Parquet, Yearly, report windows, 3 to 300 million rows, 10 dimensions, 10 metrics, permission); Flow (5 columns, 10 items); Fallout (AND for segments, OR for items, Eventual path and Person by default); the Journey canvas comparison table, node rules, percentage options, fallout metric, prior-period options and best-path caption; Cohort (10 segments, 3 metrics, no calculated metrics); calculated metrics not accepted in the Attribution panel or Combo charts; the calculated metric builder (Title, External ID and Definition required, undefined_xxx, 90-day preview); segment and calculated metric guardrails (50, 10, 25, 100, 100, 50,000; 25 and 50,000); summary data group (10 dimensions, matching Substring, Behavior and Include exclude); value bucketing (20); derived field functions (18), 10 schema fields with 3 lookup or profile, 30-day preview; lookup keys by package; priority ingestion tiers; Data Insights Agent (50); audience publishing (20 segments, 20 million, 90-day lookback, 1-year default expiration, 75 to 150, anchored refresh time, one identity, no graph edges, new profile created, 420 and 16 days, the latency table). Every "Check yourself" answer on the 13 lessons was checked against these sources and none was found wrong.

---

## Finding 1

- **Severity:** wrong
- **Page:** `amitdusane-site-complete/content/certifications/cja-developer-expert/usage-and-licensing.html`, line 146
- **Quote:** "By data center: U.S. Azure about 500 billion, Amsterdam about 200 billion, U.S. AWS about 30 billion, others 25 billion"
- **Problem:** Two of the four figures are wrong, and Canada is missing. U.S. AWS is about 250 billion, not 30 billion, and Amsterdam is about 250 billion, not 200 billion.
- **Evidence:** https://experienceleague.adobe.com/en/docs/analytics-platform/using/technotes/guardrails, "Rows per connection per year": U.S. Azure approximately 500 billion; U.S. AWS approximately 250 billion; Amsterdam approximately 250 billion; Canada approximately 250 billion; all other data centers 25 billion (Performance guardrail).
- **Confidence:** high
- **Suggested fix:** "By data center: U.S. Azure about 500 billion; U.S. AWS, Amsterdam and Canada about 250 billion; others 25 billion"

## Finding 2

- **Severity:** wrong
- **Page:** `amitdusane-site-complete/content/certifications/cja-developer-expert/numbers-to-know.html`, line 56
- **Quote:** "500 to 1,000 per connection (by package), 2,000 per organization"
- **Problem:** The organization limit is 5,000 data views, not 2,000. This is a page of numbers to memorize for the exam, so a wrong limit here costs marks directly. (Lesson 2.1, outside this batch, may carry the same figure and should be checked.)
- **Evidence:** https://experienceleague.adobe.com/en/docs/analytics-platform/using/technotes/guardrails, "Data Views | 5,000 | System-enforced guardrail | Maximum number of data views for an organization" and "Data Views | 500-1000 | ... for a connection".
- **Confidence:** high
- **Suggested fix:** "500 to 1,000 per connection (by package), 5,000 per organization"

## Finding 3

- **Severity:** broken
- **Page:** `amitdusane-site-complete/content/certifications/cja-developer-expert/comparing-with-adobe-analytics.html`, line 16
- **Quote:** `u: "https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-troubleshooting/compare"`
- **Problem:** The official link "Compare Analytics source connector data" returns 404. The page has moved.
- **Evidence:** curl returns 404. The live page is https://experienceleague.adobe.com/en/docs/analytics-platform/using/troubleshooting/compare (returns 200, titled "Compare Analytics Source Connector data to Adobe Analytics").
- **Confidence:** high
- **Suggested fix:** `u: "https://experienceleague.adobe.com/en/docs/analytics-platform/using/troubleshooting/compare"`

## Finding 4

- **Severity:** broken
- **Page:** `amitdusane-site-complete/content/certifications/cja-developer-expert/comparing-with-adobe-analytics.html`, line 18
- **Quote:** `u: "https://experienceleague.adobe.com/en/docs/analytics-platform/using/compare-aa-cja/data-processing-comparisons"`
- **Problem:** The official link "Data processing comparisons" returns 404.
- **Evidence:** curl returns 404. The live page is https://experienceleague.adobe.com/en/docs/analytics-platform/using/compare-aa-cja/cja-aa-comparison/data-processing-comparisons (returns 200).
- **Confidence:** high
- **Suggested fix:** `u: "https://experienceleague.adobe.com/en/docs/analytics-platform/using/compare-aa-cja/cja-aa-comparison/data-processing-comparisons"`

## Finding 5

- **Severity:** broken
- **Page:** `amitdusane-site-complete/content/certifications/cja-developer-expert/comparing-with-adobe-analytics.html`, line 20
- **Quote:** `u: "https://experienceleague.adobe.com/en/docs/analytics-platform/using/compare-aa-cja/terminology"`
- **Problem:** The official link "Terminology" returns 404.
- **Evidence:** curl returns 404. The live page is https://experienceleague.adobe.com/en/docs/analytics-platform/using/compare-aa-cja/cja-aa-comparison/terminology (returns 200).
- **Confidence:** high
- **Suggested fix:** `u: "https://experienceleague.adobe.com/en/docs/analytics-platform/using/compare-aa-cja/cja-aa-comparison/terminology"`

## Finding 6

- **Severity:** broken
- **Page:** `amitdusane-site-complete/content/certifications/cja-developer-expert/workspace-basics.html`, line 18
- **Quote:** `u: "https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-components/date-ranges/overview"`
- **Problem:** The official link "Date ranges" returns 404.
- **Evidence:** curl returns 404. https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-components/cja-date-ranges/overview returns 200.
- **Confidence:** high
- **Suggested fix:** `u: "https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-components/cja-date-ranges/overview"`

## Finding 7

- **Severity:** broken
- **Page:** `amitdusane-site-complete/content/certifications/cja-developer-expert/journey-visualizations.html`, line 20
- **Quote:** `u: "https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-workspace/visualizations/c-flow/flow"`
- **Problem:** The official link "Flow" returns 404.
- **Evidence:** curl and WebFetch both return 404. https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-workspace/visualizations/flow/flow returns 200.
- **Confidence:** high
- **Suggested fix:** `u: "https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-workspace/visualizations/flow/flow"`

END OF FINDINGS
