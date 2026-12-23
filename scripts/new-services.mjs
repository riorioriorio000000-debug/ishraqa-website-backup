// خدمات إضافية: مكافحة الحشرات، العزل، التنظيف العام للمنازل
// كل خدمة تُنشأ بنسخ صفحة خدمة موجودة (الكنب) واستبدال نصوصها، وتُضاف بطاقاتها في الرئيسية وصفحة الخدمات
export const NEW_SERVICES = {
  "pest-control": {
    faq: [["هل أحتاج إلى مغادرة البيت؟", "يعتمد على المادة ومكان الرش، وتختلف مدة الابتعاد بحسبها."], ["متى أنظف بعد الرش؟", "لا تنظف مباشرة، واتبع المدة التي نحددها لك في التعليمات."]],
    model: "tank",
    h1: "مكافحة الحشرات في جدة والطائف",
    lead: "رش ومكافحة الصراصير والنمل والبق والبعوض والذباب في البيوت والمحلات بمواد مناسبة.",
    aria: "مجسم ثلاثي الأبعاد لخدمة مكافحة الحشرات",
    h2: "ما الذي تشمله خدمة مكافحة الحشرات؟",
    secp: "نعاين المكان ونحدد الحشرة ومصدرها قبل الرش، ثم نعالج بالمادة المناسبة.",
    cards: [["صراصير ونمل", "معالجة الشقوق والمواسير والمطابخ."], ["بق الفراش", "فحص الأسرّة والمراتب والجدران."], ["بعوض وذباب", "معالجة مصادر المياه الراكدة والنفايات."], ["معاينة وتحديد المصدر", "نعرف سبب الإصابة قبل أن نرش."], ["مواد مناسبة للمكان", "نختار المادة بحسب الحشرة والبيت."], ["إرشادات بعد الرش", "ما يجب فعله بعد الرش."]],
    sc: "مكافحة الحشرات في جدة والطائف.",
    card: "رش ومكافحة الصراصير والنمل والبق والبعوض بمواد مناسبة.",
    cardTitle: "مكافحة الحشرات",
    img: { local: "/images/شركة-مكافحة-حشرات-بجدة-والطائف.jpg", w: 1200, h: 800, alt: "شركة مكافحة حشرات بجدة والطائف: رسم توضيحي لحشرة داخل علامة منع", title: "شركة مكافحة حشرات بجدة", caption: "مكافحة الصراصير والنمل والبق والبعوض في جدة والطائف" },
    main: "شركة مكافحة حشرات بجدة",
    keywords: ["شركة مكافحة حشرات بجدة", "شركة مكافحة حشرات بالطائف", "رش مبيدات بجدة", "رش حشرات بالطائف", "مكافحة الصراصير بجدة", "مكافحة النمل بالطائف", "مكافحة بق الفراش بجدة", "مكافحة بق الفراش بالطائف", "مكافحة البعوض بجدة", "أفضل شركة مكافحة حشرات بجدة", "سعر مكافحة الحشرات بالطائف"],
    terms: ["مكافحة حشرات", "رش مبيدات", "مكافحة صراصير", "مكافحة نمل"],
    old: ["services/pest-control/jeddah", "services/pest-control/taif", "articles/pest-control-guide"],
  },
  "insulation": {
    faq: [["كم يستغرق التنفيذ؟", "يعتمد على مساحة السطح ونوع المادة وحالة الجو."], ["هل يمكن العزل أثناء المطر؟", "يفضل التنفيذ في أيام جافة حتى تلتصق المادة جيداً."]],
    model: "roll",
    h1: "العزل في جدة والطائف",
    lead: "عزل الأسطح والخزانات والحمامات ضد التسرب والرطوبة والحرارة بمواد مناسبة وتنفيذ منظم.",
    aria: "مجسم ثلاثي الأبعاد لخدمة العزل",
    h2: "ما الذي تشمله خدمة العزل؟",
    secp: "نحدد سبب التسرب أو الحرارة أولاً، ثم نختار المادة وطريقة التنفيذ المناسبة لسطحك.",
    cards: [["عزل مائي للأسطح", "منع تسرب مياه الأمطار والغسيل إلى السقف."], ["عزل حراري", "تخفيف دخول الحرارة إلى الغرف العلوية."], ["عزل الحمامات والمطابخ", "معالجة الرطوبة المتسربة من الأرضيات."], ["عزل الخزانات", "حماية الخزان والجدران المحيطة من التسرب."], ["معاينة وتحديد السبب", "نعرف مصدر المشكلة قبل التنفيذ."], ["العناية بالعزل", "إرشادات للمحافظة على الطبقة العازلة."]],
    sc: "العزل في جدة والطائف.",
    card: "عزل الأسطح والخزانات والحمامات ضد التسرب والرطوبة والحرارة.",
    cardTitle: "العزل",
    img: { local: "/images/شركة-عزل-بجدة-والطائف.jpg", w: 1200, h: 800, alt: "شركة عزل أسطح بجدة والطائف: رسم توضيحي لبيت محمي من الماء والحرارة", title: "شركة عزل أسطح بجدة", caption: "عزل مائي وحراري للأسطح والحمامات والخزانات في جدة والطائف" },
    main: "شركة عزل أسطح بجدة",
    keywords: ["شركة عزل أسطح بجدة", "شركة عزل أسطح بالطائف", "عزل مائي بجدة", "عزل مائي بالطائف", "عزل حراري بجدة", "عزل حراري بالطائف", "عزل خزانات بجدة", "عزل حمامات بالطائف", "شركة عزل مائي وحراري بجدة", "أفضل شركة عزل بالطائف", "سعر عزل الأسطح بجدة"],
    terms: ["عزل أسطح", "عزل مائي", "عزل حراري", "عزل خزانات"],
    old: ["services/insulation/jeddah", "services/insulation/taif"],
  },
  "home-cleaning": {
    faq: [["ما المواد المستخدمة؟", "تختلف الأدوات والمواد بحسب المكان، اسأل عنها عند الحجز."], ["هل يمكن تنظيف غرف محددة فقط؟", "نعم، يمكن طلب غرف محددة."]],
    model: "sofa",
    h1: "التنظيف العام للمنازل في جدة والطائف",
    lead: "تنظيف شامل للشقق والفلل: المطابخ والحمامات والأرضيات والنوافذ والأثاث، بفريق منظم ومواد مناسبة.",
    aria: "مجسم ثلاثي الأبعاد لخدمة التنظيف العام للمنازل",
    h2: "ما الذي تشمله خدمة التنظيف العام للمنازل؟",
    secp: "ننظف كل غرفة بحسب سطحها بمواد مناسبة.",
    cards: [["المطابخ", "إزالة الدهون من الخزائن والأسطح والبلاط."], ["الحمامات", "إزالة الترسبات الكلسية وتعقيم الأسطح."], ["الأرضيات", "غسيل مناسب للرخام والبلاط والباركيه."], ["النوافذ والزجاج", "تنظيف الزجاج والإطارات من الداخل والخارج."], ["الغرف والأثاث", "مسح الأسطح والأبواب والمقابض وشفط الزوايا."], ["قبل السكن وبعد الانتقال", "تنظيف شامل للبيت قبل وضع الأثاث."]],
    sc: "التنظيف العام للمنازل في جدة والطائف.",
    card: "تنظيف شامل للشقق والفلل: المطابخ والحمامات والأرضيات والنوافذ.",
    cardTitle: "التنظيف العام للمنازل",
    img: { local: "/images/شركة-تنظيف-منازل-بجدة-والطائف.jpg", w: 1200, h: 800, alt: "شركة تنظيف منازل بجدة والطائف: رسم توضيحي لبخاخ تنظيف ولمعان", title: "شركة تنظيف منازل بجدة", caption: "تنظيف عام للشقق والفلل في جدة والطائف" },
    main: "شركة تنظيف منازل بجدة",
    keywords: ["شركة تنظيف منازل بجدة", "شركة تنظيف منازل بالطائف", "تنظيف شقق بجدة", "تنظيف فلل بالطائف", "تنظيف عام للمنازل بجدة", "تنظيف عام للمنازل بالطائف", "شركة تنظيف شقق بالطائف", "شركة تنظيف فلل بجدة", "تنظيف مطابخ وحمامات بجدة", "أفضل شركة تنظيف منازل بجدة", "سعر تنظيف المنازل بالطائف"],
    terms: ["تنظيف منازل", "تنظيف شقق", "تنظيف فلل", "تنظيف عام"],
    old: ["services/home-cleaning/jeddah", "services/home-cleaning/taif", "articles/home-cleaning-service-saudi-arabia", "articles/apartment-cleaning-guide", "articles/home-cleaning-guide"],
  },
};

