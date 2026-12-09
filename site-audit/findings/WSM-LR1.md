# WSM-LR1 findings

- **Batch**: WSM-LR1
- **Check**: LR (Language and house rules)
- **Scope**: the 15 files directly in `amitdusane-site-complete/content/web-sdk-migration/` (steps 01 to 13, `_index.md`, `references.html`). Not `kb/`. The front page is `_index.md`, not `_index.html` as the brief names it; its body is plain text with no HTML, so the Goldmark trap does not bite and it is not reported.
- **Files read**: all 15 in scope, in full; `CLAUDE.md` (the sections named in the brief); `content-component-rulebook.html` (voice and prose rules, front matter, checklist); `QA_Rulebook.html`.
- **Number of findings**: 36 (wrong 5, rule 10, language 21)

Procedure-world vocabulary (`narrative`, `why-row`, `actionblock`, `astep`, `call`, `gmap`, `gstep`, `mini-tbl`, `code`, `h2` in a step body) was not reported against the learning-world quick reference. The shared `shot-box` matches the quick reference on all twelve uses. No inline citation markers and no Adobe-as-authority phrasing were found. "What happens to my plugins?" and the italic requirements in step 9 are quoted reader or stakeholder speech and are allowed. Contractions are the migration world's era and were not reported. Thirteen of fifteen descriptions are within 110 to 160 characters.

---

### 1
- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/09-build-the-send-event-rule.html` line 72 (also the figure, lines 58 and 65)
- **Quote**: "Fix: variable rules low Order (1), terminal Send Event high Order (50); enable "Run rule components in sequence.""
- **Problem**: The step builds one rule with three actions, but this fix (and the figure's "Order 1" and "Order 50" badges on the actions) tells the reader to give actions an Order. Order is set per rule, not per action, so a reader looks for a field that does not exist and cannot tell whether to build one rule or several.
- **Evidence**: Same page, lines 15 to 27 ("a rule with three actions"); CLAUDE.md, "Each section type has its own rules" (Step: what to do, what to check, what breaks).
- **Confidence**: high
- **Suggested fix**: "Fix: enable "Run rule components in sequence" so the two Update variable actions finish before Send event runs."

### 2
- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/11-validate-the-payload.html` line 23 (figure)
- **Quote**: "Layer 3, Analysis Workspace, is the next step"
- **Problem**: The prose (line 15) names three places to validate in this step, and the third is the dataset, checked in action 3 on this page. The figure says layer 3 is Analysis Workspace and belongs to the next step, and its aria-label says "Two validation layers". The reader gets two different answers to "what is layer 3".
- **Evidence**: Same page, lines 15 and 22; CLAUDE.md, "A figure carries labels, not prose" (the figure and the prose must not disagree).
- **Confidence**: high
- **Suggested fix**: "Layer 3, the dataset preview" (and aria-label "Three validation layers: browser, Edge, dataset").

### 3
- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/12-prove-parity.html` lines 15 and 26
- **Quote**: "you run it beside the old ... side by side" / "And never run both libraries on the same page, that itself inflates the numbers."
- **Problem**: The narrative tells the reader to run both libraries side by side, and the reality check forbids both on the same page. The step never says how to get a like-for-like comparison without both on the same pages, so a reader cannot follow it. Both libraries on one page sending to different report suites does not inflate either suite.
- **Evidence**: Same page, lines 15, 16 and 26; `13-roll-out-decommission.html` line 22.
- **Confidence**: medium
- **Suggested fix**: State the one method the guide intends, for example "never run both libraries on the same page sending to the same report suite."

### 4
- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/01-understand-what-s-changing.html` line 55
- **Quote**: "that each event is built in the browser, sent once to the Edge, and routed from there"
- **Problem**: The page's own thesis is the opposite: the description says "assembly moves to the Edge Network" and the figure's Edge box says "Assemble the hit". The one sentence the reader is asked to be able to say contradicts the page.
- **Evidence**: Same page, line 6 and line 41; line 15 ("AppMeasurement assembled each hit in the visitor's browser").
- **Confidence**: medium
- **Suggested fix**: "that each event leaves the browser once, is assembled at the Edge, and is routed from there"

