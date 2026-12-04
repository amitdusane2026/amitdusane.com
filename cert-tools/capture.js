// capture.js — carries lessons from a certification Lessons app into the site.
//
// Usage: node capture.js <Lessons.html> <EXAM-CODE> <out-content-dir> <lastmod> [lessonNo ...]
//   e.g. node capture.js ".../AD0-E608_Lessons.html" AD0-E608 ../amitdusane-site-complete/content/certifications/cja-business-practitioner 2026-12-03 1.1 1.3 2.4
//
// WHY A SCRIPT AND NOT A BROWSER. The app draws its figures (VIZ) and its
// screenshot crops (SCR) with plain functions that return HTML strings. So the
// whole app script is run once in a sandbox with a stub DOM, and every
// placeholder is filled from those functions directly. No figure is retyped.
//
// What it does to each lesson, in order:
//   1. fills <figure data-viz> from VIZ (and VIZP, the phone variant, when one exists)
//   2. fills <figure data-scr> as a self-hosted, cropped, credited screenshot
//   3. lifts the "Official pages" links into front matter, to close the lesson
//   4. removes app furniture: prev/next bar, practice button, done checkbox, credit line
//   5. unwraps every remaining link: a lesson is a book, it carries no links
//   6. removes "(Lesson 1.3)" pointers, and reports every other mention for a hand edit
//   7. prefixes every class with c- so nothing collides with the site's global classes
//   8. writes front matter from names.js, the naming authority's data
// It writes images.json beside itself: every screenshot's source URL and local name.
// It reads only the Lessons app. The Practice app, which holds the mock-test bank,
// is never read by this tool.

const fs = require('fs'), path = require('path'), vm = require('vm');
const [src, code, outDir, lastmod, ...only] = process.argv.slice(2);
if (!src || !code || !outDir || !/^\d{4}-\d{2}-\d{2}$/.test(lastmod || '')) {
  console.error('usage: node capture.js <Lessons.html> <EXAM-CODE> <out-dir> <YYYY-MM-DD from date -u> [lessonNo ...]'); process.exit(1);
}
const N = require('./names.js');
const exam = N.exams.find(e => e.code === code);
if (!exam) { console.error('no exam ' + code + ' in names.js'); process.exit(1); }
const M = require('./exam-meta.json')[code];   // sections, objectives, lesson -> objective
const html = fs.readFileSync(src, 'utf8');

// ---- run the app script in a sandbox -------------------------------------------------
const script = html.slice(html.lastIndexOf('<script>') + 8, html.lastIndexOf('</script>'));
const noop = () => {}, el = () => ({ addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop, contains: () => false }, style: {}, dataset: {}, querySelectorAll: () => [], querySelector: () => null, setAttribute: noop, removeAttribute: noop });
const ctx = {
  console, Math, JSON, Object, Array, String, Number, Date, RegExp, setTimeout: noop,
  document: Object.assign(el(), { getElementById: () => el(), documentElement: el(), body: el(), createElement: el, createTextNode: el }),
  localStorage: { getItem: () => null, setItem: noop, removeItem: noop },
  location: { hash: '' }, history: { replaceState: noop },
};
ctx.window = Object.assign(ctx, { matchMedia: () => ({ matches: false, addEventListener: noop }), addEventListener: noop, scrollTo: noop });
vm.createContext(ctx);
vm.runInContext(script + '\n;globalThis.__app={VIZ,VIZP:typeof VIZP!=="undefined"?VIZP:{},SCR,DIMS,SCREEN,imgRAW:typeof imgRAW!=="undefined"?imgRAW:null,IMGBASE,cropRect,boxesHTML};', ctx);
const A = ctx.__app;
const raw = img => A.imgRAW ? A.imgRAW(img) : (/^https?:/.test(img) ? img : A.IMGBASE + img);

