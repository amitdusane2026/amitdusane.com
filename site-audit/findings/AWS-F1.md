# AWS-F1 findings

- **Batch**: AWS-F1
- **Check**: F (Facts)
- **Scope**: the 17 files directly in `amitdusane-site-complete/content/aep-web-sdk/` (not `kb/`)
- **Files read**: `_index.html`, `01-understand-what-you-are-building.html`, `02-write-the-measurement-plan.html`, `03-design-the-data-layer.html`, `04-create-the-schema.html`, `05-add-your-fields-and-create-the-dataset.html`, `06-set-up-identity.html`, `07-create-the-datastream.html`, `08-install-the-web-sdk-extension.html`, `09-create-the-data-elements.html`, `10-track-page-views.html`, `11-track-internal-search.html`, `12-send-the-logged-in-id.html`, `13-handle-consent.html`, `14-validate-against-the-plan.html`, `15-go-live.html`, `references.html`
- **Number of findings**: 2 (wrong: 2)

Checked and found correct (not listed below): page view rule for Analytics (page name or URL with no `webInteraction.type`; `eventType` `web.webpagedetails.pageViews`); `web.webPageDetails.name` / `URL` / `siteSection` mapping to Page, Page URL and Site Section; only `identityMap.ECID` is mapped to Analytics, so the customer ID does not reach it; `data.__adobe.analytics.eVar1`–`eVar250` and `events`, and the events list replacing rather than combining; `event1,event2=14` syntax; Countries and Cities in Analytics need datastream Geo Lookup for Web SDK; datastream labels New Datastream, Mapping Schema, Event Dataset, Report Suite ID, Geolocation and network lookup; schema creation in Data Collection, ExperienceEvent class, AEP Web SDK ExperienceEvent field group, Profile cannot be undone and fields cannot be removed once a Profile-enabled schema has data; Create dataset from schema and Preview dataset; Data Collection > Identities > Namespaces > Create identity namespace, Individual cross-device ID, identity symbol and type cannot be changed; Tags New Property, Extensions > Catalog, per-environment datastreams, Environments > Install, embed code in `<head>`, Add All Changed Resources, Approve for Publishing, Build & Publish to Production; Core Library Loaded (Page Top), JavaScript variable, Page Info URL, Value Comparison Is Truthy, `_satellite.getVar`; rule order default 50, lower runs first, equal orders run in no particular order; Web SDK action names Update variable, Send event, Set consent; Variable data element with XDM (sandbox and schema) or Data (Adobe Analytics, Adobe Target); Identity map data element drops an identity whose ID is not a populated string, and Primary; default consent In / Out / Pending / data element and their behaviour; Set consent Adobe standard 1.0 and calling it on every page load; Assurance Create Session with a base URL; Debugger's Experience Platform Web SDK view; data layer and code samples are valid JavaScript. All 27 reference URLs resolve (three redirect to their current pages: `use-cases/adobe-analytics`, `web-sdk/action-types`, `commands/configure/defaultconsent`). The label "Save & Build to Development" (step 8) differs from some Adobe pages ("Save & Build for Development"), but Adobe's own publishing-flow page says "Build to Development", so it is not reported.

---

### 1

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/13-handle-consent.html`, line 17 (also the screenshot alt text, line 29)
- **Quote**: `Extensions › Adobe Experience Platform Web SDK › Configure › Privacy`
- **Problem**: The Web SDK extension configuration has no section called Privacy any more. The Default consent options now sit in a section called **Consent**, so a reader following the path will look for a heading that does not exist.
- **Evidence**: https://experienceleague.adobe.com/en/docs/experience-platform/tags/extensions/client/web-sdk/configure/consent (updated 6 Nov 2026): "Scroll down to the Consent section. This section contains a single set of radio buttons which determines the default consent level: In … Out … Pending … Provide a data element". The configuration overview, https://experienceleague.adobe.com/en/docs/experience-platform/tags/extensions/client/web-sdk/configure/config-overview, lists the sections as SDK instance, Datastreams, Consent, Identity, Personalization, Data collection and others, with no Privacy section.
- **Confidence**: medium (the documentation is clear; the screenshot used on the page may show the older label)
- **Suggested fix**: `Extensions › Adobe Experience Platform Web SDK › Configure › Consent`, and alt text "The Consent section of the Web SDK extension, …"

### 2

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/05-add-your-fields-and-create-the-dataset.html`, line 14
- **Quote**: "AEP Web SDK ExperienceEvent is Adobe's standard field group for websites. It holds the page name, the URL, the site section and the identity map."
- **Problem**: `identityMap` does not come from the AEP Web SDK ExperienceEvent field group. It is a field of the XDM ExperienceEvent class, so every ExperienceEvent schema has it before any field group is added. This has little practical effect, because the schema still shows `identityMap` as the step's check says, but the statement is wrong.
- **Evidence**: https://experienceleague.adobe.com/en/docs/platform-learn/implement-web-sdk/initial-configuration/configure-schemas, "The identityMap object": "It is automatically included in all schemas using the XDM ExperienceEvent class." The class reference https://experienceleague.adobe.com/en/docs/experience-platform/xdm/classes/experienceevent lists `identityMap` among the class's own fields.
- **Confidence**: high
- **Suggested fix**: "It holds the page name, the URL and the site section. The identity map comes with the ExperienceEvent class."

END OF FINDINGS
