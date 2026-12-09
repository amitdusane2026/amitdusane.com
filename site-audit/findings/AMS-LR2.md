# AMS-LR2 findings

- **Batch**: AMS-LR2
- **Check**: LR (Language and house rules)
- **Scope**: `amitdusane-site-complete/content/aep-mobile-sdk/kb/` (21 files)
- **Files read**: _index.html, app-versions.html, assurance.html, consent-mobile.html, customer-id.html, datastream-services.html, edge-vs-direct.html, extensions.html, identity-on-mobile.html, install-attribution.html, lifecycle-metrics.html, mobile-schema.html, nothing-arrives.html, offline-queue.html, schema-rejection.html, sdk-vs-mobile-services.html, timing.html, what-tags-can-change.html, where-xdm-comes-from.html, wrong-dataset.html, xdm-vs-contextdata.html
- **Number of findings**: 45 (wrong 1, rule 12, language 32)

Checked and clean across all 21 files: no em or en dashes, no first person (the one "we" is quoted speech), no inline citation markers, no citing Adobe as the authority ("Adobe's side" is Adobe as an actor), no reading-journey wording. All 21 descriptions are within 110 to 160 characters (124 to 153). The component classes used (`khook`, `mini-tbl`, `mn`, `arch` / `at`) all exist in `static/world-shell.css`, the procedure world's stylesheet. The learning world's h3 anatomy does not apply to these KB pages and was not checked.

---

### 1
- **Severity**: wrong
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/mobile-schema.html:6
- **Quote**: "Two of the three field groups in a mobile schema are handed to you already built"
- **Problem**: The body says three standard groups "arrive complete" (line 15) and lists three, plus one custom group of your own (line 22): four groups, three prebuilt. The description, which is the search snippet and the KB index card, gives the wrong count.
- **Evidence**: Internal contradiction with mobile-schema.html:15-22. CLAUDE.md, Front matter: `description` is the Google snippet.
- **Confidence**: high
- **Suggested fix**: "Three of the four field groups in a mobile schema are handed to you already built, and the only one you design is the only one you can get wrong." (145)

### 2
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/timing.html:5
- **Quote**: "Race Conditions in Adobe Mobile SDK Initialisation"
- **Problem**: British spelling in the seotitle, which is the browser title and the search result.
- **Evidence**: content-component-rulebook.html, Voice and prose rules: "American spelling".
- **Confidence**: high
- **Suggested fix**: "Race Conditions in Adobe Mobile SDK Initialization"

### 3
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/app-versions.html:17
- **Quote**: "missing from part of your data for a long time afterwards ... a metric can move because behaviour changed"
- **Problem**: British forms "afterwards" and "behaviour".
- **Evidence**: content-component-rulebook.html, Voice and prose rules: "American spelling".
- **Confidence**: high
- **Suggested fix**: "for a long time afterward ... because behavior changed"

### 4
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/customer-id.html:15
- **Quote**: "lets one person be recognised across an app, a tablet and a website"
- **Problem**: British spelling "recognised"; line 22 also has "gives their behaviour to somebody else".
- **Evidence**: content-component-rulebook.html, Voice and prose rules: "American spelling".
- **Confidence**: high
- **Suggested fix**: "be recognized across" (line 22: "gives their behavior to somebody else")

### 5
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/customer-id.html:23
- **Quote**: "agree the namespace in writing with whoever owns the web implementation"
- **Problem**: Transitive "agree something" is British usage; American English and a non-native reader both expect "agree on".
- **Evidence**: content-component-rulebook.html, Voice and prose rules: "American spelling". CLAUDE.md, "What this site is for": plain word over idiom.
- **Confidence**: medium
- **Suggested fix**: "agree on the namespace in writing with whoever owns the web implementation"

### 6
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/consent-mobile.html:24
- **Quote**: "set the default deliberately and have somebody with legal responsibility agree it."
- **Problem**: Transitive "agree it" is British usage and reads as ungrammatical to most non-native readers.
- **Evidence**: content-component-rulebook.html, Voice and prose rules: "American spelling". CLAUDE.md, "What this site is for".
- **Confidence**: medium
- **Suggested fix**: "have somebody with legal responsibility approve it."

