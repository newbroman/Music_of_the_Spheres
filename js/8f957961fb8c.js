
/*LIGHT-START*//* ---------- light: each body's own light as sound. Colour (its reflectance spectrum as a filter on its voice), heat (its thermal peak
   40 octaves down, a sub-bass or a throb) and radio (its real radio emissions, as a receiver hears them). Shared by the dial and the 3D flight ---------- */
(()=>{
"use strict";
const MOTS=window.MOTS=window.MOTS||{};
const LANG=(document.documentElement.lang||'en').slice(0,2);
/* --- words, per language --- */
const LT={
 en:{light:'Light',colour:'Colour',heat:'Heat',radio:'Radio',note:'Each body’s own light: its reflected colours filter its voice, its heat is a bass hum 40 octaves down, and its radio storms crackle as a receiver hears them.',
   refl:'reflects {a}, absorbs {b}',grey:'reflects all colours alike, dark grey',pale:'reflects all colours nearly alike, pale',heatT:'heat {l} µm → {f} Hz',heatP:'heat {l} µm → a {f} Hz pulse',rq:'radio quiet',rNone:'no radio',
   r:{jupiter:'Io storm: L and S bursts',jupiterQ:'decametric hiss',saturn:'kilometric chirps',earth:'auroral chirps',uranus:'faint rotation bursts',neptune:'faint rotation bursts'},
   c:{red:'red',orange:'orange',yellow:'yellow',green:'green',blue:'blue',violet:'violet'}},
 pl:{light:'Światło',colour:'Barwa',heat:'Ciepło',radio:'Radio',note:'Własne światło każdego ciała: odbite barwy filtrują jego głos, ciepło staje się basowym pomrukiem 40 oktaw niżej, a burze radiowe trzeszczą tak, jak słyszy je odbiornik.',
   refl:'odbija {a}, pochłania {b}',grey:'odbija wszystkie barwy jednako, ciemnoszary',pale:'odbija wszystkie barwy niemal jednako, jasny',heatT:'ciepło {l} µm → {f} Hz',heatP:'ciepło {l} µm → puls {f} Hz',rq:'radiowa cisza',rNone:'bez radia',
   r:{jupiter:'burza Io: wybuchy L i S',jupiterQ:'szum dekametrowy',saturn:'kilometrowe świsty',earth:'świsty zorzowe',uranus:'słabe wybuchy z obrotem',neptune:'słabe wybuchy z obrotem'},
   c:{red:'czerwień',orange:'pomarańcz',yellow:'żółć',green:'zieleń',blue:'błękit',violet:'fiolet'}},
 cy:{light:'Golau',colour:'Lliw',heat:'Gwres',radio:'Radio',note:'Golau pob corff ei hun: mae ei liwiau adlewyrchedig yn hidlo ei lais, ei wres yn fwmian bas 40 wythfed yn is, a’i stormydd radio yn clecian fel y mae derbynnydd yn eu clywed.',
   refl:'yn adlewyrchu {a}, yn amsugno {b}',grey:'yn adlewyrchu pob lliw yn gyfartal, llwyd tywyll',pale:'yn adlewyrchu pob lliw bron yn gyfartal, golau',heatT:'gwres {l} µm → {f} Hz',heatP:'gwres {l} µm → pwls {f} Hz',rq:'tawelwch radio',rNone:'dim radio',
   r:{jupiter:'storm Io: byrstiau L ac S',jupiterQ:'hisian decametrig',saturn:'chwibanau cilometrig',earth:'chwibanau’r awrora',uranus:'byrstiau gwan gyda’r cylchdro',neptune:'byrstiau gwan gyda’r cylchdro'},
   c:{red:'coch',orange:'oren',yellow:'melyn',green:'gwyrdd',blue:'glas',violet:'fioled'}},
 de:{light:'Licht',colour:'Farbe',heat:'Wärme',radio:'Radio',note:'Das eigene Licht jedes Körpers: seine reflektierten Farben filtern seine Stimme, seine Wärme wird zu einem Basssummen 40 Oktaven tiefer, und seine Radiostürme knistern, wie ein Empfänger sie hört.',
   refl:'reflektiert {a}, absorbiert {b}',grey:'reflektiert alle Farben gleich, dunkelgrau',pale:'reflektiert alle Farben fast gleich, hell',heatT:'Wärme {l} µm → {f} Hz',heatP:'Wärme {l} µm → Puls mit {f} Hz',rq:'Funkstille',rNone:'kein Radio',
   r:{jupiter:'Io-Sturm: L- und S-Bursts',jupiterQ:'dekametrisches Rauschen',saturn:'kilometrische Zirplaute',earth:'Aurora-Zirplaute',uranus:'schwache Bursts mit der Rotation',neptune:'schwache Bursts mit der Rotation'},
   c:{red:'Rot',orange:'Orange',yellow:'Gelb',green:'Grün',blue:'Blau',violet:'Violett'}},
 es:{light:'Luz',colour:'Color',heat:'Calor',radio:'Radio',note:'La luz propia de cada cuerpo: sus colores reflejados filtran su voz, su calor se vuelve un zumbido grave 40 octavas más abajo, y sus tormentas de radio crepitan como las oye un receptor.',
   refl:'refleja {a}, absorbe {b}',grey:'refleja todos los colores por igual, gris oscuro',pale:'refleja todos los colores casi por igual, claro',heatT:'calor {l} µm → {f} Hz',heatP:'calor {l} µm → pulso de {f} Hz',rq:'silencio de radio',rNone:'sin radio',
   r:{jupiter:'tormenta de Ío: ráfagas L y S',jupiterQ:'siseo decamétrico',saturn:'chirridos kilométricos',earth:'chirridos aurorales',uranus:'ráfagas débiles con la rotación',neptune:'ráfagas débiles con la rotación'},
   c:{red:'rojo',orange:'naranja',yellow:'amarillo',green:'verde',blue:'azul',violet:'violeta'}},
 fr:{light:'Lumière',colour:'Couleur',heat:'Chaleur',radio:'Radio',note:'La lumière propre de chaque corps : ses couleurs réfléchies filtrent sa voix, sa chaleur devient un bourdonnement grave 40 octaves plus bas, et ses orages radio crépitent comme un récepteur les entend.',
   refl:'réfléchit le {a}, absorbe le {b}',grey:'réfléchit toutes les couleurs également, gris sombre',pale:'réfléchit toutes les couleurs presque également, clair',heatT:'chaleur {l} µm → {f} Hz',heatP:'chaleur {l} µm → pulsation à {f} Hz',rq:'silence radio',rNone:'pas de radio',
   r:{jupiter:'orage d’Io : sursauts L et S',jupiterQ:'souffle décamétrique',saturn:'pépiements kilométriques',earth:'pépiements auroraux',uranus:'faibles sursauts avec la rotation',neptune:'faibles sursauts avec la rotation'},
   c:{red:'rouge',orange:'orange',yellow:'jaune',green:'vert',blue:'bleu',violet:'violet'}},
 it:{light:'Luce',colour:'Colore',heat:'Calore',radio:'Radio',note:'La luce propria di ogni corpo: i colori che riflette filtrano la sua voce, il suo calore diventa un ronzio basso 40 ottave più in giù, e le sue tempeste radio crepitano come le sente un ricevitore.',
   refl:'riflette il {a}, assorbe il {b}',grey:'riflette tutti i colori allo stesso modo, grigio scuro',pale:'riflette tutti i colori quasi allo stesso modo, chiaro',heatT:'calore {l} µm → {f} Hz',heatP:'calore {l} µm → pulsazione a {f} Hz',rq:'silenzio radio',rNone:'nessuna radio',
   r:{jupiter:'tempesta di Io: raffiche L e S',jupiterQ:'sibilo decametrico',saturn:'cinguettii chilometrici',earth:'cinguettii aurorali',uranus:'deboli raffiche con la rotazione',neptune:'deboli raffiche con la rotazione'},
   c:{red:'rosso',orange:'arancione',yellow:'giallo',green:'verde',blue:'blu',violet:'violetto'}},
 ja:{light:'光',colour:'色',heat:'熱',radio:'電波',note:'それぞれの天体のもつ光。反射する色がその声を濾し、熱は40オクターブ下の低いうなりとなり、電波の嵐は受信機が聞くようにぱちぱちと鳴ります。',
   refl:'{a}を反射し、{b}を吸収',grey:'どの色も同じように反射する暗い灰色',pale:'どの色もほぼ同じように反射する明るい色',heatT:'熱 {l} µm → {f} Hz',heatP:'熱 {l} µm → {f} Hz の脈動',rq:'電波は静か',rNone:'電波なし',
   r:{jupiter:'イオの嵐：LバーストとSバースト',jupiterQ:'デカメートル波のヒス',saturn:'キロメートル波のチャープ',earth:'オーロラのチャープ',uranus:'自転に合わせた弱いバースト',neptune:'自転に合わせた弱いバースト'},
   c:{red:'赤',orange:'橙',yellow:'黄',green:'緑',blue:'青',violet:'紫'}},
 zh:{light:'光',colour:'色彩',heat:'热',radio:'射电',note:'每个天体自己的光：它反射的色彩过滤它的歌声，它的热化作低 40 个八度的低音嗡鸣，它的射电风暴则像接收机听到的那样噼啪作响。',
   refl:'反射{a}，吸收{b}',grey:'对各色一律反射，深灰',pale:'对各色几乎一律反射，浅色',heatT:'热 {l} µm → {f} Hz',heatP:'热 {l} µm → {f} Hz 脉动',rq:'射电静默',rNone:'无射电',
   r:{jupiter:'木卫一风暴：L 爆发与 S 爆发',jupiterQ:'十米波嘶声',saturn:'千米波啁啾',earth:'极光啁啾',uranus:'随自转的微弱爆发',neptune:'随自转的微弱爆发'},
   c:{red:'红',orange:'橙',yellow:'黄',green:'绿',blue:'蓝',violet:'紫'}},
 vi:{light:'Ánh sáng',colour:'Màu sắc',heat:'Nhiệt',radio:'Vô tuyến',note:'Ánh sáng riêng của mỗi thiên thể: màu sắc nó phản chiếu lọc giọng hát của nó, nhiệt của nó thành tiếng ù trầm thấp hơn 40 quãng tám, và bão vô tuyến của nó lạo xạo như máy thu nghe thấy.',
   refl:'phản chiếu {a}, hấp thụ {b}',grey:'phản chiếu mọi màu như nhau, xám tối',pale:'phản chiếu mọi màu gần như nhau, sáng',heatT:'nhiệt {l} µm → {f} Hz',heatP:'nhiệt {l} µm → nhịp {f} Hz',rq:'vô tuyến yên lặng',rNone:'không có vô tuyến',
   r:{jupiter:'bão Io: chớp L và S',jupiterQ:'tiếng rít decamet',saturn:'tiếng ríu kilomet',earth:'tiếng ríu cực quang',uranus:'chớp yếu theo vòng quay',neptune:'chớp yếu theo vòng quay'},
   c:{red:'đỏ',orange:'cam',yellow:'vàng',green:'lục',blue:'lam',violet:'tím'}},
 bg:{light:'Светлина',colour:'Цвят',heat:'Топлина',radio:'Радио',note:'Собствената светлина на всяко тяло: отразените му цветове филтрират гласа му, топлината му е басово бучене 40 октави по-ниско, а радиобурите му пращят така, както ги чува приемник.',
   refl:'отразява {a}, поглъща {b}',grey:'отразява всички цветове еднакво, тъмносиво',pale:'отразява всички цветове почти еднакво, бледо',heatT:'топлина {l} µm → {f} Hz',heatP:'топлина {l} µm → импулс {f} Hz',rq:'радиотишина',rNone:'без радио',
   r:{jupiter:'буря от Йо: L- и S-изблици',jupiterQ:'декаметров съскащ шум',saturn:'километрови чуруликания',earth:'аврорални чуруликания',uranus:'слаби изблици с въртенето',neptune:'слаби изблици с въртенето'},
   c:{red:'червено',orange:'оранжево',yellow:'жълто',green:'зелено',blue:'синьо',violet:'виолетово'}},
 pt:{light:'Luz',colour:'Cor',heat:'Calor',radio:'Rádio',note:'A luz própria de cada corpo: as cores que ele reflete filtram sua voz, seu calor é um zumbido grave 40 oitavas abaixo, e suas tempestades de rádio crepitam como um receptor as ouve.',
   refl:'reflete o {a}, absorve o {b}',grey:'reflete todas as cores por igual, cinza-escuro',pale:'reflete todas as cores quase por igual, claro',heatT:'calor {l} µm → {f} Hz',heatP:'calor {l} µm → um pulso de {f} Hz',rq:'rádio silencioso',rNone:'sem rádio',
   r:{jupiter:'tempestade de Io: explosões L e S',jupiterQ:'chiado decamétrico',saturn:'trinados quilométricos',earth:'trinados aurorais',uranus:'rajadas fracas da rotação',neptune:'rajadas fracas da rotação'},
   c:{red:'vermelho',orange:'laranja',yellow:'amarelo',green:'verde',blue:'azul',violet:'violeta'}},nn:{light:'Lys',colour:'Farge',heat:'Varme',radio:'Radio',note:'Det eigne lyset til kvar kropp: dei reflekterte fargane filtrerer stemma, varmen er ein bassbrumming førti oktavar ned, og radiostormane knitrar slik ein mottakar høyrer dei.',
   refl:'reflekterer {a}, absorberer {b}',grey:'reflekterer alle fargar likt, mørkegrå',pale:'reflekterer alle fargar nesten likt, blek',heatT:'varme {l} µm → {f} Hz',heatP:'varme {l} µm → ein puls på {f} Hz',rq:'radiostille',rNone:'ingen radio',
   r:{jupiter:'Io-storm: L- og S-utbrot',jupiterQ:'dekametrisk kviskring',saturn:'kilometriske kvitringar',earth:'nordlyskvitringar',uranus:'svake rotasjonsutbrot',neptune:'svake rotasjonsutbrot'},
   c:{red:'raudt',orange:'oransje',yellow:'gult',green:'grønt',blue:'blått',violet:'fiolett'}},nb:{light:'Lys',colour:'Farge',heat:'Varme',radio:'Radio',note:'Hver kropps eget lys: de reflekterte fargene filtrerer stemmen, varmen er en bassbrumming førti oktaver ned, og radiostormene knitrer slik en mottaker hører dem.',
   refl:'reflekterer {a}, absorberer {b}',grey:'reflekterer alle farger likt, mørkegrå',pale:'reflekterer alle farger nesten likt, blek',heatT:'varme {l} µm → {f} Hz',heatP:'varme {l} µm → en puls på {f} Hz',rq:'radiostille',rNone:'ingen radio',
   r:{jupiter:'Io-storm: L- og S-utbrudd',jupiterQ:'dekametrisk hvisking',saturn:'kilometriske kvitringer',earth:'nordlyskvitringer',uranus:'svake rotasjonsutbrudd',neptune:'svake rotasjonsutbrudd'},
   c:{red:'rødt',orange:'oransje',yellow:'gult',green:'grønt',blue:'blått',violet:'fiolett'}}
};
const T=LT[LANG]||LT.en;
const LS={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const LOWPOWER=matchMedia('(hover:none)').matches||/Android|iPhone|iPad/i.test(navigator.userAgent);
const MIN=()=>!!(window.MOTS&&MOTS.quality&&MOTS.quality()==='min');
// colour is on by default (a gentle timbre); heat and radio are off until asked for
const ON={colour:LS.get('mots.light.colour')!=='0',heat:LS.get('mots.light.heat')==='1',radio:LS.get('mots.light.radio')==='1'};

/* --- the 40-octave rule: light and sound are both vibrations; forty octaves down, light lands in hearing. A440 × 2^40 = 4.84e14 Hz, 620 nm, orange-red --- */
const C_LIGHT=299792458, OCT40=Math.pow(2,40);
const nmToHz=nm=>C_LIGHT/(nm*1e-9)/OCT40;            // 380 nm → 717 Hz, 760 nm → 359 Hz: visible light is one octave
const hzToNm=f=>C_LIGHT/(f*OCT40)*1e9;
const umToHz=um=>C_LIGHT/(um*1e-6)/OCT40;
const V_LO=380, V_HI=760;                            // the visible octave

/* --- reflectance: geometric albedo against wavelength (nm), 350–1000 nm, read from published plots and rounded.
   Giants: Karkoschka 1994 (Icarus 111, 174) and 1998 (Icarus 133, 134), full-disk spectra 300–1000 nm.
   Mars: McCord & Westphal 1971 (ApJ 168, 141), Mustard & Bell 1994; Venus: Irvine 1968, Barker 1975 (UV absorber), level from Mallama, Krobusek & Pavlov 2017 (Icarus 282, 19);
   Mercury: Warell 2003 (Icarus 161, 199), Mallama 2017; Earth: earthshine spectra, Woolf et al. 2002 (ApJ 574, 430) and Turnbull et al. 2006 (ApJ 644, 551);
   Pluto: Grundy & Fink 1996 (Icarus 124, 329); asteroid classes: Bus–DeMeo taxonomy, DeMeo et al. 2009 (Icarus 202, 160); comet nuclei: Lamy et al. 2004 (Comets II) --- */
const ALB={
 mercury:[[350,.085],[400,.10],[450,.115],[500,.128],[550,.14],[600,.152],[650,.163],[700,.173],[750,.182],[800,.19],[850,.198],[900,.205],[950,.212],[1000,.218]],
 venus:[[350,.30],[365,.28],[380,.34],[400,.45],[420,.55],[450,.62],[500,.68],[550,.70],[600,.72],[650,.72],[700,.71],[750,.70],[800,.69],[850,.67],[900,.65],[950,.62],[1000,.60]],
 earth:[[350,.48],[400,.46],[450,.42],[500,.38],[550,.35],[600,.32],[650,.31],[690,.30],[720,.26],[740,.32],[760,.21],[780,.33],[820,.28],[850,.33],[900,.31],[940,.19],[970,.30],[1000,.30]],
 mars:[[350,.05],[400,.06],[450,.08],[500,.11],[550,.17],[600,.24],[650,.28],[700,.30],[750,.31],[800,.31],[850,.30],[900,.29],[950,.28],[1000,.28]],
 jupiter:[[350,.35],[400,.43],[450,.47],[500,.52],[550,.55],[580,.57],[600,.57],[619,.49],[635,.56],[650,.56],[680,.56],[700,.53],[727,.33],[745,.52],[760,.50],[790,.47],[810,.50],[840,.49],[862,.40],[875,.44],[890,.14],[905,.25],[930,.42],[950,.44],[980,.40],[1000,.26]],
 saturn:[[350,.25],[400,.33],[450,.40],[500,.46],[550,.50],[580,.52],[600,.52],[619,.46],[635,.52],[650,.52],[680,.51],[700,.48],[727,.31],[745,.48],[760,.46],[790,.43],[810,.46],[840,.44],[862,.36],[875,.40],[890,.12],[905,.22],[930,.38],[950,.40],[980,.36],[1000,.27]],
 uranus:[[350,.50],[400,.55],[450,.57],[480,.57],[500,.56],[520,.54],[543,.46],[560,.50],[580,.44],[600,.38],[619,.19],[635,.32],[650,.30],[680,.24],[700,.20],[727,.05],[745,.15],[760,.14],[790,.08],[810,.11],[840,.10],[862,.06],[890,.02],[905,.04],[930,.08],[950,.07],[980,.05],[1000,.03]],
 neptune:[[350,.50],[400,.55],[450,.56],[480,.55],[500,.52],[520,.48],[543,.37],[560,.42],[580,.35],[600,.30],[619,.12],[635,.24],[650,.24],[680,.17],[700,.13],[727,.03],[745,.10],[760,.09],[790,.05],[810,.08],[840,.07],[862,.04],[890,.01],[905,.03],[930,.05],[950,.05],[980,.03],[1000,.02]],
 pluto:[[350,.35],[400,.42],[450,.48],[500,.52],[550,.55],[600,.58],[650,.60],[700,.62],[730,.58],[750,.63],[790,.56],[810,.63],[840,.58],[870,.62],[890,.50],[920,.60],[960,.58],[1000,.55]],
 ceres:[[350,.06],[400,.085],[450,.09],[500,.09],[550,.09],[600,.09],[700,.09],[800,.09],[900,.088],[1000,.086]],
 vesta:[[350,.22],[400,.30],[450,.34],[500,.38],[550,.40],[600,.42],[650,.44],[700,.44],[750,.43],[800,.40],[850,.35],[900,.30],[930,.28],[960,.30],[1000,.34]],
 // classes: C-type dark grey (Ceres above), S-type reddish with the pyroxene band, cold red bodies (Makemake, Sedna, Eris bright and flat), comet nuclei dark and red
 S:[[350,.12],[400,.15],[450,.18],[500,.21],[550,.23],[600,.25],[650,.26],[700,.27],[750,.27],[800,.26],[850,.24],[900,.22],[950,.23],[1000,.25]],
 red:[[350,.05],[400,.07],[450,.09],[500,.11],[550,.13],[600,.15],[700,.18],[800,.21],[900,.23],[1000,.25]],
 ice:[[350,.80],[400,.90],[450,.95],[500,.96],[600,.96],[700,.95],[800,.93],[900,.90],[1000,.88]],
 comet:[[350,.030],[400,.034],[450,.037],[500,.040],[550,.043],[600,.046],[700,.051],[800,.056],[900,.060],[1000,.064]]
};
const CLASS={ceres:'ceres',vesta:'vesta',pallas:'ceres',juno:'S',hygiea:'ceres',eros:'S',eris:'ice',haumea:'ice',makemake:'red',sedna:'red',pluto:'pluto'};
function albedoOf(b){if(ALB[b.id])return ALB[b.id];if(b.kind==='comet')return ALB.comet;return ALB[CLASS[b.id]]||ALB.ceres}
const interp=(tab,x)=>{if(x<=tab[0][0])return tab[0][1];for(let i=1;i<tab.length;i++){if(x<=tab[i][0]){const [x0,y0]=tab[i-1],[x1,y1]=tab[i];return y0+(y1-y0)*(x-x0)/(x1-x0)}}return tab[tab.length-1][1]};
const dB=x=>20*Math.log10(Math.max(x,1e-4));

/* --- the colour curve of one body, over the visible octave, in dB about its mean.
   Octave folding: the voice's harmonics span many octaves, the light spans one and a half, so each wavelength is given a pitch class:
   a near-infrared wavelength is halved into the visible octave as a note an octave down keeps its name (890 nm sits with 445 nm), and the
   near-ultraviolet is doubled (350 nm with 700 nm). Each light-octave is set about its own mean first, so the near-infrared adds its bands
   (the methane notches) without darkening the blue it folds onto. The one-octave curve is then applied to every octave of the voice. --- */
const NPC=240; // points per octave (5 cents)
function colourCurve(b){
  const tab=albedoOf(b), out=new Float32Array(NPC), n=new Float32Array(NPC);
  // the bands of light that fold onto the visible octave: [lo,hi,fold factor]
  [[V_LO,V_HI,1],[V_HI,1000.001,.5],[350,V_LO,2]].forEach(([lo,hi,k])=>{
    const vals=[];for(let i=0;i<NPC;i++){const nm=V_LO*Math.pow(2,i/NPC)/k;if(nm>=lo&&nm<hi)vals.push([i,dB(interp(tab,nm))]);else vals.push(null)}
    const have=vals.filter(Boolean);if(!have.length)return;const mean=have.reduce((s,v)=>s+v[1],0)/have.length;
    vals.forEach(v=>{if(v){out[v[0]]+=v[1]-mean;n[v[0]]++}});
  });
  // smooth (wider on phones: fewer bands), then clamp to ±12 dB, and set the mean to 0 dB
  const sig=LOWPOWER?NPC*.08:NPC*.025, w=Math.ceil(sig*3), sm=new Float32Array(NPC);
  for(let i=0;i<NPC;i++){let s=0,g=0;for(let d=-w;d<=w;d++){const j=(i+d+NPC)%NPC,ww=Math.exp(-d*d/(2*sig*sig));s+=out[j]*ww;g+=ww}sm[i]=Math.max(-12,Math.min(12,s/g))}
  // unit power: a flat (white) voice passes at the same loudness, so colour changes the timbre, not the level
  const pw=sm.reduce((a,x)=>a+Math.pow(10,x/10),0)/NPC,m=10*Math.log10(pw);for(let i=0;i<NPC;i++)sm[i]-=m;
  return sm;
}
// gain (dB) at an audio frequency: fold the frequency into the visible octave by octaves and read the curve
function gainAt(curve,f){if(f<40)return 0;let x=Math.log2(f/nmToHz(V_HI));x=x-Math.floor(x);const i=(1-x)*NPC;const i0=Math.floor(i)%NPC,i1=(i0+1)%NPC,t=i-Math.floor(i);return curve[i0]*(1-t)+curve[i1]*t}

/* --- an FFT and a minimum-phase FIR from the curve: one convolver per voice instead of a rack of peaking filters --- */
function fft(re,im,inv){const n=re.length;for(let i=1,j=0;i<n;i++){let bit=n>>1;for(;j&bit;bit>>=1)j^=bit;j^=bit;if(i<j){[re[i],re[j]]=[re[j],re[i]];[im[i],im[j]]=[im[j],im[i]]}}
  for(let len=2;len<=n;len<<=1){const ang=2*Math.PI/len*(inv?1:-1),wr=Math.cos(ang),wi=Math.sin(ang);
    for(let i=0;i<n;i+=len){let cr=1,ci=0;for(let j=0;j<len/2;j++){const a=i+j,b=a+len/2,tr=re[b]*cr-im[b]*ci,ti=re[b]*ci+im[b]*cr;re[b]=re[a]-tr;im[b]=im[a]-ti;re[a]+=tr;im[a]+=ti;const nr=cr*wr-ci*wi;ci=cr*wi+ci*wr;cr=nr}}}
  if(inv)for(let i=0;i<n;i++){re[i]/=n;im[i]/=n}}
const IRS={};
function colourIR(ctx,b){
  const key=b.id+':'+ctx.sampleRate;if(IRS[key])return IRS[key];
  const curve=colourCurve(b), N=LOWPOWER?1024:4096, M=N*2, sr=ctx.sampleRate;
  const re=new Float64Array(M), im=new Float64Array(M);
  for(let k=0;k<=M/2;k++){const f=k*sr/M;const g=gainAt(curve,f);const l=g*Math.LN10/20;re[k]=l;if(k&&k<M/2)re[M-k]=l}   // log magnitude, symmetric
  fft(re,im,true);                                                                                          // real cepstrum
  for(let n=1;n<M/2;n++){re[n]*=2}for(let n=M/2+1;n<M;n++)re[n]=0;im.fill(0);                               // fold to minimum phase
  fft(re,im,false);
  for(let k=0;k<M;k++){const e=Math.exp(re[k]);re[k]=e*Math.cos(im[k]);im[k]=e*Math.sin(im[k])}             // exp of the folded cepstrum
  fft(re,im,true);
  const buf=ctx.createBuffer(1,N,sr), d=buf.getChannelData(0);
  for(let n=0;n<N;n++){const w=n<N*.75?1:.5*(1+Math.cos(Math.PI*(n-N*.75)/(N*.25)));d[n]=re[n]*w}
  let E=0;for(let n=0;n<N;n++)E+=d[n]*d[n];const k=1/Math.sqrt(E||1);for(let n=0;n<N;n++)d[n]*=k;
  return IRS[key]=buf;
}

/* --- heat: Wien's peak, λ = 2898 µm·K / T, forty octaves down. Temperatures are effective emitting temperatures (Venus: its cloud tops, not its 737 K surface).
   Internal heat: Jupiter radiates 1.7× what it receives from the Sun, Saturn 1.8×, Uranus 1.06×, Neptune 2.6× (Pearl & Conrath 1991; Li et al. 2018) --- */
const HEAT={mercury:[440,1],venus:[230,1],earth:[255,1],mars:[210,1],jupiter:[124,1.7],saturn:[95,1.8],uranus:[59,1.06],neptune:[59,2.6],pluto:[44,1],ceres:[168,1]};
function heatOf(b){const h=HEAT[b.id];if(!h)return null;const [Tk,k]=h,um=2898/Tk,f=umToHz(um);
  // the loudness law: thermal flux relative to Earth, k·(T/255)^4, compressed so the giants' inner warmth is heard without Mercury shouting
  const rel=Math.pow(k*Math.pow(Tk/255,4),.3);
  if(f>=20)return {Tk,um,f,tone:true,rel};
  let d=f;while(d<40)d*=2;return {Tk,um,f,tone:false,drone:d,rel}}

/* --- radio: the planets that really transmit, timed from the sky --- */
const J2000=2451545.0, TAU=Math.PI*2;
const wrap360=x=>((x%360)+360)%360;
const win=(x,lo,hi,soft)=>{ // a smooth window on a circle of degrees
  const c=wrap360((lo+hi)/2+(hi<lo?180:0)), half=wrap360(hi-lo)/2;let d=Math.abs(wrap360(x-c));if(d>180)d=360-d;
  return d<=half?1:Math.max(0,1-(d-half)/soft)};
// Jupiter: Io-controlled decametric storms. Io's phase from the app's own Io; the System III central meridian from its 9h 55m 29.7s rotation
// (λ_III = 284.95° + 870.536°/day since J2000, Dessler 1983 convention), corrected for light time and turned to the listener's longitude
function jupiterRadio(H){
  const jd=H.jd(), b=H.byId.jupiter, io=(b.moons||[]).find(m=>m.k==='io');if(!io)return {p:0,io:0,cml:0};
  const pj=H.pos('jupiter'), L=H.listener(), dx=L.x-pj.x, dy=L.y-pj.y, dist=Math.hypot(dx,dy,L.z-pj.z);
  const toL=Math.atan2(dy,dx)/TAU*360;                                                   // longitude of the listener, seen from Jupiter
  const thIo=((jd-J2000)/io.P+io.ph0)*360;                                                // Io's longitude round Jupiter (the app's)
  const ioPh=wrap360(thIo-toL-180);                                                       // 0° at superior conjunction
  const pe=H.pos('earth'), toE=Math.atan2(pe.y-pj.y,pe.x-pj.x)/TAU*360;
  const lt=dist*499.005/86400;                                                            // light time, days
  const cml=wrap360(284.95+870.536*(jd-lt-J2000)+(toL-toE));
  // the Io-related sources (Carr, Desch & Alexander 1983, roughly): A, B, C and the weaker D; plus a non-Io A/C background near CML 200–300°
  const A=win(cml,200,270,25)*win(ioPh,195,260,20), B=win(cml,105,185,25)*win(ioPh,75,110,15), C=win(cml,290,30,25)*win(ioPh,220,260,20), D=.4*win(cml,20,140,25)*win(ioPh,95,130,15);
  const nonIo=.25*win(cml,200,300,30);
  return {p:Math.min(1,Math.max(A,B,C,D,nonIo)),io:ioPh,cml,src:A>=Math.max(B,C,D)&&A>0?'Io-A':B>=Math.max(C,D)&&B>0?'Io-B':C>=D&&C>0?'Io-C':D>0?'Io-D':nonIo>0?'non-Io':''};
}
const ROT={saturn:10.66,uranus:17.24,neptune:16.11,earth:23.934}; // hours
const rotPhase=(H,id)=>(((H.jd()-J2000)*24/ROT[id])%1+1)%1;
// Earth: auroral kilometric radiation, from the night side, with a quiet random weather of activity
let akr={lvl:.5,next:0};
function earthRadio(H){
  const now=Date.now()/1000;if(now>akr.next){akr.next=now+20+Math.random()*60;akr.lvl=Math.max(.1,Math.min(1,akr.lvl+(Math.random()-.5)*.6))}
  const pe=H.pos('earth'), L=H.listener(), d=Math.hypot(L.x-pe.x,L.y-pe.y,L.z-pe.z);
  let night=.5;if(d>1e-6){const sx=-pe.x,sy=-pe.y,sz=-pe.z,sn=Math.hypot(sx,sy,sz)||1;night=(1-((L.x-pe.x)*sx+(L.y-pe.y)*sy+(L.z-pe.z)*sz)/(d*sn))/2}
  return {p:akr.lvl*(.3+.7*night),night,lvl:akr.lvl};
}

/* --- the audio side --- */
let H=null, loopT=null;
const E={};   // per body: {colour:{in,dry,wet,conv}, heat:{...}, radio:{...}, want, vol, seen}
const mk=(v,to)=>{const g=H.ctx.createGain();g.gain.value=v;if(to)g.connect(to);return g};
const tg=(p,v,tc=.08)=>p.setTargetAtTime(v,H.ctx.currentTime,tc);
function entry(b){return E[b.id]||(E[b.id]={b,want:0,vol:0,seen:0})}

function voice(b,v,dest){
  const e=entry(b), c=H.ctx;
  // (LIGHTEST) no colour convolver (each is a dozen oscillators' worth of work): the voice goes straight on
  if(MIN()){e.colour=null;e.pan=v.pan;return dest}
  const co=colourOn(), inp=mk(1), dry=mk(co?0:1,dest), wet=mk(co?1:0);
  let conv=null;
  // the convolver's output is folded back to one channel: a stereo copy fed to an HRTF panner would be summed in each ear and come out 6 dB louder
  try{conv=c.createConvolver();conv.normalize=false;conv.buffer=colourIR(c,b);const mono=mk(1,dest);mono.channelCount=1;mono.channelCountMode='explicit';wet.connect(conv);conv.connect(mono)}catch(err){wet.connect(dest)}
  inp.connect(dry);inp.connect(wet);
  e.colour={inp,dry,wet,conv,dest};e.pan=v.pan;
  return inp;
}
// the colour filter steps aside while the bodies sound as their spectral lines (the lines already are their light)
function colourOn(){return ON.colour&&!(LNS.on&&LNS.mode==='lines'&&BSD)}
function setColour(on){const lite=MIN();for(const id in E){const e=E[id],x=e.colour;if(!x)continue;
  // (LIGHTEST) a colour filter built before Lightest was chosen is unhooked, so the audio thread stops working it, and hooked back after
  if(x.conv&&lite!==!!x.cut){x.cut=lite;try{if(lite)x.wet.disconnect(x.conv);else x.wet.connect(x.conv)}catch(err){}}
  const o=on&&!lite;tg(x.dry.gain,o?0:1,.05);tg(x.wet.gain,o?1:0,.05)}}

function buildHeat(e){
  const c=H.ctx, h=heatOf(e.b);if(!h||!e.pan)return null;
  const g=mk(0,e.pan), parts=[];
  if(h.tone){
    const o=c.createOscillator();o.type='sine';o.frequency.value=h.f;o.connect(g);parts.push(o);
    // a second harmonic, quieter, so a phone's small speaker still hears the hum (on Lightest a triangle's own overtones do that)
    if(MIN())o.type='triangle';else{
    const o2=c.createOscillator();o2.type='triangle';o2.frequency.value=h.f*2;o2.connect(mk(h.f<40?.35:.15,g));parts.push(o2);}
  }else{
    // below hearing: a slow throb at the body's own rate, on a soft low drone a few octaves up
    const o=c.createOscillator();o.type='sine';o.frequency.value=h.drone;const o2=c.createOscillator();o2.type='triangle';o2.frequency.value=h.drone*2;
    const am=mk(.55,g);o.connect(am);o2.connect(mk(.25,am));
    const lfo=c.createOscillator();lfo.frequency.value=h.f;const ld=mk(.45);lfo.connect(ld);ld.connect(am.gain);parts.push(o,o2,lfo);
  }
  parts.forEach(o=>o.start());
  return {g,parts,h};
}
function killParts(x){if(!x)return;tg(x.g.gain,0,.1);setTimeout(()=>{x.parts.forEach(o=>{try{o.stop()}catch(err){}});try{x.g.disconnect()}catch(err){}},500)}

// radio textures: all noise through filters, or sine chirps; the receiver's loudspeaker, not the 40-octave rule
function noiseTap(){const c=H.ctx;if(H.noise)return H.noise();if(!H._nb){const b=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=c.createBufferSource();s.buffer=b;s.loop=true;H._nb=mk(1);s.connect(H._nb);s.start()}return H._nb}
function buildRadio(e){
  const c=H.ctx, id=e.b.id;if(!e.pan||!['jupiter','saturn','earth','uranus','neptune'].includes(id))return null;
  const g=mk(0,e.pan), parts=[], taps=[], R={g,parts,taps,id,next:0,state:''};
  const noise=noiseTap(), tap=(n)=>{noise.connect(n);taps.push(n)};
  if(id==='jupiter'){
    // L-bursts: a slow surf of band-limited noise; the band drifts
    R.lbp=c.createBiquadFilter();R.lbp.type='bandpass';R.lbp.frequency.value=1200;R.lbp.Q.value=.9;R.lg=mk(0,g);tap(R.lbp);R.lbp.connect(R.lg);
    // S-bursts: short clicks, a narrow band swept down fast
    R.sbp=c.createBiquadFilter();R.sbp.type='bandpass';R.sbp.frequency.value=2500;R.sbp.Q.value=9;R.sg=mk(0,g);tap(R.sbp);R.sbp.connect(R.sg);
    // hectometric hiss: a quieter, lower rumble of noise, always there
    if(!LOWPOWER&&!MIN()){R.hlp=c.createBiquadFilter();R.hlp.type='lowpass';R.hlp.frequency.value=500;R.hg=mk(.06,g);tap(R.hlp);R.hlp.connect(R.hg)}
  }else if(id==='uranus'||id==='neptune'){
    R.sbp=c.createBiquadFilter();R.sbp.type='bandpass';R.sbp.frequency.value=1800;R.sbp.Q.value=5;R.sg=mk(0,g);tap(R.sbp);R.sbp.connect(R.sg);
  }else{
    // Saturn and Earth: chirps from a sine, with a breath of noise under it
    R.osc=c.createOscillator();R.osc.type='sine';R.osc.frequency.value=800;R.og=mk(0,g);R.osc.connect(R.og);parts.push(R.osc);R.osc.start();
    R.nbp=c.createBiquadFilter();R.nbp.type='bandpass';R.nbp.frequency.value=1000;R.nbp.Q.value=2;R.ng=mk(0,g);tap(R.nbp);R.nbp.connect(R.ng);
  }
  return R;
}
function killRadio(R){if(!R)return;tg(R.g.gain,0,.1);setTimeout(()=>{R.parts.forEach(o=>{try{o.stop()}catch(err){}});R.taps.forEach(n=>{try{noiseTap().disconnect(n)}catch(err){}});try{R.g.disconnect()}catch(err){}},500)}
// schedule the next slice of a radio texture; called every 100 ms while it sounds
function radioTick(e,R,now){
  const c=H.ctx, t=c.currentTime, id=R.id;
  if(id==='jupiter'){
    const J=jupiterRadio(H);R.act=J.p;R.state=J.p>.05?J.src:'';
    if(t>R.next){
      // L-burst swell: 1–4 s, in a storm; the band wanders between 700 and 2500 Hz
      const dur=1+Math.random()*3, lvl=J.p*(.5+.5*Math.random())*.5;
      R.lg.gain.setTargetAtTime(lvl,t,dur*.3);R.lg.gain.setTargetAtTime(lvl*.15,t+dur*.6,dur*.25);
      R.lbp.frequency.setTargetAtTime(700+Math.random()*1800,t,dur*.5);
      R.next=t+dur*(.7+Math.random()*.5);
    }
    // S-bursts: in storms, a crackle of 5–20 a second (4 on phones), each a 12 ms click swept down
    const rate=J.p>.15?(LOWPOWER?4:5+15*J.p):0;
    if(rate){const n=Math.random()<rate*.1?1:0;for(let k=0;k<n;k++){const at=t+Math.random()*.1,f=1500+Math.random()*3000;
      R.sbp.frequency.setValueAtTime(f,at);R.sbp.frequency.exponentialRampToValueAtTime(f*.5,at+.015);
      R.sg.gain.setValueAtTime(0,at);R.sg.gain.linearRampToValueAtTime(.9*J.p,at+.003);R.sg.gain.setTargetAtTime(0,at+.006,.006)}}
  }else if(id==='saturn'){
    const ph=rotPhase(H,'saturn'), act=Math.pow(.5+.5*Math.cos(TAU*ph),2);R.act=act;R.state=act>.1?'on':'';
    if(t>R.next){
      if(Math.random()<.3+.7*act){const f0=300+Math.random()*900, f1=f0*(Math.random()<.5?2.5:.4), dur=.25+Math.random()*.6;
        R.osc.frequency.setValueAtTime(f0,t);R.osc.frequency.exponentialRampToValueAtTime(f1,t+dur);
        R.og.gain.setValueAtTime(0,t);R.og.gain.linearRampToValueAtTime(.25*act,t+.03);R.og.gain.setTargetAtTime(0,t+dur-.05,.03);
        R.ng.gain.setTargetAtTime(.04*act,t,.1);R.ng.gain.setTargetAtTime(0,t+dur,.1)}
      R.next=t+.3+Math.random()*(1.5-act);
    }
  }else if(id==='earth'){
    const A=earthRadio(H);R.act=A.p;R.state=A.p>.1?'on':'';
    if(t>R.next){
      if(Math.random()<.2+.8*A.p){const rising=Math.random()<.6, f0=rising?400+Math.random()*600:2500+Math.random()*1500, f1=rising?f0*(3+Math.random()*2):f0*.2, dur=rising?.3+Math.random()*.7:.8+Math.random()*1.4;
        R.osc.frequency.setValueAtTime(f0,t);R.osc.frequency.exponentialRampToValueAtTime(f1,t+dur);
        R.og.gain.setValueAtTime(0,t);R.og.gain.linearRampToValueAtTime(.22*A.p,t+.04);R.og.gain.setTargetAtTime(0,t+dur-.06,.05);
        R.ng.gain.setTargetAtTime(.03*A.p,t,.2);R.ng.gain.setTargetAtTime(0,t+dur,.2)}
      R.next=t+.25+Math.random()*(2-1.5*A.p);
    }
  }else{ // Uranus, Neptune: faint short bursts in one sector of the rotation
    const ph=rotPhase(H,id), act=Math.pow(Math.max(0,Math.cos(TAU*(ph-.1))),6);R.act=act;R.state=act>.1?'on':'';
    if(t>R.next){if(act>.05&&Math.random()<act){const at=t,f=900+Math.random()*2000,dur=.04+Math.random()*.12;
        R.sbp.frequency.setValueAtTime(f,at);R.sg.gain.setValueAtTime(0,at);R.sg.gain.linearRampToValueAtTime(.6,at+.01);R.sg.gain.setTargetAtTime(0,at+dur,.03)}
      R.next=t+.15+Math.random()*.6}
  }
}
const RADIO_LVL={jupiter:1,saturn:.6,earth:.6,uranus:.35,neptune:.35};

// the host calls this for each body on every audio update, with the voice's current loudness target (0 when it is silent)
function tick(b,v,vol,aud){
  if(!H)return;const e=entry(b);e.vol=vol;e.seen=performance.now();e.pan=v.pan;
  const c=H.ctx;
  if(ON.heat&&vol>0&&HEAT[b.id]){if(!e.heat)e.heat=buildHeat(e);if(e.heat)tg(e.heat.g.gain,vol*e.heat.h.rel*(aud?1.1:.8),.15)}
  else if(e.heat){killParts(e.heat);e.heat=null}
  if(ON.radio&&vol>0&&RADIO_LVL[b.id]){if(!e.radio)e.radio=buildRadio(e);if(e.radio)tg(e.radio.g.gain,vol*RADIO_LVL[b.id]*(aud?3:2.2),.15)}
  else if(e.radio){killRadio(e.radio);e.radio=null}
}
function loop(){
  if(!H||H.ctx.state!=='running')return;const now=performance.now();
  for(const id in E){const e=E[id];
    if(now-e.seen>600){if(e.heat){killParts(e.heat);e.heat=null}if(e.radio){killRadio(e.radio);e.radio=null}continue}
    if(e.radio)radioTick(e,e.radio,now)}
}
function attach(host){H=host;clearInterval(loopT);loopT=setInterval(loop,100)}

/* --- the readout: what this body's light does --- */
const BANDS=[['blue',380,495],['green',495,570],['yellow',570,590],['orange',590,620],['red',620,760]];
function colourWords(b){
  const tab=albedoOf(b);const m=BANDS.map(([k,lo,hi])=>{let s=0,n=0;for(let x=lo;x<=hi;x+=5){s+=interp(tab,x);n++}return [k,s/n]});
  const mean=m.reduce((s,x)=>s+x[1],0)/m.length;const hi=m.reduce((a,x)=>x[1]>a[1]?x:a),lo=m.reduce((a,x)=>x[1]<a[1]?x:a);
  if(hi[1]/Math.max(lo[1],1e-4)<1.25)return mean>.3?T.pale:T.grey;
  return T.refl.replace('{a}',T.c[hi[0]]).replace('{b}',T.c[lo[0]]);
}
const fmt=(x,d)=>x.toLocaleString(({pl:'pl-PL',cy:'cy-GB',de:'de-DE',es:'es-ES',fr:'fr-FR',it:'it-IT',ja:'ja-JP',zh:'zh-CN',vi:'vi-VN',bg:'bg-BG',pt:'pt-BR'})[LANG]||'en-GB',{maximumFractionDigits:d});
function readout(b){
  if(!b)return '';const parts=[colourWords(b)];
  const h=heatOf(b);if(h)parts.push((h.tone?T.heatT:T.heatP).replace('{l}',fmt(h.um,h.um<10?1:0)).replace('{f}',fmt(h.f,h.tone?0:1)));
  if(RADIO_LVL[b.id]){const e=E[b.id],R=e&&e.radio;
    if(b.id==='jupiter'){const J=H?jupiterRadio(H):{p:0};parts.push(J.p>.05?T.r.jupiter+(J.src?' ('+J.src+')':''):T.r.jupiterQ)}
    else parts.push(R&&R.state?T.r[b.id]:(T.r[b.id]+' · '+T.rq))}
  return parts.join(' · ');
}

/* --- controls --- */
const css=document.createElement('style');css.textContent='.lightRow{display:flex;flex-wrap:wrap;gap:0 14px;align-items:center}.lightRow .check{min-height:1.9rem}#lightTxt:empty{display:none}';document.head.appendChild(css);
const KEYS=['colour','heat','radio'];
function setOn(k,on){ON[k]=!!on;LS.set('mots.light.'+k,on?'1':'0');if(k==='colour')setColour(colourOn());document.querySelectorAll('input[data-light="'+k+'"]').forEach(i=>i.checked=!!on)}
function controls(){
  const row=document.createElement('div');row.className='lightRow';
  KEYS.forEach(k=>{const l=document.createElement('label');l.className='check';const i=document.createElement('input');i.type='checkbox';i.dataset.light=k;i.checked=ON[k];i.onchange=()=>setOn(k,i.checked);l.appendChild(i);l.appendChild(document.createTextNode(' '+T[k]));row.appendChild(l)});
  return row;
}
function mount(){
  const groups=document.getElementById('groups');
  if(groups&&document.getElementById('roster')){ // the dial: a field under the choir's groups
    const f=document.createElement('div');f.className='field';f.id='lightCtl';const lab=document.createElement('span');lab.className='lab';lab.textContent=T.light;f.appendChild(lab);f.appendChild(controls());
    const note=document.createElement('p');note.className='note';note.textContent=T.note;f.appendChild(note);groups.insertAdjacentElement('afterend',f);
  }
  const voices=document.getElementById('voices'), panel=document.getElementById('panel');
  if(panel&&voices&&panel.contains(voices)){ // the flight: a block after the voices in the navigation panel
    const d=document.createElement('div');d.id='lightCtl';const h=document.createElement('h3');h.textContent=T.light;d.appendChild(h);d.appendChild(controls());voices.parentElement.insertAdjacentElement('afterend',d);
    const ro=document.querySelector('.readout');if(ro){const s=document.createElement('div');s.className='sub';s.id='lightTxt';ro.appendChild(s)}
  }
}
if(document.readyState==='loading')addEventListener('DOMContentLoaded',mount);else mount();
// the dial's info card: a row for this body's light
function info(b,dl){if(!dl)return;let row=dl.querySelector('#i_light');if(!row){row=document.createElement('div');row.style.gridColumn='1/-1';row.innerHTML='<dt></dt><dd id="i_light" style="font-family:var(--f-body)"></dd>';row.querySelector('dt').textContent=T.light;dl.appendChild(row)}
  const dd=row.querySelector('dd')||row;dd.textContent=readout(b);cardButton(b)}
// the flight's readout line: the body the ship is with, or nearest to
let nearLast='';
// id: a body ('jupiter') or a moon ('jupiter:2'); the line ends with a Spectrum link that opens the body's sheet, and (o.about, the flight)
// a Facts link that opens the body's card. o.byId: the page's bodies, so the line is written before the sound starts (H is set by attach)
function near(id,o){const el=document.getElementById('lightTxt');if(!el)return;let h='';const BY=(H&&H.byId)||(o&&o.byId);
  if(id&&BY){const pk=String(id).split(':'),b=BY[pk[0]],m=b&&pk.length>1&&b.moons?b.moons[+pk[1]]:null;
    if(m||b){const nm=m?m.name.split(' ')[0]:b.kind==='comet'?b.name.split(' ')[0]:(b.god||b.name),full=m?nm:b.kind==='comet'?b.name:(b.god&&b.god!==b.name?b.god+' · '+b.name:b.name),txt=!m&&b.kind!=='comet'?nm+' · '+readout(b):nm;
      h=ESCH(txt)+`<span class="bsacts"><button class="bslink" type="button" data-bs="${ESCH(m?m.k:b.id)}" data-nm="${ESCH(full)}">${ESCH(SP.spec)}</button>`+
        (o&&o.about&&!(b.kind==='planet'&&!m)?`<button class="bslink bsabout" type="button" data-about="${ESCH(id)}">${ESCH(SP.about)}</button>`:'')+'</span>'}}
  if(h!==nearLast){if(el.contains(document.activeElement))try{document.activeElement.blur()}catch(e){}nearLast=h;el.innerHTML=h}}

/* ---------- the spectrum of a planet, moon, minor body or comet: "Spectrum" on the dial's info card, the flight's readout and tap card.
   A sheet like the stars’ (fly_galaxy.js): its reflected light from 350 nm to 2.5 µm (a log-wavelength axis, so equal widths are equal
   musical intervals), the Sun’s lines faint, its own bands bold and labelled; "Hear its lines" holds its own bands as a chord with the
   Sun’s lines as a quiet bed, "Hear the sweep" plays its light from ultraviolet to infrared. The data are galaxy/bodyspectra.json,
   the engine the BODYSPEC region below (copied from galaxy.js by build_bodyspectra.py, so the dial, which has no galaxy.js, has it too).
   The chord graph is shared with the stars’ sheet and their "Lines (chord)" voice in the flight (MOTS.light.chordGraph). ---------- */
/*BODYCHORD-START*/
  /* A body's light (bodyspectra.json): sunlight reflected, so the Sun's lines (D.sun) at the Sun's own depth, times its reflectance with
     its own bands (b: [label, nm, depth | strength, FWHM nm, 'a' absorption | 'e' emission (a comet's coma) | 's' an edge already in the
     continuum c]). One rule, visible or infrared: f = c/λ/2⁴⁰ unfolded, so an infrared band is a lower note (2 µm → 136 Hz). This region
     is copied into light.js for the dial (which has no galaxy.js) by build_bodyspectra.py; tests.py checks the copies match. */
  const BODYSPEC = (function () {
    const fOf = nm => 299792458e9 / nm / 1099511627776, rec = (D, id) => (D && D.bodies && D.bodies[(D.alias && D.alias[id]) || id]) || null;
    function cont(b, nm) { const t = b.c; if (nm <= t[0][0]) return t[0][1]; for (let i = 1; i < t.length; i++) if (nm <= t[i][0]) { const p = t[i - 1], q = t[i]; return p[1] + (q[1] - p[1]) * (nm - p[0]) / (q[0] - p[0]); } return t[t.length - 1][1]; }
    /** reflectance (geometric albedo) at nm; a comet's emission multiplies its dust continuum by 1 + strength */
    function refl(b, nm) { let r = cont(b, nm), e = 0; for (const B of b.b) { if (B[4] === 's') continue; const x = (nm - B[1]) / (B[3] / 2.3548); if (x > -5 && x < 5) { const g = Math.exp(-.5 * x * x); if (B[4] === 'e') e += B[2] * g; else r *= 1 - B[2] * g; } } return r * (1 + e); }
    /** the Sun's lines as a transmission 0..1 at nm (drawn widths) */
    function sunT(D, nm) { let t = 1; for (const L of D.sun) { const x = (nm - L[1]) / (L[3] * .6); if (x > -4 && x < 4) t *= 1 - L[2] * Math.exp(-.5 * x * x); } return t; }
    /** for drawing: {b, n, lo, hi, nm, R (reflectance), T (the Sun's lines), Rmax}, n samples evenly spaced in log λ (= in pitch) */
    function spectrum(D, id, o) { const b = rec(D, id); if (!b) return null; o = o || {}; const n = o.n || 400, lo = o.lo || D.meta.lo, hi = o.hi || D.meta.hi, nm = new Float32Array(n), R = new Float32Array(n), T = new Float32Array(n); let mx = 0;
      for (let i = 0; i < n; i++) { const w = lo * Math.pow(hi / lo, i / (n - 1)); nm[i] = w; R[i] = refl(b, w); T[i] = sunT(D, w); if (R[i] > mx) mx = R[i]; }
      return { b, n, lo, hi, nm, R, T, Rmax: mx }; }
    /** "Hear its lines" for a body: {id, kind, typical, cls, q ('m' measured spectrum, 'c' measured colours, 't' typical of its class), src (its
     *  short source), nf (filters, for 'c'), w (the measured range nm, or null: all), pts (the filter points, for 'c'), refs (full citations), lines (its own bands, strongest first), sun (the Sun's lines, the bed), rms, level,
     *  dop, abs: true, hiHz, loHz}; each line {n, nm, w (depth, or emission strength / 2, 0..1), wn, f0, f (× Doppler), cents (its width, ≤ 700),
     *  broad (≥ 5 nm: a cluster), sym, em, edge, amp (w^gamma), a (absolute amplitude)}. The own bands sum as sines to an RMS of opts.level
     *  (0.09); the Sun's lines opts.bed dB (−16) under them, or −6 dB when a body has none of its own. opts.rv km/s × opts.exag: Doppler. */
    function chord(D, id, o) { const b = rec(D, id); if (!b) return null; o = o || {}; const gam = o.gamma == null ? 1.25 : o.gamma, lv = o.level == null ? .09 : o.level;
      const be = Math.max(-.95, Math.min(.95, (o.rv || 0) * (o.exag || 1) / 299792.458)), dop = Math.sqrt((1 - be) / (1 + be));
      const mk = (n, nm, w, wn, k) => { const f0 = fOf(nm), h = Math.max(.05, wn) / 2; return { n, nm, w, wn, f0, f: f0 * dop, cents: Math.min(700, 1200 * Math.log2((nm + h) / (nm - h))), broad: wn >= 5, sym: 1, dir: 1, em: k === 'e', edge: k === 's', amp: Math.pow(w, gam) }; };
      const own = b.b.map(B => mk(B[0], B[1], Math.min(1, B[4] === 'e' ? B[2] / 2 : B[2]), B[3], B[4])).filter(L => L.w > 0).sort((x, y) => y.w - x.w).slice(0, o.max || 24);
      const sun = D.sun.map(L => mk(L[0], L[1], L[2], L[3], 'a')).sort((x, y) => y.w - x.w).slice(0, o.maxSun || 21), sq = a => a.reduce((s, L) => s + L.amp * L.amp, 0);
      const q = sq(own), bl = lv * Math.pow(10, (q ? (o.bed == null ? -16 : o.bed) : -6) / 20), A = q ? lv / Math.sqrt(q / 2) : 0, As = bl / Math.sqrt(sq(sun) / 2);
      own.forEach(L => { L.a = A * L.amp; }); sun.forEach(L => { L.a = As * L.amp; });
      const qq = b.q || (b.t ? 't' : 'm');
      return { id, kind: b.k, typical: qq === 't', cls: b.cls || null, q: qq, src: b.s || null, nf: b.n || 0, w: b.w || null, pts: qq === 'c' ? b.c.slice(1, -1) : null, refs: (b.r || []).map(x => (D.refs && D.refs[x]) || x), lines: own, sun, rms: Math.sqrt((q ? lv * lv : 0) + bl * bl), level: lv, dop, abs: true, hiHz: fOf(D.meta.lo) * dop, loHz: fOf(D.meta.hi) * dop }; }
    return { spectrum, chord, refl, sunT, fOf, rec };
  })();
  /*BODYCHORD-END*/
const SPX={
 en:{spec:'Spectrum',title:'Reflected sunlight · 350–2500 nm',uv:'UV',vis:'visible',ir:'infrared',refl:'reflectance',sunL:'the Sun’s lines',own:'its own bands',hearChord:'Hear its lines',hearSweep:'Hear the sweep',stop:'Stop',close:'Close',go:'Go there',load:'Loading the spectra…',fail:'The spectra could not be loaded.',
  t1:'{n} shines by the sunlight it reflects: the Sun’s own dark lines are in its light (drawn faint), and what it is made of cuts bands of its own (drawn bold): {list}.',
  t1c:'{n} shines by the sunlight its dust reflects, and near the Sun its gas glows in bright emission bands, heard as added notes: {list}.',
  t1n:'{n} shines by the sunlight it reflects and shows no bands of its own in this range: what is heard are the Sun’s lines in that light.',
  rule:'Hear its lines holds each band as a note at its wavelength lowered forty octaves, the rule of the stars’ lines, so an infrared band is simply a lower note (1 µm → 273 Hz, 2 µm → 136 Hz). Deeper bands sound louder, broad ones as clusters, over a quiet bed of the Sun’s lines. The sweep plays its light from ultraviolet ({hi} Hz) to infrared ({lo} Hz).',
  typ:'A class-typical spectrum ({c}): no spectrum of this body itself is used.',dop:'Its motion, tens of km/s, would shift the notes by less than a cent, so there is no Doppler shift here.',
  w:{ice:'ice',px:'pyroxene',ol:'olivine–pyroxene',chrom:'blue absorber',ray:'Rayleigh blue',fe:'Fe³⁺ edge',sul:'sulphur edge',veg:'chlorophyll',haze:'haze',thol:'tholins',uva:'UV absorber',hyd:'hydration',slope:'red slope'},
  cls:{S:'S-type asteroid',B:'B-type asteroid',C:'C-type asteroid',ice:'icy moon',dark:'dark body',comet:'comet'}},
 pl:{spec:'Widmo',title:'Odbite światło słoneczne · 350–2500 nm',uv:'UV',vis:'widzialne',ir:'podczerwień',refl:'współczynnik odbicia',sunL:'linie Słońca',own:'własne pasma',hearChord:'Posłuchaj linii',hearSweep:'Posłuchaj przebiegu',stop:'Stop',close:'Zamknij',go:'Leć tam',load:'Wczytywanie widm…',fail:'Nie udało się wczytać widm.',
  t1:'{n} świeci odbitym światłem Słońca: są w nim ciemne linie samego Słońca (narysowane blado), a to, z czego się składa, wycina własne pasma (narysowane wyraźnie): {list}.',
  t1c:'{n} świeci światłem Słońca odbitym od pyłu, a blisko Słońca jej gaz jarzy się jasnymi pasmami emisyjnymi, słyszalnymi jako dodatkowe nuty: {list}.',
  t1n:'{n} świeci odbitym światłem Słońca i nie ma w tym zakresie własnych pasm: słychać linie Słońca zawarte w tym świetle.',
  rule:'„Posłuchaj linii” trzyma każde pasmo jako nutę – jego długość fali obniżoną o czterdzieści oktaw, jak linie gwiazd – więc pasmo w podczerwieni to po prostu niższa nuta (1 µm → 273 Hz, 2 µm → 136 Hz). Głębsze pasma brzmią głośniej, szerokie jako klastry, nad cichym tłem linii Słońca. Przebieg gra to światło od ultrafioletu ({hi} Hz) do podczerwieni ({lo} Hz).',
  typ:'Widmo typowe dla klasy ({c}): nie korzystamy z widma samego tego ciała.',dop:'Ruch z prędkością dziesiątek km/s przesunąłby nuty o mniej niż cent, więc pomijamy efekt Dopplera.',
  w:{ice:'lód',px:'piroksen',ol:'oliwin–piroksen',chrom:'pochłaniacz błękitu',ray:'błękit Rayleigha',fe:'krawędź Fe³⁺',sul:'krawędź siarki',veg:'chlorofil',haze:'mgiełka',thol:'toliny',uva:'pochłaniacz UV',hyd:'hydratacja',slope:'nachylenie ku czerwieni'},
  cls:{S:'planetoida typu S',B:'planetoida typu B',C:'planetoida typu C',ice:'lodowy księżyc',dark:'ciemne ciało',comet:'kometa'}},
 cy:{spec:'Sbectrwm',title:'Golau’r Haul wedi’i adlewyrchu · 350–2500 nm',uv:'UV',vis:'gweladwy',ir:'isgoch',refl:'adlewyrchedd',sunL:'llinellau’r Haul',own:'ei fandiau ei hun',hearChord:'Clywed y llinellau',hearSweep:'Clywed yr ysgubiad',stop:'Stopio',close:'Cau',go:'Mynd yno',load:'Wrthi’n llwytho’r sbectra…',fail:'Methwyd llwytho’r sbectra.',
  t1:'Mae {n} yn disgleirio gyda golau’r Haul y mae’n ei adlewyrchu: mae llinellau tywyll yr Haul ei hun yn ei olau (wedi’u lluniadu’n wan), ac mae’r hyn y mae wedi’i wneud ohono yn torri bandiau ei hun (wedi’u lluniadu’n drwm): {list}.',
  t1c:'Mae {n} yn disgleirio gyda golau’r Haul y mae ei llwch yn ei adlewyrchu, ac yn agos at yr Haul mae ei nwy yn tywynnu mewn bandiau allyrru llachar, a glywir fel nodau ychwanegol: {list}.',
  t1n:'Mae {n} yn disgleirio gyda golau’r Haul y mae’n ei adlewyrchu, heb fandiau ei hun yn yr ystod hon: llinellau’r Haul yn y golau hwnnw yw’r hyn a glywir.',
  rule:'Mae ‘Clywed y llinellau’ yn dal pob band fel nodyn ar ei donfedd wedi’i gostwng ddeugain wythfed, rheol llinellau’r sêr, felly nodyn is yn unig yw band isgoch (1 µm → 273 Hz, 2 µm → 136 Hz). Mae bandiau dyfnach yn uwch, a rhai llydan yn glystyrau, dros wely tawel o linellau’r Haul. Mae’r ysgubiad yn chwarae ei olau o’r uwchfioled ({hi} Hz) i’r isgoch ({lo} Hz).',
  typ:'Sbectrwm nodweddiadol o’r dosbarth ({c}): ni ddefnyddir sbectrwm o’r corff hwn ei hun.',dop:'Byddai ei symudiad, degau o km/s, yn symud y nodau lai na sent, felly does dim effaith Doppler yma.',
  w:{ice:'iâ',px:'pyrocsen',ol:'olifin–pyrocsen',chrom:'amsugnydd glas',ray:'glas Rayleigh',fe:'ymyl Fe³⁺',sul:'ymyl sylffwr',veg:'cloroffyl',haze:'tarth',thol:'tholinau',uva:'amsugnydd UV',hyd:'hydradiad',slope:'goledd coch'},
  cls:{S:'asteroid math S',B:'asteroid math B',C:'asteroid math C',ice:'lleuad rewllyd',dark:'corff tywyll',comet:'comed'}},
 de:{spec:'Spektrum',title:'Reflektiertes Sonnenlicht · 350–2500 nm',uv:'UV',vis:'sichtbar',ir:'Infrarot',refl:'Reflexionsgrad',sunL:'Linien der Sonne',own:'eigene Banden',hearChord:'Die Linien hören',hearSweep:'Den Durchlauf hören',stop:'Stopp',close:'Schließen',go:'Dorthin',load:'Spektren werden geladen…',fail:'Die Spektren ließen sich nicht laden.',
  t1:'{n} leuchtet im zurückgeworfenen Sonnenlicht: Die dunklen Linien der Sonne selbst stecken darin (blass gezeichnet), und woraus der Körper besteht, schneidet eigene Banden hinein (kräftig gezeichnet): {list}.',
  t1c:'{n} leuchtet im Sonnenlicht, das sein Staub zurückwirft, und nahe der Sonne leuchtet sein Gas in hellen Emissionsbanden, die als zusätzliche Töne erklingen: {list}.',
  t1n:'{n} leuchtet im zurückgeworfenen Sonnenlicht und zeigt in diesem Bereich keine eigenen Banden: Zu hören sind die Linien der Sonne in diesem Licht.',
  rule:'„Die Linien hören“ hält jede Bande als Ton auf ihrer um vierzig Oktaven abgesenkten Wellenlänge, nach der Regel der Sternlinien; eine Infrarotbande ist also einfach ein tieferer Ton (1 µm → 273 Hz, 2 µm → 136 Hz). Tiefere Banden klingen lauter, breite als Cluster, über einem leisen Teppich aus den Linien der Sonne. Der Durchlauf spielt das Licht vom Ultraviolett ({hi} Hz) bis ins Infrarot ({lo} Hz).',
  typ:'Ein klassentypisches Spektrum ({c}): Ein Spektrum dieses Körpers selbst wird nicht verwendet.',dop:'Seine Bewegung von einigen zehn km/s würde die Töne um weniger als ein Cent verschieben, darum gibt es hier keine Dopplerverschiebung.',
  w:{ice:'Eis',px:'Pyroxen',ol:'Olivin–Pyroxen',chrom:'Blauabsorber',ray:'Rayleigh-Blau',fe:'Fe³⁺-Kante',sul:'Schwefelkante',veg:'Chlorophyll',haze:'Dunst',thol:'Tholine',uva:'UV-Absorber',hyd:'Hydratation',slope:'roter Anstieg'},
  cls:{S:'S-Asteroid',B:'B-Asteroid',C:'C-Asteroid',ice:'Eismond',dark:'dunkler Körper',comet:'Komet'}},
 es:{spec:'Espectro',title:'Luz solar reflejada · 350–2500 nm',uv:'UV',vis:'visible',ir:'infrarrojo',refl:'reflectancia',sunL:'líneas del Sol',own:'bandas propias',hearChord:'Oír sus líneas',hearSweep:'Oír el barrido',stop:'Parar',close:'Cerrar',go:'Ir allí',load:'Cargando los espectros…',fail:'No se pudieron cargar los espectros.',
  t1:'{n} brilla con la luz del Sol que refleja: en ella están las propias líneas oscuras del Sol (dibujadas tenues), y aquello de lo que está hecho recorta bandas propias (dibujadas en negrita): {list}.',
  t1c:'{n} brilla con la luz del Sol que refleja su polvo, y cerca del Sol su gas resplandece en brillantes bandas de emisión, que se oyen como notas añadidas: {list}.',
  t1n:'{n} brilla con la luz del Sol que refleja y no muestra bandas propias en este rango: lo que se oye son las líneas del Sol en esa luz.',
  rule:'«Oír sus líneas» sostiene cada banda como una nota en su longitud de onda bajada cuarenta octavas, la regla de las líneas de las estrellas, así que una banda infrarroja es simplemente una nota más grave (1 µm → 273 Hz, 2 µm → 136 Hz). Las bandas más profundas suenan más fuerte, las anchas como racimos, sobre un lecho suave de líneas del Sol. El barrido toca su luz del ultravioleta ({hi} Hz) al infrarrojo ({lo} Hz).',
  typ:'Un espectro típico de su clase ({c}): no se usa un espectro de este cuerpo en sí.',dop:'Su movimiento, de decenas de km/s, desplazaría las notas menos de un cent, así que aquí no hay efecto Doppler.',
  w:{ice:'hielo',px:'piroxeno',ol:'olivino–piroxeno',chrom:'absorbente azul',ray:'azul de Rayleigh',fe:'borde del Fe³⁺',sul:'borde del azufre',veg:'clorofila',haze:'bruma',thol:'tolinas',uva:'absorbente UV',hyd:'hidratación',slope:'pendiente roja'},
  cls:{S:'asteroide de tipo S',B:'asteroide de tipo B',C:'asteroide de tipo C',ice:'luna helada',dark:'cuerpo oscuro',comet:'cometa'}},
 fr:{spec:'Spectre',title:'Lumière solaire réfléchie · 350–2500 nm',uv:'UV',vis:'visible',ir:'infrarouge',refl:'réflectance',sunL:'raies du Soleil',own:'bandes propres',hearChord:'Entendre ses raies',hearSweep:'Entendre le balayage',stop:'Arrêter',close:'Fermer',go:'Y aller',load:'Chargement des spectres…',fail:'Impossible de charger les spectres.',
  t1:'{n} brille de la lumière solaire réfléchie : les raies sombres du Soleil lui-même s’y trouvent (tracées en pâle), et ce dont l’astre est fait y découpe ses propres bandes (tracées en gras) : {list}.',
  t1c:'{n} brille de la lumière solaire que réfléchit sa poussière, et près du Soleil son gaz luit en bandes d’émission brillantes, entendues comme des notes ajoutées : {list}.',
  t1n:'{n} brille de la lumière solaire réfléchie et ne montre aucune bande propre dans ce domaine : ce qu’on entend, ce sont les raies du Soleil dans cette lumière.',
  rule:'« Entendre ses raies » tient chaque bande comme une note à sa longueur d’onde abaissée de quarante octaves, la règle des raies des étoiles : une bande infrarouge est donc simplement une note plus grave (1 µm → 273 Hz, 2 µm → 136 Hz). Les bandes plus profondes sonnent plus fort, les larges en grappes, sur un lit discret de raies du Soleil. Le balayage joue sa lumière de l’ultraviolet ({hi} Hz) à l’infrarouge ({lo} Hz).',
  typ:'Un spectre typique de sa classe ({c}) : aucun spectre de cet astre lui-même n’est utilisé.',dop:'Son mouvement, des dizaines de km/s, décalerait les notes de moins d’un cent : il n’y a donc pas d’effet Doppler ici.',
  w:{ice:'glace',px:'pyroxène',ol:'olivine–pyroxène',chrom:'absorbant bleu',ray:'bleu de Rayleigh',fe:'front Fe³⁺',sul:'front du soufre',veg:'chlorophylle',haze:'brume',thol:'tholins',uva:'absorbant UV',hyd:'hydratation',slope:'pente rouge'},
  cls:{S:'astéroïde de type S',B:'astéroïde de type B',C:'astéroïde de type C',ice:'lune glacée',dark:'corps sombre',comet:'comète'}},
 it:{spec:'Spettro',title:'Luce solare riflessa · 350–2500 nm',uv:'UV',vis:'visibile',ir:'infrarosso',refl:'riflettanza',sunL:'righe del Sole',own:'bande proprie',hearChord:'Ascolta le sue righe',hearSweep:'Ascolta la scansione',stop:'Ferma',close:'Chiudi',go:'Vai lì',load:'Caricamento degli spettri…',fail:'Impossibile caricare gli spettri.',
  t1:'{n} brilla della luce solare riflessa: vi si trovano le righe scure del Sole stesso (disegnate tenui), e ciò di cui è fatto vi incide bande proprie (disegnate in grassetto): {list}.',
  t1c:'{n} brilla della luce solare riflessa dalla sua polvere, e vicino al Sole il suo gas risplende in brillanti bande di emissione, udite come note aggiunte: {list}.',
  t1n:'{n} brilla della luce solare riflessa e non mostra bande proprie in questo intervallo: ciò che si sente sono le righe del Sole in quella luce.',
  rule:'«Ascolta le sue righe» tiene ogni banda come una nota alla sua lunghezza d’onda abbassata di quaranta ottave, la regola delle righe delle stelle, così una banda infrarossa è semplicemente una nota più grave (1 µm → 273 Hz, 2 µm → 136 Hz). Le bande più profonde suonano più forti, quelle larghe come cluster, su un tappeto lieve di righe del Sole. La scansione suona la sua luce dall’ultravioletto ({hi} Hz) all’infrarosso ({lo} Hz).',
  typ:'Uno spettro tipico della sua classe ({c}): non si usa uno spettro di questo corpo in sé.',dop:'Il suo moto, decine di km/s, sposterebbe le note di meno di un cent, quindi qui non c’è effetto Doppler.',
  w:{ice:'ghiaccio',px:'pirosseno',ol:'olivina–pirosseno',chrom:'assorbitore blu',ray:'blu di Rayleigh',fe:'bordo Fe³⁺',sul:'bordo dello zolfo',veg:'clorofilla',haze:'foschia',thol:'tholin',uva:'assorbitore UV',hyd:'idratazione',slope:'pendenza rossa'},
  cls:{S:'asteroide di tipo S',B:'asteroide di tipo B',C:'asteroide di tipo C',ice:'luna ghiacciata',dark:'corpo scuro',comet:'cometa'}},
 zh:{spec:'光谱',title:'反射的太阳光 · 350–2500 nm',uv:'紫外',vis:'可见光',ir:'红外',refl:'反射率',sunL:'太阳谱线',own:'自身谱带',hearChord:'聆听它的谱线',hearSweep:'聆听扫描',stop:'停止',close:'关闭',go:'前往',load:'正在载入光谱…',fail:'无法载入光谱。',
  t1:'{n}靠反射太阳光发亮：光中带着太阳自己的暗线（淡色绘出），而构成它的物质又刻下自身的谱带（粗体绘出）：{list}。',
  t1c:'{n}靠尘埃反射太阳光发亮；靠近太阳时，它的气体在明亮的发射带中发光，听起来是额外加入的音：{list}。',
  t1n:'{n}靠反射太阳光发亮，在此波段没有自身的谱带：听到的是这道光中太阳的谱线。',
  rule:'“聆听它的谱线”把每条谱带按其波长降低四十个八度，作为一个持续的音，与恒星谱线的规则相同，所以红外谱带只是更低的音（1 µm → 273 Hz，2 µm → 136 Hz）。越深的谱带越响，宽谱带化为音簇，下面是一层轻柔的太阳谱线。扫描从紫外（{hi} Hz）到红外（{lo} Hz）演奏它的光。',
  typ:'按类别给出的典型光谱（{c}）：并未使用这个天体自身的光谱。',dop:'它每秒数十公里的运动只会让音高偏移不到一音分，因此这里不计多普勒效应。',
  w:{ice:'冰',px:'辉石',ol:'橄榄石–辉石',chrom:'蓝光吸收体',ray:'瑞利蓝',fe:'Fe³⁺ 吸收边',sul:'硫吸收边',veg:'叶绿素',haze:'霾',thol:'托林',uva:'紫外吸收体',hyd:'水合',slope:'红色斜坡'},
  cls:{S:'S 型小行星',B:'B 型小行星',C:'C 型小行星',ice:'冰卫星',dark:'暗天体',comet:'彗星'}},
 ja:{spec:'スペクトル',title:'反射された太陽光 · 350–2500 nm',uv:'紫外',vis:'可視光',ir:'赤外',refl:'反射率',sunL:'太陽の線',own:'固有の帯',hearChord:'その線を聴く',hearSweep:'掃引を聴く',stop:'停止',close:'閉じる',go:'そこへ行く',load:'スペクトルを読み込み中…',fail:'スペクトルを読み込めませんでした。',
  t1:'{n}は反射した太陽光で輝きます。その光には太陽自身の暗線が含まれ（淡く描画）、それを形づくる物質が固有の帯を刻みます（太く描画）：{list}。',
  t1c:'{n}は塵が反射する太陽光で輝き、太陽に近づくとガスが明るい輝線帯で光ります。これは加わった音として聞こえます：{list}。',
  t1n:'{n}は反射した太陽光で輝き、この範囲に固有の帯はありません。聞こえるのはその光に含まれる太陽の線です。',
  rule:'「その線を聴く」は、それぞれの帯を波長から40オクターブ下げた音として鳴らし続けます。恒星の線と同じ規則なので、赤外の帯は単に低い音になります（1 µm → 273 Hz、2 µm → 136 Hz）。深い帯ほど大きく、幅の広い帯はクラスターとして、太陽の線の静かな響きの上で鳴ります。掃引はその光を紫外（{hi} Hz）から赤外（{lo} Hz）まで演奏します。',
  typ:'分類に典型的なスペクトル（{c}）：この天体自身のスペクトルは使っていません。',dop:'秒速数十 km の運動による音の変化は1セント未満なので、ここではドップラー効果を省いています。',
  w:{ice:'氷',px:'輝石',ol:'かんらん石–輝石',chrom:'青色吸収体',ray:'レイリーの青',fe:'Fe³⁺ の吸収端',sul:'硫黄の吸収端',veg:'クロロフィル',haze:'もや',thol:'ソリン',uva:'紫外線吸収体',hyd:'水和',slope:'赤い傾斜'},
  cls:{S:'S型小惑星',B:'B型小惑星',C:'C型小惑星',ice:'氷の衛星',dark:'暗い天体',comet:'彗星'}},
 vi:{spec:'Quang phổ',title:'Ánh Mặt Trời phản xạ · 350–2500 nm',uv:'UV',vis:'khả kiến',ir:'hồng ngoại',refl:'hệ số phản xạ',sunL:'vạch của Mặt Trời',own:'dải riêng',hearChord:'Nghe các vạch',hearSweep:'Nghe lượt quét',stop:'Dừng',close:'Đóng',go:'Đến đó',load:'Đang tải quang phổ…',fail:'Không tải được quang phổ.',
  t1:'{n} sáng nhờ ánh Mặt Trời mà nó phản xạ: trong ánh sáng ấy có các vạch tối của chính Mặt Trời (vẽ mờ), và vật chất cấu thành nó khắc thêm những dải riêng (vẽ đậm): {list}.',
  t1c:'{n} sáng nhờ ánh Mặt Trời do bụi của nó phản xạ, và khi ở gần Mặt Trời, khí của nó phát sáng thành những dải phát xạ rực rỡ, nghe như những nốt được thêm vào: {list}.',
  t1n:'{n} sáng nhờ ánh Mặt Trời mà nó phản xạ và không có dải riêng nào trong khoảng này: điều nghe thấy là các vạch của Mặt Trời trong ánh sáng ấy.',
  rule:'“Nghe các vạch” giữ mỗi dải thành một nốt ở bước sóng của nó hạ xuống bốn mươi quãng tám, theo cùng quy tắc với vạch của các ngôi sao, nên một dải hồng ngoại chỉ đơn giản là một nốt trầm hơn (1 µm → 273 Hz, 2 µm → 136 Hz). Dải càng sâu càng vang to, dải rộng thành chùm nốt, trên một nền êm của các vạch Mặt Trời. Lượt quét chơi ánh sáng của nó từ tử ngoại ({hi} Hz) đến hồng ngoại ({lo} Hz).',
  typ:'Quang phổ điển hình của nhóm ({c}): không dùng quang phổ của chính thiên thể này.',dop:'Chuyển động hàng chục km/s của nó chỉ dịch các nốt chưa tới một cent, nên ở đây không tính hiệu ứng Doppler.',
  w:{ice:'băng',px:'pyroxen',ol:'olivin–pyroxen',chrom:'chất hấp thụ lam',ray:'màu lam Rayleigh',fe:'bờ hấp thụ Fe³⁺',sul:'bờ hấp thụ lưu huỳnh',veg:'diệp lục',haze:'sương mù',thol:'tholin',uva:'chất hấp thụ UV',hyd:'hydrat hóa',slope:'độ dốc đỏ'},
  cls:{S:'tiểu hành tinh kiểu S',B:'tiểu hành tinh kiểu B',C:'tiểu hành tinh kiểu C',ice:'vệ tinh băng',dark:'thiên thể tối',comet:'sao chổi'}},
 bg:{spec:'Спектър',title:'Отразена слънчева светлина · 350–2500 nm',uv:'UV',vis:'видима',ir:'инфрачервена',refl:'отражателна способност',sunL:'линиите на Слънцето',own:'собствени ивици',hearChord:'Чуй линиите',hearSweep:'Чуй преминаването',stop:'Стоп',close:'Затвори',go:'Отиди там',load:'Спектрите се зареждат…',fail:'Спектрите не можаха да се заредят.',
  t1:'{n} свети с отразена слънчева светлина: в нея са тъмните линии на самото Слънце (начертани бледо), а веществото, от което е изградено тялото, изрязва свои ивици (начертани плътно): {list}.',
  t1c:'{n} свети със слънчевата светлина, отразена от праха ѝ, а близо до Слънцето газът ѝ сияе в ярки емисионни ивици, които се чуват като добавени тонове: {list}.',
  t1n:'{n} свети с отразена слънчева светлина и няма свои ивици в този обхват: чуват се линиите на Слънцето в тази светлина.',
  rule:'„Чуй линиите“ задържа всяка ивица като тон на дължината ѝ на вълната, понижена с четиридесет октави – правилото на линиите на звездите, – така че инфрачервената ивица е просто по-нисък тон (1 µm → 273 Hz, 2 µm → 136 Hz). По-дълбоките ивици звучат по-силно, широките – като клъстери, над тих фон от линиите на Слънцето. Преминаването свири светлината от ултравиолетовото ({hi} Hz) до инфрачервеното ({lo} Hz).',
  typ:'Спектър, типичен за класа ({c}): не се използва спектър на самото тяло.',dop:'Движението му с десетки km/s би отместило тоновете с по-малко от цент, затова тук няма доплеров ефект.',
  w:{ice:'лед',px:'пироксен',ol:'оливин–пироксен',chrom:'поглътител на синьото',ray:'Рейлиево синьо',fe:'ръб на Fe³⁺',sul:'ръб на сярата',veg:'хлорофил',haze:'мъгла',thol:'толини',uva:'UV поглътител',hyd:'хидратация',slope:'червен наклон'},
  cls:{S:'астероид от тип S',B:'астероид от тип B',C:'астероид от тип C',ice:'леден спътник',dark:'тъмно тяло',comet:'комета'}},
 pt:{spec:'Espectro',title:'Luz do Sol refletida · 350–2500 nm',uv:'UV',vis:'visível',ir:'infravermelho',refl:'refletância',sunL:'linhas do Sol',own:'bandas próprias',hearChord:'Ouvir as suas linhas',hearSweep:'Ouvir a varredura',stop:'Parar',close:'Fechar',go:'Ir até lá',load:'Carregando os espectros…',fail:'Não foi possível carregar os espectros.',
  t1:'{n} brilha com a luz do Sol que reflete: nela estão as próprias linhas escuras do Sol (desenhadas em tom fraco), e aquilo de que é feito recorta bandas próprias (desenhadas em negrito): {list}.',
  t1c:'{n} brilha com a luz do Sol refletida pela sua poeira, e perto do Sol o seu gás brilha em bandas de emissão intensas, ouvidas como notas acrescentadas: {list}.',
  t1n:'{n} brilha com a luz do Sol que reflete e não mostra bandas próprias nesta faixa: o que se ouve são as linhas do Sol nessa luz.',
  rule:'“Ouvir as suas linhas” sustenta cada banda como uma nota no seu comprimento de onda rebaixado quarenta oitavas, a regra das linhas das estrelas; assim, uma banda infravermelha é simplesmente uma nota mais grave (1 µm → 273 Hz, 2 µm → 136 Hz). Bandas mais profundas soam mais forte, as largas como clusters, sobre um fundo suave de linhas do Sol. A varredura toca a sua luz do ultravioleta ({hi} Hz) ao infravermelho ({lo} Hz).',
  typ:'Um espectro típico da sua classe ({c}): não se usa um espectro deste corpo em si.',dop:'Seu movimento, de dezenas de km/s, deslocaria as notas em menos de um cent; por isso aqui não há efeito Doppler.',
  w:{ice:'gelo',px:'piroxênio',ol:'olivina–piroxênio',chrom:'absorvedor azul',ray:'azul de Rayleigh',fe:'borda do Fe³⁺',sul:'borda do enxofre',veg:'clorofila',haze:'névoa',thol:'tolinas',uva:'absorvedor UV',hyd:'hidratação',slope:'inclinação vermelha'},
  cls:{S:'asteroide do tipo S',B:'asteroide do tipo B',C:'asteroide do tipo C',ice:'lua gelada',dark:'corpo escuro',comet:'cometa'}},nn:{spec:'Spektrum',title:'Reflektert sollys · 350–2500 nm',uv:'UV',vis:'synleg',ir:'infrarødt',refl:'refleksjon',sunL:'Linjene til Sola',own:'eigne band',hearChord:'Lytt til linjene',hearSweep:'Lytt til sveipet',stop:'Stopp',close:'Lukk',go:'Dra dit',load:'Lastar spektra …',fail:'Spektra kunne ikkje lastast.',
  t1:'{n} skin av sollyset som blir reflektert: dei eigne mørke linjene til Sola er i lyset (teikna svakt), og det kroppen består av skjer ut eigne band (teikna kraftig): {list}.',
  t1c:'{n} skin av sollyset som støvet reflekterer, og nær Sola lyser gassen i lyse emisjonsband, høyrt som tilleggstonar: {list}.',
  t1n:'{n} skin av sollyset som blir reflektert og viser ingen eigne band i dette området: det du høyrer er linjene til Sola i dette lyset.',
  rule:'«Lytt til linjene» held kvart band som ein tone ved bølgjelengda si senka førti oktavar, same regel som for linjene til stjernene, så eit infrarødt band blir rett og slett ein djupare tone (1 µm → 273 Hz, 2 µm → 136 Hz). Djupare band klingar sterkare, breie som klynger, over ein stille botn av linjene til Sola. Sveipet speler lyset frå ultrafiolett ({hi} Hz) til infrarødt ({lo} Hz).',
  typ:'Eit typisk spektrum for klassen ({c}): inkje spektrum av sjølve denne kroppen er brukt.',dop:'Rørsla, titals km/s, ville forskove tonane med mindre enn ein cent, så det er inga dopplerforskyving her.',
  w:{ice:'is',px:'pyroksen',ol:'olivin–pyroksen',chrom:'blå absorbent',ray:'rayleighblått',fe:'Fe³⁺-kant',sul:'svovelkant',veg:'klorofyll',haze:'dis',thol:'tholinar',uva:'UV-absorbent',hyd:'hydrering',slope:'raud helling'},
  cls:{S:'asteroide av S-type',B:'asteroide av B-type',C:'asteroide av C-type',ice:'ismåne',dark:'mørk kropp',comet:'komet'}},nb:{spec:'Spektrum',title:'Reflektert sollys · 350–2500 nm',uv:'UV',vis:'synlig',ir:'infrarødt',refl:'refleksjon',sunL:'Solens linjer',own:'egne bånd',hearChord:'Lytt til linjene',hearSweep:'Lytt til sveipet',stop:'Stopp',close:'Lukk',go:'Dra dit',load:'Laster spektrene …',fail:'Spektrene kunne ikke lastes.',
  t1:'{n} skinner av sollyset den reflekterer: Solens egne mørke linjer er i lyset (tegnet svakt), og det den består av skjærer ut egne bånd (tegnet kraftig): {list}.',
  t1c:'{n} skinner av sollyset støvet reflekterer, og nær Solen gløder gassen i lyse emisjonsbånd, hørt som tilleggstoner: {list}.',
  t1n:'{n} skinner av sollyset den reflekterer og viser ingen egne bånd i dette området: det du hører er Solens linjer i dette lyset.',
  rule:'«Lytt til linjene» holder hvert bånd som en tone ved bølgelengden sin senket førti oktaver, samme regel som for stjernenes linjer, så et infrarødt bånd blir ganske enkelt en dypere tone (1 µm → 273 Hz, 2 µm → 136 Hz). Dypere bånd klinger sterkere, brede som klynger, over en stille bunn av Solens linjer. Sveipet spiller lyset fra ultrafiolett ({hi} Hz) til infrarødt ({lo} Hz).',
  typ:'Et typisk spektrum for klassen ({c}): intet spektrum av selve denne kroppen er brukt.',dop:'Bevegelsen, titalls km/s, ville forskjøvet tonene med mindre enn en cent, så det er ingen dopplerforskyvning her.',
  w:{ice:'is',px:'pyroksen',ol:'olivin–pyroksen',chrom:'blå absorbent',ray:'rayleighblått',fe:'Fe³⁺-kant',sul:'svovelkant',veg:'klorofyll',haze:'dis',thol:'tholiner',uva:'UV-absorbent',hyd:'hydrering',slope:'rød helning'},
  cls:{S:'asteroide av S-type',B:'asteroide av B-type',C:'asteroide av C-type',ice:'ismåne',dark:'mørk kropp',comet:'komet'}}
};
// the small moons' reflectance classes (bodyspectra.json x_… templates, all class-typical), "Facts" on the flight's readout, and the short
// "typical of its class" note for the sheet's header
const SPX2={
 en:{about:'Facts',est:' (typical of its class, not measured)',cls:{jinner:'dark red inner moon',irrC:'grey C-type irregular moon',irrD:'reddish D-type irregular moon',irrP:'P-type irregular moon',ringice:'icy ring moon',irrLR:'light-red irregular moon',irrN:'dark grey irregular moon',uinner:'dark inner moon',irrR:'red irregular moon',ninner:'dark inner moon',irrG:'grey irregular moon',pice:'icy moon',hice:'icy moon'}},
 pl:{about:'Fakty',est:' (typowe dla klasy, nie zmierzone)',cls:{jinner:'ciemnoczerwony księżyc wewnętrzny',irrC:'szary nieregularny księżyc typu C',irrD:'czerwonawy nieregularny księżyc typu D',irrP:'nieregularny księżyc typu P',ringice:'lodowy księżyc pierścieni',irrLR:'jasnoczerwony księżyc nieregularny',irrN:'ciemnoszary księżyc nieregularny',uinner:'ciemny księżyc wewnętrzny',irrR:'czerwony księżyc nieregularny',ninner:'ciemny księżyc wewnętrzny',irrG:'szary księżyc nieregularny',pice:'lodowy księżyc',hice:'lodowy księżyc'}},
 cy:{about:'Ffeithiau',est:' (nodweddiadol o’i dosbarth, heb ei fesur)',cls:{jinner:'lleuad fewnol goch dywyll',irrC:'lleuad afreolaidd lwyd math C',irrD:'lleuad afreolaidd gochlyd math D',irrP:'lleuad afreolaidd math P',ringice:'lleuad rewllyd y modrwyau',irrLR:'lleuad afreolaidd goch olau',irrN:'lleuad afreolaidd lwyd dywyll',uinner:'lleuad fewnol dywyll',irrR:'lleuad afreolaidd goch',ninner:'lleuad fewnol dywyll',irrG:'lleuad afreolaidd lwyd',pice:'lleuad rewllyd',hice:'lleuad rewllyd'}},
 de:{about:'Steckbrief',est:' (typisch für seine Klasse, nicht gemessen)',cls:{jinner:'dunkelroter innerer Mond',irrC:'grauer irregulärer Mond vom C-Typ',irrD:'rötlicher irregulärer Mond vom D-Typ',irrP:'irregulärer Mond vom P-Typ',ringice:'eisiger Ringmond',irrLR:'hellroter irregulärer Mond',irrN:'dunkelgrauer irregulärer Mond',uinner:'dunkler innerer Mond',irrR:'roter irregulärer Mond',ninner:'dunkler innerer Mond',irrG:'grauer irregulärer Mond',pice:'Eismond',hice:'Eismond'}},
 es:{about:'Datos',est:' (típico de su clase, no medido)',cls:{jinner:'luna interior rojo oscuro',irrC:'luna irregular gris de tipo C',irrD:'luna irregular rojiza de tipo D',irrP:'luna irregular de tipo P',ringice:'luna helada de los anillos',irrLR:'luna irregular rojo claro',irrN:'luna irregular gris oscuro',uinner:'luna interior oscura',irrR:'luna irregular roja',ninner:'luna interior oscura',irrG:'luna irregular gris',pice:'luna helada',hice:'luna helada'}},
 fr:{about:'Fiche',est:' (typique de sa classe, non mesuré)',cls:{jinner:'lune intérieure rouge sombre',irrC:'lune irrégulière grise de type C',irrD:'lune irrégulière rougeâtre de type D',irrP:'lune irrégulière de type P',ringice:'lune glacée des anneaux',irrLR:'lune irrégulière rouge clair',irrN:'lune irrégulière gris foncé',uinner:'lune intérieure sombre',irrR:'lune irrégulière rouge',ninner:'lune intérieure sombre',irrG:'lune irrégulière grise',pice:'lune glacée',hice:'lune glacée'}},
 it:{about:'Scheda',est:' (tipico della sua classe, non misurato)',cls:{jinner:'luna interna rosso scuro',irrC:'luna irregolare grigia di tipo C',irrD:'luna irregolare rossastra di tipo D',irrP:'luna irregolare di tipo P',ringice:'luna ghiacciata degli anelli',irrLR:'luna irregolare rosso chiaro',irrN:'luna irregolare grigio scuro',uinner:'luna interna scura',irrR:'luna irregolare rossa',ninner:'luna interna scura',irrG:'luna irregolare grigia',pice:'luna ghiacciata',hice:'luna ghiacciata'}},
 zh:{about:'资料',est:'（按类别推定，未经实测）',cls:{jinner:'暗红色内侧卫星',irrC:'灰色 C 型不规则卫星',irrD:'偏红的 D 型不规则卫星',irrP:'P 型不规则卫星',ringice:'冰质环卫星',irrLR:'浅红色不规则卫星',irrN:'深灰色不规则卫星',uinner:'暗色内侧卫星',irrR:'红色不规则卫星',ninner:'暗色内侧卫星',irrG:'灰色不规则卫星',pice:'冰卫星',hice:'冰卫星'}},
 ja:{about:'詳細',est:'（分類から推定、実測ではありません）',cls:{jinner:'暗赤色の内側衛星',irrC:'灰色のC型不規則衛星',irrD:'赤みがかったD型不規則衛星',irrP:'P型不規則衛星',ringice:'氷のリング衛星',irrLR:'淡い赤の不規則衛星',irrN:'暗い灰色の不規則衛星',uinner:'暗い内側衛星',irrR:'赤い不規則衛星',ninner:'暗い内側衛星',irrG:'灰色の不規則衛星',pice:'氷の衛星',hice:'氷の衛星'}},
 vi:{about:'Thông tin',est:' (điển hình cho nhóm, không phải đo)',cls:{jinner:'mặt trăng trong màu đỏ sẫm',irrC:'mặt trăng dị thường xám kiểu C',irrD:'mặt trăng dị thường hơi đỏ kiểu D',irrP:'mặt trăng dị thường kiểu P',ringice:'mặt trăng băng trong vành đai',irrLR:'mặt trăng dị thường đỏ nhạt',irrN:'mặt trăng dị thường xám sẫm',uinner:'mặt trăng trong tối màu',irrR:'mặt trăng dị thường màu đỏ',ninner:'mặt trăng trong tối màu',irrG:'mặt trăng dị thường màu xám',pice:'mặt trăng băng',hice:'mặt trăng băng'}},
 bg:{about:'Факти',est:' (типично за класа, не измерено)',cls:{jinner:'тъмночервен вътрешен спътник',irrC:'сив неправилен спътник от тип C',irrD:'червеникав неправилен спътник от тип D',irrP:'неправилен спътник от тип P',ringice:'леден спътник в пръстените',irrLR:'светлочервен неправилен спътник',irrN:'тъмносив неправилен спътник',uinner:'тъмен вътрешен спътник',irrR:'червен неправилен спътник',ninner:'тъмен вътрешен спътник',irrG:'сив неправилен спътник',pice:'леден спътник',hice:'леден спътник'}},
 pt:{about:'Dados',est:' (típico da sua classe, não medido)',cls:{jinner:'lua interna vermelho-escura',irrC:'lua irregular cinza do tipo C',irrD:'lua irregular avermelhada do tipo D',irrP:'lua irregular do tipo P',ringice:'lua gelada dos anéis',irrLR:'lua irregular vermelho-clara',irrN:'lua irregular cinza-escura',uinner:'lua interna escura',irrR:'lua irregular vermelha',ninner:'lua interna escura',irrG:'lua irregular cinza',pice:'lua gelada',hice:'lua gelada'}},nn:{about:'Fakta',est:' (typisk for klassen, ikkje målt)',cls:{jinner:'mørk raud indre måne',irrC:'grå irregulær måne av C-type',irrD:'raudleg irregulær måne av D-type',irrP:'irregulær måne av P-type',ringice:'isrik ringmåne',irrLR:'lyseraud irregulær måne',irrN:'mørkegrå irregulær måne',uinner:'mørk indre måne',irrR:'raud irregulær måne',ninner:'mørk indre måne',irrG:'grå irregulær måne',pice:'isrik måne',hice:'isrik måne'}},nb:{about:'Fakta',est:' (typisk for klassen, ikke målt)',cls:{jinner:'mørk rød indre måne',irrC:'grå irregulær måne av C-type',irrD:'rødlig irregulær måne av D-type',irrP:'irregulær måne av P-type',ringice:'isete ringmåne',irrLR:'lyserød irregulær måne',irrN:'mørkegrå irregulær måne',uinner:'mørk indre måne',irrR:'rød irregulær måne',ninner:'mørk indre måne',irrG:'grå irregulær måne',pice:'isete måne',hice:'isete måne'}}};
// the three honest labels of a body's spectrum (bodyspectra.json q): a measured spectrum (with its source), measured colours (n filters),
// or typical of its class (SPX2 est); and the sheet's sentence for colours and for a spectrum measured over part of the range
const SPX3={
 en:{qm:'measured spectrum',qc:'measured colours ({n} filters)',tq:'Only its colours have been measured, in {n} filters: the dots are the filters and the line joins them. Beyond the first and last filter nothing was measured, so the curve is held flat there (dashed).',tw:'Its spectrum was measured from {lo} to {hi}; beyond that the curve is held flat (dashed).'},
 pl:{qm:'zmierzone widmo',qc:'zmierzone barwy (filtrów: {n})',tq:'Zmierzono tylko barwy, w {n} filtrach: kropki to filtry, a linia je łączy. Poza pierwszym i ostatnim filtrem nic nie zmierzono, więc krzywa biegnie tam płasko (linia przerywana).',tw:'Widmo zmierzono od {lo} do {hi}; poza tym zakresem krzywa biegnie płasko (linia przerywana).'},
 cy:{qm:'sbectrwm wedi’i fesur',qc:'lliwiau wedi’u mesur ({n} hidlydd)',tq:'Dim ond y lliwiau a fesurwyd, mewn {n} hidlydd: y dotiau yw’r hidlyddion ac mae’r llinell yn eu cysylltu. Y tu hwnt i’r hidlydd cyntaf a’r olaf ni fesurwyd dim, felly mae’r gromlin yn wastad yno (llinell doriad).',tw:'Mesurwyd y sbectrwm o {lo} i {hi}; y tu hwnt i hynny mae’r gromlin yn wastad (llinell doriad).'},
 de:{qm:'gemessenes Spektrum',qc:'gemessene Farben ({n} Filter)',tq:'Gemessen sind nur die Farben, in {n} Filtern: Die Punkte sind die Filter, die Linie verbindet sie. Jenseits des ersten und letzten Filters wurde nichts gemessen, dort bleibt die Kurve flach (gestrichelt).',tw:'Das Spektrum wurde von {lo} bis {hi} gemessen; darüber hinaus bleibt die Kurve flach (gestrichelt).'},
 es:{qm:'espectro medido',qc:'colores medidos ({n} filtros)',tq:'Solo se han medido sus colores, en {n} filtros: los puntos son los filtros y la línea los une. Más allá del primer y del último filtro no se midió nada, así que la curva se mantiene plana (a trazos).',tw:'Su espectro se midió de {lo} a {hi}; fuera de ese rango la curva se mantiene plana (a trazos).'},
 fr:{qm:'spectre mesuré',qc:'couleurs mesurées ({n} filtres)',tq:'Seules ses couleurs ont été mesurées, dans {n} filtres : les points sont les filtres et la ligne les relie. Au-delà du premier et du dernier filtre, rien n’a été mesuré : la courbe y reste plate (en tirets).',tw:'Son spectre a été mesuré de {lo} à {hi} ; au-delà, la courbe reste plate (en tirets).'},
 it:{qm:'spettro misurato',qc:'colori misurati ({n} filtri)',tq:'Sono stati misurati solo i suoi colori, in {n} filtri: i punti sono i filtri e la linea li unisce. Oltre il primo e l’ultimo filtro non si è misurato nulla, quindi la curva resta piatta (tratteggiata).',tw:'Il suo spettro è stato misurato da {lo} a {hi}; oltre, la curva resta piatta (tratteggiata).'},
 zh:{qm:'实测光谱',qc:'实测颜色（{n} 个滤光片）',tq:'只测量了它在 {n} 个滤光片中的颜色：圆点是各滤光片，连线把它们连起来。第一个和最后一个滤光片之外没有测量，所以曲线在那里保持水平（虚线）。',tw:'它的光谱实测范围为 {lo} 至 {hi}；范围之外曲线保持水平（虚线）。'},
 ja:{qm:'実測スペクトル',qc:'実測の色（{n} フィルター）',tq:'測定されているのは {n} フィルターでの色だけです。点がフィルター、線がそれらを結びます。最初と最後のフィルターの外側は測定がないため、曲線は平らにしてあります（破線）。',tw:'スペクトルは {lo} から {hi} まで測定されています。その外側では曲線を平らにしてあります（破線）。'},
 vi:{qm:'quang phổ đo được',qc:'màu đo được ({n} bộ lọc)',tq:'Chỉ có màu của nó được đo, qua {n} bộ lọc: các chấm là các bộ lọc và đường nối chúng lại. Ngoài bộ lọc đầu và cuối không có số đo nào, nên đường cong được giữ phẳng ở đó (nét đứt).',tw:'Quang phổ của nó được đo từ {lo} đến {hi}; ngoài khoảng đó đường cong được giữ phẳng (nét đứt).'},
 bg:{qm:'измерен спектър',qc:'измерени цветове ({n} филтъра)',tq:'Измерени са само цветовете, в {n} филтъра: точките са филтрите, а линията ги свързва. Отвъд първия и последния филтър нищо не е измерено, затова там кривата е равна (с пунктир).',tw:'Спектърът е измерен от {lo} до {hi}; извън този обхват кривата е равна (с пунктир).'},
 pt:{qm:'espectro medido',qc:'cores medidas ({n} filtros)',tq:'Só as suas cores foram medidas, em {n} filtros: os pontos são os filtros e a linha os une. Além do primeiro e do último filtro nada foi medido, então a curva fica plana ali (tracejada).',tw:'Seu espectro foi medido de {lo} a {hi}; além disso, a curva fica plana (tracejada).'},nn:{qm:'målt spektrum',qc:'målte fargar ({n} filter)',tq:'Berre fargane er målte, i {n} filter: prikkane er filtra, og linja bind dei saman. Utanfor det første og siste filteret er ingenting målt, så kurva blir halden flat der (stipla).',tw:'Spekteret vart målt frå {lo} til {hi}; utanfor det blir kurva halden flat (stipla).'},nb:{qm:'målt spektrum',qc:'målte farger ({n} filtre)',tq:'Bare fargene er målt, i {n} filtre: prikkene er filtrene, og linjen forbinder dem. Utenfor det første og siste filteret er ingenting målt, så kurven holdes flat der (stiplet).',tw:'Spekteret ble målt fra {lo} til {hi}; utenfor det holdes kurven flat (stiplet).'}};
const SP=Object.assign({},SPX.en,SPX[LANG]||{});SP.w=Object.assign({},SPX.en.w,(SPX[LANG]||{}).w||{});SP.cls=Object.assign({},SPX.en.cls,(SPX[LANG]||{}).cls||{},SPX2.en.cls,(SPX2[LANG]||{}).cls||{});
SP.about=(SPX2[LANG]||SPX2.en).about;SP.est=(SPX2[LANG]||SPX2.en).est;Object.assign(SP,SPX3.en,SPX3[LANG]||{});
// the label of a body's spectrum: kind ('m' | 'c' | 't'), its words, and its source (for the sheet and the facts card)
const qLabel=(q,n,cls)=>q==='c'?uf(SP.qc,{n}):q==='t'?((SP.cls[cls]||cls||'')+SP.est).trim():SP.qm;SP.qLabel=qLabel;
const BS_BASE=LANG==='en'||!/\/(pl|cy|de|es|fr|it|zh|ja|vi|bg|pt|nb|nn)\/[^/]*$/.test(location.pathname)?'./':'../';
let BSD=null,BSP=null;
// the chord's nominal level: the bands' clusters (three sines and a little noise) come out ~3 dB under single sines, so 0.125 gives a held RMS near 0.08
const BS_LEVEL=.125;
// the data: the galaxy engine's copy when the page has it (the flight), else fetched once (the dial; precached by the service worker)
function bsData(){if(BSD)return Promise.resolve(BSD);const g=window.GALAXY;if(g&&g.data&&g.data.bodyspectra){BSD=g.data.bodyspectra;return Promise.resolve(BSD)}
  if(!BSP)BSP=fetch(BS_BASE+'galaxy/bodyspectra.json').then(r=>{if(!r.ok)throw new Error('bodyspectra '+r.status);return r.json()}).then(d=>BSD=d).catch(e=>{BSP=null;throw e});return BSP}
const ESCH=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const uf=(t,o)=>String(t).replace(/\{(\w+)\}/g,(m,k)=>o[k]!==undefined?o[k]:m);
// a band's label in this language ({ice} → ice …) and its wavelength, nm below 1 µm and µm above
const bandName=s=>String(s).replace(/\{(\w+)\}/g,(m,k)=>SP.w[k]||k);
const wl=nm=>nm<1000?fmt(nm,0)+' nm':fmt(nm/1000,2)+' µm';
const wlShort=nm=>nm<1000?fmt(nm,0):fmt(nm/1000,2)+' µm';
// the sheet's list: its own bands grouped by label, strongest group first, at most five groups and four wavelengths each
function bandList(C){const g=new Map();C.lines.forEach(L=>{const k=bandName(L.n);if(!g.has(k))g.set(k,[]);g.get(k).push(L)});
  return [...g.entries()].slice(0,5).map(([k,a])=>{const s=a.slice(0,4).sort((x,y)=>x.nm-y.nm),nm=s.filter(L=>L.nm<1000).map(L=>fmt(L.nm,0)),um=s.filter(L=>L.nm>=1000).map(L=>fmt(L.nm/1000,2));
    return k+' '+[nm.length?nm.join(', ')+' nm':'',um.length?um.join(', ')+' µm':''].filter(Boolean).join(', ')+(a.length>4?' …':'')}).join(' · ')}

/* --- the shared chord graph: each line a sustained voice (fly_galaxy.js's stars use it unchanged; a body's chord C has abs: true, absolute
   amplitudes L.a, symmetric clusters for its bands, emission bands a little brighter, and the Sun's lines C.sun as a quiet bed) --- */
const KRp=p=>{try{p.automationRate='k-rate'}catch(e){}};const krB=f=>{KRp(f.frequency);KRp(f.Q);KRp(f.gain);KRp(f.detune);return f};
const CHORD_RMS=.09,CHORD_STAG=.06,CHORD_ATT=.5;
function chordGraph(ac,noise,C,t0,opts){const o=opts||{},gn=(v,to)=>{const g=ac.createGain();g.gain.value=v;if(to)g.connect(to);return g};
  // (LIGHTEST) the strongest eight lines (the Sun's among them), each one sine, and no noise bands
  const lite=MIN()&&!(typeof OfflineAudioContext!=='undefined'&&ac instanceof OfflineAudioContext);let LL=C.lines,SL=C.sun||null;
  if(lite){const all=LL.map(L=>[L,C.abs?L.a:L.amp]).concat((SL||[]).map(L=>[L,L.a])).sort((x,y)=>y[1]-x[1]),keep=new Set(all.slice(0,8).map(x=>x[0]));
    LL=LL.filter(L=>keep.has(L));if(SL)SL=SL.filter(L=>keep.has(L));noise=null}
  const master=gn(0),nodes=[master],srcs=[],taps=[],parts=[],sparts=[];let q=0;LL.forEach(L=>{q+=L.amp*L.amp});const A=C.abs?1:(o.rms||CHORD_RMS)/Math.sqrt(Math.max(q,1e-9)/2);
  const tcA=o.att||CHORD_ATT,stag=o.stag==null?CHORD_STAG:o.stag;
  const voice=(L,t,amp,list)=>{const g=gn(0,master);nodes.push(g);const oscs=[];
    const osc=(f,type,lvl)=>{const x=ac.createOscillator();x.type=type||'sine';x.frequency.value=f;const xg=gn(lvl,g);x.connect(xg);x.start(t);srcs.push(x);oscs.push({o:x,r:f/L.f});return x};
    if(lite)osc(L.f,'sine',1);
    else if(!L.broad&&L.wn<2.5){osc(L.f,'sine',1);if(L.em){osc(L.f*2,'sine',.22);osc(L.f*3,'sine',.07)}else osc(L.f*2,'sine',.1)}
    else if(!L.broad){const d=Math.pow(2,L.cents/2400);osc(L.f*d,'sine',.55);osc(L.f/d,'sine',.55);osc(L.f*2,'sine',L.em?.18:.06)}
    else{const d=Math.pow(2,-(L.dir||1)*L.cents/1200),rs=L.sym?[Math.pow(2,-L.cents/2400),1,Math.pow(2,L.cents/2400)]:[1,Math.pow(d,.5),d];rs.forEach((r,j)=>osc(L.f*r,'sine',(L.sym?j===1:!j)?.45:.32));if(L.em)osc(L.f*2,'sine',.12);
      if(noise){const rb=L.sym?1:Math.pow(d,.5),bp=krB(ac.createBiquadFilter());bp.type='bandpass';bp.frequency.value=L.f*rb;bp.Q.value=Math.max(L.sym?1.5:4,Math.min(60,1200/Math.max(L.cents,8)));const ng=gn(.9,g);noise.connect(bp);bp.connect(ng);taps.push([noise,bp]);list.push({L,bp,rbp:rb})}}
    g.gain.setValueAtTime(0,t);g.gain.setTargetAtTime(amp,t,tcA/3);list.push({L,g,oscs,t,amp})};
  LL.forEach((L,i)=>voice(L,t0+i*stag,C.abs?L.a:A*L.amp,parts));
  if(SL)SL.forEach((L,i)=>voice(L,t0+(LL.length+i)*stag*.5,L.a,sparts));
  // a star's continuum bed: noise at the Wien tone, very quiet
  let bed=null;if(noise&&C.bed){const bp=krB(ac.createBiquadFilter());bp.type='bandpass';bp.frequency.value=C.bed.f0;bp.Q.value=1.2;const bg=gn(A*C.bed.amp/Math.max(.01,CHORD_RMS)*.8,master);noise.connect(bp);bp.connect(bg);taps.push([noise,bp]);nodes.push(bg);bed={bp,bg}}
  const all=parts.concat(sparts),retune=(dop,t)=>{const r=dop/C.dop;all.forEach(p=>{if(p.oscs)p.oscs.forEach(x=>x.o.frequency.setTargetAtTime(p.L.f*r*x.r,t,.05));if(p.bp)p.bp.frequency.setTargetAtTime(p.L.f*r*p.rbp,t,.05)});if(bed)bed.bp.frequency.setTargetAtTime(C.bed.f0*r,t,.05)};
  return {master,nodes,srcs,taps,parts:parts.filter(p=>p.g),sparts:sparts.filter(p=>p.g),allParts:all,bed,C,t0,A,retune}}
function chordKill(gr,ac,fade){const t=ac.currentTime;try{gr.master.gain.cancelScheduledValues(t);gr.master.gain.setTargetAtTime(0,t,fade||.25)}catch(e){}
  setTimeout(()=>{gr.srcs.forEach(s=>{try{s.stop()}catch(e){}});gr.taps.forEach(([a,b])=>{try{a.disconnect(b)}catch(e){}});gr.nodes.forEach(n=>{try{n.disconnect()}catch(e){}})},(fade||.25)*4000+200)}

/* ---------- spectral lines as a voice: the dial's "Spectral lines" / "Both" option and the synthesiser's "Spectral lines" voice type ----------
   The rule. A body's line chord is its N strongest lines (N by the Quality setting: Eco 3, Standard 5, High 8): its own bands from
   bodyspectra.json, strongest first, filled with the Sun's lines in its reflected light when it has fewer of its own (so the Moon is
   sunlight plus its slope and pyroxene, and a grey body is simply sunlight); the Sun itself is its Fraunhofer lines. Each line sits at
   f = c/λ/2⁴⁰ (the forty-octave rule, unfolded: an infrared band is a lower note), its loudness its depth^1.25, two lines within 25 cents
   merged into one. ROOTED AT THE SUNG PITCH (the default): the chord is transposed whole so that its centre, the loudness-weighted mean
   of the lines' pitches (in log frequency), lands on the note the body or sphere sings at that moment; the intervals between the lines
   stay the real ratios of their frequencies, and a line that would leave 35 Hz–6 kHz is moved by whole octaves back into it. So the
   music keeps its tune, rhythm and phrasing and only the voice changes. AT TRUE PITCH the lines sound at their own forty-octave pitches
   (350 nm → 779 Hz, 2.5 µm → 109 Hz) and only the rhythm and phrasing of the music are kept. Each line is one sine (k-rate), and all the
   lines of a voice share one pitch source (a ConstantSourceNode on every line's detune), so moving the note, an ornament or a vibrato is
   one automation however many lines sound. The chord is normalised to an RMS of 1 at its output; the host sets its level. ---------- */
const LNW={
 en:{ls:'Lines',lab:'Sound as',gods:'Gods’ voices',lines:'Spectral lines',both:'Both',tp:'At their true pitch',nG:'Each body sings in its god’s voice.',
   nL:'Each body sounds as its own spectral lines: its strongest bands (for the Sun its Fraunhofer lines; for the Moon reflected sunlight, its slope and pyroxene). The chord’s intervals are the real ratios of the lines, its centre on the note the body sings: the music keeps its tune, rhythm and phrasing, and only the voice changes.',
   nB:'The gods sing, and each body’s spectral lines sound with them.',
   nT:'At true pitch the lines sound where the forty-octave rule puts them (350 nm → 779 Hz, 2.5 µm → 109 Hz): the rhythm and phrasing stay, and the tune gives way to the light’s own chord.',
   tpS:'True pitch',tpTip:'The lines at their forty-octave pitches instead of rooted on the strip’s note',pPl:'The planets’ lines',pSt:'Starlight lines'},
 pl:{ls:'Linie',lab:'Brzmienie',gods:'Głosy bogów',lines:'Linie widmowe',both:'Jedno i drugie',tp:'W ich prawdziwej wysokości',nG:'Każde ciało śpiewa głosem swojego boga.',
   nL:'Każde ciało brzmi własnymi liniami widmowymi: najsilniejszymi pasmami (u Słońca liniami Fraunhofera, u Księżyca odbitym światłem słonecznym, nachyleniem widma i piroksenem). Interwały akordu to prawdziwe stosunki linii, a jego środek leży na nucie, którą ciało śpiewa: muzyka zachowuje melodię, rytm i frazowanie, zmienia się tylko głos.',
   nB:'Bogowie śpiewają, a linie widmowe każdego ciała brzmią razem z nimi.',
   nT:'W prawdziwej wysokości linie brzmią tam, gdzie stawia je reguła czterdziestu oktaw (350 nm → 779 Hz, 2,5 µm → 109 Hz): rytm i frazowanie zostają, a melodia ustępuje akordowi samego światła.',
   tpS:'Prawdziwa wysokość',tpTip:'Linie w wysokościach według reguły czterdziestu oktaw, zamiast od nuty paska',pPl:'Linie planet',pSt:'Linie gwiezdnego światła'},
 cy:{ls:'Llinellau',lab:'Seinio fel',gods:'Lleisiau’r duwiau',lines:'Llinellau sbectrol',both:'Y ddau',tp:'Ar eu traw go iawn',nG:'Mae pob corff yn canu â llais ei dduw.',
   nL:'Mae pob corff yn seinio fel ei linellau sbectrol ei hun: ei fandiau cryfaf (llinellau Fraunhofer i’r Haul; i’r Lleuad, golau’r Haul wedi’i adlewyrchu, ei goleddf a’i phyrocsen). Cyfyngau’r cord yw cymarebau go iawn y llinellau, a’i ganol ar y nodyn y mae’r corff yn ei ganu: mae’r gerddoriaeth yn cadw ei halaw, ei rhythm a’i brawddegu, a dim ond y llais sy’n newid.',
   nB:'Mae’r duwiau’n canu, a llinellau sbectrol pob corff yn seinio gyda nhw.',
   nT:'Ar eu traw go iawn mae’r llinellau’n seinio lle mae rheol y deugain wythfed yn eu gosod (350 nm → 779 Hz, 2.5 µm → 109 Hz): mae’r rhythm a’r brawddegu’n aros, ac mae’r alaw’n ildio i gord y golau ei hun.',
   tpS:'Traw go iawn',tpTip:'Y llinellau ar eu traw deugain wythfed, yn lle o nodyn y stribed',pPl:'Llinellau’r planedau',pSt:'Llinellau golau’r sêr'},
 de:{ls:'Linien',lab:'Klang',gods:'Stimmen der Götter',lines:'Spektrallinien',both:'Beides',tp:'In ihrer wahren Tonhöhe',nG:'Jeder Körper singt mit der Stimme seines Gottes.',
   nL:'Jeder Körper klingt als seine eigenen Spektrallinien: seine stärksten Banden (bei der Sonne die Fraunhoferlinien, beim Mond das reflektierte Sonnenlicht, seine Steigung und das Pyroxen). Die Intervalle des Akkords sind die wahren Verhältnisse der Linien, seine Mitte liegt auf dem Ton, den der Körper singt: Die Musik behält Melodie, Rhythmus und Phrasierung, nur die Stimme ändert sich.',
   nB:'Die Götter singen, und die Spektrallinien jedes Körpers klingen mit.',
   nT:'In wahrer Tonhöhe klingen die Linien dort, wohin die Vierzig-Oktaven-Regel sie setzt (350 nm → 779 Hz, 2,5 µm → 109 Hz): Rhythmus und Phrasierung bleiben, die Melodie weicht dem eigenen Akkord des Lichts.',
   tpS:'Wahre Tonhöhe',tpTip:'Die Linien in ihrer Tonhöhe nach der Vierzig-Oktaven-Regel statt vom Ton des Kanals aus',pPl:'Die Linien der Planeten',pSt:'Linien des Sternenlichts'},
 es:{ls:'Líneas',lab:'Suenan como',gods:'Voces de los dioses',lines:'Líneas espectrales',both:'Ambas',tp:'A su altura real',nG:'Cada cuerpo canta con la voz de su dios.',
   nL:'Cada cuerpo suena como sus propias líneas espectrales: sus bandas más fuertes (en el Sol, las líneas de Fraunhofer; en la Luna, la luz solar reflejada, su pendiente y el piroxeno). Los intervalos del acorde son las proporciones reales de las líneas y su centro cae en la nota que canta el cuerpo: la música conserva su melodía, su ritmo y su fraseo; solo cambia la voz.',
   nB:'Los dioses cantan y las líneas espectrales de cada cuerpo suenan con ellos.',
   nT:'A su altura real, las líneas suenan donde las pone la regla de las cuarenta octavas (350 nm → 779 Hz, 2,5 µm → 109 Hz): el ritmo y el fraseo se mantienen, y la melodía cede ante el acorde propio de la luz.',
   tpS:'Altura real',tpTip:'Las líneas a su altura de cuarenta octavas, en lugar de partir de la nota de la tira',pPl:'Las líneas de los planetas',pSt:'Líneas de luz estelar'},
 fr:{ls:'Raies',lab:'Sonnent en',gods:'Voix des dieux',lines:'Raies spectrales',both:'Les deux',tp:'À leur hauteur réelle',nG:'Chaque corps chante avec la voix de son dieu.',
   nL:'Chaque corps sonne comme ses propres raies spectrales : ses bandes les plus fortes (pour le Soleil, les raies de Fraunhofer ; pour la Lune, la lumière solaire réfléchie, sa pente et le pyroxène). Les intervalles de l’accord sont les rapports réels des raies, et son centre se pose sur la note que chante le corps : la musique garde sa mélodie, son rythme et son phrasé ; seule la voix change.',
   nB:'Les dieux chantent, et les raies spectrales de chaque corps sonnent avec eux.',
   nT:'À leur hauteur réelle, les raies sonnent là où la règle des quarante octaves les place (350 nm → 779 Hz, 2,5 µm → 109 Hz) : le rythme et le phrasé demeurent, la mélodie cède la place à l’accord propre de la lumière.',
   tpS:'Hauteur réelle',tpTip:'Les raies à leur hauteur selon la règle des quarante octaves, au lieu de partir de la note de la tranche',pPl:'Les raies des planètes',pSt:'Raies de la lumière des étoiles'},
 it:{ls:'Righe',lab:'Suonano come',gods:'Voci degli dèi',lines:'Righe spettrali',both:'Entrambe',tp:'Alla loro altezza reale',nG:'Ogni corpo canta con la voce del suo dio.',
   nL:'Ogni corpo suona come le sue righe spettrali: le sue bande più forti (per il Sole le righe di Fraunhofer; per la Luna la luce solare riflessa, la sua pendenza e il pirosseno). Gli intervalli dell’accordo sono i rapporti reali delle righe e il suo centro cade sulla nota che il corpo canta: la musica conserva melodia, ritmo e fraseggio, cambia solo la voce.',
   nB:'Gli dèi cantano e le righe spettrali di ogni corpo suonano con loro.',
   nT:'All’altezza reale le righe suonano dove le pone la regola delle quaranta ottave (350 nm → 779 Hz, 2,5 µm → 109 Hz): ritmo e fraseggio restano, la melodia lascia il posto all’accordo proprio della luce.',
   tpS:'Altezza reale',tpTip:'Le righe alla loro altezza secondo la regola delle quaranta ottave, invece che dalla nota della traccia',pPl:'Le righe dei pianeti',pSt:'Righe della luce stellare'},
 zh:{ls:'谱线',lab:'音色',gods:'众神之声',lines:'光谱线',both:'两者',tp:'用真实音高',nG:'每个天体以其神祇的声音歌唱。',
   nL:'每个天体以自身的光谱线发声：它最强的谱带（太阳是夫琅禾费线；月球是反射的太阳光、光谱斜率和辉石）。和弦的音程就是谱线真实的频率比，和弦中心落在该天体所唱的音上：音乐保留旋律、节奏和乐句，只换了嗓音。',
   nB:'众神歌唱，每个天体的光谱线与之同响。',
   nT:'用真实音高时，谱线按“四十个八度”规则所定的音高发声（350 nm → 779 Hz，2.5 µm → 109 Hz）：节奏与乐句保留，旋律让位于光本身的和弦。',
   tpS:'真实音高',tpTip:'谱线按四十个八度规则的音高发声，而不以音轨的音为根',pPl:'行星的谱线',pSt:'星光谱线'},
 ja:{ls:'スペクトル線',lab:'音色',gods:'神々の声',lines:'スペクトル線',both:'両方',tp:'本来の音高で',nG:'それぞれの天体が、その神の声で歌います。',
   nL:'それぞれの天体が自分のスペクトル線で鳴ります。最も強い帯（太陽はフラウンホーファー線、月は反射した太陽光とスペクトルの傾き、輝石）です。和音の音程は線の実際の周波数比で、和音の中心はその天体が歌う音に置かれます。旋律・リズム・フレーズはそのままに、声だけが変わります。',
   nB:'神々が歌い、それぞれの天体のスペクトル線が共に鳴ります。',
   nT:'本来の音高では、線は「40オクターブの規則」が定める高さで鳴ります（350 nm → 779 Hz、2.5 µm → 109 Hz）。リズムとフレーズは残り、旋律は光そのものの和音に道を譲ります。',
   tpS:'本来の音高',tpTip:'ストリップの音を根音にせず、40オクターブの規則による音高で線を鳴らします',pPl:'惑星たちの線',pSt:'星の光の線'},
 vi:{ls:'Vạch',lab:'Âm sắc',gods:'Giọng các vị thần',lines:'Vạch quang phổ',both:'Cả hai',tp:'Ở cao độ thật',nG:'Mỗi thiên thể hát bằng giọng vị thần của nó.',
   nL:'Mỗi thiên thể vang lên bằng chính các vạch quang phổ của nó: những dải mạnh nhất (Mặt Trời là các vạch Fraunhofer; Mặt Trăng là ánh Mặt Trời phản xạ, độ dốc quang phổ và pyroxen). Các quãng của hợp âm là tỉ lệ thật giữa các vạch, và tâm hợp âm đặt đúng nốt mà thiên thể hát: âm nhạc giữ nguyên giai điệu, nhịp điệu và cách ngắt câu, chỉ giọng hát đổi khác.',
   nB:'Các vị thần hát, và các vạch quang phổ của mỗi thiên thể cùng vang lên.',
   nT:'Ở cao độ thật, các vạch vang lên đúng chỗ quy tắc bốn mươi quãng tám đặt chúng (350 nm → 779 Hz, 2,5 µm → 109 Hz): nhịp điệu và cách ngắt câu được giữ, giai điệu nhường chỗ cho hợp âm của chính ánh sáng.',
   tpS:'Cao độ thật',tpTip:'Các vạch ở cao độ theo quy tắc bốn mươi quãng tám, thay vì lấy nốt của dải làm gốc',pPl:'Vạch của các hành tinh',pSt:'Vạch ánh sao'},
 bg:{ls:'Линии',lab:'Звучат като',gods:'Гласовете на боговете',lines:'Спектрални линии',both:'И двете',tp:'В истинската им височина',nG:'Всяко тяло пее с гласа на своя бог.',
   nL:'Всяко тяло звучи като собствените си спектрални линии: най-силните си ивици (при Слънцето – линиите на Фраунхофер; при Луната – отразената слънчева светлина, наклонът на спектъра и пироксенът). Интервалите на акорда са истинските съотношения между линиите, а средата му стои на тона, който тялото пее: музиката запазва мелодията, ритъма и фразирането си, сменя се само гласът.',
   nB:'Боговете пеят, а спектралните линии на всяко тяло звучат заедно с тях.',
   nT:'В истинската им височина линиите звучат там, където ги поставя правилото на четиридесетте октави (350 nm → 779 Hz, 2,5 µm → 109 Hz): ритъмът и фразирането остават, а мелодията отстъпва пред собствения акорд на светлината.',
   tpS:'Истинска височина',tpTip:'Линиите във височината си по правилото на четиридесетте октави, вместо от тона на канала',pPl:'Линиите на планетите',pSt:'Линии на звездната светлина'},
 pt:{ls:'Linhas',lab:'Soam como',gods:'Vozes dos deuses',lines:'Linhas espectrais',both:'Ambas',tp:'Na altura real',nG:'Cada corpo canta com a voz do seu deus.',
   nL:'Cada corpo soa como as suas próprias linhas espectrais: as bandas mais fortes (no Sol, as linhas de Fraunhofer; na Lua, a luz do Sol refletida, a inclinação do espectro e o piroxênio). Os intervalos do acorde são as razões reais entre as linhas, e o centro do acorde fica na nota que o corpo canta: a música mantém a melodia, o ritmo e o fraseado; só a voz muda.',
   nB:'Os deuses cantam, e as linhas espectrais de cada corpo soam com eles.',
   nT:'Na altura real, as linhas soam onde a regra das quarenta oitavas as coloca (350 nm → 779 Hz, 2,5 µm → 109 Hz): o ritmo e o fraseado continuam, e a melodia dá lugar ao acorde da própria luz.',
   tpS:'Altura real',tpTip:'As linhas na altura da regra das quarenta oitavas, em vez de partirem da nota da faixa',pPl:'As linhas dos planetas',pSt:'Linhas da luz das estrelas'},nn:{ls:'Linjer',lab:'Lyd som',gods:'Stemmene til gudane',lines:'Spektrallinjer',both:'Begge',tp:'Med sann tonehøgd',nG:'Kvar kropp syng med stemma til guden sin.',
   nL:'Kvar kropp klingar som sine eigne spektrallinjer: dei sterkaste banda (for Sola Fraunhofer-linjene; for Månen reflektert sollys, helninga og pyroksenet). Intervalla i akkorden er dei verkelege forholda mellom linjene, med sentrum på tonen kroppen syng: musikken held på melodien, rytmen og frasane sine, og berre stemma blir endra.',
   nB:'Gudane syng, og spektrallinjene til kvar kropp klingar med dei.',
   nT:'Med sann tonehøgd klingar linjene der førtioktavsregelen legg dei (350 nm → 779 Hz, 2,5 µm → 109 Hz): rytmen og frasane blir verande, og melodien viker for den eigne akkorden til lyset.',
   tpS:'Sann tonehøgd',tpTip:'Linjene på sine førtioktavstonar i staden for forankra i tonen til stripa',pPl:'Linjene til planetane',pSt:'Stjernelinjer'},nb:{ls:'Linjer',lab:'Lyd som',gods:'Gudenes stemmer',lines:'Spektrallinjer',both:'Begge',tp:'Med sann tonehøyde',nG:'Hver kropp synger med stemmen til sin gud.',
   nL:'Hver kropp klinger som sine egne spektrallinjer: de sterkeste båndene (for Solen Fraunhofer-linjene; for Månen reflektert sollys, helningen og pyroksenet). Akkordens intervaller er de virkelige forholdene mellom linjene, med sentrum på tonen kroppen synger: musikken beholder melodien, rytmen og frasene sine, og bare stemmen endres.',
   nB:'Gudene synger, og hver kropps spektrallinjer klinger med dem.',
   nT:'Med sann tonehøyde klinger linjene der førtioktavregelen legger dem (350 nm → 779 Hz, 2,5 µm → 109 Hz): rytmen og frasene blir, og melodien viker for lysets egen akkord.',
   tpS:'Sann tonehøyde',tpTip:'Linjene på sine førtioktavstoner i stedet for forankret i tonen til stripen',pPl:'Planetenes linjer',pSt:'Stjernelinjer'}};
const LW=Object.assign({},LNW.en,LNW[LANG]||{});
const nLines=()=>{const q=MOTS.quality?MOTS.quality():'std';return q==='min'?2:q==='eco'?3:q==='high'?8:5};
const LNF_LO=35,LNF_HI=6000,LN_MERGE=25;
// a set from candidate lines [{f, a, n}]: strongest first, near-unisons merged, the first n kept, normalised to an RMS of 1, its centre
function lineSetOf(cand,n,key){const s=cand.filter(L=>L.a>0&&L.f>0).sort((x,y)=>y.a-x.a),out=[];
  for(const L of s){const m=out.find(o=>Math.abs(1200*Math.log2(L.f/o.f))<LN_MERGE);if(m){m.a=Math.hypot(m.a,L.a);continue}if(out.length<n)out.push({f:L.f,a:L.a,n:L.n})}
  if(!out.length)return null;let q=0,c=0;out.forEach(L=>{q+=L.a*L.a;c+=L.a*L.a*Math.log(L.f)});const k=1/Math.sqrt(q/2),centre=Math.exp(c/q);
  out.forEach(L=>{L.a*=k;L.r=L.f/centre});out.sort((x,y)=>x.f-y.f);return {key,lines:out,centre}}
const LSETS=new Map();
// a body's set: id is a bodyspectra key ('jupiter', 'selene', 'io', 'halley' …) or 'sun' for the Fraunhofer lines; null until the data are in
function lineSet(id,n){if(!BSD||!id)return null;n=n||nLines();const key=id+':'+n;if(LSETS.has(key))return LSETS.get(key);let set=null;
  if(id==='sun')set=lineSetOf(BSD.sun.map(L=>({f:BODYSPEC.fOf(L[1]),a:Math.pow(L[2],1.25),n:L[0]})),n,key);
  // the sphere of the fixed stars (the thinkers' heavens): the Balmer lines of a white star like Vega or Sirius, with a little calcium
  else if(id==='stars')set=lineSetOf([['Hα',656.28,.75],['Hβ',486.13,.9],['Hγ',434.05,.85],['Hδ',410.17,.8],['Hε',397.01,.7],['H8',388.9,.6],['H9',383.54,.5],['H10',379.79,.4],['Ca II K',393.37,.25]].map(L=>({f:BODYSPEC.fOf(L[1]),a:Math.pow(L[2],1.25),n:L[0]})),n,key);
  else{const C=BODYSPEC.chord(BSD,id,{level:1,gamma:1.25});if(C)set=lineSetOf(C.lines.concat(C.sun).map(L=>({f:L.f0,a:L.a,n:L.n})),n,key)}
  LSETS.set(key,set);return set}
// a star's set, from the galaxy engine's lineChord (its lines at their Doppler-shifted forty-octave pitches)
function starSet(C,n){if(!C||!C.lines||!C.lines.length)return null;return lineSetOf(C.lines.map(L=>({f:L.f,a:L.amp,n:L.n})),n||nLines(),'star')}
const fold=f=>{while(f<LNF_LO)f*=2;while(f>LNF_HI)f/=2;return f};
/** the voice: {out (RMS 1 at gain 1), lo, hi (the lines below and above the centre: a tilt for "brightness"), det (a gain into every line's
 *  detune: connect vibrato or wobble here), cs (the shared pitch source, cents from fref), sp (cents added to the upper lines only: a
 *  spread, the synthesiser's detune), srcs, setF(f, tc), setAt(f, t) (a sequencer's exact step), accent(f, kind, t), fref, tp}.
 *  opts: truePitch, vib (cents, 0 for none), t (start time) */
function lineVoice(ac,set,f0,o){o=o||{};const gn=(v,to)=>{const g=ac.createGain();g.gain.value=v;if(to)g.connect(to);return g};
  const tp=!!o.truePitch,t=o.t!=null?o.t:ac.currentTime,out=gn(1),lo=gn(1,out),hi=gn(1,out),det=gn(1),srcs=[];
  const cs=ac.createConstantSource();cs.offset.value=0;cs.connect(det);const sp=ac.createConstantSource();sp.offset.value=0;srcs.push(cs,sp);
  const fref=tp?1:Math.max(20,f0||220);
  set.lines.forEach((L,i)=>{const x=ac.createOscillator();x.type='sine';KRp(x.frequency);KRp(x.detune);x.frequency.value=tp?L.f:fold(fref*L.r);
    x.detune.value=((i*7)%5-2)*1.2;det.connect(x.detune);if(L.r>=1)sp.connect(x.detune);const g=gn(L.a,L.r<1?lo:hi);x.connect(g);srcs.push(x)});
  if(o.vib){const v=ac.createOscillator();v.frequency.value=4.6+((set.lines.length*13)%10)/10;const vd=gn(o.vib,det);v.connect(vd);srcs.push(v)}
  srcs.forEach(s=>s.start(t));let last=0;
  const V={out,lo,hi,det,cs,sp,srcs,fref,tp,set,
    setAt(f,t1){if(tp||!(f>0))return;const c=1200*Math.log2(f/fref);cs.offset.cancelScheduledValues(t1);cs.offset.setValueAtTime(c,t1);last=c},
    setF(f,tc){if(tp||!(f>0))return;const c=1200*Math.log2(f/fref);if(Math.abs(c-last)<.5)return;last=c;cs.offset.setTargetAtTime(c,ac.currentTime,tc==null?.07:tc)},
    // a sung attack in pitch: a grace from a tone above or below, or the thinker's flourish (up a third and back)
    accent(f,kind,t1){if(tp||!(f>0))return;const p=cs.offset,c=1200*Math.log2(f/fref),now=t1||ac.currentTime;p.cancelScheduledValues(now);
      if(kind==='flourish')[0,204,408,204,0].forEach((d,k)=>p.setTargetAtTime(c+d,now+k*.13,.025));else{p.setTargetAtTime(c+(kind==='retro'?204:-204),now,.008);p.setTargetAtTime(c,now+.03,.04)}last=c}};
  return V}
/** a struck chord (the thinkers' lyre and monochord): every line at once, a soft attack and a decay of dec seconds; returns its end time */
function linePluck(ac,set,f,dest,lvl,dec,o){o=o||{};const t=o.t!=null?o.t:ac.currentTime+.02,tp=!!o.truePitch,env=ac.createGain();env.gain.value=0;env.connect(dest);
  env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(lvl,t+.008);env.gain.setTargetAtTime(0,t+.008,dec);const end=t+dec*6;
  set.lines.forEach((L,i)=>{const x=ac.createOscillator();x.type='sine';x.frequency.value=tp?L.f:fold(f*L.r);const g=ac.createGain();g.gain.value=L.a*(1-.06*i);x.connect(g);g.connect(env);x.start(t);x.stop(end)});
  setTimeout(()=>{try{env.disconnect()}catch(e){}},(end-ac.currentTime+.3)*1000);return end}
// the setting (the dial only: enable() is called by the dial's own code, so the flight, which shares the dial's engine, keeps its gods)
const LNS={on:false,mode:['gods','lines','both'].includes(LS.get('mots.lines'))?LS.get('mots.lines'):'gods',tp:LS.get('mots.lines.true')==='1',fns:[]};
const linesMode=()=>LNS.on&&BSD?LNS.mode:'gods';
function linesFire(){setColour(colourOn());LNS.fns.forEach(f=>{try{f()}catch(e){}})}
function linesSet(mode,tp){if(mode&&['gods','lines','both'].includes(mode)){LNS.mode=mode;LS.set('mots.lines',mode)}if(tp!=null){LNS.tp=!!tp;LS.set('mots.lines.true',tp?'1':'0')}
  linesUI();if(LNS.mode!=='gods'&&!BSD)bsData().then(linesFire).catch(()=>{});else linesFire()}
function linesUI(){const box=document.getElementById('linesCtl');if(!box)return;box.querySelectorAll('#linesSeg button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===LNS.mode)));
  const c=box.querySelector('#linesTrue');if(c){c.checked=LNS.tp;c.closest('label').hidden=LNS.mode==='gods'}
  const n=box.querySelector('#linesNote');if(n)n.textContent=LNS.mode==='gods'?LW.nG:LNS.mode==='both'?LW.nB+(LNS.tp?' '+LW.nT:''):(LNS.tp?LW.nT:LW.nL)}
function linesEnable(){if(LNS.on)return;LNS.on=true;if(LNS.mode!=='gods')bsData().then(linesFire).catch(()=>{});
  const vn=document.getElementById('voicesNote');if(!vn||document.getElementById('linesCtl'))return;
  // (the dial's .field styles its labels as small capitals, so the checkbox sits beside the field, as the page's other checkboxes do)
  const f=document.createElement('div');f.id='linesCtl';
  f.innerHTML=`<div class="field"><span class="lab">${ESCH(LW.lab)}</span><div class="seg" id="linesSeg" role="group" aria-label="${ESCH(LW.lab)}">${['gods','lines','both'].map(v=>`<button type="button" data-v="${v}" aria-pressed="${v===LNS.mode}">${ESCH(LW[v])}</button>`).join('')}</div></div>`+
    `<label class="check"><input type="checkbox" id="linesTrue"> ${ESCH(LW.tp)}</label><p class="note" id="linesNote"></p>`;
  const st=document.createElement('style');st.textContent='#linesCtl [hidden]{display:none!important}#linesCtl .field{margin-top:.6rem}';document.head.appendChild(st);
  vn.insertAdjacentElement('afterend',f);
  f.querySelectorAll('#linesSeg button').forEach(b=>b.onclick=()=>linesSet(b.dataset.v));f.querySelector('#linesTrue').onchange=e=>linesSet(null,e.target.checked);linesUI()}
if(MOTS.onQuality)MOTS.onQuality(()=>linesFire());
const LINES={enable:linesEnable,mode:linesMode,set:linesSet,truePitch:()=>LNS.tp,ready:()=>!!BSD,load:()=>bsData(),on:f=>LNS.fns.push(f),n:nLines,
  lineSet,starSet,voice:lineVoice,pluck:linePluck,words:LW,fold};

/* --- the sheet --- */
const bcss=document.createElement('style');bcss.textContent=`
.bsheet{position:fixed;z-index:70;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + .6rem);width:min(42rem,calc(100vw - 1.2rem));box-sizing:border-box;background:var(--glass,rgba(10,12,24,.94));border:1px solid var(--line,rgba(201,152,79,.4));border-radius:14px;padding:.6rem .9rem .7rem;color:var(--vellum,#e9e1cc);font-family:var(--f-body,system-ui,sans-serif);font-size:.84rem;line-height:1.4;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:0 10px 40px rgba(0,0,0,.6);max-height:calc(100vh - 1.5rem);max-height:calc(100dvh - 1.5rem);overflow:auto;overscroll-behavior:contain;text-align:left}
.bsheet .bsh{display:flex;flex-wrap:wrap;align-items:baseline;gap:.2rem .6rem;margin-bottom:.4rem;position:relative;padding-right:2.2rem}
.bsheet .bsh b{font-family:var(--f-display,Georgia,serif);font-weight:400;color:var(--bronze,#c9984f);font-size:1.25em}
.bsheet .bsh small{color:var(--vellum-dim,#aea791);font-family:var(--f-mono,ui-monospace,monospace);font-size:.72rem}
.bsheet .bsq{flex:1 1 100%;font-size:.74rem;line-height:1.3;color:var(--vellum-dim,#aea791);overflow-wrap:anywhere}
.bsheet .bsq::before{content:"";display:inline-block;width:.55em;height:.55em;border-radius:50%;margin-right:.4em;vertical-align:.05em;border:1px solid var(--bronze,#c9984f)}
.bsheet .bsq-m{color:#f3d9a4}.bsheet .bsq-m::before{background:var(--bronze,#c9984f)}
.bsheet .bsq-c::before{background:linear-gradient(90deg,var(--bronze,#c9984f) 50%,transparent 50%)}
.bsheet .bsq-t{font-style:italic}
.bsheet .bsx{appearance:none;background:transparent;border:0;color:var(--vellum-dim,#aea791);font-size:1.3rem;line-height:1;cursor:pointer;min-width:var(--tap,2.75rem);min-height:var(--tap,2.75rem);position:absolute;right:-.7rem;top:-.55rem;display:inline-flex;align-items:center;justify-content:center}
.bsheet .bsx:hover{color:var(--bronze,#c9984f)}
.bsheet canvas{display:block;width:100%;height:12rem;border-radius:8px;background:#030409;border:1px solid rgba(201,152,79,.18)}
.bsheet .bst{margin:.45rem 0 .2rem;overflow-wrap:anywhere}.bsheet .bst b{font-weight:600;color:#f3d9a4}
.bsheet .bsr{margin:0 0 .3rem;color:var(--vellum-dim,#aea791);font-size:.72rem;font-family:var(--f-mono,ui-monospace,monospace);line-height:1.35;overflow-wrap:anywhere}
.bsheet .bsb{display:flex;flex-wrap:wrap;gap:.4rem;margin-top:.35rem}
.bsheet .bsb button,.bspop button{appearance:none;font:inherit;font-size:.85rem;color:var(--vellum,#e9e1cc);background:rgba(255,255,255,.04);border:1px solid var(--line,rgba(201,152,79,.4));border-radius:999px;padding:.35rem .9rem;min-height:var(--tap,2.75rem);cursor:pointer}
.bsheet .bsb button:hover,.bspop button:hover{border-color:var(--bronze,#c9984f)}
.bsheet .bsb button[data-a="chord"]{border-color:rgba(201,152,79,.65);color:#f3d9a4}
.bsheet .bsb button.on{color:#f3d9a4;border-color:var(--bronze,#c9984f);background:rgba(201,152,79,.2)}
.bslink{appearance:none;font:inherit;font-size:.92em;background:transparent;border:1px solid rgba(201,152,79,.45);border-radius:999px;color:var(--bronze,#c9984f);padding:0 .55em;margin-left:.45em;cursor:pointer;line-height:1.5;vertical-align:baseline;pointer-events:auto}
.bslink:hover{border-color:var(--bronze,#c9984f);color:#f3d9a4}
.bslam{appearance:none;background:transparent;border:1px solid rgba(201,152,79,.35);border-radius:6px;color:var(--bronze,#c9984f);font-family:var(--f-display,Georgia,serif);font-size:1rem;min-width:2.2rem;min-height:2.2rem;cursor:pointer;padding:0}
.bslam:hover{border-color:var(--bronze,#c9984f)}
.bsacts{white-space:nowrap}
@media (pointer:coarse){.bslink{display:inline-flex;align-items:center;justify-content:center;min-height:var(--tap,44px);min-width:var(--tap,44px);padding:0 .7em;margin:.1rem 0 .1rem .4em;vertical-align:middle;line-height:1.2}.bslam{min-width:var(--tap,44px);min-height:var(--tap,44px)}}
@media (max-width:620px){.bsheet{font-size:.78rem;padding:.5rem .7rem .6rem}.bsheet canvas{height:10rem}.bsheet .bsr{display:none}.bsheet .bsb button{padding:.3rem .7rem}}
@media (max-height:520px){.bsheet{bottom:.4rem;max-height:calc(100vh - .8rem);width:min(46rem,calc(100vw - 7rem))}.bsheet canvas{height:7.5rem}.bsheet .bsr{display:none}}
@media (prefers-reduced-motion:reduce){.bsheet{transition:none}}`;document.head.appendChild(bcss);
let BSH=null,BCV=null,BS=null,BH=null,SAC=null;   // the sheet element, its canvas, {ref, C, sp}, what is sounding, an own audio context
const NB=new WeakMap();
function sctx(){if(H&&H.ctx&&H.ctx.state==='running')return H.ctx;if(!SAC){const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;SAC=new A()}if(SAC.state!=='running')SAC.resume().catch(()=>{});return SAC}
function noiseOf(ac){let n=NB.get(ac);if(n)return n;const b=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=b.getChannelData(0);let s=7;for(let i=0;i<d.length;i++){s=(s*16807)%2147483647;d[i]=s/1073741823.5-1}const src=ac.createBufferSource();src.buffer=b;src.loop=true;n=ac.createGain();src.connect(n);src.start();NB.set(ac,n);return n}
function ensureSheet(){if(BSH)return;BSH=document.createElement('div');BSH.className='bsheet';BSH.id='bodySheet';BSH.hidden=true;BSH.setAttribute('role','dialog');document.body.appendChild(BSH);
  BSH.onclick=e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a;if(a==='x')close();else if(a==='chord'){if(BH&&BH.kind==='chord'){if(BS)BS.want=false;stopHear()}else hearChord()}else if(a==='sweep'){if(BH&&BH.kind==='sweep'){if(BS)BS.want=false;stopHear()}else hearSweep()}};
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&BSH&&!BSH.hidden){e.stopPropagation();close()}},true);
  addEventListener('resize',()=>{if(BSH&&!BSH.hidden)draw()})}