### 5
- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/references.html` line 6
- **Quote**: "Verified Adobe Experience League documentation and community references for migrating Adobe Analytics"
- **Problem**: The page lists only Experience League links and the site's own credits page. There are no community references, so the search snippet promises something the page does not have.
- **Evidence**: Same page, lines 11 and 12.
- **Confidence**: high
- **Suggested fix**: "Verified Adobe Experience League documentation for migrating Adobe Analytics from AppMeasurement to the Adobe Experience Platform Web SDK."

### 6
- **Severity**: rule
- **Page**: `02-take-inventory.html` line 6; `10-handle-consent.html` line 6; `references.html` line 5 (all in `amitdusane-site-complete/content/web-sdk-migration/`)
- **Quote**: "What to catalog — eVars, props, events, plugins, doPlugins — before"; "in the Web SDK — gating the event queue with your CMP — when"; "Adobe Web SDK Migration — References"
- **Problem**: Em dashes in two descriptions and one seotitle, which reach Google and the browser tab.
- **Evidence**: `content-component-rulebook.html`, Voice and prose rules: "No em-dashes or en-dashes anywhere"; checklist "Zero em-dashes or en-dashes".
- **Confidence**: high
- **Suggested fix**: "What to catalog (eVars, props, events, plugins, doPlugins) before..."; "...in the Web SDK, where your consent tool gates the event queue, when..."; "Adobe Web SDK Migration: References"

### 7
- **Severity**: rule
- **Page**: `_index.md` lines 28, 32, 34; `13-roll-out-decommission.html` line 26 (both in `amitdusane-site-complete/content/web-sdk-migration/`)
- **Quote**: `s: "3–4"`, `s: "6–7"`, `s: "8–9"`; "Watch weeks 1–4: unique visitors (cliff)"
- **Problem**: En dashes in the front-page map's step references and in the rollback box.
- **Evidence**: `content-component-rulebook.html`, Voice and prose rules: "No em-dashes or en-dashes anywhere. Not in prose, not in tables, not in SVG."
- **Confidence**: high
- **Suggested fix**: `s: "3, 4"` (and the same for the other two); "Watch weeks 1 to 4"

### 8
- **Severity**: rule
- **Page**: `03-create-the-schema.html` line 6; `10-handle-consent.html` line 6 (both in `amitdusane-site-complete/content/web-sdk-migration/`)
- **Quote**: "How to build the XDM schema your Web SDK data must map to when migrating Adobe Analytics from AppMeasurement."
- **Problem**: Both descriptions are 109 characters, under the 110 minimum.
- **Evidence**: `content-component-rulebook.html`, Front matter: "Length 110 to 160 characters"; CLAUDE.md, Front matter.
- **Confidence**: high
- **Suggested fix**: "How to build the XDM schema your Web SDK data must map to when migrating Adobe Analytics away from AppMeasurement." (step 10: see finding 6, which also lengthens it)

### 9
- **Severity**: rule
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/08-map-your-variables.html` line 15
- **Quote**: "We handle the variables in five groups, because variables of the same kind map the same way."
- **Problem**: First person plural in author voice. It is not quoted speech.
- **Evidence**: CLAUDE.md, Voice, Mechanics: "Second person only. Zero first person."; rulebook checklist "Zero I / my / we / our / us outside quoted speech".
- **Confidence**: high
- **Suggested fix**: "The variables fall into five groups, because variables of the same kind map the same way."

### 10
- **Severity**: rule
- **Page**: `02-take-inventory.html` line 22; `08-map-your-variables.html` line 15; `03-create-the-schema.html` line 17; `05-create-the-datastream.html` line 39; `_index.md` line 79; `09-build-the-send-event-rule.html` line 78 (all in `amitdusane-site-complete/content/web-sdk-migration/`)
- **Quote**: "Catalogue the things that hide"; "Every value you catalogued"; "time-series behaviour"; "CJA licence"; "region, city and postcode"
- **Problem**: British spellings and usage. Step 2's own description says "catalog", and every screenshot credit says "License". "Postcode" is British; the XDM field is `postalCode`.
- **Evidence**: `content-component-rulebook.html`, Voice and prose rules: "American spelling. Throughout."
- **Confidence**: high
- **Suggested fix**: "Catalog", "cataloged", "behavior", "license", "postal code"

