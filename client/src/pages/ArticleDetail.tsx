import { ArrowLeft, ChevronUp, Share2, Sparkles } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Link, useLocation, useRoute } from "wouter";
import SiteShell from "@/components/SiteShell";
import PageMeta from "@/components/PageMeta";
import ArticleStructuredData from "@/components/ArticleStructuredData";
import ServiceVideo from "@/components/ServiceVideo";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { articleShareImages } from "@/data/articleShareImages";
import { getLocalServicePage, getLocalServicePagePath } from "@/data/localServicePages";
import { serviceMedia } from "@/data/serviceMedia";
import { useSiteShare } from "@/components/SiteShareDialog";
import ArticleRating from "@/components/ArticleRating";
import ArticleComments from "@/components/ArticleComments";


type ArticleSection = readonly [heading: string, body: string];
export type ArticleEntry = {
  slug: string;
  title: string;
  intro: string;
  category: "دليل رئيسي" | "دليل محلي";
  image?: string;
  imageAlt?: string;
  shareImage: string;
  keywords: readonly string[];
  sections: readonly ArticleSection[];
  serviceVideo?: { title: string; description: string; src: string };
  localServiceSlug?: string;
  localCitySlug?: string;
};

const longGuideSections = (place: string, focus: string, note: string): readonly ArticleSection[] => [
  ["الإشراقة تبدأ من احتياج المكان", `تقدم شركة الإشراقة للخدمات المنزلية في جدة ${focus} بخطاب واضح يبدأ من طبيعة المكان وما يحتاجه فعلًا. نراجع وصفك الأولي بهدوء حتى تكون الخدمة المقترحة مرتبطة بالمساحة والوقت والأولوية، لا بعبارات عامة أو وعود غير قابلة للمراجعة.`],
  ["خدمات منزلية مفهومة لسكان جدة", `نخدم سكان جدة في ${focus} وخدمات التنظيف والصيانة المنزلية ونقل العفش المرتبطة بها. يهمنا أن يعرف العميل ما الذي يطلبه، وما المعلومات التي تساعد فريق الإشراقة على فهم المكان قبل بدء أي ترتيب.`],
  ["ما يميز طريقة عمل الإشراقة", `تعتمد الإشراقة على تواصل مباشر وتفاصيل مختصرة قبل الموعد، مع احترام خصوصية المنزل ووقته. نطلب فقط المعلومات اللازمة عن ${place} و${focus} حتى تصل المحادثة إلى خطوة عملية ومفهومة.`],
  ["تنظيف وصيانة ونقل في مسار واحد", `قد يحتاج المنزل في جدة إلى أكثر من خدمة في وقت واحد: تنظيف عميق، عناية بالمفروشات، صيانة مكيفات، تنظيف مطبخ أو نقل عفش. نساعدك على فصل الأولويات حتى يبقى كل طلب واضحًا ولا تختلط تفاصيل ${focus} بخدمة أخرى.`],
  ["الخبرة التي يهمك معرفتها", `المهم في اختيار شركة خدمات منزلية ليس كثرة العبارات، بل قدرة الفريق على الاستماع ووصف نطاق العمل بصدق. لذلك تعرض الإشراقة معلومات عملية عن ${focus} وتترك التفاصيل المتغيرة للمراجعة عند التواصل.`],
  ["خدمة تناسب أحياء جدة المختلفة", `يختلف الوصول وطبيعة المبنى بين أحياء جدة، وقد تختلف المداخل والطوابق والمساحات من منزل إلى آخر. ذكر الحي ونوع المكان يساعد شركة الإشراقة على مراجعة إمكانية ترتيب ${focus} بصورة أقرب إلى الواقع.`],
  ["صور ومحتوى مرتبط بالخدمة", `تستخدم الإشراقة صورًا توضيحية مرتبطة بكل خدمة بدل الصور العامة. صورة غرفة أو مكيف أو قطعة أثاث لا تعني نتيجة مضمونة، لكنها تشرح للقارئ نوع العمل الذي تتحدث عنه الصفحة وتساعده على اختيار المسار الأقرب.`],
  ["التنظيم قبل الوصول", `عند طلب ${focus} في ${place}، نحتاج وصفًا مختصرًا للمكان والأولوية والوقت المرغوب. هذا التنظيم يجعل بداية التواصل أسرع ويمنحك فرصة للسؤال عن الخطوة التالية قبل تثبيت أي موعد أو تفاصيل إضافية.`],
  ["عناية تحترم المنزل", `تضع الإشراقة سلامة المكان وخصوصيته ضمن أساس الخدمة. ننتبه إلى الأسطح الحساسة، القطع المهمة، المداخل، والأغراض التي لا يرغب العميل في تحريكها، مع ترك ما يحتاج تقييمًا فنيًا للمراجعة المناسبة.`],
  ["متى تتواصل مع الإشراقة؟", `تواصل معنا عندما تحتاج إلى شركة تنظيف بجدة، صيانة مكيفات بجدة، نقل عفش بجدة، تنظيف مطابخ أو خدمة منزلية مرتبطة بمكانك. اذكر ما تلاحظه وما تريده، وسيكون الرد مبنيًا على البيانات المتاحة لا على تخمين سريع.`],
  ["طلبك يصل عبر واتساب", `يمكنك بدء التواصل مع شركة الإشراقة عبر واتساب على الرقم 0552610151. اكتب الخدمة الأقرب، الحي، نوع المكان، والوقت المقترح. تبقى الأسعار والتوفر والموعد مرتبطة بمراجعة التفاصيل ولا تُعرض هنا كوعود ثابتة.`],
  ["خدمات جدة بلهجة واضحة", `نكتب عن خدمات الإشراقة بلغة يفهمها العميل الذي يبحث عن شركة تنظيف منازل بجدة أو شركة صيانة منزلية بجدة أو شركة نقل عفش بجدة. الهدف أن يجد المستخدم الصفحة المناسبة ثم يحصل على إجابة مرتبطة بحالته.`],
  ["تنظيف المنازل والمفروشات", `تشمل خدمات التنظيف موضوعات مثل المنازل والشقق والمجالس والكنب والسجاد والمطابخ. نربط كل موضوع بمحتوى وصورة مناسبين حتى لا تختلط خدمة تنظيف الأثاث مع صيانة المكيفات أو مكافحة الحشرات.`],
  ["صيانة المكيفات والأجهزة المنزلية", `عند الحديث عن صيانة المكيفات أو الأجهزة المنزلية، تركز الإشراقة على وصف العلامة الظاهرة ومكانها ووقت ظهورها، دون تشخيص عن بُعد. هذا يوضح الفرق بين محتوى الشركة المفيد وبين تجربة حلول غير آمنة.`],
  ["نقل العفش وتجهيز المساحة", `في نقل العفش بجدة نهتم بالقطع الحساسة والمداخل والطوابق والمصعد ومواقف التحميل. هذه المعلومات تجعل الحوار مع شركة نقل الأثاث أوضح، وتحافظ على فصل خدمة النقل عن التنظيف أو الصيانة.`],
  ["مكافحة الحشرات وخدمات الخزانات", `تقدم صفحات الإشراقة معلومات تعريفية عن مكافحة الحشرات وتنظيف خزانات المياه مع التأكيد على أن الحالة الفعلية تحتاج مراجعة. نعرض الخدمة بوضوح من دون تشخيص أو تقييمات مزيفة أو ادعاء نتيجة قبل المعاينة.`],
  ["كيف تختار الصفحة المناسبة؟", `ابحث داخل موقع الإشراقة باسم الخدمة والمدينة، مثل شركة تنظيف بجدة أو شركة صيانة مكيفات بجدة أو تنظيف أفران بجدة. ستجد صفحة تعريفية ومقالًا مرتبطًا وصورًا بديلة تصف الموضوع، ثم يمكنك فتح الحجز أو واتساب.`],
  ["المحتوى هنا عن الشركة لا عن وصفات منزلية", `هذا المقال يعرّف بخدمات شركة الإشراقة وطريقة التواصل ونطاق الموضوع، وليس بديلًا عن فني أو وصفات منزلية. إذا كانت لديك حالة خاصة، اذكرها للفريق بدل الاعتماد على نص عام لا يصف مكانك.`],
  ["كلمات يبحث بها سكان جدة", `قد يصل الزائر إلى هذه الصفحة عبر عبارات مثل ${focus} في جدة، شركة الإشراقة، خدمات منزلية بجدة، أو حجز خدمة منزلية عبر واتساب. نستخدم هذه العبارات في سياق طبيعي يشرح الخدمة بدل تكرارها بلا فائدة.`],
  ["لماذا نترك التفاصيل للمراجعة؟", `لا تتشابه المنازل والأجهزة والمساحات، لذلك لا تعلن الإشراقة سعرًا أو مدة أو توفرًا ثابتًا من دون معرفة التفاصيل. المراجعة قبل الموعد تحمي توقعات العميل وتساعد الفريق على الرد بما يناسب الحالة الفعلية.`],
  ["ابدأ مع شركة الإشراقة اليوم", `إذا كنت في ${place} وتبحث عن ${focus}، أرسل وصفًا قصيرًا عبر واتساب إلى شركة الإشراقة. ${note} نراجع طلبك ونوضح الخطوة التالية بحسب المعلومات المتاحة، مع الحفاظ على وضوح التواصل واحترام وقتك.`],
  ["خلاصة خدمات الإشراقة", `الإشراقة شركة خدمات منزلية في جدة تجمع محتوى واضحًا عن التنظيف والصيانة ونقل العفش والخدمات المرتبطة بالمنزل. اختر الصفحة الأقرب لاحتياجك، اذكر الحي ونوع المكان، ثم ابدأ تواصلًا مباشرًا على الرقم 0552610151.`],
];

