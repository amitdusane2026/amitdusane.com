# WSM-LR2 findings

- **Batch**: WSM-LR2
- **Check**: LR (Language and house rules)
- **Scope**: `amitdusane-site-complete/content/web-sdk-migration/kb/` (26 files)
- **Files read**: _index.md, catalog.html, consent.html, contextdata.html, cookies.html, datalayer.html, datastream.html, edge.html, fieldgroup.html, forks.html, forward.html, glossary.html, governance.html, identity.html, library.html, names.html, parity.html, plugins.html, profile.html, rollout.html, ruleorder.html, schema.html, validation-rsid.html, varmap.html, websdk.html, xdm-vs-data.html
- **Number of findings**: 71 (rule 31, language 40)

Checked and clean across all 26 files: no first person, no inline citation markers. All component classes used (`khook`, `arch`/`at`, `kb-full-static`, `fulltag`, `call danger|mistake|margin`/`ct`, `mini-tbl`, `gmap`, `fig-svg`, `mn`, `code`/`copy`, `shot-box` family) exist in `static/world-shell.css`, the procedure world's stylesheet, so they are not reported against the learning-world quick reference. `xdm-vs-data.html` has no findings.

One pattern explains many of the language findings: the June 2026 text was written with dashes, and the dashes were later replaced with commas. The result is a large number of comma splices and lists that run into the main clause, so a sentence has to be read twice to find where one idea ends. Only the clearest instances are listed; the same pattern recurs in the box texts and tables of most pages.

Sixteen of the 25 page descriptions are under 110 characters. Character counts below were measured with a script, not estimated. Every suggested replacement was also measured and falls within 110 to 160.

---

### 1
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/catalog.html:6
- **Quote**: "A legacy-to-XDM lookup mapping AppMeasurement eVars, props, and events to Web SDK XDM fields."
- **Problem**: The description is 93 characters, under the 110 minimum.
- **Evidence**: content-component-rulebook.html, Front matter: "Length 110 to 160 characters"; section checklist. CLAUDE.md, Front matter.
- **Confidence**: high
- **Suggested fix**: "A lookup table that maps AppMeasurement variables, such as pageName, eVars, props and events, to their XDM fields and data object keys in the Web SDK." (150)

### 2
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/consent.html:6
- **Quote**: "How consent works in the Adobe Web SDK — gating an event queue rather than a single beacon — with your CMP."
- **Problem**: The description is 107 characters, under the 110 minimum, and contains two em dashes. "Gating" is also figurative for a non-native reader.
- **Evidence**: content-component-rulebook.html, Voice and prose rules: "No dashes"; Front matter: length 110 to 160.
- **Confidence**: high
- **Suggested fix**: "How consent works in the Adobe Web SDK: events wait in a queue until the visitor chooses, instead of the beacon being blocked, and how to wire it to your CMP." (158)

### 3
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/contextdata.html:6
- **Quote**: "The context data path in the Web SDK — sending Analytics context data through the Edge during migration."
- **Problem**: The description is 104 characters, under the 110 minimum, and contains an em dash.
- **Evidence**: content-component-rulebook.html, Voice and prose rules: "No dashes"; Front matter: length 110 to 160.
- **Confidence**: high
- **Suggested fix**: "How the Web SDK sends your existing Analytics context data through the Edge, so your current processing rules keep working during the migration." (144)

### 4
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/cookies.html:6
- **Quote**: "Which cookies change with the Web SDK and how to re-teach your CMP after migrating from AppMeasurement."
- **Problem**: The description is 103 characters, under the 110 minimum. "Re-teach your CMP" is also figurative and uses an undefined abbreviation.
- **Evidence**: content-component-rulebook.html, Front matter: length 110 to 160.
- **Confidence**: high
- **Suggested fix**: "Which cookies change when you move from AppMeasurement to the Web SDK, and which entries to add to and remove from your consent manager cookie list." (148)

### 5
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/datalayer.html:6
- **Quote**: "How to design a data layer the Web SDK can read cleanly when migrating from AppMeasurement."
- **Problem**: The description is 91 characters, under the 110 minimum.
- **Evidence**: content-component-rulebook.html, Front matter: length 110 to 160.
- **Confidence**: high
- **Suggested fix**: "How to design a data layer the Web SDK can read cleanly when migrating from AppMeasurement, and why single-page apps need an event-driven layer." (144)

