# AMS-F1 findings

- **Batch**: AMS-F1
- **Check**: F (Facts)
- **Scope**: the 21 files directly in `amitdusane-site-complete/content/aep-mobile-sdk/` (not `kb/`)
- **Files read**: `_index.html`, `01-understand-what-mobile-changes.html`, `02-decide-what-to-track.html`, `03-create-the-xdm-schema.html`, `04-create-the-datastream.html`, `05-create-the-mobile-tag-property.html`, `06-get-the-sdk-into-the-app.html`, `06a-get-the-sdk-ios.html`, `06b-get-the-sdk-android.html`, `06c-get-the-sdk-react-native.html`, `06d-get-the-sdk-flutter.html`, `07-turn-on-lifecycle.html`, `08-track-screens-and-actions.html`, `09-set-up-identity.html`, `10-handle-consent.html`, `11-read-values-from-the-sdk.html`, `12-measure-webview-screens.html`, `13-validate-in-assurance.html`, `14-debug-when-nothing-arrives.html`, `15-release-and-manage-versions.html`, `references.html`
- **Number of findings**: 7 (wrong: 7)

Checked and found correct (not listed below): Swift `MobileCore.initialize(appId:)`, `setLogLevel(.debug)`, `lifecycleStart(additionalContextData:)` / `lifecyclePause()`; Android `MobileCore.initialize(this, appId)`, `LoggingMode.DEBUG`, `sdk-bom:3.+` and the six artifact names; RN 7.x `initializeWithAppId` returning a promise and the README note that native startup is no longer needed from 7.x; RN `LogLevel.DEBUG`; Flutter 5.0.0 adding `initializeWithAppId({required appId})`, `LogLevel.debug`, and Lifecycle bundled in `flutter_aepcore` (and RN core); SPM URLs and the AEPLifecycle product in the core package; `Edge.sendEvent` / `ExperienceEvent` in all four languages (RN object constructor, Flutter `ExperienceEvent({"xdmData": ...})`); Edge Identity `getExperienceCloudId`, `getIdentities`, `getUrlVariables`, `updateIdentities` and the Flutter getters `experienceCloudId`, `identities`, `urlVariables`; Consent `update` / `getConsents` in all four languages and Flutter `Consent.consents`; Android `IdentityItem` / `addItem`; the Lifecycle for Edge rule (Mobile Core Foreground and Background, Forward event to Edge Network); the Mobile Core session timeout not being used for Edge lifecycle; AEP Mobile Lifecycle Details, Consumer Experience Event and Adobe Analytics ExperienceEvent Full Extension field group names; schema evolution (only additive changes once used); Attach Data (event wins) and Modify Data (rule wins, null removes); page view / link / dropped rules for Analytics; `web.webPageDetails.name` to Page, `_experience.analytics` eVar and event paths, unmapped fields as `a.x.` context data; datastream Geo Lookup filling `placeContext.geo.*`; default consent y / n / pending behaviour; `adobe_mc` contents (MCMID, MCORGID, TS), the five-minute expiry and the Web SDK reading it with no web-side code; the Event Transactions path and "post-processed data" label; dataset preview up to 100 random rows; Mobile Core and Profile pre-installed; every reference URL resolves to the page its label describes.

---

### 1

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/09-set-up-identity.html`, line 51
- **Quote**: `identityMap.addItem(item: item, withNamespace: "CustomerID")`
- **Problem**: In Swift the `IdentityMap` method is `add(item:withNamespace:)`. `addItem:withNamespace:` is only the Objective-C selector, so the iOS sample does not compile.
- **Evidence**: `github.com/adobe/aepsdk-edgeidentity-ios/blob/main/Sources/IdentityMap.swift` declares `@objc(addItem:withNamespace:) public func add(item: IdentityItem, withNamespace: String)`. API reference: https://developer.adobe.com/client-sdks/edge/identity-for-edge-network/api-reference/
- **Confidence**: high
- **Suggested fix**: `identityMap.add(item: item, withNamespace: "CustomerID")`

### 2

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/09-set-up-identity.html`, lines 66 and 74
- **Quote**: `const item = new IdentityItem("cust-8842190");` and `IdentityItem item = new IdentityItem("cust-8842190");`
- **Problem**: The React Native and Flutter samples leave out the authenticated state, so the customer ID goes out as `ambiguous`. The iOS and Android samples on the same page send `authenticated`, and the page itself says the auth state must be an accurate claim. The same login sends a different state depending on the platform.
- **Evidence**: `github.com/adobe/aepsdk-react-native/blob/main/packages/edgeidentity/src/models/IdentityItem.ts` (`authenticatedState = AuthenticatedState.AMBIGUOUS`); `github.com/adobe/aepsdk_flutter/blob/main/plugins/flutter_aepedgeidentity/lib/src/aepedgeidentity_identity_item.dart` (optional parameter defaults to `AuthenticatedState.AMBIGUOUS`). Both packages export `AuthenticatedState`.
- **Confidence**: high
- **Suggested fix**: RN: `new IdentityItem("cust-8842190", AuthenticatedState.AUTHENTICATED, false)`, adding `AuthenticatedState` to the import. Flutter: `IdentityItem("cust-8842190", AuthenticatedState.AUTHENTICATED, false)`.

