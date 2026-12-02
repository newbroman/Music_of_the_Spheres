
/* ---------- dish: the interference pattern of the tones that are sounding (Martin 2 Dec: "the dish", Arithmos and a view on the dial) ----------
   Each tone is a standing wave crossing a round dish, its wavelength set by its pitch (relative to the lowest tone, or to a given base), its strength
   by its loudness; the picture is the pattern averaged over time (3 Dec), still while the pitches hold. "Symmetry": one direction per tone,
   or every tone laid across the dish from d directions (2d-fold symmetry): 4-fold squares and 6-fold hexagons tile; 8, 10 (Penrose) and 12-fold
   are quasicrystals, as in Faraday's ripples on a liquid shaken at two frequencies. A picture computed from the tones' numbers, not a fluid model.
   cos(k(x·c+y·s)) = cos(kxc)cos(kys) − sin(kxc)sin(kys): per component four 1-D tables, so a frame costs components × pixels multiply-adds.
   "Fractal" (Martin 2 Dec): each wave also laid at 2, 4, 8 times (octaves) or φ, φ², φ³ times its wavenumber, each layer fainter
   (amplitude λ^(−0.7n), a Weierstrass sum), so the pattern repeats itself inside itself; layers finer than the pixels are left out.
   window.MOTS_DISH.make(canvas,{W}) → {set(tones,base), sym(d), fractal(λ), frame(now)}; .dial({tones,earth}) adds the Dish view to the dial page. */
