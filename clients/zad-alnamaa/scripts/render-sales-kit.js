// Builds the Zad Al-Namaa sales kit: an A4 brochure PDF and a one-page price list PDF, in the approved identity.
// Usage: node render-sales-kit.js <outDir>
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const OUT = process.argv[2];
fs.mkdirSync(OUT, { recursive: true });
const ROOT = path.join(__dirname, '..', 'assets');
const b64 = (dir, f, mime) => `data:${mime};base64,` + fs.readFileSync(path.join(ROOT, dir, f)).toString('base64');
const logo = f => b64('brand', f, 'image/png');
const still = f => b64('stills', f, 'image/jpeg');
const PHONE = '0550046959';
const FB = 'facebook.com — زاد النماء الطازج';
const N = '#192F4F', N2 = '#101f36', G = '#D2B070', CR = '#f7f3ea', TEAL = '#254B4E', RUST = '#823D2C';
const FZ = '#1f4a9a', FZ2 = '#132f6b', FR = '#f26a1b', FRG = '#2c7a33';

const css = `
<link href="https://fonts.googleapis.com/css2?family=Alexandria:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<style>
@page{size:A4;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Alexandria,sans-serif;direction:rtl;color:${N};-webkit-print-color-adjust:exact;print-color-adjust:exact}
.pg{width:210mm;height:297mm;position:relative;overflow:hidden;page-break-after:always;background:#fff}
.pg:last-child{page-break-after:auto}
.pat{position:absolute;inset:0;background-image:url(${logo('mark-white.png')});background-size:70px;opacity:.06}
.patg{position:absolute;inset:0;background-image:url(${logo('mark-gold.png')});background-size:70px;opacity:.07}
.ph{position:absolute;background-size:cover;background-position:center}
.in{position:absolute;inset:16mm 16mm 22mm 16mm}
h1{font-size:34pt;font-weight:900;line-height:1.15}
h2{font-size:24pt;font-weight:800;line-height:1.2}
h3{font-size:14pt;font-weight:700}
p{font-size:11pt;line-height:1.75;font-weight:400}
.kick{display:inline-block;font-size:10pt;font-weight:700;color:${N2};background:${G};padding:3px 12px;border-radius:30px;margin-bottom:8px}
.rule{width:28mm;height:3px;background:${G};margin:10px 0 14px}
.foot{position:absolute;left:16mm;right:16mm;bottom:9mm;display:flex;justify-content:space-between;align-items:center;font-size:8.5pt;color:#7a8597;border-top:1px solid #e3e6ec;padding-top:6px}
.foot img{height:9mm}
.dark .foot{color:#c9cfdb;border-color:rgba(255,255,255,.18)}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:6mm}
.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:5mm}
.card{border:1px solid #e3e6ec;border-radius:4mm;padding:5mm;background:#fff}
.ck{display:flex;gap:3mm;align-items:flex-start;font-size:11pt;font-weight:600;line-height:1.5}
.ck::before{content:"";flex:none;width:5.5mm;height:5.5mm;margin-top:.6mm;border-radius:50%;background:${G} url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M6 12.5l4 4 8-9' fill='none' stroke='%23192F4F' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E") center/4mm no-repeat}
.num{font-size:30pt;font-weight:900;color:${G};line-height:1}
table{width:100%;border-collapse:collapse;font-size:10.5pt}
th{background:${N};color:#fff;font-weight:700;padding:3mm;text-align:right}
td{padding:3.2mm 3mm;border-bottom:1px solid #e3e6ec}
td.b{border:1.5px dashed #c9ced8;border-radius:2mm;text-align:center;color:#a2a9b7;font-size:9pt}
</style>`;

const foot = (n, dark) => `<div class="foot"><img src="${logo(dark ? 'logo-h-white.png' : 'logo-h-navy.png')}"><span>حقيبة المبيعات · ${n}</span><span dir="ltr">${PHONE}</span></div>`;

