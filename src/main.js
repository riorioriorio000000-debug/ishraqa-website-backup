import "./style.css";

const phone = "0552610151";
const whatsapp = `https://wa.me/966552610151`;

const services = [
  { id: "cleaning", label: "تنظيف المنازل", title: "تنظيف المنازل في جدة", eyebrow: "نظافة تُرى من أول خطوة", color: "apricot", intro: "تنظيف الشقق والفلل والمجالس في جدة بخطة واضحة تبدأ من احتياج المكان، لا من قائمة جاهزة.", details: ["تنظيف المساحات اليومية والمداخل", "العناية بالمجالس والمفروشات", "تنظيف ما بعد الانتقال أو التجهيز"], note: "مناسب لمن يريد ترتيبًا عمليًا ومساحة أهدأ دون وعود مبالغ فيها." },
  { id: "ac", label: "صيانة المكيفات", title: "صيانة المكيفات في جدة", eyebrow: "هواء أهدأ، قرار أوضح", color: "blue", intro: "فحص وصيانة المكيفات في جدة مع وصف للمشكلة قبل البدء، وملاحظات تساعدك على اختيار الخطوة المناسبة.", details: ["فحص ضعف التبريد والأصوات", "تنظيف الوحدات والمرشحات", "مراجعة التصريف والتشغيل"], note: "نوضح ما نراه وما يحتاج إلى فني مختص قبل اتخاذ أي إجراء." },
  { id: "moving", label: "نقل العفش", title: "نقل العفش والأثاث في جدة", eyebrow: "من باب إلى باب بعناية", color: "sand", intro: "خدمة نقل عفش في جدة تهتم بتفاصيل المداخل والطوابق والقطع الحساسة قبل يوم النقل.", details: ["تقدير عدد القطع ومداخل الوصول", "تغليف القطع القابلة للخدش", "تنظيم التحميل والتسليم"], note: "كلما كانت التفاصيل أوضح، أصبح يوم النقل أكثر هدوءًا." },
  { id: "kitchen", label: "تنظيف المطابخ والأفران", title: "تنظيف المطابخ والأفران في جدة", eyebrow: "للمكان الذي يبدأ منه اليوم", color: "rust", intro: "تنظيف الدهون وبقايا الاستخدام في المطابخ والأفران بجدة مع عناية بالأسطح وحالة الجهاز.", details: ["العناية بسطح الموقد والشفاط", "تنظيف الأفران من الداخل", "إزالة آثار الدهون المتراكمة"], note: "نحدد ما يمكن تنظيفه بأمان ونوضح ما يحتاج إلى معالجة مختلفة." },
  { id: "pest", label: "مكافحة الحشرات", title: "مكافحة الحشرات في جدة", eyebrow: "معالجة تبدأ من الملاحظة", color: "olive", intro: "مكافحة الحشرات المنزلية في جدة بطريقة مسؤولة تبدأ بتحديد مكان الملاحظة وتكرارها وطبيعة المساحة.", details: ["تحديد مناطق ظهور الحشرات", "اختيار أسلوب المعالجة المناسب", "إرشادات احترازية بعد الخدمة"], note: "لا نعد بنتيجة عامة قبل معرفة طبيعة الحالة ومكانها." },
  { id: "tanks", label: "تنظيف خزانات المياه", title: "تنظيف خزانات المياه في جدة", eyebrow: "ماء أنظف يبدأ من الخزان", color: "teal", intro: "تنظيف خزانات المياه في جدة مع الانتباه إلى الوصول وحالة الخزان واحتياج المكان قبل تحديد العمل.", details: ["تجهيز موقع الخزان والوصول إليه", "تنظيف الرواسب الظاهرة", "مراجعة الحالة بعد الانتهاء"], note: "تفاصيل الموقع تساعدنا على ترتيب الخدمة بشكل آمن وواضح." }
];