const HOODS = ["الحمراء", "الروضة", "الصفا", "السلامة", "أبحر", "النزهة", "الشهداء", "شبرا", "الحوية", "الفيصلية"];
export const EXTRA_ART = Object.fromEntries(Object.entries(NEW_SERVICES).map(([k, s]) => [k, { main: s.main, keywords: s.keywords, terms: s.terms, hoods: HOODS }]));

const CARD_ATTR = [["l", "0.00"], ["z", "0.12"], ["r", "0.24"]];
function cardsHtml(cards) {
  return cards.map(([t, p], i) => {
    const [a, d] = CARD_ATTR[i % 3];
    return `<div class="card rv" data-a="${a}" data-tilt style="transition-delay:${d}s"><span class="n">${String(i + 1).padStart(2, "0")}</span><h3>${t}</h3><p>${p}</p></div>`;
  }).join("");
}

export function addNewServices(pages) {
  const baseName = "service-sofa-cleaning.html";
  const keys = Object.keys(NEW_SERVICES);
  keys.forEach((key, idx) => {
    const s = NEW_SERVICES[key];
    let h = pages[baseName];
    h = h.replace(/<h1 class="sp">[^<]*<\/h1>/, () => `<h1 class="sp">${s.h1}</h1>`)
      .replace(/<p class="lead">[^<]*<\/p>/, () => `<p class="lead">${s.lead}</p>`)
      .replace(/data-m="sofa"/, () => `data-m="${s.model}"`)
      .replace(/aria-label="مجسم ثلاثي الأبعاد لخدمة[^"]*"/, () => `aria-label="${s.aria}"`)
      .replace(/<section class="light"><h2 class="sp">ما الذي تشمله[\s\S]*?<\/section>/, () => `<section class="light"><h2 class="sp">${s.h2}</h2><p class="sec-p">${s.secp}</p><div class="grid">${cardsHtml(s.cards)}</div></section>`)
      .replace(/<section class="xl">([\s\S]*?)<div class="cp">[\s\S]*?<\/div><div class="bar">/, (m, pre) => `<section class="xl">${pre}<div class="cp">${s.cards.slice(0, 3).map(([t, p]) => `<div class="xc"><h3>${t}</h3><p>${p}</p></div>`).join("")}</div><div class="bar">`)
      .replace(/<p class="sc">[^<]*<\/p>/, () => `<p class="sc">${s.sc}</p>`);
    // بقية نصوص صفحة النموذج: الوصف التعريفي وقسم الطلب وقسم المدن
    h = h.replace(/<meta name="description" content="[^"]*">/, () => `<meta name="description" content="${s.h1}. ${s.lead}">`)
      .split("تنظيف الكنب والمجالس").join(s.cardTitle);
    h = h.replace(/<div class="fq">[\s\S]*?<\/details><\/div>/, () => `<div class="fq">${s.faq.map(([q, a]) => `<details class="rv"><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>`)
      // لا ننسخ أرقام القالب التجريبية (عدد الطلبات والتقييم) إلى الصفحات الجديدة
      .replace(/<div class="xs">[\s\S]*?<\/div><p class="sl">[^<]*<\/p>/, "");
    pages[`service-${key}.html`] = h;
  });
  // بطاقات الرئيسية وصفحة الخدمات
  let ix = pages["index.html"];
  const lastCard = [...ix.matchAll(/<article class="ac rv"[^>]*>[\s\S]*?<\/article>/g)].pop();
  const homeCards = keys.map((key, i) => {
    const s = NEW_SERVICES[key], id = `sd${11 + i}`;
    const card = lastCard[0]
      .replace(/<h3 class="ac-t">[^<]*<\/h3>/, () => `<h3 class="ac-t">${s.cardTitle}</h3>`)
      .replace(/(<div class="ac-desc"[^>]*><p>)[^<]*/, (m, open) => `${open}${s.card}`)
      .replace(/href="service-[a-z-]+\.html"/, () => `href="service-${key}.html"`)
      .replace(/(id|aria-controls)="sd\d+"/g, (m, attr) => `${attr}="${id}"`);
    return `\n${card}`;
  }).join("");
  ix = ix.slice(0, lastCard.index + lastCard[0].length) + homeCards + ix.slice(lastCard.index + lastCard[0].length);
  pages["index.html"] = ix;
  let sv = pages["services.html"];
  const gridEnd = sv.indexOf('</div></section><section class="light"><p class="sc">لا تجد');
  if (gridEnd > 0) {
    const cards = keys.map((key, i) => {
      const s = NEW_SERVICES[key], [a, d] = CARD_ATTR[(10 + i) % 3];
      return `<div class="card rv" data-a="${a}" data-tilt style="transition-delay:${d}s"><span class="n">${11 + i}</span><h3>${s.cardTitle}</h3><p>${s.card}</p><a class="btn" href="service-${key}.html"><span>التفاصيل</span></a></div>`;
    }).join("");
    sv = sv.slice(0, gridEnd) + cards + sv.slice(gridEnd);
    pages["services.html"] = sv;
  }
}
