import { articleShareImages } from "./articleShareImages";
import { getLocalServiceMediaAlt, getLocalServiceMediaImage } from "./serviceMedia";

export type LocalServicePage = {
  readonly serviceSlug: string;
  readonly citySlug: string;
  readonly serviceName: string;
  readonly cityName: string;
  readonly title: string;
  readonly description: string;
  readonly keywords: readonly string[];
  readonly searchPhrases: readonly string[];
  readonly neighbourhoods: readonly string[];
  readonly cityDetail: string;
  readonly serviceDetail: string;
  readonly preparation: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly serviceSteps: readonly { readonly title: string; readonly text: string }[];
  readonly cityTips: readonly string[];
  readonly faq: readonly { readonly question: string; readonly answer: string }[];
};

type CityProfile = {
  readonly name: string;
  readonly slug: string;
  readonly neighbourhoods: readonly string[];
  readonly detail: string;
};

type ServiceProfile = {
  readonly name: string;
  readonly slug: string;
  readonly searchTerm: string;
  readonly detail: string;
  readonly preparation: string;
  readonly extraFaq?: readonly { readonly question: string; readonly answer: string }[];
};

const cities: readonly CityProfile[] = [
  { name: "جدة", slug: "jeddah", neighbourhoods: ["الصفا", "الروضة", "الحمراء", "أبحر الشمالية", "السلامة", "النهضة"], detail: "في جدة تختلف احتياجات المنزل بين الشقق والفلل والأحياء القريبة من الواجهة أو المناطق الداخلية، كما يختلف التنسيق بحسب مداخل المبنى ومواقف المركبات. اذكر الحي والطابق ووجود مصعد أو بوابة، ثم أضف وصفًا موجزًا للمساحة أو القطعة التي تحتاج الخدمة فيها." },
];

