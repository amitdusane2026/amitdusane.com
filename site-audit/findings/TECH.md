# TECH findings

- **Batch**: TECH
- **Check**: T (Technical), site-wide, Adobe Analytics Learning excluded
- **Build command** (run from the project root): `hugo --gc --source amitdusane-site-complete --destination "<scratch>/audit-build" --cacheDir "<scratch>/audit-hc"`, no `-b`, no `--minify`
- **Page count**: 462, as expected. 22 aliases.
- **Pages crawled**: 296 built HTML pages (all 462 HTML files, minus the 22 alias redirect pages and everything under `/adobe-analytics-learning/`)
- **External URLs checked**: 227 unique, each fetched once (HEAD, then GET on failure, 25 s timeout, browser User-Agent). Nine returned 404, and every one was re-confirmed with a second request. `https://www.linkedin.com/in/amitdusane/` returned 429. That is LinkedIn's normal bot block, so it is low confidence and not listed as a finding.
- **Sitemap**: 437 `<loc>` entries. Every indexable built page is present. Left out on purpose and not reported: 22 alias pages, `/404.html`, and the two noindex pages `/mock-tests/test/` and `/mock-tests/result/`.
- **Findings**: 10 (broken 7, rule 3)

Checked and fine, not listed below: internal links and `#anchors` (none broken), `img src` (none missing), `img` alt (none missing), local CSS/JS/og:image assets, rendered `<title>` length (none over 70), div balance in content source (all balanced), `shot-pending` / `data-newblock` (none).

---

### 1

- **Severity**: broken
- **Page**: `/certifications/cja-developer-expert/comparing-with-adobe-analytics/`, source `amitdusane-site-complete/content/certifications/cja-developer-expert/comparing-with-adobe-analytics.html:16`, `:18`, `:20`
- **Quote**: "Compare Analytics source connector data", "Data processing comparisons", "Terminology"
- **Problem**: Experience League has moved all three pages, so three of the lesson's "Official Adobe pages" links lead to Adobe's 404 page.
- **Evidence**: HTTP 404 on `.../analytics-platform/using/cja-troubleshooting/compare`, `.../compare-aa-cja/data-processing-comparisons` and `.../compare-aa-cja/terminology`. These current URLs return 200, with matching page titles: `.../using/troubleshooting/compare`, `.../using/compare-aa-cja/cja-aa-comparison/data-processing-comparisons`, `.../using/compare-aa-cja/cja-aa-comparison/terminology`
- **Confidence**: high
- **Suggested fix**: Replace the three `u:` values with the current URLs above.

### 2

- **Severity**: broken
- **Page**: `/certifications/cja-developer-expert/journey-visualizations/`, source `amitdusane-site-complete/content/certifications/cja-developer-expert/journey-visualizations.html:20`
- **Quote**: "Flow" -> `https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-workspace/visualizations/c-flow/flow`
- **Problem**: The official link leads to a page that no longer exists.
- **Evidence**: HTTP 404. `.../using/cja-workspace/visualizations/flow/flow` returns 200, titled "Flow Overview".
- **Confidence**: high
- **Suggested fix**: Use `https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-workspace/visualizations/flow/flow`.

### 3

- **Severity**: broken
- **Page**: `/certifications/cja-developer-expert/platform-foundations/`, source `amitdusane-site-complete/content/certifications/cja-developer-expert/platform-foundations.html:20`
- **Quote**: "AAID, ECID, AACUSTOMID" -> `https://experienceleague.adobe.com/en/docs/analytics-platform/using/compare-aa-cja/aaid-ecid-adc`
- **Problem**: The official link leads to a page that no longer exists.
- **Evidence**: HTTP 404. `.../using/compare-aa-cja/cja-aa-comparison/aaid-ecid-adc` returns 200, titled "AAID, ECID, AACUSTOMID and the Analytics source connector".
- **Confidence**: high
- **Suggested fix**: Use `https://experienceleague.adobe.com/en/docs/analytics-platform/using/compare-aa-cja/cja-aa-comparison/aaid-ecid-adc`.

### 4