### 6
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/forks.html:6
- **Quote**: "Five decisions to make up front before migrating Adobe Analytics from AppMeasurement to the Web SDK."
- **Problem**: The description is 100 characters, under the 110 minimum. "Up front" is also an idiom.
- **Evidence**: content-component-rulebook.html, Front matter: length 110 to 160.
- **Confidence**: high
- **Suggested fix**: "Five decisions to make and write down before migrating Adobe Analytics from AppMeasurement to the Web SDK, from the report suite to the Profile toggle." (151)

### 7
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/glossary.html:6
- **Quote**: "Key Adobe Web SDK migration terms — XDM, datastream, Edge Network, ECID, alloy — at a glance."
- **Problem**: The description is 93 characters, under the 110 minimum, and contains two em dashes.
- **Evidence**: content-component-rulebook.html, Voice and prose rules: "No dashes"; Front matter: length 110 to 160.
- **Confidence**: high
- **Suggested fix**: "Key Adobe Web SDK migration terms at a glance: XDM, datastream, Edge Network, ECID, alloy, the data object and more, each in one plain line." (140)

### 8
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/identity.html:6
- **Quote**: "How visitor identity and the ECID work in the Web SDK, and the continuity cliff to avoid during migration."
- **Problem**: The description is 106 characters, under the 110 minimum. "Continuity cliff" is a figure of speech a searcher cannot decode before reading the page.
- **Evidence**: content-component-rulebook.html, Front matter: length 110 to 160. CLAUDE.md, "What this site is for": plain word over idiom.
- **Confidence**: high
- **Suggested fix**: "How visitor identity and the ECID work in the Web SDK, and how to keep returning visitors from being counted as new visitors during the migration." (146)

### 9
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/library.html:6
- **Quote**: "How the Web SDK library (alloy.js) is loaded and configured when migrating from AppMeasurement."
- **Problem**: The description is 95 characters, under the 110 minimum.
- **Evidence**: content-component-rulebook.html, Front matter: length 110 to 160.
- **Confidence**: high
- **Suggested fix**: "How the Web SDK library (alloy.js) is loaded and configured through the Tags extension when migrating from AppMeasurement, and what it replaces." (144)

### 10
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/parity.html:6
- **Quote**: "The side-by-side method for validating data parity between AppMeasurement and the Web SDK."
- **Problem**: The description is 90 characters, under the 110 minimum.
- **Evidence**: content-component-rulebook.html, Front matter: length 110 to 160.
- **Confidence**: high
- **Suggested fix**: "The side-by-side method for validating data parity between AppMeasurement and the Web SDK: three layers of checks and variance limits agreed in advance." (152)

### 11
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/plugins.html:6
- **Quote**: "How to move doPlugins logic to onBeforeEventSend when migrating Adobe Analytics plugins to the Web SDK."
- **Problem**: The description is 103 characters, under the 110 minimum.
- **Evidence**: content-component-rulebook.html, Front matter: length 110 to 160.
- **Confidence**: high
- **Suggested fix**: "How to move doPlugins logic to onBeforeEventSend and the Common Web SDK Plugins extension when migrating Adobe Analytics plugins to the Web SDK." (144)

### 12
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/rollout.html:6
- **Quote**: "Phasing, cutover, and rollback for rolling out the Web SDK and decommissioning AppMeasurement."
- **Problem**: The description is 94 characters, under the 110 minimum.
- **Evidence**: content-component-rulebook.html, Front matter: length 110 to 160.
- **Confidence**: high
- **Suggested fix**: "Phasing, cutover, and rollback for rolling out the Web SDK one section at a time and decommissioning AppMeasurement without losing data." (136)

### 13
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/ruleorder.html:6
- **Quote**: "How to order tag rules and the sendEvent call to fix the race condition in a Web SDK migration."
- **Problem**: The description is 95 characters, under the 110 minimum. "The race condition" is also named as if the reader already knows which one.
- **Evidence**: content-component-rulebook.html, Front matter: length 110 to 160.
- **Confidence**: high
- **Suggested fix**: "How to order tag rules and the Send event action in a Web SDK migration, so the event is never sent before its variables are filled." (132)

