# CRT-F3 findings

- **Batch**: CRT-F3
- **Check**: F (Facts)
- **Scope**: the first 13 files of the AD0-E610 book in `amitdusane-site-complete/content/certifications/cja-developer-professional/`, in lesson order
- **Files read**: `_index.html`, `what-a-connection-needs.html`, `ingestion-methods.html`, `latency-and-data-availability.html`, `ids-and-stitching.html`, `building-a-connection.html`, `your-first-data-view.html`, `fields-into-components.html`, `persistence.html`, `attribution.html`, `other-component-settings.html`, `derived-fields.html`, `where-to-configure-what.html`
- **Number of findings**: 3 (wrong: 2, broken: 1)

Checked against current Experience League pages and found correct (not listed below): connection limits (100 datasets, at least one event or summary dataset, Foundation one event dataset plus up to 99 others); sandbox fixed after save; dataset types and their schema classes; summary dataset Timestamp, Timezone and hour or day Granularity; Person ID case sensitivity and skipped rows; Identity Map primary-namespace behaviour; three levels of lookups; derived fields cannot be matching keys; numeric lookup keys and values; lookup unique keys 10 million / 100 million / 250 million / 1 billion; dates before 1900; ad hoc data not for time series; ad hoc and relational fields that cannot be edited; re-ingestion triggers; 10 backfill periods; combined event dataset rules (Person ID merge, timestamp order, same schema path, 30-minute session, attribution across datasets); Analytics source connector (13 months production, 3 non-production, one active dataflow per report suite, one sandbox, two dataflows, filtering only for Profile, AA ExperienceEvent Template field group); datastream bot detection (marks with score 1, never drops, unauthenticated `edge.adobedc.net` only, 15 minutes, Bot Detection Information field group); all latency guardrails (60 min, 2.25 h, 90 min, 4 h with stitching, over 50 million rows, small 7 days / large 30 days, 24-hour backfill rule, Priority Ingestion Basic / Intermediate / Advanced by package, AA backfill under 4 weeks); Connection details metrics, 10-minute refresh, skip reasons, 1 million events invalid-ID rule, Usage tab 13-month split; stitching package table (methods, 13/13/25 months, replay windows, 5/15/50 datasets), guardrails 6 to 25 months, replay schedule (Saturday night, about 3 AM), under 14 hours first data, preflight 95% and 5%, 7-day stitching metrics, Bad IDs, 50,000 transitions, one-step rekey, distinct namespaces, case sensitivity, blank persistent ID, person collapse, lexicographic graph rule and the linking-rules exception, 3-month graph backfill, no RTCDP license, person-based connections only, privacy unstitching; data view settings (External ID default from Name with underscores, AJO compatibility effects, 50 Data Insights Agent data views, five calendar types and their fields, extra week to last month, Containers tab in Limited Testing, custom container sources and Occurrences, session timeout units and the 3-month example, more than one new-session metric, 90-day data preview); 5,000 metrics and dimensions; Is not deprecated default filter and the folder / Add all rule; component settings (Component ID rules and dataset-ID prefix, supported data types, context label rule, Hide component in reporting, standard components required and optional, rate metrics needing standard components); persistence (five allocations, four expirations and their allocation restrictions, 90-day custom maximum and lookback, off by default, retroactive, Treat No value interaction, one versus several dimensions, binding metric condition); attribution (Session locks lookback to Reporting window, lookback options and custom units, 13 months B2B, two-touch splits for U, J and Inverse J, 7-day Time Decay half-life, Custom two-touch rule, Same Touch and None, rounding); the Time Decay percentages in the figure; behavior, include/exclude (case sensitive on by default, criteria list), metric deduplication (scopes, keep first / last, complete UTC months for Person scope), value bucketing (Integer or Double dimensions, 20 buckets), No value options, format and currency conversion (via USD, daily rate of event date, 4 years, ISO 4217 uppercase), substring methods, summary data group (10 dimensions, matching settings, one dimension only); Workspace can / cannot override lists; derived fields (connection-level, four areas, 30-day preview, 18 functions, 19 templates, 10 schema fields with 3 lookup or profile, every per-function limit quoted, Case When container rules, Date Math granularities, Get Query String Parameter case sensitivity, Merge Fields same type, Summarize scopes, auto-inserted Lookup, Save As "(copy)"); shared metrics and dimensions (one connection, 10,000 each, instant changes, overview cards, permissions); calculated metric builder (data view selector, Title and External ID required, 90-day preview, product compatibility, project-only metrics); calculated metrics not in Flow, Fallout, Cohort tables, Histograms or Combo charts. Every "Check yourself" answer in the 13 files was checked and none is marked wrongly.

---

### 1

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/certifications/cja-developer-professional/what-a-connection-needs.html`, lines 100 and 102
- **Quote**: "Profile and lookup data have no timestamps, but are kept for the same period." and "There is nothing to set per dataset: the one connection setting covers them."
- **Problem**: The rolling data window applies to event datasets only. It does not cover profile or lookup data, and does not keep them "for the same period". A reader who answers that the connection's rolling window also limits profile or lookup data will lose the mark.
- **Evidence**: https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-connections/create-connection says "Data retention is based on event dataset timestamps and applies to event datasets only" and "No rolling data window setting exists for profile or lookup datasets, since there are no applicable timestamps."
- **Confidence**: high
- **Suggested fix**: Line 100: "Based on <b>event dataset timestamps</b>, and applies to event datasets only. Profile and lookup data have no timestamps." Line 102: "<b>No rolling data window setting exists for profile or lookup datasets.</b> The window does not apply to them."

### 2

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/certifications/cja-developer-professional/latency-and-data-availability.html`, lines 55, 124 and 136
- **Quote**: "These totals add up Adobe's per-hop guardrails; Adobe does not publish an end-to-end figure."
- **Problem**: Adobe does publish end-to-end figures for the Analytics source connector: under 3.75 hours to CJA without stitching, and under 7 hours with stitching. The 225-minute total on the page agrees with Adobe. The claim that no figure exists is wrong, and a reader is not told about the 7-hour figure for stitched Analytics source data.
- **Evidence**: https://experienceleague.adobe.com/en/docs/experience-platform/sources/connectors/adobe-applications/analytics, latency table: "New data to Customer Journey Analytics without stitching: < 3.75 hours" and "New data to Customer Journey Analytics with stitching: < 7 hours".
- **Confidence**: high
- **Suggested fix**: "These totals add up Adobe's per-hop guardrails. For the Analytics source connector Adobe also publishes the total: under 3.75 hours, or under 7 hours with stitching."

### 3

- **Severity**: broken
- **Page**: `amitdusane-site-complete/content/certifications/cja-developer-professional/derived-fields.html`, line 16 (the "Derived fields" official link at the end of the lesson)
- **Quote**: `u: "https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-dataviews/derived-fields/derived-fields"`
- **Problem**: The URL returns HTTP 404. Adobe moved the page up one level. The same broken URL is also in `cja-developer-expert/substring-and-derived-fields.html` line 16, outside this batch.
- **Evidence**: `curl -L` on the URL returns 404. The live page is https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-dataviews/derived-fields (returns 200, title "Derived fields").
- **Confidence**: high
- **Suggested fix**: `u: "https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-dataviews/derived-fields"`

END OF FINDINGS
