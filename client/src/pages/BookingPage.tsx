import SiteShell from "@/components/SiteShell";
import PageMeta from "@/components/PageMeta";
import { BookingCard } from "@/pages/Home";

export default function BookingPage() {
  return <SiteShell>
    <PageMeta
      title="الحجز | شركة الإشراقة للخدمات المنزلية بجدة"
      description="أرسل تفاصيل خدمة التنظيف أو الصيانة أو نقل العفش داخل جدة، ثم تابع التنسيق مع الإشراقة عبر واتساب."
      keywords={["حجز تنظيف بجدة", "حجز صيانة بجدة", "حجز نقل عفش بجدة"]}
      path="/booking"
    />
    <main className="page-main booking-page">
      <section className="section booking-section"><div className="shell"><BookingCard /></div></section>
    </main>
  </SiteShell>;
}