/** open the sheet for a body: ref = {id (bodyspectra key: 'jupiter', 'io', 'selene' …), name (as the page writes it), sub (optional)} */
function open(ref){if(!ref||!ref.id)return;ensureSheet();stopHear();BS={ref,C:null,sp:null};
  BSH.innerHTML=`<div class="bsh"><b>${ESCH(ref.name||ref.id)}</b><small>${ESCH(SP.title)}</small><button class="bsx" data-a="x" aria-label="${ESCH(SP.close)}">×</button></div><canvas aria-label="${ESCH(SP.title)}"></canvas><p class="bst">${ESCH(SP.load)}</p>`;
  BSH.setAttribute('aria-label',SP.spec+': '+(ref.name||ref.id));BCV=BSH.querySelector('canvas');BSH.hidden=false;draw();
  bsData().then(D=>{if(!BS||BS.ref!==ref)return;const C=BODYSPEC.chord(D,ref.id,{gamma:1.25,level:BS_LEVEL}),sp=BODYSPEC.spectrum(D,ref.id,{n:Math.max(240,Math.min(900,Math.round((BCV&&BCV.clientWidth)||600)))});
    if(!C){BSH.querySelector('.bst').textContent=SP.fail;return}BS.C=C;BS.sp=sp;BS.D=D;render()}).catch(()=>{if(BSH)BSH.querySelector('.bst').textContent=SP.fail})}