const editorialAdditions = {
  home: [
    ["كيف تقارن العرض قبل تأكيد الخدمة", "عند التواصل بشأن تنظيف المنزل، لا تجعل المقارنة مقتصرة على عنوان الخدمة. اذكر المساحات التي تريد العناية بها، ونوع الأسطح أو المفروشات الحساسة، وما إذا كانت هناك مناسبة أو وقت محدد. ثم اطلب توضيح ما يشمله الترتيب وما يحتاج مراجعة إضافية. بهذه الطريقة يصبح الحوار مبنيًا على احتياج المكان بدل عبارات عامة أو توقعات غير مكتوبة."],
    ["المواد والشفافية من البداية", "اسأل عن أسلوب التعامل مع السطح أو القماش الذي يقلقك، ولا تستخدم خلطات غير معروفة في محاولة سريعة قبل موعد الخدمة. التوضيح المبكر لنوع البقعة أو الخامة يساعد على اختيار خطوة أكثر ملاءمة. كما أن تحديد ما تحتاجه بوضوح قبل البدء أفضل من افتراض أن جميع المساحات تتطلب الإجراء نفسه."],
  ],
  ac: [
    ["التنظيف الدوري لا يساوي إصلاح العطل", "العناية الروتينية بالتكييف قد تشمل ملاحظات ظاهرة مثل تدفق الهواء أو تراكم الغبار في الأجزاء المتاحة، لكنها لا تحل محل فحص فني عندما تظهر رائحة احتراق أو صوت غير معتاد أو ضعف مستمر في التبريد. اذكر العرض كما تلاحظه، ومتى بدأ، وأي تغيير حدث قبله؛ فهذه التفاصيل تساعد على توجيه طلبك بطريقة أكثر مسؤولية."],
    ["تجنب الخطوات التي ترفع المخاطرة", "لا تفتح الأجزاء الكهربائية أو الداخلية بنفسك، ولا تستخدم سوائل أو أدوات قد تصل إلى مكونات حساسة. الأفضل هو إيقاف المحاولات الارتجالية عند ظهور علامة مقلقة وشرحها في رسالة منظمة. هذا يحمي الجهاز والمكان، ويجعل التنسيق مع المختصين مبنيًا على وصف قابل للمراجعة بدل التخمين."],
  ],
  furniture: [
    ["افصل أعمال النقل عن ترتيب المساحة", "قد يكون نقل العفش فرصة لإعادة ترتيب المساحة، لكنه يحتاج وصفًا مختلفًا عن طلب التنظيف. ابدأ بالقطع الكبيرة أو الحساسة، ثم وضح المداخل والطوابق والمصعد ومواقف التحميل. أما العناية اللاحقة بالمكان فتُذكر كاحتياج مستقل حتى تبقى الخطوات واضحة ولا تختلط تفاصيل النقل مع أعمال أخرى."],
  ],
  kitchen: [
    ["الدهون المتراكمة تحتاج تدرجًا", "ابدأ بتحديد المنطقة: حول الموقد، داخل الفرن، الخزائن، أو سطح معين. لا تخلط منتجات التنظيف، ولا تستخدم أدوات خشنة على خامة لا تعرف قدرتها على التحمل. الوصف الواضح لنوع السطح وموضع التراكم يساعد على اقتراح طريقة عناية أكثر ملاءمة ويقلل التجربة العشوائية التي قد تترك أثرًا غير مرغوب فيه."],
    ["رتّب الروتين بحسب الاستخدام", "المطبخ لا يحتاج إلى جلسة مرهقة كل يوم. خصص متابعة خفيفة للأماكن كثيرة الاستخدام، واترك الأعمال الأعمق للوقت الذي تتراكم فيه الحاجة فعليًا. هذا التقسيم يجعل العناية أسهل، ويعطيك صورة أدق عما تريد طلبه عندما تحتاج دعمًا متخصصًا في جهاز أو سطح أو مساحة بعينها."],
  ],
} satisfies Record<string, readonly ArticleSection[]>;

