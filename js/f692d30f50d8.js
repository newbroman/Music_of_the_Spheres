
/* ---------- help page: stacked tables on phones, a folding contents list, a floating Contents chip and scroll-spy ---------- */
(()=>{
"use strict";
const L=(document.documentElement.lang||'en').slice(0,2);
const T={en:{top:'Back to top',close:'Close'},pl:{top:'Na górę',close:'Zamknij'},cy:{top:'Yn ôl i’r brig',close:'Cau'},de:{top:'Nach oben',close:'Schließen'},es:{top:'Volver arriba',close:'Cerrar'},fr:{top:'Haut de page',close:'Fermer'},it:{top:'Torna in cima',close:'Chiudi'},zh:{top:'回到顶部',close:'关闭'},ja:{top:'ページの先頭へ',close:'閉じる'},vi:{top:'Lên đầu trang',close:'Đóng'},bg:{top:'Обратно нагоре',close:'Затвори'},pt:{top:'Voltar ao topo',close:'Fechar'},nn:{top:'Til toppen',close:'Lukk'},nb:{top:'Til toppen',close:'Lukk'}}[L]||{top:'Back to top',close:'Close'};
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const LONG=/^(ja|zh)/.test(L)?16:40;  // a cell longer than this takes the full width of its stacked row
// each cell learns its column heading, so the narrow-screen stylesheet can print it as a label above the value
function tables(){document.querySelectorAll('article table').forEach(t=>{const hs=[...t.querySelectorAll('thead th')].map(h=>h.textContent.trim());if(!hs.length)return;t.classList.add('stack');
  t.querySelectorAll('tbody tr').forEach(r=>[...r.children].forEach((c,i)=>{if(hs[i])c.setAttribute('data-h',hs[i]);if(i&&c.textContent.trim().length>LONG)c.setAttribute('data-long','')}))})}
function contents(){
  const toc=document.querySelector('nav.toc'),ol=toc&&toc.querySelector('ol'),b=toc&&toc.querySelector('b');if(!toc||!ol||!b)return;
  const name=b.textContent.trim();
  // the heading becomes a toggle on narrow screens (the stylesheet decides where it folds)
  const tg=document.createElement('button');tg.type='button';tg.className='tocT';tg.textContent=name;tg.setAttribute('aria-expanded','false');tg.setAttribute('aria-controls','tocList');ol.id='tocList';b.replaceWith(tg);
  tg.onclick=()=>{if(matchMedia('(min-width:901px)').matches)return;tg.setAttribute('aria-expanded',tg.getAttribute('aria-expanded')==='true'?'false':'true')};
  // the floating chip and its sheet
  const chip=document.createElement('button');chip.type='button';chip.id='tocChip';chip.setAttribute('aria-haspopup','dialog');
  chip.innerHTML='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3.5h12M2 8h12M2 12.5h8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg><span></span>';chip.querySelector('span').textContent=name;
  document.body.appendChild(chip);
  let sheet=null,lastFocus=null;
  const close=()=>{if(!sheet)return;sheet.remove();sheet=null;document.body.style.overflow='';if(lastFocus)lastFocus.focus({preventScroll:true})};
  const open=()=>{if(sheet)return;lastFocus=document.activeElement;sheet=document.createElement('div');sheet.id='tocSheet';
    const bd=document.createElement('div');bd.className='bd';bd.onclick=close;
    const sh=document.createElement('div');sh.className='sh';sh.setAttribute('role','dialog');sh.setAttribute('aria-modal','true');sh.setAttribute('aria-label',name);
    const hd=document.createElement('div');hd.className='hd';const bb=document.createElement('b');bb.textContent=name;const x=document.createElement('button');x.type='button';x.className='x';x.textContent='✕';x.setAttribute('aria-label',T.close);x.onclick=close;hd.append(bb,x);
    const list=ol.cloneNode(true);list.removeAttribute('id');list.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
    const top=document.createElement('a');top.className='top';top.href='#';top.textContent='↑ '+T.top;top.onclick=e=>{e.preventDefault();close();scrollTo({top:0,behavior:reduced?'auto':'smooth'})};
    sh.append(hd,list,top);sheet.append(bd,sh);document.body.appendChild(sheet);document.body.style.overflow='hidden';spy();x.focus({preventScroll:true})};
  chip.onclick=()=>sheet?close():open();
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&sheet)close()});
  // scroll-spy: the section whose heading is nearest above the top third of the screen is the one being read
  const secs=[...ol.querySelectorAll('a[href^="#"]')].map(a=>({id:a.getAttribute('href').slice(1),el:document.getElementById(a.getAttribute('href').slice(1))})).filter(s=>s.el);
  let cur='';
  function spy(){const y=scrollY+innerHeight*.3;let id='';for(const s of secs){if(s.el.offsetTop<=y)id=s.id;else break}
    if(scrollY+innerHeight>=document.documentElement.scrollHeight-4&&secs.length)id=secs[secs.length-1].id;
    if(id!==cur){cur=id;document.querySelectorAll('.toc a[href^="#"],#tocSheet ol a[href^="#"]').forEach(a=>{if(a.getAttribute('href')==='#'+id)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
      const a=toc.querySelector('a[aria-current]');if(a&&toc.scrollHeight>toc.clientHeight+2){const t=a.offsetTop-toc.offsetTop;if(t<toc.scrollTop+8||t+a.offsetHeight>toc.scrollTop+toc.clientHeight-8)toc.scrollTop=Math.max(0,t-toc.clientHeight/2)}}
    else if(sheet){sheet.querySelectorAll('ol a[href^="#"]').forEach(a=>{if(a.getAttribute('href')==='#'+id)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})}
    chip.classList.toggle('on',scrollY>innerHeight*.9&&!sheet)}
  let rq=0;const later=()=>{if(!rq)rq=requestAnimationFrame(()=>{rq=0;spy()})};
  addEventListener('scroll',later,{passive:true});addEventListener('resize',later);addEventListener('load',later);spy();
}
const go=()=>{tables();contents()};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
