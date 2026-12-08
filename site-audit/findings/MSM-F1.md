# MSM-F1 findings

- **Batch**: MSM-F1
- **Check**: F (Facts)
- **Scope**: the 21 files directly in `amitdusane-site-complete/content/mobile-sdk-migration/` (not `kb/`)
- **Files read**: `_index.html`, `01-understand-what-is-changing.html`, `02-find-out-which-sdk-the-app-has.html`, `03-take-inventory.html`, `04-create-the-schema-and-the-dataset.html`, `05-map-your-variables.html`, `06-create-the-datastream.html`, `07-update-the-mobile-tag-property.html`, `08-replace-the-old-sdk.html`, `08a-replace-the-old-sdk-ios.html`, `08b-replace-the-old-sdk-android.html`, `08c-replace-the-old-sdk-react-native.html`, `08d-replace-the-old-sdk-flutter.html`, `09-register-the-edge-extensions.html`, `10-replace-trackstate-and-trackaction.html`, `11-move-the-logged-in-id.html`, `12-carry-consent-across.html`, `13-validate-in-assurance.html`, `14-release-then-prove-parity.html`, `15-retire-the-old-path.html`, `references.html`
- **Number of findings**: 7 (wrong: 7)

Checked and found correct (not listed below): v4 end of support 31 Aug 2021; Mobile Services end of life 31 Dec 2022; v4/ACP/AEP library and pod names; SPM URLs; BOM 3.x artifacts; `MobileCore.initialize` on iOS and Android (two-argument Android overload exists); RN 7.x `initializeWithAppId` and Flutter 5.x `initializeWithAppId({required appId})`; `LogLevel` / `LoggingMode` values; `registerExtensions` + `configureWith(appId:)` / `configureWithAppID`; `Edge.sendEvent` and `ExperienceEvent` in all four languages; XDM to Analytics mapping (page name, webInteraction, productListAdds, SKU, eVar and event slots, unmapped fields as `a.x.` context data); page-view / link / dropped hit rules; lifecycle rule (Foreground, Background, Forward event to Edge Network); Edge lifecycle has no session timeout, omits launch number, days since first use, engaged users, and sends app ID / device / OS only on lifecycle events; privacy status not read by Edge extensions; ECID migration on first launch and new ECID after opt-out; Consent `y` / `n` / `p` and `Consent.update` in all four languages; reference URLs all resolve.

---

### 1

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/mobile-sdk-migration/11-move-the-logged-in-id.html`, line 44
- **Quote**: `identityMap.addItem(item: item, withNamespace: "CustomerID")`
- **Problem**: In Swift the `IdentityMap` method is `add(item:withNamespace:)`. `addItem:withNamespace:` is only its Objective-C selector. The iOS login sample as written does not compile.
- **Evidence**: Source `github.com/adobe/aepsdk-edgeidentity-ios/blob/main/Sources/IdentityMap.swift` declares `@objc(addItem:withNamespace:) public func add(item: IdentityItem, withNamespace: String)`. The IdentityMap section of https://developer.adobe.com/client-sdks/edge/identity-for-edge-network/api-reference/ uses `identityMap.add(item: ..., withNamespace: "Email")` (the updateIdentities example on the same page has the same error as this site).
- **Confidence**: high
- **Suggested fix**: `identityMap.add(item: item, withNamespace: "CustomerID")`

### 2

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/mobile-sdk-migration/11-move-the-logged-in-id.html`, lines 68 and 80
- **Quote**: `const item = new IdentityItem("cust-8842190");` and `IdentityItem item = new IdentityItem("cust-8842190");`
- **Problem**: The React Native and Flutter login samples leave out the authenticated state, so they send the customer ID as `ambiguous`. The iOS and Android samples on the same page send it as `authenticated`. The same login therefore sends a different identity state depending on the platform.
- **Evidence**: `github.com/adobe/aepsdk-react-native/blob/main/packages/edgeidentity/src/models/IdentityItem.ts` (`authenticatedState = AuthenticatedState.AMBIGUOUS`) and `github.com/adobe/aepsdk_flutter/blob/main/plugins/flutter_aepedgeidentity/lib/src/aepedgeidentity_identity_item.dart` (default `AuthenticatedState.AMBIGUOUS`). The RN README shows `new IdentityItem("identifier", AuthenticatedState.AUTHENTICATED, false)` as the explicit form.
- **Confidence**: high (that the defaults differ); medium (on how much harm this causes)
- **Suggested fix**: RN: `new IdentityItem("cust-8842190", AuthenticatedState.AUTHENTICATED, false)` (and import `AuthenticatedState`); Flutter: `IdentityItem("cust-8842190", AuthenticatedState.AUTHENTICATED, false)`.

