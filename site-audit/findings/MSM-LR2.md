# MSM-LR2 findings

- **Batch**: MSM-LR2
- **Check**: LR (Language and house rules)
- **Scope**: `amitdusane-site-complete/content/mobile-sdk-migration/kb/` (20 files)
- **Files read**: _index.html, analytics-fieldgroup.html, consent.html, contextdata.html, datastream.html, edge-path.html, events-list.html, glossary.html, identity.html, lifecycle.html, long-tail.html, parity.html, processing-rules.html, release-path.html, retire.html, schema.html, tag-property.html, validation.html, varmap.html, which-sdk.html
- **Number of findings**: 21 (rule 5, language 16)

Checked and clean across all 20 files: no em or en dashes, no first person, no citation markers, no citing Adobe as the authority, no reading-journey wording. All component classes used (`khook`, `mn`, `mini-tbl`, `arch`/`at`) exist in `static/world-shell.css`, the procedure world's stylesheet. Nineteen descriptions are within 110 to 160 characters.

---

### 1
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/mobile-sdk-migration/kb/which-sdk.html:6
- **Quote**: "v4, v5 and the current SDK, how to tell them apart in the code, and what each one costs to leave."
- **Problem**: The description is 97 characters, under the 110 minimum. The other 19 files are all in range.
- **Evidence**: content-component-rulebook.html, Front matter: "Length 110 to 160 characters"; section checklist item 1. CLAUDE.md, Front matter.
- **Confidence**: high
- **Suggested fix**: "v4, v5 and the current SDK: how to tell them apart in the code, and how much work it takes to leave each one for the Edge Network." (131)

### 2
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/mobile-sdk-migration/kb/parity.html:14
- **Quote**: "Parity means the new version reports the same behaviour as the old one."
- **Problem**: British spelling. The site uses American spelling throughout.
- **Evidence**: content-component-rulebook.html, Voice and prose rules: "American spelling Throughout"; section checklist.
- **Confidence**: high
- **Suggested fix**: "the same behavior as the old one."

### 3
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/mobile-sdk-migration/kb/retire.html:18
- **Quote**: "Doing it the other way round is the common failure. ... there is no way to fill them afterwards."
- **Problem**: "the other way round" and "afterwards" are British forms, and "the other way round" is also an idiom a non-native reader must decode.
- **Evidence**: content-component-rulebook.html, Voice and prose rules: American spelling. CLAUDE.md, "What this site is for": plain word over idiom.
- **Confidence**: high
- **Suggested fix**: "Doing it in the opposite order is the common failure. ... there is no way to fill them later."

### 4
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/mobile-sdk-migration/kb/validation.html:16
- **Quote**: "It proves the event fitted the schema."
- **Problem**: "fitted" is the British past tense in this sense; American usage is "fit". A plainer verb also avoids the question.
- **Evidence**: content-component-rulebook.html, Voice and prose rules: American spelling.
- **Confidence**: medium
- **Suggested fix**: "It proves the event matched the schema."

### 5
- **Severity**: language
- **Page**: amitdusane-site-complete/content/mobile-sdk-migration/kb/lifecycle.html:16
- **Quote**: "Sessions are worked out at reporting time instead."
- **Problem**: Phrasal verb. "Worked out" has several meanings (solved, exercised, calculated) and a non-native reader has to guess which one is meant.
- **Evidence**: CLAUDE.md, "What this site is for": the reader is not a native speaker; idioms and phrasal verbs; plain word over idiom.
- **Confidence**: high
- **Suggested fix**: "Sessions are calculated at reporting time instead."

### 6
- **Severity**: language
- **Page**: amitdusane-site-complete/content/mobile-sdk-migration/kb/identity.html:17
- **Quote**: "Use the same name as the old identifier type, so the data lines up."
- **Problem**: Phrasal verb. "Lines up" does not say what has to agree with what.
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom.
- **Confidence**: high
- **Suggested fix**: "so old and new data match."

