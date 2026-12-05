// Shared helpers for daily post files in scripts/days/. Same look as render-posts.js.
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const ROOT = path.join(__dirname, '..', '..');
const BRAND = path.join(ROOT, 'assets', 'brand');
const STILLS = path.join(ROOT, 'assets', 'stills');
const PHONE = '0550046959';
const C = {
  navy: '#192F4F', navy2: '#101f36', gold: '#D2B070', cream: '#f7f3ea', teal: '#254B4E', rust: '#823D2C',
  fz: '#1f4a9a', fz2: '#132f6b', fr: '#f26a1b', fr2: '#d9530c', frG: '#2c7a33'
};
const logo = f => 'data:image/png;base64,' + fs.readFileSync(path.join(BRAND, f)).toString('base64');
const img = f => 'data:image/jpeg;base64,' + fs.readFileSync(path.join(STILLS, f)).toString('base64');
const check = (c, bg) => `<svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="25" fill="${bg}"/><path d="M15 27l7 7 15-16" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const company = (dark = false, h = 78) => `<img src="${logo(dark ? 'logo-h-navy.png' : 'logo-h-white.png')}" style="height:${h}px;display:block" alt="">`;
const pattern = (op = .07, mark = 'mark-white.png') => `<div style="position:absolute;inset:0;background-image:url(${logo(mark)});background-size:120px;background-repeat:repeat;opacity:${op};pointer-events:none"></div>`;

const base = (w, h) => `
<link href="https://fonts.googleapis.com/css2?family=Alexandria:wght@500;700;800;900&family=IBM+Plex+Sans+Arabic:wght@500;600;700&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:${w}px;height:${h}px;overflow:hidden}
body{font-family:"IBM Plex Sans Arabic",sans-serif;direction:rtl;color:#fff;position:relative}
h1,h2,h3,.d{font-family:Alexandria,sans-serif;line-height:1.3}
.photo{position:absolute;background-size:cover;background-position:center}
.chip{display:inline-block;border-radius:999px;padding:10px 24px;font:700 26px "IBM Plex Sans Arabic"}
.foot{position:absolute;left:0;right:0;bottom:0;height:96px;display:flex;align-items:center;justify-content:space-between;padding:0 56px;font:700 28px "IBM Plex Sans Arabic"}
.foot b{font:800 34px Alexandria;letter-spacing:1px;direction:ltr}
.pt{display:flex;gap:16px;align-items:center;font:700 30px "IBM Plex Sans Arabic";line-height:1.35}
.pt svg{flex:none;width:52px;height:52px}
</style>`;

// posts: { name: { size: [w,h], body } }. Fails if any text spills outside the canvas.
async function render(posts, out) {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage();
  for (const [name, { size = [1080, 1350], body }] of Object.entries(posts)) {
    await p.setViewportSize({ width: size[0], height: size[1] });
    await p.setContent(`<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8">${base(...size)}</head><body>${body}</body></html>`, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    const spill = await p.evaluate(([w, h]) => [...document.querySelectorAll('h1,h2,h3,p,.pt,.chip,.foot span')]
      .filter(e => { const r = e.getBoundingClientRect(); return r.right > w + 1 || r.left < -1 || r.bottom > h + 1; }).map(e => e.textContent.trim().slice(0, 30)), size);
    if (spill.length) console.warn('SPILL', name, spill);
    await p.screenshot({ path: path.join(out, name + '.png') });
    console.log('ok', name);
  }
  await b.close();
}
module.exports = { C, PHONE, logo, img, check, company, pattern, render };