(()=>{
"use strict";
const SYMS=[0,2,3,4,5,6];
const FRACS=[0,2,(1+Math.sqrt(5))/2];   // plain, octaves, golden (λ)          // d standing waves across half a turn: 2d-fold symmetry (0: one direction per tone)
const MAXC=96;                     // components drawn at most (tones × directions), the loudest first
const LUT=new Uint8ClampedArray(512*3);
for(let i=0;i<512;i++){const v=i/255.5-1,e=Math.pow(Math.abs(v),.8);let r,g,b;
  if(v>=0){r=7+e*233;g=8+e*197;b=15+e*115;if(e>.85){const k=(e-.85)/.15;r+=k*(250-r);g+=k*(244-g);b+=k*(225-b)}}
  else{r=7+e*33;g=8+e*87;b=15+e*105}
  LUT[i*3]=r;LUT[i*3+1]=g;LUT[i*3+2]=b}
function make(cv,o){
  o=o||{};const W=o.W||160;cv.width=W;cv.height=W;
  const cx=cv.getContext('2d'),img=cx.createImageData(W,W),px=img.data,acc=new Float32Array(W*W),tmp=new Float32Array(W*W),mask=new Float32Array(W*W);
  for(let y=0;y<W;y++)for(let x=0;x<W;x++){const dx=(x-W/2+.5)/(W/2),dy=(y-W/2+.5)/(W/2),r2=dx*dx+dy*dy;mask[y*W+x]=r2>1?0:r2>.9?(1-r2)*10:1}
  for(let i=3;i<px.length;i+=4)px[i]=255;
  const CX=new Float32Array(W),SX=new Float32Array(W),CY=new Float32Array(W),SY=new Float32Array(W);
  let tones=[],base=0,d=0,fr=0,peak=1,t0=performance.now();
  const api={
    set(t,b){tones=(t||[]).filter(x=>x&&x.f>0&&x.a>0);base=b||0},
    sym(v){d=+v||0},
    fractal(v){fr=+v||0},
    get frac(){return fr},
    get symmetry(){return d},
    frame(now){
      // (DISH-STEADY, Martin 3 Dec: "the dish image keeps moving - shouldn't it be stable?") what is drawn is the pattern averaged over time, as sand on
      // a Chladni plate or the ripples in Faraday's dish settle: waves of one pitch (a tone's directions) add before squaring, waves of different
      // pitches (other tones, fractal layers) add their energies, since their cross terms average away. Still while the pitches hold.
      acc.fill(0);
      const NL=fr?4:1,T=tones.slice().sort((a,b)=>b.a-a.a).slice(0,Math.max(1,Math.floor(MAXC/((d||1)*NL))));
      if(T.length){
        // (DISH-PITCH, Martin 3 Dec: "the base tone doesn't seem to shift the pattern") each pitch its own wavelength on a dish of fixed size, as on a
        // real plate: 100 Hz spans two fifths of the dish, so an octave up draws the same pattern twice as fine; waves finer than 3.2 px are left out
        const ref=100,K=2*Math.PI/(W/2.5),kmax=2*Math.PI/3.2;
        T.forEach((tn,i)=>{for(let L=0;L<NL;L++){
          const lam=L?Math.pow(fr,L):1,k=K*tn.f/ref*lam;if(k>kmax)break;
          const w=tn.a*Math.pow(lam,-.7),n=d||1;if(k>kmax)break;tmp.fill(0);
          for(let j=0;j<n;j++){
            const th=d?j*Math.PI/d:i*Math.PI/T.length,c=Math.cos(th)*k,s=Math.sin(th)*k;
            for(let q=0;q<W;q++){const X=q-W/2+.5;CX[q]=Math.cos(X*c);SX[q]=Math.sin(X*c);CY[q]=Math.cos(X*s);SY[q]=Math.sin(X*s)}
            for(let y=0,p=0;y<W;y++){const cy=CY[y],sy=SY[y];for(let x=0;x<W;x++,p++)tmp[p]+=CX[x]*cy-SX[x]*sy}
          }
          const w2=w*w;for(let p=0;p<tmp.length;p++)acc[p]+=w2*tmp[p]*tmp[p];
        }});
      }
      let m=0;for(let p=0;p<acc.length;p++){acc[p]=Math.sqrt(acc[p]);if(acc[p]*mask[p]>m)m=acc[p]*mask[p]}
      peak=Math.max(m,peak*.97,1e-6);const inv=1/(.85*peak);
      for(let p=0,o4=0;p<acc.length;p++,o4+=4){let v=acc[p]*inv;v=v>1?1:v;const l=((v+1)*255.5|0)*3,f=mask[p];px[o4]=LUT[l]*f;px[o4+1]=LUT[l+1]*f;px[o4+2]=LUT[l+2]*f}
      if(!T.length)for(let p=0,o4=0;p<acc.length;p++,o4+=4){px[o4]=px[o4+1]=px[o4+2]=0}
      cx.putImageData(img,0,0);return T.length}
  };
  return api}

/* ---------- words (the dial's view; Arithmos has its own) ---------- */
const TXD={
 en:{quietS:'Play the synthesiser to see its waves',fr:'Fractal',frOff:'Plain',frOct:'Octaves',frGold:'Golden',dish:'Dish',cap:'Each voice you hear is a wave crossing the dish',sym:'Symmetry',one:'One per voice',fold:n=>n+'-fold',quiet:'Begin the harmony to see its waves',tile:'tiles',never:'never repeats',pen:'Penrose'},
 pl:{quietS:'Włącz syntezator, by zobaczyć jego fale',fr:'Fraktal',frOff:'Zwykła',frOct:'Oktawy',frGold:'Złota',dish:'Misa',cap:'Każdy głos, który słyszysz, to fala przecinająca misę',sym:'Symetria',one:'Jedna na głos',fold:n=>n+'-krotna',quiet:'Rozpocznij harmonię, by zobaczyć jej fale',tile:'kafelki',never:'nie powtarza się',pen:'Penrose'},
 cy:{quietS:'Chwaraewch y syntheseinydd i weld ei donnau',fr:'Ffractal',frOff:'Plaen',frOct:'Wythfedau',frGold:'Euraidd',dish:'Dysgl',cap:'Mae pob llais a glywch yn don sy’n croesi’r ddysgl',sym:'Cymesuredd',one:'Un i bob llais',fold:n=>n+'-plyg',quiet:'Dechreuwch yr harmoni i weld ei thonnau',tile:'teils',never:'byth yn ailadrodd',pen:'Penrose'},
 de:{quietS:'Spiele den Synthesizer, um seine Wellen zu sehen',fr:'Fraktal',frOff:'Schlicht',frOct:'Oktaven',frGold:'Golden',dish:'Schale',cap:'Jede Stimme, die du hörst, ist eine Welle quer durch die Schale',sym:'Symmetrie',one:'Eine je Stimme',fold:n=>n+'-zählig',quiet:'Starte die Harmonie, um ihre Wellen zu sehen',tile:'Kacheln',never:'wiederholt sich nie',pen:'Penrose'},
 es:{quietS:'Toca el sintetizador para ver sus ondas',fr:'Fractal',frOff:'Simple',frOct:'Octavas',frGold:'Áurea',dish:'Cuenco',cap:'Cada voz que oyes es una onda que cruza el cuenco',sym:'Simetría',one:'Una por voz',fold:n=>'orden '+n,quiet:'Inicia la armonía para ver sus ondas',tile:'teselas',never:'nunca se repite',pen:'Penrose'},
 fr:{quietS:'Jouez du synthétiseur pour voir ses ondes',fr:'Fractale',frOff:'Simple',frOct:'Octaves',frGold:'Dorée',dish:'Coupelle',cap:'Chaque voix entendue est une onde qui traverse la coupelle',sym:'Symétrie',one:'Une par voix',fold:n=>'ordre '+n,quiet:'Lancez l’harmonie pour voir ses ondes',tile:'pavage',never:'ne se répète jamais',pen:'Penrose'},
 it:{quietS:'Suona il sintetizzatore per vederne le onde',fr:'Frattale',frOff:'Semplice',frOct:'Ottave',frGold:'Aurea',dish:'Piatto',cap:'Ogni voce che senti è un’onda che attraversa il piatto',sym:'Simmetria',one:'Una per voce',fold:n=>'ordine '+n,quiet:'Avvia l’armonia per vederne le onde',tile:'tassellatura',never:'non si ripete mai',pen:'Penrose'},
 zh:{quietS:'弹奏合成器即可看到它的波',fr:'分形',frOff:'普通',frOct:'八度',frGold:'黄金',dish:'水盘',cap:'你听到的每个声音都是一道穿过水盘的波',sym:'对称',one:'每个声音一道',fold:n=>n+'重',quiet:'开始和声即可看到它的波',tile:'可铺满',never:'永不重复',pen:'彭罗斯'},
 ja:{quietS:'シンセサイザーを鳴らすと波が見えます',fr:'フラクタル',frOff:'なし',frOct:'オクターブ',frGold:'黄金',dish:'水盤',cap:'聞こえる声の一つひとつが水盤を横切る波です',sym:'対称性',one:'声ごとに一つ',fold:n=>n+'回対称',quiet:'ハーモニーを始めると波が見えます',tile:'敷き詰め',never:'繰り返さない',pen:'ペンローズ'},
 vi:{quietS:'Chơi bộ tổng hợp âm để thấy sóng của nó',fr:'Fractal',frOff:'Thường',frOct:'Quãng tám',frGold:'Vàng',dish:'Đĩa nước',cap:'Mỗi giọng bạn nghe là một làn sóng băng qua đĩa',sym:'Đối xứng',one:'Mỗi giọng một hướng',fold:n=>'bậc '+n,quiet:'Bắt đầu hòa âm để thấy sóng của nó',tile:'lát kín',never:'không bao giờ lặp lại',pen:'Penrose'},
 bg:{quietS:'Свирете на синтезатора, за да видите вълните му',fr:'Фрактал',frOff:'Обикновена',frOct:'Октави',frGold:'Златна',dish:'Купа',cap:'Всеки глас, който чувате, е вълна през купата',sym:'Симетрия',one:'По една на глас',fold:n=>n+'-кратна',quiet:'Започнете хармонията, за да видите вълните ѝ',tile:'плочки',never:'никога не се повтаря',pen:'Пенроуз'},
 pt:{quietS:'Toque o sintetizador para ver suas ondas',fr:'Fractal',frOff:'Simples',frOct:'Oitavas',frGold:'Áurea',dish:'Prato',cap:'Cada voz que você ouve é uma onda que atravessa o prato',sym:'Simetria',one:'Uma por voz',fold:n=>'ordem '+n,quiet:'Comece a harmonia para ver suas ondas',tile:'ladrilhos',never:'nunca se repete',pen:'Penrose'},
 nb:{quietS:'Spill synthesizeren for å se bølgene',fr:'Fraktal',frOff:'Enkel',frOct:'Oktaver',frGold:'Gyllen',dish:'Skål',cap:'Hver stemme du hører, er en bølge over skålen',sym:'Symmetri',one:'Én per stemme',fold:n=>n+'-tallig',quiet:'Start harmonien for å se bølgene',tile:'fliser',never:'gjentar seg aldri',pen:'Penrose'},
 nn:{quietS:'Spel synthesizeren for å sjå bølgjene',fr:'Fraktal',frOff:'Enkel',frOct:'Oktavar',frGold:'Gyllen',dish:'Skål',cap:'Kvar stemme du høyrer, er ei bølgje over skåla',sym:'Symmetri',one:'Éi per stemme',fold:n=>n+'-tallig',quiet:'Start harmonien for å sjå bølgjene',tile:'fliser',never:'gjentek seg aldri',pen:'Penrose'}};
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
function frOpts(T,f){return FRACS.map((v,i)=>`<option value="${v}"${Math.abs(v-f)<1e-6?' selected':''}>${T.fr}: ${[T.frOff,T.frOct,T.frGold][i]}</option>`).join('')}
function symOpts(T,d){return SYMS.map(s=>`<option value="${s}"${s===d?' selected':''}>${s?T.fold(2*s)+' · '+(s<=3?T.tile:s===5?T.pen:T.never):T.one}</option>`).join('')}

/* ---------- the dial's view: a Dish chip beside Inner/Planets; the dish covers the orrery while it is on ---------- */
function dial(src){
  const L=(document.documentElement.lang||'en').slice(0,2),T=TXD[L]||TXD.en;
  const box=document.querySelector('.dial'),tools=box&&box.querySelector('.dial-tools');if(!box||!tools)return;
  const st=document.createElement('style');st.textContent=
   '.dishov{position:absolute;inset:0;z-index:3;display:grid;grid-template-rows:auto auto minmax(0,1fr);justify-items:center;background:radial-gradient(ellipse at center,#0c0f1f 0%,#05060c 72%);padding:calc(12px + 4.6rem) 12px calc(16px + 3.4rem)}'+
   '@media(min-width:700px){.dishov{padding-bottom:calc(16px + 2.8rem)}}.dishov .dishopts{display:flex;gap:.4rem;flex-wrap:wrap;justify-content:center;margin:0 0 8px}'+
   '.dishov[hidden]{display:none}.dishov p{margin:0 0 8px;font-size:.9rem;color:var(--vellum-dim,#a39c8b);text-align:center}'+
   '.dishov .dishc{height:100%;max-width:100%;aspect-ratio:1;border-radius:50%;box-shadow:0 0 0 1px var(--line,#2a2e4b),0 0 0 7px #0b0d19,0 0 0 8px #3a3220;align-self:center}'+
   '.dishov .dishq{position:absolute;inset:0;display:grid;place-items:center;color:var(--vellum-dim,#a39c8b);font-size:.95rem;pointer-events:none;text-align:center;padding:30%}.dishov .dishq[hidden]{display:none}'+
   '.dial-tools{z-index:4}.dishsym{pointer-events:auto;max-width:10rem;font:inherit;font-size:.8rem;color:var(--vellum,#e9e1cc);background:rgba(12,14,26,.85);border:1px solid var(--line,#2a2e4b);border-radius:999px;min-height:36px;padding:2px 10px}.dishsym[hidden]{display:none}';
  document.head.appendChild(st);
  const ov=document.createElement('div');ov.className='dishov';ov.hidden=true;
  ov.innerHTML=`<p>${T.cap}</p><div class="dishopts"><select class="dishsym dishfr" aria-label="${T.fr}"></select><select class="dishsym" aria-label="${T.sym}"></select></div><canvas class="dishc" aria-label="${T.dish}"></canvas><div class="dishq">${T.quiet}</div>`;
  box.insertBefore(ov,tools);
  const D=make(ov.querySelector('canvas'),{W:150});D.sym(+LS.get('mots.dish.sym','0'));D.fractal(+LS.get('mots.dish.fr','0'));
  const chips=document.createElement('div');chips.className='chips';
  chips.innerHTML=`<button class="chip" id="dishBtn" aria-pressed="false">${T.dish}</button>`;
  tools.appendChild(chips);
  const btn=chips.querySelector('#dishBtn'),sel=ov.querySelector('.dishsym:not(.dishfr)'),fsel=ov.querySelector('.dishfr'),q=ov.querySelector('.dishq');sel.innerHTML=symOpts(T,D.symmetry);fsel.innerHTML=frOpts(T,D.frac);
  fsel.onchange=()=>{D.fractal(+fsel.value);LS.set('mots.dish.fr',fsel.value)};
  sel.onchange=()=>{D.sym(+sel.value);LS.set('mots.dish.sym',sel.value)};
  let on=false,raf=0,last=0;
  const tick=now=>{raf=requestAnimationFrame(tick);if(now-last<1000/30)return;last=now;
    let t=[];try{t=src.tones()||[]}catch(e){}
    D.set(t,0);q.hidden=!!t.length;D.frame(now)};
  const show=v=>{on=v;ov.hidden=!v;btn.setAttribute('aria-pressed',String(v));
    box.classList.toggle('dish-on',v);LS.set('mots.dish.on',v?'1':'0');
    if(v&&!raf)raf=requestAnimationFrame(tick);if(!v&&raf){cancelAnimationFrame(raf);raf=0}};
  btn.onclick=()=>show(!on);
  if(LS.get('mots.dish.on','0')==='1')show(true);
  // the base of Arithmos: the Earth's note in the heaven last heard on the dial (with its name), every few seconds while it sings
  if(src.earth)setInterval(()=>{try{const e=src.earth();if(e&&e.hz>0)LS.set('mots.arith.base',JSON.stringify(e))}catch(e){}},3000);
  window.MOTS_DISH.dialOn=()=>on}

/* ---------- (SYNTH-DISH, Martin 3 Dec: "can we make the dish show the synth?") a Dish view on another page: a chip in o.chips, the dish laid over
   o.host (positioned) while it is on, o.tones() the sounding tones [{f,a}] (polled 30 times a second only while it shows) ---------- */
function view(o){
  const L=(document.documentElement.lang||'en').slice(0,2),T=TXD[L]||TXD.en;if(!o.host||!o.chips)return;
  const st=document.createElement('style');st.textContent=
   '.dishv{position:absolute;inset:0;z-index:3;display:grid;grid-template-rows:auto minmax(0,1fr);justify-items:center;align-items:center;gap:6px;background:radial-gradient(ellipse at center,#0c0f1f 0%,#05060c 72%);padding:8px}'+
   '.dishv[hidden]{display:none}.dishv .dishopts{display:flex;gap:.4rem;flex-wrap:wrap;justify-content:center}'+
   '.dishv .dishc{height:100%;max-height:100%;max-width:100%;aspect-ratio:1;border-radius:50%;box-shadow:0 0 0 1px var(--line,#2a2e4b),0 0 0 6px #0b0d19,0 0 0 7px #3a3220}'+
   '.dishv .dishq{position:absolute;inset:0;display:grid;place-items:center;color:var(--vellum-dim,#a39c8b);font-size:.95rem;pointer-events:none;text-align:center;padding:25%}.dishv .dishq[hidden]{display:none}'+
   '.dishv .dishsym{font:inherit;font-size:.8rem;color:var(--vellum,#e9e1cc);background:rgba(12,14,26,.85);border:1px solid var(--line,#2a2e4b);border-radius:999px;min-height:36px;padding:2px 10px;max-width:11rem}';
  document.head.appendChild(st);
  const ov=document.createElement('div');ov.className='dishv';ov.hidden=true;
  ov.innerHTML=`<div class="dishopts"><select class="dishsym dishfr" aria-label="${T.fr}"></select><select class="dishsym" aria-label="${T.sym}"></select></div><canvas class="dishc" aria-label="${T.dish}"></canvas><div class="dishq">${o.quiet||T.quietS}</div>`;
  o.host.appendChild(ov);
  const D=make(ov.querySelector('canvas'),{W:150});D.sym(+LS.get('mots.dish.sym','0'));D.fractal(+LS.get('mots.dish.fr','0'));
  const sel=ov.querySelector('.dishsym:not(.dishfr)'),fsel=ov.querySelector('.dishfr'),q=ov.querySelector('.dishq');sel.innerHTML=symOpts(T,D.symmetry);fsel.innerHTML=frOpts(T,D.frac);
  sel.onchange=()=>{D.sym(+sel.value);LS.set('mots.dish.sym',sel.value)};fsel.onchange=()=>{D.fractal(+fsel.value);LS.set('mots.dish.fr',fsel.value)};
  const btn=document.createElement('button');btn.type='button';btn.className=o.btnClass||'pb';btn.id=o.btnId||'dishBtn';btn.setAttribute('aria-pressed','false');btn.textContent='◎ '+T.dish;o.chips.appendChild(btn);
  let on=false,raf=0,last=0;const key=o.key||'mots.dish.view';
  const tick=now=>{raf=requestAnimationFrame(tick);if(now-last<1000/30||document.hidden)return;last=now;let t=[];try{t=o.tones()||[]}catch(e){}D.set(t,0);q.hidden=!!t.length;D.frame(now)};
  const show=v=>{on=v;ov.hidden=!v;btn.setAttribute('aria-pressed',String(v));LS.set(key,v?'1':'0');if(v&&!raf)raf=requestAnimationFrame(tick);if(!v&&raf){cancelAnimationFrame(raf);raf=0}};
  btn.onclick=()=>show(!on);if(LS.get(key,'0')==='1')show(true);
  return {show,get on(){return on}}}

window.MOTS_DISH={make,dial,view,SYMS,FRACS,TXD,symOpts,frOpts};
})();
