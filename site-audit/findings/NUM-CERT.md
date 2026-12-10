# NUM-CERT: pre-launch numbers re-check

- **Batch:** NUM-CERT
- **Scope:** `amitdusane-site-complete/content/certifications/` (94 files: section front page, AD0-E608, AD0-E610 and AD0-E604 books)
- **Checked on:** 10 December 2026, against Experience League and certification.adobe.com as served that day (CJA guardrails page "Last updated: December 9, 2026")
- **Numeric claims checked:** about 240 stated claims (235 rows across the three Numbers to Know pages and exam facts, plus lesson-only numbers), reducing to about 115 distinct values
- **Findings:** 0 (wrong: 0, stale: 0)

No numeric or dated claim in scope was contradicted by current Adobe documentation. Each Numbers to Know value was traced to its lesson text, and the lessons state the same numbers.

## Notes for the reviewer (no finding raised)

- **Stitching backfill.** The guardrails page gives "Backfill Length 6–25 months, varies by package" for field-based and graph-based stitching. The site says 13 months for Select and Prime, and 25 months for Ultimate. The stitching overview's package table agrees with the site exactly (13 / 13 / 25), so this is not raised. The "6" lower bound on the guardrails page has no package named against it on either page.
- **Refreshing audience expiration.** The guardrails page lists "Refreshing Audience Expiration Date: 13 months" from creation, extendable by 13. The site says "Default 1 year", which is the wording of the audience publish page ("The default is 1 year from the creation date"). Both are current Adobe pages and they describe different things (the default you see versus the hard ceiling), so this is not raised.
- **Real-Time Customer Profile publishing.** The site's "A few seconds; the guardrails page still says about 60 minutes" is accurate. The publish page says a few seconds, and the guardrails Latencies table still says about 60 minutes.

## Verified correct

**Exam facts**
- AD0-E608 `_index.html`, `exam-day.html`, `numbers-to-know.html`: 100 minutes, pass 36/50, US$125 or US$95 in India, Professional 0 to 12 months, English, online proctored, sections 30/32/12/26%. https://certification.adobe.com/certification/customer-journey-analytics-business-practitioner-professional/200
- AD0-E610 `_index.html`, `exam-day.html`, `numbers-to-know.html`: 100 minutes, pass 36/50, US$125 or US$95, Professional 0 to 12 months, English, sections 18/34/16/16/16%. https://certification.adobe.com/certification/adobe-customer-journey-analytics-developer-professional/604
- AD0-E604 `_index.html`, `exam-day.html`, `numbers-to-know.html`: 100 minutes, pass 33/50, US$225 or US$150, Expert 1 to 3 years, English, sections 22/30/34/14%. https://certification.adobe.com/certification/customer-journey-analytics-developer-expert/197
- The 50-question count is not stated on the Adobe pages. It is consistent with the "/50" pass marks, so it is not raised.

