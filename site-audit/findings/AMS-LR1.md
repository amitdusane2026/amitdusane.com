# AMS-LR1 findings

- **Batch**: AMS-LR1
- **Check**: LR (Language and house rules)
- **Scope**: the 21 files directly in `amitdusane-site-complete/content/aep-mobile-sdk/` (steps 01 to 15 including 06a to 06d, `_index.html`, `references.html`). Not `kb/`.
- **Files read**: all 21 in scope, in full; `CLAUDE.md` (the sections named in the brief); `content-component-rulebook.html` (voice and prose rules, front matter, checklist); `QA_Rulebook.html`.
- **Number of findings**: 40 (wrong 1, rule 14, language 25)

Procedure-world components (`narrative`, `call`, `actionblock`, `mini-tbl`, `code`, `pfswitch`, `why-row`) were not reported against the learning-world quick reference, because that table governs the learning world. The one shared component, `shot-box`, matches the quick reference on all three pages that use it. No inline citation markers and no Adobe-as-authority phrasing were found. Narrative scenario openers on step pages were not reported, because this guide is the stated reference implementation for step pages. The "our list" in the Ask lines of 06c and 06d and the "we need" requirement in 08 are speech the reader is meant to say or hear, so they were not reported as first person. Description lengths were counted for all 21 files; only one is out of range.

---

### 1
- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/03-create-the-xdm-schema.html` line 19
- **Quote**: "Field groups are the reusable blocks of fields you assemble on top. Two of the three you need are handed to you."
- **Problem**: The same page has you add three standard field groups plus one of your own (step 2 and 3, the figure, its caption "Three field groups are given to you. You design only the fourth", and the Ready-when box). "Two of the three" contradicts all of them, and a reader could build a schema with one standard group missing.
- **Evidence**: The page itself, lines 25, 34, 57 and 60.
- **Confidence**: high
- **Suggested fix**: "You need four. Three are handed to you."

### 2
- **Severity**: rule
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/04-create-the-datastream.html` line 6
- **Quote**: "One datastream, two services: the Experience Platform dataset that is the main record, and Adobe Analytics, which keeps running. Both are set here, not in the app."
- **Problem**: The description is 163 characters, over the 160 limit, so Google will cut it off.
- **Evidence**: `content-component-rulebook.html`, Front matter and checklist: "description present, 110 to 160 characters"; CLAUDE.md, Front matter.
- **Confidence**: high
- **Suggested fix**: "One datastream, two services: the Experience Platform dataset that is the main record, and Adobe Analytics, which keeps running. Both set here, not in the app." (159)

