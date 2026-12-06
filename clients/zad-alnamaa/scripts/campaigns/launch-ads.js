// Vertical (9:16) launch ads for Snapchat/TikTok/Instagram Stories.
// Usage: node launch-ads.js <bgDir> <outDir>   (bgDir = upscaled scene backgrounds)
const fs = require('fs'), path = require('path');
const { C, PHONE, img, company, render } = require('../lib/post-kit');
const [BG, OUT] = process.argv.slice(2);
const uri = (f, t = 'jpeg') => `data:image/${t};base64,` + fs.readFileSync(f).toString('base64');
const pack = f => uri(path.join(__dirname, '..', '..', 'assets', 'packs', f), 'png');
const CITIES = 'الرياض · جدة · مكة · المدينة · الطائف · جيزان · حفر الباطن · بيشة · خميس مشيط · وباقي مناطق المملكة';

// [background uri, pack (or null), pack side, theme color, tag, headline, sub, bottom line]
const ads = {
  'ad-restaurants-fairouz': [uri(path.join(BG, 'mandi.jpg')), 'fairouz-pack.png', 'left', C.fz, 'لمطاعم المندي والمشويات', 'مورّد دجاج<br>يليق بمطعمك', 'دجاج فيروز · طعم مميز وحجم مميز', CITIES],
  'ad-broast-fresh': [uri(path.join(BG, 'broast.jpg')), 'fresh-bag.png', 'right', C.fr, 'لمطاعم البروستد', 'حبة طرية<br>لقرمشة لا تُنسى', 'دجاج فريش · طازج كل يوم', CITIES],
  'ad-supermarket-fresh': [uri(path.join(BG, 'hyper.jpg')), 'fresh-bag.png', 'center', C.fr, 'للسوبرماركت والبقالات', 'فريش على رفوفك<br>كل يوم', 'عبوة 800غ <bdi dir="ltr">±50</bdi> · بالجملة', CITIES],
  'ad-distributors': [img('v4_13_1.jpg'), null, 'none', C.frG, 'للموزعين', 'كن موزعًا<br>لفريش في مدينتك', 'لقطة حقيقية من مسلخنا في بيشة', CITIES],
  'ad-toll-slaughter': [img('v6_161.jpg'), null, 'none', C.navy, 'لمربي الدواجن', 'اذبح دواجنك<br>في مسلخ بيشة', 'خطوط ذبح حديثة · تنظيف وتعقيم بأعلى الدرجات', 'بيشة · خميس مشيط · جيزان · ومناطق الجنوب'],
};

const posts = {};
for (const [name, [bg, pk, side, col, tag, head, sub, bottom]] of Object.entries(ads)) {
  const x = side === 'left' ? 'left:50px' : side === 'right' ? 'right:50px' : 'left:50%;transform:translateX(-50%)';
  posts[name] = { size: [1080, 1920], body: `
<div class="photo" style="inset:0;background-image:url(${bg});filter:blur(34px) brightness(.55);transform:scale(1.15)"></div>
<div class="photo" style="left:0;right:0;top:470px;height:1050px;background-image:url(${bg})"></div>
<div style="position:absolute;left:0;right:0;top:470px;height:180px;background:linear-gradient(180deg,rgba(10,18,32,.85),rgba(10,18,32,0))"></div>
<div style="position:absolute;left:0;right:0;top:1340px;height:180px;background:linear-gradient(0deg,rgba(10,18,32,.9),rgba(10,18,32,0))"></div>
<div style="position:absolute;top:70px;right:60px">${company(false, 84)}</div>
<div style="position:absolute;top:190px;right:60px;left:60px">
  <span class="chip" style="background:${col};color:#fff;font-size:32px">${tag}</span>
  <h1 style="font-size:92px;font-weight:900;margin-top:18px;line-height:1.25;text-shadow:0 3px 18px rgba(0,0,0,.5)">${head}</h1>
</div>
${pk ? `<div style="position:absolute;top:880px;${x};height:620px"><img src="${pack(pk)}" style="height:100%;display:block;filter:drop-shadow(0 18px 24px rgba(0,0,0,.4))"></div>` : ''}
<div style="position:absolute;top:1545px;right:60px;left:60px;text-align:center">
  <p style="font:700 36px 'IBM Plex Sans Arabic';color:${C.gold}">${sub}</p>
  <p style="font:600 27px 'IBM Plex Sans Arabic';line-height:1.6;margin-top:14px;opacity:.95">${bottom}</p>
</div>
<div style="position:absolute;bottom:60px;left:60px;right:60px;display:flex;justify-content:space-between;align-items:center;background:${C.gold};color:${C.navy2};border-radius:26px;padding:20px 34px">
  <span class="d" style="font-size:34px;font-weight:800">اطلب عرض السعر واتساب</span>
  <span class="d" style="font-size:44px;font-weight:900;direction:ltr">${PHONE}</span>
</div>` };
}
render(posts, OUT);