### 11
- **Severity**: rule
- **Page**: `07-migrate-identity-ecid.html` lines 17 and 22; `08-map-your-variables.html` line 22 (all in `amitdusane-site-complete/content/web-sdk-migration/`)
- **Quote**: "Tick "Migrate ECID from VisitorAPI to the web SDK.""; "the one tick box this step is about"; "Tick Adobe Analytics as the solution"
- **Problem**: "Tick" and "tick box" are British usage; the same page calls it a "checkbox" three times, so the reader meets two words for one control.
- **Evidence**: `content-component-rulebook.html`, Voice and prose rules: "American spelling. Throughout."
- **Confidence**: medium
- **Suggested fix**: "Select"; "the one checkbox"; "Select Adobe Analytics as the solution"

### 12
- **Severity**: rule
- **Page**: `03-create-the-schema.html` lines 15 and 23; `09-build-the-send-event-rule.html` line 15; `11-validate-the-payload.html` line 23 (all in `amitdusane-site-complete/content/web-sdk-migration/`)
- **Quote**: "the Profile lock in the next step"; "Field groups come next."; "the payload you just assembled"; "is the next step"
- **Problem**: Wording that assumes the reader arrived from the neighboring step. Elsewhere the guide names the step number ("you fill in step 8"), which is true for a search lander.
- **Evidence**: CLAUDE.md, Section anatomy: never write "is next", "comes next"... "name the concept, link it".
- **Confidence**: medium
- **Suggested fix**: "the Profile lock in step 4"; "Field groups are added in step 4."; "the payload you built in step 8"; (figure: see finding 2)

### 13
- **Severity**: rule
- **Page**: `02-take-inventory.html` line 15; `12-prove-parity.html` line 15 (both in `amitdusane-site-complete/content/web-sdk-migration/`)
- **Quote**: "Before you build anything new, you count what you already have, because you cannot migrate what you haven't named."
- **Problem**: Both step narratives open on the argument for doing the step, not on what the step is. Step pages are what to do, check and break; the WHY belongs in the KB, which both pages already link.
- **Evidence**: CLAUDE.md, "Each section type has its own rules": "No why before what. Say what the thing is, then what to do."
- **Confidence**: medium
- **Suggested fix**: Step 2: "This step lists everything the old implementation sends, in one spreadsheet that every later step uses." Step 12: "This step compares the new numbers with the old ones, inside a tolerance agreed first."

### 14
- **Severity**: rule
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/09-build-the-send-event-rule.html` lines 74 to 81
- **Quote**: "What survives from the old way, and what does not" ... "Now change your mind, and see what it costs"
- **Problem**: About 900 words of learning-world argument (what survives, a worked requirement, a change of mind, the web versus apps) sit on a step page after the step's actions, making step 9 the longest page in the guide at 1,826 words. A step is terse; this is KB material.
- **Evidence**: CLAUDE.md, "Inside a procedure world there are two page types": Step "What to do, what to check, what breaks. Terse." KB "Where the WHY lives."
- **Confidence**: medium
- **Suggested fix**: Move the four h2 blocks to a KB article and link it from the step's Why? row.

### 15
- **Severity**: rule
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/` `02` line 26, `03` line 23, `05` line 39, `06` line 33, `07` line 23, `08` line 68, `10` line 27, `11` line 23, `12` line 26, `13` line 26
- **Quote**: `aria-label="Audit funnel"`; `aria-label="Consent valve gating a queue"`; `aria-label="Phased rollout ladder with rollback loops"`
- **Problem**: Ten figures carry a short label, not a full sentence, so a screen reader gets a title rather than what the figure shows. Steps 01 and 09 already do it correctly.
- **Evidence**: CLAUDE.md, Component quick reference: "Every SVG needs role="img" and a full-sentence aria-label."
- **Confidence**: medium
- **Suggested fix**: e.g. `aria-label="Everything firing today, from variables to downstream consumers, is filtered into one mapping spreadsheet."`