const localServiceGuidance = {
  cleaning: [
    ["رتّب جولة المكان قبل طلب التنظيف", "في طلب تنظيف المنزل، تساعدك جولة قصيرة في المكان على تسمية الغرف أو الأسطح التي تحتاج الأولوية، مثل المطبخ أو دورة المياه أو المفروشات. اذكر ما إذا كان هدفك عناية دورية أو تنظيفًا أعمق بعد مناسبة أو انتقال، واذكر أي خامة حساسة بدل تجربة مواد غير معروفة عليها. بهذه التفاصيل يصبح طلبك أقرب إلى احتياج المكان الفعلي."],
  ],
  "ac-maintenance": [
    ["دوّن علامة التكييف كما ظهرت", "قبل طلب فحص أو صيانة التكييف، سجّل الملاحظة البارزة كما تراها: ضعف في التبريد، تغير في تدفق الهواء، صوت غير معتاد، أو رائحة مقلقة. لا يلزمك تشخيص سبب المشكلة أو فتح الجهاز؛ يكفي وصف وقت ظهورها ونوع المكيف إن كان معروفًا. هذا الوصف يساعد على بدء تنسيق مسؤول ويقلل المحاولات الارتجالية غير الآمنة."],
  ],
  moving: [
    ["افصل قائمة القطع الحساسة عن بقية النقل", "رتّب قائمة قصيرة بالقطع الكبيرة أو القابلة للكسر أو التي تحتاج تغليفًا خاصًا، ثم اذكر الطابق والمصعد والمداخل وموقف التحميل إن وُجد. لا تحتاج إلى تقدير أوزان أو أحجام بدقة؛ الصور أو الوصف الواضح للقطع الاستثنائية يكفيان لبدء نقاش منظم. وأبقِ الوثائق والأدوية والأغراض الشخصية الصغيرة معك قبل يوم النقل."],
  ],
  "kitchen-cleaning": [
    ["حدّد السطح أو الجهاز قبل اختيار طريقة العناية", "عند طلب تنظيف المطبخ، اذكر إن كانت الأولوية للفرن أو حول الموقد أو الخزائن أو سطح محدد، وما إذا كانت هناك دهون متراكمة أو خامة حساسة. تجنب خلط المنتجات أو استعمال أدوات خشنة على سطح لا تعرف مدى تحمله. الوصف المبكر يقلل التخمين ويجعل الخطوة التالية مناسبة لنوع المنطقة بدل التعامل مع المطبخ كله بالطريقة نفسها."],
  ],
  "home-services": [
    ["قسّم الاحتياج المنزلي إلى ملاحظات قابلة للمتابعة", "إذا كان لديك أكثر من احتياج منزلي، ابدأ بما يمنع الاستخدام الطبيعي للمكان أو يحتاج انتباهًا أقرب، ثم اذكر بقية الملاحظات في نقاط قصيرة. أرفق وصفًا أو صورة لما يمكن رؤيته، مع التنبيه إلى أي مساحة خاصة أو صعوبة وصول. هذا التنظيم لا يضمن نتيجة أو موعدًا، لكنه يجعل التواصل الأول أوضح وأسهل للمراجعة."],
  ],
} satisfies Record<string, readonly ArticleSection[]>;