- **Severity**: broken
- **Page**: `/certifications/cja-developer-expert/substring-and-derived-fields/` (source `amitdusane-site-complete/content/certifications/cja-developer-expert/substring-and-derived-fields.html:16`) and `/certifications/cja-developer-professional/derived-fields/` (source `amitdusane-site-complete/content/certifications/cja-developer-professional/derived-fields.html:16`)
- **Quote**: "Derived fields" -> `https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-dataviews/derived-fields/derived-fields`
- **Problem**: The same broken official link appears in two lessons.
- **Evidence**: HTTP 404. `.../using/cja-dataviews/derived-fields` returns 200, titled "Derived fields".
- **Confidence**: high
- **Suggested fix**: Use `https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-dataviews/derived-fields` in both files.

### 5

- **Severity**: broken
- **Page**: `/certifications/cja-developer-expert/workspace-basics/`, source `amitdusane-site-complete/content/certifications/cja-developer-expert/workspace-basics.html:18`
- **Quote**: "Date ranges" -> `https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-components/date-ranges/overview`
- **Problem**: The official link leads to a page that no longer exists.
- **Evidence**: HTTP 404. `.../using/cja-components/cja-date-ranges/overview` returns 200, titled "Date Ranges Overview".
- **Confidence**: high
- **Suggested fix**: Use `https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-components/cja-date-ranges/overview`.

### 6

- **Severity**: broken
- **Page**: `/certifications/cja-developer-professional/business-question-to-components/`, source `amitdusane-site-complete/content/certifications/cja-developer-professional/business-question-to-components.html:18`
- **Quote**: "Calculated metric templates" -> `https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-components/calc-metrics/default-calcmetrics`
- **Problem**: The official link leads to a page that no longer exists.
- **Evidence**: HTTP 404. `.../using/cja-components/cja-calcmetrics/default-calcmetrics` returns 200, titled "Calculated metrics templates".
- **Confidence**: high
- **Suggested fix**: Use `https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-components/cja-calcmetrics/default-calcmetrics`.

### 7

- **Severity**: broken
- **Page**: `/web-sdk-migration/references/`, source `amitdusane-site-complete/content/web-sdk-migration/references.html:11` (reference `ref-30`)
- **Quote**: "Manage permissions in Data Collection" -> `https://experienceleague.adobe.com/en/docs/experience-platform/collection/permissions`
- **Problem**: The URL redirects (301) to the Tags user-permissions page, and that page now returns 404, so the reference is a dead end.
- **Evidence**: 301 to `https://experienceleague.adobe.com/en/docs/experience-platform/tags/ui/administration/user-permissions`, then HTTP 404. Adobe's source repository still has `help/tags/ui/administration/user-permissions.md`, but none of the URL variants tried was served.
- **Confidence**: high that the link is broken. Medium on what should replace it.
- **Suggested fix**: Find the current Experience League page for Tags / Data Collection permissions and replace the URL. If none exists, remove reference 30.

### 8

- **Severity**: rule
- **Page**: `/certifications/cja-developer-expert/changing-and-deleting-safely/` (source `amitdusane-site-complete/content/certifications/cja-developer-expert/changing-and-deleting-safely.html:17`) and `/certifications/cja-developer-professional/where-to-configure-what/` (source `amitdusane-site-complete/content/certifications/cja-developer-professional/where-to-configure-what.html:15`)
- **Quote**: `- t: "Shared metrics &amp; dimensions"`
- **Problem**: Front matter holds an HTML entity, and the template escapes it again. Readers see the literal text "Shared metrics &amp; dimensions" in the "Official Adobe pages" list. This breaks the CLAUDE.md rule "Front matter carries text, never HTML".
- **Evidence**: The built HTML holds `Shared metrics &amp;amp; dimensions` inside the link text on both pages. It was the only double-escaped entity found in visible text across the 296 crawled pages.
- **Confidence**: high
- **Suggested fix**: Write the plain character in both files: `- t: "Shared metrics & dimensions"`.

### 9