function render(){const {ref,C}=BS,nm=ESCH(ref.name||ref.id),comet=C.lines.some(L=>L.em),list=ESCH(bandList(C));
  const t1=C.lines.length?uf(comet?SP.t1c:SP.t1,{n:'<b>'+nm+'</b>',list}):uf(SP.t1n,{n:'<b>'+nm+'</b>'});
  const qs=C.q==='c'?' '+ESCH(uf(SP.tq,{n:C.nf})):C.q==='m'&&C.w?' '+ESCH(uf(SP.tw,{lo:wl(C.w[0]),hi:wl(C.w[1])})):'';
  const txt=(t1+qs+' '+ESCH(uf(SP.rule,{hi:fmt(C.hiHz,0),lo:fmt(C.loHz,0)}))+' '+ESCH(SP.dop)+(C.typical?' '+ESCH(uf(SP.typ,{c:SP.cls[C.cls]||C.cls})):'')).replace(/(\d) (µm|nm|Hz)/g,'$1\u00a0$2');
  // the label: measured spectrum (and its source), measured colours (n filters), or typical of its class
  const lab=C.q==='t'?SP.est.trim().replace(/^[（(]|[)）]$/g,''):qLabel(C.q,C.nf),badge=`<span class="bsq bsq-${C.q}">${ESCH(lab)}${C.src?' · '+ESCH(C.src):''}</span>`;
  BSH.innerHTML=`<div class="bsh"><b>${nm}</b><small>${ESCH(SP.title+(C.typical?SP.est:''))}</small>${badge}<button class="bsx" data-a="x" aria-label="${ESCH(SP.close)}">×</button></div><canvas aria-label="${ESCH(SP.title+' · '+lab)}"></canvas><p class="bst">${txt}</p><p class="bsr">${ESCH(C.refs.join(' · '))}</p>`+
    `<div class="bsb"><button data-a="chord">${ESCH(SP.hearChord)}</button><button data-a="sweep">${ESCH(SP.hearSweep)}</button><button data-a="x">${ESCH(SP.close)}</button></div>`;
  BCV=BSH.querySelector('canvas');draw();
  // the sheet sings as it opens: its lines held and looping until Stop or close (not when the page's volume is at nothing)
  if(!BS.started){BS.started=true;BS.want=true;if(pageVol()>0)hearChord()}}