const mainArticles: readonly ArticleEntry[] = [
  { slug: "home-cleaning-guide", title: "شركة الإشراقة لتنظيف المنازل بجدة", intro: "تعرف على خدمات شركة الإشراقة لتنظيف المنازل والشقق والمجالس والمفروشات في جدة، وكيف تبدأ تواصلك عبر واتساب.", category: "دليل رئيسي", image: serviceMedia.cleaning.image, imageAlt: serviceMedia.cleaning.alt, shareImage: articleShareImages["home-cleaning-guide"], keywords: ["شركة تنظيف بجدة", "تنظيف منازل جدة", "تنظيف مجالس", "شركة الإشراقة"], sections: [...longGuideSections("جدة", "تنظيف المنازل", "اكتب الحي ونوع المكان والمساحات التي تريد العناية بها.") , ...editorialAdditions.home] },
  { slug: "ac-maintenance-guide", title: "شركة الإشراقة لصيانة المكيفات بجدة", intro: "تعرف على مسار صيانة وفحص المكيفات مع شركة الإشراقة في جدة، من وصف الملاحظة إلى التواصل المباشر دون تشخيص عشوائي.", category: "دليل رئيسي", image: serviceMedia.ac.image, imageAlt: serviceMedia.ac.alt, shareImage: articleShareImages["ac-maintenance-guide"], keywords: ["شركة صيانة مكيفات بجدة", "صيانة تكييف جدة", "فحص مكيف", "شركة الإشراقة"], sections: [...longGuideSections("جدة", "صيانة المكيفات", "اكتب نوع المكيف والعرض الملحوظ والحي قبل التواصل."), ...editorialAdditions.ac] },
  { slug: "furniture-moving-guide", title: "شركة الإشراقة لنقل العفش والأثاث بجدة", intro: "تعرف على خدمة نقل العفش والأثاث في جدة من الإشراقة، مع عناية بالقطع الحساسة والمداخل والطوابق ومواقف التحميل.", category: "دليل رئيسي", image: "/manus-storage/public/async-images/hcLQ0fhYLJi6yLFjuR9f5k/image-3.webp", imageAlt: "أثاث منزلي مغلف وصناديق مرتبة ضمن خدمة نقل العفش في جدة", shareImage: articleShareImages["furniture-moving-guide"], keywords: ["شركة نقل عفش بجدة", "نقل أثاث جدة", "تغليف أثاث", "شركة الإشراقة"], sections: [...longGuideSections("جدة", "نقل العفش", "اذكر القطع الحساسة والطابق والمصعد ومواقف التحميل إن وجدت."), ...editorialAdditions.furniture] },
  { slug: "kitchen-care-guide", title: "شركة الإشراقة لتنظيف المطابخ والأفران بجدة", intro: "تعرف على خدمات تنظيف المطابخ والأفران والموقد من الإشراقة في جدة، بصور ومحتوى مرتبطين بالخدمة وبداية واضحة للتواصل.", category: "دليل رئيسي", image: "/manus-storage/public/async-images/hcLQ0fhYLJi6yLFjuR9f5k/image-4.webp", imageAlt: "فرن غاز ومطبخ نظيفان ضمن خدمة تنظيف المطابخ في جدة", shareImage: articleShareImages["kitchen-care-guide"], keywords: ["تنظيف مطابخ جدة", "تنظيف أفران بجدة", "تنظيف دهون", "شركة الإشراقة"], sections: [...longGuideSections("جدة", "تنظيف المطابخ والأفران", "اكتب نوع الجهاز والمنطقة التي تحتاج العناية بها قبل التواصل."), ...editorialAdditions.kitchen] },
  { slug: "apartment-cleaning-guide", title: "شركة الإشراقة لتنظيف الشقق بجدة", intro: "تعرف على خدمة تنظيف الشقق والمنازل في جدة من الإشراقة، مع ربط الصفحة بنوع المساحة وأولويات العميل.", category: "دليل رئيسي", image: serviceMedia.cleaning.image, imageAlt: serviceMedia.cleaning.alt, shareImage: articleShareImages["home-cleaning-guide"], keywords: ["شركة تنظيف شقق بجدة", "تنظيف شقق جدة", "تنظيف عميق", "شركة الإشراقة"], sections: longGuideSections("جدة", "تنظيف الشقق", "اذكر عدد الغرف والمساحات الأكثر استخدامًا عند التواصل.") },
  { slug: "majlis-cleaning-guide", title: "شركة الإشراقة لتنظيف المجالس والكنب بجدة", intro: "تعرف على خدمات تنظيف المجالس والكنب والمفروشات في جدة مع صورة مرتبطة بالعناية بالأثاث ونص واضح عن الشركة.", category: "دليل رئيسي", image: serviceMedia.floorCleaning.image, imageAlt: serviceMedia.floorCleaning.alt, shareImage: articleShareImages["home-cleaning-guide"], keywords: ["تنظيف مجالس بجدة", "شركة تنظيف كنب", "تنظيف مفروشات جدة", "شركة الإشراقة"], sections: longGuideSections("جدة", "تنظيف المجالس والكنب", "اذكر نوع القماش وحجم المجلس وما يحتاج أولوية.") },
  { slug: "carpet-cleaning-guide", title: "شركة الإشراقة لغسيل السجاد والمفروشات بجدة", intro: "تعرف على مسار غسيل السجاد والعناية بالمفروشات في جدة من الإشراقة، مع وصف يساعدك على اختيار الخدمة الأقرب.", category: "دليل رئيسي", image: serviceMedia.floorCleaning.image, imageAlt: serviceMedia.floorCleaning.alt, shareImage: articleShareImages["home-cleaning-guide"], keywords: ["غسيل سجاد بجدة", "تنظيف سجاد جدة", "تنظيف مفروشات", "شركة الإشراقة"], sections: longGuideSections("جدة", "غسيل السجاد والمفروشات", "اذكر عدد القطع ومقاسها ونوع الألياف إن كان معروفًا.") },
  { slug: "tank-cleaning-guide", title: "شركة الإشراقة لتنظيف خزانات المياه بجدة", intro: "تعرف على خدمة تنظيف خزانات المياه في جدة من الإشراقة، مع معلومات تعريفية عن المكان والوصول وبداية التواصل.", category: "دليل رئيسي", image: serviceMedia.tank.image, imageAlt: serviceMedia.tank.alt, shareImage: `https://al-eshraqa.co${serviceMedia.tank.image}`, keywords: ["شركة تنظيف خزانات بجدة", "غسيل خزانات مياه", "تنظيف خزان جدة", "شركة الإشراقة"], sections: longGuideSections("جدة", "تنظيف خزانات المياه", "اذكر موقع الخزان ونوعه وطريقة الوصول إليه عند التواصل.") },
  { slug: "pest-control-guide", title: "شركة الإشراقة لمكافحة الحشرات بجدة", intro: "تعرف على خدمة مكافحة الحشرات المنزلية في جدة من الإشراقة، مع محتوى مسؤول يوضح نطاق الخدمة دون تشخيص أو وعود مسبقة.", category: "دليل رئيسي", image: serviceMedia.pestControl.image, imageAlt: serviceMedia.pestControl.alt, shareImage: "https://al-eshraqa.co/manus-storage/public/async-images/hcLQ0fhYLJi6yLFjuR9f5k/image-5.webp", keywords: ["شركة مكافحة حشرات بجدة", "مكافحة حشرات منزلية", "رش حشرات جدة", "شركة الإشراقة"], sections: longGuideSections("جدة", "مكافحة الحشرات", "اذكر المكان الذي تظهر فيه الملاحظة ووقت تكرارها عند التواصل.") },
];

