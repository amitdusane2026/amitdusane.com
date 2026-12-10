# NUM-BASICS: pre-launch numbers re-check

- **Batch**: NUM-BASICS
- **Check**: numbers re-check (narrow facts check)
- **Scope**: `content/mobile-app-basics/`, `content/website-basics/`, `content/mock-tests/`, top-level files in `content/` (`_index.html`, `about.html`, `credits.html`). The pass marks rendered on the mock-test start pages come from `facts:` in `content/certifications/<exam>/_index.html` via `layouts/mockexam/single.html`, so those three values were checked too.
- **Date checked**: 10 December 2026
- **Numeric claims checked**: 21 distinct claims (29 occurrences)
- **Findings**: 0 (0 wrong, 0 stale)

## Findings

None.

## Could not verify against an Adobe page (not a finding)

- AD0-E610 pass mark "36 of 50" (`content/certifications/cja-developer-professional/_index.html:18`, shown on `/mock-tests/cja-developer-professional/`). I could not reach Adobe's own AD0-E610 page: the guessed Experience League URL returned 404 and search did not surface the certification.adobe.com entry. Third-party exam listings (edusum.com) give 50 questions, 100 minutes, 36/50, which matches the site and the sibling Professional exam AD0-E608. Confidence that it is right: medium. Worth one manual look at certification.adobe.com before launch.
- The number of questions (50) is not stated on Adobe's AD0-E608 or AD0-E604 pages. Both give the pass mark as "x/50", and third-party listings say 50. The number is consistent, not contradicted.

## Verified correct

- mobile-app-basics/android-kotlin-and-studio.html:41: Kotlin became Android's main language in 2019. https://developer.android.com/kotlin/first ("Kotlin-first since 2019")
- mobile-app-basics/ios-swift-and-xcode.html:43: Apple introduced Swift in 2014, and Objective-C is older than the iPhone. https://developer.apple.com/swift/ (Swift was introduced at WWDC 2014; Objective-C dates from the 1980s)
- mobile-app-basics/dependency-managers.html:60,68: `sdk-bom:3.+` is Adobe's example, and Adobe advises against dynamic versions in production. https://developer.adobe.com/client-sdks/home/getting-started/get-the-sdk/ (same line; "Using dynamic dependency versions is not recommended for production apps")
- mobile-app-basics/the-app-lifecycle.html:20,87,109 and screens-not-pages.html:83: the session timeout defaults to five minutes, is used only by the Analytics path, and the Edge Network path ignores it. https://developer.adobe.com/client-sdks/home/base/mobile-core/lifecycle/configuration-keys (300 seconds, Analytics use case only); https://developer.adobe.com/client-sdks/edge/lifecycle-for-edge-network (session timeout not used by Lifecycle for Edge Network)
- mobile-app-basics/the-app-lifecycle.html:92, screens-not-pages.html:24,82: an Adobe Analytics visit ends after 30 minutes with no hit. https://experienceleague.adobe.com/en/docs/analytics/components/metrics/visits
- mobile-app-basics/webview-and-hybrid.html:96: the identity passed into a WebView expires after five minutes. https://experienceleague.adobe.com/en/docs/experience-platform/collection/identity/mobile-to-web (TS "cannot be older than five minutes")
- website-basics/cookies-and-storage.html:48: Safari caps cookies written by JavaScript at seven days. https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/ ("cap the expiry of client-side cookies to seven days")
- website-basics/cookies-and-storage.html:52: Safari clears script-written storage after seven days without use. Same WebKit URL (7-day deletion of LocalStorage, SessionStorage, IndexedDB and other script-writable storage)
- website-basics/how-a-page-loads.html:23,78-82: HTTP status codes 200, 301, 302, 304, 404 and 500 mean what the page says. https://developer.mozilla.org/en-US/docs/Web/HTTP/Status
- website-basics/developer-tools.html:50: a 200 or 204 means the request reached Adobe. Edge interact returns 200, and collect/beacon returns 204. https://experienceleague.adobe.com/en/docs/experience-platform/web-sdk/home
- website-basics/developer-tools.html:17,36: F12, or Cmd+Option+I on a Mac. https://developer.chrome.com/docs/devtools/open
- website-basics/parts-of-a-url.html:76: a space is encoded as %20 or a plus sign. https://developer.mozilla.org/en-US/docs/Glossary/Percent-encoding
- mock-tests/cja-business-practitioner.html:5: AD0-E608, 100 minutes (and pass mark 36 of 50 in facts). https://certification.adobe.com/certification/customer-journey-analytics-business-practitioner-professional/200 ("1 hour 40 minutes", "36/50"); also https://experienceleague.adobe.com/en/docs/certification/program/technical-certifications/acja/acja-professional/acja-p-business (100 mins, 36/50)
- mock-tests/cja-developer-expert.html:5: AD0-E604, 100 minutes (and pass mark 33 of 50 in facts). https://certification.adobe.com/certification/customer-journey-analytics-developer-expert/197 ("1 hour 40 minutes", "33/50")
- mock-tests/cja-developer-professional.html:5: AD0-E610, 50 questions in 100 minutes. Third-party listing only (see above)
- mock-tests/*: 50 questions per exam. Consistent with the "/50" pass marks on Adobe's pages
- credits.html:18,24,26,213,215: copyright years and "Apache License, Version 2.0, January 2004". These are license text reproduced from the source repositories, not claims, and the Apache 2.0 date is correct. https://www.apache.org/licenses/LICENSE-2.0

Not checked, by design: illustrative values (version 4.2.1, SKU-1042, 49.99, ORD-55120, app.4f3a9c.js, appId "a1b2c3d4e5f6"), SVG coordinates and font sizes, figure axis labels (day 3, day 14, 100%), and loose time estimates such as "two weeks", "ten minutes" and "within minutes". None of these is a vendor fact.

END OF FINDINGS
