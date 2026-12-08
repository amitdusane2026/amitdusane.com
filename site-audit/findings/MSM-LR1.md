# MSM-LR1 findings

- **Batch**: MSM-LR1
- **Check**: LR (Language and house rules)
- **Scope**: the 21 files directly in `amitdusane-site-complete/content/mobile-sdk-migration/` (steps 01 to 15 including 08a to 08d, `_index.html`, `references.html`). Not `kb/`.
- **Files read**: all 21 in scope, in full; `CLAUDE.md`; `content-component-rulebook.html` (voice and prose rules, front matter, checklist); `QA_Rulebook.html`.
- **Number of findings**: 21 (rule 7, language 14)

Procedure-world component vocabulary (`narrative`, `call`, `actionblock`, `mini-tbl`, `code`, `pfswitch`, `why-row`) was not reported against the learning-world quick reference, because that table governs the learning world. The one shared component, `shot-box`, matches the quick reference on all five pages that use it. No inline citation markers, no journey wording and no Adobe-as-authority phrasing were found. The only first-person text outside the Why? labels is quoted speech (07, line 44), which is allowed.

---

### 1
- **Severity**: rule
- **Page**: `amitdusane-site-complete/content/mobile-sdk-migration/01-understand-what-is-changing.html` line 6
- **Quote**: "Three things change when an app moves to the Edge Network: how it sends, where the data lands, and how lifecycle is counted."
- **Problem**: The description is 163 characters, over the 160 limit, so Google will cut it off.
- **Evidence**: `content-component-rulebook.html`, Front matter: "Length 110 to 160 characters. Over 160 truncates in Google."; CLAUDE.md, Front matter.
- **Confidence**: high
- **Suggested fix**: "Three things change when an app moves to the Edge Network: how it sends, where data lands, and how lifecycle is counted. One thing does not: your report suite." (159)

### 2
- **Severity**: rule
- **Page**: `amitdusane-site-complete/content/mobile-sdk-migration/04-create-the-schema-and-the-dataset.html` line 6
- **Quote**: "One ExperienceEvent schema with three Adobe field groups and one of your own, then a dataset made from it. The fields come from the inventory, not from a blank page."
- **Problem**: The description is 165 characters, over the 160 limit.
- **Evidence**: `content-component-rulebook.html`, Front matter, Length.
- **Confidence**: high
- **Suggested fix**: "...The fields come from the inventory, not a blank page." (160)

### 3
- **Severity**: rule
- **Page**: `amitdusane-site-complete/content/mobile-sdk-migration/08-replace-the-old-sdk.html` line 6
- **Quote**: "The first step a developer does. Take the old SDK out completely, put the current one in, and start it with one call."
- **Problem**: The description is 165 characters, over the 160 limit. It also uses two phrasal verbs ("take out", "put in") where plain verbs exist.
- **Evidence**: `content-component-rulebook.html`, Front matter, Length; CLAUDE.md, "That reader is not a native English speaker".
- **Confidence**: high
- **Suggested fix**: "The first developer step. Remove the old SDK completely, add the current one, and start it with one call. What to put in the ticket, and how to check it." (153)

### 4
- **Severity**: rule
- **Page**: `amitdusane-site-complete/content/mobile-sdk-migration/_index.html` line 52
- **Quote**: `s: "11–12"`
- **Problem**: An en dash, rendered on the front-page map as the step reference for "Identity and consent". Dashes are banned everywhere.
- **Evidence**: `content-component-rulebook.html`, Voice and prose rules: "No em-dashes or en-dashes anywhere. Not in prose, not in tables, not in SVG."
- **Confidence**: high
- **Suggested fix**: `s: "11, 12"`

