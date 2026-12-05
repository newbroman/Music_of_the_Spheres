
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
  const cx=cv.getContext('2d'),img=cx.createImageData(W,W),px=img.data,acc=new Float32Array(W*W),tmp=new Float32Array(W*W),mask=new Float32Array(W*W),aR=new Float32Array(W*W),aG=new Float32Array(W*W),aB=new Float32Array(W*W);
  for(let y=0;y<W;y++)for(let x=0;x<W;x++){const dx=(x-W/2+.5)/(W/2),dy=(y-W/2+.5)/(W/2),r2=dx*dx+dy*dy;mask[y*W+x]=r2>1?0:r2>.9?(1-r2)*10:1}
  for(let i=3;i<px.length;i+=4)px[i]=255;
  const CX=new Float32Array(W),SX=new Float32Array(W),CY=new Float32Array(W),SY=new Float32Array(W);
  let tones=[],base=0,d=0,fr=0,peak=1e-9,colour=true,lastKey='',t0=performance.now(),style='plate';
  const PR=new Float32Array(W*W),PT=new Float32Array(W*W);for(let y=0;y<W;y++)for(let x=0;x<W;x++){const dx=(x-W/2+.5)/(W/2),dy=(y-W/2+.5)/(W/2);PR[y*W+x]=Math.sqrt(dx*dx+dy*dy);PT[y*W+x]=Math.atan2(dy,dx)}
  const MODEF=new Map();
  /* (DISH-EASE, Martin 5 Dec: "in Eno the dish doesn't slowly evolve, the pattern jumps") with o.smooth (seconds) a new pattern is eased in:
     every frame the picture moves part of the way toward it (time constant o.smooth), and keeps moving after the notes have settled */
  let SM=o&&o.smooth||0;let sm=null,tg=null,blend=false,NOW=0,lastT=0;
  function present(){if(!SM){cx.putImageData(img,0,0);return}if(!sm){sm=new Float32Array(px.length);tg=new Float32Array(px.length);for(let q=0;q<px.length;q++)sm[q]=px[q];lastT=NOW}
    for(let q=0;q<px.length;q++)tg[q]=px[q];blend=true;step()}
  function step(){const dt=Math.min(.2,Math.max(0,(NOW-lastT)/1000));lastT=NOW;const k=1-Math.exp(-dt/SM);let mx=0;
    for(let q=0;q<px.length;q++){if((q&3)===3)continue;const df=tg[q]-sm[q];sm[q]+=k*df;const a=df<0?-df:df;if(a>mx)mx=a;px[q]=sm[q]}
    cx.putImageData(img,0,0);if(mx<1.5)blend=false}
  const api={
    smooth(v){if(SM&&v>0)SM=v},
    set(t,b){tones=(t||[]).filter(x=>x&&x.f>0&&x.a>0);base=b||0},
    sym(v){d=+v||0},
    fractal(v){fr=+v||0},
    style(v){style=v==='waves'?'waves':'plate'},
    colour(v){colour=!!v},
    get styleNow(){return style},
    get frac(){return fr},
    get symmetry(){return d},
    frame(now){
      // (DISH-LIGHT, 3 Dec) the picture is steady, so it is drawn again only when something changes: a note moving by a twentieth of a
      // semitone or more, a level by 3 %, or the style, symmetry, fractal or colour; a still chord costs nothing after its first frame
      const key=style+'|'+d+'|'+fr+'|'+colour+'|'+base+'|'+tones.map(t=>Math.round(240*Math.log2(t.f))+':'+Math.round(t.a*1000/Math.max(.001,tones[0].a)/30)).join(',');
      NOW=now||performance.now();if(key===lastKey){if(blend)step();return tones.length}lastKey=key;
      if(style==='plate')return plateFrame();
      // (DISH-STEADY, Martin 3 Dec: "the dish image keeps moving - shouldn't it be stable?") what is drawn is the pattern averaged over time, as sand on
      // a Chladni plate or the ripples in Faraday's dish settle: waves of one pitch (a tone's directions) add before squaring, waves of different
      // pitches (other tones, fractal layers) add their energies, since their cross terms average away. Still while the pitches hold.
      acc.fill(0);aR.fill(0);aG.fill(0);aB.fill(0);
      const NL=fr?4:1,T=tones.slice().sort((a,b)=>b.a-a.a).slice(0,Math.max(1,Math.floor(MAXC/((d||1)*NL))));
      if(T.length){
        // "Ratio waves": the wavelengths relative to the lowest tone (or the page's base), so the picture shows the ratios between the notes
        // (Martin 3 Dec: scaled by absolute pitch it only zoomed, and a low base left no structure); waves finer than 3.2 px are left out
        const ref=base||Math.min(...T.map(x=>x.f)),rmax=Math.max(...T.map(x=>x.f/ref)),K=Math.min(2*Math.PI*5/W,2*Math.PI/(3.2*rmax)),kmax=2*Math.PI/3.2;
        T.forEach((tn,i)=>{for(let L=0;L<NL;L++){
          const lam=L?Math.pow(fr,L):1,k=K*tn.f/ref*lam;if(k>kmax)break;
          const w=tn.a*Math.pow(lam,-.7),n=d||1;if(k>kmax)break;tmp.fill(0);
          for(let j=0;j<n;j++){
            const th=d?j*Math.PI/d:i*Math.PI/T.length,c=Math.cos(th)*k,s=Math.sin(th)*k;
            for(let q=0;q<W;q++){const X=q-W/2+.5;CX[q]=Math.cos(X*c);SX[q]=Math.sin(X*c);CY[q]=Math.cos(X*s);SY[q]=Math.sin(X*s)}
            for(let y=0,p=0;y<W;y++){const cy=CY[y],sy=SY[y];for(let x=0;x<W;x++,p++)tmp[p]+=CX[x]*cy-SX[x]*sy}
          }
          addE(tmp,w*w,hueRGB(tn.f),true);
        }});
      }
      finish(T,.85);
      present();return T.length}
  };
  /* (CHLADNI, Martin 3 Dec: "base note now acts as a zoom and there is no structure in the pattern"; his choice: a Chladni plate) a round plate,
     simplified as a membrane fixed at its rim: its shapes are J_m(j_mn r)·cos(mθ), m spokes (nodal diameters) and n rings. A pitch chooses the
     shape whose j_mn is nearest 0.8·√f (Chladni's law: the pitch rises with the square of the shape's fineness), capped at j = 40, so a
     different base gives a different figure, not a zoom. Several tones: their energies add (time-averaged, as the sand settles). The dark lines
     are where the plate stays still. Shapes are cached by (m, n). */
  function modeField(m,n){const key=m+'_'+n;let F=MODEF.get(key);if(F)return F;
    const j=BZ.zero(m,n),Rt=new Float32Array(257);for(let i=0;i<=256;i++)Rt[i]=BZ.J(m,j*i/256);
    F=new Float32Array(W*W);for(let p=0;p<F.length;p++){const r=PR[p];if(r>1)continue;const u=r*256,i0=u|0,fu=u-i0;F[p]=(Rt[i0]*(1-fu)+Rt[Math.min(256,i0+1)]*fu)*Math.cos(m*PT[p])}
    if(MODEF.size>64)MODEF.clear();MODEF.set(key,F);return F}
  function plateFrame(){
    acc.fill(0);aR.fill(0);aG.fill(0);aB.fill(0);const T=tones.slice().sort((a,b)=>b.a-a.a).slice(0,24);
    /* (DISH-HIGH, Martin 5 Dec: Eno's piano did not change the dish) a pitch above the finest shape (j 40, ~2500 Hz) is taken down by octaves
       into range, so high notes keep shapes of their own instead of all landing on the same finest one */
    T.forEach(tn=>{let jf=.8*Math.sqrt(tn.f);while(jf>40)jf/=Math.SQRT2;const mn=BZ.nearest(jf);addE(modeField(mn[0],mn[1]),tn.a*tn.a,hueRGB(tn.f),true)});
    finish(T,.8);
    present();return T.length}
  /* (DISH-COLOUR, Martin 3 Dec: "can you add more colour") each note its own colour, round the colour wheel in the order of fifths (C red, G orange,
     D yellow … so notes a fifth apart sit side by side and a consonance blends gently); a pixel takes the colours of the notes vibrating there,
     weighted by their energy; brightness as before (dark where the plate is still, white-hot where it moves most). colour:false keeps the gold. */
  function hueRGB(f){const pc=((Math.round(12*Math.log2(f/261.63))%12)+12)%12,h=((pc*7)%12)/12;const k=n=>(n+h*6)%6,c=n=>1-Math.max(0,Math.min(k(n),4-k(n),1));return [c(5),c(3),c(1)]}
  function addE(F,w2,col,sq){if(colour){const [r,g,b]=col;for(let p=0;p<F.length;p++){const e=w2*(sq?F[p]*F[p]:F[p]);acc[p]+=e;aR[p]+=e*r;aG[p]+=e*g;aB[p]+=e*b}}else for(let p=0;p<F.length;p++)acc[p]+=w2*(sq?F[p]*F[p]:F[p])}
  function finish(T,k){
    let m=0;for(let p=0;p<acc.length;p++){const e=acc[p];acc[p]=Math.sqrt(e);if(acc[p]*mask[p]>m)m=acc[p]*mask[p]}
    peak=Math.max(m,peak*.9,1e-9);const inv=1/(k*peak);
    for(let p=0,o4=0;p<acc.length;p++,o4+=4){let v=acc[p]*inv;v=v>1?1:v;const f=mask[p];
      if(colour&&T.length){const e=acc[p]*acc[p]||1e-12,r=aR[p]/e,g=aG[p]/e,b=aB[p]/e,L=Math.pow(v,1.1),wh=v>.82?(v-.82)/.18:0;
        px[o4]=(18+L*(255*r*.92+20)*(1-wh)+255*wh)*f;px[o4+1]=(16+L*(255*g*.92+20)*(1-wh)+250*wh)*f;px[o4+2]=(30+L*(255*b*.92+30)*(1-wh)+240*wh)*f}
      else{const l=((v+1)*255.5|0)*3;px[o4]=LUT[l]*f;px[o4+1]=LUT[l+1]*f;px[o4+2]=LUT[l+2]*f}}
    if(!T.length)for(let p=0,o4=0;p<acc.length;p++,o4+=4){px[o4]=px[o4+1]=px[o4+2]=0}}
  return api}