const services: readonly ServiceProfile[] = [
  { name: "تنظيف المنازل", slug: "home-cleaning", searchTerm: "تنظيف منازل", detail: "يركز تنظيف المنازل على المساحات التي تحددها أنت، مثل المطبخ ودورات المياه والاستقبال. اذكر الأسطح الحساسة أو المناطق التي تحتاج اهتمامًا أولًا حتى يكون الحوار دقيقًا من البداية.", preparation: "أبعد الأوراق والأدوية والأشياء الشخصية الصغيرة، واكتب الغرف أو الزوايا ذات الأولوية. لا يلزم تجهيز المنزل بالكامل؛ المطلوب فقط توضيح ما لا ترغب في تحريكه أو لمسه." },
  { name: "تنظيف الكنب والمجالس", slug: "sofa-cleaning", searchTerm: "تنظيف كنب ومجالس", detail: "تحتاج الأقمشة والمجالس إلى وصف نوع البقعة أو الاستخدام ومدة ظهور الملاحظة، لأن طريقة العناية تختلف باختلاف القماش وحالة القطعة. تجنب تجربة خلطات غير معروفة قبل شرح الحالة.", preparation: "صوّر القطعة من زاوية توضح موضع البقعة عند الحاجة، وأخبر فريق التنسيق عن نوع القماش أو أي مادة استُخدمت سابقًا. أبعد المخدات الشخصية والقطع القابلة للكسر من المنطقة." },
  { name: "تنظيف الخزانات", slug: "tank-cleaning", searchTerm: "تنظيف خزانات", detail: "تنظيف الخزانات يبدأ بتحديد نوع الخزان وموقعه وسهولة الوصول إليه، مع الانتباه إلى تعليمات السلامة وعدم فتح نقاط لا تعرف طبيعتها. لا يقدم الموقع حكمًا فنيًا قبل مراجعة الحالة.", preparation: "اذكر موقع الخزان وطريقة الوصول العامة وأي ملاحظة ظهرت، ولا تفتح أغطية أو وصلات مجهولة. جهّز مساحة آمنة حول مكان العمل وأبعد الأطفال والحيوانات الأليفة." },
  { name: "الصيانة المنزلية", slug: "home-maintenance", searchTerm: "صيانة منزلية", detail: "تشمل الصيانة المنزلية وصفًا محددًا للملاحظة: أين تظهر، ومتى بدأت، وما الذي يتغير معها. هذا يفرّق بين طلب عام وبين مشكلة يمكن مناقشة مسارها بطريقة مسؤولة.", preparation: "اكتب ما تراه أو تسمعه بصورة مباشرة، مثل تسرب أو مفتاح لا يعمل أو نقطة تحتاج فحصًا. لا تفك أجزاء كهربائية أو سباكة داخلية إذا لم تكن مؤهلًا لذلك." },
  { name: "صيانة التكييفات", slug: "ac-maintenance", searchTerm: "صيانة مكيفات", detail: "في طلبات التكييف، تساعد معلومة نوع الجهاز والمكان ووقت ظهور الملاحظة على فهم السياق. لا تتجاهل رائحة احتراق أو صوتًا غير معتاد، ولا تحاول إصلاح الأجزاء الداخلية بنفسك.", preparation: "دوّن ما إذا كان التبريد تغير أو ظهر صوت أو تسريب، واذكر عدد الوحدات والمناطق المهمة. أزل العوائق البسيطة حول الوحدة الداخلية فقط من دون لمس التوصيلات." },
  { name: "نقل العفش والفك والتركيب", slug: "furniture-moving", searchTerm: "نقل عفش مع الفك والتركيب", detail: "نقل العفش يحتاج قائمة مختصرة بالقطع الكبيرة والمداخل والمصعد والطابق، لأن كل تفصيل يؤثر في ترتيب الحركة والتغليف. احفظ الوثائق والمجوهرات والأدوية بعيدًا عن الصناديق العامة.", preparation: "اكتب القطع التي تحتاج عناية خاصة، وصوّر الممرات أو الدرج عند الحاجة، وراجع موقف التحميل وإجراءات البوابة. لا تضع أغراضًا شخصية مهمة داخل كراتين النقل." },
  { name: "إبادة الحشرات", slug: "pest-control", searchTerm: "مكافحة حشرات", detail: "يبدأ طلب مكافحة الحشرات بوصف النوع أو الأثر الظاهر ومكانه وتكراره، لا بوعود مثل «رش بلا رائحة» قبل تقييم مناسب. يختلف المسار بين ملاحظة في المطبخ أو دورة المياه أو المخزن أو حول فتحات الخدمة، كما تختلف الاحتياطات حسب طبيعة المكان ووجود أطفال أو حيوانات أليفة. يساعد الوصف الدقيق للموقع، ووقت ظهور الملاحظة، وأي إجراء اتُخذ سابقًا على فهم السياق بدل اقتراح حل عام قبل معرفة التفاصيل.", preparation: "حدد الغرف أو الزوايا التي ظهرت فيها الملاحظة، وأخبر فريق التنسيق بوجود أطفال أو حيوانات أليفة أو أشخاص لديهم حساسية تجاه الروائح. لا تخلط مبيدات أو تستخدم مادة غير معروفة قبل فهم التعليمات. أبعد الأطعمة والأواني المكشوفة عن المنطقة المستهدفة، واترك مساحة جيدة التهوية حول نقطة العمل، ولا تفتح عبوات أو فتحات يصعب التعامل معها بأمان.", extraFaq: [{ question: "هل أستخدم مبيدًا منزليًا قبل التواصل؟", answer: "الأفضل وصف ما ظهر أولًا وذكر أي مادة استُخدمت سابقًا. خلط المنتجات أو استخدامها في أماكن مغلقة من دون فهم تعليماتها قد يصعّب تقييم الحالة، خاصة مع وجود أطفال أو حيوانات أليفة." }, { question: "ما المعلومات المفيدة عند إرسال صور للملاحظة؟", answer: "أرسل صورة واضحة للمكان أو الأثر فقط إذا كان ذلك آمنًا ولا يكشف خصوصية المنزل، واذكر الغرفة ووقت ظهور الملاحظة وما إذا كانت تتكرر. لا يحتاج فريق التنسيق إلى صور شخصية أو معلومات حساسة." }] },
  { name: "عزل الأسطح والخزانات", slug: "insulation", searchTerm: "عزل أسطح وخزانات", detail: "تحتاج أعمال العزل إلى معلومات عن موضع السطح أو الخزان ونوع الملاحظة مثل رطوبة أو أثر تسرب، مع الانتباه إلى أن الفحص وتحديد الحل يتطلبان معرفة ميدانية مناسبة.", preparation: "اذكر موضع الأثر وتاريخه التقريبي، وصوّر المنطقة إن كانت الصورة آمنة ولا تكشف معلومات خاصة. لا تصعد إلى سطح غير آمن أو تحاول اختبار التوصيلات بنفسك." },
  { name: "الدهانات", slug: "painting", searchTerm: "دهانات منازل", detail: "في الدهانات، اذكر الغرف والمساحة التقريبية وحالة الجدران والألوان المطلوبة إن وجدت. الوضوح حول التشققات أو الرطوبة يساعد على تجنب افتراض أن الدهان وحده يعالج سببًا يحتاج فحصًا.", preparation: "أزل اللوحات والقطع القريبة من الجدران قدر الإمكان، وحدد اللون أو النتيجة التي تتخيلها. اذكر أي رطوبة أو تقشر بدل تغطيته قبل مراجعته." },
];

export function getLocalServicePagePath(serviceSlug: string, citySlug: string) {
  return `/services/${serviceSlug}/${citySlug}`;
}

function buildTitle(service: ServiceProfile, city: CityProfile) {
  return `${service.searchTerm} بجدة | شركة الإشراقة`;
}

function buildDescription(service: ServiceProfile, city: CityProfile) {
  return `خدمة ${service.searchTerm} بجدة من شركة الإشراقة، مع إرشادات واضحة للطلب وتجهيز المكان والتنسيق عبر واتساب.`;
}

