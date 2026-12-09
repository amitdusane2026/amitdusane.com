# AWS-LR2 findings

- **Batch**: AWS-LR2
- **Check**: LR (Language and house rules)
- **Scope**: the 21 files in `amitdusane-site-complete/content/aep-web-sdk/kb/`
- **Files read**: all 21 in scope, in full; `CLAUDE.md`; `content-component-rulebook.html` (voice and prose rules, front matter, checklist); `QA_Rulebook.html`; `site-audit/findings/AWS-LR1.md` for consistency with the step pages. Every class used in scope (`khook`, `arch`, `at`, `mini-tbl`) exists in `world-shell.css`.
- **Number of findings**: 19 (wrong 2, rule 3, language 14)

KB pages use the procedure-world vocabulary (`khook`, `arch`, `mini-tbl`), which matches the Mobile SDK knowledge base, so it was not reported against the learning-world quick reference. No first person, no inline citation markers, no journey wording and no Adobe-as-authority phrasing were found. Step numbers cited in the KB (7, 8, 10, 12, 14) match the step files. Twenty of twenty-one descriptions are within 110 to 160 characters.

---

### 1
- **Severity**: rule
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/kb/glossary.html` line 6
- **Quote**: "The terms this guide uses, from datastream and XDM to identity map and Update variable, each in one line."
- **Problem**: The description is 105 characters, under the 110 minimum.
- **Evidence**: `content-component-rulebook.html`, checklist: "`description` present, 110 to 160 characters"; CLAUDE.md, Front matter.
- **Confidence**: high
- **Suggested fix**: "The terms this guide uses, from datastream and XDM to identity map and Update variable, each explained in one line." (114)

### 2
- **Severity**: rule
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/kb/names.html` line 19
- **Quote**: "search results &ndash; library loaded &ndash; set search variables &ndash; 20"
- **Problem**: Three en dashes in the rule name, rendered on the page. Dashes are banned everywhere.
- **Evidence**: `content-component-rulebook.html`, Voice and prose rules, "No dashes": "No em-dashes or en-dashes anywhere."
- **Confidence**: high
- **Suggested fix**: "search results - library loaded - set search variables - 20" (plain hyphens, as `XDM - Global` already uses)

### 3
- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/kb/names.html` line 19
- **Quote**: "Name each rule for where it runs, when, what it does, and its order: \"search results &ndash; library loaded &ndash; set search variables &ndash; 20\"."
- **Problem**: The guide's own rules do not follow this convention. Step 11 tells the reader to name the same rule "search results – set search variables – 20", with no "when" part, and step 10's rules also omit it. A reader who follows the KB gets a different name from the one steps 11 and 12 tell them to find.
- **Evidence**: `11-track-internal-search.html` line 18; `10-track-page-views.html` lines 16 and 26; `12-send-the-logged-in-id.html` line 24.
- **Confidence**: medium
- **Suggested fix**: Use the step 11 name in the example, "search results - set search variables - 20", and drop "when" from the rule; or add "library loaded" to the step names.

### 4
- **Severity**: rule
- **Page**: `kb/cookies.html` line 15; `kb/fieldgroup.html` line 16; `kb/schema.html` line 16; `kb/profile.html` lines 15 and 16; `kb/xdm-vs-data.html` line 17 (all in `amitdusane-site-complete/content/aep-web-sdk/`)
- **Quote**: "your organisation ID"; "your organisation's tenant name"; "named after your organisation"; "personalisation"; "counts towards what your licence allows"; "does not recognise"
- **Problem**: British spellings: organisation (three times), personalisation, licence, recognise, and "towards" (American "toward").
- **Evidence**: `content-component-rulebook.html`, Voice and prose rules: "American spelling. Throughout."; checklist: "American spelling".
- **Confidence**: high
- **Suggested fix**: "organization", "personalization", "counts toward what your license allows", "recognize"

### 5
- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/kb/cookies.html` line 17
- **Quote**: "Logged-in visitors are the exception, because the customer ID from step 12 is the same on every device."
- **Problem**: The paragraph is about unique visitor numbers, and in this guide the customer ID goes to the dataset only, while Analytics keeps counting browsers. A reader would expect Analytics unique visitors to be exact for logged-in people, which this implementation does not deliver.
- **Evidence**: `kb/identity.html` line 18: "the customer ID goes to the dataset only ... Analytics, in this guide, keeps counting browsers."
- **Confidence**: medium
- **Suggested fix**: "Logged-in visitors are the exception in the dataset, because the customer ID from step 12 is the same on every device."

### 6
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/kb/go-live.html` line 16
- **Quote**: "one person owns the plan, the schema and the Tags property together, so they stay in step."
- **Problem**: "In step" is an idiom, and in a guide made of numbered steps it reads as a reference to steps. The same idiom was reported on step 15.
- **Evidence**: CLAUDE.md, "Plain word over idiom, every time."
- **Confidence**: high
- **Suggested fix**: "so they keep matching each other."

### 7
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/kb/datastream.html` lines 14 and 15
- **Quote**: "A datastream is the routing slip that comes with every event." ... "It lives in Adobe, not on the page. The page sends only the datastream's ID."
- **Problem**: "Routing slip" is office jargon a non-native reader may not know, and the opener says the datastream comes with every event while the next line says only its ID does. The reader has to read both twice.
- **Evidence**: CLAUDE.md, "Analogies only from things every human has met"; "Plain word over idiom".
- **Confidence**: medium
- **Suggested fix**: "A datastream is a set of delivery instructions stored in Adobe. Every event names it, and it says which products receive the event."

