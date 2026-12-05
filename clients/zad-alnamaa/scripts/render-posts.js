// Renders the day's static posts (1080x1350) for Zad Al-Namaa from HTML templates.
// Usage: node render-posts.js <stillsDir> <outDir>
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const S = process.argv[2], OUT = process.argv[3];
const BRAND = process.argv[4] || path.join(__dirname, '..', 'assets', 'brand');
const logo = f => 'data:image/png;base64,' + fs.readFileSync(path.join(BRAND, f)).toString('base64');
fs.mkdirSync(OUT, { recursive: true });
const img = f => 'data:image/jpeg;base64,' + fs.readFileSync(path.join(S, f)).toString('base64');
const PHONE = '0550046959';

const C = {
  navy: '#192F4F', navy2: '#101f36', gold: '#D2B070', cream: '#f7f3ea', teal: '#254B4E', rust: '#823D2C',
  fz: '#1f4a9a', fz2: '#132f6b', fzTeal: '#3fa79a',
  fr: '#f26a1b', fr2: '#d9530c', frG: '#2c7a33'
};

const base = `
<link href="https://fonts.googleapis.com/css2?family=Alexandria:wght@500;700;800;900&family=IBM+Plex+Sans+Arabic:wght@500;600;700&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;height:1350px;overflow:hidden}
body{font-family:"IBM Plex Sans Arabic",sans-serif;direction:rtl;color:#fff;position:relative}
h1,h2,.d{font-family:Alexandria,sans-serif}
.photo{position:absolute;background-size:cover;background-position:center}
.co{display:flex;align-items:center;gap:14px;font:700 26px Alexandria}
.co i{display:block;width:54px;height:54px;border:4px solid ${C.gold};border-radius:12px;position:relative}
.co i::before{content:"";position:absolute;inset:9px 9px auto 9px;height:6px;background:${C.gold}}
.co i::after{content:"";position:absolute;left:9px;right:20px;bottom:9px;height:20px;border:5px solid ${C.gold};border-top:0}
.chips{display:flex;flex-wrap:wrap;gap:12px}
.chip{border-radius:999px;padding:10px 22px;font:700 26px "IBM Plex Sans Arabic"}
.foot{position:absolute;left:0;right:0;bottom:0;height:96px;display:flex;align-items:center;justify-content:space-between;padding:0 56px;font:700 28px "IBM Plex Sans Arabic"}
.foot b{font:800 34px Alexandria;letter-spacing:1px;direction:ltr}
.pts{display:grid;grid-template-columns:1fr 1fr;gap:18px 26px}
.pt{display:flex;gap:14px;align-items:center;font:700 30px "IBM Plex Sans Arabic";line-height:1.3}
.pt svg{flex:none;width:52px;height:52px}
</style>`;

const check = (c, bg) => `<svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="25" fill="${bg}"/><path d="M15 27l7 7 15-16" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const company = (col = '#fff') => `<img src="${logo(col === '#fff' ? 'logo-h-white.png' : 'logo-h-navy.png')}" style="height:78px;display:block" alt="">`;
const pattern = (op = .07) => `<div style="position:absolute;inset:0;background-image:url(${logo('mark-white.png')});background-size:120px;background-repeat:repeat;opacity:${op};pointer-events:none"></div>`;

// Fairouz-style bag drawn in SVG (royal blue with gold frame), a stand-in until the real pack shot is supplied
const fzBag = (fill = C.fz) => `<svg viewBox="0 0 300 440" width="300" height="440">
<defs><linearGradient id="bg" x1="0" x2="1"><stop offset="0" stop-color="${fill}"/><stop offset=".5" stop-color="#3d6fd0"/><stop offset="1" stop-color="${fill}"/></linearGradient></defs>
<path d="M150 6 l14 34 c70 6 118 40 124 110 v220 c0 40-30 64-138 64 S12 410 12 370 V150 C18 80 66 46 136 40z" fill="url(#bg)"/>
<path d="M150 6 l14 34 h-28z" fill="#cfd6e4"/>
<rect x="44" y="110" width="212" height="250" rx="26" fill="none" stroke="${C.gold}" stroke-width="5"/>
<text x="150" y="168" text-anchor="middle" font-family="Alexandria" font-weight="800" font-size="22" fill="#fff">دجاج</text>
<text x="150" y="222" text-anchor="middle" font-family="Alexandria" font-weight="900" font-size="58" fill="#fff">فيروز</text>
<text x="150" y="252" text-anchor="middle" font-family="Alexandria" font-weight="700" font-size="22" fill="${C.gold}">Fayrouz</text>
<rect x="74" y="270" width="152" height="54" rx="14" fill="#f3d9c9" opacity=".85"/>
<text x="150" y="350" text-anchor="middle" font-family="IBM Plex Sans Arabic" font-weight="700" font-size="20" fill="#fff">دجاج طازج مبرد · 900غ</text>
</svg>`;

const posts = {
'01-maslakh-bisha': `
<div class="photo" style="inset:0 0 520px 0;background-image:url(${img('v6_161.jpg')})"></div>
<div style="position:absolute;inset:0 0 520px 0;background:linear-gradient(180deg,rgba(15,33,69,.55),rgba(15,33,69,0) 40%)"></div>
<div style="position:absolute;top:44px;right:56px">${company()}</div>
<div style="position:absolute;left:0;right:0;bottom:0;height:560px;background:${C.navy};padding:52px 56px 0">${pattern(.05)}
  <div class="chip" style="display:inline-block;background:${C.gold};color:${C.navy2};margin-bottom:18px">افتُتح حديثاً</div>
  <h1 style="font-size:66px;line-height:1.1;font-weight:900">مسلخ زاد النماء في بيشة</h1>
  <p style="font:600 30px 'IBM Plex Sans Arabic';opacity:.9;margin:12px 0 30px">جودة تُرى في الحبة قبل أن تُطبخ</p>
  <div class="pts">
    <div class="pt">${check(C.navy, C.gold)}بياض ناصع للحبة</div>
    <div class="pt">${check(C.navy, C.gold)}خالية من الكدمات والبقع</div>
    <div class="pt">${check(C.navy, C.gold)}طراوة عالية</div>
    <div class="pt">${check(C.navy, C.gold)}أعلى درجات التنظيف والتعقيم</div>
  </div>
