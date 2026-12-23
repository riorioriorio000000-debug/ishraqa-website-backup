import { mkdir, readFile, writeFile, cp } from "node:fs/promises";
import { join, dirname } from "node:path";
import { expandMarquees, expandKeywordLists, buildArticleMarquee, GHOST_CSS, normalizeRealCount } from "./seo-expand.mjs";
import { buildArticles, imgTag } from "./articles.mjs";
import { addTabbar } from "./tabbar.mjs";
import { addServicesScroll } from "./services-scroll.mjs";
import { addNewServices, EXTRA_ART, NEW_SERVICES } from "./new-services.mjs";

const root = new URL("../", import.meta.url).pathname;
const source = await readFile(join(root, "template-source.html"), "utf8");
const jsonText = source.match(/<script id="d" type="application\/json">([\s\S]*?)<\/script>/)?.[1];
if (!jsonText) throw new Error("Template data block was not found");
const data = JSON.parse(jsonText);
const publicDir = join(root, "public");
const dist = join(root, "dist");
const pages = data.pages;
addNewServices(pages);

const replacements = [
  ["الرياض وجدة", "جدة والطائف"],
  ["بالرياض", "بالطائف"],
  ["في الرياض", "في الطائف"],
  ["الرياض", "الطائف"],
  ["966500000000", "966552610151"],
  ["+966500000000", "+966552610151"],
  ["info@example.com", "riorioriorio000000@gmail.com"],
  ["تنظيف وصيانة وتسليك في جدة والطائف. جميع الحقوق محفوظة.", "شركة الاشراقة في جدة والطائف. جميع الحقوق محفوظة."],
  ["تنظيف وصيانة وتسليك في الطائف. جميع الحقوق محفوظة.", "شركة الاشراقة في جدة والطائف. جميع الحقوق محفوظة."],
  ["تنظيف وصيانة وتسليك في جدة. جميع الحقوق محفوظة.", "شركة الاشراقة في جدة والطائف. جميع الحقوق محفوظة."],
  ["تنظيف وصيانة وتسليك", "شركة الاشراقة"],
  ["خدمات صيانة وإصلاح المنازل", "شركة الاشراقة"],
  ["(نص تجريبي)", ""],
  ["(أرقام تجريبية قابلة للتعديل)", "بيانات تعريفية عن نطاق الخدمة"],
  ["نص تجريبي للفقرة الأولى من المقال.", "تعرف على شركة الاشراقة في جدة والطائف وخيارات التواصل وطلب الخدمة."],
  ["نص تجريبي للفقرة الثانية.", "نقدم خدمات منزلية منظمة في جدة مع معلومات واضحة عن نطاق العمل وطرق التواصل."],
  ["عنوان فرعي آخر", "شركة الاشراقة في جدة والطائف"],
  ["عنوان فرعي", "نبذة عن شركة الاشراقة"],
  ["خدمات منزلية متكاملة في جدة والطائف", "شركة الاشراقة في جدة والطائف"],
];

const NO_PROMISES = [
  ["تسعير قبل البدء", "تفاصيل الخدمة"],
  ["نحدده بعد معرفة المطلوب أو بعد المعاينة وقبل البدء.", "يختلف بحسب المطلوب، تواصل معنا للاستفسار."],
  ["<h3>السرعة</h3>", "<h3>المواعيد</h3>"],
  ["نفتحه بسرعة وبدون تكسير قدر الإمكان.", "نعالج الانسداد بأدوات مناسبة لنوع الخط."],
  ["أجهزة سحب تعيد السجاد للاستخدام بسرعة.", "أجهزة سحب تزيل الماء من السجاد."],
  ["وسنرد عليك بسرعة.", "وتواصل معنا."],
];

