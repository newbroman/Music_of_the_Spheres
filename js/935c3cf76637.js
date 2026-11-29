
/* ---------- the sky behind the home page and Dance: ESA's Gaia/Planck map of the Milky Way (no survey markings), and Euclid's mapped areas as a
   layer that is off until the visitor turns it on ("Show what Euclid has mapped", remembered on this device as mots.sky.euclid).
   sky/apply_sky.py puts the picture (#motsSky, first in the body), the words (MOTS_SKY) and this script into each language's home.html and
   dance.html. The picture is a plain <picture>: the phone size (1440, square) unless the screen is a desk's (the 2560 ellipse); WebP, JPEG
   for browsers without it. It drifts very slowly with one CSS transform (none with reduced motion, paused while the page is hidden; still on
   Dance, whose floor moves anyway): no canvas and no script per frame. The overlay is fetched only when it is first turned on. (Martin 12 Nov)
   (SKY-Q, Martin 13 Nov) on Dance the sky is shown only on Standard and High sound quality: on Eco and Lightest the page keeps its own
   background and the picture is never fetched (apply_sky.py writes its addresses as data-src/data-srcset; wake() makes them real). The
   choice follows MOTS.quality() as Settings or the watchdog change it, but not the passing Eco/Lightest while the screen is off. The home
   page keeps the sky on every quality; on Lightest it stands still. */
(()=>{
"use strict";
const S=window.MOTS_SKY||{},w=S.w||{},KEY='mots.sky.euclid',root=document.documentElement;
const sky=document.getElementById('motsSky');if(!sky)return;
const im=sky.querySelector('.sky-im'),eu=sky.querySelector('.sky-eu');
const get=()=>{try{return localStorage.getItem(KEY)==='1'}catch(e){return false}};
const put=v=>{try{localStorage.setItem(KEY,v?'1':'0')}catch(e){}};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let on=get();const boxes=[];
const big=()=>/sky-2560/.test(im.currentSrc||im.src||'');
function loadEu(){const s=(S.base||'')+'sky/euclid-'+(big()?'2560':'1440')+'.webp';if(eu.getAttribute('src')!==s)eu.setAttribute('src',s)}
const loaded=()=>im.complete&&im.naturalWidth>0;
// (SKY-Q) the quality the page plays at: the page's own (stage.js) when it has one, else the head script's estimate of it
const QR={min:0,eco:1,std:2,high:3};
const qNow=()=>{try{if(window.MOTS&&MOTS.quality)return MOTS.quality()}catch(e){}
  try{let q=localStorage.getItem('mots.quality');const c=localStorage.getItem('mots.qcap');if(QR.hasOwnProperty(q)){if(QR.hasOwnProperty(c)&&QR[q]>QR[c])q=c;return q}}catch(e){}
  return window.MOTS_SKYQ||'std'};
const gate=!!S.gate;let shown=!gate||root.classList.contains('mots-sky');
function wake(){const p=im.parentNode;p.querySelectorAll('source[data-srcset]').forEach(x=>{x.srcset=x.getAttribute('data-srcset');x.removeAttribute('data-srcset')});
  if(im.hasAttribute('data-src')){im.src=im.getAttribute('data-src');im.removeAttribute('data-src')}}
function qApply(){const q=qNow();
  if(!gate){sky.classList.toggle('still',q==='min');return}
  shown=q==='std'||q==='high';root.classList.toggle('mots-sky',shown);if(shown)wake();apply()}
function apply(){root.classList.toggle('sky-eu',on);if(on&&loaded())loadEu();boxes.forEach(b=>{b.i.checked=on;b.c.hidden=!on||!shown;if(b.q)b.q.hidden=shown})}
im.addEventListener('load',()=>{sky.classList.add('ready');if(on)loadEu()});
// the desk size missing (offline: only the phone size is kept) - fall back to it, sized as a square
im.addEventListener('error',()=>{if(sky.classList.contains('sq'))return;sky.classList.add('sq');const p=im.parentNode;
  p.querySelectorAll('source[media]').forEach(s=>s.remove());const s=p.querySelector('source');if(s)s.srcset=s.srcset;im.src=im.getAttribute('src')});
if(loaded())sky.classList.add('ready');
const vis=()=>{root.classList.toggle('sky-hidden',document.hidden);if(!document.hidden)setTimeout(qApply,0)};document.addEventListener('visibilitychange',vis);vis();
// (SKY-Q) follow the quality: Settings applies it live; a change while the screen is off (stage.js's passing Eco) waits until it is seen
try{if(window.MOTS&&MOTS.onQuality)MOTS.onQuality(()=>{if(!document.hidden)qApply()})}catch(e){}
// a page without the sound engine (home): Settings only stores the quality, so look again after its buttons and on another tab's change
addEventListener('storage',e=>{if(e.key==='mots.quality'&&!(window.MOTS&&MOTS.quality))qApply()});
document.addEventListener('click',e=>{if(!(window.MOTS&&MOTS.quality)&&e.target&&e.target.closest&&e.target.closest('#hSheet .qs button'))setTimeout(qApply,0)});
qApply();
addEventListener('storage',e=>{if(e.key===KEY){on=e.newValue==='1';apply()}});
function controls(box){
  box.classList.add('skybar');
  box.innerHTML=`<label class="sky-sw"><input type="checkbox" role="switch"><span>${esc(w.eu)}</span></label>
${gate?`<p class="sky-q" hidden>${esc(w.q)}</p>`:''}
<p class="sky-cap" hidden><i aria-hidden="true"></i><i aria-hidden="true"></i>${esc(w.cap)}</p>
<p class="sky-credit">${esc(w.sky)}: ESA/Euclid/Euclid Consortium/NASA; ESA/Gaia/DPAC; ESA/Planck Collaboration · <a href="https://creativecommons.org/licenses/by-sa/3.0/igo/" target="_blank" rel="noopener license">CC BY-SA 3.0 IGO</a></p>`;
  const b={i:box.querySelector('input'),c:box.querySelector('.sky-cap'),q:box.querySelector('.sky-q')};boxes.push(b);
  b.i.addEventListener('change',()=>{on=b.i.checked;put(on);apply()});
}
function mount(){
  let box=document.getElementById('skyBar');
  if(!box){const st=document.querySelector('.stage');if(!st)return;box=document.createElement('div');box.id='skyBar';st.parentNode.insertBefore(box,st.nextSibling)}
  controls(box);apply()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
window.MOTS=window.MOTS||{};
MOTS.sky={get euclid(){return on},set:v=>{on=!!v;put(on);apply()},get size(){return big()?2560:1440},get ready(){return loaded()},get shown(){return shown}};
})();