const fzBag = `<svg viewBox="0 0 300 440" style="height:78mm"><defs><linearGradient id="fb" x1="0" x2="1"><stop offset="0" stop-color="${FZ}"/><stop offset=".5" stop-color="#3d6fd0"/><stop offset="1" stop-color="${FZ}"/></linearGradient></defs>
<path d="M150 6 l14 34 c70 6 118 40 124 110 v220 c0 40-30 64-138 64 S12 410 12 370 V150 C18 80 66 46 136 40z" fill="url(#fb)"/><path d="M150 6 l14 34 h-28z" fill="#cfd6e4"/>
<rect x="44" y="110" width="212" height="250" rx="26" fill="none" stroke="${G}" stroke-width="5"/>
<text x="150" y="168" text-anchor="middle" font-family="Alexandria" font-weight="800" font-size="22" fill="#fff">دجاج</text>
<text x="150" y="222" text-anchor="middle" font-family="Alexandria" font-weight="900" font-size="58" fill="#fff">فيروز</text>
<text x="150" y="252" text-anchor="middle" font-family="Alexandria" font-weight="700" font-size="22" fill="${G}">Fayrouz</text>
<rect x="74" y="270" width="152" height="54" rx="14" fill="#f3d9c9" opacity=".85"/>
<text x="150" y="350" text-anchor="middle" font-family="Alexandria" font-weight="700" font-size="19" fill="#fff">دجاج طازج مبرد · 900غ</text></svg>`;