### 7
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/identity-on-mobile.html:19
- **Quote**: "joining one installation&rsquo;s behaviour together"
- **Problem**: British spelling "behaviour".
- **Evidence**: content-component-rulebook.html, Voice and prose rules: "American spelling".
- **Confidence**: high
- **Suggested fix**: "joining one installation's behavior together"

### 8
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/offline-queue.html:15
- **Quote**: "People use apps in tunnels, on planes, in lifts and in buildings with bad reception."
- **Problem**: British "lifts". The same page also has "behaviour" (lines 14 and 18), "wifi" (line 18, American "Wi-Fi") and "finalise" (line 19).
- **Evidence**: content-component-rulebook.html, Voice and prose rules: "American spelling".
- **Confidence**: high
- **Suggested fix**: "in elevators"; "behavior"; "Wi-Fi"; "settle rather than finalize"

### 9
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/extensions.html:14
- **Quote**: "The extension catalogue is long"
- **Problem**: British spelling "catalogue", here and at line 23 ("Everything else in the catalogue").
- **Evidence**: content-component-rulebook.html, Voice and prose rules: "American spelling".
- **Confidence**: high
- **Suggested fix**: "The extension catalog is long" (and "in the catalog" at line 23)

### 10
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/mobile-schema.html:17
- **Quote**: "Using it means Platform services recognise your data without being told how."
- **Problem**: British spelling "recognise".
- **Evidence**: content-component-rulebook.html, Voice and prose rules: "American spelling".
- **Confidence**: high
- **Suggested fix**: "Platform services recognize your data"

### 11
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/what-tags-can-change.html:24
- **Quote**: "Then the limit, which is the part worth memorising."
- **Problem**: British spelling "memorising". The sentence also has no verb.
- **Evidence**: content-component-rulebook.html, Voice and prose rules: "American spelling".
- **Confidence**: high
- **Suggested fix**: "Then comes the limit, which is the part worth memorizing."

### 12
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/edge-vs-direct.html:14
- **Quote**: "Only one of them leaves you anywhere to go afterwards."
- **Problem**: British "afterwards", and "leaves you anywhere to go" is an idiom a non-native reader must decode.
- **Evidence**: content-component-rulebook.html: "American spelling". CLAUDE.md, "What this site is for": plain word over idiom.
- **Confidence**: high
- **Suggested fix**: "Only one of them lets you grow beyond Analytics later."

### 13
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/what-tags-can-change.html:26
- **Quote**: "It decorates. It does not originate."
- **Problem**: A one-line paragraph used as a dramatic pause, in the turn construction ("It does not."). "Originate" is also a hard word for a non-native reader.
- **Evidence**: CLAUDE.md, Voice, Mechanics: "Cut the turn construction" and the ruled-out "one-sentence pauses used for effect".
- **Confidence**: medium
- **Suggested fix**: "A rule can add to an event, but it cannot create one."

### 14
- **Severity**: language
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/app-versions.html:15
- **Quote**: "A stubborn remainder never update at all, and phones too old ... keep their last compatible version for good."
- **Problem**: "for good" is an idiom (it means permanently). "A remainder never update" mixes a singular noun with a plural verb.
- **Evidence**: CLAUDE.md, "What this site is for": the reader is not a native speaker; plain word over idiom.
- **Confidence**: high
- **Suggested fix**: "Some people never update at all, and phones too old ... keep their last compatible version permanently."

### 15
- **Severity**: language
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/app-versions.html:19
- **Quote**: "Adding it while somebody is questioning a number is slower, and it looks worse, than having had it all along."
- **Problem**: The comparison is split by an inserted clause and ends on "having had it all along", so it needs two readings.
- **Evidence**: CLAUDE.md, Voice, Mechanics: subject at the front, one idea per sentence.
- **Confidence**: medium
- **Suggested fix**: "Adding it while somebody is questioning a number is slower. It also looks worse."