function close(){stopHear();if(BSH)BSH.hidden=true;BS=null}
const MONO='500 10px "IBM Plex Mono",ui-monospace,monospace',BOLD='600 10.5px "IBM Plex Mono",ui-monospace,monospace';
// the colour of a wavelength (an approximation of the CIE hue, after D. Bruton), dimmed toward the ends of sight; beyond it a muted false colour
function wlRGB(nm){let r=0,g=0,b=0;if(nm<440){r=-(nm-440)/60;b=1}else if(nm<490){g=(nm-440)/50;b=1}else if(nm<510){g=1;b=-(nm-510)/20}else if(nm<580){r=(nm-510)/70;g=1}else if(nm<645){r=1;g=-(nm-645)/65}else r=1;
  const k=nm<420?.3+.7*(nm-380)/40:nm>700?.3+.7*(750-nm)/50:1;return [r*k,g*k,b*k]}
function draw(){if(!BSH||BSH.hidden||!BCV)return;const dpr=Math.min(2,devicePixelRatio||1),W=BCV.clientWidth||320,Hh=BCV.clientHeight||176;if(BCV.width!==Math.round(W*dpr)||BCV.height!==Math.round(Hh*dpr)){BCV.width=Math.round(W*dpr);BCV.height=Math.round(Hh*dpr)}
  const c=BCV.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,Hh);c.fillStyle='#030409';c.fillRect(0,0,W,Hh);if(!BS||!BS.sp)return;
  const {sp,C,D}=BS,lo=sp.lo,hi=sp.hi,L2=Math.log(hi/lo),xOf=nm=>Math.log(nm/lo)/L2*W,nmOf=x=>lo*Math.exp(x/W*L2),n=sp.n,stripY=Math.round(Hh*.6),stripH=Math.round(Hh*.16),top=30,curveH=stripY-top-8;
  const iOf=nm=>Math.max(0,Math.min(n-1,Math.round(Math.log(nm/lo)/L2*(n-1))));
  // the edges and slopes: shaded across their width over the curve
  C.lines.forEach(L=>{if(!L.edge)return;const x0=xOf(L.nm-L.wn/2),x1=xOf(L.nm+L.wn/2);c.fillStyle='rgba(201,152,79,.08)';c.fillRect(x0,top-6,x1-x0,stripY-top+6)});
  // the strip: each wavelength's colour (visible), a muted violet below it and a dull ember beyond it, brightness by reflectance and the Sun's lines
  for(let x=0;x<W;x++){const nm=nmOf(x+.5),i=iOf(nm),v=Math.pow(Math.min(1,sp.R[i]/sp.Rmax),.55)*sp.T[i];let rgb;if(nm<380)rgb=[.38,.2,.55];else if(nm>750){const u=Math.min(1,(nm-750)/1750);rgb=[.42-.12*u,.16+.04*u,.14+.12*u]}else rgb=wlRGB(nm);
    c.fillStyle=`rgb(${Math.round(rgb[0]*255*v)},${Math.round(rgb[1]*255*v)},${Math.round(rgb[2]*255*v)})`;c.fillRect(x,stripY,1.5,stripH)}
  // the Sun's lines: faint, thin, unlabelled
  D.sun.forEach(L=>{const x=xOf(L[1]);c.fillStyle=`rgba(0,0,0,${(.45*L[2]).toFixed(2)})`;c.fillRect(x-.6,stripY,1.2,stripH);c.fillStyle='rgba(233,225,204,.22)';c.fillRect(x-.5,stripY-4,1,3)});
  // its own bands: dark (absorption) or bright (emission) across their real width
  C.lines.forEach(L=>{if(L.edge)return;const x0=xOf(L.nm-L.wn/2),x1=xOf(L.nm+L.wn/2),w=Math.max(1.6,x1-x0),xm=(x0+x1)/2;c.fillStyle=L.em?`rgba(255,248,225,${(.25+.6*L.w).toFixed(2)})`:`rgba(0,0,0,${(.25+.65*L.w).toFixed(2)})`;c.fillRect(xm-w/2,stripY,w,stripH)});
  // the reflectance curve (relative), its fill, the Sun's lines dimming it a little
  const yOf=r=>top+curveH*(1-Math.min(1.05,r/sp.Rmax));c.beginPath();c.moveTo(0,top+curveH);for(let i=0;i<n;i++)c.lineTo(xOf(sp.nm[i]),yOf(sp.R[i]));c.lineTo(W,top+curveH);c.closePath();
  const grd=c.createLinearGradient(0,top,0,top+curveH);grd.addColorStop(0,'rgba(201,152,79,.38)');grd.addColorStop(1,'rgba(201,152,79,.04)');c.fillStyle=grd;c.fill();
  // solid where it was measured, dashed where the curve is only held flat beyond the measured range (C.w); colours: the filters as dots
  const inW=nm=>!C.w||(nm>=C.w[0]-.5&&nm<=C.w[1]+.5),pass=inside=>{c.beginPath();let on=false;for(let i=0;i<n;i++){const ok=inW(sp.nm[i])===inside||(i&&inW(sp.nm[i-1])===inside);if(!ok){on=false;continue}const x=xOf(sp.nm[i]),y=yOf(sp.R[i]*(.85+.15*sp.T[i]));on?c.lineTo(x,y):c.moveTo(x,y);on=true}c.stroke()};
  c.lineWidth=1.2;c.strokeStyle='rgba(233,225,204,.85)';pass(true);if(C.w){c.save();c.setLineDash([4,4]);c.strokeStyle='rgba(233,225,204,.45)';pass(false);c.restore()}
  if(C.pts)C.pts.forEach(p=>{const x=xOf(p[0]),y=yOf(p[1]);c.beginPath();c.arc(x,y,3.4,0,Math.PI*2);c.fillStyle='#f3d9a4';c.fill();c.lineWidth=1;c.strokeStyle='#030409';c.stroke()});
  // the visible / infrared boundary and the region names
  c.font=MONO;c.fillStyle='rgba(174,167,145,.75)';const xv0=xOf(380),xv1=xOf(750);c.fillRect(xv0,stripY-2,1,stripH+4);c.fillRect(xv1,stripY-2,1,stripH+4);
  c.textAlign='left';c.fillText(SP.ir,Math.min(W-c.measureText(SP.ir).width-3,xv1+4),stripY+stripH-4);c.textAlign='center';if(xv1-xv0>60)c.fillText(SP.vis,(xv0+xv1)/2,stripY+stripH-4);c.textAlign='left';c.fillText(SP.uv,2,stripY+stripH-4);
  // labels for its strongest bands (bold), in three rows above the strip, clear of each other
  c.font=BOLD;const lab=[];const playing=BH&&BH.kind==='chord';
  // (a narrow sheet drops the µm after the infrared ones: a three-digit label is nm, a decimal one µm)
  const narrow=W<520,short=nm=>narrow&&nm>=1000?fmt(nm/1000,2):wlShort(nm),free=(x,tw,row)=>!lab.some(p=>p.r===row&&Math.abs(p.x-x)<(p.w+tw)/2+2);
  if(!playing)C.lines.slice(0,narrow?8:12).forEach(L=>{const x=xOf(L.nm),t=bandName(L.n)+' '+short(L.nm),tw=c.measureText(t).width,tx=Math.max(tw/2+1,Math.min(W-tw/2-1,x));let row=-1;for(let r=0;r<3&&row<0;r++)if(free(tx,tw,r))row=r;if(row<0)return;lab.push({x:tx,r:row,w:tw});
    const ty=stripY-6-row*12;c.fillStyle='rgba(233,225,204,.4)';c.fillRect(x-.5,ty+2,1,stripY-ty-2);c.fillStyle=L.em?'#fff3d6':'#f3d9a4';c.textAlign='center';c.fillText(t,tx,ty)});
  // the axis: wavelengths (a log scale: equal widths are equal intervals)
  c.font=MONO;c.fillStyle='rgba(174,167,145,.9)';c.textAlign='center';let axR=-1e9;[[400,'400'],[500,'500'],[700,'700 nm'],[1000,'1 µm'],[1500,fmt(1.5,1)],[2000,'2'],[2500,fmt(2.5,1)+' µm']].forEach(([nm,t])=>{const x=xOf(nm),tw=c.measureText(t).width,cx=Math.max(tw/2+1,Math.min(W-tw/2-1,x));c.fillRect(x-.5,stripY+stripH,1,4);if(cx-tw/2<axR+6)return;axR=cx+tw/2;c.fillText(t,cx,stripY+stripH+15)});
  // the legend (top): reflectance on the left, the Sun's lines and its own bands on the right, as many as fit
  c.font=BOLD;const wOwn=c.measureText('▮ '+SP.own).width;c.font=MONO;const wSun=c.measureText('— '+SP.sunL).width,wRef=c.measureText(SP.refl).width;
  c.textAlign='right';c.fillStyle='#f3d9a4';c.font=BOLD;c.fillText('▮ '+SP.own,W-3,12);c.font=MONO;
  if(wOwn+wSun+16<W-6){c.fillStyle='rgba(233,225,204,.5)';c.fillText('— '+SP.sunL,W-wOwn-14,12)}
  if(wOwn+wSun+wRef+28<W-6){c.textAlign='left';c.fillStyle='rgba(174,167,145,.75)';c.fillText(SP.refl,3,12)}
  // the chord: each band lights as it sounds, the strongest labelled with their pitch
  if(playing&&BH.gr){const now=BH.ac.currentTime;c.font=BOLD;BH.gr.parts.forEach(p=>{const L=p.L,lv=Math.max(0,Math.min(1,(now-p.t)/CHORD_ATT))*Math.max(0,Math.min(1,(BH.t0+BH.dur-.4-now)/.9));if(lv<=0)return;
      const x0=xOf(L.edge?L.nm-L.wn/2:L.nm-L.wn/2),x1=xOf(L.nm+L.wn/2),w=Math.max(2,x1-x0),xm=(x0+x1)/2,a=lv*(.3+.7*L.w);c.fillStyle=`rgba(255,250,235,${(a*.6).toFixed(2)})`;c.fillRect(xm-w/2,stripY-2,w,stripH+4);
      const t=bandName(L.n)+' '+fmt(L.f,0)+' Hz',tw=c.measureText(t).width,tx=Math.max(tw/2+1,Math.min(W-tw/2-1,xm));let row=-1;for(let r=0;r<3&&row<0;r++)if(free(tx,tw,r))row=r;
      if(row>=0&&L.w>=.05){lab.push({x:tx,r:row,w:tw});c.fillStyle=`rgba(243,217,164,${(.35+.65*lv).toFixed(2)})`;c.textAlign='center';c.fillText(t,tx,stripY-6-row*12)}});
    c.font=MONO;c.fillStyle='#e9e1cc';c.textAlign='left';c.fillText(`${C.lines.length} + ${C.sun.length} (${SP.sunL})`,3,Hh-3)}
  // the sweep cursor
  if(BH&&BH.kind==='sweep'){const u=Math.max(0,Math.min(1,(BH.ac.currentTime-BH.t0)/BH.dur)),x=u*W,nm=nmOf(x);c.fillStyle='rgba(255,255,255,.9)';c.fillRect(x-1,top-6,2,stripY+stripH-top+6);c.font=MONO;c.textAlign=x>W*.6?'right':'left';c.fillStyle='#e9e1cc';c.fillText(`${wl(nm)} · ${fmt(BODYSPEC.fOf(nm),0)} Hz`,x+(x>W*.6?-5:5),Hh-3)}}
