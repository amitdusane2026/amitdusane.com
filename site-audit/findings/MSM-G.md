# MSM-G findings

- **Batch**: MSM-G
- **Check**: G (Legal and trust)
- **Scope**: all 41 files under `amitdusane-site-complete/content/mobile-sdk-migration/` (19 step pages, `_index.html`, `references.html`, `kb/_index.html` and 19 KB articles), the five images they reference under `amitdusane-site-complete/static/img/guides/` (viewed from their originals in `screenshot-originals/guides/`), and `amitdusane-site-complete/content/credits.html`, which every credit line in scope links to.
- **Files read**: 41 content files, plus `credits.html` and the five screenshots
- **Findings**: 2

Verified and fine, not listed below: all five screenshots carry a `.shot-src` credit. Four sources were matched to the exact upstream file by pixel size. The Consent screenshot is `aep-mobile-sdkdocs/src/pages/edge/consent-for-edge-network/assets/index/configuration.png` (974x503, repo licence Apache-2.0). The Assurance screenshot is `experience-platform.en/help/assurance/tutorials/images/using-assurance/create-new-session-quick-connect.png` (962x1195, MIT). The datastream screenshot is `experience-platform.en/help/datastreams/assets/configure/analytics-config.png` (500x639, MIT). The schema and segment screenshots are credited as cropped, and every candidate source repo (`platform-learn.en`, `analytics.en`, `analytics-platform.en`) is MIT. No wording implies Adobe affiliation. No real customer, client or personal data appears; `cust-8842190`, `JK-204` and `_yourtenant` are placeholders. A spot-check of distinctive sentences against the web found no copied text.

---

### 1

- **Severity**: legal
- **Page**: `amitdusane-site-complete/content/credits.html:24` (and line 11), linked from the credit line at `amitdusane-site-complete/content/mobile-sdk-migration/07-update-the-mobile-tag-property.html:32`
- **Quote**: "Two screenshots in the Mobile SDK guide, the Mobile Core and the Consent for Edge Network extension settings, come from the AdobeDocs repository aep-mobile-sdkdocs"
- **Problem**: Every credit line in the migration guide links to this licence page, but the page's account of where the Apache 2.0 images appear is wrong. The Mobile Core screenshot is no longer used on any page; `adobe-mobile-core-extension-session-timeout` is not referenced anywhere in `content/`. The Consent screenshot now also appears in the Mobile SDK Migration guide, which the page does not name. Line 11 also omits the migration guide from the list of guides that use Adobe's screenshots. The licence page that the Apache attribution relies on therefore misstates which pages carry Apache-licensed material.
- **Evidence**: grep of `content/` for both image filenames. CLAUDE.md, "Certification is a section type of its own", step-guide screenshot paragraph: the Mobile Core session timeout screenshot was dropped on 8 December 2026 and "one of them remains".
- **Confidence**: high
- **Suggested fix**: Line 24: "One screenshot, the Consent for Edge Network extension settings, used in both Mobile SDK guides, comes from the AdobeDocs repository aep-mobile-sdkdocs". Line 11: add "the Mobile SDK migration guide" to the list.

### 2

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/mobile-sdk-migration/14-release-then-prove-parity.html:36` (image `static/img/guides/adobe-analytics-segment-visit-container.webp`)
- **Quote**: "Set Include to Visit, then add App ID with contains and the version number."
- **Problem**: The screenshot under the title "Where the container is set" shows the Include dropdown set to "Visitors", with a "Mobile Device exists" rule and "Last month". The image's filename says it shows the Visit container, but it does not. A reader copying the picture builds the Visitor-container segment that the step says is wrong.
- **Evidence**: Viewed `screenshot-originals/guides/adobe-analytics-segment-visit-container.png`. The dropdown reads "Visitors".
- **Confidence**: high
- **Suggested fix**: Use a crop that shows "Visits" in the Include dropdown, or change the note to "Change Include from Visitors to Visit, then add App ID with contains and the version number."

END OF FINDINGS
