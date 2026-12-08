# Site architecture

*Read on demand: before starting a new section, before designing a new world, or when deciding what a new section inherits. Not needed to write a page inside an existing section.*

---

## The shapes

Ten planned sections, but far fewer designs. A section's shape is decided by what the reader is doing, not by which Adobe product it covers.

| Shape | Reader is | Sections | Status |
|---|---|---|---|
| **Curriculum** | Learning a subject in order | Adobe Analytics Learning, CJA Learning, RTCDP, AJO, AEP Fundamentals | Built: `world-learning.css` |
| **Procedure** | Executing a task with a correct sequence | Web SDK Migration, Adobe Experience Platform Mobile SDK, Web SDK Implementation, Mobile Analytics (legacy), Setting up CJA reports | Built: `world-shell.css` |
| **Basics** | New to a field, learning its vocabulary | Mobile App Basics, Website Basics | Built: `world-basics.css`, 11 September 2026 |
| **Certification** | Preparing for one Adobe exam | CJA Business Practitioner, Developer Professional, Developer Expert; later AJO and RTCDP. Mock Tests beside it, one section for every exam | Built 3 December 2026, phase 1 (AD0-E608 template): `world-cert.css`. Plan in `certifications-plan.md`, names in `certifications-map.html` |
| **Playbook** | Producing an artifact | Delivery documents, long-term project management | Not designed |

**The three built shapes are templates, not one-offs.** The Adobe Experience Platform Mobile SDK guide was the procedure shape almost unchanged: `step`, `kb`, `ref` types, the `actionblock` and `astep` walkthrough, the `Why?` bridge to knowledge-base articles, a references page listing every source, with no inline citation markers (removed 11 September 2026). Three future sections fit it.

Playbook is genuinely new and needs design before content. Certification was built from Amit's own exam preparation apps, on the AD0-E608 guide first; see "The Certification shape" below.

---

## What carries across every shape

These belong to the site and the author, not to any layout. They do not change when the design does.

- **Voice.** Problem first, then why, then how. Second person, zero first person, no em or en dashes. See `CLAUDE.md`.
- **Semantic colour.** `--warning` amber means "this will hurt you", `--info` blue means "worth knowing", `--success` green means "confirmed, or go deeper", and the path violet `#534AB7` is fixed. **Only `--accent` changes per world.** A reader who learns the visual language once must find it true everywhere.
- **The build gate.** `hugo --gc`, never `--minify`, assert the page count, crawl the built HTML.
- **The three silent-failure traps.** See `CLAUDE.md`.
- **Front matter**: `slug`, `title`, `seotitle`, `description` at 110 to 160 characters, `published` and `lastmod` as draft dates; `release-dates.js` sets the real ones on the way to production (`page-metadata-rules.md`).
- **SVG discipline.** Colour in a `style` attribute with a hex fallback, `role="img"`, a full-sentence `aria-label`.
- **Publishing.** Work on `develop`. Never `main` without Amit saying so in that session.
- **Content files are `.html`, never `.md`.**

## What does not carry

Page anatomy, component vocabulary, navigation model, and the curriculum arc all belong to a shape. A curriculum section's opener-then-h3-stack-then-`path-box`-then-`ref-box` anatomy means nothing in a procedure section, which has no h3 stack at all.

`content-component-rulebook.html` says it is "designed to be reused unchanged for Customer Journey Analytics, AEP, or any world built after." That is true for **curriculum-shaped** worlds and overclaims for the others. Correct it when that file is next edited.

---

## Where the procedure guides send data

Decided by Amit on 7 December 2026, for all four data collection guides: Web SDK Migration, Adobe Experience Platform Mobile SDK, Web SDK Implementation, and the guide for moving apps from the old Adobe mobile SDKs.

**Every event goes through the Edge Network to two places: an Experience Platform dataset, and Adobe Analytics.** The dataset is the main destination. Analytics keeps running beside it, fed by the same event. Until this date the Web SDK Migration guide sent data to Analytics only, because that was the right answer in June 2026, and the site has since grown into the whole Experience Platform. From here the site centres on the AEP ecosystem.