</div>
<div class="foot" style="background:${C.navy2}"><span>ذبح للغير · بيع مبرد مباشر · البيع نقداً</span><b>${PHONE}</b></div>`,

'02-fairouz-premium': `
<div style="position:absolute;inset:0;background:radial-gradient(120% 80% at 50% 30%,#2a5bb5,${C.fz2})"></div>
<div style="position:absolute;inset:26px;border:3px solid ${C.gold};border-radius:28px"></div>
<div style="position:absolute;inset:40px;border:1px solid rgba(201,161,74,.6);border-radius:20px"></div>
<div style="position:absolute;top:84px;left:0;right:0;text-align:center">
  <div class="d" style="font-size:34px;color:${C.gold};font-weight:700">دجاج</div>
  <h1 style="font-size:150px;line-height:1.15;font-weight:900">فيروز</h1>
  <div class="d" style="font-size:40px;color:${C.gold};font-weight:700;margin-top:6px">طعم مميز وحجم مميز</div>
</div>
<div style="position:absolute;top:470px;right:110px">${fzBag()}</div>
<div style="position:absolute;top:500px;left:96px;width:440px;display:grid;gap:26px">
  <div class="pt">${check(C.fz2, C.gold)}حبة بيضاء ناصعة</div>
  <div class="pt">${check(C.fz2, C.gold)}بلا كدمات ولا بقع</div>
  <div class="pt">${check(C.fz2, C.gold)}طراوة تُحسّ بها في كل لقمة</div>
  <div class="pt">${check(C.fz2, C.gold)}وزن متناسق 900غ ±50</div>
</div>
<div style="position:absolute;bottom:150px;left:0;right:0;text-align:center"><span class="chip d" style="background:${C.gold};color:${C.fz2};font-size:36px;padding:14px 40px">اطلبه بالاسم</span></div>
<div class="foot" style="bottom:40px;left:40px;right:40px;height:80px;color:${C.gold}"><span>منتج سعودي · إنتاج مسلخ زاد النماء – بيشة</span><b>${PHONE}</b></div>`,

'03-fresh-distribution': `
<div class="photo" style="inset:0 540px 0 0;background-image:url(${img('v4_9.jpg')});background-position:center 40%"></div>
<div style="position:absolute;inset:0 0 0 540px;background:${C.fr}"></div>
<div style="position:absolute;top:0;bottom:0;left:480px;width:60px;background:linear-gradient(270deg,${C.fr},rgba(242,106,27,0))"></div>
<div style="position:absolute;top:56px;right:56px;width:440px">
  <div style="display:inline-block;background:${C.frG};border-radius:22px;padding:14px 34px;text-align:center;box-shadow:0 6px 0 rgba(0,0,0,.12)">
    <div class="d" style="font-size:24px">دجاج</div><div class="d" style="font-size:58px;font-weight:900;line-height:1.1">فريش</div><div class="d" style="font-size:26px;font-weight:800;letter-spacing:3px">FRESH</div>
  </div>
  <h1 style="font-size:62px;line-height:1.1;margin-top:40px;font-weight:900">طازج كل يوم</h1>
  <p style="font:700 34px 'IBM Plex Sans Arabic';margin-top:14px;line-height:1.4">يصل لمناطق المملكة عبر شبكة وكلاء وموزعين</p>
  <div style="display:grid;gap:18px;margin-top:40px">
    <div class="pt">${check(C.fr, '#fff')}مبرد دائماً</div>
    <div class="pt">${check(C.fr, '#fff')}عبوة 800غ ±50</div>
    <div class="pt">${check(C.fr, '#fff')}صناعة سعودية</div>
  </div>