### 7
- **Severity**: language
- **Page**: amitdusane-site-complete/content/mobile-sdk-migration/kb/edge-path.html:17
- **Quote**: "and keep that mapping in step with every app release."
- **Problem**: "In step with" is an idiom from marching. A non-native reader may not decode it.
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom.
- **Confidence**: high
- **Suggested fix**: "and update that mapping with every app release."

### 8
- **Severity**: language
- **Page**: amitdusane-site-complete/content/mobile-sdk-migration/kb/contextdata.html:6 (also edge-path.html:17)
- **Quote**: "Context data is a flat bag of keys that only processing rules understand."
- **Problem**: "Bag" is programmer slang used as a metaphor. The contextdata body itself says "a list of keys and values", so the description and edge-path use a different term for the same thing.
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom; analogies only from things every human has met.
- **Confidence**: medium
- **Suggested fix**: "Context data is a flat list of keys that only processing rules understand." (edge-path: "context data, a flat list of keys.")

### 9
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/mobile-sdk-migration/kb/edge-path.html:19
- **Quote**: "and plan the rewrite for the next one, the same way processing rules are a fallback on the web."
- **Problem**: The comparison assumes the reader has read the Web SDK Migration guide. It names nothing, links nothing and recaps nothing, so a reader who arrives from search cannot understand it.
- **Evidence**: CLAUDE.md, Section anatomy: "The completed-site rule"; content-component-rulebook.html rule 5, "Never assume a journey the reader may not have taken."
- **Confidence**: medium
- **Suggested fix**: "and plan the rewrite for the next one."

### 10
- **Severity**: language
- **Page**: amitdusane-site-complete/content/mobile-sdk-migration/kb/consent.html:45
- **Quote**: "That is usually the app's own consent screen, not the SDK, which is why it has to be asked."
- **Problem**: "It" has no clear referent. The sentence means the developer must be asked, but "it" reads as the SDK or the screen, so the reader has to read it twice.
- **Evidence**: CLAUDE.md, Voice, Mechanics: "When the subject changes, name it again rather than reaching for 'this' or 'it'."
- **Confidence**: medium
- **Suggested fix**: "That is usually the app's own consent screen, not the SDK, so ask the developer."

### 11
- **Severity**: language
- **Page**: amitdusane-site-complete/content/mobile-sdk-migration/kb/datastream.html:14
- **Quote**: "The app only knows the Edge Network."
- **Problem**: "Knows" is used figuratively and is ambiguous. The intended meaning is that the app sends only to the Edge Network and the datastream decides the rest.
- **Evidence**: CLAUDE.md, "What this site is for": plain word; Voice, Mechanics: say the thing before explaining it.
- **Confidence**: medium
- **Suggested fix**: "The app sends only to the Edge Network."

### 12
- **Severity**: language
- **Page**: amitdusane-site-complete/content/mobile-sdk-migration/kb/long-tail.html:15
- **Quote**: "phones with updates switched off, and phones that are opened twice a year."
- **Problem**: A phone is not "opened" twice a year; the app is. Read literally, the sentence describes something else.
- **Evidence**: CLAUDE.md, "What this site is for": the reader is not a native speaker.
- **Confidence**: medium
- **Suggested fix**: "and apps that are opened twice a year."

### 13
- **Severity**: language
- **Page**: amitdusane-site-complete/content/mobile-sdk-migration/kb/long-tail.html:17
- **Quote**: "chart the share of visits from old SDK versions each month, using App ID."
- **Problem**: App ID carries the app's name and version, not the SDK version. parity.html:15 says so correctly. A reader may look for an SDK version in App ID and not find one.
- **Evidence**: CLAUDE.md, "What this site is for": define a term before using it; parity.html:15 for the consistent wording.
- **Confidence**: medium
- **Suggested fix**: "chart the share of visits from old app versions each month, using App ID."

### 14
- **Severity**: language
- **Page**: amitdusane-site-complete/content/mobile-sdk-migration/kb/processing-rules.html:14
- **Quote**: "In this migration they do two jobs at once: nothing for the new version, everything for the old ones."
- **Problem**: A paradox ("nothing" called a job) that the reader has to solve before it makes sense. It is the kind of construction CLAUDE.md asks to cut.
- **Evidence**: CLAUDE.md, Voice, Mechanics: cut the turn construction; Amit's ruling against constructions admired for their shape; put the subject first, one idea per sentence.
- **Confidence**: medium
- **Suggested fix**: "In this migration the new version does not use them, but the old versions still need every one."

