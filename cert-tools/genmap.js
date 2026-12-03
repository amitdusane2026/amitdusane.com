const fs = require('fs');
const N = require('./names.js'), D = require('./examdata.json');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const root = N.section.root;
let h = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Certifications and Mock Tests — Naming Map</title>
<style>
:root{--bg:#fbfbfa;--card:#fff;--ink:#1c1c1a;--ink2:#55534e;--ink3:#8a8781;--rule:#e5e3de;--accent:#4f46a5;--accent-l:#eeedfa;--warn:#b45309;--warn-l:#fef3e2;--mono:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
@media (prefers-color-scheme:dark){:root{--bg:#16171a;--card:#1d1f23;--ink:#e8e6e3;--ink2:#a8a5a0;--ink3:#78756f;--rule:#2c2f34;--accent:#a29bf0;--accent-l:#25233f;--warn:#f0b357;--warn-l:#2e2413}}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}
.wrap{max-width:1180px;margin:0 auto;padding:40px 24px 80px}
h1{font-size:30px;line-height:1.2;margin:0 0 6px;letter-spacing:-.02em}
.sub{color:var(--ink2);margin:0 0 28px;font-size:15px}
h2{font-size:13px;text-transform:uppercase;letter-spacing:.09em;color:var(--accent);margin:48px 0 14px;font-weight:700}
h3{font-size:19px;margin:34px 0 6px;letter-spacing:-.01em}
.note{color:var(--ink2);font-size:14px;margin:0 0 14px}
.panel{background:var(--card);border:1px solid var(--rule);border-radius:10px;padding:18px 20px;margin:0 0 22px}
.panel p{margin:0 0 10px}.panel p:last-child{margin:0}
.panel ul{margin:0;padding-left:20px}
.tw{overflow-x:auto;margin:0 0 6px}
table{width:100%;border-collapse:collapse;background:var(--card);border:1px solid var(--rule);border-radius:10px;overflow:hidden}
th{background:var(--accent-l);color:var(--ink);text-align:left;font-size:12px;text-transform:uppercase;letter-spacing:.06em;padding:9px 12px;border-bottom:1px solid var(--rule)}
td{padding:10px 12px;border-bottom:1px solid var(--rule);vertical-align:top;font-size:14px}
tr:last-child td{border-bottom:none}
.n{font-variant-numeric:tabular-nums;color:var(--ink3);width:42px;font-weight:600}
.t{font-weight:600;min-width:200px}
.seo{color:var(--ink2);font-size:13px;margin-top:4px}
.d{color:var(--ink2);font-size:13px;min-width:280px}
.len{font-size:11px;color:var(--ink3);font-variant-numeric:tabular-nums}
code,.slug{font-family:var(--mono);font-size:12px;background:var(--accent-l);color:var(--ink);padding:1px 5px;border-radius:4px;word-break:break-all}
.grp td{background:var(--accent-l);font-weight:700;font-size:13px}
.open{border-left:3px solid var(--warn);background:var(--warn-l)}
.stat{display:flex;gap:18px;flex-wrap:wrap;margin:0 0 26px}
.stat div{background:var(--card);border:1px solid var(--rule);border-radius:10px;padding:12px 18px;min-width:120px}
.stat b{display:block;font-size:26px;line-height:1.1;letter-spacing:-.02em}
.stat span{font-size:12.5px;color:var(--ink2)}
.foot{margin-top:50px;padding-top:18px;border-top:1px solid var(--rule);color:var(--ink3);font-size:13px}
</style>
</head>
<body><div class="wrap">
<h1>Certifications and Mock Tests</h1>
<p class="sub">Naming map, drafted 3 December 2026 · Section 6, certification shape · ${root} and ${N.mock.root}</p>
<div class="panel">
<p><b>This document is the naming authority for both sections.</b> Every title, seotitle, slug and description comes from here, not from memory. Renaming a page after publication changes its URL, so names are settled here before any page is built.</p>
<p>The decisions behind both sections are in <code>certifications-plan.md</code>. This map does not repeat them.</p>
</div>
`;
const nL = N.exams.reduce((a, e) => a + e.lessons.length, 0);
const nPages = 1 + 1 + N.exams.length * (1 + 4) + nL;
h += `<div class="stat">
<div><b>${N.exams.length}</b><span>exams</span></div>
<div><b>${nL}</b><span>lessons</span></div>
<div><b>${nPages}</b><span>Certifications pages</span></div>
<div><b>${2 + N.mock.exams.length + 1}</b><span>Mock Tests pages</span></div>
</div>

<h2>Naming rules</h2>
<div class="panel"><ul>
<li><b>Section name in the header:</b> "${N.section.name}" and "${N.mock.name}". Full name: "${N.section.fullname}".</li>
<li><b>Exam folders</b> carry the product and the level, never the exam code: <code>cja-business-practitioner</code>. The code is in every title instead, because that is what people search for, and Adobe can replace a code with a new exam version while the folder stays right.</li>
<li><b>Lesson slugs</b> name the topic and carry no number, so lessons can be reordered without breaking a URL. The lesson number appears on the page, never in the URL.</li>
<li><b>Lesson titles</b> are the app's own titles, unchanged. They already say what the lesson covers.</li>
<li><b>Seotitles</b> are at most 62 characters and end with the exam code, so the same topic in two exams never competes with itself. The site renders a seotitle as the whole browser title, with nothing added.</li>
<li><b>Descriptions</b> are 110 to 160 characters, written as a promise about the content. No "Learn about", no "Master".</li>
<li><b>Spelling</b> is American, as Adobe's product and documentation are: "license", "organization", "behavior".</li>
<li>The same topic in two exams gets the same slug inside each exam's folder. That is deliberate: each exam is read alone, as a book.</li>
</ul></div>

<h2>Section front page</h2>
<div class="tw"><table>
<tr><th>URL</th><th>Title · seotitle</th><th>Description</th></tr>
<tr><td><code>${root}</code></td><td class="t">${esc(N.section.title)}<div class="seo">${esc(N.section.seotitle)} <span class="len">${N.section.seotitle.length}</span></div></td><td class="d">${esc(N.section.desc)} <span class="len">${N.section.desc.length}</span></td></tr>
<tr><td><code>${root}${N.credits.slug}/</code></td><td class="t">${esc(N.credits.title)}<div class="seo">${esc(N.credits.seotitle)} <span class="len">${N.credits.seotitle.length}</span></div></td><td class="d">${esc(N.credits.desc)} <span class="len">${N.credits.desc.length}</span></td></tr>
</table></div>
`;
const supNames = { glossary: 'glossary', numbers: 'numbers-to-know', pairs: 'commonly-confused', eve: 'exam-day' };
for (const e of N.exams) {
  const d = D[e.code], base = `${root}${e.slug}/`;
  h += `\n<h2>${e.code} · ${esc(e.official)}</h2>\n`;
  h += `<p class="note">${e.lessons.length} lessons · ${esc(e.facts)} · sections: ${Object.values(d.SECS).map(s => esc(s[0]) + ' ' + s[1] + '%').join(', ')}</p>\n`;
  h += `<div class="tw"><table>\n<tr><th>URL</th><th>Title · seotitle</th><th>Description</th></tr>\n`;
  const row = (url, t, s, ds) => `<tr><td><code>${url}</code></td><td class="t">${esc(t)}<div class="seo">${esc(s)} <span class="len">${s.length}</span></div></td><td class="d">${esc(ds)} <span class="len">${ds.length}</span></td></tr>\n`;
  h += row(base, e.title, e.seotitle, e.desc);
  for (const [k, v] of Object.entries(e.support)) h += row(base + supNames[k] + '/', v[0], v[1], v[2]);
  h += `</table></div>\n`;
  h += `<h3>Lessons</h3>\n<div class="tw"><table>\n<tr><th>#</th><th>Title · seotitle</th><th>Slug</th><th>Description</th><th>Objective</th></tr>\n`;
  const ids = Object.keys(d.LTITLE);
  let sec = null;
  e.lessons.forEach((L, i) => {
    const s = L[0].split('.')[0];
    if (s !== sec) { sec = s; h += `<tr class="grp"><td colspan="5">Section ${s} · ${esc(d.SECS[s][0])} · ${d.SECS[s][1]}% of the exam</td></tr>\n`; }
    const o = d.LOBJ[ids[i]];
    h += `<tr><td class="n">${L[0]}</td><td class="t">${esc(L[1])}<div class="seo">${esc(L[3])} <span class="len">${L[3].length}</span></div></td><td><code>${L[2]}</code></td><td class="d">${esc(L[4])} <span class="len">${L[4].length}</span></td><td class="len">${o}. ${esc(d.OBJ[o])}</td></tr>\n`;
  });
  h += `</table></div>\n`;
  const uncovered = Object.keys(d.OBJ).filter(o => !Object.values(d.LOBJ).map(String).includes(String(o)));
  h += `<p class="note">Objectives: ${Object.keys(d.OBJ).length}. ${uncovered.length ? 'Not covered by any lesson: ' + uncovered.join(', ') + '.' : 'Every objective has at least one lesson.'}</p>\n`;
}
h += `\n<h2>Mock Tests</h2>\n<div class="tw"><table>\n<tr><th>URL</th><th>Title · seotitle</th><th>Description</th><th>Indexed</th></tr>\n`;
h += `<tr><td><code>${N.mock.root}</code></td><td class="t">${esc(N.mock.title)}<div class="seo">${esc(N.mock.seotitle)} <span class="len">${N.mock.seotitle.length}</span></div></td><td class="d">${esc(N.mock.desc)} <span class="len">${N.mock.desc.length}</span></td><td>Yes</td></tr>\n`;
for (const m of N.mock.exams) h += `<tr><td><code>${N.mock.root}${m[1]}/</code></td><td class="t">${esc(m[2])}<div class="seo">${esc(m[3])} <span class="len">${m[3].length}</span></div></td><td class="d">${esc(m[4])} <span class="len">${m[4].length}</span></td><td>Yes</td></tr>\n`;
for (const m of [N.mock.test, N.mock.result]) h += `<tr><td><code>${N.mock.root}${m[0]}/</code></td><td class="t">${esc(m[1])}<div class="seo">${esc(m[2])}</div></td><td class="d">No description: <code>noindex</code>, out of the sitemap and site search.</td><td>No</td></tr>\n`;
h += `</table></div>\n`;
h += `
<h2>Still to confirm</h2>
<div class="panel open"><ul>
<li><b>Exam settings.</b> The question counts, minutes and pass marks above come from the apps. Each is checked against Adobe's published exam guide before the mock test uses it. AD0-E610's pass mark of 36 is the one most worth checking, since the two other exams differ.</li>
<li><b>Mock test descriptions</b> name 50 questions and 100 minutes for every exam. If the check above changes a number, the description changes with it.</li>
</ul></div>
<p class="foot">Revision history · 3 December 2026: drafted from the three CJA preparation apps and the plan agreed with Amit the same day.</p>
</div></body></html>
`;
fs.writeFileSync(process.argv[2], h);
console.log('written', h.length, 'bytes; pages', nPages);