function setBtn(a,on){if(!BSH)return;const b=BSH.querySelector(`[data-a="${a}"]`);if(b){b.textContent=on?SP.stop:(a==='chord'?SP.hearChord:SP.hearSweep);b.classList.toggle('on',on)}}
// the page's volume (its own Volume slider, where it has one), and a little ducking of the page's music while the sheet sounds
const pageVol=()=>{const v=document.getElementById('vol');return v?Math.max(0,Math.min(1,(+v.value||0)/100)):1};
let duckT=null;
function duck(on){clearTimeout(duckT);const f=()=>{try{if(MOTS.sheetDuck)MOTS.sheetDuck(on)}catch(e){}};if(on)f();else duckT=setTimeout(f,350)}
function outChain(ac){const vol=ac.createGain();vol.gain.value=pageVol();vol.connect(ac.destination);const out=ac.createGain();out.gain.value=1;out.connect(vol);return {out,vol}}
function volTick(){if(!BH||!BH.vol)return;const v=pageVol();if(Math.abs(v-(BH.lv==null?-1:BH.lv))>.004){BH.lv=v;BH.vol.gain.setTargetAtTime(v,BH.ac.currentTime,.05)}}
// the drawing follows the chord as it enters (about three seconds), then a few times a second: the held chord costs a phone almost nothing to watch
function hearTick(kind){let lastD=0;const tick=()=>{if(!BH||BH.kind!==kind)return;volTick();const now=performance.now();if(kind!=='chord'||BH.ac.currentTime-BH.t0<3.5||now-lastD>250){lastD=now;draw()}BH.raf=requestAnimationFrame(tick)};tick()}
/* "Hear its lines": the chord held and looping until Stop or the sheet closes, breathing gently (±1 dB over nine seconds) */
function hearChord(){if(!BS||!BS.C)return;const ac=sctx();if(!ac)return;stopHear();const t=ac.currentTime,{out,vol}=outChain(ac);
  const gr=chordGraph(ac,noiseOf(ac),BS.C,t+.02);gr.master.connect(out);gr.master.gain.setValueAtTime(0,t);gr.master.gain.linearRampToValueAtTime(1,t+.5);
  const lfo=ac.createOscillator();lfo.frequency.value=.11;const ld=ac.createGain();ld.gain.value=.11;out.gain.value=.89;lfo.connect(ld);ld.connect(out.gain);lfo.start(t);
  BH={kind:'chord',ac,t0:t,dur:1e9,gr,out,vol,lv:pageVol(),srcs:[lfo]};BS.want=true;setBtn('chord',true);duck(true);hearTick('chord')}
