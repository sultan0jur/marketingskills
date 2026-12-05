// Renders caption overlays + end card for a 9:16 reel, then cuts the reel from the company's own footage with ffmpeg.
// Usage: node render-reel.js <uploadsDir> <outDir> [config.json] [brandDir]
// config.json (optional): { "name": "reel-x", "shots": [[video, start, dur, wide, [line1, line2]], ...],
//   "end": { "title": "...", "checks": ["...", ...] } }. Without it the Bisha slaughterhouse reel is built.
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const UP = process.argv[2], OUT = process.argv[3];
const TMP = path.join(OUT, 'reel-tmp');
fs.mkdirSync(TMP, { recursive: true });
const V = n => fs.readdirSync(UP).find(f => f.endsWith(`_${n}.mp4`)) && path.join(UP, fs.readdirSync(UP).find(f => f.endsWith(`_${n}.mp4`)));
const PHONE = '0550046959';
const navy = '#192F4F', navy2 = '#101f36', gold = '#D2B070';
const extra = process.argv.slice(4);
const CFG = extra.find(a => a.endsWith('.json')) ? JSON.parse(fs.readFileSync(extra.find(a => a.endsWith('.json')), 'utf8')) : {};
const BRAND = extra.find(a => !a.endsWith('.json')) || path.join(__dirname, '..', 'assets', 'brand');
const logo = f => 'data:image/png;base64,' + fs.readFileSync(path.join(BRAND, f)).toString('base64');

// [source video number, start second, duration, wide(16:9)?, caption]
const shots = CFG.shots || [
  [6, 0.5, 3.5, true, ['مسلخ شركة زاد النماء الطازج', 'افتُتح في بيشة']],
  [3, 1.0, 3.5, false, ['خطوط ذبح حديثة', 'بإشراف مختص']],
  [6, 168, 3.5, true, ['نظافة وتعقيم', 'بأعلى المعايير']],
  [4, 8.5, 3.5, false, ['تعبئة صحية', 'في يوم الذبح']],
  [6, 150, 3.5, true, ['حبة بيضاء ناصعة', 'بلا كدمات · بلا بقع']],
];
const END = 5.5;