### 3

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/mobile-sdk-migration/15-retire-the-old-path.html`, line 32
- **Quote**: "Disable the processing rules that read the old context data keys. Disable rather than delete, so they can be read later."
- **Problem**: Analytics processing rules have no way to switch off one rule. The interface creates, edits and deletes rules. A reader will look for a disable control that does not exist. Deleted rules can still be read, and restored, through View History.
- **Evidence**: https://experienceleague.adobe.com/docs/analytics/admin/admin-tools/processing-rules/processing-rules-configuration/t-processing-rules.html says the interface lets you "create, edit, or delete processing rules" and names no disable option. https://experienceleague.adobe.com/docs/analytics/admin/admin-tools/processing-rules/processing-rules-configuration/t-processing-rules-restore.html says View History keeps every saved version and "Copy to current ruleset" restores one. The 2011 community idea "Ability to disable certain Processing Rules" is still only a request.
- **Confidence**: medium
- **Suggested fix**: "Delete the processing rules that read the old context data keys. View History keeps the old rule set, so they can be read or restored later."

### 4

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/mobile-sdk-migration/07-update-the-mobile-tag-property.html`, line 27; also `15-retire-the-old-path.html`, line 25
- **Quote**: (07) "The Adobe Analytics extension, and the Identity extension, exactly as they are." (15) "remove the Adobe Analytics extension, and the old Identity extension if nothing else uses it, from the tag property."
- **Problem**: A mobile tag property has no separate extension for the old Identity (Experience Cloud ID Service). Its settings sit on the Mobile Core card. The only catalog extension named "Identity" is Identity for Edge Network, which step 7 has just installed. A reader following step 15 could remove the Edge Identity extension that the new version uses.
- **Evidence**: https://developer.adobe.com/client-sdks/edge/identity-for-edge-network/ says to install "the Identity extension" from the catalog for Identity for Edge Network. https://developer.adobe.com/client-sdks/home/getting-started/create-a-mobile-property says new properties come with Mobile Core and Profile, and lists the Experience Cloud Org ID and Experience Cloud ID Server on the Mobile Core card. No separate card for the Experience Cloud ID Service is described.
- **Confidence**: medium
- **Suggested fix**: (07) "The Adobe Analytics extension and the Mobile Core settings, exactly as they are." (15) "remove the Adobe Analytics extension from the tag property."

### 5

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/mobile-sdk-migration/_index.html`, lines 57 and 60
- **Quote**: `where: "Adobe's servers"` … `- t: "Moves the ECID into the identity map"`
- **Problem**: The Edge Network servers do not put the ECID into the identity map. The Identity for Edge Network extension inside the app does that on the first launch and adds it to every event. The diagram places this work on Adobe's servers.
- **Evidence**: https://developer.adobe.com/client-sdks/solution/adobe-analytics/migrate-to-edge-network says that with the Identity for Edge Network extension, the SDK "automatically migrates an existing ECID" into the XDM IdentityMap. https://developer.adobe.com/client-sdks/edge/identity-for-edge-network/faq/ says the ECID "is migrated to the Identity for Edge Network extension on first launch of the application."
- **Confidence**: medium
- **Suggested fix**: Drop that task from the Edge Network column, or change it to "Reads the ECID from the identity map".

### 6

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/mobile-sdk-migration/06-create-the-datastream.html`, line 18
- **Quote**: "choose the schema from step 4 as the event schema."
- **Problem**: The datastream field is now labelled **Mapping Schema**, not Event Schema. A reader looking for an "event schema" field will not find it.
- **Evidence**: https://experienceleague.adobe.com/en/docs/experience-platform/datastreams/configure says that when creating a datastream you "must also select a **Mapping Schema**". The page does not use "Event Schema".
- **Confidence**: medium
- **Suggested fix**: "choose the schema from step 4 as the Mapping Schema."

### 7

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/mobile-sdk-migration/01-understand-what-is-changing.html`, line 27
- **Quote**: "so returning users are not counted as new. The one exception: if the user had opted out in the old version"
- **Problem**: Opt-out is not the only exception. Analytics on the Edge path counts visitors by ECID. A user whose old visitor ID was a legacy Analytics ID (AID) or a custom visitor ID can appear as a new visitor. Step 3 of this guide already warns about `setUserIdentifier`, so "the one exception" also disagrees with the guide itself.
- **Evidence**: https://developer.adobe.com/client-sdks/solution/adobe-analytics/migrate-to-edge-network and https://developer.adobe.com/client-sdks/edge/identity-for-edge-network/faq/ describe migrating the ECID only. Neither mentions AID or custom visitor IDs. A community thread ("AID to MID after app update", experienceleaguecommunities.adobe.com) reports visitor counts changing when an app moved from AID to ECID. No official page confirms how AID is handled on the Edge path.
- **Confidence**: low
- **Suggested fix**: "so returning users are normally not counted as new. Exceptions: users who had opted out, and apps that counted visitors by a custom or legacy Analytics ID (step 3)."

END OF FINDINGS
