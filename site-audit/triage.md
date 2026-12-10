# Pre-launch audit: triage (Round 6)

Written 10 December 2026 by the orchestrating session, from the 37 site findings files on `develop`.
**Nothing on the site has been edited.** Fixes start only after Amit has answered the decisions below.
The question bank's triage is kept in the private bank repository (`mock-test-bank/review/audit-2026-12/triage.md`) and is not in this file.

## Counts

The findings files hold **522 site findings**, not 542: the status table's own round totals (54 + 128 + 168 + 34 + 138) add up to 522, and so does a parse of every file. With the bank's 66, the audit total is **588**, not 608.

| Disposition | Findings |
|---|---|
| **Fix** | 470 (101 wrong, 14 legal, 106 rule, 240 language, 9 broken) |
| **Duplicate**, merged into another fix | 25 |
| **Amit decides** | 23, in 10 decisions below |
| **Rejected** | 4 |

Severity across all 522: 116 wrong, 20 legal, 114 rule, 254 language, 18 broken.

**How the facts were checked.** Every `wrong`, `legal` and `broken` finding was read against the page source and the agent's cited evidence. The ones that decide an exam answer or would change a reader's data were re-checked against the live Adobe pages on 10 December 2026: segment operator case handling, the data view and row guardrails, the November 2026 deduplication change, the source connector latency table, the Web SDK extension 2.35.0 release note, the Consent section name, the Analytics hit-type rules, Compare time periods, and full table export formats. All of them held. The remaining facts findings rest on the agent's citation plus my own reading; none of them looked doubtful enough to need a fetch.

**Why so few rejections.** The briefs already told the agents to report only what is wrong, and the pilot showed it worked: almost nothing here asks for an addition. The only "more precise" findings are rejected below. The language findings are nearly all real, and most of them are the same three faults repeated (British usage, idioms, and comma splices left by the June dash removal), which is why they are cheap to fix in one pass per file.

---

## Decisions for Amit

**Decided 10 December 2026: Amit approved all ten as recommended** (D1 to D10 below). D5 and D8 are therefore not fixed; WSM-LR1.13, WSM-LR1.14 and MAB-LR.7 count as rejected. Every other D item is fixed as its recommendation says. **D1 changed the same day:** Amit ruled out a hotfix. Nothing goes live until the single launch in two or three days, so the Web SDK Migration fixes ship with everything else, from develop.

**D1. Hotfix Web SDK Migration on production before the launch?** It is the only live guide with findings, and 24 of its `wrong`/`broken` findings sit in files that are on `main`. Six of them make a reader's implementation produce wrong data or fail:
- WSM-F1.1: step 9 says the Type field turns a hit into a click. It does not, so clicks are counted as **page views** unless linkType and linkName are also set.
- WSM-F2.3: the doPlugins sample wraps itself in `function (content) {`, so pasted into the callback editor it does nothing.
- WSM-F2.4: tells the reader to use a "URL Parameter" data element, which does not exist (it is Query String Parameter).
- WSM-F2.5 (+ WSM-LR1.1): uses 50, the **default**, as the example of a high rule order, so the Send event ties with every untouched rule.
- WSM-F1.3: "decommission per validated section" by disabling the Analytics extension, which stops AppMeasurement **site-wide**.
- WSM-F2.1: tells the reader to retire AMCV and demdex from the consent tool, though the Web SDK still writes both under the defaults the guide keeps.
Also live, less harmful: WSM-F2.9 (hierN via the data object is silently dropped), WSM-F1.2 / F2.2 (wrong reason for re-asserting consent), WSM-F2.7 + G.2 (Profile locks on save, not on data), WSM-F1.8 / TECH.7 (dead reference link).
**Recommendation: yes, a hotfix for these ten, through a hotfix branch from `main`, applied by guarded script** (main's copies of 41 Web SDK Migration files differ from develop's, so no cherry-pick), tagged v2.5. Leave the 100-odd language findings for the single launch.

**D2. British usage beyond spelling** (29 findings flagged D2 in the fix list, plus the same words inside other findings): "tick" a checkbox, transitive "agree a threshold", "the other way round", "afterwards", "towards", "lift", "postcode", "fortnight", "till", "revise" (meaning study), "week-on-week", "kick-off". The pilot called "tick" and "agree a threshold" matters of taste. The rulebook says American spelling, not American usage. **Recommendation: fix them all**: the non-native reader meets "select" and "agree on" in every other product they use, and it is one rule to state. If you say no, the D2 items become rejections.

**D3. Analogies a reader in another culture has not met.** WEB-LR.12 (dress rehearsal, opening night, cloakroom ticket), MAB-LR.8 (house lights, prompter, wings), WSM-LR2.36 (diplomatic pouch), WSM-LR1.35 / LR2.62 (a tide), WSM-LR1.19 (attic), WSM-LR1.18 (a kitchen named only inside a figure). **Recommendation: replace all of them except the cloakroom ticket**, which carries a whole topic and is understood from the words (a ticket you hand back to get your coat). The theatre ones are the worst: four theatre words in one paragraph.

**D4. Real people and silly data in Adobe's screenshots.** CRT-G.7: several full-frame certification screenshots show real Adobe staff names as owners or recipients (Eric Matisoff, Kristin Ward and others). CRT-G.9: one shows a tower-defence game's data ("Mosquito Damage Module"), others "Luke 2 Data view" and "(TEMPORARY)". **Recommendation: crop the names out** (crop, not blur, per the house rule) and **replace the tower-defence image**; leave the merely odd data-view names, which a reader will not notice.

**D5. Web SDK Migration step pages that open on WHY** (WSM-LR1.13, LR1.14: steps 2 and 12 open with the argument, and step 9 carries about 900 words of learning-world argument). The step rule was written in September, after this guide shipped. **Recommendation: reject for this launch.** It is a restructure of signed-off live content, nothing in it is wrong, and the guide's paragraphs are already the shortest on the site.

**D6. About page and site chrome in your own voice.** ROOT.13 to ROOT.17 are idioms in the About page's first person ("kept running into", "rough edges", "grew up with", "in front of it"). ROOT.9: the footer and schema job title "Adobe Experience Platform Architect", which beside "seven of them at Adobe" can read as a current Adobe job. ROOT.10: the Ask Amit panel says "How to reach me" on every content page. ROOT.8: mock-test seotitles open "AD0-E608 Practice Test", the name of Adobe's own product. **Recommendation: fix ROOT.13 to ROOT.15; keep ROOT.16 and ROOT.17 as your voice; lower-case "architect" as the About page already does; change ROOT.10 to "How to reach Amit"; rename ROOT.8 to "Mock Exam".**

**D7. Certification lessons, two book-wide patterns.** CRT-LR1.7: every lesson has the heading "Unlearn from AA" and most never write "Adobe Analytics" out. CRT-LR1.8: about 40 places argue about which Adobe page says what ("hidden in a comment", "Adobe's pages disagree"). **Recommendation: change the heading to "Unlearn from Adobe Analytics" by script in all 78 lessons; for the 40 places, state the answer the lesson stands behind and keep at most one gray note.** CRT-F1.2 already shows one of those notes has gone stale.

**D8. Basics topics over 1,000 words** (MAB-LR.7). Rejected above; say so if you want the three long topics trimmed.

**D9. The two Markdown `_index` files in Web SDK Migration.** Both hold front matter and one plain-text paragraph, with no HTML, so Goldmark strips nothing and there is no live fault. **Recommendation: convert both to `.html` in the launch pass** and confirm the built pages are unchanged, so the rule has no exception left.

**D10. The "Mixin" screenshot** (AWS-G.1, WSM-G.1): one Adobe image shows the field group under its retired 2021 name, used in both Web SDK guides. The house rule says reject such images. **Recommendation: replace it with a current image from the same MIT repository if one shows the field group; otherwise remove the shot-box in both guides.** A caption saying "older screens call it a Mixin" keeps a picture the rule says not to use.