</div>
<div style="position:absolute;right:56px;bottom:136px;width:430px;background:#fff;color:${C.fr2};border-radius:22px;padding:22px 28px">
  <div class="d" style="font-size:38px;font-weight:900;line-height:1.2">كن موزعاً لفريش في منطقتك</div>
  <div style="font:700 26px 'IBM Plex Sans Arabic';color:${C.frG};margin-top:8px">جملة · البيع نقداً</div>
</div>
<div class="foot" style="background:${C.frG}"><span>شركة زاد النماء الطازج</span><b>${PHONE}</b></div>`,

'04-restaurants': `
<div style="position:absolute;inset:0;background:${C.cream}"></div>
<div style="position:absolute;top:50px;right:56px;left:56px;color:${C.navy}">
  ${company(C.navy)}
  <h1 style="font-size:64px;line-height:1.12;margin-top:30px;font-weight:900">لكل مطبخ حبته المناسبة</h1>
  <p style="font:600 30px 'IBM Plex Sans Arabic';margin-top:8px;color:#4a5878">دجاج مبرد ومقطعات وفيليه من مسلخ زاد النماء في بيشة</p>
</div>
<div style="position:absolute;top:340px;right:56px;left:56px;display:grid;grid-template-columns:repeat(3,1fr);gap:22px">
 ${[['مطاعم المندي','حبة طرية متناسقة الحجم، تتحمل الطبخ الطويل وتبقى عصيرية', '#b5651d'],
    ['محلات البروستد','قطع متقاربة الحجم تنضج معاً وتأخذ لوناً ذهبياً موحداً', '#d48a10'],
    ['محلات الشواية','حبة بيضاء نظيفة بلا بقع، تبدو جميلة على السيخ أمام الزبون', '#a33a1f']]
   .map(([t, d, c]) => `<div style="background:#fff;border-radius:26px;overflow:hidden;color:${C.navy};box-shadow:0 8px 24px rgba(23,48,94,.10)">
     <div style="height:220px;background:${c};display:grid;place-items:center">
       <svg viewBox="0 0 120 100" width="170"><ellipse cx="60" cy="86" rx="50" ry="8" fill="#000" opacity=".15"/><path d="M14 58c0-24 22-40 48-40s46 16 46 38c0 22-20 34-46 34S14 80 14 58z" fill="#f2c27f"/><path d="M26 52c6-16 22-24 40-24" stroke="#fde3bf" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M96 66c12 2 20 12 20 20-10 2-18-2-24-10z" fill="#e3a560"/></svg>
     </div>
     <div style="padding:22px 22px 26px"><h2 style="font-size:34px">${t}</h2><p style="font:600 25px 'IBM Plex Sans Arabic';line-height:1.45;margin-top:10px;color:#3d4c6b">${d}</p></div></div>`).join('')}
</div>
<div style="position:absolute;bottom:130px;right:56px;left:56px;display:flex;gap:14px;flex-wrap:wrap">
  <span class="chip" style="background:${C.navy};color:#fff">فيليه صدور</span><span class="chip" style="background:${C.navy};color:#fff">مقطعات حسب الطلب</span><span class="chip" style="background:${C.gold};color:${C.navy2}">توريد جملة · البيع نقداً</span>
</div>
<div class="foot" style="background:${C.navy}"><span>علامتا فيروز وفريش</span><b>${PHONE}</b></div>`,

'05-toll-slaughter': `
<div class="photo" style="inset:0 0 600px 0;background-image:url(${img('v6_152.jpg')});background-position:center 80%"></div>
<div style="position:absolute;inset:0;background:linear-gradient(0deg,${C.navy2} 46%,rgba(15,33,69,0) 58%),linear-gradient(180deg,rgba(15,33,69,.55),rgba(15,33,69,0) 18%)"></div>
<div style="position:absolute;top:44px;right:56px">${company()}</div>
<div style="position:absolute;bottom:130px;right:56px;left:56px">
  <div class="chip" style="display:inline-block;background:${C.gold};color:${C.navy2}">خدمة الذبح للغير</div>
  <h1 style="font-size:74px;line-height:1.1;margin-top:20px;font-weight:900">اذبح دواجنك عندنا<br>بمعايير زاد النماء</h1>
  <div class="pts" style="margin-top:34px">
    <div class="pt">${check(C.navy2, C.gold)}خطوط ذبح حديثة</div>
    <div class="pt">${check(C.navy2, C.gold)}تنظيف وتعقيم بأعلى الدرجات</div>
    <div class="pt">${check(C.navy2, C.gold)}جاهزية عالية لاستقبال الطلبات</div>
    <div class="pt">${check(C.navy2, C.gold)}حبة بيضاء بلا كدمات</div>
  </div>
