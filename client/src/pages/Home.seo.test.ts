import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const homeSource = readFileSync(new URL("./Home.tsx", import.meta.url), "utf8");

describe("SEO للصفحة الرئيسية", () => {
  it("يحمل عنوانًا ووصفًا وكلمات مفتاحية ضمن الحدود المطلوبة ويعرض H2 وصفيًا", () => {
    expect(homeSource).toContain('title="شركة الإشراقة | خدمات منزلية بجدة"');
    expect(homeSource).toContain('description="شركة الإشراقة لخدمات التنظيف والصيانة ونقل العفش بجدة، مع تنسيق واضح عبر واتساب وخدمات مخصصة لأحياء جدة."');

    const keywordsMatch = homeSource.match(/keywords=\{\[([^\]]+)\]\}/);
    const keywords = keywordsMatch?.[1].match(/"[^"]+"/g) ?? [];
    expect(keywords.length).toBeGreaterThanOrEqual(3);
    expect(keywords.length).toBeLessThanOrEqual(8);

    const h2Match = homeSource.match(/<h2>نرتّب التفاصيل بهدوء،<br \/><em>لتعود إلى يومك بخفة\.<\/em><\/h2>/);
    expect(h2Match).not.toBeNull();
    expect("نرتّب التفاصيل بهدوء، لتعود إلى يومك بخفة.".length).toBeLessThanOrEqual(80);
  });

  it("يضع نصًا بديلًا وصفيًا لكل الصور المستخدمة في الصفحة الرئيسية", () => {
    const images = [...homeSource.matchAll(/<img\b[^>]*>/g)];
    expect(images).toHaveLength(6);
    expect(images.every(([image]) => /\balt=(?:"[^"]+"|\{[^}]+\})/.test(image))).toBe(true);
    expect(homeSource).toContain('alt="رسم شفاف لصندوق أدوات تنظيف الإشراقة"');
    expect(homeSource).toContain('alt={`رسم توضيحي لخدمة ${title} من شركة الإشراقة`}');
    expect(homeSource).toContain('alt="رسم أدوات الصيانة المنزلية المستخدمة في خدمات الإشراقة"');
    expect(homeSource).toContain('alt="خريطة أحياء جدة لخدمات شركة الإشراقة"');
    expect(homeSource.match(/loading="lazy" decoding="async"/g)).toHaveLength(5);
    expect(homeSource).toContain('decoding="async" fetchPriority="high"');
  });
});