const serviceFocusArticles: readonly ArticleEntry[] = [
  { slug: "home-cleaning-service-saudi-arabia", title: "شركة الإشراقة لخدمات تنظيف المنازل بجدة", intro: "صفحة تعريفية بخدمة تنظيف المنازل والشقق والمفروشات في جدة من شركة الإشراقة وطرق بدء التواصل.", category: "دليل رئيسي", image: serviceMedia.cleaning.image, imageAlt: serviceMedia.cleaning.alt, shareImage: articleShareImages["home-cleaning-guide"], keywords: ["شركة تنظيف منازل بجدة", "تنظيف منازل جدة", "خدمات تنظيف", "الإشراقة"], sections: longGuideSections("جدة", "تنظيف المنازل", "اذكر نوع المساحة والحي وأولويات العناية.") },
  { slug: "ac-maintenance-service-saudi-arabia", title: "شركة الإشراقة لصيانة مكيفات جدة", intro: "صفحة تعريفية بخدمات فحص وصيانة المكيفات في جدة من شركة الإشراقة، مع بداية تواصل واضحة.", category: "دليل رئيسي", image: serviceMedia.ac.image, imageAlt: serviceMedia.ac.alt, shareImage: articleShareImages["ac-maintenance-guide"], keywords: ["شركة صيانة مكيفات بجدة", "صيانة مكيفات جدة", "فحص تكييف", "الإشراقة"], sections: longGuideSections("جدة", "صيانة المكيفات", "اكتب نوع المكيف والعرض الملحوظ والحي.") },
  { slug: "furniture-moving-service-saudi-arabia", title: "شركة الإشراقة لنقل العفش بجدة", intro: "صفحة تعريفية بخدمة نقل العفش والأثاث في جدة من شركة الإشراقة، مع اهتمام بالتغليف والوصول والقطع الحساسة.", category: "دليل رئيسي", image: "/manus-storage/public/async-images/hcLQ0fhYLJi6yLFjuR9f5k/image-3.webp", imageAlt: "أثاث مغلف وصناديق مرتبة ضمن خدمة نقل العفش في جدة", shareImage: articleShareImages["furniture-moving-guide"], keywords: ["شركة نقل عفش بجدة", "نقل أثاث جدة", "تغليف عفش", "الإشراقة"], sections: longGuideSections("جدة", "نقل العفش", "اذكر القطع الحساسة والطابق والمصعد.") },
];

