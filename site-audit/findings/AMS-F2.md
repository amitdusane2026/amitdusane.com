# AMS-F2 findings

- **Batch**: AMS-F2
- **Check**: F (Facts)
- **Scope**: the 21 files in `amitdusane-site-complete/content/aep-mobile-sdk/kb/`
- **Files read**: `_index.html`, `app-versions.html`, `assurance.html`, `consent-mobile.html`, `customer-id.html`, `datastream-services.html`, `edge-vs-direct.html`, `extensions.html`, `identity-on-mobile.html`, `install-attribution.html`, `lifecycle-metrics.html`, `mobile-schema.html`, `nothing-arrives.html`, `offline-queue.html`, `schema-rejection.html`, `sdk-vs-mobile-services.html`, `timing.html`, `what-tags-can-change.html`, `where-xdm-comes-from.html`, `wrong-dataset.html`, `xdm-vs-contextdata.html`
- **Number of findings**: 7 (wrong: 7)

Checked and found correct (not listed below): the Edge Network extension needs Identity for Edge Network to work; consent `y` sends, `n` drops, `pending` queues, and an unset default means `y`; the consent default is set in the tag property; Attach Data keeps the event's value on a conflict, Modify Data overrides it and removes a key set to null; a tag rule is needed to forward Lifecycle events to the Edge Network; Application Launch and Application Close fire on every foreground and background; the Edge Network path has no session timeout and the Mobile Core session timeout setting is not used there; session length is foreground time; what `isInstall` and `isUpgrade` mean; `MobileCore.initialize` switches lifecycle tracking on; the field group names AEP Mobile Lifecycle Details and Adobe Analytics ExperienceEvent Full Extension; the Edge Network rejects XDM that does not match the schema (EXEG-0102-400, EXEG-0103-400, EXEG-0104-422) and names the field path; the ECID survives upgrades and is removed at uninstall; identity namespace codes are case-sensitive; Edge Bridge forwards `trackAction` and `trackState` as context data, needs no schema for Analytics, and needs Data Prep only for other services; the Assurance Event Transactions view has three columns (Client-side, Edge Network, Upstream); getting the ECID, the identities and the consents all use callbacks; a field that has taken data cannot be removed or retyped (`xdm-vs-contextdata.html`). One simplification was left alone: a visit ending after 30 minutes is the report suite default, although a virtual report suite can start a new visit on each app launch.

---

### 1

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/kb/app-versions.html`, line 18
- **Quote**: "App version arrives on every event from Lifecycle without anybody asking, so the breakdown is available from the first day."
- **Problem**: On the Edge Network path, Lifecycle puts the app version only on its own Application Launch event. Tracked screens and actions carry no app version unless the app or an Attach Data rule adds it. A reader who expects a version breakdown of every event will not get one.
- **Evidence**: https://developer.adobe.com/client-sdks/edge/lifecycle-for-edge-network/migration-reference says "Lifecycle dimensions are not sent on non-Lifecycle experience events as they are when using the mobile Analytics extension", naming the application identifier among them. It adds that developers "may add these dimensions ... manually when calling Edge.sendEvent() or by configuring an attach data rule". https://developer.adobe.com/client-sdks/edge/lifecycle-for-edge-network/metrics lists `application.version` under the Foreground (launch) data only.
- **Confidence**: high
- **Suggested fix**: "App version arrives on every Lifecycle launch event. To break down other events by version, add it to them with an Attach Data rule."

### 2

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/kb/lifecycle-metrics.html`, line 22
- **Quote**: "Operating system, device and app version, on the Launch and Close events only."
- **Problem**: The Close event carries no device, operating system or app version. It carries only `isClose`, `closeType` and `sessionLength`. Device detail arrives on the Launch event alone.
- **Evidence**: https://developer.adobe.com/client-sdks/edge/lifecycle-for-edge-network/metrics. "Lifecycle Application Foreground data" lists the application (id, name, version), device and environment (operating system, carrier) fields. "Lifecycle Application Background data" lists only `xdm:isClose`, `xdm:closeType` and `xdm:sessionLength`.
- **Confidence**: high
- **Suggested fix**: "Operating system, device and app version, on the Launch event only."