const head = `<link href="https://fonts.googleapis.com/css2?family=Alexandria:wght@700;800;900&family=IBM+Plex+Sans+Arabic:wght@600;700&display=swap" rel="stylesheet">
<style>*{margin:0;padding:0;box-sizing:border-box}html,body{width:1080px;height:1920px;background:transparent;direction:rtl;font-family:"IBM Plex Sans Arabic";color:#fff;overflow:hidden}
.mark{position:absolute;top:90px;right:70px;display:flex;align-items:center;gap:16px;font:800 34px Alexandria;background:rgba(15,33,69,.72);padding:16px 26px;border-radius:18px}
.mark i{width:58px;height:58px;border:5px solid ${gold};border-radius:13px;position:relative;display:block}
.mark i::before{content:"";position:absolute;inset:10px 10px auto 10px;height:7px;background:${gold}}
.mark i::after{content:"";position:absolute;left:10px;right:22px;bottom:10px;height:20px;border:6px solid ${gold};border-top:0}
.cap{position:absolute;right:70px;left:70px;bottom:330px}
.cap h1{display:inline-block;font:900 92px/1.15 Alexandria;background:${navy};padding:18px 36px;border-radius:22px;border-right:14px solid ${gold}}
.cap p{display:inline-block;margin-top:18px;font:700 54px "IBM Plex Sans Arabic";background:${gold};color:${navy2};padding:10px 30px;border-radius:16px}
</style>`;
const mark = `<div class="mark"><img src="${logo('logo-h-white.png')}" style="height:86px;display:block"></div>`;

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (let i = 0; i < shots.length; i++) {
    const [t1, t2] = shots[i][4];
    await p.setContent(`<!DOCTYPE html><html><head><meta charset="utf-8">${head}</head><body>${mark}<div class="cap"><h1>${t1}</h1><br><p>${t2}</p></div></body></html>`, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(TMP, `cap${i}.png`), omitBackground: true });
  }
  const E = Object.assign({ title: 'مسلخ زاد النماء<br><span style="font-size:70px">بيشة</span>', checks: ['ذبح للغير', 'بيع دجاج مبرد مباشرة', 'مقطعات وفيليه', 'البيع نقداً'] }, CFG.end || {});
  await p.setContent(`<!DOCTYPE html><html><head><meta charset="utf-8">${head}<style>body{background:radial-gradient(90% 60% at 50% 35%,#24467f,${navy2})}</style></head><body>
   <div style="position:absolute;inset:46px;border:4px solid ${gold};border-radius:40px"></div>
   <div style="position:absolute;top:140px;left:0;right:0;text-align:center">
     <img src="${logo('logo-v-white.png')}" style="height:330px"><div style="font:900 92px/1.15 Alexandria;margin-top:30px">${E.title}</div>
     <div style="font:800 64px Alexandria;color:${gold};margin-top:8px">من المزرعة إلى المائدة</div>
   </div>
   <div style="position:absolute;top:820px;left:110px;right:110px;display:grid;gap:26px;font:700 56px 'IBM Plex Sans Arabic'">
     ${E.checks.map(c => `<div>✓ ${c}</div>`).join('')}
   </div>
   <div style="position:absolute;top:1250px;left:110px;right:110px;display:grid;grid-template-columns:1fr 1fr;gap:28px;text-align:center">
     <div style="background:#1f4a9a;border:4px solid ${gold};border-radius:28px;padding:30px 10px"><div style="font:700 34px Alexandria;color:${gold}">دجاج</div><div style="font:900 84px/1.1 Alexandria">فيروز</div></div>
     <div style="background:#f26a1b;border-radius:28px;padding:30px 10px"><div style="font:700 34px Alexandria">دجاج</div><div style="font:900 84px/1.1 Alexandria">فريش</div></div>
   </div>
   <div style="position:absolute;bottom:200px;left:0;right:0;text-align:center"><span style="display:inline-block;background:${gold};color:${navy2};font:900 86px Alexandria;padding:18px 54px;border-radius:26px;direction:ltr">${PHONE}</span></div>
  </body></html>`, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: path.join(TMP, 'end.png') });
  await b.close();

  const parts = [];
  shots.forEach(([n, ss, d, wide], i) => {
    const o = path.join(TMP, `s${i}.mp4`);
    const fill = wide
      ? `[0:v]split[a][b];[a]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=30:3,eq=brightness=-0.08[bg];[b]scale=1080:-2[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2-120[v0]`
      : `[0:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920[v0]`;
    const fc = `${fill};[v0][1:v]overlay=0:0,fps=30,format=yuv420p,fade=t=in:st=0:d=0.25,fade=t=out:st=${d - 0.25}:d=0.25[v]`;
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', String(ss), '-t', String(d), '-i', V(n), '-i', path.join(TMP, `cap${i}.png`),
      '-filter_complex', fc, '-map', '[v]', '-an', '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', o]);
    parts.push(o);
  });
  const eo = path.join(TMP, 'end.mp4');
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-loop', '1', '-framerate', '30', '-t', String(END), '-i', path.join(TMP, 'end.png'),
    '-r', '30', '-vf', `scale=1080:1920,format=yuv420p,fade=t=in:st=0:d=0.3`, '-c:v', 'libx264', '-crf', '20', eo]);
  parts.push(eo);
  const list = path.join(TMP, 'list.txt');
  fs.writeFileSync(list, parts.map(f => `file '${f}'`).join('\n'));
  const out = path.join(OUT, (CFG.name || 'reel-maslakh-bisha') + '.mp4');
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', '-movflags', '+faststart', out]);
  console.log('reel', out);
})();
