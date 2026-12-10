# MAB-F findings

- **Batch**: MAB-F
- **Check**: F (Facts)
- **Scope**: every file in `amitdusane-site-complete/content/mobile-app-basics/`, body and front matter (`oneline`, `words`, `ask`, `cando`)
- **Files read**: `_index.html`, `android-kotlin-and-studio.html`, `debug-and-release.html`, `dependency-managers.html`, `glossary.html`, `how-a-release-reaches-people.html`, `how-mobile-apps-are-built.html`, `ios-swift-and-xcode.html`, `react-native-and-flutter.html`, `reading-enough-code.html`, `screens-not-pages.html`, `simulator-and-device.html`, `the-app-lifecycle.html`, `webview-and-hybrid.html`, `what-a-build-is.html`, `where-your-job-ends.html` (16 files)
- **Number of findings**: 9 (wrong: 9)

Checked and found correct (not listed below): Swift introduced by Apple in 2014, and Objective-C older than the iPhone; Xcode is free and builds, signs and uploads iPhone apps; Info.plist holds the display name, version, orientations and permission purpose strings, including the tracking prompt text; declining App Tracking Transparency zeroes the advertising identifier; first-party analytics is not "tracking" in Apple's definition; SwiftUI apps may start from an `@main` structure with no AppDelegate; target, configuration and scheme as described; `MobileCore.initialize(appId:)` on iOS and `MobileCore.initialize(this, "…")` on Android both exist (the Android two-argument overload is in `MobileCore.java`); Kotlin made Android's preferred language in 2019; `String?` meaning a value may be missing; Gradle merges every library's manifest into one; the Adobe Core manifest adds `INTERNET` and `ACCESS_NETWORK_STATE` and an `ExtensionDiscoveryService` entry naming its extension, which is how `initialize` finds extensions; the manifest's `android:name` must name the Application class or Android uses its default; build type, flavour and variant (`brandaRelease`); the `sdk-bom` lines match Adobe's own example, and Adobe's Podfile uses one `~> 5.0` range for every pod; Swift Package Manager built into Xcode; the Swift and Kotlin `ExperienceEvent` / `Edge.sendEvent` samples match Adobe's API; React Native from Meta (JavaScript or TypeScript, native controls), Flutter from Google (Dart, draws its own pixels), React over ten years old, Adobe plugins for both wrapping the native SDK; WKWebView as the iPhone component name; the `adobe_mc` route for joining app and WebView identities; Lifecycle for Edge Network sends a launch on every return to the foreground and a close on every exit, with no session timeout; the lifecycle session timeout defaults to 300 seconds and is used only by the Analytics extension; an Adobe Analytics visit ends after 30 minutes of inactivity by default; CJA session settings sit in the data view; TestFlight and Google Play internal and closed testing tracks; staged rollouts, automatic updates and minimum OS versions as described; the iOS Simulator runs the app as a Mac program while the Android emulator boots a full Android system; a terminated app runs no code first.

---