function sweepCurves(D,id,n){const b=BODYSPEC.rec(D,id),sp=BODYSPEC.spectrum(D,id,{n}),F=new Float32Array(n),A=new Float32Array(n);let ref=0;b.c.forEach(p=>{if(p[1]>ref)ref=p[1]});
  for(let i=0;i<n;i++){F[i]=BODYSPEC.fOf(sp.nm[i]);A[i]=.15*Math.min(1.35,Math.pow(sp.R[i]/ref,.7))*Math.pow(sp.T[i],1.6)}return {F,A}}
/* "Hear the sweep": its light from ultraviolet to infrared, then back to the looping chord (unless the chord was stopped) */
function hearSweep(){if(!BS||!BS.C)return;const ac=sctx();if(!ac)return;stopHear();const t=ac.currentTime,dur=9,n=512,{F,A}=sweepCurves(BS.D,BS.ref.id,n),{out,vol}=outChain(ac);
  const o=ac.createOscillator();o.type='sine';const o2=ac.createOscillator();o2.type='triangle';const g=ac.createGain(),g2=ac.createGain();g.gain.value=0;g2.gain.value=.08;o.connect(g);o2.connect(g2);g2.connect(g);g.connect(out);
  o.frequency.setValueAtTime(F[0],t);o.frequency.setValueCurveAtTime(F,t+.02,dur-.04);o2.frequency.setValueAtTime(F[0]*2,t);o2.frequency.setValueCurveAtTime(F.map(x=>x*2),t+.02,dur-.04);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(A[0],t+.02);g.gain.setValueCurveAtTime(A,t+.02,dur-.04);g.gain.setTargetAtTime(0,t+dur,.05);o.start(t);o2.start(t);o.stop(t+dur+.4);o2.stop(t+dur+.4);
  BH={kind:'sweep',ac,t0:t,dur,srcs:[o,o2],out,vol,lv:pageVol(),end:setTimeout(()=>{const back=!!(BS&&BS.want);stopHear();if(back&&BS&&BSH&&!BSH.hidden)hearChord()},(dur+.5)*1000)};setBtn('sweep',true);duck(true);hearTick('sweep')}