const localCities = [["جدة", "jeddah"]] as const;
const localServices = [
  { focus: "تنظيف المنزل", title: (city: string) => `شركة تنظيف في ${city}`, slugPrefix: "cleaning" },
  { focus: "صيانة المكيفات", title: (city: string) => `شركة صيانة مكيفات ${city}`, slugPrefix: "ac-maintenance" },
  { focus: "نقل العفش", title: (city: string) => `شركة نقل عفش ${city}`, slugPrefix: "moving" },
  { focus: "تنظيف المطابخ", title: (city: string) => `شركة تنظيف مطابخ ${city}`, slugPrefix: "kitchen-cleaning" },
  { focus: "الخدمات المنزلية", title: (city: string) => `شركة خدمات منزلية ${city}`, slugPrefix: "home-services" },
] as const;
const localServiceOverrides: Readonly<Record<string, number>> = {};
const priorityLocalTitles: Readonly<Record<string, string>> = { jeddah: "شركة تنظيف بجدة" };
  const localArticleVisuals: Readonly<Record<string, { readonly src: string; readonly alt: string }>> = {
  jeddah: { src: serviceMedia.cleaning.image, alt: serviceMedia.cleaning.alt },
};
const localArticleServiceVisuals = {
  cleaning: { src: serviceMedia.cleaning.image, alt: serviceMedia.cleaning.alt },
  "ac-maintenance": { src: serviceMedia.ac.image, alt: serviceMedia.ac.alt },
  moving: { src: serviceMedia.floorCleaning.image, alt: serviceMedia.floorCleaning.alt },
  "kitchen-cleaning": { src: serviceMedia.floorCleaning.image, alt: serviceMedia.floorCleaning.alt },
  "home-services": { src: serviceMedia.cleaning.image, alt: serviceMedia.cleaning.alt },
} as const;
const localArticleServicePageSlugs: Readonly<Record<(typeof localServices)[number]["slugPrefix"], string>> = {
  cleaning: "home-cleaning",
  "ac-maintenance": "ac-maintenance",
  moving: "furniture-moving",
  "kitchen-cleaning": "home-cleaning",
  "home-services": "home-maintenance",
};