function customize(page) {
  let html = page
    .replaceAll("@@CSS@@", () => data.css)
    .replaceAll("@@XCSS@@", () => data.xcss)
    .replaceAll("@@JS@@", () => data.js)
    .replaceAll("@@XJS@@", () => data.xjs)
    .replaceAll("@@LOGO@@", () => data.logo);
  for (const [from, to] of replacements) html = html.split(from).join(to);
  // سكربت المعاينة القديم كان يلغي التنقل بين صفحات .html خارج إطار المعاينة فتتعطل الروابط الداخلية
  html = html.replace(/<script>[^<]*parent\.postMessage\(\{go:h\},'\*'\)[^<]*<\/script>/g, "");
  html = html.replaceAll("شركة تنظيف بجدة بجدة", "شركة تنظيف بجدة");
  html = html.replaceAll("شركة صيانة بجدة بجدة", "شركة صيانة بجدة");
  html = html.replaceAll("شركة صيانة مكيفات بجدة بجدة", "شركة صيانة مكيفات بجدة");
  html = html.replaceAll("شركة تنظيف خزانات بجدة بجدة", "شركة تنظيف خزانات بجدة");
  // لا وعود ولا أرقام تجريبية: نحذف عدادات القالب وأسئلة الضمان
  html = html.replace(/<div class="xs">[\s\S]*?<\/div><p class="sl">[^<]*<\/p>/g, "")
    .replace(/<details[^>]*><summary>[^<]*(?:ضمان|تضمن)[^<]*<\/summary>[\s\S]*?<\/details>/g, "")
    .replace(/فرق مدربة وتسعير واضح/g, "تواصل معنا لطلب الخدمة")
    .replace(/فرق مدربة في [^.<"]*? وتسعير واضح قبل البدء/g, "تواصل معنا لطلب الخدمة");
  for (const [from, to] of NO_PROMISES) html = html.split(from).join(to);
  // العنوان والوصف: جدة والطائف
  const [head, ...rest] = html.split("</head>");
  html = head.replace(/في جدة(?! والطائف)/g, "في جدة والطائف") + "</head>" + rest.join("</head>");
  return html;
}

// صور الموقع: تُحدَّد الخدمة من رابط "فتح الخدمة" داخل البطاقة، والمفاتيح معرّفة في articles/images.json
const SERVICE_ARTICLE = {
  "ac-cleaning": "ac-cleaning-jeddah", "ac-repair": "ac-repair-jeddah",
  "gas-oven-cleaning": "gas-oven-cleaning-jeddah", "gas-oven-repair": "gas-oven-repair-taif",
  "carpet-washing": "carpet-washing-taif", "furniture-moving": "furniture-moving-taif",
  "moquette-installation": "moquette-installation-taif", "drain-unclogging": "drain-unclogging-jeddah",
  "sofa-cleaning": "sofa-cleaning-jeddah", "tank-cleaning": "tank-cleaning-taif",
};
const IMAGES = JSON.parse(await readFile(join(root, "articles/images.json"), "utf8"));
const CARD_IMG = {
  "ac-cleaning": "ac_steam", "ac-repair": "ac_gauges", "gas-oven-cleaning": "stove_card", "gas-oven-repair": "oven_repair",
  "carpet-washing": "carpet_local", "furniture-moving": "movers", "moquette-installation": "svc_moquette_installation",
  "drain-unclogging": "svc_drain_unclogging", "sofa-cleaning": "sofa", "tank-cleaning": "tank_blue",
  "pest-control": "svc_pest_control", "insulation": "svc_insulation", "home-cleaning": "svc_home_cleaning",
};
// صورة إضافية داخل صفحة كل خدمة (غير صورة البطاقة)
const PAGE_IMG = {
  "ac-cleaning": "ac_filter", "ac-repair": "ac_repair", "gas-oven-cleaning": "stove_ba", "gas-oven-repair": "oven_repair",
  "carpet-washing": "carpet_local", "furniture-moving": "movers",
};
const ART_INDEX = JSON.parse(await readFile(join(root, "articles/index.json"), "utf8"));
const ART_MARQUEE = JSON.parse(await readFile(join(root, "articles/marquee.json"), "utf8"));
const SVC_ART_CSS = "<style>.art{max-width:860px;margin:0 auto}.art strong.kw{font-size:1.15em;font-weight:800}.art h2{margin:1.6em 0 .5em}.art h3{font:800 1.25rem/1.5 'Tajawal',sans-serif;margin:1.4em 0 .4em}.art p{line-height:1.95}.art .xm{margin:2em 0;overflow:hidden}</style>";
const countWords = (h) => (h.replace(/<[^>]+>/g, " ").match(/[\u0600-\u06FFA-Za-z0-9]+/g) || []).length;
// مقال خاص بصفحة كل خدمة (نص مستقل عن المقال الطويل) بنفس الكلمات البحثية ونظام الشريط

// فيديوهات الأعمال: تُعرض في صفحة الخدمة ومقالها الطويل، مع بيانات VideoObject لتظهر في نتائج الفيديو
const VIDEOS = {
  "ac-steam-cleaning": { name: "تنظيف مكيف سبلت بالبخار", desc: "فني يغسل الوحدة الداخلية لمكيف سبلت بجهاز بخار بعد تغطية الجدار بغطاء واقي.", dur: "PT24S", sec: 24, w: 352, h: 640 },
  "ac-wash-water": { name: "غسيل المكيف وتصريف الماء الوسخ", desc: "غسل مبخر المكيف وزعانفه وتصريف الماء الوسخ عبر غطاء واقي أزرق.", dur: "PT26S", sec: 26, w: 352, h: 640 },
  "carpet-washing-machine": { name: "غسيل السجاد بجهاز دوّار", desc: "غسل سجادة بجهاز دوّار احترافي لإزالة الأوساخ من الألياف.", dur: "PT16S", sec: 16, w: 576, h: 1032 },
  "majlis-cleaning-offer": { name: "تنظيف المجالس والسجاد والكنب", desc: "عرض يوضح الفرق بين مجلس متسخ وآخر نظيف بعد التنظيف، مع رقم التواصل 0552610151.", dur: "PT30S", sec: 30, w: 720, h: 1280 },
};
const VIDEO_SETS = {
  "ac-cleaning": ["ac-steam-cleaning", "ac-wash-water"],
  "carpet-washing": ["carpet-washing-machine"],
  "sofa-cleaning": ["majlis-cleaning-offer"],
};
const VID_CSS = "<style>.vids{display:flex;flex-wrap:wrap;gap:18px;justify-content:center;margin:2em 0}.vid{flex:0 1 300px;max-width:100%;margin:0;background:#0b1d3a;border-radius:20px;overflow:hidden;box-shadow:0 12px 30px rgba(11,29,58,.25)}.vid video{display:block;width:100%;height:auto;aspect-ratio:9/16;background:#000;object-fit:cover}.vid figcaption{padding:10px 14px;color:#eaf2fb;font:700 .9rem/1.5 'Tajawal',sans-serif;text-align:center}</style>";
function videoBlock(key) {
  const ids = VIDEO_SETS[key];
  if (!ids) return "";
  const figs = ids.map((id) => {
    const v = VIDEOS[id];
    return `<figure class="vid"><video controls preload="metadata" playsinline width="${v.w}" height="${v.h}" poster="/videos/${id}.jpg" aria-label="${v.name}"><source src="/videos/${id}.mp4" type="video/mp4"></video><figcaption>${v.name}</figcaption></figure>`;
  }).join("");
  const ld = ids.map((id) => {
    const v = VIDEOS[id];
    return { "@context": "https://schema.org", "@type": "VideoObject", name: v.name, description: v.desc, thumbnailUrl: [`https://al-eshraqa.co/videos/${id}.jpg`], uploadDate: "2026-12-22", duration: v.dur, contentUrl: `https://al-eshraqa.co/videos/${id}.mp4`, inLanguage: "ar", publisher: { "@type": "Organization", name: "شركة الاشراقة", logo: { "@type": "ImageObject", url: "https://al-eshraqa.co/icon-512.png" } } };
  });
  return `<div class="vids">${figs}</div>\n<script type="application/ld+json">${JSON.stringify(ld)}</script>`;
}
function injectVideos(html, key) {
  const block = videoBlock(key);
  if (!block || html.includes('class="vids"')) return html;
  const i = html.indexOf('<article class="art">');
  if (i < 0) return html;
  const re = /<div class="xm[^"]*" aria-hidden="true"><div data-k="3">[\s\S]*?<\/div><\/div>/g;
  re.lastIndex = i;
  const m = re.exec(html);
  const at = m ? m.index + m[0].length : html.indexOf("</p>", i) + 4;
  return html.slice(0, at) + "\n" + block + html.slice(at);
}

async function serviceArticle(key) {
  const a = ART_INDEX.find((x) => x.slug === SERVICE_ARTICLE[key]) || EXTRA_ART[key];
  if (!a) return "";
  let body = await readFile(join(root, "services-content", `${key}.html`), "utf8");
  body += `\n<h2>كيف يبحث الناس عن ${a.main}؟</h2>\n<p>تتعدد صيغ البحث عن هذه الخدمة، ومن أكثرها: ${a.keywords.join("، ")}. ونقدم الخدمة في الطائف وجدة، والطائف مركز خدمتنا الرئيسي.</p>`;
  const words = countWords(body);
  console.log(`  service-${key}: ${words} words`);
  if (words < 600) throw new Error(`service-${key} أقل من 600 كلمة`);
  body = body.replace(/<p>[^<]*/g, ((done) => (p) => {
    if (done || !p.includes(a.main)) return p;
    done = true;
    return p.replace(a.main, `<strong class="kw">${a.main}</strong>`);
  })(false));
  const m = ART_MARQUEE[a.slug] || { ...a, city: "الطائف" };
  const words2 = [...new Set([...a.keywords, ...m.terms.map((t) => `${t} ب${m.city === "الطائف" ? "الطائف" : "جدة"}`), ...m.hoods.map((h, i) => `${m.terms[i % m.terms.length]} حي ${h}`)])];
  body = body.replace(/<\/p>/, (x) => `${x}\n${buildArticleMarquee(words2, "svc-" + key)}\n${videoBlock(key)}`);
  return `<section class="light"><article class="art">\n${body}\n</article></section>`;
}
const NOUP = ' onclick="event.stopImmediatePropagation()" style="cursor:default"';
const slot = (key, cls = "ph wm") => `<div class="${cls}"${NOUP}>${imgTag(IMAGES[key])}</div>`;
const SVC_FIG_CSS = "<style>.svc-fig{padding:6vh 5vw}.svc-fig figure{margin:0 auto;max-width:860px}.svc-fig img{display:block;width:100%;height:auto;border-radius:18px;max-height:520px;object-fit:cover}.svc-fig figcaption{font-size:.85rem;line-height:1.7;opacity:.8;margin-top:8px;text-align:center}</style>";

async function serviceImages(filename, html) {
  html = html.replace(/<article class="ac[ "][\s\S]*?<\/article>/g, (card) => {
    const key = card.match(/href="service-([a-z-]+)\.html"/)?.[1];
    if (!CARD_IMG[key]) return card;
    return card.replace(/<div class="ph"[^>]*><svg[\s\S]*?<\/svg><\/div>/, () => slot(CARD_IMG[key]));
  });
  const key = filename.match(/^service-([a-z-]+)\.html$/)?.[1];
  if (SERVICE_ARTICLE[key] || EXTRA_ART[key]) {
    const art = await serviceArticle(key);
    html = html.replace("</head>", () => `${SVC_ART_CSS}</head>`);
    const more = SERVICE_ARTICLE[key] ? `<p style="text-align:center;margin:2em 1em"><a href="${SERVICE_ARTICLE[key]}.html" style="color:inherit;font-weight:800">اقرأ المقال الكامل عن هذه الخدمة</a></p>` : "";
    html = html.replace("</main>", () => `${art}${more}</main>`);
  }
  if (PAGE_IMG[key]) {
    const im = IMAGES[PAGE_IMG[key]];
    const fig = `<section class="light svc-fig"><figure>${imgTag(im)}<figcaption>${im.caption}</figcaption></figure></section>`;
    html = html.replace('<div class="xm', () => `${fig}<div class="xm`).replace("</head>", () => `${SVC_FIG_CSS}</head>`);
  }
  if (filename === "index.html") {
    // معرض الأعمال (3 إطارات) وقبل/بعد
    const gal = { pl: "ac_filter", mid: "oven_repair", pr: "carpet_local" };
    for (const [id, k] of Object.entries(gal)) {
      html = html.replace(new RegExp(`(id="${id}">(?:<div class="tb">.*?</div>)?)<div class="ph"><svg[\\s\\S]*?</svg></div>`), (_, pre) => pre + slot(k, "ph"));
    }
    html = html.replace('<div class="ph a"></div><div class="ph b"></div>', () => `${slot("stove_before", "ph a")}${slot("stove_after", "ph b")}`);
    // سكربت القالب كان يمسح محتوى خانات قبل/بعد ويعيد الأيقونة عند التحميل: نستثني الخانات التي فيها صورة
    html = html.replace("'.card .ph,.ba .ph'", () => "'.card .ph:not(:has(img)),.ba .ph:not(:has(img))'");
    // الشريط الأفقي المتحرك: الإطارات تُبنى بالسكربت بأيقونة فارغة، فنمرر لها صوراً بالترتيب (أفران، مكيفات، سجاد، عفش، موكيت)
    const TR = ["oven_repair", "ac_filter", "carpet_local", "movers", "svc_moquette_installation"].map((k) => imgTag(IMAGES[k]));
    const trSlot = `<div class="ph wm"${NOUP}>'+TRIMG[i]+'</div>`;
    const phIcon = `<div class="ph">'+ICON+'</div>`;
    if (!html.includes(phIcon)) throw new Error("لم أجد إطارات الشريط المتحرك في السكربت");
    html = html.replace("T.forEach(function(t,i){", () => `var TRIMG=${JSON.stringify(TR)};T.forEach(function(t,i){`);
    html = html.split(phIcon).join(trSlot);
  }
  return html;
}

