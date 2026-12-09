(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
// Flüssiges Scrollen: gedämpftes Mausrad, Anker-Links gleiten weich (Touch bleibt nativ)
let lenis=null;
if(window.Lenis&&!reduce){lenis=new Lenis({lerp:.085,wheelMultiplier:.95,smoothWheel:true,anchors:{offset:-84},autoRaf:true});window.__lenis=lenis;}
// Parallaxe: große Bilder bewegen sich leicht langsamer als die Seite
const px=reduce?[]:$$('.hero-img,.job-banner>img,.page-hero .bezel>img,.feature .bezel.pic img,.slide>img');
if(px.length){px.forEach(i=>i.classList.add('parallax'));let ticking=false;
  const upd=()=>{ticking=false;const vh=innerHeight;px.forEach(i=>{const r=i.parentElement.getBoundingClientRect();if(r.bottom<-100||r.top>vh+100)return;
    const c=(r.top+r.height/2-vh/2)/(vh/2+r.height/2);i.style.setProperty('--py',(c*-7).toFixed(2)+'%')})};
  addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(upd)}},{passive:true});addEventListener('resize',upd);upd();}
const header=$('header'),burger=$('#burger');
const onScroll=()=>header&&header.classList.toggle('scrolled',scrollY>20);addEventListener('scroll',onScroll,{passive:true});onScroll();
if(burger){burger.addEventListener('click',()=>{const o=document.body.classList.toggle('nav-open');burger.setAttribute('aria-expanded',o);if(lenis)o?lenis.stop():lenis.start();if(o&&header)header.classList.remove('hide')});
$$('.menu a').forEach(a=>a.addEventListener('click',()=>{document.body.classList.remove('nav-open');burger.setAttribute('aria-expanded',false);if(lenis)lenis.start()}));}
$$('.year').forEach(e=>e.textContent=new Date().getFullYear());
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});
$$('.reveal').forEach(el=>io.observe(el));
function countUp(el){if(!el)return;const t=+el.dataset.count,s=el.dataset.suffix||'';if(reduce){el.textContent=t+s;return}
  const d=1400,st=performance.now();const step=n=>{const p=Math.min((n-st)/d,1),e=1-Math.pow(1-p,3);el.textContent=Math.round(t*e)+s;if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)}
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!e.target.closest('.slide')){countUp(e.target);cio.unobserve(e.target)}}),{threshold:.5});
$$('[data-count]').forEach(el=>cio.observe(el));
// Karten-Slider
const slider=$('#slider');
if(slider){const cards=$$('.card'),prog=$('#prog'),count=$('#count');
  const go=dir=>slider.scrollBy({left:dir*(cards[0].offsetWidth+10),behavior:'smooth'});
  $('#prev').onclick=()=>go(-1);$('#next').onclick=()=>go(1);
  const upd=()=>{const max=slider.scrollWidth-slider.clientWidth,p=max?slider.scrollLeft/max:0;
    const w=slider.clientWidth/slider.scrollWidth*100;prog.style.width=w+'%';prog.style.left=(p*(100-w))+'%';
    const i=Math.round(slider.scrollLeft/(cards[0].offsetWidth+10));count.textContent=String(Math.min(i+1,cards.length)).padStart(2,'0')+' / '+String(cards.length).padStart(2,'0')};
  slider.addEventListener('scroll',upd,{passive:true});upd();}
// Bild folgt dem Mauszeiger
const fi=$('#floatImg');
if(fi&&matchMedia('(hover:hover)').matches){const fimg=fi.querySelector('img');let fx=0,fy=0,tx=0,ty=0,raf;
  $$('#list .row').forEach(r=>{r.addEventListener('mouseenter',()=>{fimg.src=r.dataset.img;fi.classList.add('on')});r.addEventListener('mouseleave',()=>fi.classList.remove('on'))});
  const loop=()=>{fx+=(tx-fx)*.15;fy+=(ty-fy)*.15;fi.style.left=fx+'px';fi.style.top=fy+'px';raf=Math.abs(tx-fx)+Math.abs(ty-fy)>.5?requestAnimationFrame(loop):null};
  addEventListener('mousemove',e=>{tx=e.clientX+140;ty=e.clientY;if(!raf)raf=requestAnimationFrame(loop)});}
