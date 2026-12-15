// يُشغَّل بعد extract-template.mjs: يضيف إلى الصفحة الرئيسية أدوات إضافة الصور
// (زر "إضافة صورة" لكل إطار، أزرار قبل/بعد، وصور داخل دوائر البيت المتحرك).
// الصور التي تُضاف من المتصفح تُحفظ محلياً في متصفح من أضافها فقط؛
// لتثبيتها للجميع تُرفع الملفات إلى مجلد images وتُربط في القالب.
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const root = new URL("../", import.meta.url).pathname;
const dist = join(root, "dist");

const CSS = `<style id="owner-css">
.addph{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);z-index:6;display:inline-flex;align-items:center;gap:6px;padding:7px 14px;border-radius:99px;border:2px solid #fff;background:rgba(32,63,114,.92);color:#fff;font:800 .8rem 'Tajawal',sans-serif;cursor:pointer;white-space:nowrap;box-shadow:0 4px 14px rgba(0,0,0,.25)}
.addph:hover{background:#2f6fd0}
.ba-tools{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:18px auto 0;max-width:980px;direction:rtl}
.ba-tools button{padding:10px 20px;border-radius:99px;border:2px solid currentColor;background:transparent;color:inherit;font:800 .95rem 'Tajawal',sans-serif;cursor:pointer}
.ba-tools button:hover{background:var(--l);color:var(--b)}
.ba-extra{margin-top:34px}
.ba-extra .ph:not(:has(img)){color:var(--l)}
.ba-cap{text-align:center;margin:10px 0 0;font-weight:800}
.bld .c.pic{cursor:pointer}
</style>`;