const BRAND = "شركة الاشراقة";
const SITE = "https://al-eshraqa.co";
const PAGE_TITLES = {
  "index.html": BRAND,
  "services.html": "شركة تنظيف وصيانة بجدة والطائف",
  "about.html": "عن شركة الاشراقة",
  "contact.html": "اتصل بشركة الاشراقة",
  "articles.html": "مقالات تنظيف وصيانة",
  "404.html": "الصفحة غير موجودة",
  "service-ac-cleaning.html": "تنظيف مكيفات جدة والطائف",
  "service-ac-repair.html": "صيانة مكيفات جدة والطائف",
  "service-carpet-washing.html": "غسيل سجاد جدة والطائف",
  "service-drain-unclogging.html": "تسليك مجاري جدة والطائف",
  "service-furniture-moving.html": "نقل عفش جدة والطائف",
  "service-gas-oven-cleaning.html": "تنظيف أفران غاز جدة والطائف",
  "service-gas-oven-repair.html": "صيانة أفران غاز جدة والطائف",
  "service-moquette-installation.html": "تركيب موكيت جدة والطائف",
  "service-sofa-cleaning.html": "تنظيف كنب جدة والطائف",
  "service-tank-cleaning.html": "تنظيف خزانات جدة والطائف",
  "service-pest-control.html": "مكافحة حشرات جدة والطائف",
  "service-insulation.html": "عزل أسطح جدة والطائف",
  "service-home-cleaning.html": "تنظيف منازل جدة والطائف",
};
const HOME_DESC = "شركة الاشراقة لتنظيف وصيانة أفران الغاز والمكيفات وغسيل السجاد ونقل العفش وتركيب الموكيت في جدة والطائف. تواصل معنا لطلب الخدمة.";
const xa = (v) => String(v).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
function applyBrand(filename, html) {
  const title = PAGE_TITLES[filename];
  if (title) {
    html = html.replace(/<title>[^<]*<\/title>/, () => `<title>${title}</title>`);
    html = html.replace(/<meta property="og:title" content="[^"]*">/g, "");
    html = html.replace(/<meta name="twitter:title" content="[^"]*">/g, "");
    html = html.replace("</head>", () => `<meta property="og:title" content="${xa(title)}">\n<meta name="twitter:title" content="${xa(title)}">\n</head>`);
  }
  if (filename === "index.html") {
    html = html.replace(/<meta name="description" content="[^"]*">/, () => `<meta name="description" content="${HOME_DESC}">`);
    html = html.replace(/<meta property="og:description" content="[^"]*">/g, "");
    html = html.replace("</head>", () => `<meta property="og:description" content="${HOME_DESC}">\n</head>`);
  }
  if (!/property="og:site_name"/.test(html)) {
    html = html.replace("</head>", () => `<meta property="og:site_name" content="${BRAND}">\n<meta property="og:locale" content="ar_SA">\n</head>`);
  }
  if (filename === "index.html" && !/application\/ld\+json/.test(html)) {
    const names = ["الاشراقة", "الإشراقة", "شركة الإشراقة", "Al Eshraqa"];
    const ld = [
      { "@context": "https://schema.org", "@type": "WebSite", name: BRAND, alternateName: names, url: `${SITE}/`, inLanguage: "ar" },
      { "@context": "https://schema.org", "@type": "LocalBusiness", name: BRAND, alternateName: names, url: `${SITE}/`, logo: `${SITE}/icon-512.png`, image: `${SITE}/icon-512.png`, telephone: "+966552610151", description: HOME_DESC, areaServed: [{ "@type": "City", name: "جدة" }, { "@type": "City", name: "الطائف" }] },
    ];
    html = html.replace("</head>", () => `<script type="application/ld+json">${JSON.stringify(ld)}</script>\n</head>`);
  }
  return html;
}