### 14
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/schema.html:6
- **Quote**: "What an XDM schema is and the shape all Web SDK data must take when migrating from AppMeasurement."
- **Problem**: The description is 98 characters, under the 110 minimum.
- **Evidence**: content-component-rulebook.html, Front matter: length 110 to 160.
- **Confidence**: high
- **Suggested fix**: "What an XDM schema is, how it is built from a class and field groups, and the shape all Web SDK data must take when migrating from AppMeasurement." (146)

### 15
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/validation-rsid.html:6
- **Quote**: "Why to send Web SDK data to a validation report suite, not your live RSID, while proving the migration."
- **Problem**: The description is 103 characters, under the 110 minimum.
- **Evidence**: content-component-rulebook.html, Front matter: length 110 to 160.
- **Confidence**: high
- **Suggested fix**: "Why to send Web SDK data to a validation report suite, not your live RSID, while proving the migration, and why test hits cannot be removed later." (146)

### 16
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/varmap.html:6
- **Quote**: "Where each AppMeasurement variable group lives in your XDM schema after migrating to the Web SDK."
- **Problem**: The description is 97 characters, under the 110 minimum. It also says every group lives in the XDM schema, while the page puts eVars, props and events in the data object.
- **Evidence**: content-component-rulebook.html, Front matter: length 110 to 160.
- **Confidence**: high
- **Suggested fix**: "Where each AppMeasurement variable group lives after migrating to the Web SDK: standard XDM fields, your own fields, and the data object for Analytics." (151)

### 17
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/websdk.html:6
- **Quote**: "Why the Adobe Web SDK replaces AppMeasurement — the shift from browser-side collection to the Edge Network, in plain terms."
- **Problem**: Em dash in the description. Length (123) is fine.
- **Evidence**: content-component-rulebook.html, Voice and prose rules: "No em-dashes or en-dashes anywhere."
- **Confidence**: high
- **Suggested fix**: "Why the Adobe Web SDK replaces AppMeasurement: the shift from browser-side collection to the Edge Network, in plain terms." (122)

### 18
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/_index.md:3
- **Quote**: "Adobe Web SDK Migration — Knowledge Base"
- **Problem**: Em dash in the seotitle, which is the browser title and the search result.
- **Evidence**: content-component-rulebook.html, Voice and prose rules: "No em-dashes or en-dashes anywhere."
- **Confidence**: high
- **Suggested fix**: "Adobe Web SDK Migration: Knowledge Base"

### 19
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/parity.html:27
- **Quote**: "Is the field present in the Debugger? If not → steps 1–2."
- **Problem**: En dash in a table cell. The same en dash appears in the figure on line 32 ("back to steps 1–2").
- **Evidence**: content-component-rulebook.html, Voice and prose rules: "Not in prose, not in tables, not in SVG."
- **Confidence**: high
- **Suggested fix**: "If not → steps 1 and 2." (and the same in the SVG text on line 32)

### 20
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/plugins.html:24
- **Quote**: "Adobe-Consulting courtesy code, not Customer Care–supported, and several aren't available for raw-library use."
- **Problem**: En dash in "Customer Care–supported". The same sentence repeats with the same en dash on line 54.
- **Evidence**: content-component-rulebook.html, Voice and prose rules: "No dashes".
- **Confidence**: high
- **Suggested fix**: "not supported by Adobe Customer Care" (lines 24 and 54)

### 21
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/contextdata.html:14
- **Quote**: "so the officers on the other side (your existing processing rules) still recognise them."
- **Problem**: British spelling "recognise". The same page has "modelled" on line 28.
- **Evidence**: content-component-rulebook.html, Voice and prose rules: "American spelling Throughout".
- **Confidence**: high
- **Suggested fix**: "still recognize them" (line 14); "modeled in XDM" (line 28)

### 22
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/cookies.html:23
- **Quote**: "add the kndctr_* family to your CMP's categorisation"
- **Problem**: British spelling "categorisation".
- **Evidence**: content-component-rulebook.html, Voice and prose rules: American spelling.
- **Confidence**: high
- **Suggested fix**: "categorization"

### 23
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/governance.html:21
- **Quote**: "Analytics + Privacy/Legal, defaultConsent, CMP cookie categorisation"
- **Problem**: British spelling "categorisation", here and again on line 32.
- **Evidence**: content-component-rulebook.html, Voice and prose rules: American spelling.
- **Confidence**: high
- **Suggested fix**: "categorization" (lines 21 and 32)

