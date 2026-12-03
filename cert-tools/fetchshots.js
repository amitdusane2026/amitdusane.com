// fetchshots.js — downloads every screenshot images.json names and is not yet on the site.
//
// Usage (from cert-tools): node fetchshots.js
// Originals go to ../screenshot-originals/cert/ under their local name with the source
// extension, outside the site folder. The site copy is webp, at most 2000px wide, in
// static/img/cert/. A file already on the site is skipped, so the script is safe to rerun.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const map = require('./images.json');
const root = path.join(__dirname, '..');
const orig = path.join(root, 'screenshot-originals', 'cert');
const site = path.join(root, 'amitdusane-site-complete', 'static', 'img', 'cert');
fs.mkdirSync(orig, { recursive: true });
(async () => {
  let got = 0, skipped = 0;
  for (const [url, v] of Object.entries(map)) {
    const out = path.join(site, v.file);
    if (fs.existsSync(out)) { skipped++; continue; }
    if (!/^https:\/\/raw\.githubusercontent\.com\/AdobeDocs\//.test(url)) { console.error('NOT ADOBEDOCS, skipped: ' + url); continue; }
    const res = await fetch(url);
    if (!res.ok) { console.error(res.status + ' ' + url); continue; }
    const src = path.join(orig, v.file.replace(/\.webp$/, path.extname(new URL(url).pathname).toLowerCase()));
    fs.writeFileSync(src, Buffer.from(await res.arrayBuffer()));
    execFileSync('magick', [src, '-resize', '2000x>', '-quality', '82', out]);
    got++; console.log(v.file);
  }
  console.log(`${got} fetched, ${skipped} already on the site`);
})();