const pages = [
// 1 cover
`<section class="pg dark" style="background:${N}"><div class="pat"></div>
 <div class="ph" style="left:0;right:0;top:0;height:150mm;background-image:url(${still('v6_161.jpg')})"></div>
 <div style="position:absolute;left:0;right:0;top:0;height:150mm;background:linear-gradient(0deg,${N} 0%,rgba(25,47,79,.15) 45%,rgba(25,47,79,.35))"></div>
 <img src="${logo('logo-v-white.png')}" style="position:absolute;top:118mm;right:16mm;height:52mm">
 <div style="position:absolute;right:16mm;left:16mm;top:182mm;color:#fff">
  <div class="kick">حقيبة المبيعات 2026</div>
  <div style="font-size:15pt;font-weight:700;color:${G};margin:2mm 0 3mm">من المزرعة إلى المائدة</div>
  <h1 style="font-size:40pt">دواجن سعودية<br>بجودة تُرى في الحبة</h1>
  <div class="rule"></div>
  <p style="font-size:13pt;color:#dfe4ee">الدجاج المبرد بعلامتي فيروز وفريش، والمقطعات والفيليه، وخدمة الذبح للغير، من مسلخ زاد النماء في بيشة.</p>
 </div>
 <div style="position:absolute;bottom:12mm;right:16mm;left:16mm;display:flex;justify-content:space-between;color:${G};font-weight:700;font-size:12pt"><span>للجملة · البيع نقداً</span><span dir="ltr">${PHONE}</span></div>
</section>`,

// 2 about
`<section class="pg"><div class="in">
 <div class="kick">من نحن</div><h2>شركة زاد النماء الطازج</h2><div class="rule"></div>
 <p style="font-size:12pt;max-width:150mm">شركة سعودية لإنتاج لحوم الدواجن المبردة والمجمدة. نملك مسلخاً حديثاً في محافظة بيشة، ونوصل منتجاتنا إلى مناطق المملكة عبر شبكة من الوكلاء والموزعين، بعلامتين تجاريتين مسجلتين: <b>فيروز</b> و<b>فريش</b>.</p>
 <h3 style="margin-top:12mm">ما ننتجه</h3>
 <div class="grid3" style="margin-top:5mm">
  ${[['دواجن مبردة', 'المسار الرئيسي الآن'], ['مقطعات وفيليه', 'للمطاعم ومحلات البروستد والشاورما'], ['دواجن مجمدة', 'للتخزين والتوزيع'], ['شاورما', 'ضمن خط منتجاتنا'], ['مصنعات الدواجن', 'ضمن خط منتجاتنا'], ['الذبح للغير', 'خدمة لمربي الدواجن والشركات']]
  .map(([t, d]) => `<div class="card"><h3>${t}</h3><p style="font-size:10pt;color:#5d6a80;margin-top:2mm">${d}</p></div>`).join('')}
 </div>
 <h3 style="margin-top:12mm">من نخدم</h3>
 <div class="grid2" style="margin-top:5mm">
  <div class="ck">مطاعم المندي ومحلات البروستد والشواية والشاورما</div>
  <div class="ck">الهايبرات وبراندات السوبرماركت</div>
  <div class="ck">الموزعون والشركات الصغيرة والمتوسطة والمبتدئة</div>
  <div class="ck">مربو الدواجن عبر خدمة الذبح للغير</div>
 </div>
 <div style="margin-top:12mm;background:${N};color:#fff;border-radius:4mm;padding:7mm;position:relative;overflow:hidden"><div class="pat"></div>
  <h3 style="color:${G}">مرحلتنا الآن</h3><p style="color:#dfe4ee;margin-top:2mm">نركز على مبيعات الجملة للشركات الصغيرة والمتوسطة والموزعين، والبيع نقداً. ومبيعات التجزئة قادمة قريباً.</p></div>
</div>${foot(2)}</section>`,

// 3 slaughterhouse
`<section class="pg"><div class="in">
 <div class="kick">مسلخ بيشة</div><h2>مسلخ حديث افتُتح ليخدم المنطقة</h2><div class="rule"></div>
 <div class="grid2" style="gap:4mm">
  <div class="ph" style="position:relative;height:58mm;border-radius:3mm;background-image:url(${still('v6_152.jpg')})"></div>
  <div class="ph" style="position:relative;height:58mm;border-radius:3mm;background-image:url(${still('v6_169.jpg')})"></div>
  <div class="ph" style="position:relative;height:58mm;border-radius:3mm;background-image:url(${still('v6_177.jpg')})"></div>
  <div class="ph" style="position:relative;height:58mm;border-radius:3mm;background-image:url(${still('v6_1.jpg')})"></div>
 </div>
 <h3 style="margin-top:9mm">ما يميز الحبة التي تخرج من مسلخنا</h3>
 <div class="grid2" style="margin-top:5mm;gap:5mm 8mm">
  <div class="ck">بياض ناصع للحبة</div><div class="ck">سلامة من الكدمات</div>
  <div class="ck">خالية من البقع</div><div class="ck">طراوة عالية</div>
  <div class="ck">أعلى درجات التنظيف والتعقيم</div><div class="ck">ذبح يومي بإشراف مختص</div>
  <div class="ck">تجهيز وتغليف صحي</div><div class="ck">تبريد مثالي واستلام فوري للطلبات</div>
 </div>
</div>${foot(3)}</section>`,

// 4 Fairouz
`<section class="pg dark" style="background:radial-gradient(120% 70% at 50% 25%,#2a5bb5,${FZ2})">
 <div style="position:absolute;inset:8mm;border:2px solid ${G};border-radius:6mm"></div>
 <div class="in" style="color:#fff">
  <div class="kick">العلامة المميزة</div>
  <div style="font-size:16pt;color:${G};font-weight:700;margin-top:4mm">دجاج</div>
  <h1 style="font-size:64pt;line-height:1.1">فيروز</h1>
  <div style="font-size:18pt;color:${G};font-weight:700">طعم مميز وحجم مميز</div>
  <div style="display:flex;gap:10mm;align-items:center;margin-top:12mm">
   <div>${fzBag}</div>
   <div style="display:grid;gap:5mm;color:#fff">
    <div class="ck">العلامة الأعلى سمعة وقيمة في الشركة</div>
    <div class="ck">حبة بيضاء ناصعة بلا كدمات ولا بقع</div>
    <div class="ck">طراوة واضحة في الطبخ</div>
    <div class="ck">وزن متناسق: 900غ ±50</div>
    <div class="ck">منتج سعودي، إنتاج زاد النماء الطازج</div>
   </div>
  </div>
  <h3 style="margin-top:14mm;color:${G}">لمن فيروز؟</h3>
  <p style="color:#e3e9f5;margin-top:2mm">للمطاعم التي تبني سمعتها على جودة الحبة (المندي والشواية)، وللهايبرات وأقسام المنتجات المميزة، وللأسر في المناسبات والولائم.</p>
  <div style="margin-top:8mm"><span class="kick" style="font-size:13pt;padding:5px 18px">اطلبه بالاسم</span></div>
 </div>${foot(4, true)}</section>`,

// 5 Fresh
`<section class="pg">
 <div class="ph" style="left:0;top:0;bottom:0;width:80mm;background-image:url(${still('v4_9.jpg')})"></div>
 <div style="position:absolute;right:0;top:0;bottom:0;width:130mm;background:${FR}"></div>
 <div style="position:absolute;right:14mm;top:16mm;width:104mm;color:#fff">
  <div style="display:inline-block;background:${FRG};border-radius:4mm;padding:3mm 8mm;text-align:center"><div style="font-size:11pt">دجاج</div><div style="font-size:30pt;font-weight:900;line-height:1.15">فريش</div><div style="font-size:12pt;font-weight:800;letter-spacing:2px">FRESH</div></div>
  <div class="kick" style="display:block;width:max-content;margin-top:8mm">العلامة الأوسع انتشاراً</div>
  <h1 style="margin-top:2mm">طازج كل يوم</h1>
  <p style="font-size:12.5pt;margin-top:4mm">لصحة عائلتك وثقتك تستاهل الأفضل. فريش منتشرة في مناطق المملكة عبر وكلائنا وموزعينا.</p>
  <div style="display:grid;gap:4.5mm;margin-top:9mm">
   <div class="ck">طازج من مزارع مختارة بعناية</div>
   <div class="ck">مبرد دائماً لحفظ الجودة والنكهة</div>
   <div class="ck">عبوة 800غ ±50</div>
   <div class="ck">صناعة سعودية</div>
  </div>
  <div style="margin-top:12mm;background:#fff;color:${N};border-radius:4mm;padding:6mm">
   <h3 style="color:${FR}">لمن فريش؟</h3>
   <p style="margin-top:2mm">للموزعين الجدد والسوبرماركت والبقالات ومحلات البروستد، ولكل من يحتاج دجاجاً مبرداً يومياً بتوريد منتظم.</p>
   <h3 style="margin-top:4mm;color:${FRG}">كن موزعاً لفريش في منطقتك</h3>
  </div>
 </div>${foot(5)}</section>`,

// 6 cuts & restaurants
`<section class="pg"><div class="in">
 <div class="kick">المقطعات والفيليه</div><h2>لكل مطبخ حبته المناسبة</h2><div class="rule"></div>
 <table style="margin-top:4mm">
  <thead><tr><th style="width:32%">نوع المحل</th><th>ما يحتاجه</th><th style="width:26%">ما نقترحه</th></tr></thead>
  <tbody>
   <tr><td><b>مطاعم المندي</b></td><td>حبة طرية متناسقة الحجم تتحمل الطبخ الطويل</td><td>حبة كاملة فيروز</td></tr>
   <tr><td><b>محلات البروستد</b></td><td>قطع متقاربة الحجم تنضج معاً بلون ذهبي موحد</td><td>مقطعات حسب المقاس</td></tr>
   <tr><td><b>محلات الشواية</b></td><td>حبة بيضاء نظيفة بلا بقع تبدو جميلة على السيخ</td><td>حبة كاملة فيروز</td></tr>
   <tr><td><b>الشاورما والزنجر</b></td><td>فيليه نظيف جاهز للتتبيل</td><td>فيليه صدور</td></tr>
   <tr><td><b>السوبرماركت</b></td><td>عبوات جاهزة للرف وعلامة يطلبها الزبون</td><td>فيروز وفريش</td></tr>
  </tbody>
 </table>
 <div class="grid2" style="margin-top:10mm">
  <div style="background:${N};color:#fff;border-radius:4mm;padding:7mm;position:relative;overflow:hidden"><div class="pat"></div><h3 style="color:${G}">فيليه صدور</h3><p style="color:#dfe4ee;margin-top:2mm">بلا عظم وبلا جلد، تقطيع نظيف من حبة نظيفة، للشاورما والزنجر والمشويات.</p></div>
  <div style="background:${CR};border-radius:4mm;padding:7mm"><h3>مقطعات حسب الطلب</h3><p style="margin-top:2mm;color:#4a5878">نجهّز التقطيع بحسب مقاسات مطبخك، ونتفق معك على الكمية وجدول التوريد.</p></div>
 </div>
 <div style="margin-top:10mm;border:2px dashed ${G};border-radius:4mm;padding:6mm;text-align:center"><h3>اطلب عينة لمطبخك قبل التعاقد</h3><p style="margin-top:1mm">جرّب الحبة في مطبخك، وقرر بعد أن ترى النتيجة بنفسك.</p></div>
</div>${foot(6)}</section>`,

// 7 toll slaughter
`<section class="pg"><div class="in">
 <div class="kick">الذبح للغير</div><h2>اذبح دواجنك عندنا<br>بمعايير زاد النماء</h2><div class="rule"></div>
 <p style="max-width:150mm">مسلخ بيشة جاهز لاستقبال طلبات الذبح لمربي الدواجن والشركات، بالخطوط نفسها والنظافة نفسها التي ننتج بها علامتينا.</p>
 <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4mm;margin-top:12mm">
  ${[['1', 'احجز موعدك', 'اتصل أو راسلنا على واتساب وحدد الكمية واليوم'], ['2', 'سلّم دواجنك', 'تستلمها خطوط المسلخ في الموعد'], ['3', 'ذبح وتجهيز', 'ذبح يومي بإشراف مختص، وتنظيف وتعقيم بأعلى الدرجات'], ['4', 'استلم إنتاجك', 'مبرداً ومغلفاً تغليفاً صحياً']]
  .map(([n, t, d]) => `<div class="card" style="text-align:center"><div class="num">${n}</div><h3 style="margin-top:3mm">${t}</h3><p style="font-size:9.5pt;color:#5d6a80;margin-top:2mm;line-height:1.6">${d}</p></div>`).join('')}
 </div>
 <div class="ph" style="position:relative;height:72mm;border-radius:4mm;margin-top:10mm;background-image:url(${still('v6_145.jpg')});background-position:center 75%"></div>
 <div style="margin-top:8mm;background:${N};color:#fff;border-radius:4mm;padding:6mm;display:flex;justify-content:space-between;align-items:center;position:relative;overflow:hidden"><div class="pat"></div><h3>احجز موعد الذبح الآن</h3><span style="font-size:18pt;font-weight:900;color:${G}" dir="ltr">${PHONE}</span></div>
</div>${foot(7)}</section>`,

// 8 how we work
`<section class="pg"><div class="in">
 <div class="kick">طريقة التعامل</div><h2>كيف تبدأ معنا</h2><div class="rule"></div>
 <div style="display:grid;gap:6mm;margin-top:6mm">
  ${[['تواصل معنا', `اتصل أو راسلنا على واتساب: ${PHONE}`], ['حدد احتياجك', 'العلامة، والصنف (حبة كاملة، مقطعات، فيليه)، والكمية، والمنطقة'], ['استلم عرض السعر', 'نرسل لك قائمة الأسعار المحدّثة لهذا الأسبوع'], ['ادفع نقداً واستلم', 'البيع نقداً، ونتفق معك على موعد التسليم أو الاستلام']]
  .map(([t, d], i) => `<div style="display:flex;gap:6mm;align-items:center"><div style="flex:none;width:16mm;height:16mm;border-radius:50%;background:${N};color:${G};display:grid;place-items:center;font-size:18pt;font-weight:900">${i + 1}</div><div><h3>${t}</h3><p style="color:#5d6a80">${d}</p></div></div>`).join('')}
 </div>
 <div class="grid2" style="margin-top:14mm">
  <div class="card" style="border-color:${G};border-width:2px"><h3>شروط البيع</h3><div style="display:grid;gap:3mm;margin-top:4mm"><div class="ck">البيع بالجملة في المرحلة الحالية</div><div class="ck">البيع نقداً</div><div class="ck">الأسعار تُحدَّث أسبوعياً</div></div></div>
  <div class="card"><h3>للموزعين الجدد</h3><p style="margin-top:3mm;color:#5d6a80">تبدأ في توزيع الدواجن؟ نساعدك في اختيار العلامة المناسبة لمنطقتك وعملائك، وتبدأ بكمية تناسبك.</p></div>
 </div>
</div>${foot(8)}</section>`,

// 9 back cover
`<section class="pg dark" style="background:${N}"><div class="pat"></div>
 <div style="position:absolute;top:60mm;left:0;right:0;text-align:center;color:#fff">
  <img src="${logo('logo-v-white.png')}" style="height:62mm">
  <h2 style="margin-top:14mm;font-size:30pt;color:${G}">من المزرعة إلى المائدة</h2>
  <p style="color:#fff;margin-top:3mm;font-size:15pt;font-weight:700">شريكك في الدواجن المبردة</p>
  <p style="color:#c9cfdb;margin-top:3mm;font-size:12pt">فيروز · فريش · مقطعات وفيليه · الذبح للغير</p>
  <div style="margin:16mm auto 0;display:inline-block;background:${G};color:${N2};border-radius:4mm;padding:5mm 12mm;font-size:24pt;font-weight:900" dir="ltr">${PHONE}</div>
  <p style="color:#dfe4ee;margin-top:8mm;font-size:12pt">هاتف وواتساب · المسلخ: محافظة بيشة</p>
  <p style="color:#c9cfdb;margin-top:2mm;font-size:11pt">${FB}</p>
 </div>
 <div style="position:absolute;bottom:14mm;left:0;right:0;text-align:center;color:${G};font-size:11pt;font-weight:700">منتج سعودي</div>
</section>`];

