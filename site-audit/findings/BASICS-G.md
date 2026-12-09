# BASICS-G findings

- **Batch**: BASICS-G
- **Check**: G (Legal and trust)
- **Scope**: every file under `amitdusane-site-complete/content/mobile-app-basics/` (16 files) and `amitdusane-site-complete/content/website-basics/` (14 files), front matter included, plus `amitdusane-site-complete/content/credits.html`.
- **Files read**: 30 content files, `credits.html`. No file in scope references an image under `static/img/`; all ten mobile figures and the website figures are inline SVGs drawn by the site, so there was no screenshot to credit.
- **Findings**: 2

These were checked and are fine, so they have no entry below:
- No wording implies affiliation with, or endorsement by, Adobe, Apple, Google, Meta or any other company.
- Named companies and products (OneTrust, Cookiebot, Akamai, Cloudflare, Fastly, Brave, Jira, React, Angular, Vue, Next.js, Unity, Cordova, Ionic) appear only as examples, never as customers.
- Trademarks are used as proper names (TestFlight, Google Play, App Store, Xcode, Android Studio). Lowercase "app store" is the generic term and is used generically.
- All addresses use `example.com` and its subdomains. IDs such as `SKU-1042`, `ORD-55120` and `a1b2c3d4e5f6` are placeholders. No real email addresses or personal data appear.
- Consent and cookie-law statements are hedged ("in many countries", "common in Europe", "common in the United States") and do not read as legal advice.
- Spot-checked definitions and distinctive sentences (WebView, CDN, session storage, the ATT definition, the Gradle bill-of-materials block) read as the site's own wording. The Gradle block matches Adobe's but is the only way to write that configuration.

---

### 1

- **Severity**: legal
- **Page**: `amitdusane-site-complete/content/mobile-app-basics/ios-swift-and-xcode.html:68` (continues to line 70)
- **Quote**: "Declining the prompt withholds the advertising identifier... The ECID, lifecycle metrics... continue exactly as before... or quietly over-scope its consent language."
- **Problem**: The page presents App Tracking Transparency as being only about the advertising identifier, and calls broader consent language over-scoping. Under Apple's rules, a decline forbids tracking with any identifier, including an ECID or a hashed email, when app data is linked with other companies' data for advertising or ad measurement. A reader could take this as clearance to keep doing that, which breaches App Store rules.
- **Evidence**: Apple, "User Privacy and Data Use" (developer.apple.com/app-store/user-privacy-and-data-use/): tracking means linking app data with other companies' data "for targeted advertising or advertising measurement purposes". The FAQ answers "No" to using an identifier other than the IDFA without ATT permission.
- **Confidence**: medium
- **Suggested fix**: "Declining withholds the advertising identifier and forbids joining your app's data with other companies' data for advertising. Analytics that stays inside your company continues as before."

### 2

- **Severity**: legal
- **Page**: `amitdusane-site-complete/content/mobile-app-basics/reading-enough-code.html:56` (Swift) and `:62` (Kotlin); licence statement at `amitdusane-site-complete/content/credits.html:24`
- **Quote**: `var xdmData : [String: Any] = ["eventType" : "SampleXDMEvent", "sample": "data"]`
- **Problem**: Both code samples are copied word for word from Adobe's Edge Network API reference in the Apache 2.0 repository `aep-mobile-sdkdocs`, but they carry no credit. The credits page limits that repository's material on this site to "two screenshots". The snippets are short, and they may be too functional to be protected, but the credits page currently says the site uses nothing else from that repository.
- **Evidence**: `AdobeDocs/aep-mobile-sdkdocs`, `src/pages/edge/edge-network/api-reference.md`: the Swift line and the Kotlin `xdmData["eventType"] = "SampleXDMEvent"` / `xdmData["sample"] = "data"` lines are identical.
- **Confidence**: low
- **Suggested fix**: Change the sample values to the site's own (for example `"eventType" : "commerce.productViews"`, `"page": "product"`) so the samples are no longer copies. Alternatively, credit the samples and widen the credits sentence to "screenshots and code samples".

END OF FINDINGS
