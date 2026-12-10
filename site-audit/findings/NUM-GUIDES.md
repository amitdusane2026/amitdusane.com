# NUM-GUIDES findings

- **Batch**: NUM-GUIDES
- **Check**: pre-launch numbers re-check (numeric and dated claims only)
- **Scope**: content/aep-web-sdk/, content/web-sdk-migration/, content/aep-mobile-sdk/, content/mobile-sdk-migration/ (162 files, recursively)
- **Date checked**: 2026-12-10
- **Numeric claims checked**: 24 distinct claims (several repeated across pages)
- **Findings**: 0 (wrong 0, stale 0)

No numeric or dated claim in scope was contradicted by current Adobe documentation.

Excluded from checking as not Adobe facts: illustrative times and counts inside scenarios ("twenty minutes", "three weeks", "eleven days", "sixty events"), the authors' own guidance thresholds ("within a few percent", "a third or more", "wait a month", "after ten minutes"), example Order values (1, 100), and example event values (event2=14).

## Verified correct

- aep-web-sdk/kb/events-list.html:14,16 and aep-web-sdk/11-track-internal-search.html:37 -- Web SDK tag extension 2.35.0 stops later Update variable actions overwriting Analytics events -- https://experienceleague.adobe.com/en/docs/experience-platform/tags/extensions/client/web-sdk/web-sdk-ext-release-notes (2.35.0, 7 May 2026: "Fixed an issue where analytics events are overwritten in sequential Update Variable actions"; latest is 2.39.1)
- web-sdk-migration/11-validate-the-payload.html:22 and aep-mobile-sdk/13-validate-in-assurance.html:30 -- dataset preview shows up to 100 rows -- https://experienceleague.adobe.com/en/docs/experience-platform/catalog/datasets/user-guide ("preview up to 100 rows of sample data"). The page does not say whether the sample is random; not contradicted.
- web-sdk-migration/kb/ruleorder.html:16,22 -- default rule Order is 50 -- https://experienceleague.adobe.com/en/docs/experience-platform/tags/ui/rules ("Default order for all rule components is 50")
- web-sdk-migration/kb/catalog.html:14 -- 250 eVars -- Adobe Analytics eVar count, standard (https://experienceleague.adobe.com/en/docs/analytics/implementation/vars/page-vars/evar)
- aep-web-sdk/13-handle-consent.html:22 -- Set consent, Adobe standard version 1.0 with In/Out values -- https://experienceleague.adobe.com/en/docs/experience-platform/web-sdk/commands/setconsent
- aep-mobile-sdk/06-get-the-sdk-into-the-app.html:40, 06c-get-the-sdk-react-native.html:6,27,48, mobile-sdk-migration/08c-replace-the-old-sdk-react-native.html:42 -- React Native plugins need no native initialization from version 7 -- https://github.com/adobe/aepsdk-react-native/blob/main/packages/core/README.md (official Adobe repo, linked from developer.adobe.com/client-sdks: "Starting with 7.x, there is no longer a need to initialize the SDK on the native platforms")
- aep-mobile-sdk/06-get-the-sdk-into-the-app.html:41, 06d-get-the-sdk-flutter.html:6,27,47, mobile-sdk-migration/08d-replace-the-old-sdk-flutter.html:39 -- Flutter plugins need no native initialization from version 5 -- https://github.com/adobe/aepsdk_flutter/blob/main/plugins/flutter_aepcore/README.md (same statement for 5.x)
- aep-mobile-sdk/12-measure-webview-screens.html:48,49,89,93 -- adobe_mc URL variables expire after five minutes -- https://experienceleague.adobe.com/en/docs/experience-platform/web-sdk/identity/id-sharing and https://developer.adobe.com/client-sdks/home/base/mobile-core/identity/tutorials/id-sharing (TS must be no older than five minutes; do not cache results)
- aep-mobile-sdk/07-turn-on-lifecycle.html:43, aep-mobile-sdk/kb/lifecycle-metrics.html:25, mobile-sdk-migration/kb/lifecycle.html:6,16, mobile-sdk-migration/01-understand-what-is-changing.html:22 -- no session timeout on the Edge Network lifecycle path; Mobile Core session timeout used only for Analytics -- https://developer.adobe.com/client-sdks/home/base/mobile-core/lifecycle/configuration-keys (setting "only used in the Analytics use case") and https://developer.adobe.com/client-sdks/edge/lifecycle-for-edge-network/behavior-reference
- mobile-sdk-migration/kb/lifecycle.html:15 -- old-path session timeout usually five minutes -- https://developer.adobe.com/client-sdks/home/base/mobile-core/lifecycle/configuration-keys (default 300 seconds)
- aep-mobile-sdk/07-turn-on-lifecycle.html:44, aep-mobile-sdk/kb/lifecycle-metrics.html:25 -- Analytics visit ends after thirty minutes of inactivity -- https://experienceleague.adobe.com/en/docs/analytics/components/metrics/visits
- mobile-sdk-migration/02-find-out-which-sdk-the-app-has.html:18, kb/which-sdk.html:15, kb/glossary.html:15 -- v4 unsupported since 31 August 2021 -- https://developer.adobe.com/client-sdks/resources/upgrade-platform-sdks/
- mobile-sdk-migration/03-take-inventory.html:38, kb/which-sdk.html:15 -- Mobile Services retired 31 December 2022 -- https://experienceleague.adobe.com/docs/mobile-services/using/overview.html
- mobile-sdk-migration/kb/which-sdk.html:15 -- v4 released 2013 -- consistent with the v4 (Adobe Mobile Library 4.x) release history; not contradicted
- mobile-sdk-migration/kb/which-sdk.html:16 -- v5 (ACP) released 2018 -- consistent with the Experience Platform SDK launch; not contradicted
- mobile-sdk-migration/02-find-out-which-sdk-the-app-has.html:19, 08b-replace-the-old-sdk-android.html:17,22, 11-move-the-logged-in-id.html:20, kb/glossary.html:16, kb/which-sdk.html:16 -- v5 on Android is SDK version 1.x (sdk-core:1.+, MobileCore.start) -- https://developer.adobe.com/client-sdks/previous-versions/
- mobile-sdk-migration/kb/which-sdk.html:17 -- current Android SDK moved to version 2, then 3 -- https://developer.adobe.com/client-sdks/home/current-sdk-versions/ (Android BOM 3.x)
- aep-mobile-sdk/06a/06c/06d, mobile-sdk-migration/08a -- five packages (Core with Lifecycle, Edge, Edge Identity, Edge Consent, Assurance) -- https://developer.adobe.com/client-sdks/home/getting-started/get-the-sdk/
- aep-mobile-sdk/02-decide-what-to-track.html:17, kb/lifecycle-metrics.html:15 -- Lifecycle sends two events (Application Launch, Application Close) with the AEP Mobile Lifecycle Details field group -- https://developer.adobe.com/client-sdks/edge/lifecycle-for-edge-network
- mobile-sdk-migration/03-take-inventory.html:19 -- "last 90 days" -- a chosen reporting window, not an Adobe limit; no conflict
- aep-web-sdk/14-validate-against-the-plan.html:30, 15-go-live.html:31, kb/validation.html:17 -- Analytics data within about two hours, dataset within minutes -- consistent with Adobe Analytics data availability guidance (https://experienceleague.adobe.com/en/docs/analytics/technotes/latency); stated as an approximation, not contradicted
- aep-mobile-sdk/kb/install-attribution.html, kb/sdk-vs-mobile-services.html:14 -- "Two of them are retired" (v4 SDK, Mobile Services) -- consistent with the dates above

END OF FINDINGS