### 5
- **Severity**: rule
- **Page**: `08a-replace-the-old-sdk-ios.html` line 18; `08b-replace-the-old-sdk-android.html` line 18; `08c-replace-the-old-sdk-react-native.html` line 18; `08d-replace-the-old-sdk-flutter.html` line 18 (all in `amitdusane-site-complete/content/mobile-sdk-migration/`)
- **Quote**: "How do I tell the generations apart?"
- **Problem**: First person "I" in a Why? label, on four pages. Every other Why? label in the guide avoids it, and step 8's own link to the same KB reads "What are v4, v5 and ACP?". "Tell apart" is also a phrasal verb.
- **Evidence**: `content-component-rulebook.html`, checklist: "Zero I / my / we / our / us outside quoted speech"; CLAUDE.md, Voice, Mechanics: "Second person only. Zero first person."
- **Confidence**: medium (the label can be read as the reader's own voice)
- **Suggested fix**: "How are the generations different?"

### 6
- **Severity**: rule
- **Page**: `amitdusane-site-complete/content/mobile-sdk-migration/04-create-the-schema-and-the-dataset.html` line 27
- **Quote**: "Leave the Profile switch off unless your organisation uses Real-Time Customer Profile."
- **Problem**: British spelling.
- **Evidence**: `content-component-rulebook.html`, Voice and prose rules: "American spelling Throughout."
- **Confidence**: high
- **Suggested fix**: "organization"

### 7
- **Severity**: rule
- **Page**: `amitdusane-site-complete/content/mobile-sdk-migration/08b-replace-the-old-sdk-android.html` line 17
- **Quote**: "It is version 1.x of the SDK, and it is recognised by the MobileCore.start call."
- **Problem**: British spelling.
- **Evidence**: `content-component-rulebook.html`, Voice and prose rules: "American spelling Throughout."
- **Confidence**: high
- **Suggested fix**: "recognized"

### 8
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/mobile-sdk-migration/08a-replace-the-old-sdk-ios.html` line 18
- **Quote**: "What is Xcode showing them?"
- **Problem**: "Them" has no referent in the label or the row, so the question cannot be understood without opening the link.
- **Evidence**: CLAUDE.md, "That reader is not a native English speaker" (sentences a reader must read twice).
- **Confidence**: high
- **Suggested fix**: "What is Xcode?"

### 9
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/mobile-sdk-migration/08a-replace-the-old-sdk-ios.html` line 33
- **Quote**: "From the core package, tick AEPCore, AEPLifecycle and AEPSignal."
- **Problem**: "Tick" is British usage for selecting a checkbox and is unfamiliar to many non-native readers.
- **Evidence**: `content-component-rulebook.html`, "American spelling Throughout"; CLAUDE.md, plain word over idiom.
- **Confidence**: medium
- **Suggested fix**: "From the core package, select AEPCore, AEPLifecycle and AEPSignal."

### 10
- **Severity**: language
- **Page**: `01-understand-what-is-changing.html` line 26; `_index.html` line 93 (premise)
- **Quote**: "so the reports carry on without a break"
- **Problem**: "Carry on" is a phrasal verb a non-native reader may not decode; a plain verb exists.
- **Evidence**: CLAUDE.md, "Plain word over idiom, every time."
- **Confidence**: medium
- **Suggested fix**: "so the reports continue without a break"

### 11
- **Severity**: language
- **Page**: `01-understand-what-is-changing.html` line 27; `11-move-the-logged-in-id.html` line 14
- **Quote**: "The Experience Cloud ID (ECID) on each phone moves across by itself on the first launch of the new version"
- **Problem**: "Moves across" is a phrasal verb with no clear destination; the reader has to guess that the new SDK keeps the old ID.
- **Evidence**: CLAUDE.md, "Plain word over idiom, every time."
- **Confidence**: medium
- **Suggested fix**: "The new SDK keeps the Experience Cloud ID (ECID) on each phone automatically on the first launch"

### 12
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/mobile-sdk-migration/08b-replace-the-old-sdk-android.html` line 36
- **Quote**: "Replace it with the exact BOM version your team has tested, such as sdk-bom:3.x.y, and move it on purpose."
- **Problem**: "Move it on purpose" is idiomatic for "upgrade it deliberately" and does not say what is moved or when.
- **Evidence**: CLAUDE.md, "That reader is not a native English speaker".
- **Confidence**: medium
- **Suggested fix**: "...and change it only when your team chooses to upgrade."

### 13
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/mobile-sdk-migration/12-carry-consent-across.html` line 65
- **Quote**: "it is only called again when the user changes their mind."
- **Problem**: "Changes their mind" is an idiom.
- **Evidence**: CLAUDE.md, "Plain word over idiom, every time."
- **Confidence**: high
- **Suggested fix**: "when the user makes a different choice."

### 14
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/mobile-sdk-migration/15-retire-the-old-path.html` line 34
- **Quote**: "for newer apps it simply shortens the tail."
- **Problem**: "The tail" is an undefined metaphor (the long tail of old versions); nothing on the page explains it.
- **Evidence**: CLAUDE.md, "Define a technical term before using it"; "Plain word over idiom".
- **Confidence**: medium
- **Suggested fix**: "for newer apps it only ends the old path sooner."

### 15
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/mobile-sdk-migration/15-retire-the-old-path.html` line 35
- **Quote**: "The processing rules are deleted on release day, as a tidy-up. ... Rules come out last"
- **Problem**: "Tidy-up" is British idiom and "come out" is a phrasal verb meaning "are removed"; both need decoding.
- **Evidence**: CLAUDE.md, "Plain word over idiom, every time."
- **Confidence**: medium
- **Suggested fix**: "...deleted on release day, to clean up the setup. ... Remove the rules last"

### 16
- **Severity**: language
- **Page**: `15-retire-the-old-path.html` line 22; `01-understand-what-is-changing.html` line 54
- **Quote**: "Agree a threshold with the report users" / "Agree these three things before step 2"
- **Problem**: Transitive "agree something" is British usage; American English and most learners expect "agree on".
- **Evidence**: `content-component-rulebook.html`, "American spelling Throughout"; CLAUDE.md, non-native reader.
- **Confidence**: medium
- **Suggested fix**: "Agree on a threshold with the report users" / "Agree on these three things before step 2"

### 17
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/mobile-sdk-migration/15-retire-the-old-path.html` line 6
- **Quote**: "Watch old app versions fade, and switch the old path off only when their share is too small to matter."
- **Problem**: "Fade" is a figure of speech for a falling share; the plain statement is available.
- **Evidence**: CLAUDE.md, "Plain word over idiom, every time."
- **Confidence**: low
- **Suggested fix**: "Watch the share of old app versions fall, and switch the old path off only when it is too small to matter. v4 apps and newer apps are retired in different ways." (160)

### 18
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/mobile-sdk-migration/10-replace-trackstate-and-trackaction.html` line 27
- **Quote**: "An action carries web.webInteraction, so Analytics counts it as a link, as trackAction was."
- **Problem**: "A link" here means an Analytics custom link hit, not a hyperlink; the term is undefined on this page, while step 13 calls the same thing "a custom link".
- **Evidence**: CLAUDE.md, "Define a technical term before using it in an argument."
- **Confidence**: medium
- **Suggested fix**: "so Analytics counts it as a custom link, as trackAction was."

### 19
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/mobile-sdk-migration/09-register-the-edge-extensions.html` line 62
- **Quote**: "The full name for Edge Identity keeps it apart from the old Identity extension."
- **Problem**: "Keeps it apart" is a phrasal construction; a plain verb exists.
- **Evidence**: CLAUDE.md, "Plain word over idiom, every time."
- **Confidence**: low
- **Suggested fix**: "The full name separates Edge Identity from the old Identity extension."

### 20
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/mobile-sdk-migration/06-create-the-datastream.html` line 37
- **Quote**: "Users who update now appear in one suite and users who have not in another"
- **Problem**: The verb is dropped from the second clause ("have not [updated] [appear]"), so the sentence needs a second reading.
- **Evidence**: CLAUDE.md, "That reader is not a native English speaker" (sentences read twice).
- **Confidence**: high
- **Suggested fix**: "Users who update appear in one suite and users who have not updated appear in another"

### 21
- **Severity**: language
- **Page**: `02-find-out-which-sdk-the-app-has.html` line 20; `03-take-inventory.html` line 27; `08a-replace-the-old-sdk-ios.html` line 22
- **Quote**: "with names starting AEP on iOS" / "Keys starting &&" / "Remove every pod starting ACP"
- **Problem**: "Starting" needs "with" in standard American English; without it the phrase reads as a grammar slip.
- **Evidence**: Grammar; `content-component-rulebook.html`, "American spelling Throughout".
- **Confidence**: low
- **Suggested fix**: "names starting with AEP" / "Keys starting with &&" / "every pod starting with ACP"

END OF FINDINGS
