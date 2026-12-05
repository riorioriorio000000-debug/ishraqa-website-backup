# النسخة الانتقالية المجانية أو منخفضة التكلفة

هذه النسخة مخصصة للاختبار فقط، وليست وعدًا باستضافة إنتاجية دائمة ولا تتضمن تغيير `al-eshraqa.co` أو شراء خدمة. الاختبار الأفضل يبدأ بعنوان مؤقت منفصل، ثم يفحص الصفحات وSEO ووسائل التواصل قبل التفكير في النقل.

| الخيار | ما يمكن اختباره | القيود المهمة | الحكم للموقع |
|---|---|---|---|
| Cloudflare Pages | واجهة Vite ثابتة، صفحات المقالات والخدمات وSEO وواتساب | 500 build شهريًا، 20,000 ملف، 25 MiB للملف؛ لا يشغل Express أو MySQL وحده. Pages Functions تُحسب ضمن Workers | أفضل نسخة ثابتة مجانية، مع تعطيل ميزات الخادم أو تشغيل API منفصل |
| Render Free | تجربة Web Service Node.js وExpress وhealth check | ينام بعد 15 دقيقة بلا طلبات، يستيقظ عند الطلب، نظام الملفات مؤقت، والتوثيق يقول إنه غير مناسب للإنتاج | مناسب لاختبار قصير، لا للتواصل التجاري الدائم |
| Railway Free | تجربة خدمة Node مع رصيد مجاني محدود | رصيد 5 دولارات استخدام شهريًا، نوم بعد 5–10 دقائق، ولا نطاق مخصص على المجاني بحسب صفحة الأسعار | تجربة مؤقتة فقط؛ Hobby يبدأ من 5 دولارات قبل الخدمات الإضافية |
| GitHub Pages | نشر static build وHTTPS ونطاق مخصص تقنيًا | لا Express أو MySQL، وحدود Pages، وتوثيق GitHub يذكر أنها ليست لاستضافة الأعمال التجارية أو المعاملات التجارية | لا يُوصى بها للإنتاج لموقع شركة |

## المسار المجاني المقترح

للاختبار البصري وSEO فقط، تُبنى الواجهة عبر `pnpm build:client` وتُرفع إلى Cloudflare Pages بعنوان مؤقت. يجب التأكد من أن `base` والمسارات تعمل، وأن `robots.txt` و`sitemap.xml` لا يشيران إلى عنوان الاختبار إذا كان الهدف منع إشارات خاطئة إلى محركات البحث. لا تُنقل قاعدة البيانات أو أسرار Manus إلى النسخة الثابتة.

إذا كان المطلوب اختبار Express نفسه، يُستخدم Render Free أو Railway Free على عنوان مؤقت، مع `pnpm install --frozen-lockfile` ثم `pnpm build` و`pnpm start`. يختبر المستخدم `/healthz` وSSR والصفحات. التعليقات والتفاعلات والإشعارات تحتاج MySQL خارجيًا، والتخزين يحتاج S3-compatible؛ النوم ونظام الملفات المؤقت يجعلان الخيار غير مناسب لاستقبال طلبات العملاء كحل دائم.

## ما لا يعمل دون بدائل مستقلة

تظل الصفحات والمقالات والصور المضمنة وSEO وواتساب قابلة للاختبار إذا وصلت الأصول. أما قاعدة MySQL والتعليقات والتفاعلات والزيارات والإشعارات، وOAuth المدير، والمساعد الذكي، وملفات `/manus-storage/`، فتحتاج خدمات مستقلة أو تبقى معطلة بوضوح. لا ينبغي استبدالها ببيانات وهمية أو تقييمات مزيفة.

## المصادر الرسمية

- Cloudflare Pages limits: https://developers.cloudflare.com/pages/platform/limits/
- Cloudflare Pages Functions pricing: https://developers.cloudflare.com/pages/functions/pricing/
- Render Free: https://render.com/docs/free
- Render Pricing: https://render.com/pricing
- Railway Pricing: https://railway.com/pricing
- GitHub Pages limits: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- GitHub Pages HTTPS: https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https

تم التحقق من هذه الصفحات في 2026-12-04. الأسعار والحصص والسياسات قد تتغير، لذلك يجب مراجعة المصدر قبل اختيار مزود أو إدخال وسيلة دفع.