- **Severity**: rule
- **Page**: five pages whose front matter `description` is over 160 characters:
  - `/aep-mobile-sdk/create-the-datastream/`, `amitdusane-site-complete/content/aep-mobile-sdk/04-create-the-datastream.html:6` (163)
  - `/aep-web-sdk/`, `amitdusane-site-complete/content/aep-web-sdk/_index.html:6` (163)
  - `/mobile-sdk-migration/understand-what-is-changing/`, `amitdusane-site-complete/content/mobile-sdk-migration/01-understand-what-is-changing.html:6` (163)
  - `/mobile-sdk-migration/create-the-schema-and-the-dataset/`, `amitdusane-site-complete/content/mobile-sdk-migration/04-create-the-schema-and-the-dataset.html:6` (165)
  - `/mobile-sdk-migration/replace-the-old-sdk/`, `amitdusane-site-complete/content/mobile-sdk-migration/08-replace-the-old-sdk.html:6` (165)
- **Quote**: "The first step a developer does. Take the old SDK out completely, put the current one in, and start it with one call."
- **Problem**: These descriptions are longer than the 110 to 160 character range in CLAUDE.md. Google cuts off the snippet.
- **Evidence**: Character counts of the parsed front matter value, shown in brackets above.
- **Confidence**: high
- **Suggested fix**: Cut each one by 3 to 5 characters.

### 10

- **Severity**: rule
- **Page**: 20 pages whose front matter `description` is under 110 characters (source line 6 in each file, under `amitdusane-site-complete/content/`):
  - `/web-sdk-migration/create-the-schema/`, `web-sdk-migration/03-create-the-schema.html` (109)
  - `/web-sdk-migration/handle-consent/`, `web-sdk-migration/10-handle-consent.html` (109)
  - `/web-sdk-migration/kb/catalog/`, `web-sdk-migration/kb/catalog.html` (93)
  - `/web-sdk-migration/kb/consent/`, `web-sdk-migration/kb/consent.html` (107)
  - `/web-sdk-migration/kb/contextdata/`, `web-sdk-migration/kb/contextdata.html` (104)
  - `/web-sdk-migration/kb/cookies/`, `web-sdk-migration/kb/cookies.html` (103)
  - `/web-sdk-migration/kb/datalayer/`, `web-sdk-migration/kb/datalayer.html` (91)
  - `/web-sdk-migration/kb/forks/`, `web-sdk-migration/kb/forks.html` (100)
  - `/web-sdk-migration/kb/glossary/`, `web-sdk-migration/kb/glossary.html` (93)
  - `/web-sdk-migration/kb/identity/`, `web-sdk-migration/kb/identity.html` (106)
  - `/web-sdk-migration/kb/library/`, `web-sdk-migration/kb/library.html` (95)
  - `/web-sdk-migration/kb/parity/`, `web-sdk-migration/kb/parity.html` (90)
  - `/web-sdk-migration/kb/plugins/`, `web-sdk-migration/kb/plugins.html` (103)
  - `/web-sdk-migration/kb/rollout/`, `web-sdk-migration/kb/rollout.html` (94)
  - `/web-sdk-migration/kb/ruleorder/`, `web-sdk-migration/kb/ruleorder.html` (95)
  - `/web-sdk-migration/kb/schema/`, `web-sdk-migration/kb/schema.html` (98)
  - `/web-sdk-migration/kb/validation-rsid/`, `web-sdk-migration/kb/validation-rsid.html` (103)
  - `/web-sdk-migration/kb/varmap/`, `web-sdk-migration/kb/varmap.html` (97)
  - `/aep-web-sdk/kb/glossary/`, `aep-web-sdk/kb/glossary.html` (105)
  - `/mobile-sdk-migration/kb/which-sdk/`, `mobile-sdk-migration/kb/which-sdk.html` (97)
- **Quote**: "The side-by-side method for validating data parity between AppMeasurement and the Web SDK."
- **Problem**: These descriptions are shorter than the 110 to 160 character range in CLAUDE.md. Most are in the Web SDK Migration knowledge base and read as summaries ("How to...", "The ... method for ..."), where CLAUDE.md asks for a promise about the content.
- **Evidence**: Character counts of the parsed front matter value, shown in brackets above. The 20 are 2 steps and 16 KB articles in Web SDK Migration, plus the two KB pages at the end of the list.
- **Confidence**: high
- **Suggested fix**: Rewrite each one to 110 to 160 characters, as a promise about the page.

END OF FINDINGS