// Folien
const show=$('#show');
if(show){const slides=$$('.slide'),dots=$('#dots');let cur=0,timer;
  slides.forEach((s,i)=>{const b=document.createElement('button');b.setAttribute('aria-label','Folie '+(i+1));b.onclick=()=>go(i);dots.appendChild(b)});
  function go(i){slides[cur].classList.remove('active');dots.children[cur].classList.remove('active');cur=i;slides[i].classList.add('active');
    const d=dots.children[i];d.classList.remove('active');void d.offsetWidth;d.classList.add('active');
    countUp(slides[i].querySelector('[data-count]'));clearTimeout(timer);if(!reduce)timer=setTimeout(()=>go((cur+1)%slides.length),6000)}
  const sio=new IntersectionObserver(es=>{if(es[0].isIntersecting){go(cur);sio.disconnect()}},{threshold:.4});sio.observe(show);}
// ---------- Bewegung ----------
if(!reduce){
  // Fortschrittsbalken + Kopfzeile beim Scrollen
  const bar=document.createElement('div');bar.className='scroll-progress';document.body.appendChild(bar);
  const loader=document.createElement('div');loader.className='page-loader';document.body.appendChild(loader);
  let lastY=scrollY,hTick=false;
  const onS=()=>{hTick=false;const max=document.documentElement.scrollHeight-innerHeight;bar.style.setProperty('--sp',max>0?(scrollY/max).toFixed(4):0);
    if(header&&!document.body.classList.contains('nav-open')){const y=scrollY;if(y>260&&y>lastY+4)header.classList.add('hide');else if(y<lastY-4||y<120)header.classList.remove('hide');lastY=y}};
  addEventListener('scroll',()=>{if(!hTick){hTick=true;requestAnimationFrame(onS)}},{passive:true});onS();
  // Große Überschriften: Wort für Wort
  const split=el=>{let i=0;const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const parts=c.textContent.split(/(\s+)/);const f=document.createDocumentFragment();
      parts.forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.appendChild(document.createTextNode(t));return}const sp=document.createElement('span');sp.className='w';sp.style.transitionDelay=(i++*70+120)+'ms';sp.textContent=t;f.appendChild(sp)});c.replaceWith(f)}
      else if(c.nodeType===1&&c.tagName!=='BR')walk(c)})};walk(el)};
  $$('.hero h1,.page-hero h1').forEach(h=>{split(h);requestAnimationFrame(()=>requestAnimationFrame(()=>h.classList.add('words-in')))});
  // Gruppen nacheinander einblenden (nur was beim Laden noch nicht sichtbar ist)
  const groups=$$('.svc-grid,.process,.trust-row,.cards3,.team,.staff,.docs,.locs,#list,.flist,.langs,.kpi-band,.steps,.tiles,.slider');
  const gio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const g=e.target;g.classList.add('st-in');gio.unobserve(g);setTimeout(()=>{g.classList.remove('stagger-ready','st-in');[...g.children].forEach(c=>c.style.transitionDelay='')},1700)}}),{threshold:.08,rootMargin:'0px 0px -6% 0px'});
  groups.forEach(g=>{if(g.getBoundingClientRect().top<innerHeight*.9)return;[...g.children].forEach((c,i)=>c.style.transitionDelay=Math.min(i,10)*70+'ms');g.classList.add('stagger-ready');gio.observe(g)});
  // Weicher Seitenwechsel bei internen Links
  document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    const href=a.getAttribute('href');if(a.target==='_blank'||!/\.html(#.*)?$/.test(href))return;
    const url=new URL(href,location.href);if(url.pathname===location.pathname)return;
    e.preventDefault();document.documentElement.classList.add('is-leaving');setTimeout(()=>{location.href=url.href},300)});
  addEventListener('pageshow',e=>{document.documentElement.classList.remove('is-leaving');if(e.persisted&&window.__lenis)window.__lenis.start()});
}
// Rückmeldung bei Dokument-Links (öffnen in neuem Fenster)
document.addEventListener('click',e=>{const a=e.target.closest('a.doc[target=_blank],.langs a,.flist a[target=_blank]');if(!a)return;
  const t=a.querySelector('.tag')||a.querySelector('span');if(!t)return;if(!t.dataset.orig)t.dataset.orig=t.textContent;a.classList.add('opened');t.textContent='Geöffnet ✓';
  clearTimeout(a._ot);a._ot=setTimeout(()=>{a.classList.remove('opened');t.textContent=t.dataset.orig},1800)});
