# MSM-F2: Facts, Mobile SDK Migration knowledge base

- **Batch**: MSM-F2
- **Check**: F (Facts)
- **Scope**: `amitdusane-site-complete/content/mobile-sdk-migration/kb/` (20 files)
- **Files read**: `_index.html`, `analytics-fieldgroup.html`, `consent.html`, `contextdata.html`, `datastream.html`, `edge-path.html`, `events-list.html`, `glossary.html`, `identity.html`, `lifecycle.html`, `long-tail.html`, `parity.html`, `processing-rules.html`, `release-path.html`, `retire.html`, `schema.html`, `tag-property.html`, `validation.html`, `varmap.html`, `which-sdk.html`
- **Findings**: 3 (wrong: 3)

Checked and found consistent with Adobe documentation (not listed below): lifecycle on the Edge path (launch and close on every foreground and background, no session timeout, the metrics not sent, lifecycle dimensions only on lifecycle events, the forwarding rule), the 300-second default timeout on the old path, Edge extensions not reading privacy status, the ECID migration and its opted-out exception, commerce and custom-event XDM-to-Analytics mappings, `a.x.` context data for unmapped XDM fields, `web.webPageDetails.name` to Page, schema evolution (no removal or rename after ingestion), the field-not-in-schema rejection, `Consent.update`, v4 end of support (31 August 2021) and Mobile Services end of life (31 December 2022), and keeping the Analytics extension in the tag property for installed versions. Step numbers cited in the KB (3, 4, 7, 10, 13, 15) match the guide's step files.

---

## 1. Processing rules cannot be disabled

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/mobile-sdk-migration/kb/retire.html:17` (also `processing-rules.html:18`, "then disable them")
- **Quote**: "Then disable the processing rules that read the old context data. Disable rather than delete, so anyone can still see how old data was built."
- **Problem**: Adobe Analytics processing rules have no disable or enable switch. A rule can only be created, edited or deleted, so a reader will look for an option that does not exist at the final step of the migration. The record the page wants to keep already exists: every save of the rule set creates a snapshot in View history.
- **Evidence**: https://experienceleague.adobe.com/en/docs/analytics/admin/admin-tools/manage-report-suites/edit-report-suite/report-suite-general/processing-rules/pr-interface says the interface "allows you to create, edit, or delete processing rules" and describes no disable option. https://experienceleague.adobe.com/docs/analytics/admin/admin-tools/processing-rules/processing-rules-configuration/t-processing-rules-restore.html says each save creates a snapshot that can be viewed and restored. The community idea "Ability to disable certain Processing Rules" (experienceleaguecommunities.adobe.com/adobe-analytics-3/ability-to-disable-certain-processing-rules-6202) asks for exactly this feature and has no delivered status.
- **Confidence**: medium (no documentation of a disable option was found anywhere; the interface page lists create, edit and delete only)
- **Suggested fix**: retire.html: "Then delete the processing rules that read the old context data. View history keeps a snapshot of every earlier rule set, so anyone can still see how old data was built." processing-rules.html: "then delete them."

## 2. The session timeout is not an Analytics extension setting

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/mobile-sdk-migration/kb/tag-property.html:15`
- **Quote**: "The old versions read the Analytics extension&rsquo;s settings from it: the report suite, the tracking server, the timeout."
- **Problem**: The Analytics extension has no timeout setting. The lifecycle session timeout is set in the Mobile Core extension, so it is not removed when the Analytics extension is removed, which is the action this page and `retire.html` lead to.
- **Evidence**: https://developer.adobe.com/client-sdks/solution/adobe-analytics/ lists the extension's settings as Analytics company, Report suites, Tracking server, Offline enabled, Audience Manager forwarding, Backdate previous session info, Batch limit and Launch hit delay. https://developer.adobe.com/client-sdks/edge/lifecycle-for-edge-network/migration-reference/ refers to "The session timeout configuration set in the Mobile Core card in Tags".
- **Confidence**: high
- **Suggested fix**: "The old versions read the Analytics extension&rsquo;s settings from it: the report suite and the tracking server."

## 3. Edge Bridge data does not reach the dataset as context data

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/mobile-sdk-migration/kb/edge-path.html:17` (also the front matter `description`, line 6: "it leaves the dataset with data shaped for Analytics")
- **Quote**: "The cost of Edge Bridge is what reaches the dataset: context data, a flat bag of keys."
- **Problem**: Edge Bridge puts trackAction and trackState data in the event's `data` object, not in XDM. A dataset stores XDM only (as `contextdata.html` itself says), so without a Data Prep mapping none of that data reaches the dataset at all. A reader expecting context data in the dataset will find the values absent, not merely badly shaped.
- **Evidence**: https://developer.adobe.com/client-sdks/solution/adobe-analytics/migrate-to-edge-network says Edge Bridge sends data "in context data format" and to "Map your context data to XDM in Data Prep for Data Collection if required for other services". The Edge Bridge 5.x release notes place the parameters in the `data` node of the Experience Event. https://experienceleague.adobe.com/en/docs/experience-platform/web-sdk/commands/sendevent/data says: "If a given property is not mapped to an XDM field or used by a configured service, that data is permanently lost."
- **Confidence**: medium
- **Suggested fix**: "The cost of Edge Bridge is the dataset. It sends context data, which the dataset cannot store until someone maps it to XDM with Data Prep." Description: "it leaves the dataset empty until someone maps the data to XDM."

END OF FINDINGS
