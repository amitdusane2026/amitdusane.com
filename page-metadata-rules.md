# Page metadata rules: dates, experience, read time, the byline

The authority for every date, every year count and every byline on amitdusane.com. Decided by Amit on 8 December 2026. The site is near 400 pages and he will not check these page by page, so **nothing in this file depends on anyone remembering it.** Each rule is done by a template or a script, and each is checked by a guard that refuses the commit or the deploy when it is broken. The rules below say what the machinery does, so that nobody works against it.

**Read this before:** creating a page, editing a page, adding a page type or template, or pushing to `main`.

If this file and the code disagree, the code wins: say so, fix this file, and add a line to the revision history at the end.

---

## 1. What a reader sees

Every authored page carries one line under its title, in one format:

> **Amit G Dusane** · 16 years in digital analytics, seven of them at Adobe · Published: 3 Dec 2026 · Updated: 20 Dec 2026 · 4 min read

| Part | Comes from | Changes when |
|---|---|---|
| Name | `params.author` in `hugo.toml` | never by itself |
| Years of experience | `partials/years.html`, counted from `params.careerStart` = **2 February 2010**, Amit's first day of corporate work. Counted as a person counts: it goes up on the anniversary, not a day early or late | every build. `deploy.yml` also rebuilds `main` every 2 February, so a month with no release cannot leave it stale |
| "seven of them at Adobe" | `params.adobeYears` | never, a finished period |
| Published | front matter `published` | set on commit, then at go-live (section 2) |
| Updated | front matter `lastmod` | set on commit, then at go-live (section 2). **Shown only when it is a different day from Published** |
| Read time | the page's own words at 220 a minute, never under 1 minute | every build, so it always matches the current text |

The search-engine data (`datePublished`, `dateModified` in `partials/schema.html`) uses the same two dates from the same partial, so the page and Google can never disagree.

### Which pages carry which line

| Line | Page types |
|---|---|
| **Full byline** (all of the above) | learning sections, guide steps and KB articles, Basics topics, certification lessons and reference pages |
| **Dates only** (Published, Updated) | guide References pages, Basics glossaries, `/credits/`: these are not authored writing, so no author, experience or read time |
| **Name and experience only** | Certification Guides front page, exam pages, Mock Tests front page and start pages |
| **None** | home, About, 404, section front pages, KB indexes, learning module and phase landings, the Adobe Analytics glossary, the mock test run and result pages |

A new page type picks one of these four. It never invents a fifth.

---

## 2. Dates

### The rule, in one table

The dates a reader sees on production describe **production**, not the drafting:

| The page, compared with production | Published | Updated |
|---|---|---|
| **New** (not on `main` yet) | the go-live day | the go-live day, so it is not shown |
| **Changed** (on `main`, and its own content file differs) | unchanged | the go-live day |
| **Renamed** (a new file whose `aliases` name a URL `main` had and this release deletes) | unchanged | the go-live day |
| **Unchanged** | unchanged | unchanged |

**"Changed" means the page's own content file changed.** A change to a layout, a stylesheet, a partial, the footer or `hugo.toml` changes no page's dates, even though it changes what the page looks like.

### Stage one: develop and staging, dated on commit

Before go-live the same rule runs on every commit, so staging is always dated sensibly:

- A content file the commit **adds** gets Published and Updated set to that day (UTC).
- A content file the commit **changes** gets Updated set to that day. Published stays.
- Every other page is untouched.

This is `node release-dates.js --staged`, run by the pre-commit hook `.githooks/pre-commit`. Nobody types a date: **a new page may be written with any date or none, and the commit corrects it.**

### Stage two: go-live, dated on the push to main

On the way to production every date set in stage one is replaced by the go-live day, using the table above. **Every push to `main`, a launch or a hotfix, does this first:**

1. `git fetch origin`
2. `node release-dates.js` — a dry run: lists every page that differs from production and what it would set
3. `node release-dates.js --apply` — writes the dates, using today's UTC date
4. Build, assert the page count, commit, push `develop`, then push to `main` **the same UTC day**