**One recommended path, with no branching by destination.** Analytics only, AEP or CJA only, or both is decided by which services sit on the datastream; the schema, the extension, the rules, identity and consent are the same in all three. So the datastream step carries two one-line notes, and nothing else changes: without an AEP or CJA licence yet, add only the Analytics service; not keeping Analytics, leave its service out. Branching is reserved for work that genuinely differs, such as the four app platforms in the Mobile SDK guide.

**The schema is designed for the dataset.** Fields are named for what they mean: Adobe's standard XDM fields where one exists, the company's own tenant fields where it does not. A dataset built only from Analytics slots (eVar1, event5) is Analytics data in a new place, and nobody outside Analytics can read it.

**Analytics is fed from the same event, and the route differs by platform** (8 December 2026, after an outside review checked both guides against Adobe's documentation). Standard fields need nothing on either platform, because Adobe maps them into Analytics itself.

- **Web: the data object.** Two Variable data elements, `XDM - Global` (type XDM, the dataset record) and `Data - Analytics` (type Data, solution Adobe Analytics), filled by two Update variable actions and sent by one Send event carrying both. The schema carries no Analytics field group at all. This is Adobe's recommended route for Web SDK, and it keeps eVar slots out of the dataset. Only `xdm` is stored; `data` is the Analytics copy.
- **Mobile: the Analytics field group slots**, filled in the same ExperienceEvent, because the mobile SDK has no equivalent of the Tags Variable data element and Adobe's own mobile tutorial uses the field group.
- **One route per variable, never both.** A data-object field overwrites what XDM mapped, and **`data.__adobe.analytics.events` replaces the whole events list, it does not add to it**, so a rule that sets one event silently drops the purchase. Every page that sets events says so.

**The two action names carry the model**, explained in the web KB article `names`: Update variable fills a variable that is already shaped; Send event sends one XDM ExperienceEvent, which becomes one row in the event dataset, and has nothing to do with Analytics event1 or event2.

**Both guide front pages carry an implementation map** (`partials/archmap.html`, styled `.amap` in `world-shell.css`): the phases in order, each coloured by who acts, with its tasks, their step numbers and a link to its first step. Developer is violet, You blue, Adobe's automatic Edge Network grey and dashed with "Nothing for you to do here", and the CJA phase (Connection, Data View) green and marked "After this guide". The owner colours are fixed across worlds so the legend means the same in both guides. It is drawn entirely from the `arch.phases` block in each guide's front matter, because the order differs: on the web the developer's data layer comes first, on mobile the Adobe-side setup does, since the SDK cannot be installed until the tag property exists. A container query on the figure switches it between a row of phases (700px and wider) and a vertical timeline. On a phone it sits below the steps list.

It replaced, the same day, a data-path figure (browser, Edge, destinations) that Amit judged technically right and useless to a reader: it showed where data goes and not who does the work at which step. **Processing rules are taught only as the fallback**, for when the Tags setup cannot change: a custom field reaches Analytics as context data and goes nowhere until a rule copies it, which costs one rule per variable, needs an Analytics admin, never applies to old data, and fails as an empty report.

**Validation checks both sides**: the numbers in Analytics, and rows with their fields filled in the dataset.

**What the pages say about it.** The migration guides state their starting point on the front page and again in step 1, because most readers land on a step from search: you are on Adobe Analytics today, you are moving to the Edge Network and Experience Platform, and Analytics keeps running throughout. One line says the dataset half needs an AEP or CJA licence. Profile stays off; writing to a dataset is not the same as enabling Profile. **No page says Adobe Analytics is being retired**: Adobe has not announced it, and the site states facts on its own authority.

---

## What a world is, mechanically

A self-contained sub-site selected by URL prefix, with its own stylesheet, JS, shell, and print document.

**The world is a registry lookup, not an if/else chain** (INF-06, 20 August
2026). `baseof.html:8` does `index .Site.Params.worlds .Section`, and the entry
carries four keys: `css`, `js`, `root` and `og`. The `og` is a per-world social
card, added because `og-default.jpg` was the Web SDK card and was being served
on all 144 learning pages. **A new world needs an OG image made for it**, which
is easy to forget because nothing fails without one.

**Both recorded blockers to a third world are cleared.** `params.phases` is
per-world at `params.worlds.<world>.phases` (INF-05), and the switch keys off
`.Section` as above. Verified against `hugo.toml` and the templates on
6 September 2026.

**The shell is chosen by `shape`, never by world name.** `baseof.html` reads
`shape` from the registry into four booleans, `$proc`, `$learn`, `$basics` and
`$cert`, and each one renders its own shell. The old `$mig` flag was generalised to
`$proc` on 6 September 2026, when the Mobile SDK guide became the second
procedure world, and it held: that guide needed no branch of its own. `$basics`
was added on 11 September 2026 for a shape that genuinely differs, not as a
variant of either.

**So a new world of an existing shape is a registry block plus content, and a
new shape is a new branch** through `baseof.html`, `list.json` and the home
page. The Basics section below lists exactly what one Basics instance costs.

For a new **curriculum** world the CSS is cheap: copy `world-learning.css`, change `--accent`, `--accent2`, `--accent-light` only. Every component is already token-driven.

---

## The Basics shape

*Added 11 September 2026, when Mobile App Basics became the first instance. Website Basics is the second.*

A Basics section teaches the vocabulary of a whole field to somebody new to it. The rules for writing one are in `CLAUDE.md`; this is how the container is built.

**It is a shape of its own, not the procedure shell with the steps removed.** `baseof.html` renders it when the registry says `shape = "basics"`: the shared header, a rail of topic groups with the glossary pinned above them, the reading column, and the shared print document. `world-basics.css` and `world-basics.js` serve every instance, and `baseof.html` adds a `world-basics` body class beside the instance's own.

### Registry keys

A Basics instance is one block in `[params.worlds]`, keyed on its section:

| Key | What it does |
|---|---|
| `css`, `js` | Always `world-basics.css` and `world-basics.js` |
| `root`, `shape` | The URL prefix, and `"basics"` |
| `bodyclass` | The instance's own body class, such as `world-mab`. The accent hangs off it |
| `name`, `fullname` | The header and breadcrumb label |
| `order`, `tilesub` | Its sort order, and the line under its chip, in the home page's Fundamentals strip |
| `og` | The social card. Mobile App Basics borrows the Mobile SDK card until one is made |
| `premise` | What the section is and what it will not teach. Shown once on the front page; every topic links back to it |
| `remind` | The one line under every topic headline, such as "Not a course in building websites." Added with Website Basics, because the template had "apps" written into it |
| `groups` | A table of groups, each with `order` and `label` (a one- or two-word name). A topic's `group` names one. A group with no topics renders nothing, so a section can be written one group at a time. Groups are the first tier of "See where this fits". The `blurb` each group once carried went with the old front page on 11 September 2026 |

**A guide links to a Basics section from its content, never from its rail.** Where a step needs the vocabulary, its prose links the section and its Why? row links the exact topic. A `basicsworld` key that put a "Start here" row in the guide's rail was built and removed on 11 September 2026, at Amit's request.

### The topic

Every topic is `type: topic`, and `layouts/topic/single.html` enforces one shape: **In one sentence**, then the body, then **Ask a developer**, with **Words you will hear** beside the article from 1240px and after it below that and on paper. Three of the four parts are front matter rather than prose, because the same data feeds the front-page cards, the word picker and the glossary:

| Front matter | Feeds |
|---|---|
| `params.oneline` | The In one sentence box |
| `params.cando` | The line under the topic's title on the front-page row |
| `params.words` | A list of `t` (term) and `d` (plain meaning): Words you will hear and the glossary |
| `params.ask` | The Ask a developer list, copyable |
| `params.group` | Which group the topic sits in |
| `linkTitle` | The short name in the rail and in previous and next |
| `weight` | Group order times 100 plus position: `203` is the third topic of the second group |

Previous and next run through every topic in weight order, across group boundaries.

### The front page and the glossary

**The front page is generated from the topics.** `layouts/<section>/list.html` is one line calling `partials/basicshome.html`, which draws the title, a lead line, the premise ("What this section is", which a learner reads first), every topic as a tappable row in its group, and a glossary link. Simple by design, after a word picker built for it on 11 September 2026 was removed the same day.

**Orientation is the switcher, not "See where this fits".** Since 12 September 2026 a Basics topic carries `partials/topicswitch.html` in its crumb row: one button opening every topic grouped, the current one marked, and the glossary at its foot. It replaced both the left rail and the pocket map, which were the two things making a Basics section look like the curriculum. `wherefits.html` still has a two-tier Basics branch, but no Basics page renders it. A new Basics instance gets the switcher for free. **Search comes with the container as well.** `_default/list.json` builds a Basics index from each topic's `<h2>`, which `partials/anchored-content.html` anchors at build time for `type: topic` only, plus its front matter: the answer, one entry per word landing on that word's `#w-` anchor, the questions on `#ask`, and an entry each for the glossary and the premise. The overlay's styling lives in `world-basics.css`, because no search styling is global yet. `_index.html` is front matter only, and needs `outputs: ["HTML","JSON","RSS"]` for the section to get a search index and a feed.

**The glossary is generated too.** `content/<section>/glossary.html` is front matter only, `type: wordlist`, and `layouts/wordlist/single.html` gathers every topic's `words` A to Z, each term linking to its entry on the topic page. **Its path is load-bearing:** the rail finds it with `GetPage "<root>/glossary"`, so a glossary saved under any other name builds cleanly and the rail silently shows no Glossary link.

### What a new instance needs

This is the whole list, and Website Basics is the test of it:

1. A `[params.worlds.<key>]` block with its `groups`, `premise` and `remind`.
2. An accent rule for its body class in `world-basics.css`, light and dark. **Without one the section renders in the neutral grey default and nothing reports it.**
3. A tile colour for its body class in `chrome.css` (`.tile-<class without "world-">`), for the home page's Fundamentals strip.
4. `layouts/<key>/list.html`, one line.
5. `content/<key>/_index.html` with the three outputs, and `content/<key>/glossary.html`.
6. The topics, at most six words each.
7. An OG image, or a deliberate borrow.
8. Links from any guide that leans on it: in step prose to the section, in Why? rows to the exact topic.

It needs nothing in `phases`, no template of its own and no change to `baseof.html`. **Website Basics was the test, on 11 September 2026, and it passed with one fix**: the template had the word "apps" in the line under every headline, which became `remind`. The tile colour was always needed and was missing from this list.

---

## The home page

*Rebuilt 3 December 2026 on Amit's calls, and frozen by him the same day.*

**The home page is a numbered journey, and every section finds its place from its shape.** In reading order: a one-line hero ("Learn, implement and get certified in digital analytics"), then a **Fundamentals strip** (step 1, low and wide, the Basics sections as compact tiles: the main tiles' panel, amber light and arrow at 60px tall; they were capsules until 8 December 2026, which read as tags), then four columns: **2 Implementation**, **3 Product Courses** (the same width, tile size and type as the others since 8 December 2026), **4 Certification Guides**, **5 Mock Tests**. The numbers say the order Amit wants a visitor to follow: basics, implementing the product, the product in depth, the exam, the mock test. Implementation moved ahead of Product Courses on 8 December 2026, on Amit's call: data is collected before it is analysed, the Basics lead straight into the guides that use them, and courses, exams and mock tests read as one chain.

**Mechanics, all in `layouts/index.html`:**

| What | How |
|---|---|
| Which column | A `$col` dict maps shape to column: curriculum to courses, procedure to impl, basics to fundamentals, certification to cert, mocktest to mock. A world can override with `homegroup` in its registry block |
| Card name | `tilename`, falling back to `fullname`. Exists because the home card wants "AEP Mobile SDK" while the header and Google's breadcrumb keep the full product name |
| Card link | An `href` per entry: a world's `root` normally |
| Certification | **Expands to one card per exam** that has at least one published lesson, linking the exam page directly, named from the exam's `short` or its title without the bracketed code, sub-line "AD0-E608 · 28 lessons". The returning reader should not pass through the section front page |
| Empty column | A column with no world can carry `soon`/`soonsub`: a dashed "In preparation" card linking nowhere. Mock Tests uses it; registering a `mocktest` world removes it by itself |

**Each category has its own colour**, set as `--tc`/`--tc-ink` on the column (since 8 December 2026 one spectrum in step order, cool to warm: cyan Fundamentals, blue Implementation, violet Courses, magenta Certification, orange Mock Tests; Amit chose it from three options, and the earlier amber, teal, rose, violet and sky survive in tag home-approved-2026-12-08): a light radial wash, and a glow on hover. Tiles inherit it. **Columns align on a subgrid** (`.hm-col{grid-row:span 3;grid-template-rows:subgrid}`) so headings, descriptions and first cards line up across columns, and **cards in one column are equal height** (`grid-auto-rows:1fr`, with `align-self:start` so a one-card column does not stretch). Four columns from 1101px, three below with Courses spanning the row, one below 621px.

**The rule about scrolling, stated by Amit:** nothing decorative may push the categories below the first screen. Content growth may, and that is a natural limit rather than a design failure. On 1366x768 the page ended at 654px when it was frozen.

---

## The Certification shape

*Built 3 December 2026. The plan, the decisions and the order of work are in `certifications-plan.md`; every name is in `certifications-map.html`.*

A book per exam, read in order. `shape = "certification"` sets `$cert` in `baseof.html`; `world-cert.css` and `world-cert.js` serve it.

| Page | Front matter `type` | Layout |
|---|---|---|
| Section front page | (section list) | `layouts/certifications/list.html`: indigo hero, then per `vendor` a heading and a grid of exam cards |
| Exam page | `certexam` | `layouts/certexam/`: facts, objectives against lessons, the contents. Its front matter `book` lists every lesson, written or not, and `sections` the exam sections and weights |
| Lesson | `certlesson` | `layouts/certlesson/`: the fixed lesson order, with a left rail (`partials/certrail.html`, the whole book, unwritten lessons dimmed) and a right spine built by `world-cert.js` |
| Reference pages | `certref` | `layouts/certref/single.html`: Glossary, Numbers to know, Commonly confused, Exam day, which close the book after its last lesson in Previous / Next. They are the pages a reader returns to most, so they sit at the top: two by two under Exam overview in the rail (`.k-rail-refs`), and as "Quick reference" cards straight after Start reading on the exam page (`.k-refs`), each card carrying front matter `hook` counted from the data by `support.js`. Not lessons, so each item carries a pill (`a.c-glink`) linking the lesson that teaches it |
| Credits and licence | (single) | `layouts/certifications/single.html` |

**Lessons are captured, not written.** `cert-tools/` opens each lesson of Amit's app in a browser, takes the rendered markup and cleans it into the `c-` component vocabulary (`capture.js`); `names.js` holds the names and `genmap.js` regenerates `certifications-map.html` (run from `cert-tools`, output path as its argument, with `examdata.json` copied in from outside the repo and deleted after). `support.js` carries the four reference pages from the Lessons app's glossary and three constants of the Summary app (`NUMS`, `PAIRS`, `EVE`). `fetchshots.js` downloads every screenshot `images.json` names and the site lacks, keeps the original in `screenshot-originals/cert/` and writes a webp at most 2000px wide to `static/img/cert/`. **After capture, rewrite every "Lesson 2.3" pointer the capture report lists so the lesson stands alone**; capture.js removes bracketed ones and reports the rest. All three tools read only the Lessons and Summary apps, never the Practice app.

**`diagram-check.js` does not see this world's figures.** It looks for the learning and procedure figure classes, so on a certification page it reports `figures=0` in both themes. That is not a pass. The figures here are HTML built by the apps; check them by eye and at 375px.

**Search is per exam** (4 December 2026). Every exam page outputs its own `index.json` (front matter `outputs: ["HTML","JSON"]`, which `capture.js` writes), covering that exam only, and inside a book `baseof.html` points search at it and sets `SEARCH_SCOPE`; the header button and the box say "Search AD0-E608". The section's own index at `/certifications/` still covers every exam, for the front page. Three exams share most of their vocabulary, and a combined index answered "data view" with three near-identical lessons. Other exams reach an in-book reader through the hint line, which excludes only the reader's own exam and labels each link with its exam. Each glossary term is its own entry with a "Term" badge, landing on its `#t-` anchor. Every exam therefore adds one page to the count.

**Shared furniture it takes:** the header, search, print, byline, the pocket map, figure zoom, and Ask Amit on lessons only. The Ask overlay's opening line is per shape (`$lede` in `baseof.html`), so each world's overlay talks about its own kind of page.

**Two traps met building it.** World-cert class names collided twice with names already in use on another of its own pages (`.k-exam`, `.k-book`), and the symptom was a layout rule from elsewhere, not an error; grep `world-cert.css` for a class before coining it. And the dev server missed template edits written by script five times in one session even with `--poll`; restart it before debugging a template that seems ignored.

---

## Bringing in an externally designed section

Playbook will likely be designed outside this project. Certification arrived that way too, as Amit's own preparation apps, and its design is being rebuilt here on the site's tokens rather than taken as it came. A design drops straight in if it arrives with:

- The **component inventory**: every block type, what it is for, and when it is *correctly absent*
- The **states**: hover, active, answered, correct, wrong, revealed, and dark mode for each
- The **page anatomy**: what opens a page, what closes it, what is mandatory, what is optional
- Confirmation it uses **the existing tokens**, with only `--accent` swapped

A design supplied as pictures alone means guessing at the rules behind it, and produces a stylesheet that drifts from the other three.

---

## Section roadmap

Order as planned. The first two are live; the third is written and on `develop` only.

1. **Web SDK Migration** — live since June 2026. Procedure shape.
2. **Adobe Analytics Learning** — live since 4 September 2026. Curriculum shape.
3. **Adobe Experience Platform Mobile SDK** — on `develop` since 6 September 2026, not launched. Procedure shape. `/aep-mobile-sdk/`.
4. CJA Learning — curriculum
5. RTCDP — curriculum
6. AJO — curriculum
7. AEP Fundamentals — curriculum
8. Certification preparation, per exam, with Mock Tests beside it — new shape, planned 3 December 2026 and brought forward ahead of 4 to 7. The three CJA exams come first.
9. Delivery documents, and managing a long-term project — new shape
10. A RAG chatbot over the whole site

Also planned, shape assigned but not sequenced: Mobile Analytics legacy implementation (procedure), Setting up CJA reports (procedure).

**Basics sections sit beside this list, not in it**, because each exists to serve guides rather than as a destination of its own. Mobile App Basics and Website Basics have both been on `develop` since 11 September 2026, and neither is launched. Web SDK Implementation, `/aep-web-sdk/`, and Mobile SDK Migration, `/mobile-sdk-migration/`, were both built on `develop` on 8 December 2026 and are unlaunched. With them all four data collection guides exist. **On the home page the Implementation column is split by the registry key `homesub`**: `fresh` worlds under "Implementing fresh", `migrate` worlds under "Migrating older Adobe setup" (it was "Migrating an existing Adobe setup"). Both labels sit centred between a line on each side, so each reads as a divider heading its group (8 December 2026). The column keeps one colour, and each group takes its own neighbour of it on its label, lines and tiles: a brighter azure-blue for fresh guides, a quieter indigo for migrations, so the four tiles read as one category in two groups. A whole-tile fill in a new hue was tried the same day and broke the category apart. A new procedure world must carry one, or the column loses its headings for it.

**Mobile SDK moved from seventh to third on 6 September 2026**, ahead of CJA
and the three other curriculum worlds. Amit's reason is that CJA is the real
destination and it cannot teach what it is for on web data alone: one person
seen across app and web is the argument for CJA, and a course built on a single
channel teaches the mechanics while skipping the point. The second reason is
cost. This is the cheapest section available — the procedure container already
exists and its second instance is what finally tests whether the container is
reusable. Better to discover that on a section Amit knows cold than while also
working out how to teach CJA.

**Starting a new section is a kickoff conversation, not a build task.** What only Amit has: who the reader is and how they differ from the last section's reader, the arc, the module or step list with titles and seotitles, and what the official documentation gets wrong. Build the vessel before writing pages.

---

## Hosting, at scale

Hugo handles 2000 pages comfortably; the current 219 build in about 320 ms. GitHub Pages limits are 1 GB published size and 100 GB/month bandwidth, and 2000 pages of text HTML is roughly 100 MB. Space is not the constraint. Keeping figures as inline SVG rather than images is what holds the size down.

**GitHub Pages cannot host the RAG chatbot.** It serves static files only, and a chatbot needs an endpoint, a vector store, and an LLM call whose key must never reach the browser. When that time comes, either move hosting to Cloudflare Pages, which offers Workers in the same place, or keep Pages and put only the chatbot API elsewhere. The Hugo site does not change either way. Decide it then, not now.

### The staging copy, and how to stand it back up

**Cloudflare Pages hosted a staging build from 2 September 2026 until launch on
4 September, then it was deleted.** Not paused: testers had the URL, and a copy
of the site that anyone can forward, which quietly drifts out of date the moment
work resumes, is worse than no copy. `X-Robots-Tag: noindex` kept it out of
Google, but noindex has never stopped a human being sharing a link.

Everything needed to recreate it, recorded before the project was deleted:

| Setting | Value |
|---|---|
| Project name | `amitdusane-stage` |
| Repository | `amitdusane2026/amitdusane.com` |
| Production branch | `develop` |
| Build command | `hugo --gc --source amitdusane-site-complete -b $CF_PAGES_URL/` |
| Build output directory | `amitdusane-site-complete/public` |
| Root directory | *(empty)* |
| Build system version | 3 |
| Build cache | Disabled |
| Build watch paths | `*` |
| Deploy hooks | none |
| Bindings | none |
| Environment variable | `HUGO_VERSION` = `0.123.7` (type: Text) |

**Two of those are load-bearing and neither is obvious.**

`HUGO_VERSION` exists because Cloudflare's default Hugo is far older than this
site's, and without it the build either fails or, worse, succeeds against a
version whose behaviour differs. Pin it to whatever the local toolchain runs.

`-b $CF_PAGES_URL/` is what makes the noindex guard work. The guard in
`layouts/index.headers` emits `X-Robots-Tag: noindex` for any baseURL that is
not amitdusane.com, so staging protects itself by virtue of never being built
with the production baseURL. Drop that flag and the staging copy becomes
indexable duplicate content against the live site. It is not an optimisation.

**Whoever recreates this should also decide whether it needs to be public at
all.** Cloudflare Pages supports access control on preview deployments, which
would remove the reason it had to be deleted this time.

### Domains

**amitdusane.com is the site. amitdusane.in redirects to it**, 301, unmasked,
path and query string preserved. Done 4 September 2026 through Cloudflare, and
it is the last task left over from launch.

**Never put content on the .in.** It is worth holding defensively and to catch
the many people who type `.in` by habit; it is worth nothing as a destination,
and a copy of the site there would compete with a domain that only began
accumulating search signal on launch day.

**Namecheap's own URL Redirect Record was the trap, and it had in fact been
set.** The row was sitting there pointing at the .com, which is why `http://`
returned a 404 from the parking servers and `https://` refused to connect at
all: Namecheap issues no certificate for a forwarding-only domain, and browsers
try HTTPS first. A redirect nobody can reach is not a redirect. Namecheap's
nameservers now point at Cloudflare, so that row is inert and can be deleted.

**How it is built, and the one part that is not obvious.** Nameservers moved to
Cloudflare (`lovisa` / `mitch.ns.cloudflare.com`), then a single Redirect Rule.
The non-obvious half is DNS: a Redirect Rule only fires if the request reaches
Cloudflare at all, so the zone needs **two proxied A records** — apex and `www`
— pointing at `192.0.2.1`. That is a reserved documentation address with
nothing on it, and nothing ever connects to it: the rule answers at the edge
before any origin is contacted. **The orange cloud is the load-bearing part.**
Grey-clouded, the request bypasses Cloudflare and the domain stays broken.

The rule itself:

| | |
|---|---|
| Match | `(http.host eq "amitdusane.in") or (http.host eq "www.amitdusane.in")` |
| Type | Dynamic |
| Expression | `concat("https://amitdusane.com", http.request.uri.path)` |
| Status | 301 |
| Preserve query string | on |

**Dynamic rather than Static is what keeps the path.** Static sends every
visitor to the homepage whatever they typed.

**The five MX records and the SPF TXT were kept, and should stay.** Cloudflare's
scan found live Namecheap email forwarding (`eforward1-5.registrar-servers.com`)
on the .in, switched on by default rather than deliberately. MX records only
carry mail and cannot be proxied, so they cost nothing and deleting them would
silently break any address on that domain.

**Verified over the wire the same day.** Apex, `www`, `http://` and `https://`
all return a single 301 to the right place and land on a 200; a deep path
survives, and so does a query string. The certificate is Cloudflare's Universal
SSL, issued by Google Trust Services at 13:30 UTC, expiring 3 December 2026 and
renewing itself. That certificate is the whole reason this went through
Cloudflare rather than Namecheap.

**`Always Use HTTPS` is deliberately left off.** The rule already sends every
request straight to `https://amitdusane.com` in one hop whatever scheme it
arrived on; the toggle would only insert a pointless second hop through
`https://amitdusane.in`.

---

## Adobe Experience Platform Mobile SDK — Phase 0 decisions

Settled 6 September 2026, before any curriculum work. **These four are fixed;
Phase 1 designs within them.**

| Decision | Choice |
|---|---|
| Official name | **Adobe Experience Platform Mobile SDK.** Use Adobe's product name throughout; it is what readers search and it ends the AEP-vs-Adobe-Mobile confusion |
| URL prefix and world key | **`/aep-mobile-sdk/`** |
| iOS and Android | **One spine.** Split at step level only where the platforms genuinely differ |
| Where it stops | **Both destinations**: Adobe Analytics forwarding *and* the AEP XDM dataset |
| Screenshots | **None** |

**The URL breaks the pattern set by `/web-sdk-migration/`, deliberately.** That
one is task-shaped; this one is product-shaped and carries the acronym people
type into a search box. Amit's call, made against a recommendation to stay
consistent. Consistency of URL shape is worth less than matching the query.

**One spine rather than two tracks, because the split is narrower than it
looks.** The schema, the datastream, the tag property, the mobile extension
configuration and Assurance validation are all platform-neutral, and they are
where an analytics person actually gets stuck. What genuinely differs is
dependency installation, SDK registration, and lifecycle hooks. Two parallel
tracks would double the writing and halve the readership of every page.

**Both destinations, because one implementation feeds both and the reader needs
both.** The same SDK and the same schema reach Adobe Analytics and an AEP
dataset through two services on one datastream. Stopping at the XDM dataset
would leave an Adobe Analytics practitioner without their existing reporting;
stopping at Analytics would leave the CJA seam unbuilt, which is the reason this
section is being written third rather than seventh.

**No screenshots is not a compromise here, it is the container's existing
pattern.** `shot-box` belongs to the curriculum world. The Web SDK Migration
world contains **zero** screenshots and exactly **one** inline SVG diagram per
step, across all thirteen. So the diagram budget is the thing to plan, and code
blocks carry the app-side work — which suits mobile better than screenshots
would, since a reader copies Swift or Kotlin and cannot copy a picture of Xcode.

**Still outstanding from Phase 0**, and it feeds the Phase 1 curriculum map: who
this reader is and how they differ from the migration reader, what Experience
League gets wrong about mobile, and the failure modes worth building sections
around.