**Guardrails** (https://experienceleague.adobe.com/en/docs/analytics-platform/using/technotes/guardrails)
- Datasets per connection 100; data views 500 to 1,000 per connection and 5,000 per organization; 5,000 metrics and 5,000 dimensions per data view (all three books)
- Lookup unique keys: Foundation 10M, Select 100M, Prime 250M, Ultimate 1B (E610, E604)
- Segment limits: 50 containers, 10 nested, 25 unique components, 100 rules; 25 metrics per calculated metric; 50,000 calculated metrics per organization (all three books)
- Schema fields per derived field 10, of which at most 3 lookup or profile (E610, E604)
- Visible rows 400; exportable rows per dimension 50,000; visualizations per panel 25 (E608)
- Audiences: 20 segments, 20 million, refresh lookback 90 days, 75 to 150 scheduled refreshing audiences (all three books)
- Full table export: 3 to 300 million rows by package, 10 dimensions and 10 metrics (all three books)
- Shared metrics and dimensions 10,000 each (E610, E604); Data Insights Agent 50 data views (E604)
- Stitched datasets Select 5, Prime 15, Ultimate 50 (E610, E604)
- Connection name up to 500 characters (E610 `building-a-connection.html`, E604 `creating-a-connection.html`)
- Latencies: Edge Network or streaming into the data lake under 60 minutes; Analytics source connector into the data lake under 2.25 hours; data lake into CJA under 90 minutes; stitching under 4 hours; Analytics source connector backfill under 4 weeks (under 10 billion events, up to 13 months); audience publishing about 60 minutes on this page. The 150, 225 and 300-minute totals are correct sums of these hops (E610, E604)

**Stitching** (https://experienceleague.adobe.com/en/docs/analytics-platform/using/stitching/overview, https://experienceleague.adobe.com/en/docs/analytics-platform/using/stitching/use-stitching-ui, https://experienceleague.adobe.com/en/docs/analytics-platform/using/stitching/fbs)
- Backfill 13 / 13 / 25 months; replay 1 day daily or up to 7 / 14 / 30 days weekly; field-based Select+, graph-based Prime+ (all three books)
- Preflight: 7 days of data, persistent ID above 95%, person ID ideally above 5%; over 50,000 transitions stops field-based stitching; Bad ID over 1 million events a month (E610, E604)

**Ingestion and latency** (https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-overview/cja-faq, https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-data-ingestion/data-ingestion, https://experienceleague.adobe.com/en/docs/experience-platform/sources/connectors/adobe-applications/analytics)
- 90 minutes, longer for batches over 50 million rows; up to 4 hours with stitching; older than 24 hours means backfill; small backfill within 7 days, large within 30 days (E610, E604)
- Priority ingestion: 24 hours (Foundation, Select), 72 hours (Prime), 1 week (Ultimate) (E610, E604)
- Timestamps up to 10 years back and 1 month ahead (FAQ); before 1900 dropped (create-connection) (E610, E604)
- Analytics source connector total under 3.75 hours, under 7 hours with stitching (E610, E604)

**Connections** (https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-connections/create-connection, https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-connections/manage-connections, https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-data-ingestion/ingest-use-guides/analytics)
- At least 1 event or summary dataset; Foundation 1 event dataset plus up to 99 others; up to 3 lookup levels; up to 10 backfill periods per dataset (all three books)
- Analytics source connector history 13 months in production, 3 months in non-production (E610, E604)
- Connection details charts refresh every 10 minutes; core reportable rows are the last 13 months (E610, E604)

**Data views and components**
- Custom time persistence up to 90 days. https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-dataviews/component-settings/persistence
- Value bucketing up to 20 buckets. https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-dataviews/component-settings/value-bucketing
- Summary data group 10 dimensions; summary data drops the 30 minutes of a half-hour offset. https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-dataviews/component-settings/summary-data-group and https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-dataviews/summary-data
- Currency conversion: 4 years of daily rates. https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-dataviews/component-settings/format
- Derived fields: 18 functions; Case When and Classify 5 each with 200 operators; Regex Replace 1; Trim 1; Concatenate 2 (3 values each); Split up to 10 values; Math 5 (25 operations); Next or Previous 3; Date Math 2; final output preview last 30 days. https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-dataviews/derived-fields
- Attribution: U Shaped 40/20/40 (50/50); J Curve 20/20/60 (25/75); Inverse J 60/20/20 (75/25); Time Decay half-life 7 days; lookback windows reporting window, 14, 30, 60, 90 days, custom, B2B 13 months; calculated-metric default Last Touch with 30-day lookback; Performance Detail up to 3 models; Overlap top 3 items. https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-workspace/attribution/models, https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-components/cja-calcmetrics/cm-workflow/m-metric-type-alloc, https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-workspace/panels/attribution

**Segments and components** (E608)
- equals any of up to 500 values; contains any of or all of up to 100 words. https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-components/segments/seg-operators
- Event is the default container; the rolling 60-day example. https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-components/segments/seg-builder
- Quick segment: 3 conditions, no nesting, no sequences. https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-components/segments/seg-quick
- Annotation scope: up to 10 metrics (any) and 10 segments or dimensions (all). https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-components/annotations/create-annotations
- Frequently used with: up to 5, past 90 days. Similar to: up to 5. No recent data: 90 days. https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-components/data-dictionary/view-data-dictionary
- CUMULATIVE with N of 0 or less uses all rows. https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-components/cja-calcmetrics/cm-adv-functions

**Workspace** (E608, E610, E604)
- Auto-save every 2 minutes to the local machine; versions kept 90 days, or 1 year with notes; Recovered Projects for the last 7 days. https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-workspace/build-workspace-project/save-projects
- Up to 5 dimension columns; breakdowns show up to 400 items; no static rows with multiple columns. https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-workspace/visualizations/freeform-table/freeform-table-multidimensions
- Download items as CSV up to 50,000; PDF offered by email after 5 minutes of rendering. https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-workspace/export/download-send
- Schedule expiration up to 1 year, whatever the frequency. https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-components/scheduled-projects-manager
- Password at least 8 characters, with a number and a special character. https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-workspace/export/t-schedule-report
- Share with anyone: not for projects with more than 50 expanded visualizations; more than 190 people can open a link every 5 minutes, then wait 5 minutes. https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-workspace/curate-share/share-projects
- Venn: 3 segments and 1 metric. Scatter: up to 3 metrics. Histogram: up to 50 buckets, starting bucket 1. https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-workspace/visualizations/histogram
- Flow: 5 columns, 10 items per column, Occurrences only. https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-workspace/visualizations/flow/create-flow
- Cohort: 3 metrics and 10 segments, for inclusion and for return. https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-workspace/visualizations/cohort-table/t-cohort
- Quick insights: 3 breakdown levels, 2 more metrics, 2 more segments. https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-workspace/panels/quickinsight
- Anomaly detection: daily 35 days plus the same period a year earlier; hourly 336 hours; alerts weekly and monthly 15 periods. https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-workspace/anomaly-detection/statistics-anomaly-detection, https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-components/alerts/intelligent-alerts
- Mobile scorecard: 6 starting date-range combinations; 2 visualizations per detail slide; 4 chart types. https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-dashboards/create-scorecard
- Performance guidelines: 100 queries; 4000 freeform cells; 100 used components; date range about 1 year; 5 expanded panels; 15 expanded visualizations; 2 MB/s bandwidth; latency under 1 s; computation under 750 ms; 3500 MB memory; 10 MB local storage; 24 FPS. https://experienceleague.adobe.com/en/docs/analytics-platform/using/technotes/optimizing-performance
- Audiences: default expiration 1 year, with an email a month before; membership after deletion 420 days for one-time and 16 days for recurring; one-time refresh under 5 minutes; activation 1 to 2 hours; a few seconds to Real-Time Customer Profile. https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-components/audiences/publish

**Experience Platform and Query Service** (E610, E604)
- Interactive timeout 10 minutes; 50,000 rows returned (LIMIT 0 overrides); 5 concurrent queries. https://experienceleague.adobe.com/en/docs/experience-platform/query/best-practices/writing-queries
- Console result counts 50, 100, 150, 300, 500 and 1,000; a LIMIT above 1,000 is ignored. https://experienceleague.adobe.com/en/docs/experience-platform/query/ui/user-guide
- CJA packaging: 5 concurrent users and 1 running query. https://experienceleague.adobe.com/en/docs/experience-platform/query/packaging
- Partial ingestion error threshold 5% by default. https://experienceleague.adobe.com/en/docs/experience-platform/ingestion/batch/partial
- Error diagnostics kept for up to 30 days. https://experienceleague.adobe.com/en/docs/experience-platform/ingestion/quality/error-diagnostics
- Data Prep calculated field up to 4096 characters. https://experienceleague.adobe.com/en/docs/experience-platform/data-prep/ui/mapping
- Bot detection rules take up to 15 minutes; only unauthenticated edge.adobedc.net requests are checked. https://experienceleague.adobe.com/en/docs/experience-platform/datastreams/bot-detection
- Data feed comparison excludes exclude_hit not 0; hit_source 0, 3, 5, 7, 8, 9, 10; page_event 53, 63. The current page no longer lists opt_out, in_data_only or bot_id, which matches the site's "April 2023 documentation" note. https://experienceleague.adobe.com/en/docs/analytics-platform/using/troubleshooting/compare

## Not independently verified (low harm, no finding raised)

These were not re-confirmed this pass, and nothing found contradicts them:

- Approximate Count Distinct "within 5% of actual, 95% of the time" (E608)
- Percentile k from 0 to 100 (E608)
- Dimension preview "usually the last 30 days" (E608)
- Data view settings preview "last 90 days" (all three books)
- 1 sandbox per connection (all three books)
- 1 report suite per Analytics dataflow (E610, E604)
- Cross-channel sequential segments and forecasting on Select or higher (E608)
- 4-5-4 calendar structure (E610, E604)
- Preview dataset up to 100 rows (E610, E604)
- "Profile record loaded twice: 2 records added, 1 deleted" (E604)

END OF FINDINGS