async function seo(filename, html) {
  html = await serviceImages(filename, html);
  const isArticle = filename === "articles.html" || filename === "article-template.html";
  html = expandMarquees(html, filename, { forceInject: isArticle });
  html = expandKeywordLists(html, filename);
  // رابط أساسي (canonical) لكل صفحة لتسهيل الفهرسة، ما عدا القوالب الداخلية
  if (filename !== "article-template.html" && !/rel="canonical"/.test(html) && !/name="robots"/.test(html)) {
    const base = "https://al-eshraqa.co";
    const href = filename === "index.html" ? `${base}/` : `${base}/${filename}`;
    html = html.replace("</head>", `<link rel="canonical" href="${href}">\n</head>`);
  }
  // أيقونة الموقع (تظهر في تبويب المتصفح ونتائج البحث) وصورة المشاركة
  if (!/rel="icon"/.test(html)) {
    html = html.replace("</head>", `<link rel="icon" href="/favicon.ico" sizes="any">\n<link rel="icon" type="image/png" sizes="48x48" href="/favicon-48.png">\n<link rel="icon" type="image/png" sizes="192x192" href="/favicon-192.png">\n<link rel="apple-touch-icon" href="/apple-touch-icon.png">\n</head>`);
  }
  if (!/property="og:image"/.test(html) && filename !== "article-template.html") {
    const key = filename.match(/^service-([a-z-]+)\.html$/)?.[1];
    const im = CARD_IMG[key] ? IMAGES[CARD_IMG[key]] : null;
    const base = "https://al-eshraqa.co";
    const src = im ? `${base}${encodeURI(im.local)}` : `${base}/icon-512.png`;
    html = html.replace("</head>", `<meta property="og:image" content="${src}">\n<meta name="twitter:card" content="summary_large_image">\n<meta name="twitter:image" content="${src}">\n</head>`);
  }
  html = applyBrand(filename, html);
  if (html.includes(".xm span") && !html.includes("span[data-t]")) html = html.replace("</head>", () => `<style>${GHOST_CSS}</style>\n</head>`);
  return html;
}

