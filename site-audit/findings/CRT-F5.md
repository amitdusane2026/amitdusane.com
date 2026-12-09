# CRT-F5 findings

- **Batch**: CRT-F5
- **Check**: F (Facts)
- **Scope**: the first 15 files of `amitdusane-site-complete/content/certifications/cja-developer-expert/`, in lesson order
- **Files read**: `_index.html`, `platform-foundations.html`, `dataset-types.html`, `creating-a-connection.html`, `retention-backfill-latency.html`, `stitching.html`, `permissions-and-access.html`, `what-a-data-view-is.html`, `components-tab-and-component-id.html`, `component-settings.html`, `substring-and-derived-fields.html`, `persistence-and-binding.html`, `attribution-in-the-data-view.html`, `sessions-segments-and-labels.html`, `changing-and-deleting-safely.html`
- **Number of findings**: 5 (wrong: 3, broken: 2)

Checked and found correct (not listed below). **Guardrails:** 100 datasets per connection, 1,000 connections per org, 500 to 1,000 data views per connection, 5,000 metrics and 5,000 dimensions per data view, connection name 500 characters, 1 million rows per Person ID per month, lookup keys 10M/100M/250M/1B by package, derived fields 10 schema fields (3 lookup or profile), 10,000 shared metrics and dimensions per connection, 50 data views for the Data Insights Agent, stitching backfill 6 to 25 months. **Latency:** under 60 minutes Edge or streaming, under 2.25 hours Analytics source connector, under 90 minutes data lake to CJA, up to 4 hours with stitching, over 50 million rows longer, small backfills 7 days and large 30 days, data over 24 hours old treated as backfill, Priority Ingestion tiers (Basic 24 hours Foundation and Select, Intermediate 72 hours Prime, Advanced 1 week Ultimate), event timestamps up to 10 years old and 1 month ahead, dates before 1900. **Connections:** permissions (sandbox, View and Manage Schemas, View Datasets, View Identity Namespaces), at least one event or summary dataset, Foundation one event dataset plus 99 others, rolling data window (event timestamps only; profile and lookup kept for the same period), the 11 data source types and Other needing a description, Person ID case sensitivity, the whole Identity Map table, ad hoc and relational settings and delete-and-re-add, re-ingest triggers, 10 backfill periods, the daily events query, three lookup levels, no derived field as matching key, numeric lookup keys and values, Connection map in the More menu, Connection details metrics updating every 10 minutes, skipped-record reasons and invalid IDs, Usage tab rows, the delete connection panel. **Experience Platform:** schema evolution rules, Preview up to 100 rows, Profile toggle not consuming existing data, Analytics source connector flow steps, one active dataflow per report suite and one sandbox, 13 or 3 months of history, two dataflows in production, identity fields and ECID as primary, datastream bot detection (flags with score 1, never drops, unauthenticated edge.adobedc.net only, Bot Detection Information field group, 15 minutes to propagate). **Dataset types and combining:** summary data (hourly or daily, separate schemas, API-only granularity and time zone, IST loses 30 minutes, summary-only connection), summary data group (10 dimensions, matching settings, one dimension only), combined event dataset rules. **Stitching:** package table (methods, 13/13/25 months, replay 7/14/30 days, 5/15/50 datasets), Saturday night and 3 AM replay, under 14 hours first data, backfill status limitation, 95% and 5% coverage on 7 days, Bad IDs over 1 million per month, 50,000 transitions, one-step rekey, separate namespaces, blank persistent ID behaviour, graph-based first lexicographic ID unless graph linking rules, 3 months of identity backfill, no RTCDP licence needed. **Access:** Product admin defaults, Product profile admin edits but cannot create data views, Permissions tab items, Audience Creation needing Manage Segments, BI extension, Shared Metrics & Dimensions, Journey Optimizer and destination permissions, row and value level examples, no per-component permissions. **Data view:** Configure fields, External ID default, Compatibility (connection cannot be deleted while on), calendar types and the extra week, DST, containers, custom container sources, Occurrences metric, deleted without confirmation, Workspace override lists, Settings tab segments, session timeout units, multiple new-session metrics, data preview on 90 days, required and optional standard components, Component ID rules and the dataset prefix, context labels one per component per data view, schema types, folder drag sorting, Is not deprecated default filter. **Component settings:** Behavior and the lookup ASCII caution, include/exclude criteria and case sensitivity, value bucketing (20 buckets, Integer or Double), No value options (not numeric for Treat as a value), Format and currency conversion (USD, ISO 4217 uppercase, 4 years of rates), deduplication scopes and options, Substring methods, all 18 derived field functions and their limits, 19 templates, Select package rule, Get Query String Parameter case sensitivity, Final output on 30 days, guidelines. **Persistence and attribution:** allocation and expiration options, 90-day custom time and look-back, All allowing only Session or Person, binding metric condition, attribution models and two-touch splits, Session container fixing the lookback, lookback options, single versus several dimensions, rounding, None. **Governance:** C2, C3, C8, C9 (Analytics MCP servers), C12, blocked fields prevent saving, stitched datasets need labels by hand. **Changes:** shared components scope and workflow, calculated metric fields, 90-day preview and product compatibility, calculated metrics not in Flow, Fallout, Cohort or Histogram, data views list columns, Copy suffix, Use in CJA Off only for AJO data views. Every Check yourself and predict answer on the 14 lesson pages was checked, and none is wrong. All worked examples were recomputed (time zone shift, Time Decay shares, U/J/Inverse J splits, lookback days).