const localArticleEntries: ArticleEntry[] = localCities.map(([city, slug], index) => {
  const service = localServices[localServiceOverrides[slug] ?? index % localServices.length];
  const focus = service.focus;
  const title = priorityLocalTitles[slug] ?? service.title(city);
  const visual = localArticleVisuals[slug] ?? localArticleServiceVisuals[service.slugPrefix];
  return {
    slug: `${service.slugPrefix}-${slug}`,
    title,
    intro: `تعرف على خدمة ${focus} من شركة الإشراقة في ${city}: نطاق الخدمة، الصورة المرتبطة بها، وطريقة بدء التواصل عبر واتساب.`,
    category: "دليل محلي",
    image: visual.src,
    imageAlt: visual.alt,
    shareImage: `https://al-eshraqa.co${visual.src}`,
    keywords: [`${focus} ${city}`, title, `خدمات ${city}`, "شركة الإشراقة", "حجز واتساب"],
    sections: [...longGuideSections(city, focus, `في ${city}، ابدأ دائمًا بذكر الحي والعنوان التقريبي وطريقة الوصول المناسبة.`), ...localServiceGuidance[service.slugPrefix]],
    localServiceSlug: localArticleServicePageSlugs[service.slugPrefix],
    localCitySlug: slug,
  };
});

export const articleEntries: readonly ArticleEntry[] = [...mainArticles, ...serviceFocusArticles, ...localArticleEntries];
export const legacyArticleSlugAliases: Readonly<Record<string, string>> = Object.fromEntries(localCities.flatMap(([, citySlug], index) => {
  const service = localServices[localServiceOverrides[citySlug] ?? index % localServices.length];
  const canonicalSlug = `${service.slugPrefix}-${citySlug}`;
  return [
    [`cleaning-homes-${citySlug}`, canonicalSlug],
    [`${citySlug}-service-guide`, canonicalSlug],
    [citySlug, canonicalSlug],
    [`${canonicalSlug}-service-guide`, canonicalSlug],
  ];
}));

export function resolveLegacyArticleSlug(slug: string) {
  return legacyArticleSlugAliases[slug] ?? slug;
}

export function getRelatedLocalServicePage(article: ArticleEntry) {
  if (!article.localServiceSlug || !article.localCitySlug) return undefined;
  return getLocalServicePage(article.localServiceSlug, article.localCitySlug);
}