const articles = [
  ["كيف تبدأ طلب خدمة منزلية في جدة؟", "خطوات قصيرة لتجهيز وصف المكان والموعد قبل التواصل مع الإشراقة.", "/journal/start"],
  ["ماذا نحتاج أن نعرف قبل صيانة المكيف؟", "ملاحظات عملية عن نوع المكيف والعرض الظاهر ومكان الوحدة.", "/journal/ac"],
  ["نقل العفش دون مفاجآت يوم النقل", "تفاصيل المداخل والطوابق والقطع الحساسة التي تجعل الاتفاق أوضح.", "/journal/moving"]
];

function nav(active = "") {
  return `<header class="site-header"><a class="wordmark" href="/" aria-label="الإشراقة الصفحة الرئيسية"><span class="wordmark-mark">إ</span><span>الإشراقة</span></a><nav aria-label="التنقل الرئيسي"><a class="${active === "services" ? "active" : ""}" href="/services">الخدمات</a><a class="${active === "about" ? "active" : ""}" href="/about">عن الإشراقة</a><a class="${active === "journal" ? "active" : ""}" href="/journal">الملاحظات</a><a class="${active === "contact" ? "active" : ""}" href="/contact">تواصل</a></nav><a class="header-call" href="tel:${phone}">اتصل ${phone}</a></header>`;
}

function footer() {
  return `<footer class="site-footer"><div><a class="wordmark" href="/"><span class="wordmark-mark">إ</span><span>الإشراقة</span></a><p>خدمات منزلية واضحة في جدة، تبدأ من فهم المكان وتنتهي بخطوة قابلة للتنفيذ.</p></div><div class="footer-links"><a href="/services">الخدمات</a><a href="/about">عن الإشراقة</a><a href="/privacy">الخصوصية</a><a href="/contact">تواصل معنا</a></div><div class="footer-meta"><span>جدة، المملكة العربية السعودية</span><a href="tel:${phone}">${phone}</a></div></footer>`;
}

function cta(label = "ابدأ من واتساب") { return `<a class="button button-primary" href="${whatsapp}" target="_blank" rel="noreferrer">${label}<span>↗</span></a>`; }
function serviceLine(service) { return `<a class="service-line" href="/services/${service.id}"><span class="line-number">${String(services.indexOf(service) + 1).padStart(2, "0")}</span><span class="line-name">${service.label}</span><span class="line-arrow">↗</span></a>`; }

function home() {
  return `${nav()}<main>
    <section class="hero route-section"><div class="hero-copy"><p class="kicker">الإشراقة / جدة / بداية الخدمة</p><h1>خدمة منزلية<br><em>تبدأ من الفهم.</em></h1><p class="hero-lead">من تنظيف البيت إلى صيانة المكيف، نرتب لك الخطوة الأولى في جدة بوضوح يجعل التواصل أسهل والتنفيذ أهدأ.</p><div class="hero-actions">${cta()}<a class="text-link" href="/services">استكشف مسارات الخدمات <span>←</span></a></div></div><div class="route-map" aria-label="رسم تجريدي لمسارات أحياء جدة"><div class="map-stamp">JED<br><small>21°32′N</small></div><span class="map-dot dot-one"></span><span class="map-dot dot-two"></span><span class="map-dot dot-three"></span><span class="route route-a"></span><span class="route route-b"></span><span class="route route-c"></span><span class="map-note">نقطة<br>البداية</span></div></section>
    <div class="keyword-rail" aria-label="الخدمات التي تقدمها الإشراقة في جدة"><span>شركة تنظيف بجدة</span><span>صيانة مكيفات جدة</span><span>نقل عفش جدة</span><span>تنظيف مطابخ وأفران</span><span>مكافحة حشرات جدة</span><span>تنظيف خزانات مياه</span></div>
    <section class="intro-band"><p class="section-index">01 / لماذا الإشراقة</p><div><h2>لا نبدأ من زر «اطلب الآن».<br>نبدأ من سؤالك.</h2><p>كل بيت في جدة له إيقاع مختلف. لذلك نركز على نوع المكان، الملاحظة التي تراها، والموعد الذي يناسبك قبل أن نقترح المسار الأقرب لخدمتك.</p></div><div class="metric"><strong>6</strong><span>مسارات<br>منزلية</span></div></section>
    <section class="service-route route-section"><div class="section-heading"><p class="section-index">02 / مسارات الخدمة</p><h2>اختر ما يحتاجه<br><em>بيتك اليوم.</em></h2><a class="text-link" href="/services">كل الخدمات <span>←</span></a></div><div class="service-lines">${services.map(serviceLine).join("")}</div></section>
    <section class="quote-strip"><span class="quote-mark">“</span><p>التفاصيل الصغيرة ليست عبئًا في البداية؛ هي ما يجعل بقية الخدمة تمشي في الاتجاه الصحيح.</p><span class="quote-sign">الإشراقة / جدة</span></section>
    <section class="journal-preview route-section"><div class="section-heading"><p class="section-index">03 / من دفتر الإشراقة</p><h2>ملاحظات تساعدك<br>قبل التواصل.</h2><a class="text-link" href="/journal">افتح الدفتر <span>←</span></a></div><div class="article-list">${articles.map(a => `<a class="article-row" href="${a[2]}"><span class="article-pin">—</span><div><h3>${a[0]}</h3><p>${a[1]}</p></div><span class="line-arrow">↗</span></a>`).join("")}</div></section>
    <section class="final-call"><p class="kicker">04 / خطوتك التالية</p><h2>قل لنا ماذا يحدث<br><em>ونبدأ من هناك.</em></h2>${cta("تحدث معنا الآن")}</section>
  </main>${footer()}`;
}