function stopHear(){if(!BH)return;const h=BH;BH=null;clearTimeout(h.end);cancelAnimationFrame(h.raf);const t=h.ac.currentTime,g=h.vol||h.out;try{g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(0,t,.04)}catch(e){}
  setTimeout(()=>{if(h.gr)chordKill(h.gr,h.ac,.02);if(h.srcs)h.srcs.forEach(s=>{try{s.stop()}catch(e){}});try{h.out.disconnect()}catch(e){}try{if(h.vol)h.vol.disconnect()}catch(e){}
    // the sheet's own context (made when a sheet played before the page's sound started) is put to sleep once silent: left running
    // without a sound, compat.js's watchdog took it for a broken output and reloaded the page
    if(h.ac===SAC&&!(BH&&BH.ac===SAC))try{SAC.suspend()}catch(e){}},300);setBtn('chord',false);setBtn('sweep',false);duck(false);draw()}
/* the measurement window: a body's chord rendered offline as the sheet plays it (8 s, fade in 0.5 s, held, fade out), with its RMS (all and held),
   peak, the largest sample-to-sample step (a click would be > 0.1), its spectral peaks (Hz) and a 1/6-octave profile 100–1000 Hz */
function renderBody(id,secs){return bsData().then(D=>{const C=BODYSPEC.chord(D,id,{gamma:1.25,level:BS_LEVEL}),sr=44100,dur=secs||8,ac=new OfflineAudioContext(1,Math.round(sr*(dur+.5)),sr);
  const gr=chordGraph(ac,noiseOf(ac),C,.02);gr.master.connect(ac.destination);gr.master.gain.setValueAtTime(0,0);gr.master.gain.linearRampToValueAtTime(1,.5);gr.master.gain.setTargetAtTime(0,dur-.9,.3);
  return ac.startRendering().then(buf=>{const x=buf.getChannelData(0),N=x.length;let q=0,pk=0,step=0;for(let j=0;j<N;j++){const v=x[j],a=v<0?-v:v;q+=v*v;if(a>pk)pk=a;if(j){const dd=Math.abs(v-x[j-1]);if(dd>step)step=dd}}
    const h0=Math.round(sr*1.5),h1=Math.round(sr*(dur-1.5));let qh=0;for(let j=h0;j<h1;j++)qh+=x[j]*x[j];
    const M=32768,re=new Float64Array(M),im=new Float64Array(M);for(let j=0;j<M;j++)re[j]=x[h0+j]*(.5-.5*Math.cos(2*Math.PI*j/M));fft(re,im,false);const mag=new Float64Array(M/2);let mx=0;for(let j=0;j<M/2;j++){mag[j]=Math.hypot(re[j],im[j]);if(mag[j]>mx)mx=mag[j]}
    const peaks=[];for(let j=2;j<M/2-2;j++){const f=j*sr/M;if(f<80||f>1800)continue;if(mag[j]>mag[j-1]&&mag[j]>=mag[j+1]&&mag[j]>mx*.05)peaks.push({f:+f.toFixed(1),db:+(20*Math.log10(mag[j]/mx)).toFixed(1)})}peaks.sort((a,b)=>b.db-a.db);
    const prof=[];for(let k=0;k<20;k++){const fa=100*Math.pow(2,k/6),fb=100*Math.pow(2,(k+1)/6);let e=0;for(let j=Math.floor(fa*M/sr);j<fb*M/sr;j++)e+=mag[j]*mag[j];prof.push(e)}const pe=Math.sqrt(prof.reduce((a,b)=>a+b,0))||1;
    return {id,n:C.lines.length,nSun:C.sun.length,rms:Math.sqrt(q/N),rmsHeld:Math.sqrt(qh/(h1-h0)),peak:pk,peakDb:20*Math.log10(pk),step,peaks:peaks.slice(0,30),prof:prof.map(v=>Math.sqrt(v)/pe),lines:C.lines.map(L=>({n:L.n,nm:L.nm,f:+L.f.toFixed(1),w:+L.w.toFixed(2),broad:L.broad,em:L.em}))}})})}