### 24
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/datastream.html:20
- **Quote**: "It needs an Experience Platform or CJA licence."
- **Problem**: British spelling of the noun "licence".
- **Evidence**: content-component-rulebook.html, Voice and prose rules: American spelling.
- **Confidence**: high
- **Suggested fix**: "It needs an Experience Platform or CJA license."

### 25
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/edge.html:20
- **Quote**: "on /ee/ endpoints, in two flavours."
- **Problem**: British spelling "flavours", and "flavors" is itself figurative for a non-native reader.
- **Evidence**: content-component-rulebook.html, Voice and prose rules: American spelling.
- **Confidence**: high
- **Suggested fix**: "on /ee/ endpoints, in two kinds."

### 26
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/forward.html:17
- **Quote**: "Stabilise the dataset and Analytics on the Web SDK first."
- **Problem**: British spelling "Stabilise". The same page has "organisations" on line 22.
- **Evidence**: content-component-rulebook.html, Voice and prose rules: American spelling.
- **Confidence**: high
- **Suggested fix**: "Stabilize" (line 17); "organizations" (line 22)

### 27
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/identity.html:18
- **Quote**: "the identifier that lets Adobe recognise a device across visits."
- **Problem**: British spelling "recognise".
- **Evidence**: content-component-rulebook.html, Voice and prose rules: American spelling.
- **Confidence**: high
- **Suggested fix**: "recognize"

### 28
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/schema.html:16
- **Quote**: "you pick the Experience Event class (time-series behaviour)"
- **Problem**: British spelling "behaviour", here and again on line 18 ("the fundamental behaviour").
- **Evidence**: content-component-rulebook.html, Voice and prose rules: American spelling.
- **Confidence**: high
- **Suggested fix**: "behavior" (lines 16 and 18)

### 29
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/fieldgroup.html:27
- **Quote**: "Adobe documents the field group, not the data object, as the way to set custom Analytics variables from the Mobile SDK"
- **Problem**: Cites Adobe's documentation as the authority behind the site's own claim. This is the deferral CLAUDE.md bans, and it is not the allowed "Adobe recommends" closure of a contested question.
- **Evidence**: CLAUDE.md, Voice: "State the fact on our own authority. Never cite Adobe as the source of a claim."
- **Confidence**: high
- **Suggested fix**: "On mobile, custom Analytics variables are set through the field group, not the data object, so the Mobile SDK guide on this site uses it."

### 30
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/names.html:15
- **Quote**: "You made that variable once, in step 8, and you tied it to your schema."
- **Problem**: Tells the reader they already did step 8, which is false for anyone who arrived on this KB article from search. Lines 19 ("the schema in step 3") and 29 ("as step 8 describes") name steps neutrally and are fine.
- **Evidence**: CLAUDE.md, Section anatomy: the completed-site rule; never assert a journey the reader may not have taken.
- **Confidence**: medium
- **Suggested fix**: "That variable is made once, in step 8, and tied to your schema."

### 31
- **Severity**: rule
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/ruleorder.html:15
- **Quote**: "two rule actions: Update Variable (fill your XDM - Global object) and Send Event (dispatch it)."
- **Problem**: The page names the same actions two ways: "Update Variable" / "Send Event" in the prose (lines 15, 16, 18, 20, 22), and "Update variable" / "Send event" in its own worked example (lines 25 to 30) and box (line 32), which matches names.html. The setting is also given as "Run rule components in sequence" (line 16) and "run components in sequence" (line 17).
- **Evidence**: QA_Rulebook.html, check 9: "Consistent names across prose, tables, diagrams and cards."
- **Confidence**: medium
- **Suggested fix**: Use "Update variable" and "Send event" throughout, and "Run rule components in sequence" in both places.

### 32
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/catalog.html:14
- **Quote**: "Patterns, not an exhaustive list of all 250 eVars, the pattern is the reusable knowledge."
- **Problem**: A sentence fragment joined to a sentence by a comma, left over from removed dashes. A reader has to read it twice to find the subject.
- **Evidence**: CLAUDE.md, Voice: "Put the subject at the front. One idea per sentence."
- **Confidence**: high
- **Suggested fix**: "It shows patterns, not all 250 eVars. The pattern is what you can reuse."

