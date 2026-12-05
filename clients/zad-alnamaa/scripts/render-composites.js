// Composites the real Fairouz/Fresh pack cut-outs (assets/packs) onto generated scene backgrounds.
// Usage: node render-composites.js <bgDir> <outDir>   (bgDir holds <scene>.jpg)
const fs = require('fs'), path = require('path');
const { C, PHONE, company, render } = require('./lib/post-kit');
const [BG, OUT] = process.argv.slice(2);
const uri = (f, t = 'jpeg') => `data:image/${t};base64,` + fs.readFileSync(f).toString('base64');
const PACK = { fz: uri(path.join(__dirname, '..', 'assets', 'packs', 'fairouz-pack.png'), 'png'), fr: uri(path.join(__dirname, '..', 'assets', 'packs', 'fresh-bag.png'), 'png') };

// scene: [bg, brand, packSide, packHeight, tag, headline, sub]
const scenes = {
  'scene-fairouz-mandi': ['mandi', 'fz', 'left', 620, 'لمطاعم المندي', 'مندي يليق بضيوفك', 'دجاج فيروز · طعم مميز وحجم مميز'],
  'scene-fairouz-sufra': ['sufra', 'fz', 'center', 600, 'سفرة العائلة', 'حبة فيروز تجمع الأهل', 'طعم مميز وحجم مميز'],
  'scene-fairouz-barr': ['barr', 'fz', 'left', 600, 'رحلات العائلة', 'طلعة البر أحلى مع فيروز', 'طعم مميز وحجم مميز'],
  'scene-fresh-hyper': ['hyper', 'fr', 'center', 640, 'للهايبرات والسوبرماركت', 'فريش… طازج كل يوم', 'عبوة 800غ <bdi dir="ltr">±50</bdi> · اطلب عرض سعر الجملة'],
  'scene-fresh-broast': ['broast', 'fr', 'right', 620, 'لمطاعم البروستد', 'قرمشة من حبة طرية', 'دجاج فريش · طازج كل يوم'],
  'scene-shawarma-spit': ['shawarma1', 'co', 'none', 0, 'لمحلات الشاورما', 'شاورما تبدأ<br>من فيليه زاد النماء', 'فيليه صدور بلا عظم وبلا جلد · بالجملة'],
  'scene-shawarma-wrap': ['shawarma2', 'co', 'none', 0, 'للمطاعم والمطابخ المركزية', 'لفّة تستاهل الطابور', 'فيليه زاد النماء · جاهز للشاورما والزنجر'],
  'scene-fresh-mall': ['mall', 'fr', 'left', 600, 'للمطاعم والمطابخ المركزية', 'فريش في كل طبق', 'توريد بالجملة · البيع نقداً'],
};
const WARM = new Set(['mandi', 'sufra', 'barr']);
const theme = { co: { a: C.navy2, b: C.navy, g: C.gold, ink: C.navy }, fz: { a: C.fz2, b: '#2a5bb5', g: C.gold, ink: C.fz2 }, fr: { a: '#b8410a', b: C.fr, g: '#fff', ink: C.fr2 } };

const posts = {};
for (const [name, [bg, br, side, h, tag, head, sub]] of Object.entries(scenes)) {
  const f = path.join(BG, bg + '.jpg'); if (!fs.existsSync(f)) { console.warn('skip', name); continue; }
  const T = theme[br];
  const x = side === 'left' ? 'left:60px' : side === 'right' ? 'right:60px' : 'left:50%;transform:translateX(-50%)';
  posts[name] = { body: `
<div class="photo" style="inset:0;background-image:url(${uri(f)})"></div>
<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,18,32,.82) 0%,rgba(10,18,32,.35) 26%,rgba(10,18,32,0) 40%,rgba(10,18,32,0) 70%,rgba(10,18,32,.55) 100%)"></div>
<div style="position:absolute;top:44px;right:56px">${company(false, 70)}</div>
<div style="position:absolute;top:150px;right:56px;left:56px">
  <span class="chip" style="background:${br === 'co' ? C.gold : T.b};color:${br === 'co' ? C.navy2 : '#fff'}">${tag}</span>
  <h1 style="font-size:78px;font-weight:900;margin-top:16px;text-shadow:0 3px 18px rgba(0,0,0,.5)">${head}</h1>
  <p style="font:700 32px 'IBM Plex Sans Arabic';margin-top:8px;color:${br === 'fr' ? '#fff' : C.gold};text-shadow:0 2px 10px rgba(0,0,0,.6)">${sub}</p>
</div>
${side === 'none' ? '' : `<div style="position:absolute;bottom:135px;${x};height:${h}px">
  <div style="position:absolute;left:8%;right:8%;bottom:-14px;height:40px;background:radial-gradient(closest-side,rgba(0,0,0,.55),rgba(0,0,0,0));"></div>
  <img src="${PACK[br]}" style="position:relative;height:100%;display:block;filter:drop-shadow(0 18px 24px rgba(0,0,0,.35))${WARM.has(bg) ? ' sepia(.14) saturate(1.05) brightness(.96)' : ''}">
</div>`}
<div class="foot" style="background:linear-gradient(90deg,${T.a},${T.b});height:100px"><span>من المزرعة إلى المائدة · البيع نقداً</span><b>${PHONE}</b></div>` };
}
render(posts, OUT);