### 1

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/mobile-app-basics/ios-swift-and-xcode.html`, line 41. Same claim at `what-a-build-is.html` line 49 (and figure label line 86, caption line 87) and `how-a-release-reaches-people.html` line 84
- **Quote**: "Turning a setting on, changing a datastream, or adjusting the tag property reaches installed apps within minutes and needs no release at all."
- **Problem**: The SDK downloads the tag property's configuration when the app starts from cold, then works from its cached copy. An app that stays in the background keeps the old settings until its next cold start, which can be hours or days. "No release" is right; "within minutes" is not, and a reader will tell stakeholders a change is live everywhere when it is not. (Settings held in the datastream itself act on the server and do take effect at once.)
- **Evidence**: https://developer.adobe.com/client-sdks/home/base/mobile-core/configuration/api-reference: "The SDK attempts to refresh the configuration on every cold launch" and "Once downloaded, the configuration is stored in the local cache to prevent unnecessary downloads." The Configuration extension source (`aepsdk-core-android` `ConfigurationExtension.kt`, `aepsdk-core-ios` `Configuration.swift`) registers no foreground or lifecycle listener: downloads happen only at startup, on an explicit configure call, or on retry.
- **Confidence**: high
- **Suggested fix**: "Turning a setting on, changing a datastream, or adjusting the tag property needs no release. Each installed app picks it up the next time it starts from cold." (Figure label: "no release, picked up at the next app start". Caption: "Configuration arrives at the next app start. Code waits for a release.")

### 2

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/mobile-app-basics/dependency-managers.html`, line 68
- **Quote**: "Adobe's example uses 3.+, which means the newest release of version three. That is a reasonable default and not the strictest option."
- **Problem**: Adobe says the opposite. It uses `3.+` only to make getting started simple and does not recommend moving versions in production. A reader repeating "3.+ is a reasonable default" will be approving the setup Adobe warns against, and the page's own "two builds a month apart" risk applies to every app, not only to audited ones.
- **Evidence**: https://developer.adobe.com/client-sdks/home/getting-started/get-the-sdk, directly under the Gradle lines: "Using dynamic dependency versions is **not** recommended for production apps." https://developer.adobe.com/client-sdks/resources/manage-gradle-dependencies: "Use of dynamic dependency versions is not recommended, as it makes builds non-deterministic", and "To ensure consistent builds, explicitly specify the versions of dependencies and manually update them as necessary."
- **Confidence**: high
- **Suggested fix**: "Adobe's example uses 3.+, the newest release of version three, only to keep it short. Adobe advises against moving versions in a production app, so ask for a fixed bill of materials version, raised deliberately."

### 3

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/mobile-app-basics/ios-swift-and-xcode.html`, lines 68-69
- **Quote**: "Declining the prompt withholds the advertising identifier. That matters for install attribution and for measuring paid campaigns."
- **Problem**: The section says it states "precisely" what the prompt controls, but declining does more than withhold the identifier. Under Apple's rules the app may then not track that person with any other identifier either, for example by sending app data linked to the ECID or a hashed email to ad partners. A team told the decision is only about the advertising ID, and "not the same decision as the consent you configure", may keep sharing data it is no longer allowed to share. First-party analytics does continue, as the page says.
- **Evidence**: https://developer.apple.com/app-store/user-privacy-and-data-use/: "Unless you receive permission from the user to enable tracking, the device's advertising identifier value will be all zeros and you may not track them as described above." FAQ: can an identifier other than the IDFA, such as a hashed email, be used to track a user without permission? "No."
- **Confidence**: medium
- **Suggested fix**: "Declining the prompt withholds the advertising identifier, and Apple's rules then forbid tracking that person across other companies' apps and websites with any other ID."

### 4

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/mobile-app-basics/android-kotlin-and-studio.html`, line 37
- **Quote**: "Code is written there, the app is built there, and it is signed and uploaded to the store from there."
- **Problem**: Android Studio builds and signs the app bundle, but it does not upload to Google Play. The upload is done in the Play Console in a browser, or by a separate tool. This is a real difference from Xcode, which the next sentence says does "the same job".
- **Evidence**: https://developer.android.com/studio/publish/upload-bundle: after you sign the release version, "upload your app to the Play Console". The page describes no upload from Android Studio.
- **Confidence**: high
- **Suggested fix**: "Code is written there, and the app is built and signed there. The finished file is then uploaded in the Google Play Console."

