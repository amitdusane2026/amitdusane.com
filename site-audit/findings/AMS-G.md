# AMS-G findings

- **Batch**: AMS-G
- **Check**: G (Legal and trust)
- **Scope**: all 42 files under `amitdusane-site-complete/content/aep-mobile-sdk/` (19 step pages including the four platform sub-steps, `_index.html`, `references.html`, `kb/_index.html` and 20 KB articles). Also the six screenshots they reference under `amitdusane-site-complete/static/img/guides/`, each viewed both as served and from its original in `screenshot-originals/guides/`, and `amitdusane-site-complete/content/credits.html`, which every credit line links to.
- **Files read**: 42 content files, `credits.html`, six screenshots
- **Findings**: 6

These were checked and are fine, so they have no entry below:
- All six screenshots carry a `.shot-src` credit.
- Each original was matched to its upstream file by exact byte size. Five come from `AdobeDocs/experience-platform.en` (MIT): `datastreams/assets/configure/service-selection.png`, `datastreams/assets/configure/analytics-config.png`, `assurance/tutorials/images/implement-assurance/create-property.png`, `assurance/tutorials/images/using-assurance/create-new-session-quick-connect.png` and `assurance/views/images/event-transactions/event-transactions-view.png`. The Consent image comes from `AdobeDocs/aep-mobile-sdkdocs` (Apache 2.0): `edge/consent-for-edge-network/assets/index/configuration.png`. Every credit names the right licence.
- The "cropped" label is correct on all six. The Assurance Event Transactions image is resized only, not cropped, and its credit does not say cropped.
- The screenshots contain no silly test data and no retired SDK. They show only "Example Datastream", "Sample mobile property" and placeholder fields.
- No wording implies Adobe affiliation.
- No real customer or personal data appears. `cust-8842190`, `_yourtenant`, `uk-ios` and `example.com` are placeholders.
- Spot-checks of distinctive sentences, including the Attach Data / Modify Data wording, found paraphrase only, with no copied text.

---

### 1

- **Severity**: legal
- **Page**: `amitdusane-site-complete/content/credits.html:24` (and line 11), linked from the Apache credit at `amitdusane-site-complete/content/aep-mobile-sdk/10-handle-consent.html:26`
- **Quote**: "Two screenshots in the Mobile SDK guide, the Mobile Core and the Consent for Edge Network extension settings, come from the AdobeDocs repository aep-mobile-sdkdocs"
- **Problem**: The Mobile SDK guide now carries only one Apache-licensed screenshot, the Consent one. `adobe-mobile-core-extension-session-timeout` is not referenced anywhere in `content/`. The licence page this guide's Apache credit relies on therefore misstates which material is under Apache 2.0. The same defect was reported from the migration side in MSM-G #1.
- **Evidence**: grep of `content/` for the image filename returns nothing. CLAUDE.md, "Certification is a section type of its own", step-guide screenshot paragraph: the session timeout screenshot was dropped on 8 December 2026 and "one of them remains".
- **Confidence**: high
- **Suggested fix**: "One screenshot, the Consent for Edge Network extension settings, used in both Mobile SDK guides, comes from the AdobeDocs repository aep-mobile-sdkdocs"

### 2

- **Severity**: legal
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/kb/consent-mobile.html:25`
- **Quote**: "Pending, unless instructed otherwise in writing. It is defensible in every market, and the queue means it costs you no data"
- **Problem**: This is an absolute legal assurance about consent compliance in every jurisdiction, and the site cannot give one. It also contradicts the page's own advice, and step 10's, that somebody with legal responsibility must agree the default. A reader could rely on it in place of legal advice.
- **Evidence**: The same page at line 24 and `10-handle-consent.html:29` both defer the decision to "somebody with legal responsibility".
- **Confidence**: medium
- **Suggested fix**: "It sends nothing before an answer, and the queue means it costs you no data"

### 3

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/10-handle-consent.html:25` (image `static/img/guides/adobe-consent-extension-default-consent.webp`)
- **Quote**: "This default applies until the person answers. Publish the library after you change it."
- **Problem**: The screenshot shows the Default Consent Level set to "Yes - Collect events that occur before the user provides consent preferences". The heading directly below it says "Choose Pending", and the page's "Where this goes wrong" box describes leaving it at Yes as the failure. A reader who copies the picture sets the value the page warns against.
- **Evidence**: Viewed `screenshot-originals/guides/adobe-consent-extension-default-consent.png`: the Yes radio is selected.
- **Confidence**: high
- **Suggested fix**: "Shown here at Yes, the setting this step warns against. Choose Pending, then publish the library."

### 4

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/13-validate-in-assurance.html:40` (image `static/img/guides/adobe-assurance-event-transactions.webp`)
- **Quote**: "Each row is one event. Follow it across to see whether it reached Analytics."
- **Problem**: The Upstream column in the screenshot shows only `com.adobe.streaming.validation` and `com.adobe.DCCS`. No Analytics service appears in either row, so the picture cannot show what the note tells the reader to look for. A reader who compares it with their own session has no Analytics example to match against.
- **Evidence**: Viewed `screenshot-originals/guides/adobe-assurance-event-transactions.png` (upstream `experience-platform.en/help/assurance/views/images/event-transactions/event-transactions-view.png`).
- **Confidence**: medium
- **Suggested fix**: "Each row is one event. Follow it across to the Upstream column to see which services took it."

### 5

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/13-validate-in-assurance.html:18`
- **Quote**: "Create a session and choose the app. Assurance gives you a QR code and a link."
- **Problem**: The dialog in the screenshot beside this step offers no app to choose. It asks for a connection method, and Quick connect is selected in the picture. After Start, Assurance asks for a session name and the app's base URL (its deep link). The instruction does not match what the reader sees.
- **Evidence**: Viewed `screenshot-originals/guides/adobe-assurance-create-session.png`. Experience League, "Using Adobe Experience Platform Assurance" (experienceleague.adobe.com/en/docs/experience-platform/assurance/tutorials/using-assurance): Deep link connect, Start, then Session Name and Base URL.
- **Confidence**: medium
- **Suggested fix**: "Choose Deep link connect, then enter a session name and the app's base URL. Assurance gives you a QR code and a link."

### 6

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/03-create-the-xdm-schema.html:19` and `amitdusane-site-complete/content/aep-mobile-sdk/kb/mobile-schema.html:6`
- **Quote**: "Two of the three you need are handed to you." / "Two of the three field groups in a mobile schema are handed to you already built"
- **Problem**: Both pages then list three standard field groups plus one of your own. The step's figure caption says "Three field groups are given to you. You design only the fourth", and the KB body says "three of them arrive complete". The count is therefore wrong in the step body and in the KB's search snippet.
- **Evidence**: `03-create-the-xdm-schema.html:25` and `:57`, `kb/mobile-schema.html:15-19`.
- **Confidence**: high
- **Suggested fix**: "Three of the four you need are handed to you." / "Three of the four field groups in a mobile schema are handed to you already built"

END OF FINDINGS