### 8
- **Severity**: language
- **Page**: `kb/edge.html` line 6; `kb/glossary.html` lines 16 and 32; `kb/websdk.html` line 16; `kb/validation.html` line 16; `kb/datastream.html` line 16; `kb/data-elements.html` line 17 (all in `amitdusane-site-complete/content/aep-web-sdk/`)
- **Quote**: "sends the event on to each Adobe product"; "send it on"; "received and passed on"; "looks up the visitor's city"; "an object you build up and then send"
- **Problem**: Phrasal verbs ("send on", "pass on", "look up", "build up") have no literal meaning for a non-native reader.
- **Evidence**: CLAUDE.md, "Plain word over idiom", and the note that phrasal verbs score easy and read hard.
- **Confidence**: medium
- **Suggested fix**: "forwards the event to each Adobe product"; "forward it"; "received and forwarded"; "finds the visitor's city"; "an object you fill and then send"

### 9
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/kb/library.html` line 15
- **Quote**: "Everything you build in Tags, the extension, the data elements and the rules, is stored in Adobe."
- **Problem**: A list set off by commas inside the subject reads as four separate items, so the reader has to go back to find the verb.
- **Evidence**: CLAUDE.md, Voice: "Put the subject at the front. One idea per sentence."
- **Confidence**: medium
- **Suggested fix**: "Everything you build in Tags is stored in Adobe: the extension, the data elements and the rules."

### 10
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/kb/library.html` line 17
- **Quote**: "while the live site carries on unchanged."
- **Problem**: "Carries on" is a phrasal verb with no literal meaning.
- **Evidence**: CLAUDE.md, "Plain word over idiom".
- **Confidence**: medium
- **Suggested fix**: "while the live site stays unchanged."

### 11
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/kb/names.html` line 17
- **Quote**: "When several rules start on the same event ... Every rule starts at 50, and two rules with the same number run in no fixed order."
- **Problem**: "Start" means two things in one paragraph: a rule being triggered, then a rule's default order number. The second sentence reads as if every rule runs at step 50.
- **Evidence**: CLAUDE.md, "That reader is not a native English speaker"; Voice, one idea per sentence.
- **Confidence**: medium
- **Suggested fix**: "A new rule has order 50 by default, and two rules with the same number run in no fixed order."

### 12
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/kb/measurement-plan.html` line 14
- **Quote**: "Without one, you build fields nobody asked for and miss the ones they need."
- **Problem**: "They" has no antecedent: the only candidate is "nobody".
- **Evidence**: Task brief, grammar.
- **Confidence**: medium
- **Suggested fix**: "Without one, you build fields nobody asked for and miss the ones people need."

### 13
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/kb/measurement-plan.html` line 6
- **Quote**: "Every later step builds one column of it."
- **Problem**: A step does not build a column of a document; the reader cannot tell what this means. The body says the plan tells you what to build.
- **Evidence**: CLAUDE.md, "Plain word over idiom"; sentence a reader would read twice.
- **Confidence**: medium
- **Suggested fix**: "Every later step builds what one of its columns names."

### 14
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/kb/glossary.html` line 18
- **Quote**: "Experience Data Model, the shared set of field names schemas are built from"
- **Problem**: With "that" left out, "field names schemas" reads as one noun phrase, so the line needs a second read.
- **Evidence**: CLAUDE.md, "That reader is not a native English speaker".
- **Confidence**: medium
- **Suggested fix**: "Experience Data Model, the shared set of field names that schemas are built from"

### 15
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/kb/datalayer.html` line 18
- **Quote**: "and agree it with the developer before step 8."
- **Problem**: Transitive "agree it" is British usage and hard for a non-native reader to parse. The same form was reported on step 3 and step 12.
- **Evidence**: CLAUDE.md, "That reader is not a native English speaker"; `content-component-rulebook.html`, "American spelling".
- **Confidence**: medium
- **Suggested fix**: "and agree on it with the developer before step 8."

### 16
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/kb/consent.html` line 16
- **Quote**: "A visitor who refused sends nothing until they change their mind."
- **Problem**: "Change their mind" is an idiom.
- **Evidence**: CLAUDE.md, "Plain word over idiom, every time."
- **Confidence**: low
- **Suggested fix**: "A visitor who refused sends nothing until they accept."

### 17
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/kb/go-live.html` line 17
- **Quote**: "They will never match exactly, because of consent, blockers and bots"
- **Problem**: "Blockers" is used without saying what is blocked; a reader new to the field will not know it means ad and tracking blockers.
- **Evidence**: CLAUDE.md, "Define a technical term before using it in an argument."
- **Confidence**: low
- **Suggested fix**: "because of consent, ad blockers and bots"

### 18
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/kb/fieldgroup.html` line 16
- **Quote**: "It lives under your organisation's tenant name, which looks like <code>_yourtenant</code> in this guide"
- **Problem**: The tenant name does not "look like" anything in the guide; the guide writes a placeholder for it. The reader may think `_yourtenant` is the literal format.
- **Evidence**: CLAUDE.md, sentence a reader would read twice.
- **Confidence**: low
- **Suggested fix**: "It lives under your organization's tenant name, which this guide writes as <code>_yourtenant</code>"

### 19
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/kb/glossary.html` line 30
- **Quote**: "The rule action that writes values into the event"
- **Problem**: Update variable writes into a Variable data element, not the event; `names.html` line 15 stresses that it sends nothing. The glossary line blurs the distinction the KB exists to teach.
- **Evidence**: `kb/names.html` line 15.
- **Confidence**: low
- **Suggested fix**: "The rule action that writes values into a Variable data element, ready to send"

END OF FINDINGS
