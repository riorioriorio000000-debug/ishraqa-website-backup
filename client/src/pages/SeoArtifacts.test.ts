import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { articleEntries } from "./ArticleDetail";
import { getSitemapPaths, getSsrHeadMeta } from "../ssr/meta";

const indexHtml = readFileSync(new URL("../../index.html", import.meta.url), "utf8");

describe("ملفات SEO وبصمة العرض الخادمي", () => {
  it("يولّد كلمات الصفحة الرئيسية وعنوانها المعتمد ويربط الشعار ببيانات الموقع", () => {
    const home = getSsrHeadMeta("/");

    expect(home.keywords).toEqual(["شركة تنظيف بجدة", "شركة صيانة بجدة", "أفضل شركة تنظيف بجدة", "صيانة مكيفات بجدة", "مكافحة حشرات بجدة", "نقل عفش بجدة", "خدمات منزلية بجدة"]);
    expect(home.title).toBe("شركة الإشراقة | خدمات منزلية بجدة");
    expect(home.description).toBe("شركة الإشراقة لخدمات التنظيف والصيانة ونقل العفش بجدة، مع تنسيق واضح عبر واتساب وخدمات مخصصة لأحياء جدة.");
    expect(home.description.length).toBeLessThanOrEqual(160);
    expect(home.canonicalPath).toBe("/");
    expect(indexHtml).toContain('"logo": "https://al-eshraqa.co/media/sofa.jpg"');
    expect(indexHtml).toContain("<!--app-head-->");
  });

  it("يتضمن رابط كل مقالة في مصدر خريطة الموقع الحية", () => {
    articleEntries.forEach((article) => {
      expect(getSitemapPaths()).toContain(`/articles/${article.slug}`);
    });
  });
});