### 16
- **Severity**: language
- **Page**: `01-understand-what-s-changing.html` line 42; `08-map-your-variables.html` lines 24 and 68; `10-handle-consent.html` lines 6, 17 and 21 (all in `amitdusane-site-complete/content/web-sdk-migration/`)
- **Quote**: "Enrich (geo, UA)"; "Group 1 · OOTB / standard variables"; "your CMP"; "the GDPR-friendly default"; "IAB TCF ... passing the TC string"
- **Problem**: Abbreviations used without ever being spelled out. "OOTB" and "UA" are informal jargon a non-native reader cannot look up easily; "CMP" appears in the search snippet.
- **Evidence**: CLAUDE.md, "What this site is for": "Define a technical term before using it in an argument."
- **Confidence**: medium
- **Suggested fix**: "Enrich (location, browser)"; "Group 1 · standard variables"; "your consent tool (CMP)"; "IAB TCF (the industry consent standard) ... passing its consent string"

### 17
- **Severity**: language
- **Page**: `07-migrate-identity-ecid.html` lines 6 and 15; `13-roll-out-decommission.html` line 26 (both in `amitdusane-site-complete/content/web-sdk-migration/`)
- **Quote**: "avoid the identity cliff at cutover"; "Why the visitor cliff happens"; "unique visitors (cliff)"
- **Problem**: "Cliff" is a figure of speech, used under two names ("identity cliff", "visitor cliff"), and step 13 uses it bare with no explanation on that page. The figure shows a spike, not a cliff, which makes the image harder still.
- **Evidence**: CLAUDE.md, "What this site is for": "Plain word over idiom, every time."
- **Confidence**: medium
- **Suggested fix**: "avoid a jump in unique visitors at cutover"; "Why unique visitors jump"; "unique visitors (a sudden jump)"

### 18
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/01-understand-what-s-changing.html` line 44 (figure)
- **Quote**: "the kitchen, off the browser"
- **Problem**: A kitchen analogy appears only inside the figure, with no sentence on the page that sets it up. The reader cannot tell what the kitchen stands for.
- **Evidence**: CLAUDE.md, Voice, Mechanics habit 6: "An analogy fired in one sentence is decoration."
- **Confidence**: high
- **Suggested fix**: "done on Adobe's servers"

### 19
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/02-take-inventory.html` line 15
- **Quote**: "an attic of a decade's decisions ... you'll find the gaps the worst way ... the cheapest insurance the project will buy"
- **Problem**: Three figures of speech in one paragraph. "Attic" is not a room every reader has, and "find the gaps the worst way" needs a second reading.
- **Evidence**: CLAUDE.md, "What this site is for": analogies only from things every human has met; plain word over idiom.
- **Confidence**: high
- **Suggested fix**: "holds ten years of decisions ... you will find the gaps late, when a report goes empty ... the cheapest protection the project has"

### 20
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/02-take-inventory.html` lines 19, 25 and 26
- **Quote**: "Note downstream consumers, Data Feeds, Data Warehouse, Report Builder"; "Most of your config, classifications, marketing channels, processing rules, segments, is report-suite-side"
- **Problem**: Commas stand where a colon or brackets belong, so a list of examples reads as more items in the same list. The figcaption ("is filtered, variables, plugins, rules, consumers, into") and action 2 ("and event, names and settings") do the same.
- **Evidence**: CLAUDE.md, "What this site is for": sentences a non-native reader must read twice.
- **Confidence**: high
- **Suggested fix**: "Note downstream consumers: Data Feeds, Data Warehouse..."; "Most of your configuration (classifications, marketing channels, processing rules, segments) is report-suite-side"

### 21
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/03-create-the-schema.html` lines 15 and 23
- **Quote**: "Get it wrong and you're knocking down load-bearing walls after move-in"; "so leave that door shut"
- **Problem**: Building-trade idioms ("load-bearing walls", "move-in") and a door that means a toggle. The opening sentence that carries the analogy runs to 40 words.
- **Evidence**: CLAUDE.md, "What this site is for" (plain word over idiom) and Voice ("anything over about 34 words as needing a split").
- **Confidence**: medium
- **Suggested fix**: "Get it wrong and you rebuild the schema after data has arrived"; "so leave Profile off"

