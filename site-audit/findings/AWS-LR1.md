# AWS-LR1 findings

- **Batch**: AWS-LR1
- **Check**: LR (Language and house rules)
- **Scope**: the 17 files directly in `amitdusane-site-complete/content/aep-web-sdk/` (steps 01 to 15, `_index.html`, `references.html`). Not `kb/`.
- **Files read**: all 17 in scope, in full; `CLAUDE.md`; `content-component-rulebook.html` (voice and prose rules, front matter, checklist); `QA_Rulebook.html`. Every class used in scope was checked against the stylesheets and exists.
- **Number of findings**: 17 (wrong 1, rule 5, language 11)

Procedure-world component vocabulary (`narrative`, `why-row`, `actionblock`, `call`, `gmap`, `gstep`, `plan-tbl`, `code`) was not reported against the learning-world quick reference, because that table governs the learning world; `h2` in a step body is the procedure-world norm. The shared `shot-box` matches the quick reference on all twelve uses. No inline citation markers, no journey wording and no Adobe-as-authority phrasing were found. Sixteen of seventeen descriptions are within 110 to 160 characters (12 and 13 sit at exactly 160).

---

### 1
- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/02-write-the-measurement-plan.html` line 39
- **Quote**: "Every other value needs an Analytics variable of its own, and step 10 fills it in the same rule."
- **Problem**: Step 10 fills only eVar1. eVar2, event1 and event2 are filled in step 11, in a different rule, so a reader who builds step 10 and finds them absent will think the step failed. "Fills it in the same rule" also does not say same as what.
- **Evidence**: `10-track-page-views.html` lines 24 and 41 (eVar1 only); `11-track-internal-search.html` lines 27 and 33 to 34.
- **Confidence**: high
- **Suggested fix**: "...and steps 10 and 11 set it in the same rule as its dataset field."

### 2
- **Severity**: rule
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/_index.html` line 6
- **Quote**: "Implement the Adobe Experience Platform Web SDK on a site with no Adobe tracking yet, sending every event to an Experience Platform dataset and to Adobe Analytics."
- **Problem**: The description is 163 characters, over the 160 limit, so Google will cut it off.
- **Evidence**: `content-component-rulebook.html`, Front matter: "Length 110 to 160 characters. Over 160 truncates in Google."; CLAUDE.md, Front matter.
- **Confidence**: high
- **Suggested fix**: "...sending every event to an Experience Platform dataset and Adobe Analytics." (160)