### 3

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/kb/extensions.html`, line 22 (and line 24)
- **Quote**: "Mobile Core is always present and is not something you install. Lifecycle comes along with the modern startup call."
- **Problem**: Lifecycle is a separate library that the app must include (`AEPLifecycle` on iOS, `com.adobe.marketing.mobile:lifecycle` on Android). `MobileCore.initialize` switches tracking on only if that library is present. Line 24 then tells the reader to "ask for four ... and resist adding a fifth". A developer who follows the page exactly ships without Lifecycle, and launches, installs and session length are silently missing.
- **Evidence**: https://developer.adobe.com/client-sdks/home/base/mobile-core/lifecycle/ says "Lifecycle tracking is enabled by default when the `MobileCore.initialize` API is used and Lifecycle extension is included as an app dependency", and lists the separate Gradle artifact and pod. https://developer.adobe.com/client-sdks/home/getting-started/get-the-sdk/ lists `lifecycle` / `AEPLifecycle` as dependencies of their own. The tag catalog has no Lifecycle card, which may be what the sentence meant, but the page talks about app size and what to ask a developer for.
- **Confidence**: medium
- **Suggested fix**: "Lifecycle has no card in the tag property, but the app still needs its library; the modern startup call then switches it on."

### 4

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/kb/mobile-schema.html`, line 6 (front matter `description`)
- **Quote**: "Two of the three field groups in a mobile schema are handed to you already built, and the only one you design is the only one you can get wrong."
- **Problem**: The description contradicts the body. Lines 15 to 22 list three standard field groups that "arrive complete" plus one of your own, which makes four, with three already built. The description is the search snippet, so it is the first thing a reader sees. It looks left over from before the Analytics Full Extension group was added.
- **Evidence**: The page's own table (lines 17 to 20) and line 22 ("What is left is one group of your own"). Step 3 of the guide (`03-create-the-xdm-schema.html`, lines 25 and 28, and the figure caption "Three field groups are given to you. You design only the fourth.") agrees with the body, not with the description.
- **Confidence**: high
- **Suggested fix**: "Three of the four field groups in a mobile schema are handed to you already built, and the only one you design is the only one you can get wrong."

### 5

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/kb/schema-rejection.html`, lines 19, 20 and 25
- **Quote**: "Never rename or retype a field in a live schema on the assumption that apps will catch up."
- **Problem**: Experience Platform does not allow a field to be renamed or retyped once a dataset exists for the schema. In a live schema, the first two "causes" in the table cannot happen, and the Architect's Decision warns against something the product blocks. A reader who is diagnosing a rejection will look for a rename that cannot have taken place. The page also contradicts `xdm-vs-contextdata.html` line 18 ("A field that has taken data cannot later be removed or retyped").
- **Evidence**: https://experienceleague.adobe.com/en/docs/experience-platform/xdm/schema/composition (Schema evolution principles) says that "Once a dataset is created for the schema, the rules of schema evolution become strictly enforced by the system ... The fields will become non-editable". It lists "Renaming or redefining existing fields" as an unsupported breaking change.
- **Confidence**: medium (high that Platform blocks it; the table rows could still apply to a schema that never had a dataset)
- **Suggested fix**: Architect's Decision: "Treat a field as permanent once its schema has a dataset. Platform will not let you rename or retype it, so add a new field rather than planning a change." Table rows: describe the app sending a path or type the schema never had, rather than the schema changing.

### 6

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/kb/edge-vs-direct.html`, line 16 (also the hook on line 14)
- **Quote**: "It also ends there. The data is Analytics data, shaped by processing rules, and nothing downstream can read it as anything else."
- **Problem**: Data on the direct path can reach Experience Platform, and through it Customer Journey Analytics. The Analytics source connector copies report suite data into a Platform dataset as XDM. A reader with an existing direct-path app would wrongly conclude that its data can never leave Analytics.
- **Evidence**: https://experienceleague.adobe.com/en/docs/experience-platform/sources/connectors/adobe-applications/analytics says that "The connector streams report suite data into a Platform dataset in real time, converting it to XDM format", and that "You continue to use your existing Adobe Analytics implementation ... to collect data into your report suites."
- **Confidence**: medium
- **Suggested fix**: "It also ends there. Its data reaches Platform only as a copy of the report suite, made by the Analytics source connector, and shaped for Analytics rather than designed in XDM."

### 7

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/kb/timing.html`, line 16 (and the `description` on line 6)
- **Quote**: "Code that asks it a question in that window gets an empty answer rather than an error."
- **Problem**: The SDK's getters do not return an empty value during startup. Their callback runs once the value is available. If it is not available in time, the error variant of the callback receives a timeout error (iOS passes the error to the completion handler). The real fault, which the page describes correctly later in the same paragraph, is app code that reads a variable before its callback has run.
- **Evidence**: https://developer.adobe.com/client-sdks/edge/identity-for-edge-network/api-reference/ (getExperienceCloudId) says that the "callback is invoked after the ECID is available", and that with `AdobeCallbackWithError` "the timeout value is 500ms. If the operation times out ... the `fail` method is called with the appropriate AdobeError". https://developer.adobe.com/client-sdks/home/base/mobile-core/api-reference/ (getSdkIdentities) says that the completion handler is invoked "with ... error if an unexpected error occurs or the request times out".
- **Confidence**: medium
- **Suggested fix**: "Code that asks it a question in that window gets its answer later, through a callback, and code that does not wait for the callback reads nothing."

END OF FINDINGS