### 22
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/03-create-the-schema.html` line 23
- **Quote**: "Confirm your sandbox at the top of the screen before creating anything, a schema built in the wrong sandbox isn't movable, you recreate it."
- **Problem**: Three sentences joined by commas.
- **Evidence**: Grammar; CLAUDE.md, Voice: "One idea per sentence."
- **Confidence**: high
- **Suggested fix**: "Confirm your sandbox at the top of the screen before creating anything. A schema in the wrong sandbox cannot be moved; you recreate it."

### 23
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/05-create-the-datastream.html` lines 15 and 17
- **Quote**: "because the moment a test page fires, that data is real, and a datastream aimed at production silently pollutes the numbers"; "Create three, Dev, Staging, Production."
- **Problem**: The narrative's last sentence runs to 46 words. "Create three, Dev, Staging, Production" reads as four things.
- **Evidence**: CLAUDE.md, Voice: split anything over about 34 words.
- **Confidence**: high
- **Suggested fix**: "...never your live ones. Test data is real data, and a datastream aimed at production adds it to the numbers your business watches."; "Create three: Dev, Staging, Production."

### 24
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/05-create-the-datastream.html` line 39
- **Quote**: "you can't un-collect it"; "Live numbers tick up when only your QA team is testing."
- **Problem**: "Tick up" is a phrasal verb and "un-collect" is a coined word; neither is in a learner's dictionary.
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom.
- **Confidence**: medium
- **Suggested fix**: "you cannot remove it"; "Live numbers rise when only your QA team is testing."

### 25
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/06-install-configure-the-web-sdk-extension.html` lines 15 and 33
- **Quote**: "you loaded several scripts, AppMeasurement, the Visitor API, sometimes at.js, each its own download"; "You'll retire it at decommission, just never let both run"
- **Problem**: A list of scripts set off by commas reads as part of the main list, and the second is a comma splice.
- **Evidence**: Grammar; CLAUDE.md, "What this site is for".
- **Confidence**: high
- **Suggested fix**: "you loaded several scripts (AppMeasurement, the Visitor API, sometimes at.js), each..."; "You remove it at decommission. Until then, never let both run..."

### 26
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/07-migrate-identity-ecid.html` lines 15 and 44
- **Quote**: "starts minting fresh IDs"; "the story everyone learns the hard way"; "the ECID rides across"
- **Problem**: Three idioms in a short page.
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom.
- **Confidence**: high
- **Suggested fix**: "starts creating new IDs"; "the mistake almost every team makes"; "the ECID is kept"

### 27
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/07-migrate-identity-ecid.html` line 44
- **Quote**: "returning visitors get fresh IDs, unique visitors spike at cutover"; "The implementation was technically correct, identity continuity was simply never confirmed."
- **Problem**: Two comma splices, in the caption and the common-mistake box.
- **Evidence**: Grammar.
- **Confidence**: high
- **Suggested fix**: "returning visitors get new IDs, so unique visitors spike"; "The implementation was technically correct. Nobody confirmed that identity carried over."

### 28
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/08-map-your-variables.html` lines 15 and 68
- **Quote**: "This is the heart of the migration, and where your inventory pays off"; "losing days to it. They don't ride that structure cleanly"
- **Problem**: Idioms and phrasal verbs ("heart of", "pays off", "ride").
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom.
- **Confidence**: high
- **Suggested fix**: "This is the main step of the migration, and it uses your inventory"; "spending days on it. They do not fit that structure"

### 29
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/08-map-your-variables.html` line 68
- **Quote**: "map the same way, learn the pattern once per group, then it is repetition."; "They don't ride that structure cleanly, pass them via"
- **Problem**: Comma splices in the caption and in the common-mistake box.
- **Evidence**: Grammar.
- **Confidence**: high
- **Suggested fix**: "map the same way. Learn the pattern once per group."; "They do not fit that structure. Pass them via..."