/* Bessel functions J_m by their integral, and their zeros j_mn (m 0–30, up to 41), found once */
const BZ=(()=>{const N=160,tab=[];
  function J(m,x){let s=0;for(let i=0;i<=N;i++){const t=Math.PI*i/N,w=i===0||i===N?.5:1;s+=w*Math.cos(m*t-x*Math.sin(t))}return s/N}
  let Z=null;function build(){Z=[];for(let m=0;m<=30;m++){const z=[];let x=.05,prev=J(m,x);for(x=.1;x<=41.5;x+=.05){const v=J(m,x);if((v<0)!==(prev<0)&&x>m*.9){let a=x-.05,b=x;for(let k=0;k<30;k++){const c=(a+b)/2;((J(m,c)<0)===(J(m,a)<0))?a=c:b=c}z.push((a+b)/2)}prev=v}
      Z.push(z);z.forEach((j,n)=>tab.push([j,m,n+1]))}tab.sort((a,b)=>a[0]-b[0])}
  return {J,zero(m,n){if(!Z)build();return Z[m][n-1]},nearest(j){if(!Z)build();let best=tab[0];for(const t of tab)if(Math.abs(t[0]-j)<Math.abs(best[0]-j))best=t;return [best[1],best[2]]}}})();

/* ---------- words (the dial's view; Arithmos has its own) ---------- */
const TXD={
 en:{quietD:'Between notes: the dish fills again when the band plays',pl:'Planets',plTip:'Show the planets over the dish',buzzLvl:'Vibration strength',buzz:'Vibrate',buzzTip:'Feel the dish: a tap when the pattern changes, and a slow throb while it is full',full:'Full screen',fullX:'Leave full screen',style:'Pattern',plate:'Chladni plate',waves:'Ratio waves',quietS:'Play the synthesiser to see its waves',fr:'Fractal',frOff:'Plain',frOct:'Octaves',frGold:'Golden',dish:'Dish',cap:'Each voice you hear is a wave crossing the dish',sym:'Symmetry',one:'One per voice',fold:n=>n+'-fold',quiet:'Begin the harmony to see its waves',tile:'tiles',never:'never repeats',pen:'Penrose'},
 pl:{quietD:'Między nutami: talerz wypełni się, gdy zespół zagra',pl:'Planety',plTip:'Pokaż planety na talerzu',buzzLvl:'Siła wibracji',buzz:'Wibracje',buzzTip:'Poczuj talerz: stuknięcie, gdy wzór się zmienia, i wolne pulsowanie, gdy jest pełny',full:'Pełny ekran',fullX:'Zamknij pełny ekran',style:'Wzór',plate:'Płyta Chladniego',waves:'Fale proporcji',quietS:'Włącz syntezator, by zobaczyć jego fale',fr:'Fraktal',frOff:'Zwykła',frOct:'Oktawy',frGold:'Złota',dish:'Misa',cap:'Każdy głos, który słyszysz, to fala przecinająca misę',sym:'Symetria',one:'Jedna na głos',fold:n=>n+'-krotna',quiet:'Rozpocznij harmonię, by zobaczyć jej fale',tile:'kafelki',never:'nie powtarza się',pen:'Penrose'},
 cy:{quietD:'Rhwng nodau: daw\'r ddysgl yn ôl pan fydd y band yn chwarae',pl:'Planedau',plTip:'Dangos y planedau dros y ddysgl',buzzLvl:'Cryfder y dirgryniad',buzz:'Dirgrynu',buzzTip:'Teimlo’r ddysgl: tap pan fydd y patrwm yn newid, a churiad araf tra mae’n llawn',full:'Sgrin lawn',fullX:'Gadael y sgrin lawn',style:'Patrwm',plate:'Plât Chladni',waves:'Tonnau cymarebau',quietS:'Chwaraewch y syntheseinydd i weld ei donnau',fr:'Ffractal',frOff:'Plaen',frOct:'Wythfedau',frGold:'Euraidd',dish:'Dysgl',cap:'Mae pob llais a glywch yn don sy’n croesi’r ddysgl',sym:'Cymesuredd',one:'Un i bob llais',fold:n=>n+'-plyg',quiet:'Dechreuwch yr harmoni i weld ei thonnau',tile:'teils',never:'byth yn ailadrodd',pen:'Penrose'},
 de:{quietD:'Zwischen den Tönen: die Schale füllt sich wieder, wenn die Band spielt',pl:'Planeten',plTip:'Die Planeten über der Schale zeigen',buzzLvl:'Vibrationsstärke',buzz:'Vibrieren',buzzTip:'Spüre die Schale: ein Tippen, wenn das Muster wechselt, und ein langsames Pochen, solange sie voll ist',full:'Vollbild',fullX:'Vollbild verlassen',style:'Muster',plate:'Chladni-Platte',waves:'Verhältniswellen',quietS:'Spiele den Synthesizer, um seine Wellen zu sehen',fr:'Fraktal',frOff:'Schlicht',frOct:'Oktaven',frGold:'Golden',dish:'Schale',cap:'Jede Stimme, die du hörst, ist eine Welle quer durch die Schale',sym:'Symmetrie',one:'Eine je Stimme',fold:n=>n+'-zählig',quiet:'Starte die Harmonie, um ihre Wellen zu sehen',tile:'Kacheln',never:'wiederholt sich nie',pen:'Penrose'},
 es:{quietD:'Entre notas: el plato vuelve a llenarse cuando toca la banda',pl:'Planetas',plTip:'Mostrar los planetas sobre el plato',buzzLvl:'Intensidad de la vibración',buzz:'Vibrar',buzzTip:'Siente el plato: un toque cuando cambia el dibujo y un latido lento mientras está lleno',full:'Pantalla completa',fullX:'Salir de pantalla completa',style:'Patrón',plate:'Placa de Chladni',waves:'Ondas de proporción',quietS:'Toca el sintetizador para ver sus ondas',fr:'Fractal',frOff:'Simple',frOct:'Octavas',frGold:'Áurea',dish:'Cuenco',cap:'Cada voz que oyes es una onda que cruza el cuenco',sym:'Simetría',one:'Una por voz',fold:n=>'orden '+n,quiet:'Inicia la armonía para ver sus ondas',tile:'teselas',never:'nunca se repite',pen:'Penrose'},
 fr:{quietD:'Entre les notes : le disque se remplit dès que le groupe joue',pl:'Planètes',plTip:'Montrer les planètes sur le disque',buzzLvl:'Force de la vibration',buzz:'Vibrer',buzzTip:'Sens la plaque : une petite tape quand le motif change, et une pulsation lente tant qu’elle est pleine',full:'Plein écran',fullX:'Quitter le plein écran',style:'Motif',plate:'Plaque de Chladni',waves:'Ondes des rapports',quietS:'Jouez du synthétiseur pour voir ses ondes',fr:'Fractale',frOff:'Simple',frOct:'Octaves',frGold:'Dorée',dish:'Coupelle',cap:'Chaque voix entendue est une onde qui traverse la coupelle',sym:'Symétrie',one:'Une par voix',fold:n=>'ordre '+n,quiet:'Lancez l’harmonie pour voir ses ondes',tile:'pavage',never:'ne se répète jamais',pen:'Penrose'},
 it:{quietD:'Tra una nota e l\'altra: il piatto si riempie quando la band suona',pl:'Pianeti',plTip:'Mostra i pianeti sul piatto',buzzLvl:'Intensità della vibrazione',buzz:'Vibrazione',buzzTip:'Senti il piatto: un tocco quando il disegno cambia e un battito lento finché è pieno',full:'Schermo intero',fullX:'Esci da schermo intero',style:'Motivo',plate:'Piastra di Chladni',waves:'Onde dei rapporti',quietS:'Suona il sintetizzatore per vederne le onde',fr:'Frattale',frOff:'Semplice',frOct:'Ottave',frGold:'Aurea',dish:'Piatto',cap:'Ogni voce che senti è un’onda che attraversa il piatto',sym:'Simmetria',one:'Una per voce',fold:n=>'ordine '+n,quiet:'Avvia l’armonia per vederne le onde',tile:'tassellatura',never:'non si ripete mai',pen:'Penrose'},
 zh:{quietD:'音符之间：乐队一演奏，盘面就会再次出现图案',pl:'行星',plTip:'在盘上显示行星',buzzLvl:'振动强度',buzz:'振动',buzzTip:'感受圆盘：图案变化时轻触一下，能量充盈时缓慢搏动',full:'全屏',fullX:'退出全屏',style:'图样',plate:'克拉尼板',waves:'比例波',quietS:'弹奏合成器即可看到它的波',fr:'分形',frOff:'普通',frOct:'八度',frGold:'黄金',dish:'水盘',cap:'你听到的每个声音都是一道穿过水盘的波',sym:'对称',one:'每个声音一道',fold:n=>n+'重',quiet:'开始和声即可看到它的波',tile:'可铺满',never:'永不重复',pen:'彭罗斯'},
 ja:{quietD:'音の合間：バンドが演奏すると皿に模様が戻ります',pl:'惑星',plTip:'皿の上に惑星を表示',buzzLvl:'振動の強さ',buzz:'振動',buzzTip:'皿を感じる：模様が変わると軽くトン、満ちている間はゆっくり脈打ちます',full:'全画面',fullX:'全画面を終了',style:'模様',plate:'クラドニ板',waves:'比の波',quietS:'シンセサイザーを鳴らすと波が見えます',fr:'フラクタル',frOff:'なし',frOct:'オクターブ',frGold:'黄金',dish:'水盤',cap:'聞こえる声の一つひとつが水盤を横切る波です',sym:'対称性',one:'声ごとに一つ',fold:n=>n+'回対称',quiet:'ハーモニーを始めると波が見えます',tile:'敷き詰め',never:'繰り返さない',pen:'ペンローズ'},
 vi:{quietD:'Giữa các nốt: đĩa sẽ hiện lại khi ban nhạc chơi',pl:'Hành tinh',plTip:'Hiện các hành tinh trên đĩa',buzzLvl:'Độ mạnh rung',buzz:'Rung',buzzTip:'Cảm nhận chiếc đĩa: một cái chạm khi hoa văn đổi, và nhịp đập chậm khi nó đầy',full:'Toàn màn hình',fullX:'Thoát toàn màn hình',style:'Hoa văn',plate:'Tấm Chladni',waves:'Sóng tỉ lệ',quietS:'Chơi bộ tổng hợp âm để thấy sóng của nó',fr:'Fractal',frOff:'Thường',frOct:'Quãng tám',frGold:'Vàng',dish:'Đĩa nước',cap:'Mỗi giọng bạn nghe là một làn sóng băng qua đĩa',sym:'Đối xứng',one:'Mỗi giọng một hướng',fold:n=>'bậc '+n,quiet:'Bắt đầu hòa âm để thấy sóng của nó',tile:'lát kín',never:'không bao giờ lặp lại',pen:'Penrose'},
 bg:{quietD:'Между нотите: чинията се изпълва отново, когато групата свири',pl:'Планети',plTip:'Покажи планетите върху чинията',buzzLvl:'Сила на вибрацията',buzz:'Вибрация',buzzTip:'Усети чинията: потупване, когато фигурата се смени, и бавно пулсиране, докато е пълна',full:'Цял екран',fullX:'Изход от цял екран',style:'Шарка',plate:'Плоча на Хладни',waves:'Вълни на съотношенията',quietS:'Свирете на синтезатора, за да видите вълните му',fr:'Фрактал',frOff:'Обикновена',frOct:'Октави',frGold:'Златна',dish:'Купа',cap:'Всеки глас, който чувате, е вълна през купата',sym:'Симетрия',one:'По една на глас',fold:n=>n+'-кратна',quiet:'Започнете хармонията, за да видите вълните ѝ',tile:'плочки',never:'никога не се повтаря',pen:'Пенроуз'},
 pt:{quietD:'Entre notas: o prato volta a encher-se quando a banda toca',pl:'Planetas',plTip:'Mostrar os planetas sobre o prato',buzzLvl:'Intensidade da vibração',buzz:'Vibrar',buzzTip:'Sente o prato: um toque quando o desenho muda e uma pulsação lenta enquanto está cheio',full:'Tela cheia',fullX:'Sair da tela cheia',style:'Padrão',plate:'Placa de Chladni',waves:'Ondas de razão',quietS:'Toque o sintetizador para ver suas ondas',fr:'Fractal',frOff:'Simples',frOct:'Oitavas',frGold:'Áurea',dish:'Prato',cap:'Cada voz que você ouve é uma onda que atravessa o prato',sym:'Simetria',one:'Uma por voz',fold:n=>'ordem '+n,quiet:'Comece a harmonia para ver suas ondas',tile:'ladrilhos',never:'nunca se repete',pen:'Penrose'},
 nb:{quietD:'Mellom tonene: fatet fylles igjen når bandet spiller',pl:'Planeter',plTip:'Vis planetene over fatet',buzzLvl:'Vibrasjonsstyrke',buzz:'Vibrer',buzzTip:'Kjenn fatet: et dunk når mønsteret skifter, og en langsom puls mens det er fullt',full:'Fullskjerm',fullX:'Lukk fullskjerm',style:'Mønster',plate:'Chladni-plate',waves:'Forholdsbølger',quietS:'Spill synthesizeren for å se bølgene',fr:'Fraktal',frOff:'Enkel',frOct:'Oktaver',frGold:'Gyllen',dish:'Skål',cap:'Hver stemme du hører, er en bølge over skålen',sym:'Symmetri',one:'Én per stemme',fold:n=>n+'-tallig',quiet:'Start harmonien for å se bølgene',tile:'fliser',never:'gjentar seg aldri',pen:'Penrose'},
 nn:{quietD:'Mellom tonane: fatet fyllest igjen når bandet spelar',pl:'Planetar',plTip:'Vis planetane over fatet',buzzLvl:'Vibrasjonsstyrke',buzz:'Vibrer',buzzTip:'Kjenn fatet: eit dunk når mønsteret skiftar, og ein langsam puls medan det er fullt',full:'Fullskjerm',fullX:'Lukk fullskjerm',style:'Mønster',plate:'Chladni-plate',waves:'Forholdsbølgjer',quietS:'Spel synthesizeren for å sjå bølgjene',fr:'Fraktal',frOff:'Enkel',frOct:'Oktavar',frGold:'Gyllen',dish:'Skål',cap:'Kvar stemme du høyrer, er ei bølgje over skåla',sym:'Symmetri',one:'Éi per stemme',fold:n=>n+'-tallig',quiet:'Start harmonien for å sjå bølgjene',tile:'fliser',never:'gjentek seg aldri',pen:'Penrose'}};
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
   'html.mots-proj .dishv.full{z-index:9000!important;visibility:visible!important;grid-template-rows:minmax(0,1fr) auto}html.mots-proj .dishv.full .dishopts{order:2;margin:0 0 70px}html.mots-proj .dishv.full *{visibility:visible!important}html.mots-proj .dishv .dishfull{display:none}'+
   '.dishv .dishpl{position:absolute;pointer-events:none;border-radius:50%;z-index:1}.dishv .dishpl[hidden]{display:none}.dishv .dishplb[aria-pressed=true]{background:#c9984f;color:#10131f;border-color:#f0c77a;font-weight:600}'+'.dishv .dishbuzzw{position:relative;display:inline-block}.dishv .dishbuzzdd{position:absolute;left:50%;top:calc(100% + 6px);transform:translateX(-50%);z-index:6;display:flex;align-items:center;gap:8px;padding:8px 10px;background:rgba(12,14,26,.96);border:1px solid #c9984f;border-radius:12px;box-shadow:0 6px 18px rgba(0,0,0,.5);white-space:nowrap}.dishv .dishbuzzdd[hidden]{display:none}.dishv.full .dishbuzzdd{top:auto;bottom:calc(100% + 6px)}'+'.dishv .dishbuzzlvl{width:8rem;accent-color:#c9984f;vertical-align:middle}.dishv .dishbuzzoff{min-width:36px;min-height:36px;border-radius:999px;border:1px solid var(--line,#2a2e4b);background:transparent;color:var(--vellum,#e9e1cc);font:inherit;cursor:pointer}'+'.dishv.nofull .dishfull{display:none!important}'+
   '.dishv .dishbuzz[aria-pressed=true]{background:#c9984f;color:#10131f;border-color:#f0c77a;font-weight:600}'+
   '.dishv.full{position:fixed;inset:0;z-index:9999;padding:max(10px,env(safe-area-inset-top)) 10px max(10px,env(safe-area-inset-bottom))}.dishv .dishfull{min-width:36px}.dishv.full .dishc{height:auto;max-height:none;width:min(calc(100vw - 20px),calc(100dvh - 90px),calc(100vh - 90px))}'+
   '.dishv[hidden]{display:none}.dishv .dishopts{display:flex;gap:.4rem;flex-wrap:wrap;justify-content:center}'+
   '.dishv .dishc{height:100%;max-height:100%;max-width:100%;aspect-ratio:1;border-radius:50%;box-shadow:0 0 0 1px var(--line,#2a2e4b),0 0 0 6px #0b0d19,0 0 0 7px #3a3220}'+
   '.dishv .dishq{position:absolute;inset:0;display:grid;place-items:center;color:var(--vellum-dim,#a39c8b);font-size:.95rem;pointer-events:none;text-align:center;padding:25%}.dishv .dishq[hidden]{display:none}'+
   '.dishv .dishsym[hidden]{display:none}.dishv .dishsym{font:inherit;font-size:.8rem;color:var(--vellum,#e9e1cc);background:rgba(12,14,26,.85);border:1px solid var(--line,#2a2e4b);border-radius:999px;min-height:36px;padding:2px 10px;max-width:11rem}';
  document.head.appendChild(st);
  const ov=document.createElement('div');ov.className='dishv';ov.hidden=true;
  ov.innerHTML=`<div class="dishopts"><select class="dishsym dishst" aria-label="${T.style}"><option value="plate">${T.plate}</option><option value="waves">${T.waves}</option></select><select class="dishsym dishfr" aria-label="${T.fr}"></select><select class="dishsym dishsy" aria-label="${T.sym}"></select>${(window.MotsShell&&MotsShell.vibrate)||navigator.vibrate?`<span class="dishbuzzw"><button type="button" class="dishsym dishbuzz" aria-pressed="false" aria-expanded="false" title="${T.buzzTip}">📳 ${T.buzz}</button><span class="dishbuzzdd" hidden><input type="range" class="dishbuzzlvl" min="1" max="4" step="1" aria-label="${T.buzzLvl}" title="${T.buzzLvl}"><button type="button" class="dishbuzzoff" aria-label="${T.buzz} ✕" title="${T.buzz} ✕">✕</button></span></span>`:''}${o.planets?`<button type="button" class="dishsym dishplb" aria-pressed="false" title="${T.plTip}">🪐 ${T.pl}</button>`:''}<button type="button" class="dishsym dishfull" aria-pressed="false" aria-label="${T.full}" title="${T.full}">⛶</button></div><canvas class="dishc" aria-label="${T.dish}"></canvas><canvas class="dishc dishbig" aria-label="${T.dish}" hidden></canvas><canvas class="dishpl" aria-hidden="true" hidden></canvas>`;
  /* (DISH-ONEFULL, Martin 5 Dec: "two fullscreen buttons in the sky pane, we only need one") where the page has its own full view the dish's ⛶ goes */
  if(o.fullView)ov.classList.add('nofull');
  o.host.appendChild(ov);
  const D=make(ov.querySelector('canvas'),{W:150,smooth:.9});D.sym(+LS.get('mots.dish.sym','0'));D.fractal(+LS.get('mots.dish.fr','0'));D.style(LS.get('mots.dish.style','plate'));
  /* DISH-FULL (Martin 3 Dec: "enlarge it so it becomes full screen"): the ⛶ button lays the dish over the whole screen (the browser's full screen
     where allowed, else a fixed layer), drawn by a finer engine (256 px) made on first use; Esc, Back or ⛶ again returns */
  let B=null,cur=D,full=false;const big=ov.querySelector('.dishbig'),small=ov.querySelector('.dishc:not(.dishbig)'),fb=ov.querySelector('.dishfull');
  const syncE=E=>{E.style(D.styleNow);E.sym(D.symmetry);E.fractal(D.frac)};
  const setFull=v=>{if(v===full)return;full=v;ov.classList.toggle('full',v);fb.setAttribute('aria-pressed',String(v));fb.setAttribute('aria-label',v?T.fullX:T.full);fb.title=v?T.fullX:T.full;
    if(v&&!B)B=make(big,{W:256,smooth:.9});if(B)syncE(B);cur=v?B:D;big.hidden=!v;small.hidden=v;
    /* (DISH-FULL-APP, Martin 4 Dec: in the app the ⛶ did not fill the screen) the whole page goes full screen, as Dance's show does (the app's
       WebView shows a page, not a single element, full screen), and the fixed layer covers it */
    const H=document.documentElement;try{if(v&&H.requestFullscreen&&!document.fullscreenElement)H.requestFullscreen().catch(()=>{});if(!v&&document.fullscreenElement===H&&!H.classList.contains('mots-proj'))document.exitFullscreen().catch(()=>{})}catch(e){}};
  fb.onclick=()=>{if(!full&&o.fullView&&o.fullView())return;setFull(!full)};
  document.addEventListener('fullscreenchange',()=>{if(full&&!document.fullscreenElement)setFull(false)});
  document.addEventListener('keydown',e=>{if(full&&e.key==='Escape')setFull(false)});
  const sel=ov.querySelector('.dishsy'),fsel=ov.querySelector('.dishfr'),ssel=ov.querySelector('.dishst'),q=ov.querySelector('.dishq');sel.innerHTML=symOpts(T,D.symmetry);fsel.innerHTML=frOpts(T,D.frac);ssel.value=D.styleNow;
  const wv=()=>{sel.hidden=fsel.hidden=D.styleNow!=='waves'};wv();
  sel.onchange=()=>{D.sym(+sel.value);LS.set('mots.dish.sym',sel.value);if(B)syncE(B)};fsel.onchange=()=>{D.fractal(+fsel.value);LS.set('mots.dish.fr',fsel.value);if(B)syncE(B)};
  ssel.onchange=()=>{D.style(ssel.value);LS.set('mots.dish.style',ssel.value);wv();if(B)syncE(B)};
  const btn=document.createElement('button');btn.type='button';btn.className=o.btnClass||'pb';btn.id=o.btnId||'dishBtn';btn.setAttribute('aria-pressed','false');btn.textContent='◎ '+T.dish;o.chips.appendChild(btn);
  let on=false,raf=0,last=0;const key=o.key||'mots.dish.view';
  /* DISH-BUZZ (Martin 4 Dec: "use vibration in the app too to go with the display", his choice: the dish). Off until 📳 is pressed
     (mots.dish.buzz). A tap when the pattern changes (its length by how much of the chord moved, 12–45 ms); and while the dish is full of
     energy a slow throb at the lowest note folded down by octaves to 1–2 a second (the plate's fundamental, felt), 8–35 ms by the energy.
     Only while the dish is shown, the page is in view and something sounds; never more than one call in 120 ms; stopped on hide. */
  /* (DISH-BUZZ-3, Martin 5 Dec: "I cannot detect vibrate. Perhaps we should have a slider to increase the level") a strength slider beside 📳
     (shown while it is on; mots.dish.buzzlvl, 1 gentle … 4 strongest, default 3): every pulse ×0.8 / ×1.6 / ×3 / ×5 in length and
     stronger where the motor can vary it, since many phone motors don't let a pulse under ~40 ms be felt at all */
  const bl=ov.querySelector('.dishbuzzlvl'),BK=[0,.8,1.6,3,5];let bLv=+(LS.get('mots.dish.buzzlvl','3'))||3;if(bl){bl.value=bLv;bl.oninput=()=>{bLv=+bl.value;LS.set('mots.dish.buzzlvl',String(bLv));bLast=0;vib(40,performance.now(),255)}}
  const bb=ov.querySelector('.dishbuzz');let buzz=false,bCh=0,bLast=0,bNext=0,bKey='',bPk=.001;
  /* (DISH-BUZZ-2, Martin 4 Dec: "can't feel the vibration and I can't tell if it is on") the app's own vibrator when it has one
     (MotsShell.vibrate(ms, strength 1–255), as media, so the phone's touch-vibration setting doesn't mute it), else the browser's; the
     button lit gold with ✓ while on; a firm 60 ms buzz when switched on, so you know it works */
  const NV=window.MotsShell&&MotsShell.vibrate?MotsShell:null;
  const vib=(ms,now,amp)=>{if(now<bLast)return;const k=BK[bLv]||3,d=Math.min(400,Math.round(ms*k));bLast=now+Math.max(120,d+40);const a=Math.min(255,Math.round((amp||200)*(.55+.15*bLv)));try{if(NV)NV.vibrate(d,a);else navigator.vibrate(d)}catch(e){}};
  const vStop=()=>{try{if(NV)NV.vibrate(0,0);else if(navigator.vibrate)navigator.vibrate(0)}catch(e){}};
  const setBuzz=v=>{buzz=!!v&&!!bb;if(bb)bb.setAttribute('aria-pressed',String(buzz));LS.set('mots.dish.buzz',buzz?'1':'0');if(!buzz)ddShow(false);if(bb)bb.textContent=(buzz?'✓ ':'📳 ')+T.buzz;if(!buzz)vStop()};
  /* (DISH-BUZZ-DD, Martin 5 Dec: "the vibrate slider should drop down and auto hide") the strength slider drops down under 📳 with a ✕ that
     switches vibration off; it closes by itself 4 s after the last touch. 📳 off → on (and opens it); on and closed → opens it; open → off */
  const dd=ov.querySelector('.dishbuzzdd'),bo=ov.querySelector('.dishbuzzoff');let ddT=0;
  function ddShow(v){if(!dd)return;dd.hidden=!v;if(bb)bb.setAttribute('aria-expanded',String(!!v));clearTimeout(ddT);if(v)ddT=setTimeout(()=>ddShow(false),4000)}
  if(dd){['pointerdown','input','keydown'].forEach(e=>dd.addEventListener(e,()=>ddShow(true)))}
  if(bo)bo.onclick=()=>setBuzz(false);
  if(bb){bb.onclick=()=>{if(!buzz){setBuzz(true);bLast=0;vib(60,performance.now(),255);ddShow(true)}else if(dd&&dd.hidden)ddShow(true);else setBuzz(false)};setBuzz(LS.get('mots.dish.buzz','0')==='1')}
  const feel=(t,now)=>{if(!buzz||!t.length)return;const ks=t.map(x=>Math.round(12*Math.log2(x.f))).sort((a,b)=>a-b),key=ks.join(',');
    if(key!==bKey){const was=bKey?bKey.split(','):[];const moved=ks.filter(k=>!was.includes(String(k))).length/Math.max(1,ks.length);bKey=key;if(was.length&&moved>0&&now-bCh>400){bCh=now;vib(15+35*moved,now,150+105*moved)}}
    const A=t.reduce((a,x)=>a+x.a,0);bPk=Math.max(A,bPk*.999);const E=A/bPk;
    if(E>.35&&now>=bNext){let f=Math.min(...t.map(x=>x.f));while(f>2)f/=2;while(f<1)f*=2;bNext=now+1000/f;vib(10+30*E,now,60+195*Math.min(1,E))}}
  document.addEventListener('visibilitychange',()=>{if(document.hidden)vStop()});
  /* (DISH-NOWORDS, Martin 5 Dec: "just remove the wording") no message over a quiet dish on Dance or the Synth */
  /* (DISH-PLANETS, Martin 5 Dec: "could we overlay the planets on top of the dish?") 🪐 copies the page's own sky drawing (o.planets(): its
     see-through canvas of the planets, Sun at the centre) onto a layer over the dish, cropped to the dish's circle; mots.dish.planets */
  const plc=ov.querySelector('.dishpl'),plb=ov.querySelector('.dishplb');let pOn=false,pW=0;
  const setPl=v=>{pOn=!!v&&!!plb;if(plb)plb.setAttribute('aria-pressed',String(pOn));plc.hidden=!pOn;LS.set('mots.dish.planets',pOn?'1':'0')};
  if(plb){plb.onclick=()=>setPl(!pOn);setPl(LS.get('mots.dish.planets','0')==='1')}
  const drawPl=()=>{let S=null;try{S=o.planets()}catch(e){}if(!S||!S.width||!S.height){plc.hidden=true;return}plc.hidden=false;
    const c=full?big:small,r=c.getBoundingClientRect(),R=ov.getBoundingClientRect();if(!r.width)return;
    plc.style.left=(r.left-R.left)+'px';plc.style.top=(r.top-R.top)+'px';plc.style.width=r.width+'px';plc.style.height=r.height+'px';
    const px=Math.min(1024,Math.round(r.width*Math.min(2,window.devicePixelRatio||1)));if(px!==pW){pW=plc.width=plc.height=px}
    const x=plc.getContext('2d'),m=Math.min(S.width,S.height);x.clearRect(0,0,px,px);x.save();x.beginPath();x.arc(px/2,px/2,px/2,0,Math.PI*2);x.clip();
    x.drawImage(S,(S.width-m)/2,(S.height-m)/2,m,m,0,0,px,px);x.restore()};
  const tick=now=>{raf=requestAnimationFrame(tick);if(now-last<1000/30||document.hidden)return;last=now;let t=[];try{t=o.tones()||[]}catch(e){}if(o.ease){try{const e=o.ease();D.smooth(e);if(B)B.smooth(e)}catch(e){}}cur.set(t,0);cur.frame(now);
    /* (DISH-PULSE) a page with a beat (o.pulse(): 0–1) makes the dish brighten and swell a little on each stroke */
    /* (DISH-BEATBG, Martin 5 Dec: "in the plate view make the background pulse with the beat") the plate stays steady; the space around it
       glows warm on each stroke and fades between them */
    if(o.pulse){let pv=0;try{pv=Math.max(0,Math.min(1,o.pulse()))}catch(e){}const q=Math.round(pv*50)/50;if(q!==ov.__pv){ov.__pv=q;
      const R=Math.round((full?big:small).getBoundingClientRect().width/2),a=Math.min(1,q*1.7);ov.style.background=q>0?`radial-gradient(circle ${R*2.6}px at center,rgba(214,160,84,0) 33%,rgba(245,185,100,${(.95*a).toFixed(3)}) 38.5%,rgba(200,90,170,${(.7*a).toFixed(3)}) 48%,rgba(90,40,150,${(.45*a).toFixed(3)}) 64%,rgba(5,6,12,0) 100%),radial-gradient(ellipse at center,#0c0f1f 0%,#05060c 72%)`:''}}
    if(pOn)drawPl();feel(t,now)};
  const show=v=>{if(!v){setFull(false);try{vStop()}catch(e){}}on=v;ov.hidden=!v;btn.setAttribute('aria-pressed',String(v));LS.set(key,v?'1':'0');if(v&&!raf)raf=requestAnimationFrame(tick);if(!v&&raf){cancelAnimationFrame(raf);raf=0}};
  btn.onclick=()=>show(!on);if(LS.get(key,'0')==='1')show(true);
  return {show,full:setFull,buzz:setBuzz,planets:setPl,get planetsOn(){return pOn},get buzzing(){return buzz},label:T.dish,btn,get on(){return on},get isFull(){return full}}}

window.MOTS_DISH={make,dial,view,SYMS,FRACS,TXD,symOpts,frOpts};
})();
