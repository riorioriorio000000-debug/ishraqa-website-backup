// سكرول أفقي ثلاثي الأبعاد لقسم «خدماتنا المميزة» في الصفحة الرئيسية
const CSS = `<style>
#cards .ac-grid.ss{display:flex;grid-template-columns:none;gap:18px;align-items:flex-start;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;overscroll-behavior-x:contain;scrollbar-width:none;-webkit-overflow-scrolling:touch;--w:min(66vw,360px);padding:26px calc(50% - var(--w)/2) 34px;margin:0;max-width:none;perspective:1200px}
#cards .ac-grid.ss::-webkit-scrollbar{display:none}
#cards .ac-grid.ss>.ac{flex:0 0 var(--w);width:var(--w);min-width:0;box-sizing:border-box;margin:0;scroll-snap-align:center;scroll-snap-stop:always;opacity:var(--o,1)!important;transform:translateY(var(--y,0px)) rotateY(var(--r,0deg)) scale(var(--s,1))!important;transition:none!important;will-change:transform,opacity}
#cards .ac-grid.ss{cursor:grab}
#cards .ac-grid.ss.drag{cursor:grabbing;scroll-snap-type:none;user-select:none;-webkit-user-select:none}
#cards .ac-grid.ss img{-webkit-user-drag:none}
</style>`;

const JS = `<script>(function(){
var g=document.querySelector('#cards .ac-grid');if(!g)return;
var C=[].slice.call(g.children),calm=matchMedia('(prefers-reduced-motion:reduce)'),i=0,raf=0;
g.classList.add('ss');
function off(c){var r=g.getBoundingClientRect();return c.offsetLeft-g.scrollLeft+c.offsetWidth/2-g.clientWidth/2}
function draw(){raf=0;var step=C[0].offsetWidth+18,gr=g.getBoundingClientRect(),mid=gr.left+gr.width/2,best=1e9;
C.forEach(function(c,k){var r=c.getBoundingClientRect(),d=(r.left+r.width/2-mid)/step,a=Math.min(Math.abs(d),1.5);
if(Math.abs(d)<best){best=Math.abs(d);i=k}
if(calm.matches)return;
c.style.setProperty('--s',(1-.12*a).toFixed(3));c.style.setProperty('--r',(Math.max(-1.2,Math.min(1.2,d))*-18).toFixed(2)+'deg');
c.style.setProperty('--y',(a*16).toFixed(1)+'px');c.style.setProperty('--o',(1-.38*Math.min(a,1)).toFixed(3))});
}
function req(){if(!raf)raf=requestAnimationFrame(draw)}
function to(k){var c=C[Math.max(0,Math.min(C.length-1,k))],r=c.getBoundingClientRect(),gr=g.getBoundingClientRect();
g.scrollBy({left:r.left+r.width/2-gr.left-gr.width/2,behavior:calm.matches?'auto':'smooth'})}
g.addEventListener('scroll',req,{passive:true});addEventListener('resize',req);draw();
// حركة تلقائية ذهاباً وإياباً، تتوقف عند لمس الزائر أو سحبه أو قراءته للوصف
var dir=1,seen=false,hold=0,down=false,moved=false,sx=0,sl=0,eat=false;
function touch(){hold=Date.now()+2500}
setInterval(function(){
if(!seen||down||document.hidden||Date.now()<hold||g.querySelector('[aria-expanded="true"]')||g.contains(document.activeElement)&&document.activeElement.matches(':focus-visible'))return;
if(i>=C.length-1)dir=-1;else if(i<=0)dir=1;to(i+dir)},2800);
new IntersectionObserver(function(e){seen=e[0].isIntersecting},{threshold:.1}).observe(g);
['touchstart','touchmove','touchend','wheel'].forEach(function(t){g.addEventListener(t,touch,{passive:true})});
g.addEventListener('dragstart',function(e){e.preventDefault()});
g.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.button!==0)return;down=true;moved=false;eat=false;sx=e.clientX;sl=g.scrollLeft});
addEventListener('pointermove',function(e){if(!down)return;var dx=e.clientX-sx;
if(!moved&&Math.abs(dx)<6)return;
if(!moved){moved=true;g.classList.add('drag')}
g.scrollLeft=sl-dx});
function up(){if(!down)return;down=false;touch();if(!moved)return;eat=true;setTimeout(function(){eat=false},60);
var k=i;draw();k=i;to(k);setTimeout(function(){g.classList.remove('drag')},600)}
addEventListener('pointerup',up);addEventListener('pointercancel',up);
g.addEventListener('click',function(e){if(eat){e.preventDefault();e.stopPropagation()}},true);
})();</script>`;

export function addServicesScroll(filename, html) {
  if (filename !== "index.html" || !html.includes('id="cards"')) return html;
  const i = html.lastIndexOf("</body>");
  return (html.slice(0, i) + JS + html.slice(i)).replace("</head>", () => `${CSS}</head>`);
}
