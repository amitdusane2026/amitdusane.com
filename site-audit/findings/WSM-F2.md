# WSM-F2: Facts, Web SDK Migration knowledge base

- **Batch**: WSM-F2
- **Check**: F (Facts)
- **Scope**: `amitdusane-site-complete/content/web-sdk-migration/kb/` (26 files)
- **Files read**: `_index.md`, `catalog.html`, `consent.html`, `contextdata.html`, `cookies.html`, `datalayer.html`, `datastream.html`, `edge.html`, `fieldgroup.html`, `forks.html`, `forward.html`, `glossary.html`, `governance.html`, `identity.html`, `library.html`, `names.html`, `parity.html`, `plugins.html`, `profile.html`, `rollout.html`, `ruleorder.html`, `schema.html`, `validation-rsid.html`, `varmap.html`, `websdk.html`, `xdm-vs-data.html`
- **Findings**: 10 (wrong: 10)

Checked and found consistent with Adobe documentation (not listed below): the data object rows for pageName, channel, referrer, campaign, eVar1-250, prop1-75, list1-3, events (including serialization), products, purchaseID and contextData; the XDM rows for page name, site section, referrer, tracking code, purchase ID and productListItems; the data object overwriting XDM for the same variable, its `events` string replacing every XDM-derived event, and an empty string blanking the variable; unmapped XDM fields reaching Analytics as `a.x.` context data; the dataset not storing the data object unless Data Prep maps it; `defaultConsent` values (`in`, `out`, `pending`) and the consent cookie being written regardless of choice; IAB TCF consent not attached to events automatically; `idMigrationEnabled` defaulting to true, reading `AMCV_`, and needing the same org ID and domain; the warning against loading the Visitor ID Service and the Web SDK on one page; `appendIdentityToUrl`; `datastreamId`, `orgId`, `edgeDomain`; Geo lookup filling `placeContext.geo.*`; report suite overrides; the On before event send callback location and `return false`; the Common Web SDK Plugins list (getValOnce, getPreviousValue, getTimeParting present; apl and getPercentPageViewed absent) and its courtesy-support status; the Analytics field group paths; Profile enablement being permanent; "Run rule components in sequence". Step numbers cited in the KB (3, 8, 9) match the guide's step files.

---

## 1. AMCV and demdex are still set by the Web SDK, so they are not obsolete

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/kb/cookies.html:16`, `:18` and `:23`
- **Quote**: "add the kndctr_* family to your CMP's categorisation and retire the obsolete legacy entries for migrated scopes."
- **Problem**: The table labels `AMCV_<org>` and `demdex` "Legacy", and the advice is to retire legacy entries. Under the defaults this guide keeps, the Web SDK itself writes `AMCV_` (ID migration on) and triggers the third-party `demdex` cookie (third-party cookies on). A CMP that drops them stops categorising cookies the site still sets.
- **Evidence**: https://experienceleague.adobe.com/en/docs/core-services/interface/data-collection/cookies/web-sdk lists both as Web SDK cookies: `AMCV_` is present "when idMigrationEnabled is enabled, which is the default" and "the Web SDK writes it to this cookie if the cookie is missing"; `demdex` is set when the Web SDK "sends identity requests to adobedc.demdex.net" and is present when "thirdPartyCookiesEnabled is enabled (the default)".
- **Confidence**: high
- **Suggested fix**: Row text: AMCV "Still written by the Web SDK while ECID migration is on"; demdex "Third-party, still set by the Web SDK unless third-party cookies are turned off". Closing line: "add the kndctr_* family to your CMP's categorisation; keep AMCV and demdex while the Web SDK still sets them."

## 2. Consent does persist across page loads

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/kb/consent.html:16` (also `:27`, gotcha 1)
- **Quote**: "Consent doesn't persist across page loads by itself, so you re-assert it each load."
- **Problem**: The Web SDK stores the choice in its consent cookie and applies it on the next page load; the page itself says the cookie "persists the preference". Calling Set Consent on every load is still sensible, but the reason is to keep the SDK in step with the CMP, not that the choice is forgotten.
- **Evidence**: https://experienceleague.adobe.com/en/docs/experience-platform/web-sdk/consent/supporting-consent: "the SDK persists user preferences to a cookie" and "The next time the user loads your website in the browser, the Web SDK retrieves and uses these persisted preferences." It suggests calling `setConsent` on every page load only to keep preferences in sync.
- **Confidence**: high
- **Suggested fix**: "The SDK keeps the choice in its consent cookie, but it cannot read your CMP, so re-assert it each load to keep the two in step."

