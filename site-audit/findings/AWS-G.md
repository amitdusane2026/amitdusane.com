# AWS-G findings

- **Batch**: AWS-G
- **Check**: G (Legal and trust)
- **Scope**: all 38 files under `amitdusane-site-complete/content/aep-web-sdk/` (15 steps, `_index.html`, `references.html`, `kb/_index.html` and 20 KB articles, the glossary included). Also the 14 screenshots they reference under `amitdusane-site-complete/static/img/guides/`, each viewed as served and from its original in `screenshot-originals/guides/`, and `amitdusane-site-complete/content/credits.html`, which every credit line links to.
- **Files read**: 38 content files, `credits.html`, 14 screenshots
- **Findings**: 6

These were checked and are fine, so they have no entry below:
- All 14 screenshots carry a `.shot-src` credit.
- Twelve originals were matched to their upstream files in `AdobeDocs/experience-platform.en` (MIT) by exact byte size: `tags/extensions/client/web-sdk/assets/getting-started/schema-structure.png`, `.../getting-started/install-sdk.png`, `.../getting-started/action-config.png`, `.../web-sdk-ext-datastreams.png`, `.../variable-data-element.png`, `.../variable-data-element-data.png`, `.../identity-map-data-element.png`, `.../web-sdk-ext-privacy.png`, `datastreams/assets/configure/service-selection.png`, `datastreams/assets/configure/geolookup.png`, `assurance/tutorials/images/using-assurance/create-new-session-quick-connect.png` and `assurance/views/images/event-transactions/event-transactions-view.png`. The other two, the schema "Add" image (Luma tutorial, `platform-learn.en`) and the identity namespace type picker (`experience-platform.en`, `identity-service/images/namespace/`), come from repositories whose GitHub licence is MIT. Every credit names the right licence.
- The "cropped" label is correct wherever it could be checked against upstream dimensions. Geolocation and Event Transactions are not cropped and do not say so.
- No wording implies Adobe affiliation, endorsement or sponsorship. No real customer or personal data appears: `48213`, `_yourtenant`, `example.com`, "Luma" (Adobe's own demo brand) and "Prod (VA7)" are placeholders or Adobe's demo data.
- No silly test data in any screenshot.
- Spot-checks of distinctive sentences (consent, events list, data elements, schema) found no copied text.

---

### 1

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/04-create-the-schema.html:26` (image `static/img/guides/adobe-xdm-schema-web-sdk-field-group.webp`)
- **Quote**: "The class is shown at the top of the structure. This schema already has the Web SDK field group from step 5."
- **Problem**: The screenshot shows the field group under its retired name, "AEP Web SDK ExperienceEvent Mixin", from a 2021 UI. Step 5 tells the reader to search for "AEP Web SDK ExperienceEvent", so the picture shows a product name the reader will not find. "Mixin" is the old term for field group.
- **Evidence**: Viewed the served webp and `screenshot-originals/guides/adobe-xdm-schema-web-sdk-field-group.png` (upstream `experience-platform.en/help/tags/extensions/client/web-sdk/assets/getting-started/schema-structure.png`, properties panel dated 8/18/2021). The brief rejects screenshots that show an old product name; so does CLAUDE.md, "Certification is a section type of its own", step-guide screenshot paragraph.
- **Confidence**: high
- **Suggested fix**: Replace the image with a current-UI capture, or add: "Older screens call the field group a Mixin."

### 2

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/14-validate-against-the-plan.html:37-38` (image `static/img/guides/adobe-assurance-create-session.webp`)
- **Quote**: "The base URL is the page Assurance opens and connects to."
- **Problem**: The screenshot shows the first screen of Create New Session with Quick connect selected, which is the mobile-device flow ("Once the device appears in the list of available devices"). It has no session name and no base URL field, although the note and the alt text both say it does. Action 2 tells a web reader to enter the site's URL, which is not on this screen.
- **Evidence**: Viewed `screenshot-originals/guides/adobe-assurance-create-session.png` (upstream `assurance/tutorials/images/using-assurance/create-new-session-quick-connect.png`). Experience League, "Validate Web SDK implementations with Experience Platform Assurance": session name and Base URL come on the next screen.
- **Confidence**: high
- **Suggested fix**: Note: "Choose Deep link connect and Start. The next screen asks for a session name and the site's base URL." Alt: "The Assurance Create New Session dialog, with Deep link connect and Quick connect."

### 3

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/14-validate-against-the-plan.html:22` and `:43` (image `static/img/guides/adobe-assurance-event-transactions.webp`)
- **Quote**: "Assurance shows what the Edge Network received and what it sent on to Analytics."
- **Problem**: The screenshot beside this step is a mobile app session (client `com.adobe.griffon.mobile`, a commerce purchase event). Its Upstream column shows only `com.adobe.streaming.validation` and `com.adobe.DCCS`, with no Analytics service. The reader is told to look for the Analytics hand-off and the only example shows none, from a mobile app rather than a website.
- **Evidence**: Viewed `screenshot-originals/guides/adobe-assurance-event-transactions.png` (upstream `assurance/views/images/event-transactions/event-transactions-view.png`). The same image was reported from the mobile side in AMS-G #4.
- **Confidence**: medium
- **Suggested fix**: Note: "Open an event to see which services in the datastream received it. This example comes from a mobile app."

### 4

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/12-send-the-logged-in-id.html:18`
- **Quote**: "Name it Identity Map. Namespace crmId, the identity symbol from step 6."
- **Problem**: The Namespace drop-down lists namespaces by display name, as the screenshot under this step shows ("Luma CRM Id", the tutorial's display name; its symbol is `lumaCRMId`). The reader will not find "crmId" in the list. They will find "Customer ID", the display name set in step 6.
- **Evidence**: Viewed `screenshot-originals/guides/adobe-tags-identity-map-data-element.png`. `06-set-up-identity.html:18` sets display name `Customer ID` and symbol `crmId`.
- **Confidence**: medium
- **Suggested fix**: "Name it Identity Map. Namespace Customer ID, the namespace from step 6."

### 5

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/09-create-the-data-elements.html:43`
- **Quote**: "A Tags data element of type Variable from the Web SDK extension, set to XDM and pointing at a schema."
- **Problem**: In the screenshot the Schema field is empty, so the data element points at no schema. The data element is also named "Data object" while XDM is selected, which contradicts this step's naming (XDM - Global for XDM, Data - Analytics for Data). The alt text describes a state the picture does not show.
- **Evidence**: Viewed `screenshot-originals/guides/adobe-tags-variable-data-element.png` (upstream `tags/extensions/client/web-sdk/assets/variable-data-element.png`).
- **Confidence**: medium
- **Suggested fix**: Alt: "A Tags data element of type Variable from the Web SDK extension, set to XDM, with the sandbox and schema to choose."

### 6

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/credits.html:11`, linked from every `.shot-src` in this guide (for example `aep-web-sdk/04-create-the-schema.html:26`) and from `aep-web-sdk/references.html:16`
- **Quote**: "The product screenshots in the certification guides, the Web SDK migration guide and the Adobe Experience Platform Mobile SDK guide are Adobe's."
- **Problem**: This guide carries 14 Adobe screenshots and sends every reader to this page, but the page does not name it. A reader who follows the credit link is told where the screenshots come from for three other sections and not this one. The page also leaves out Mobile SDK Migration.
- **Evidence**: grep of `content/aep-web-sdk/` finds 14 `shot-src` lines, all linking `/credits/`.
- **Confidence**: high
- **Suggested fix**: "The product screenshots in the certification guides and in the Web SDK and Mobile SDK step-by-step guides are Adobe's."

END OF FINDINGS