### 33
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/catalog.html:29
- **Quote**: "When a value resists a clean XDM home, the data-object column is your sanctioned escape hatch."
- **Problem**: Two figures of speech in one sentence ("resists a clean home", "escape hatch"). schema.html:21 uses "escape hatch" again as a heading.
- **Evidence**: CLAUDE.md, "What this site is for": the reader is not a native speaker; plain word over idiom.
- **Confidence**: high
- **Suggested fix**: "When a value has no clear XDM field, use the data-object column instead."

### 34
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/consent.html:14
- **Quote**: "New consent is a valve on a queue, events wait safely behind it until the visitor says go."
- **Problem**: Comma splice, and "says go" is an idiom.
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom; Voice: one idea per sentence.
- **Confidence**: high
- **Suggested fix**: "New consent is a valve on a queue. Events wait safely behind it until the visitor agrees."

### 35
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/consent.html:27
- **Quote**: "Three gotchas that bite ... Consent doesn't persist across page loads by itself, re-assert it each load,"
- **Problem**: "Gotchas that bite" is slang. The box's three points are each comma splices where a dash used to be.
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom; Voice: one idea per sentence.
- **Confidence**: high
- **Suggested fix**: Header "Three common mistakes"; "Consent does not persist across page loads by itself. Set it again on each load,"

### 36
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/contextdata.html:14
- **Quote**: "Think of data.__adobe.analytics.contextData as a diplomatic pouch; it carries your old labels through customs untouched"
- **Problem**: A diplomatic pouch is a culture-specific concept most readers have never met, and the analogy is repeated as a heading on line 17.
- **Evidence**: CLAUDE.md, "What this site is for": "Analogies only from things every human has met, such as a shop, a key, a queue or a lock."
- **Confidence**: medium
- **Suggested fix**: "Think of data.__adobe.analytics.contextData as a sealed envelope: it carries your old labels to Analytics unopened"

### 37
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/contextdata.html:15
- **Quote**: "Many mature implementations lean on s.contextData[...] ... unchanged, your existing processing rules keep firing exactly as before, no rebuild required."
- **Problem**: "Lean on" is a phrasal verb (again on line 18), and the second sentence is a comma splice.
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom.
- **Confidence**: high
- **Suggested fix**: "Many mature implementations depend on s.contextData[...] ... unchanged. Your existing processing rules keep working, with no rebuild."

### 38
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/cookies.html:14
- **Quote**: "so your consent banner's cookie inventory needs re-teaching."
- **Problem**: "Re-teaching" a cookie list is figurative. The page then uses "CMP" (line 23) without ever saying it means consent management platform.
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom; define a technical term before using it.
- **Confidence**: high
- **Suggested fix**: "so the cookie list in your consent management platform (CMP) needs updating."

### 39
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/datalayer.html:15
- **Quote**: "is a photograph painted once at load ... An event-driven layer ... is a live broadcast, the app pushes a message"
- **Problem**: "A photograph painted" mixes two images, and the broadcast sentence is a comma splice. The same splice recurs on line 20.
- **Evidence**: CLAUDE.md, "What this site is for": plain language; Voice: one idea per sentence.
- **Confidence**: high
- **Suggested fix**: "is a photograph taken once at load ... is a live broadcast. The app pushes a message"

### 40
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/datalayer.html:17
- **Quote**: "keep your existing layer and map it, ripping out a working data layer is cost with little benefit. But fix the cheap wins"
- **Problem**: Comma splice, the phrasal verb "ripping out", and the idiom "cheap wins". "Cheap wins" recurs on line 28.
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom.
- **Confidence**: high
- **Suggested fix**: "keep your existing layer and map it. Replacing a working data layer costs a lot and gains little. But fix the easy problems"

### 41
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/datastream.html:16
- **Quote**: "You create three, Dev, Staging, Production, so each environment routes independently"
- **Problem**: With the dashes replaced by commas, the list cannot be told apart from the sentence around it. The same construction is on line 18.
- **Evidence**: CLAUDE.md, Voice: one idea per sentence; the reader is not a native speaker.
- **Confidence**: high
- **Suggested fix**: "You create three (Dev, Staging and Production), so each environment routes independently"

### 42
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/datastream.html:25
- **Quote**: "The tell: live metrics rise when only QA is active."
- **Problem**: "The tell" is a card-game idiom.
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom.
- **Confidence**: high
- **Suggested fix**: "The sign: live metrics rise when only QA is active."