### 3
- **Severity**: rule
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/_index.html` lines 38 and 40
- **Quote**: `s: "9–10"` and `s: "11–12"`
- **Problem**: En dashes, rendered on the front-page map as the step references for "Identity and consent" and "Read values, WebViews". Dashes are banned everywhere.
- **Evidence**: `content-component-rulebook.html`, Voice and prose rules: "No em-dashes or en-dashes anywhere. Not in prose, not in tables, not in SVG."
- **Confidence**: high
- **Suggested fix**: `s: "9, 10"` and `s: "11, 12"`

### 4
- **Severity**: rule
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/03-create-the-xdm-schema.html` line 15
- **Quote**: "What do the standard groups give me?"
- **Problem**: First person "me" in a Why? label. The other Why? labels in this guide avoid it.
- **Evidence**: `content-component-rulebook.html`, checklist: "Zero I / my / we / our / us outside quoted speech"; CLAUDE.md, Voice, Mechanics: "Second person only. Zero first person."
- **Confidence**: medium (the label can be read as the reader's own voice)
- **Suggested fix**: "What do the standard groups give you?"

### 5
- **Severity**: rule
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/02-decide-what-to-track.html` line 14
- **Quote**: "the result is easy to recognise: an app measured as though it were a slow website, full of screen views nobody analyses"
- **Problem**: British spellings "recognise" and "analyses".
- **Evidence**: `content-component-rulebook.html`, Voice and prose rules: "American spelling. Throughout."
- **Confidence**: high
- **Suggested fix**: "recognize", "analyzes"

### 6
- **Severity**: rule
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/03-create-the-xdm-schema.html` line 18; `12-measure-webview-screens.html` lines 21 and 95; `15-release-and-manage-versions.html` lines 32 and 41
- **Quote**: "For app behaviour that is always Experience Event"; "WebView screens carry real behaviour"; "two weeks of behaviour"; "whether the cause is behaviour or adoption"
- **Problem**: British spelling "behaviour", five times on three pages.
- **Evidence**: `content-component-rulebook.html`, "American spelling. Throughout."
- **Confidence**: high
- **Suggested fix**: "behavior" in all five places

### 7
- **Severity**: rule
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/04-create-the-datastream.html` line 60
- **Quote**: "No Experience Platform or CJA licence yet: add only the Adobe Analytics service"
- **Problem**: British spelling "licence". The site's own credits page and the References page use "license".
- **Evidence**: `content-component-rulebook.html`, "American spelling. Throughout."
- **Confidence**: high
- **Suggested fix**: "license"

### 8
- **Severity**: rule
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/06a-get-the-sdk-ios.html` line 51; `11-read-values-from-the-sdk.html` line 22 (SVG text)
- **Quote**: "the initialise call carries the development Environment File ID"; "initialise never ran."
- **Problem**: British spelling "initialise". The method the reader is looking for is `initialize`, so the British form also does not match the code on the same page.
- **Evidence**: `content-component-rulebook.html`, "American spelling. Throughout." and "Not in prose, not in tables, not in SVG" (the same rule applies to SVG text).
- **Confidence**: high
- **Suggested fix**: "initialize"

### 9
- **Severity**: rule
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/09-set-up-identity.html` lines 6 and 16
- **Quote**: "is what lets one human being be recognised across an app and a website"; "lets them be recognised as one person"
- **Problem**: British spelling "recognised", in the description (the Google snippet) and in the figure's aria-label.
- **Evidence**: `content-component-rulebook.html`, "American spelling. Throughout."
- **Confidence**: high
- **Suggested fix**: "recognized"

### 10
- **Severity**: rule
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/12-measure-webview-screens.html` line 20
- **Quote**: "a terms page, a help centre, anything nobody needs measured"
- **Problem**: British spelling "centre".
- **Evidence**: `content-component-rulebook.html`, "American spelling. Throughout."
- **Confidence**: high
- **Suggested fix**: "help center"

### 11
- **Severity**: rule
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/12-measure-webview-screens.html` lines 31 and 86
- **Quote**: "carrying the ECID and organisation ID"; "your organisation as MCORGID"
- **Problem**: British spelling "organisation", in the aria-label and the prose.
- **Evidence**: `content-component-rulebook.html`, "American spelling. Throughout."
- **Confidence**: high
- **Suggested fix**: "organization"

### 12
- **Severity**: rule
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/08-track-screens-and-actions.html` line 119
- **Quote**: "the region, city and postcode beside it ... One arrives by ticking a setting"
- **Problem**: "Postcode" and "ticking" are British usage. The XDM field is `postalCode`, so "postal code" also matches what the reader will see in the schema.
- **Evidence**: `content-component-rulebook.html`, "American spelling. Throughout."; CLAUDE.md, "That reader is not a native English speaker".
- **Confidence**: high
- **Suggested fix**: "the region, city and postal code beside it ... One arrives by turning on a setting"

### 13
- **Severity**: rule
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/04-create-the-datastream.html` line 14
- **Quote**: "Everything so far has described data. The datastream is the first thing that moves it."
- **Problem**: "So far" assumes the reader has worked through steps 1 to 3. A search lander on this step has read nothing before it.
- **Evidence**: CLAUDE.md, Section anatomy, the completed-site rule: never write wording that asserts "a journey the reader may not have taken".
- **Confidence**: medium (a step guide is meant to be worked through in order, but the rule is stated for every reference)
- **Suggested fix**: "A schema and a dataset describe data. The datastream is the first thing that moves it."

### 14
- **Severity**: rule
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/06-get-the-sdk-into-the-app.html` lines 14 and 18
- **Quote**: "it comes from the tag property you just built"; "Every step so far happened in a browser tab"
- **Problem**: Both assume the reader has just finished step 5 and the steps before it. This is the most likely page in the guide to be reached from a search on its own.
- **Evidence**: CLAUDE.md, Section anatomy, the completed-site rule.
- **Confidence**: medium
- **Suggested fix**: "it comes from the mobile tag property"; "Steps 1 to 5 happen in a browser tab"

### 15
- **Severity**: rule
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/04-create-the-datastream.html` line 61; `15-release-and-manage-versions.html` line 38
- **Quote**: "because the tag property asks for it next"; "This is the same value that caused trouble at installation time"
- **Problem**: The first uses "next" to point at another step without naming it. The second refers to a mistake told only on step 6, without naming or linking it, so a reader who did not read step 6 cannot follow it.
- **Evidence**: CLAUDE.md, Section anatomy: never write "is next" or "comes next"; "name the concept, link it, and recap it in a few words".
- **Confidence**: low (both describe the order of the work rather than the order of reading)
- **Suggested fix**: "because the mobile tag property asks for it"; "A production ID in a debug build, or the reverse, is the commonest installation mistake, so check it twice."

### 16
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/01-understand-what-mobile-changes.html` line 56
- **Quote**: "This is the one that catches people who have done this on the web for years."
- **Problem**: "Catches people" is the idiom CLAUDE.md names as its own example of what a non-native reader cannot decode.
- **Evidence**: CLAUDE.md, What this site is for: "'catches people out' should be 'confuses people'".
- **Confidence**: high
- **Suggested fix**: "This is the change that confuses people who have worked on the web for years."

### 17
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/02-decide-what-to-track.html` line 41
- **Quote**: "A screen can be pushed, popped, returned to, or kept alive in the background"
- **Problem**: "Pushed" and "popped" are developer terms for a navigation stack and are not explained here. A reader new to apps will read them as ordinary verbs and get nothing.
- **Evidence**: CLAUDE.md, "Define a technical term before using it in an argument."
- **Confidence**: medium
- **Suggested fix**: "A screen can be opened on top of another, closed, returned to, or kept alive in the background"

### 18
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/02-decide-what-to-track.html` line 42
- **Quote**: "covers why the two never line up."
- **Problem**: Phrasal verb "line up" where a plain verb exists.
- **Evidence**: CLAUDE.md, "Plain word over idiom, every time."
- **Confidence**: medium
- **Suggested fix**: "explains why the two never match."

### 19
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/05-create-the-mobile-tag-property.html` line 38; `12-measure-webview-screens.html` line 22
- **Quote**: "Assurance earns its place by being the only way to see inside a finished app"; "The Mobile SDK still earns its place for lifecycle and installs"
- **Problem**: "Earns its place" is an idiom.
- **Evidence**: CLAUDE.md, "Plain word over idiom, every time."
- **Confidence**: medium
- **Suggested fix**: "Assurance is needed because it is the only way to see inside a finished app"; "The Mobile SDK is still needed for lifecycle and installs"

### 20
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/05-create-the-mobile-tag-property.html` line 77
- **Quote**: "and the request actually needed a developer and a release all along, three weeks later than it needed to."
- **Problem**: "All along" is an idiom, and "three weeks later than it needed to" has no clear subject, so the sentence needs a second reading to find what was late.
- **Evidence**: CLAUDE.md, Voice, Mechanics: "Put the subject at the front. One idea per sentence."
- **Confidence**: high
- **Suggested fix**: "The request needed a developer and a release from the start, and it reaches them three weeks late."

### 21
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/06-get-the-sdk-into-the-app.html` lines 40 and 41
- **Quote**: "npm or Yarn fetches the packages, and no native code at all on version 7 and later."
- **Problem**: The second clause has no verb, so it does not parse. Line 41 repeats the same construction for Flutter.
- **Evidence**: Grammar; CLAUDE.md, "sentences a reader would need to read twice".
- **Confidence**: medium
- **Suggested fix**: "npm or Yarn fetches the packages. From version 7, no native code is needed."

### 22
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/06a-get-the-sdk-ios.html` line 26
- **Quote**: "tick AEPLifecycle as well as AEPCore"
- **Problem**: "Tick" is British usage for selecting a checkbox.
- **Evidence**: `content-component-rulebook.html`, "American spelling. Throughout."
- **Confidence**: medium
- **Suggested fix**: "select AEPLifecycle as well as AEPCore"

### 23
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/06a-get-the-sdk-ios.html` line 46
- **Quote**: "startup code goes in that structure or in an AppDelegate deliberately reattached."
- **Problem**: "Deliberately reattached" is unexplained and the word order is inverted, so a reader new to iOS cannot tell what is being reattached or how.
- **Evidence**: CLAUDE.md, "Define a technical term before using it"; "Put the subject at the front."
- **Confidence**: medium
- **Suggested fix**: "startup code goes in that structure, or in an AppDelegate that the developer adds back."

### 24
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/06b-get-the-sdk-android.html` line 30
- **Quote**: "Replace it with the exact BOM version your team has tested, such as sdk-bom:3.x.y, and move it on purpose."
- **Problem**: "Move it" is unclear. The meaning is "update the version only when you choose to".
- **Evidence**: CLAUDE.md, "Plain word over idiom, every time."
- **Confidence**: medium
- **Suggested fix**: "and change it only on purpose."

### 25
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/06c-get-the-sdk-react-native.html` line 41; `06d-get-the-sdk-flutter.html` line 40
- **Quote**: "The plugins wrap the native SDK, and a wrapper can fall behind the thing it wraps."
- **Problem**: Phrasal verb "fall behind" where a plain statement exists.
- **Evidence**: CLAUDE.md, "Plain word over idiom, every time."
- **Confidence**: low
- **Suggested fix**: "and a wrapper can be older than the thing it wraps."

### 26
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/06c-get-the-sdk-react-native.html` line 44; `06d-get-the-sdk-flutter.html` lines 31, 38 and 43
- **Quote**: "Ask this in the kick-off"; "runs once at start-up"; "the first widget's start-up"
- **Problem**: British hyphenation. Step 6 and 06a write "startup"; American usage is "startup" and "kickoff".
- **Evidence**: `content-component-rulebook.html`, "American spelling. Throughout."
- **Confidence**: low
- **Suggested fix**: "kickoff", "startup"

### 27
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/06-get-the-sdk-into-the-app.html` line 67
- **Quote**: "none of it can be separated out afterwards."
- **Problem**: "Afterwards" is the British form, and "separated out" is a phrasal verb.
- **Evidence**: `content-component-rulebook.html`, "American spelling. Throughout."; CLAUDE.md, "Plain word over idiom".
- **Confidence**: low
- **Suggested fix**: "none of it can be removed afterward."

### 28
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/07-turn-on-lifecycle.html` line 45
- **Quote**: "Those are two different metrics, not the app against the site."
- **Problem**: The contrast is compressed past the point of meaning. A reader has to work out that "the app against the site" means "a difference between app and website behavior".
- **Evidence**: CLAUDE.md, Voice, Mechanics: "Say the thing before explaining it"; the brief's "sentences a reader would need to read twice".
- **Confidence**: medium
- **Suggested fix**: "The gap is between two metrics, not between the app and the website."

### 29
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/08-track-screens-and-actions.html` line 111
- **Quote**: "Now watch what happens to each of the three on the way out. They leave together and then part company."
- **Problem**: "Part company" is an idiom.
- **Evidence**: CLAUDE.md, "Plain word over idiom, every time."
- **Confidence**: high
- **Suggested fix**: "They leave the app together and then go to different places."

### 30
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/08-track-screens-and-actions.html` line 141
- **Quote**: "which is the single most actionable thing internal search reports."
- **Problem**: "Reports" can be read as a noun or a verb, so the sentence needs a second reading.
- **Evidence**: The brief's "sentences a reader would need to read twice".
- **Confidence**: medium
- **Suggested fix**: "which is the most useful thing an internal search report can show."

### 31
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/09-set-up-identity.html` line 86; `10-handle-consent.html` line 71
- **Quote**: "Agree the namespace once, in writing"; "somebody other than you has agreed it"
- **Problem**: Transitive "agree" is British usage. American English needs "agree on".
- **Evidence**: `content-component-rulebook.html`, "American spelling. Throughout."
- **Confidence**: medium
- **Suggested fix**: "Agree on the namespace once, in writing"; "somebody other than you has approved it"

### 32
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/11-read-values-from-the-sdk.html` line 24
- **Quote**: "skipping to the interesting one is how an afternoon goes into a fault the first call would have found."
- **Problem**: "An afternoon goes into a fault" is figurative and needs a second reading.
- **Evidence**: CLAUDE.md, "Plain word over idiom, every time."
- **Confidence**: medium
- **Suggested fix**: "if you skip to the interesting one, you can lose an afternoon on a fault the first call would have found."

### 33
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/11-read-values-from-the-sdk.html` line 73
- **Quote**: "a value that does not exist yet cannot be returned on the spot."
- **Problem**: "On the spot" is an idiom.
- **Evidence**: CLAUDE.md, "Plain word over idiom, every time."
- **Confidence**: medium
- **Suggested fix**: "cannot be returned immediately."

### 34
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/11-read-values-from-the-sdk.html` line 74
- **Quote**: "Treat it as the first of three checks rather than the whole of one."
- **Problem**: "The whole of one" does not say what it means, so the sentence needs a second reading.
- **Evidence**: The brief's "sentences a reader would need to read twice".
- **Confidence**: medium
- **Suggested fix**: "Treat it as the first of three checks, not as proof on its own."

### 35
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/13-validate-in-assurance.html` line 66
- **Quote**: "All three flatter the implementation. ... before signing anything off."
- **Problem**: "Flatter" is used figuratively and "sign off" is a phrasal verb.
- **Evidence**: CLAUDE.md, "Plain word over idiom, every time."
- **Confidence**: medium
- **Suggested fix**: "All three make the implementation look better than it is. ... before approving anything."

### 36
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/14-debug-when-nothing-arrives.html` lines 45 and 46 (also line 55)
- **Quote**: "Walk it in order"; "Each rung removes everything below it."
- **Problem**: A ladder metaphor that this page never sets up. "Rung" is a rare word for a non-native reader, and "walk it" is an idiom.
- **Evidence**: CLAUDE.md, "Plain word over idiom"; "Develop an analogy across a paragraph... An analogy fired in one sentence is decoration."
- **Confidence**: medium
- **Suggested fix**: "Check them in order"; "Each check rules out everything after it." (and "which of the five places" on line 55)

### 37
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/14-debug-when-nothing-arrives.html` line 54
- **Quote**: "which is true and takes a fortnight to establish."
- **Problem**: "Fortnight" is British and uncommon for a non-native reader.
- **Evidence**: `content-component-rulebook.html`, "American spelling. Throughout."; CLAUDE.md, "That reader is not a native English speaker".
- **Confidence**: high
- **Suggested fix**: "which is true and takes two weeks to establish."

### 38
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/15-release-and-manage-versions.html` line 14
- **Quote**: "a staged rollout that reaches one percent of users on the first day, a store review that may add days in front of that"
- **Problem**: "In front of that" means "before that", but it reads as a place. The order of review and rollout has to be worked out.
- **Evidence**: The brief's "sentences a reader would need to read twice"; CLAUDE.md, "Plain word over idiom".
- **Confidence**: medium
- **Suggested fix**: "a store review that may add days before it starts, then a staged rollout that reaches one percent of users on the first day"

### 39
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/15-release-and-manage-versions.html` line 32
- **Quote**: "Any week-on-week comparison during that period"
- **Problem**: "Week-on-week" is the British form.
- **Evidence**: `content-component-rulebook.html`, "American spelling. Throughout."
- **Confidence**: medium
- **Suggested fix**: "Any week-over-week comparison"

### 40
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-mobile-sdk/15-release-and-manage-versions.html` line 33
- **Quote**: "The third one is the habit that pays for itself all quarter."
- **Problem**: "Pays for itself" is an idiom.
- **Evidence**: CLAUDE.md, "Plain word over idiom, every time."
- **Confidence**: medium
- **Suggested fix**: "The third one saves the most time over the quarter."

END OF FINDINGS