## 3. The onBeforeEventSend sample will not run in the extension

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/kb/plugins.html:32` (code block, lines 32-43)
- **Quote**: "function (content) {"
- **Problem**: The page tells the reader to put this in the extension's "on before event send callback code", but that editor takes the body of the function, with `content` already provided; the extension wraps the code in `function(content){...}`. Pasted as written, the sample becomes an unnamed function declaration inside a function, which is a JavaScript syntax error, so the callback never runs.
- **Evidence**: https://experienceleague.adobe.com/en/docs/experience-platform/tags/extensions/client/web-sdk/configure/data-collection: "Within the code editor, you have access to the following variables: content.xdm, content.data", and its example is bare statements. The extension's manifest (github.com/adobe/reactor-extension-alloy, `scripts/helpers/createExtensionManifest.mjs`) declares a `"function"` transform on `instances[].onBeforeEventSend` with `parameters: ["content"]`.
- **Confidence**: high
- **Suggested fix**: Remove the first line `function (content) {` and the final `}`, leaving the statements only.

## 4. There is no "URL Parameter" data element

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/kb/plugins.html:16` (also `:31` and `:46`)
- **Quote**: "getQueryParam | Clean, URL Parameter data element"
- **Problem**: The Core extension has no data element type with this name. The type that reads a URL parameter is "Query string parameter", so a reader searching the type list finds nothing.
- **Evidence**: https://experienceleague.adobe.com/en/docs/experience-platform/tags/extensions/client/core/overview lists the Core data element types; the one for URL parameters is "Query string parameter", and no type is called "URL Parameter".
- **Confidence**: high
- **Suggested fix**: "Clean, Core Query String Parameter data element" (and "a Query String Parameter data element for cid" on line 31).

## 5. Order 50 is the default, not a high value

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/kb/ruleorder.html:16` (also `:22`)
- **Quote**: "give variable-setting rules a low Order (e.g. 1) and the terminal Send Event a high Order (e.g. 50)"
- **Problem**: 50 is the default Order in Tags. The page warns that a Send Event "with a default order" can fire too early and says never to rely on default ordering, then gives the default as its example of a high value. Any other rule left at the default ties with the Send Event.
- **Evidence**: https://experienceleague.adobe.com/en/docs/experience-platform/tags/ui/rules: "Default order for all rule components is 50" and "Rules that contain lower values for their order are executed before those with higher values."
- **Confidence**: high
- **Suggested fix**: "…and the terminal Send Event a high Order (e.g. 100, above the default of 50)".

## 6. The page-view event type does count in Analytics

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/kb/names.html:29`
- **Quote**: "It is not an Analytics event, and setting it does not increment any Analytics counter."
- **Problem**: Analytics reads one event type directly: an event with `eventType` `web.webpagedetails.pageViews` is counted as a page view. So the Type field the page uses as its example can increment Page Views.
- **Evidence**: https://experienceleague.adobe.com/en/docs/analytics/implementation/aep-edge/hit-types, table "Page views and link events using the xdm object": "`xdm.eventType = web.webpagedetails.pageViews` | considers payload a page view", with a "Minimal page view using xdm.eventType" example.
- **Confidence**: high
- **Suggested fix**: "It is not an Analytics event like event1, although Analytics does count `web.webpagedetails.pageViews` as a page view. Any other counter goes in the events string of the data object."