### 43
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/edge.html:18
- **Quote**: "and finally fanned out to every service your datastream names ... Target later if you light it up."
- **Problem**: "Fanned out" is a phrasal verb (also "fans it out" on line 15) and "light it up" is an idiom.
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom.
- **Confidence**: high
- **Suggested fix**: "and finally sent on to every service your datastream names ... Target later if you turn it on."

### 44
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/edge.html:17
- **Quote**: "Add new destinations by editing the datastream, never by bolting another tag onto the page."
- **Problem**: "Bolting onto" is an idiom.
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom.
- **Confidence**: medium
- **Suggested fix**: "never by adding another tag to the page."

### 45
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/fieldgroup.html:18
- **Quote**: "events (event1to100, event101to200 and on)"
- **Problem**: "And on" is not standard English for "and so on", so a reader may take it as a broken phrase.
- **Evidence**: Grammar; CLAUDE.md, "What this site is for": the reader is not a native speaker.
- **Confidence**: medium
- **Suggested fix**: "events (event1to100, event101to200 and so on)"

### 46
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/forks.html:22
- **Quote**: "parallel-validate, then phase page-by-page (the hybrid). A big-bang cutover of a large estate concentrates every risk"
- **Problem**: "The hybrid" is not explained, "big-bang" is an idiom, and "estate" in the sense of a set of websites is British business slang.
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom; define a term before using it.
- **Confidence**: high
- **Suggested fix**: "validate both side by side, then move page by page. Switching a large site all at once concentrates every risk"

### 47
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/forward.html:16
- **Quote**: "Target is its own migration project, scoped after Analytics is stable, at.js becomes alloy, mboxes become decision scopes"
- **Problem**: Comma splice. The list of renames runs straight on from the scoping clause, so it reads as part of it. The same splice opens line 24 ("Target needs no separate library, alloy handles personalization"), as does line 15.
- **Evidence**: CLAUDE.md, Voice: one idea per sentence.
- **Confidence**: high
- **Suggested fix**: "Target is its own migration project, scoped after Analytics is stable. In it, at.js becomes alloy, mboxes become decision scopes"

### 48
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/forward.html:17
- **Quote**: "That's the dividend that justified the whole effort; you've moved onto the platform the rest of the stack plugs into."
- **Problem**: "Dividend" is a finance metaphor and "plugs into" a phrasal verb. The page also leans on "on-ramp" (lines 14, 17, 18), a highway term not every reader knows.
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom; analogies only from things every human has met.
- **Confidence**: medium
- **Suggested fix**: "That is the return on the effort: you are now on the platform the rest of the stack connects to."

### 49
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/governance.html:14
- **Quote**: "The project ends; the system lives on. After any move, someone has to water the plants"
- **Problem**: "After any move" does not say what moved, so the plants image has to be decoded. "Lives on" is also a phrasal idiom.
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom.
- **Confidence**: medium
- **Suggested fix**: "The project ends; the system keeps running. Like plants after you move house, it needs someone to water it"

### 50
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/governance.html:17
- **Quote**: "Data architect, field changes ripple to CJA/AEP; the Profile lock is irreversible"
- **Problem**: In both tables (lines 17 to 22, 28 to 34) the owner and the note are joined by a comma, so the owner reads like the first item in a list. "Analytics eng / admin" uses an unexplained abbreviation.
- **Evidence**: CLAUDE.md, "What this site is for": the reader is not a native speaker; define terms before using them.
- **Confidence**: medium
- **Suggested fix**: "Data architect. Field changes reach CJA and AEP; the Profile lock is irreversible" (and "Analytics engineer or admin")

### 51
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/governance.html:20
- **Quote**: "Front-end / product, the menu the waiter reads; drift breaks everything"
- **Problem**: Refers to the menu analogy from the data layer article, which this page never introduces. A reader who landed here cannot know what it means. The second table on line 31 already replaces it with plain words.
- **Evidence**: CLAUDE.md, Section anatomy: sections stand alone; the reader arrived from a search engine.
- **Confidence**: high
- **Suggested fix**: "Front-end / product. The source every mapping reads; drift breaks everything"

### 52
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/governance.html:37
- **Quote**: "still reflects reality, variables drift, and an out-of-date matrix is how silent breakage creeps back in."
- **Problem**: Comma splice, and "creeps back in" is a phrasal idiom.
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom.
- **Confidence**: high
- **Suggested fix**: "still matches the site. Variables change over time, and an out-of-date matrix is how silent breakage returns."

