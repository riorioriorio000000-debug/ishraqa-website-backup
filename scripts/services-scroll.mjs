// سكرول أفقي ثلاثي الأبعاد لقسم «خدماتنا المميزة» في الصفحة الرئيسية
const CSS = `<style>
#cards .ac-grid.ss{display:flex;grid-template-columns:none;gap:18px;align-items:flex-start;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;overscroll-behavior-x:contain;scrollbar-width:none;-webkit-overflow-scrolling:touch;--w:min(66vw,360px);padding:26px calc(50% - var(--w)/2) 34px;margin:0;max-width:none;perspective:1200px}
#cards .ac-grid.ss::-webkit-scrollbar{display:none}
#cards .ac-grid.ss>.ac{flex:0 0 var(--w);width:var(--w);min-width:0;box-sizing:border-box;margin:0;scroll-snap-align:center;scroll-snap-stop:always;opacity:var(--o,1)!important;transform:translateY(var(--y,0px)) rotateY(var(--r,0deg)) scale(var(--s,1))!important;transition:none!important;will-change:transform,opacity}
.ss-ui{display:flex;align-items:center;justify-content:center;gap:14px;width:max-content;max-width:calc(100% - 32px);margin:0 auto;padding:7px;border-radius:99px;direction:rtl;background:rgba(32,63,114,.1);border:1px solid rgba(32,63,114,.2);-webkit-backdrop-filter:blur(14px) saturate(180%);backdrop-filter:blur(14px) saturate(180%);box-shadow:inset 0 1px 1px rgba(255,255,255,.7),0 8px 22px rgba(12,28,58,.12)}
.ss-ui button{width:44px;height:44px;flex:none;border-radius:50%;border:0;display:grid;place-items:center;cursor:pointer;background:#203f72;color:#eaf2fb;transition:transform .4s cubic-bezier(.3,1.8,.4,1),opacity .3s;-webkit-tap-highlight-color:transparent}
.ss-ui button:active{transform:scale(.82)}
.ss-ui button:disabled{opacity:.3;cursor:default}
.ss-ui svg{width:21px;height:21px}
.ss-track{position:relative;width:min(150px,32vw);height:6px;border-radius:9px;background:rgba(32,63,114,.16);overflow:hidden}
.ss-track b{position:absolute;top:0;bottom:0;right:0;border-radius:9px;background:#203f72}
.ss-n{font:800 .82rem 'Tajawal',sans-serif;color:#203f72;min-width:3.4em;text-align:center;direction:ltr}
</style>`;

const arrow = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;

const JS = `<script>(function(){
var g=document.querySelector('#cards .ac-grid');if(!g)return;
var C=[].slice.call(g.children),calm=matchMedia('(prefers-reduced-motion:reduce)'),i=0,raf=0;
g.classList.add('ss');
var u=document.createElement('div');u.className='ss-ui';
u.innerHTML='<button type="button" aria-label="الخدمة السابقة">${arrow("m9 6 6 6-6 6")}</button><span class="ss-track"><b></b></span><span class="ss-n"></span><button type="button" aria-label="الخدمة التالية">${arrow("m15 6-6 6 6 6")}</button>';
g.after(u);
var B=u.querySelectorAll('button'),bar=u.querySelector('b'),N=u.querySelector('.ss-n');
function off(c){var r=g.getBoundingClientRect();return c.offsetLeft-g.scrollLeft+c.offsetWidth/2-g.clientWidth/2}
function draw(){raf=0;var step=C[0].offsetWidth+18,gr=g.getBoundingClientRect(),mid=gr.left+gr.width/2,best=1e9;
C.forEach(function(c,k){var r=c.getBoundingClientRect(),d=(r.left+r.width/2-mid)/step,a=Math.min(Math.abs(d),1.5);
if(Math.abs(d)<best){best=Math.abs(d);i=k}
if(calm.matches)return;
c.style.setProperty('--s',(1-.12*a).toFixed(3));c.style.setProperty('--r',(Math.max(-1.2,Math.min(1.2,d))*-18).toFixed(2)+'deg');
c.style.setProperty('--y',(a*16).toFixed(1)+'px');c.style.setProperty('--o',(1-.38*Math.min(a,1)).toFixed(3))});
var m=g.scrollWidth-g.clientWidth,p=m>0?Math.min(1,Math.abs(g.scrollLeft)/m):1;
bar.style.width=(12+88*p)+'%';N.textContent=(i+1)+' / '+C.length;
B[0].disabled=i===0;B[1].disabled=i===C.length-1}
function req(){if(!raf)raf=requestAnimationFrame(draw)}
function to(k){var c=C[Math.max(0,Math.min(C.length-1,k))],r=c.getBoundingClientRect(),gr=g.getBoundingClientRect();
g.scrollBy({left:r.left+r.width/2-gr.left-gr.width/2,behavior:calm.matches?'auto':'smooth'})}
B[0].onclick=function(){to(i-1)};B[1].onclick=function(){to(i+1)};
g.addEventListener('scroll',req,{passive:true});addEventListener('resize',req);draw();
})();</script>`;

export function addServicesScroll(filename, html) {
  if (filename !== "index.html" || !html.includes('id="cards"')) return html;
  const i = html.lastIndexOf("</body>");
  return (html.slice(0, i) + JS + html.slice(i)).replace("</head>", () => `${CSS}</head>`);
}