await mkdir(dist, { recursive: true });
const built = {};
for (const [filename, page] of Object.entries(pages)) built[filename] = await seo(filename, customize(page));

// المقالات الحقيقية (articles/) تستبدل بطاقات القالب وتولّد صفحة لكل مقال
const articleFiles = await buildArticles({
  root,
  dist,
  templateHtml: built["article-template.html"],
  listingHtml: built["articles.html"],
  write: async (name, html) => {
    built[name] = html;
  },
});
// قالب المقال أداة داخلية: لا يُفهرس
built["article-template.html"] = built["article-template.html"].replace("</head>", '<meta name="robots" content="noindex">\n</head>');

for (const key of Object.keys(VIDEO_SETS)) {
  const f = `${SERVICE_ARTICLE[key]}.html`;
  if (built[f]) built[f] = injectVideos(built[f], key);
}
for (const [filename, html] of Object.entries(built)) if (html.includes('class="vids"') && !html.includes(".vids{")) built[filename] = html.replace("</head>", () => `${VID_CSS}\n</head>`);
for (const [filename, html] of Object.entries(built)) built[filename] = normalizeRealCount(html, filename);
for (const [filename, html] of Object.entries(built)) built[filename] = addServicesScroll(filename, addTabbar(filename, html));

for (const [filename, html] of Object.entries(built)) {
  await mkdir(dirname(join(dist, filename)), { recursive: true });
  await writeFile(join(dist, filename), html);
  await mkdir(dirname(join(root, filename)), { recursive: true });
  await writeFile(join(root, filename), html);
}
for (const file of ["CNAME", "robots.txt", "sitemap.xml", "sitemap-pages.xml", "manifest.webmanifest", "googled154ef592ec897c6.html", "favicon.ico", "favicon-48.png", "favicon-192.png", "icon-512.png", "apple-touch-icon.png"]) {
  await cp(join(publicDir, file), join(dist, file));
}
await cp(join(publicDir, "images"), join(dist, "images"), { recursive: true });
await cp(join(publicDir, "videos"), join(dist, "videos"), { recursive: true });
await cp(join(publicDir, "images"), join(root, "images"), { recursive: true });

