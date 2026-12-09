# WSM-F1 findings

- **Batch**: WSM-F1
- **Check**: F (Facts)
- **Scope**: the 15 files directly in `amitdusane-site-complete/content/web-sdk-migration/` (not `kb/`)
- **Files read**: `_index.md` (the section front page is `.md`, not `.html`), `01-understand-what-s-changing.html`, `02-take-inventory.html`, `03-create-the-schema.html`, `04-add-field-groups-and-create-the-dataset.html`, `05-create-the-datastream.html`, `06-install-configure-the-web-sdk-extension.html`, `07-migrate-identity-ecid.html`, `08-map-your-variables.html`, `09-build-the-send-event-rule.html`, `10-handle-consent.html`, `11-validate-the-payload.html`, `12-prove-parity.html`, `13-roll-out-decommission.html`, `references.html`
- **Number of findings**: 8 (wrong: 7, broken: 1)

Checked and found correct (not listed below): `data.__adobe.analytics.eVarN` / `propN` / `events` / `products`; the events string replacing every XDM-derived event rather than combining, and data-object values overwriting XDM values for the same variable; `purchase`, `scAdd`, `event9:ORD-55012` and `event3=14` syntax; `commerce.purchases` / `productListAdds` / `productViews` filling Orders, Cart Additions and Product Views; `web.webPageDetails.name` / `siteSection` / `URL` mapping to Page, Site Section and Page URL; unmapped XDM reaching Analytics as `a.x.` context data; `a.x.identitymap.ecid.0.id` (community-confirmed); `productListItems` field names `SKU`, `name`, `quantity`, `priceTotal`, and the Custom Code sample is valid JavaScript; Variable data element with XDM (schema) or Data (Adobe Analytics solution); action names Update variable, Send event, Set consent, and the Analytics extension's Set Variables / Send Beacon; `eventType` values `web.webpagedetails.pageViews` and `web.webinteraction.linkClicks` exist; rule Order default 50 and "Run rule components in sequence"; custom code referencing `s` must be rewritten; datastream labels New Datastream, Add Service, Event Dataset, Report Suite ID, Geolocation and network lookup, and geo lookup filling `placeContext.geo.countryCode`; Web SDK extension catalog install, per-environment datastreams, Edge domain; ECID migration defaults on, needs the same org ID and same domain, and Adobe warns against loading the Visitor ID Service and the Web SDK on the same page (so "never on the same page" in steps 6, 12 and 13 stands); `defaultConsent` In / Out / Pending behaviour and the default of In; `setConsent` on every page load, and the IAB TCF `useractioncomplete` listener; the `kndctr_<orgId>_consent` cookie; the Profile toggle being permanent once data is ingested, short of a sandbox reset; the Full Extension field group's eVar / prop / event slots; Create dataset > Create dataset from schema, and Preview dataset showing up to 100 rows; Debugger replace-embed-code and lock; CJA derived fields applying to data already collected. Of the 37 reference URLs, 36 resolve. Ref 12 ("IAB TCF 2.0 support overview") now redirects to the `setConsent` page, which carries an IAB TCF 2.0 section, so it is not reported.

---

### 1

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/09-build-the-send-event-rule.html`, line 27
- **Quote**: "Type `web.webpagedetails.pageViews` (page views) or `web.webinteraction.linkClicks` (clicks)"
- **Problem**: The step presents the Type as the switch that turns a page view into a click. In Analytics it does not do that. Analytics treats a hit as a link call only when `data.__adobe.analytics.linkType` is set with `linkName` or `linkURL`, or when `xdm.web.webInteraction.type` is set. A click rule that only changes the Type is counted as a page view if a page name or URL is present, and is dropped if neither is present.
- **Evidence**: https://experienceleague.adobe.com/en/docs/analytics/implementation/aep-edge/hit-types ("Edge Network event types in Adobe Analytics"). Link event: "data.__adobe.analytics.linkType and (data.__adobe.analytics.linkName or data.__adobe.analytics.linkURL)", or "xdm.web.webInteraction.type and (…name or …URL)". `web.webinteraction.linkClicks` does not appear among the rules. https://experienceleague.adobe.com/en/docs/analytics/implementation/aep-edge/web-sdk/analytics-extension-to-web-sdk: for `s.tl()`, "set Type to Web Webinteraction Link Clicks and add Link name, Link type, and Link URL to the data object."
- **Confidence**: high
- **Suggested fix**: "… or `web.webinteraction.linkClicks` (clicks, and also set `linkType` and `linkName` under analytics in `Data - Analytics`)"

### 2

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/10-handle-consent.html`, line 27 (the "gotcha that looks like an outage" box)
- **Quote**: "Re-assert consent each page load, the extension can't read current consent on its own."
- **Problem**: The advice to call Set consent on every page load is right. The reason given is wrong. The SDK writes the visitor's choice to a cookie and reads it again on the next page load. Calling Set consent on each page keeps the SDK in step with the consent tool; it is not needed because the SDK forgets.
- **Evidence**: https://experienceleague.adobe.com/en/docs/experience-platform/web-sdk/commands/setconsent: "the Web SDK writes the user's preferences to the kndctr_<orgId>_consent cookie." "The next time the user loads your website in the browser, the SDK retrieves these persisted preferences to determine if events can be sent to Adobe." "To make sure that the user preferences stay in sync with the SDK, you can call the setConsent command on every page load."
- **Confidence**: high
- **Suggested fix**: "Re-assert consent each page load, so the SDK stays in step with your consent tool."