### 53
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/identity.html:17
- **Quote**: "The build was correct, continuity was never confirmed."
- **Problem**: Comma splice where a contrast is meant. The box on line 21 repeats it ("technically perfect, identity continuity was simply never confirmed").
- **Evidence**: CLAUDE.md, Voice: one idea per sentence.
- **Confidence**: high
- **Suggested fix**: "The build was correct, but nobody confirmed continuity."

### 54
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/library.html:16
- **Quote**: "In Tags you rarely touch the raw library, the extension's UI fields map onto the underlying configure command"
- **Problem**: Comma splice. The arch box on line 17 has another ("Retire the Visitor API and at.js, never run legacy identity").
- **Evidence**: CLAUDE.md, Voice: one idea per sentence.
- **Confidence**: high
- **Suggested fix**: "In Tags you rarely touch the raw library. The extension's UI fields map onto the underlying configure command"

### 55
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/library.html:24
- **Quote**: "the Experience Cloud ID Service extension becomes redundant, but you don't yank it carelessly."
- **Problem**: "Yank" is informal slang a non-native reader may not know.
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom.
- **Confidence**: high
- **Suggested fix**: "but you do not remove it all at once."

### 56
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/parity.html:14
- **Quote**: "Don't trust, verify, at three layers, in parallel, against thresholds you agree in advance."
- **Problem**: A play on the saying "trust but verify", chained with three more comma phrases. It has to be read twice.
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom; Voice: say the thing first.
- **Confidence**: high
- **Suggested fix**: "Verify everything at three layers, in parallel, against limits you agree in advance."

### 57
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/parity.html:16
- **Quote**: "Capture the ECID on both into the same prop, Web SDK exposes it at a.x.identitymap.ecid.0.id, legacy as mid, to confirm"
- **Problem**: The aside that used to sit between dashes now runs into the instruction, so the sentence has to be untangled. "Fire drill" in the same paragraph is an idiom (also line 20).
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom; Voice: one idea per sentence.
- **Confidence**: high
- **Suggested fix**: "Capture the ECID on both into the same prop (a.x.identitymap.ecid.0.id on the Web SDK, mid on legacy) to confirm" and "doesn't cause alarm"

### 58
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/parity.html:17
- **Quote**: "And never run both libraries on the same page, that alone inflates counts."
- **Problem**: Comma splice. Line 18 has more ("shows what left the browser, open the Network tab"; "shows what the Edge did, open Edge Trace").
- **Evidence**: CLAUDE.md, Voice: one idea per sentence.
- **Confidence**: high
- **Suggested fix**: "And never run both libraries on the same page. That alone inflates counts."

### 59
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/plugins.html:14
- **Quote**: "The old doPlugins was your "last call", the function that ran in the split second before every hit"
- **Problem**: "Last call" is a bar-closing idiom, used again as "a global last-call" later in the sentence and on line 25. "Split second" and "tweak" are also idioms.
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom; analogies only from things every human has met.
- **Confidence**: medium
- **Suggested fix**: "The old doPlugins was your final step: the function that ran just before every hit"

### 60
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/plugins.html:31
- **Quote**: "a getValOnce data element (from the plugins extension) wrapping it; mapped into xdm.marketing.trackingCode."
- **Problem**: The sentence promises "three named pieces", but the third item ("mapped into ...") is not a piece. It describes where the second one goes, so the list breaks.
- **Evidence**: Grammar; CLAUDE.md, Voice: one idea per sentence.
- **Confidence**: medium
- **Suggested fix**: "a getValOnce data element (from the plugins extension) wrapping it, and a mapping of that element into xdm.marketing.trackingCode."

### 61
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/profile.html:14
- **Quote**: "Enable Profile and you've let it set, beautiful if the shape is right, a jackhammer job if it isn't."
- **Problem**: "A jackhammer job" is an idiom, and the comma chain needs two readings. Line 24 adds "treated like a live wire", another idiom.
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom.
- **Confidence**: medium
- **Suggested fix**: "Enable Profile and you have let it set. That is fine if the shape is right, and very hard to undo if it is not."