// Inhaltsverzeichnis hervorheben
const toc=$$('.toc a');
if(toc.length){const map=new Map(toc.map(a=>[a.getAttribute('href').slice(1),a]));
  const tio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){toc.forEach(a=>a.classList.remove('on'));const a=map.get(e.target.id);a&&a.classList.add('on')}}),{rootMargin:'-20% 0px -70% 0px'});
  map.forEach((a,id)=>{const el=document.getElementById(id);el&&tio.observe(el)});}
})();
// Bewerbungsformular: Stelle vorauswählen und E-Mail zusammenstellen
(()=>{const f=document.getElementById('applyForm');if(!f)return;const sel=f.querySelector('#f-job'),note=document.getElementById('formNote');
document.querySelectorAll('[data-job]').forEach(a=>a.addEventListener('click',()=>{sel.value=a.dataset.job}));
f.addEventListener('submit',e=>{e.preventDefault();const v=id=>f.querySelector(id).value.trim();
  const miss=['#f-name','#f-tel'].filter(id=>!v(id));f.querySelectorAll('input,textarea').forEach(i=>i.style.borderColor='');
  miss.forEach(id=>f.querySelector(id).style.borderColor='#c0392b');
  if(miss.length||!f.querySelector('#f-ok').checked){note.classList.remove('ok');note.textContent='Bitte Name, Telefon und die Einwilligung ausfüllen.';return}
  const body=`Stelle: ${sel.value}\nName: ${v('#f-name')}\nTelefon: ${v('#f-tel')}\nE-Mail: ${v('#f-mail')}\nFrühester Start: ${v('#f-start')}\n\nErfahrung & Führerscheine:\n${v('#f-msg')}\n`;
  location.href='mailto:andersgmbh@t-online.de?subject='+encodeURIComponent('Bewerbung: '+sel.value)+'&body='+encodeURIComponent(body);
  note.classList.add('ok');note.textContent='Ihr E-Mail-Programm wurde geöffnet – bitte dort auf „Senden“ klicken.'})})();
// Anfrageformular (Startseite)
(()=>{const f=document.getElementById('inquiryForm');if(!f)return;const note=document.getElementById('qNote'),v=id=>f.querySelector(id).value.trim();
f.addEventListener('submit',e=>{e.preventDefault();const miss=['#q-name','#q-tel'].filter(id=>!v(id));f.querySelectorAll('input,textarea').forEach(i=>i.style.borderColor='');
  miss.forEach(id=>f.querySelector(id).style.borderColor='#c0392b');
  if(miss.length||!f.querySelector('#q-ok').checked){note.classList.remove('ok');note.textContent='Bitte Name, Telefon und die Einwilligung ausfüllen.';return}
  const t=v('#q-type'),body=`Anfrage: ${t}\nName: ${v('#q-name')}\nTelefon: ${v('#q-tel')}\nE-Mail: ${v('#q-mail')}\nOrt der Baustelle: ${v('#q-ort')}\n\nNachricht:\n${v('#q-msg')}\n`;
  location.href='mailto:andersgmbh@t-online.de?subject='+encodeURIComponent('Anfrage: '+t)+'&body='+encodeURIComponent(body);
  note.classList.add('ok');note.textContent='Ihr E-Mail-Programm wurde geöffnet – bitte dort auf „Senden“ klicken.'})})();
