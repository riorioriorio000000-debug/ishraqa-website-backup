// @vitest-environment jsdom
import React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { articleEntries } from "./ArticleDetail";
import { ArticlesPage } from "./StaticPage";

vi.mock("@/components/SiteShell", () => ({ default: ({ children }: { children: React.ReactNode }) => <>{children}</> }));
vi.mock("@/components/PageMeta", () => ({ default: () => null }));
vi.mock("@/lib/trpc", () => ({
  trpc: {
    interactions: {
      articleFeedbackSummaries: { useQuery: () => ({ data: {}, refetch: vi.fn() }) },
      submitArticleFeedback: { useMutation: () => ({ mutate: vi.fn(), isPending: false }) },
    },
  },
}));

afterEach(() => cleanup());

describe("بحث مكتبة المقالات", () => {
  it("يرشح بحسب اسم المدينة ويعرض حالة واضحة عند عدم وجود نتائج", () => {
    render(<ArticlesPage />);
    const search = screen.getByRole("searchbox", { name: "البحث في المقالات" });

    fireEvent.change(search, { target: { value: "جدة" } });
    expect(screen.getByText("شركة تنظيف بجدة")).toBeTruthy();
    expect(screen.getByText(/شركة صيانة مكيفات بجدة/)).toBeTruthy();
    expect(screen.getByText(/نتائج مفلترة: \d+ مقالة/)).toBeTruthy();

    fireEvent.change(search, { target: { value: "عبارة لا تطابق أي مقال" } });
    expect(screen.getByText("لا توجد مقالة مطابقة لهذه التصفية بعد.")).toBeTruthy();
  });

  it("يتيح تصفية المقالات بحسب نوع الخدمة مع نتيجة مفهومة للزائر", () => {
    render(<ArticlesPage />);

    const serviceFilter = screen.getByLabelText("تصفية المقالات حسب نوع الخدمة") as HTMLSelectElement;
    fireEvent.change(serviceFilter, { target: { value: "maintenance" } });

    expect(serviceFilter.value).toBe("maintenance");
    expect(screen.getByText("يعرض الآن:")).toBeTruthy();
    expect(screen.getByText(/نتائج مفلترة:/)).toBeTruthy();
    expect(screen.queryByText(/شركة نقل عفش/)).toBeNull();
  });

  it("يعرض اثني عشر دليلًا رئيسيًا ويبقي المقالات المحلية داخل المكتبة بلا صور أو رسومات", () => {
    const { container } = render(<ArticlesPage />);

    expect(container.querySelectorAll(".featured-article-card")).toHaveLength(12);
    expect(container.querySelectorAll(".secondary-article-grid article")).toHaveLength(1);
    expect(container.querySelectorAll(".featured-article-media, .secondary-article-visual")).toHaveLength(0);
    expect(container.querySelectorAll("img")).toHaveLength(0);
  });

  it("يحتفظ ببيانات الصور الوصفية للمشاركة المنظمة دون عرضها داخل البطاقات", () => {
    const mainArticles = articleEntries.filter((article) => article.category === "دليل رئيسي");

    expect(mainArticles).toHaveLength(12);
    expect(mainArticles.every((article) => article.shareImage)).toBe(true);
    expect(mainArticles.flatMap((article) => article.sections).map(([, body]) => body).join(" ")).not.toContain("الخيال كلين");
    expect(mainArticles.find((article) => article.slug === "kitchen-care-guide")?.sections.map(([heading]) => heading)).toContain("الدهون المتراكمة تحتاج تدرجًا");
  });

  it("ينشئ للأدلة المحلية عنوانًا ومسارًا قصيرين يصفان الخدمة والمدينة", () => {
    const jeddahCleaning = articleEntries.find((article) => article.slug === "cleaning-jeddah");
    const jeddahMaintenance = articleEntries.find((article) => article.slug === "ac-maintenance-service-saudi-arabia");

    expect(jeddahCleaning?.title).toBe("شركة تنظيف بجدة");
    expect(jeddahMaintenance?.title).toBe("شركة صيانة مكيفات بجدة: دليل تنسيق الفحص");
  });
});