// خريطة الموقع: نضيف صور كل صفحة (العنوان والوصف) لتسهيل فهرستها في بحث الصور
{
  const SITE_URL = "https://al-eshraqa.co";
  const xesc = (t) => t.replace(/&amp;/g, "&").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const attr = (tag, n) => tag.match(new RegExp(`${n}="([^"]*)"`))?.[1] ?? "";
  let sm = await readFile(join(publicDir, "sitemap.xml"), "utf8");
  sm = sm.replace(/<image:image>[\s\S]*?<\/image:image>/g, "").replace(/<url><loc>([^<]*)<\/loc>[^<]*(?:<[^u/][^>]*>[^<]*)*<\/url>/g, (m, loc) => `<url><loc>${loc}</loc></url>`);
  if (!sm.includes("xmlns:image")) sm = sm.replace("<urlset ", '<urlset xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" ');
  sm = sm.replace(/<url><loc>([^<]*)<\/loc><\/url>/g, (m, loc) => {
    const name = loc.replace(`${SITE_URL}/`, "") || "index.html";
    const html = built[name];
    if (!html) return m;
    const seen = new Set();
    const imgs = [...html.matchAll(/<img [^>]*src="(\/images\/[^"]+)"[^>]*>/g)]
      .filter((x) => !seen.has(x[1]) && seen.add(x[1]))
      .map((x) => `<image:image><image:loc>${SITE_URL}${x[1]}</image:loc><image:title>${xesc(attr(x[0], "title"))}</image:title><image:caption>${xesc(attr(x[0], "alt"))}</image:caption></image:image>`);
    return `<url><loc>${loc}</loc>${imgs.join("")}</url>`;
  });
  await writeFile(join(publicDir, "sitemap.xml"), sm);
  await writeFile(join(dist, "sitemap.xml"), sm);
}
// صفحة 404: صفحة مستقلة واضحة (وليست نسخة من الرئيسية) بدون فهرسة
{
  const links = [["/", "الصفحة الرئيسية"], ["/services.html", "كل الخدمات"], ["/articles.html", "المقالات"], ["/contact.html", "اتصل بنا"]]
    .map(([h, t]) => `<a href="${h}">${t}</a>`).join("");
  await writeFile(join(dist, "404.html"), `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>الصفحة غير موجودة | شركة الاشراقة</title><meta name="robots" content="noindex,follow"><link rel="icon" href="/favicon.ico"><style>body{margin:0;min-height:100vh;display:grid;place-content:center;gap:14px;padding:24px;text-align:center;background:#203f72;color:#eaf2fb;font-family:Tajawal,system-ui,sans-serif}b{font-size:4rem}h1{margin:0;font-size:1.7rem}p{margin:0;line-height:1.9;max-width:34rem}nav{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:10px}a{padding:12px 22px;border-radius:40px;background:#eaf2fb;color:#203f72;font-weight:800;text-decoration:none}</style></head><body><b>404</b><h1>هذه الصفحة غير موجودة</h1><p>الرابط من نسخة قديمة للموقع أو مكتوب بشكل غير صحيح. شركة الاشراقة تقدم خدماتها في جدة والطائف.</p><nav>${links}</nav></body></html>`);
}

