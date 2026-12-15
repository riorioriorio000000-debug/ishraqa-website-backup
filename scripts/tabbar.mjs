// شريط تنقل سفلي زجاجي بأسلوب iOS، يظهر على الهاتف فقط (حيث تُخفى روابط القائمة العلوية)
const icon = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const TABS = [
  ["index.html", "الرئيسية", '<path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19z"/><path d="M9.5 20.5V14h5v6.5"/>'],
  ["services.html", "خدماتنا", '<rect x="4" y="4" width="6.6" height="6.6" rx="2"/><rect x="13.4" y="4" width="6.6" height="6.6" rx="2"/><rect x="4" y="13.4" width="6.6" height="6.6" rx="2"/><rect x="13.4" y="13.4" width="6.6" height="6.6" rx="2"/>'],
  ["about.html", "من نحن", '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.6h.01"/>'],
  ["articles.html", "المقالات", '<path d="M6.5 3.5H14l4.5 4.5v11a1.5 1.5 0 0 1-1.5 1.5H6.500A1.5 1.5 0 0 1 5 19V5a1.500 1.500 0 0 1 1.500-1.500z"/><path d="M14 3.500V8h4.500M8.500 12.500h7M8.500 16h7"/>'],
  ["contact.html", "اتصل بنا", '<path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'],
];

const CSS = `<style>.tabbar{display:none}
@media(max-width:860px){
.tabbar{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));position:fixed;z-index:65;left:12px;right:12px;bottom:calc(10px + env(safe-area-inset-bottom,0px));max-width:520px;margin:0 auto;padding:6px;border-radius:34px;direction:rtl;box-sizing:border-box;isolation:isolate;
background:linear-gradient(180deg,rgba(70,112,178,.42),rgba(32,63,114,.48));
-webkit-backdrop-filter:blur(14px) saturate(210%) brightness(.92);backdrop-filter:blur(14px) saturate(210%) brightness(.92);
border:1px solid rgba(234,242,251,.38);
box-shadow:0 12px 34px rgba(12,28,58,.28),inset 0 1.5px 1px rgba(255,255,255,.5),inset 0 -1.5px 1px rgba(255,255,255,.2),inset 0 0 18px rgba(234,242,251,.16)}
.tabbar::before{content:"";position:absolute;inset:0;border-radius:inherit;z-index:-1;pointer-events:none;background:linear-gradient(165deg,rgba(255,255,255,.24),rgba(255,255,255,.04) 38%,rgba(255,255,255,0) 62%,rgba(255,255,255,.12))}
.tabbar .tb-ind{position:absolute;z-index:0;top:6px;bottom:6px;left:0;width:0;border-radius:28px;pointer-events:none;will-change:transform;
background:linear-gradient(180deg,rgba(255,255,255,.93),rgba(234,242,251,.76));
box-shadow:0 4px 14px rgba(12,28,58,.25),inset 0 1px 0 #fff,inset 0 -2px 5px rgba(110,150,210,.28)}
.tabbar a{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-height:52px;min-width:0;border-radius:28px;color:#f4f9ff;text-shadow:0 1px 3px rgba(12,28,58,.55);text-decoration:none;font:800 .66rem/1.3 'Tajawal',sans-serif;white-space:nowrap;-webkit-tap-highlight-color:transparent;transition:color .25s}
.tabbar a svg{width:23px;height:23px;filter:drop-shadow(0 1px 2px rgba(12,28,58,.4));transition:transform .5s cubic-bezier(.3,1.8,.4,1)}
.tabbar a:active svg{transform:scale(.8);transition-duration:.12s}
.tabbar a.sel{color:#203f72;text-shadow:none}
.tabbar a.sel svg{filter:none}
.tabbar a.sel:not(:active) svg{transform:translateY(-1px) scale(1.1)}
.tabbar:not(.js) a[aria-current]{background:rgba(234,242,251,.88)}
.tabbar a:focus-visible{outline:2px solid #eaf2fb;outline-offset:-2px}
footer{padding-bottom:calc(100px + env(safe-area-inset-bottom,0px))}
}
@media(prefers-reduced-motion:reduce){.tabbar a,.tabbar a svg{transition:none}}
@media print{.tabbar{display:none}}</style>`;

// مؤشر بفيزياء زنبرك: ينزلق إلى الزر المضغوط ويتمدد مع السرعة، ثم تُفتح الصفحة
const JS = `<script>(function(){
var bar=document.querySelector('.tabbar'),ind=document.createElement('b'),L=[].slice.call(bar.querySelectorAll('a')),
cur=bar.querySelector('[aria-current]'),sel=cur,x=0,v=0,to=0,raf=0,t0=0,timer=0,
calm=matchMedia('(prefers-reduced-motion:reduce)');
if(!cur)return;
ind.className='tb-ind';ind.setAttribute('aria-hidden','true');bar.prepend(ind);bar.classList.add('js');
function draw(){var k=Math.min(Math.abs(v)/3200,.32);ind.style.transform='translateX('+x+'px) scale('+(1+k)+','+(1-k*.55)+')';
var near=null,d=1e9;L.forEach(function(a){var e=Math.abs(a.offsetLeft-x);if(e<d){d=e;near=a}});
L.forEach(function(a){a.classList.toggle('sel',a===near)})}
function step(t){var dt=Math.min((t-t0)/1000,.032);t0=t;
v+=(-320*(x-to)-21*v)*dt;x+=v*dt;
if(Math.abs(x-to)<.3&&Math.abs(v)<5){x=to;v=0;raf=0}else raf=requestAnimationFrame(step);draw()}
function go(a,now){sel=a;to=a.offsetLeft;ind.style.width=a.offsetWidth+'px';
if(now||calm.matches){cancelAnimationFrame(raf);raf=0;x=to;v=0;draw()}
else if(!raf){t0=performance.now();raf=requestAnimationFrame(step)}}
go(cur,1);
addEventListener('resize',function(){go(sel,1)});
addEventListener('pageshow',function(e){if(e.persisted)go(cur,1)});
bar.addEventListener('click',function(e){var a=e.target.closest('a');
if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
e.preventDefault();clearTimeout(timer);go(a);
timer=setTimeout(function(){if(a.href!==location.href)location.href=a.href},calm.matches?0:380)});
})();</script>`;

export function addTabbar(filename, html) {
  const nav = html.match(/<nav aria-label="القائمة الرئيسية">[\s\S]*?<\/nav>/)?.[0];
  if (!nav || html.includes('class="tabbar"')) return html;
  const active = filename === "index.html" ? "index.html" : nav.match(/<a href="([^"]+)" class="on"/)?.[1];
  const links = TABS.map(([href, label, d]) => `<a href="${href}"${href === active ? ' aria-current="page"' : ""}>${icon(d)}<span>${label}</span></a>`).join("");
  const bar = `<nav class="tabbar" aria-label="تنقل الصفحات">${links}</nav>\n`;
  // الموقع ينسّق الوسم nav عموماً (sticky وألوان)، لذلك نستخدم div بدور navigation
  const el = bar.replace("<nav ", '<div role="navigation" ').replace("</nav>", "</div>");
  const i = html.lastIndexOf("</body>");
  return (html.slice(0, i) + el + JS + html.slice(i)).replace("</head>", () => `${CSS}</head>`);
}