### 16
- **Severity**: language
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/app-versions.html:20
- **Quote**: "Most surprising post-release trends are adoption in disguise."
- **Problem**: "in disguise" is an idiom.
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom.
- **Confidence**: medium
- **Suggested fix**: "Most surprising post-release trends are really caused by adoption."

### 17
- **Severity**: language
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/assurance.html:15
- **Quote**: "It shows the app&rsquo;s own account of itself"
- **Problem**: "account" in the sense of a description is easy to misread in a technical text, where "account" usually means a user account. Repeated at line 16.
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom.
- **Confidence**: medium
- **Suggested fix**: "It shows what the app reports about itself" (line 16: "That report is honest and incomplete")

### 18
- **Severity**: language
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/assurance.html:17
- **Quote**: "what the Edge Network made of it, and what came back"
- **Problem**: "made of it" is an idiom (it means how it interpreted it).
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom.
- **Confidence**: high
- **Suggested fix**: "what the Edge Network did with it, and what came back"

### 19
- **Severity**: language
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/assurance.html:18
- **Quote**: "The practical difference is the third column of the event view."
- **Problem**: The page never says what the event view is or what its columns are, so "the third column" cannot be identified.
- **Evidence**: Task brief: undefined terms used before they are explained. CLAUDE.md, "What this site is for": define a technical term before using it.
- **Confidence**: medium
- **Suggested fix**: "The practical difference is the column that shows what the Edge did with the event."

### 20
- **Severity**: language
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/assurance.html:20
- **Quote**: "Assurance goes in the first extension list, not the second."
- **Problem**: No first or second extension list is defined on the page, so the reader cannot tell what is meant.
- **Evidence**: Task brief: undefined terms. CLAUDE.md, "What this site is for": define a term before using it.
- **Confidence**: medium
- **Suggested fix**: "Install Assurance from the start, not after something breaks."

### 21
- **Severity**: language
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/consent-mobile.html:16
- **Quote**: "The Consent extension holds a default that governs that window. There are three."
- **Problem**: "There are three" follows a singular "a default", so the reader has to go back to work out three of what.
- **Evidence**: CLAUDE.md, Voice, Mechanics: when the subject changes, name it again.
- **Confidence**: medium
- **Suggested fix**: "The Consent extension holds a default that governs that window. There are three possible defaults."

### 22
- **Severity**: language
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/datastream-services.html:17
- **Quote**: "That is the point, and it is worth pausing on if you are used to the older mobile model"
- **Problem**: "pausing on" is a phrasal verb with a figurative meaning.
- **Evidence**: CLAUDE.md, "What this site is for": idioms and phrasal verbs.
- **Confidence**: medium
- **Suggested fix**: "That is the point, and it matters if you are used to the older mobile model"

### 23
- **Severity**: language
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/datastream-services.html:19
- **Quote**: "Four of the five places an event can go missing are on this side of the line"
- **Problem**: Neither "the five places" nor "the line" is defined on the page, so the sentence cannot be followed.
- **Evidence**: Task brief: undefined terms; sentences a reader must read twice.
- **Confidence**: medium
- **Suggested fix**: "Most of the places an event can go missing are in the datastream, not the app"

### 24
- **Severity**: language
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/extensions.html:22
- **Quote**: "Lifecycle comes along with the modern startup call."
- **Problem**: "comes along with" is a phrasal verb, and "the modern startup call" is not named or explained.
- **Evidence**: CLAUDE.md, "What this site is for": phrasal verbs; define a term before using it.
- **Confidence**: medium
- **Suggested fix**: "Lifecycle is included when the app starts the SDK with the current startup call."

### 25
- **Severity**: language
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/identity-on-mobile.html:18
- **Quote**: "This is not a defect to be worked around."
- **Problem**: "worked around" is a phrasal verb.
- **Evidence**: CLAUDE.md, "What this site is for": idioms and phrasal verbs.
- **Confidence**: medium
- **Suggested fix**: "This is not a defect to be avoided."

### 26
- **Severity**: language
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/identity-on-mobile.html:20
- **Quote**: "saying so early beats producing a number that quietly means installations"
- **Problem**: "beats" in the sense of "is better than" is informal and idiomatic.
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom.
- **Confidence**: medium
- **Suggested fix**: "saying so early is better than producing a number that quietly means installations"