const priceList = `<section class="pg"><div class="in">
 <div style="display:flex;justify-content:space-between;align-items:center"><img src="${logo('logo-h-color.png')}" style="height:20mm"><div style="text-align:left"><div class="kick">قائمة أسعار الجملة</div><div style="font-size:10pt;color:#5d6a80">الأسبوع: ............ &nbsp; التاريخ: ..../..../........</div></div></div>
 <div class="rule" style="width:100%;height:2px"></div>
 <table style="margin-top:2mm">
  <thead><tr><th style="width:24%">العلامة</th><th>الصنف</th><th style="width:16%">الوحدة</th><th style="width:20%">السعر (ريال)</th></tr></thead>
  <tbody>
   ${[['فيروز', 'دجاج كامل مبرد 900غ ±50', 'كرتون'], ['فيروز', 'دجاج كامل مبرد 900غ ±50', 'حبة'], ['فريش', 'دجاج كامل مبرد 800غ ±50', 'كرتون'], ['فريش', 'دجاج كامل مبرد 800غ ±50', 'حبة'], ['زاد النماء', 'فيليه صدور', 'كجم'], ['زاد النماء', 'مقطعات حسب الطلب', 'كجم'], ['زاد النماء', 'الذبح للغير', 'حبة'], ['', '', ''], ['', '', '']]
   .map(r => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td><td class="b">${r[0] ? '........' : ''}</td></tr>`).join('')}
  </tbody>
 </table>
 <div class="grid2" style="margin-top:10mm">
  <div style="background:${N};color:#fff;border-radius:4mm;padding:6mm;position:relative;overflow:hidden"><div class="pat"></div><h3 style="color:${G}">شروط البيع</h3><div style="display:grid;gap:2.5mm;margin-top:3mm;font-size:10.5pt"><div>• البيع بالجملة</div><div>• البيع نقداً</div><div>• الأسعار سارية لهذا الأسبوع فقط</div></div></div>
  <div style="background:${CR};border-radius:4mm;padding:6mm"><h3>للطلب والاستفسار</h3><div style="font-size:22pt;font-weight:900;margin-top:3mm" dir="ltr">${PHONE}</div><div style="font-size:10pt;color:#5d6a80;margin-top:1mm">هاتف وواتساب · مسلخ بيشة</div></div>
 </div>
</div>${foot('قائمة الأسعار')}</section>`;

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  const html = body => `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8">${css}</head><body>${body}</body></html>`;
  for (const [name, body] of [['zad-sales-kit.pdf', pages.join('')], ['zad-price-list.pdf', priceList]]) {
    await p.setContent(html(body), { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    await p.pdf({ path: path.join(OUT, name), format: 'A4', printBackground: true, preferCSSPageSize: true });
    console.log('ok', name);
  }
  await b.close();
})();