### 30
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/09-build-the-send-event-rule.html` lines 15, 73, 74 and 78
- **Quote**: "The entire art of this step"; "Tags will cheerfully fire the send"; "Kill the global s object"; "Worth saying plainly"; "Then they part company."
- **Problem**: Idioms ("the entire art", "part company"), personification, and a verbless fragment opening a paragraph. "Throws" (line 73) is developer slang for raising an error.
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom.
- **Confidence**: high
- **Suggested fix**: "The main task in this step"; "Tags will fire the send"; "Remove the global s object"; "This is worth saying plainly"; "Then they take different routes."

### 31
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/09-build-the-send-event-rule.html` line 78
- **Quote**: "The property identifier looks like the same kind of dimension and arrives from the opposite direction, because only one of the two was written into your payload."
- **Problem**: The reader has to work out which "two" and which "direction". It needs a second reading to understand that country comes from the Edge and the property ID from the page.
- **Evidence**: CLAUDE.md, Voice: "Put the subject at the front. One idea per sentence."
- **Confidence**: medium
- **Suggested fix**: "The property identifier looks similar, but your page sends it. Country is added by the Edge."

### 32
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/10-handle-consent.html` lines 15, 17 and 27
- **Quote**: "by blocking the beacon, no consent, no script, no hit"; "in outside GDPR"; "Re-assert consent each page load, the extension can't read current consent"
- **Problem**: A colon is replaced by a comma, "in outside GDPR" needs a verb to parse, and the warning box ends in a comma splice. "Default posture" (line 15) is also an unusual word choice for a setting.
- **Evidence**: Grammar; CLAUDE.md, "What this site is for".
- **Confidence**: high
- **Suggested fix**: "by blocking the beacon: no consent, no script, no hit"; "in where GDPR does not apply"; "Set consent on each page load. The extension cannot read..."

### 33
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/11-validate-the-payload.html` lines 16 and 23
- **Quote**: "Tip: lock to production and swap in your Dev library to test live, your session only."; "Validate both, the Debugger shows what left, Assurance shows what landed."
- **Problem**: The tip compresses a Debugger feature into a phrasal verb ("swap in") and a fragment, and the reader cannot tell what to click. The caption is a comma splice.
- **Evidence**: Grammar; CLAUDE.md, "What this site is for".
- **Confidence**: medium
- **Suggested fix**: "Tip: the Debugger can load your Dev library on the live site, for your browser only."; "Validate both. The Debugger shows what left; Assurance shows what landed."

### 34
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/12-prove-parity.html` lines 15, 19 and 26
- **Quote**: "proves the plumbing works"; "can sink a migration"; "normal and expected, timing, bot handling, link heuristics, so"; "into the same prop, Web SDK exposes it at"
- **Problem**: Two idioms, a list of causes set off by commas so it reads as part of the sentence, and a three-clause comma splice in action 2. Line 26 ends on another comma splice ("on the same page, that itself inflates").
- **Evidence**: CLAUDE.md, "What this site is for"; grammar.
- **Confidence**: high
- **Suggested fix**: "proves the setup works"; "can end a migration"; "normal (timing, bot handling, link rules), so"; "into the same prop. The Web SDK exposes it at ...; the old library uses mid."

### 35
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/13-roll-out-decommission.html` lines 15 and 26
- **Quote**: "you advance like a careful tide"; "Advance like a tide, a section at a time"
- **Problem**: A tide is not something every reader has met, and the image (a tide goes out again) does not clearly mean "one section at a time".
- **Evidence**: CLAUDE.md, "What this site is for": analogies only from things every human has met.
- **Confidence**: medium
- **Suggested fix**: "you move one section at a time"; "Move a section at a time"

### 36
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/web-sdk-migration/13-roll-out-decommission.html` lines 15 and 26
- **Quote**: "Keep your previous Tags library versions, that is your rollback, and"; "A big-bang cutover ... When something's off ... the blast radius is everything ... a frantic scramble"
- **Problem**: A comma splice in the narrative, and four idioms in one common-mistake box ("big-bang", "something's off", "blast radius", "scramble"). "Flip the whole site" (line 15) is another.
- **Evidence**: CLAUDE.md, "What this site is for": plain word over idiom; grammar.
- **Confidence**: high
- **Suggested fix**: "Keep your previous Tags library versions. They are your rollback."; "Switching the whole site at once. When something is wrong, every page is affected, and rollback becomes a rush"

END OF FINDINGS