function getServiceSteps(service: ServiceProfile) {
  if (service.slug === "pest-control") {
    return [
      { title: "حدد مكان الملاحظة", text: "اكتب الغرفة أو الزاوية التي ظهر فيها الأثر، وما إذا كان يتكرر في وقت أو مكان محدد داخل المنزل." },
      { title: "اذكر الاحتياطات المهمة", text: "أخبر فريق التنسيق عن وجود أطفال أو حيوانات أليفة أو مواد استُخدمت سابقًا، حتى لا تُعامل الحالة كوصف عام." },
      { title: "جهّز المنطقة بهدوء", text: "أبعد الطعام والأواني المكشوفة واترك مساحة حول النقطة المستهدفة، ثم راجع التعليمات الخاصة بالمكان قبل أي خطوة." },
    ] as const;
  }
  return [
    { title: "صف ما تحتاجه", text: `ابدأ بتحديد المساحة أو القطعة أو الملاحظة التي تريد ترتيبها ضمن خدمة ${service.name}.` },
    { title: "اذكر ما يؤثر في الوصول", text: "يفيد ذكر نوع المكان والطابق ووجود مصعد أو بوابة وأي وقت لا يناسب الزيارة أو التواصل." },
    { title: "ثبّت الأولويات عبر رسالة واحدة", text: "اجمع النقاط الأساسية مع التحضير البسيط حتى يمكن مراجعة الطلب قبل تثبيت توقعات عن الموعد أو المدة أو النتيجة." },
  ] as const;
}

function getCityTips(city: CityProfile) {
  const [firstNeighbourhood, secondNeighbourhood] = city.neighbourhoods;
  return [
    `اذكر الحي بصورة عامة، مثل ${firstNeighbourhood} أو ${secondNeighbourhood}، مع نوع العقار بدلاً من مشاركة عنوان كامل داخل الصفحة.`,
    "وضح إن كان الوصول يحتاج بوابة أو مصعدًا أو تنسيقًا مع إدارة المبنى، ثم اترك التفاصيل الدقيقة للتواصل المباشر عند الحاجة.",
    "حدّد النقاط الأكثر أهمية في البداية، لأن ذلك يساعد على ترتيب المحادثة دون وعد مسبق بتوفر أو موعد أو نتيجة.",
  ] as const;
}

export const localServicePages: readonly LocalServicePage[] = services.flatMap((service) => cities.map((city) => {
  const title = buildTitle(service, city);
  const description = buildDescription(service, city);
  const image = getLocalServiceMediaImage(service.slug) ?? articleShareImages[`${city.slug}-service-guide`] ?? "/media/coverage-map.webp";
  return {
    serviceSlug: service.slug,
    citySlug: city.slug,
    serviceName: service.name,
    cityName: city.name,
    title,
    description,
    keywords: [service.searchTerm, `${service.searchTerm} بجدة`, `شركة ${service.searchTerm} بجدة`, ...city.neighbourhoods.map((neighbourhood) => `${service.searchTerm} ${neighbourhood}`), "شركة الإشراقة"],
    searchPhrases: [
      `${service.searchTerm} بجدة`,
      `شركة ${service.searchTerm} بجدة`,
      `${service.name} في جدة`,
    ],
    neighbourhoods: city.neighbourhoods,
    cityDetail: city.detail,
    serviceDetail: service.detail,
    preparation: service.preparation,
    image,
    imageAlt: `صورة توضح ${service.searchTerm} بجدة دون ظهور أشخاص`,
    serviceSteps: getServiceSteps(service),
    cityTips: getCityTips(city),
    faq: [
      { question: `كيف أرتب طلب ${service.name} في ${city.name}؟`, answer: `ابدأ برسالة تتضمن الحي بصورة عامة، ونوع المكان، والمساحات أو النقاط ذات الأولوية، والوقت المناسب للتواصل. تُراجع الإمكانات بعد معرفة التفاصيل، ولا يعني ذكر المدينة تأكيد توفر أو موعد تلقائي.` },
      { question: `هل تخدمون جميع أحياء ${city.name}؟`, answer: `اذكر الحي وطريقة الوصول عند التواصل. يُراجع نطاق الخدمة وإمكانية الوصول بحسب الطلب والوقت والموقع؛ لذلك لا ينشر الموقع وعدًا عامًا قبل التحقق من التفاصيل الفعلية.` },
      { question: `ما الذي أجهزه قبل ${service.name}؟`, answer: service.preparation },
      ...(service.extraFaq ?? []),
    ],
  };
}));

export const localServiceSlugAliases: Readonly<Record<string, string>> = {
  cleaning: "home-cleaning",
};

export function resolveLocalServiceSlug(serviceSlug: string | undefined) {
  return serviceSlug ? localServiceSlugAliases[serviceSlug] ?? serviceSlug : undefined;
}

export function getLocalServicePage(serviceSlug: string | undefined, citySlug: string | undefined) {
  return localServicePages.find((page) => page.serviceSlug === resolveLocalServiceSlug(serviceSlug) && page.citySlug === citySlug);
}
