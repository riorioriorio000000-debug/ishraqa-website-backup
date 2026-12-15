import { mkdir, readFile, writeFile, cp } from "node:fs/promises";
import { join, dirname } from "node:path";
import { expandMarquees, expandKeywordLists } from "./seo-expand.mjs";
import { buildArticles, imgTag } from "./articles.mjs";

const root = new URL("../", import.meta.url).pathname;
const source = await readFile(join(root, "template-source.html"), "utf8");
const jsonText = source.match(/<script id="d" type="application\/json">([\s\S]*?)<\/script>/)?.[1];
if (!jsonText) throw new Error("Template data block was not found");
const data = JSON.parse(jsonText);
const publicDir = join(root, "public");
const dist = join(root, "dist");
const pages = data.pages;

const replacements = [
  ["الرياض وجدة", "جدة والطائف"],
  ["بالرياض", "بالطائف"],
  ["في الرياض", "في الطائف"],
  ["الرياض", "الطائف"],
  ["966500000000", "966552610151"],
  ["+966500000000", "+966552610151"],
  ["info@example.com", "riorioriorio000000@gmail.com"],
  ["تنظيف وصيانة وتسليك في جدة والطائف. جميع الحقوق محفوظة.", "خدمات الإشراقة المنزلية في جدة والطائف. جميع الحقوق محفوظة."],
  ["تنظيف وصيانة وتسليك في الطائف. جميع الحقوق محفوظة.", "خدمات الإشراقة المنزلية في جدة والطائف. جميع الحقوق محفوظة."],
  ["تنظيف وصيانة وتسليك في جدة. جميع الحقوق محفوظة.", "خدمات الإشراقة المنزلية في جدة والطائف. جميع الحقوق محفوظة."],
  ["تنظيف وصيانة وتسليك", "خدمات الإشراقة المنزلية"],
  ["(نص تجريبي)", ""],
  ["(أرقام تجريبية قابلة للتعديل)", "بيانات تعريفية عن نطاق الخدمة"],
  ["نص تجريبي للفقرة الأولى من المقال.", "تعرف على خدمات شركة الإشراقة المنزلية في جدة وخيارات التواصل وطلب الخدمة."],
  ["نص تجريبي للفقرة الثانية.", "نقدم خدمات منزلية منظمة في جدة مع معلومات واضحة عن نطاق العمل وطرق التواصل."],
  ["عنوان فرعي آخر", "خدمات الإشراقة المنزلية في جدة"],
  ["عنوان فرعي", "نبذة عن خدمات الإشراقة"],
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
};
// صورة إضافية داخل صفحة كل خدمة (غير صورة البطاقة)
const PAGE_IMG = {
  "ac-cleaning": "ac_filter", "ac-repair": "ac_repair", "gas-oven-cleaning": "stove_ba", "gas-oven-repair": "oven_repair",
  "carpet-washing": "carpet_local", "furniture-moving": "movers",
};
const NOUP = ' onclick="event.stopImmediatePropagation()" style="cursor:default"';
const slot = (key, cls = "ph wm") => `<div class="${cls}"${NOUP}>${imgTag(IMAGES[key])}</div>`;
const SVC_FIG_CSS = "<style>.svc-fig{padding:6vh 5vw}.svc-fig figure{margin:0 auto;max-width:860px}.svc-fig img{display:block;width:100%;height:auto;border-radius:18px;max-height:520px;object-fit:cover}.svc-fig figcaption{font-size:.85rem;line-height:1.7;opacity:.8;margin-top:8px;text-align:center}</style>";

function serviceImages(filename, html) {
  html = html.replace(/<article class="ac[ "][\s\S]*?<\/article>/g, (card) => {
    const key = card.match(/href="service-([a-z-]+)\.html"/)?.[1];
    if (!CARD_IMG[key]) return card;
    return card.replace(/<div class="ph"[^>]*><svg[\s\S]*?<\/svg><\/div>/, () => slot(CARD_IMG[key]));
  });
  const key = filename.match(/^service-([a-z-]+)\.html$/)?.[1];
  if (SERVICE_ARTICLE[key]) {
    html = html.replace("</main>", () => `<p style="text-align:center;margin:2em 1em"><a href="${SERVICE_ARTICLE[key]}.html" style="color:inherit;font-weight:800">اقرأ المقال الكامل عن هذه الخدمة</a></p></main>`);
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

function seo(filename, html) {
  html = serviceImages(filename, html);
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
  return html;
}

await mkdir(dist, { recursive: true });
const built = {};
for (const [filename, page] of Object.entries(pages)) built[filename] = seo(filename, customize(page));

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

for (const [filename, html] of Object.entries(built)) {
  await mkdir(dirname(join(dist, filename)), { recursive: true });
  await writeFile(join(dist, filename), html);
  await mkdir(dirname(join(root, filename)), { recursive: true });
  await writeFile(join(root, filename), html);
}
for (const file of ["CNAME", "robots.txt", "sitemap.xml", "manifest.webmanifest", "googled154ef592ec897c6.html", "favicon.ico", "favicon-48.png", "favicon-192.png", "icon-512.png", "apple-touch-icon.png"]) {
  await cp(join(publicDir, file), join(dist, file));
}
await cp(join(publicDir, "images"), join(dist, "images"), { recursive: true });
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
await cp(join(dist, "index.html"), join(dist, "404.html"));
console.log(`Extracted ${Object.keys(pages).length} template pages with Ishraqa data`);