// ---- screenshot naming ------------------------------------------------------------------
// Named for what the picture shows, as the site's screenshot rule asks. The Adobe file
// name already does that ("dataview-settings.png"), so the local name is the product
// prefix plus that name, made lowercase and hyphenated.
const imgMapPath = path.join(__dirname, 'images.json');
const imgMap = fs.existsSync(imgMapPath) ? JSON.parse(fs.readFileSync(imgMapPath, 'utf8')) : {};
function localImg(img) {
  const url = raw(img);
  if (imgMap[url]) return imgMap[url].file;
  const prod = /experience-platform/.test(url) ? 'aep' : 'cja';
  let base = prod + '-' + url.split('/').pop().replace(/\.[a-z]+$/i, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  let name = base, i = 2;
  const used = new Set(Object.values(imgMap).map(v => v.file));
  while (used.has(name + '.webp')) name = base + '-' + i++;
  imgMap[url] = { file: name + '.webp', w: (A.DIMS[img] || [])[0], h: (A.DIMS[img] || [])[1] };
  return imgMap[url].file;
}

const escAttr = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
function shotHTML(key) {
  const d = A.SCR[key];
  if (!d) return null;
  const [W, H] = A.DIMS[d.img];
  const file = '/img/cert/' + localImg(d.img);
  const full = d.mode === 'full';
  const what = A.SCREEN[d.img] || 'Adobe screen';
  let frame;
  if (full) {
    frame = `<span class="c-frame" style="aspect-ratio:${(W / H).toFixed(4)}"><img loading="lazy" src="${file}" width="${W}" height="${H}" alt="${escAttr(d.title)}">${A.boxesHTML(d.boxes, 0, 0, 100, 100, true)}</span>`;
  } else {
    const [cx, cy, cw, ch] = A.cropRect(d);
    const ar = (cw * W) / (ch * H);
    frame = `<span class="c-frame c-crop" style="aspect-ratio:${ar.toFixed(4)};max-width:${Math.round(ar * 500)}px"><img loading="lazy" src="${file}" width="${W}" height="${H}" alt="${escAttr(d.title)}" style="width:${(100 / cw * 100).toFixed(3)}%;height:${(100 / ch * 100).toFixed(3)}%;left:${(-cx / cw * 100).toFixed(3)}%;top:${(-cy / ch * 100).toFixed(3)}%">${A.boxesHTML(d.boxes, cx, cy, cw, ch, false)}</span>`;
  }
  // The full-view boxes travel with the figure so the zoom view can draw them.
  const fullBoxes = escAttr(JSON.stringify(d.boxes));
  return `<figure class="shotfig ${full ? 'full' : 'crop'}" data-full="${file}" data-w="${W}" data-h="${H}" data-boxes="${fullBoxes}" data-title="${escAttr(d.title)}">` +
    `<button type="button" class="c-shotbtn" aria-label="Open full screen: ${escAttr(d.title)}">${frame}</button>` +
    `<figcaption><b>Look at:</b> ${d.look}<span class="c-src">${full ? 'Adobe screenshot: ' + what : 'Part of the ' + what}. Adobe Experience League documentation, MIT License, &copy; Adobe.</span></figcaption></figure>`;
}

// ---- per lesson -------------------------------------------------------------------------
const articles = [...html.matchAll(/<article class="lesson" id="(l\d+-\d+)"[\s\S]*?<\/article>/g)];
const report = [];
fs.mkdirSync(outDir, { recursive: true });
let written = 0;
for (const [i, L] of exam.lessons.entries()) {
  const [no, title, slug, seotitle, desc] = L;
  if (only.length && !only.includes(no)) continue;
  const id = 'l' + no.replace('.', '-');
  const art = articles.find(a => a[1] === id);
  if (!art) { report.push(`${no}: article ${id} not found`); continue; }
  const a = art[0];
  const meta = ((a.match(/<div class="meta">([\s\S]*?)<\/div>/) || [])[1] || '').replace(/<[^>]+>/g, '');
  let body = (a.match(/<div class="prose">([\s\S]*)<\/div>\s*<nav class="navbar">/) || [])[1];
  if (!body) { report.push(`${no}: no prose body`); continue; }
  const notes = [];
  const r = clean(body, notes);
  body = r.body;
  const official = r.official, shots = r.shots;

  const sec = no.split('.')[0];
  const fm = [
    '---',
    `title: "${title.replace(/"/g, '\\"')}"`,
    `seotitle: "${seotitle.replace(/"/g, '\\"')}"`,
    `slug: "${slug}"`,
    `description: "${desc.replace(/"/g, '\\"')}"`,
    `published: ${lastmod}`, `lastmod: ${lastmod}`,
    'type: certlesson',
    `exam: "${code}"`,
    `lessonnum: "${no}"`,
    `examsection: ${sec}`,
    `objective: ${M.lessonobj[no]}`,
    `weight: ${i + 1}`,
    official.length ? 'official:' : null,
    ...official.map(o => `  - t: "${o.t.replace(/"/g, '\\"')}"\n    u: "${o.u}"`),
    '---', ''
  ].filter(x => x !== null).join('\n');
  fs.writeFileSync(path.join(outDir, slug + '.html'), fm + body + '\n');
  written++;
  report.push(`${no} ${slug}: ${shots} screenshots, ${official.length} official links, app meta "${meta}"` + (notes.length ? '\n    ' + notes.join('\n    ') : ''));
}

// ---- the exam front page ------------------------------------------------------------------
// "How these lessons work" becomes the body of the exam's _index.html, minus its
// first part: the exam facts and objectives are front matter, drawn by the template.
if (!only.length || only.includes('front')) {
  const s = (html.match(/<article class="lesson" id="start"[\s\S]*?<\/article>/) || [])[0];
  let body = s && (s.match(/<div class="prose">([\s\S]*)<\/div>\s*<nav class="navbar">/) || [])[1];
  if (!body) report.push('front: no start article');
  else {
    const notes = [];
    body = body.replace(/<div class="sample">[\s\S]*?<\/div>/, '')
               .replace(/<h2 id="start-exam">[\s\S]*?(?=<h2 )/, '');
    body = clean(body, notes).body
      // the parts were numbered after "The exam"; renumber from 1
      .replace(/<span class="c-n">(\d+)<\/span>/g, (m, n) => `<span class="c-n">${n - 1}</span>`);
    const q = s => '"' + String(s).replace(/"/g, '\\"') + '"';
    const fm = ['---',
      // Its own search index: inside a book, search covers this exam only.
      'outputs: ["HTML","JSON"]',
      `title: ${q(exam.title)}`, `seotitle: ${q(exam.seotitle)}`, `slug: "${exam.slug}"`,
      `description: ${q(exam.desc)}`, `published: ${lastmod}`, `lastmod: ${lastmod}`, 'type: certexam', `weight: ${N.exams.indexOf(exam) + 1}`,
      `exam: "${code}"`, 'vendor: "Adobe"', `official: ${q(exam.official)}`,
      'facts:', ...Object.entries(exam.examfacts || {}).map(([k, v]) => `  ${k}: ${q(v)}`),
      'sections:', ...M.sections.map(x => `  - num: ${x.n}\n    name: ${q(x.name)}\n    weight: ${x.weight}`),
      'objectives:', ...M.objectives.map(x => `  - num: ${x.n}\n    t: ${q(x.t)}`),
      // The whole book, written or not, so the rail and the map can show every
      // lesson from the first one built. sec is the exam section: the lesson
      // number's first digit.
      'book:', ...exam.lessons.map(L => `  - num: "${L[0]}"\n    title: ${q(L[1])}\n    sec: ${L[0].split('.')[0]}`),
      '---', ''].join('\n');
    fs.writeFileSync(path.join(outDir, '_index.html'), fm + body + '\n');
    written++;
    report.push('front: _index.html' + (notes.length ? '\n    ' + notes.join('\n    ') : ''));
  }
}
fs.writeFileSync(imgMapPath, JSON.stringify(imgMap, null, 1) + '\n');
console.log(report.join('\n'));
console.log(`\n${written} pages written to ${outDir}; ${Object.keys(imgMap).length} screenshots in images.json`);

function clean(body, notes) {
  // 1. figures
  body = body.replace(/<figure class="viz" data-viz="([^"]+)"><\/figure>/g, (m, k) => {
    const f = A.VIZ[k];
    if (!f) { notes.push('missing VIZ ' + k); return m; }
    const wide = f();
    const ph = A.VIZP[k];
    return ph ? `<figure class="viz c-haspho"><div class="c-vwide">${wide}</div><div class="c-vpho">${ph()}</div></figure>`
              : `<figure class="viz">${wide}</figure>`;
  });
  // 2. screenshots
  let shots = 0;
  body = body.replace(/<figure class="shotfig" data-scr="([^"]+)"><\/figure>/g, (m, k) => {
    const s = shotHTML(k); if (!s) { notes.push('missing SCR ' + k); return m; } shots++; return s;
  });
  // 3. official pages: lift the links out of "Official pages ..." paragraphs
  const official = [];
  // "Official page" as well: a lesson with one link says it in the singular (E608 3.4).
  body = body.replace(/<p>\s*Official pages?\b[\s\S]*?<\/p>/g, p => {
    for (const m of p.matchAll(/<a href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)) official.push({ t: m[2].replace(/<[^>]+>/g, '').trim(), u: m[1] });
    return '';
  });
  // 4. app furniture. The "Updated 13 Nov" boxes (E610) go whole: each one retells a
  // question from Adobe's practice test and the answer Adobe marked, which plan rule 12
  // keeps off the site. Their concepts are taught in the lesson body; the hand pass checks.
  body = body.replace(/<div class="upd"[^>]*>[\s\S]*?<\/div>/g, () => { notes.push('dropped an Updated box'); return ''; });
  body = body.replace(/<p class="credit-line">[\s\S]*?<\/p>/g, '')
             .replace(/<a class="practbtn"[\s\S]*?<\/a>/g, '')
             .replace(/<label class="doneline">[\s\S]*?<\/label>/g, '');
  // 5. unwrap links
  body = body.replace(/<a\b[^>]*>([\s\S]*?)<\/a>/g, (m, inner) => { notes.push('unlinked: ' + inner.replace(/<[^>]+>/g, '').slice(0, 60)); return inner; });
  // 6. lesson pointers
  body = body.replace(/\s*\((?:see\s+)?Lessons? \d+\.\d+(?:\s*(?:and|,)\s*\d+\.\d+)*\)/g, '');
  for (const m of body.matchAll(/[^.>]{0,60}\bLessons? \d+\.\d+[^.<]{0,40}/g)) notes.push('LESSON REF: ' + m[0].replace(/<[^>]+>/g, '').trim());
  // personal markers for the hand pass
  for (const re of [/your practice test/gi, /Missed twice/gi, /\b1[0-9] Nov\b/g, /\bAmit\b/g, /\bI (?:passed|took|used|wrote|found)\b/g, /What changed/g]) for (const m of body.matchAll(re)) notes.push('PERSONAL: ' + m[0]);
  // 7. class prefix, and stable heading anchors
  body = body.replace(/class="([^"]+)"/g, (m, c) => 'class="' + c.split(/\s+/).map(x => x.startsWith('c-') ? x : 'c-' + x).join(' ') + '"');
  body = body.replace(/<h2 id="[^"]*"><span class="c-n">(\d+)<\/span>([^<]+)<\/h2>/g, (m, n, t) => `<h2 id="${t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}"><span class="c-n">${n}</span>${t}</h2>`);
  body = body.replace(/ id="l\d+-s?\d+(?:-[a-z0-9]+)?"/g, '');
  body = body.replace(/\n{3,}/g, '\n\n').trim();
  return { body, official, shots };
}