function servicesPage() { return `${nav("services")}<main><section class="page-intro route-section"><p class="kicker">02 / كل المسارات</p><h1>خدمات الإشراقة<br><em>في جدة.</em></h1><p>اختر الخدمة التي تصف احتياجك الأقرب، ثم اقرأ كيف نبدأ وماذا نحتاج أن نعرفه قبل التواصل.</p></section><section class="service-directory route-section"><div class="directory-note">مسارات واضحة<br><span>لا قوائم طويلة بلا معنى</span></div><div class="service-lines">${services.map(serviceLine).join("")}</div></section></main>${footer()}`; }

function servicePage(service) { return `${nav("services")}<main><section class="service-hero route-section"><div><p class="kicker">الإشراقة / ${service.label} / جدة</p><h1>${service.title}</h1><p class="hero-lead">${service.intro}</p>${cta("ابدأ طلب الخدمة")}</div><div class="service-symbol symbol-${service.color}" role="img" aria-label="رسم تجريدي لمسار ${service.label} في جدة"><span>${String(services.indexOf(service) + 1).padStart(2, "0")}</span><i></i><i></i><i></i></div></section><section class="service-body route-section"><div class="section-heading"><p class="section-index">مسار الخدمة</p><h2>${service.eyebrow}</h2></div><div class="service-content"><div><p class="large-paragraph">${service.intro} في الإشراقة نرتب التفاصيل الأساسية معك قبل الوصول، حتى تكون خدمة ${service.label} في جدة مرتبطة بالمكان الفعلي وبما تريده أنت.</p><a class="text-link" href="/contact">ما المعلومات التي نحتاجها؟ <span>←</span></a></div><ol class="steps">${service.details.map((detail, i) => `<li><span>0${i + 1}</span>${detail}</li>`).join("")}</ol></div></section><section class="note-callout route-section"><span class="section-index">ملاحظة من الإشراقة</span><p>${service.note}</p>${cta("اسأل عن هذه الخدمة")}</section><section class="related route-section"><p class="section-index">قد يناسبك أيضًا</p><div class="service-lines">${services.filter(s => s.id !== service.id).slice(0, 3).map(serviceLine).join("")}</div></section></main>${footer()}`; }