**Also needed from you, not a judgement call:** the six lesson fixes that touch exam content (CRT-G.1 to G.6) were checked against your exclusion list, `practice-tests-transcribed.json`, by entry number only. **Two match practice-test entries outright** (CRT-G.4 = e608-1#18, CRT-G.5 = e608-1#13), and the stitching figure in three lessons reuses the identifiers of e610-1#48 (CRT-G.8, which the agent reported only as Gmail addresses). All three are in the fix list as legal, high. G.1, G.2, G.3 and G.6 matched nothing, and are fixed anyway because they describe what exam items contain.

---

## Fix list, by file

One heading per file, so the fix pass is one edit per file. **LIVE** marks a file that is on production today. Each line: finding, severity, the text, then the fix (the agent's, unless a note replaces it). Findings files hold the full evidence.


### other

**`(sweep across several files, listed in the finding)`**
- CRT-LR3.18 language: "idioms across the AD0-E604 book" → File, line and replacement list in CRT-LR3.md finding 18.
- CRT-LR3.19 language: "phrasal verbs across the AD0-E604 book" → File, line and replacement list in CRT-LR3.md finding 19.
- WSM-LR1.15 rule: "`aria-label="Audit funnel"`; `aria-label="Consent valve gating a queue"`; `aria-label="Phased rollout ladder with rollba…" → Ten figures in steps 02 to 13: give each a full-sentence aria-label.


### _index.html

**`content/_index.html`** **LIVE**
- CRT-LR3.3 wrong: "Five datasets" → "Six datasets", or name the five event, profile and lookup datasets and say the summary dataset is separate.


### aep-mobile-sdk

**`content/aep-mobile-sdk/_index.html`**
- AMS-LR1.3 rule: "`s: "9–10"` and `s: "11–12"`" → `s: "9, 10"` and `s: "11, 12"`

**`content/aep-mobile-sdk/01-understand-what-mobile-changes.html`**
- AMS-LR1.16 language: "This is the one that catches people who have done this on the web for years." → "This is the change that confuses people who have worked on the web for years."

**`content/aep-mobile-sdk/02-decide-what-to-track.html`**
- AMS-LR1.5 rule: "the result is easy to recognise: an app measured as though it were a slow website, full of screen views nobody analyses" → "recognize", "analyzes"
- AMS-LR1.17 language: "A screen can be pushed, popped, returned to, or kept alive in the background" → "A screen can be opened on top of another, closed, returned to, or kept alive in the background"
- AMS-LR1.18 language: "covers why the two never line up." → "explains why the two never match."

**`content/aep-mobile-sdk/03-create-the-xdm-schema.html`**
- AMS-G.6 wrong (also mobile-schema.html): "Two of the three you need are handed to you." / "Two of the three field groups in a mobile schema are handed to you alre…" → Merged: AMS-LR1.1, AMS-LR2.1, AMS-F2.4. Two files. Fix: "Three of the four you need are handed to you." / "Three of the four field groups in a mobile schema are handed to you already built"
- AMS-LR1.4 rule: "What do the standard groups give me?" → "What do the standard groups give you?"
- AMS-LR1.6 rule (also 12-measure-webview-screens.html, 15-release-and-manage-versions.html): "For app behaviour that is always Experience Event"; "WebView screens carry real behaviour"; "two weeks of behaviour"; "w…" → "behavior" in all five places

**`content/aep-mobile-sdk/04-create-the-datastream.html`**
- AMS-LR1.2 rule: "One datastream, two services: the Experience Platform dataset that is the main record, and Adobe Analytics, which keeps …" → "One datastream, two services: the Experience Platform dataset that is the main record, and Adobe Analytics, which keeps running. Both set here, not in the app." (159)
- AMS-LR1.7 rule: "No Experience Platform or CJA licence yet: add only the Adobe Analytics service" → "license"
- AMS-LR1.13 rule: "Everything so far has described data. The datastream is the first thing that moves it." → "A schema and a dataset describe data. The datastream is the first thing that moves it."
- AMS-LR1.15 rule (also 15-release-and-manage-versions.html): "because the tag property asks for it next"; "This is the same value that caused trouble at installation time" → "because the mobile tag property asks for it"; "A production ID in a debug build, or the reverse, is the commonest installation mistake, so check it twice."

**`content/aep-mobile-sdk/05-create-the-mobile-tag-property.html`**
- AMS-F1.4 wrong (also 10-handle-consent.html): "Install four extensions: Adobe Experience Platform Edge Network, Identity for Edge Network, Consent for Edge Network, an…" → "Adobe Experience Platform Edge Network, Identity (Identity for Edge Network), Consent (Consent for Edge Network), and AEP Assurance." Step 10 path: "Extensions › Consent".
- AMS-LR1.19 language (also 12-measure-webview-screens.html): "Assurance earns its place by being the only way to see inside a finished app"; "The Mobile SDK still earns its place for…" → "Assurance is needed because it is the only way to see inside a finished app"; "The Mobile SDK is still needed for lifecycle and installs"
- AMS-LR1.20 language: "and the request actually needed a developer and a release all along, three weeks later than it needed to." → "The request needed a developer and a release from the start, and it reaches them three weeks late."

**`content/aep-mobile-sdk/06-get-the-sdk-into-the-app.html`**
- AMS-LR1.14 rule: "it comes from the tag property you just built"; "Every step so far happened in a browser tab" → "it comes from the mobile tag property"; "Steps 1 to 5 happen in a browser tab"
- AMS-LR1.21 language: "npm or Yarn fetches the packages, and no native code at all on version 7 and later." → "npm or Yarn fetches the packages. From version 7, no native code is needed."
- AMS-LR1.27 language D2: "none of it can be separated out afterwards." → "none of it can be removed afterward."

**`content/aep-mobile-sdk/06a-get-the-sdk-ios.html`**
- AMS-LR1.8 rule (also 11-read-values-from-the-sdk.html): "the initialise call carries the development Environment File ID"; "initialise never ran." → "initialize"
- AMS-LR1.22 language D2: "tick AEPLifecycle as well as AEPCore" → "select AEPLifecycle as well as AEPCore"
- AMS-LR1.23 language: "startup code goes in that structure or in an AppDelegate deliberately reattached." → "startup code goes in that structure, or in an AppDelegate that the developer adds back."

**`content/aep-mobile-sdk/06b-get-the-sdk-android.html`**
- AMS-LR1.24 language: "Replace it with the exact BOM version your team has tested, such as sdk-bom:3.x.y, and move it on purpose." → "and change it only on purpose."

**`content/aep-mobile-sdk/06c-get-the-sdk-react-native.html`**
- AMS-LR1.25 language (also 06d-get-the-sdk-flutter.html): "The plugins wrap the native SDK, and a wrapper can fall behind the thing it wraps." → "and a wrapper can be older than the thing it wraps."
- AMS-LR1.26 language D2 (also 06d-get-the-sdk-flutter.html): "Ask this in the kick-off"; "runs once at start-up"; "the first widget's start-up" → "kickoff", "startup"

**`content/aep-mobile-sdk/07-turn-on-lifecycle.html`**
- AMS-LR1.28 language: "Those are two different metrics, not the app against the site." → "The gap is between two metrics, not between the app and the website."

**`content/aep-mobile-sdk/08-track-screens-and-actions.html`**
- AMS-LR1.12 rule D2: "the region, city and postcode beside it ... One arrives by ticking a setting" → "the region, city and postal code beside it ... One arrives by turning on a setting"
- AMS-LR1.29 language: "Now watch what happens to each of the three on the way out. They leave together and then part company." → "They leave the app together and then go to different places."
- AMS-LR1.30 language: "which is the single most actionable thing internal search reports." → "which is the most useful thing an internal search report can show."

**`content/aep-mobile-sdk/09-set-up-identity.html`**
- AMS-F1.1 wrong: "`identityMap.addItem(item: item, withNamespace: "CustomerID")`" → `identityMap.add(item: item, withNamespace: "CustomerID")`
- AMS-F1.2 wrong: "`const item = new IdentityItem("cust-8842190");` and `IdentityItem item = new IdentityItem("cust-8842190");`" → RN: `new IdentityItem("cust-8842190", AuthenticatedState.AUTHENTICATED, false)`, adding `AuthenticatedState` to the import. Flutter: `IdentityItem("cust-8842190", AuthenticatedState.AUTHENTICATED, false)`.
- AMS-LR1.9 rule: "is what lets one human being be recognised across an app and a website"; "lets them be recognised as one person" → "recognized"
- AMS-LR1.31 language D2 (also 10-handle-consent.html): "Agree the namespace once, in writing"; "somebody other than you has agreed it" → "Agree on the namespace once, in writing"; "somebody other than you has approved it"

**`content/aep-mobile-sdk/10-handle-consent.html`**
- AMS-G.3 wrong: "This default applies until the person answers. Publish the library after you change it." → "Shown here at Yes, the setting this step warns against. Choose Pending, then publish the library."

**`content/aep-mobile-sdk/11-read-values-from-the-sdk.html`**
- AMS-LR1.32 language: "skipping to the interesting one is how an afternoon goes into a fault the first call would have found." → "if you skip to the interesting one, you can lose an afternoon on a fault the first call would have found."
- AMS-LR1.33 language: "a value that does not exist yet cannot be returned on the spot." → "cannot be returned immediately."
- AMS-LR1.34 language: "Treat it as the first of three checks rather than the whole of one." → "Treat it as the first of three checks, not as proof on its own."

**`content/aep-mobile-sdk/12-measure-webview-screens.html`**
- AMS-LR1.10 rule: "a terms page, a help centre, anything nobody needs measured" → "help center"
- AMS-LR1.11 rule: "carrying the ECID and organisation ID"; "your organisation as MCORGID" → "organization"

**`content/aep-mobile-sdk/13-validate-in-assurance.html`**
- AMS-F1.5 wrong: "Create a session and choose the app. Assurance gives you a QR code and a link." → Merged with AMS-G.5 (same line, same fix). Fix: "Create a session with Deep link connect, name it, and enter the app's Base URL, its deep link, which the developer supplies."
- AMS-G.4 wrong: "Each row is one event. Follow it across to see whether it reached Analytics." → "Each row is one event. Follow it across to the Upstream column to see which services took it."
- AMS-LR1.35 language: "All three flatter the implementation. ... before signing anything off." → "All three make the implementation look better than it is. ... before approving anything."

**`content/aep-mobile-sdk/14-debug-when-nothing-arrives.html`**
- AMS-F1.6 wrong: "Connects, but no events at all. Read getConsents first. A pending or refused consent produces exactly this" → Move consent to rung 3: "Events on the client, nothing at the Edge. Read getConsents first: pending queues and no drops. Then check the datastream selected in the tag property." Rung 2 should not name consent.
- AMS-F1.7 wrong: "being rejected at the Edge, because a field had been renamed in the schema three weeks earlier." / "Almost always a rena…" → Line 14: "because a field the app sends had been renamed in the app three weeks earlier." Line 51: "Almost always a path or type the app sends that the schema does not have."
- AMS-LR1.36 language: "Walk it in order"; "Each rung removes everything below it." → "Check them in order"; "Each check rules out everything after it." (and "which of the five places" on line 55)
- AMS-LR1.37 language D2: "which is true and takes a fortnight to establish." → "which is true and takes two weeks to establish."

**`content/aep-mobile-sdk/15-release-and-manage-versions.html`**
- AMS-LR1.38 language: "a staged rollout that reaches one percent of users on the first day, a store review that may add days in front of that" → "a store review that may add days before it starts, then a staged rollout that reaches one percent of users on the first day"
- AMS-LR1.39 language D2: "Any week-on-week comparison during that period" → "Any week-over-week comparison"
- AMS-LR1.40 language: "The third one is the habit that pays for itself all quarter." → "The third one saves the most time over the quarter."

**`content/aep-mobile-sdk/kb/app-versions.html`**
- AMS-F2.1 wrong: "App version arrives on every event from Lifecycle without anybody asking, so the breakdown is available from the first d…" → "App version arrives on every Lifecycle launch event. To break down other events by version, add it to them with an Attach Data rule."
- AMS-LR2.3 rule D2: "missing from part of your data for a long time afterwards ... a metric can move because behaviour changed" → "for a long time afterward ... because behavior changed"
- AMS-LR2.14 language: "A stubborn remainder never update at all, and phones too old ... keep their last compatible version for good." → "Some people never update at all, and phones too old ... keep their last compatible version permanently."
- AMS-LR2.15 language: "Adding it while somebody is questioning a number is slower, and it looks worse, than having had it all along." → "Adding it while somebody is questioning a number is slower. It also looks worse."
- AMS-LR2.16 language: "Most surprising post-release trends are adoption in disguise." → "Most surprising post-release trends are really caused by adoption."

**`content/aep-mobile-sdk/kb/assurance.html`**
- AMS-LR2.17 language: "It shows the app&rsquo;s own account of itself" → "It shows what the app reports about itself" (line 16: "That report is honest and incomplete")
- AMS-LR2.18 language: "what the Edge Network made of it, and what came back" → "what the Edge Network did with it, and what came back"
- AMS-LR2.19 language: "The practical difference is the third column of the event view." → "The practical difference is the column that shows what the Edge did with the event."
- AMS-LR2.20 language: "Assurance goes in the first extension list, not the second." → "Install Assurance from the start, not after something breaks."

**`content/aep-mobile-sdk/kb/consent-mobile.html`**
- AMS-G.2 legal: "Pending, unless instructed otherwise in writing. It is defensible in every market, and the queue means it costs you no d…" → "It sends nothing before an answer, and the queue means it costs you no data"
- AMS-LR2.6 rule D2: "set the default deliberately and have somebody with legal responsibility agree it." → "have somebody with legal responsibility approve it."
- AMS-LR2.21 language: "The Consent extension holds a default that governs that window. There are three." → "The Consent extension holds a default that governs that window. There are three possible defaults."

**`content/aep-mobile-sdk/kb/customer-id.html`**
- AMS-LR2.4 rule: "lets one person be recognised across an app, a tablet and a website" → "be recognized across" (line 22: "gives their behavior to somebody else")
- AMS-LR2.5 rule D2: "agree the namespace in writing with whoever owns the web implementation" → "agree on the namespace in writing with whoever owns the web implementation"

**`content/aep-mobile-sdk/kb/datastream-services.html`**
- AMS-LR2.22 language: "That is the point, and it is worth pausing on if you are used to the older mobile model" → "That is the point, and it matters if you are used to the older mobile model"
- AMS-LR2.23 language: "Four of the five places an event can go missing are on this side of the line" → "Most of the places an event can go missing are in the datastream, not the app"

**`content/aep-mobile-sdk/kb/edge-vs-direct.html`**
- AMS-F2.6 wrong: "It also ends there. The data is Analytics data, shaped by processing rules, and nothing downstream can read it as anythi…" → "It also ends there. Its data reaches Platform only as a copy of the report suite, made by the Analytics source connector, and shaped for Analytics rather than designed in XDM."
- AMS-LR2.12 rule D2: "Only one of them leaves you anywhere to go afterwards." → "Only one of them lets you grow beyond Analytics later."

**`content/aep-mobile-sdk/kb/extensions.html`**
- AMS-F2.3 wrong: "Mobile Core is always present and is not something you install. Lifecycle comes along with the modern startup call." → "Lifecycle has no card in the tag property, but the app still needs its library; the modern startup call then switches it on."
- AMS-LR2.9 rule: "The extension catalogue is long" → "The extension catalog is long" (and "in the catalog" at line 23)
- AMS-LR2.24 language: "Lifecycle comes along with the modern startup call." → "Lifecycle is included when the app starts the SDK with the current startup call."

**`content/aep-mobile-sdk/kb/identity-on-mobile.html`**
- AMS-LR2.7 rule: "joining one installation&rsquo;s behaviour together" → "joining one installation's behavior together"
- AMS-LR2.25 language: "This is not a defect to be worked around." → "This is not a defect to be avoided."
- AMS-LR2.26 language: "saying so early beats producing a number that quietly means installations" → "saying so early is better than producing a number that quietly means installations"

**`content/aep-mobile-sdk/kb/lifecycle-metrics.html`**
- AMS-F2.2 wrong: "Operating system, device and app version, on the Launch and Close events only." → "Operating system, device and app version, on the Launch event only."
- AMS-LR2.27 language: "when the SDK is started with the modern call ... Older apps using the explicit registration call" → "when the SDK is started with the current initialize call ... Older apps that register extensions explicitly"
- AMS-LR2.28 language: "the setting of that name in the Mobile Core extension belongs to the older Analytics extension." → "the Session timeout setting in Mobile Core is used only by the older Analytics extension."
- AMS-LR2.29 language: "A specification that repeats it is not more thorough, it is more expensive for the same result." → "A specification that repeats it costs more for the same result."

**`content/aep-mobile-sdk/kb/mobile-schema.html`**
- AMS-LR2.10 rule: "Using it means Platform services recognise your data without being told how." → "Platform services recognize your data"
- AMS-LR2.30 language: "is the shape that ages well" → "is the shape that stays easy to read over time"

**`content/aep-mobile-sdk/kb/nothing-arrives.html`**
- AMS-LR2.31 language: "Nothing in Assurance beyond the client column, or nothing at all." → "Assurance shows the event only on the phone, or shows nothing at all."

**`content/aep-mobile-sdk/kb/offline-queue.html`**
- AMS-LR2.8 rule D2: "People use apps in tunnels, on planes, in lifts and in buildings with bad reception." → "in elevators"; "behavior"; "Wi-Fi"; "settle rather than finalize"
- AMS-LR2.32 language: "A phone keeps it and hands it over later" → "A phone keeps it and sends it later"

**`content/aep-mobile-sdk/kb/schema-rejection.html`**
- AMS-F2.5 wrong: "Never rename or retype a field in a live schema on the assumption that apps will catch up." → Architect's Decision: "Treat a field as permanent once its schema has a dataset. Platform will not let you rename or retype it, so add a new field rather than planning a change." Table rows: describe the app sending a path or type the schema never had, rather …
- AMS-LR2.33 language: "The first two are fixed on your side. Even the third begins with you supplying the exact path rather than describing it." → "You fix the first two. The developer fixes the third, but needs the exact path from you."
- AMS-LR2.34 language: "on the assumption that apps will catch up" → "on the assumption that apps will be updated to match"

**`content/aep-mobile-sdk/kb/sdk-vs-mobile-services.html`**
- AMS-LR2.35 language: "Three generations of Adobe mobile tooling share vocabulary and behave differently. Working out which one an app has" → "Three Adobe mobile tools share vocabulary and behave differently. Finding out which one an app has decides most of what follows." (128)

**`content/aep-mobile-sdk/kb/timing.html`**
- AMS-F2.7 wrong: "Code that asks it a question in that window gets an empty answer rather than an error." → "Code that asks it a question in that window gets its answer later, through a callback, and code that does not wait for the callback reads nothing."
- AMS-LR2.2 rule: "Race Conditions in Adobe Mobile SDK Initialisation" → "Race Conditions in Adobe Mobile SDK Initialization"
- AMS-LR2.36 language: "That is the tell: a fault only some people can reproduce" → "That is the sign: a fault only some people can reproduce"
- AMS-LR2.37 language: "will pass every test and fail in the field." → "will pass every test and fail on real users' phones."

**`content/aep-mobile-sdk/kb/what-tags-can-change.html`**
- AMS-LR2.11 rule: "Then the limit, which is the part worth memorising." → "Then comes the limit, which is the part worth memorizing."
- AMS-LR2.13 rule: "It decorates. It does not originate." → "A rule can add to an event, but it cannot create one."
- AMS-LR2.38 language: "the list is shorter than the web one and a good deal longer than nothing." → "the list is shorter than the web one, but it is not empty."
- AMS-LR2.39 language: "anything held in it reaches phones that are already installed" → "anything held in it reaches apps that are already installed"
- AMS-LR2.40 language: "So &ldquo;can we add this in Launch&rdquo; turns into one question back" → "So when somebody asks &ldquo;can we add this in the tag property&rdquo;, answer with one question"

**`content/aep-mobile-sdk/kb/where-xdm-comes-from.html`**
- AMS-LR2.41 language: "That is not an inconsistency somebody failed to tidy up." → "That is not an inconsistency somebody failed to fix."

**`content/aep-mobile-sdk/kb/wrong-dataset.html`**
- AMS-LR2.42 language: "nothing anywhere reports an error. Usually the routing is right and pointed somewhere else." → "Events reach Adobe, reports stay empty, and no error appears anywhere. Usually the routing works but sends the data to a place nobody is looking." (145)

**`content/aep-mobile-sdk/kb/xdm-vs-contextdata.html`**
- AMS-LR2.43 language: "XDM turns that around." → "XDM does the opposite."
- AMS-LR2.44 language: "after the people who built it have moved on." → "after the people who built it have left."
- AMS-LR2.45 language: "you cannot invent a field on a Tuesday afternoon." → "you cannot add a field whenever you like."


### aep-web-sdk

**`content/aep-web-sdk/_index.html`**
- AWS-LR1.2 rule: "Implement the Adobe Experience Platform Web SDK on a site with no Adobe tracking yet, sending every event to an Experien…" → "...sending every event to an Experience Platform dataset and Adobe Analytics." (160)
- AWS-LR1.3 rule: "`s: "4–5"`, `s: "6–7"`, `s: "8–9"`, `s: "10–11"`, `s: "12–13"`" → `s: "4, 5"` (and the same for the other four)

**`content/aep-web-sdk/01-understand-what-you-are-building.html`**
- AWS-LR1.5 rule (also 07-create-the-datastream.html, _index.html): "The dataset needs an Experience Platform or Customer Journey Analytics licence." → "license"
- AWS-LR1.15 language: "Note the sandbox name at the top of the screen. Everything in this guide is built in one sandbox." → "Note the sandbox name at the top of the screen: a sandbox is a separate copy of Experience Platform."

**`content/aep-web-sdk/02-write-the-measurement-plan.html`**
- AWS-LR1.1 wrong: "Every other value needs an Analytics variable of its own, and step 10 fills it in the same rule." → "...and steps 10 and 11 set it in the same rule as its dataset field."
- AWS-LR1.11 language: "and a value in the plan that nobody needs is work for nothing." → "is wasted work."

**`content/aep-web-sdk/03-design-the-data-layer.html`**
- AWS-LR1.6 rule: "How do I read page code?" → "How is page code read?"
- AWS-LR1.8 language D2 (also 12-send-the-logged-in-id.html): "The customer ID is the one exception, and only once step 6 has agreed it."; "and agree it with whoever owns customer dat…" → "...and only after it is agreed in step 6."; "and agree on it with whoever owns customer data."

**`content/aep-web-sdk/05-add-your-fields-and-create-the-dataset.html`**
- AWS-LR1.14 language: "holds every value in your plan that has no standard field, named for what it means, such as the country site and the sea…" → "holds every value in your plan that has no standard field, such as the country site and the search term. Name each field for what it means."

**`content/aep-web-sdk/08-install-the-web-sdk-extension.html`**
- AWS-LR1.9 language: "adds Adobe's collection library to that property." ... "reaches the development site only after you build the library ag…" → Line 14: "adds the Web SDK code to that property." Line 42: "after you build the library, the package of your Tags changes, again."

**`content/aep-web-sdk/09-create-the-data-elements.html`**
- AWS-G.5 wrong: "A Tags data element of type Variable from the Web SDK extension, set to XDM and pointing at a schema." → Alt: "A Tags data element of type Variable from the Web SDK extension, set to XDM, with the sandbox and schema to choose."
- AWS-LR1.7 language D2 (also 12-send-the-logged-in-id.html): "Choose Data, tick Adobe Analytics."; "Tick Primary."; "the Primary box ticked" → "select Adobe Analytics"; "Select Primary."; "the Primary box selected"

**`content/aep-web-sdk/10-track-page-views.html`**
- AWS-LR1.4 rule (also 11-track-internal-search.html, 12-send-the-logged-in-id.html): "Rule 1 &middot; all pages &ndash; set page variables &ndash; order 1"; "search results &ndash; set search variables &nda…" → Use plain hyphens, as `XDM - Global` already does, and one form throughout: "all pages - set page variables - 1", "search results - set search variables - 20".
- AWS-LR1.13 language (also 14-validate-against-the-plan.html): "Where each value ends up"; "so you check where the data ends up, not only what was sent." → "Where each value is stored"; "so you check where the data arrives, not only what was sent."

**`content/aep-web-sdk/11-track-internal-search.html`**
- AWS-LR1.16 language: "The events list replaces, it does not add" → "Each events list replaces the one before"

**`content/aep-web-sdk/12-send-the-logged-in-id.html`**
- AWS-G.4 wrong: "Name it Identity Map. Namespace crmId, the identity symbol from step 6." → "Name it Identity Map. Namespace Customer ID, the namespace from step 6."

**`content/aep-web-sdk/13-handle-consent.html`**
- AWS-F1.1 wrong: "`Extensions › Adobe Experience Platform Web SDK › Configure › Privacy`" → VERIFIED: section is named Consent; options In, Out, Pending, Provide a data element.
- AWS-LR1.10 language: "How the rules in actions 2 and 3 start depends on your consent tool." → "How the rules from items 2 and 3 above start depends on your consent tool."
- AWS-LR1.17 language: "After accepting, events flow. After refusing, no further events are sent" → "After the visitor accepts, events are sent. After the visitor refuses, no further events are sent"

**`content/aep-web-sdk/14-validate-against-the-plan.html`**
- AWS-G.2 wrong: "The base URL is the page Assurance opens and connects to." → Note: "Choose Deep link connect and Start. The next screen asks for a session name and the site's base URL." Alt: "The Assurance Create New Session dialog, with Deep link connect and Quick connect."
- AWS-G.3 wrong: "Assurance shows what the Edge Network received and what it sent on to Analytics." → Note: "Open an event to see which services in the datastream received it. This example comes from a mobile app."

**`content/aep-web-sdk/15-go-live.html`**
- AWS-LR1.12 language: "Someone must keep the plan, the rules and the schema in step with each other." → "keep the plan, the rules and the schema matching each other."

**`content/aep-web-sdk/kb/consent.html`**
- AWS-LR2.16 language: "A visitor who refused sends nothing until they change their mind." → "A visitor who refused sends nothing until they accept."

**`content/aep-web-sdk/kb/cookies.html`**
- AWS-F2.4 wrong: "This is why unique visitor numbers are always estimates. They count browsers ... Logged-in visitors are the exception" → Merged: AWS-LR2.5. Fix: "Logged-in visitors can be counted as people, but only in the dataset, where the customer ID from step 12 is the same on every device. Analytics still counts th…
- AWS-LR2.4 rule D2 (also fieldgroup.html, schema.html, profile.html, xdm-vs-data.html): "your organisation ID"; "your organisation's tenant name"; "named after your organisation"; "personalisation"; "counts to…" → "organization", "personalization", "counts toward what your license allows", "recognize"

**`content/aep-web-sdk/kb/datalayer.html`**
- AWS-LR2.15 language D2: "and agree it with the developer before step 8." → "and agree on it with the developer before step 8."

**`content/aep-web-sdk/kb/datastream.html`**
- AWS-LR2.7 language: "A datastream is the routing slip that comes with every event." ... "It lives in Adobe, not on the page. The page sends o…" → "A datastream is a set of delivery instructions stored in Adobe. Every event names it, and it says which products receive the event."

**`content/aep-web-sdk/kb/edge.html`**
- AWS-LR2.8 language (also glossary.html, websdk.html, validation.html, datastream.html, data-elements.html): "sends the event on to each Adobe product"; "send it on"; "received and passed on"; "looks up the visitor's city"; "an ob…" → "forwards the event to each Adobe product"; "forward it"; "received and forwarded"; "finds the visitor's city"; "an object you fill and then send"

**`content/aep-web-sdk/kb/events-list.html`**
- AWS-F2.1 wrong: "If one rule sets `event1` and a later rule sets `event5`, the event sent carries only event5. No error appears." → VERIFIED: extension release notes 2.35.0 (7 May 2026) fixed the overwrite. Reword so it is right for current versions.

**`content/aep-web-sdk/kb/fieldgroup.html`**
- AWS-LR2.18 language: "It lives under your organisation's tenant name, which looks like <code>_yourtenant</code> in this guide" → "It lives under your organization's tenant name, which this guide writes as <code>_yourtenant</code>"

**`content/aep-web-sdk/kb/glossary.html`**
- AWS-LR2.1 rule: "The terms this guide uses, from datastream and XDM to identity map and Update variable, each in one line." → "The terms this guide uses, from datastream and XDM to identity map and Update variable, each explained in one line." (114)
- AWS-LR2.14 language: "Experience Data Model, the shared set of field names schemas are built from" → "Experience Data Model, the shared set of field names that schemas are built from"
- AWS-LR2.19 language: "The rule action that writes values into the event" → "The rule action that writes values into a Variable data element, ready to send"

**`content/aep-web-sdk/kb/go-live.html`**
- AWS-LR2.6 language: "one person owns the plan, the schema and the Tags property together, so they stay in step." → "so they keep matching each other."
- AWS-LR2.17 language: "They will never match exactly, because of consent, blockers and bots" → "because of consent, ad blockers and bots"

**`content/aep-web-sdk/kb/identity.html`**
- AWS-F2.3 wrong: "The ECID is created by the Web SDK on a visitor's first visit and stored in a cookie." → "The ECID is created by the Edge Network on a visitor's first visit, and the Web SDK stores it in a cookie."

**`content/aep-web-sdk/kb/library.html`**
- AWS-LR2.9 language: "Everything you build in Tags, the extension, the data elements and the rules, is stored in Adobe." → "Everything you build in Tags is stored in Adobe: the extension, the data elements and the rules."
- AWS-LR2.10 language: "while the live site carries on unchanged." → "while the live site stays unchanged."

**`content/aep-web-sdk/kb/measurement-plan.html`**
- AWS-LR2.12 language: "Without one, you build fields nobody asked for and miss the ones they need." → "Without one, you build fields nobody asked for and miss the ones people need."
- AWS-LR2.13 language: "Every later step builds one column of it." → "Every later step builds what one of its columns names."

**`content/aep-web-sdk/kb/names.html`**
- AWS-LR2.2 rule: "search results &ndash; library loaded &ndash; set search variables &ndash; 20" → "search results - library loaded - set search variables - 20" (plain hyphens, as `XDM - Global` already uses)
- AWS-LR2.3 wrong: "Name each rule for where it runs, when, what it does, and its order: \"search results &ndash; library loaded &ndash; set…" → Use the step 11 name in the example, "search results - set search variables - 20", and drop "when" from the rule; or add "library loaded" to the step names.
- AWS-LR2.11 language: "When several rules start on the same event ... Every rule starts at 50, and two rules with the same number run in no fix…" → "A new rule has order 50 by default, and two rules with the same number run in no fixed order."


### certifications

**`content/certifications/_index.html`**
- CRT-G.10 legal (also list.html): "Adobe certification guides" → "Guides to Adobe certifications"

**`content/certifications/cja-business-practitioner/attribution-in-reports.html`**
- CRT-LR1.18 language (also date-ranges.html, attribution-models.html): "Compare Last Touch, First Touch and Linear for one metric and one dimension, with charts built for you?" → "Which panel compares Last Touch, First Touch and Linear for one metric and one dimension, with charts built for you?" / "How do you show one metric for two different months, side by side, in one table?"

**`content/certifications/cja-business-practitioner/calculated-metrics-builder.html`**
- CRT-LR1.13 language (also quick-segments-and-where-to-apply.html, attribution-in-reports.html): "Metrics are the only single components." / "a Silver column would show Gold and Silver, which is nobody." / "Applied whe…" → "Only metrics go into the definition on their own; everything else wraps metrics in a container." / "a Silver column would count people who are both Gold and Silver, which is nobody." / "If the table has no other attribution, the model applies to the whole col…

**`content/certifications/cja-business-practitioner/choosing-a-data-view.html`**
- CRT-G.5 legal: "Exam questions describe several data views by their sources, identity or retention ... (an ad test with product categori…" → CONFIRMED against the exclusion list: retells practice entry e608-1#13. Legal, high. Delete the bracketed example; use the agent's rule sentence.

**`content/certifications/cja-business-practitioner/choosing-the-correct-component.html`**
- CRT-LR1.1 rule (also workspace-projects-and-panels.html): "`<th>Lesson</th>` … "1.1", "1.3", "4.3 and this lesson" (4.5); "2.4, 2.5", "4.1", "4.4", "not covered" (2.3)" → Delete the Lesson column from both tables. The other columns already carry the content.

**`content/certifications/cja-business-practitioner/date-ranges.html`**
- CRT-LR1.14 language: "Today, Wednesday 2 Dec 2026, that gives Monday 23 Nov to Sunday 29 Nov 2026." → "Run on Wednesday 2 Dec 2026, that gives Monday 23 Nov to Sunday 29 Nov 2026."

**`content/certifications/cja-business-practitioner/downloading-sending-scheduling.html`**
- CRT-LR1.10 wrong: "Send yearly by day of the month / A day of the week, week of the month and month" → "Send yearly by day of the week / A day of the week, week of the month and month"
- CRT-LR1.11 language: "Past 5 minutes, you are offered to email it instead." → "After 5 minutes, Workspace offers to email it to you instead."

**`content/certifications/cja-business-practitioner/exam-day.html`**
- CRT-LR1.15 language (also journey-visualizations.html): "In a fallout touchpoint, segments are ANDed; items are ORed." → "In a fallout touchpoint, segments are joined with AND; items with OR."

**`content/certifications/cja-business-practitioner/exploratory-analysis.html`**
- CRT-LR1.3 rule (also organizing-projects.html): "I know the dimension and want to dig" / "I am new, or want a quick answer with a chart" / "Find my key projects fast" → "You know the dimension and want more detail" / "You are new, or want a quick answer with a chart" / "Find your key projects fast"

**`content/certifications/cja-business-practitioner/finding-and-reading-components.html`**
- CRT-LR1.5 language (also mobile-scorecards.html, organizing-projects.html, workspace-projects-and-panels.html, outliers-and-anomalies.html, freeform-table.html, choosing-a-data-view.html): "The US team's daily totals differ from ours, by the hour." → "The US team's daily totals differ from ours, because their days start at a different hour." The others: "Also", "remove them", "looks wrong", "takes a long time", "open directly at", "end", "drops to zero", "It looks like there were no sales".

**`content/certifications/cja-business-practitioner/freeform-table.html`**
- CRT-LR1.16 rule (also segments-containers-and-rules.html, sequential-segments.html, calculated-metric-functions.html, curating-project-data.html, annotations-and-component-management.html): "An Indigo Loom freeform table. The three Sessions rows add up to more than 48,200: one session can view several categori…" → "An Indigo Loom freeform table: rows can add up to more than the total." Let Fact 2 and step 4 do the explaining.

**`content/certifications/cja-business-practitioner/glossary.html`**
- CRT-F2.1 wrong: "Intelligent alerts: Email or text when a metric crosses a value, changes by a percentage or is anomalous; set in the ale…" → Rename the entry "Alerts" and keep the line, adding: "Intelligent Alerts are the ones based on anomaly detection."

**`content/certifications/cja-business-practitioner/quick-segments-and-where-to-apply.html`**
- CRT-LR1.17 language (also calculated-metrics-builder.html, report-builder.html): "A filter created in the calculated metric builder from a dimension was called an adhoc filter" → "an ad hoc filter" outside quotes; "Offline mode".

**`content/certifications/cja-business-practitioner/segments-containers-and-rules.html`**
- CRT-F1.1 wrong: "contains is case sensitive in CJA. In Adobe Analytics it is not. "Page Name contains rug" does not match "Rugs: Hand-wov…" → VERIFIED (seg-operators, updated 23 Oct 2026): standard operators ignore case; only matches / does not match are case sensitive. Flips Check yourself Q6. Same fault in the bank (e608-1-3-5).
- CRT-F1.2 wrong: "Adobe's pages disagree on its status: the Build segments page still marks it as Limited Testing, while the September 202…" → Delete the "Adobe's pages disagree" sentence and keep "It appears only when the top container is Person."
- CRT-LR1.2 rule: "Ravi needs an Exclude on Person, so staff people disappear with all their data. Let's build them." → "The steps below build them."
- CRT-LR1.4 language (also report-builder.html, charts-and-summary-visualizations.html, business-question-to-components.html, freeform-table.html, numbers-to-know.html, finding-and-reading-components.html, sharing-projects.html, exam-day.html, where-the-data-comes-from.html, audiences.html): "Three details catch people out:" → "Three details confuse people:" / "uses Excel for all its reports" / "a page of nothing but freeform tables" / "notice the options that are almost right" / "the main table of Analysis Workspace" / "Many questions depend on one of these numbers" / "has approved…

**`content/certifications/cja-business-practitioner/sequential-segments.html`**
- CRT-LR1.12 language: "first match (the Women page or the Men page, then checkout), exclude and and exclude or (did not visit a set of pages" → "First match (…), Exclude AND and Exclude OR (…)", or "the examples called Exclude AND and Exclude OR".

**`content/certifications/cja-business-practitioner/sharing-projects.html`**
- CRT-LR1.9 wrong: "Recipients see segments applied during curation and can change the date range" (76) / "A Share with anyone recipient can…" → State one answer in both places, with the other reading in one gray note.

**`content/certifications/cja-business-practitioner/where-the-data-comes-from.html`**
- CRT-G.4 legal: "Three data views sit on connections keyed on social handle, work email and personal email. Which one? ... the kind of qu…" → CONFIRMED against the exclusion list: same scenario and option set as practice entry e608-1#18. Legal, high. Replace the predict question with a new scenario; do not just reword.
- CRT-LR1.6 language (also calculated-metrics-builder.html, attribution-in-reports.html, calculated-metric-functions.html, choosing-a-data-view.html, comparing-periods.html): "People says 12 lakh. We have 3 lakh customers. Which is right?" → "People says 1.2 million. We have 300,000 customers." Use international grouping (₹5,000,000) and the column head "Revenue, ₹100,000s". "an India Standard Time (IST) data view".

**`content/certifications/cja-developer-expert/attribution-in-the-data-view.html`**
- CRT-LR3.6 rule (also what-a-data-view-is.html): "in our story"; "Now let's build them."; "We will build Priya's data view first" → "in the Indigo Loom story"; "The next steps build them."; "The steps build Priya's data view first".
- CRT-LR3.10 rule (also component-shows-nothing.html, creating-a-connection.html, credit-in-the-wrong-place.html, dataset-types.html, diagnosis-method.html, segments-across-datasets.html, sessions-segments-and-labels.html): "greyed out" / "grey note" → "gray" / "grayed out" throughout.
- CRT-LR3.17 language: "Favors the closer"; "Favors the opener" → "Favors the last touch"; "Favors the first touch".

**`content/certifications/cja-developer-expert/changing-and-deleting-safely.html`**
- CRT-LR3.28 language: "If you need / Needed in Flow, Fallout, Cohort table or Histogram" → "A metric in Flow, Fallout, Cohort table or Histogram".
- TECH.8 rule (also where-to-configure-what.html): "`- t: "Shared metrics &amp; dimensions"`" → Write the plain character in both files: `- t: "Shared metrics & dimensions"`.

**`content/certifications/cja-developer-expert/commonly-confused.html`**
- CRT-LR3.29 language: "Flow forward only" → "Carry forward only".

**`content/certifications/cja-developer-expert/comparing-with-adobe-analytics.html`**
- CRT-LR3.9 rule (also component-shows-nothing.html): "(2023: Occurrences, and opt_out, in_data_only, bot_id also dropped.)"; "(2023: C8 or C12)"; "(April 2023 documentation: …" → Delete the three asides.
- TECH.1 broken: "Compare Analytics source connector data", "Data processing comparisons", "Terminology" → Merged: CRT-F6.3 to F6.5. Fix: Replace the three `u:` values with the current URLs above.

**`content/certifications/cja-developer-expert/component-settings.html`**
- CRT-F5.2 wrong: "Person scope is evaluated by complete months in UTC. A reporting window that covers part of a month may miss some first …" → VERIFIED: doc-changes, Nov 2026, Person-scope caution removed.
- CRT-LR3.5 broken: "Check the setmap picture." → "Check the picture in The idea."
- CRT-LR3.7 rule: "Two links to other lessons." → "Two more facts."
- CRT-LR3.12 language: "can <b>not</b> be overridden" → "<b>cannot</b> be overridden".

**`content/certifications/cja-developer-expert/component-shows-nothing.html`**
- CRT-LR3.21 language (also permissions-and-access.html): "curates the component out" → "hides the component from non-admins".
- CRT-LR3.24 language (also wrong-people-and-session-counts.html): "Adobe applies the Contains data filter by default"; "The feature is Cross-Channel Analytics" → Past tense: "applied", "was".

**`content/certifications/cja-developer-expert/credit-in-the-wrong-place.html`**
- CRT-LR3.11 language D2 (also wrong-people-and-session-counts.html, missing-skipped-deleted-data.html): "Agree a model"; "Agree one session definition"; "any more" → "Agree on a model"; "Agree on one session definition"; "anymore".

**`content/certifications/cja-developer-expert/diagnosis-method.html`**
- CRT-LR3.8 rule: "Section 3 of the exam is built on this skill, and every other lesson in this section uses it." → "Section 3 of the exam is built on this skill."

**`content/certifications/cja-developer-expert/exam-day.html`**
- CRT-LR3.26 language: "Choose two, or a plural such as steps or settings, is the same signal."; "Only the matching rows is an Event container" → "'Choose two', or a plural such as steps or settings, gives the same signal."; "'Only the matching rows' means the Event container".

**`content/certifications/cja-developer-expert/glossary.html`**
- CRT-LR3.1 wrong: "Lookup dataset ... String fields only." → "Record data joined to events by Key and Matching key; numeric keys and values allowed."

**`content/certifications/cja-developer-expert/journey-visualizations.html`**
- TECH.2 broken: "Flow" -> `https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-workspace/visualizations/c-flow/flow`" → Use `https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-workspace/visualizations/flow/flow`.

**`content/certifications/cja-developer-expert/missing-skipped-deleted-data.html`**
- CRT-LR3.22 language: "written to master"; "Retained out of master" → "the dataset's main storage".

**`content/certifications/cja-developer-expert/numbers-to-know.html`**
- CRT-F6.2 wrong: "500 to 1,000 per connection (by package), 2,000 per organization" → VERIFIED as CRT-F5.1.
- CRT-LR3.13 language (also retention-backfill-latency.html): "These totals add up Adobe's per-hop guardrails" → "These totals are the sum of Adobe's per-hop guardrails".

**`content/certifications/cja-developer-expert/permissions-and-access.html`**
- CRT-LR3.15 language: "₹1 lakh" → "₹100,000".
- CRT-LR3.27 language (also commonly-confused.html): "add his own people to a limited CJA access"; "Adds people to a limited access" → "to a profile with limited access".

**`content/certifications/cja-developer-expert/persistence-and-binding.html`**
- CRT-LR3.20 language (also credit-in-the-wrong-place.html, journey-visualizations.html, diagnosis-method.html): "two knobs"; "paint the whole session"; "The cross-channel part is free"; "look down / look up" → "two settings"; "apply to the whole session"; "comes automatically"; "check downstream / check upstream".

**`content/certifications/cja-developer-expert/platform-foundations.html`**
- CRT-G.3 legal (also stitching.html, ids-and-stitching.html): "The exam question "which field is persistent and which is transient?" is answered by one test" → No exact practice match (e610-1#48 is the nearest topic). Fix: drop "the exam question".
- CRT-LR3.16 language D2 (also retention-backfill-latency.html): "store tills"; "till file" → "store point-of-sale (POS) systems"; "POS file".
- TECH.3 broken: "AAID, ECID, AACUSTOMID" -> `https://experienceleague.adobe.com/en/docs/analytics-platform/using/compare-aa-cja/aaid-ecid…" → Use `https://experienceleague.adobe.com/en/docs/analytics-platform/using/compare-aa-cja/cja-aa-comparison/aaid-ecid-adc`.

**`content/certifications/cja-developer-expert/query-service-qa-scripts.html`**
- CRT-LR3.23 language: "with more detail than \d" → Delete "with more detail than \d".

**`content/certifications/cja-developer-expert/retention-backfill-latency.html`**
- CRT-F5.3 wrong: "These totals add up Adobe's per-hop guardrails; Adobe does not publish an end-to-end figure." → VERIFIED as CRT-F3.2.
- CRT-LR3.14 language: "SLT" → "within 90 minutes" (state the target directly).

**`content/certifications/cja-developer-expert/sessions-segments-and-labels.html`**
- CRT-LR3.2 wrong: "(study tip: Adobe documents that bot detection only flags events, and that filtering happens in the datastream or ..." → "Bot detection in the datastream only flags events; the Simple Bot Detection derived field can also flag them."
- CRT-LR3.4 broken: "`<h3>The result</h3>` ... `<h3>The result</h3>`" → Delete the first heading, or move the Ravi paragraph into step 6.

**`content/certifications/cja-developer-expert/stitching.html`**
- CRT-LR3.25 language: "Only when graph linking rules ... does the last authenticated user win" → "With graph linking rules ..., the last authenticated user wins." Move the parenthetical to its own sentence or remove it.

**`content/certifications/cja-developer-expert/substring-and-derived-fields.html`**
- TECH.4 broken (also derived-fields.html): "Derived fields" -> `https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-dataviews/derived-fields/der…" → Merged: CRT-F3.3, CRT-F5.4 (two files). Fix: Use `https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-dataviews/derived-fields` in both files.

**`content/certifications/cja-developer-expert/usage-and-licensing.html`**
- CRT-F6.1 wrong: "By data center: U.S. Azure about 500 billion, Amsterdam about 200 billion, U.S. AWS about 30 billion, others 25 billion" → VERIFIED: guardrails page figures.
- CRT-LR3.30 language: "deleted rows leave reportable rows" → "deleted rows no longer count as reportable rows".

**`content/certifications/cja-developer-expert/what-a-data-view-is.html`**
- CRT-F5.1 wrong: "A connection can feed many data views: up to 500 to 1,000 per connection, depending on the package, and 2,000 per organi…" → VERIFIED: guardrails page, 5,000 per organization (raised from 2,000, Oct 2026).

**`content/certifications/cja-developer-expert/workspace-basics.html`**
- CRT-G.6 legal (also business-question-to-components.html, datasets-and-schema-paths.html, building-a-connection.html, exam-day.html, exam-day.html): "Exam questions in this objective look the same: a business problem, then four answer options ... Usually two options mea…" → No practice entry matched. Fix: describe the objective, never what exam items contain.
- TECH.5 broken: "Date ranges" -> `https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-components/date-ranges/overview…" → Use `https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-components/cja-date-ranges/overview`.

**`content/certifications/cja-developer-professional/attribution.html`**
- CRT-LR2.4 rule (also dule-labels-and-policies.html, segments-across-data-sources.html, finding-component-labels.html, queries-for-data-quality.html): "greyed out at Reporting window" / "(grey bar)" / "the query is cancelled" → "grayed out", "gray bar", "canceled"
- CRT-LR2.13 language D2 (also ids-and-stitching.html, other-component-settings.html, persistence.html, finding-component-labels.html): "tick Set attribution" → "select Set attribution"

**`content/certifications/cja-developer-professional/business-question-to-components.html`**
- CRT-LR2.21 language: "Four people, one week." (cards: Asha, Ravi, Meera, John)" → Replace Ravi and Meera with two new shopper names, for example Kabir and Sara.
- TECH.6 broken: "Calculated metric templates" -> `https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-components/calc…" → Use `https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-components/cja-calcmetrics/default-calcmetrics`.

**`content/certifications/cja-developer-professional/commonly-confused.html`**
- CRT-LR2.19 language: "\"Orders based on loyalty tier\": what follows \"based on\" is the breakdown, so profile." → "Tell them apart: No Person ID and aggregated numbers: summary. One row per thing that happened to a person: event."

**`content/certifications/cja-developer-professional/derived-fields.html`**
- CRT-LR2.11 language (also fields-into-components.html, other-component-settings.html, where-to-configure-what.html, ingestion-methods.html, queries-for-data-quality.html, previewing-data.html, persistence.html, numbers-to-know.html, ingestion-anomalies.html): "on the fly" / "Out of the box" / "removed for good" / "going forward" / "end of the road" / "a handful of" / "one-off" /…" → "at report time" / "By default" / "removed permanently" / "only for new data" / "the final destination" / "a few" / "single" / "depend on one of these numbers" / "Normal states" / "Use" / "remember" / "A useful detail"

**`content/certifications/cja-developer-professional/dimensions-and-metrics-in-workspace.html`**
- CRT-F4.1 wrong: "Which four groups of factors does it show?" ... "Query, network, browser and project factors, each against Adobe's guide…" → Merged: CRT-LR2.6. Fix: Question: "Which three groups of factors does it show?" Answer: "Network, browser and project factors, each against Adobe's guideline."

**`content/certifications/cja-developer-professional/dule-labels-and-policies.html`**
- CRT-LR2.5 rule: "labels are applied in AEP, at the schema" → Line 28: "Adobe Experience Platform (AEP) documentation now rarely uses that name"; line 104: "AEP enforces policies automatically".

**`content/certifications/cja-developer-professional/fields-into-components.html`**
- CRT-G.2 legal (also components-tab-and-component-id.html): "Add a new field to the schema", "create a new event in the implementation" or "ask developers to send a new variable" ar…" → No practice entry matched. Fix wording as suggested.

**`content/certifications/cja-developer-professional/glossary.html`**
- CRT-F4.4 wrong: "81 terms, A to Z, each explained in one or two lines." → Merged: CRT-LR2.8. Fix: "80 terms, A to Z, each explained in one or two lines."

**`content/certifications/cja-developer-professional/ids-and-stitching.html`**
- CRT-G.8 legal (also stitching.html, wrong-people-and-session-counts.html): "Identity graph for cookie 12345 jane.doe@gmail.com tom.smith@gmail.com" → Worse than reported: the figure reuses the identifiers of practice entry e610-1#48 (two Gmail names and cookie 12345), in three lessons. Legal, high. Change names, domain (example.com) AND the cookie ID, in all three figures.

**`content/certifications/cja-developer-professional/ingestion-anomalies.html`**
- CRT-F4.2 wrong: "Which standard dimension tells you which dataset each event came from?" ... "Platform Dataset ID. Break any count down b…" → Replace "Platform Dataset ID" with "Dataset ID" on all three lines.
- CRT-F4.3 wrong: "No, unless partial ingestion was enabled and errors stayed under the threshold. A failed batch is a terminal state; corr…" → Merged: CRT-LR2.7. Fix: "No. A Failed batch writes nothing to the dataset. With partial ingestion under the threshold, the batch would not have failed. Correct and resubmit."
- CRT-LR2.16 language: "Retained out of master" / "have data written to master" / "Promotion hit an error and is being retried" → "written to the dataset" / "Writing the batch to the dataset hit an error and is being retried"

**`content/certifications/cja-developer-professional/ingestion-methods.html`**
- CRT-LR2.12 language D2 (also latency-and-data-availability.html): "store tills that export a file each night" → "store cash registers that export a file each night" (and "register file" elsewhere)

**`content/certifications/cja-developer-professional/latency-and-data-availability.html`**
- CRT-F3.2 wrong: "These totals add up Adobe's per-hop guardrails; Adobe does not publish an end-to-end figure." → VERIFIED: source connector latency table, <3.75 h and <7 h.
- CRT-LR2.9 language: "Ingestion may take up to 4 hours." → "The data lake to CJA hop takes up to 4 hours, so up to 5 hours in total."
- CRT-LR2.15 language (also ids-and-stitching.html, dule-labels-and-policies.html, where-schemas-and-datasets-live.html, vocabulary-of-aep-and-cja.html, business-question-to-components.html, where-to-configure-what.html, what-a-connection-needs.html): "within the 90-minute SLT" / "not contractual SLAs" / "Analytics MCP servers" / "ML-assisted" / "VRS = data view" / "AOV"…" → "within the 90-minute service level target" / "not contractual service level agreements" / "AI assistants that connect through MCP (Model Context Protocol)" / "assisted by machine learning" / "virtual report suite = data view" / "average order value" / "Real-T…

**`content/certifications/cja-developer-professional/numbers-to-know.html`**
- CRT-LR2.20 language: "in 13 groups, in the order the lessons teach them" → "in 13 groups, roughly in lesson order", and rename the second group "Data quality checks"

**`content/certifications/cja-developer-professional/other-component-settings.html`**
- CRT-LR2.2 rule (also where-schemas-and-datasets-live.html, fields-into-components.html, building-a-connection.html, your-first-data-view.html): "Two links to earlier lessons." / "Links to earlier lessons" / "Section 5 covers them." / "(Section 2)" / "It is big enou…" → 2.5: "Two more facts about No value options." 5.4 step label: "The rest of the left rail". 2.2: "They are set in AEP and are read-only here." 1.5 table: "Then components and settings". 2.1: "It holds many settings. For now, know that it is the third tab, and w…
- CRT-LR2.10 language: "Check the setmap picture." → "Check the picture in part 2."
- CRT-LR2.17 language (also your-first-data-view.html): "Metric formatting can not be overridden" / "Connection can then not be deleted." → "Metric formatting cannot be overridden" / "The connection then cannot be deleted."

**`content/certifications/cja-developer-professional/what-a-connection-needs.html`**
- CRT-F3.1 wrong: "Profile and lookup data have no timestamps, but are kept for the same period." and "There is nothing to set per dataset:…" → Line 100: "Based on <b>event dataset timestamps</b>, and applies to event datasets only. Profile and lookup data have no timestamps." Line 102: "<b>No rolling data window setting exists for profile or lookup datasets.</b> The window does not apply to them."
- CRT-LR2.1 rule (also _index.html): "Section 2 started with a finished connection. Now go back one step." → 1.1: "Indigo Loom's data sits in Adobe Experience Platform (AEP) as datasets: ..." (drop the first two sentences). Exam page: "Section 1 shows how that connection is built. Section 2 then turns it into data views."

**`content/certifications/cja-developer-professional/where-to-configure-what.html`**
- CRT-LR2.18 language: "If you need" / "Needed in Flow, Fallout, Cohort table or Histogram" → "A metric in Flow, Fallout, Cohort table or Histogram"

**`content/certifications/cja-developer-professional/your-first-data-view.html`**
- CRT-G.1 legal (also what-a-data-view-is.html): "answer options written with AA thinking are often the wrong ones: "create a second connection", "change the timestamp wi…" → No practice entry matched. Still fix: a quoted option set reads as a remembered exam item.
- CRT-LR2.3 rule (also attribution.html, dule-labels-and-policies.html): "Now let's build them." / "Here is the map we will walk through." / "We will build Priya's data view first" / "in our sto…" → "Now build them." / "Here is the map of the steps below." / "Build Priya's data view first" / "in this story" / "measure your sites or apps"
- CRT-LR2.14 language D2: "Come back to this part when you revise." → "Come back to this part when you review."


### credits.html

**`content/credits.html`**
- ROOT.2 wrong: "Two screenshots in the Mobile SDK guide, the Mobile Core and the Consent for Edge Network extension settings, come from …" → Merged: AMS-G.1, MSM-G.1. credits.html line 24. Fix: "Two screenshots, the Consent for Edge Network extension settings in the Mobile SDK guide and the Mobile SDK migration guide, come from the AdobeDocs repository…
- ROOT.3 wrong: "The product screenshots in the certification guides, the Web SDK migration guide and the Adobe Experience Platform Mobil…" → Merged: AWS-G.6. credits.html line 11. Fix: "The product screenshots in the certification guides and the four Web SDK and Mobile SDK guides are Adobe's."


### mobile-app-basics

**`content/mobile-app-basics/android-kotlin-and-studio.html`**
- MAB-F.4 wrong: "Code is written there, the app is built there, and it is signed and uploaded to the store from there." → "Code is written there, and the app is built and signed there. The finished file is then uploaded in the Google Play Console."
- MAB-LR.5 rule D2 (also debug-and-release.html, dependency-managers.html, simulator-and-device.html, webview-and-hybrid.html, what-a-build-is.html, ios-swift-and-xcode.html, react-native-and-flutter.html, reading-enough-code.html, screens-not-pages.html, where-your-job-ends.html): "Build type, flavour and variant"; "Little optimisation, so it compiles fast and runs slowly." → flavor, optimization/optimized/optimizes/unoptimized, behavior, color, recognize/recognizing, labeled, pretense, Practicing, memorizing, centers/center, programs, Initializing; label "App behavior"; "toward".
- MAB-LR.22 language (also ios-swift-and-xcode.html, how-mobile-apps-are-built.html, react-native-and-flutter.html, what-a-build-is.html): "a class that extends Application, with the startup work in its onCreate method"; "part of the function's real name"; "co…" → "a block of code that Android runs first, called the Application class"; "part of the command's real name"; "and Assurance, Adobe's tool for watching what an app sends"; "Sealed file"

**`content/mobile-app-basics/dependency-managers.html`**
- MAB-F.2 wrong: "Adobe's example uses 3.+, which means the newest release of version three. That is a reasonable default and not the stri…" → "Adobe's example uses 3.+, the newest release of version three, only to keep it short. Adobe advises against moving versions in a production app, so ask for a fixed bill of materials version, raised deliberately."

**`content/mobile-app-basics/how-a-release-reaches-people.html`**
- MAB-F.8 wrong: "This is why app version belongs on everything, and it arrives automatically on every lifecycle event without anybody ask…" → "This is why app version belongs on everything. It already arrives automatically on every launch event, without anybody asking." (Words entry: "It arrives on every launch event automatically.")
- MAB-LR.4 rule (also screens-not-pages.html, simulator-and-device.html, webview-and-hybrid.html, what-a-build-is.html): "Tag publish &#8212; everyone, within the hour"; "Code &#8212; the long road" → Replace each with a colon: "Tag publish: everyone, within the hour"; "Code: the long road"
- MAB-LR.15 language: "What follows is not a switch being thrown. It is a curve."; "a rejection over something unrelated to your work restarts …" → "What follows is not everyone at once. It is a curve."; "starts the wait again"

**`content/mobile-app-basics/how-mobile-apps-are-built.html`**
- MAB-LR.21 language (also android-kotlin-and-studio.html, react-native-and-flutter.html, dependency-managers.html, debug-and-release.html, reading-enough-code.html, webview-and-hybrid.html): "catch up"; "fall out of date"; "start on Monday"; "fall behind"; "second-guessing"; "the difference bites"; "Nothing err…" → "add support"; "become wrong"; "start at once"; "be slower than"; "doubting"; "causes problems"; "Nothing shows an error"; "count too high"; "fix it"; "read it and compare it with"; "looking longer will not help"; "browser controls"; "is still needed"

**`content/mobile-app-basics/ios-swift-and-xcode.html`**
- MAB-F.1 wrong (also what-a-build-is.html, how-a-release-reaches-people.html): "Turning a setting on, changing a datastream, or adjusting the tag property reaches installed apps within minutes and nee…" → "Turning a setting on, changing a datastream, or adjusting the tag property needs no release. Each installed app picks it up the next time it starts from cold." (Figure label: "no release, picked up at the next app start". Caption: "Configuration arrives at th…
- MAB-F.3 wrong: "Declining the prompt withholds the advertising identifier. That matters for install attribution and for measuring paid c…" → Merged with BASICS-G.1; use one sentence. Fix: "Declining the prompt withholds the advertising identifier, and Apple's rules then forbid tracking that person across other companies' apps and websites with an…
- MAB-F.9 wrong: "It is also why searching the code for the bare word initialize often finds nothing useful." → Delete the sentence, or: "Searching the code for MobileCore.initialize finds the line that starts the SDK."
- MAB-LR.3 rule (also react-native-and-flutter.html): "everything else this guide implements continue exactly as before"; "Everything you need for an implementation like this …" → "everything else a Mobile SDK implementation sends continues exactly as before"; "Everything a standard implementation needs has been supported for years"
- MAB-LR.10 language: "all leave the building by the same route"; "There is no fast lane for small changes"; "worth learning by heart"; "typed …" → "all reach the phone by the same route"; "There is no quicker route for small changes"; "worth remembering"; "typed quickly"; "ask for more consent than it needs"

**`content/mobile-app-basics/react-native-and-flutter.html`**
- MAB-LR.6 rule (also debug-and-release.html, where-your-job-ends.html): "<h2>1. The language your tracking is written in</h2>"; "<b>1. Optimisation changes timing.</b>"; "<b>1. The Environment …" → Drop the numerals: "<h2>The language your tracking is written in</h2>", "<b>Optimization changes timing.</b>", "<b>The Environment File ID.</b>"

**`content/mobile-app-basics/reading-enough-code.html`**
- BASICS-G.2 legal (also credits.html): "`var xdmData : [String: Any] = ["eventType" : "SampleXDMEvent", "sample": "data"]`" → Change the sample values to the site's own (for example `"eventType" : "commerce.productViews"`, `"page": "product"`) so the samples are no longer copies. Alternatively, credit the samples and widen the credits sentence to "screenshots and code samples".
- MAB-LR.1 wrong: "A name followed by brackets, such as sendEvent(...). Something is being done." → "A name followed by round brackets ( ), such as sendEvent(...)."
- MAB-LR.9 language: "That is not your call. Whether it is efficient or well structured is a developer's judgment, and offering one costs you …" → "That is not your decision. ... and offering one makes people trust you less, not more."

**`content/mobile-app-basics/screens-not-pages.html`**
- MAB-LR.12 language (also the-app-lifecycle.html): "can be hooked"; "Analytics has hooked onto both ends"; "So the SDK hangs on different moments instead"; "carry on the sa…" → "and tracking can start there"; "Analytics has measured both ends"; "So the SDK uses different moments instead"; "continue the same session"; "the last moment the platform reports"
- MAB-LR.16 language: "A tracking plan that says “fire a screen view for each screen” has not made it."; "Comparing like with like is a differe…" → "has not made that decision."; "Comparing the same metric on both sides is different"
- MAB-LR.17 language: "They look alike in a report and behave differently in real use, which is why pressing back sends nothing" → "Screens and pages look alike in a report and behave differently, which is why pressing back sends nothing and two session numbers never agree." (142)

**`content/mobile-app-basics/simulator-and-device.html`**
- MAB-LR.13 language: "A debug build on a real phone is only half the requirement. A release build on a simulator is the other half missing." → "You need both: a release build, and a real phone. Either one alone is not enough."
- MAB-LR.14 language D2 (also debug-and-release.html, where-your-job-ends.html): "so you understand the room"; "never in a lift or a basement car park"; "gets passed round the office"; "the worst moment…" → "so you understand the people in the meeting"; "never in an elevator or an underground parking garage"; "gets shared around the office"; "agree on a boundary"

**`content/mobile-app-basics/the-app-lifecycle.html`**
- MAB-F.5 wrong: "Off screen, still in memory. Somebody took a call or locked the phone. Coming back is a warm start and is nearly instant…" → "Coming back is nearly instant, because nothing has to be rebuilt."

**`content/mobile-app-basics/webview-and-hybrid.html`**
- MAB-F.6 wrong: "Or the app can put it directly into the page once the page has loaded." → "The app adds its ECID to the web address the WebView loads. The Web SDK on the page reads it automatically on its first request and uses it instead of creating its own."
- MAB-F.7 wrong: "The identity has to be passed into every WebView, not just the first, because each one is a fresh browser." → "The identity has to be passed into every WebView, not just the first, because the value passed in expires after five minutes."

**`content/mobile-app-basics/what-a-build-is.html`**
- MAB-LR.11 language: "from somebody being completely straight with you"; "has already left the building"; "this page buys you"; "in the same b…" → "from somebody being completely honest with you"; "has already left the printer"; "this page gives you"; "at the same time"; "it saves a full day that two people would spend looking for a fault"

**`content/mobile-app-basics/where-your-job-ends.html`**
- MAB-LR.2 wrong: "prose: "Because they belong to both sides, they are the three things that never get written down." Figure: "the three th…" → SVG title: "Two territories, and the three things that belong to both"
- MAB-LR.18 language: "most mobile implementations fail at the seam rather than on either side of it"; "The seam is small." → line 42: "The seam, the place where the two sides join, is small."; description: "fail where the two sides meet rather than on either side"
- MAB-LR.19 language: "Nobody writes this line down. Then everybody finds it under pressure" → "Nobody writes down where your work stops and the developer's starts. Teams discover it during a crisis, the worst moment to agree on it."
- MAB-LR.20 language: "All of which reduces to one position worth taking early and holding"; "Your four before raising their one" → "So take one position early and keep it"; "The four places on your side, before raising the one on theirs"


### mobile-sdk-migration

**`content/mobile-sdk-migration/_index.html`**
- MSM-F1.5 wrong: "`where: "Adobe's servers"` … `- t: "Moves the ECID into the identity map"`" → Drop that task from the Edge Network column, or change it to "Reads the ECID from the identity map".
- MSM-LR1.4 rule: "`s: "11–12"`" → `s: "11, 12"`

**`content/mobile-sdk-migration/01-understand-what-is-changing.html`**
- MSM-F1.7 wrong: "so returning users are not counted as new. The one exception: if the user had opted out in the old version" → "so returning users are normally not counted as new. Exceptions: users who had opted out, and apps that counted visitors by a custom or legacy Analytics ID (step 3)."
- MSM-LR1.1 rule: "Three things change when an app moves to the Edge Network: how it sends, where the data lands, and how lifecycle is coun…" → "Three things change when an app moves to the Edge Network: how it sends, where data lands, and how lifecycle is counted. One thing does not: your report suite." (159)
- MSM-LR1.10 language (also _index.html): "so the reports carry on without a break" → "so the reports continue without a break"
- MSM-LR1.11 language (also 11-move-the-logged-in-id.html): "The Experience Cloud ID (ECID) on each phone moves across by itself on the first launch of the new version" → "The new SDK keeps the Experience Cloud ID (ECID) on each phone automatically on the first launch"

**`content/mobile-sdk-migration/02-find-out-which-sdk-the-app-has.html`**
- MSM-LR1.21 language (also 03-take-inventory.html, 08a-replace-the-old-sdk-ios.html): "with names starting AEP on iOS" / "Keys starting &&" / "Remove every pod starting ACP" → "names starting with AEP" / "Keys starting with &&" / "every pod starting with ACP"

**`content/mobile-sdk-migration/04-create-the-schema-and-the-dataset.html`**
- MSM-LR1.2 rule: "One ExperienceEvent schema with three Adobe field groups and one of your own, then a dataset made from it. The fields co…" → "...The fields come from the inventory, not a blank page." (160)
- MSM-LR1.6 rule: "Leave the Profile switch off unless your organisation uses Real-Time Customer Profile." → "organization"

**`content/mobile-sdk-migration/06-create-the-datastream.html`**
- MSM-F1.6 wrong: "choose the schema from step 4 as the event schema." → "choose the schema from step 4 as the Mapping Schema."
- MSM-LR1.20 language: "Users who update now appear in one suite and users who have not in another" → "Users who update appear in one suite and users who have not updated appear in another"

**`content/mobile-sdk-migration/07-update-the-mobile-tag-property.html`**
- MSM-F1.4 wrong (also 15-retire-the-old-path.html): "(07) "The Adobe Analytics extension, and the Identity extension, exactly as they are." (15) "remove the Adobe Analytics …" → (07) "The Adobe Analytics extension and the Mobile Core settings, exactly as they are." (15) "remove the Adobe Analytics extension from the tag property."

**`content/mobile-sdk-migration/08-replace-the-old-sdk.html`**
- MSM-LR1.3 rule: "The first step a developer does. Take the old SDK out completely, put the current one in, and start it with one call." → "The first developer step. Remove the old SDK completely, add the current one, and start it with one call. What to put in the ticket, and how to check it." (153)

**`content/mobile-sdk-migration/08a-replace-the-old-sdk-ios.html`**
- MSM-LR1.5 rule (also 08b-replace-the-old-sdk-android.html, 08c-replace-the-old-sdk-react-native.html, 08d-replace-the-old-sdk-flutter.html): "How do I tell the generations apart?" → "How are the generations different?"
- MSM-LR1.8 language: "What is Xcode showing them?" → "What is Xcode?"
- MSM-LR1.9 language D2: "From the core package, tick AEPCore, AEPLifecycle and AEPSignal." → "From the core package, select AEPCore, AEPLifecycle and AEPSignal."

**`content/mobile-sdk-migration/08b-replace-the-old-sdk-android.html`**
- MSM-LR1.7 rule: "It is version 1.x of the SDK, and it is recognised by the MobileCore.start call." → "recognized"
- MSM-LR1.12 language: "Replace it with the exact BOM version your team has tested, such as sdk-bom:3.x.y, and move it on purpose." → "...and change it only when your team chooses to upgrade."

**`content/mobile-sdk-migration/09-register-the-edge-extensions.html`**
- MSM-LR1.19 language: "The full name for Edge Identity keeps it apart from the old Identity extension." → "The full name separates Edge Identity from the old Identity extension."

**`content/mobile-sdk-migration/10-replace-trackstate-and-trackaction.html`**
- MSM-LR1.18 language: "An action carries web.webInteraction, so Analytics counts it as a link, as trackAction was." → "so Analytics counts it as a custom link, as trackAction was."

**`content/mobile-sdk-migration/11-move-the-logged-in-id.html`**
- MSM-F1.1 wrong: "`identityMap.addItem(item: item, withNamespace: "CustomerID")`" → `identityMap.add(item: item, withNamespace: "CustomerID")`
- MSM-F1.2 wrong: "`const item = new IdentityItem("cust-8842190");` and `IdentityItem item = new IdentityItem("cust-8842190");`" → RN: `new IdentityItem("cust-8842190", AuthenticatedState.AUTHENTICATED, false)` (and import `AuthenticatedState`); Flutter: `IdentityItem("cust-8842190", AuthenticatedState.AUTHENTICATED, false)`.

**`content/mobile-sdk-migration/12-carry-consent-across.html`**
- MSM-LR1.13 language: "it is only called again when the user changes their mind." → "when the user makes a different choice."

**`content/mobile-sdk-migration/14-release-then-prove-parity.html`**
- MSM-G.2 wrong: "Set Include to Visit, then add App ID with contains and the version number." → Use a crop that shows "Visits" in the Include dropdown, or change the note to "Change Include from Visitors to Visit, then add App ID with contains and the version number."

**`content/mobile-sdk-migration/15-retire-the-old-path.html`**
- MSM-F1.3 wrong: "Disable the processing rules that read the old context data keys. Disable rather than delete, so they can be read later." → "Delete the processing rules that read the old context data keys. View History keeps the old rule set, so they can be read or restored later."
- MSM-LR1.14 language: "for newer apps it simply shortens the tail." → "for newer apps it only ends the old path sooner."
- MSM-LR1.15 language: "The processing rules are deleted on release day, as a tidy-up. ... Rules come out last" → "...deleted on release day, to clean up the setup. ... Remove the rules last"
- MSM-LR1.16 language D2 (also 01-understand-what-is-changing.html): "Agree a threshold with the report users" / "Agree these three things before step 2" → "Agree on a threshold with the report users" / "Agree on these three things before step 2"
- MSM-LR1.17 language: "Watch old app versions fade, and switch the old path off only when their share is too small to matter." → "Watch the share of old app versions fall, and switch the old path off only when it is too small to matter. v4 apps and newer apps are retired in different ways." (160)

**`content/mobile-sdk-migration/kb/consent.html`**
- MSM-LR2.10 language: "That is usually the app's own consent screen, not the SDK, which is why it has to be asked." → "That is usually the app's own consent screen, not the SDK, so ask the developer."

**`content/mobile-sdk-migration/kb/contextdata.html`**
- MSM-LR2.8 language (also edge-path.html): "Context data is a flat bag of keys that only processing rules understand." → "Context data is a flat list of keys that only processing rules understand." (edge-path: "context data, a flat list of keys.")

**`content/mobile-sdk-migration/kb/datastream.html`**
- MSM-LR2.11 language: "The app only knows the Edge Network." → "The app sends only to the Edge Network."

**`content/mobile-sdk-migration/kb/edge-path.html`**
- MSM-F2.3 wrong: "The cost of Edge Bridge is what reaches the dataset: context data, a flat bag of keys." → "The cost of Edge Bridge is the dataset. It sends context data, which the dataset cannot store until someone maps it to XDM with Data Prep." Description: "it leaves the dataset empty until someone maps the data to XDM."
- MSM-LR2.7 language: "and keep that mapping in step with every app release." → "and update that mapping with every app release."
- MSM-LR2.9 rule: "and plan the rewrite for the next one, the same way processing rules are a fallback on the web." → "and plan the rewrite for the next one."

**`content/mobile-sdk-migration/kb/glossary.html`**
- MSM-LR2.19 language: "The extension that sends straight to Adobe Analytics, the path being left" → "the old path this migration replaces"

**`content/mobile-sdk-migration/kb/identity.html`**
- MSM-LR2.6 language: "Use the same name as the old identifier type, so the data lines up." → "so old and new data match."

**`content/mobile-sdk-migration/kb/lifecycle.html`**
- MSM-LR2.5 language: "Sessions are worked out at reporting time instead." → "Sessions are calculated at reporting time instead."

**`content/mobile-sdk-migration/kb/long-tail.html`**
- MSM-LR2.12 language: "phones with updates switched off, and phones that are opened twice a year." → "and apps that are opened twice a year."
- MSM-LR2.13 language: "chart the share of visits from old SDK versions each month, using App ID." → "chart the share of visits from old app versions each month, using App ID."
- MSM-LR2.20 language (also release-path.html): "phones with updates switched off" / "why the old path cannot be switched off on release day" → "phones with automatic updates disabled" / "cannot be retired on release day"

**`content/mobile-sdk-migration/kb/parity.html`**
- MSM-LR2.2 rule: "Parity means the new version reports the same behaviour as the old one." → "the same behavior as the old one."

**`content/mobile-sdk-migration/kb/processing-rules.html`**
- MSM-LR2.14 language: "In this migration they do two jobs at once: nothing for the new version, everything for the old ones." → "In this migration the new version does not use them, but the old versions still need every one."

**`content/mobile-sdk-migration/kb/release-path.html`**
- MSM-LR2.21 language: "use a phased release where the store offers one" → "use a phased release (the update reaches a few users first) where the store offers one"

**`content/mobile-sdk-migration/kb/retire.html`**
- MSM-F2.1 wrong (also processing-rules.html): "Then disable the processing rules that read the old context data. Disable rather than delete, so anyone can still see ho…" → retire.html: "Then delete the processing rules that read the old context data. View history keeps a snapshot of every earlier rule set, so anyone can still see how old data was built." processing-rules.html: "then delete them."
- MSM-LR2.3 rule D2: "Doing it the other way round is the common failure. ... there is no way to fill them afterwards." → "Doing it in the opposite order is the common failure. ... there is no way to fill them later."
- MSM-LR2.17 language: "If something unexpected appears, adding the extension back restores them." → "adding the extension back restores their data."
- MSM-LR2.18 language: "Put the date in the calendar when the threshold is reached, not when the release ships." → "Set the retirement date when the threshold is reached, not on release day."

**`content/mobile-sdk-migration/kb/tag-property.html`**
- MSM-F2.2 wrong: "The old versions read the Analytics extension&rsquo;s settings from it: the report suite, the tracking server, the timeo…" → "The old versions read the Analytics extension&rsquo;s settings from it: the report suite and the tracking server."
- MSM-LR2.16 language: "the report suite, the tracking server, the timeout." → "the report suite, the tracking server, the session timeout."

**`content/mobile-sdk-migration/kb/validation.html`**
- MSM-LR2.4 rule: "It proves the event fitted the schema." → "It proves the event matched the schema."
- MSM-LR2.15 language (also parity.html): "It proves the screen became a page view, the action became a link, and each slot reached its eVar." → "the action became a link-tracking hit"

**`content/mobile-sdk-migration/kb/which-sdk.html`**
- MSM-LR2.1 rule: "v4, v5 and the current SDK, how to tell them apart in the code, and what each one costs to leave." → "v4, v5 and the current SDK: how to tell them apart in the code, and how much work it takes to leave each one for the Edge Network." (131)


### mock-tests

**`content/mock-tests/_index.html`**
- ROOT.6 legal: "Nothing about you is stored. There are no accounts and no past scores" → "Your answers and scores are not stored. There are no accounts and no past scores"
- ROOT.18 language (also single.html): "questions drawn from each exam section in its official share" → "questions from each exam section in the same proportion as the real exam"


### web-sdk-migration

**`content/web-sdk-migration/01-understand-what-s-changing.html`** **LIVE**
- WSM-LR1.4 wrong: "that each event is built in the browser, sent once to the Edge, and routed from there" → "that each event leaves the browser once, is assembled at the Edge, and is routed from there"
- WSM-LR1.16 language (also 08-map-your-variables.html, 10-handle-consent.html): "Enrich (geo, UA)"; "Group 1 · OOTB / standard variables"; "your CMP"; "the GDPR-friendly default"; "IAB TCF ... passing …" → "Enrich (location, browser)"; "Group 1 · standard variables"; "your consent tool (CMP)"; "IAB TCF (the industry consent standard) ... passing its consent string"

**`content/web-sdk-migration/02-take-inventory.html`** **LIVE**
- WSM-LR1.6 rule (also 10-handle-consent.html, references.html): "What to catalog — eVars, props, events, plugins, doPlugins — before"; "in the Web SDK — gating the event queue with your…" → "What to catalog (eVars, props, events, plugins, doPlugins) before..."; "...in the Web SDK, where your consent tool gates the event queue, when..."; "Adobe Web SDK Migration: References"
- WSM-LR1.10 rule D2 (also 08-map-your-variables.html, 03-create-the-schema.html, 05-create-the-datastream.html, _index.md, 09-build-the-send-event-rule.html): "Catalogue the things that hide"; "Every value you catalogued"; "time-series behaviour"; "CJA licence"; "region, city and…" → "Catalog", "cataloged", "behavior", "license", "postal code"
- WSM-LR1.20 language: "Note downstream consumers, Data Feeds, Data Warehouse, Report Builder"; "Most of your config, classifications, marketing…" → "Note downstream consumers: Data Feeds, Data Warehouse..."; "Most of your configuration (classifications, marketing channels, processing rules, segments) is report-suite-side"

**`content/web-sdk-migration/03-create-the-schema.html`** **LIVE**
- WSM-F1.6 wrong: "The new schema opens with an empty structure tree, class shown as Experience Event." → "The new schema opens with only the class's own fields, such as `_id`, `timestamp` and `identityMap`, class shown as Experience Event."
- WSM-F1.7 wrong: "a schema built in the wrong sandbox isn't movable, you recreate it." → "a schema built in the wrong sandbox has to be copied across or recreated."
- WSM-LR1.8 rule (also 10-handle-consent.html): "How to build the XDM schema your Web SDK data must map to when migrating Adobe Analytics from AppMeasurement." → "How to build the XDM schema your Web SDK data must map to when migrating Adobe Analytics away from AppMeasurement." (step 10: see finding 6, which also lengthens it)
- WSM-LR1.12 rule (also 09-build-the-send-event-rule.html, 11-validate-the-payload.html): "the Profile lock in the next step"; "Field groups come next."; "the payload you just assembled"; "is the next step" → "the Profile lock in step 4"; "Field groups are added in step 4."; "the payload you built in step 8"; (figure: see finding 2)
- WSM-LR1.21 language: "Get it wrong and you're knocking down load-bearing walls after move-in"; "so leave that door shut" → "Get it wrong and you rebuild the schema after data has arrived"; "so leave Profile off"
- WSM-LR1.22 language: "Confirm your sandbox at the top of the screen before creating anything, a schema built in the wrong sandbox isn't movabl…" → "Confirm your sandbox at the top of the screen before creating anything. A schema in the wrong sandbox cannot be moved; you recreate it."

**`content/web-sdk-migration/04-add-field-groups-and-create-the-dataset.html`**
- WSM-G.2 wrong: "Once a schema is enabled for Profile and ingests data it <b>locks permanently</b>" → Use the merged wording in WSM-F2.7. Fix: "Once a schema is enabled for Profile and saved, it <b>locks permanently</b>"

**`content/web-sdk-migration/05-create-the-datastream.html`** **LIVE**
- WSM-LR1.23 language: "because the moment a test page fires, that data is real, and a datastream aimed at production silently pollutes the numb…" → "...never your live ones. Test data is real data, and a datastream aimed at production adds it to the numbers your business watches."; "Create three: Dev, Staging, Production."
- WSM-LR1.24 language: "you can't un-collect it"; "Live numbers tick up when only your QA team is testing." → "you cannot remove it"; "Live numbers rise when only your QA team is testing."

**`content/web-sdk-migration/06-install-configure-the-web-sdk-extension.html`** **LIVE**
- WSM-LR1.25 language: "you loaded several scripts, AppMeasurement, the Visitor API, sometimes at.js, each its own download"; "You'll retire it …" → "you loaded several scripts (AppMeasurement, the Visitor API, sometimes at.js), each..."; "You remove it at decommission. Until then, never let both run..."

**`content/web-sdk-migration/07-migrate-identity-ecid.html`** **LIVE**
- WSM-F1.5 wrong: "Tick "Migrate ECID from VisitorAPI to the web SDK." → Tick **"Migrate ECID from VisitorAPI."**
- WSM-G.7 wrong: "It defaults on and needs no Client Care ticket" → "It defaults on and needs no Customer Care ticket"
- WSM-LR1.11 rule D2 (also 08-map-your-variables.html): "Tick "Migrate ECID from VisitorAPI to the web SDK.""; "the one tick box this step is about"; "Tick Adobe Analytics as th…" → "Select"; "the one checkbox"; "Select Adobe Analytics as the solution"
- WSM-LR1.17 language (also 13-roll-out-decommission.html): "avoid the identity cliff at cutover"; "Why the visitor cliff happens"; "unique visitors (cliff)" → "avoid a jump in unique visitors at cutover"; "Why unique visitors jump"; "unique visitors (a sudden jump)"
- WSM-LR1.26 language: "starts minting fresh IDs"; "the story everyone learns the hard way"; "the ECID rides across" → "starts creating new IDs"; "the mistake almost every team makes"; "the ECID is kept"
- WSM-LR1.27 language: "returning visitors get fresh IDs, unique visitors spike at cutover"; "The implementation was technically correct, identi…" → "returning visitors get new IDs, so unique visitors spike"; "The implementation was technically correct. Nobody confirmed that identity carried over."

**`content/web-sdk-migration/08-map-your-variables.html`** **LIVE**
- WSM-G.4 wrong: "Extension AEP Web SDK, type Variable, then XDM and your schema. The data object is made the same way, choosing Data inst…" → Add to the note: "Ignore the example's name; call yours XDM - Global." Or crop the Name field out.
- WSM-LR1.9 rule: "We handle the variables in five groups, because variables of the same kind map the same way." → "The variables fall into five groups, because variables of the same kind map the same way."
- WSM-LR1.28 language: "This is the heart of the migration, and where your inventory pays off"; "losing days to it. They don't ride that structu…" → "This is the main step of the migration, and it uses your inventory"; "spending days on it. They do not fit that structure"
- WSM-LR1.29 language: "map the same way, learn the pattern once per group, then it is repetition."; "They don't ride that structure cleanly, pa…" → "map the same way. Learn the pattern once per group."; "They do not fit that structure. Pass them via..."

**`content/web-sdk-migration/09-build-the-send-event-rule.html`** **LIVE**
- WSM-F1.1 wrong: "Type `web.webpagedetails.pageViews` (page views) or `web.webinteraction.linkClicks` (clicks)" → VERIFIED (hit-types): a link hit needs web.webInteraction.type (or linkType with linkName/linkURL); eventType alone does not make it one. LIVE on production.
- WSM-LR1.30 language: "The entire art of this step"; "Tags will cheerfully fire the send"; "Kill the global s object"; "Worth saying plainly"; …" → "The main task in this step"; "Tags will fire the send"; "Remove the global s object"; "This is worth saying plainly"; "Then they take different routes."
- WSM-LR1.31 language: "The property identifier looks like the same kind of dimension and arrives from the opposite direction, because only one …" → "The property identifier looks similar, but your page sends it. Country is added by the Edge."

**`content/web-sdk-migration/10-handle-consent.html`** **LIVE**
- WSM-F1.2 wrong: "Re-assert consent each page load, the extension can't read current consent on its own." → "Re-assert consent each page load, so the SDK stays in step with your consent tool."
- WSM-F1.4 wrong: "(Web SDK extension config) › defaultConsent" and "The Privacy section of the Web SDK extension, … In, Out, Pending and P…" → VERIFIED as AWS-F1.1.
- WSM-LR1.32 language: "by blocking the beacon, no consent, no script, no hit"; "in outside GDPR"; "Re-assert consent each page load, the extens…" → "by blocking the beacon: no consent, no script, no hit"; "in where GDPR does not apply"; "Set consent on each page load. The extension cannot read..."

**`content/web-sdk-migration/11-validate-the-payload.html`** **LIVE**
- WSM-LR1.2 wrong: "Layer 3, Analysis Workspace, is the next step" → "Layer 3, the dataset preview" (and aria-label "Three validation layers: browser, Edge, dataset").
- WSM-LR1.33 language: "Tip: lock to production and swap in your Dev library to test live, your session only."; "Validate both, the Debugger sho…" → "Tip: the Debugger can load your Dev library on the live site, for your browser only."; "Validate both. The Debugger shows what left; Assurance shows what landed."

**`content/web-sdk-migration/12-prove-parity.html`** **LIVE**
- WSM-LR1.3 wrong: "you run it beside the old ... side by side" / "And never run both libraries on the same page, that itself inflates the n…" → State the one method the guide intends, for example "never run both libraries on the same page sending to the same report suite."
- WSM-LR1.34 language: "proves the plumbing works"; "can sink a migration"; "normal and expected, timing, bot handling, link heuristics, so"; "i…" → "proves the setup works"; "can end a migration"; "normal (timing, bot handling, link rules), so"; "into the same prop. The Web SDK exposes it at ...; the old library uses mid."

**`content/web-sdk-migration/13-roll-out-decommission.html`** **LIVE**
- WSM-F1.3 wrong: "Decommission per validated section: disable the legacy Adobe Analytics and Experience Cloud ID Service extensions" → "Once every section is validated: disable the legacy Adobe Analytics and Experience Cloud ID Service extensions; remove residual …" In the Rollback box: "Rollback = re-publish the previous Tags library."
- WSM-LR1.36 language: "Keep your previous Tags library versions, that is your rollback, and"; "A big-bang cutover ... When something's off ... …" → "Keep your previous Tags library versions. They are your rollback."; "Switching the whole site at once. When something is wrong, every page is affected, and rollback becomes a rush"

**`content/web-sdk-migration/kb/_index.md`** **LIVE**
- WSM-LR1.7 rule (also 13-roll-out-decommission.html): "`s: "3–4"`, `s: "6–7"`, `s: "8–9"`; "Watch weeks 1–4: unique visitors (cliff)" → `s: "3, 4"` (and the same for the other two); "Watch weeks 1 to 4"
- WSM-LR2.18 rule: "Adobe Web SDK Migration — Knowledge Base" → "Adobe Web SDK Migration: Knowledge Base"

**`content/web-sdk-migration/kb/catalog.html`** **LIVE**
- WSM-F2.9 wrong: "hierN / listN / data: hierN · list1 to list3" → "hierN / listN / data: `list1` to `list3`; hierN has no data object field, only XDM `_experience.analytics.customDimensions.hierarchies.hierN`"
- WSM-LR2.1 rule: "A legacy-to-XDM lookup mapping AppMeasurement eVars, props, and events to Web SDK XDM fields." → "A lookup table that maps AppMeasurement variables, such as pageName, eVars, props and events, to their XDM fields and data object keys in the Web SDK." (150)
- WSM-LR2.32 language: "Patterns, not an exhaustive list of all 250 eVars, the pattern is the reusable knowledge." → "It shows patterns, not all 250 eVars. The pattern is what you can reuse."
- WSM-LR2.33 language: "When a value resists a clean XDM home, the data-object column is your sanctioned escape hatch." → "When a value has no clear XDM field, use the data-object column instead."

**`content/web-sdk-migration/kb/consent.html`** **LIVE**
- WSM-F2.2 wrong: "Consent doesn't persist across page loads by itself, so you re-assert it each load." → "The SDK keeps the choice in its consent cookie, but it cannot read your CMP, so re-assert it each load to keep the two in step."
- WSM-LR2.2 rule: "How consent works in the Adobe Web SDK — gating an event queue rather than a single beacon — with your CMP." → "How consent works in the Adobe Web SDK: events wait in a queue until the visitor chooses, instead of the beacon being blocked, and how to wire it to your CMP." (158)
- WSM-LR2.34 language: "New consent is a valve on a queue, events wait safely behind it until the visitor says go." → "New consent is a valve on a queue. Events wait safely behind it until the visitor agrees."
- WSM-LR2.35 language: "Three gotchas that bite ... Consent doesn't persist across page loads by itself, re-assert it each load," → Header "Three common mistakes"; "Consent does not persist across page loads by itself. Set it again on each load,"

**`content/web-sdk-migration/kb/contextdata.html`** **LIVE**
- WSM-LR2.3 rule: "The context data path in the Web SDK — sending Analytics context data through the Edge during migration." → "How the Web SDK sends your existing Analytics context data through the Edge, so your current processing rules keep working during the migration." (144)
- WSM-LR2.21 rule: "so the officers on the other side (your existing processing rules) still recognise them." → "still recognize them" (line 14); "modeled in XDM" (line 28)
- WSM-LR2.37 language: "Many mature implementations lean on s.contextData[...] ... unchanged, your existing processing rules keep firing exactly…" → "Many mature implementations depend on s.contextData[...] ... unchanged. Your existing processing rules keep working, with no rebuild."

**`content/web-sdk-migration/kb/cookies.html`** **LIVE**
- WSM-F2.1 wrong: "add the kndctr_* family to your CMP's categorisation and retire the obsolete legacy entries for migrated scopes." → Row text: AMCV "Still written by the Web SDK while ECID migration is on"; demdex "Third-party, still set by the Web SDK unless third-party cookies are turned off". Closing line: "add the kndctr_* family to your CMP's categorisation; keep AMCV and demdex while …
- WSM-LR2.4 rule: "Which cookies change with the Web SDK and how to re-teach your CMP after migrating from AppMeasurement." → "Which cookies change when you move from AppMeasurement to the Web SDK, and which entries to add to and remove from your consent manager cookie list." (148)
- WSM-LR2.22 rule: "add the kndctr_* family to your CMP's categorisation" → "categorization"
- WSM-LR2.38 language: "so your consent banner's cookie inventory needs re-teaching." → "so the cookie list in your consent management platform (CMP) needs updating."

**`content/web-sdk-migration/kb/datalayer.html`** **LIVE**
- WSM-LR2.5 rule: "How to design a data layer the Web SDK can read cleanly when migrating from AppMeasurement." → "How to design a data layer the Web SDK can read cleanly when migrating from AppMeasurement, and why single-page apps need an event-driven layer." (144)
- WSM-LR2.39 language: "is a photograph painted once at load ... An event-driven layer ... is a live broadcast, the app pushes a message" → "is a photograph taken once at load ... is a live broadcast. The app pushes a message"
- WSM-LR2.40 language: "keep your existing layer and map it, ripping out a working data layer is cost with little benefit. But fix the cheap win…" → "keep your existing layer and map it. Replacing a working data layer costs a lot and gains little. But fix the easy problems"

**`content/web-sdk-migration/kb/datastream.html`** **LIVE**
- WSM-LR2.24 rule: "It needs an Experience Platform or CJA licence." → "It needs an Experience Platform or CJA license."
- WSM-LR2.41 language: "You create three, Dev, Staging, Production, so each environment routes independently" → "You create three (Dev, Staging and Production), so each environment routes independently"
- WSM-LR2.42 language: "The tell: live metrics rise when only QA is active." → "The sign: live metrics rise when only QA is active."

**`content/web-sdk-migration/kb/edge.html`** **LIVE**
- WSM-LR2.25 rule: "on /ee/ endpoints, in two flavours." → "on /ee/ endpoints, in two kinds."
- WSM-LR2.43 language: "and finally fanned out to every service your datastream names ... Target later if you light it up." → "and finally sent on to every service your datastream names ... Target later if you turn it on."
- WSM-LR2.44 language: "Add new destinations by editing the datastream, never by bolting another tag onto the page." → "never by adding another tag to the page."

**`content/web-sdk-migration/kb/fieldgroup.html`** **LIVE**
- WSM-LR2.29 rule: "Adobe documents the field group, not the data object, as the way to set custom Analytics variables from the Mobile SDK" → "On mobile, custom Analytics variables are set through the field group, not the data object, so the Mobile SDK guide on this site uses it."
- WSM-LR2.45 language: "events (event1to100, event101to200 and on)" → "events (event1to100, event101to200 and so on)"

**`content/web-sdk-migration/kb/forks.html`** **LIVE**
- WSM-LR2.6 rule: "Five decisions to make up front before migrating Adobe Analytics from AppMeasurement to the Web SDK." → "Five decisions to make and write down before migrating Adobe Analytics from AppMeasurement to the Web SDK, from the report suite to the Profile toggle." (151)
- WSM-LR2.46 language: "parallel-validate, then phase page-by-page (the hybrid). A big-bang cutover of a large estate concentrates every risk" → "validate both side by side, then move page by page. Switching a large site all at once concentrates every risk"

**`content/web-sdk-migration/kb/forward.html`** **LIVE**
- WSM-G.6 wrong: "fewer browser tags, better performance, and resilience against ad-blockers and ITP" → "fewer browser tags and better performance"
- WSM-LR2.26 rule: "Stabilise the dataset and Analytics on the Web SDK first." → "Stabilize" (line 17); "organizations" (line 22)
- WSM-LR2.47 language: "Target is its own migration project, scoped after Analytics is stable, at.js becomes alloy, mboxes become decision scope…" → "Target is its own migration project, scoped after Analytics is stable. In it, at.js becomes alloy, mboxes become decision scopes"
- WSM-LR2.48 language: "That's the dividend that justified the whole effort; you've moved onto the platform the rest of the stack plugs into." → "That is the return on the effort: you are now on the platform the rest of the stack connects to."

**`content/web-sdk-migration/kb/glossary.html`** **LIVE**
- WSM-F2.8 wrong (also forward.html): "sendEvent option that returns Target personalization in the response" → Glossary: "sendEvent option that renders returned Target personalization automatically". forward.html: "with `renderDecisions` rendering the decisions returned in the same response".
- WSM-LR2.7 rule: "Key Adobe Web SDK migration terms — XDM, datastream, Edge Network, ECID, alloy — at a glance." → "Key Adobe Web SDK migration terms at a glance: XDM, datastream, Edge Network, ECID, alloy, the data object and more, each in one plain line." (140)

**`content/web-sdk-migration/kb/governance.html`** **LIVE**
- WSM-LR2.23 rule: "Analytics + Privacy/Legal, defaultConsent, CMP cookie categorisation" → "categorization" (lines 21 and 32)
- WSM-LR2.49 language: "The project ends; the system lives on. After any move, someone has to water the plants" → "The project ends; the system keeps running. Like plants after you move house, it needs someone to water it"
- WSM-LR2.50 language: "Data architect, field changes ripple to CJA/AEP; the Profile lock is irreversible" → "Data architect. Field changes reach CJA and AEP; the Profile lock is irreversible" (and "Analytics engineer or admin")
- WSM-LR2.51 language: "Front-end / product, the menu the waiter reads; drift breaks everything" → "Front-end / product. The source every mapping reads; drift breaks everything"
- WSM-LR2.52 language: "still reflects reality, variables drift, and an out-of-date matrix is how silent breakage creeps back in." → "still matches the site. Variables change over time, and an out-of-date matrix is how silent breakage returns."

**`content/web-sdk-migration/kb/identity.html`** **LIVE**
- WSM-LR2.8 rule: "How visitor identity and the ECID work in the Web SDK, and the continuity cliff to avoid during migration." → "How visitor identity and the ECID work in the Web SDK, and how to keep returning visitors from being counted as new visitors during the migration." (146)
- WSM-LR2.27 rule: "the identifier that lets Adobe recognise a device across visits." → "recognize"
- WSM-LR2.53 language: "The build was correct, continuity was never confirmed." → "The build was correct, but nobody confirmed continuity."

**`content/web-sdk-migration/kb/library.html`** **LIVE**
- WSM-G.5 wrong: "This keeps requests in a first-party context, resilient to ITP and ad-blockers" → "This keeps requests in a first-party context, which helps with cookie lifetime and some blockers"
- WSM-G.8 legal: "A Swiss-army tool replacing a drawer full of single-purpose ones." → Also idiom (Swiss army). Fix: "One tool replacing a drawer full of single-purpose ones."
- WSM-LR2.9 rule: "How the Web SDK library (alloy.js) is loaded and configured when migrating from AppMeasurement." → "How the Web SDK library (alloy.js) is loaded and configured through the Tags extension when migrating from AppMeasurement, and what it replaces." (144)
- WSM-LR2.54 language: "In Tags you rarely touch the raw library, the extension's UI fields map onto the underlying configure command" → "In Tags you rarely touch the raw library. The extension's UI fields map onto the underlying configure command"
- WSM-LR2.55 language: "the Experience Cloud ID Service extension becomes redundant, but you don't yank it carelessly." → "but you do not remove it all at once."

**`content/web-sdk-migration/kb/names.html`**
- WSM-F2.6 wrong: "It is not an Analytics event, and setting it does not increment any Analytics counter." → VERIFIED (hit-types): eventType web.webpagedetails.pageViews counts as a page view.
- WSM-LR2.30 rule: "You made that variable once, in step 8, and you tied it to your schema." → "That variable is made once, in step 8, and tied to your schema."

**`content/web-sdk-migration/kb/parity.html`** **LIVE**
- WSM-LR2.10 rule: "The side-by-side method for validating data parity between AppMeasurement and the Web SDK." → "The side-by-side method for validating data parity between AppMeasurement and the Web SDK: three layers of checks and variance limits agreed in advance." (152)
- WSM-LR2.19 rule: "Is the field present in the Debugger? If not → steps 1–2." → "If not → steps 1 and 2." (and the same in the SVG text on line 32)
- WSM-LR2.56 language: "Don't trust, verify, at three layers, in parallel, against thresholds you agree in advance." → "Verify everything at three layers, in parallel, against limits you agree in advance."
- WSM-LR2.57 language: "Capture the ECID on both into the same prop, Web SDK exposes it at a.x.identitymap.ecid.0.id, legacy as mid, to confirm" → "Capture the ECID on both into the same prop (a.x.identitymap.ecid.0.id on the Web SDK, mid on legacy) to confirm" and "doesn't cause alarm"
- WSM-LR2.58 language: "And never run both libraries on the same page, that alone inflates counts." → "And never run both libraries on the same page. That alone inflates counts."

**`content/web-sdk-migration/kb/plugins.html`** **LIVE**
- WSM-F2.3 wrong: "function (content) {" → Remove the first line `function (content) {` and the final `}`, leaving the statements only.
- WSM-F2.4 wrong: "getQueryParam / Clean, URL Parameter data element" → "Clean, Core Query String Parameter data element" (and "a Query String Parameter data element for cid" on line 31).
- WSM-LR2.11 rule: "How to move doPlugins logic to onBeforeEventSend when migrating Adobe Analytics plugins to the Web SDK." → "How to move doPlugins logic to onBeforeEventSend and the Common Web SDK Plugins extension when migrating Adobe Analytics plugins to the Web SDK." (144)
- WSM-LR2.20 rule: "Adobe-Consulting courtesy code, not Customer Care–supported, and several aren't available for raw-library use." → "not supported by Adobe Customer Care" (lines 24 and 54)
- WSM-LR2.59 language: "The old doPlugins was your "last call", the function that ran in the split second before every hit" → "The old doPlugins was your final step: the function that ran just before every hit"
- WSM-LR2.60 language: "a getValOnce data element (from the plugins extension) wrapping it; mapped into xdm.marketing.trackingCode." → "a getValOnce data element (from the plugins extension) wrapping it, and a mapping of that element into xdm.marketing.trackingCode."

**`content/web-sdk-migration/kb/profile.html`** **LIVE**
- WSM-F2.7 wrong: "The moment a Profile-enabled schema ingests data, it locks: you can't remove fields or disable Profile without resetting…" → Merge with WSM-G.2/G.3: Profile locks once enabled AND saved; separately, once any schema has data only additive changes are allowed. Use one sentence in step 4 and kb/profile.
- WSM-LR2.61 language: "Enable Profile and you've let it set, beautiful if the shape is right, a jackhammer job if it isn't." → "Enable Profile and you have let it set. That is fine if the shape is right, and very hard to undo if it is not."

**`content/web-sdk-migration/kb/rollout.html`** **LIVE**
- WSM-LR2.12 rule: "Phasing, cutover, and rollback for rolling out the Web SDK and decommissioning AppMeasurement." → "Phasing, cutover, and rollback for rolling out the Web SDK one section at a time and decommissioning AppMeasurement without losing data." (136)
- WSM-LR2.63 language: "It is never supported on the same page, two libraries together cause duplicate identities and inflated metrics." → "It is never supported on the same page, because two libraries together cause duplicate identities and inflated metrics."
- WSM-LR2.64 language: "it keeps the blast radius to one section ... Avoid big-bang cutovers on a large estate." → "it limits the damage to one section ... Do not switch a large site over all at once."

**`content/web-sdk-migration/kb/ruleorder.html`** **LIVE**
- WSM-F2.5 wrong: "give variable-setting rules a low Order (e.g. 1) and the terminal Send Event a high Order (e.g. 50)" → Merged: WSM-LR1.1 (step 9 figure and fix line). LIVE on production. Fix: "…and the terminal Send Event a high Order (e.g. 100, above the default of 50)".
- WSM-LR2.13 rule: "How to order tag rules and the sendEvent call to fix the race condition in a Web SDK migration." → "How to order tag rules and the Send event action in a Web SDK migration, so the event is never sent before its variables are filled." (132)
- WSM-LR2.31 rule: "two rule actions: Update Variable (fill your XDM - Global object) and Send Event (dispatch it)." → Use "Update variable" and "Send event" throughout, and "Run rule components in sequence" in both places.
- WSM-LR2.65 language: "and a terminal one that sends, assemble the sandwich, then hand it over." → "and a final one that sends. Assemble the sandwich, then hand it over."

**`content/web-sdk-migration/kb/schema.html`** **LIVE**
- WSM-LR2.14 rule: "What an XDM schema is and the shape all Web SDK data must take when migrating from AppMeasurement." → "What an XDM schema is, how it is built from a class and field groups, and the shape all Web SDK data must take when migrating from AppMeasurement." (146)
- WSM-LR2.28 rule: "you pick the Experience Event class (time-series behaviour)" → "behavior" (lines 16 and 18)
- WSM-LR2.66 language: "there's no furniture in a blueprint, yet it decides where every room and doorway goes, and once built, you live inside t…" → "It holds no data itself, just as a blueprint holds no furniture. But it decides where every room goes, and once the house is built you live with it."
- WSM-LR2.67 language: "The Edge rejects, drops, any payload that doesn't conform" → "The Edge rejects (drops) any payload that does not conform"

**`content/web-sdk-migration/kb/validation-rsid.html`** **LIVE**
- WSM-LR2.15 rule: "Why to send Web SDK data to a validation report suite, not your live RSID, while proving the migration." → "Why to send Web SDK data to a validation report suite, not your live RSID, while proving the migration, and why test hits cannot be removed later." (146)
- WSM-LR2.68 language: "The subtlety that catches teams ... silently inflates live reporting, unique visitors, page views, events, and you canno…" → "The point that confuses teams ... silently inflates live reporting (unique visitors, page views, events), and you cannot un-collect it."

**`content/web-sdk-migration/kb/varmap.html`** **LIVE**
- WSM-F2.10 wrong (also edge.html): "browser, OS → environment.browserDetails.* (auto)" → "browser → environment.browserDetails.* OS → environment.operatingSystem* (datastream Device lookup only; Analytics reads the user agent)". edge.html: "the user agent is passed on, and Device lookup, if chosen, fills browser and OS".
- WSM-LR2.16 rule: "Where each AppMeasurement variable group lives in your XDM schema after migrating to the Web SDK." → "Where each AppMeasurement variable group lives after migrating to the Web SDK: standard XDM fields, your own fields, and the data object for Analytics." (151)
- WSM-LR2.71 language: "The one group that fights you is product-scoped merchandising eVars" → "The one difficult group is product-scoped merchandising eVars"

**`content/web-sdk-migration/kb/websdk.html`** **LIVE**
- WSM-LR2.17 rule: "Why the Adobe Web SDK replaces AppMeasurement — the shift from browser-side collection to the Edge Network, in plain ter…" → "Why the Adobe Web SDK replaces AppMeasurement: the shift from browser-side collection to the Edge Network, in plain terms." (122)
- WSM-LR2.69 language: "assembled the hit, and trucked it to Adobe's collection servers" → "assembled the hit, and sent it to Adobe's collection servers"
- WSM-LR2.70 language: "The reason the effort is worth it is everything it unlocks, one beacon, faster pages, server-side enrichment, and the sa…" → "The effort is worth it for everything it unlocks: one beacon, faster pages, server-side enrichment, and the same event"

**`content/web-sdk-migration/references.html`** **LIVE**
- TECH.7 broken: "Manage permissions in Data Collection" -> `https://experienceleague.adobe.com/en/docs/experience-platform/collection/per…" → Merged: WSM-F1.8. LIVE on production. Fix: Find the current Experience League page for Tags / Data Collection permissions and replace the URL. If none exists, remove reference 30.
- WSM-LR1.5 wrong: "Verified Adobe Experience League documentation and community references for migrating Adobe Analytics" → "Verified Adobe Experience League documentation for migrating Adobe Analytics from AppMeasurement to the Adobe Experience Platform Web SDK."


### website-basics

**`content/website-basics/caching-and-cdns.html`**
- WEB-LR.11 language D2 (also developer-tools.html, parts-of-a-url.html, tag-manager-or-site-code.html, single-page-apps.html, reading-page-code.html): "tick Disable cache"; "Tick Preserve log"; "the flat number ... It never goes in the post"; "noticeboard"; "The building …" → "check Disable cache"; "Check Preserve log"; "the apartment number ... It never goes in the mail"; "bulletin board"; "attaches the board to the wall"; "Cart"

**`content/website-basics/consent-and-blockers.html`**
- WEB-F.1 wrong: "Safari's Intelligent Tracking Prevention and Firefox's Enhanced Tracking Protection shorten cookies, as described in Coo…" → "Safari's Intelligent Tracking Prevention shortens cookies, as described in Cookies and browser storage. Firefox's Enhanced Tracking Protection blocks known trackers' cookies on other sites."
- WEB-LR.1 wrong: "Ad blockers and browser protections limit tracking without asking. All three remove visitors from your reports." (line 1…" → Line 13: "All three change who appears in your reports." Line 34: "Three separate things remove or disguise people:"
- WEB-LR.8 language: "Some setups send nothing until the answer arrives. Others hold the tracking and send it if the answer is yes. If the tra…" → "In either setup, if the visitor accepts only on their second page, the landing page may never be recorded."
- WEB-LR.15 language (also single-page-apps.html, tag-manager-or-site-code.html): "how to tell them apart"; "Telling the three apart"; "Tell in a minute whether"; "Telling in one minute"; "how to tell wh…" → "how to separate them"; "Which of the three is it"; "Check in a minute whether"; "Checking in one minute"; "how to see which side"

**`content/website-basics/cookies-and-storage.html`**
- WEB-F.2 wrong: "Only JavaScript on the same site can read it, and it is never sent to the server with requests." → "Only JavaScript from the exact same address can read it, so shop.example.com cannot read what www.example.com stored. It is never sent to the server."
- WEB-LR.3 rule (also html-css-and-javascript.html, parts-of-a-url.html, reading-page-code.html, tag-manager-or-site-code.html): "recognise", "behaviour", "colours", "recognise", "behaviour", "organised", "labelled", "organised" → "recognize", "behavior", "colors", "organized", "labeled"

**`content/website-basics/developer-tools.html`**
- WEB-F.3 wrong: "One error can stop every script that runs after it, including tracking." → "One error stops the rest of its own script, and anything that depends on that script, including tracking, can fail with it."
- WEB-LR.5 language (also consent-and-blockers.html): "Checking before you raise a ticket turns 'the numbers look wrong' into..." (line 34); "A gap that suddenly grows is a pr…" → Line 34: "Checking before you ask a developer for help turns..."; consent 69: "A gap that suddenly grows needs a developer to look at it."

**`content/website-basics/how-a-page-loads.html`**
- WEB-LR.9 language (also single-page-apps.html, who-owns-what.html): "Your page view can be set to fire at either one." / "Firing early counts more visitors" / "when it fires" → "Your page view can be set to run at either one." / "Sending early counts more visitors" / "when it is sent"
- WEB-LR.14 language (also caching-and-cdns.html, tag-manager-or-site-code.html, html-css-and-javascript.html, single-page-apps.html): "throws the campaign code away"; "the old stock to run out"; "does not hold up the rest of the page"; "Designers leave th…" → "loses the campaign code"; "the old stock to be sold"; "does not delay the rest of the page"; "Designers do not change them"; "Values that remain"

**`content/website-basics/html-css-and-javascript.html`**
- WEB-LR.13 language (also developer-tools.html, who-owns-what.html, caching-and-cdns.html, reading-page-code.html): "how you see that coming"; "not the whole story"; "passes through several hands"; "work backwards from them"; "in a posit…" → "how you notice it early"; "A success code is not proof"; "passes through several people"; "plan from those dates"; "nobody else can make"; "looking at the old version"; "answer questions"
- WEB-LR.16 language: "a pop-up, a list of products that grows as you scroll, a form inside a drawer" → "a form inside a panel that slides in from the side"

**`content/website-basics/parts-of-a-url.html`**
- WEB-LR.2 wrong: "Every web address has the same five parts" (line 7); "Every web address has the same parts in the same order." (line 36)" → "A web address has up to five parts, always in the same order."
- WEB-LR.4 rule: "The same person walked from one building into another, and the second building has never seen the ticket from the first." → "The same person walked into another building, and the second building has never seen their cookie."

**`content/website-basics/reading-page-code.html`**
- WEB-LR.10 language (also developer-tools.html): "Reading a data layer push or a tracking call with confidence..." (line 7); "Adds an object to the Adobe Client Data Laye…" → Line 59: "Adds an object to the Adobe Client Data Layer, the place on the page where the site puts values for tracking."

**`content/website-basics/tag-manager-or-site-code.html`**
- WEB-LR.17 language (also environments-and-releases.html, html-css-and-javascript.html): "the difference between promising a date and promising a week"; "Ask two questions ... when is the code released, and whe…" → "the difference between promising today and promising the next release"; "Ask two questions: when is the code released, and when, and for whom, is the flag turned on?"; "A test on staging proves that the logic works."; CSS: "the paint, the furniture and the cu…

**`content/website-basics/who-owns-what.html`**
- WEB-LR.6 language: "One request in the development team's tracking system, such as Jira." (line 21); "one request in a tracking system such …" → "One request in the development team's task system, such as Jira."
- WEB-LR.7 language: "Nobody checks that it is the price before the discount, not after, and revenue is overstated for a whole quarter." → "Nobody notices that it is the price before the discount, so revenue is overstated for a whole quarter."


### layouts

**`layouts/about/single.html`** **LIVE**
- ROOT.4 wrong (also schema.html): "Adobe Customer Journey Analytics Business Practitioner" → "Adobe Customer Journey Analytics Business Practitioner Professional" (in both files)
- ROOT.11 language: "Flow visualisations" → "Flow visualizations"

**`layouts/index.html`** **LIVE**
- ROOT.1 legal (also baseof.html): "Product screenshots are Adobe's, from Adobe's documentation, used under the MIT and Apache 2.0 licenses." → "Screenshots credited to Adobe's documentation are used under the MIT and Apache 2.0 licenses."
- ROOT.12 language: "Migrating older Adobe setup" → "Migrating an older Adobe setup"

**`layouts/mock-tests/list.html`**
- ROOT.7 legal (also _index.html): "Adobe mock tests" / "Adobe Certification Mock Tests: Timed CJA Practice Exams" → "Mock tests for Adobe exams" / "Mock Tests for Adobe Certification: Timed CJA Practice Exams"

**`layouts/mockexam/single.html`**
- ROOT.5 wrong: "Read the {{ .Params.exam }} study guide</a>, one lesson per exam objective." → "Read the {{ .Params.exam }} study guide</a>, which covers every exam objective."

---

## Amit decides (23 findings)

- AWS-G.1 (D10) wrong: "The class is shown at the top of the structure. This schema already has the Web SDK field group from…"
- CRT-G.7 (D4) legal: "Owner Eric Matisoff" (text in the screenshot, top right)"
- CRT-G.9 (D4) rule: "Tower modules ... Mosquito Damage Module ... Scorpion Damage Module" (text in the screenshot)"
- CRT-LR1.7 (D7) language: "`<h2 id="unlearn-from-aa"><span class="c-n">4</span>Unlearn from AA</h2>`"
- CRT-LR1.8 (D7) language: "The Curate projects page's own description of it, curating to the components in use, is hidden in a …"
- MAB-LR.8 (D3) language: "It also has the house lights half up and a prompter you can hear from the wings."
- ROOT.8 (D6) legal: "AD0-E608 Practice Test: CJA Business Practitioner Mock Exam"
- ROOT.9 (D6) legal: "© {{ now.Year }} Amit G Dusane · Adobe Experience Platform Architect"
- ROOT.10 (D6) rule: "How to reach me"
- ROOT.13 (D6) language: "What I kept running into is that the documentation answers how"
- ROOT.14 (D6) language: "the parts that did not get replaced so much as deepened ... the thing half of Workspace now rests on"
- ROOT.15 (D6) language: "which of its rough edges are deliberate"
- ROOT.16 (D6) language: "The platform I grew up with"
- ROOT.17 (D6) language: "meant to sit beside the official documentation rather than in front of it"
- WEB-LR.12 (D3) language: "Staging is the dress rehearsal on the real stage ... Production is opening night" / "A cookie is a c…"
- WSM-G.1 (D10) rule: "`alt="... with the AEP Web SDK ExperienceEvent field group added."` (the image itself reads "AEP Web…"
- WSM-LR1.13 (D5) rule: "Before you build anything new, you count what you already have, because you cannot migrate what you …"
- WSM-LR1.14 (D5) rule: "What survives from the old way, and what does not" ... "Now change your mind, and see what it costs"
- WSM-LR1.18 (D3) language: "the kitchen, off the browser"
- WSM-LR1.19 (D3) language: "an attic of a decade's decisions ... you'll find the gaps the worst way ... the cheapest insurance t…"
- WSM-LR1.35 (D3) language: "you advance like a careful tide"; "Advance like a tide, a section at a time"
- WSM-LR2.36 (D3) language: "Think of data.__adobe.analytics.contextData as a diplomatic pouch; it carries your old labels throug…"
- WSM-LR2.62 (D3) language: "Advance like a rising tide, one section at a time, always keeping a way back, not a single dramatic …"

## Duplicates (25), merged into another fix

- AMS-F2.4: Duplicate of AMS-G.6; fixed by that edit.
- AMS-G.1: Duplicate of ROOT.2; fixed by that edit.
- AMS-G.5: Duplicate of AMS-F1.5; fixed by that edit.
- AMS-LR1.1: Duplicate of AMS-G.6; fixed by that edit.
- AMS-LR2.1: Duplicate of AMS-G.6; fixed by that edit.
- AWS-G.6: Duplicate of ROOT.3; fixed by that edit.
- AWS-LR2.5: Duplicate of AWS-F2.4; fixed by that edit.
- BASICS-G.1: Duplicate of MAB-F.3; fixed by that edit.
- CRT-F3.3: Duplicate of TECH.4; fixed by that edit.
- CRT-F5.4: Duplicate of TECH.4; fixed by that edit.
- CRT-F5.5: Duplicate of TECH.3; fixed by that edit.
- CRT-F6.3: Duplicate of TECH.1; fixed by that edit.
- CRT-F6.4: Duplicate of TECH.1; fixed by that edit.
- CRT-F6.5: Duplicate of TECH.1; fixed by that edit.
- CRT-F6.6: Duplicate of TECH.5; fixed by that edit.
- CRT-F6.7: Duplicate of TECH.2; fixed by that edit.
- CRT-LR2.6: Duplicate of CRT-F4.1; fixed by that edit.
- CRT-LR2.7: Duplicate of CRT-F4.3; fixed by that edit.
- CRT-LR2.8: Duplicate of CRT-F4.4; fixed by that edit.
- MSM-G.1: Duplicate of ROOT.2; fixed by that edit.
- TECH.9: Duplicate of the per-page description findings (LR batches); fixed by that edit.
- TECH.10: Duplicate of the per-page description findings (LR batches); fixed by that edit.
- WSM-F1.8: Duplicate of TECH.7; fixed by that edit.
- WSM-G.3: Duplicate of WSM-F2.7; fixed by that edit.
- WSM-LR1.1: Duplicate of WSM-F2.5 (same rule-order fault, step side); fixed by that edit.

## Rejected (4)

- AMS-F1.3: True and only more precise: custom eventType strings are allowed, and the app works as written.
- AWS-F1.2: True and only more precise: the schema shows identityMap either way; a reader does nothing wrong.
- AWS-F2.2: Count is off, but the reader is not misled about either type the guide uses; no wrong action follows.
- MAB-LR.7: Length over the Basics ceiling is not an error; trimming signed-off topics is a rewrite, not a fix (D8).

---

## Rules the findings show are missed or unclear

Each is a fault the agents found more than once. The fix is to the rule, in the document named, alongside the content fixes.

1. **Replacing a dash with a comma made comma splices.** Most of the Web SDK Migration language findings are sentences where a June dash became a comma. *Rulebook, "No dashes": say what replaces one: a full stop, a colon or brackets, never a comma.*
2. **"American spelling" did not cover American usage** (tick, agree X, round, afterwards, lift, postcode, till, revise). *Rulebook: name the usage list, once D2 is decided.*
3. **A screenshot must show what the step tells the reader to do.** Four Adobe images show the opposite or something else: Visitors where the step says Visit, Yes where it says Pending, Quick connect where it says Deep link, a mobile session on a web step. *CLAUDE.md screenshot paragraph: add "read the picture against the instruction above it", and "no real person's name in frame".*
4. **The credits page drifts.** It still names a screenshot removed on 8 December and omits two guides. *CLAUDE.md: any change to a credited screenshot updates `credits.html` in the same commit; a grep of `shot-src` licences is the check.*
5. **Exam content in lessons was screened only in Check yourself.** Two predict questions inside steps matched practice entries, and many sentences describe what exam items look like. *`certifications-plan.md` §4: screen every worked example and predict question, and never write what the exam "asks", "likes" or "wants".*
6. **Worked examples reused a practice test's identifiers** and real-domain email addresses. *Rulebook: example.com only, and invent identifiers rather than recall them.*
7. **Description length is not enforced.** 25 pages are outside 110 to 160, 16 of them one KB. *Add the check to the pre-commit hook beside the date rules.*
8. **Code samples were not checked against the API**, and optional-parameter defaults differ by platform (Swift `add` vs ObjC `addItem`, RN and Flutter defaulting to ambiguous). *Rulebook, code-block: check each sample against the platform's API reference, and set every parameter whose default differs between platforms.*
9. **Dated numbers went stale within weeks** (2,000 data views, the Person-scope caution, four Experience League URLs moved). *`site-audit-plan.md`: a facts re-check of numbers and official links before every launch, not only for new content.*
10. **Undefined shorthand**: AA, CMP, SLT, OOTB, "fire", "hook", "master", "the tell". *Rulebook: spell out on first use per page, since every page is a landing page.*
11. **"Why?" row labels slipped into first person** ("How do I read page code?"). *Rulebook: Why? labels are questions about the thing, not the reader.*
12. **Basics "nothing is numbered" was read as the topic list only**; topic headings were numbered 1 to 3. *CLAUDE.md, Basics: say it covers headings inside a topic.*

END OF TRIAGE