const JS = `<script id="owner-js">
(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var KEY='ishraqa-photo:';
function save(k,v){try{localStorage.setItem(KEY+k,v)}catch(e){}}
function load(k){try{return localStorage.getItem(KEY+k)}catch(e){return null}}
// تصغير الصورة قبل الحفظ حتى لا تتجاوز سعة المتصفح
function shrink(file,cb){var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var m=1400,s=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.82))};im.src=r.result};r.readAsDataURL(file)}
var inp=document.createElement('input');inp.type='file';inp.accept='image/*';var onPick=null;
inp.onchange=function(){var f=inp.files[0];inp.value='';if(f&&onPick)shrink(f,onPick)};
function pick(cb){onPick=cb;inp.click()}
function setImg(ph,src,alt){var o=$('img',ph);if(o)o.remove();var ic=$('svg',ph);if(ic&&!ic.closest('.addph'))ic.remove();var im=new Image();im.alt=alt||'صورة من أعمالنا';im.src=src;ph.appendChild(im);ph.classList.add('wm')}
function altOf(ph){var cd=ph.closest('.card,.ac,.fr'),h=cd&&$('h3',cd);return h?h.textContent:ph.classList.contains('a')?'صورة قبل الإصلاح':ph.classList.contains('b')?'صورة بعد الإصلاح':'صورة من أعمالنا'}
// 1) زر إضافة صورة لكل إطار خارج شريط قبل/بعد
$$('.ph').forEach(function(ph,i){
 if(ph.closest('.ba'))return;
 var k='slot'+i;
 var s=load(k);if(s)setImg(ph,s,altOf(ph));
 var b=document.createElement('button');b.type='button';b.className='addph';b.textContent='＋ إضافة صورة';
 b.addEventListener('click',function(e){e.stopPropagation();e.preventDefault();pick(function(d){setImg(ph,d,altOf(ph));save(k,d)})});
 ph.appendChild(b);
});
// 2) قبل وبعد
function wireBA(ba,idPrefix){
 var x=function(v){ba.style.setProperty('--x',Math.min(Math.max(v,3),97)+'%')},dr=false;
 ba.addEventListener('pointerdown',function(e){dr=true;ba.setPointerCapture(e.pointerId);var r=ba.getBoundingClientRect();x((e.clientX-r.left)/r.width*100)});
 ba.addEventListener('pointermove',function(e){if(dr){var r=ba.getBoundingClientRect();x((e.clientX-r.left)/r.width*100)}});
 ba.addEventListener('pointerup',function(){dr=false});
}
function baSlot(ba,cls,key,alt){var ph=$('.ph.'+cls,ba);var s=load(key);if(s)setImg(ph,s,alt);return ph}
function baTools(ba,key,host,removable){
 var a=baSlot(ba,'a',key+':a','صورة قبل الإصلاح'),b=baSlot(ba,'b',key+':b','صورة بعد الإصلاح');
 var t=document.createElement('div');t.className='ba-tools';
 [['＋ إضافة صورة قبل',a,'a'],['＋ إضافة صورة بعد',b,'b']].forEach(function(o){var bt=document.createElement('button');bt.type='button';bt.textContent=o[0];bt.addEventListener('click',function(){pick(function(d){setImg(o[1],d,o[2]=='a'?'صورة قبل الإصلاح':'صورة بعد الإصلاح');save(key+':'+o[2],d)})});t.appendChild(bt)});
 host.appendChild(t);return t}
var ba1=$('#ba1');
if(ba1){
 var sec=ba1.parentNode,tools=baTools(ba1,'ba1',sec);sec.insertBefore(tools,ba1.nextSibling);var moreRow=document.createElement('div');moreRow.className='ba-tools';moreRow.style.marginTop='34px';sec.appendChild(moreRow);
 var more=document.createElement('button');more.type='button';more.textContent='＋ إضافة مشروع قبل/بعد جديد';
 var n=parseInt(load('ba-count')||'0',10);
 function addProject(i){
  var w=document.createElement('div');w.className='ba-extra';
  var cap=document.createElement('p');cap.className='ba-cap';cap.contentEditable='true';cap.textContent=load('ba'+i+':cap')||'عنوان المشروع (اضغط للتعديل)';cap.addEventListener('blur',function(){save('ba'+i+':cap',cap.textContent)});
  var ba=document.createElement('div');ba.className='ba';
  ba.innerHTML='<div class="ph a"></div><div class="ph b"></div><div class="hd"></div><span class="lb" style="left:16px">قبل</span><span class="lb" style="right:16px">بعد</span>';
  w.appendChild(ba);w.appendChild(cap);sec.insertBefore(w,moreRow);
  wireBA(ba);baTools(ba,'ba'+(i+1),w);
 }
 moreRow.appendChild(more);
 for(var i=0;i<n;i++)addProject(i);
 more.addEventListener('click',function(){addProject(n);n++;save('ba-count',String(n))});
}
// 3) صور داخل دوائر البيت المتحرك (أسلاك/ماء/تشغيل) مع إمكان التغيير
var DEF=['/images/%D8%B4%D8%B1%D9%83%D8%A9-%D8%B5%D9%8A%D8%A7%D9%86%D8%A9-%D9%85%D9%83%D9%8A%D9%81%D8%A7%D8%AA-%D8%A8%D8%A7%D9%84%D8%B7%D8%A7%D8%A6%D9%81-%D9%81%D8%AD%D8%B5-%D8%A7%D9%84%D9%81%D8%B1%D9%8A%D9%88%D9%86.jpg','/images/%D8%B4%D8%B1%D9%83%D8%A9-%D8%AA%D9%86%D8%B8%D9%8A%D9%81-%D8%AE%D8%B2%D8%A7%D9%86%D8%A7%D8%AA-%D8%A8%D8%A7%D9%84%D8%B7%D8%A7%D8%A6%D9%81-%D9%88%D8%AC%D8%AF%D8%A9.jpg','/images/%D8%B4%D8%B1%D9%83%D8%A9-%D8%AA%D9%86%D8%B8%D9%8A%D9%81-%D8%A7%D9%81%D8%B1%D8%A7%D9%86-%D8%BA%D8%A7%D8%B2-%D8%A8%D8%AC%D8%AF%D8%A9-%D8%A8%D8%B7%D8%A7%D9%82%D8%A9.jpg'];
var NS='http://www.w3.org/2000/svg';
$$('.bld .c').forEach(function(g,i){
 var cid='bldclip'+i,cp=document.createElementNS(NS,'clipPath');cp.setAttribute('id',cid);var c0=document.createElementNS(NS,'circle');c0.setAttribute('r','26');cp.appendChild(c0);g.appendChild(cp);
 var im=document.createElementNS(NS,'image');im.setAttribute('x','-32');im.setAttribute('y','-32');im.setAttribute('width','64');im.setAttribute('height','64');im.setAttribute('preserveAspectRatio','xMidYMid slice');im.setAttribute('clip-path','url(#'+cid+')');
 im.setAttribute('href',load('bld'+i)||DEF[i]);g.appendChild(im);
 $$('path,g',g).forEach(function(p){p.style.display='none'});
 var ring=$('circle',g);ring.setAttribute('r','28');
 g.classList.add('pic');g.setAttribute('role','button');g.setAttribute('aria-label','تغيير الصورة');
 g.addEventListener('click',function(){pick(function(d){im.setAttribute('href',d);save('bld'+i,d)})});
});
})();
</script>`;

for (const file of ["index.html", "404.html"]) {
  const p = join(dist, file);
  let html = await readFile(p, "utf8");
  if (html.includes('id="owner-js"')) continue;
  html = html.replace("</head>", () => `${CSS}\n</head>`).replace(/<\/body>/, () => `${JS}\n</body>`);
  await writeFile(p, html);
}
console.log("owner tools injected");