function about() { return `${nav("about")}<main><section class="page-intro route-section"><p class="kicker">03 / عن الإشراقة</p><h1>نعرف أن البيت<br><em>ليس عنوانًا فقط.</em></h1><p>الإشراقة شركة خدمات منزلية تعمل في جدة، ونبني تواصلنا على وصف واضح للمشكلة واحترام وقت العميل ومساحته.</p></section><section class="about-grid route-section"><div class="about-number">01</div><div><h2>نحوّل الطلب<br>إلى صورة مفهومة.</h2><p>عندما تقول إن المكيف لا يبرد، أو إن المطبخ يحتاج تنظيفًا، هناك تفاصيل خلف الجملة. نسأل عن المكان والعرض والموعد، لأن الإجابة الدقيقة أفضل من وعد سريع.</p><p>نخدم أحياء جدة بمسارات مختلفة: تنظيف، صيانة مكيفات، نقل عفش، مطابخ وأفران، مكافحة حشرات، وخزانات مياه.</p></div></section><section class="principles route-section"><div><span>02</span><h2>ثلاثة مبادئ<br>تظهر في كل خطوة.</h2></div><div class="principle-list"><p><b>01</b><strong>وضوح قبل التنفيذ</strong><span>نقول ما نحتاج أن نعرفه وما يمكن توقعه.</span></p><p><b>02</b><strong>احترام المكان</strong><span>الخدمة الجيدة تترك المكان أفضل، لا أكثر فوضى.</span></p><p><b>03</b><strong>تواصل قابل للرد</strong><span>الهاتف والواتساب جزء من الخدمة، لا رابط مخفي في النهاية.</span></p></div></section></main>${footer()}`; }

function journal() { return `${nav("journal")}<main><section class="page-intro route-section"><p class="kicker">04 / دفتر الإشراقة</p><h1>ملاحظات قصيرة<br><em>قبل القرار.</em></h1><p>محتوى عملي من واقع الخدمات المنزلية في جدة، يساعدك على وصف احتياجك والتواصل بشكل أفضل.</p></section><section class="journal-page route-section"><div class="article-list">${articles.map((a, i) => `<article class="journal-card"><span class="article-pin">0${i + 1}</span><div><p class="kicker">ملاحظة / جدة</p><h2>${a[0]}</h2><p>${a[1]}</p><a class="text-link" href="${a[2]}">اقرأ الملاحظة <span>←</span></a></div></article>`).join("")}</div></section></main>${footer()}`; }

function contact() { return `${nav("contact")}<main><section class="page-intro route-section"><p class="kicker">05 / تواصل معنا</p><h1>لنرتب<br><em>الخطوة الأولى.</em></h1><p>اكتب لنا نوع المكان والخدمة والحي والموعد المناسب. أو تواصل مباشرة عبر الهاتف والواتساب.</p></section><section class="contact-grid route-section"><div class="contact-details"><p class="section-index">قنوات مباشرة</p><a class="contact-number" href="tel:${phone}">${phone}</a><a class="button button-primary" href="${whatsapp}" target="_blank" rel="noreferrer">واتساب الإشراقة <span>↗</span></a><p class="contact-caption">نخدم جدة وأحياءها. وقت التواصل الأفضل هو الوقت الذي تملك فيه تفاصيل المكان أمامك.</p></div><form class="contact-form" id="contact-form"><label>الاسم<input name="name" required placeholder="كيف نناديك؟" /></label><label>الخدمة<select name="service">${services.map(s => `<option>${s.label}</option>`).join("")}</select></label><label>رسالتك<textarea name="message" required placeholder="اكتب الحي، نوع المكان، وما تلاحظه..."></textarea></label><button class="button button-dark" type="submit">جهّز رسالة واتساب <span>↗</span></button><p class="form-status" id="form-status" role="status"></p></form></section></main>${footer()}`; }

