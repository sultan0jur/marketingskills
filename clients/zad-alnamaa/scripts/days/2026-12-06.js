// Sunday 2026-12-06 · axis: Fairouz · audiences: restaurants, housewives; reminder: Fresh.
// Usage: node days/2026-12-06.js <outDir>
const { C, PHONE, img, check, company, pattern, render } = require('../lib/post-kit');

const posts = {
'08-fairouz-mandi': { body: `
<div style="position:absolute;inset:0;background:radial-gradient(110% 75% at 30% 35%,#2a5bb5,${C.fz2})"></div>${pattern(.05)}
<div style="position:absolute;inset:26px;border:3px solid ${C.gold};border-radius:28px"></div>
<div style="position:absolute;top:70px;right:72px">${company()}</div>
<div style="position:absolute;top:70px;left:72px;text-align:center;background:${C.gold};color:${C.fz2};border-radius:20px;padding:10px 26px"><div class="d" style="font-size:22px;font-weight:700">دجاج</div><div class="d" style="font-size:46px;font-weight:900;line-height:1.1">فيروز</div></div>
<div style="position:absolute;top:250px;right:72px;left:72px">
  <div class="chip" style="background:rgba(255,255,255,.12);border:2px solid ${C.gold};color:${C.gold}">لمطاعم المندي</div>
  <h1 style="font-size:84px;font-weight:900;margin-top:22px">سرّ المندي<br>يبدأ من الحبة</h1>
  <p style="font:600 32px 'IBM Plex Sans Arabic';line-height:1.55;margin-top:18px;opacity:.92">حبات فيروز متقاربة في الوزن، فتنضج القطع معًا في القدر ويخرج الطبق متساويًا.</p>
</div>
<div style="position:absolute;top:735px;right:72px;left:72px;display:flex;align-items:center;gap:40px">
  <div style="text-align:center;flex:none"><div class="d" style="font-size:150px;font-weight:900;color:${C.gold};line-height:1">900</div><div class="d" style="font-size:34px;font-weight:700">غرام <bdi dir="ltr">±50</bdi></div></div>
  <div style="display:grid;gap:22px">
    <div class="pt">${check(C.fz2, C.gold)}وزن متناسق للحبة</div>
    <div class="pt">${check(C.fz2, C.gold)}بياض ناصع بلا كدمات ولا بقع</div>
    <div class="pt">${check(C.fz2, C.gold)}طراوة عالية</div>
  </div>
</div>
<div style="position:absolute;bottom:160px;right:72px;left:72px;display:flex;gap:14px"><span class="chip" style="background:${C.gold};color:${C.fz2}">اطلب عرض سعر الجملة</span><span class="chip" style="border:2px solid #fff">البيع نقداً</span></div>
<div class="foot" style="bottom:40px;left:40px;right:40px;height:84px;color:${C.gold}"><span>من مسلخ زاد النماء في بيشة</span><b>${PHONE}</b></div>` },

'09-fresh-chicken-guide': { body: `
<div style="position:absolute;inset:0;background:${C.cream}"></div>${pattern(.05, 'mark-gold.png')}
<div style="position:absolute;top:56px;right:64px;left:64px;color:${C.navy};display:flex;justify-content:space-between;align-items:center">${company(true, 70)}<span class="chip" style="background:${C.navy};color:${C.gold}">دليل البيت</span></div>
<div style="position:absolute;top:210px;right:64px;left:64px;color:${C.navy}">
  <h1 style="font-size:76px;font-weight:900">كيف تعرفين<br>الدجاجة الطازجة؟</h1>
  <p style="font:600 30px 'IBM Plex Sans Arabic';color:#5a6880;margin-top:12px">أربع علامات تكشفها عينك قبل أن تشتري</p>
</div>
<div style="position:absolute;top:540px;right:64px;left:64px;display:grid;grid-template-columns:1fr 1fr;gap:28px;color:${C.navy}">
 ${[['اللون','فاتح ومتجانس، بلا بقع داكنة'],['الجلد','خالٍ من الكدمات والتمزق'],['الملمس','متماسك، يرجع إذا ضغطتِ عليه'],['الرائحة','طبيعية خفيفة، بلا رائحة حادة']]
   .map(([t, d], i) => `<div style="background:#fff;border-radius:26px;padding:34px 30px 38px;border-top:8px solid ${C.gold};box-shadow:0 8px 24px rgba(25,47,79,.08)"><div style="display:flex;align-items:center;gap:14px"><span class="d" style="width:56px;height:56px;border-radius:50%;background:${C.navy};color:${C.gold};display:grid;place-items:center;font-size:30px;font-weight:900">${i + 1}</span><h2 style="font-size:44px;font-weight:800">${t}</h2></div><p style="font:600 30px 'IBM Plex Sans Arabic';line-height:1.5;margin-top:16px;color:#3d4c66">${d}</p></div>`).join('')}
</div>
<p style="position:absolute;bottom:130px;right:64px;left:64px;font:700 30px 'IBM Plex Sans Arabic';color:${C.navy};line-height:1.5">وهذا ما نحرص عليه في كل حبة تخرج من مسلخنا في بيشة.</p>
<div class="foot" style="background:${C.navy};color:#fff"><span style="color:${C.gold}">من المزرعة إلى المائدة</span><b>${PHONE}</b></div>` },

'10-fresh-from-plant': { body: `
<div style="position:absolute;inset:0;background:${C.fr}"></div>${pattern(.07)}
<div style="position:absolute;top:50px;right:56px">${company()}</div>
<div style="position:absolute;top:50px;left:56px;background:${C.frG};border-radius:20px;padding:10px 28px;text-align:center"><div class="d" style="font-size:22px">دجاج</div><div class="d" style="font-size:46px;font-weight:900;line-height:1.1">فريش</div><div class="d" style="font-size:20px;font-weight:800;letter-spacing:3px">FRESH</div></div>
<div style="position:absolute;top:220px;left:56px;width:520px;height:700px;background:#fff;padding:14px;border-radius:26px;transform:rotate(-2deg);box-shadow:0 18px 40px rgba(0,0,0,.25)"><div class="photo" style="position:relative;width:100%;height:100%;border-radius:16px;background-image:url(${img('v4_13_1.jpg')})"></div></div>
<div style="position:absolute;top:250px;right:56px;width:400px">
  <div class="chip" style="background:#fff;color:${C.fr2}">لقطة حقيقية من المسلخ</div>
  <h1 style="font-size:64px;font-weight:900;margin-top:24px">هكذا تخرج<br>حبة فريش<br>من مسلخنا<br>في بيشة</h1>
</div>
<div style="position:absolute;bottom:130px;right:56px;left:56px;background:${C.frG};border-radius:24px;padding:24px 30px">
  <p style="font:700 32px 'IBM Plex Sans Arabic';line-height:1.5">للموزعين والسوبرماركت: عبوة 800غ <bdi dir="ltr">±50</bdi>، بالجملة، والبيع نقداً.</p>
</div>
<div class="foot" style="background:${C.fr2}"><span>اطلب عرض السعر</span><b>${PHONE}</b></div>` },

'11-story-poll': { size: [1080, 1920], body: `
<div style="position:absolute;inset:0;background:radial-gradient(90% 60% at 50% 30%,#24467f,${C.navy2})"></div>${pattern(.05)}
<div style="position:absolute;top:120px;left:0;right:0;display:flex;justify-content:center">${company(false, 96)}</div>
<div style="position:absolute;top:330px;left:90px;right:90px;text-align:center">
  <div class="chip" style="background:${C.gold};color:${C.navy2};font-size:32px">سؤال لأصحاب المطاعم</div>
  <h1 style="font-size:96px;font-weight:900;margin-top:36px">إيش أكثر طبق<br>يطلبه زبائنك؟</h1>
</div>
<div style="position:absolute;top:1340px;left:90px;right:90px;text-align:center">
  <p style="font:700 40px 'IBM Plex Sans Arabic';line-height:1.5">لكل مطبخ حبته المناسبة<br><span style="color:${C.gold}">فيروز · فريش</span></p>
</div>
<div style="position:absolute;bottom:150px;left:0;right:0;text-align:center"><span class="d" style="display:inline-block;background:${C.gold};color:${C.navy2};font-size:70px;font-weight:900;padding:14px 48px;border-radius:24px;direction:ltr">${PHONE}</span></div>` }
};
render(posts, process.argv[2]);
