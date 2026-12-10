# MAB-LR findings

- **Batch**: MAB-LR
- **Check**: LR (Language and house rules)
- **Scope**: every file in `amitdusane-site-complete/content/mobile-app-basics/` (16 files: `_index.html`, `glossary.html` and 14 topics), front matter included, SVG text and figure captions included.
- **Files read**: all 16 in scope, in full; `CLAUDE.md` (the sections named in the brief); `content-component-rulebook.html` (voice and prose rules, front matter, checklist); `QA_Rulebook.html`; the `mobile-app-basics` registry block in `hugo.toml` and the class list in `static/world-basics.css`, to check the group labels and component classes.
- **Number of findings**: 22 (wrong 2, rule 5, language 15)

Checked and fine, so not listed: all 16 descriptions are 110 to 160 characters (119 to 153); no topic carries more than six `words`; every `linkTitle` is four words or fewer; every topic body opens on `<h2>Why it matters to you</h2>` and uses plain `h2`; every class used (`call check|warn|mistake|margin`, `ct`, `mn`, `mini-tbl`, `fig-svg`, `code`, `copy`) exists in `world-basics.css`, and every `call` holds one paragraph. The learning-world quick reference was not applied, because Basics has its own components. No inline citation markers, no Adobe-as-authority phrasing, and no first person outside quoted speech or the Ask lines (which are the reader's own words). Word counts below exclude front matter, SVG and code blocks.

---

### 1
- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/mobile-app-basics/reading-enough-code.html` lines 22 and 47
- **Quote**: "A name followed by brackets, such as sendEvent(...). Something is being done."
- **Problem**: In American English "brackets" means `[ ]`. The Kotlin snippet on the same page has `xdmData["eventType"]`, a name followed by square brackets, which is not a call. A reader applying the rule as written will misread it.
- **Evidence**: The page itself, lines 56 to 68 and 98 to 99; `content-component-rulebook.html`, Voice and prose rules: "American spelling. Throughout."
- **Confidence**: medium
- **Suggested fix**: "A name followed by round brackets ( ), such as sendEvent(...)."

### 2
- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/mobile-app-basics/where-your-job-ends.html` line 43 against line 49 (SVG title)
- **Quote**: prose: "Because they belong to both sides, they are the three things that never get written down." Figure: "the three things that belong to neither"
- **Problem**: The prose and the figure title say opposite things about the same three seam items. A non-native reader cannot tell which is meant.
- **Evidence**: CLAUDE.md, "A figure carries labels, not prose" (figure and prose must not compete); the page itself.
- **Confidence**: medium
- **Suggested fix**: SVG title: "Two territories, and the three things that belong to both"

### 3
- **Severity**: rule
- **Page**: `amitdusane-site-complete/content/mobile-app-basics/ios-swift-and-xcode.html` line 69; `react-native-and-flutter.html` line 63
- **Quote**: "everything else this guide implements continue exactly as before"; "Everything you need for an implementation like this one has been supported for years"
- **Problem**: Both sentences were written when these topics were part of the Mobile SDK guide. Mobile App Basics is not a guide and implements nothing, so a search lander is told about a journey and an implementation they are not on.
- **Evidence**: CLAUDE.md, Section anatomy, completed-site rule ("Never write ... All of them assert a journey the reader may not have taken"); "A procedure guide no longer carries its own basics".
- **Confidence**: high
- **Suggested fix**: "everything else a Mobile SDK implementation sends continues exactly as before"; "Everything a standard implementation needs has been supported for years"

### 4
- **Severity**: rule
- **Page**: SVG text in `how-a-release-reaches-people.html` lines 60, 62; `screens-not-pages.html` lines 49, 65; `simulator-and-device.html` lines 55, 61; `webview-and-hybrid.html` lines 62, 66, 70, 80, 83; `what-a-build-is.html` lines 52, 79
- **Quote**: "Tag publish &#8212; everyone, within the hour"; "Code &#8212; the long road"
- **Problem**: Thirteen em dashes (`&#8212;`) in figure labels across five topics. The ban covers SVG explicitly.
- **Evidence**: `content-component-rulebook.html`, Voice and prose rules: "No em-dashes or en-dashes anywhere. Not in prose, not in tables, not in SVG."
- **Confidence**: high
- **Suggested fix**: Replace each with a colon: "Tag publish: everyone, within the hour"; "Code: the long road"

### 5
- **Severity**: rule
- **Page**: `android-kotlin-and-studio.html` 54, 58 ("flavour"); `debug-and-release.html` 40, 41, 44, 55, 59, 76, 79 ("optimisation", "optimised", "optimises", "unoptimised"); `dependency-managers.html` 77, `simulator-and-device.html` 69, 71, 73, `webview-and-hybrid.html` 53, `what-a-build-is.html` 47 ("behaviour"); `ios-swift-and-xcode.html` 40 ("colour"); `react-native-and-flutter.html` 65, 66, `reading-enough-code.html` 44, `screens-not-pages.html` 40 ("recognise", "Recognising", "recognising"); `reading-enough-code.html` 60 ("labelled"); `simulator-and-device.html` 40 ("pretence"), 44 ("Practising"); `what-a-build-is.html` 49 ("memorising"); `webview-and-hybrid.html` 41, 52 ("centres", "programmes", "centre"); `where-your-job-ends.html` 61 SVG ("Initialising"). Also the rendered group label "App behaviour" (`group: behaviour` on three topics, label in `hugo.toml` line 286).
- **Quote**: "Build type, flavour and variant"; "Little optimisation, so it compiles fast and runs slowly."
- **Problem**: British spellings throughout the section. "Flavour" also differs from the Android term the reader will meet in Gradle (`productFlavors`). "towards" (`the-app-lifecycle.html` 14, 22, 44) is British usage too, at lower confidence.
- **Evidence**: `content-component-rulebook.html`, Voice and prose rules: "American spelling. Throughout." and checklist item "American spelling".
- **Confidence**: high
- **Suggested fix**: flavor, optimization/optimized/optimizes/unoptimized, behavior, color, recognize/recognizing, labeled, pretense, Practicing, memorizing, centers/center, programs, Initializing; label "App behavior"; "toward".

### 6
- **Severity**: rule
- **Page**: `react-native-and-flutter.html` lines 54, 56, 58; `debug-and-release.html` lines 79 to 81; `where-your-job-ends.html` lines 44 to 46
- **Quote**: "<h2>1. The language your tracking is written in</h2>"; "<b>1. Optimisation changes timing.</b>"; "<b>1. The Environment File ID.</b>"
- **Problem**: Headings and lead-ins are numbered 1 to 3 although the items have no order to promise. Basics is the one section type where nothing is numbered.
- **Evidence**: CLAUDE.md, "Basics is a section type of its own": "Nothing in a Basics section is numbered, because there is no order to promise."
- **Confidence**: medium (the rule is stated about topics; these are items inside a topic)
- **Suggested fix**: Drop the numerals: "<h2>The language your tracking is written in</h2>", "<b>Optimization changes timing.</b>", "<b>The Environment File ID.</b>"

### 7
- **Severity**: rule
- **Page**: `the-app-lifecycle.html` (body 1,324 words); also `ios-swift-and-xcode.html` (1,185) and `webview-and-hybrid.html` (1,158)
- **Quote**: not applicable (length)
- **Problem**: The lifecycle topic is about a third over the ceiling, and two others are well over it. The rest of the section sits between 797 and 1,068.
- **Evidence**: CLAUDE.md, "Basics is a section type of its own": "Keep a topic to roughly 800 to 1,000 words"; "Watch the ratio of reading time to payload."
- **Confidence**: medium for the lifecycle topic, low for the other two
- **Suggested fix**: Trim the lifecycle topic toward 1,000 words; its Edge Network and Analytics extension comparison is stated three times (lines 86 to 88, 102, 109).

### 8
- **Severity**: language
- **Page**: `debug-and-release.html` lines 74 to 76
- **Quote**: "It also has the house lights half up and a prompter you can hear from the wings."
- **Problem**: The dress-rehearsal analogy rests on theatre vocabulary (house lights, prompter, wings, opening night, "on the night") that a non-native reader who has never been backstage will not know. The analogy needs its own glossary.
- **Evidence**: CLAUDE.md, "What this site is for": "Analogies only from things every human has met ... never ... anything culture-specific."
- **Confidence**: medium
- **Suggested fix**: "It also has the lights on and somebody whispering the lines to any actor who forgets them."

### 9
- **Severity**: language
- **Page**: `reading-enough-code.html` line 36
- **Quote**: "That is not your call. Whether it is efficient or well structured is a developer's judgment, and offering one costs you standing rather than earning it."
- **Problem**: "Not your call" is an idiom, and on this page "Call" is also defined as a code term two tables later, so the reader gets two meanings. "Costs you standing" is a second idiom.
- **Evidence**: CLAUDE.md, "What this site is for": "Plain word over idiom, every time."
- **Confidence**: high
- **Suggested fix**: "That is not your decision. ... and offering one makes people trust you less, not more."

### 10
- **Severity**: language
- **Page**: `ios-swift-and-xcode.html` lines 40, 52, 65, 70
- **Quote**: "all leave the building by the same route"; "There is no fast lane for small changes"; "worth learning by heart"; "typed in a hurry"; "over-scope its consent language"
- **Problem**: Four idioms and one piece of jargon ("over-scope") on one page for a reader new to the field.
- **Evidence**: CLAUDE.md, "What this site is for": "Plain word over idiom, every time."
- **Confidence**: high
- **Suggested fix**: "all reach the phone by the same route"; "There is no quicker route for small changes"; "worth remembering"; "typed quickly"; "ask for more consent than it needs"

### 11
- **Severity**: language
- **Page**: `what-a-build-is.html` lines 42, 43, 47, 89, 107
- **Quote**: "from somebody being completely straight with you"; "has already left the building"; "this page buys you"; "in the same breath"; "it saves the day two people spend hunting a fault"
- **Problem**: Five idioms on one page. "Saves the day" is also a pun on a fixed phrase, so a non-native reader has to read it twice to see it means "saves a whole day".
- **Evidence**: CLAUDE.md, "What this site is for": "Plain word over idiom, every time."
- **Confidence**: high
- **Suggested fix**: "from somebody being completely honest with you"; "has already left the printer"; "this page gives you"; "at the same time"; "it saves a full day that two people would spend looking for a fault"

### 12
- **Severity**: language
- **Page**: `screens-not-pages.html` line 37; `the-app-lifecycle.html` lines 38, 40, 87, 99
- **Quote**: "can be hooked"; "Analytics has hooked onto both ends"; "So the SDK hangs on different moments instead"; "carry on the same session"; "the last hook the platform offers"
- **Problem**: "Hook" is developer jargon used without explanation, and "hangs on" and "carry on" are phrasal verbs whose meaning is not in the words. "Hangs on" can also be read as "waits".
- **Evidence**: CLAUDE.md, "What this site is for": idioms and phrasal verbs are what a non-native reader cannot decode; "Define a technical term before using it."
- **Confidence**: medium
- **Suggested fix**: "and tracking can start there"; "Analytics has measured both ends"; "So the SDK uses different moments instead"; "continue the same session"; "the last moment the platform reports"

### 13
- **Severity**: language
- **Page**: `simulator-and-device.html` line 74
- **Quote**: "A debug build on a real phone is only half the requirement. A release build on a simulator is the other half missing."
- **Problem**: The second sentence inverts the first and needs two readings to decode. The rule is simply "a release build, on a real phone".
- **Evidence**: CLAUDE.md, Voice: "Put the subject at the front. One idea per sentence. Say the thing before explaining it."
- **Confidence**: high
- **Suggested fix**: "You need both: a release build, and a real phone. Either one alone is not enough."

### 14
- **Severity**: language
- **Page**: `simulator-and-device.html` lines 38 and 49; `debug-and-release.html` line 85; `where-your-job-ends.html` line 33
- **Quote**: "so you understand the room"; "never in a lift or a basement car park"; "gets passed round the office"; "the worst moment to agree a boundary"
- **Problem**: "Understand the room" is an idiom. "Lift", "car park", "passed round" and transitive "agree a boundary" are British usage on an American-English site.
- **Evidence**: CLAUDE.md, "What this site is for"; `content-component-rulebook.html`, Voice and prose rules: "American spelling. Throughout."
- **Confidence**: medium
- **Suggested fix**: "so you understand the people in the meeting"; "never in an elevator or an underground parking garage"; "gets shared around the office"; "agree on a boundary"

### 15
- **Severity**: language
- **Page**: `how-a-release-reaches-people.html` lines 39 and 45
- **Quote**: "What follows is not a switch being thrown. It is a curve."; "a rejection over something unrelated to your work restarts the clock"
- **Problem**: "A switch being thrown" and "restarts the clock" are idioms.
- **Evidence**: CLAUDE.md, "What this site is for": "Plain word over idiom, every time."
- **Confidence**: high
- **Suggested fix**: "What follows is not everyone at once. It is a curve."; "starts the wait again"

### 16
- **Severity**: language
- **Page**: `screens-not-pages.html` lines 46 and 88
- **Quote**: "A tracking plan that says “fire a screen view for each screen” has not made it."; "Comparing like with like is a different matter"
- **Problem**: "Has not made it" reads first as the idiom "did not succeed"; the "it" refers to a decision two sentences back. "Like with like" is an idiom.
- **Evidence**: CLAUDE.md, Voice: "When the subject changes, name it again"; "Plain word over idiom".
- **Confidence**: medium
- **Suggested fix**: "has not made that decision."; "Comparing the same metric on both sides is different"

### 17
- **Severity**: language
- **Page**: `screens-not-pages.html` line 7 (description)
- **Quote**: "They look alike in a report and behave differently in real use, which is why pressing back sends nothing"
- **Problem**: The search snippet opens on "They" with nothing for it to refer to, so a reader in Google does not know what looks alike.
- **Evidence**: CLAUDE.md, Front matter: the description is the Google snippet; Voice: "When the subject changes, name it again rather than reaching for this or it."
- **Confidence**: high
- **Suggested fix**: "Screens and pages look alike in a report and behave differently, which is why pressing back sends nothing and two session numbers never agree." (142)

### 18
- **Severity**: language
- **Page**: `where-your-job-ends.html` lines 7 and 42
- **Quote**: "most mobile implementations fail at the seam rather than on either side of it"; "The seam is small."
- **Problem**: "Seam" (from sewing) is the page's central metaphor and is never explained. A non-native reader will not know it means "the join between the two areas".
- **Evidence**: CLAUDE.md, "What this site is for": "Define a technical term before using it in an argument"; Plain word over idiom.
- **Confidence**: medium
- **Suggested fix**: line 42: "The seam, the place where the two sides join, is small."; description: "fail where the two sides meet rather than on either side"

### 19
- **Severity**: language
- **Page**: `where-your-job-ends.html` line 33
- **Quote**: "Nobody writes this line down. Then everybody finds it under pressure"
- **Problem**: The body opens on "this line" before any line has been described, and "finds it under pressure" is figurative. A Basics page should open by naming the thing.
- **Evidence**: CLAUDE.md, "Basics is a section type of its own": "A Basics page opens by naming the thing, never on a puzzle."
- **Confidence**: low (the one-sentence box above it does describe the split)
- **Suggested fix**: "Nobody writes down where your work stops and the developer's starts. Teams discover it during a crisis, the worst moment to agree on it."

### 20
- **Severity**: language
- **Page**: `where-your-job-ends.html` lines 81 and 88
- **Quote**: "All of which reduces to one position worth taking early and holding"; "Your four before raising their one"
- **Problem**: Both are compressed to the point of needing a second reading. "Your four ... their one" relies on numbers stated a section earlier.
- **Evidence**: CLAUDE.md, Voice: "Enumerate fully instead of compressing elegantly"; the junior-colleague test.
- **Confidence**: medium
- **Suggested fix**: "So take one position early and keep it"; "The four places on your side, before raising the one on theirs"

### 21
- **Severity**: language
- **Page**: `how-mobile-apps-are-built.html` 47; `android-kotlin-and-studio.html` 52; `react-native-and-flutter.html` 50, 62; `dependency-managers.html` 55, 76; `debug-and-release.html` 77, 85; `reading-enough-code.html` 89 (SVG), 100; `webview-and-hybrid.html` 38, 54, 89
- **Quote**: "catch up"; "fall out of date"; "start on Monday"; "fall behind"; "second-guessing"; "the difference bites"; "Nothing errors"; "run high"
- **Problem**: Remaining idioms and phrasal verbs, one or two per page: also "deal with it", "read it straight off", "no amount of staring will", "browser furniture", "earns its place".
- **Evidence**: CLAUDE.md, "What this site is for": "Plain word over idiom, every time."
- **Confidence**: medium
- **Suggested fix**: "add support"; "become wrong"; "start at once"; "be slower than"; "doubting"; "causes problems"; "Nothing shows an error"; "count too high"; "fix it"; "read it and compare it with"; "looking longer will not help"; "browser controls"; "is still needed"

### 22
- **Severity**: language
- **Page**: `android-kotlin-and-studio.html` line 63; `ios-swift-and-xcode.html` line 49; `how-mobile-apps-are-built.html` line 90; `react-native-and-flutter.html` line 52; `what-a-build-is.html` line 64 (SVG)
- **Quote**: "a class that extends Application, with the startup work in its onCreate method"; "part of the function's real name"; "consent, identity and Assurance"; "Sealed binary"
- **Problem**: Programming terms (class, extends, method, function, binary) and the Adobe tool Assurance are used without a word of explanation on these pages, for a reader new to apps. Assurance is defined only on `what-a-build-is.html`, and each topic must stand alone.
- **Evidence**: CLAUDE.md, "What this site is for": "Define a technical term before using it in an argument"; "Not assuming a journey is not the same as being complete alone."
- **Confidence**: medium
- **Suggested fix**: "a block of code that Android runs first, called the Application class"; "part of the command's real name"; "and Assurance, Adobe's tool for watching what an app sends"; "Sealed file"

END OF FINDINGS