### 3

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/13-roll-out-decommission.html`, line 25 (also the "Rollback & monitor" box, line 26)
- **Quote**: "Decommission per validated section: disable the legacy Adobe Analytics and Experience Cloud ID Service extensions"
- **Problem**: An extension, and a library, belong to the whole Tags property. They cannot be scoped to one section. On a site that runs one property, disabling the Analytics and ID Service extensions after the first section is validated stops AppMeasurement on every section not yet migrated. In the same way, "re-publish the previous Tags library for that section" rolls back the whole site. Per-section control comes from rule conditions. The extensions can be disabled only after the last section has moved.
- **Evidence**: https://experienceleague.adobe.com/en/docs/experience-platform/tags/publish/builds: a build "is the set of files containing all the code that runs on the client device"; the main library file holds the configuration for extensions, data elements and rules; "It is the full snapshot that gets published to the site or app." https://experienceleague.adobe.com/en/docs/experience-platform/tags/ui/extensions/overview: extensions are added from "a property's overview page".
- **Confidence**: medium (correct only if each section has its own Tags property, which the guide does not say)
- **Suggested fix**: "Once every section is validated: disable the legacy Adobe Analytics and Experience Cloud ID Service extensions; remove residual …" In the Rollback box: "Rollback = re-publish the previous Tags library."

### 4

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/10-handle-consent.html`, line 16 (path) and line 25 (screenshot alt text)
- **Quote**: "(Web SDK extension config) › defaultConsent" and "The Privacy section of the Web SDK extension, … In, Out, Pending and Provided by data element."
- **Problem**: The extension has no item called `defaultConsent`, which is the JavaScript option name. The setting is in a section called **Consent**, not Privacy. The fourth option is called "Provide a data element".
- **Evidence**: https://experienceleague.adobe.com/en/docs/experience-platform/tags/extensions/client/web-sdk/configure/consent: section "Consent", with options "In", "Out", "Pending" and "Provide a data element".
- **Confidence**: medium (the screenshot itself may still show the older "Privacy" label)
- **Suggested fix**: Path: `(Web SDK extension config) › Consent`. Alt text: "The Consent section of the Web SDK extension, with the default consent options In, Out, Pending and Provide a data element."

### 5

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/07-migrate-identity-ecid.html`, line 17
- **Quote**: Tick "Migrate ECID from VisitorAPI to the web SDK."
- **Problem**: The text in quotation marks is presented as the checkbox label, but the checkbox reads "Migrate ECID from VisitorAPI". The shot-note on the same page gives the correct label. A reader searching the screen for the longer text will not find it.
- **Evidence**: https://experienceleague.adobe.com/en/docs/experience-platform/tags/extensions/client/web-sdk/configure/identity: Identity section options "Migrate ECID from VisitorAPI" and "Use third-party cookies".
- **Confidence**: high
- **Suggested fix**: Tick **"Migrate ECID from VisitorAPI."**

### 6

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/03-create-the-schema.html`, line 23 (the "You should see" box)
- **Quote**: "The new schema opens with an empty structure tree, class shown as Experience Event."
- **Problem**: The tree is not empty. The XDM ExperienceEvent class brings its own fields, including `_id`, `timestamp`, `eventType` and `identityMap`, before any field group is added. A reader who sees them may think something went wrong. The page's own diagram shows `identityMap` under ExperienceEvent.
- **Evidence**: https://experienceleague.adobe.com/en/docs/experience-platform/xdm/classes/experienceevent lists the class fields `_id` (required), `eventMergeId`, `eventType`, `producedBy`, `identityMap` and `timestamp` (required). https://experienceleague.adobe.com/en/docs/platform-learn/implement-web-sdk/initial-configuration/configure-schemas: identityMap "is automatically included in all schemas using the XDM ExperienceEvent class."
- **Confidence**: high
- **Suggested fix**: "The new schema opens with only the class's own fields, such as `_id`, `timestamp` and `identityMap`, class shown as Experience Event."

### 7

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/03-create-the-schema.html`, line 23 (the "Reality check" box)
- **Quote**: "a schema built in the wrong sandbox isn't movable, you recreate it."
- **Problem**: Sandbox tooling can copy a schema, with its field groups, from one sandbox to another as a package, so recreating it by hand is not the only route. The harm is small, because checking the sandbox first is still the right advice.
- **Evidence**: https://experienceleague.adobe.com/en/docs/experience-platform/sandbox/ui/sandbox-tooling: supported objects include "Schemas, Field Groups, and Data Types". Objects are exported to a package and imported into another sandbox, which needs the `manage-package` permission.
- **Confidence**: medium (the page does not say whether every Analytics-only org has sandbox tooling)
- **Suggested fix**: "a schema built in the wrong sandbox has to be copied across or recreated."

### 8

- **Severity**: broken
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/references.html`, line 11 (`ref-30`)
- **Quote**: "Manage permissions in Data Collection" (`https://experienceleague.adobe.com/en/docs/experience-platform/collection/permissions`)
- **Problem**: The URL redirects (301) to `/en/docs/experience-platform/tags/ui/administration/user-permissions`, which returns 404 Not Found.
- **Evidence**: Checked with curl and WebFetch on 9 December 2026. The current page on tag permissions is https://experienceleague.adobe.com/en/docs/experience-platform/tags/admin/user-permissions ("User Permissions for Tags"), which returns 200.
- **Confidence**: high
- **Suggested fix**: Link `https://experienceleague.adobe.com/en/docs/experience-platform/tags/admin/user-permissions`, titled "User permissions for tags".

END OF FINDINGS
