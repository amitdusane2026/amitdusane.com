#!/usr/bin/env node
/* release-dates.js: sets every page's dates for a push to production.
 *
 * The rules (Amit, 8 December 2026; CLAUDE.md, "Page dates"):
 *   - A page that is NEW to production gets Published = Updated = go-live day.
 *     Its drafting date on develop does not count.
 *   - A page that already exists in production and has CHANGED keeps its
 *     Published date and gets Updated = go-live day.
 *   - An unchanged page is not touched.
 *   - The byline shows Updated only when it differs from Published, so a new
 *     page shows Published alone.
 *
 * "New" and "changed" are decided by git, comparing against what production
 * holds (origin/main), file by file under amitdusane-site-complete/content/.
 * A page whose file was renamed (a slug change) is not new: if a new file
 * carries an alias that is the URL of a file production had and this branch
 * deleted, it is treated as changed and keeps its Published date.
 *
 * The same rules run on develop, so staging is dated too: --staged is the
 * pre-commit hook (.githooks/pre-commit). A content file the commit ADDS gets
 * Published = Updated = today; a file the commit CHANGES gets Updated = today.
 * Those are staging dates; --apply replaces them with the go-live day.
 *
 * Usage, from the repository root:
 *   node release-dates.js                 list what would change (dry run)
 *   node release-dates.js --apply         write the dates; today's UTC date
 *   node release-dates.js --apply --date 2026-12-20
 *   node release-dates.js --staged        the pre-commit hook; dates what
 *                                         this commit adds or changes
 *   node release-dates.js --check BASE    for the deploy: fail if any page
 *                                         changed since BASE has wrong dates
 *
 * The launch routine is: fetch, run --apply, build, commit, push develop,
 * then push develop to main. The deploy workflow runs --check against the
 * commit main held before the push and refuses to publish on any failure.
 */
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? (args[i + 1] || '') : null; };
const STAGED = args.includes('--staged');
const APPLY = args.includes('--apply') || STAGED;
const CHECK = opt('--check');
const BASE = STAGED ? 'HEAD' : (CHECK || opt('--base') || 'origin/main');
const CONTENT = 'amitdusane-site-complete/content/';

const git = (...a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 64 << 20 });
process.chdir(git('rev-parse', '--show-toplevel').trim());

const utcDay = (offset = 0) => new Date(Date.now() + offset * 864e5).toISOString().slice(0, 10);
const DATE = STAGED ? utcDay() : (opt('--date') || utcDay());
if (!/^\d{4}-\d{2}-\d{2}$/.test(DATE)) { console.error('Bad --date', DATE); process.exit(2); }
// Hugo reads `published` as the publish date, so a page dated after the build
// day is silently left out of the site. Never write a future date.
if (DATE > utcDay()) { console.error(`--date ${DATE} is after today (${utcDay()} UTC). Hugo would drop every page given it.`); process.exit(2); }

// Committed state for --check (what is being deployed), working tree otherwise.
// The staged mode dates only what this commit adds or changes.
if (STAGED) { try { git('rev-parse', '--verify', '--quiet', 'HEAD'); } catch { process.exit(0); } }
const diffArgs = STAGED
  ? ['diff', '--cached', '--name-status', '--no-renames', BASE, '--', CONTENT]
  : CHECK
  ? ['diff', '--name-status', '--no-renames', BASE, 'HEAD', '--', CONTENT]
  : ['diff', '--name-status', '--no-renames', BASE, '--', CONTENT];
const rows = git(...diffArgs).split('\n').filter(Boolean).map((l) => l.split('\t'))
  .filter(([, f]) => /\.(html|md)$/.test(f));

