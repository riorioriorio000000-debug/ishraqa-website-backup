import { mkdir, readFile, writeFile, cp } from "node:fs/promises";
import { join, dirname } from "node:path";
import { expandMarquees, expandKeywordLists } from "./seo-expand.mjs";
import { buildArticles } from "./articles.mjs";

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
    .replaceAll("@@CSS@@", data.css)
    .replaceAll("@@XCSS@@", data.xcss)
    .replaceAll("@@JS@@", data.js)
    .replaceAll("@@XJS@@", data.xjs)
    .replaceAll("@@LOGO@@", data.logo);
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

function seo(filename, html) {
  const isArticle = filename === "articles.html" || filename === "article-template.html";
  html = expandMarquees(html, filename, { forceInject: isArticle });
  html = expandKeywordLists(html, filename);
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
for (const file of ["CNAME", "robots.txt", "sitemap.xml", "manifest.webmanifest"]) {
  await cp(join(publicDir, file), join(dist, file));
}
await cp(join(dist, "index.html"), join(dist, "404.html"));
console.log(`Extracted ${Object.keys(pages).length} template pages with Ishraqa data`);