Two places where Adobe's own pages disagree were left alone because the site follows a documented source: summary dataset Timezone is "you select it" on the create-connection page (as `creating-a-connection.html` says) but disabled and set by API on the summary data page (as `dataset-types.html` says); and the gray note's sentence "There are 3 different dataset types" is still on the create-connection page.

---

### 1

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/certifications/cja-developer-expert/what-a-data-view-is.html`, line 77 (also the Exact details table, line 252)
- **Quote**: "A connection can feed many data views: up to 500 to 1,000 per connection, depending on the package, and 2,000 per organization."
- **Problem**: The organization limit is now 5,000 data views, not 2,000. Adobe raised it in October 2026, so a reader who memorizes 2,000 has the old number.
- **Evidence**: https://experienceleague.adobe.com/en/docs/analytics-platform/using/technotes/guardrails lists "Data Views | 5,000 | System-enforced guardrail | Maximum number of data views for an organization." The documentation change log, https://experienceleague.adobe.com/en/docs/analytics-platform/using/releases/doc-changes (October 2026, "Guardrails for data views"), says the maximum per organization was raised "from 2,000 to 5,000".
- **Confidence**: high
- **Suggested fix**: "...up to 500 to 1,000 per connection, depending on the package, and 5,000 per organization." Line 252: "500 to 1,000 per connection (package); 5,000 per organization." The same 2,000 figure appears in `numbers-to-know.html` line 56, outside this batch.

### 2

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/certifications/cja-developer-expert/component-settings.html`, line 80 (also the Exact details table, line 170)
- **Quote**: "Person scope is evaluated by complete months in UTC. A reporting window that covers part of a month may miss some first or last instances."
- **Problem**: Adobe removed this caution in November 2026. Person-scoped deduplication now applies within the selected reporting window, which is what line 76 of the same lesson already says. The warning and the table row contradict line 76 and teach a behaviour that no longer exists.
- **Evidence**: https://experienceleague.adobe.com/en/docs/analytics-platform/using/releases/doc-changes (November 2026, "Metric deduplication scope"): the caution about evaluating Person-scoped metrics by complete calendar months was removed, and deduplication "applies within the selected reporting window". The current https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-dataviews/component-settings/metric-deduplication says Person: "Only the first metric occurrence in the reporting window is counted", with no month or UTC rule.
- **Confidence**: high
- **Suggested fix**: Delete the Watch out box on line 80. Line 170: replace "Person scope by complete UTC months." with "Person: first occurrence in the reporting window."

### 3

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/certifications/cja-developer-expert/retention-backfill-latency.html`, line 55 (repeated on lines 136 and 148)
- **Quote**: "These totals add up Adobe's per-hop guardrails; Adobe does not publish an end-to-end figure."
- **Problem**: For the Analytics source connector Adobe does publish end-to-end figures: under 3.75 hours into CJA, and under 7 hours with stitching. The 7 hours is not the sum of the hops (2.25 + 4 = 6.25), so a reader who adds hops for that case would get the wrong answer.
- **Evidence**: https://experienceleague.adobe.com/en/docs/experience-platform/sources/connectors/adobe-applications/analytics, latency table: "New data to Customer Journey Analytics without stitching | < 3.75 hours" and "New data to Customer Journey Analytics with stitching | < 7 hours".
- **Confidence**: high
- **Suggested fix**: "These totals add up Adobe's per-hop guardrails. For the Analytics source connector Adobe publishes them directly: under 3.75 hours, or under 7 hours with stitching." The same sentence appears in `numbers-to-know.html` line 37, outside this batch.

### 4

- **Severity**: broken
- **Page**: `amitdusane-site-complete/content/certifications/cja-developer-expert/substring-and-derived-fields.html`, line 16 (front matter `official`, the "Derived fields" link at the end of the lesson)
- **Quote**: `https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-dataviews/derived-fields/derived-fields`
- **Problem**: The link returns 404, so the lesson's main official reference is dead.
- **Evidence**: An HTTP request to the URL returns 404. The derived fields page now lives at https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-dataviews/derived-fields (returns 200).
- **Confidence**: high
- **Suggested fix**: `u: "https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-dataviews/derived-fields"`. The same dead URL is in `cja-developer-professional/derived-fields.html` line 16, outside this batch.

### 5

- **Severity**: broken
- **Page**: `amitdusane-site-complete/content/certifications/cja-developer-expert/platform-foundations.html`, line 20 (front matter `official`, the "AAID, ECID, AACUSTOMID" link)
- **Quote**: `https://experienceleague.adobe.com/en/docs/analytics-platform/using/compare-aa-cja/aaid-ecid-adc`
- **Problem**: The link returns 404.
- **Evidence**: An HTTP request to the URL returns 404. The page "AAID, ECID, AACUSTOMID and the Analytics source connector" is at https://experienceleague.adobe.com/en/docs/analytics-platform/using/compare-aa-cja/cja-aa-comparison/aaid-ecid-adc (returns 200).
- **Confidence**: high
- **Suggested fix**: `u: "https://experienceleague.adobe.com/en/docs/analytics-platform/using/compare-aa-cja/cja-aa-comparison/aaid-ecid-adc"`

END OF FINDINGS