### 27
- **Severity**: language
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/lifecycle-metrics.html:24
- **Quote**: "when the SDK is started with the modern call ... Older apps using the explicit registration call"
- **Problem**: Neither call is named, so a reader cannot tell which one their app uses, which is the whole point of the sentence.
- **Evidence**: CLAUDE.md, "What this site is for": define a technical term before using it.
- **Confidence**: low
- **Suggested fix**: "when the SDK is started with the current initialize call ... Older apps that register extensions explicitly"

### 28
- **Severity**: language
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/lifecycle-metrics.html:25
- **Quote**: "the setting of that name in the Mobile Core extension belongs to the older Analytics extension."
- **Problem**: A setting "in" one extension that "belongs to" another reads as a contradiction and needs a second reading.
- **Evidence**: Task brief: sentences a reader would need to read twice. CLAUDE.md, Voice, Mechanics.
- **Confidence**: medium
- **Suggested fix**: "the Session timeout setting in Mobile Core is used only by the older Analytics extension."

### 29
- **Severity**: language
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/lifecycle-metrics.html:27
- **Quote**: "A specification that repeats it is not more thorough, it is more expensive for the same result."
- **Problem**: Comma splice joining two independent clauses, in the turn construction.
- **Evidence**: Task brief: grammar errors. CLAUDE.md, Voice, Mechanics: "Cut the turn construction".
- **Confidence**: medium
- **Suggested fix**: "A specification that repeats it costs more for the same result."

### 30
- **Severity**: language
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/mobile-schema.html:22
- **Quote**: "is the shape that ages well"
- **Problem**: "ages well" is an idiom.
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom.
- **Confidence**: medium
- **Suggested fix**: "is the shape that stays easy to read over time"

### 31
- **Severity**: language
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/nothing-arrives.html:18
- **Quote**: "Nothing in Assurance beyond the client column, or nothing at all."
- **Problem**: "the client column" is not explained on the page.
- **Evidence**: Task brief: undefined terms. CLAUDE.md, "What this site is for": define a term before using it.
- **Confidence**: low
- **Suggested fix**: "Assurance shows the event only on the phone, or shows nothing at all."

### 32
- **Severity**: language
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/offline-queue.html:14
- **Quote**: "A phone keeps it and hands it over later"
- **Problem**: "hands it over" is a phrasal verb.
- **Evidence**: CLAUDE.md, "What this site is for": phrasal verbs.
- **Confidence**: low
- **Suggested fix**: "A phone keeps it and sends it later"

### 33
- **Severity**: language
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/schema-rejection.html:23
- **Quote**: "The first two are fixed on your side. Even the third begins with you supplying the exact path rather than describing it."
- **Problem**: "Even the third begins with you supplying" is hard to parse; the reader must work out that the app developer fixes it but needs the path from you.
- **Evidence**: Task brief: sentences a reader would need to read twice.
- **Confidence**: medium
- **Suggested fix**: "You fix the first two. The developer fixes the third, but needs the exact path from you."

### 34
- **Severity**: language
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/schema-rejection.html:25
- **Quote**: "on the assumption that apps will catch up"
- **Problem**: "catch up" is a phrasal verb.
- **Evidence**: CLAUDE.md, "What this site is for": phrasal verbs.
- **Confidence**: medium
- **Suggested fix**: "on the assumption that apps will be updated to match"

### 35
- **Severity**: language
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/sdk-vs-mobile-services.html:6
- **Quote**: "Three generations of Adobe mobile tooling share vocabulary and behave differently. Working out which one an app has"
- **Problem**: "Working out" is a phrasal verb. "Three generations" also contradicts the body, which puts AppMeasurement and Mobile Services in one "previous generation" (line 15): three products, two generations.
- **Evidence**: CLAUDE.md, "What this site is for": phrasal verbs. Internal contradiction with line 15.
- **Confidence**: medium
- **Suggested fix**: "Three Adobe mobile tools share vocabulary and behave differently. Finding out which one an app has decides most of what follows." (128)

