#!/usr/bin/env node
/* metadata-check.js: refuses anything that breaks page-metadata-rules.md.
 *
 *   node metadata-check.js --staged   the files this commit adds or changes
 *                                     (the pre-commit hook runs this)
 *   node metadata-check.js --all      every tracked file in the site
 *                                     (deploy.yml runs this before building)
 *
 * Four checks, each a rule nothing else enforces:
 *   1. No typed year count of Amit's experience, anywhere in the site.
 *      partials/years.html computes it from params.careerStart.
 *   2. No template other than partials/byline.html writes a byline part
 *      ("Published:", "Updated:", "min read", the by-* classes) or counts
 *      words, and none other than partials/pagedates.html decides a date.
 *   3. No content page has a `published` date after today (UTC): Hugo reads
 *      it as the publish date and silently drops the page.
 *   4. A content page's description, where it has one, is 110 to 160
 *      characters (content-component-rulebook.html). Added after the
 *      December 2026 audit found 25 pages outside that range.
 * Exit 1 with the offending file and line on any failure.
 */
const { execFileSync } = require('child_process');
const git = (...a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 64 << 20 });
process.chdir(git('rev-parse', '--show-toplevel').trim());

const SITE = 'amitdusane-site-complete/';
const STAGED = process.argv.includes('--staged');
const files = (STAGED
  ? git('diff', '--cached', '--name-only', '--diff-filter=ACMR', '--', SITE)
  : git('ls-files', '--', SITE)
).split('\n').filter((f) => f && /\.(html|md|js|toml|json|xml|txt)$/.test(f) && !f.startsWith(SITE + 'public/'));
const read = (f) => { try { return STAGED ? git('show', ':' + f) : require('fs').readFileSync(f, 'utf8'); } catch { return ''; } };

const NUM = '(?:\\d{1,2}\\+?|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty(?:-[a-z]+)?|thirty(?:-[a-z]+)?)';
const YEARS = new RegExp('\\b' + NUM + '\\s+years?\\s+(?:of\\s+)?(?:experience|in digital|in analytics|in adobe|in the industry|working|of building|at adobe|in web analytics)', 'i');
const YEARS2 = new RegExp('\\b' + NUM + '\\s+years?\\s+experience', 'i');
// countwords alone is allowed (the scale line and schema's wordCount use it);
// countwords turned into minutes is a second read time.
const BYLINE = [/min read/, /(?:Published|Updated):\s*\{\{/, /class="by-(?:cred|date|read)"/, /countwords.*\b2\d0\b/];
// A range such as "1 to 3 years of experience" is an exam's requirement, not Amit's.
const RANGE = /\d+\s*(?:to|-|–)\s*\d+\s+years/i;
const DATELOGIC = /\.Params\.published|\.Lastmod\b/;
const today = new Date().toISOString().slice(0, 10);

const bad = [];
for (const f of files) {
  const text = read(f);
  const lines = text.split(/\r?\n/);
  const isLayout = f.startsWith(SITE + 'layouts/');
  lines.forEach((line, i) => {
    const at = `${f}:${i + 1}`;
    if (!f.endsWith('partials/years.html') && !RANGE.test(line) && (YEARS.test(line) || YEARS2.test(line)))
      bad.push(`${at}: a typed year count. Use partials/years.html.\n      ${line.trim().slice(0, 120)}`);
    if (isLayout && /\.html$/.test(f) && !f.endsWith('partials/byline.html')) {
      for (const re of BYLINE) if (re.test(line))
        bad.push(`${at}: writes a byline part. Call partials/byline.html instead.\n      ${line.trim().slice(0, 120)}`);
    }
    if (isLayout && /\.html$/.test(f) && !/partials\/(?:pagedates|byline|schema)\.html$/.test(f) && DATELOGIC.test(line) && /Format|datetime|Published|Updated/.test(line))
      bad.push(`${at}: shows a page date itself. Use partials/pagedates.html.\n      ${line.trim().slice(0, 120)}`);
  });
  if (f.startsWith(SITE + 'content/')) {
    const fm = (text.match(/^---\r?\n([\s\S]*?)\r?\n---/) || [, ''])[1];
    const pub = (fm.match(/^published:\s*["']?(\d{4}-\d{2}-\d{2})/m) || [])[1];
    if (pub && pub > today) bad.push(`${f}: published ${pub} is after today (${today} UTC). Hugo would drop this page.`);
    const dm = fm.match(/^description:\s*(.*)$/m);
    if (dm) {
      let d = dm[1].trim();
      if (/^["']/.test(d)) d = d.slice(1, -1).replace(/\\"/g, '"');
      if (d.length < 110 || d.length > 160) bad.push(`${f}: description is ${d.length} characters; it must be 110 to 160.`);
    }
  }
}

if (bad.length) {
  console.error(`metadata-check: ${bad.length} problem(s). The rules are in page-metadata-rules.md.\n`);
  bad.forEach((b) => console.error('  ' + b));
  process.exit(1);
}
console.log(`metadata-check: ${files.length} file(s) checked, all follow page-metadata-rules.md.`);