### 62
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/rollout.html:14
- **Quote**: "Advance like a rising tide, one section at a time, always keeping a way back, not a single dramatic flip of the whole site."
- **Problem**: A tide does not advance one section at a time, so the image works against the point. Four comma phrases in a row make the sentence hard to parse. The image returns as the heading on line 17.
- **Evidence**: CLAUDE.md, "What this site is for": analogies from things every human has met; Voice: one idea per sentence.
- **Confidence**: medium
- **Suggested fix**: "Move one section at a time and always keep a way back. Do not switch the whole site at once."

### 63
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/rollout.html:15
- **Quote**: "It is never supported on the same page, two libraries together cause duplicate identities and inflated metrics."
- **Problem**: Comma splice. Line 16 has another ("Decommissioning follows per validated section, disable the legacy...").
- **Evidence**: CLAUDE.md, Voice: one idea per sentence.
- **Confidence**: high
- **Suggested fix**: "It is never supported on the same page, because two libraries together cause duplicate identities and inflated metrics."

### 64
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/rollout.html:17
- **Quote**: "it keeps the blast radius to one section ... Avoid big-bang cutovers on a large estate."
- **Problem**: "Blast radius" (also lines 18 and 25), "big-bang" and "estate" are idioms. "Rollback becomes a scramble" on line 25 is another.
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom.
- **Confidence**: high
- **Suggested fix**: "it limits the damage to one section ... Do not switch a large site over all at once."

### 65
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/ruleorder.html:18
- **Quote**: "and a terminal one that sends, assemble the sandwich, then hand it over."
- **Problem**: Comma splice: an instruction runs on from a description with no break.
- **Evidence**: CLAUDE.md, Voice: one idea per sentence.
- **Confidence**: high
- **Suggested fix**: "and a final one that sends. Assemble the sandwich, then hand it over."

### 66
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/schema.html:14
- **Quote**: "there's no furniture in a blueprint, yet it decides where every room and doorway goes, and once built, you live inside those decisions"
- **Problem**: A 42-word sentence with a delayed subject and four clauses. It needs two readings.
- **Evidence**: CLAUDE.md, Voice: "treat anything over about 34 words as needing a split."
- **Confidence**: high
- **Suggested fix**: "It holds no data itself, just as a blueprint holds no furniture. But it decides where every room goes, and once the house is built you live with it."

### 67
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/schema.html:16
- **Quote**: "The Edge rejects, drops, any payload that doesn't conform"
- **Problem**: Dash-to-comma leftover. "Rejects, drops," reads like a broken list of two verbs.
- **Evidence**: CLAUDE.md, Voice: one idea per sentence.
- **Confidence**: high
- **Suggested fix**: "The Edge rejects (drops) any payload that does not conform"

### 68
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/validation-rsid.html:20
- **Quote**: "The subtlety that catches teams ... silently inflates live reporting, unique visitors, page views, events, and you cannot un-collect it."
- **Problem**: "Catches teams" is the "catches people out" idiom CLAUDE.md names as the example to avoid. The list of metrics runs into the main clause.
- **Evidence**: CLAUDE.md, "What this site is for": "catches people out" should be "confuses people".
- **Confidence**: high
- **Suggested fix**: "The point that confuses teams ... silently inflates live reporting (unique visitors, page views, events), and you cannot un-collect it."

### 69
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/websdk.html:14
- **Quote**: "assembled the hit, and trucked it to Adobe's collection servers"
- **Problem**: "Trucked" is a figurative verb a non-native reader may not know.
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom.
- **Confidence**: medium
- **Suggested fix**: "assembled the hit, and sent it to Adobe's collection servers"

### 70
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/websdk.html:17
- **Quote**: "The reason the effort is worth it is everything it unlocks, one beacon, faster pages, server-side enrichment, and the same event"
- **Problem**: The list that used to follow a dash now reads as part of the sentence. The arch box on the same line has a comma splice ("server-side forwarding, treat AppMeasurement as end-of-life").
- **Evidence**: CLAUDE.md, Voice: one idea per sentence.
- **Confidence**: high
- **Suggested fix**: "The effort is worth it for everything it unlocks: one beacon, faster pages, server-side enrichment, and the same event"

### 71
- **Severity**: language
- **Page**: amitdusane-site-complete/content/web-sdk-migration/kb/varmap.html:31
- **Quote**: "The one group that fights you is product-scoped merchandising eVars"
- **Problem**: "Fights you" is an idiom.
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom.
- **Confidence**: medium
- **Suggested fix**: "The one difficult group is product-scoped merchandising eVars"

END OF FINDINGS
