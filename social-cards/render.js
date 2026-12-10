// Render a social card: node social-cards/render.js <name>
// Reads social-cards/<name>.html, screenshots it at 1200x630 with headless Chrome
// (headless Edge wrote no file on this machine, 10 Dec 2026),
// and writes amitdusane-site-complete/static/<name>.jpg (quality 88, no metadata).
const { execFileSync } = require('child_process');
const path = require('path'), fs = require('fs'), os = require('os');
const name = process.argv[2];
const src = path.resolve(__dirname, name + '.html');
const png = path.join(os.tmpdir(), name + '-card.png');
const out = path.resolve(__dirname, '..', 'amitdusane-site-complete', 'static', name + '.jpg');
const browser = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const prof = path.join(os.tmpdir(), 'social-card-profile');
execFileSync(browser, ['--headless=new', '--user-data-dir=' + prof, '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
  '--window-size=1200,630', '--virtual-time-budget=3000', '--screenshot=' + png, 'file:///' + src.replace(/\\/g, '/')], { stdio: 'ignore' });
execFileSync('magick', [png, '-crop', '1200x630+0+0', '+repage', '-strip', '-quality', '88', out]);
fs.unlinkSync(png);
console.log('wrote', out, fs.statSync(out).size, 'bytes');