### 3
- **Severity**: rule
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/_index.html` lines 39, 41, 43, 45, 47
- **Quote**: `s: "4–5"`, `s: "6–7"`, `s: "8–9"`, `s: "10–11"`, `s: "12–13"`
- **Problem**: En dashes in the step references on the front-page map. Dashes are banned everywhere, including tables and figures.
- **Evidence**: `content-component-rulebook.html`, Voice and prose rules: "No em-dashes or en-dashes anywhere. Not in prose, not in tables, not in SVG."
- **Confidence**: high
- **Suggested fix**: `s: "4, 5"` (and the same for the other four)

### 4
- **Severity**: rule
- **Page**: `10-track-page-views.html` lines 16 and 26; `11-track-internal-search.html` line 18; `12-send-the-logged-in-id.html` line 24 (all in `amitdusane-site-complete/content/aep-web-sdk/`)
- **Quote**: "Rule 1 &middot; all pages &ndash; set page variables &ndash; order 1"; "search results &ndash; set search variables &ndash; 20"
- **Problem**: En dashes in the rule names, rendered on the page. In step 11 the reader is told to type this name, so the dash is also copied into their Tags property. Step 12 then names the rule as "... &ndash; 1" while step 10 labels it "... &ndash; order 1", so the name a reader looks for does not match.
- **Evidence**: `content-component-rulebook.html`, Voice and prose rules, "No dashes"; checklist: "Zero em-dashes or en-dashes".
- **Confidence**: high
- **Suggested fix**: Use plain hyphens, as `XDM - Global` already does, and one form throughout: "all pages - set page variables - 1", "search results - set search variables - 20".

### 5
- **Severity**: rule
- **Page**: `01-understand-what-you-are-building.html` line 56; `07-create-the-datastream.html` line 45; `_index.html` line 86 (all in `amitdusane-site-complete/content/aep-web-sdk/`)
- **Quote**: "The dataset needs an Experience Platform or Customer Journey Analytics licence."
- **Problem**: British spelling of the noun, three times. The site uses American spelling, and the same guide writes "MIT License" in every screenshot credit.
- **Evidence**: `content-component-rulebook.html`, Voice and prose rules: "American spelling. Throughout."; checklist: "American spelling".
- **Confidence**: high
- **Suggested fix**: "license"

### 6
- **Severity**: rule
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/03-design-the-data-layer.html` line 15
- **Quote**: "How do I read page code?"
- **Problem**: First person "I" in a Why? label. Every other Why? label in this guide avoids it.
- **Evidence**: `content-component-rulebook.html`, checklist: "Zero I / my / we / our / us outside quoted speech"; CLAUDE.md, Voice, Mechanics: "Second person only. Zero first person."
- **Confidence**: medium (the label can be read as the reader's own voice)
- **Suggested fix**: "How is page code read?"

### 7
- **Severity**: language
- **Page**: `09-create-the-data-elements.html` line 30; `12-send-the-logged-in-id.html` lines 21 and 29 (alt text) (all in `amitdusane-site-complete/content/aep-web-sdk/`)
- **Quote**: "Choose Data, tick Adobe Analytics."; "Tick Primary."; "the Primary box ticked"
- **Problem**: "Tick" for a checkbox is British usage. American usage, which the site follows, is "select" or "check".
- **Evidence**: `content-component-rulebook.html`, Voice and prose rules: "American spelling. Throughout."
- **Confidence**: medium
- **Suggested fix**: "select Adobe Analytics"; "Select Primary."; "the Primary box selected"

### 8
- **Severity**: language
- **Page**: `03-design-the-data-layer.html` line 20; `12-send-the-logged-in-id.html` line 33 (both in `amitdusane-site-complete/content/aep-web-sdk/`)
- **Quote**: "The customer ID is the one exception, and only once step 6 has agreed it."; "and agree it with whoever owns customer data."
- **Problem**: Transitive "agree it" is British usage and hard for a non-native reader to parse. In step 3 a step is also the thing that "agrees", which needs a second read.
- **Evidence**: CLAUDE.md, "That reader is not a native English speaker"; Voice, "Put the subject at the front. One idea per sentence."
- **Confidence**: medium
- **Suggested fix**: "...and only after it is agreed in step 6."; "and agree on it with whoever owns customer data."

### 9
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/08-install-the-web-sdk-extension.html` lines 14 and 42
- **Quote**: "adds Adobe's collection library to that property." ... "reaches the development site only after you build the library again."
- **Problem**: "Library" means two different things on one page: the Web SDK code (line 14), and the Tags build that is published to an environment (lines 29 to 30, 42). The second meaning is never stated, so a reader cannot tell why the Web SDK must be "built again".
- **Evidence**: CLAUDE.md, "Define a technical term before using it in an argument."
- **Confidence**: medium
- **Suggested fix**: Line 14: "adds the Web SDK code to that property." Line 42: "after you build the library, the package of your Tags changes, again."

### 10
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/13-handle-consent.html` line 32
- **Quote**: "How the rules in actions 2 and 3 start depends on your consent tool."
- **Problem**: On this page "action" also means a Tags rule action (the Set consent action), so "the rules in actions 2 and 3" reads as rules inside Tags actions. The reader needs a second read to see it means numbered items in the To do list.
- **Evidence**: CLAUDE.md, "That reader is not a native English speaker"; section type table, step: "Terse."
- **Confidence**: medium
- **Suggested fix**: "How the rules from items 2 and 3 above start depends on your consent tool."

### 11
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/02-write-the-measurement-plan.html` line 14
- **Quote**: "and a value in the plan that nobody needs is work for nothing."
- **Problem**: "Work for nothing" is an idiom; read literally it suggests unpaid work.
- **Evidence**: CLAUDE.md, "Plain word over idiom, every time."
- **Confidence**: medium
- **Suggested fix**: "is wasted work."

### 12
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/15-go-live.html` line 29
- **Quote**: "Someone must keep the plan, the rules and the schema in step with each other."
- **Problem**: "In step with" is an idiom, and in a guide made of numbered steps it reads as a reference to steps.
- **Evidence**: CLAUDE.md, "Plain word over idiom, every time."
- **Confidence**: high
- **Suggested fix**: "keep the plan, the rules and the schema matching each other."

### 13
- **Severity**: language
- **Page**: `10-track-page-views.html` line 52; `14-validate-against-the-plan.html` line 14 (both in `amitdusane-site-complete/content/aep-web-sdk/`)
- **Quote**: "Where each value ends up"; "so you check where the data ends up, not only what was sent."
- **Problem**: "Ends up" is a phrasal verb with no literal meaning for a non-native reader.
- **Evidence**: CLAUDE.md, "Plain word over idiom" and the note that phrasal verbs score easy and read hard.
- **Confidence**: medium
- **Suggested fix**: "Where each value is stored"; "so you check where the data arrives, not only what was sent."

### 14
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/05-add-your-fields-and-create-the-dataset.html` line 14
- **Quote**: "holds every value in your plan that has no standard field, named for what it means, such as the country site and the search term."
- **Problem**: "Named for what it means" can attach to the field group, the plan or the value, so the sentence needs a second read.
- **Evidence**: CLAUDE.md, Voice: "One idea per sentence. Say the thing before explaining it."
- **Confidence**: medium
- **Suggested fix**: "holds every value in your plan that has no standard field, such as the country site and the search term. Name each field for what it means."

### 15
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/01-understand-what-you-are-building.html` line 20
- **Quote**: "Note the sandbox name at the top of the screen. Everything in this guide is built in one sandbox."
- **Problem**: "Sandbox" is used, bolded, and relied on in steps 4, 9 and later, but never defined, and its everyday meaning (a children's play area) does not help.
- **Evidence**: CLAUDE.md, "Define a technical term before using it in an argument."
- **Confidence**: low (a procedure reader may know Experience Platform)
- **Suggested fix**: "Note the sandbox name at the top of the screen: a sandbox is a separate copy of Experience Platform."

### 16
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/11-track-internal-search.html` line 37
- **Quote**: "The events list replaces, it does not add"
- **Problem**: Comma splice in a box header, and "replaces" has no object, so it is unclear what is replaced.
- **Evidence**: Task brief, grammar; CLAUDE.md, Voice, "Cut the turn construction."
- **Confidence**: medium
- **Suggested fix**: "Each events list replaces the one before"

### 17
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/aep-web-sdk/13-handle-consent.html` line 34
- **Quote**: "After accepting, events flow. After refusing, no further events are sent"
- **Problem**: Dangling modifiers: grammatically it is the events that accept and refuse.
- **Evidence**: Task brief, grammar; CLAUDE.md, Voice: "Put the subject at the front."
- **Confidence**: medium
- **Suggested fix**: "After the visitor accepts, events are sent. After the visitor refuses, no further events are sent"

END OF FINDINGS