### 36
- **Severity**: language
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/timing.html:18
- **Quote**: "That is the tell: a fault only some people can reproduce"
- **Problem**: "the tell" (a card-game term for a revealing sign) is culture-specific.
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom; no culture-specific references.
- **Confidence**: high
- **Suggested fix**: "That is the sign: a fault only some people can reproduce"

### 37
- **Severity**: language
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/timing.html:20
- **Quote**: "will pass every test and fail in the field."
- **Problem**: "in the field" is an idiom.
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom.
- **Confidence**: low
- **Suggested fix**: "will pass every test and fail on real users' phones."

### 38
- **Severity**: language
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/what-tags-can-change.html:14
- **Quote**: "the list is shorter than the web one and a good deal longer than nothing."
- **Problem**: "a good deal" is an idiom, and "longer than nothing" is a figure that needs decoding.
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom.
- **Confidence**: medium
- **Suggested fix**: "the list is shorter than the web one, but it is not empty."

### 39
- **Severity**: language
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/what-tags-can-change.html:15
- **Quote**: "anything held in it reaches phones that are already installed"
- **Problem**: Apps are installed, not phones; the sentence says something that cannot be true.
- **Evidence**: Task brief: grammar errors; sentences a reader would need to read twice.
- **Confidence**: high
- **Suggested fix**: "anything held in it reaches apps that are already installed"

### 40
- **Severity**: language
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/what-tags-can-change.html:27
- **Quote**: "So &ldquo;can we add this in Launch&rdquo; turns into one question back"
- **Problem**: "Launch" (the old name for Tags) is used nowhere else on the page, which says "tag property", and "turns into one question back" is unclear.
- **Evidence**: CLAUDE.md, "What this site is for": define a term before using it; plain word over idiom.
- **Confidence**: medium
- **Suggested fix**: "So when somebody asks &ldquo;can we add this in the tag property&rdquo;, answer with one question"

### 41
- **Severity**: language
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/where-xdm-comes-from.html:21
- **Quote**: "That is not an inconsistency somebody failed to tidy up."
- **Problem**: "tidy up" is a phrasal verb.
- **Evidence**: CLAUDE.md, "What this site is for": phrasal verbs.
- **Confidence**: low
- **Suggested fix**: "That is not an inconsistency somebody failed to fix."

### 42
- **Severity**: language
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/wrong-dataset.html:6
- **Quote**: "nothing anywhere reports an error. Usually the routing is right and pointed somewhere else."
- **Problem**: "right and pointed somewhere else" reads as a contradiction and needs a second reading. "reports ... reports" also repeats the word in two senses.
- **Evidence**: Task brief: sentences a reader would need to read twice.
- **Confidence**: medium
- **Suggested fix**: "Events reach Adobe, reports stay empty, and no error appears anywhere. Usually the routing works but sends the data to a place nobody is looking." (145)

### 43
- **Severity**: language
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/xdm-vs-contextdata.html:17
- **Quote**: "XDM turns that around."
- **Problem**: "turns that around" is a phrasal verb with a figurative meaning.
- **Evidence**: CLAUDE.md, "What this site is for": phrasal verbs.
- **Confidence**: high
- **Suggested fix**: "XDM does the opposite."

### 44
- **Severity**: language
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/xdm-vs-contextdata.html:18
- **Quote**: "after the people who built it have moved on."
- **Problem**: "moved on" is a phrasal verb (here: left the job).
- **Evidence**: CLAUDE.md, "What this site is for": phrasal verbs.
- **Confidence**: low
- **Suggested fix**: "after the people who built it have left."

### 45
- **Severity**: language
- **Page**: amitdusane-site-complete/content/aep-mobile-sdk/kb/xdm-vs-contextdata.html:19
- **Quote**: "you cannot invent a field on a Tuesday afternoon."
- **Problem**: The figure means "casually, without planning"; a non-native reader may take it literally.
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom.
- **Confidence**: low
- **Suggested fix**: "you cannot add a field whenever you like."

END OF FINDINGS
