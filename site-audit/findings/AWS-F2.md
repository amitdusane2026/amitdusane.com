# AWS-F2 findings

- **Batch**: AWS-F2
- **Check**: F (Facts)
- **Scope**: the 21 files in `amitdusane-site-complete/content/aep-web-sdk/kb/`
- **Files read**: `_index.html`, `consent.html`, `cookies.html`, `data-elements.html`, `datalayer.html`, `datastream.html`, `edge.html`, `events-list.html`, `fieldgroup.html`, `glossary.html`, `go-live.html`, `identity.html`, `library.html`, `measurement-plan.html`, `names.html`, `profile.html`, `schema.html`, `validation.html`, `websdk.html`, `where-values-come-from.html`, `xdm-vs-data.html`
- **Number of findings**: 4 (wrong: 4)

Checked and found correct (not listed below): what default consent In, Out and Pending do; consent kept in the `kndctr_<orgId>_consent` cookie and applied on later pages; calling Set consent on every page load is allowed and sends no request when nothing has changed; cookie names start with `kndctr_` and the org ID; `%Data Element Name%` syntax, and a data element with no storage duration is read again on every use; datastream Geo Lookup (City) based on IP; Experience Platform service names the dataset and Analytics service names the report suite; `data.__adobe.analytics.events` as one comma-separated string, with `event2=14` syntax; the data object is mapped only to Analytics and is not stored in the dataset; `web.webPageDetails.name` and `URL` map to Page and Page URL; unmapped XDM fields reach Analytics as `a.x.` context data that needs a processing rule; the "AEP Web SDK ExperienceEvent" field group exists and is Adobe's recommended web field group; rule order default 50, lowest first, and rules with the same number run in no particular order; Profile-enabled schemas cannot be disabled and fields cannot then be removed; only additive schema changes once data is ingested; Analytics data typically complete within about 2 hours; XDM ExperienceEvent class for web events.

---

### 1

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/kb/events-list.html`, lines 6, 14, 16 and 17
- **Quote**: "If one rule sets `event1` and a later rule sets `event5`, the event sent carries only event5. No error appears."
- **Problem**: Since Web SDK tag extension 2.35.0 (7 May 2026), a later Update variable action no longer replaces the events list. The extension joins the earlier list and the new one, so this example sends `event1,event5`. Every reader installing the extension today gets 2.35.0 or later (the latest is 2.39.1), so the whole page explains a behaviour they will not see. The same claim appears in the description (line 6), the hook (line 14) and line 17 ("Only the events list is shared"). After the fix it is the other way round: the events list is merged and single-string fields such as `products` are still replaced. Step 11 (`11-track-internal-search.html`, line 37, outside this batch) has the same claim.
- **Evidence**: https://experienceleague.adobe.com/en/docs/experience-platform/tags/extensions/client/web-sdk/web-sdk-ext-release-notes, Version 2.35.0, May 7, 2026: "Fixed an issue where analytics events are overwritten in sequential Update Variable actions." The source, `github.com/adobe/reactor-extension-alloy/blob/main/src/lib/actions/updateVariable/createUpdateVariable.js` (commit 78cbdb7f, 2 Apr 2026), saves `previousEvents` before the deep assign. When both lists exist and differ, it sets `__adobe.analytics.events` to `${previousEvents},${newEvents}`.
- **Confidence**: high
- **Suggested fix**: Hook: "Two rules can each add Analytics events to the same variable. Since extension 2.35.0 the second list is added to the first." Line 16: "If one rule sets event1 and a later rule sets event5, the event sent carries `event1,event5`. Extension versions before 2.35.0 kept only event5." Change the advice on line 18 to match, or set events in one rule only, which works on every version.

### 2

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/kb/data-elements.html`, line 17
- **Quote**: "The Web SDK extension adds two special types. A Variable data element ... An Identity map data element"
- **Problem**: The extension adds four data element types: Identity map, XDM object, Variable, and Media: Quality of Experience. A reader who opens the type list sees XDM object as well and cannot tell which one this guide means. The harm is small, but the count is wrong.
- **Evidence**: https://experienceleague.adobe.com/en/docs/experience-platform/tags/extensions/client/web-sdk/data-element-types lists Identity map, XDM object, Variable and Media: Quality of Experience.
- **Confidence**: high
- **Suggested fix**: "The Web SDK extension adds its own data element types. This guide uses two."

### 3

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/kb/identity.html`, line 15
- **Quote**: "The ECID is created by the Web SDK on a visitor's first visit and stored in a cookie."
- **Problem**: The Edge Network creates the ECID, not the library in the browser. The Web SDK only stores it in the first-party cookie. So no ECID exists until the first request to the Edge Network succeeds, which matters when consent or a blocker stops that request.
- **Evidence**: https://experienceleague.adobe.com/en/docs/experience-platform/collection/identity/overview: "When a visitor reaches your site, the Edge Network generates an ECID and persists it in a first-party cookie."
- **Confidence**: high (that the wording is wrong); low (on how much harm it causes)
- **Suggested fix**: "The ECID is created by the Edge Network on a visitor's first visit, and the Web SDK stores it in a cookie."

### 4

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/kb/cookies.html`, line 17
- **Quote**: "This is why unique visitor numbers are always estimates. They count browsers ... Logged-in visitors are the exception"
- **Problem**: In this guide's setup, Analytics Unique Visitors still counts ECIDs for logged-in visitors. The customer ID goes to the dataset only, and `identity.html` line 18 itself says "Analytics, in this guide, keeps counting browsers." A logged-in person on two devices is still two unique visitors in the report suite. Only dataset or Customer Journey Analytics data keyed on the customer ID can count that person once.
- **Evidence**: https://experienceleague.adobe.com/en/docs/analytics/components/metrics/unique-visitors: the metric "shows the number of visitor IDs". https://experienceleague.adobe.com/en/docs/analytics/implement/aep-edge/xdm-var-mapping: the Analytics visitor ID comes from `xdm.identityMap.ECID[0].id`.
- **Confidence**: medium
- **Suggested fix**: "Logged-in visitors can be counted as people, but only in the dataset, where the customer ID from step 12 is the same on every device. Analytics still counts their browsers."

END OF FINDINGS