export default function ArticleDetailPage() {
  const [, params] = useRoute("/articles/:slug");
  const [, navigate] = useLocation();
  const requestedSlug = params?.slug;
  const resolvedSlug = requestedSlug ? resolveLegacyArticleSlug(requestedSlug) : undefined;
  const article = articleEntries.find((entry) => entry.slug === resolvedSlug);
  const { openShare } = useSiteShare();
  React.useEffect(() => {
    if (requestedSlug && requestedSlug !== resolvedSlug) navigate(`/articles/${resolvedSlug}`, { replace: true });
  }, [navigate, requestedSlug, resolvedSlug]);
  if (!article) return <SiteShell><main className="article-detail" dir="rtl"><div className="shell"><h1>المقال غير متاح</h1><Link href="/articles" className="button">العودة إلى المقالات <ArrowLeft size={16} /></Link></div></main></SiteShell>;
  const articleUrl = `https://al-eshraqa.co/articles/${article.slug}`;
  const relatedArticles = articleEntries.filter((entry) => entry.slug !== article.slug && (entry.category === article.category || entry.keywords.some((keyword) => article.keywords.includes(keyword)))).slice(0, 3);
  const relatedLocalService = getRelatedLocalServicePage(article);
  const articleTone = (articleEntries.indexOf(article) % 5) + 1;
  return <SiteShell>
    <PageMeta title={article.title} description={article.intro} keywords={[...article.keywords, "شركة الإشراقة"]} path={`/articles/${article.slug}`} image={article.shareImage} imageAlt={`بطاقة مشاركة لمقال ${article.title}`} ogType="article" />
    <ArticleStructuredData article={article} />
    <main className={`article-detail article-tone-${articleTone}`} dir="rtl">
      <header className="article-hero"><div className="shell article-hero-copy"><Breadcrumb className="seo-breadcrumbs"><BreadcrumbList><BreadcrumbItem><BreadcrumbLink asChild><Link href="/">الرئيسية</Link></BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator /><BreadcrumbItem><BreadcrumbLink asChild><Link href="/articles">المقالات</Link></BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator /><BreadcrumbItem><BreadcrumbPage>{article.title}</BreadcrumbPage></BreadcrumbItem></BreadcrumbList></Breadcrumb><div className="article-hero-nav"><Link href="/articles" className="back-link">كل المقالات <ArrowLeft size={15} /></Link><span className="article-hero-count">دليل {String(articleEntries.indexOf(article) + 1).padStart(2, "0")}</span></div><span className="eyebrow"><i /> قراءة إرشادية من الإشراقة</span><h1>{article.title}</h1><p>{article.intro}</p><div className="article-hero-meta"><span>{article.sections.length} محطة في هذا الدليل</span><span>قراءة مرتبة خطوة بخطوة</span></div><div className="article-keywords" aria-label="موضوعات المقال">{article.keywords.map((keyword) => <span key={keyword}>{keyword}</span>)}</div></div></header>
      <article className="section article-reading-section"><div className="shell article-reader-layout"><aside className="article-reading-index" aria-label="فهرس المقال"><div className="article-reading-index-sticky"><span className="article-reading-index-label">داخل الدليل</span><strong>خط سير القراءة</strong><ol>{article.sections.map(([heading], index) => <li key={heading}><a href={`#article-section-${index + 1}`}><span>{String(index + 1).padStart(2, "0")}</span>{heading}</a></li>)}</ol><Link href="/articles" className="article-index-back">العودة إلى المكتبة <ArrowLeft size={14} /></Link></div></aside><div className="article-prose"><div className="article-prose-rule" aria-hidden="true"><span>01</span><i /></div>{article.serviceVideo ? <section className="article-service-video" aria-label="فيديو من واقع الخدمة"><ServiceVideo title={article.serviceVideo.title} description={article.serviceVideo.description} src={article.serviceVideo.src} /></section> : null}{article.sections.map(([heading, body], index) => <section className="article-reading-step" id={`article-section-${index + 1}`} key={heading}><div className="article-reading-step-index">{String(index + 1).padStart(2, "0")}</div><div><span className="article-reading-step-kicker">محطة {index + 1}</span><h2>{heading}</h2><p>{body}</p></div></section>)}<aside className="article-next-step"><Sparkles size={22} /><div><span>الخطوة التالية</span><strong>هل تحتاج ترتيب احتياجك؟</strong><p>يمكنك سؤال مساعد الإشراقة عن هذه المقالة أو فتح واتساب لشرح احتياجك.</p></div><Link href="/customer-service" className="text-link">اسأل المساعد <ArrowLeft size={15} /></Link></aside><section className="article-feedback-hub" id="comments" aria-label="تقييم وتعليقات المقال"><div className="article-feedback-heading"><span>مساحة الحوار</span><h2>هل كان هذا الدليل مفيدًا لك؟</h2><p>شارك تقييمك أو اترك ملاحظة تساعد على تحسين القراءة للزوار القادمين.</p></div><ArticleRating articleTitle={article.title} pageKey={article.slug} /><ArticleComments pageKey={article.slug} showLinkedRating={false} sectionId="comments" showSortControls /></section>{relatedLocalService ? <section className="article-related article-related-service" aria-label={`دليل ${relatedLocalService.serviceName} في ${relatedLocalService.cityName}`}><span className="article-related-label">مسار مرتبط بمكانك</span><h2>دليل الخدمة في مدينتك</h2><div><Link href={getLocalServicePagePath(relatedLocalService.serviceSlug, relatedLocalService.citySlug)}>{relatedLocalService.title} <ArrowLeft size={15} /></Link></div></section> : null}<section className="article-related" aria-label="مقالات ذات صلة"><span className="article-related-label">واصل القراءة</span><h2>اقرأ أيضًا من أدلة الإشراقة</h2><div>{relatedArticles.map((related) => <Link href={`/articles/${related.slug}`} key={related.title}>{related.title} <ArrowLeft size={15} /></Link>)}</div></section><div className="article-actions"><button className="article-share-button article-share-more" type="button" onClick={() => openShare({ title: article.title, description: article.intro, url: articleUrl })} aria-label="مشاركة المقال"><Share2 size={18} /><span>مشاركة المقال</span></button></div><button className="article-scroll-top" type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="العودة إلى أعلى المقال"><ChevronUp size={20} /> العودة إلى أعلى المقال</button></div></div></article>
    </main>
  </SiteShell>;
}