const fmOf = (text) => { const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/); return m ? m[1] : ''; };
const field = (fm, k) => { const m = fm.match(new RegExp('^' + k + ':\\s*(.*)$', 'm')); return m ? m[1].trim().replace(/^["']|["']$/g, '') : null; };
const day = (v) => (v ? String(v).slice(0, 10) : null);

// URL of a content file, as Hugo builds it here: the directory, then the slug.
const urlOf = (file, fm) => {
  const rel = file.slice(CONTENT.length).replace(/\.(html|md)$/, '');
  const dir = path.posix.dirname(rel);
  const base = path.posix.basename(rel);
  const prefix = dir === '.' ? '/' : '/' + dir + '/';
  if (base === '_index') return prefix;
  return prefix + (field(fm, 'slug') || base) + '/';
};
const gone = new Set(rows.filter(([s]) => s === 'D').map(([, f]) => {
  try { return urlOf(f, fmOf(git('show', BASE + ':' + f))); } catch { return null; }
}).filter(Boolean));
const aliasesOf = (fm) => {
  const m = fm.match(/^aliases:\s*\[(.*)\]\s*$/m);
  return m ? m[1].split(',').map((s) => s.trim().replace(/^["']|["']$/g, '')).filter(Boolean) : [];
};

const setField = (text, k, v) => {
  const eol = text.includes('\r\n') ? '\r\n' : '\n';
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) throw new Error('no front matter');
  let fm = m[1];
  const re = new RegExp('^' + k + ':.*$', 'm');
  fm = re.test(fm) ? fm.replace(re, k + ': ' + v) : k + ': ' + v + eol + fm;
  return text.replace(m[0], '---' + eol + fm + eol + '---');
};

const plan = [];
for (const [status, file] of rows) {
  if (status === 'D') continue;
  const text = fs.readFileSync(file, 'utf8');
  const fm = fmOf(text);
  const renamed = status === 'A' && aliasesOf(fm).some((a) => gone.has(a.endsWith('/') ? a : a + '/'));
  plan.push({ file, kind: status === 'A' && !renamed ? 'new' : 'changed', fm, text, renamed });
}

if (CHECK) {
  // The deploy may run just after midnight UTC, so allow today and yesterday.
  const ok = new Set([utcDay(), utcDay(-1)]);
  const bad = [];
  for (const p of plan) {
    const pub = day(field(p.fm, 'published')), mod = day(field(p.fm, 'lastmod'));
    if (!ok.has(mod)) bad.push(`${p.file}: ${p.kind}, lastmod ${mod} is not the go-live day`);
    else if (p.kind === 'new' && pub && pub !== mod) bad.push(`${p.file}: new, published ${pub} is not the go-live day`);
  }
  if (bad.length) {
    console.error(`release-dates: ${bad.length} page(s) carry the wrong dates for this release.`);
    console.error('Run `node release-dates.js --apply` on the release commit, then push again.\n');
    bad.forEach((b) => console.error('  ' + b));
    process.exit(1);
  }
  console.log(`release-dates: ${plan.length} changed page(s) since ${BASE.slice(0, 12)}, all dated correctly.`);
  process.exit(0);
}

if (STAGED) {
  // The hook re-stages the file it dates, which would also stage any edit the
  // author left out of this commit on purpose. Refuse rather than do that.
  const partial = plan.filter((p) => git('diff', '--name-only', '--', p.file).trim());
  if (partial.length) {
    console.error('release-dates: these files have changes that are not staged. Stage all of each file, or none:');
    partial.forEach((p) => console.error('  ' + p.file));
    process.exit(1);
  }
}

let n = 0;
for (const p of plan) {
  let t = p.text;
  if (p.kind === 'new') t = setField(t, 'published', DATE);
  t = setField(t, 'lastmod', DATE);
  const label = p.kind + (p.renamed ? ' (renamed, keeps Published)' : '');
  if (t !== p.text) {
    n++;
    if (APPLY) fs.writeFileSync(p.file, t);
    if (STAGED) git('add', '--', p.file);
    console.log(`${APPLY ? 'set ' : 'would set'}  ${label.padEnd(30)} ${p.file}`);
  }
}
if (STAGED) process.exit(0);
const news = plan.filter((p) => p.kind === 'new').length;
console.log(`\n${plan.length} pages differ from ${BASE}: ${news} new, ${plan.length - news} changed. ` +
  `${n} ${APPLY ? 'updated' : 'would be updated'} to ${DATE}.` + (APPLY ? '' : ' Dry run; add --apply to write.'));
