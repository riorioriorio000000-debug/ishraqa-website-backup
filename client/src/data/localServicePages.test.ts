import { describe, expect, it } from "vitest";
import { getLocalServicePage, getLocalServicePagePath, localServicePages } from "./localServicePages";

describe("صفحات الخدمة والمدينة", () => {
  it("تنشئ صفحة مستقلة لكل تقاطع خدمة ومدينة ضمن النطاق المعتمد", () => {
    expect(localServicePages).toHaveLength(9);
    expect(getLocalServicePage("home-cleaning", "jeddah")?.title).toContain("جدة");
    expect(getLocalServicePage("cleaning", "jeddah")?.title).toContain("جدة");
    expect(getLocalServicePage("ac-maintenance", "jeddah")?.keywords).toContain("صيانة مكيفات بجدة");
  });

  it("يوفر مسارًا قانونيًا ثابتًا للروابط الداخلية والـSSR", () => {
    expect(getLocalServicePagePath("furniture-moving", "makkah")).toBe("/services/furniture-moving/makkah");
    expect(getLocalServicePage("not-a-service", "jeddah")).toBeUndefined();
  });

  it("يحافظ على أسئلة شائعة ومعلومات حقيقية قابلة للقراءة في كل صفحة", () => {
    const page = getLocalServicePage("pest-control", "jeddah");
    expect(page?.faq).toHaveLength(5);
    expect(page?.neighbourhoods.length).toBeGreaterThanOrEqual(4);
    expect(page?.serviceSteps).toHaveLength(3);
    expect(page?.cityTips).toHaveLength(3);
    expect(page?.image).toMatch(/^\/media\//);
    expect(page?.imageAlt).toContain("مكافحة حشرات");
    expect(page?.description).not.toMatch(/الأرخص|مضمون|الأولى/);
  });

  it("يحافظ على عنوان موجز ووصف وصورة مشاركة لكل صفحة محلية", () => {
    for (const page of localServicePages) {
      expect(page.title.length).toBeLessThanOrEqual(60);
      expect(page.description.length).toBeLessThanOrEqual(180);
      expect(page.image).toMatch(/^(\/media\/|\/manus-storage\/|https:\/\/)/);
      expect(page.searchPhrases).toHaveLength(3);
      expect(page.searchPhrases[0]).toContain(page.cityName);
      expect(page.searchPhrases[1]).toContain(page.cityName);
      expect(page.keywords).toEqual(expect.arrayContaining(page.searchPhrases.slice(0, 2)));
    }
  });
});