// the hosts' hooks: a Spectrum button on the dial's info card, λ buttons on the moons of the dial's system view, a link on the flight's readout line
function cardButton(b){const acts=document.querySelector('#info .acts');if(!acts||acts.querySelector('[data-bs]'))return;const bt=document.createElement('button');bt.className='btn';bt.dataset.bs=b.id;bt.textContent=SP.spec;
  bt.onclick=()=>open({id:b.id,name:b.kind==='comet'?b.name:(b.god&&b.god!==b.name?b.god+' · '+b.name:b.name)});acts.appendChild(bt)}
// (the small moons, m.add, have their class's spectrum: bodyspectra.json x_… templates, marked class-typical)
function sysRows(roster,planet){if(!roster||!planet)return;if(window.MOTS_FAM&&MOTS_FAM.sysFacts)try{MOTS_FAM.sysFacts(roster,planet)}catch(e){}roster.querySelectorAll('.vrow[data-moon]').forEach(row=>{const m=planet.moons[+row.dataset.moon];if(!m||row.querySelector('.bslam'))return;const slot=row.lastElementChild&&row.lastElementChild.tagName==='SPAN'&&!row.lastElementChild.textContent?row.lastElementChild:row;
  const bt=document.createElement('button');bt.className='bslam';bt.type='button';bt.textContent='λ';const nm=m.name.split(' ')[0];bt.title=bt.ariaLabel=SP.spec+': '+nm;bt.setAttribute('aria-label',SP.spec+': '+nm);bt.onclick=e=>{e.stopPropagation();open({id:m.k,name:nm})};slot.appendChild(bt)})}
document.addEventListener('click',e=>{const b=e.target.closest('.bslink');if(!b)return;e.preventDefault();e.stopPropagation();open({id:b.dataset.bs,name:b.dataset.nm})});

MOTS.light={attach,voice,tick,info,near,readout,on:k=>ON[k],set:setOn,T,
  // the bodies' spectra (step 4e) and the chord graph shared with the stars' sheet
  lines:LINES,
  spectrum:{open,close,render:renderBody,data:bsData,engine:BODYSPEC,isOpen:()=>!!(BSH&&!BSH.hidden),hearing:()=>BH?BH.kind:null,words:SP},chordGraph,chordKill,sysRows,
  // a window for tests
  _probe:{nmToHz,hzToNm,umToHz,heatOf,colourCurve,gainAt,albedoOf,jupiterRadio:()=>H?jupiterRadio(H):null,earthRadio:()=>H?earthRadio(H):null,entries:()=>E,colourIR:b=>H?colourIR(H.ctx,b):null,win,ALB,HEAT,BODYSPEC}};
})();
/*LIGHT-END*/
