// توليد صفحة المقالات وصفحات المقالات الفردية من مجلد articles/
// كل مقال: نص HTML (articles/<slug>.html) + بياناته في articles/index.json + الصور في articles/images.json
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { join } from "node:path";
import { keywordListHtml, buildArticleMarquee } from "./seo-expand.mjs";

const SITE = "https://al-eshraqa.co";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// الصور من ويكيميديا كومنز: Special:FilePath يحوّل إلى الملف الحقيقي بالعرض المطلوب
const commonsName = (file) => encodeURIComponent(file.replace(/ /g, "_"));
const imgUrl = (file, width) => `https://commons.wikimedia.org/wiki/Special:FilePath/${commonsName(file)}?width=${width}`;
const pageUrl = (file) => `https://commons.wikimedia.org/wiki/File:${commonsName(file)}`;

const ARTICLE_CSS = `<style>
.art figure{margin:1.8em 0}
.art figure img{display:block;width:100%;height:auto;aspect-ratio:3/2;object-fit:cover;border-radius:16px;background:rgba(110,150,210,.15)}
.art strong.kw{font-size:1.15em;font-weight:800}
.art .xm{margin:2em 0;overflow:hidden}
.art figcaption{font-size:.78rem;line-height:1.6;opacity:.75;margin-top:8px}
.art figcaption a{color:inherit}
.art h3{font:800 1.25rem/1.5 'Tajawal',sans-serif;margin:1.4em 0 .4em}
.art p{line-height:1.95}
.art .more{margin-top:2.4em;padding-top:1.2em;border-top:2px solid currentColor}
.art .more ul{margin:.6em 0 0;padding:0 1.2em;line-height:2}
.art .more a{color:inherit}
</style>`;

const imgSrc = (im, width) => (im.local ? encodeURI(im.local) : imgUrl(im.file, width));

// وسم صورة محلية بوصف وعنوان بحثيين وأبعاد (تفيد الفهرسة وتمنع قفز الصفحة)
export function imgTag(im, extra = "") {
  return `<img src="${encodeURI(im.local)}" alt="${esc(im.alt)}" title="${esc(im.title || im.alt)}" width="${im.w}" height="${im.h}" loading="lazy" decoding="async"${extra}>`;
}

function renderFig(key, images) {
  const im = images[key];
  if (!im) throw new Error(`صورة غير معرّفة: ${key}`);
  if (im.local) {
    const portrait = im.h > im.w * 1.1;
    const style = `aspect-ratio:${im.w}/${im.h};height:auto;object-fit:cover${portrait ? ";max-width:380px;margin-inline:auto" : ""}`;
    return `<figure>${imgTag(im, ` style="${style}"`)}<figcaption>${esc(im.caption || im.alt)}</figcaption></figure>`;
  }
  return `<figure><img src="${imgUrl(im.file, 1000)}" alt="${esc(im.alt)}" title="${esc(im.title || im.alt)}" loading="lazy" decoding="async" onerror="this.parentNode.remove()"><figcaption>${esc(im.alt)} — الصورة من <a href="${pageUrl(im.file)}" rel="noopener" target="_blank">ويكيميديا كومنز</a></figcaption></figure>`;
}

function articlePage(template, a, body, all, images) {
  const url = `${SITE}/${a.slug}.html`;
  const more = all
    .filter((x) => x.slug !== a.slug)
    .map((x) => `<li><a href="${x.slug}.html">${esc(x.main)}</a></li>`)
    .join("");
  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.main,
    description: a.summary,
    inLanguage: "ar",
    keywords: a.keywords.join("، "),
    image: [`${SITE}${encodeURI(images[a.cover].local)}`],
    mainEntityOfPage: url,
    publisher: { "@type": "Organization", name: "خدمات الإشراقة المنزلية", url: SITE },
  };
  let html = template;
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(a.main)}</title>`);
  html = html.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(a.summary)}">`);
  html = html.replace("</head>", `<link rel="canonical" href="${url}">\n<meta property="og:title" content="${esc(a.main)}">\n<meta property="og:description" content="${esc(a.summary)}">\n<meta property="og:url" content="${url}">\n<meta property="og:type" content="article">\n<meta property="og:image" content="${SITE}${encodeURI(images[a.cover].local)}">\n<meta name="twitter:card" content="summary_large_image">\n<meta name="twitter:image" content="${SITE}${encodeURI(images[a.cover].local)}">\n<script type="application/ld+json">${JSON.stringify(ld)}</script>\n${ARTICLE_CSS}\n</head>`);
  const main = `<section class="top"><h1 class="sp">${esc(a.main)}</h1><p class="lead">${esc(a.summary)}</p></section><section class="light"><article class="art">\n${body}\n<div class="more"><h2>مقالات أخرى من الإشراقة</h2><ul>${more}<li><a href="articles.html">كل المقالات</a></li><li><a href="contact.html">تواصل معنا</a></li></ul></div></article></section>`;
  const re = /<section class="top">[\s\S]*?<\/article><\/section>/;
  if (!re.test(html)) throw new Error("لم أجد منطقة المقال في القالب");
  return html.replace(re, () => main);
}

