import { describe, expect, it } from "vitest";
import { articleEntries, getRelatedLocalServicePage } from "./ArticleDetail";

describe("روابط المقالات المحلية إلى صفحات الخدمة", () => {
  it("تعرض وجهة خدمة ومدينة مؤكدة فقط عندما تكون الصفحة المحلية موجودة", () => {
    const jeddahGuide = articleEntries.find((article) => article.slug === "cleaning-jeddah");
    const matchedPage = jeddahGuide ? getRelatedLocalServicePage(jeddahGuide) : undefined;

    expect(matchedPage).toMatchObject({
      serviceSlug: "home-cleaning",
      citySlug: "jeddah",
      serviceName: "تنظيف المنازل",
      cityName: "جدة",
    });
  });

  it("لا يخترع رابط خدمة محليًا عندما لا تكون المدينة ضمن التغطية المنشورة", () => {
    const uncoveredGuide = articleEntries.find((article) => article.localCitySlug === "not-published");
    expect(uncoveredGuide && getRelatedLocalServicePage(uncoveredGuide)).toBeUndefined();
  });
});
