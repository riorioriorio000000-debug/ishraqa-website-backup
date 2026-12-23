// توسيع الشريط المتحرك والكلمات المفتاحية لمدينتي جدة والطائف
// الأحجام والألوان تتغير من صفحة إلى أخرى (بذرة عشوائية ثابتة لكل صفحة)

export const CITIES = [
  { name: "جدة", prep: "بجدة" },
  { name: "الطائف", prep: "بالطائف" },
];

export const KEYWORDS = [
  "تنظيف مكيفات",
  "صيانة مكيفات",
  "تنظيف",
  "صيانة",
  "تنظيف أفران غاز",
  "صيانة أفران غاز",
  "غسل سجاد",
  "نقل عفش",
  "تركيب موكيت",
  "تسليك مجاري",
  "تنظيف كنب ومجالس",
  "تنظيف خزانات",
  "تنظيف منازل",
  "مكافحة حشرات",
  "عزل أسطح",
];

// ألوان بتباين جيد على كل خلفية
const PALETTES = {
  light: ["#0b1d3a", "#12305f", "#1d4a8f", "#0f2a52", "#163a75", "#244f96"],
  blue: ["#ffffff", "#0b1d3a", "#f2f7ff", "#102a52", "#e6f0ff", "#08142b"],
};

function seeded(seed) {
  let s = 2166136261;
  for (const ch of seed) s = Math.imul(s ^ ch.charCodeAt(0), 16777619) >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function shuffle(arr, rnd) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// كل كلمة × كل مدينة مرة واحدة
function phrases() {
  const list = [];
  for (const kw of KEYWORDS)
    for (const c of CITIES) list.push(`شركة ${kw} ${c.prep}`);
  return list;
}

function styleItems(list, rnd, palette) {
  return list.map((t) => ({
    t,
    size: (0.8 + rnd() * 0.6).toFixed(2), // 0.80em – 1.40em
    color: palette[Math.floor(rnd() * palette.length)],
  }));
}

// النسخة الأولى نص حقيقي، أما النسختان المكررتان (لحلقة الحركة فقط) فتُرسمان بـ CSS من خاصية data-t
// فلا يتكرر النص نفسه في محتوى الصفحة ولا يُحسب حشواً بالكلمات
function marqueeSpans(items, ghostOnly = false) {
  const real = ghostOnly ? "" : items.map((i) => `<span style="font-size:${i.size}em;color:${i.color}">${i.t}</span>`).join("");
  const ghost = items.map((i) => `<span data-t="${i.t}" style="font-size:${i.size}em;color:${i.color}"></span>`).join("");
  return ghostOnly ? ghost + ghost + ghost : real + ghost + ghost;
}
export const GHOST_CSS = ".xm span[data-t]::before{content:attr(data-t)}";

// يبني شريطاً: الوحدة الأساسية مكررة 3 مرات ليعمل data-k="3" بتكرار سلس
export function buildMarquee(seed, variant = "") {
  const rnd = seeded(`${seed}|${variant}`);
  const palette = variant === "r" ? PALETTES.blue : PALETTES.light;
  const unit = marqueeSpans(styleItems(shuffle(phrases(), rnd), rnd, palette), variant === "r");
  return `<div class="xm ${variant}" aria-hidden="true"><div data-k="3">${unit}</div></div>`;
}

// يستبدل الأشرطة الموجودة، ويضيف شريطين للصفحات التي لا تحتوي أيّاً منها (المقالات)
export function expandMarquees(html, seed, { forceInject = false } = {}) {
  let count = 0;
  html = html.replace(/<div class="xm( r)?" aria-hidden="true"><div data-k="3">[\s\S]*?<\/div><\/div>/g, (_, r) =>
    buildMarquee(seed + count++, r ? "r" : ""),
  );
  if (count === 0 && forceInject && html.includes("</main>")) {
    html = html.replace("</main>", `${buildMarquee(seed, "")}${buildMarquee(seed, "r")}</main>`);
  }
  return html;
}

// قوائم الكلمات داخل بطاقات المقالات
export function expandKeywordLists(html, seed) {
  const rnd = seeded(`${seed}|kw`);
  return html.replace(/<ul class="ac-kw">[\s\S]*?<\/ul>/g, () => {
    const items = shuffle(phrases(), rnd)
      .map((t) => {
        const size = (0.5 + rnd() * 0.2).toFixed(2); // 0.50rem – 0.70rem (أصغر من قبل)
        const color = PALETTES.light[Math.floor(rnd() * PALETTES.light.length)];
        // بدون إطار دائري ولا حشوة
        return `<li style="font-size:${size}rem;color:${color};border:0;border-radius:0;padding:0">${t}</li>`;
      })
      .join("");
    return `<ul class="ac-kw">${items}</ul>`;
  });
}

// قائمة كلمات بحثية لبطاقة مقال: كل كلمة بحجم ولون مختلف، بلا إطار (بذرة ثابتة لكل مقال)
export function keywordListHtml(items, seed) {
  const rnd = seeded(`${seed}|card`);
  const lis = shuffle(items, rnd)
    .map((t) => {
      const size = (0.5 + rnd() * 0.2).toFixed(2);
      const color = PALETTES.light[Math.floor(rnd() * PALETTES.light.length)];
      return `<li style="font-size:${size}rem;color:${color};border:0;border-radius:0;padding:0">${t}</li>`;
    })
    .join("");
  return `<ul class="ac-kw">${lis}</ul>`;
}

// شريط متحرك بكلمات المقال نفسه داخل النص
export function buildArticleMarquee(keywords, seed, variant = "") {
  const rnd = seeded(`${seed}|am`);
  const unit = marqueeSpans(styleItems(shuffle(keywords, rnd), rnd, variant === "r" ? PALETTES.blue : PALETTES.light), variant === "r");
  return `<div class="xm ${variant}" aria-hidden="true"><div data-k="3">${unit}</div></div>`;
}

// يضبط عدد العبارات الظاهرة (النص الحقيقي) في أشرطة الصفحة ليقع بين الحد الأدنى والأعلى، بلا تكرار:
// يحذف المكرر من النص الحقيقي (تبقى نسخه المرسومة بـ CSS)، ثم يضيف صيغ بحث حقيقية (أفضل/فني/سعر + الخدمة + المدينة)
export function normalizeRealCount(html, seed, { min = 50, max = 65 } = {}) {
  const re = /<div class="xm( r| )?" aria-hidden="true"><div data-k="3">([\s\S]*?)<\/div><\/div>/g;
  const realOf = (inner) => [...inner.matchAll(/<span style="font-size[^>]*>([^<]+)<\/span>/g)].map((m) => m[1]);
  const ms = [...html.matchAll(re)].map((m) => ({ m, real: realOf(m[2]), r: (m[1] || "").includes("r") }));
  const vis = ms.filter((x) => x.real.length > 0 && !x.r);
  if (!vis.length) return html;
  const rnd = seeded(`${seed}|norm`);
  const seen = new Set();
  const lists = vis.map((x) => x.real.filter((t) => (seen.has(t) ? false : seen.add(t))));
  let total = lists.reduce((n, l) => n + l.length, 0);
  const target = min + 3 + Math.floor(rnd() * Math.max(1, max - min - 5));
  if (total < min || total > max) {
    if (total < min) {
      const pool = [];
      for (const kw of KEYWORDS)
        for (const c of CITIES)
          for (const pre of ["أفضل شركة ", "فني ", "سعر "]) pool.push(`${pre}${kw} ${c.prep}`);
      const extras = shuffle(pool, rnd).filter((t) => !seen.has(t)).slice(0, target - total);
      lists[0] = lists[0].concat(extras);
    } else {
      let cut = total - target;
      for (let k = lists.length - 1; k >= 0 && cut > 0; k--) {
        const take = Math.min(cut, Math.max(0, lists[k].length - (k === 0 ? 1 : 0)));
        lists[k] = lists[k].slice(0, lists[k].length - take);
        cut -= take;
      }
    }
  }
  let out = html;
  vis.forEach((x, k) => {
    const pal = PALETTES.light;
    const unit = lists[k].length
      ? marqueeSpans(styleItems(shuffle(lists[k], rnd), rnd, pal))
      : marqueeSpans(styleItems(shuffle(x.real, rnd), rnd, pal), true);
    out = out.replace(x.m[0], () => `<div class="xm " aria-hidden="true"><div data-k="3">${unit}</div></div>`);
  });
  return out;
}
