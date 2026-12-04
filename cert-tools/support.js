// support.js — carries an exam's four reference pages from the preparation apps.
//
// Usage: node support.js <Lessons.html> <Summary.html> <EXAM-CODE> <out-content-dir> <YYYY-MM-DD from date -u>
//
// The four pages, named in names.js `support`:
//   glossary          the Lessons app's glossary article, term by term
//   numbers-to-know   the Summary app's NUMS: [group, item, value, lesson]
//   commonly-confused the Summary app's PAIRS: two or three sides and the test between them
//   exam-day          the Summary app's EVE: how to answer, and the traps
//
// Like capture.js it retypes nothing: every term, number, pair and trap is the app's.
// What it drops is the app's own furniture: search, section chips, "Updated" tags,
// flashcards and cram cards (plan decision 7). It reads three constants of the Summary
// app by name and nothing else of it. The Practice app, which holds the mock-test bank,
// is never read by this tool.
//
// These are reference pages, not lessons, so the book rule (no links inside a lesson)
// does not bind them: each term, number and pair carries a small pill naming the lesson
// that teaches it, linked, as the Basics glossary links each word to its topic.
const fs = require('fs'), path = require('path');
const [lsrc, ssrc, code, outDir, lastmod] = process.argv.slice(2);
if (!lsrc || !ssrc || !code || !outDir || !/^\d{4}-\d{2}-\d{2}$/.test(lastmod || '')) {
  console.error('usage: node support.js <Lessons.html> <Summary.html> <EXAM-CODE> <out-dir> <YYYY-MM-DD from date -u>'); process.exit(1);
}
const N = require('./names.js');
const exam = N.exams.find(e => e.code === code);
if (!exam || !exam.support) { console.error('no exam or no support names for ' + code); process.exit(1); }
const M = require('./exam-meta.json')[code];
const lhtml = fs.readFileSync(lsrc, 'utf8'), shtml = fs.readFileSync(ssrc, 'utf8');

// A Summary constant is `const NAME=<literal>;`, on one line (E608) or across many (E610).
// Read the literal by matching its brackets, skipping strings, and evaluate it as data.
function konst(name) {
  const m = shtml.match(new RegExp('^const ' + name + '=([\\[{])', 'm'));
  if (!m) throw new Error('Summary app has no const ' + name);
  const start = m.index + m[0].length - 1;
  let depth = 0, q = null, i = start;
  for (; i < shtml.length; i++) {
    const c = shtml[i];
    if (q) { if (c === '\\') i++; else if (c === q) q = null; continue; }
    if (c === '"' || c === "'" || c === '`') q = c;
    else if (c === '[' || c === '{') depth++;
    else if (c === ']' || c === '}') { if (--depth === 0) break; }
  }
  if (depth) throw new Error('unbalanced const ' + name);
  return Function('"use strict";return (' + shtml.slice(start, i + 1) + ')')();
}

