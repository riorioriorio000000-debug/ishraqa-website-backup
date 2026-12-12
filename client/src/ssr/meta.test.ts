import { describe, expect, it } from "vitest";
import { articleEntries } from "@/pages/ArticleDetail";
import { getLocalServicePagePath, localServicePages } from "@/data/localServicePages";
import { getLegacyArticleRedirectPath, getSitemapPaths, getSsrHeadMeta } from "./meta";

describe("البيانات الوصفية للعرض الخادمي", () => {
  it("ينشئ للصفحة الرئيسية العنوان والوصف المعتمدين وcanonical محليًا دون وعود ترتيب", () => {
    const meta = getSsrHeadMeta("/");

    expect(meta.title).toBe("شركة الإشراقة | خدمات منزلية بجدة");
    expect(meta.description).toBe("شركة الإشراقة لخدمات التنظيف والصيانة ونقل العفش بجدة، مع تنسيق واضح عبر واتساب وخدمات مخصصة لأحياء جدة.");
    expect(meta.canonicalPath).toBe("/");
    expect(meta.keywords).toContain("شركة تنظيف بجدة");
    expect([...meta.title].length).toBeGreaterThanOrEqual(30);
    expect([...meta.title].length).toBeLessThanOrEqual(60);
    expect([...meta.description].length).toBeGreaterThanOrEqual(50);
    expect(meta.description).not.toMatch(/الصفحة الأولى|الأقل سعرًا|مضمون/);
    expect(meta.description.length).toBeLessThanOrEqual(160);
    expect(meta.keywords.length).toBeGreaterThanOrEqual(3);
    expect(meta.keywords.length).toBeLessThanOrEqual(8);
  });

  it("ينشئ بيانات مستقلة وقابلة للفهرسة لكل مقال محلي", () => {
    const meta = getSsrHeadMeta("/articles/cleaning-jeddah");

    expect(meta.canonicalPath).toBe("/articles/cleaning-jeddah");
    expect(meta.ogType).toBe("article");
    expect(meta.title).toContain("جدة");
    expect(meta.description.length).toBeGreaterThan(30);
  });

  it("يطبع وصفًا عربيًا واضحًا ودون عبارة التنسيق القديمة للدليل المحلي", () => {
    const meta = getSsrHeadMeta("/articles/cleaning-jeddah");

    expect(meta.description).toContain("شركة الإشراقة");
    expect(meta.description).toContain("بدء التواصل عبر واتساب");
    expect(meta.description).not.toContain("قبل تنسيق الموعد");
    expect(meta.description.length).toBeLessThanOrEqual(160);
  });

  it("يوحّد المسارات القديمة للمقالات إلى الرابط القانوني القابل للفهرسة", () => {
    expect(getLegacyArticleRedirectPath("jeddah")).toBe("/articles/cleaning-jeddah");
    expect(getLegacyArticleRedirectPath("jeddah-service-guide")).toBe("/articles/cleaning-jeddah");
    expect(getLegacyArticleRedirectPath("home-cleaning-jeddah")).toBeUndefined();
    expect(getSsrHeadMeta("/articles/jeddah-service-guide")).toMatchObject({
      canonicalPath: "/articles/cleaning-jeddah",
      ogType: "article",
    });
  });

  it("ينشئ صفحة خدمة ومدينة مستقلة بعنوان ووصف وصورة وسجل sitemap", () => {
    const path = "/services/home-cleaning/jeddah";
    const meta = getSsrHeadMeta(path);

    expect(meta.canonicalPath).toBe(path);
    expect(meta.title).toContain("تنظيف منازل");
    expect(meta.title).toContain("جدة");
    expect(meta.description).toContain("واتساب");
    expect(meta.image).toContain("/manus-storage/");
    expect(meta.ogType).toBe("article");
    expect(getSitemapPaths()).toContain(path);
  });

  it("يدرج جميع الصفحات العامة والمقالات والأدلة المحلية القانونية في خريطة الموقع", () => {
    const sitemapPaths = getSitemapPaths();
    const publicPagePaths = ["/", "/services", "/our-work", "/booking", "/calculator", "/articles", "/where-we-work", "/about", "/faq", "/customer-service", "/privacy"];

    expect(sitemapPaths).toHaveLength(publicPagePaths.length + articleEntries.length + localServicePages.length);
    expect(sitemapPaths).toEqual(expect.arrayContaining(publicPagePaths));
    expect(sitemapPaths).toEqual(expect.arrayContaining(articleEntries.map((article) => `/articles/${article.slug}`)));
    expect(sitemapPaths).toEqual(expect.arrayContaining(localServicePages.map((page) => getLocalServicePagePath(page.serviceSlug, page.citySlug))));
    expect(new Set(sitemapPaths).size).toBe(sitemapPaths.length);
  });

  it("يوفّر لكل مسار قابل للفهرسة عنوانًا ووصفًا وcanonical صالحين", () => {
    const sitemapPaths = getSitemapPaths();
    const titleByPath = sitemapPaths.map((path) => [path, getSsrHeadMeta(path)] as const);

    for (const [path, meta] of titleByPath) {
      expect(meta.notFound, `${path} يجب أن يكون صفحة فعلية`).not.toBe(true);
      expect(meta.noindex, `${path} لا ينبغي أن يُحجب من الفهرسة`).not.toBe(true);
      expect(meta.canonicalPath, `${path} يحتاج رابطًا قانونيًا`).toMatch(/^\//);
      expect(meta.title.trim(), `${path} يحتاج عنوانًا`).not.toHaveLength(0);
      expect(meta.description.trim(), `${path} يحتاج وصفًا`).not.toHaveLength(0);
      expect(meta.description.length, `${path} يحتاج وصفًا ذا معنى`).toBeGreaterThan(30);
      expect(meta.description.length, `${path} لا ينبغي أن يملك وصفًا مقتضبًا بصورة مفرطة`).toBeLessThanOrEqual(160);
    }
  });

  it("يحافظ على فرادة العناوين والأوصاف بين الصفحات القانونية المفهرسة", () => {
    const allMeta = getSitemapPaths().map((path) => getSsrHeadMeta(path));
    const titles = allMeta.map((meta) => meta.title);
    const descriptions = allMeta.map((meta) => meta.description);

    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(descriptions).size).toBe(descriptions.length);
  });

  it("يحجب صفحات الإشعارات عن الفهرسة ويعيد حالة not-found للمسارات غير المعروفة", () => {
    expect(getSsrHeadMeta("/notification-preferences").noindex).toBe(true);
    expect(getSsrHeadMeta("/not-a-page")).toMatchObject({ noindex: true, notFound: true });
  });
});
