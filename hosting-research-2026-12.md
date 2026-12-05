# مصادر مقارنة الاستضافة — 2026-12-04

هذه ملاحظات مصادر رسمية لا تعني شراءً أو إنشاء حساب أو تغيير DNS.

- Cloudflare Pages limits: https://developers.cloudflare.com/pages/platform/limits/
  - الخطة المجانية: حتى 500 build شهريًا، 20,000 ملف للموقع، و25 MiB كحد لحجم ملف واحد.
  - الطلبات الثابتة مجانية وغير محدودة بحسب توثيق Pages Functions pricing؛ وظائف Pages تُحسب ضمن حصة Workers المجانية.
  - مناسب للنسخة الثابتة فقط، والوسائط الأكبر من 25 MiB تحتاج R2 أو تخزينًا آخر.
- Cloudflare Pages Functions pricing: https://developers.cloudflare.com/pages/functions/pricing/
  - Pages Functions تُحسب كطلبات Workers؛ الخطة المجانية تذكر مثالًا لحصة 100,000 طلب يوميًا.
- Render free: https://render.com/docs/free
  - يمكن تشغيل Web Service Node.js مجانًا للتجربة، لكنه يتوقف بعد 15 دقيقة بلا طلبات، يستيقظ عند الطلب وقد يستغرق نحو دقيقة.
  - نظام الملفات مؤقت، والخطة المجانية غير موصى بها للإنتاج.
  - يوجد 750 ساعة مجانية شهريًا لكل مساحة عمل للخدمات المجانية.
- Render pricing: https://render.com/pricing
  - Free compute: 512 MB RAM.
  - أقل خدمة مدفوعة ظاهرة: أقل من CPU واحد و512 MB بسعر 7 دولار/شهر، قبل أي قاعدة بيانات أو نقل زائد.
  - Render يوفر Postgres مُدارًا، بينما هذا المشروع يستخدم MySQL؛ يلزم MySQL خارجي أو تعديل/ترحيل قاعدة البيانات.
- Railway pricing: https://railway.com/pricing
  - Free: 0 دولار مع 5 دولارات رصيد استخدام شهري، 1 vCPU و0.5 GB لكل خدمة، وتنام الخدمات بعد 5–10 دقائق بلا حركة صادرة.
  - Hobby: 5 دولارات/شهر مع 5 دولارات استخدام، ويعمل دائمًا بحسب صفحة الأسعار.
  - Pro: 20 دولار/مساحة عمل مع 20 دولار استخدام، والفوترة حسب CPU/RAM/disk/egress.
  - الخطة المجانية: لا نطاق مخصص، ولها حدود مشروع/خدمات/تخزين.
- DigitalOcean Droplets: https://www.digitalocean.com/pricing/droplets
  - Basic يبدأ من 4 دولارات/شهر لـ512 MiB، ويظهر خيار 1 GiB/1 vCPU/25 GiB/1,000 GiB نقل بسعر 6 دولارات/شهر.
  - VPS غير مُدار: المستخدم مسؤول عن تحديث Ubuntu، الجدار الناري، Node، MySQL، النسخ الاحتياطي وTLS.
  - النسخ الاحتياطية تكلف إضافيًا وفق صفحة الأسعار.
- Hetzner Regular Performance: https://www.hetzner.com/cloud/regular-performance/
  - الصفحة الرسمية تعرض CPX02: 1 vCPU و1 GB RAM و20 GB NVMe من 5.49 يورو/شهر قبل الضريبة في بعض المواقع الأوروبية؛ السعر والموقع والتوفر يتغيرون.
  - VPS غير مُدار، ويجب حساب زمن الإدارة ونسخ MySQL وTLS.
- Fly.io pricing: https://fly.io/pricing/ و https://docs.fly.io/about/pricing/
  - آلة shared-cpu-1x مع 512 MB تظهر بنحو 3.69 دولار/شهر في أرخص المناطق، وManaged Postgres Developer بنحو 4 دولارات/شهر.
  - الأسعار حسب المنطقة والاستخدام؛ النقل الخارجي والتخزين والشهادة قد تضيف تكلفة.
- GitHub Pages limits: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
  - GitHub يذكر صراحة أن Pages ليست لاستضافة أعمال تجارية أو معاملات تجارية؛ لا نوصي بها للإنتاج لهذا الموقع.
  - حدود منشورة: مستودع المصدر موصى به حتى 1 GB، الموقع المنشور حتى 1 GB، وsoft bandwidth نحو 100 GB شهريًا.
- GitHub Pages HTTPS: https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https
  - يدعم HTTPS والنطاق المخصص بعد ضبط DNS، لكن ذلك لا يحول Pages إلى استضافة Node/Express أو قاعدة بيانات.