### 15
- **Severity**: language
- **Page**: amitdusane-site-complete/content/mobile-sdk-migration/kb/validation.html:17 (also parity.html:19, "link names change format")
- **Quote**: "It proves the screen became a page view, the action became a link, and each slot reached its eVar."
- **Problem**: "Link" here means an Analytics link-tracking hit, not a hyperlink. It is never defined in either file, and a non-native reader will take it literally.
- **Evidence**: CLAUDE.md, "What this site is for": "Define a technical term before using it in an argument."
- **Confidence**: medium
- **Suggested fix**: "the action became a link-tracking hit"

### 16
- **Severity**: language
- **Page**: amitdusane-site-complete/content/mobile-sdk-migration/kb/tag-property.html:15
- **Quote**: "the report suite, the tracking server, the timeout."
- **Problem**: "The timeout" does not say which timeout. The session timeout is meant, but that term is defined only on the lifecycle page.
- **Evidence**: CLAUDE.md, "What this site is for": define a technical term before using it; Section anatomy: each page must be understandable on its own.
- **Confidence**: low
- **Suggested fix**: "the report suite, the tracking server, the session timeout."

### 17
- **Severity**: language
- **Page**: amitdusane-site-complete/content/mobile-sdk-migration/kb/retire.html:16
- **Quote**: "If something unexpected appears, adding the extension back restores them."
- **Problem**: "Them" could mean the old versions, the reports or the data. The reader has to work out the referent.
- **Evidence**: CLAUDE.md, Voice, Mechanics: name the subject again rather than using a bare pronoun.
- **Confidence**: low
- **Suggested fix**: "adding the extension back restores their data."

### 18
- **Severity**: language
- **Page**: amitdusane-site-complete/content/mobile-sdk-migration/kb/retire.html:19
- **Quote**: "Put the date in the calendar when the threshold is reached, not when the release ships."
- **Problem**: It does not say which date, and "put the date in the calendar" is figurative. A reader cannot tell whether this means the retirement date or a review date.
- **Evidence**: CLAUDE.md, Voice, Mechanics: say the thing before explaining it; "What this site is for": plain word over idiom.
- **Confidence**: medium
- **Suggested fix**: "Set the retirement date when the threshold is reached, not on release day."

### 19
- **Severity**: language
- **Page**: amitdusane-site-complete/content/mobile-sdk-migration/kb/glossary.html:18
- **Quote**: "The extension that sends straight to Adobe Analytics, the path being left"
- **Problem**: "The path being left" is ambiguous for a non-native reader: "left" can mean the direction, the remainder, or abandoned.
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom.
- **Confidence**: medium
- **Suggested fix**: "the old path this migration replaces"

### 20
- **Severity**: language
- **Page**: amitdusane-site-complete/content/mobile-sdk-migration/kb/long-tail.html:15-16 (also release-path.html:16)
- **Quote**: "phones with updates switched off" / "why the old path cannot be switched off on release day"
- **Problem**: Phrasal verb used three times for two different meanings: a phone setting and retiring a data path. Plain verbs remove the ambiguity.
- **Evidence**: CLAUDE.md, "What this site is for": idioms and phrasal verbs.
- **Confidence**: low
- **Suggested fix**: "phones with automatic updates disabled" / "cannot be retired on release day"

### 21
- **Severity**: language
- **Page**: amitdusane-site-complete/content/mobile-sdk-migration/kb/release-path.html:18
- **Quote**: "use a phased release where the store offers one"
- **Problem**: "Phased release" is store-specific jargon, used without a definition on a page that otherwise defines each stage it names, such as build and store review.
- **Evidence**: CLAUDE.md, "What this site is for": define a technical term before using it.
- **Confidence**: low
- **Suggested fix**: "use a phased release (the update reaches a few users first) where the store offers one"

END OF FINDINGS