A hotfix made in a worktree from `main` runs the same steps inside the worktree.

---

## 3. Experience and every other year count

**Never type a year count anywhere on the site**, in content, a template, a static file or front matter. Use:

- `{{ partial "years.html" . }}` for the digit: `16`
- `{{ partial "years.html" (dict "ctx" . "words" true) }}` for the word: `sixteen`

Content files cannot call a partial, so **content never states Amit's experience at all**; the byline already does it on every page. The home page, About, the About overlay and the byline are the only places the figure appears, and all of them use the partial.

---

## 4. Templates

- **The byline is `partials/byline.html` and nothing else.** A new page type calls it with `full=true`, `full=false` or `dates=true` (section 1). It never writes its own "Published", "min read" or experience line.
- **Dates are decided in `partials/pagedates.html` and nowhere else.** Anything that shows or emits a date calls it.
- **Read time is counted once, in the byline**, and published on `data-readmins` for the in-page spine. Never count words a second time.

---

## 5. What enforces this

| Rule | Done by | Guarded by |
|---|---|---|
| Dates on develop | `release-dates.js --staged` in the pre-commit hook | the hook itself: it runs on every commit |
| Dates at go-live | `release-dates.js --apply` | `deploy.yml` runs `release-dates.js --check` against the commit `main` held before the push. Any wrong date: the deploy stops, lists the pages, and the live site stays as it was |
| No typed year counts | `partials/years.html` | `metadata-check.js`, in the pre-commit hook (staged files) and in `deploy.yml` (the whole site) |
| One byline, one date source | `partials/byline.html`, `partials/pagedates.html` | `metadata-check.js`: a template other than those two that writes its own "Published", "Updated", "min read" or experience line is refused |
| Description 110 to 160 characters | the author, per the rulebook | `metadata-check.js`, staged files and the whole site; added 10 December 2026 after the audit found 25 pages outside the range |
| Experience current | build time | `deploy.yml`'s yearly rebuild on 2 February |
| Read time never 0 | `math.Max 1` in the byline | — |
| The hook is installed | `git config core.hooksPath .githooks` | the session-start hook sets it every session, on every clone, web sessions included |

---

## 6. Never

- **Never commit with `--no-verify`.** It skips both the dating and the metadata check.
- **Never stage part of a content file.** The hook has to re-stage the whole file to date it, so it refuses rather than sweep in an edit meant to stay out.
- **Never give `published` a future date.** Hugo reads it as the publish date and **silently drops the page**: a simulated release dated twelve days ahead built 195 pages instead of 379. `release-dates.js` refuses a future `--date` for this reason.
- **Never edit `published` or `lastmod` by hand to make a page look fresh**, and never to make one look older. A date that lies is worse than no date.
- **Never push to `main` without running `--apply` first.** The deploy will refuse anyway; running it first saves a failed deploy.

---

## 7. The first launch

For the launch planned after Amit's staging review, the dry run on 8 December 2026 listed 213 pages: **174 new** (Mobile SDK, both Basics sections, Certification Guides, Mock Tests, the Web SDK article "Update variable and Send event", `/credits/`) taking the launch day as Published alone, and **39 changed**, all Web SDK Migration, keeping their June Published date and taking the launch day as Updated. Adobe Analytics Learning differs from `main` in no file and is not touched. A simulated launch confirmed it: 38 Web SDK pages showed Updated (the 39th is the guide's front page, which shows no dates), and no other page did.

---

## Revision history

| Date | Change |
|---|---|
| 8 Dec 2026 | Created from the rules agreed with Amit the same day: Updated only when different, commit-day dating on develop, go-live dating on main with a deploy check, experience from 2 Feb 2010 with a yearly rebuild, read time never under 1 minute, one byline partial. The June offline copy of the Web SDK guide, the only hand-typed year count, was deleted. |
