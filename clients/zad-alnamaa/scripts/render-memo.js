// Usage: node render-memo.js <brandDir> <outDir>
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const [brand,out]=process.argv.slice(2);
const b64=f=>'data:image/png;base64,'+fs.readFileSync(path.join(brand,f)).toString('base64');
const recs=[
['تشغيل المسلخ بكامل طاقته','الطاقة المعطّلة تكلفة لا تعود، والذبح للغير يملؤها بدخل إضافي.','باقة أسعار ومواعيد ثابتة للذبح للغير، وقائمة بمربي الدواجن في المنطقة للتواصل معهم.'],
['إبراز الشهادات والتراخيص','المشتري الكبير يسأل عن الترخيص قبل السعر.','جمع التراخيص والشهادات الموثقة في ملف واحد، وإضافتها إلى حقيبة المبيعات والموقع.'],
['فصل فيروز عن فريش','اختلاط العلامتين يجعل فريش تأكل من هامش فيروز الأعلى.','جدول معتمد يحدد لكل علامة سعرها وعبوتها وقناتها وعميلها.'],
['برنامج للوكلاء والموزعين','الموزع القوي ينشر العلامة، والضعيف يفسد سمعتها في منطقته.','عقد نموذجي بمناطق وهوامش وأهداف واضحة، والبدء بعدد قليل من الموزعين الأقوياء.'],
['سلسلة التبريد والجودة','شحنة واحدة معيبة تمحو أشهرًا من التسويق.','سجل حرارة لكل شاحنة وشحنة، ومواعيد تسليم ثابتة يُلتزم بها.'],
['الحضور الرقمي الموحّد','العميل يبحث عن الشركة في جواله قبل أن يتصل.','تصحيح اسم صفحة فيسبوك من «الطازح» إلى «الطازج»، وحسابات موحّدة على سناب شات وتيك توك وإنستغرام، وملف للمسلخ على خرائط قوقل.'],
['الإدارة بالأرقام','ما لا يُقاس لا يُدار.','لوحة أسبوعية تجمع: المبيعات لكل علامة ومنطقة وشريحة، ونسبة تشغيل المسلخ، والعملاء الجدد، والشكاوى.'],
];
const html=`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Alexandria:wght@400;500;700;800&display=swap" rel="stylesheet">
<style>
@page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;font-family:Alexandria,sans-serif;color:#192F4F}
.pg{width:210mm;height:297mm;position:relative;overflow:hidden;padding:0 16mm 12mm;display:flex;flex-direction:column}
.top{margin:0 -16mm;background:#192F4F;padding:5mm 16mm;display:flex;align-items:center;justify-content:space-between;border-bottom:2.2mm solid #D2B070}
.top img{height:13mm}.top .t{color:#D2B070;font-weight:800;font-size:17pt;text-align:left}
.top .t small{display:block;color:#fff;font-weight:500;font-size:8.5pt;letter-spacing:.3px}
.wm{position:absolute;left:-30mm;bottom:-25mm;width:120mm;opacity:.05}
.meta{display:grid;grid-template-columns:1fr 1fr;gap:1.5mm 8mm;margin-top:4.5mm;font-size:9.2pt;border-bottom:.3mm solid #e4dccb;padding-bottom:3mm}
.meta b{color:#8a6d2f;font-weight:700}
.subj{grid-column:span 2;font-size:11pt}.subj b{color:#8a6d2f}
p{margin:0}.intro{font-size:9.8pt;line-height:1.75;margin-top:4mm}
.list{margin-top:4mm;display:grid;gap:3mm}
.r{display:grid;grid-template-columns:9mm 1fr;gap:3mm;align-items:start}
.n{width:9mm;height:9mm;border-radius:50%;background:#192F4F;color:#D2B070;display:grid;place-items:center;font-weight:800;font-size:10pt}
.r h3{margin:0;font-size:11pt;font-weight:800;line-height:1.35}.r .w{font-size:9pt;color:#4b5a73;line-height:1.55}
.r .s{font-size:9pt;line-height:1.55;margin-top:.5mm}.r .s b{color:#8a6d2f}
.box{margin-top:4.5mm;background:#f7f3ea;border-right:1.4mm solid #D2B070;padding:3mm 4mm;font-size:9pt;line-height:1.65}
.box b{color:#192F4F}
.done{margin-top:3.5mm;font-size:9pt;line-height:1.65}
.end{margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end;font-size:9.5pt}
.sig div{margin-top:6mm;border-top:.3mm solid #192F4F;width:55mm;padding-top:1.5mm;font-size:8.5pt;color:#4b5a73}
.foot{margin:3mm -16mm -12mm;background:#192F4F;color:#c9d1de;font-size:8pt;padding:3mm 16mm;display:flex;justify-content:space-between}
.foot span:first-child{color:#D2B070;font-weight:700}
</style></head><body><div class="pg">
<img class="wm" src="${b64('mark-gold.png')}" alt="">
<div class="top"><img src="${b64('logo-h-white.png')}" alt="شركة زاد النماء الطازج"><div class="t">مذكرة داخلية<small>INTERNAL MEMO</small></div></div>
<div class="meta">
<div><b>إلى:</b> سعادة المدير العام لشركة زاد النماء الطازج</div>
<div><b>التاريخ:</b> 5 ديسمبر 2026</div>
<div><b>من:</b> ......................................</div>
<div><b>السرية:</b> للإدارة</div>
<div class="subj"><b>الموضوع:</b> مقترحات لتعزيز المبيعات والانتشار بعد افتتاح مسلخ بيشة</div>
</div>
<p class="intro">السلام عليكم ورحمة الله وبركاته، وبعد:<br>فإن افتتاح مسلخ بيشة ووجود علامتين قويتين، فيروز وفريش، فرصة لترسيخ مكانة الشركة بين شركات الدواجن السعودية. وأرفع لسعادتكم سبعة مقترحات مرتبة بحسب أولويتها، مع خطوة أولى يمكن البدء بها هذا الأسبوع لكل مقترح:</p>
<div class="list">${recs.map((r,i)=>`<div class="r"><div class="n">${i+1}</div><div><h3>${r[0]}</h3><div class="w">${r[1]}</div><div class="s"><b>الخطوة الأولى:</b> ${r[2]}</div></div></div>`).join('')}</div>
<div class="box"><b>بشأن البيع النقدي:</b> نقترح الاستمرار عليه حمايةً للسيولة في مرحلة التأسيس، مع إعداد سياسة مستقبلية مدروسة لأجل محدود لعملاء مختارين، بضمانات وسقف ومدة قصيرة، تُفعَّل بقرار من الإدارة حين يناسب ذلك؛ لأن أغلب الهايبرات والسلاسل الكبرى تشترط الأجل.</div>
<p class="done"><b>ما أُنجز ويمكن الاطلاع عليه:</b> موقع للشركة بالهوية الرسمية، وحقيبة مبيعات (كتيّب تعريفي وقائمة أسعار ورسائل واتساب جاهزة)، ومحتوى تسويقي يومي من صور المسلخ الحقيقية تحت شعار «من المزرعة إلى المائدة».</p>
<div class="end"><p>وتفضلوا بقبول فائق الاحترام والتقدير،<br>والله ولي التوفيق.</p><div class="sig">مقدّمه<div>الاسم والتوقيع</div></div></div>
<div class="foot"><span>من المزرعة إلى المائدة</span><span>شركة زاد النماء الطازج · مسلخ بيشة · 0550046959</span></div>
</div></body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.setContent(html,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
await p.pdf({path:path.join(out,'zad-memo-to-manager.pdf'),format:'A4',printBackground:true});
await p.setViewportSize({width:794,height:1123});await p.screenshot({path:path.join(out,'preview.png'),fullPage:true});
const h=await p.evaluate(()=>{const g=document.querySelector('.pg');return [g.scrollHeight,g.clientHeight]});console.log(h);await b.close()})();
