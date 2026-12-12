import { describe, expect, it } from "vitest";
import { articleEntries } from "./ArticleDetail";

describe("مكتبة المقالات وSEO", () => {
  it("تحتوي المقالات الحالية القابلة للفهرسة على كلمات وصفية وروابط فريدة", () => {
    expect(articleEntries).toHaveLength(13);
    expect(new Set(articleEntries.map((article) => article.slug)).size).toBe(13);
    articleEntries.forEach((article) => {
      expect(article.title.trim()).not.toBe("");
      expect(article.intro.trim()).not.toBe("");
      expect(article.keywords.length).toBeGreaterThanOrEqual(3);
      expect(article.shareImage).toMatch(/^https:\/\/al-eshraqa\.co\/manus-storage\/.+\.(?:png|jpe?g|webp)$/);
      expect(article.sections.length).toBeGreaterThanOrEqual(21);
      const wordCount = [article.title, article.intro, ...article.sections.flatMap(([heading, body]) => [heading, body])].join(" ").trim().split(/\s+/).filter(Boolean).length;
      expect(wordCount).toBeGreaterThanOrEqual(800);
    });
    expect(articleEntries.filter((article) => article.category === "دليل رئيسي").every((article) => article.image && article.imageAlt)).toBe(true);
  });

  it("تكرر عبارة الخدمة والمدينة داخل الأدلة المحلية ضمن سياق القراءة", () => {
    articleEntries.filter((article) => article.category === "دليل محلي").forEach((article) => {
      const keywordTokens = article.keywords[0].split(/\s+/).filter(Boolean);
      const city = keywordTokens.at(-1) ?? "";
      const servicePhrase = keywordTokens[0] ?? "";
      const readableText = [article.title, article.intro, ...article.sections.flatMap(([heading, body]) => [heading, body])].join(" ");
      expect((readableText.match(new RegExp(servicePhrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g")) ?? []).length).toBeGreaterThanOrEqual(3);
      expect((readableText.match(new RegExp(city.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g")) ?? []).length).toBeGreaterThanOrEqual(3);
    });
  });

  it("يبقي صور الأدلة المحلية ومعايناتها واضحة بلا نص عربي مضمّن", () => {
    const localArticles = articleEntries.filter((article) => article.category === "دليل محلي");
    const expectedEditorialVisuals = [
      "/manus-storage/public/async-images/hcLQ0fhYLJi6yLFjuR9f5k/image-1.webp",
    ];

    expect(localArticles.map((article) => article.image)).toEqual(expect.arrayContaining(expectedEditorialVisuals));
    expect(new Set(localArticles.map((article) => article.image)).size).toBeGreaterThanOrEqual(expectedEditorialVisuals.length);
    localArticles.forEach((article) => {
      expect(article.image).toMatch(/^\/manus-storage\/.+\.(?:png|jpe?g|webp)$/);
      expect(article.image).not.toMatch(/service-guide/);
      expect(article.imageAlt?.trim()).not.toBe("");
      expect(article.shareImage).toBe(`https://al-eshraqa.co${article.image}`);
    });
  });
});