// تحويل العناوين القديمة (من نسخة سابقة للموقع كان جوجل قد زحف إليها وتظهر الآن 404) إلى الصفحات الجديدة المقابلة
const OLD_URLS = {
  "articles/furniture-moving-guide": "furniture-moving-taif.html",
  "services/home-cleaning/taif": "service-home-cleaning.html",
  "services/ac-maintenance/jeddah": "service-ac-repair.html",
  "services/tank-cleaning/jeddah": "service-tank-cleaning.html",
  "services/furniture-moving/jeddah": "service-furniture-moving.html",
  "services/sofa-cleaning/jeddah": "service-sofa-cleaning.html",
  "services/home-cleaning/jeddah": "service-home-cleaning.html",
  "services/home-maintenance/jeddah": "services.html",
  "services/pest-control/jeddah": "service-pest-control.html",
  "services/insulation/jeddah": "service-insulation.html",
  "services/painting/jeddah": "services.html",
  "articles/furniture-moving-service-saudi-arabia": "furniture-moving-taif.html",
  "articles/ac-maintenance-service-saudi-arabia": "ac-repair-jeddah.html",
  "articles/majlis-cleaning-guide": "sofa-cleaning-jeddah.html",
  "articles/tank-cleaning-guide": "tank-cleaning-taif.html",
  "articles/carpet-cleaning-guide": "carpet-washing-taif.html",
  "articles/kitchen-care-guide": "gas-oven-cleaning-jeddah.html",
  "articles/home-cleaning-service-saudi-arabia": "service-home-cleaning.html",
  "articles/apartment-cleaning-guide": "service-home-cleaning.html",
  "articles/pest-control-guide": "service-pest-control.html",
  "articles/home-cleaning-guide": "service-home-cleaning.html",
  "locations": "services.html",
  "articles/ac-maintenance-jeddah": "ac-repair-jeddah.html",
  "articles/ac-maintenance-taif": "service-ac-repair.html",
  "articles/jeddah": "services.html",
  "articles/jeddah-service-guide": "services.html",
  "services/ac-maintenance/taif": "service-ac-repair.html",
  "services/sofa-cleaning/taif": "service-sofa-cleaning.html",
  "services/tank-cleaning/taif": "service-tank-cleaning.html",
  "services/home-maintenance/taif": "services.html",
  "services/insulation/taif": "service-insulation.html",
  "services/painting/taif": "services.html",
  "services/pest-control/taif": "service-pest-control.html",
  "where-we-work": "services.html",
  "booking": "contact.html",
  "customer-service": "contact.html",
  "faq": "index.html",
  "privacy": "index.html",
  "our-work": "index.html",
  "calculator": "services.html",
};
for (const [oldPath, target] of Object.entries(OLD_URLS)) {
  const to = target === "index.html" ? `${SITE}/` : `${SITE}/${target}`;
  const out = join(dist, `${oldPath}.html`);
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>تم نقل الصفحة | شركة الاشراقة</title><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="canonical" href="${to}"><meta http-equiv="refresh" content="0; url=${to}"><script>location.replace(${JSON.stringify(to)})</script></head><body><p>انتقلت هذه الصفحة إلى <a href="${to}">${to}</a></p></body></html>`);
}
console.log(`Extracted ${Object.keys(pages).length} template pages with Ishraqa data`);