### 5

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/mobile-app-basics/the-app-lifecycle.html`, line 45
- **Quote**: "Off screen, still in memory. Somebody took a call or locked the phone. Coming back is a warm start and is nearly instant."
- **Problem**: "Warm start" is a defined term, and it is not this one. On Android, returning to an app whose screen is still in memory is a hot start; a warm start is when the screen, or the whole app, has to be rebuilt. Apple calls a return from the background a resume, not a launch. A reader using the bolded term with a developer will mean a different thing from them.
- **Evidence**: https://developer.android.com/topic/performance/vitals/launch-time: "In a hot start, the system brings your app's host activity to the foreground. If all of your app's UI is still resident in memory, then the app can avoid repeating object initialization". Warm start examples: the app "must recreate the activity from scratch", or "The system evicts your app from memory and then the user relaunches it."
- **Confidence**: medium
- **Suggested fix**: "Coming back is nearly instant, because nothing has to be rebuilt."

### 6

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/mobile-app-basics/webview-and-hybrid.html`, lines 92-93
- **Quote**: "Or the app can put it directly into the page once the page has loaded."
- **Problem**: Adobe's method is the web address only. The Web SDK applies the passed ECID on its first request, so an ID put into the page after it has loaded arrives after the page has already sent an event under its own new ECID, which breaks the "Early" rule in the table below. Line 93, "The page then tells the Web SDK to use that identity", is also wrong: no page code is needed. A reader would ask the web team for work that is unnecessary, and the app team for a method that does not join the two.
- **Evidence**: https://experienceleague.adobe.com/en/docs/experience-platform/collection/identity/mobile-to-web: the ECID is passed "through an adobe_mc query-string parameter", appended "to the URL before opening the WebView or browser". "No additional code is required on the web destination"; the Web SDK "automatically extracts the ECID and applies it to the visitor's identity map on the first Edge Network request".
- **Confidence**: medium
- **Suggested fix**: "The app adds its ECID to the web address the WebView loads. The Web SDK on the page reads it automatically on its first request and uses it instead of creating its own."

### 7

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/mobile-app-basics/webview-and-hybrid.html`, line 96
- **Quote**: "The identity has to be passed into every WebView, not just the first, because each one is a fresh browser."
- **Problem**: The rule is right; the reason is wrong. WebViews in one app share the same stored cookies by default, on both platforms, so they are not fresh browsers. The ID must be passed on every load because the value in the web address expires after five minutes. A developer told the wrong reason may "fix" it by sharing storage, which changes nothing.
- **Evidence**: https://experienceleague.adobe.com/en/docs/experience-platform/collection/identity/mobile-to-web: "The adobe_mc parameter expires after five minutes." https://developer.android.com/reference/android/webkit/CookieManager: one singleton "Manages the cookies used by an application's WebView instances". Apple, `WKWebViewConfiguration.websiteDataStore`: "If you don't assign a value to this property, the configuration object uses the default data store object to store data persistently."
- **Confidence**: medium
- **Suggested fix**: "The identity has to be passed into every WebView, not just the first, because the value passed in expires after five minutes."

### 8

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/mobile-app-basics/how-a-release-reaches-people.html`, line 75 (and the `words` entry "App version", line 20)
- **Quote**: "This is why app version belongs on everything, and it arrives automatically on every lifecycle event without anybody asking."
- **Problem**: On the Edge Network path, which the section treats as the standard, only the launch event carries the app version. The close event carries only the close flag, close type and session length. A reader who plans to split session length or closes by app version, expecting the version on the same event, will find it missing.
- **Evidence**: https://developer.adobe.com/client-sdks/edge/lifecycle-for-edge-network/metrics: Application Launch carries "xdm:id, xdm:name, xdm:version, …"; Application Close carries only "xdm:isClose, xdm:closeType, xdm:sessionLength".
- **Confidence**: medium
- **Suggested fix**: "This is why app version belongs on everything. It already arrives automatically on every launch event, without anybody asking." (Words entry: "It arrives on every launch event automatically.")

### 9

- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/mobile-app-basics/ios-swift-and-xcode.html`, line 50
- **Quote**: "It is also why searching the code for the bare word initialize often finds nothing useful."
- **Problem**: A text search for `initialize` finds `MobileCore.initialize(appId: …)`, because the label does not change the text of the call; the sample three paragraphs up contains the word. A reader who repeats this will put off the very search the "Reading enough code" topic tells them to ask for.
- **Evidence**: The page's own sample at line 46, `MobileCore.initialize(appId: "a1b2c3d4e5f6")`, contains the string "initialize". Xcode's Find navigator and command-line search both match text inside a line.
- **Confidence**: medium
- **Suggested fix**: Delete the sentence, or: "Searching the code for MobileCore.initialize finds the line that starts the SDK."

END OF FINDINGS