### 3

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/08-track-screens-and-actions.html`, line 110
- **Quote**: "The eventType says what happened: a screen was shown, which is application.scene."
- **Problem**: `application.scene` is not a standard `eventType` value. Nor is `application.interaction`, used for every action on the page. The standard list has `application.launch` and `application.close` only. Custom strings are allowed, but the sentence presents `application.scene` as the defined value for a screen view, so a reader will assume it is Adobe's convention.
- **Evidence**: https://experienceleague.adobe.com/en/docs/experience-platform/xdm/classes/experienceevent says `eventType` "is an extensible enum, meaning that you can also use your own event type strings". Its table of accepted values has no `application.scene` or `application.interaction`.
- **Confidence**: medium
- **Suggested fix**: "a screen was shown. That has no standard value, so use your own, here `application.scene`."

### 4

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/05-create-the-mobile-tag-property.html`, line 21; also `10-handle-consent.html`, line 17
- **Quote**: "Install four extensions: Adobe Experience Platform Edge Network, Identity for Edge Network, Consent for Edge Network, and AEP Assurance."
- **Problem**: In the Tags extension catalog these two extensions are called **Identity** and **Consent**. A reader who searches the catalog, or looks under Extensions, for "Identity for Edge Network" or "Consent for Edge Network" will not find those labels. The step 10 path ending "Extensions › Consent for Edge Network" has the same problem.
- **Evidence**: https://developer.adobe.com/client-sdks/edge/identity-for-edge-network/ ("locate or search for the **Identity** extension, and select **Install**"); https://developer.adobe.com/client-sdks/edge/consent-for-edge-network/ ("locate or search for the **Consent** extension"); the configure-tags tutorial (reference 10) says "Select the Identity extension" and "find and install the Consent extension".
- **Confidence**: medium
- **Suggested fix**: "Adobe Experience Platform Edge Network, Identity (Identity for Edge Network), Consent (Consent for Edge Network), and AEP Assurance." Step 10 path: "Extensions › Consent".

### 5

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/13-validate-in-assurance.html`, line 18
- **Quote**: "Create a session and choose the app. Assurance gives you a QR code and a link."
- **Problem**: Creating a session has no step that picks an app. For Deep link connect you choose that option, type a session name and a **Base URL**, which is the app's deep link (for example `myapp://default`). Without that value from the developer, the session link and QR code do not open the app.
- **Evidence**: https://experienceleague.adobe.com/en/docs/experience-platform/assurance/tutorials/using-assurance: "Select Deep link connect ... enter a name to identify the session, then provide a Base URL (deep linking URL for your app)."
- **Confidence**: medium
- **Suggested fix**: "Create a session with Deep link connect, name it, and enter the app's Base URL, its deep link, which the developer supplies."

### 6

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/14-debug-when-nothing-arrives.html`, line 49 (and the figure label at line 30)
- **Quote**: "Connects, but no events at all. Read getConsents first. A pending or refused consent produces exactly this"
- **Problem**: Consent does not stop events being created in the app. Under pending or no consent the Edge extension queues or drops the hits after `Edge.sendEvent` has already created the request event. Assurance then still shows client-side events, such as AEP Request Event and Lifecycle, with nothing at the Edge, which is the rung 3 symptom. A reader who sees no events at all and checks consent is looking in the wrong place.
- **Evidence**: https://developer.adobe.com/client-sdks/resources/privacy-and-gdpr/ (Edge Network: n = "Hits are not sent", pending = "Hits are queued"); https://experienceleague.adobe.com/en/docs/experience-platform/assurance/view/event-transactions (Client-side column "includes the events that were created using an API call, such as `Edge.sendEvent`").
- **Confidence**: medium
- **Suggested fix**: Move consent to rung 3: "Events on the client, nothing at the Edge. Read getConsents first: pending queues and no drops. Then check the datastream selected in the tag property." Rung 2 should not name consent.

### 7

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/14-debug-when-nothing-arrives.html`, lines 14 and 51
- **Quote**: "being rejected at the Edge, because a field had been renamed in the schema three weeks earlier." / "Almost always a renamed or retyped field"
- **Problem**: Experience Platform does not allow a field to be renamed or retyped once a dataset exists for the schema. The UI makes the field non-editable. So a schema-side rename cannot be the usual cause. Step 3 of the same guide says this itself. The mismatch comes from the app sending a path or type the schema does not have.
- **Evidence**: https://experienceleague.adobe.com/en/docs/experience-platform/xdm/schema/composition (Schema evolution): "Once a dataset is created for the schema, the rules of schema evolution become strictly enforced ... The fields will become non-editable". "Renaming or redefining existing fields" is listed as an unsupported breaking change.
- **Confidence**: medium
- **Suggested fix**: Line 14: "because a field the app sends had been renamed in the app three weeks earlier." Line 51: "Almost always a path or type the app sends that the schema does not have."

END OF FINDINGS