</div>
<div class="foot" style="background:${C.gold};color:${C.navy2}"><span>احجز موعد الذبح – مسلخ بيشة</span><b>${PHONE}</b></div>`,

'06-wholesale-partners': `
<div class="photo" style="inset:0 0 640px 0;background-image:url(${img('v4_14.jpg')});background-position:center 55%"></div>
<div style="position:absolute;top:44px;right:56px;background:rgba(15,33,69,.75);padding:12px 18px;border-radius:14px">${company()}</div>
<div style="position:absolute;left:0;right:0;bottom:0;height:660px;background:${C.navy};padding:48px 56px 0">${pattern(.05)}
  <h1 style="font-size:64px;line-height:1.12;font-weight:900">ابدأ توزيعك مع زاد النماء</h1>
  <p style="font:600 29px 'IBM Plex Sans Arabic';margin:12px 0 28px;opacity:.9">للموزعين الجدد والشركات الصغيرة والمتوسطة والهايبرات والسوبرماركت</p>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px">
    <div style="background:${C.fz};border:3px solid ${C.gold};border-radius:22px;padding:20px 24px"><div class="d" style="font-size:44px;font-weight:900">فيروز</div><div style="font:600 25px 'IBM Plex Sans Arabic';margin-top:6px">الفئة المميزة لعملاء الجودة العالية</div></div>
    <div style="background:${C.fr};border-radius:22px;padding:20px 24px"><div class="d" style="font-size:44px;font-weight:900">فريش</div><div style="font:600 25px 'IBM Plex Sans Arabic';margin-top:6px">الانتشار الأوسع في مناطق المملكة</div></div>
  </div>
  <div class="chips" style="margin-top:26px"><span class="chip" style="background:rgba(255,255,255,.12)">دجاج مبرد</span><span class="chip" style="background:rgba(255,255,255,.12)">مقطعات</span><span class="chip" style="background:rgba(255,255,255,.12)">فيليه</span><span class="chip" style="background:${C.gold};color:${C.navy2}">البيع نقداً</span></div>
</div>
<div class="foot" style="background:${C.navy2}"><span>تواصل مع فريق المبيعات</span><b>${PHONE}</b></div>`,

'07-cuts-fillet': `
<div style="position:absolute;inset:0;background:${C.navy}"></div>${pattern(.06)}
<div style="position:absolute;top:50px;right:56px">${company()}</div>
<div style="position:absolute;top:150px;right:56px;left:56px">
  <h1 style="font-size:84px;line-height:1.05;font-weight:900">مقطعات وفيليه</h1>
  <p class="d" style="font-size:38px;color:${C.gold};font-weight:700;margin-top:10px">تقطيع نظيف من حبة نظيفة</p>
</div>
<div style="position:absolute;top:420px;right:56px;left:56px;display:grid;grid-template-columns:repeat(2,1fr);gap:22px">
 ${[['فيليه صدور','بلا عظم وبلا جلد، جاهز للشاورما والزنجر والمشويات'],['مقطعات للمطاعم','تقطيع حسب طلب مطبخك ومقاساته'],['تعبئة صحية','تُعبأ في يوم الذبح وتُحفظ مبردة'],['من بيشة إلى مطبخك','إنتاج مسلخ زاد النماء الحديث']]
   .map(([t, d]) => `<div style="background:rgba(255,255,255,.07);border:2px solid rgba(201,161,74,.55);border-radius:24px;padding:28px 28px 30px"><h2 style="font-size:38px;color:${C.gold}">${t}</h2><p style="font:600 27px 'IBM Plex Sans Arabic';line-height:1.45;margin-top:10px">${d}</p></div>`).join('')}
</div>
<div style="position:absolute;bottom:130px;right:56px;left:56px;display:flex;gap:14px"><span class="chip" style="background:${C.gold};color:${C.fz2}">بالجملة · البيع نقداً</span><span class="chip" style="border:2px solid #fff">فيروز · فريش</span></div>
<div class="foot" style="background:${C.gold};color:${C.fz2}"><span>اطلب عينة لمطبخك</span><b>${PHONE}</b></div>`
};

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  for (const [name, body] of Object.entries(posts)) {
    await p.setContent(`<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8">${base}</head><body>${body}</body></html>`, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(OUT, name + '.png') });
    console.log('ok', name);
  }
  await b.close();
})();