function privacy() { return `${nav()}<main><section class="page-intro route-section"><p class="kicker">06 / الخصوصية</p><h1>خصوصيتك<br><em>جزء من الوضوح.</em></h1><p>نستخدم المعلومات التي ترسلها عبر قنوات التواصل لفهم طلب الخدمة والرد عليك فقط. لا نبيع بياناتك ولا نستخدمها لإنشاء قوائم تسويقية مخفية.</p></section><section class="legal-copy route-section"><h2>ما الذي نحتفظ به؟</h2><p>إذا تواصلت معنا، قد يظهر اسمك ورقمك ورسالتك في قناة التواصل التي اخترتها. لا يحتوي الموقع الحالي على حسابات مستخدمين أو نموذج تخزين داخلي.</p><h2>الروابط الخارجية</h2><p>أزرار الاتصال والواتساب تفتح تطبيقات أو مواقع تابعة لأطراف أخرى. راجع سياسة الخصوصية الخاصة بها عند الحاجة.</p></section></main>${footer()}`; }

function article(path) { const found = articles.find(a => a[2] === path) || articles[0]; return `${nav("journal")}<main><article class="single-article route-section"><p class="kicker">دفتر الإشراقة / جدة</p><h1>${found[0]}</h1><p class="article-lead">${found[1]}</p><h2>ابدأ من التفاصيل التي تراها</h2><p>قبل طلب أي خدمة منزلية في جدة، اجمع وصفًا مختصرًا للمكان، والخدمة المطلوبة، وأي ملاحظة واضحة. هذه التفاصيل تساعد فريق الإشراقة على فهم الطريق الأول للتواصل.</p><h2>ما الذي نحتاج معرفته؟</h2><p>اذكر الحي ونوع المكان والموعد الذي يناسبك. إذا كانت الخدمة صيانة أو مكافحة أو تنظيفًا متخصصًا، أضف العرض الذي تلاحظه ومكان ظهوره. لا تحتاج إلى مصطلحات فنية؛ يكفي وصف ما يحدث كما تراه.</p>${cta("تواصل مع الإشراقة")}</article></main>${footer()}`; }

function render() {
  const path = window.location.pathname.replace(/\/$/, "") || "/";
  let html = home();
  if (path === "/services") html = servicesPage();
  else if (path.startsWith("/services/")) html = servicePage(services.find(s => s.id === path.split("/")[2]) || services[0]);
  else if (path === "/about") html = about();
  else if (path === "/journal") html = journal();
  else if (path === "/contact") html = contact();
  else if (path === "/privacy") html = privacy();
  else if (path.startsWith("/journal/")) html = article(path);
  document.querySelector("#app").innerHTML = html;
  const currentService = services.find(s => path === `/services/${s.id}`);
  const titles = { "/": "الإشراقة | خدمات منزلية واضحة في جدة", "/services": "خدمات الإشراقة المنزلية في جدة", "/about": "عن الإشراقة | خدمات منزلية في جدة", "/journal": "ملاحظات الإشراقة لخدمات جدة", "/contact": "تواصل مع الإشراقة في جدة", "/privacy": "سياسة الخصوصية | الإشراقة" };
  document.title = currentService?.title || titles[path] || (path.startsWith("/journal/") ? "ملاحظة من دفتر الإشراقة" : "الإشراقة | خدمات منزلية في جدة");
  const description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute("content", currentService?.intro || "الإشراقة لخدمات المنازل في جدة: تنظيف، صيانة مكيفات، نقل عفش، تنظيف مطابخ، مكافحة حشرات وخزانات.");
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.setAttribute("href", `https://al-eshraqa.co${path === "/" ? "/" : path}`);
  document.documentElement.scrollTop = 0;
  document.querySelectorAll(".route-section").forEach((el, i) => { el.style.setProperty("--delay", `${Math.min(i * 35, 220)}ms`); el.classList.add("is-ready"); });
  const form = document.querySelector("#contact-form");
  if (form) form.addEventListener("submit", (event) => { event.preventDefault(); const data = new FormData(form); const message = `مرحبًا الإشراقة، أنا ${data.get("name")} وأرغب في خدمة ${data.get("service")}. ${data.get("message")}`; document.querySelector("#form-status").innerHTML = `<a href="${whatsapp}?text=${encodeURIComponent(message)}" target="_blank" rel="noreferrer">اضغط هنا لإرسال التفاصيل عبر واتساب ↗</a>`; });
}
render();