// lesson id "l2-8" -> its page, from names.js
const base = '/certifications/' + exam.slug + '/';
const lessonBy = {};
for (const L of exam.lessons) lessonBy['l' + L[0].replace('.', '-')] = { no: L[0], url: base + L[2] + '/' };
const pill = (lid, word) => {
  const L = lessonBy[lid];
  if (!L) return '';
  return ` <a class="c-glink" href="${L.url}" title="Open lesson ${L.no}">${word ? 'Lesson ' : ''}${L.no}</a>`;
};
const slugify = t => t.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const report = [];
const personal = [/your practice test/gi, /Missed/g, /\b1[0-9] Nov\b/g, /\bAmit\b/g, /Updated/g, /What changed/g];
function check(name, body) {
  for (const re of personal) for (const m of body.matchAll(re)) report.push(`${name}: PERSONAL? ${m[0]}`);
}
const q = s => '"' + String(s).replace(/"/g, '\\"') + '"';
// hook: the few words on the page's card on the exam page and in the rail,
// counted from the data so they can never disagree with the page.
function write(key, slug, weight, body, hook) {
  const [title, seotitle, desc] = exam.support[key];
  // E610's "Updated 13 Nov" tags were notes to Amit, after his practice test. The tag
  // goes; the hand pass decides whether what it marked may stay.
  body = body.replace(/<span class="updtag">[\s\S]*?<\/span>\s*/g, '');
  const fm = ['---', `title: ${q(title)}`, `seotitle: ${q(seotitle)}`, `slug: "${slug}"`, `description: ${q(desc)}`,
    `published: ${lastmod}`, `lastmod: ${lastmod}`, 'type: certref', `exam: "${code}"`, `weight: ${weight}`, `hook: ${q(hook)}`, '---', ''].join('\n');
  check(slug, body);
  fs.writeFileSync(path.join(outDir, slug + '.html'), fm + body.trim() + '\n');
  report.push(`${slug}: ${body.length} chars`);
}
fs.mkdirSync(outDir, { recursive: true });

// ---- 1. Glossary ------------------------------------------------------------------------
{
  const art = (lhtml.match(/<article class="lesson" id="glossary"[\s\S]*?<\/article>/) || [])[0];
  const dl = art && (art.match(/<dl class="gl">([\s\S]*?)<\/dl>/) || [])[1];
  if (!dl) throw new Error('no glossary <dl> in the Lessons app');
  let terms = 0;
  // Unwrap any other link first, then turn the app's lesson links into pills;
  // the other order strips the pills it has just made.
  const body = dl.replace(/<div class="gll">([^<]*)<\/div>/g, (m, L) => `<div class="c-gll" id="letter-${L.toLowerCase()}">${L}</div>`)
    .replace(/<a\b(?![^>]*class="glink")[^>]*>([\s\S]*?)<\/a>/g, '$1')
    .replace(/<a class="glink" href="#(l\d+-\d+)">[^<]*<\/a>/g, (m, lid) => { terms++; return pill(lid, false).trim(); })
    // An anchor on every term, so search can land on the definition itself.
    .replace(/<dt>([\s\S]*?)<\/dt>/g, (m, t) => `<dt id="t-${slugify(t)}">${t}</dt>`);
  const ids = [...body.matchAll(/<dt id="([^"]+)"/g)].map(m => m[1]);
  if (new Set(ids).size !== ids.length) report.push('glossary: two terms share an anchor');
  const count = (dl.match(/<dt>/g) || []).length;
  write('glossary', 'glossary', 101,
    `<p>${count} terms, A to Z, each explained in one or two lines. The number after a term is the lesson that teaches it.</p>\n<dl class="c-gl">${body}</dl>`, `${count} terms, A to Z`);
  if (terms !== count) report.push(`glossary: ${count} terms but ${terms} lesson pills`);
}

// ---- 2. Numbers to know -----------------------------------------------------------------
{
  const NUMS = konst('NUMS');
  const groups = [];
  for (const n of NUMS) {
    if (!groups.length || groups[groups.length - 1].g !== n[0]) groups.push({ g: n[0], rows: [] });
    groups[groups.length - 1].rows.push(n);
  }
  let body = `<p>${NUMS.length} limits, defaults and exam facts, in ${groups.length} groups, in the order the lessons teach them. Questions often turn on one of these numbers. The pill after a number is the lesson that explains it.</p>\n`;
  // E610's Summary app names two groups Ingestion: the second gets "-2" so anchors stay unique.
  const seen = {};
  for (const g of groups) {
    const id = slugify(g.g), k = (seen[id] = (seen[id] || 0) + 1);
    body += `<h2 id="${id}${k > 1 ? '-' + k : ''}">${g.g}</h2>\n<table class="c-t c-nums"><tbody>\n` +
      g.rows.map(r => `<tr><td>${r[1]}</td><td class="c-nv">${r[2]}${pill(r[3], false)}</td></tr>`).join('\n') + '\n</tbody></table>\n';
  }
  write('numbers', 'numbers-to-know', 102, body, `${NUMS.length} limits and defaults`);
}

// ---- 3. Commonly confused ---------------------------------------------------------------
{
  const PAIRS = konst('PAIRS');
  let body = `<p>${PAIRS.length} sets of features and terms that look alike in the answer options. Each set ends on the one test that tells them apart. The pill is the lesson that teaches them.</p>\n`;
  for (const s of M.sections) {
    const ps = PAIRS.filter(p => p.s === s.n);
    if (!ps.length) continue;
    body += `<h2 id="section-${s.n}">Section ${s.n}: ${s.name}</h2>\n`;
    for (const p of ps) {
      const sides = [p.a, p.b].concat(p.c ? [p.c] : []);
      body += `<h3>${sides.map(x => x[0]).join(' or ')}</h3>\n` +
        `<figure class="c-viz"><div class="c-hv"><div class="c-cards" style="--n:${sides.length}">` +
        sides.map(x => `<div class="c-card"><div class="c-k">${x[0]}</div><p>${x[1]}</p></div>`).join('') +
        `</div></div></figure>\n<div class="c-rule"><b class="c-lbl">Tell them apart:</b> ${p.test}${pill(p.l, true)}</div>\n`;
    }
  }
  const placed = M.sections.reduce((a, s) => a + PAIRS.filter(p => p.s === s.n).length, 0);
  if (placed !== PAIRS.length) report.push(`commonly-confused: ${PAIRS.length - placed} pairs in no exam section`);
  write('pairs', 'commonly-confused', 103, body, `${PAIRS.length} look-alikes, told apart`);
}

// ---- 4. Exam day --------------------------------------------------------------------------
{
  const EVE = konst('EVE');
  const f = exam.examfacts;
  const pass = String(f.pass).split(' ')[0];
  const per = Math.round(+f.minutes / +f.questions);
  const support = exam.support;
  let body = `<p>Read this page the night before, and again in the last hour. It holds no new material: only how to read a question, and the traps that cost candidates marks.</p>\n` +
    `<h2 id="the-exam">The exam</h2>\n<figure class="c-viz"><div class="c-hv"><div class="c-cards" style="--n:4">` +
    [[f.questions, 'questions'], [f.minutes, 'minutes'], [pass, 'correct answers to pass'], [per, 'minutes per question']]
      .map(([v, t]) => `<div class="c-card"><div class="c-big">${v}</div><p>${t}</p></div>`).join('') +
    `</div></div></figure>\n<figure class="c-viz"><div class="c-hv"><div class="c-cards" style="--n:${M.sections.length}">` +
    M.sections.map(s => `<div class="c-card"><div class="c-k">Section ${s.n}</div><div class="c-big">${s.weight}%</div><p>${s.name}</p></div>`).join('') +
    `</div></div><figcaption>The share of questions each exam section carries.</figcaption></figure>\n` +
    `<h2 id="how-to-answer">How to answer</h2>\n<ol>\n${EVE.method.map(x => `<li>${x}</li>`).join('\n')}\n</ol>\n` +
    `<h2 id="traps">${EVE.traps.length} traps to read the night before</h2>\n<ol>\n${EVE.traps.map(x => `<li>${x}</li>`).join('\n')}\n</ol>\n` +
    `<h2 id="the-last-hour">The last hour</h2>\n<ul>\n<li>Read ${support.numbers[0]} once, top to bottom.</li>\n` +
    `<li>Read ${support.pairs[0]}, only the "Tell them apart" lines.</li>\n<li>Do not start new material.</li>\n</ul>\n`;
  write('eve', 'exam-day', 104, body, 'Read it the night before');
}

// class prefix check: every class must already be c- or k-
for (const f of ['glossary', 'numbers-to-know', 'commonly-confused', 'exam-day']) {
  const s = fs.readFileSync(path.join(outDir, f + '.html'), 'utf8');
  for (const m of s.matchAll(/class="([^"]+)"/g)) for (const c of m[1].split(/\s+/)) if (!/^c-/.test(c)) report.push(`${f}: unprefixed class ${c}`);
}
console.log(report.join('\n'));