## 7. Field removal locks on ingestion, Profile or not; Profile locks on save

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/kb/profile.html:15` (also `:14` and `:25`)
- **Quote**: "The moment a Profile-enabled schema ingests data, it locks: you can't remove fields or disable Profile without resetting the entire sandbox."
- **Problem**: Once any schema has been used to ingest data, removing or renaming fields is blocked, whether or not Profile is on. Leaving Profile off therefore does not keep the schema "wet" while validation traffic flows into the dataset. Separately, Profile cannot be disabled once it is enabled and saved, without waiting for data, as the page's own dialog screenshot says.
- **Evidence**: https://experienceleague.adobe.com/en/docs/experience-platform/xdm/schema/composition: breaking changes are allowed only if the schema "has not yet been used to ingest data" and "hasn't been enabled for use in Real-Time Customer Profile"; "Removing previously defined fields" is unsupported with no Profile condition. https://experienceleague.adobe.com/en/docs/experience-platform/xdm/schema/profile-enablement-planning: once enabled for Profile, a schema cannot be disabled or deleted.
- **Confidence**: high
- **Suggested fix**: "Once Profile is enabled and saved, it cannot be turned off. And once any schema has received data, Profile or not, you can only add fields, never remove or rename them."

## 8. renderDecisions renders decisions; it does not fetch them

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/kb/glossary.html:24` (also `forward.html:15` and `:24`)
- **Quote**: "sendEvent option that returns Target personalization in the response"
- **Problem**: Decisions come back in the response whether or not `renderDecisions` is set. The option controls whether the SDK renders them automatically, and it defaults to false.
- **Evidence**: https://experienceleague.adobe.com/en/docs/experience-platform/web-sdk/commands/sendevent/renderdecisions: it "allows you to force the Web SDK to render any personalized content that is eligible for automatic rendering"; default `false`; without it, "Propositions are fetched but not rendered."
- **Confidence**: high
- **Suggested fix**: Glossary: "sendEvent option that renders returned Target personalization automatically". forward.html: "with `renderDecisions` rendering the decisions returned in the same response".

## 9. hierN is not a data object field

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/kb/catalog.html:22`
- **Quote**: "hierN / listN | data: hierN · list1 to list3"
- **Problem**: The list of data object fields the Edge maps into Analytics has no hierarchy field. A value sent as `data.__adobe.analytics.hier1` matches no documented mapping, so the hierarchy would silently stay empty. Hierarchies are documented only through XDM (`_experience.analytics.customDimensions.hierarchies.hier1`-`hier5`).
- **Evidence**: https://experienceleague.adobe.com/en/docs/analytics/implementation/aep-edge/data-var-mapping lists every field "the Edge Network automatically maps" (browserHeight to zip, including list1-list3) and has no hier entry; only "Recognized data object fields" are mapped. https://experienceleague.adobe.com/en/docs/analytics/implementation/aep-edge/xdm-var-mapping maps `_experience.analytics.customDimensions.hierarchies.hier1`-`hier5`.
- **Confidence**: medium (the hierarchy field is absent from the documented list; no statement explicitly rejects it)
- **Suggested fix**: "hierN / listN | data: `list1` to `list3`; hierN has no data object field, only XDM `_experience.analytics.customDimensions.hierarchies.hierN`"

## 10. OS does not live under browserDetails, and neither is filled automatically

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/kb/varmap.html:19` (also `edge.html:18`, "the user-agent fills browser and OS details")
- **Quote**: "browser, OS  →  environment.browserDetails.*   (auto)"
- **Problem**: Operating system fields are `environment.operatingSystem`, `operatingSystemVersion` and `operatingSystemVendor`, not under `browserDetails`. By default the datastream keeps only the user-agent string (`environment.browserDetails.userAgent`). Browser name and OS reach the dataset only if Device lookup is chosen, and that option then stops collecting the user agent. A reader filling the inventory's target-path column gets the wrong path and expects data the dataset will not hold.
- **Evidence**: https://experienceleague.adobe.com/en/docs/experience-platform/datastreams/configure, Device lookup: "Keep user agent and client hints headers" (selected by default) populates `xdm.environment.browserDetails.userAgent`; Device lookup populates browser `xdm.environment.browserDetails.vendor/name/version` and OS `xdm.environment.operatingSystemVendor`, `operatingSystem`, `operatingSystemVersion`; the two settings are "mutually exclusive".
- **Confidence**: medium
- **Suggested fix**: "browser  →  environment.browserDetails.*   OS  →  environment.operatingSystem*   (datastream Device lookup only; Analytics reads the user agent)". edge.html: "the user agent is passed on, and Device lookup, if chosen, fills browser and OS".

END OF FINDINGS