function cardHtml(a, i, images) {
  const cover = images[a.cover];
  const id = `ad${i + 1}`;
  const side = i % 2 === 0 ? "l" : "r";
  return `<article class="ac rv" data-a="${side}"><h2 class="ac-t">${esc(a.main)}</h2><div class="ac-box"><div class="ph wm" onclick="event.stopImmediatePropagation()" style="cursor:default"><img src="${imgSrc(cover, 700)}" alt="${esc(cover.alt || a.main)}" title="${esc(cover.title || a.main)}"${cover.w ? ` width="${cover.w}" height="${cover.h}"` : ""} loading="lazy" decoding="async" onerror="this.remove()"></div><div class="ac-desc" id="${id}" aria-hidden="true"><p>${esc(a.card)}</p>${keywordListHtml(a.keywords, a.slug)}</div></div><div class="ac-tabs"><a class="ac-tab ac-open" href="${a.slug}.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6"/></svg><span>فتح المقالة</span></a><button class="ac-tab ac-info" type="button" aria-expanded="false" aria-controls="${id}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h9"/></svg><span>وصف المقالة</span></button></div></article>`;
}

export async function buildArticles({ root, dist, templateHtml, listingHtml, write }) {
  const index = JSON.parse(await readFile(join(root, "articles/index.json"), "utf8"));
  const images = JSON.parse(await readFile(join(root, "articles/images.json"), "utf8"));
  const files = [];
  const marquee = JSON.parse(await readFile(join(root, "articles/marquee.json"), "utf8"));
  // كلمات كل مقال: الخدمة × المدينة، ثم أحياء متنوعة
  const marqueeWords = (a) => {
    const m = marquee[a.slug];
    return [...new Set([...a.keywords, ...m.terms.map((t) => `${t} ب${m.city === "الطائف" ? "الطائف" : "جدة"}`), ...m.hoods.map((h, i) => `${m.terms[i % m.terms.length]} حي ${h}`)])];
  };

  for (const a of index) {
    let body = await readFile(join(root, "articles", `${a.slug}.html`), "utf8");
    body = body.replace(/\{\{fig:([^}]+)\}\}/g, (_, k) => renderFig(k.trim(), images));
    const words = body.replace(/<figure[\s\S]*?<\/figure>/g, "").replace(/<[^>]+>/g, " ").match(/[\u0600-\u06FFA-Za-z0-9]+/g)?.length ?? 0;
    console.log(`  ${a.slug}: ${words} words`);
    if (words < 1100) throw new Error(`${a.slug} أقل من 1100 كلمة`);
    // إبراز أول ظهور للكلمة الرئيسية داخل فقرة، ثم شريط كلمات بعد الفقرة الثانية
    body = body.replace(/<p>[^<]*/g, ((done) => (p) => {
      if (done || !p.includes(a.main)) return p;
      done = true;
      return p.replace(a.main, `<strong class="kw">${a.main}</strong>`);
    })(false));
    body = body.replace(/<\/p>\s*<p>[\s\S]*?<\/p>/, (x) => `${x}\n${buildArticleMarquee(marqueeWords(a), a.slug)}`);
    let n = 0;
    const page = articlePage(templateHtml, a, body, index, images).replace(/<div class="xm( r)?" aria-hidden="true"><div data-k="3">[\s\S]*?<\/div><\/div>/g, (_, r) =>
      buildArticleMarquee(marqueeWords(a), a.slug + n++, r ? "r" : ""),
    );
    files.push([`${a.slug}.html`, page]);
  }

  // صفحة القائمة: نستبدل شبكة البطاقات فقط
  const cards = index.map((a, i) => cardHtml(a, i, images)).join("\n");
  const gridRe = /(<div class="grid ac-grid">)[\s\S]*?(\s*<\/div><\/section>\s*<div class="xm)/;
  if (!gridRe.test(listingHtml)) throw new Error("لم أجد شبكة البطاقات في articles.html");
  let listing = listingHtml.replace(gridRe, (_, a, b) => `${a}\n${cards}${b}`);
  listing = listing.replace(/<title>[^<]*<\/title>/, "<title>مقالات شركة تنظيف بجدة والطائف</title>");
  listing = listing.replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="مقالات الإشراقة عن طريقة عملها في تنظيف الكنب والسجاد والمكيفات والخزانات وأفران الغاز في جدة والطائف.">');
  files.push(["articles.html", listing]);

  for (const [name, html] of files) await write(name, html);
  return files.map(([n]) => n);
}
