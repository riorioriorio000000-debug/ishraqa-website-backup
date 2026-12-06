import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { render } from "../dist/server/entry-server.js";

const origin = "https://al-eshraqa.co";
const root = path.resolve("dist/public");
const template = await fs.readFile(path.join(root, "index.html"), "utf8");
const sitemap = await fs.readFile(path.join(root, "sitemap.xml"), "utf8");
const paths = [...new Set([
  ...[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => new URL(match[1]).pathname.replace(/\/$/, "") || "/"),
  "/articles/cleaning-homes-jeddah",
])];

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[character]);
}

function buildHead(meta) {
  const canonical = `${origin}${meta.canonicalPath}`;
  const image = meta.image || `${origin}/media/brand.png`;
  const keywords = meta.keywords?.join(", ") || "";
  const graph = {
    "@context": "https://schema.org",
    "@type": meta.ogType === "article" ? "Article" : "WebPage",
    "headline": meta.title,
    "name": meta.title,
    "description": meta.description,
    "url": canonical,
    "image": image,
    "inLanguage": "ar-SA",
    ...(meta.ogType === "article" ? { "mainEntityOfPage": canonical, "author": { "@type": "Organization", "name": "شركة الإشراقة" } } : {}),
  };
  return [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    keywords ? `<meta name="keywords" content="${escapeHtml(keywords)}" />` : "",
    `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
    `<meta property="og:type" content="${escapeHtml(meta.ogType || "website")}" />`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
    `<meta property="og:site_name" content="شركة الإشراقة" />`,
    `<meta property="og:image" content="${escapeHtml(image)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(image)}" />`,
    `<script type="application/ld+json">${JSON.stringify(graph).replace(/</g, "\\u003c")}</script>`,
  ].filter(Boolean).join("");
}

for (const route of paths) {
  const rendered = await render(route);
  const html = template
    .replace("<!--app-head-->", buildHead(rendered.head))
    .replace("<!--app-html-->", rendered.html || "");
  const target = route === "/" ? path.join(root, "index.html") : path.join(root, route.slice(1), "index.html");
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.writeFile(target, html);
}

const sample = await fs.readFile(path.join(root, "articles/home-cleaning-guide/index.html"), "utf8");
if (!sample.includes("دليل تنظيف المنزل: من أول رسالة إلى ترتيب النتيجة") || !sample.includes("/articles/home-cleaning-guide")) {
  throw new Error("Static prerender validation failed for article metadata");
}
console.log(`Prerendered ${paths.length} public routes directly from the SSR bundle`);
