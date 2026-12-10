# WEB-LR findings

- **Batch**: WEB-LR
- **Check**: LR (Language and house rules)
- **Scope**: every file in `amitdusane-site-complete/content/website-basics/` (14 files), front matter included.
- **Files read**: all 14 in scope, in full; `CLAUDE.md` (the sections named in the brief); `content-component-rulebook.html` (voice and prose rules, checklist); `QA_Rulebook.html`; `static/world-basics.css` and `world-basics.js` to confirm the component classes used.
- **Number of findings**: 17 (wrong 2, rule 2, language 13)

Checked and fine, so not listed: every description is 110 to 160 characters (135 to 158); every topic carries exactly six `words`; body prose runs 532 to 806 words, none over 1,000; every topic opens on `<h2>Why it matters to you</h2>` and names its subject rather than a puzzle; all headings are plain `h2`; no em or en dashes; no "Web Basics"; no first person outside the `ask` lines (which are the reader's own speech); no Adobe-as-authority phrasing; no inline citation markers; no journey wording; every internal link resolves to a section whose title matches the anchor. The components (`call`, `mini-tbl`, `code`, `fig-svg`, `mn`) are the Basics world's own vocabulary, all styled in `world-basics.css`, and every `call` holds one paragraph. Line numbers are per file.

---

### 1
- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/website-basics/consent-and-blockers.html` lines 7, 13 and 34
- **Quote**: "Ad blockers and browser protections limit tracking without asking. All three remove visitors from your reports." (line 13; line 34: "Three separate things remove people")
- **Problem**: The body (lines 53 and 67) says browser protection does not hide a visit but makes one returning person look like several new visitors. So the one-sentence answer, the description and the opening all say the opposite of the section's own conclusion for one of the three causes.
- **Evidence**: The page itself, lines 53 and 67 ("The visit is counted, but as a new visitor").
- **Confidence**: high
- **Suggested fix**: Line 13: "All three change who appears in your reports." Line 34: "Three separate things remove or disguise people:"

### 2
- **Severity**: wrong
- **Page**: `amitdusane-site-complete/content/website-basics/parts-of-a-url.html` lines 7 and 36
- **Quote**: "Every web address has the same five parts" (line 7); "Every web address has the same parts in the same order." (line 36)
- **Problem**: Many addresses have no query string and no fragment. A reader new to websites will take "every address has five parts" literally and think an address without a `?` or `#` is incomplete.
- **Evidence**: CLAUDE.md, "Basics is a section type of its own" (the reader is new to the field).
- **Confidence**: medium
- **Suggested fix**: "A web address has up to five parts, always in the same order."

### 3
- **Severity**: rule
- **Page**: `amitdusane-site-complete/content/website-basics/`: `cookies-and-storage.html` lines 13, 57; `html-css-and-javascript.html` lines 19, 47, 62; `parts-of-a-url.html` line 34; `reading-page-code.html` line 35; `tag-manager-or-site-code.html` line 47
- **Quote**: "recognise", "behaviour", "colours", "recognise", "behaviour", "organised", "labelled", "organised"
- **Problem**: British spellings. Line 13 of cookies-and-storage is the topic's one-sentence answer and line 19 of html-css-and-javascript is in its words list, so both also reach the front-page deck and the glossary.
- **Evidence**: `content-component-rulebook.html`, Voice and prose rules: "American spelling. Throughout." and the checklist.
- **Confidence**: high
- **Suggested fix**: "recognize", "behavior", "colors", "organized", "labeled"

### 4
- **Severity**: rule
- **Page**: `amitdusane-site-complete/content/website-basics/parts-of-a-url.html` line 72
- **Quote**: "The same person walked from one building into another, and the second building has never seen the ticket from the first."
- **Problem**: "The ticket" is the cloakroom-ticket analogy from Cookies and browser storage. This page's own analogy is a postal address, with no ticket in it, so a reader who landed here from search meets an undefined ticket.
- **Evidence**: CLAUDE.md, Section anatomy: "Write as though ... the reader arrived from a search engine ... They have read nothing else"; "Not assuming a journey is not the same as being complete alone."
- **Confidence**: high
- **Suggested fix**: "The same person walked into another building, and the second building has never seen their cookie."

### 5
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/website-basics/developer-tools.html` lines 14 and 34; `consent-and-blockers.html` line 69
- **Quote**: "Checking before you raise a ticket turns 'the numbers look wrong' into..." (line 34); "A gap that suddenly grows is a problem worth a ticket." (consent 69)
- **Problem**: "Ticket" as a work request is defined only in Who owns what, and "raise a ticket" and "worth a ticket" are idioms. In this section "ticket" also means the cookie (the cloakroom ticket in Cookies and browser storage), so a non-native reader meets one word with two meanings.
- **Evidence**: CLAUDE.md, "What this site is for": "Plain word over idiom ... Define a technical term before using it."
- **Confidence**: medium
- **Suggested fix**: Line 34: "Checking before you ask a developer for help turns..."; consent 69: "A gap that suddenly grows needs a developer to look at it."

### 6
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/website-basics/who-owns-what.html` lines 21 and 48
- **Quote**: "One request in the development team's tracking system, such as Jira." (line 21); "one request in a tracking system such as Jira" (line 48)
- **Problem**: On a site about analytics, "tracking system" means analytics tracking. Line 48 is followed at once by "A good tracking ticket", which does mean analytics tracking, so the reader has to read twice to see that Jira is meant.
- **Evidence**: CLAUDE.md, "What this site is for" (plain language for a non-native reader).
- **Confidence**: high
- **Suggested fix**: "One request in the development team's task system, such as Jira."

### 7
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/website-basics/who-owns-what.html` line 68
- **Quote**: "Nobody checks that it is the price before the discount, not after, and revenue is overstated for a whole quarter."
- **Problem**: It reads as if the price before the discount were the correct value that nobody confirmed. The real fault is that the wrong price, before the discount, is sent. A reader must work backwards from "overstated" to find out which is which.
- **Evidence**: CLAUDE.md, Voice, Mechanics: "Put the subject at the front. One idea per sentence."
- **Confidence**: medium
- **Suggested fix**: "Nobody notices that it is the price before the discount, so revenue is overstated for a whole quarter."

### 8
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/website-basics/consent-and-blockers.html` line 46
- **Quote**: "Some setups send nothing until the answer arrives. Others hold the tracking and send it if the answer is yes. If the tracking waits..."
- **Problem**: Both setups wait, so "if the tracking waits" does not say which one loses the landing page. A reader has to read the paragraph twice and still cannot tell.
- **Evidence**: CLAUDE.md, Voice, Mechanics ("When the subject changes, name it again").
- **Confidence**: medium
- **Suggested fix**: "In either setup, if the visitor accepts only on their second page, the landing page may never be recorded."

### 9
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/website-basics/how-a-page-loads.html` lines 90 and 91; `single-page-apps.html` line 85; `who-owns-what.html` lines 17, 46 and 67
- **Quote**: "Your page view can be set to fire at either one." / "Firing early counts more visitors" / "when it fires"
- **Problem**: "Fire" (a rule or call runs) is developer slang, used across three topics and never explained. A non-native reader knows "fire" as flames or dismissal.
- **Evidence**: CLAUDE.md, "What this site is for": "Define a technical term before using it."
- **Confidence**: medium
- **Suggested fix**: "Your page view can be set to run at either one." / "Sending early counts more visitors" / "when it is sent"

### 10
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/website-basics/reading-page-code.html` lines 7, 14 and 59; `developer-tools.html` line 56
- **Quote**: "Reading a data layer push or a tracking call with confidence..." (line 7); "Adds an object to the Adobe Client Data Layer." (line 59)
- **Problem**: "Data layer" is used as the main example on both pages and explained on neither. Its definition is only in Tag managers and site code and Who owns what.
- **Evidence**: CLAUDE.md, "What this site is for": "Define a technical term before using it"; Section anatomy: every section states the idea it rests on.
- **Confidence**: medium
- **Suggested fix**: Line 59: "Adds an object to the Adobe Client Data Layer, the place on the page where the site puts values for tracking."

### 11
- **Severity**: language
- **Page**: `caching-and-cdns.html` line 76; `developer-tools.html` line 53; `parts-of-a-url.html` line 69; `tag-manager-or-site-code.html` lines 37 and 38; `single-page-apps.html` lines 38, 52, 66, 91; `reading-page-code.html` line 50 (all in `amitdusane-site-complete/content/website-basics/`)
- **Quote**: "tick Disable cache"; "Tick Preserve log"; "the flat number ... It never goes in the post"; "noticeboard"; "The building team fixes the board to the wall"; "Basket"
- **Problem**: British vocabulary. "Fixes the board to the wall", next to "builders", reads as repairing it. "Basket" also disagrees with the section's own `add-to-cart` examples in HTML, CSS and JavaScript and Reading page code.
- **Evidence**: `content-component-rulebook.html`, "American spelling. Throughout."; CLAUDE.md, plain language for a non-native reader.
- **Confidence**: medium
- **Suggested fix**: "check Disable cache"; "Check Preserve log"; "the apartment number ... It never goes in the mail"; "bulletin board"; "attaches the board to the wall"; "Cart"

### 12
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/website-basics/environments-and-releases.html` line 37; `cookies-and-storage.html` lines 35 to 37
- **Quote**: "Staging is the dress rehearsal on the real stage ... Production is opening night" / "A cookie is a cloakroom ticket"
- **Problem**: "Dress rehearsal" and "opening night" are theater terms many non-native readers will not know, and a cloakroom ticket is not something everyone has met, especially in warm countries.
- **Evidence**: CLAUDE.md, "What this site is for": "Analogies only from things every human has met, such as a shop, a key, a queue or a lock."
- **Confidence**: low
- **Suggested fix**: "Staging is the final practice on the real stage ... Production is the first show for a real audience." For cookies, a numbered parking or luggage token.

### 13
- **Severity**: language
- **Page**: `html-css-and-javascript.html` line 34; `developer-tools.html` line 50; `who-owns-what.html` lines 34, 62 and 69; `caching-and-cdns.html` line 80; `reading-page-code.html` line 7 (all in `amitdusane-site-complete/content/website-basics/`)
- **Quote**: "how you see that coming"; "not the whole story"; "passes through several hands"; "work backwards from them"; "in a position to make"; "looking at the past"; "settle questions"
- **Problem**: Idioms. Each is built from easy words and is hard for a non-native reader to decode.
- **Evidence**: CLAUDE.md, "What this site is for": "Plain word over idiom, every time."
- **Confidence**: high
- **Suggested fix**: "how you notice it early"; "A success code is not proof"; "passes through several people"; "plan from those dates"; "nobody else can make"; "looking at the old version"; "answer questions"

### 14
- **Severity**: language
- **Page**: `how-a-page-loads.html` line 87; `caching-and-cdns.html` line 37; `tag-manager-or-site-code.html` line 49; `html-css-and-javascript.html` line 63; `single-page-apps.html` line 89 (all in `amitdusane-site-complete/content/website-basics/`)
- **Quote**: "throws the campaign code away"; "the old stock to run out"; "does not hold up the rest of the page"; "Designers leave them alone"; "Values that stay behind"
- **Problem**: Phrasal verbs whose meaning is not the sum of their words.
- **Evidence**: CLAUDE.md, "What this site is for" (idioms and phrasal verbs).
- **Confidence**: medium
- **Suggested fix**: "loses the campaign code"; "the old stock to be sold"; "does not delay the rest of the page"; "Designers do not change them"; "Values that remain"

### 15
- **Severity**: language
- **Page**: `consent-and-blockers.html` lines 7 and 63; `single-page-apps.html` lines 14 and 74; `tag-manager-or-site-code.html` line 7 (all in `amitdusane-site-complete/content/website-basics/`)
- **Quote**: "how to tell them apart"; "Telling the three apart"; "Tell in a minute whether"; "Telling in one minute"; "how to tell which side"
- **Problem**: "Tell" meaning "find out" is idiomatic, and the heading "Telling in one minute" has no object, so it does not parse for a non-native reader.
- **Evidence**: CLAUDE.md, "What this site is for": "Plain word over idiom."
- **Confidence**: medium
- **Suggested fix**: "how to separate them"; "Which of the three is it"; "Check in a minute whether"; "Checking in one minute"; "how to see which side"

### 16
- **Severity**: language
- **Page**: `amitdusane-site-complete/content/website-basics/html-css-and-javascript.html` line 65
- **Quote**: "a pop-up, a list of products that grows as you scroll, a form inside a drawer"
- **Problem**: "Drawer" is a design term for a sliding side panel. It is not explained, and a reader new to websites will picture furniture.
- **Evidence**: CLAUDE.md, "What this site is for": "Define a technical term before using it."
- **Confidence**: medium
- **Suggested fix**: "a form inside a panel that slides in from the side"

### 17
- **Severity**: language
- **Page**: `tag-manager-or-site-code.html` line 34; `environments-and-releases.html` lines 79 and 82; `html-css-and-javascript.html` line 36 (all in `amitdusane-site-complete/content/website-basics/`)
- **Quote**: "the difference between promising a date and promising a week"; "Ask two questions ... when is the code released, and when is the flag turned on, and for whom?"; "So a test on staging proves that the logic works."
- **Problem**: Sentences that need a second reading. "A date" against "a week" does not say same day against a release; "two questions" lists three; "So" does not follow from the separate report suite; in the house analogy "the lights" are CSS decoration and also what JavaScript turns on.
- **Evidence**: CLAUDE.md, Voice, Mechanics: sentences a reader has to read twice; "Say the thing before explaining it."
- **Confidence**: medium
- **Suggested fix**: "the difference between promising today and promising the next release"; "Ask two questions: when is the code released, and when, and for whom, is the flag turned on?"; "A test on staging proves that the logic works."; CSS: "the paint, the furniture and the curtains"

END OF FINDINGS
