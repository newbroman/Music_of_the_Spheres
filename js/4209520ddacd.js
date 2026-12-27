
/*LANG-START*/window.MOTS_LEVELS={"beginner":{"today":false,"thinkers":true,"world":true,"flight":false,"galaxy":false,"localgroup":false,"dance":true,"stage":false,"meditate":false,"weather":false,"synth":false,"talk":true,"expert":false,"blackholes":false,"cmb":false,"_worlds":["babylon","egypt","lu","bharata","ikhwan","slavic","welsh","maya","norse","sarngadeva","nguyentrai","java","dogon"],"_level":"beginner"},"intermediate":{"today":true,"thinkers":true,"world":true,"flight":true,"galaxy":false,"localgroup":false,"dance":true,"stage":true,"meditate":true,"weather":true,"synth":false,"talk":true,"expert":false,"blackholes":false,"cmb":false,"_worlds":["babylon","egypt","lu","bharata","ikhwan","slavic","welsh","maya","norse","sarngadeva","nguyentrai","java","dogon"],"_level":"intermediate"},"advanced":{"today":true,"thinkers":true,"world":true,"flight":true,"galaxy":true,"localgroup":true,"dance":true,"stage":true,"meditate":true,"weather":true,"synth":true,"talk":true,"expert":true,"blackholes":true,"cmb":true,"_worlds":["babylon","egypt","lu","bharata","ikhwan","slavic","welsh","maya","norse","sarngadeva","nguyentrai","java","dogon"],"_level":"advanced"}};(function(){var l=null;try{l=localStorage.getItem("mots.level")}catch(e){}if(!window.MOTS_LEVELS[l])l="beginner";window.MOTS_LEVEL=l;window.MOTS_FEATURES=window.MOTS_LEVELS[l];try{document.documentElement.classList.add("lv-"+l);var st=document.createElement("style");st.textContent="html:not(.lv-advanced) .x-expert{display:none!important}";(document.head||document.documentElement).appendChild(st)}catch(e){}})();
/* ---------- ?debug: a small on-screen report for testing on a phone (browser, audio state, any errors) ---------- */
(()=>{if(!/[?&]debug\b/.test(location.search))return;const errs=[];
  addEventListener('error',e=>errs.push((e.message||'error')+' @'+(e.filename||'').split('/').pop()+':'+(e.lineno||'')));
  addEventListener('unhandledrejection',e=>errs.push('promise: '+((e.reason&&e.reason.message)||e.reason)));
  const box=document.createElement('pre');box.style.cssText='position:fixed;left:6px;right:6px;bottom:6px;z-index:99999;max-height:45vh;overflow:auto;margin:0;padding:8px;background:rgba(0,0,0,.88);color:#9f9;font:11px/1.35 monospace;white-space:pre-wrap;border:1px solid #9f9;border-radius:6px';
  const show=()=>{let a='no audio yet';try{const c=window.MOTS&&MOTS.audioCtx&&MOTS.audioCtx();if(c)a=`${c.state} · ${c.sampleRate} Hz · base ${((c.baseLatency||0)*1000).toFixed(0)} ms · out ${((c.outputLatency||0)*1000).toFixed(0)} ms · t ${c.currentTime.toFixed(1)} s`}catch(e){a='audio error: '+e.message}
    let q='';try{q=window.MOTS&&MOTS.quality?MOTS.quality():''}catch(e){}
    box.textContent=`${navigator.userAgent}\ncores ${navigator.hardwareConcurrency||'?'} · memory ${navigator.deviceMemory||'?'} GB · quality ${q} · out ${(window.MOTS&&MOTS.outMode&&MOTS.outMode())||''}\nWebAudio ${!!(window.AudioContext||window.webkitAudioContext)} · speech ${!!window.speechSynthesis}\naudio: ${a}\nerrors (${errs.length}):\n${errs.slice(-8).join('\n')||'none'}`};
  const add=()=>{document.body.appendChild(box);show();setInterval(show,1000)};if(document.body)add();else addEventListener('DOMContentLoaded',add)})();
/* ---------- the shell shared by every page: one site navigation (Dial · Flight · Dance · Synth · Meditate · Help) with the language menu at its end,
   a compact header on phones and in landscape with a "⋯" overflow menu, the Listen pill beside Begin, and the copyright line ---------- */
(()=>{
"use strict";
const B='https://newbroman.github.io/Music_of_the_Spheres/';
const ALL=[['en','English'],['pl','Polski'],['cy','Cymraeg'],['de','Deutsch'],['es','Español'],['fr','Français'],['it','Italiano'],['zh','中文'],['ja','日本語'],['vi','Tiếng Việt'],['bg','Български'],['pt','Português (Brasil)'],['nb','Norsk (bokmål)'],['nn','Norsk (nynorsk)']];
const AVAIL=/*LANGS*/["en", "pl", "cy", "de", "es", "fr", "it", "zh", "ja", "vi", "bg", "pt", "nb", "nn"]/*LANGS-END*/;
const LANGS=ALL.filter(([c])=>AVAIL.includes(c));
const LS={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const cur=(document.documentElement.lang||'en').slice(0,2);
// the page within the app, whichever language folder it is in
function page(){const m=location.pathname.match(/(?:^|\/)(?:(pl|cy|de|es|fr|it|zh|ja|vi|bg|pt|nb|nn)\/)?([a-z]+\.html)?$/);const p=(m&&m[2])||'';return p==='index.html'?'':p}
const href=c=>B+(c==='en'?'':c+'/')+page()+location.hash;
const GLOBE='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" style="vertical-align:-3px;margin-right:6px"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3 12h18M12 3c2.6 2.6 3.9 5.6 3.9 9s-1.3 6.4-3.9 9c-2.6-2.6-3.9-5.6-3.9-9S9.4 5.6 12 3z" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
const DOTS='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="5" cy="12" r="2.2" fill="currentColor"/><circle cx="12" cy="12" r="2.2" fill="currentColor"/><circle cx="19" cy="12" r="2.2" fill="currentColor"/></svg>';
// the installed app always starts on the English page: a visitor who has chosen another language goes straight to it
{const want=LS.get('mots.lang');if(!window.MOTS_LEAVING&&cur==='en'&&want&&want!=='en'&&AVAIL.includes(want)&&!/[?&]lang=en\b/.test(location.search)){try{location.replace(href(want))}catch(e){}}}
// for the tour's language picker
window.MOTS=window.MOTS||{};
MOTS.lang={list:LANGS,cur,href,choose:(c,tour)=>{LS.set('mots.lang',c);if(c!==cur)location.href=tour?B+(c==='en'?'':c+'/')+page()+'?tour':href(c)},
  suggest:()=>{if(LS.get('mots.lang'))return null;const w=(navigator.languages||[navigator.language||'']).map(x=>String(x).slice(0,2).toLowerCase()).find(c=>AVAIL.includes(c));return w&&w!==cur?LANGS.find(l=>l[0]===w):null}};
/* ---- words of the shell, in every language of the app ---- */
const W={
 en:{nav:'The app',dial:'Dial',flight:'Flight',dance:'Dance',synth:'Synth',meditate:'Meditate',weather:'Weather',help:'Help',more:'More',lang:'Language',listen:'Play it a tune',listenS:'Listen',listenTip:'Listen to a piece of music: the app finds the solar system that would play it'},
 pl:{nav:'Aplikacja',dial:'Tarcza',flight:'Lot',dance:'Taniec',synth:'Syntezator',meditate:'Medytacja',weather:'Pogoda',help:'Pomoc',more:'Więcej',lang:'Język',listen:'Zagraj mu melodię',listenS:'Słuchaj',listenTip:'Posłuchaj utworu: aplikacja znajduje układ słoneczny, który by go zagrał'},
 cy:{nav:'Yr ap',dial:'Deial',flight:'Hedfan',dance:'Dawns',synth:'Synth',meditate:'Myfyrio',weather:'Tywydd',help:'Cymorth',more:'Rhagor',lang:'Iaith',listen:'Chwaraewch gân iddo',listenS:'Gwrando',listenTip:'Gwrando ar ddarn o gerddoriaeth: mae’r ap yn dod o hyd i’r cysawd a fyddai’n ei chwarae'},
 de:{nav:'Die App',dial:'Scheibe',flight:'Flug',dance:'Tanz',synth:'Synthesizer',meditate:'Meditation',weather:'Wetter',help:'Hilfe',more:'Mehr',lang:'Sprache',listen:'Spiel ihr ein Lied vor',listenS:'Zuhören',listenTip:'Einem Musikstück zuhören: die App findet das Sonnensystem, das es spielen würde'},
 es:{nav:'La app',dial:'Dial',flight:'Vuelo',dance:'Danza',synth:'Sintetizador',meditate:'Meditar',weather:'Tiempo',help:'Ayuda',more:'Más',lang:'Idioma',listen:'Tócale una melodía',listenS:'Escuchar',listenTip:'Escucha una pieza de música: la app encuentra el sistema solar que la tocaría'},
 fr:{nav:'L’appli',dial:'Cadran',flight:'Vol',dance:'Danse',synth:'Synthé',meditate:'Méditer',weather:'Météo',help:'Aide',more:'Plus',lang:'Langue',listen:'Jouez-lui un air',listenS:'Écouter',listenTip:'Écouter un morceau de musique : l’appli trouve le système solaire qui le jouerait'},
 it:{nav:'L’app',dial:'Quadrante',flight:'Volo',dance:'Danza',synth:'Synth',meditate:'Medita',weather:'Meteo',help:'Aiuto',more:'Altro',lang:'Lingua',listen:'Suonale un brano',listenS:'Ascolta',listenTip:'Ascolta un brano musicale: l’app trova il sistema solare che lo suonerebbe'},
 zh:{nav:'应用',dial:'刻度盘',flight:'飞行',dance:'舞蹈',synth:'合成器',meditate:'冥想',weather:'天气',help:'说明',more:'更多',lang:'语言',listen:'放一段音乐给它听',listenS:'聆听',listenTip:'聆听一段音乐：应用会找出能演奏它的太阳系'},
 ja:{nav:'アプリ',dial:'ダイヤル',flight:'飛行',dance:'舞',synth:'シンセ',meditate:'瞑想',weather:'天気',help:'使い方',more:'その他',lang:'言語',listen:'曲を聴かせる',listenS:'聴く',listenTip:'音楽を聴かせる：アプリがその曲を奏でる太陽系を探します'},
 vi:{nav:'Ứng dụng',dial:'Mặt số',flight:'Bay',dance:'Vũ điệu',synth:'Synth',meditate:'Thiền',weather:'Thời tiết',help:'Trợ giúp',more:'Thêm',lang:'Ngôn ngữ',listen:'Cho nó nghe một bản nhạc',listenS:'Lắng nghe',listenTip:'Lắng nghe một bản nhạc: ứng dụng tìm ra hệ mặt trời sẽ chơi bản nhạc đó'},
 bg:{nav:'Приложението',dial:'Циферблат',flight:'Полет',dance:'Танц',synth:'Синтезатор',meditate:'Медитация',weather:'Времето',help:'Помощ',more:'Още',lang:'Език',listen:'Пусни му мелодия',listenS:'Слушай',listenTip:'Слушай музикална пиеса: приложението намира Слънчевата система, която би я изсвирила'},
 pt:{nav:'O app',dial:'Mostrador',flight:'Voo',dance:'Dança',synth:'Sintetizador',meditate:'Meditar',weather:'Tempo',help:'Ajuda',more:'Mais',lang:'Idioma',listen:'Toque uma música para ela',listenS:'Ouvir',listenTip:'Ouça uma música: o app encontra o sistema solar que a tocaria'},nn:{nav:'Appen',dial:'Skive',flight:'Flyging',dance:'Dans',synth:'Synth',meditate:'Meditasjon',weather:'Vêr',help:'Hjelp',more:'Meir',lang:'Språk',listen:'Spel ein melodi for han',listenS:'Lytt',listenTip:'Lytt til eit musikkstykke: appen finn solsystemet som ville spela det'},nb:{nav:'Appen',dial:'Skive',flight:'Flyging',dance:'Dans',synth:'Synth',meditate:'Meditasjon',weather:'Vær',help:'Hjelp',more:'Mer',lang:'Språk',listen:'Spill en melodi for den',listenS:'Lytt',listenTip:'Lytt til et musikkstykke: appen finner solsystemet som ville spilt det'}
};
/* ---- the guide: the welcome tour and the talk (the self-running show), named on every page ---- */
const G={
 en:{tour:'Take the tour',tourS:'Tour',tourTip:'A short welcome tour of the app',talk:'The talk',talkS:'Talk',talkTip:'A self-running illustrated talk through the whole app, about an hour. The sound starts with a tap.'},
 pl:{tour:'Oprowadzanie',tourS:'Oprowadzanie',tourTip:'Krótkie oprowadzanie po aplikacji',talk:'Prelekcja',talkS:'Prelekcja',talkTip:'Ilustrowana prelekcja, która sama prowadzi przez całą aplikację, około godziny. Dźwięk włącza dotknięcie.'},
 cy:{tour:'Ewch ar y daith',tourS:'Taith',tourTip:'Taith groeso fer o gwmpas yr ap',talk:'Y sgwrs',talkS:'Sgwrs',talkTip:'Sgwrs ddarluniadol sy’n rhedeg ei hun drwy’r ap cyfan, tua awr. Mae’r sain yn dechrau gyda thap.'},
 de:{tour:'Zur Tour',tourS:'Tour',tourTip:'Eine kurze Willkommenstour durch die App',talk:'Der Vortrag',talkS:'Vortrag',talkTip:'Ein selbstlaufender, bebilderter Vortrag durch die ganze App, etwa eine Stunde. Der Ton startet mit einem Tipp.'},
 es:{tour:'Hacer el recorrido',tourS:'Recorrido',tourTip:'Un breve recorrido de bienvenida por la aplicación',talk:'La charla',talkS:'Charla',talkTip:'Una charla ilustrada que se reproduce sola por toda la aplicación, alrededor de una hora. El sonido empieza con un toque.'},
 fr:{tour:'Faire la visite',tourS:'Visite',tourTip:'Une courte visite de bienvenue de l’appli',talk:'La présentation',talkS:'Présentation',talkTip:'Une présentation illustrée qui se déroule toute seule à travers toute l’appli, environ une heure. Le son démarre d’une touche.'},
 it:{tour:'Fai il tour',tourS:'Tour',tourTip:'Un breve tour di benvenuto dell’app',talk:'La presentazione',talkS:'Presentazione',talkTip:'Una presentazione illustrata che scorre da sola attraverso tutta l’app, circa un’ora. Il suono parte con un tocco.'},
 zh:{tour:'开始导览',tourS:'导览',tourTip:'应用的简短欢迎导览',talk:'讲解',talkS:'讲解',talkTip:'自动播放的图解讲解，带你走遍整个应用，约一小时。点按后开始播放声音。'},
 ja:{tour:'ツアーを見る',tourS:'ツアー',tourTip:'アプリのかんたんなウェルカムツアー',talk:'解説',talkS:'解説',talkTip:'アプリ全体をめぐる自動再生のイラスト付き解説、約1時間。音はタップで始まります。'},
 vi:{tour:'Xem giới thiệu',tourS:'Giới thiệu',tourTip:'Phần giới thiệu ngắn về ứng dụng',talk:'Bài thuyết trình',talkS:'Thuyết trình',talkTip:'Bài thuyết trình có minh họa tự chạy qua toàn bộ ứng dụng, khoảng một tiếng. Âm thanh bắt đầu khi bạn chạm.'},
 bg:{tour:'Към обиколката',tourS:'Обиколка',tourTip:'Кратка обиколка за добре дошли в приложението',talk:'Представянето',talkS:'Представяне',talkTip:'Илюстрирано представяне, което само води през цялото приложение, около час. Звукът започва с докосване.'},
 pt:{tour:'Fazer o tour',tourS:'Tour',tourTip:'Um breve tour de boas-vindas pelo app',talk:'A apresentação',talkS:'Apresentação',talkTip:'Uma apresentação ilustrada que roda sozinha por todo o app, cerca de uma hora. O som começa com um toque.'},nn:{tour:'Ta omvisinga',tourS:'Omvising',tourTip:'Ei kort velkomstomvising i appen',talk:'Foredraget',talkS:'Foredrag',talkTip:'Eit sjølvgåande, illustrert foredrag gjennom heile appen, på omtrent ein time. Lyden startar med eit trykk.'},nb:{tour:'Ta omvisningen',tourS:'Omvisning',tourTip:'En kort velkomstomvisning i appen',talk:'Foredraget',talkS:'Foredrag',talkTip:'Et selvgående, illustrert foredrag gjennom hele appen, på omtrent en time. Lyden starter med et trykk.'}
};
const T=Object.assign({},W.en,G.en,W[cur]||{},G[cur]||{});
const PAGES=[['dial',''],['flight','flight.html'],['dance','dance.html'],['synth','synth.html'],['meditate','meditate.html'],['weather','weather.html'],['help','help.html']];
const HERE=page();
const isFlight=HERE==='flight.html',isDial=HERE==='';
const pref=B+(cur==='en'?'':cur+'/');
/* ---- compact (phones, and landscape phones) or full header ---- */
const COMPACT='(max-width:560px), (max-height:520px) and (orientation:landscape)';
const HUDC='(pointer:coarse), (max-width:760px)';
const mqC=matchMedia(isFlight?HUDC:COMPACT);
/* ---- the language menu: a globe at the end of the site navigation ---- */
function langMenu(btnClass){
  const name=(LANGS.find(l=>l[0]===cur)||ALL[0])[1];
  const d=document.createElement('details');d.id='langMenu';d.className='langmenu';
  const s=document.createElement('summary');s.className=btnClass;s.innerHTML=GLOBE+'<span class="lc">'+cur.toUpperCase()+'</span>';s.setAttribute('aria-label',T.lang+' · '+name);s.title=name;
  const m=document.createElement('div');m.className='lmenu';m.setAttribute('role','menu');
  LANGS.forEach(([c,n])=>{const a=document.createElement('a');a.href=href(c);a.lang=c;a.hreflang=c;a.textContent=n;a.setAttribute('role','menuitem');if(c===cur){a.setAttribute('aria-current','true')}a.onclick=e=>{LS.set('mots.lang',c);if(c!==cur){e.preventDefault();location.href=href(c)}else{e.preventDefault();d.open=false}};m.appendChild(a)});
  d.append(s,m);popover(d,s,m);
  return d;
}
// a <details> menu whose list stays on screen: below the button, or above it when there is more room there, scrolling inside itself when even that is too short
function popover(d,s,m){
  const place=()=>{if(!d.open)return;m.style.cssText='visibility:hidden';const r=s.getBoundingClientRect(),W=innerWidth,H=innerHeight,w=Math.min(W-24,Math.max(m.offsetWidth,176)),h=m.scrollHeight;
    const below=H-r.bottom-14,above=r.top-14,down=below>=Math.min(h,280)||below>=above,room=Math.max(120,down?below:above);
    const two=h>room&&W>=340&&m.classList.contains('lmenu'),ww=two?Math.min(W-24,380):w;
    const left=Math.max(12,Math.min(W-ww-12,r.left+r.width/2-ww/2));
    m.style.cssText=`position:fixed;transform:none;left:${left}px;width:${ww}px;${two?'display:grid;grid-template-columns:1fr 1fr;align-content:start;':''}${down?`top:${r.bottom+6}px;bottom:auto`:`top:auto;bottom:${H-r.top+6}px`};max-height:${room}px;overflow-y:auto;overscroll-behavior:contain`};
  let rq=0;const later=()=>{if(d.open&&!rq)rq=requestAnimationFrame(()=>{rq=0;place()})};
  d.addEventListener('toggle',()=>{place();later()});addEventListener('resize',later);addEventListener('scroll',later,{passive:true});
  document.addEventListener('click',e=>{if(d.open&&!d.contains(e.target))d.open=false});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')d.open=false});
  // a choice inside the menu closes it
  m.addEventListener('click',e=>{if(e.target.closest('button,a'))setTimeout(()=>{d.open=false},0)});
}
/* ---- (NAV-MENU, Martin 5 Dec: "B, let's have consistent menus across the different pages") one "⋯" at the end of every world's row:
   Settings (settings.js), Sound check, Help, Feedback (feedback.js), in that order. Where the page has its own "⋯" for its buttons (the dial's
   header and the flight's HUD on a phone) these join that one (NAV.sink) and the row's "⋯" hides, so a page never shows two. ---- */
const SCW={"en": "Sound check", "bg": "Проверка на звука", "cy": "Prawf sain", "de": "Soundcheck", "es": "Prueba de sonido", "fr": "Test du son", "it": "Prova audio", "ja": "サウンドチェック", "nb": "Lydsjekk", "nn": "Lydsjekk", "pl": "Test dźwięku", "pt": "Teste de som", "vi": "Kiểm tra âm thanh", "zh": "声音检测"};
const NAV={d:null,menu:null,sink:null};
const navRank=x=>x.dataset.nav?20+(+x.dataset.nav):null;
function navSort(t){const it=[...t.children].filter(x=>x.dataset.nav).sort((a,b)=>navRank(a)-navRank(b));if(it.some((x,i)=>t.children[t.children.length-it.length+i]!==x))it.forEach(x=>t.appendChild(x))}
function navSink(t){if(!NAV.d||NAV.sink===t)return;NAV.sink=t;const to=t||NAV.menu;document.querySelectorAll('[data-nav]').forEach(x=>{if(x.parentElement!==to)to.appendChild(x)});navSort(to);NAV.d.hidden=!!t;if(t)NAV.d.open=false}
window.MOTS=window.MOTS||{};
MOTS.navAdd=(el,rank)=>{if(!NAV.menu)return false;el.dataset.nav=String(rank);el.setAttribute('role','menuitem');const t=NAV.sink||NAV.menu;t.appendChild(el);navSort(t);return true};
function navMenu(){
  const d=document.createElement('details');d.className='navmore';
  const s=document.createElement('summary');s.innerHTML=DOTS;s.setAttribute('aria-label',T.more||'More');s.title=T.more||'More';
  const m=document.createElement('div');m.className='nmenu';m.setAttribute('role','menu');
  d.append(s,m);popover(d,s,m);NAV.d=d;NAV.menu=m;
  if(window.MOTS_COMPAT&&MOTS_COMPAT.open||/[?&]diag\b/.test(location.search)||true){const b=document.createElement('button');b.type='button';b.className='mots-schk';
    b.innerHTML='<span class="i" aria-hidden="true">♪</span><span class="l">'+(SCW[cur]||SCW.en)+'</span>';
    b.onclick=()=>{try{if(window.MOTS_COMPAT&&MOTS_COMPAT.open)MOTS_COMPAT.open();else location.search='?diag'}catch(e){}};MOTS.navAdd(b,2)}
  return d}
/* ---- the site navigation ---- */
function siteNav(btnClass){
  const nav=document.createElement('nav');nav.className='site row4';nav.setAttribute('aria-label',T.nav);
  // (HOME-REDESIGN, Martin 6 Nov) the worlds, the language, the tour and the talk are on the home page now: the row in every world is
  // Home · Voice control · Bookmark · Help. home_link.js adds Home and the star, voice.js the microphone (into .strip, as before);
  // the strip is laid out with display:contents, so its items take their places in the row by CSS order
  const strip=document.createElement('div');strip.className='strip';
  const help=document.createElement('a');help.className='mots-help';help.href=pref+'help.html';help.title=T.help;help.setAttribute('aria-label',T.help);
  help.innerHTML='<span class="i" aria-hidden="true">?</span><span class="l">'+T.help+'</span>';if(HERE==='help.html')help.setAttribute('aria-current','page');
  const nm=navMenu();strip.appendChild(nm);MOTS.navAdd(help,3);
  const main=document.createElement('div');main.className='main';main.append(strip);nav.appendChild(main);
  return nav;
}
// on a desktop the whole strip shows: when it would clip, its items close up (tight), then the header stacks so the navigation
// has a row of its own (navstack), and only then do the labels of the tour and the talk go, leaving their icons (icons);
// the strip scrolls only when even that is too wide (phones always scroll it)
function navFit(nav,strip){
  let busy=false;
  // the flight HUD: the strip (top left) must not run under the buttons (top right); when it would, the whole top-left block drops under them
  const tr=isFlight?document.querySelector('.hud.tr'):null;
  const under=()=>{if(!tr)return false;const a=strip.getBoundingClientRect(),b=tr.getBoundingClientRect();return b.width>0&&a.right>b.left-8&&a.top<b.bottom&&a.bottom>b.top};
  const clipped=()=>strip.scrollWidth-strip.clientWidth>2||under();
  const fit=()=>{if(busy)return;busy=true;try{const top=nav.closest('header.top.shell'),tl=isFlight?nav.closest('.hud.tl'):null;nav.classList.remove('tight','icons');if(top)top.classList.remove('navstack');if(tl)tl.style.paddingTop='';
    if(mqC.matches||strip.offsetParent===null)return;
    if(clipped())nav.classList.add('tight');
    if(top&&clipped())top.classList.add('navstack');
    if(tl&&tr&&clipped()){const b=tr.getBoundingClientRect(),a=tl.getBoundingClientRect();tl.style.paddingTop=Math.max(0,Math.round(b.bottom-a.top+6))+'px'}
    if(clipped())nav.classList.add('icons')}finally{busy=false}};
  addEventListener('resize',fit);if(window.ResizeObserver)new ResizeObserver(fit).observe(nav.parentElement||nav);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
  (mqC.addEventListener?mqC.addEventListener('change',fit):mqC.addListener(fit));
  setTimeout(fit,0);setTimeout(fit,150);setTimeout(fit,800);
}
// a strip that scrolls sideways shows a fade at the edge that has more
function fade(el){
  const upd=()=>{const more=el.scrollWidth-el.clientWidth>2;el.classList.toggle('fade-r',more&&el.scrollLeft<el.scrollWidth-el.clientWidth-2);el.classList.toggle('fade-l',more&&el.scrollLeft>2)};
  el.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);
  if(window.ResizeObserver)new ResizeObserver(upd).observe(el);
  if(window.MutationObserver)new MutationObserver(upd).observe(el,{childList:true,subtree:true,characterData:true});
  setTimeout(upd,0);setTimeout(upd,800);
  // the site navigation: ‹ › at an edge that has more, besides the fade (a tap scrolls it most of a width)
  if(el.classList.contains('strip')&&el.parentElement){const host=el.parentElement;host.classList.add('nav-arrows');
    const mkA=(cls,txt,dir)=>{const b=document.createElement('button');b.type='button';b.className='nav-ar '+cls;b.textContent=txt;b.tabIndex=-1;b.setAttribute('aria-hidden','true');
      b.onclick=()=>el.scrollBy({left:dir*el.clientWidth*.7,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});host.appendChild(b);return b};
    const aL=mkA('l','‹',-1),aR=mkA('r','›',1);const sync=()=>{aL.hidden=!el.classList.contains('fade-l');aR.hidden=!el.classList.contains('fade-r');
      aL.style.left=(el.offsetLeft-4)+'px';aR.style.left=(el.offsetLeft+el.offsetWidth-22)+'px'};
    if(window.MutationObserver)new MutationObserver(sync).observe(el,{attributes:true,attributeFilter:['class']});addEventListener('resize',sync);sync()}
  // the current page is in view
  // (the strip itself scrolls sideways to the current page; scrollIntoView would also move the page, undoing a link to a section)
  const c=el.querySelector('[aria-current]');if(c)setTimeout(()=>{try{if(el.scrollWidth>el.clientWidth)el.scrollLeft=Math.max(0,c.offsetLeft-el.offsetLeft-(el.clientWidth-c.offsetWidth)/2)}catch(e){}},0);
}
/* ---- the guide: "Take the tour" and "The talk". On the dial they open in place; elsewhere they are links to the dial
   (index.html#tour opens the welcome tour, index.html#talk offers the tap that starts the talk) ---- */
const GUIDE={tour:'home.html#tour',talk:'index.html#talk'};
// the feature list (features.json, put first in lang_built.js by mklang.py): the talk can be switched off
const TALK=!(window.MOTS_FEATURES&&MOTS_FEATURES.talk===false);
function guideGo(k){
  if(!isDial)return false;
  try{if(k==='tour'&&window.MOTS&&MOTS.tour){MOTS.tour();return true}
    if(k==='talk'&&window.MOTS&&MOTS.show&&MOTS.show.start){MOTS.show.start();return true}}catch(e){}
  return false;
}
// in the strip (short word, the full wording in its title and aria-label) or in a menu (the full wording)
function guideItem(k,short){
  const a=document.createElement('a');a.href=pref+GUIDE[k];a.className='g-'+k+(short?' act':'');a.dataset.guide=k;a.title=T[k+'Tip'];
  if(short)a.setAttribute('aria-label',T[k]);
  a.innerHTML='<span class="i" aria-hidden="true">'+(k==='tour'?'✦':'▶')+'</span><span class="l">'+(short?T[k+'S']:T[k])+'</span>';
  a.onclick=e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;if(guideGo(k)){e.preventDefault();const d=a.closest('details');if(d)d.open=false}};
  return a;
}
/* ---- the "⋯" overflow menu for the compact header; it also lists the tour and the talk, which the scrolling strip may have out of view ---- */
function moreMenu(btnClass){
  const d=document.createElement('details');d.id='moreMenu';d.className='mots-more';
  const s=document.createElement('summary');s.className=btnClass;s.innerHTML=DOTS;s.setAttribute('aria-label',T.more);s.title=T.more;
  const m=document.createElement('div');m.className='mmenu';m.setAttribute('role','menu');
  // the talk only when the feature list offers it (features.json "talk")
  m.append(guideItem('tour'));if(TALK)m.append(guideItem('talk'));
  d.append(s,m);popover(d,s,m);return d;
}
// put children in this order, touching the DOM only when the order differs (a move would wake the observer again)
function reorder(parent,list){const now=[...parent.children];if(list.length===now.length&&list.every((x,i)=>x===now[i]))return;list.forEach(x=>parent.appendChild(x))}
/* ---- the pages with a header: dial, dance, synth, help ---- */
function headerShell(){
  const top=document.querySelector('header.top');if(!top||top.classList.contains('shell'))return;
  top.classList.add('shell');
  const ttl=top.querySelector(':scope > div');if(ttl)ttl.classList.add('ttl');
  const old=top.querySelector('nav.links');
  // the dial's header has the action buttons; the other pages' headers only the links
  const ctl=isDial?top.querySelector(':scope > div:last-of-type'):null;
  const btnClass=isDial?'fly3d':'';
  const nav=siteNav(btnClass);
  if(old)old.replaceWith(nav);else top.appendChild(nav);
  if(!ctl){
    // no action buttons here: the "⋯" menu (the tour and the talk) used to end the navigation row; both are on the home page now
    return;
  }
  ctl.classList.add('ctl');top.classList.add('has-ctl');
  // Listen beside Begin: the app run backwards (listen.js opens it)
  const begin=ctl.querySelector('#begin');
  if(begin&&!document.getElementById('listenBtn')){const b=document.createElement('button');b.type='button';b.id='listenBtn';b.className='fly3d listen';b.title=T.listenTip;b.setAttribute('aria-label',T.listen);
    b.innerHTML='<span aria-hidden="true">♫</span> <span class="l">'+T.listen+'</span><span class="s">'+T.listenS+'</span>';
    b.onclick=()=>{if(window.MOTS&&MOTS.listen&&MOTS.listen.open)MOTS.listen.open()};begin.insertAdjacentElement('afterend',b)}
  // the Extras menu keeps Tour, Show and Listen: the pages are in the site navigation now
  const ex=ctl.querySelector('details.extras');
  if(ex)ex.querySelectorAll('.menu a[href]').forEach(a=>{if(/\/(flight|dance|help|synth|meditate|weather)\.html(#.*)?$/.test(a.getAttribute('href')||''))a.remove()});
  const more=moreMenu(btnClass);top.appendChild(more);
  const mm=more.querySelector('.mmenu');
  // which buttons go into "⋯" on a phone, in this order (the tour and the talk are already there, at the end)
  const ids=['recBtn','stageBtn','scoreBtn'];
  const rank=x=>{if(x.dataset.nav)return navRank(x);const i=ids.indexOf(x.id);return i>=0?i:10};
  let busy=false;
  const layout=()=>{if(busy)return;busy=true;try{
    // show.js adds its own "The talk" pill when it finds no guide: the strip's Talk item is that now
    const sb=document.getElementById('showBtn');if(sb&&(nav.querySelector('.g-talk')||!TALK))sb.remove();
    if(mqC.matches){
      ids.forEach(id=>{const b=document.getElementById(id);if(b&&b.parentElement!==mm)mm.appendChild(b)});navSink(mm);
      // any Extras entry that is a page link comes along (the Tour, Show and Listen entries there are already in the strip or "⋯"); the Extras button itself hides
      if(ex)ex.querySelectorAll('.menu a').forEach(a=>{if(!a.id&&(a.getAttribute('href')||'#')!=='#'){a.dataset.fromExtras='1';mm.appendChild(a)}});
      reorder(mm,[...mm.children].sort((a,b)=>rank(a)-rank(b)));
    }else{
      [...mm.children].forEach(x=>{if(x.dataset.guide||x.dataset.nav)return;if(x.dataset.fromExtras){delete x.dataset.fromExtras;const menu=ex&&ex.querySelector('.menu');if(menu)menu.prepend(x);else x.remove()}else ctl.appendChild(x)});
      // the order of the pills: Begin, Listen, Record, Stage, Show, Score, Extras
      if(ex&&ctl.lastElementChild!==ex)ctl.appendChild(ex);
      navSink(null);
    }
  }finally{busy=false}};
  // on a phone the Listen pill keeps its word only when it fits beside Begin and "⋯" on one row
  const fit=()=>{if(!mqC.matches){top.classList.remove('tight');return}const li=document.getElementById('listenBtn');if(!li||!begin)return;top.classList.remove('tight');
    const need=begin.offsetWidth+li.offsetWidth+more.offsetWidth+2*8+2;if(need>ctl.clientWidth+more.offsetWidth+8)top.classList.add('tight')};
  const layout2=()=>{layout();fit()};
  layout2();
  (mqC.addEventListener?mqC.addEventListener('change',layout2):mqC.addListener(layout2));addEventListener('resize',fit);
  if(window.MutationObserver)new MutationObserver(()=>{if(!busy)Promise.resolve().then(layout2)}).observe(top,{childList:true,subtree:true});
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
  setTimeout(layout2,120);setTimeout(layout2,700);
}
/* ---- the flight's HUD: the navigation top-left as a compact strip; on phones only Begin, Travel and "⋯" top-right ---- */
function hudShell(){
  const tr=document.querySelector('.hud.tr'),tl=document.querySelector('.hud.tl');if(!tr||!tl)return;
  // the old page links and language links
  tr.querySelectorAll('a').forEach(a=>a.remove());
  const nav=siteNav('btn');tl.insertBefore(nav,tl.firstChild);
  const more=moreMenu('btn');tr.appendChild(more);const mm=more.querySelector('.mmenu');
  const ids=['recBtn','stageBtn','scoreBtn'];let busy=false;
  const rank=x=>{if(x.dataset.nav)return navRank(x);const i=ids.indexOf(x.id);return i>=0?i:10};
  const layout=()=>{if(busy)return;busy=true;try{
    if(mqC.matches){ids.forEach(id=>{const b=document.getElementById(id);if(b&&b.parentElement!==mm)mm.appendChild(b)});navSink(mm);reorder(mm,[...mm.children].sort((a,b)=>rank(a)-rank(b)))}
    else{[...mm.children].forEach(x=>{if(!x.dataset.guide&&!x.dataset.nav)tr.insertBefore(x,more)});navSink(getComputedStyle(more).display!=='none'?mm:null)}
  }finally{busy=false}};
  layout();(mqC.addEventListener?mqC.addEventListener('change',layout):mqC.addListener(layout));
  if(window.MutationObserver)new MutationObserver(()=>{if(!busy)Promise.resolve().then(layout)}).observe(tr,{childList:true,subtree:true});
  setTimeout(layout,120);setTimeout(layout,700);
  // the course chips scroll sideways with a fade at the edge that has more
  document.querySelectorAll('.hud .chips').forEach(fade);
  oneRow(tl,tr,nav);
}
// (Martin, 27 Dec) on a phone Home and the star share the row of Begin, Travel and "⋯" when all of them fit at full size (html.fly-1row);
// in a longer language, on a narrow phone or with large text they keep their own row. A width that was once too narrow
// stays on two rows until the width, the text size or the buttons change, so the row does not jump when Begin turns into Pause.
function oneRow(tl,tr,nav){
  const R=document.documentElement,mq=matchMedia('(max-width:620px)');let no='';
  const shown=e=>e.getBoundingClientRect().width>0;
  const fit=()=>{
    if(!mq.matches){R.classList.remove('fly-1row');return}
    const L=[...nav.querySelectorAll('.mots-home,.mots-star')].filter(shown),T=[...tr.children].filter(shown);if(!L.length||!T.length)return;
    const key=[innerWidth,getComputedStyle(R).fontSize,L.length,T.length].join();if(key===no)return;
    const t=T.map(e=>e.getBoundingClientRect()),top=Math.min(...t.map(r=>r.top)),one=t.every(r=>r.top-top<r.height/2);
    // the pair's own width from the 12 px margin, then a gap like the ones between the buttons
    const w=Math.max(...L.map(e=>e.getBoundingClientRect().right))-Math.min(...L.map(e=>e.getBoundingClientRect().left));
    const ok=one&&12+w+5<=Math.min(...t.map(r=>r.left));if(!ok)no=key;
    R.classList.toggle('fly-1row',ok)};
  if(window.ResizeObserver){const ro=new ResizeObserver(fit);ro.observe(tr);[...tr.children].forEach(e=>ro.observe(e))}
  if(window.MutationObserver)new MutationObserver(fit).observe(nav,{childList:true,subtree:true});
  addEventListener('resize',fit);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{no='';fit()});
  setTimeout(fit,0);setTimeout(fit,800);
}
const css=document.createElement('style');css.id='shellCss';
css.textContent=`
/* site navigation: one strip of the pages, then the tour and the talk as its last two items, then the globe. On a desktop it never
   scrolls: when it would clip, its items close up (tight), then the tour and the talk keep only their icons (icons, navFit below) */
nav.site.row4 .strip{display:contents}
#homeLang{display:inline-flex;gap:.5rem;align-items:center}#homeLang .mots-more.home-more{display:inline-block}
#homeLang .mots-more summary{min-height:var(--tap,2.75rem);min-width:var(--tap,2.75rem);border-radius:999px;border:1px solid var(--line-2,#3a4068);background:var(--panel,transparent);color:var(--vellum,#e9e1cc)}
nav.site.row4 > .main{gap:.5rem;flex-wrap:nowrap}
nav.site.row4 .mots-home{order:0}nav.site.row4 .vcBtn{order:1}nav.site.row4 .mots-star{order:2}nav.site.row4 .mots-help{order:3}
nav.site.row4 .vcBtn,nav.site.row4 .mots-help{flex:none;display:inline-flex;align-items:center;justify-content:center;gap:.35em;min-width:var(--tap,2.75rem);height:var(--tap,2.75rem);padding:0 .8rem;border-radius:999px;border:1px solid var(--line-2,#3a4068);background:transparent;color:var(--bronze,#c9984f);text-decoration:none;font-size:.85rem;box-sizing:border-box}
nav.site.row4 .vcBtn:hover,nav.site.row4 .mots-help:hover{border-color:var(--bronze,#c9984f);background:rgba(201,152,79,.12)}
nav.site.row4 .vcBtn.on{border-color:#ff8f7a}
nav.site.row4 .mots-help .i{font:600 1.05rem/1 var(--f-display,Georgia,serif)}
nav.site.row4 .mots-help[aria-current="page"]{color:#f3d9a4;border-color:var(--bronze,#c9984f);background:rgba(201,152,79,.18)}
@media (max-width:560px), (max-height:520px) and (orientation:landscape), (pointer:coarse) and (max-width:760px){nav.site.row4 .vcBtn .l,nav.site.row4 .mots-help .l{display:none}nav.site.row4 .vcBtn,nav.site.row4 .mots-help{padding:0;width:var(--tap,2.75rem)}}
.hud.tl nav.site.row4 .vcBtn,.hud.tl nav.site.row4 .mots-help{background:var(--glass,rgba(10,12,24,.78));backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
nav.site{display:flex;flex-wrap:nowrap;justify-content:flex-end;align-items:center;gap:.5rem;min-width:0;max-width:100%}
nav.site > .main{display:flex;align-items:center;gap:.5rem;flex:0 1 auto;min-width:0;max-width:100%}
nav.site.tight .strip a{padding:0 .55rem;font-size:.8rem;letter-spacing:.01em}
nav.site.tight .strip a.act{padding:0 .6rem}
nav.site.icons .strip a.act .l{display:none}nav.site.icons .strip a.act{padding:0 .7rem}nav.site.icons .strip a.act .i{font-size:1.05em}
nav.site .strip{max-width:100%}
nav.site .strip{display:flex;flex:0 1 auto;min-width:0;overflow-x:auto;scrollbar-width:none;scroll-snap-type:x proximity;border:1px solid var(--line-2,var(--line,#3a4068));border-radius:999px;background:rgba(255,255,255,.025);-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain}
nav.site .strip::-webkit-scrollbar{display:none}
nav.site .strip a{flex:none;scroll-snap-align:start;color:var(--vellum-dim,#aea791);text-decoration:none;padding:0 .85rem;min-height:var(--tap,2.75rem);display:inline-flex;align-items:center;font-size:.85rem;letter-spacing:.03em;white-space:nowrap;border-right:1px solid var(--line-2,var(--line,#3a4068));font-family:var(--f-body),system-ui,sans-serif}
nav.site .strip a:last-child{border-right:0}
nav.site .strip a:hover{color:var(--bronze,#c9984f);background:rgba(201,152,79,.08)}
nav.site .strip a[aria-current="page"]{color:#f3d9a4;background:rgba(201,152,79,.18);box-shadow:inset 0 0 0 1px var(--bronze,#c9984f)}
nav.site .strip a:focus-visible{outline-offset:-3px}
/* the tour and the talk: the same cells, in bronze with a small icon, behind a stronger divider */
nav.site .strip a.act{gap:.4em;color:var(--bronze,#c9984f);background:rgba(201,152,79,.06)}
nav.site .strip a.g-tour{border-left:1px solid var(--bronze-dim,var(--bronze,#c9984f));margin-left:-1px}
nav.site .strip a.act:hover{color:#f3d9a4;background:rgba(201,152,79,.16)}
nav.site .strip a.act .i{font-size:.9em;line-height:1}nav.site .strip a.g-talk .i{font-size:.72em}
nav.site > .main.nav-arrows{position:relative}
nav.site .nav-ar{position:absolute;top:50%;transform:translateY(-50%);z-index:2;width:26px;height:26px;padding:0;border-radius:50%;border:1px solid var(--bronze,#c9984f);background:rgba(8,10,20,.92);color:var(--bronze,#c9984f);font:600 17px/1 system-ui,sans-serif;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.5)}
nav.site .nav-ar::after{content:"";position:absolute;inset:-9px}
nav.site .nav-ar[hidden]{display:none}
nav.site .strip.fade-r{mask-image:linear-gradient(90deg,#000 calc(100% - 28px),transparent);-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 28px),transparent)}
nav.site .strip.fade-l{mask-image:linear-gradient(90deg,transparent,#000 28px);-webkit-mask-image:linear-gradient(90deg,transparent,#000 28px)}
nav.site .strip.fade-l.fade-r{mask-image:linear-gradient(90deg,transparent,#000 28px,#000 calc(100% - 28px),transparent);-webkit-mask-image:linear-gradient(90deg,transparent,#000 28px,#000 calc(100% - 28px),transparent)}
/* the language menu */
.langmenu{position:relative;display:inline-block;flex:none}.langmenu summary{list-style:none;cursor:pointer;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center;min-height:var(--tap,2.75rem);padding:0 .8rem;border:1px solid var(--bronze-dim,var(--line,#8a6a3a));border-radius:999px;color:var(--bronze,#c9984f);font-size:.85rem;letter-spacing:.04em;background:transparent;font-family:var(--f-body),system-ui,sans-serif}
.langmenu summary:hover,.langmenu[open] summary{border-color:var(--bronze,#c9984f);background:rgba(201,152,79,.08)}.langmenu summary::-webkit-details-marker{display:none}.langmenu summary svg{margin-right:5px}
.langmenu .lmenu,.mots-more .mmenu{position:absolute;right:0;top:calc(100% + 6px);z-index:40;min-width:11rem;display:flex;flex-direction:column;padding:6px;background:#13162a;border:1px solid #3a4068;border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,.45)}
.langmenu .lmenu a{display:flex!important;margin:0!important;border:0!important;background:none!important;box-shadow:none!important;padding:.6rem .75rem!important;border-radius:6px!important;color:#e9e1cc!important;text-decoration:none!important;font:1rem/1.3 "Alegreya Sans",system-ui,sans-serif!important;text-transform:none!important;letter-spacing:0!important;min-height:2.75rem!important;align-items:center!important}
.langmenu .lmenu a:hover{background:#1d2140!important;color:#e9d093!important}.langmenu .lmenu a[aria-current="true"]{color:#e9d093!important}.langmenu .lmenu a[aria-current="true"]::after{content:" ✓"}
/* the "⋯" menu: the header's secondary buttons, as rows */
.mots-more{position:relative;display:none}.mots-more summary{list-style:none;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;width:var(--tap,2.75rem);min-width:var(--tap,2.75rem);min-height:var(--tap,2.75rem);padding:0;border-radius:999px;color:var(--bronze,#c9984f)}.mots-more summary::-webkit-details-marker{display:none}
.mots-more .mmenu{min-width:13rem}
.mots-more .mmenu > *{display:flex!important;align-items:center!important;gap:.5rem!important;margin:0!important;border:0!important;border-radius:6px!important;background:none!important;box-shadow:none!important;padding:.6rem .8rem!important;color:#e9e1cc!important;text-decoration:none!important;font:1rem/1.3 "Alegreya Sans",system-ui,sans-serif!important;text-transform:none!important;letter-spacing:0!important;min-height:2.75rem!important;width:100%!important;text-align:left!important;cursor:pointer;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
.mots-more .mmenu > *:hover{background:#1d2140!important;color:#e9d093!important}
.mots-more .mmenu > .rec.on,.mots-more .mmenu > [aria-pressed="true"]{color:#e9d093!important}
.mots-more .mmenu > .rec.on{background:#5a2b2b!important}
/* the Listen pill */
#listenBtn{gap:.4em}#listenBtn .s{display:none}
/* the tour and the talk in the "⋯" menu */
.mots-more .mmenu > a .i{color:var(--bronze,#c9984f);width:1.1em;text-align:center}
nav.site > .mots-more{display:none}
/* (NAV-MENU) the row's "⋯": a round button at the end of the row, its menu as rows with an icon and a word */
nav.site.row4 .navmore{order:6;position:relative;flex:none}nav.site.row4 .navmore[hidden]{display:none}
nav.site.row4 .navmore > summary{list-style:none;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;width:var(--tap,2.75rem);height:var(--tap,2.75rem);border-radius:999px;border:1px solid var(--line-2,#3a4068);color:var(--bronze,#c9984f);box-sizing:border-box}
nav.site.row4 .navmore > summary::-webkit-details-marker{display:none}nav.site.row4 .navmore > summary:hover,nav.site.row4 .navmore[open] > summary{border-color:var(--bronze,#c9984f);background:rgba(201,152,79,.12)}
.hud.tl nav.site.row4 .navmore > summary{background:var(--glass,rgba(10,12,24,.78))}
.navmore .nmenu{position:absolute;right:0;top:calc(100% + 6px);z-index:60;min-width:13rem;display:flex;flex-direction:column;padding:6px;background:#13162a;border:1px solid #3a4068;border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,.45)}
.navmore .nmenu > *,.mots-more .mmenu > [data-nav]{display:flex!important;align-items:center!important;gap:.6rem!important;width:auto!important;height:auto!important;min-height:var(--tap,2.75rem)!important;margin:0!important;border:0!important;border-radius:6px!important;background:none!important;box-shadow:none!important;padding:.55rem .8rem!important;order:0!important;color:#e9e1cc!important;text-decoration:none!important;font:inherit!important;font-size:1rem!important;text-align:left!important;cursor:pointer;justify-content:flex-start!important}
.navmore .nmenu > *:hover,.mots-more .mmenu > [data-nav]:hover{background:#1d2140!important;color:#e9d093!important}
.navmore .nmenu .l,.mots-more .mmenu > [data-nav] .l{display:inline!important}.navmore .nmenu .m,.mots-more .mmenu > [data-nav] .m{display:none!important}
.navmore .nmenu .i,.mots-more .mmenu > [data-nav] .i{color:var(--bronze,#c9984f);width:1.2em;display:inline-flex;justify-content:center;font-family:system-ui,sans-serif}
.navmore .nmenu svg,.mots-more .mmenu > [data-nav] svg{width:1.2em;height:1.2em;flex:none;color:var(--bronze,#c9984f)}
.mots-more .mmenu > [data-nav="1"]{border-top:1px solid #2a2e4b!important;border-radius:0 0 6px 6px!important;margin-top:4px!important}
/* no text under 12 px on a phone: the dial's reading tags */
.info .reading h4,.info .voices2 h4,.info .reading .lay .tag,.info .voices2 h4 small,.info h4 small{font-size:max(12px,.74rem)}
/* the first-visit language hint */
#langHint{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:70;display:flex;gap:10px;align-items:center;background:#13162a;border:1px solid #c9984f;border-radius:999px;padding:6px 8px 6px 14px;color:#e9e1cc;font:15px/1.3 "Alegreya Sans",system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.5)}
#langHint a{color:#e9d093;text-decoration:none;font-weight:600}#langHint button{appearance:none;border:0;background:transparent;color:#a39c89;font-size:18px;cursor:pointer;padding:4px 8px}
/* the header: stacked (tablets) … */
header.top.shell{display:flex;flex-direction:column;align-items:stretch;gap:.8rem}
header.top.shell > .ttl{min-width:0;order:1}
header.top.shell > nav.site{order:2}
header.top.shell > .ctl{display:flex;gap:.6rem;flex-wrap:wrap;align-items:center;order:3}
header.top.shell > .mots-more{order:4}
/* … two rows on a desktop: the title and lede on the left, the navigation above the buttons on the right … */
@media (min-width:961px) and (min-height:521px){
  header.top.shell{display:grid;grid-template-columns:fit-content(min(38rem,42%)) minmax(0,1fr);grid-template-areas:"ttl nav" "ttl ctl";column-gap:2rem;row-gap:.7rem;align-items:end;padding-bottom:.9rem}
  header.top.shell > .ttl{grid-area:ttl;display:block}
  header.top.shell > nav.site{grid-area:nav;justify-self:end}
  header.top.shell:not(.has-ctl) > nav.site{grid-row:1/3;align-self:center}
  header.top.shell > .ctl{grid-area:ctl;justify-self:end;justify-content:flex-end}
  header.top.shell > .mots-more{display:none}
  /* a navigation too wide for its column (long words): the header stacks, the navigation on a row of its own (navFit) */
  header.top.shell.navstack{display:flex;flex-direction:column;align-items:stretch;gap:.8rem}
  header.top.shell.navstack > nav.site{align-self:stretch;justify-content:flex-end}
  header.top.shell .lede{font-size:.95rem;line-height:1.45;max-width:50ch}
  header.top.shell h1{font-size:clamp(2.1rem,2.6vw,3rem)}
}
/* … and one compact block on phones and in landscape: the title, the navigation strip, then Begin · Listen · ⋯ */
@media (max-width:560px), (max-height:520px) and (orientation:landscape){
  header.top.shell{display:flex;flex-direction:row;flex-wrap:wrap;align-items:center;gap:.5rem .6rem;padding-bottom:.55rem}
  header.top.shell > .ttl{order:1;flex:1 1 100%}
  header.top.shell .eyebrow,header.top.shell .lede{display:none}
  header.top.shell h1{font-size:1.5rem;line-height:1.12;letter-spacing:.01em}
  header.top.shell > nav.site{order:2;flex:1 1 100%;flex-wrap:nowrap;justify-content:space-between}
  header.top.shell > nav.site > .main{flex:1 1 auto;justify-content:space-between}
  header.top.shell > nav.site .strip{flex:0 1 auto}
  header.top.shell > nav.site .strip a{min-height:var(--tap,2.75rem);min-width:var(--tap,2.75rem);justify-content:center;padding:0 .75rem;font-size:.84rem}
  header.top.shell > nav.site .langmenu summary{min-height:var(--tap,2.75rem);padding:0 .7rem}
  header.top.shell > nav.site .langmenu .lc{display:none}header.top.shell > nav.site .langmenu summary svg{margin:0}
  header.top.shell > .ctl{order:3;flex:1 1 0;min-width:0;gap:.5rem}
  header.top.shell > .mots-more{display:inline-block;order:4;margin-left:auto}
  header.top.shell > .ctl > :not(#begin):not(#listenBtn){display:none}
  header.top.shell .begin{padding:.6rem 1.05rem;font-size:.78rem}
  header.top.shell #listenBtn{padding:.6rem .95rem;font-size:.85rem}
  #listenBtn .l{display:none}#listenBtn .s{display:inline}
  header.top.shell.tight #listenBtn .s{display:none}header.top.shell.tight #listenBtn{padding:.6rem .8rem;font-size:1rem}
  /* the pages without action buttons: the "⋯" menu (the tour and the talk, for when the strip has scrolled them out of view) at the end of the navigation row */
  header.top.shell nav.site > .mots-more{display:inline-block;flex:none}
}
@media (max-height:520px) and (orientation:landscape){
  header.top.shell{flex-wrap:wrap;gap:.5rem .7rem;padding-bottom:.45rem}
  header.top.shell > .ttl{flex:0 1 auto;order:1}
  header.top.shell h1{font-size:1.25rem;white-space:nowrap}
  header.top.shell > nav.site{flex:1 1 10rem;order:2;min-width:0;flex-wrap:nowrap;justify-content:flex-start}
  header.top.shell > nav.site > .main{flex:0 1 auto;justify-content:flex-start}
  header.top.shell > .ctl{flex:0 0 auto;order:3;flex-wrap:nowrap}
  header.top.shell > .mots-more{order:4}
  header.top.shell .begin{padding:.5rem .9rem;font-size:.74rem}
  header.top.shell #listenBtn .s{display:none}header.top.shell #listenBtn .l{display:none}
  header.top.shell #listenBtn{padding:.5rem .7rem;font-size:1rem}
}
/* the flight HUD */
.hud.tl nav.site{margin-bottom:6px;max-width:calc(100vw - 28px);justify-content:flex-start}
.hud.tl nav.site .strip{background:var(--glass,rgba(10,12,24,.78));border-color:var(--line,rgba(201,152,79,.4));backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
.hud.tl nav.site .strip a{min-height:2.4rem;padding:0 .7rem;font-size:.8rem;border-right-color:var(--line,rgba(201,152,79,.4))}
.hud.tl nav.site .langmenu summary{min-height:2.4rem;padding:0 .6rem;background:var(--glass,rgba(10,12,24,.78));backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);border-color:var(--line,rgba(201,152,79,.4));color:var(--vellum,#e9e1cc);font-size:.78rem}
html.fly-1row .hud.tl{top:calc(env(safe-area-inset-top,0px) + 10px);left:12px}html.fly-1row .hud.tl nav.site{align-self:flex-start}
.hud.tr .mots-more{display:none}
@media (pointer:coarse), (max-width:760px){
  .hud.tr .mots-more{display:inline-block}
  .hud.tl nav.site .strip a,.hud.tl nav.site .langmenu summary{min-height:var(--tap,2.75rem);min-width:var(--tap,2.75rem);justify-content:center}
  .hud.tl nav.site .langmenu .lc{display:none}.hud.tl nav.site .langmenu summary svg{margin:0}
}
.hud .chips{scroll-snap-type:x proximity;scroll-padding:0 8px}.hud .chips .chip{scroll-snap-align:start}
.hud .chips.fade-r{mask-image:linear-gradient(90deg,#000 calc(100% - 28px),transparent);-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 28px),transparent)}
.hud .chips.fade-l{mask-image:linear-gradient(90deg,transparent,#000 28px);-webkit-mask-image:linear-gradient(90deg,transparent,#000 28px)}
.hud .chips.fade-l.fade-r{mask-image:linear-gradient(90deg,transparent,#000 28px,#000 calc(100% - 28px),transparent);-webkit-mask-image:linear-gradient(90deg,transparent,#000 28px,#000 calc(100% - 28px),transparent)}
@media (prefers-reduced-motion:reduce){nav.site .strip,.hud .chips{scroll-behavior:auto}}
`;
document.head.appendChild(css);
// on a first visit to the English pages, offer the visitor's own language if the app has it
function hint(){
  if(cur!=='en'||LS.get('mots.lang'))return;
  const want=(navigator.languages||[navigator.language||'']).map(x=>String(x).slice(0,2).toLowerCase()).find(c=>c!=='en'&&AVAIL.includes(c));if(!want)return;
  const n=LANGS.find(l=>l[0]===want)[1],h=document.createElement('div');h.id='langHint';
  h.innerHTML=GLOBE+`<a href="${href(want)}" lang="${want}">${n} →</a><button type="button" aria-label="×">×</button>`;
  h.querySelector('a').onclick=()=>LS.set('mots.lang',want);h.querySelector('button').onclick=()=>{LS.set('mots.lang','en');h.remove()};
  document.body.appendChild(h);
}
// copyright and credits, at the foot of every page except the 3D flight (which fills the screen)
const CR={en:['All rights reserved.','Instruments','3D','Orbits','Voices'],pl:['Wszelkie prawa zastrzeżone.','Instrumenty','3D','Orbity','Głosy'],cy:['Cedwir pob hawl.','Offerynnau','3D','Orbitau','Lleisiau'],
 de:['Alle Rechte vorbehalten.','Instrumente','3D','Bahnen','Stimmen'],es:['Todos los derechos reservados.','Instrumentos','3D','Órbitas','Voces'],fr:['Tous droits réservés.','Instruments','3D','Orbites','Voix'],
 it:['Tutti i diritti riservati.','Strumenti','3D','Orbite','Voci'],zh:['保留所有权利。','乐器','3D','轨道','语音'],ja:['無断転載を禁じます。','楽器','3D','軌道','音声'],vi:['Bảo lưu mọi quyền.','Nhạc cụ','3D','Quỹ đạo','Giọng nói'],bg:['Всички права запазени.','Инструменти','3D','Орбити','Гласове'],pt:['Todos os direitos reservados.','Instrumentos','3D','Órbitas','Vozes'],nn:['Alle rettar reserverte.','Instrument','3D','Baner','Stemmer'],nb:['Alle rettigheter forbeholdt.','Instrumenter','3D','Baner','Stemmer']};
function footer(){
  if(document.getElementById('motsCopy')||isFlight)return;
  const c=CR[cur]||CR.en,f=document.createElement('footer');f.id='motsCopy';
  f.style.cssText='margin:2.4rem auto 1.4rem;padding:0 16px;max-width:70rem;text-align:center;font-size:.78rem;line-height:1.6;opacity:.75';
  f.innerHTML=`© 2026 Martin Hollingham. ${c[0]}<br>${c[1]}: FluidR3 GM SoundFont, Frank Wen (CC BY 3.0) · ${c[2]}: three.js (MIT) · ${c[3]}: NASA JPL · ${c[4]||'Voices'}: Google Cloud Text-to-Speech; Cymraeg: BU-TTS, Uned Technolegau Iaith, Prifysgol Bangor (CC BY)`;
  document.body.appendChild(f);
}
// any language links left in a page's own markup (the pages were built with a row of them) go: the globe menu replaces them
function oldLinks(){document.querySelectorAll('body a[hreflang]').forEach(a=>{if(!a.closest('#langMenu,#langHint'))a.remove()});const s=document.getElementById('synthLink');if(s)s.remove()}
// the home page and the shortcuts page: the globe in their own top row (#homeLang); the tour offers the language there, so no hint
// (Martin 6 Nov) the language and the "⋯" menu live here, not in the worlds' rows: "⋯" has the tour, the talk, the shortcuts and How it works
const homeLang=()=>{const h=document.getElementById('homeLang');if(!h)return false;
  if(!h.querySelector('#langMenu'))h.appendChild(langMenu('hl'));
  if(!h.querySelector('#moreMenu')){const more=moreMenu('hl');more.classList.add('home-more');const mm=more.querySelector('.mmenu');
    // their words: the home page's own links (already in its language)
    const w=u=>{const x=document.querySelector('main a[href="'+u+'"]');return x&&x.textContent.trim()};
    [['shortcuts.html',w('shortcuts.html')||'Shortcuts'],['help.html',w('help.html')||T.help]].forEach(([u,l])=>{const a=document.createElement('a');a.href=u;a.textContent=l;a.setAttribute('role','menuitem');mm.appendChild(a)});
    h.appendChild(more)}
  return true};
const go=()=>{if(isFlight)hudShell();else headerShell();oldLinks();if(!homeLang())hint();footer()};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();

/* ---------- the start buttons pulse until the sound is playing, so a newcomer knows where to tap (every page) ---------- */
(()=>{const css=`
@keyframes motsPulse{0%{box-shadow:0 0 0 0 rgba(233,208,147,.55)}70%{box-shadow:0 0 0 14px rgba(233,208,147,0)}100%{box-shadow:0 0 0 0 rgba(233,208,147,0)}}
@keyframes motsGlow{0%,100%{filter:brightness(1)}50%{filter:brightness(1.18)}}
html:not(.mots-proj):not(.mots-show) #begin[aria-pressed="false"],
html:not(.mots-proj):not(.mots-show) button.play[aria-pressed="false"]{animation:motsPulse 2.2s ease-out infinite,motsGlow 2.2s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){
 html:not(.mots-proj):not(.mots-show) #begin[aria-pressed="false"],
 html:not(.mots-proj):not(.mots-show) button.play[aria-pressed="false"]{animation:none;box-shadow:0 0 0 3px rgba(233,208,147,.7)}}`;
const s=document.createElement('style');s.id='motsPulseCss';s.textContent=css;(document.head||document.documentElement).appendChild(s)})();

/* ---------- What's new: a calm sheet that announces the app's new features once after each update, and the full list on demand ----------
   Built into every page: mklang.py appends this file to lang_built.js, which release.sh splices into the dial, flight, dance, synth,
   meditate and help pages (so it runs after the shell in lang.js and can add itself to the shell's "⋯" menu).

   HOW TO ADD AN ENTRY FOR A NEW RELEASE
   1. Add an object at the TOP of WN (newest first):
        {id:'short-id', d:'2026-11-02', s:'✶', go:{p:'flight.html', a:'fly:gc', h:''},
         t:{en:['Title','One or two short sentences.'], pl:[…], cy:[…], de:[…], es:[…], fr:[…], it:[…], zh:[…], ja:[…], vi:[…], bg:[…], pt:[…]}}
      - id: unique, never reused. d: the release date, YYYY-MM-DD. A second release on the same day uses a suffix, 'YYYY-MM-DDb', 'c' …
        (versions compare as plain strings, so '2026-10-14b' is newer than '2026-10-14').
      - s: one typographic glyph for the item's medallion (not an emoji).
      - t: all twelve languages, short and friendly, in the app's voice (bg: ти-form; pt: Brazilian, você-form; ’ never ' inside '…').
      - go (optional; without it the item has no "Show me" button): p = the page ('index.html' is the dial, 'flight.html', 'dance.html',
        'synth.html', 'meditate.html', 'help.html'); h = a hash the page itself understands ('galaxy' on synth, 'tour' on the dial,
        a section id on help); a = an action run on arrival by ACT below (add a new one there if needed):
          lang · tour · lines · zodiac · find · fly:<destination id> (gc, above, sirius, acen, lg, m31 …) · moons (fly to Jupiter) · gyear (the Galactic year) · lgyear (the Local Group year) · style:<dance style id> · ds:<deep-sky id> (b33, m42 …)
          · ringtone · con · scape · thinker:<thinker id> · go:<planet id, moon, sun or a star's name> (the flight) · craft:<spacecraft key> (voyager1, juno … on the dial: stand at it, open its card) (choose a thinker on the dial's timeline)
   2. That's all: the version is the newest d in the list, so the change is picked up by itself. Rebuild (release.sh).
      A visitor whose localStorage 'mots.whatsnew.seen' is older than the newest d sees the items newer than it, once, on whichever page
      they open first. A brand-new visitor never sees the sheet (the welcome tour covers it): the current version is marked seen.
   ---------- */
(()=>{
"use strict";
const WN=[
// (VOYAGER-END, Martin 28 Nov) Show me: the Voyager 1 ride, started with the Flight's Tap to play (home_link.js tour=)
 {id:'voyagerend',d:'2026-11-28',s:'◦',go:{p:'flight.html',h:'tour=ride:voyager1'},t:{
  en:["Voyager: the Pale Blue Dot and Carter’s message", "Ride with Voyager 1 and, on 14 February 1990, the view turns back to find the Earth, less than a pixel across, as the craft took its last pictures. At the end of either Voyager ride, President Carter’s message from the Golden Record plays, read by the app’s narrator."],
  pl:["Voyager: Błękitna kropka i przesłanie Cartera", "Leć z sondą Voyager 1, a 14 lutego 1990 widok obróci się ku Ziemi, mniejszej niż piksel, gdy sonda robiła ostatnie zdjęcia. Na końcu każdej podróży z Voyagerem rozbrzmiewa przesłanie prezydenta Cartera ze Złotej Płyty, czytane przez narratora aplikacji."],
  cy:["Voyager: y Dotyn Glas Gwelw a neges Carter", "Teithiwch gyda Voyager 1 ac, ar 14 Chwefror 1990, mae’r olygfa’n troi’n ôl i ganfod y Ddaear, llai na phicsel, wrth i’r chwiliedydd dynnu ei luniau olaf. Ar ddiwedd y ddwy daith Voyager, mae neges yr Arlywydd Carter o’r Record Aur yn chwarae, wedi’i darllen gan adroddwr yr ap."],
  de:["Voyager: der blassblaue Punkt und Carters Botschaft", "Reise mit Voyager 1: Am 14. Februar 1990 dreht sich der Blick zurück zur Erde, kleiner als ein Pixel, als die Sonde ihre letzten Bilder machte. Am Ende jeder Voyager-Reise erklingt die Botschaft von Präsident Carter von der Goldenen Schallplatte, gelesen von der Erzählstimme der App."],
  es:["Voyager: el punto azul pálido y el mensaje de Carter", "Viaja con la Voyager 1 y, el 14 de febrero de 1990, la vista se vuelve hacia la Tierra, más pequeña que un píxel, mientras la sonda tomaba sus últimas fotos. Al final de cada viaje con una Voyager suena el mensaje del presidente Carter del Disco de Oro, leído por el narrador de la app."],
  fr:["Voyager : le point bleu pâle et le message de Carter", "Voyagez avec Voyager 1 : le 14 février 1990, la vue se retourne vers la Terre, plus petite qu’un pixel, quand la sonde prend ses dernières images. À la fin de chaque voyage avec une Voyager, le message du président Carter du Disque d’or se fait entendre, lu par le narrateur de l’appli."],
  it:["Voyager: il pallido puntino azzurro e il messaggio di Carter", "Viaggia con Voyager 1 e, il 14 febbraio 1990, la vista si volta verso la Terra, più piccola di un pixel, mentre la sonda scattava le sue ultime immagini. Alla fine di ogni viaggio con una Voyager si sente il messaggio del presidente Carter del Disco d’oro, letto dal narratore dell’app."],
  zh:["旅行者号：暗淡蓝点与卡特的致辞", "跟随旅行者1号，在1990年2月14日，视角转回去寻找不到一个像素的地球，那时探测器正拍下最后的照片。每段旅行者之旅结束时，会播放金唱片上卡特总统的致辞，由本应用的旁白朗读。"],
  ja:["ボイジャー：ペイル・ブルー・ドットとカーターのメッセージ", "ボイジャー1号と旅すると、1990年2月14日、視点が振り返って1画素にも満たない地球を探します。探査機が最後の写真を撮った瞬間です。どちらのボイジャーの旅も、最後にゴールデンレコードのカーター大統領のメッセージがアプリのナレーターの声で流れます。"],
  vi:["Voyager: Chấm xanh mờ nhạt và thông điệp của Carter", "Đi cùng Voyager 1 và, ngày 14 tháng 2 năm 1990, góc nhìn quay lại tìm Trái Đất, chưa tới một điểm ảnh, lúc tàu chụp những bức ảnh cuối cùng. Cuối mỗi chuyến đi cùng Voyager, thông điệp của Tổng thống Carter trên Đĩa Vàng vang lên, do người dẫn chuyện của ứng dụng đọc."],
  bg:["Вояджър: Бледата синя точка и посланието на Картър", "Пътувай с Вояджър 1 и на 14 февруари 1990 г. гледката се обръща назад към Земята, по-малка от пиксел, докато сондата прави последните си снимки. В края на всяко пътуване с Вояджър звучи посланието на президента Картър от Златната плоча, прочетено от разказвача на приложението."],
  pt:["Voyager: o pálido ponto azul e a mensagem de Carter", "Viaje com a Voyager 1 e, em 14 de fevereiro de 1990, a vista se volta para a Terra, menor que um pixel, enquanto a sonda tirava suas últimas fotos. No fim de cada viagem com uma Voyager, toca a mensagem do presidente Carter do Disco de Ouro, lida pelo narrador do app."],
  nb:["Voyager: den lyseblå prikken og Carters melding", "Reis med Voyager 1, og 14. februar 1990 snur utsikten seg tilbake mot Jorden, mindre enn en piksel, da sonden tok sine siste bilder. På slutten av hver Voyager-reise spilles president Carters melding fra Gullplaten, lest av appens forteller."],
  nn:["Voyager: den lyseblå prikken og meldinga frå Carter", "Reis med Voyager 1, og 14. februar 1990 snur utsikta seg tilbake mot Jorda, mindre enn ein piksel, då sonden tok dei siste bileta sine. På slutten av kvar Voyager-reise blir meldinga frå president Carter på Gullplata spelt, lesen av forteljaren i appen."]}},
 {id:'loops',d:'2026-11-22',s:'∞',go:{p:'synth.html',h:'loops'},t:{
  en:["Tape loops in the Synthesiser", "After Brian Eno’s tape loops: the Synthesiser’s mixer has a fourth channel, Loops. Every planet runs five loops at once, each a different length, moving when its note sounds, its pitch, its echo, its place around you and its brightness. Each loop’s length comes from the planet itself: its year, its day, its eccentric orbit or its moons. The Sequencer has Tape loops too: each planet’s row loops at its own length, so the rows drift apart."],
  pl:["Pętle taśmy w Syntezatorze", "Za pętlami taśmy Briana Eno: mikser Syntezatora ma czwarty kanał, Pętle. Każda planeta prowadzi naraz pięć pętli o różnych długościach, które poruszają to, kiedy brzmi jej dźwięk, jego wysokość, echo, miejsce wokół ciebie i jasność. Długość każdej pętli wynika z samej planety: z jej roku, doby, mimośrodu orbity albo księżyców. Sekwencer też ma Pętle taśmy: rząd każdej planety zapętla się z własną długością, więc rzędy się rozjeżdżają."],
  cy:["Dolenni tâp yn y Syntheseinydd", "Ar ôl dolenni tâp Brian Eno: mae gan gymysgydd y Syntheseinydd bedwaredd sianel, Dolenni. Mae pob planed yn rhedeg pum dolen ar unwaith, pob un o hyd gwahanol, yn symud pryd mae ei nodyn yn swnio, ei draw, ei atsain, ei lle o’ch cwmpas a’i disgleirdeb. Daw hyd pob dolen o’r blaned ei hun: ei blwyddyn, ei diwrnod, ei horbit echreiddig neu ei lleuadau. Mae gan y Dilyniannwr Ddolenni tâp hefyd: mae rhes pob planed yn dolennu ar ei hyd ei hun, felly mae’r rhesi’n crwydro ar wahân."],
  de:["Bandschleifen im Synthesizer", "Nach Brian Enos Bandschleifen: Der Mixer des Synthesizers hat einen vierten Kanal, Schleifen. Jeder Planet lässt fünf Schleifen verschiedener Länge zugleich laufen, die bewegen, wann sein Ton erklingt, seine Tonhöhe, sein Echo, seinen Platz um dich herum und seine Helligkeit. Die Länge jeder Schleife kommt vom Planeten selbst: aus seinem Jahr, seinem Tag, seiner exzentrischen Bahn oder seinen Monden. Auch der Sequenzer hat Bandschleifen: Die Reihe jedes Planeten läuft in ihrer eigenen Länge, sodass die Reihen auseinanderdriften."],
  es:["Bucles de cinta en el Sintetizador", "A partir de los bucles de cinta de Brian Eno: el mezclador del Sintetizador tiene un cuarto canal, Bucles. Cada planeta hace sonar cinco bucles a la vez, cada uno de distinta longitud, que mueven cuándo suena su nota, su altura, su eco, su lugar a tu alrededor y su brillo. La longitud de cada bucle sale del propio planeta: su año, su día, su órbita excéntrica o sus lunas. El Secuenciador también tiene Bucles de cinta: la fila de cada planeta se repite con su propia longitud y las filas se desfasan."],
  fr:["Boucles de bande dans le Synthé", "D’après les boucles de bande de Brian Eno : la table de mixage du Synthé a une quatrième voie, Boucles. Chaque planète fait tourner cinq boucles à la fois, chacune d’une longueur différente, qui font varier le moment où sonne sa note, sa hauteur, son écho, sa place autour de vous et sa brillance. La longueur de chaque boucle vient de la planète elle-même : son année, son jour, son orbite excentrique ou ses lunes. Le Séquenceur a lui aussi des Boucles de bande : la rangée de chaque planète boucle sur sa propre longueur, si bien que les rangées se décalent."],
  it:["Loop di nastro nel Synth", "Sulla scia dei loop di nastro di Brian Eno: il mixer del Synth ha un quarto canale, Loop. Ogni pianeta fa girare cinque loop insieme, ognuno di lunghezza diversa, che muovono quando suona la sua nota, la sua altezza, la sua eco, il suo posto intorno a te e la sua brillantezza. La lunghezza di ogni loop viene dal pianeta stesso: il suo anno, il suo giorno, la sua orbita eccentrica o le sue lune. Anche il Sequencer ha i Loop di nastro: la riga di ogni pianeta ripete con la sua lunghezza, così le righe si sfasano."],
  zh:["合成器里的磁带循环", "借鉴布莱恩·伊诺的磁带循环：合成器的混音器多了第四个通道“循环”。每颗行星同时运行五条长度不同的循环，分别推动它的音何时响起、音高、回声、在你周围的位置和明亮度。每条循环的长度都来自行星自身：它的年、它的日、它的偏心轨道或它的卫星。音序器也有了“磁带循环”：每颗行星的一行按自己的长度循环，各行渐渐错开。"],
  ja:["シンセのテープ・ループ", "ブライアン・イーノのテープ・ループにならって、シンセのミキサーに四つ目のチャンネル「ループ」が加わりました。惑星はそれぞれ長さの違う五本のループを同時に回し、音が鳴るタイミング、音高、エコー、あなたのまわりでの位置、明るさを動かします。各ループの長さは惑星自身から決まります。年、日、離心軌道、衛星です。シーケンサーにもテープ・ループが加わり、各惑星の行がそれぞれの長さでループして少しずつずれていきます。"],
  vi:["Vòng băng trong Bộ tổng hợp", "Theo các vòng băng của Brian Eno: bàn trộn của Bộ tổng hợp có kênh thứ tư, Vòng. Mỗi hành tinh chạy cùng lúc năm vòng có độ dài khác nhau, làm thay đổi lúc nốt của nó vang lên, cao độ, tiếng vọng, vị trí quanh bạn và độ sáng. Độ dài mỗi vòng lấy từ chính hành tinh: năm, ngày, quỹ đạo lệch tâm hay các vệ tinh của nó. Trình tự cũng có Vòng băng: hàng của mỗi hành tinh lặp theo độ dài riêng, nên các hàng lệch dần."],
  bg:["Лентови примки в Синтезатора", "По лентовите примки на Брайън Ино: миксерът на Синтезатора има четвърти канал, Примки. Всяка планета върти едновременно пет примки с различна дължина, които движат кога звучи тонът ѝ, височината, ехото, мястото ѝ около теб и яркостта. Дължината на всяка примка идва от самата планета: от нейната година, ден, ексцентрична орбита или луни. И секвенсерът има Лентови примки: редът на всяка планета се върти със своя дължина и редовете се разминават."],
  pt:["Loops de fita no Sintetizador", "A partir dos loops de fita de Brian Eno: o mixer do Sintetizador ganhou um quarto canal, Loops. Cada planeta gira cinco loops ao mesmo tempo, cada um de um comprimento, que mexem em quando a sua nota soa, na altura, no eco, no lugar à sua volta e no brilho. O comprimento de cada loop vem do próprio planeta: o seu ano, o seu dia, a sua órbita excêntrica ou as suas luas. O Sequenciador também tem Loops de fita: a linha de cada planeta se repete com seu próprio comprimento, e as linhas se desencontram."],
  nb:["Båndsløyfer i Synthesizeren", "Etter Brian Enos båndsløyfer: Synthesizerens mikser har fått en fjerde kanal, Sløyfer. Hver planet kjører fem sløyfer med ulik lengde samtidig, som flytter når tonen klinger, tonehøyden, ekkoet, plassen rundt deg og klarheten. Lengden på hver sløyfe kommer fra planeten selv: året, døgnet, den eksentriske banen eller månene. Sekvenseren har også Båndsløyfer: hver planets rad går i sin egen lengde, så radene glir fra hverandre."],
  nn:["Bandsløyfer i Synthesizeren", "Etter bandsløyfene til Brian Eno: miksaren i Synthesizeren har fått ein fjerde kanal, Sløyfer. Kvar planet køyrer fem sløyfer med ulik lengd samstundes, som flyttar når tonen klingar, tonehøgda, ekkoet, plassen rundt deg og klårleiken. Lengda på kvar sløyfe kjem frå planeten sjølv: året, døgnet, den eksentriske banen eller månane. Sekvensaren har òg Bandsløyfer: rada til kvar planet går i si eiga lengd, så radene glir frå kvarandre."]}},
 {id:'period',d:'2026-11-22',s:'𝄞',t:{
  en:["The thinkers’ own instruments, and Both", "Each thinker’s heaven now plays on the instruments of its day: the aulos and kithara for the Greeks, the water organ and tibia for Rome, a small organ and the harp for Boethius, recorders and the lute for Copernicus, viols and the cornett for Fludd and Kepler, strings and the harpsichord for Newton. The Voices switch has a third choice, Both: the choir sings and the instruments play beneath it."],
  pl:["Instrumenty myślicieli i tryb Oba", "Niebo każdego myśliciela gra teraz na instrumentach jego epoki: aulos i kitara u Greków, organy wodne i tibia w Rzymie, małe organy i harfa u Boecjusza, flety proste i lutnia u Kopernika, viole i kornet u Fludda i Keplera, smyczki i klawesyn u Newtona. Przełącznik Głosy ma trzecią opcję, Oba: chór śpiewa, a instrumenty grają pod nim."],
  cy:["Offerynnau’r meddylwyr, a’r Ddau", "Mae nef pob meddyliwr bellach yn chwarae ar offerynnau ei oes: yr aulos a’r kithara i’r Groegiaid, yr organ ddŵr a’r tibia i Rufain, organ fach a’r delyn i Boethius, recorderau a’r liwt i Copernicus, feiolau a’r cornet i Fludd a Kepler, llinynnau a’r harpsicord i Newton. Mae gan y switsh Lleisiau drydydd dewis, Y ddau: mae’r côr yn canu a’r offerynnau’n chwarae oddi tano."],
  de:["Die Instrumente der Denker, und Beides", "Der Himmel jedes Denkers spielt jetzt auf den Instrumenten seiner Zeit: Aulos und Kithara bei den Griechen, Wasserorgel und Tibia in Rom, eine kleine Orgel und die Harfe bei Boethius, Blockflöten und die Laute bei Kopernikus, Gamben und der Zink bei Fludd und Kepler, Streicher und das Cembalo bei Newton. Der Schalter Stimmen hat eine dritte Wahl, Beides: Der Chor singt, und die Instrumente spielen darunter."],
  es:["Los instrumentos de los pensadores, y Ambos", "El cielo de cada pensador suena ahora con los instrumentos de su época: el aulós y la cítara para los griegos, el órgano de agua y la tibia para Roma, un pequeño órgano y el arpa para Boecio, flautas dulces y el laúd para Copérnico, violas y la corneta para Fludd y Kepler, cuerdas y el clave para Newton. El selector Voces tiene una tercera opción, Ambos: el coro canta y los instrumentos tocan debajo."],
  fr:["Les instruments des penseurs, et Les deux", "Le ciel de chaque penseur joue désormais sur les instruments de son époque : l’aulos et la cithare pour les Grecs, l’orgue hydraulique et la tibia pour Rome, un petit orgue et la harpe pour Boèce, les flûtes à bec et le luth pour Copernic, les violes et le cornet à bouquin pour Fludd et Kepler, les cordes et le clavecin pour Newton. Le sélecteur Voix propose un troisième choix, Les deux : le chœur chante et les instruments jouent dessous."],
  it:["Gli strumenti dei pensatori, ed Entrambi", "Il cielo di ogni pensatore suona ora con gli strumenti della sua epoca: l’aulos e la cetra per i Greci, l’organo idraulico e la tibia per Roma, un piccolo organo e l’arpa per Boezio, i flauti dolci e il liuto per Copernico, le viole e il cornetto per Fludd e Keplero, gli archi e il clavicembalo per Newton. Il selettore Voci ha una terza scelta, Entrambi: il coro canta e gli strumenti suonano sotto."],
  zh:["思想家们自己的乐器，以及“两者”", "每位思想家的天空现在都用他那个时代的乐器演奏：希腊人用阿夫洛斯管和基萨拉琴，罗马用水风琴和蒂比亚管，波爱修斯用小管风琴和竖琴，哥白尼用竖笛和鲁特琴，弗拉德和开普勒用维奥尔琴和木号，牛顿用弦乐和羽管键琴。“声部”开关有了第三个选项“两者”：合唱团歌唱，乐器在下方伴奏。"],
  ja:["思想家たちの楽器と「両方」", "思想家それぞれの天が、その時代の楽器で鳴るようになりました。ギリシアはアウロスとキタラ、ローマは水オルガンとティビア、ボエティウスは小さなオルガンとハープ、コペルニクスはリコーダーとリュート、フラッドとケプラーはヴィオールとコルネット、ニュートンは弦楽器とチェンバロ。「声」の切り替えに三つ目の選択肢「両方」が加わり、合唱が歌い、その下で楽器が奏でます。"],
  vi:["Nhạc cụ của các nhà tư tưởng, và Cả hai", "Bầu trời của mỗi nhà tư tưởng giờ được chơi bằng nhạc cụ thời của họ: aulos và kithara cho người Hy Lạp, đàn organ nước và tibia cho La Mã, đàn organ nhỏ và đàn hạc cho Boethius, sáo dọc và đàn luýt cho Copernicus, đàn viol và kèn cornett cho Fludd và Kepler, dàn dây và đàn harpsichord cho Newton. Nút chuyển Các giọng có lựa chọn thứ ba, Cả hai: dàn hợp xướng hát và nhạc cụ chơi bên dưới."],
  bg:["Инструментите на мислителите и „И двете“", "Небето на всеки мислител вече звучи с инструментите на своето време: авлос и китара за гърците, водният орган и тибията за Рим, малък орган и арфата за Боеций, блокфлейти и лютнята за Коперник, виоли и корнетът за Флъд и Кеплер, струнните и клавесинът за Нютон. Превключвателят Гласове има трети избор, И двете: хорът пее, а инструментите свирят под него."],
  pt:["Os instrumentos dos pensadores, e Ambos", "O céu de cada pensador agora toca nos instrumentos da sua época: o aulo e a cítara para os gregos, o órgão hidráulico e a tíbia para Roma, um pequeno órgão e a harpa para Boécio, flautas doces e o alaúde para Copérnico, violas da gamba e a corneta para Fludd e Kepler, cordas e o cravo para Newton. O seletor Vozes tem uma terceira opção, Ambos: o coro canta e os instrumentos tocam por baixo."],
  nb:["Tenkernes egne instrumenter, og Begge", "Hver tenkers himmel spiller nå på instrumentene fra sin tid: aulos og kithara for grekerne, vannorgel og tibia for Roma, et lite orgel og harpe for Boethius, blokkfløyter og lutt for Kopernikus, violer og zink for Fludd og Kepler, strykere og cembalo for Newton. Stemmer-bryteren har et tredje valg, Begge: koret synger og instrumentene spiller under."],
  nn:["Tenkjarane sine eigne instrument, og Begge", "Himmelen til kvar tenkjar speler no på instrumenta frå si tid: aulos og kithara for grekarane, vassorgel og tibia for Roma, eit lite orgel og harpe for Boethius, blokkfløyter og lutt for Kopernikus, violar og zink for Fludd og Kepler, strykarar og cembalo for Newton. Stemmer-brytaren har eit tredje val, Begge: koret syng og instrumenta speler under."]}},
 {id:'levels',d:'2026-11-22',s:'◔',t:{
  en:["Beginner, Intermediate or Advanced", "Choose your level at the top of the home page. Beginner keeps it simple: the thinkers’ heavens, the world’s skies and Dance. Intermediate adds Today’s solar system, Flight, Meditate, the sky’s weather and the Stage. Advanced adds the Synthesiser, the Galaxy, the Local Group and the expert controls."],
  pl:["Początkujący, Średni lub Zaawansowany", "Wybierz swój poziom u góry strony głównej. Początkujący zostaje przy prostocie: niebiosa myślicieli, niebo świata i Taniec. Średni dodaje Dzisiejszy Układ Słoneczny, Lot, Medytację, pogodę nieba i Scenę. Zaawansowany dodaje Syntezator, Galaktykę, Grupę Lokalną i zaawansowane sterowanie."],
  cy:["Dechreuwr, Canolradd neu Uwch", "Dewiswch eich lefel ar frig y dudalen gartref. Mae Dechreuwr yn cadw pethau’n syml: nefoedd y meddylwyr, awyr y byd a Dawns. Mae Canolradd yn ychwanegu Cysawd yr haul heddiw, Hedfan, Myfyrio, tywydd yr awyr a’r Llwyfan. Mae Uwch yn ychwanegu’r Syntheseisydd, yr Alaeth, y Grŵp Lleol a’r rheolyddion arbenigol."],
  de:["Einsteiger, Fortgeschritten oder Profi", "Wähle oben auf der Startseite deine Stufe. Einsteiger hält es einfach: die Himmel der Denker, die Himmel der Welt und der Tanz. Fortgeschritten ergänzt Das Sonnensystem heute, Flug, Meditation, das Wetter des Himmels und die Bühne. Profi ergänzt den Synthesizer, die Galaxis, die Lokale Gruppe und die Expertenregler."],
  es:["Principiante, Intermedio o Avanzado", "Elige tu nivel arriba, en la página de inicio. Principiante lo mantiene simple: los cielos de los pensadores, los cielos del mundo y Danza. Intermedio añade El sistema solar hoy, Vuelo, Meditar, el tiempo del cielo y el Escenario. Avanzado añade el Sintetizador, la Galaxia, el Grupo Local y los controles de experto."],
  fr:["Débutant, Intermédiaire ou Avancé", "Choisissez votre niveau en haut de la page d’accueil. Débutant reste simple : les cieux des penseurs, les cieux du monde et la Danse. Intermédiaire ajoute Le système solaire aujourd’hui, le Vol, Méditer, la météo du ciel et la Scène. Avancé ajoute le Synthé, la Galaxie, le Groupe local et les commandes d’expert."],
  it:["Principiante, Intermedio o Avanzato", "Scegli il tuo livello in cima alla pagina iniziale. Principiante tiene tutto semplice: i cieli dei pensatori, i cieli del mondo e la Danza. Intermedio aggiunge Il sistema solare oggi, il Volo, Medita, il meteo del cielo e il Palco. Avanzato aggiunge il Sintetizzatore, la Galassia, il Gruppo Locale e i controlli da esperto."],
  zh:["入门、进阶或高级", "在主页顶部选择你的级别。入门保持简单：思想家的天空、世界各地的天空和舞蹈。进阶增加今天的太阳系、飞行、冥想、天空的天气和舞台。高级再增加合成器、银河系、本星系群和专家控件。"],
  ja:["入門・中級・上級", "ホームページの上部でレベルを選べます。入門はシンプルなまま：思想家たちの天、世界の空、そして舞。中級では、今日の太陽系、飛行、瞑想、空の天気、ステージが加わります。上級では、シンセ、銀河系、局所銀河群、エキスパート向けの操作が加わります。"],
  vi:["Mới bắt đầu, Trung cấp hay Nâng cao", "Chọn cấp độ của bạn ở đầu trang chủ. Mới bắt đầu giữ mọi thứ đơn giản: bầu trời của các nhà tư tưởng, bầu trời khắp thế giới và Vũ điệu. Trung cấp thêm Hệ Mặt Trời hôm nay, Bay, Thiền, thời tiết của bầu trời và Sân khấu. Nâng cao thêm Bộ tổng hợp, Ngân Hà, Nhóm Địa phương và các nút điều khiển chuyên sâu."],
  bg:["Начинаещ, Среден или Напреднал", "Избери нивото си най-горе на началната страница. Начинаещ държи нещата прости: небесата на мислителите, небесата на света и Танц. Среден добавя Слънчевата система днес, Полет, Медитация, времето на небето и Сцената. Напреднал добавя Синтезатора, Галактиката, Местната група и експертните контроли."],
  pt:["Iniciante, Intermediário ou Avançado", "Escolha seu nível no alto da página inicial. Iniciante mantém tudo simples: os céus dos pensadores, os céus do mundo e a Dança. Intermediário acrescenta O sistema solar hoje, o Voo, Meditar, o tempo do céu e o Palco. Avançado acrescenta o Sintetizador, a Galáxia, o Grupo Local e os controles de especialista."],
  nb:["Nybegynner, Middels eller Avansert", "Velg nivået ditt øverst på startsiden. Nybegynner holder det enkelt: tenkernes himler, verdens himler og Dans. Middels legger til Solsystemet i dag, Flukten, Meditasjon, himmelens vær og Scenen. Avansert legger til synthen, Galaksen, Den lokale gruppen og ekspertkontrollene."],
  nn:["Nybyrjar, Middels eller Avansert", "Vel nivået ditt øvst på startsida. Nybyrjar held det enkelt: himlane til tenkjarane, himlane i verda og Dans. Middels legg til Solsystemet i dag, Flukta, Meditasjon, vêret til himmelen og Scena. Avansert legg til synthen, Galaksen, Den lokale gruppa og ekspertkontrollane."]}},
 {id:'skybeats',d:'2026-11-22',s:'♩',go:{p:'synth.html',h:'beats'},t:{
  en:["Beats that the sky plays", "In the Synthesiser, Beats now has rhythms from the sky: each planet strikes as often as it goes round, a conjunction brings a fill, an opposition a drop, and the Moon sets the length of each phrase. Choose how fast the sky moves: a day, a week or a month a bar."],
  pl:["Beats, które gra niebo", "W Syntezatorze Beats ma teraz rytmy z nieba: każda planeta uderza tak często, jak robi pełne okrążenie, koniunkcja przynosi fill, opozycja drop, a Księżyc wyznacza długość każdej frazy. Wybierz, jak szybko porusza się niebo: dzień, tydzień lub miesiąc na takt."],
  cy:["Beats y mae’r awyr yn eu chwarae", "Yn y Syntheseisydd, mae gan Beats nawr rythmau o’r awyr: mae pob planed yn taro mor aml ag y mae’n mynd rownd, mae cysylltiad yn dod â fill, gwrthsafiad â drop, a’r Lleuad sy’n gosod hyd pob ymadrodd. Dewiswch pa mor gyflym y mae’r awyr yn symud: diwrnod, wythnos neu fis y bar."],
  de:["Beats, die der Himmel spielt", "Im Synthesizer hat Beats jetzt Rhythmen vom Himmel: Jeder Planet schlägt so oft an, wie er seine Runde dreht, eine Konjunktion bringt ein Fill, eine Opposition einen Drop, und der Mond bestimmt die Länge jeder Phrase. Wähle, wie schnell der Himmel zieht: ein Tag, eine Woche oder ein Monat pro Takt."],
  es:["Beats que toca el cielo", "En el Sintetizador, Beats tiene ahora ritmos del cielo: cada planeta golpea tantas veces como da vueltas, una conjunción trae un fill, una oposición un drop, y la Luna marca la duración de cada frase. Elige a qué velocidad se mueve el cielo: un día, una semana o un mes por compás."],
  fr:["Des Beats que joue le ciel", "Dans le Synthé, Beats a maintenant des rythmes venus du ciel : chaque planète frappe aussi souvent qu’elle fait un tour, une conjonction apporte un fill, une opposition un drop, et la Lune fixe la longueur de chaque phrase. Choisissez la vitesse du ciel : un jour, une semaine ou un mois par mesure."],
  it:["Beats che suona il cielo", "Nel Sintetizzatore, Beats ha ora ritmi dal cielo: ogni pianeta colpisce tante volte quante gira, una congiunzione porta un fill, un’opposizione un drop, e la Luna fissa la lunghezza di ogni frase. Scegli quanto veloce si muove il cielo: un giorno, una settimana o un mese a battuta."],
  zh:["天空演奏的 Beats", "在合成器中，Beats 现在有了来自天空的节奏：每颗行星绕行一圈就敲击一次，合相带来一段过门，对分相带来一次 Drop，月亮决定每个乐句的长度。选择天空运行的速度：每小节一天、一周或一个月。"],
  ja:["空が奏でる Beats", "シンセの Beats に、空から生まれるリズムが加わりました。惑星はそれぞれ一周ごとに打ち、合はフィル、衝はドロップをもたらし、月が各フレーズの長さを決めます。空の進む速さは、1小節で1日・1週間・1か月から選べます。"],
  vi:["Beats do bầu trời chơi", "Trong Bộ tổng hợp, Beats giờ có những nhịp điệu từ bầu trời: mỗi hành tinh gõ nhịp theo chính vòng quay của nó, giao hội mang đến một đoạn fill, đối xung một cú drop, và Mặt Trăng định độ dài của mỗi câu nhạc. Chọn tốc độ bầu trời chuyển động: một ngày, một tuần hoặc một tháng mỗi ô nhịp."],
  bg:["Beats, които небето свири", "В Синтезатора Beats вече има ритми от небето: всяка планета удря толкова често, колкото обикаля, съединението носи фил, опозицията дроп, а Луната задава дължината на всяка фраза. Избери колко бързо се движи небето: ден, седмица или месец на такт."],
  pt:["Beats que o céu toca", "No Sintetizador, o Beats agora tem ritmos do céu: cada planeta bate tantas vezes quanto dá voltas, uma conjunção traz um fill, uma oposição um drop, e a Lua define o tamanho de cada frase. Escolha a velocidade do céu: um dia, uma semana ou um mês por compasso."],
  nb:["Beats som himmelen spiller", "I synthen har Beats nå rytmer fra himmelen: hver planet slår like ofte som den går rundt, en konjunksjon gir et fill, en opposisjon en drop, og Månen bestemmer lengden på hver frase. Velg hvor fort himmelen beveger seg: en dag, en uke eller en måned per takt."],
  nn:["Beats som himmelen speler", "I synthen har Beats no rytmar frå himmelen: kvar planet slår like ofte som han går rundt, ein konjunksjon gjev eit fill, ein opposisjon ein drop, og Månen avgjer lengda på kvar frase. Vel kor fort himmelen rører seg: ein dag, ei veke eller ein månad per takt."]}},
 {id:'synthmix',d:'2026-11-22',s:'⫶',go:{p:'synth.html'},t:{
  en:["A tidier Synthesiser", "A slim mixer at the top switches the Synthesiser, the Sequencer and Beats on and off, and opens one panel at a time. The modulation matrix is now a simple list of routes, and everything fits on a phone."],
  pl:["Porządniejszy Syntezator", "Smukły mikser u góry włącza i wyłącza Syntezator, Sekwencer i Beats i otwiera jeden panel naraz. Matryca modulacji jest teraz prostą listą połączeń, a wszystko mieści się na telefonie."],
  cy:["Syntheseisydd taclusach", "Mae cymysgydd main ar y brig yn troi’r Synth, y Dilyniannwr a Beats ymlaen ac i ffwrdd, ac yn agor un panel ar y tro. Mae’r matrics modiwleiddio bellach yn rhestr syml o lwybrau, ac mae popeth yn ffitio ar ffôn."],
  de:["Ein aufgeräumterer Synthesizer", "Ein schlanker Mixer oben schaltet Synthesizer, Sequenzer und Beats an und aus und öffnet jeweils nur ein Panel. Die Modulationsmatrix ist jetzt eine einfache Liste von Verbindungen, und alles passt auf ein Telefon."],
  es:["Un Sintetizador más ordenado", "Un mezclador delgado arriba activa y desactiva el Sintetizador, el Secuenciador y Beats, y abre un solo panel cada vez. La matriz de modulación es ahora una simple lista de rutas, y todo cabe en un móvil."],
  fr:["Un Synthé mieux rangé", "Un mixeur mince en haut active et désactive le Synthé, le Séquenceur et Beats, et n’ouvre qu’un panneau à la fois. La matrice de modulation est désormais une simple liste de liaisons, et tout tient sur un téléphone."],
  it:["Un Sintetizzatore più ordinato", "Un mixer sottile in alto accende e spegne Synth, Sequencer e Beats, e apre un solo pannello alla volta. La matrice di modulazione è ora un semplice elenco di collegamenti, e tutto sta su un telefono."],
  zh:["更整洁的合成器", "顶部一条纤细的混音器可开关合成器、音序器和 Beats，并一次只展开一个面板。调制矩阵现在是一份简单的连接列表，一切都能放进手机屏幕。"],
  ja:["すっきりしたシンセ", "上部の細いミキサーで、シンセ、シーケンサー、Beats をオン・オフでき、パネルは一度にひとつだけ開きます。モジュレーション・マトリクスは、ルートのシンプルな一覧になり、すべてがスマホに収まります。"],
  vi:["Bộ tổng hợp gọn gàng hơn", "Một bộ trộn mảnh ở trên cùng bật tắt Synth, Chuỗi bước và Beats, và mỗi lần chỉ mở một bảng. Ma trận điều chế giờ là một danh sách tuyến đơn giản, và mọi thứ vừa vặn trên điện thoại."],
  bg:["По-подреден Синтезатор", "Тънък миксер най-горе включва и изключва Синтезатора, Секвенсера и Beats и отваря по един панел наведнъж. Матрицата за модулация вече е прост списък от връзки, а всичко се събира на телефон."],
  pt:["Um Sintetizador mais arrumado", "Um mixer fino no alto liga e desliga o Sintetizador, o Sequenciador e o Beats, e abre um painel por vez. A matriz de modulação agora é uma lista simples de ligações, e tudo cabe num celular."],
  nb:["En ryddigere synth", "En smal mixer øverst slår Synth, Sekvenser og Beats av og på, og åpner ett panel om gangen. Modulasjonsmatrisen er nå en enkel liste med ruter, og alt får plass på en telefon."],
  nn:["Ein ryddigare synth", "Ein smal mixer øvst slår Synth, Sekvensar og Beats av og på, og opnar eitt panel om gongen. Modulasjonsmatrisen er no ei enkel liste med rutar, og alt får plass på ein telefon."]}},
 {id:'offline',d:'2026-11-22',s:'⌁',t:{
  en:["Plays offline", "After your first visit the app keeps everything it needs, the gods’ voices and its fonts included, so it opens and plays without a connection. Only the sky’s live weather still needs one."],
  pl:["Działa offline", "Po pierwszej wizycie aplikacja zachowuje wszystko, czego potrzebuje, razem z głosami bogów i czcionkami, więc otwiera się i gra bez połączenia. Tylko pogoda nieba na żywo nadal go potrzebuje."],
  cy:["Yn chwarae all-lein", "Ar ôl eich ymweliad cyntaf, mae’r ap yn cadw popeth sydd ei angen arno, lleisiau’r duwiau a’i ffontiau yn gynwysedig, felly mae’n agor ac yn chwarae heb gysylltiad. Dim ond tywydd byw yr awyr sydd dal ei angen."],
  de:["Spielt offline", "Nach deinem ersten Besuch behält die App alles, was sie braucht, auch die Stimmen der Götter und ihre Schriftarten, sodass sie ohne Verbindung öffnet und spielt. Nur das Live-Wetter des Himmels braucht noch eine."],
  es:["Suena sin conexión", "Después de tu primera visita, la app guarda todo lo que necesita, incluidas las voces de los dioses y sus fuentes, así que se abre y suena sin conexión. Solo el tiempo en vivo del cielo sigue necesitándola."],
  fr:["Joue hors ligne", "Après votre première visite, l’application garde tout ce qu’il lui faut, voix des dieux et polices comprises, si bien qu’elle s’ouvre et joue sans connexion. Seule la météo en direct du ciel en réclame encore une."],
  it:["Suona offline", "Dopo la tua prima visita l’app conserva tutto ciò che le serve, comprese le voci degli dei e i suoi font, così si apre e suona senza connessione. Solo il meteo dal vivo del cielo ne ha ancora bisogno."],
  zh:["可离线播放", "首次访问之后，应用会保存它需要的一切，包括众神的声音和字体，因此无需网络也能打开并播放。只有天空的实时天气仍然需要联网。"],
  ja:["オフラインで再生", "初回の訪問後、アプリは必要なものをすべて保存します。神々の声やフォントも含まれるので、接続がなくても開いて再生できます。空のライブ天気だけは、まだ接続が必要です。"],
  vi:["Phát được khi ngoại tuyến", "Sau lần truy cập đầu tiên, ứng dụng giữ lại mọi thứ nó cần, kể cả giọng của các vị thần và phông chữ, nên mở và phát được mà không cần kết nối. Chỉ thời tiết trực tiếp của bầu trời vẫn cần kết nối."],
  bg:["Свири офлайн", "След първото ти посещение приложението запазва всичко, от което се нуждае, включително гласовете на боговете и шрифтовете си, така че се отваря и свири без връзка. Само живото време на небето още изисква такава."],
  pt:["Toca offline", "Depois da sua primeira visita, o app guarda tudo de que precisa, inclusive as vozes dos deuses e as fontes, e assim abre e toca sem conexão. Só o tempo ao vivo do céu ainda precisa de uma."],
  nb:["Spiller uten nett", "Etter det første besøket beholder appen alt den trenger, gudenes stemmer og skrifttypene inkludert, så den åpner og spiller uten tilkobling. Bare himmelens direkte vær trenger fortsatt en."],
  nn:["Speler utan nett", "Etter det første besøket held appen på alt han treng, stemmene til gudane og skrifttypane inkludert, så han opnar og speler utan tilkopling. Berre det direkte vêret til himmelen treng framleis ei."]}},
 {id:'steady',d:'2026-11-17b',s:'≈',t:{
  en:["Steadier sound on slower devices", "On a computer or phone that can’t keep up, the dial now makes its music a moment ahead and plays it from a store, with a lighter sky, so it no longer crackles. Stage → Advanced → Sound path: Automatic, Live or Steady; and Sky while the music plays."],
  pl:["Stabilniejszy dźwięk na wolniejszych urządzeniach", "Na komputerze lub telefonie, który nie nadąża, tarcza tworzy teraz muzykę chwilę wcześniej i gra ją z zapasu, z lżejszym niebem, więc już nie trzeszczy. Scena → Zaawansowane → Tor dźwięku: Automatyczny, Na żywo lub Stabilny; oraz Niebo podczas muzyki."],
  cy:["Sain fwy cyson ar ddyfeisiau arafach", "Ar gyfrifiadur neu ffôn sy’n methu cadw i fyny, mae’r deial bellach yn gwneud ei gerddoriaeth eiliad ymlaen llaw ac yn ei chwarae o storfa, gydag awyr ysgafnach, fel nad yw’n clecian mwyach. Llwyfan → Uwch → Llwybr y sain: Awtomatig, Byw neu Cyson; a’r Awyr tra bo’r gerddoriaeth yn chwarae."],
  de:["Stabilerer Klang auf langsameren Geräten", "Auf einem Computer oder Telefon, das nicht mithält, erzeugt die Scheibe ihre Musik jetzt einen Moment im Voraus und spielt sie aus einem Vorrat, mit leichterem Himmel, sodass nichts mehr knistert. Bühne → Erweitert → Klangweg: Automatisch, Live oder Stabil; und Himmel während der Musik."],
  es:["Sonido más estable en dispositivos más lentos", "En un ordenador o teléfono que no da abasto, el dial crea ahora su música un momento antes y la reproduce desde una reserva, con un cielo más ligero, para que ya no crepite. Escenario → Avanzado → Ruta del sonido: Automática, En vivo o Estable; y Cielo mientras suena la música."],
  fr:["Un son plus stable sur les appareils lents", "Sur un ordinateur ou un téléphone qui ne suit pas, le cadran crée désormais sa musique un instant à l’avance et la joue depuis une réserve, avec un ciel plus léger, pour qu’elle ne grésille plus. Scène → Avancé → Chemin du son : Automatique, Direct ou Stable ; et Ciel pendant la musique."],
  it:["Suono più stabile sui dispositivi più lenti", "Su un computer o un telefono che non tiene il passo, il quadrante ora crea la sua musica un attimo prima e la suona da una riserva, con un cielo più leggero, così non gracchia più. Palco → Avanzate → Percorso del suono: Automatico, Dal vivo o Stabile; e Cielo durante la musica."],
  zh:["慢设备上的声音更平稳", "在跟不上的电脑或手机上，表盘现在会提前一刻生成音乐并从缓存播放，星空也画得更轻，不再有爆音。舞台 → 高级 → 声音路径：自动、实时或平稳；还有“音乐播放时的星空”。"],
  ja:["遅い端末でも、より安定した音に", "処理が追いつかないパソコンやスマートフォンでは、ダイヤルが音楽を少し先に作って蓄えから再生し、空も軽く描くので、音がもう途切れません。ステージ → 詳細設定 → 音の経路：自動・ライブ・安定、そして「音楽を流している間の空」。"],
  vi:["Âm thanh ổn định hơn trên thiết bị chậm", "Trên máy tính hay điện thoại không theo kịp, mặt số giờ tạo nhạc trước một chút và phát từ bộ đệm, với bầu trời nhẹ hơn, nên không còn rè nữa. Sân khấu → Nâng cao → Đường âm thanh: Tự động, Trực tiếp hoặc Ổn định; và Bầu trời khi nhạc phát."],
  bg:["По-стабилен звук на по-бавни устройства", "На компютър или телефон, който не смогва, циферблатът вече създава музиката си малко предварително и я свири от запас, с по-леко небе, така че вече не пращи. Сцена → Разширени → Път на звука: Автоматично, На живо или Стабилно; и Небето, докато свири музиката."],
  pt:["Som mais estável em aparelhos mais lentos", "Num computador ou celular que não acompanha, o mostrador agora cria a música um instante antes e toca de uma reserva, com um céu mais leve, para não chiar mais. Palco → Avançado → Caminho do som: Automático, Ao vivo ou Estável; e Céu enquanto a música toca."],
  nb:["Stødigere lyd på tregere enheter", "På en datamaskin eller telefon som ikke henger med, lager skiven nå musikken litt på forhånd og spiller den fra et lager, med en lettere himmel, så den ikke knitrer lenger. Scene → Avansert → Lydvei: Automatisk, Direkte eller Stødig; og Himmelen mens musikken spiller."],
  nn:["Stødigare lyd på tregare einingar", "På ei datamaskin eller ein telefon som ikkje heng med, lagar skiva no musikken litt på førehand og spelar han frå eit lager, med ein lettare himmel, så han ikkje knitrar lenger. Scene → Avansert → Lydveg: Automatisk, Direkte eller Stødig; og Himmelen medan musikken spelar."]}},
 {id:'howplanets',d:'2026-11-17',s:'☉',go:{p:'dance.html',a:'story:eno'},t:{
  en:["Dance: how the planets make each style", "Every Dance style now explains, in its Story, which god plays what and which part of the sky sets it: for Eno, how far each planet is from the Sun sets the length of its tape loop."],
  pl:["Taniec: jak planety tworzą każdy styl", "Każdy styl Tańca wyjaśnia teraz w swojej Opowieści, który bóg gra co i co na niebie to wyznacza: w Eno odległość każdej planety od Słońca wyznacza długość jej pętli taśmy."],
  cy:["Dawns: sut mae’r planedau’n creu pob arddull", "Mae pob arddull yn Dawns bellach yn esbonio yn ei Stori pa dduw sy’n chwarae beth a pha ran o’r awyr sy’n ei osod: yn Eno, pellter pob planed o’r Haul sy’n gosod hyd ei dolen dâp."],
  de:["Tanz: wie die Planeten jeden Stil machen", "Jeder Tanzstil erklärt jetzt in seiner Geschichte, welcher Gott was spielt und was am Himmel es bestimmt: Bei Eno bestimmt der Abstand jedes Planeten von der Sonne die Länge seiner Bandschleife."],
  es:["Baile: cómo hacen los planetas cada estilo", "Cada estilo de Baile explica ahora en su Historia qué dios toca qué y qué parte del cielo lo decide: en Eno, la distancia de cada planeta al Sol fija la duración de su bucle de cinta."],
  fr:["Danse : comment les planètes font chaque style", "Chaque style de Danse explique désormais dans son Récit quel dieu joue quoi et quelle part du ciel le décide : dans Eno, la distance de chaque planète au Soleil fixe la longueur de sa boucle de bande."],
  it:["Danza: come i pianeti fanno ogni stile", "Ogni stile di Danza spiega ora nella sua Storia quale dio suona cosa e quale parte del cielo lo decide: in Eno la distanza di ogni pianeta dal Sole fissa la durata del suo anello di nastro."],
  zh:["舞蹈：行星如何奏出每种曲风", "每种舞蹈曲风的“故事”现在都会说明哪位神演奏什么、由天空的哪一部分决定：在 Eno 中，每颗行星到太阳的距离决定它磁带环的长度。"],
  ja:["ダンス：惑星が各スタイルをどう奏でるか", "ダンスの各スタイルの「ストーリー」で、どの神が何を奏で、空のどこがそれを決めるのかがわかるようになりました。Eno では、各惑星と太陽との距離がテープループの長さを決めます。"],
  vi:["Khiêu vũ: các hành tinh tạo ra từng phong cách thế nào", "Mỗi phong cách Khiêu vũ giờ giải thích trong Câu chuyện của nó vị thần nào chơi gì và phần nào của bầu trời quyết định: với Eno, khoảng cách của mỗi hành tinh tới Mặt Trời quyết định độ dài vòng băng của nó."],
  bg:["Танц: как планетите правят всеки стил", "Всеки стил в Танц вече обяснява в своята История кой бог какво свири и коя част от небето го определя: в Eno разстоянието на всяка планета до Слънцето определя дължината на лентовата ѝ примка."],
  pt:["Dança: como os planetas fazem cada estilo", "Cada estilo da Dança agora explica, na sua História, qual deus toca o quê e que parte do céu decide isso: no Eno, a distância de cada planeta ao Sol define o tamanho do seu laço de fita."],
  nn:["Dans: korleis planetane lagar kvar stil", "Kvar dansestil forklarar no i forteljinga si kva gud som spelar kva og kva på himmelen som avgjer det: i Eno avgjer avstanden frå kvar planet til sola lengda på bandsløyfa hans."],
  nb:["Dans: hvordan planetene lager hver stil", "Hver dansestil forklarer nå i fortellingen sin hvilken gud som spiller hva og hva på himmelen som avgjør det: i Eno avgjør avstanden fra hver planet til Solen lengden på båndsløyfen."]}},
 {id:'truer',d:'2026-11-15',s:'♮',go:{p:'index.html',a:'thinker:eriugena'},t:{
  en:["Truer to the thinkers", "Eriugena, Ptolemy, Macrobius and Newton now sound as they described. Eriugena’s intervals glide with each planet’s distance from the Sun, and Ptolemy’s tetrachords change genus with the planets’ speed, in the shades you choose. Macrobius’s stars sing highest, with Mercury and Venus in unison, and Newton’s notes follow his strings and weights."],
  pl:["Wierniej myślicielom", "Eriugena, Ptolemeusz, Makrobiusz i Newton brzmią teraz tak, jak to opisali. Interwały Eriugeny suną z odległością każdej planety od Słońca, a tetrachordy Ptolemeusza zmieniają rodzaj z prędkością planet, w odcieniach, które wybierzesz. Gwiazdy Makrobiusza śpiewają najwyżej, a Merkury i Wenus unisono, zaś dźwięki Newtona idą za jego strunami i ciężarami."],
  cy:["Yn fwy ffyddlon i’r meddylwyr", "Mae Eriugena, Ptolemi, Macrobius a Newton bellach yn swnio fel y’u disgrifiwyd ganddynt. Mae cyfyngau Eriugena’n llithro gyda phellter pob planed o’r Haul, ac mae tetracordau Ptolemi’n newid genws gyda chyflymder y planedau, yn y lliwiau a ddewiswch. Mae sêr Macrobius yn canu uchaf, gyda Mercher a Gwener yn unsain, ac mae nodau Newton yn dilyn ei dannau a’i bwysau."],
  de:["Treuer zu den Denkern", "Eriugena, Ptolemäus, Macrobius und Newton klingen jetzt so, wie sie es beschrieben haben. Eriugenas Intervalle gleiten mit dem Abstand jedes Planeten zur Sonne, und die Tetrachorde des Ptolemäus wechseln mit der Geschwindigkeit der Planeten das Tongeschlecht, in den Schattierungen, die du wählst. Die Sterne des Macrobius singen am höchsten, Merkur und Venus im Einklang, und Newtons Töne folgen seinen Saiten und Gewichten."],
  es:["Más fieles a los pensadores", "Eriúgena, Ptolomeo, Macrobio y Newton suenan ahora como ellos lo describieron. Los intervalos de Eriúgena se deslizan con la distancia de cada planeta al Sol, y los tetracordios de Ptolomeo cambian de género con la velocidad de los planetas, en los matices que elijas. Las estrellas de Macrobio cantan lo más agudo, con Mercurio y Venus al unísono, y las notas de Newton siguen sus cuerdas y sus pesos."],
  fr:["Plus fidèles aux penseurs", "Érigène, Ptolémée, Macrobe et Newton sonnent désormais comme ils l’ont décrit. Les intervalles d’Érigène glissent avec la distance de chaque planète au Soleil, et les tétracordes de Ptolémée changent de genre avec la vitesse des planètes, dans les nuances que vous choisissez. Les étoiles de Macrobe chantent le plus aigu, Mercure et Vénus à l’unisson, et les notes de Newton suivent ses cordes et ses poids."],
  it:["Più fedeli ai pensatori", "Eriugena, Tolomeo, Macrobio e Newton ora suonano come li descrissero. Gli intervalli di Eriugena scivolano con la distanza di ogni pianeta dal Sole, e i tetracordi di Tolomeo cambiano genere con la velocità dei pianeti, nelle sfumature che scegli. Le stelle di Macrobio cantano più in alto, con Mercurio e Venere all’unisono, e le note di Newton seguono le sue corde e i suoi pesi."],
  zh:["更忠实于思想家", "爱留根纳、托勒密、马克罗比乌斯和牛顿现在听起来就像他们所描述的那样。爱留根纳的音程随各行星与太阳的距离滑动，托勒密的四音音列随行星的速度改变音类，色调由你选择。马克罗比乌斯的恒星唱得最高，水星和金星齐唱，牛顿的音依照他的琴弦与重量。"],
  ja:["思想家にもっと忠実に", "エリウゲナ、プトレマイオス、マクロビウス、ニュートンが、彼ら自身の記述どおりに響くようになりました。エリウゲナの音程は各惑星と太陽との距離につれてすべり、プトレマイオスのテトラコルドは惑星の速さで類を変えます。色合いは選べます。マクロビウスの恒星は最も高く歌い、水星と金星は同じ音で歌い、ニュートンの音は彼の弦と重りに従います。"],
  vi:["Trung thành hơn với các nhà tư tưởng", "Eriugena, Ptolemy, Macrobius và Newton giờ vang lên đúng như họ mô tả. Các quãng của Eriugena trượt theo khoảng cách của từng hành tinh tới Mặt Trời, còn các tetrachord của Ptolemy đổi giống theo tốc độ của hành tinh, theo sắc thái bạn chọn. Các vì sao của Macrobius hát cao nhất, Sao Thủy và Sao Kim đồng âm, còn các nốt của Newton theo dây đàn và quả cân của ông."],
  bg:["По-верни на мислителите", "Ериугена, Птолемей, Макробий и Нютон вече звучат така, както са го описали. Интервалите на Ериугена се плъзгат с разстоянието на всяка планета до Слънцето, а тетрахордите на Птолемей сменят рода си със скоростта на планетите, в оттенъците, които избереш. Звездите на Макробий пеят най-високо, Меркурий и Венера – в унисон, а тоновете на Нютон следват неговите струни и тежести."],
  pt:["Mais fiéis aos pensadores", "Erígena, Ptolomeu, Macróbio e Newton agora soam como eles descreveram. Os intervalos de Erígena deslizam com a distância de cada planeta ao Sol, e os tetracordes de Ptolomeu mudam de gênero com a velocidade dos planetas, nos matizes que você escolher. As estrelas de Macróbio cantam mais agudo, com Mercúrio e Vênus em uníssono, e as notas de Newton seguem as cordas e os pesos dele."],
  nb:["Truere mot tenkerne", "Eriugena, Ptolemaios, Macrobius og Newton klinger nå slik de beskrev det. Eriugenas intervaller glir med hver planets avstand fra Solen, og Ptolemaios’ tetrakorder skifter tonekjønn med planetenes fart, i nyansene du velger. Macrobius’ stjerner synger høyest, med Merkur og Venus i unison, og Newtons toner følger strengene og loddene hans."],
  nn:["Truare mot tenkjarane", "Eriugena, Ptolemaios, Macrobius og Newton klingar no slik dei skildra det. Intervalla til Eriugena glir med avstanden frå kvar planet til Sola, og tetrakorda til Ptolemaios skiftar tonekjønn med farten til planetane, i nyansane du vel. Stjernene til Macrobius syng høgast, med Merkur og Venus i unison, og tonane til Newton følgjer strengjene og lodda hans."]}},
 {id:'modern',d:'2026-11-14b',s:'⚖',go:{p:'index.html',a:'thinker:newton'},t:{
  en:["Newton and Laplace", "Two new heavens in Modern science: Newton’s gravity heard as tension on a string, and the 4 : 2 : 1 resonance of Jupiter’s moons. In Sonification, hear Jimmy Carter’s Voyager message read aloud, and the Golden Record’s greetings with the spheres."],
  pl:["Newton i Laplace", "Dwa nowe nieba w Nauce współczesnej: grawitacja Newtona słyszana jak naciąg struny i rezonans 4 : 2 : 1 księżyców Jowisza. W Sonifikacji posłuchaj odczytanego przesłania Jimmy’ego Cartera z Voyagera i powitań ze Złotej płyty razem ze sferami."],
  cy:["Newton a Laplace", "Dwy nef newydd yn Gwyddoniaeth fodern: disgyrchiant Newton wedi’i glywed fel tyndra tant, a chyseinedd 4 : 2 : 1 lleuadau Iau. Yn Seineiddio, clywch neges Voyager Jimmy Carter wedi’i darllen yn uchel, a chyfarchion y Record Aur gyda’r sfferau."],
  de:["Newton und Laplace", "Zwei neue Himmel in Moderne Wissenschaft: Newtons Gravitation, gehört als Spannung einer Saite, und die 4 : 2 : 1-Resonanz der Jupitermonde. In Sonifikation hörst du Jimmy Carters Voyager-Botschaft vorgelesen und die Grüße der Golden Record mit den Sphären."],
  es:["Newton y Laplace", "Dos cielos nuevos en Ciencia moderna: la gravedad de Newton oída como la tensión de una cuerda y la resonancia 4 : 2 : 1 de las lunas de Júpiter. En Sonificación, escucha leído en voz alta el mensaje de Jimmy Carter en la Voyager, y los saludos del Disco de Oro con las esferas."],
  fr:["Newton et Laplace", "Deux nouveaux ciels dans Science moderne : la gravitation de Newton entendue comme la tension d’une corde, et la résonance 4 : 2 : 1 des lunes de Jupiter. Dans Sonification, écoutez le message de Jimmy Carter sur Voyager lu à voix haute, et les salutations du disque d’or avec les sphères."],
  it:["Newton e Laplace", "Due nuovi cieli in Scienza moderna: la gravità di Newton ascoltata come tensione di una corda e la risonanza 4 : 2 : 1 delle lune di Giove. In Sonificazione ascolta letto ad alta voce il messaggio di Jimmy Carter sulla Voyager, e i saluti del Disco d’oro con le sfere."],
  zh:["牛顿与拉普拉斯", "“现代科学”中新增两个天穹：被听作弦上张力的牛顿引力，以及木星卫星的 4 : 2 : 1 共振。在“声音化”中，聆听朗读出来的吉米·卡特旅行者号致辞，并伴着天球聆听金唱片的问候。"],
  ja:["ニュートンとラプラス", "「現代科学」に二つの新しい天が加わりました。弦の張力として聴くニュートンの重力と、木星の衛星の4 : 2 : 1の共鳴です。ソニフィケーションでは、ジミー・カーターのボイジャーのメッセージの朗読と、天球とともに聴くゴールデンレコードのあいさつもどうぞ。"],
  vi:["Newton và Laplace", "Hai bầu trời mới trong Khoa học hiện đại: lực hấp dẫn của Newton nghe như lực căng của dây đàn, và cộng hưởng 4 : 2 : 1 của các vệ tinh Sao Mộc. Trong Âm thanh hóa, hãy nghe thông điệp Voyager của Jimmy Carter được đọc to, và lời chào trên Đĩa vàng cùng các thiên cầu."],
  bg:["Нютон и Лаплас", "Две нови небеса в „Съвременна наука“: гравитацията на Нютон, чута като опън на струна, и резонансът 4 : 2 : 1 на спътниците на Юпитер. В „Сонификация“ чуй прочетено на глас посланието на Джими Картър от „Вояджър“ и поздравите от Златната плоча заедно със сферите."],
  pt:["Newton e Laplace", "Dois céus novos em Ciência moderna: a gravidade de Newton ouvida como a tensão de uma corda e a ressonância 4 : 2 : 1 das luas de Júpiter. Em Sonificação, ouça a mensagem de Jimmy Carter na Voyager lida em voz alta, e as saudações do Disco de Ouro com as esferas."],
  nb:["Newton og Laplace", "To nye himler i Moderne vitenskap: Newtons tyngdekraft hørt som strammingen i en streng, og 4 : 2 : 1-resonansen til Jupiters måner. I Sonifisering kan du høre Jimmy Carters Voyager-budskap lest høyt, og gullplatens hilsener sammen med sfærene."],
  nn:["Newton og Laplace", "To nye himlar i Moderne vitskap: tyngdekrafta til Newton høyrd som strekkinga i ein streng, og 4 : 2 : 1-resonansen til månane til Jupiter. I Sonifisering kan du høyre bodskapen frå Jimmy Carter på Voyager lesen høgt, og helsingane på gullplata saman med sfærane."]}},
 {id:'xmas',d:'2026-12-01',s:'✶',go:{p:'index.html',a:'thinker:bethlehem'},t:{
  en:["Christmas in the spheres", "Until 6 January: the Star of Bethlehem as astronomers have proposed it, and Christmas and Longest Night in Dance. Find them on the home page’s Christmas card."],
  pl:["Boże Narodzenie w sferach", "Do 6 stycznia: Gwiazda Betlejemska według hipotez astronomów oraz Boże Narodzenie i Najdłuższa noc w Tańcu. Znajdziesz je na świątecznej karcie strony głównej."],
  cy:["Nadolig yn y sfferau", "Hyd 6 Ionawr: Seren Bethlehem fel y’i cynigiwyd gan seryddwyr, a Nadolig a’r Noson Hiraf yn Dawns. Maen nhw ar gerdyn Nadolig y dudalen gartref."],
  de:["Weihnachten in den Sphären", "Bis 6. Januar: der Stern von Betlehem, wie Astronomen ihn erklärt haben, sowie Weihnachten und Längste Nacht im Tanz. Du findest sie auf der Weihnachtskarte der Startseite."],
  es:["Navidad en las esferas", "Hasta el 6 de enero: la estrella de Belén según los astrónomos, y Navidad y La noche más larga en Danza. Están en la tarjeta de Navidad de la página de inicio."],
  fr:["Noël dans les sphères", "Jusqu’au 6 janvier : l’étoile de Bethléem selon les astronomes, ainsi que Noël et La plus longue nuit dans Danse. Retrouvez-les sur la carte de Noël de l’accueil."],
  it:["Natale nelle sfere", "Fino al 6 gennaio: la stella di Betlemme secondo gli astronomi, e Natale e La notte più lunga in Danza. Li trovi nella scheda di Natale della pagina iniziale."],
  zh:["天球中的圣诞", "至1月6日：天文学家所提出的伯利恒之星，以及舞蹈中的“圣诞”和“最长的夜”。都在首页的圣诞卡片上。"],
  ja:["天球のクリスマス", "1月6日まで：天文学者が提案したベツレヘムの星、そして舞の「クリスマス」と「いちばん長い夜」。ホームのクリスマスのカードからどうぞ。"],
  vi:["Giáng sinh trong các thiên cầu", "Đến ngày 6 tháng 1: Ngôi sao Bết-lê-hem theo các nhà thiên văn, cùng Giáng sinh và Đêm dài nhất trong Vũ điệu. Tất cả ở thẻ Giáng sinh trên trang chủ."],
  bg:["Коледа в сферите", "До 6 януари: Витлеемската звезда според астрономите, както и Коледа и Най-дългата нощ в Танц. Ще ги намериш в коледната карта на началната страница."],
  pt:["Natal nas esferas", "Até 6 de janeiro: a estrela de Belém segundo os astrônomos, e Natal e A noite mais longa na Dança. Estão no cartão de Natal da página inicial."],
  nb:["Jul i sfærene", "Til 6. januar: Betlehemsstjernen slik astronomer har forklart den, og Jul og Den lengste natten i Dans. Du finner dem på julekortet på startsiden."],
  nn:["Jul i sfærane", "Til 6. januar: Betlehemsstjerna slik astronomar har forklart henne, og Jul og Den lengste natta i Dans. Du finn dei på julekortet på startsida."]}},
 {id:'ownsky',d:'2026-11-14',s:'⟲',go:{p:'index.html',a:'thinker:kepler'},t:{
  en:["The skies of their own time", "A new switch on each heaven’s card lets you hear the sky as it stood in the thinker’s or the tradition’s own day, such as Kepler’s on 15 May 1618. Dates before 1582 are now shown in the Julian calendar."],
  pl:["Niebo z ich własnych czasów", "Nowy przełącznik na karcie każdego nieba pozwala usłyszeć niebo takie, jakie było w czasach myśliciela lub tradycji, na przykład Keplera 15 maja 1618 roku. Daty sprzed 1582 roku są teraz podawane w kalendarzu juliańskim."],
  cy:["Awyr eu hoes eu hunain", "Mae switsh newydd ar gerdyn pob nef yn gadael i chi glywed yr awyr fel yr oedd yn nydd y meddyliwr neu’r traddodiad, fel awyr Kepler ar 15 Mai 1618. Mae dyddiadau cyn 1582 bellach yn y calendr Iwliaidd."],
  de:["Der Himmel ihrer eigenen Zeit", "Ein neuer Schalter auf der Karte jedes Himmels lässt dich den Himmel hören, wie er zur Zeit des Denkers oder der Tradition stand, etwa Keplers am 15. Mai 1618. Daten vor 1582 stehen jetzt im julianischen Kalender."],
  es:["El cielo de su propia época", "Un nuevo interruptor en la tarjeta de cada cielo te deja oír el cielo tal como estaba en la época del pensador o de la tradición, como el de Kepler el 15 de mayo de 1618. Las fechas anteriores a 1582 se muestran ahora en el calendario juliano."],
  fr:["Le ciel de leur propre époque", "Un nouvel interrupteur sur la carte de chaque ciel vous fait entendre le ciel tel qu’il était à l’époque du penseur ou de la tradition, comme celui de Kepler le 15 mai 1618. Les dates antérieures à 1582 sont désormais données dans le calendrier julien."],
  it:["Il cielo del loro tempo", "Un nuovo interruttore nella scheda di ogni cielo ti fa sentire il cielo com’era al tempo del pensatore o della tradizione, come quello di Keplero il 15 maggio 1618. Le date prima del 1582 ora sono nel calendario giuliano."],
  zh:["他们那个时代的天空", "每重天穹的卡片上新增一个开关，让你听到思想家或传统所处时代的天空，例如开普勒1618年5月15日的天空。1582年以前的日期现在以儒略历显示。"],
  ja:["その人たちの時代の空", "各天空のカードに新しいスイッチがつき、思想家や伝統の時代の空を聴けるようになりました。たとえば1618年5月15日のケプラーの空です。1582年より前の日付はユリウス暦で表示されます。"],
  vi:["Bầu trời của thời họ", "Một công tắc mới trên thẻ của mỗi bầu trời cho bạn nghe bầu trời như nó từng ở thời của nhà tư tưởng hay truyền thống ấy, như bầu trời của Kepler ngày 15 tháng 5 năm 1618. Các ngày trước năm 1582 giờ được ghi theo lịch Julius."],
  bg:["Небето от тяхното време", "Нов превключвател в картата на всяко небе ти позволява да чуеш небето такова, каквото е било по времето на мислителя или традицията, например това на Кеплер на 15 май 1618 г. Датите преди 1582 г. вече са по юлианския календар."],
  pt:["O céu da época deles", "Um novo botão no cartão de cada céu deixa você ouvir o céu como ele estava na época do pensador ou da tradição, como o de Kepler em 15 de maio de 1618. As datas anteriores a 1582 agora aparecem no calendário juliano."],
  nb:["Himmelen fra deres egen tid", "En ny bryter på kortet til hver himmel lar deg høre himmelen slik den sto på tenkerens eller tradisjonens tid, som Keplers 15. mai 1618. Datoer før 1582 vises nå i den julianske kalenderen."],
  nn:["Himmelen frå deira eiga tid", "Ein ny brytar på kortet til kvar himmel lèt deg høyre himmelen slik han stod på tida til tenkjaren eller tradisjonen, som Keplers 15. mai 1618. Datoar før 1582 blir no viste i den julianske kalenderen."]}},
 {id:'storysound',d:'2026-11-13b',s:'❧',go:{p:'index.html',a:'thinker:plato'},t:{
  en:["Story: how it sounds", "The dial’s Story now opens with what you hear, and Dance has a Story for every style."],
  pl:["Opowieść: jak to brzmi", "Opowieść na tarczy zaczyna się teraz od tego, co słychać, a Taniec ma Opowieść dla każdego stylu."],
  cy:["Stori: sut mae’n swnio", "Mae Stori’r deial bellach yn agor gyda’r hyn a glywch, ac mae gan Dawns Stori i bob arddull."],
  de:["Geschichte: wie es klingt", "Die Geschichte auf der Scheibe beginnt jetzt mit dem, was du hörst, und im Tanz hat jeder Stil seine Geschichte."],
  es:["Historia: cómo suena", "La Historia del dial empieza ahora por lo que oyes, y Danza tiene una Historia para cada estilo."],
  fr:["Récit : comment ça sonne", "Le Récit du cadran commence désormais par ce que vous entendez, et Danse a un Récit pour chaque style."],
  it:["Racconto: come suona", "Il Racconto del quadrante ora si apre con ciò che senti, e Danza ha un Racconto per ogni stile."],
  zh:["故事：它如何发声", "表盘上的“故事”现在先讲你听到的声音，舞蹈中的每种风格也都有了自己的“故事”。"],
  ja:["物語：どう響くか", "ダイヤルの物語は聞こえる音から始まるようになり、舞ではどのスタイルにも物語がつきました。"],
  vi:["Câu chuyện: nghe ra sao", "Câu chuyện trên mặt số giờ mở đầu bằng những gì bạn nghe, và Vũ điệu có Câu chuyện cho mọi phong cách."],
  bg:["История: как звучи", "Историята на циферблата вече започва с това, което чуваш, а Танц има История за всеки стил."],
  pt:["História: como soa", "A História do mostrador agora começa pelo que você ouve, e a Dança tem uma História para cada estilo."],
  nb:["Fortelling: hvordan det høres ut", "Fortellingen på skiven begynner nå med det du hører, og Dans har en fortelling for hver stil."],
  nn:["Forteljing: korleis det høyrest ut", "Forteljinga på skiva byrjar no med det du høyrer, og Dans har ei forteljing for kvar stil."]}},
 {id:'medrow',d:'2026-11-13',s:'∿',go:{p:'dance.html',a:'style:drone'},t:{
  en:["A meditative row in Dance", "Three new calm styles: Drone, Singing bowls and Lo-fi chill."],
  pl:["Medytacyjny rząd w Tańcu", "Trzy nowe spokojne style: Dron, Misy dźwiękowe i Lo-fi chill."],
  cy:["Rhes fyfyriol yn Dawns", "Tair arddull dawel newydd: Drôn, Powlenni canu a Lo-fi hamddenol."],
  de:["Eine meditative Reihe im Tanz", "Drei neue ruhige Stile: Drone, Klangschalen und Lo-fi chill."],
  es:["Una fila meditativa en Danza", "Tres estilos tranquilos nuevos: Drone, Cuencos cantores y Lo-fi chill."],
  fr:["Une rangée méditative dans Danse", "Trois nouveaux styles paisibles : Bourdon, Bols chantants et Lo-fi chill."],
  it:["Una fila meditativa in Danza", "Tre nuovi stili tranquilli: Bordone, Campane tibetane e Lo-fi chill."],
  zh:["舞蹈中的冥想一栏", "三种新的宁静风格：持续音、颂钵和 Lo-fi 放松。"],
  ja:["舞に瞑想の列", "静かな新スタイルが三つ：ドローン、シンギングボウル、ローファイ。"],
  vi:["Hàng thiền trong Vũ điệu", "Ba phong cách êm dịu mới: Drone, Chuông xoay và Lo-fi thư giãn."],
  bg:["Медитативен ред в Танц", "Три нови спокойни стила: Дроун, Пеещи купи и Лоу-фай."],
  pt:["Uma fileira meditativa na Dança", "Três estilos calmos novos: Drone, Taças tibetanas e Lo-fi chill."],
  nb:["En meditativ rad i Dans", "Tre nye rolige stiler: Drone, Klangskåler og Lo-fi chill."],
  nn:["Ei meditativ rad i Dans", "Tre nye rolege stilar: Drone, Klangskåler og Lo-fi chill."]}},
 {id:'settings',d:'2026-11-13',s:'≡',t:{
  en:["Settings in every world", "The gear in every world’s row opens the sound quality and the language."],
  pl:["Ustawienia w każdym świecie", "Zębatka w rzędzie każdego świata otwiera jakość dźwięku i język."],
  cy:["Gosodiadau ym mhob byd", "Mae’r olwyn gocos yn rhes pob byd yn agor ansawdd y sain a’r iaith."],
  de:["Einstellungen in jeder Welt", "Das Zahnrad in der Leiste jeder Welt öffnet Klangqualität und Sprache."],
  es:["Ajustes en cada mundo", "El engranaje de la fila de cada mundo abre la calidad de sonido y el idioma."],
  fr:["Les réglages dans chaque monde", "La roue dentée de la rangée de chaque monde ouvre la qualité du son et la langue."],
  it:["Impostazioni in ogni mondo", "L’ingranaggio nella fila di ogni mondo apre la qualità del suono e la lingua."],
  zh:["每个世界都有设置", "每个世界那一行里的齿轮可打开音质和语言设置。"],
  ja:["どの世界にも設定", "各世界の列にある歯車から、音質と言語を変えられます。"],
  vi:["Cài đặt ở mọi thế giới", "Bánh răng trong hàng của mỗi thế giới mở chất lượng âm thanh và ngôn ngữ."],
  bg:["Настройки във всеки свят", "Зъбното колело в реда на всеки свят отваря качеството на звука и езика."],
  pt:["Configurações em cada mundo", "A engrenagem na fileira de cada mundo abre a qualidade do som e o idioma."],
  nb:["Innstillinger i hver verden", "Tannhjulet i raden til hver verden åpner lydkvalitet og språk."],
  nn:["Innstillingar i kvar verd", "Tannhjulet i rada til kvar verd opnar lydkvalitet og språk."]}},
 {id:'fbplay',d:'2026-11-13',s:'✎',t:{
  en:["Clearer feedback", "The Feedback button is labelled on phones, and in the Google Play app it can also leave feedback on Google Play."],
  pl:["Wyraźniejsze opinie", "Przycisk Opinia ma podpis na telefonach, a w aplikacji z Google Play można też zostawić opinię w Google Play."],
  cy:["Adborth cliriach", "Mae label ar y botwm Adborth ar ffonau, ac yn ap Google Play gallwch hefyd adael adborth ar Google Play."],
  de:["Klareres Feedback", "Der Feedback-Knopf ist auf Handys beschriftet, und in der Google-Play-App kannst du auch auf Google Play Feedback geben."],
  es:["Comentarios más claros", "El botón Comentarios lleva su nombre en el móvil y, en la app de Google Play, también puedes opinar en Google Play."],
  fr:["Un avis plus simple", "Le bouton Avis porte son nom sur téléphone, et dans l’appli Google Play vous pouvez aussi laisser un avis sur Google Play."],
  it:["Pareri più chiari", "Il pulsante Parere ha la sua etichetta sui telefoni e, nell’app di Google Play, puoi lasciare un parere anche su Google Play."],
  zh:["更清楚的反馈", "手机上的“反馈”按钮现在带有文字；在 Google Play 应用中，还可以在 Google Play 上留下反馈。"],
  ja:["わかりやすくなったフィードバック", "スマートフォンでは「フィードバック」ボタンに文字が付き、Google Play アプリでは Google Play にもフィードバックを残せます。"],
  vi:["Góp ý rõ ràng hơn", "Nút Góp ý có nhãn trên điện thoại, và trong ứng dụng Google Play bạn cũng có thể góp ý trên Google Play."],
  bg:["По-ясен отзив", "Бутонът „Отзив“ вече има надпис на телефона, а в приложението от Google Play можеш да оставиш отзив и в Google Play."],
  pt:["Comentários mais claros", "O botão Comentários tem nome no celular, e no app do Google Play você também pode deixar sua opinião no Google Play."],
  nb:["Tydeligere tilbakemelding", "Tilbakemelding-knappen har tekst på telefoner, og i Google Play-appen kan du også gi tilbakemelding på Google Play."],
  nn:["Tydelegare tilbakemelding", "Tilbakemelding-knappen har tekst på telefonar, og i Google Play-appen kan du òg gi tilbakemelding på Google Play."]}},
 {id:'tourmoons',d:'2026-11-13',s:'☾',t:{
  en:["A tour stop at the moons", "The tour now stops at Jupiter’s and Saturn’s moons."],
  pl:["Przystanek przy księżycach", "Wycieczka zatrzymuje się teraz przy księżycach Jowisza i Saturna."],
  cy:["Arhosfan wrth y lleuadau", "Mae’r daith bellach yn aros wrth leuadau Iau a Sadwrn."],
  de:["Ein Halt bei den Monden", "Die Tour hält jetzt bei den Monden von Jupiter und Saturn."],
  es:["Una parada en las lunas", "La visita guiada se detiene ahora en las lunas de Júpiter y Saturno."],
  fr:["Une étape aux lunes", "La visite s’arrête désormais aux lunes de Jupiter et de Saturne."],
  it:["Una tappa alle lune", "Il tour ora si ferma alle lune di Giove e di Saturno."],
  zh:["导览新增卫星一站", "导览现在会在木星和土星的卫星处停留。"],
  ja:["ツアーに衛星の立ち寄り", "ツアーが木星と土星の衛星に立ち寄るようになりました。"],
  vi:["Điểm dừng ở các mặt trăng", "Chuyến tham quan giờ dừng lại ở các mặt trăng của Sao Mộc và Sao Thổ."],
  bg:["Спирка при луните", "Обиколката вече спира при луните на Юпитер и Сатурн."],
  pt:["Uma parada nas luas", "O tour agora para nas luas de Júpiter e Saturno."],
  nb:["Et stopp ved månene", "Omvisningen stopper nå ved månene til Jupiter og Saturn."],
  nn:["Eit stopp ved månane", "Omvisinga stoppar no ved månane til Jupiter og Saturn."]}},
 {id:'milkyway',d:'2026-11-13',s:'✧',go:{p:'home.html'},t:{
  en:["The Milky Way behind the home page and Dance", "ESA’s sky from Gaia and Planck, with Euclid’s new map as a switch."],
  pl:["Droga Mleczna za stroną główną i Tańcem", "Niebo ESA z Gai i Plancka, a nowa mapa Euclida jako przełącznik."],
  cy:["Y Llwybr Llaethog y tu ôl i’r dudalen gartref a Dawns", "Awyr ESA o Gaia a Planck, gyda map newydd Euclid fel switsh."],
  de:["Die Milchstraße hinter Startseite und Tanz", "Der Himmel von ESAs Gaia und Planck, mit Euclids neuer Karte als Schalter."],
  es:["La Vía Láctea tras el inicio y Danza", "El cielo de Gaia y Planck de la ESA, con el nuevo mapa de Euclid como interruptor."],
  fr:["La Voie lactée derrière l’accueil et Danse", "Le ciel de Gaia et Planck de l’ESA, avec la nouvelle carte d’Euclid en option."],
  it:["La Via Lattea dietro la pagina iniziale e Danza", "Il cielo di Gaia e Planck dell’ESA, con la nuova mappa di Euclid come interruttore."],
  zh:["主页和舞蹈背后的银河", "欧空局 Gaia 与 Planck 的星空，并可开关 Euclid 的新地图。"],
  ja:["ホームと舞の背景に天の川", "ESA の Gaia と Planck による星空。Euclid の新しい地図もスイッチで重ねられます。"],
  vi:["Dải Ngân Hà sau trang chủ và Vũ điệu", "Bầu trời từ Gaia và Planck của ESA, với bản đồ mới của Euclid bật bằng công tắc."],
  bg:["Млечният път зад началната страница и Танц", "Небето на ESA от Gaia и Planck, с новата карта на Euclid като превключвател."],
  pt:["A Via Láctea atrás da página inicial e da Dança", "O céu do Gaia e do Planck, da ESA, com o novo mapa do Euclid num botão."],
  nb:["Melkeveien bak startsiden og Dans", "Himmelen fra ESAs Gaia og Planck, med Euclids nye kart som en bryter."],
  nn:["Mjølkevegen bak startsida og Dans", "Himmelen frå Gaia og Planck til ESA, med det nye kartet til Euclid som ein brytar."]}},
 {id:'screenoff',d:'2026-11-13',s:'♪',t:{
  en:["Smoother sound with the screen off", "The music keeps time when the screen goes off, and the heavens carry only the voices you can hear."],
  pl:["Płynniejszy dźwięk przy wyłączonym ekranie", "Muzyka trzyma tempo, gdy ekran gaśnie, a niebiosa niosą tylko głosy, które słychać."],
  cy:["Sain lyfnach gyda’r sgrin i ffwrdd", "Mae’r gerddoriaeth yn cadw amser pan fydd y sgrin yn diffodd, a’r nefoedd yn cario dim ond y lleisiau y gallwch eu clywed."],
  de:["Flüssigerer Klang bei ausgeschaltetem Bildschirm", "Die Musik hält den Takt, wenn der Bildschirm ausgeht, und die Himmel tragen nur die Stimmen, die man hört."],
  es:["Sonido más fluido con la pantalla apagada", "La música mantiene el tiempo cuando se apaga la pantalla, y los cielos llevan solo las voces que se oyen."],
  fr:["Un son plus fluide écran éteint", "La musique garde le tempo quand l’écran s’éteint, et les cieux ne portent que les voix que l’on entend."],
  it:["Suono più fluido a schermo spento", "La musica tiene il tempo quando lo schermo si spegne, e i cieli portano solo le voci che si sentono."],
  zh:["关屏时声音更流畅", "屏幕关闭时音乐依然准时，天空只承载你能听到的声音。"],
  ja:["画面オフでもなめらかな音", "画面が消えても音楽はテンポを保ち、天空は聞こえる声だけを奏でます。"],
  vi:["Âm thanh mượt hơn khi tắt màn hình", "Nhạc vẫn giữ nhịp khi màn hình tắt, và các bầu trời chỉ mang những giọng bạn nghe được."],
  bg:["По-плавен звук при изключен екран", "Музиката държи темпото, когато екранът изгасне, а небесата носят само гласовете, които се чуват."],
  pt:["Som mais suave com a tela apagada", "A música mantém o tempo quando a tela apaga, e os céus levam só as vozes que dá para ouvir."],
  nb:["Jevnere lyd med skjermen av", "Musikken holder takten når skjermen slukker, og himlene bærer bare stemmene du kan høre."],
  nn:["Jamnare lyd med skjermen av", "Musikken held takta når skjermen sloknar, og himlane ber berre stemmene du kan høyre."]}},
 {id:'home',d:'2026-11-12',s:'⌂',go:{p:'home.html'},t:{
  en:["A new home page", "Start from one page: choose a thinker’s heaven, a world tradition, or dance."],
  pl:["Nowa strona główna", "Zacznij z jednej strony: wybierz niebo myśliciela, tradycję świata albo taniec."],
  cy:["Tudalen gartref newydd", "Dechreuwch o un dudalen: dewiswch nefoedd meddyliwr, traddodiad o’r byd, neu ddawns."],
  de:["Eine neue Startseite", "Starte auf einer Seite: wähle den Himmel eines Denkers, eine Tradition der Welt oder den Tanz."],
  es:["Una nueva página de inicio", "Empieza desde una sola página: elige el cielo de un pensador, una tradición del mundo o el baile."],
  fr:["Une nouvelle page d’accueil", "Tout part d’une seule page : choisissez le ciel d’un penseur, une tradition du monde ou la danse."],
  it:["Una nuova pagina iniziale", "Parti da una sola pagina: scegli il cielo di un pensatore, una tradizione del mondo o la danza."],
  zh:["全新的主页", "从一个页面开始：选择一位思想家的天空、一种世界传统，或是舞蹈。"],
  ja:["新しいホームページ", "ひとつのページから始めましょう。思想家の天空、世界の伝統、または舞を選べます。"],
  vi:["Trang chủ mới", "Bắt đầu từ một trang: chọn bầu trời của một nhà tư tưởng, một truyền thống thế giới, hoặc khiêu vũ."],
  bg:["Нова начална страница", "Започни от една страница: избери небето на мислител, световна традиция или танц."],
  pt:["Uma nova página inicial", "Comece por uma só página: escolha o céu de um pensador, uma tradição do mundo ou a dança."],
  nb:["En ny startside", "Begynn fra én side: velg en tenkers himmel, en tradisjon fra verden eller dans."],
  nn:["Ei ny startside", "Byrj frå éi side: vel himmelen til ein tenkjar, ein tradisjon frå verda eller dans."]}},
 {id:'feedback',d:'2026-11-12',s:'✉',t:{
  en:["Send feedback", "Ideas or problems? The new Send feedback button, in the menu and at the foot of every page, emails me directly."],
  pl:["Wyślij opinię", "Pomysły lub problemy? Nowy przycisk Wyślij opinię, w menu i na dole każdej strony, wysyła mi e-mail."],
  cy:["Anfon adborth", "Syniadau neu broblemau? Mae’r botwm newydd Anfon adborth, yn y ddewislen ac ar waelod pob tudalen, yn anfon e-bost ataf yn syth."],
  de:["Feedback senden", "Ideen oder Probleme? Der neue Knopf Feedback senden, im Menü und unten auf jeder Seite, schickt mir direkt eine E-Mail."],
  es:["Enviar comentarios", "¿Ideas o problemas? El nuevo botón Enviar comentarios, en el menú y al pie de cada página, me envía un correo directamente."],
  fr:["Envoyer un avis", "Des idées, un problème ? Le nouveau bouton Envoyer un avis, dans le menu et en bas de chaque page, m’envoie directement un e-mail."],
  it:["Invia un parere", "Idee o problemi? Il nuovo pulsante Invia un parere, nel menu e in fondo a ogni pagina, mi manda subito un’email."],
  zh:["发送反馈", "有想法或遇到问题？新的“发送反馈”按钮位于菜单和每个页面底部，可直接给我发邮件。"],
  ja:["フィードバックを送る", "アイデアや不具合は？メニューと各ページの下にある新しい「フィードバックを送る」ボタンから、作者に直接メールできます。"],
  vi:["Gửi góp ý", "Có ý tưởng hay gặp lỗi? Nút Gửi góp ý mới, trong menu và ở cuối mỗi trang, gửi email thẳng cho tôi."],
  bg:["Изпрати отзив", "Идеи или проблеми? Новият бутон „Изпрати отзив“, в менюто и в долната част на всяка страница, ми изпраща имейл направо."],
  pt:["Enviar comentários", "Ideias ou problemas? O novo botão Enviar comentários, no menu e no rodapé de cada página, me manda um e-mail direto."],
  nb:["Send tilbakemelding", "Ideer eller problemer? Den nye knappen Send tilbakemelding, i menyen og nederst på hver side, sender meg en e-post direkte."],
  nn:["Send tilbakemelding", "Idear eller problem? Den nye knappen Send tilbakemelding, i menyen og nedst på kvar side, sender meg ein e-post direkte."]}},
 {id:'leansound',d:'2026-11-12',s:'♫',t:{
  en:["Lighter sound for older phones", "The heavens now play on a new, lighter sound engine: far less work for the phone, so older phones sing smoothly."],
  pl:["Lżejszy dźwięk na starsze telefony", "Niebiosa grają teraz na nowym, lżejszym silniku dźwięku: dużo mniej pracy dla telefonu, więc starsze telefony śpiewają płynnie."],
  cy:["Sain ysgafnach i ffonau hŷn", "Mae’r nefoedd bellach yn canu ar beiriant sain newydd, ysgafnach: llawer llai o waith i’r ffôn, felly mae ffonau hŷn yn canu’n llyfn."],
  de:["Leichterer Klang für ältere Handys", "Die Himmel spielen jetzt auf einer neuen, leichteren Klang-Engine: viel weniger Arbeit für das Handy, so singen auch ältere Handys flüssig."],
  es:["Sonido más ligero para móviles antiguos", "Los cielos suenan ahora con un motor de sonido nuevo y más ligero: mucho menos trabajo para el móvil, así los más antiguos cantan con fluidez."],
  fr:["Un son plus léger pour les anciens téléphones", "Les cieux jouent désormais sur un nouveau moteur sonore, plus léger : beaucoup moins de travail pour le téléphone, et les anciens modèles chantent sans à-coups."],
  it:["Suono più leggero per i telefoni meno recenti", "I cieli suonano ora con un nuovo motore audio più leggero: molto meno lavoro per il telefono, così anche quelli meno recenti cantano fluidi."],
  zh:["更轻的声音，适合旧手机", "天空现在由一个更轻的新声音引擎演奏：手机的负担小得多，旧手机也能流畅歌唱。"],
  ja:["古いスマートフォンにも軽いサウンド", "天空は新しい軽量サウンドエンジンで鳴るようになりました。端末の負担が大きく減り、古いスマートフォンでもなめらかに歌います。"],
  vi:["Âm thanh nhẹ hơn cho điện thoại cũ", "Các bầu trời giờ phát bằng bộ máy âm thanh mới, nhẹ hơn: điện thoại đỡ vất vả hơn nhiều, nên máy cũ cũng hát mượt mà."],
  bg:["По-лек звук за по-стари телефони", "Небесата вече звучат с нов, по-лек звуков двигател: много по-малко работа за телефона, така че и по-старите пеят плавно."],
  pt:["Som mais leve para celulares antigos", "Os céus agora tocam num motor de som novo e mais leve: muito menos trabalho para o celular, e os mais antigos cantam sem engasgos."],
  nb:["Lettere lyd for eldre telefoner", "Himlene spiller nå på en ny, lettere lydmotor: mye mindre arbeid for telefonen, så eldre telefoner synger jevnt."],
  nn:["Lettare lyd for eldre telefonar", "Himlane spelar no på ein ny, lettare lydmotor: mykje mindre arbeid for telefonen, så eldre telefonar syng jamt."]}},
 {id:'skysound',d:'2026-11-04',s:'♪',go:{p:'weather.html'},t:{
  en:["The planets and stars sing over the weather", "On the weather page the planets above your horizon now hold a soft chord, each from its own place in the sky, louder as it climbs and as night falls; on a clear night the real stars glint one by one, each flashing in the sky as it rings, the bluer ones higher. Set their levels in the mixer: The planets, and Iris and the stars."],
  pl:["Planety i gwiazdy śpiewają nad pogodą", "Na stronie Pogoda planety nad horyzontem trzymają teraz cichy akord, każda ze swojego miejsca na niebie, głośniejszy, gdy się wznoszą i gdy zapada noc; w pogodną noc prawdziwe gwiazdy migoczą jedna po drugiej, każda błyska na niebie, gdy dzwoni, a bardziej niebieskie brzmią wyżej. Ustaw ich głośność w mikserze: Planety oraz Iris i gwiazdy."],
  cy:["Mae’r planedau a’r sêr yn canu dros y tywydd", "Ar dudalen y Tywydd mae’r planedau uwchlaw’ch gorwel bellach yn dal cord meddal, pob un o’i lle ei hun yn yr awyr, yn cryfhau wrth iddi ddringo ac wrth i’r nos gau; ar noson glir mae’r sêr go iawn yn disgleirio fesul un, pob un yn fflachio yn yr awyr wrth iddi ganu, a’r rhai glasach yn uwch. Gosodwch eu lefelau yn y cymysgydd: Y planedau, ac Iris a’r sêr."],
  de:["Planeten und Sterne singen über dem Wetter", "Auf der Wetterseite halten die Planeten über deinem Horizont jetzt einen leisen Akkord, jeder von seinem eigenen Platz am Himmel, lauter, je höher er steigt und je tiefer die Nacht wird; in einer klaren Nacht funkeln die echten Sterne einzeln, jeder blitzt am Himmel auf, wenn er erklingt, die bläulicheren höher. Stell ihre Lautstärke im Mixer ein: Die Planeten sowie Iris und die Sterne."],
  es:["Los planetas y las estrellas cantan sobre el tiempo", "En la página del Tiempo, los planetas sobre tu horizonte mantienen ahora un acorde suave, cada uno desde su lugar en el cielo, más fuerte a medida que asciende y cae la noche; en una noche despejada las estrellas reales centellean una a una, cada una destella en el cielo al sonar, las más azules más agudas. Ajusta sus niveles en el mezclador: Los planetas e Iris y las estrellas."],
  fr:["Les planètes et les étoiles chantent sur la météo", "Sur la page Météo, les planètes au-dessus de votre horizon tiennent désormais un accord doux, chacune depuis sa place dans le ciel, plus fort à mesure qu’elle monte et que la nuit tombe ; par nuit claire, les vraies étoiles scintillent une à une, chacune s’allumant dans le ciel quand elle sonne, les plus bleues plus haut. Réglez leur niveau dans le mixeur : Les planètes, et Iris et les étoiles."],
  it:["I pianeti e le stelle cantano sul meteo", "Nella pagina Meteo i pianeti sopra il tuo orizzonte tengono ora un accordo morbido, ciascuno dal proprio posto nel cielo, più forte man mano che sale e cala la notte; in una notte limpida le stelle vere scintillano una a una, ciascuna lampeggia nel cielo mentre suona, quelle più azzurre più acute. Regola i loro livelli nel mixer: I pianeti, e Iride e le stelle."],
  zh:["行星与群星在天气之上歌唱", "在天气页面，你地平线以上的行星现在会持着一个轻柔的和弦，各自来自天空中自己的位置，升得越高、夜色越深就越响；晴朗的夜晚，真实的星星会一颗一颗地闪烁，鸣响时各自在天空中闪光，偏蓝的音更高。可在混音器中调节它们的音量：“行星”以及“伊里斯与群星”。"],
  ja:["惑星と星が天気の上で歌う", "天気ページでは、地平線の上の惑星がやわらかな和音を奏でるようになりました。それぞれ空の自分の位置から、高く昇るほど、夜が深まるほど大きく響きます。晴れた夜には本物の星が一つずつきらめき、鳴るたびに空で光り、青い星ほど高く鳴ります。音量はミキサーで調整できます。「惑星」と「イリスと星々」です。"],
  vi:["Các hành tinh và vì sao hát trên thời tiết", "Trên trang Thời tiết, các hành tinh phía trên đường chân trời giờ giữ một hợp âm nhẹ, mỗi hành tinh từ chỗ riêng của nó trên bầu trời, to hơn khi lên cao và khi đêm xuống; vào đêm quang đãng, các vì sao thật lấp lánh từng ngôi một, mỗi ngôi lóe sáng trên bầu trời khi ngân, những ngôi xanh hơn thì cao hơn. Chỉnh mức của chúng trong bộ trộn âm: Các hành tinh, và Iris và các vì sao."],
  bg:["Планетите и звездите пеят над времето", "На страницата Времето планетите над хоризонта ти вече държат тих акорд, всяка от собственото си място в небето, по-силно, колкото по-високо се издига и колкото повече пада нощта; в ясна нощ истинските звезди блещукат една по една, всяка проблясва в небето, докато звъни, а по-сините са по-високи. Нагласи силата им в миксера: Планетите, и Ирида и звездите."],
  pt:["Planetas e estrelas cantam sobre o tempo", "Na página do Tempo, os planetas acima do seu horizonte agora sustentam um acorde suave, cada um do seu lugar no céu, mais forte conforme sobe e a noite cai; numa noite limpa, as estrelas de verdade cintilam uma a uma, cada uma piscando no céu ao soar, as mais azuladas mais agudas. Ajuste o volume delas no mixer: Os planetas e Íris e as estrelas."],
  nb:["Planetene og stjernene synger over været", "På Vær-siden holder planetene over horisonten din nå en myk akkord, hver fra sin egen plass på himmelen, sterkere jo høyere den stiger og jo mørkere natten blir; på en klar natt glitrer de ekte stjernene én etter én, hver blinker på himmelen mens den ringer, de blåere høyere. Still inn nivåene i mikseren: Planetene, og Iris og stjernene."],
  nn:["Planetane og stjernene syng over vêret", "På Vêr-sida held planetane over horisonten din no ein mjuk akkord, kvar frå sin eigen plass på himmelen, sterkare jo høgare han stig og jo mørkare natta blir; på ei klar natt glitrar dei ekte stjernene ei etter ei, kvar stjerne blinkar på himmelen medan ho ringjer, dei blåare høgare. Still inn nivåa i mikseren: Planetane, og Iris og stjernene."]}},
 {id:'wxsky',d:'2026-11-03b',s:'◎',go:{p:'weather.html'},t:{
  en:["The weather’s sky turns with you", "On the Weather page the sky now turns as you turn your phone, a Lines button shows or hides the alignment lines, and a tap on a star or planet flies you there."],
  pl:["Niebo pogody obraca się z tobą", "Na stronie Pogoda niebo obraca się razem z telefonem, przycisk Linie pokazuje lub ukrywa linie ustawień, a dotknięcie gwiazdy lub planety zabiera cię tam w locie."],
  cy:["Awyr y tywydd yn troi gyda chi", "Ar dudalen y Tywydd mae’r awyr bellach yn troi wrth i chi droi’ch ffôn, mae botwm Llinellau yn dangos neu’n cuddio’r llinellau aliniad, ac mae tapio seren neu blaned yn eich hedfan yno."],
  de:["Der Wetterhimmel dreht sich mit dir", "Auf der Wetterseite dreht sich der Himmel jetzt mit deinem Handy, die Schaltfläche Linien blendet die Ausrichtungslinien ein oder aus, und ein Tipp auf einen Stern oder Planeten fliegt dich dorthin."],
  es:["El cielo del tiempo gira contigo", "En la página del Tiempo el cielo gira ahora al girar el móvil, el botón Líneas muestra u oculta las líneas de alineación y al tocar una estrella o un planeta vuelas hasta allí."],
  fr:["Le ciel de la météo tourne avec vous", "Sur la page Météo, le ciel tourne désormais avec votre téléphone, le bouton Lignes affiche ou masque les lignes d’alignement, et toucher une étoile ou une planète vous y emmène en vol."],
  it:["Il cielo del meteo gira con te", "Nella pagina Meteo il cielo ora gira insieme al telefono, il pulsante Linee mostra o nasconde le linee di allineamento e toccando una stella o un pianeta ci voli."],
  zh:["天气页的天空随你转动", "在天气页面，天空现在会随手机转动；“连线”按钮可显示或隐藏对准线；轻点一颗恒星或行星即可飞往那里。"],
  ja:["天気の空があなたと一緒に回る", "天気ページの空がスマホの向きに合わせて回るようになりました。「線」ボタンで配置の線を表示・非表示にでき、星や惑星をタップするとそこへ飛べます。"],
  vi:["Bầu trời thời tiết xoay theo bạn", "Trên trang Thời tiết, bầu trời giờ xoay theo điện thoại, nút Đường bật hoặc tắt các đường thẳng hàng, và chạm vào một ngôi sao hay hành tinh sẽ đưa bạn bay đến đó."],
  bg:["Небето на времето се върти с теб", "На страницата Времето небето вече се върти, докато въртиш телефона, бутонът Линии показва или скрива линиите на подравняване, а докосване на звезда или планета те отвежда дотам."],
  pt:["O céu do tempo gira com você", "Na página do Tempo o céu agora gira quando você vira o celular, o botão Linhas mostra ou esconde as linhas de alinhamento e um toque numa estrela ou planeta leva você voando até lá."],
  nb:["Værhimmelen snur seg med deg", "På Vær-siden snur himmelen seg nå når du snur telefonen, Linjer-knappen viser eller skjuler linjene, og et trykk på en stjerne eller planet flyr deg dit."],
  nn:["Vêrhimmelen snur seg med deg", "På Vêr-sida snur himmelen seg no når du snur telefonen, Linjer-knappen viser eller gøymer linjene, og eit trykk på ei stjerne eller ein planet flyg deg dit."]}},
 {id:'craft',d:'2026-11-03',s:'◇',go:{p:'index.html',a:'craft:voyager1'},t:{
  en:["Spacecraft among the spheres", "Twenty of our envoys join the sky on their real paths, from Sputnik to Voyager. Stand on one to hear the spheres from where it is, and hear its own voice: its radio, and what its instruments heard."],
  pl:["Sondy wśród sfer", "Dwadzieścia naszych wysłanników dołącza do nieba na swoich prawdziwych trasach, od Sputnika po Voyagera. Stań na jednym, by usłyszeć sfery z jego miejsca, i posłuchaj jego własnego głosu: radia i tego, co usłyszały jego instrumenty."],
  cy:["Llongau gofod ymhlith y sfferau", "Mae ugain o’n cenhadon yn ymuno â’r awyr ar eu llwybrau go iawn, o Sputnik i Voyager. Safwch ar un i glywed y sfferau o’r fan lle mae, a chlywed ei lais ei hun: ei radio, a’r hyn a glywodd ei offerynnau."],
  de:["Raumsonden zwischen den Sphären", "Zwanzig unserer Gesandten ziehen nun auf ihren wahren Bahnen über den Himmel, von Sputnik bis Voyager. Stell dich auf eine, um die Sphären von dort zu hören, und hör ihre eigene Stimme: ihren Funk und was ihre Instrumente gehört haben."],
  es:["Naves entre las esferas", "Veinte de nuestros enviados se suman al cielo en sus trayectorias reales, del Sputnik a la Voyager. Sitúate en una para oír las esferas desde donde está, y escucha su propia voz: su radio y lo que oyeron sus instrumentos."],
  fr:["Des sondes parmi les sphères", "Vingt de nos envoyés rejoignent le ciel sur leurs vraies trajectoires, de Spoutnik à Voyager. Placez-vous sur l’une d’elles pour entendre les sphères depuis là où elle est, et écoutez sa propre voix : sa radio et ce qu’ont entendu ses instruments."],
  it:["Sonde tra le sfere", "Venti dei nostri inviati entrano nel cielo sulle loro vere traiettorie, dallo Sputnik alle Voyager. Mettiti su una per ascoltare le sfere da dove si trova, e ascolta la sua voce: la sua radio e ciò che hanno udito i suoi strumenti."],
  zh:["群星之间的探测器", "从斯普特尼克到旅行者号，二十位人类的使者沿着真实轨道加入天空。站到其中一个上，从它所在之处聆听天球之音，也听听它自己的声音：它的无线电，以及它的仪器听到的一切。"],
  ja:["天球のあいだの探査機", "スプートニクからボイジャーまで、20機の使者が本当の軌道に沿って空に加わりました。その一つに立てば、そこから天球の音楽が聞こえます。探査機自身の声、つまり電波と観測機器が聞いた音も聞けます。"],
  vi:["Tàu vũ trụ giữa các thiên cầu", "Hai mươi sứ giả của chúng ta gia nhập bầu trời trên quỹ đạo thật của chúng, từ Sputnik đến Voyager. Hãy đứng trên một con tàu để nghe các thiên cầu từ nơi nó đang ở, và nghe giọng riêng của nó: sóng vô tuyến và những gì thiết bị của nó đã nghe."],
  bg:["Космически апарати сред сферите", "Двайсет наши пратеници се присъединяват към небето по истинските си пътища, от Спутник до Вояджър. Застани на някой от тях, за да чуеш сферите оттам, и чуй собствения му глас: радиото му и онова, което са чули уредите му."],
  pt:["Naves entre as esferas", "Vinte dos nossos enviados entram no céu em suas trajetórias reais, do Sputnik à Voyager. Fique em uma delas para ouvir as esferas de onde ela está, e ouça a voz dela: o rádio e o que seus instrumentos ouviram."],
  nb:["Romsonder blant sfærene", "Tjue av våre utsendinger slutter seg til himmelen på sine virkelige baner, fra Sputnik til Voyager. Still deg på én for å høre sfærene derfra, og hør dens egen stemme: radioen og det instrumentene har hørt."],
  nn:["Romsonder blant sfærane", "Tjue av utsendingane våre slår seg saman med himmelen på dei verkelege banene sine, frå Sputnik til Voyager. Still deg på éin for å høyre sfærane derifrå, og høyr si eiga røyst: radioen og det instrumenta har høyrt."]}},
 {id:'newworlds',d:'2026-10-31',s:'✦',t:{
  en:["New worlds, as they are found", "Large worlds found beyond Neptune now join the sky by themselves. Once a week the app’s site asks NASA’s JPL for big newly designated bodies out there, beginning with 2026 ED138, and every page of the app adds them (in Dance a far-off bell welcomes one every sixteen bars), sung by Xenos, the stranger, until astronomers give them names. You’ll see a note when new ones arrive."],
  pl:["Nowe światy, gdy tylko zostaną odkryte", "Duże światy odkryte za Neptunem same dołączają teraz do nieba. Raz w tygodniu strona aplikacji pyta JPL NASA o nowo oznaczone duże ciała, począwszy od 2026 ED138, a każda strona aplikacji je dodaje (w Tańcu co szesnaście taktów jednego wita odległy dzwon), śpiewane przez Ksenosa, przybysza, dopóki astronomowie nie nadadzą im imion. Gdy pojawią się nowe, zobaczysz powiadomienie."],
  cy:["Bydoedd newydd, wrth eu darganfod", "Mae bydoedd mawr a ddarganfyddir y tu hwnt i Neifion bellach yn ymuno â’r awyr ohonynt eu hunain. Unwaith yr wythnos mae gwefan yr ap yn holi JPL NASA am gyrff mawr newydd eu dynodi, gan ddechrau gyda 2026 ED138, ac mae pob tudalen yn yr ap yn eu hychwanegu (yn Dawns mae cloch bell yn croesawu un bob un bar ar bymtheg), wedi’u canu gan Xenos, y dieithryn, nes i seryddwyr roi enwau iddynt. Fe welwch nodyn pan fydd rhai newydd yn cyrraedd."],
  de:["Neue Welten, sobald sie gefunden werden", "Große Welten jenseits des Neptun kommen jetzt von selbst an den Himmel. Einmal pro Woche fragt die Website der App beim JPL der NASA nach neu bezeichneten großen Körpern dort draußen, zuerst 2026 ED138, und jede Seite der App fügt sie hinzu (im Tanz begrüßt alle sechzehn Takte eine ferne Glocke einen von ihnen), gesungen von Xenos, dem Fremden, bis Astronomen ihnen Namen geben. Ein Hinweis erscheint, wenn neue ankommen."],
  es:["Mundos nuevos, según se descubren", "Los grandes mundos hallados más allá de Neptuno se suman ahora al cielo por sí solos. Una vez por semana el sitio de la app consulta al JPL de la NASA por cuerpos grandes recién designados, empezando por 2026 ED138, y todas las páginas de la app los añaden (en la Danza una campana lejana da la bienvenida a uno cada dieciséis compases), cantados por Xenos, el forastero, hasta que los astrónomos les den nombre. Verás un aviso cuando lleguen nuevos."],
  fr:["De nouveaux mondes, dès leur découverte", "Les grands mondes découverts au-delà de Neptune rejoignent désormais le ciel d’eux-mêmes. Une fois par semaine, le site de l’app interroge le JPL de la NASA sur les grands corps nouvellement désignés, à commencer par 2026 ED138, et chaque page de l’app les ajoute (dans la Danse, une cloche lointaine en accueille un toutes les seize mesures), chantés par Xénos, l’étranger, jusqu’à ce que les astronomes leur donnent un nom. Une note s’affiche quand de nouveaux arrivent."],
  it:["Nuovi mondi, appena scoperti", "I grandi mondi scoperti oltre Nettuno ora entrano da soli nel cielo. Una volta alla settimana il sito dell’app chiede al JPL della NASA i grandi corpi appena designati, a cominciare da 2026 ED138, e ogni pagina dell’app li aggiunge (nella Danza una campana lontana ne accoglie uno ogni sedici battute), cantati da Xenos, lo straniero, finché gli astronomi non daranno loro un nome. Vedrai un avviso quando ne arrivano di nuovi."],
  zh:["新世界，一经发现即加入", "在海王星之外发现的大型天体现在会自动加入天空。应用的网站每周向 NASA 的 JPL 查询新编号的大型天体，首先是 2026 ED138；应用的每个页面都会加入它们（在舞蹈中，每十六小节有一声远方的钟声迎接其中一个），由陌生的来客克塞诺斯歌唱，直到天文学家为它们命名。有新天体到来时，你会看到提示。"],
  ja:["発見されたばかりの新しい世界", "海王星の彼方で見つかった大きな天体が、自動で空に加わるようになりました。アプリのサイトが週に一度 NASA の JPL に新たに符号が付いた大きな天体を問い合わせ（最初は 2026 ED138）、アプリのすべてのページに加えます（「舞」では 16 小節ごとに遠い鐘がひとつを迎えます）。天文学者が名を付けるまで、異邦人クセノスが歌います。新しい天体が届くとお知らせが出ます。"],
  vi:["Những thế giới mới, ngay khi được tìm thấy", "Các thế giới lớn tìm thấy bên kia Sao Hải Vương giờ tự gia nhập bầu trời. Mỗi tuần một lần, trang của ứng dụng hỏi JPL của NASA về các thiên thể lớn mới được ký hiệu, bắt đầu với 2026 ED138, và mọi trang của ứng dụng đều thêm chúng vào (trong Vũ điệu, cứ mười sáu ô nhịp lại có một tiếng chuông xa chào đón một thế giới), do Xenos, kẻ lạ, hát cho đến khi các nhà thiên văn đặt tên. Bạn sẽ thấy thông báo khi có thế giới mới."],
  bg:["Нови светове, щом бъдат открити", "Големите светове, открити отвъд Нептун, вече сами се присъединяват към небето. Веднъж седмично сайтът на приложението пита JPL на НАСА за новоозначени големи тела, като се започне с 2026 ED138, и всяка страница на приложението ги добавя (в Танца на всеки шестнайсет такта далечна камбана посреща един от тях), пети от Ксенос, странника, докато астрономите не им дадат имена. Ще видиш известие, когато пристигнат нови."],
  pt:["Novos mundos, à medida que são descobertos", "Os grandes mundos descobertos além de Neptuno juntam-se agora ao céu por si próprios. Uma vez por semana o site da app pergunta ao JPL da NASA por corpos grandes recém-designados, a começar por 2026 ED138, e todas as páginas da app os acrescentam (na Dança, um sino distante dá as boas-vindas a um a cada dezasseis compassos), cantados por Xenos, o forasteiro, até os astrónomos lhes darem nomes. Verá um aviso quando chegarem novos."],
  nb:["Nye verdener, straks de blir funnet", "Store verdener funnet bortenfor Neptun slutter seg nå til himmelen av seg selv. En gang i uken spør appens nettsted NASAs JPL om nylig betegnede store legemer der ute, først 2026 ED138, og hver side i appen legger dem til (i Dans ønsker en fjern klokke én av dem velkommen hver sekstende takt), sunget av Xenos, den fremmede, til astronomene gir dem navn. Du får et varsel når nye kommer."],
  nn:["Nye verder, straks dei blir funne", "Store verder funne bortanfor Neptun slår seg no saman med himmelen av seg sjølv. Ein gong i veka spør nettstaden til appen JPL hos NASA om nyleg nemnde store lekamar der ute, først 2026 ED138, og kvar side i appen legg dei til (i Dans ønskjer ei fjern klokke ein av dei velkomen kvar sekstande takt), sungne av Xenos, den framande, til astronomane gjev dei namn. Du får eit varsel når nye kjem."]}},
 {id:'voice',d:'2026-10-30',s:'◉',t:{
  en:["Voice commands", "Tap the microphone in the menu and say what you want: “go to the weather”, “choose Plato”, “fly to Mars”, “weather in Cardiff”, “louder”, “stop”. Or switch on Keep listening and start each command with “Spheres”. In every language of the app, where the browser can recognise speech."],
  pl:["Polecenia głosowe", "Dotknij mikrofonu w menu i powiedz, czego chcesz: „idź do pogody”, „wybierz Platon”, „leć do Marsa”, „pogoda w Cardiff”, „głośniej”, „stop”. Albo włącz Słuchaj stale i zaczynaj każde polecenie od „sfery”. We wszystkich językach aplikacji, tam gdzie przeglądarka rozpoznaje mowę."],
  cy:["Gorchmynion llais", "Tapiwch y meicroffon yn y ddewislen a dywedwch beth rydych ei eisiau: “mynd i’r tywydd”, “dewis Platon”, “hedfan i Mawrth”, “tywydd yng Nghaerdydd”, “uwch”, “stopio”. Neu trowch Dal ati i wrando ymlaen a dechreuwch bob gorchymyn â “sfferau”. Ym mhob iaith yr ap, lle gall y porwr adnabod lleferydd."],
  de:["Sprachbefehle", "Tippe im Menü auf das Mikrofon und sag, was du willst: „geh zu Wetter“, „wähle Platon“, „flieg zu Mars“, „Wetter in Cardiff“, „lauter“, „stopp“. Oder schalte Dauerhaft zuhören ein und beginne jeden Befehl mit „Sphären“. In allen Sprachen der App, wo der Browser Sprache erkennen kann."],
  es:["Comandos de voz", "Toca el micrófono en el menú y di lo que quieres: “ve al tiempo”, “elige Platón”, “vuela a Marte”, “el tiempo en Cardiff”, “más alto”, “para”. O activa Seguir escuchando y empieza cada comando con “esferas”. En todos los idiomas de la app, donde el navegador pueda reconocer la voz."],
  fr:["Commandes vocales", "Touchez le microphone dans le menu et dites ce que vous voulez : « va à la météo », « choisis Platon », « vole vers Mars », « météo à Cardiff », « plus fort », « stop ». Ou activez Écoute continue et commencez chaque commande par « sphères ». Dans toutes les langues de l’application, là où le navigateur sait reconnaître la parole."],
  it:["Comandi vocali", "Tocca il microfono nel menu e di’ ciò che vuoi: “vai al meteo”, “scegli Platone”, “vola a Marte”, “meteo a Cardiff”, “più forte”, “stop”. Oppure attiva Ascolto continuo e inizia ogni comando con “sfere”. In tutte le lingue dell’app, dove il browser sa riconoscere il parlato."],
  zh:["语音命令", "点按菜单中的麦克风，说出你想要的：“前往天气”“选择柏拉图”“飞往火星”“查看天气在加的夫”“大声一点”“停止”。或者打开持续聆听，并在每条命令前加上“天球”。应用的所有语言都可使用，只要浏览器能识别语音。"],
  ja:["音声コマンド", "メニューのマイクをタップして、してほしいことを話してください：「天気に行って」「プラトンを選んで」「火星へ飛んで」「カーディフの天気」「大きく」「停止」。または「聞き続ける」をオンにして、コマンドの前に毎回「天球」と付けてください。アプリのすべての言語で、ブラウザーが音声を認識できる場合に使えます。"],
  vi:["Lệnh giọng nói", "Chạm vào micrô trong menu và nói điều bạn muốn: “đi đến thời tiết”, “chọn Platon”, “bay đến Sao Hỏa”, “thời tiết ở Cardiff”, “to hơn”, “dừng”. Hoặc bật Nghe liên tục và bắt đầu mỗi lệnh bằng “thiên cầu”. Trong mọi ngôn ngữ của ứng dụng, ở nơi trình duyệt nhận dạng được giọng nói."],
  bg:["Гласови команди", "Докосни микрофона в менюто и кажи какво искаш: „отиди на времето“, „избери Платон“, „лети до Марс“, „времето в Кардиф“, „по-силно“, „стоп“. Или включи Слушай непрекъснато и започвай всяка команда със „сфери“. На всички езици на приложението, където браузърът разпознава реч."],
  pt:["Comandos de voz", "Toque no microfone no menu e diga o que quer: “vá para o tempo”, “escolha Platão”, “voe para Marte”, “tempo em Cardiff”, “mais alto”, “pare”. Ou ative Continuar ouvindo e comece cada comando com “esferas”. Em todos os idiomas do app, onde o navegador reconhece fala."],
  nb:["Talekommandoer", "Trykk på mikrofonen i menyen og si hva du vil: «gå til været», «velg Platon», «fly til Mars», «været i Cardiff», «høyere», «stopp». Eller slå på Lytt hele tiden og start hver kommando med «sfærer». På alle appens språk, der nettleseren kan gjenkjenne tale."],
  nn:["Talekommandoar", "Trykk på mikrofonen i menyen og sei kva du vil: «gå til været», «velg Platon», «fly til Mars», «været i Cardiff», «høyere», «stopp». Eller slå på Lytt heile tida og start kvar kommando med «sfærer». På alle språka i appen, der nettlesaren kan kjenne att tale."],
 }},
 {id:'monuments',d:'2026-10-28b',s:'☉',go:{p:'weather.html',h:'sky=egypt'},t:{
  en:["Monuments of the traditions", "In the weather page’s Solstices and alignments: Karnak, Abu Simbel, Angkor Wat, Borobudur, Uaxactún, the Kaaba, Newgrange and more, each with its real axis on the map, set to the era it was built, with the rising of Sirius, Canopus, the Pleiades and Orion’s Belt. Hear each one’s moment. The tradition cards on the Dial link to them."],
  pl:["Zabytki tradycji", "Na stronie pogody, w Przesilenia i zrównania: Karnak, Abu Simbel, Angkor Wat, Borobudur, Uaxactún, Kaaba, Newgrange i inne, każdy z prawdziwą osią na mapie, ustawioną na epokę jego budowy, ze wschodami Syriusza, Kanopusa, Plejad i Pasa Oriona. Posłuchaj chwili każdego z nich. Karty tradycji na tarczy prowadzą do nich."],
  cy:["Henebion y traddodiadau", "Ar dudalen y tywydd, yn Heuldroeon a chyfeiriadau: Karnak, Abu Simbel, Angkor Wat, Borobudur, Uaxactún, y Kaaba, Newgrange a mwy, pob un â’i wir echel ar y map, wedi’i gosod ar gyfer yr oes yr adeiladwyd ef, gyda chodiad Sirius, Canopws, y Twr Tewdws a Gwregys Orion. Gwrandewch ar eiliad pob un. Mae cardiau’r traddodiadau ar y deial yn cysylltu â nhw."],
  de:["Die Monumente der Traditionen", "Auf der Wetterseite, unter Sonnenwenden und Ausrichtungen: Karnak, Abu Simbel, Angkor Wat, Borobudur, Uaxactún, die Kaaba, Newgrange und mehr, jedes mit seiner wirklichen Achse auf der Karte, eingestellt auf die Zeit seines Baus, mit den Aufgängen von Sirius, Canopus, Plejaden und Orions Gürtel. Hör dir den Moment jedes einzelnen an. Die Traditionskarten auf der Scheibe führen zu ihnen."],
  es:["Monumentos de las tradiciones", "En la página del tiempo, en Solsticios y alineaciones: Karnak, Abu Simbel, Angkor Wat, Borobudur, Uaxactún, la Kaaba, Newgrange y más, cada uno con su eje real en el mapa, fijado a la época en que se construyó, con las salidas de Sirio, Canopo, las Pléyades y el Cinturón de Orión. Escucha el momento de cada uno. Las tarjetas de tradiciones del dial enlazan con ellos."],
  fr:["Les monuments des traditions", "Sur la page météo, dans Solstices et alignements : Karnak, Abou Simbel, Angkor Vat, Borobudur, Uaxactún, la Kaaba, Newgrange et d’autres, chacun avec son axe réel sur la carte, réglé sur l’époque de sa construction, avec les levers de Sirius, de Canopus, des Pléiades et de la Ceinture d’Orion. Écoutez l’instant de chacun. Les cartes de traditions du cadran y mènent."],
  it:["I monumenti delle tradizioni", "Nella pagina del tempo, in Solstizi e allineamenti: Karnak, Abu Simbel, Angkor Wat, Borobudur, Uaxactún, la Kaaba, Newgrange e altri, ciascuno con il suo asse reale sulla mappa, regolato sull’epoca in cui fu costruito, con il sorgere di Sirio, Canopo, Pleiadi e Cintura di Orione. Ascolta il momento di ciascuno. Le schede delle tradizioni sul quadrante rimandano a loro."],
  zh:["传统的古迹", "在天气页面的“至点与对齐”中：卡尔纳克，阿蒙-拉神庙，卢克索、阿布辛贝，拉美西斯二世大神庙、吴哥窟，柬埔寨、婆罗浮屠，爪哇、瓦沙克通，E组，危地马拉、克尔白，麦加、纽格兰奇，爱尔兰 等，每一处都在地图上标出真实的轴线，并设为它建造的年代，配以天狼星、老人星、昴星团和猎户腰带的升起。可以聆听每一处的那一刻。表盘上的传统卡片会链接到它们。"],
  ja:["伝統の遺跡", "天気ページの「至点と方位の一致」に、カルナック、アメン・ラー神殿、ルクソール、アブ・シンベル、ラムセス2世の大神殿、アンコール・ワット、カンボジア、ボロブドゥール、ジャワ、ウアシャクトゥン、E群、グアテマラ、カアバ、メッカ、ニューグレンジ、アイルランド などが加わりました。それぞれの本当の軸が地図に示され、建てられた時代に合わせて設定されており、シリウス、カノープス、プレアデス星団、オリオンの三つ星の出も聴けます。それぞれの瞬間を聴いてみてください。ダイヤルの伝統カードからも飛べます。"],
  vi:["Di tích của các truyền thống", "Trên trang thời tiết, trong “Điểm chí và sự thẳng hàng”: Karnak, Abu Simbel, Angkor Wat, Borobudur, Uaxactún, Kaaba, Newgrange và nhiều nơi khác, mỗi nơi có trục thật của nó trên bản đồ, đặt theo thời đại nó được xây, cùng sự mọc của Sirius, Canopus, Pleiades và Vành đai Orion. Hãy nghe khoảnh khắc của từng nơi. Các thẻ truyền thống trên mặt số dẫn tới chúng."],
  bg:["Паметниците на традициите", "На страницата за времето, в „Слънцестояния и подравнявания“: Карнак, Абу Симбел, Ангкор Ват, Боробудур, Уашактун, Кааба, Нюгринж и още, всеки с истинската си ос на картата, настроена за епохата, в която е построен, с изгревите на Сириус, Канопус, Плеядите и Пояса на Орион. Чуй мига на всеки от тях. Картите на традициите на циферблата водят към тях."],
  pt:["Os monumentos das tradições", "Na página do tempo, em Solstícios e alinhamentos: Karnak, Abu Simbel, Angkor Wat, Borobudur, Uaxactún, a Caaba, Newgrange e mais, cada um com seu eixo real no mapa, ajustado à época em que foi construído, com os nasceres de Sírius, Canopus, das Plêiades e do Cinturão de Órion. Ouça o momento de cada um. Os cartões de tradições no mostrador levam até eles."],
  nb:["Tradisjonenes monumenter", "På værsiden, i Solverv og innrettinger: Karnak, Abu Simbel, Angkor Wat, Borobudur, Uaxactún, Kaba, Newgrange og flere, hver med sin virkelige akse på kartet, satt til tiden da den ble bygd, med oppgangen til Sirius, Canopus, Plejadene og Orions belte. Hør øyeblikket til hver av dem. Tradisjonskortene på skiven lenker til dem."],
  nn:["Tradisjonane sine monument", "På vêrsida, i Solkvervet og innrettingar: Karnak, Abu Simbel, Angkor Wat, Borobudur, Uaxactún, Kaba, Newgrange og fleire, kvart med sin verkelege akse på kartet, sett til tida då det vart bygd, med oppgangen til Sirius, Canopus, Plejadane og Orions belte. Høyr augneblinken til kvart av dei. Tradisjonskorta på skiva lenkjer til dei."],
 }},
 {id:'skysol',d:'2026-10-28a',s:'☀',go:{p:'weather.html',h:'sol'},t:{
  en:["The real sky, and the solstices", "The weather page now shows the sky over the place, planets and bright stars, behind the Tower of the Winds. Solstices and alignments counts down to the next solstice, draws the sunrise and moonrise bearings on a map, tells you which sunrise a hill or a standing stone marks, lays out Stonehenge’s Station Stones, and plays the solstice dawn. Tap a word to see what it means."],
  pl:["Prawdziwe niebo i przesilenia", "Strona pogody pokazuje teraz niebo nad miejscem, planety i jasne gwiazdy, za Wieżą Wiatrów. Przesilenia i zrównania odlicza dni do następnego przesilenia, rysuje na mapie kierunki wschodu Słońca i Księżyca, mówi, który wschód wyznacza wzgórze albo menhir, rozkłada Kamienie Stacyjne Stonehenge i gra świt przesilenia. Dotknij słowa, a zobaczysz, co znaczy."],
  cy:["Yr awyr go iawn, a’r heuldroeon", "Mae tudalen y tywydd bellach yn dangos yr awyr uwchben y lle, y planedau a’r sêr llachar, y tu ôl i Dŵr y Gwyntoedd. Mae Heuldroeon a chyfeiriadau yn cyfrif i lawr at yr heuldro nesaf, yn tynnu cyfeiriadau codiad yr Haul a’r Lleuad ar fap, yn dweud pa godiad haul y mae bryn neu faen hir yn ei nodi, yn gosod allan Cerrig Gorsaf Côr y Cewri, ac yn chwarae gwawr yr heuldro. Tapiwch air i weld beth mae’n ei olygu."],
  de:["Der wirkliche Himmel und die Sonnenwenden", "Die Wetterseite zeigt jetzt den Himmel über dem Ort, Planeten und helle Sterne, hinter dem Turm der Winde. Sonnenwenden und Ausrichtungen zählt bis zur nächsten Sonnenwende herunter, zeichnet die Auf- und Untergangsrichtungen von Sonne und Mond auf eine Karte, sagt dir, welchen Sonnenaufgang ein Hügel oder ein Menhir markiert, legt Stonehenges Station Stones aus und spielt die Morgendämmerung der Sonnenwende. Tipp auf ein Wort, um zu sehen, was es bedeutet."],
  es:["El cielo real y los solsticios", "La página del tiempo muestra ahora el cielo sobre el lugar, con planetas y estrellas brillantes, detrás de la Torre de los Vientos. Solsticios y alineaciones cuenta atrás hasta el próximo solsticio, dibuja en un mapa los acimuts de salida del Sol y de la Luna, te dice qué amanecer marca una colina o un menhir, despliega Piedras de Estación de Stonehenge y toca el amanecer del solsticio. Toca una palabra para ver qué significa."],
  fr:["Le ciel réel et les solstices", "La page météo montre maintenant le ciel au-dessus du lieu, planètes et étoiles brillantes, derrière la Tour des Vents. Solstices et alignements décompte les jours jusqu’au prochain solstice, trace sur une carte les azimuts du lever du Soleil et de la Lune, vous dit quel lever de soleil marque une colline ou un menhir, déploie Pierres de station de Stonehenge et joue l’aube du solstice. Touchez un mot pour voir ce qu’il signifie."],
  it:["Il cielo reale e i solstizi", "La pagina del tempo mostra ora il cielo sopra il luogo, pianeti e stelle luminose, dietro la Torre dei Venti. Solstizi e allineamenti fa il conto alla rovescia fino al prossimo solstizio, disegna su una mappa le direzioni del sorgere del Sole e della Luna, ti dice quale alba segna una collina o un menhir, dispone Pietre di stazione di Stonehenge e suona l’alba del solstizio. Tocca una parola per vedere che cosa significa."],
  zh:["真实的天空与至点", "天气页面现在会在风之塔后面显示所在地上空的天空，包括行星和亮星。“至点与对齐”会倒数到下一个至点，在地图上画出日出和月出的方位，告诉你一座山丘或一块立石标记的是哪一次日出，摆出巨石阵的站石，并奏出至点的黎明。轻点一个词，就能看到它的含义。"],
  ja:["本物の空と至点", "天気ページに、その場所の空が風の塔の背後に映るようになりました。惑星と明るい星も見えます。「至点と方位の一致」は次の至点までをカウントダウンし、日の出と月の出の方位を地図に描き、丘や立石がどの日の出を示すかを教え、ストーンヘンジのステーション・ストーンを並べ、至点の夜明けを奏でます。言葉をタップすると意味が見られます。"],
  vi:["Bầu trời thật và các điểm chí", "Trang thời tiết giờ cho thấy bầu trời phía trên nơi bạn chọn, với các hành tinh và sao sáng, phía sau Tháp Gió. “Điểm chí và sự thẳng hàng” đếm ngược đến điểm chí tiếp theo, vẽ hướng mặt trời mọc và mặt trăng mọc lên bản đồ, cho bạn biết một ngọn đồi hay một phiến đá dựng đánh dấu lần mặt trời mọc nào, bày ra Các Phiến đá Trạm của Stonehenge, và chơi bình minh điểm chí. Chạm vào một từ để xem nghĩa của nó."],
  bg:["Истинското небе и слънцестоенията", "Страницата за времето вече показва небето над мястото, планетите и ярките звезди, зад Кулата на ветровете. „Слънцестояния и подравнявания“ отброява дните до следващото слънцестоене, чертае на карта посоките на изгрева на Слънцето и на Луната, ти казва кой изгрев отбелязва един хълм или менхир, подрежда Станционните камъни на Стоунхендж и свири зората на слънцестоенето. Докосни дума, за да видиш какво означава."],
  pt:["O céu real e os solstícios", "A página do tempo agora mostra o céu sobre o lugar, planetas e estrelas brilhantes, atrás da Torre dos Ventos. Solstícios e alinhamentos faz a contagem regressiva até o próximo solstício, desenha num mapa as direções do nascer do Sol e da Lua, diz qual nascer do Sol uma colina ou um menir marca, estende Pedras de Estação de Stonehenge e toca a alvorada do solstício. Toque numa palavra para ver o que ela significa."],
  nb:["Den virkelige himmelen og solvervene", "Værsiden viser nå himmelen over stedet, planeter og klare stjerner, bak Vindenes tårn. Solverv og innrettinger teller ned til neste solverv, tegner retningene for sol- og måneoppgangen på et kart, forteller deg hvilken soloppgang en ås eller en bautastein markerer, legger ut Stasjonssteinene ved Stonehenge og spiller soldagens daggry. Trykk på et ord for å se hva det betyr."],
  nn:["Den verkelege himmelen og solkverva", "Vêrsida viser no himmelen over staden, planetar og klåre stjerner, bak Vindane sitt tårn. Solkvervet og innrettingar tel ned til neste solkverv, teiknar retningane for sol- og månoppgangen på eit kart, fortel deg kva soloppgang ein ås eller ein bautastein markerer, legg ut Stasjonssteinane ved Stonehenge og speler daggry ved solkvervet. Trykk på eit ord for å sjå kva det tyder."],
 }},
 {id:'weather',d:'2026-10-27',s:'≋',go:{p:'weather.html',h:'mix'},t:{
  en:["The Weather’s Song", "A new page: the weather where you are, or anywhere you type, sung by the gods who ruled it. The eight winds of the Tower of the Winds, an Aeolian harp, raindrops ringing at the pitch of their bubbles, Zeus’s thunder and Iris’s rainbow, with a Voices panel to set each one’s level."],
  pl:["Pieśń pogody", "Nowa strona: pogoda tam, gdzie jesteś, albo gdziekolwiek wpiszesz, śpiewana przez bogów, którzy nią rządzili. Osiem wiatrów z Wieży Wiatrów, harfa eolska, krople deszczu dzwoniące wysokością swoich pęcherzyków, grom Zeusa i tęcza Iris, a w panelu Głosy ustawisz głośność każdego z nich."],
  cy:["Cân y Tywydd", "Tudalen newydd: y tywydd lle rydych chi, neu unrhyw le y teipiwch, wedi’i ganu gan y duwiau a’i llywodraethai. Wyth gwynt Tŵr y Gwyntoedd, telyn Aeolaidd, diferion glaw yn canu ar draw eu swigod, taranau Zews ac enfys Iris, gyda phanel Lleisiau i osod lefel pob un."],
  de:["Das Lied des Wetters", "Eine neue Seite: das Wetter an deinem Ort oder überall, wo du es eintippst, gesungen von den Göttern, die es einst lenkten. Die acht Winde des Turms der Winde, eine Äolsharfe, Regentropfen, die in der Tonhöhe ihrer Bläschen klingen, Zeus’ Donner und Iris’ Regenbogen, mit einem Bereich Stimmen, in dem du die Lautstärke jeder einzelnen einstellst."],
  es:["La canción del tiempo", "Una página nueva: el tiempo de donde estás, o de cualquier lugar que escribas, cantado por los dioses que lo gobernaban. Los ocho vientos de la Torre de los Vientos, un arpa eolia, gotas de lluvia que suenan con el tono de sus burbujas, el trueno de Zeus y el arcoíris de Iris, con un panel de Voces para ajustar el nivel de cada uno."],
  fr:["Le Chant de la météo", "Une nouvelle page : la météo de là où vous êtes, ou de n’importe quel lieu que vous saisissez, chantée par les dieux qui la gouvernaient. Les huit vents de la Tour des Vents, une harpe éolienne, des gouttes de pluie qui tintent à la hauteur de leurs bulles, le tonnerre de Zeus et l’arc-en-ciel d’Iris, avec un panneau Voix pour régler le niveau de chacun."],
  it:["Il canto del tempo", "Una pagina nuova: il tempo di dove ti trovi, o di qualunque luogo scrivi, cantato dagli dèi che lo governavano. Gli otto venti della Torre dei Venti, un’arpa eolia, gocce di pioggia che risuonano all’altezza delle loro bolle, il tuono di Zeus e l’arcobaleno di Iride, con un pannello Voci per regolare il livello di ciascuno."],
  zh:["天气之歌", "一个新页面：你所在之处，或你输入的任何地方的天气，由曾经执掌它的众神来歌唱。风之塔的八方之风、风弦琴、按气泡音高鸣响的雨滴、宙斯的雷与伊里斯的彩虹，还有“声部”面板，可以调节每一个的音量。"],
  ja:["天気の歌", "新しいページです。あなたのいる場所、または入力した場所の天気を、それを司った神々が歌います。風の塔の八つの風、エオリアン・ハープ、気泡の音の高さで鳴る雨粒、ゼウスの雷、イリスの虹。「声部」パネルで、それぞれの音量を調整できます。"],
  vi:["Bài ca thời tiết", "Một trang mới: thời tiết nơi bạn đang ở, hoặc bất kỳ nơi nào bạn gõ vào, do các vị thần từng cai quản nó cất tiếng hát. Tám ngọn gió của Tháp Gió, đàn hạc Aeolus, giọt mưa ngân lên đúng cao độ của bọt khí, sấm của Zeus và cầu vồng của Iris, cùng bảng “Giọng” để chỉnh mức của từng giọng."],
  bg:["Песента на времето", "Нова страница: времето там, където си, или навсякъде, където го въведеш, изпято от боговете, които са го управлявали. Осемте вятъра на Кулата на ветровете, еолова арфа, дъждовни капки, които звънят на височината на мехурчетата си, гръмотевицата на Зевс и дъгата на Ирида, с панел „Гласове“, в който нагласяваш нивото на всеки."],
  pt:["A canção do tempo", "Uma página nova: o tempo de onde você está, ou de qualquer lugar que você digitar, cantado pelos deuses que o governavam. Os oito ventos da Torre dos Ventos, uma harpa eólica, gotas de chuva que soam na altura das suas bolhas, o trovão de Zeus e o arco-íris de Íris, com um painel de Vozes para ajustar o nível de cada um."],
  nb:["Værets sang", "En ny side: været der du er, eller hvor som helst du skriver inn, sunget av gudene som styrte det. De åtte vindene fra Vindenes tårn, en eolsharpe, regndråper som klinger i tonehøyden til boblene sine, Zevs’ torden og Iris’ regnbue, med et Stemmer-panel der du stiller inn nivået til hver av dem."],
  nn:["Været sin song", "Ei ny side: vêret der du er, eller kor som helst du skriv inn, sunge av gudane som styrde det. Dei åtte vindane frå Vindane sitt tårn, ei eolsharpe, regndropar som klingar i tonehøgda til boblene sine, tordenen til Zevs og regnbogen til Iris, med eit Røyster-panel der du stiller inn nivået til kvar av dei."],
 }},
 {id:'dialtidy',d:'2026-10-26',s:'◐',go:{p:'index.html'},t:{
  en:["A tidier Dial on a phone", "The Dial’s information folds into sections (Thinkers, Story, Voices, Controls), the play controls sit over the sky, the flight’s readout tucks away, the welcome tour has seven new pictures, and the heavens now play at an even loudness."],
  pl:["Porządniejsza tarcza na telefonie", "Informacje na tarczy zwijają się w sekcje (Myśliciele, Opowieść, Głosy, Sterowanie), przyciski odtwarzania leżą nad niebem, wskazania lotu chowają się, powitalna wycieczka ma siedem nowych obrazków, a niebiosa grają teraz ze stałą głośnością."],
  cy:["Deial taclusach ar ffôn", "Mae gwybodaeth y deial yn plygu’n adrannau (Meddylwyr, Stori, Lleisiau, Rheolyddion), mae’r rheolyddion chwarae uwchben yr awyr, mae darlleniad yr hediad yn cuddio o’r golwg, mae gan y daith groeso saith llun newydd, ac mae’r nefoedd bellach yn canu ar uchder sain cyson."],
  de:["Eine aufgeräumtere Scheibe auf dem Handy", "Die Informationen der Scheibe falten sich in Abschnitte (Denker, Geschichte, Stimmen, Bedienung), die Wiedergabe-Schalter liegen über dem Himmel, die Flug-Anzeige klappt weg, die Willkommenstour hat sieben neue Bilder, und der Himmel spielt jetzt mit gleichmäßiger Lautstärke."],
  es:["Un dial más ordenado en el móvil", "La información del dial se pliega en secciones (Pensadores, Historia, Voces, Controles), los controles de reproducción quedan sobre el cielo, los datos del vuelo se esconden, la visita de bienvenida tiene siete imágenes nuevas y los cielos suenan ahora con un volumen parejo."],
  fr:["Un cadran plus net sur téléphone", "Les informations du cadran se replient en sections (Penseurs, Récit, Voix, Commandes), les commandes de lecture se posent sur le ciel, l’affichage du vol se range, la visite de bienvenue compte sept nouvelles images, et les cieux jouent désormais à un volume régulier."],
  it:["Un quadrante più ordinato sul telefono", "Le informazioni del quadrante si ripiegano in sezioni (Pensatori, Racconto, Voci, Comandi), i comandi di riproduzione stanno sopra il cielo, i dati del volo si ritirano, il tour di benvenuto ha sette nuove immagini e i cieli ora suonano a un volume uniforme."],
  zh:["手机上更整洁的表盘", "表盘的信息折叠成几个部分（思想家、故事、声部、控件），播放控件放在天空之上，飞行读数收起，欢迎导览新增七幅图片，诸天现在以均匀的响度演奏。"],
  ja:["スマホで整ったダイヤル", "ダイヤルの情報が項目（思想家、物語、声、操作）に折りたたまれ、再生の操作は空の上に置かれ、飛行の表示は引っ込み、ウェルカムツアーには新しい絵が七枚加わり、天は均一な音量で鳴るようになりました。"],
  vi:["Mặt số gọn gàng hơn trên điện thoại", "Thông tin của mặt số gập thành các phần (Nhà tư tưởng, Câu chuyện, Giọng, Điều khiển), nút phát nằm trên bầu trời, bảng số liệu chuyến bay thu gọn lại, chuyến tham quan chào mừng có thêm bảy hình mới, và các tầng trời giờ chơi với độ to đều nhau."],
  bg:["По-подреден циферблат на телефона", "Информацията на циферблата се прибира в раздели (Мислители, История, Гласове, Контроли), контролите за възпроизвеждане стоят над небето, показанията на полета се прибират, посрещащата обиколка има седем нови картини, а небесата вече звучат с равна сила."],
  pt:["Um mostrador mais arrumado no celular", "As informações do mostrador se dobram em seções (Pensadores, História, Vozes, Controles), os controles de reprodução ficam sobre o céu, o painel do voo se recolhe, o tour de boas-vindas ganhou sete imagens novas e os céus agora tocam num volume uniforme."],
  nb:["En ryddigere skive på mobilen", "Informasjonen på skiven foldes sammen i seksjoner (Tenkere, Fortelling, Stemmer, Kontroller), avspillingsknappene ligger over himmelen, flyvisningen gjemmer seg unna, velkomstturen har sju nye bilder, og himlene spiller nå med jevn lydstyrke."],
  nn:["Ei ryddigare skive på mobilen", "Informasjonen på skiva vert folda saman i seksjonar (Tenkjarar, Forteljing, Stemmer, Kontrollar), avspelingsknappane ligg over himmelen, flyvisinga gøymer seg unna, velkomstturen har sju nye bilete, og himlane speler no med jamn lydstyrke."],
 }},
 {id:'sdb',d:'2026-10-25d',s:'☾',go:{p:'index.html',a:'thinker:babylon'},t:{
  en:["The Slavs, the Dogon and Babylon", "Three more heavens in the Around the world row. The Slavs: Dazhbog, Myesyats and the Zorya sisters over Mokosh, heard from Kyiv with the gusli and the year’s four festivals. The Dogon: Sirius and the sixty-year cycle of the Sigui, the next due in 2027, with drums and bells and a procession through seven villages; the Sun and the Moon alone sing. Babylon: the planets under the gods the Greeks inherited, Shamash, Sin, Nabu, Ishtar, Nergal, Marduk and Ninurta, singing on the seven tunings of the nine-stringed lyre, with the new crescent and Ishtar’s risings."],
  pl:["Słowianie, Dogonowie i Babilon", "Trzy kolejne nieba w rzędzie Na świecie. Słowianie: Dażbóg, Miesiąc i siostry Zorie nad Mokosz, słuchane z Kijowa, z gęślami i czterema świętami roku. Dogonowie: Syriusz i sześćdziesięcioletni cykl Sigui, którego następna odsłona przypada na 2027 rok, z bębnami i dzwonkami oraz procesją przez siedem wiosek; śpiewają tylko Słońce i Księżyc. Babilon: planety pod imionami bogów, które odziedziczyli Grecy, Szamasza, Sina, Nabu, Isztar, Nergala, Marduka i Ninurty, śpiewające w siedmiu strojach dziewięciostrunowej liry, z nowym sierpem Księżyca i wschodami Isztar."],
  cy:["Y Slafiaid, y Dogon a Babilon", "Tair nef arall yn rhes O amgylch y byd. Y Slafiaid: Dazhbog, Myesyats a’r chwiorydd Zorya dros Mokosh, fel y’u clywir o Kyiv gyda’r gusli a phedair gŵyl y flwyddyn. Y Dogon: Sirius a chylch trigain mlynedd y Sigui, y nesaf i ddod yn 2027, gyda drymiau a chlychau a gorymdaith drwy saith pentref; yr Haul a’r Lleuad yn unig sy’n canu. Babilon: y planedau dan y duwiau a etifeddodd y Groegiaid, Shamash, Sin, Nabu, Ishtar, Nergal, Marduk a Ninurta, yn canu ar saith tiwniad y delyn naw tant, gyda’r cilgant newydd a chodiadau Ishtar."],
  de:["Die Slawen, die Dogon und Babylon", "Drei weitere Himmel in der Reihe Rund um die Welt. Die Slawen: Daschbog, Mesjaz und die Zorja-Schwestern über Mokosch, von Kyjiw aus gehört, mit der Gusli und den vier Festen des Jahres. Die Dogon: Sirius und der sechzigjährige Zyklus des Sigui, dessen nächstes 2027 fällig ist, mit Trommeln und Glocken und einem Zug durch sieben Dörfer; nur Sonne und Mond singen. Babylon: die Planeten unter den Göttern, die die Griechen erbten, Schamasch, Sin, Nabu, Ischtar, Nergal, Marduk und Ninurta, singend auf den sieben Stimmungen der neunsaitigen Leier, mit der neuen Mondsichel und Ischtars Aufgängen."],
  es:["Los eslavos, los dogón y Babilonia", "Tres cielos más en la fila Por el mundo. Los eslavos: Dazhbog, Mesiats y las hermanas Zoria sobre Mokosh, oídos desde Kiev con el gusli y las cuatro fiestas del año. Los dogón: Sirio y el ciclo de sesenta años del Sigui, con el próximo previsto para 2027, con tambores y campanas y una procesión por siete aldeas; solo cantan el Sol y la Luna. Babilonia: los planetas bajo los dioses que heredaron los griegos, Shamash, Sin, Nabu, Ishtar, Nergal, Marduk y Ninurta, cantando en las siete afinaciones de la lira de nueve cuerdas, con el nuevo creciente y las salidas de Ishtar."],
  fr:["Les Slaves, les Dogons et Babylone", "Trois nouveaux ciels dans la rangée Autour du monde. Les Slaves : Dajbog, Messiats et les sœurs Zorya au-dessus de Mokoch, entendus depuis Kyiv avec le gousli et les quatre fêtes de l’année. Les Dogons : Sirius et le cycle de soixante ans du Sigui, le prochain attendu en 2027, avec tambours et cloches et une procession à travers sept villages ; seuls le Soleil et la Lune chantent. Babylone : les planètes sous les dieux dont les Grecs ont hérité, Shamash, Sîn, Nabû, Ishtar, Nergal, Marduk et Ninurta, chantant sur les sept accords de la lyre à neuf cordes, avec le nouveau croissant et les levers d’Ishtar."],
  it:["Gli Slavi, i Dogon e Babilonia", "Tre nuovi cieli nella fila Nel mondo. Gli Slavi: Dažbog, Mesjac e le sorelle Zorja sopra Mokoš, ascoltati da Kiev con il gusli e le quattro feste dell’anno. I Dogon: Sirio e il ciclo di sessant’anni del Sigui, il prossimo atteso nel 2027, con tamburi e campane e una processione attraverso sette villaggi; cantano soltanto il Sole e la Luna. Babilonia: i pianeti con gli dèi ereditati dai Greci, Shamash, Sin, Nabu, Ishtar, Nergal, Marduk e Ninurta, che cantano sulle sette accordature della lira a nove corde, con la nuova falce e le levate di Ishtar."],
  zh:["斯拉夫人、多贡人与巴比伦", "“世界各地”一行再添三片天空。斯拉夫人：达日博格、梅夏茨与佐里亚姐妹在莫科什之上，从基辅聆听，伴着古斯里琴与一年的四个节日。多贡人：天狼星与西基节的六十年周期，下一次预计在 2027 年，有鼓、铃和走过七个村庄的行列；只有太阳与月亮歌唱。巴比伦：行星冠以希腊人所继承的诸神之名——沙玛什、辛、纳布、伊什塔尔、涅伽尔、马尔杜克与尼努尔塔，在九弦里拉琴的七种调音上歌唱，伴着新月牙与伊什塔尔的升起。"],
  ja:["スラヴ人、ドゴン族、バビロン", "「世界の伝統」の列にさらに三つの天が加わりました。スラヴ人では、ダジボーグ、メシャツ、ゾーリャの姉妹がモコシの上に歌い、キーウでグースリと一年の四つの祭りとともに聴けます。ドゴン族では、シリウスと、次回が2027年に予定されるシギの60年の周期を、太鼓と鈴、七つの村を巡る行列とともに。歌うのは太陽と月だけです。バビロンでは、ギリシア人が受け継いだ神々、シャマシュ、シン、ナブー、イシュタル、ネルガル、マルドゥク、ニヌルタの名のもとで惑星が9弦のリラの七つの調律にのって歌い、新しい三日月とイシュタルの出現が響きます。"],
  vi:["Người Slav, người Dogon và Babylon", "Ba bầu trời mới trong hàng Khắp thế giới. Người Slav: Dazhbog, Myesyats và hai chị em Zorya bên trên Mokosh, nghe từ Kyiv với đàn gusli và bốn lễ hội của năm. Người Dogon: Sirius và chu kỳ sáu mươi năm của Sigui, kỳ tới dự kiến vào năm 2027, với trống, chuông và một đoàn rước qua bảy làng; chỉ Mặt Trời và Mặt Trăng cất tiếng hát. Babylon: các hành tinh mang tên những vị thần mà người Hy Lạp thừa hưởng, Shamash, Sin, Nabu, Ishtar, Nergal, Marduk và Ninurta, hát trên bảy cách lên dây của đàn lia chín dây, cùng vầng trăng lưỡi liềm non và những lần Ishtar mọc trở lại."],
  bg:["Славяните, догоните и Вавилон", "Три нови небета в реда По света. Славяните: Даждбог, Месец и сестрите Зоря над Мокош, чути от Киев с гуслите и четирите празника на годината. Догоните: Сириус и шейсетгодишният цикъл на Сиги, като следващият се очаква през 2027 г., с барабани и звънци и шествие през седем села; пеят само Слънцето и Луната. Вавилон: планетите под имената на боговете, наследени от гърците – Шамаш, Син, Набу, Иштар, Нергал, Мардук и Нинурта, – които пеят на седемте строя на деветструнната лира, с новия сърп и изгревите на Иштар."],
  pt:["Os eslavos, os dogons e a Babilônia", "Três céus novos na fileira Pelo mundo. Os eslavos: Dajbog, Mesyats e as irmãs Zorya sobre Mokosh, ouvidos de Kiev com o gusli e as quatro festas do ano. Os dogons: Sírio e o ciclo de sessenta anos do Sigui, o próximo previsto para 2027, com tambores e sinos e uma procissão por sete aldeias; só o Sol e a Lua cantam. A Babilônia: os planetas sob os deuses que os gregos herdaram, Shamash, Sin, Nabu, Ishtar, Nergal, Marduk e Ninurta, cantando nas sete afinações da lira de nove cordas, com o novo crescente e os retornos de Ishtar ao céu."],
  nb:["Slaverne, dogonene og Babylon", "Tre nye himler i raden Rundt jorden. Slaverne: Dazjbog, Mesjats og Zorja-søstrene over Mokosj, hørt fra Kyiv med guslien og årets fire fester. Dogonene: Sirius og Siguis sekstiårssyklus, med den neste ventet i 2027, med trommer og bjeller og en prosesjon gjennom sju landsbyer; bare Solen og Månen synger. Babylon: planetene under gudene grekerne arvet, Shamash, Sin, Nabu, Ishtar, Nergal, Marduk og Ninurta, som synger på de sju stemmingene til lyren med ni strenger, med den nye månesigden og Ishtars tilsynekomster."],
  nn:["Slavarane, dogonane og Babylon", "Tre nye himlar i rada Rundt jorda. Slavarane: Dazjbog, Mesjats og Zorja-systrene over Mokosj, høyrt frå Kyiv med guslien og dei fire festane i året. Dogonane: Sirius og sekstiårssyklusen til Sigui, med den neste venta i 2027, med trommer og bjøller og ein prosesjon gjennom sju landsbyar; berre Sola og Månen syng. Babylon: planetane under gudane grekarane arva, Shamash, Sin, Nabu, Ishtar, Nergal, Marduk og Ninurta, som syng på dei sju stemmingane til lyra med ni strengar, med den nye månesigden og Ishtars tilsynekomstar."],
 }},
 {id:'norsewales',d:'2026-10-25c',s:'ᚱ',go:{p:'index.html',a:'thinker:norse'},t:{
  en:["The Norse and Wales", "Two new heavens in the Around the world row. The Norse: the weekday gods sing on the lur’s natural notes, and the wolves Sköll and Hati chase Sól and Máni, heard from Snorri’s Reykholt or as he tells it, through to Ragnarök. Wales: the planets under their Welsh names over the drone of Caer Gwydion, Telyn Arthur playing in threes, in major or minor as each month of the Coligny calendar is good or not good, heard from Aberffraw on Anglesey."],
  pl:["Nordowie i Walia", "Dwa nowe nieba w rzędzie Na świecie. Nordowie: bogowie dni tygodnia śpiewają naturalnymi dźwiękami luru, a wilki Sköll i Hati gonią Sól i Mániego; słuchane z Reykholt Snorriego albo tak, jak on to opowiada, aż do Ragnarök. Walia: planety pod walijskimi imionami nad burdonem Caer Gwydion, Telyn Arthur grająca trójkami, w durze lub molu, zależnie od tego, czy miesiąc kalendarza z Coligny jest dobry, czy niedobry; słuchane z Aberffraw na Anglesey."],
  cy:["Y Llychlynwyr a Chymru", "Dwy nef newydd yn rhes O amgylch y byd. Y Llychlynwyr: duwiau dyddiau’r wythnos yn canu ar nodau naturiol y lur, a’r bleiddiaid Sköll a Hati yn hela Sól a Máni, fel y’u clywir o Reykholt Snorri neu fel y mae ef yn adrodd, hyd at Ragnarök. Cymru: y planedau dan eu henwau Cymraeg dros fordon Caer Gwydion, Telyn Arthur yn canu fesul tri, yn y mwyaf neu’r lleiaf wrth i bob mis o galendr Coligny fod yn dda neu’n ddrwg, fel y’u clywir o Aberffraw ar Ynys Môn."],
  de:["Die Nordleute und Wales", "Zwei neue Himmel in der Reihe Rund um die Welt. Die Nordleute: Die Wochentagsgötter singen auf den Naturtönen der Lure, und die Wölfe Sköll und Hati jagen Sól und Máni, von Snorris Reykholt aus gehört oder so, wie er es erzählt, bis Ragnarök. Wales: die Planeten unter ihren walisischen Namen über dem Bordun von Caer Gwydion, Telyn Arthur spielt in Dreiergruppen, in Dur oder Moll, je nachdem, ob ein Monat des Kalenders von Coligny gut oder nicht gut ist, von Aberffraw auf Anglesey aus gehört."],
  es:["Los nórdicos y Gales", "Dos cielos nuevos en la fila Por el mundo. Los nórdicos: los dioses de los días de la semana cantan en las notas naturales del lur, y los lobos Sköll y Hati persiguen a Sól y a Máni, oídos desde el Reykholt de Snorri o como él lo cuenta, hasta el Ragnarök. Gales: los planetas con sus nombres galeses sobre el bordón de Caer Gwydion, Telyn Arthur tocando de tres en tres, en mayor o en menor según cada mes del calendario de Coligny sea bueno o no, oídos desde Aberffraw, en Anglesey."],
  fr:["Les Nordiques et le pays de Galles", "Deux nouveaux ciels dans la rangée Autour du monde. Les Nordiques : les dieux des jours de la semaine chantent sur les notes naturelles du lur, et les loups Sköll et Hati poursuivent Sól et Máni, entendus depuis Reykholt, chez Snorri, ou tels qu’il les raconte, jusqu’au Ragnarök. Le pays de Galles : les planètes sous leurs noms gallois sur le bourdon de Caer Gwydion, Telyn Arthur jouant par trois, en majeur ou en mineur selon que chaque mois du calendrier de Coligny est faste ou néfaste, entendus depuis Aberffraw, sur Anglesey."],
  it:["I Norreni e il Galles", "Due nuovi cieli nella fila Nel mondo. I Norreni: gli dèi dei giorni della settimana cantano sulle note naturali del lur, e i lupi Sköll e Hati inseguono Sól e Máni, ascoltati dalla Reykholt di Snorri o come lui li racconta, fino al Ragnarök. Il Galles: i pianeti con i loro nomi gallesi sul bordone di Caer Gwydion, Telyn Arthur che suona a gruppi di tre, in maggiore o in minore secondo che ogni mese del calendario di Coligny sia fausto o infausto, ascoltati da Aberffraw, su Anglesey."],
  zh:["北欧与威尔士", "“世界各地”一行新添两片天空。北欧：一周诸日的神以卢尔号的自然音歌唱，狼斯库尔与哈蒂追逐索尔与玛尼；可从斯诺里的雷克霍尔特聆听，也可按他的讲述一直听到诸神黄昏。威尔士：行星以威尔士语名字在卡尔·圭迪昂的持续低音上歌唱，“亚瑟的竖琴”三音一组地弹奏，随科利尼历每个月的吉凶而为大调或小调；可从安格尔西岛的阿伯弗劳聆听。"],
  ja:["北欧とウェールズ", "「世界の伝統」の列に二つの新しい天が加わりました。北欧では、曜日の神々がルーアの自然倍音で歌い、狼スコルとハティがソールとマーニを追います。スノッリのレイクホルトで聴くことも、彼の語るとおりにラグナロクまで聴くこともできます。ウェールズでは、惑星がウェールズ語の名でカイル・グウィディオンのドローンの上に歌い、テリン・アルスルが三つずつ奏でます。コリニー暦の月が吉か凶かで長調にも短調にもなります。アングルシー島のアベルフラウで聴けます。"],
  vi:["Người Bắc Âu và xứ Wales", "Hai bầu trời mới trong hàng Khắp thế giới. Người Bắc Âu: các vị thần của những ngày trong tuần hát trên các âm tự nhiên của kèn lur, và hai con sói Sköll và Hati đuổi theo Sól và Máni; nghe từ Reykholt của Snorri hoặc như ông kể, cho đến Ragnarök. Xứ Wales: các hành tinh mang tên xứ Wales trên âm nền của Caer Gwydion, Telyn Arthur chơi từng nhóm ba nốt, ở giọng trưởng hay thứ tùy mỗi tháng của lịch Coligny tốt hay không tốt; nghe từ Aberffraw trên đảo Anglesey."],
  bg:["Скандинавците и Уелс", "Две нови небета в реда По света. Скандинавците: боговете на дните от седмицата пеят на естествените тонове на лура, а вълците Сколь и Хати гонят Сол и Мани, чути от Рейкхолт на Снори или както той разказва, чак до Рагнарок. Уелс: планетите с уелските си имена над бурдона на Каер Гуидион, Телин Артур свири по три тона, в мажор или минор според това дали всеки месец от календара от Колини е добър или не, чути от Аберфрау на остров Англси."],
  pt:["Os nórdicos e o País de Gales", "Dois céus novos na fileira Pelo mundo. Os nórdicos: os deuses dos dias da semana cantam nas notas naturais do lur, e os lobos Sköll e Hati perseguem Sól e Máni, ouvidos da Reykholt de Snorri ou como ele conta, até o Ragnarök. O País de Gales: os planetas com seus nomes galeses sobre o bordão de Caer Gwydion, Telyn Arthur tocando de três em três, em maior ou menor conforme cada mês do calendário de Coligny seja bom ou não, ouvidos de Aberffraw, em Anglesey."],nn:["Norrønt og walisisk", "To nye himlar i rada Rundt jorda. Den norrøne: vekedagsgudane syng på naturtonane til lurens, og ulvane Sköll og Hati jagar Sól og Máni, høyrt frå Reykholt til Snorre eller slik han fortel det, heilt til Ragnarök. Wales: planetane under dei walisiske namna sine over bordunen frå Caer Gwydion, Telyn Arthur som spelar i tretakt, i dur eller moll etter som kvar månad i Coligny-kalenderen er god eller ikkje god, høyrt frå Aberffraw på Anglesey."],nb:["Norrøn og walisisk", "To nye himler i raden Rundt jorden. Den norrøne: ukedagsgudene synger på lurens naturtoner, og ulvene Sköll og Hati jager Sól og Máni, hørt fra Snorris Reykholt eller slik han forteller det, helt til Ragnarök. Wales: planetene under sine walisiske navn over bordunen fra Caer Gwydion, Telyn Arthur som spiller i tretakt, i dur eller moll etter som hver måned i Coligny-kalenderen er god eller ikke god, hørt fra Aberffraw på Anglesey."],
 }},
 {id:'egypt',d:'2026-10-25b',s:'☉',go:{p:'index.html',a:'thinker:egypt'},t:{
  en:["Egypt: the star clocks and Sopdet", "A new heaven in the Around the world row: the diagonal star clocks painted inside Egyptian coffins, a harp striking the hours of the night as each decan rises over Thebes, and trumpets when Sopdet (Sirius) is seen again before dawn. At the end of the row, three traditions are left silent until they can be made with the people they belong to."],
  pl:["Egipt: zegary gwiezdne i Sopdet", "Nowe niebo w rzędzie Na świecie: diagonalne zegary gwiezdne malowane w egipskich trumnach, harfa wybijająca godziny nocy, gdy nad Tebami wschodzi kolejny dekan, i trąby, gdy Sopdet (Syriusz) znów pojawia się przed świtem. Na końcu rzędu trzy tradycje pozostają w ciszy, dopóki nie powstaną razem z ludźmi, do których należą."],
  cy:["Yr Aifft: y clociau sêr a Sopdet", "Nef newydd yn rhes O amgylch y byd: y clociau sêr croeslin a baentiwyd mewn eirch yn yr Aifft, telyn yn taro oriau’r nos wrth i bob decan godi dros Thebai, ac utgyrn pan welir Sopdet (Sirius) eto cyn y wawr. Ar ddiwedd y rhes, mae tri thraddodiad yn aros yn dawel nes y gellir eu creu gyda’r bobl y maent yn perthyn iddynt."],
  de:["Ägypten: die Sternuhren und Sopdet", "Ein neuer Himmel in der Reihe Rund um die Welt: die diagonalen Sternuhren aus ägyptischen Särgen, eine Harfe, die die Nachtstunden schlägt, wenn über Theben jeder Dekan aufgeht, und Trompeten, wenn Sopdet (Sirius) vor der Morgendämmerung wieder erscheint. Am Ende der Reihe bleiben drei Traditionen still, bis sie mit den Menschen entstehen können, denen sie gehören."],
  es:["Egipto: los relojes estelares y Sopdet", "Un cielo nuevo en la fila Por el mundo: los relojes estelares diagonales pintados en ataúdes egipcios, un arpa que marca las horas de la noche al salir cada decano sobre Tebas, y trompetas cuando Sopdet (Sirio) vuelve a verse antes del alba. Al final de la fila, tres tradiciones quedan en silencio hasta que puedan hacerse con los pueblos a los que pertenecen."],
  fr:["L’Égypte : les horloges stellaires et Sopdet", "Un nouveau ciel dans la rangée Autour du monde : les horloges stellaires diagonales peintes dans les cercueils égyptiens, une harpe qui sonne les heures de la nuit à mesure que chaque décan se lève sur Thèbes, et des trompettes quand Sopdet (Sirius) réapparaît avant l’aube. Au bout de la rangée, trois traditions restent silencieuses jusqu’à ce qu’elles puissent être faites avec les peuples à qui elles appartiennent."],
  it:["L’Egitto: gli orologi stellari e Sopdet", "Un nuovo cielo nella fila Nel mondo: gli orologi stellari diagonali dipinti nei sarcofagi egizi, un’arpa che batte le ore della notte quando ogni decano sorge su Tebe, e le trombe quando Sopdet (Sirio) torna visibile prima dell’alba. In fondo alla fila, tre tradizioni restano in silenzio finché non potranno essere realizzate con i popoli a cui appartengono."],
  zh:["埃及：星钟与索普代特", "“世界各地”一行新添一片天空：埃及棺盖内绘制的对角星钟；每当一颗旬星在底比斯上空升起，竖琴便敲响夜晚的一个时辰；当索普代特（天狼星）在黎明前重新出现时，号角齐鸣。在这一行的末尾，三个传统保持静默，直到能够与其所属的人们一同创作。"],
  ja:["エジプト：星時計とソプデト", "「世界の伝統」の列に新しい天が加わりました。エジプトの棺に描かれた対角星時計です。テーベの空にデカンが昇るたびに竪琴が夜の時を打ち、ソプデト（シリウス）が夜明け前に再び姿を現すとラッパが鳴り響きます。列の最後には、それが属する人々とともに作れるようになるまで沈黙を守る三つの伝統があります。"],
  vi:["Ai Cập: đồng hồ sao và Sopdet", "Một bầu trời mới trong hàng Khắp thế giới: những đồng hồ sao chéo được vẽ trong quan tài Ai Cập, một cây đàn hạc gõ các giờ của đêm khi mỗi decan mọc trên Thebes, và kèn trumpet khi Sopdet (Sirius) lại hiện ra trước bình minh. Ở cuối hàng, ba truyền thống vẫn im lặng cho đến khi có thể được làm cùng những người mà chúng thuộc về."],
  bg:["Египет: звездните часовници и Сопдет", "Ново небе в реда По света: диагоналните звездни часовници, рисувани в египетските саркофази, арфа, която отбелязва часовете на нощта, когато над Тива изгрява всеки декан, и тръби, когато Сопдет (Сириус) отново се появява преди зазоряване. В края на реда три традиции остават в тишина, докато не могат да бъдат създадени с хората, на които принадлежат."],
  pt:["Egito: os relógios estelares e Sopdet", "Um céu novo na fileira Pelo mundo: os relógios estelares diagonais pintados dentro dos caixões egípcios, uma harpa que marca as horas da noite quando cada decano nasce sobre Tebas, e trombetas quando Sopdet (Sírius) volta a ser vista antes do amanhecer. No fim da fileira, três tradições ficam em silêncio até poderem ser feitas com os povos a quem pertencem."],nn:["Egypt: stjerneklokkene og Sopdet", "Ein ny himmel i rada Rundt jorda: dei diagonale stjerneklokkene måla på innsida av egyptiske kistor, ei harpe som slår timane om natta medan kvar dekan stig over Theben, og trompetar når Sopdet (Sirius) blir sedd att før dagbrekk. På slutten av rada står tre tradisjonar stille til dei kan lagast saman med menneska dei høyrer til hos."],nb:["Egypt: stjerneklokkene og Sopdet", "En ny himmel i raden Rundt jorden: de diagonale stjerneklokkene malt på innsiden av egyptiske kister, en harpe som slår nattens timer mens hver dekan stiger over Theben, og trompeter når Sopdet (Sirius) sees igjen før daggry. På slutten av raden står tre tradisjoner stille til de kan lages sammen med menneskene de tilhører."],
 }},
 {id:'lgyear',d:'2026-10-25a',s:'☉',go:{p:'flight.html',a:'lgyear'},t:{
  en:['The Local Group year','Ten billion years of our neighbourhood as music: the Milky Way and Andromeda fall together (or just miss: about a 50 % chance either way), with Triangulum, the Magellanic Clouds and the Sagittarius dwarf on their orbits, each satellite’s orbit a rhythm and the two big galaxies two drones that close as they approach. In the Flight, press “♪ Local Group year” in the travel ribbon.'],
  pl:['Rok Grupy Lokalnej','Dziesięć miliardów lat naszego sąsiedztwa jako muzyka: Droga Mleczna i Andromeda spadają ku sobie (albo ledwie się mijają: mniej więcej pół na pół), a Trójkąt, Obłoki Magellana i Karłowata Galaktyka Strzelca krążą po swoich orbitach; orbita każdej satelity to rytm, a dwie wielkie galaktyki to dwa burdony, które zbliżają się do siebie. W Locie naciśnij „♪ Rok Grupy Lokalnej” na wstędze podróży.'],
  cy:['Blwyddyn y Grŵp Lleol','Deg biliwn o flynyddoedd o’n cymdogaeth fel cerddoriaeth: y Llwybr Llaethog ac Andromeda’n disgyn at ei gilydd (neu’n methu o drwch blewyn: tua 50 % o siawns y naill ffordd neu’r llall), gyda’r Triongl, Cymylau Magellan a chorrach y Saethwr ar eu horbitau; mae orbit pob galaeth loeren yn rhythm, a’r ddwy alaeth fawr yn ddau nodyn parhaus sy’n cau wrth iddyn nhw nesáu. Yn Hedfan, pwyswch “♪ Blwyddyn y Grŵp Lleol” yn y rhuban teithio.'],
  de:['Das Jahr der Lokalen Gruppe','Zehn Milliarden Jahre unserer Nachbarschaft als Musik: Die Milchstraße und Andromeda fallen aufeinander zu (oder gehen knapp aneinander vorbei: etwa 50 % für jedes), dazu die Dreiecksgalaxie, die Magellanschen Wolken und die Sagittarius-Zwerggalaxie auf ihren Bahnen; jede Satellitenbahn ist ein Rhythmus, die beiden großen Galaxien zwei Borduntöne, die sich beim Näherkommen schließen. Im Flug im Reisenband „♪ Jahr der Lokalen Gruppe“ drücken.'],
  es:['El año del Grupo Local','Diez mil millones de años de nuestro vecindario como música: la Vía Láctea y Andrómeda caen una hacia la otra (o pasan de largo: cerca del 50 % para cada caso), con el Triángulo, las Nubes de Magallanes y la enana de Sagitario en sus órbitas; la órbita de cada satélite es un ritmo y las dos grandes galaxias, dos bordones que se cierran al acercarse. En el Vuelo, pulsa «♪ Año del Grupo Local» en la cinta de viaje.'],
  fr:['L’année du Groupe local','Dix milliards d’années de notre voisinage en musique : la Voie lactée et Andromède tombent l’une vers l’autre (ou se manquent de peu : environ 50 % de chances pour chaque cas), avec le Triangle, les Nuages de Magellan et la naine du Sagittaire sur leurs orbites ; l’orbite de chaque satellite est un rythme et les deux grandes galaxies, deux bourdons qui se resserrent à mesure qu’elles s’approchent. Dans le Vol, appuyez sur « ♪ Année du Groupe local » dans le ruban de voyage.'],
  it:['L’anno del Gruppo Locale','Dieci miliardi di anni del nostro vicinato come musica: la Via Lattea e Andromeda cadono l’una verso l’altra (o si mancano per poco: circa il 50 % per ciascun caso), con il Triangolo, le Nubi di Magellano e la nana del Sagittario sulle loro orbite; l’orbita di ogni satellite è un ritmo e le due grandi galassie, due bordoni che si chiudono avvicinandosi. Nel Volo, premi «♪ Anno del Gruppo Locale» nel nastro di viaggio.'],
  zh:['本星系群年','邻里的一百亿年化作音乐：银河系与仙女座星系相互坠落（或擦肩而过：两种可能各约 50 %），三角座星系、麦哲伦云和人马座矮星系沿各自的轨道运行；每个卫星星系的轨道是一种节奏，两个大星系是两个持续低音，靠近时音程收窄。在“飞行”中按旅行条里的“♪ 本星系群年”。'],
  ja:['局所銀河群年','私たちの近所の 100 億年を音楽にしました。天の川銀河とアンドロメダがたがいに落ち込み（またはすれ違い：どちらもおよそ 50 %）、さんかく座銀河、マゼラン雲、いて座矮小銀河がそれぞれの軌道を巡ります。衛星の軌道はリズム、二つの大きな銀河は近づくほど音程の狭まる二つのドローンです。「飛行」で旅のリボンの「♪ 局所銀河群年」を押してください。'],
  vi:['Năm của Nhóm Địa phương','Mười tỷ năm của vùng lân cận chúng ta thành âm nhạc: Ngân Hà và Tiên Nữ rơi về phía nhau (hoặc lướt qua nhau: mỗi khả năng khoảng 50 %), cùng Tam Giác, các đám mây Magellan và thiên hà lùn Nhân Mã trên quỹ đạo; quỹ đạo của mỗi vệ tinh là một nhịp, còn hai thiên hà lớn là hai âm nền thu hẹp khi chúng đến gần. Trong phần Bay, nhấn “♪ Năm của Nhóm Địa phương” trên thanh hành trình.'],
  bg:['Годината на Местната група','Десет милиарда години от нашия квартал като музика: Млечният път и Андромеда падат една към друга (или се разминават: около 50 % за всеки случай), а Триъгълникът, Магелановите облаци и джуджето в Стрелец обикалят по своите орбити; орбитата на всеки спътник е ритъм, а двете големи галактики са два бордона, които се стесняват, докато се приближават. В Полета натисни „♪ Година на Местната група“ в пътната лента.'],
  pt:['O ano do Grupo Local','Dez bilhões de anos da nossa vizinhança como música: a Via Láctea e Andrômeda caem uma em direção à outra (ou se desencontram: cerca de 50 % para cada caso), com o Triângulo, as Nuvens de Magalhães e a anã de Sagitário em suas órbitas; a órbita de cada satélite é um ritmo e as duas grandes galáxias, dois bordões que se fecham ao se aproximar. No Voo, toque em “♪ Ano do Grupo Local” na faixa de viagem.'],nn:['Lokalgruppeåret','Ti milliardar år av nabolaget vårt som musikk: Mjølkevegen og Andromeda fell mot kvarandre (eller bommar så vidt: omtrent 50 % sjanse kvar veg), med Trekanten, Magellanske skyer og dverggalaksen i Skytten i banane sine, banen til kvar satellitt ein rytme og dei to store galaksane to bordunstemmer som smeltar saman når dei nærmar seg. I Flukta trykkjer du på «♪ Lokalgruppeåret» i reisebandet.'],nb:['Lokalgruppens år','Ti milliarder år av nabolaget vårt som musikk: Melkeveien og Andromeda faller mot hverandre (eller bommer så vidt: omtrent 50 % sjanse hver vei), med Trekanten, Magellanske skyer og Skyttens dverggalakse i sine baner, hver satellitts bane en rytme og de to store galaksene to bordunstemmer som smelter sammen når de nærmer seg. I Flukten trykker du på «♪ Lokalgruppens år» i reisebåndet.']
 }},
 {id:'phones',d:'2026-10-24a',s:'♪',go:{p:'help.html',h:'phones'},t:{
  en:['The sound adapts to your phone','A new Lightest quality, and Eco now places the voices simply left and right. The Sound check can choose the quality and the sound route, and a new Help guide, “Your phone and the sound”, explains it all. Options your phone cannot use are greyed out.'],
  pl:['Dźwięk dostosowuje się do telefonu','Nowa jakość Najlżejsza, a Eko umieszcza teraz głosy po prostu w lewo i w prawo. Test dźwięku pozwala wybrać jakość i drogę dźwięku, a nowy przewodnik w Pomocy, „Telefon i dźwięk”, wszystko wyjaśnia. Opcje, z których telefon nie może skorzystać, są wyszarzone.'],
  cy:['Mae’r sain yn addasu i’ch ffôn','Ansawdd newydd, Ysgafnaf, ac mae Eco bellach yn gosod y lleisiau’n syml i’r chwith ac i’r dde. Gall y Prawf sain ddewis yr ansawdd a llwybr y sain, ac mae canllaw Cymorth newydd, “Eich ffôn a’r sain”, yn esbonio’r cyfan. Mae dewisiadau na all eich ffôn eu defnyddio wedi’u llwydo.'],
  de:['Der Klang passt sich deinem Handy an','Eine neue Qualität Minimal, und Öko platziert die Stimmen jetzt einfach links und rechts. Im Soundcheck lassen sich Qualität und Tonweg wählen, und eine neue Anleitung in der Hilfe, „Dein Handy und der Klang“, erklärt alles. Optionen, die dein Handy nicht nutzen kann, sind ausgegraut.'],
  es:['El sonido se adapta a tu teléfono','Una calidad nueva, Mínima, y Eco ahora coloca las voces simplemente a izquierda y derecha. La Prueba de sonido puede elegir la calidad y la ruta del sonido, y una nueva guía de la Ayuda, «Tu teléfono y el sonido», lo explica todo. Las opciones que tu teléfono no puede usar aparecen atenuadas.'],
  fr:['Le son s’adapte à votre téléphone','Une nouvelle qualité, Minimale, et Éco place désormais les voix simplement à gauche et à droite. Le Test du son peut choisir la qualité et le chemin du son, et un nouveau guide de l’Aide, « Votre téléphone et le son », explique tout. Les options que votre téléphone ne peut pas utiliser sont grisées.'],
  it:['Il suono si adatta al tuo telefono','Una nuova qualità, Minima, ed Eco ora colloca le voci semplicemente a sinistra e a destra. La Prova audio può scegliere la qualità e il percorso del suono, e una nuova guida dell’Aiuto, «Il tuo telefono e il suono», spiega tutto. Le opzioni che il tuo telefono non può usare sono in grigio.'],
  zh:['声音会适应你的手机','新增“最轻”音质，“省电”现在只做简单的左右定位。声音检测可以选择音质和声音路径，说明里的新指南《你的手机与声音》会解释一切。手机无法使用的选项会变灰。'],
  ja:['音がスマートフォンに合わせて変わります','新しい音質「最軽量」が加わり、「エコ」では声を左右だけにシンプルに配置するようになりました。サウンドチェックで音質と音の経路を選べます。使い方の新しいガイド「スマートフォンと音」がすべてを説明します。スマートフォンで使えない選択肢はグレー表示になります。'],
  vi:['Âm thanh thích ứng với điện thoại của bạn','Có mức chất lượng mới là Nhẹ nhất, và Tiết kiệm giờ đặt các giọng đơn giản sang trái và phải. Kiểm tra âm thanh có thể chọn chất lượng và đường âm thanh, và một hướng dẫn mới trong Trợ giúp, “Điện thoại của bạn và âm thanh”, giải thích tất cả. Các tùy chọn điện thoại của bạn không dùng được sẽ bị làm mờ.'],
  bg:['Звукът се нагажда към телефона ти','Ново качество Най-лек, а Икономичен вече разполага гласовете просто вляво и вдясно. Проверката на звука може да избира качеството и пътя на звука, а нов наръчник в Помощ, „Телефонът ти и звукът“, обяснява всичко. Опциите, които телефонът ти не може да използва, са посивени.'],
  pt:['O som se adapta ao seu celular','Uma qualidade nova, Mínima, e o Econômico agora posiciona as vozes de modo simples à esquerda e à direita. O Teste de som pode escolher a qualidade e o caminho do som, e um novo guia da Ajuda, “Seu celular e o som”, explica tudo. As opções que o seu celular não consegue usar ficam esmaecidas.'],nn:['Lyden tilpassar seg telefonen din','Ein ny Lettast kvalitet, og Øko plasserer no stemmene enkelt til venstre og høgre. Lydsjekken kan velje kvalitet og lydveg, og ei ny hjelperettleiing, «Telefonen din og lyden», forklarer alt. Val telefonen din ikkje kan bruke, er nedtona.'],nb:['Lyden tilpasser seg telefonen din','En ny Lettest kvalitet, og Øko plasserer nå stemmene enkelt til venstre og høyre. Lydsjekken kan velge kvalitet og lydvei, og en ny hjelpeveiledning, «Telefonen din og lyden», forklarer alt. Valg telefonen din ikke kan bruke, er nedtonet.'],
 }},
 {id:'mayaperc',d:'2026-10-20c',s:'⁘',go:{p:'dance.html',a:'style:mayaperc'},t:{
  en:['Maya percussion, a reconstruction','A new band in the World row: a percussion piece reconstructed from the instruments painted at Bonampak and found in excavations. No Maya music survives in notation; the rhythms follow the codex’s counts, turtle shells on thirteen and the drum on twenty, the sections following Venus, not any known Maya piece.'],
  pl:['Perkusja Majów, rekonstrukcja','Nowy zespół w rzędzie Świat: utwór perkusyjny zrekonstruowany z instrumentów namalowanych w Bonampak i odnalezionych w wykopaliskach. Muzyka Majów nie zachowała się w zapisie; rytmy idą za rachubami kodeksu, skorupy żółwi na trzynaście, bęben na dwadzieścia, części za Wenus, a nie za żadnym znanym utworem Majów.'],
  cy:['Offerynnau taro’r Maya, ail-greu','Band newydd yn rhes y Byd: darn taro wedi’i ail-greu o’r offerynnau a beintiwyd yn Bonampak ac a gafwyd mewn cloddiadau. Nid oes cerddoriaeth Maya wedi goroesi mewn nodiant; mae’r rhythmau’n dilyn cyfrifon y codecs, cregyn crwban ar dri ar ddeg a’r drwm ar ugain, a’r rhannau’n dilyn Gwener, nid unrhyw ddarn Maya hysbys.'],
  de:['Maya-Perkussion, eine Rekonstruktion','Eine neue Band in der Reihe Welt: ein Perkussionsstück, rekonstruiert aus den in Bonampak gemalten und in Grabungen gefundenen Instrumenten. Keine Musik der Maya ist in Notation erhalten; die Rhythmen folgen den Zählungen des Kodex, Schildkrötenpanzer auf der Dreizehn, die Trommel auf der Zwanzig, die Teile der Venus nach, keinem bekannten Maya-Stück.'],
  es:['Percusión maya, una reconstrucción','Una banda nueva en la fila Mundo: una pieza de percusión reconstruida a partir de los instrumentos pintados en Bonampak y hallados en excavaciones. No se conserva música maya escrita; los ritmos siguen las cuentas del códice, caparazones en el trece y el tambor en el veinte, con las secciones según Venus, no ninguna pieza maya conocida.'],
  fr:['Percussions mayas, une reconstitution','Un nouveau groupe dans la rangée Monde : une pièce de percussions reconstituée d’après les instruments peints à Bonampak et trouvés en fouilles. Aucune musique maya n’a survécu en notation ; les rythmes suivent les comptes du codex, carapaces sur le treize, tambour sur le vingt, les sections réglées par Vénus, et non une pièce maya connue.'],
  it:['Percussioni maya, una ricostruzione','Una nuova band nella fila Mondo: un brano per percussioni ricostruito dagli strumenti dipinti a Bonampak e ritrovati negli scavi. Nessuna musica maya è sopravvissuta in notazione; i ritmi seguono i computi del codice, carapaci sul tredici e tamburo sul venti, le sezioni secondo Venere, non un brano maya conosciuto.'],
  zh:['玛雅打击乐（重建）','“世界”一排新增一支乐队：根据博南帕克壁画中所绘、考古发掘所见乐器重建的打击乐。没有任何玛雅音乐以记谱形式留存；节奏依照抄本的计数，龟甲奏十三，鼓奏二十，乐段跟随金星，并非任何已知的玛雅乐曲。'],
  ja:['マヤの打楽器（復元）','ワールドの列に新しいバンド：ボナンパックに描かれ、発掘で見つかった楽器から復元した打楽器曲です。楽譜として残るマヤの音楽はありません。リズムは絵文書の数え方に従い、亀甲は十三、太鼓は二十を刻み、各部分は金星に従います。既知のマヤの曲ではありません。'],
  vi:['Bộ gõ Maya, một sự tái dựng','Một ban nhạc mới ở hàng Thế giới: một bản nhạc gõ tái dựng từ các nhạc cụ được vẽ ở Bonampak và tìm thấy khi khai quật. Không có âm nhạc Maya nào còn lại dưới dạng bản ghi; nhịp điệu theo các phép đếm của sách cổ, mai rùa đếm mười ba, trống đếm hai mươi, các đoạn theo Sao Kim, không phải một bản nhạc Maya nào đã biết.'],
  bg:['Маянска перкусия, реконструкция','Нова група в реда Световна музика: перкусионна пиеса, реконструирана по инструментите, рисувани в Бонампак и намерени при разкопки. Не е оцеляла маянска музика в запис; ритмите следват броенията на кодекса, черупките на тринайсетте, барабанът на двайсетте, частите според Венера, а не някаква известна маянска пиеса.'],
  pt:['Percussão maia, uma reconstrução','Uma banda nova na fileira Músicas do mundo: uma peça de percussão reconstruída a partir dos instrumentos pintados em Bonampak e encontrados em escavações. Nenhuma música maia sobreviveu em notação; os ritmos seguem as contagens do códice, cascos no treze e tambor no vinte, as seções seguindo Vênus, não uma peça maia conhecida.'],nn:['Mayaslagverk, ein rekonstruksjon','Eit nytt band i rada Verdsmusikk: eit slagverksstykke rekonstruert ut frå instrumenta måla i Bonampak og funne i utgravingar. Ingen mayamusikk er bevart i notasjon; rytmane følgjer teljingane i kodeksen, skjelpaddeskall på tretten og trommen på tjue, og delane følgjer Venus, ikkje noko kjent mayastykke.'],nb:['Mayaslagverk, en rekonstruksjon','Et nytt band i raden Verdensmusikk: et slagverksstykke rekonstruert ut fra instrumentene malt i Bonampak og funnet i utgravinger. Ingen mayamusikk er bevart i notasjon; rytmene følger kodeksens tellinger, skilpaddeskall på tretten og trommen på tjue, og delene følger Venus, ikke noe kjent mayastykke.']}},
 {id:'maya',d:'2026-10-20b',s:'✧',go:{p:'index.html',a:'thinker:maya'},t:{
  en:['The Maya: the Venus table','The Dresden Codex’s Venus table joins the dial: the 260-day count on turtle shell and drum, and a clay flute for Venus through its four stations and its eight-year return, or heard from Chichén Itzá at today’s date with Venus where it really is. A respectful reconstruction; no Maya text describes planetary music.'],
  pl:['Majowie: tablica Wenus','Na tarczę trafia tablica Wenus z Kodeksu drezdeńskiego: rachuba 260 dni na skorupie żółwia i bębnie oraz gliniany flet dla Wenus przez jej cztery stacje i ośmioletni powrót; albo słuchane z Chichén Itzá w dzisiejszej dacie, z Wenus tam, gdzie naprawdę jest. Pełna szacunku rekonstrukcja; żaden tekst Majów nie opisuje muzyki planet.'],
  cy:['Y Maya: tabl Gwener','Mae tabl Gwener Codecs Dresden yn ymuno â’r deial: y cyfrif 260 diwrnod ar gragen crwban a drwm, a ffliwt glai i Wener drwy ei phedair gorsaf a’i dychweliad wyth mlynedd; neu fel y’i clywir o Chichén Itzá ar ddyddiad heddiw gyda Gwener lle mae hi go iawn. Ail-greu parchus; nid oes testun Maya yn disgrifio cerddoriaeth y planedau.'],
  de:['Die Maya: die Venustafel','Die Venustafel des Dresdner Kodex kommt auf die Scheibe: die Zählung von 260 Tagen auf Schildkrötenpanzer und Trommel und eine Tonflöte für die Venus durch ihre vier Stationen und ihre Wiederkehr nach acht Jahren; oder von Chichén Itzá aus gehört, am heutigen Datum, mit der Venus dort, wo sie wirklich steht. Eine respektvolle Rekonstruktion; kein Text der Maya beschreibt Planetenmusik.'],
  es:['Los mayas: la tabla de Venus','La tabla de Venus del Códice de Dresde llega al dial: la cuenta de 260 días en caparazón de tortuga y tambor, y una flauta de barro para Venus a lo largo de sus cuatro estaciones y su regreso a los ocho años; u oída desde Chichén Itzá en la fecha de hoy, con Venus donde realmente está. Una reconstrucción respetuosa; ningún texto maya describe una música de los planetas.'],
  fr:['Les Mayas : la table de Vénus','La table de Vénus du Codex de Dresde rejoint le cadran : le compte de 260 jours à la carapace de tortue et au tambour, et une flûte d’argile pour Vénus au fil de ses quatre stations et de son retour au bout de huit ans ; ou entendu depuis Chichén Itzá à la date du jour, Vénus là où elle est vraiment. Une reconstitution respectueuse ; aucun texte maya ne décrit une musique des planètes.'],
  it:['I Maya: la tavola di Venere','La tavola di Venere del Codice di Dresda arriva sul quadrante: il computo di 260 giorni su carapace di tartaruga e tamburo, e un flauto d’argilla per Venere attraverso le sue quattro stazioni e il ritorno dopo otto anni; oppure ascoltato da Chichén Itzá alla data di oggi, con Venere dove si trova davvero. Una ricostruzione rispettosa; nessun testo maya descrive una musica dei pianeti.'],
  zh:['玛雅：金星表','德累斯顿抄本的金星表来到表盘：260 天历法由龟甲和皮鼓奏出，一支陶笛代表金星，历经四个阶段和八年的回归；也可以从奇琴伊察按今天的日期聆听，金星就在它真实的位置。这是怀着敬意的重建；没有任何玛雅文献描述行星的音乐。'],
  ja:['マヤ：金星表','ドレスデン絵文書の金星表がダイヤルに加わりました。260日暦を亀甲と太鼓で、金星を土笛で、その四つの段階と八年後の回帰まで。チチェン・イッツァで聴けば、今日の日付と実際の金星の位置で。敬意をもった復元であり、惑星の音楽を記したマヤの文献はありません。'],
  vi:['Người Maya: bảng Sao Kim','Bảng Sao Kim của Sách cổ Dresden đến với mặt số: phép đếm 260 ngày trên mai rùa và trống, và một cây sáo đất nung cho Sao Kim qua bốn trạm và lần trở lại sau tám năm; hoặc nghe từ Chichén Itzá ở ngày hôm nay, với Sao Kim ở đúng nơi nó đang ở. Một sự tái dựng đầy tôn trọng; không có văn bản Maya nào mô tả âm nhạc của các hành tinh.'],
  bg:['Маите: таблицата на Венера','Таблицата на Венера от Дрезденския кодекс идва на циферблата: броенето от 260 дни на костенурча черупка и барабан и глинена флейта за Венера през четирите ѝ станции и връщането ѝ след осем години; или чуто от Чичен Ица на днешната дата, с Венера там, където наистина е. Реконструкция с уважение; нито един маянски текст не описва музика на планетите.'],
  pt:['Os maias: a tabela de Vênus','A tabela de Vênus do Códice de Dresden chega ao mostrador: a contagem de 260 dias no casco de tartaruga e no tambor, e uma flauta de barro para Vênus por suas quatro estações e seu retorno após oito anos; ou ouvida de Chichén Itzá na data de hoje, com Vênus onde realmente está. Uma reconstrução respeitosa; nenhum texto maia descreve uma música dos planetas.'],nn:['Mayaene: Venus-tabellen','Venus-tabellen i Dresden-kodeksen kjem til skiva: teljinga på 260 dagar på skjelpaddeskall og tromme, og ei leirfløyte for Venus gjennom dei fire stasjonane og den åtteårige attendekomsten, eller høyrt frå Chichén Itzá på datoen i dag med Venus der ho verkeleg står. Ein respektfull rekonstruksjon; ingen mayatekst skildrar planetmusikk.'],nb:['Mayaene: Venus-tabellen','Dresden-kodeksens Venus-tabell kommer til skiven: tellingen på 260 dager på skilpaddeskall og tromme, og en leirfløyte for Venus gjennom de fire stasjonene og den åtteårige tilbakekomsten, eller hørt fra Chichén Itzá på dagens dato med Venus der den virkelig står. En respektfull rekonstruksjon; ingen mayatekst beskriver planetmusikk.']}},
 {id:'java',d:'2026-10-20a',s:'◌',go:{p:'index.html',a:'thinker:java'},t:{
  en:['Java: the gamelan and the calendar','A living tradition joins the dial: the Javanese calendar’s five-day and seven-day weeks played as a gamelan in sléndro, the great gong where they coincide, after Judith Becker’s reading, or heard from Yogyakarta with the planets as gamelan parts.'],
  pl:['Jawa: gamelan i kalendarz','Na tarczy pojawia się żywa tradycja: tydzień pięcio- i siedmiodniowy jawajskiego kalendarza grane przez gamelan w sléndro, wielki gong tam, gdzie się spotykają, za odczytaniem Judith Becker; albo słuchane z Yogyakarty, z planetami jako partiami gamelanu.'],
  cy:['Jafa: y gamelan a’r calendr','Mae traddodiad byw yn ymuno â’r deial: wythnosau pum diwrnod a saith diwrnod y calendr Jafanaidd wedi’u chwarae gan gamelan mewn sléndro, y gong mawr lle maen nhw’n cyd-daro, ar sail darlleniad Judith Becker; neu fel y’u clywir o Yogyakarta, gyda’r planedau’n rhannau o’r gamelan.'],
  de:['Java: das Gamelan und der Kalender','Eine lebendige Tradition kommt auf die Scheibe: die Fünf- und Siebentagewoche des javanischen Kalenders, gespielt von einem Gamelan in Sléndro, der große Gong, wo sie zusammenfallen, nach Judith Beckers Deutung; oder von Yogyakarta aus gehört, mit den Planeten als Gamelan-Stimmen.'],
  es:['Java: el gamelan y el calendario','Una tradición viva llega al dial: las semanas de cinco y de siete días del calendario javanés tocadas por un gamelan en sléndro, con el gran gong donde coinciden, según la lectura de Judith Becker; u oídas desde Yogyakarta, con los planetas como partes del gamelan.'],
  fr:['Java : le gamelan et le calendrier','Une tradition vivante rejoint le cadran : les semaines de cinq et de sept jours du calendrier javanais jouées par un gamelan en sléndro, le grand gong là où elles coïncident, d’après la lecture de Judith Becker ; ou entendues depuis Yogyakarta, les planètes devenues parties du gamelan.'],
  it:['Giava: il gamelan e il calendario','Una tradizione viva arriva sul quadrante: le settimane di cinque e di sette giorni del calendario giavanese suonate da un gamelan in sléndro, con il grande gong dove coincidono, secondo la lettura di Judith Becker; oppure ascoltate da Yogyakarta, con i pianeti come parti del gamelan.'],
  zh:['爪哇：甘美兰与历法','一个活着的传统来到表盘：爪哇历法的五天周与七天周由斯伦德罗甘美兰奏出，两者重合时大锣响起，依据朱迪丝·贝克尔的解读；也可以从日惹聆听，行星化作甘美兰的各个声部。'],
  ja:['ジャワ：ガムランと暦','生きた伝統がダイヤルに加わりました。ジャワ暦の五日と七日の週をスレンドロのガムランが奏で、両者が重なるところで大ゴンが鳴ります（ジュディス・ベッカーの解釈にもとづく）。ジョグジャカルタで聴けば、惑星がガムランのパートになります。'],
  vi:['Java: gamelan và lịch','Một truyền thống sống động đến với mặt số: tuần năm ngày và tuần bảy ngày của lịch Java được dàn gamelan chơi ở sléndro, gong lớn vang nơi chúng trùng nhau, theo cách đọc của Judith Becker; hoặc nghe từ Yogyakarta, với các hành tinh là các bè gamelan.'],
  bg:['Ява: гамеланът и календарът','Жива традиция идва на циферблата: петдневната и седемдневната седмица на яванския календар, изсвирени от гамелан в слендро, с големия гонг там, където съвпадат, по прочита на Джудит Бекър; или чути от Джокякарта, с планетите като партии от гамелана.'],
  pt:['Java: o gamelan e o calendário','Uma tradição viva chega ao mostrador: as semanas de cinco e de sete dias do calendário javanês tocadas por um gamelan em sléndro, com o grande gong onde coincidem, a partir da leitura de Judith Becker; ou ouvidas de Yogyakarta, com os planetas como partes do gamelan.'],nn:['Java: gamelanen og kalenderen','Ein levande tradisjon kjem til skiva: femdagars- og sjudagarsveka i den javanesiske kalenderen spelt som ein gamelan i sléndro, med den store gongen der dei fell saman, etter lesinga til Judith Becker, eller høyrt frå Yogyakarta med planetane som gamelanstemmer.'],nb:['Java: gamelanen og kalenderen','En levende tradisjon kommer til skiven: den javanesiske kalenderens femdagers- og sjudagersuke spilt som en gamelan i sléndro, med den store gongen der de faller sammen, etter Judith Beckers lesning, eller hørt fra Yogyakarta med planetene som gamelanstemmer.']}},
 {id:'gamelan',d:'2026-10-20a',s:'≋',go:{p:'dance.html',a:'style:gamelan'},t:{
  en:['Gamelan on the Dance page','A new band in the World row: the planets as a gamelan, in the manner of Java and Bali, nothing quoted. A Javanese lancaran round the great gong, then the energy of Balinese gong kebyar, the Galilean moons interlocking in kotekan, and a slow section in irama dados.'],
  pl:['Gamelan na stronie Taniec','Nowy zespół w rzędzie Świat: planety jako gamelan, w duchu Jawy i Bali, nic nie jest cytowane. Jawajski lancaran wokół wielkiego gongu, potem energia balijskiego gong kebyar, księżyce galileuszowe splecione w kotekan i wolna część w irama dados.'],
  cy:['Gamelan ar y dudalen Ddawns','Band newydd yn rhes y Byd: y planedau fel gamelan, yn null Jafa a Bali, dim wedi’i ddyfynnu. Lancaran Jafanaidd o gwmpas y gong mawr, wedyn egni gong kebyar Bali, lleuadau Galileo’n cydblethu mewn kotekan, a rhan araf mewn irama dados.'],
  de:['Gamelan auf der Tanzseite','Eine neue Band in der Reihe Welt: die Planeten als Gamelan, nach Art Javas und Balis, nichts zitiert. Ein javanischer Lancaran um den großen Gong, dann die Energie des balinesischen Gong Kebyar, die Galileischen Monde verzahnt im Kotekan, und ein langsamer Teil in Irama dados.'],
  es:['Gamelan en la página de Baile','Una banda nueva en la fila Mundo: los planetas como un gamelan, a la manera de Java y Bali, nada citado. Un lancaran javanés en torno al gran gong, luego la energía del gong kebyar balinés, las lunas galileanas entrelazadas en kotekan y una sección lenta en irama dados.'],
  fr:['Le gamelan sur la page Danse','Un nouveau groupe dans la rangée Monde : les planètes en gamelan, à la manière de Java et de Bali, rien n’est cité. Un lancaran javanais autour du grand gong, puis l’énergie du gong kebyar balinais, les lunes galiléennes entrecroisées en kotekan, et une section lente en irama dados.'],
  it:['Il gamelan nella pagina Danza','Una nuova band nella fila Mondo: i pianeti come un gamelan, alla maniera di Giava e Bali, nulla è citato. Un lancaran giavanese attorno al grande gong, poi l’energia del gong kebyar balinese, le lune galileiane intrecciate nel kotekan e una sezione lenta in irama dados.'],
  zh:['舞蹈页面上的甘美兰','“世界”一排新增一支乐队：行星化身甘美兰，仿照爪哇与巴厘的风格，不引用任何乐曲。先是围绕大锣的爪哇兰卡兰，然后是巴厘“锣克比亚尔”的活力，伽利略卫星以科特坎交错演奏，最后是伊拉马·达多斯的慢段。'],
  ja:['ダンスページにガムラン','ワールドの列に新しいバンド：惑星たちがガムランに。ジャワとバリの様式に倣い、曲の引用はありません。大ゴンを中心にしたジャワのランチャラン、バリのゴン・クビャールの勢い、ガリレオ衛星が組み合わさるコテカン、そしてイラマ・ダドスのゆったりした部分。'],
  vi:['Gamelan trên trang Nhảy','Một ban nhạc mới ở hàng Thế giới: các hành tinh thành một dàn gamelan, theo lối Java và Bali, không trích dẫn gì. Một bài lancaran Java quanh gong lớn, rồi năng lượng của gong kebyar Bali, các vệ tinh Galileo đan xen trong kotekan, và một đoạn chậm ở irama dados.'],
  bg:['Гамелан на страницата Танц','Нова група в реда Световна музика: планетите като гамелан, в духа на Ява и Бали, нищо не е цитирано. Явански ланчаран около големия гонг, после енергията на балийския гонг кебяр, галилеевите луни, преплетени в котекан, и бавна част в ирама дадос.'],
  pt:['Gamelan na página Dança','Uma banda nova na fileira Músicas do mundo: os planetas como um gamelan, à maneira de Java e Bali, nada citado. Um lancaran javanês em torno do grande gong, depois a energia do gong kebyar balinês, as luas galileanas entrelaçadas em kotekan e uma seção lenta em irama dados.'],nn:['Gamelan på Dans-sida','Eit nytt band i rada Verdsmusikk: planetane som ein gamelan, i stil med Java og Bali, utan sitat. Ein javanesisk lancaran rundt den store gongen, så energien i balinesisk gong kebyar, dei galileiske månane til Jupiter som blir vevde saman i kotekan, og ein langsam del i irama dados.'],nb:['Gamelan på Dans-siden','Et nytt band i raden Verdensmusikk: planetene som en gamelan, i stil med Java og Bali, uten sitater. En javanesisk lancaran rundt den store gongen, så energien i balinesisk gong kebyar, Jupiters galileiske måner som veves sammen i kotekan, og en langsom del i irama dados.']}},
 {id:'sarngadeva',d:'2026-10-19c',s:'◎',go:{p:'index.html',a:'thinker:sarngadeva'},t:{
  en:['Śārṅgadeva and the Ocean of Music','A new heaven on the dial: the Saṅgītaratnākara’s nāda rising through the body, its vīṇā of twenty-two strings and its seven svaras on the continents of their birth, or heard from Devagiri with the grahas plucking their śrutis.'],
  pl:['Śārṅgadewa i Ocean muzyki','Nowe niebo na tarczy: nāda Saṅgītaratnākary wznosząca się przez ciało, jej wīna o dwudziestu dwóch strunach i siedem swar na kontynentach ich narodzin, albo słuchane z Dewagiri, gdy grahy szarpią swoje śrutie.'],
  cy:['Śārṅgadeva a Chefnfor Cerddoriaeth','Nef newydd ar y deial: nāda’r Saṅgītaratnākara yn codi drwy’r corff, ei vīṇā dau dant ar hugain a’i saith svara ar gyfandiroedd eu geni, neu fel y’u clywir o Devagiri gyda’r grahas yn plycio eu śrutis.'],
  de:['Śārṅgadeva und der Ozean der Musik','Ein neuer Himmel auf der Scheibe: das Nāda des Saṅgītaratnākara, das durch den Körper aufsteigt, seine Vīṇā mit zweiundzwanzig Saiten und die sieben Svaras auf den Kontinenten ihrer Geburt, oder von Devagiri aus gehört, wenn die Grahas ihre Śrutis zupfen.'],
  es:['Śārṅgadeva y el Océano de la música','Un cielo nuevo en el dial: el nāda del Saṅgītaratnākara subiendo por el cuerpo, su vīṇā de veintidós cuerdas y sus siete svaras en los continentes donde nacieron, u oídos desde Devagiri con los grahas pulsando sus śrutis.'],
  fr:['Śārṅgadeva et l’Océan de la musique','Un nouveau ciel sur le cadran : le nāda du Saṅgītaratnākara qui monte dans le corps, sa vīṇā à vingt-deux cordes et ses sept svaras sur les continents de leur naissance, ou entendus depuis Devagiri, les grahas pinçant leurs śrutis.'],
  it:['Śārṅgadeva e l’Oceano della musica','Un nuovo cielo sul quadrante: il nāda del Saṅgītaratnākara che sale nel corpo, la sua vīṇā a ventidue corde e i sette svara sui continenti della loro nascita, oppure ascoltati da Devagiri con i graha che pizzicano le loro śruti.'],
  zh:['夏楞伽提婆与音乐之海','星盘上的新天空：《乐海》中沿身体升起的纳达、二十二弦的维纳琴，以及生于各自大洲的七个斯瓦拉；或从德瓦吉里聆听，格拉哈拨响各自的什鲁提。'],
  ja:['シャールンガデーヴァと音楽の海','星図に新しい天：『サンギータ・ラトナーカラ』の、身体を昇るナーダ、二十二弦のヴィーナー、生まれた大陸の上の七つのスヴァラ。デーヴァギリから聴けば、グラハがそれぞれのシュルティを弾きます。'],
  vi:['Śārṅgadeva và Biển âm nhạc','Một bầu trời mới trên mặt số: nāda của Saṅgītaratnākara dâng lên trong thân thể, cây vīṇā hai mươi hai dây và bảy svara trên các lục địa nơi chúng sinh ra, hoặc nghe từ Devagiri khi các graha gảy śruti của mình.'],
  bg:['Шарнгадева и Океанът на музиката','Ново небе на циферблата: надата на „Сангитаратнакара“, която се издига през тялото, вината ѝ с двайсет и две струни и седемте свари на континентите, където са родени, или чути от Девагири, докато грахите дърпат шрутите си.'],
  pt:['Śārṅgadeva e o Oceano da música','Um céu novo no mostrador: o nāda do Saṅgītaratnākara subindo pelo corpo, sua vīṇā de vinte e duas cordas e seus sete svaras nos continentes onde nasceram, ou ouvidos de Devagiri com os grahas dedilhando suas śrutis.'],nn:['Śārṅgadeva og Musikkens hav','Ein ny himmel på skiva: nāda i Saṅgītaratnākara som stig gjennom kroppen, vīṇāen med tjueto strenger og dei sju svaraane på kontinenta der dei vart fødde, eller høyrt frå Devagiri med grahaane som plukkar śrutiane sine.'],nb:['Śārṅgadeva og Musikkens hav','En ny himmel på skiven: Saṅgītaratnākaras nāda som stiger gjennom kroppen, vīṇāen med tjueto strenger og de sju svaraene på kontinentene der de ble født, eller hørt fra Devagiri med grahaene som plukker sine śrutier.']}},
 {id:'backdrop',d:'2026-10-19b',s:'❂',go:{p:'dance.html'},t:{
  en:['The background dances too','In Dance the page behind the floor now pulses with the music: each planet’s colour blooms as its god plays, or a swirl of glowing hydrogen turns with the beat and swells at the drop. Choose Planets, Hydrogen or Off under Backdrop, above the dance floor.'],
  pl:['Tło też tańczy','W Tańcu tło za parkietem pulsuje teraz z muzyką: kolor każdej planety rozbłyska, gdy gra jej bóg, albo wir świecącego wodoru obraca się w rytm i wzbiera przy dropie. Wybierz Planety, Wodór lub Wyłączone w polu Tło nad parkietem.'],
  cy:['Mae’r cefndir yn dawnsio hefyd','Yn Dawns, mae’r dudalen y tu ôl i’r llawr bellach yn curo gyda’r gerddoriaeth: lliw pob planed yn blodeuo wrth i’w duw chwarae, neu chwyrlïad o hydrogen disglair yn troi gyda’r curiad ac yn chwyddo ar y cwymp. Dewiswch Planedau, Hydrogen neu Diffodd o dan Cefnlen, uwchben y llawr dawns.'],
  de:['Auch der Hintergrund tanzt','Im Tanz pulsiert die Seite hinter der Tanzfläche jetzt mit der Musik: Die Farbe jedes Planeten leuchtet auf, wenn sein Gott spielt, oder ein Wirbel aus leuchtendem Wasserstoff dreht sich im Takt und schwillt beim Drop an. Wähle Planeten, Wasserstoff oder Aus unter Hintergrund, über der Tanzfläche.'],
  es:['El fondo también baila','En Danza, la página detrás de la pista late ahora con la música: el color de cada planeta se enciende cuando toca su dios, o un remolino de hidrógeno luminoso gira con el ritmo y crece en el drop. Elige Planetas, Hidrógeno o Apagado en Fondo, encima de la pista.'],
  fr:['L’arrière-plan danse aussi','Dans la Danse, la page derrière la piste bat désormais avec la musique : la couleur de chaque planète s’épanouit quand son dieu joue, ou un tourbillon d’hydrogène lumineux tourne avec le rythme et s’enfle au drop. Choisissez Planètes, Hydrogène ou Désactivé sous Arrière-plan, au-dessus de la piste.'],
  it:['Anche lo sfondo balla','Nella Danza la pagina dietro la pista ora pulsa con la musica: il colore di ogni pianeta si accende quando suona il suo dio, oppure un vortice di idrogeno luminoso gira con il ritmo e si gonfia al drop. Scegli Pianeti, Idrogeno o Spento in Sfondo, sopra la pista.'],
  zh:['背景也在起舞','在“舞蹈”页面，舞池后的背景现在会随音乐脉动：每颗行星的神演奏时，它的颜色便亮起；或是一团发光的氢气随节拍旋转，在高潮处涌起。在舞池上方的“背景”中选择“行星”“氢气”或“关闭”。'],
  ja:['背景も踊ります','「舞」では、フロアの後ろの背景が音楽に合わせて脈打つようになりました。神が演奏するとその惑星の色が灯り、または光る水素の渦がビートに合わせて回り、ドロップで大きく広がります。ダンスフロアの上の「背景」で「惑星」「水素」「オフ」を選べます。'],
  vi:['Nền cũng nhảy múa','Trong Vũ điệu, phần nền phía sau sàn nhảy giờ đập theo âm nhạc: màu của mỗi hành tinh bừng sáng khi vị thần của nó chơi, hoặc một vòng xoáy khí hydro phát sáng xoay theo nhịp và bùng lên ở đoạn drop. Chọn Hành tinh, Hydro hoặc Tắt ở mục Nền, phía trên sàn nhảy.'],
  bg:['И фонът танцува','В „Танц“ фонът зад дансинга вече пулсира с музиката: цветът на всяка планета светва, когато свири нейният бог, или вихър от светещ водород се върти в ритъма и набъбва при дропа. Избери Планети, Водород или Изкл. в полето Фон, над дансинга.'],
  pt:['O fundo também dança','Na Dança, a página atrás da pista agora pulsa com a música: a cor de cada planeta acende quando o seu deus toca, ou um redemoinho de hidrogênio brilhante gira com o ritmo e cresce no drop. Escolha Planetas, Hidrogênio ou Desligado em Fundo, acima da pista.'],nn:['Bakgrunnen dansar òg','I Dans pulserer no sida bak dansegolvet med musikken: fargen til kvar planet blomstrar når guden spelar, eller ein virvel av gløyande hydrogen dreiar seg med beaten og svulmar ved dropet. Vel Planetar, Hydrogen eller Av under Bakgrunn, over dansegolvet.'],nb:['Bakgrunnen danser også','I Dans pulserer nå siden bak dansegulvet med musikken: hver planets farge blomstrer når guden spiller, eller en virvel av glødende hydrogen dreier seg med beaten og svulmer ved dropet. Velg Planeter, Hydrogen eller Av under Bakgrunn, over dansegulvet.']}},
 {id:'chapters',d:'2026-10-19',s:'☰',go:{p:'index.html',h:'talk'},t:{
  en:['The talk, in six movements','The talk now has chapters: ☰ Chapters in its control bar jumps to any movement, and each one’s start is marked on the progress line. A new movement, Instruments, plays the Synth in Planets and Galaxy mode, Listen and Meditate, and the Flight and the band gain new scenes: every named moon, Pallas’s measured colours, the Horsehead, the Galactic year, Beethoven, Wagner and a rāga.'],
  pl:['Prelekcja w sześciu częściach','Prelekcja ma teraz rozdziały: ☰ Rozdziały na pasku sterowania przenoszą do dowolnej części, a początek każdej jest zaznaczony na pasku postępu. Nowa część, Instrumenty, gra na Syntezatorze w trybie Planety i Galaktyka, pokazuje Słuchaj i Medytację, a Lot i zespół zyskują nowe sceny: każdy nazwany księżyc, zmierzone barwy Pallas, Koński Łeb, rok galaktyczny, Beethovena, Wagnera i rāgę.'],
  cy:['Y sgwrs, mewn chwe rhan','Mae gan y sgwrs benodau nawr: mae ☰ Penodau ar ei bar rheoli yn neidio i unrhyw ran, ac mae dechrau pob un wedi’i farcio ar y llinell gynnydd. Mae rhan newydd, Offerynnau, yn chwarae’r Synth yn y modd Planedau a Galaeth, Gwrando a Myfyrio, ac mae Hedfan a’r band yn cael golygfeydd newydd: pob lleuad ag enw, lliwiau mesuredig Pallas, Pen y Ceffyl, y flwyddyn galaethol, Beethoven, Wagner a rāga.'],
  de:['Der Vortrag in sechs Sätzen','Der Vortrag hat jetzt Kapitel: ☰ Kapitel in der Steuerleiste springt zu jedem Satz, und jeder Anfang ist auf der Fortschrittslinie markiert. Ein neuer Satz, Instrumente, spielt den Synthesizer im Planeten- und Galaxis-Modus, Zuhören und Meditation, und Flug und Band bekommen neue Szenen: jeder benannte Mond, die gemessenen Farben der Pallas, der Pferdekopf, das galaktische Jahr, Beethoven, Wagner und ein Rāga.'],
  es:['La charla, en seis movimientos','La charla tiene ahora capítulos: ☰ Capítulos, en su barra de control, salta a cualquier movimiento, y el comienzo de cada uno está marcado en la línea de progreso. Un movimiento nuevo, Instrumentos, toca el Sintetizador en modo Planetas y Galaxia, Escuchar y Meditar, y el Vuelo y la banda suman escenas: cada luna con nombre, los colores medidos de Palas, la Cabeza de Caballo, el año galáctico, Beethoven, Wagner y un rāga.'],
  fr:['La présentation en six mouvements','La présentation a désormais des chapitres : ☰ Chapitres, dans sa barre de commandes, mène à n’importe quel mouvement, et le début de chacun est marqué sur la ligne de progression. Un nouveau mouvement, Instruments, joue le Synthé en mode Planètes et Galaxie, Écouter et Méditer, et le Vol et le groupe gagnent de nouvelles scènes : chaque lune nommée, les couleurs mesurées de Pallas, la Tête de Cheval, l’année galactique, Beethoven, Wagner et un rāga.'],
  it:['La presentazione in sei movimenti','La presentazione ora ha i capitoli: ☰ Capitoli nella barra dei comandi porta a qualsiasi movimento, e l’inizio di ciascuno è segnato sulla linea di avanzamento. Un nuovo movimento, Strumenti, suona il Synth in modalità Pianeti e Galassia, Ascolta e Medita, e il Volo e la band guadagnano nuove scene: ogni luna con un nome, i colori misurati di Pallade, la Testa di Cavallo, l’anno galattico, Beethoven, Wagner e un rāga.'],
  zh:['六个乐章的讲解','讲解现在有了章节：点按控制栏中的“☰ 章节”可跳到任一乐章，每个乐章的开头都标在进度线上。新乐章“乐器”演奏行星与银河模式的合成器，并介绍聆听与冥想；“飞行”和乐队也新增了场景：每颗命名的卫星、智神星的实测颜色、马头星云、银河年、贝多芬、瓦格纳和一首拉格。'],
  ja:['六つの楽章になった解説','解説にチャプターができました。操作バーの「☰ チャプター」で好きな楽章へ移動でき、各楽章の始まりは進行バーに印が付きます。新しい楽章「楽器」では、惑星モードと銀河モードのシンセ、「聴く」、瞑想を紹介。飛行とバンドにも新しい場面が加わりました：名前のあるすべての衛星、パラスの実測された色、馬頭星雲、銀河年、ベートーヴェン、ワーグナー、そしてラーガ。'],
  vi:['Bài thuyết trình gồm sáu chương','Bài thuyết trình giờ đã có các chương: ☰ Chương trên thanh điều khiển đưa bạn tới bất kỳ chương nào, và điểm bắt đầu của mỗi chương được đánh dấu trên thanh tiến trình. Một chương mới, Nhạc cụ, chơi Synth ở chế độ Hành tinh và Thiên hà, giới thiệu Lắng nghe và Thiền; phần Bay và ban nhạc có thêm cảnh mới: mọi mặt trăng có tên, màu sắc đã đo của Pallas, Tinh vân Đầu Ngựa, năm thiên hà, Beethoven, Wagner và một rāga.'],
  bg:['Представянето в шест части','Представянето вече има глави: ☰ Глави в лентата за управление отвежда до всяка част, а началото на всяка е отбелязано на лентата за напредъка. Нова част, Инструменти, свири на Синтезатора в режим Планети и Галактика, показва Слушай и Медитацията, а Полетът и групата получават нови сцени: всяка луна с име, измерените цветове на Палада, Конската глава, галактичната година, Бетовен, Вагнер и рага.'],
  pt:['A apresentação em seis movimentos','A apresentação agora tem capítulos: ☰ Capítulos, na barra de controle, leva a qualquer movimento, e o início de cada um fica marcado na linha de progresso. Um movimento novo, Instrumentos, toca o Sintetizador nos modos Planetas e Galáxia, Ouvir e Meditar, e o Voo e a banda ganham cenas novas: cada lua com nome, as cores medidas de Palas, a Cabeça de Cavalo, o ano galáctico, Beethoven, Wagner e um rāga.'],nn:['Foredraget, i seks satsar','Foredraget har no kapittel: ☰ Kapittel i kontrollfeltet hoppar til kva sats som helst, og starten på kvar er markert på framdriftslinja. Ein ny sats, Instrument, spelar synthen i modusane Planetar og Galakse, Lytt og Meditasjon, og Flukta og bandet får nye scenar: kvar måne med namn, dei målte fargane til Pallas, Hestehovudtåka, det galaktiske året, Beethoven, Wagner og ein rāga.'],nb:['Foredraget, i seks satser','Foredraget har nå kapitler: ☰ Kapitler i kontrollfeltet hopper til hvilken som helst sats, og starten på hver er markert på fremdriftslinjen. En ny sats, Instrumenter, spiller synthen i modusene Planeter og Galakse, Lytt og Meditasjon, og Flukten og bandet får nye scener: hver navngitte måne, Pallas’ målte farger, Hestehodetåken, det galaktiske året, Beethoven, Wagner og en rāga.']}},
 {id:'narrate',d:'2026-10-18d',s:'❦',go:{p:'index.html',h:'talk'},t:{
  en:['Urania narrates the talk','The self-running talk can now be read aloud by Urania, the Muse of astronomy, in your language. Press 🔊 Narrate in its control bar, or choose “Narrate the talk” on its opening card; the music steps back while she speaks.'],
  pl:['Urania czyta prelekcję','Prelekcję może teraz czytać na głos Urania, muza astronomii, w twoim języku. Naciśnij 🔊 Lektor na pasku sterowania albo wybierz „Prelekcja z lektorem” na karcie początkowej; gdy mówi, muzyka cichnie.'],
  cy:['Wrania’n adrodd y sgwrs','Gall Wrania, Awen seryddiaeth, ddarllen y sgwrs hunanredeg yn uchel yn eich iaith chi. Pwyswch 🔊 Adrodd ar ei bar rheoli, neu dewiswch “Adrodd y sgwrs” ar ei cherdyn agoriadol; mae’r gerddoriaeth yn tawelu tra bydd hi’n siarad.'],
  de:['Urania liest den Vortrag','Den selbstlaufenden Vortrag kann dir jetzt Urania, die Muse der Astronomie, in deiner Sprache vorlesen. Tippe in der Steuerleiste auf 🔊 Vorlesen oder wähle auf der Startkarte „Den Vortrag vorlesen“; während sie spricht, tritt die Musik zurück.'],
  es:['Urania narra la charla','Urania, la musa de la astronomía, puede ahora leer en voz alta la charla automática en tu idioma. Pulsa 🔊 Narrar en su barra de control o elige «Narrar la charla» en la tarjeta inicial; la música baja mientras habla.'],
  fr:['Uranie raconte la présentation','Uranie, la muse de l’astronomie, peut désormais lire à voix haute la présentation automatique, dans votre langue. Touchez 🔊 Narration dans sa barre de commandes, ou choisissez « Écouter la narration » sur sa carte d’ouverture ; la musique s’efface pendant qu’elle parle.'],
  it:['Urania narra la presentazione','Ora Urania, la musa dell’astronomia, può leggere ad alta voce la presentazione automatica nella tua lingua. Tocca 🔊 Narrazione nella barra dei comandi, oppure scegli «Ascolta la narrazione» nella scheda iniziale; mentre parla, la musica si abbassa.'],
  zh:['乌拉尼亚为你讲解','自动讲解现在可以由司掌天文的缪斯乌拉尼亚用你的语言朗读。点按控制栏中的“🔊 朗读”，或在开场卡片上选择“朗读讲解”；她讲话时，音乐会轻轻退后。'],
  ja:['ウーラニアーが解説を朗読','自動再生の解説を、天文をつかさどるムーサ、ウーラニアーがあなたの言語で読み上げられるようになりました。操作バーの「🔊 朗読」を押すか、最初のカードで「解説を朗読で聴く」を選んでください。彼女が話すあいだ、音楽は控えめになります。'],
  vi:['Urania đọc bài thuyết trình','Giờ đây Urania, nàng thơ của thiên văn học, có thể đọc to bài thuyết trình tự chạy bằng ngôn ngữ của bạn. Nhấn 🔊 Đọc lời trên thanh điều khiển, hoặc chọn “Nghe đọc bài thuyết trình” trên thẻ mở đầu; âm nhạc lắng xuống khi nàng nói.'],
  bg:['Урания разказва представянето','Самостоятелното представяне вече може да бъде прочетено на глас от Урания, музата на астрономията, на твоя език. Натисни 🔊 Разказ в лентата за управление или избери „Представянето с разказвач“ на началната карта; докато тя говори, музиката се отдръпва.'],
  pt:['Urânia narra a apresentação','A apresentação automática agora pode ser lida em voz alta por Urânia, a musa da astronomia, no seu idioma. Toque em 🔊 Narração na barra de controle ou escolha “Narrar a apresentação” no cartão de abertura; a música baixa enquanto ela fala.'],nn:['Urania les foredraget','Det sjølvgåande foredraget kan no lesast høgt av Urania, muse for astronomien, på ditt språk. Trykk på 🔊 Les opp i kontrollfeltet, eller vel «Les opp foredraget» på opningskortet; musikken trekkjer seg tilbake medan ho snakkar.'],nb:['Urania leser foredraget','Det selvgående foredraget kan nå leses høyt av Urania, astronomiens muse, på ditt språk. Trykk på 🔊 Les opp i kontrollfeltet, eller velg «Les opp foredraget» på åpningskortet; musikken trekker seg tilbake mens hun snakker.']}},
 {id:'wagbeet',d:'2026-10-18c',s:'♮',go:{p:'dance.html',a:'style:wagner'},t:{
  en:['Beethoven and Wagner','Two new composers in the Concert row. Beethoven builds a whole movement from one short-short-short-long cell, with a stormy theme, a lyrical one and hammered cadences; in Wagner every god has a leitmotif that returns transformed as the sky turns, over chromatic, unresolved harmony.'],
  pl:['Beethoven i Wagner','Dwóch nowych kompozytorów w rzędzie Koncert. Beethoven buduje całą część z jednej komórki krótka-krótka-krótka-długa, z burzliwym tematem, lirycznym tematem i wybijanymi kadencjami; u Wagnera każdy bóg ma motyw przewodni, który wraca przekształcony, gdy obraca się niebo, nad chromatyczną, nierozwiązaną harmonią.'],
  cy:['Beethoven a Wagner','Dau gyfansoddwr newydd yn rhes y Cyngerdd. Mae Beethoven yn adeiladu symudiad cyfan o un gell byr-byr-byr-hir, gyda thema stormus, un delynegol a diweddebau wedi’u morthwylio; yn Wagner mae gan bob duw leitmotif sy’n dychwelyd wedi’i drawsnewid wrth i’r awyr droi, dros harmoni gromatig, heb ei datrys.'],
  de:['Beethoven und Wagner','Zwei neue Komponisten in der Reihe Konzert. Beethoven baut einen ganzen Satz aus einer einzigen Zelle kurz-kurz-kurz-lang, mit einem stürmischen und einem lyrischen Thema und gehämmerten Kadenzen; bei Wagner hat jeder Gott ein Leitmotiv, das verwandelt wiederkehrt, während sich der Himmel dreht, über chromatischer, unaufgelöster Harmonik.'],
  es:['Beethoven y Wagner','Dos compositores nuevos en la fila Concierto. Beethoven construye todo un movimiento a partir de una sola célula corta-corta-corta-larga, con un tema tormentoso, otro lírico y cadencias martilleadas; en Wagner cada dios tiene un leitmotiv que vuelve transformado mientras gira el cielo, sobre una armonía cromática y sin resolver.'],
  fr:['Beethoven et Wagner','Deux nouveaux compositeurs dans la rangée Concert. Beethoven bâtit tout un mouvement sur une seule cellule brève-brève-brève-longue, avec un thème orageux, un thème lyrique et des cadences martelées ; chez Wagner, chaque dieu a un leitmotiv qui revient transformé au fil du ciel, sur une harmonie chromatique jamais résolue.'],
  it:['Beethoven e Wagner','Due nuovi compositori nella fila Concerto. Beethoven costruisce un intero movimento da un’unica cellula breve-breve-breve-lunga, con un tema tempestoso, uno lirico e cadenze martellate; in Wagner ogni dio ha un Leitmotiv che ritorna trasformato mentre il cielo gira, su un’armonia cromatica e irrisolta.'],
  zh:['贝多芬与瓦格纳','“音乐会”一排新增两位作曲家。贝多芬用一个“短-短-短-长”的动机构建整个乐章，有暴风雨般的主题、抒情的主题和铿锵的终止；瓦格纳则让每位神都拥有自己的主导动机，随着天空运转以变形的方式回归，衬以半音化、悬而不决的和声。'],
  ja:['ベートーヴェンとワーグナー','「コンサート」の列に作曲家が2人加わりました。ベートーヴェンは「短・短・短・長」のひとつの動機から楽章全体を築き、嵐のような主題、叙情的な主題、打ち込まれる終止を聴かせます。ワーグナーでは神々それぞれのライトモティーフが、空のめぐりとともに姿を変えて戻ってきます。響くのは半音階的で解決しない和声です。'],
  vi:['Beethoven và Wagner','Hai nhà soạn nhạc mới ở hàng Hòa nhạc. Beethoven dựng cả một chương nhạc từ một tế bào ngắn-ngắn-ngắn-dài, với một chủ đề dữ dội, một chủ đề trữ tình và những kết nện mạnh; ở Wagner, mỗi vị thần có một leitmotiv quay lại trong hình thức biến đổi khi bầu trời xoay, trên nền hòa âm chromatic chưa được giải quyết.'],
  bg:['Бетовен и Вагнер','Двама нови композитори в реда Концерт. Бетовен гради цяла част от една-единствена клетка кратко-кратко-кратко-дълго, с бурна тема, лирична тема и отсечени каденци; при Вагнер всеки бог има лайтмотив, който се връща преобразен, докато небето се върти, над хроматична, неразрешена хармония.'],
  pt:['Beethoven e Wagner','Dois compositores novos na fileira Concerto. Beethoven constrói um movimento inteiro a partir de uma única célula curta-curta-curta-longa, com um tema tempestuoso, outro lírico e cadências marteladas; em Wagner, cada deus tem um leitmotiv que volta transformado enquanto o céu gira, sobre uma harmonia cromática e sem resolução.'],nn:['Beethoven og Wagner','To nye komponistar i rada Konsert. Beethoven byggjer ein heil sats ut frå éin kort-kort-kort-lang celle, med eit stormfullt tema, eit lyrisk og hamrande kadensar; hos Wagner har kvar gud eit leiemotiv som vender attende forvandla medan himmelen dreiar seg, over kromatisk harmoni som ikkje løyser seg opp.'],nb:['Beethoven og Wagner','To nye komponister i raden Konsert. Beethoven bygger en hel sats ut fra én kort-kort-kort-lang celle, med et stormfullt tema, et lyrisk og hamrende kadenser; hos Wagner har hver gud et ledemotiv som vender tilbake forvandlet mens himmelen dreier seg, over kromatisk harmoni som ikke løser seg opp.']
 }},
 {id:'raga',d:'2026-10-18b',s:'☸',go:{p:'dance.html',a:'style:raga'},t:{
  en:['Rāga on the Dance page','A new World style: a Hindustani rāga chosen by the hour of the sky, from the tanpura’s drone and an unmetred ālāp on the sitar to a gat with tabla and a fast drut that lands on sam.'],
  pl:['Rāga na stronie tańca','Nowy styl w rzędzie Świat: hindustańska rāga wybierana przez godzinę nieba, od burdonu tanpury i swobodnego ālāpu na sitarze po gat z tablą i szybki drut, który ląduje na sam.'],
  cy:['Rāga ar dudalen y Ddawns','Arddull newydd yn rhes Y Byd: rāga Hindwstanaidd a ddewisir gan awr yr awyr, o fwrdwn y tanpura ac ālāp heb fesur ar y sitar i gat gyda tabla a drut cyflym sy’n glanio ar sam.'],
  de:['Rāga auf der Tanzseite','Ein neuer Stil in der Welt-Reihe: ein hindustanischer Rāga, von der Stunde des Himmels gewählt, vom Bordun der Tanpura und einem freien Ālāp auf der Sitar bis zum Gat mit Tabla und einem schnellen Drut, der auf Sam landet.'],
  es:['Rāga en la página de danza','Un estilo nuevo en la fila Mundo: un rāga indostánico elegido por la hora del cielo, desde el bordón de la tanpura y un ālāp libre en el sitar hasta un gat con tabla y un drut rápido que cae en sam.'],
  fr:['Rāga sur la page Danse','Un nouveau style dans la rangée Monde : un rāga hindoustani choisi par l’heure du ciel, du bourdon du tanpura et d’un ālāp libre au sitar jusqu’au gat avec tabla et à un drut rapide qui tombe sur sam.'],
  it:['Rāga nella pagina Danza','Un nuovo stile nella fila Mondo: un rāga hindustani scelto dall’ora del cielo, dal bordone della tanpura e da un ālāp libero al sitar fino a un gat con la tabla e a un drut veloce che atterra sul sam.'],
  zh:['舞蹈页的拉格','“世界”一排新增一种风格：按星空时辰选择的印度斯坦拉格，从坦普拉琴的持续音和西塔琴无节拍的阿拉普，到有塔布拉鼓的加特，再到落在“萨姆”上的快速德鲁特。'],
  ja:['ダンスにラーガ','ワールドの列に新しいスタイル：空の時刻で選ばれるヒンドゥスターニーのラーガ。タンプーラのドローンとシタールの拍のないアーラープから、タブラとのガット、サムに着地する速いドルトまで。'],
  vi:['Rāga trên trang Vũ điệu','Một phong cách mới ở hàng Thế giới: một rāga Hindustan được chọn theo giờ của bầu trời, từ tiếng ngân tanpura và phần ālāp tự do trên đàn sitar đến phần gat với trống tabla và phần drut nhanh rơi đúng sam.'],
  bg:['Рага на страницата с танца','Нов стил в реда Световна музика: хиндустанска рага, избрана от часа на небето – от бурдона на танпурата и свободния алап на ситара до гат с табла и бърз друт, който пада точно на сам.'],
  pt:['Rāga na página de Dança','Um estilo novo na fileira Músicas do mundo: um rāga hindustani escolhido pela hora do céu, do bordão da tanpura e de um ālāp livre na cítara até um gat com tabla e um drut rápido que cai no sam.'],nn:['Rāga på Dans-sida','Ein ny verdsmusikkstil: ein hindustani rāga vald etter timen til himmelen, frå bordunen til tanpuraen og ein ālāp utan fast takt på sitar til ein gat med tabla og ein rask drut som landar på sam.'],nb:['Rāga på Dans-siden','En ny verdensmusikkstil: en hindustani rāga valgt etter himmelens time, fra tanpuraens bordun og en ālāp uten fast takt på sitar til en gat med tabla og en rask drut som lander på sam.']}},
 {id:'bharata',d:'2026-10-18b',s:'॥',go:{p:'index.html',a:'thinker:bharata'},t:{
  en:['Bharata and the twenty-two śrutis','A new heaven on the dial: the Nāṭyaśāstra’s seven svaras on their twenty-two śrutis, played on the vīṇā and sung, with Bharata’s experiment with two vīṇās, or heard from Ujjain with the planets moving through the śrutis.'],
  pl:['Bharata i dwadzieścia dwie śrutie','Nowe niebo na tarczy: siedem swar Nāṭyaśāstry na dwudziestu dwóch śrutiach, grane na wīnie i śpiewane, z doświadczeniem Bharaty z dwiema wīnami, albo słuchane z Udżdżajn, gdy planety wędrują przez śrutie.'],
  cy:['Bharata a’r dau ddeg dau śruti','Nef newydd ar y deial: saith svara’r Nāṭyaśāstra ar eu dau ddeg dau śruti, wedi’u chwarae ar y vīṇā a’u canu, gydag arbrawf dwy vīṇā Bharata, neu fel y’u clywir o Ujjain gyda’r planedau’n symud drwy’r śrutis.'],
  de:['Bharata und die zweiundzwanzig Śrutis','Ein neuer Himmel auf der Scheibe: die sieben Svaras des Nāṭyaśāstra auf ihren zweiundzwanzig Śrutis, auf der Vīṇā gespielt und gesungen, mit Bharatas Versuch mit zwei Vīṇās, oder von Ujjain aus gehört, wenn die Planeten durch die Śrutis ziehen.'],
  es:['Bharata y las veintidós śrutis','Un cielo nuevo en el dial: los siete svaras del Nāṭyaśāstra sobre sus veintidós śrutis, tocados en la vīṇā y cantados, con el experimento de las dos vīṇās de Bharata, u oídos desde Ujjain con los planetas recorriendo las śrutis.'],
  fr:['Bharata et les vingt-deux śrutis','Un nouveau ciel sur le cadran : les sept svaras du Nāṭyaśāstra sur leurs vingt-deux śrutis, joués à la vīṇā et chantés, avec l’expérience des deux vīṇās de Bharata, ou entendus depuis Ujjain, les planètes parcourant les śrutis.'],
  it:['Bharata e le ventidue śruti','Un nuovo cielo sul quadrante: i sette svara del Nāṭyaśāstra sulle loro ventidue śruti, suonati sulla vīṇā e cantati, con l’esperimento delle due vīṇā di Bharata, oppure ascoltati da Ujjain con i pianeti che attraversano le śruti.'],
  zh:['婆罗多与二十二什鲁提','星盘上的新天空：《舞论》的七个斯瓦拉落在二十二个什鲁提上，由维纳琴弹奏并唱出，还有婆罗多的双维纳琴实验；或从乌贾因聆听，行星在什鲁提间穿行。'],
  ja:['バラタと二十二のシュルティ','星図に新しい天：『ナーティヤ・シャーストラ』の七つのスヴァラを二十二のシュルティの上でヴィーナーが弾いて歌い、バラタの二つのヴィーナーの実験も。またはウッジャインから、シュルティの中を進む惑星を聴けます。'],
  vi:['Bharata và hai mươi hai śruti','Một bầu trời mới trên mặt số: bảy svara của Nāṭyaśāstra trên hai mươi hai śruti, gảy trên đàn vīṇā và hát lên, cùng thí nghiệm hai cây vīṇā của Bharata, hoặc nghe từ Ujjain khi các hành tinh đi qua các śruti.'],
  bg:['Бхарата и двайсет и двете шрути','Ново небе на циферблата: седемте свари на „Натяшастра“ върху двайсет и двете им шрути, свирени на вина и пети, с опита на Бхарата с две вини, или чути от Удджайн, докато планетите минават през шрутите.'],
  pt:['Bharata e as vinte e duas śrutis','Um céu novo no mostrador: os sete svaras do Nāṭyaśāstra sobre suas vinte e duas śrutis, tocados na vīṇā e cantados, com o experimento das duas vīṇās de Bharata, ou ouvidos de Ujjain com os planetas atravessando as śrutis.'],nn:['Bharata og dei tjueto śrutiane','Ein ny himmel på skiva: dei sju svaraane i Nāṭyaśāstra på dei tjueto śrutiane sine, spelte på vīṇā og sungne, med forsøket til Bharata med to vīṇāer, eller høyrt frå Ujjain med planetane som rører seg gjennom śrutiane.'],nb:['Bharata og de tjueto śrutiene','En ny himmel på skiven: Nāṭyaśāstras sju svaraer på sine tjueto śrutier, spilt på vīṇā og sunget, med Bharatas forsøk med to vīṇāer, eller hørt fra Ujjain med planetene som beveger seg gjennom śrutiene.']}},
 {id:'deepsky',d:'2026-10-18',s:'✺',go:{p:'flight.html',a:'ds:b33'},t:{
  en:['Nebulae and clusters','The Horsehead, the Orion Nebula, the Ring, the Pleiades and every Messier and Caldwell object now stand in the Flight at their real places and sizes. Search for one by any name or number, fly there, and hear its spectrum: bright lines held as notes.'],
  pl:['Mgławice i gromady','Koński Łeb, Mgławica w Orionie, Pierścień, Plejady i wszystkie obiekty Messiera i Caldwella stoją teraz w Locie w swoich prawdziwych miejscach i rozmiarach. Wyszukaj dowolny po nazwie lub numerze, leć tam i posłuchaj jego widma: jasne linie trzymane jako nuty.'],
  cy:['Nifylau a chlystyrau','Mae Pen y Ceffyl, Nifwl Orion, y Fodrwy, y Pleiades a phob gwrthrych Messier a Caldwell bellach yn Hedfan yn eu lleoedd a’u meintiau go iawn. Chwiliwch am un wrth unrhyw enw neu rif, hedfanwch yno, a gwrandewch ar ei sbectrwm: llinellau llachar yn cael eu dal fel nodau.'],
  de:['Nebel und Sternhaufen','Pferdekopf, Orionnebel, Ringnebel, Plejaden und alle Messier- und Caldwell-Objekte stehen jetzt im Flug an ihren wahren Orten in wahrer Größe. Suche einen unter jedem Namen oder jeder Nummer, fliege hin und höre sein Spektrum: helle Linien als gehaltene Töne.'],
  es:['Nebulosas y cúmulos','La Cabeza de Caballo, la nebulosa de Orión, la del Anillo, las Pléyades y todos los objetos de Messier y Caldwell están ya en el Vuelo, en su lugar y a su tamaño reales. Búscalos por cualquier nombre o número, vuela allí y oye su espectro: líneas brillantes sostenidas como notas.'],
  fr:['Nébuleuses et amas','La Tête de Cheval, la nébuleuse d’Orion, l’Anneau, les Pléiades et tous les objets de Messier et de Caldwell sont désormais dans le Vol, à leur vraie place et à leur vraie taille. Cherchez-en un par n’importe quel nom ou numéro, volez-y et écoutez son spectre : des raies brillantes tenues comme des notes.'],
  it:['Nebulose e ammassi','La Testa di Cavallo, la Nebulosa di Orione, l’Anello, le Pleiadi e tutti gli oggetti di Messier e Caldwell sono ora nel Volo, al loro posto e alla loro grandezza reali. Cercane uno con qualsiasi nome o numero, vola lì e ascolta il suo spettro: righe luminose tenute come note.'],
  zh:['星云与星团','马头星云、猎户座大星云、环状星云、昴星团以及全部梅西耶和科德韦尔天体，现在都以真实的位置和大小出现在“飞行”中。用任何名称或编号搜索，飞过去，听它的光谱：明亮的谱线化作持续的音。'],
  ja:['星雲と星団','馬頭星雲、オリオン大星雲、環状星雲、プレアデス星団、そしてすべてのメシエ天体とコールドウェル天体が、本当の位置と大きさで「飛行」に加わりました。名前や番号で探して飛んでいき、スペクトルを聴いてみてください。明るい輝線が持続音として響きます。'],
  vi:['Tinh vân và cụm sao','Tinh vân Đầu Ngựa, Tinh vân Lạp Hộ, Chiếc Nhẫn, Tua Rua và mọi thiên thể Messier, Caldwell giờ đã có trong phần Bay, đúng vị trí và kích thước thật. Hãy tìm bằng bất kỳ tên hay số hiệu nào, bay tới và nghe phổ của nó: các vạch sáng ngân thành nốt nhạc.'],
  bg:['Мъглявини и купове','Конската глава, Мъглявината Орион, Пръстеновидната, Плеядите и всички обекти на Месие и Колдуел вече са в Полета на истинските си места и в истинския си размер. Потърси някой по име или номер, полети натам и чуй спектъра му: ярки линии, задържани като тонове.'],
  pt:['Nebulosas e aglomerados','A Cabeça de Cavalo, a Nebulosa de Órion, a do Anel, as Plêiades e todos os objetos de Messier e Caldwell agora estão no Voo, em seus lugares e tamanhos reais. Procure qualquer um por nome ou número, voe até lá e ouça seu espectro: linhas brilhantes sustentadas como notas.'],nn:['Tåker og hopar','Hestehovudtåka, Oriontåka, Ringtåka, Plejadane og kvart Messier- og Caldwell-objekt står no i Flukta på sine verkelege stader og i sine verkelege storleikar. Søk etter eitt med kva namn eller nummer som helst, fly dit og høyr spekteret: lyse linjer haldne som tonar.'],nb:['Tåker og hoper','Hestehodetåken, Oriontåken, Ringtåken, Plejadene og hvert Messier- og Caldwell-objekt står nå i Flukten på sine virkelige steder og i sine virkelige størrelser. Søk etter ett med et hvilket som helst navn eller nummer, fly dit og hør spekteret: lyse linjer holdt som toner.']
 }},
 {id:'gyear',d:'2026-10-17',s:'☉',go:{p:'flight.html',a:'gyear'},t:{
  en:['The Galactic year','The Sun and its neighbours go round the Milky Way as music: each star’s orbit, its swing and its bob through the disc are a chord, and stars caught by the bar keep its time. Above the Milky Way in the Flight, press “Play the Galactic year”; also a preset on the Galactic Synthesiser and a Meditate soundscape.'],
  pl:['Rok galaktyczny','Słońce i jego sąsiedzi okrążają Drogę Mleczną jako muzyka: orbita każdej gwiazdy, jej kołysanie i falowanie przez dysk to akord, a gwiazdy schwytane przez poprzeczkę trzymają jej rytm. Nad Drogą Mleczną w Locie naciśnij „Zagraj rok galaktyczny”; jest też preset w Syntezatorze Galaktycznym i pejzaż w Medytacji.'],
  cy:['Y flwyddyn galaethol','Mae’r Haul a’i gymdogion yn mynd o amgylch y Llwybr Llaethog fel cerddoriaeth: orbit pob seren, ei siglo a’i phendilio drwy’r ddisg yw cord, ac mae sêr a ddaliwyd gan y bar yn cadw ei amser. Uwchlaw’r Llwybr Llaethog yn Hedfan, pwyswch “Chwarae’r flwyddyn galaethol”; hefyd yn rhagosodiad ar y Syntheseisydd Galaethol ac yn seinwedd Myfyrio.'],
  de:['Das galaktische Jahr','Die Sonne und ihre Nachbarn umkreisen die Milchstraße als Musik: Bahn, Pendeln und Auf und Ab jedes Sterns sind ein Akkord, und vom Balken eingefangene Sterne halten seinen Takt. Über der Milchstraße im Flug: „Das galaktische Jahr spielen“; auch als Preset im Galaktischen Synthesizer und als Meditationsklang.'],
  es:['El año galáctico','El Sol y sus vecinas recorren la Vía Láctea como música: la órbita, el vaivén y la oscilación de cada estrella son un acorde, y las estrellas atrapadas por la barra llevan su compás. Sobre la Vía Láctea, en el Vuelo, pulsa «Tocar el año galáctico»; también es un preajuste del Sintetizador galáctico y un paisaje de Meditación.'],
  fr:['L’année galactique','Le Soleil et ses voisines font le tour de la Voie lactée en musique : l’orbite, le va-et-vient et l’oscillation de chaque étoile forment un accord, et les étoiles prises par la barre suivent son rythme. Au-dessus de la Voie lactée, dans le Vol, appuyez sur « Jouer l’année galactique » ; aussi en préréglage du Synthétiseur galactique et en paysage de Méditation.'],
  it:['L’anno galattico','Il Sole e le sue vicine girano intorno alla Via Lattea come musica: orbita, oscillazione e ondeggiare di ogni stella sono un accordo, e le stelle catturate dalla barra ne seguono il tempo. Sopra la Via Lattea, nel Volo, premi «Suona l’anno galattico»; anche come preset del Sintetizzatore galattico e paesaggio di Meditazione.'],
  zh:['银河年','太阳和它的邻星化作音乐绕银河系运行：每颗星的公转、摆动和穿过银盘的起伏组成一个和弦，被棒俘获的星跟着它的节拍。在“飞行”中来到银河系上方，按“播放银河年”；银河合成器里也有这个预设，冥想中也有这段声景。'],
  ja:['銀河年','太陽と近くの星々が、音楽となって天の川銀河を巡ります。それぞれの星の公転・揺れ・上下動がひとつの和音になり、バーに捕らえられた星はその拍を刻みます。「飛行」で天の川の上空へ行き「銀河年を再生」を。銀河シンセのプリセットと瞑想のサウンドスケープにもあります。'],
  vi:['Năm thiên hà','Mặt Trời và các láng giềng đi quanh Ngân Hà thành âm nhạc: quỹ đạo, dao động và nhấp nhô qua đĩa của mỗi sao là một hợp âm, và những sao bị thanh giữ lại theo nhịp của nó. Ở phía trên Ngân Hà trong phần Bay, hãy nhấn “Phát năm thiên hà”; còn có một preset trong Bộ tổng hợp Thiên Hà và một cảnh âm trong Thiền.'],
  bg:['Галактичната година','Слънцето и съседите му обикалят Млечния път като музика: орбитата, люшкането и полюшването на всяка звезда през диска са акорд, а звездите, уловени от бара, държат неговия такт. Над Млечния път в Полета натисни „Пусни галактичната година“; има я и като пресет в Галактичния синтезатор, и като звуков пейзаж в Медитацията.'],
  pt:['O ano galáctico','O Sol e suas vizinhas dão a volta na Via Láctea como música: a órbita, o vaivém e a oscilação de cada estrela são um acorde, e as estrelas presas pela barra seguem seu compasso. Acima da Via Láctea, no Voo, toque em “Tocar o ano galáctico”; também é um preset do Sintetizador galáctico e uma paisagem sonora da Meditação.'],nn:['Det galaktiske året','Sola og naboane hennar går rundt Mjølkevegen som musikk: banen til kvar stjerne, svingen og vuggen gjennom skiva er ein akkord, og stjerner som er fanga av stonga held takta. Over Mjølkevegen i Flukta trykkjer du på «Spel det galaktiske året»; òg ei førehandsinnstilling på den galaktiske synthesizeren og eit lydlandskap i Meditasjon.'],nb:['Det galaktiske året','Solen og naboene dens går rundt Melkeveien som musikk: hver stjernes bane, svingningen og vuggingen gjennom skiven er en akkord, og stjerner som er fanget av stangen holder takten. Over Melkeveien i Flukten trykker du på «Spill det galaktiske året»; også en forhåndsinnstilling på den galaktiske synthesizeren og et lydlandskap i Meditasjon.']}},
 {id:'moons',d:'2026-10-16',s:'☾',go:{p:'flight.html',a:'moons'},t:{
  en:['Every named moon','All 172 moons with an official name now sing, each on its real orbit, with Makemake’s still-unnamed MK2: Jupiter has 57, Saturn 63, Uranus 27, Neptune 14. The small ones sing softly, and those that orbit backwards sing their melody upside down. In the Flight, open “More moons”.'],
  pl:['Wszystkie nazwane księżyce','Śpiewają teraz wszystkie 172 księżyce z oficjalną nazwą, każdy na prawdziwej orbicie, a z nimi jeszcze nienazwany MK2 Makemake: Jowisz ma ich 57, Saturn 63, Uran 27, Neptun 14. Małe śpiewają cicho, a te, które krążą wstecz, śpiewają swoją melodię do góry nogami. W Locie otwórz „Więcej księżyców”.'],
  cy:['Pob lleuad ag enw','Mae pob un o’r 172 lleuad ag enw swyddogol yn canu nawr, pob un ar ei horbit go iawn, gydag MK2 Makemake sydd heb enw eto: mae gan Iau 57, Sadwrn 63, Wranws 27, Neifion 14. Mae’r rhai bach yn canu’n dawel, ac mae’r rhai sy’n troi am yn ôl yn canu eu halaw â’i phen i lawr. Yn Hedfan, agorwch “Rhagor o leuadau”.'],
  de:['Alle benannten Monde','Alle 172 Monde mit offiziellem Namen singen jetzt, jeder auf seiner echten Bahn, dazu Makemakes noch namenloser MK2: Jupiter hat 57, Saturn 63, Uranus 27, Neptun 14. Die kleinen singen leise, und wer rückwärts umläuft, singt seine Melodie auf dem Kopf. Im Flug: „Weitere Monde“ öffnen.'],
  es:['Todas las lunas con nombre','Ya cantan las 172 lunas con nombre oficial, cada una en su órbita real, junto con MK2, la luna aún sin nombre de Makemake: Júpiter tiene 57, Saturno 63, Urano 27, Neptuno 14. Las pequeñas cantan bajito, y las que giran al revés cantan su melodía invertida. En el Vuelo, abre «Más lunas».'],
  fr:['Toutes les lunes nommées','Les 172 lunes qui portent un nom officiel chantent désormais, chacune sur son orbite réelle, avec MK2, la lune encore sans nom de Makemake : Jupiter en a 57, Saturne 63, Uranus 27, Neptune 14. Les petites chantent doucement, et celles qui tournent à rebours chantent leur mélodie renversée. Dans le Vol, ouvrez « Autres lunes ».'],
  it:['Tutte le lune con un nome','Cantano ora tutte le 172 lune con un nome ufficiale, ciascuna sulla sua orbita reale, insieme a MK2, la luna ancora senza nome di Makemake: Giove ne ha 57, Saturno 63, Urano 27, Nettuno 14. Le piccole cantano piano, e quelle che girano all’indietro cantano la melodia capovolta. Nel Volo, apri «Altre lune».'],
  zh:['所有命名的卫星','所有172颗拥有正式名称的卫星现在都在歌唱，各自沿真实轨道运行，还有鸟神星尚未命名的MK2：木星57颗，土星63颗，天王星27颗，海王星14颗。小卫星轻声歌唱，逆行的卫星把旋律倒过来唱。在“飞行”中打开“更多卫星”。'],
  ja:['名前のあるすべての衛星','正式な名前をもつ172個の衛星すべてが、それぞれ本当の軌道で歌うようになりました。マケマケのまだ名前のない MK2 も一緒です。木星57個、土星63個、天王星27個、海王星14個。小さな衛星は静かに歌い、逆行する衛星は旋律を上下反転して歌います。「飛行」で「ほかの衛星」を開いてください。'],
  vi:['Mọi mặt trăng có tên','Cả 172 mặt trăng có tên chính thức giờ đều cất tiếng hát, mỗi mặt trăng trên quỹ đạo thật của mình, cùng với MK2 chưa có tên của Makemake: sao Mộc có 57, sao Thổ 63, sao Thiên Vương 27, sao Hải Vương 14. Các mặt trăng nhỏ hát khẽ, còn những mặt trăng quay ngược thì hát giai điệu lộn ngược. Trong phần Bay, hãy mở “Thêm mặt trăng”.'],
  bg:['Всички луни с имена','Вече пеят всичките 172 луни с официално име, всяка по истинската си орбита, заедно с още безименната MK2 на Макемаке: Юпитер има 57, Сатурн – 63, Уран – 27, Нептун – 14. Малките пеят тихо, а тези, които обикалят наобратно, пеят мелодията си обърната. В Полета отвори „Още луни“.'],
  pt:['Todas as luas com nome','Agora cantam todas as 172 luas com nome oficial, cada uma em sua órbita real, junto com MK2, a lua ainda sem nome de Makemake: Júpiter tem 57, Saturno 63, Urano 27, Netuno 14. As pequenas cantam baixinho, e as que giram ao contrário cantam a melodia invertida. No Voo, abra “Mais luas”.'],nn:['Kvar måne med namn','Alle 172 månar med offisielt namn syng no, kvar i si verkelege bane, saman med MK2 til Makemake, som ikkje har fått namn enno: Jupiter har 57, Saturn 63, Uranus 27, Neptun 14. Dei små syng stille, og dei som går baklengs syng melodien opp ned. I Flukta opnar du «Fleire månar».'],nb:['Hver navngitte måne','Alle 172 måner med offisielt navn synger nå, hver i sin virkelige bane, sammen med Makemakes ennå ikke navngitte MK2: Jupiter har 57, Saturn 63, Uranus 27, Neptun 14. De små synger stille, og de som går baklengs synger melodien opp ned. I Flukten åpner du «Flere måner».']}},
 {id:'bh',d:'2026-10-14',s:'◉',go:{p:'flight.html',a:'fly:gc'},t:{
  en:['Black holes','Fly to Sagittarius A* at the heart of the Milky Way and hear the flow around it, its flares and the S-stars swooping past. Visit Cygnus X-1 and the Gaia black holes, and hear two black holes collide.'],
  pl:['Czarne dziury','Poleć do Sagittariusa A* w sercu Drogi Mlecznej i posłuchaj materii, która wokół niego krąży, jego rozbłysków i gwiazd S przemykających obok. Odwiedź Cygnus X-1 i czarne dziury Gai, i posłuchaj zderzenia dwóch czarnych dziur.'],
  cy:['Tyllau duon','Hedfanwch at Sagittarius A* yng nghanol y Llwybr Llaethog a chlywed y llif o’i gwmpas, ei fflachiadau a’r sêr S yn gwibio heibio. Ewch at Cygnus X-1 a thyllau duon Gaia, a chlywed dau dwll du yn gwrthdaro.'],
  de:['Schwarze Löcher','Flieg zu Sagittarius A* im Herzen der Milchstraße und hör den Strom um ihn herum, seine Flares und die S-Sterne, die an ihm vorbeischwingen. Besuche Cygnus X-1 und die Gaia-Löcher und hör zwei Schwarze Löcher verschmelzen.'],
  es:['Agujeros negros','Vuela hasta Sagitario A*, en el corazón de la Vía Láctea, y escucha el flujo que lo rodea, sus fulguraciones y las estrellas S que pasan rozándolo. Visita Cygnus X-1 y los agujeros negros de Gaia, y escucha cómo chocan dos agujeros negros.'],
  fr:['Trous noirs','Volez jusqu’à Sagittarius A*, au cœur de la Voie lactée, et écoutez le flot qui l’entoure, ses sursauts et les étoiles S qui le frôlent. Visitez Cygnus X-1 et les trous noirs de Gaia, et entendez deux trous noirs fusionner.'],
  it:['Buchi neri','Vola fino a Sagittarius A*, nel cuore della Via Lattea, e ascolta il flusso che lo circonda, i suoi brillamenti e le stelle S che gli sfrecciano accanto. Visita Cygnus X-1 e i buchi neri di Gaia, e ascolta lo scontro di due buchi neri.'],
  zh:['黑洞','飞往银河系中心的人马座A*，聆听它周围奔涌的物质流、它的耀发，以及从旁掠过的S星。造访天鹅座X-1和盖亚黑洞，还能听到两个黑洞相撞。'],
  ja:['ブラックホール','天の川銀河の中心、いて座A*へ飛び、まわりを巡るガスの流れ、フレア、すぐそばをかすめるS星を聴きましょう。はくちょう座X-1やGaiaのブラックホールも訪ね、2つのブラックホールの合体も聴けます。'],
  vi:['Hố đen','Bay tới Nhân Mã A* ở trung tâm Dải Ngân Hà và nghe dòng vật chất quanh nó, những đợt bùng sáng và các ngôi sao S lướt qua. Ghé Cygnus X-1 và các hố đen Gaia, và nghe hai hố đen va vào nhau.'],
  bg:['Черни дупки','Полети до Стрелец A* в сърцето на Млечния път и чуй потока около него, изригванията му и S-звездите, които прелитат покрай него. Посети Лебед X-1 и черните дупки от Gaia и чуй сблъсъка на две черни дупки.'],
  pt:['Buracos negros','Voe até Sagitário A*, no coração da Via Láctea, e ouça o fluxo ao redor dele, suas erupções e as estrelas S passando rente. Visite Cygnus X-1 e os buracos negros do Gaia, e ouça dois buracos negros colidirem.'],nn:['Svarte hol','Fly til Skytten A* i hjartet av Mjølkevegen og høyr straumen rundt han, utbrota og S-stjernene som susar forbi. Besøk Svanen X-1 og det svarte holet til Gaia, og høyr to svarte hol kollidere.'],nb:['Sorte hull','Fly til Skytten A* i hjertet av Melkeveien og hør strømmen rundt det, utbruddene og S-stjernene som suser forbi. Besøk Svanen X-1 og Gaias sorte hull, og hør to sorte hull kollidere.']}},
 {id:'lines',d:'2026-10-14',s:'≋',go:{p:'index.html',a:'lines'},t:{
  en:['Hear the light itself','Planets, moons and stars can now sound as their own spectral lines, a chord of their light forty octaves down. Choose “Spectral lines” on the dial, or as a voice in the Synth.'],
  pl:['Posłuchaj samego światła','Planety, księżyce i gwiazdy mogą teraz brzmieć własnymi liniami widmowymi: akordem ich światła o czterdzieści oktaw niżej. Wybierz „Linie widmowe” na tarczy albo jako głos w Syntezatorze.'],
  cy:['Clywed y goleuni ei hun','Gall planedau, lleuadau a sêr nawr seinio fel eu llinellau sbectrol eu hunain, cord o’u goleuni ddeugain wythfed yn is. Dewiswch “Llinellau sbectrol” ar y deial, neu fel llais yn y Synth.'],
  de:['Das Licht selbst hören','Planeten, Monde und Sterne können jetzt als ihre eigenen Spektrallinien erklingen, als Akkord ihres Lichts vierzig Oktaven tiefer. Wähl „Spektrallinien“ auf der Scheibe oder als Stimme im Synthesizer.'],
  es:['Escucha la propia luz','Planetas, lunas y estrellas pueden sonar ahora como sus propias líneas espectrales: un acorde de su luz cuarenta octavas más abajo. Elige «Líneas espectrales» en el dial o como voz en el Sintetizador.'],
  fr:['Entendre la lumière elle-même','Planètes, lunes et étoiles peuvent désormais sonner comme leurs propres raies spectrales : un accord de leur lumière, quarante octaves plus bas. Choisissez « Raies spectrales » sur le cadran, ou comme voix dans le Synthé.'],
  it:['Ascolta la luce stessa','Pianeti, lune e stelle ora possono suonare come le proprie righe spettrali: un accordo della loro luce quaranta ottave più in basso. Scegli «Righe spettrali» sul quadrante o come voce nel Synth.'],
  zh:['聆听光本身','行星、卫星和恒星现在可以用自己的光谱线发声：把它们的光降低四十个八度，化作一个和弦。在刻度盘上选择“光谱线”，或在合成器里把它当作音色。'],
  ja:['光そのものを聴く','惑星・衛星・恒星が、それぞれのスペクトル線で鳴るようになりました。光を40オクターブ下げた和音です。ダイヤルで「スペクトル線」を選ぶか、シンセの音色として使えます。'],
  vi:['Nghe chính ánh sáng','Giờ đây hành tinh, mặt trăng và các vì sao có thể vang lên bằng chính các vạch quang phổ của mình: một hợp âm từ ánh sáng của chúng, hạ xuống bốn mươi quãng tám. Chọn “Vạch quang phổ” trên mặt số, hoặc làm giọng trong Synth.'],
  bg:['Чуй самата светлина','Планетите, луните и звездите вече могат да звучат със собствените си спектрални линии: акорд от светлината им, свален с четиридесет октави. Избери „Спектрални линии“ на циферблата или като глас в Синтезатора.'],
  pt:['Ouça a própria luz','Planetas, luas e estrelas agora podem soar como suas próprias linhas espectrais: um acorde da sua luz quarenta oitavas abaixo. Escolha “Linhas espectrais” no mostrador ou como voz no Sintetizador.'],nn:['Høyr sjølve lyset','Planetar, månar og stjerner kan no klinge som sine eigne spektrallinjer, ein akkord av lyset deira førti oktavar ned. Vel «Spektrallinjer» på skiva, eller som stemme i synthen.'],nb:['Hør selve lyset','Planeter, måner og stjerner kan nå klinge som sine egne spektrallinjer, en akkord av lyset deres førti oktaver ned. Velg «Spektrallinjer» på skiven, eller som stemme i synthen.']}},
 {id:'stars',d:'2026-10-14',s:'✶',go:{p:'flight.html',a:'fly:sirius'},t:{
  en:['Every star its own voice','Stars now sing by their size, their light and their spin, drawn in their true colours. In the Flight, tap any star to go there, see its spectrum and hear its radio.'],
  pl:['Każda gwiazda ma własny głos','Gwiazdy śpiewają teraz zgodnie ze swoim rozmiarem, światłem i obrotem, w swoich prawdziwych barwach. W Locie dotknij dowolnej gwiazdy, by tam polecieć, zobaczyć jej widmo i usłyszeć jej fale radiowe.'],
  cy:['Llais ei hun i bob seren','Mae’r sêr nawr yn canu yn ôl eu maint, eu goleuni a’u troelli, yn eu gwir liwiau. Yn Hedfan, tapiwch unrhyw seren i fynd yno, gweld ei sbectrwm a chlywed ei radio.'],
  de:['Jeder Stern mit eigener Stimme','Sterne singen jetzt nach ihrer Größe, ihrem Licht und ihrer Drehung, in ihren wahren Farben. Tipp im Flug auf einen Stern, um hinzufliegen, sein Spektrum zu sehen und sein Radiosignal zu hören.'],
  es:['Cada estrella, su propia voz','Las estrellas cantan ahora según su tamaño, su luz y su giro, con sus colores reales. En el Vuelo, toca cualquier estrella para ir hasta ella, ver su espectro y oír su radio.'],
  fr:['À chaque étoile sa voix','Les étoiles chantent désormais selon leur taille, leur lumière et leur rotation, dans leurs vraies couleurs. Dans le Vol, touchez une étoile pour y aller, voir son spectre et écouter sa radio.'],
  it:['Ogni stella la sua voce','Le stelle ora cantano secondo dimensione, luce e rotazione, nei loro veri colori. Nel Volo tocca una stella per raggiungerla, vederne lo spettro e ascoltarne la radio.'],
  zh:['每颗恒星都有自己的声音','恒星现在按照自身的大小、光和自转歌唱，并以真实的颜色呈现。在飞行中点按任意一颗星即可前往，查看它的光谱，聆听它的射电。'],
  ja:['星ごとに自分の声','恒星は大きさ・光・自転にしたがって歌い、本当の色で描かれます。飛行で星をタップすれば、そこへ飛び、スペクトルを見て、電波を聴けます。'],
  vi:['Mỗi ngôi sao một giọng riêng','Các vì sao giờ hát theo kích thước, ánh sáng và chuyển động quay của mình, với màu sắc thật. Trong Bay, chạm vào bất kỳ ngôi sao nào để tới đó, xem quang phổ và nghe sóng vô tuyến của nó.'],
  bg:['Всяка звезда със свой глас','Звездите вече пеят според размера, светлината и въртенето си, в истинските си цветове. В Полета докосни която и да е звезда, за да отидеш до нея, да видиш спектъра ѝ и да чуеш радиото ѝ.'],
  pt:['Cada estrela com sua voz','As estrelas agora cantam conforme seu tamanho, sua luz e sua rotação, com suas cores verdadeiras. No Voo, toque em qualquer estrela para ir até ela, ver seu espectro e ouvir seu rádio.'],nn:['Kvar stjerne har si eiga stemme','Stjernene syng no etter storleik, lys og spinn, teikna i sine sanne fargar. I Flukta trykkjer du på kva stjerne som helst for å fly dit, sjå spekteret og høyre radioen.'],nb:['Hver stjerne har sin egen stemme','Stjernene synger nå etter størrelse, lys og spinn, tegnet i sine sanne farger. I Flukten trykker du på en hvilken som helst stjerne for å fly dit, se spekteret og høre radioen.']}},
 {id:'zodiac',d:'2026-10-14',s:'♈︎',go:{p:'index.html',a:'zodiac'},t:{
  en:['Zodiac cards','Tap a sign on the dial, in Dance, Synth or Flight for its card: element, dates, where its stars really lie today, and its scale and chord to hear.'],
  pl:['Karty zodiaku','Dotknij znaku na tarczy, w Tańcu, Syntezatorze lub Locie, by otworzyć jego kartę: żywioł, daty, gdzie naprawdę leżą dziś jego gwiazdy, a do tego jego skala i akord.'],
  cy:['Cardiau’r Sidydd','Tapiwch arwydd ar y deial, yn Dawns, Synth neu Hedfan i agor ei gerdyn: ei elfen, ei ddyddiadau, ble mae ei sêr go iawn heddiw, a’i raddfa a’i gord i’w clywed.'],
  de:['Tierkreiskarten','Tipp auf der Scheibe, im Tanz, im Synthesizer oder im Flug auf ein Zeichen, um seine Karte zu öffnen: Element, Daten, wo seine Sterne heute wirklich stehen, dazu seine Tonleiter und sein Akkord zum Anhören.'],
  es:['Fichas del zodíaco','Toca un signo en el dial, en Danza, Sintetizador o Vuelo para ver su ficha: elemento, fechas, dónde están de verdad hoy sus estrellas, y su escala y su acorde para escuchar.'],
  fr:['Les cartes du zodiaque','Touchez un signe sur le cadran, dans Danse, Synthé ou Vol pour ouvrir sa carte : élément, dates, où se trouvent vraiment ses étoiles aujourd’hui, avec sa gamme et son accord à écouter.'],
  it:['Schede dello zodiaco','Tocca un segno sul quadrante, in Danza, Synth o Volo per aprirne la scheda: elemento, date, dove si trovano davvero oggi le sue stelle, e la sua scala e il suo accordo da ascoltare.'],
  zh:['黄道星座卡','在刻度盘、舞蹈、合成器或飞行中点按一个星座，即可打开它的卡片：元素、日期、它的恒星如今真正所在的位置，还能聆听它的音阶与和弦。'],
  ja:['黄道十二宮のカード','ダイヤル、舞、シンセ、飛行で星座をタップするとカードが開きます。エレメント、日付、その星々が今日実際にある位置、そして音階と和音を聴けます。'],
  vi:['Thẻ cung hoàng đạo','Chạm vào một cung trên mặt số, trong Vũ điệu, Synth hoặc Bay để mở thẻ của nó: nguyên tố, ngày tháng, nơi các ngôi sao của nó thực sự nằm hôm nay, cùng thang âm và hợp âm để nghe.'],
  bg:['Карти на зодиака','Докосни знак на циферблата, в Танц, Синтезатор или Полет, за да отвориш картата му: стихия, дати, къде всъщност са звездите му днес, както и гамата и акорда му.'],
  pt:['Cartões do zodíaco','Toque em um signo no mostrador, na Dança, no Sintetizador ou no Voo para abrir o cartão dele: elemento, datas, onde as estrelas dele estão de verdade hoje, e a escala e o acorde para ouvir.'],nn:['Dyrekrinskort','Trykk på eit teikn på skiva, i Dans, Synth eller Flukt, for kortet: element, datoar, kvar stjernene verkeleg ligg i dag, og skalaen og akkorden å høyre.'],nb:['Dyrekretskort','Trykk på et tegn på skiven, i Dans, Synth eller Flukt, for kortet: element, datoer, hvor stjernene virkelig ligger i dag, og skalaen og akkorden å høre.']}},
 {id:'con',d:'2026-10-14',s:'⁂',go:{p:'meditate.html',a:'con'},t:{
  en:['The constellations sing','Each figure’s stars sound in their own voices, as a melody along its lines or one breathing chord, and the figure tells its myth. Listen in Meditate, or tap a figure on the dial.'],
  pl:['Gwiazdozbiory śpiewają','Gwiazdy każdej figury brzmią własnymi głosami, jako melodia wzdłuż jej linii albo jeden oddychający akord, a figura opowiada swój mit. Posłuchaj w Medytacji albo dotknij figury na tarczy.'],
  cy:['Mae’r cytserau’n canu','Mae sêr pob ffigur yn seinio yn eu lleisiau eu hunain, fel alaw ar hyd ei llinellau neu un cord sy’n anadlu, ac mae’r ffigur yn adrodd ei chwedl. Gwrandewch yn Myfyrio, neu tapiwch ffigur ar y deial.'],
  de:['Die Sternbilder singen','Die Sterne jeder Figur erklingen mit eigener Stimme, als Melodie entlang ihrer Linien oder als ein atmender Akkord, und die Figur erzählt ihren Mythos. Hör zu in der Meditation oder tipp auf der Scheibe auf eine Figur.'],
  es:['Las constelaciones cantan','Las estrellas de cada figura suenan con su propia voz, como una melodía a lo largo de sus líneas o un solo acorde que respira, y la figura cuenta su mito. Escúchalas en Meditar o toca una figura en el dial.'],
  fr:['Les constellations chantent','Les étoiles de chaque figure sonnent de leur propre voix, en mélodie le long de ses lignes ou en un seul accord qui respire, et la figure raconte son mythe. Écoutez-les dans Méditer, ou touchez une figure sur le cadran.'],
  it:['Le costellazioni cantano','Le stelle di ogni figura suonano con la propria voce, come melodia lungo le sue linee o come un unico accordo che respira, e la figura racconta il suo mito. Ascoltale in Medita o tocca una figura sul quadrante.'],
  zh:['星座在歌唱','每个星座的恒星都以自己的声音发声，或沿着连线奏出旋律，或化作一个呼吸般的和弦，星座还会讲述自己的神话。在冥想中聆听，或在刻度盘上点按一个星座。'],
  ja:['星座が歌う','星座の星はそれぞれ自分の声で鳴ります。線をたどる旋律にも、呼吸するひとつの和音にもなり、星座が自らの神話を語ります。瞑想で聴くか、ダイヤルで星座をタップしてください。'],
  vi:['Các chòm sao cất tiếng','Các ngôi sao của mỗi chòm vang lên bằng giọng riêng, thành giai điệu dọc theo các đường nối hoặc một hợp âm như đang thở, và chòm sao kể lại thần thoại của mình. Nghe trong Thiền, hoặc chạm vào một chòm sao trên mặt số.'],
  bg:['Съзвездията пеят','Звездите на всяка фигура звучат със собствените си гласове, като мелодия по линиите ѝ или като един дишащ акорд, а фигурата разказва своя мит. Слушай в Медитация или докосни фигура на циферблата.'],
  pt:['As constelações cantam','As estrelas de cada figura soam com suas próprias vozes, como uma melodia ao longo das linhas ou um único acorde que respira, e a figura conta o seu mito. Ouça em Meditar ou toque em uma figura no mostrador.'],nn:['Stjernebileta syng','Stjernene i kvar figur klingar med sine eigne stemmer, som ei melodi langs linjene eller som éin pustande akkord, og figuren fortel myten sin. Lytt i Meditasjon, eller trykk på ein figur på skiva.'],nb:['Stjernebildene synger','Stjernene i hver figur klinger med sine egne stemmer, som en melodi langs linjene eller som én pustende akkord, og figuren forteller sin myte. Lytt i Meditasjon, eller trykk på en figur på skiven.']}},
 {id:'bgplay',d:'2026-10-14',s:'☾',t:{
  en:['Plays on with the screen off','On Android the music now carries on smoothly with the screen off, and on a computer it keeps playing in the background without crackle.'],
  pl:['Gra dalej przy wyłączonym ekranie','Na Androidzie muzyka gra teraz płynnie przy wyłączonym ekranie, a na komputerze także w tle, bez trzasków.'],
  cy:['Yn dal i chwarae â’r sgrin i ffwrdd','Ar Android mae’r gerddoriaeth nawr yn parhau’n esmwyth â’r sgrin i ffwrdd, ac ar gyfrifiadur mae’n dal i chwarae yn y cefndir heb glecian.'],
  de:['Spielt weiter, auch bei dunklem Bildschirm','Auf Android läuft die Musik jetzt auch bei ausgeschaltetem Bildschirm ruhig weiter, und am Computer spielt sie im Hintergrund ohne Knacken.'],
  es:['Sigue sonando con la pantalla apagada','En Android la música sigue ahora sin cortes con la pantalla apagada, y en el ordenador continúa en segundo plano sin chasquidos.'],
  fr:['La musique continue écran éteint','Sur Android, la musique continue désormais sans à-coups écran éteint, et sur ordinateur elle joue en arrière-plan sans craquements.'],
  it:['Continua a suonare a schermo spento','Su Android la musica ora prosegue fluida a schermo spento, e sul computer continua in sottofondo senza crepitii.'],
  zh:['熄屏也能继续播放','在安卓设备上，熄屏后音乐也能流畅地继续播放；在电脑上，它会在后台播放，不再有爆音。'],
  ja:['画面を消しても鳴り続ける','Androidでは画面を消しても音楽がなめらかに続き、パソコンではバックグラウンドでもノイズなく再生されます。'],
  vi:['Vẫn phát khi tắt màn hình','Trên Android, nhạc giờ phát mượt mà khi tắt màn hình, và trên máy tính nhạc vẫn chạy nền mà không bị rè.'],
  bg:['Свири и при изгасен екран','На Android музиката вече продължава плавно при изгасен екран, а на компютър свири във фонов режим без пращене.'],
  pt:['Continua tocando com a tela apagada','No Android, a música agora segue sem falhas com a tela apagada, e no computador continua em segundo plano sem estalos.'],nn:['Spelar vidare med skjermen av','På Android held musikken no fram jamt med skjermen av, og på ei datamaskin spelar han vidare i bakgrunnen utan knitring.'],nb:['Spiller videre med skjermen av','På Android fortsetter musikken nå jevnt med skjermen av, og på en datamaskin spiller den videre i bakgrunnen uten knitring.']}},
 {id:'flight',d:'2026-10-13',s:'➶',go:{p:'flight.html',a:'fly:above'},t:{
  en:['Beyond the planets','The Flight now carries on past Voyager 1 and the Oort cloud to the stars, until the whole Milky Way turns below you, and on to Andromeda. Search for any star, pulsar or galaxy by name.'],
  pl:['Poza planetami','Lot prowadzi teraz dalej, za Voyagera 1 i obłok Oorta, do gwiazd, aż cała Droga Mleczna obraca się pod tobą, i dalej do Andromedy. Wyszukaj dowolną gwiazdę, pulsar lub galaktykę po nazwie.'],
  cy:['Y tu hwnt i’r planedau','Mae Hedfan nawr yn mynd ymlaen heibio Voyager 1 a chwmwl Oort at y sêr, nes bod y Llwybr Llaethog cyfan yn troi oddi tanoch, ac ymlaen at Andromeda. Chwiliwch am unrhyw seren, pwlsar neu alaeth wrth ei henw.'],
  de:['Jenseits der Planeten','Der Flug geht jetzt weiter, an Voyager 1 und der Oortschen Wolke vorbei zu den Sternen, bis sich die ganze Milchstraße unter dir dreht, und weiter bis Andromeda. Such jeden Stern, Pulsar oder jede Galaxie beim Namen.'],
  es:['Más allá de los planetas','El Vuelo continúa ahora más allá de la Voyager 1 y la nube de Oort hasta las estrellas, hasta que toda la Vía Láctea gira bajo tus pies, y sigue hasta Andrómeda. Busca cualquier estrella, púlsar o galaxia por su nombre.'],
  fr:['Au-delà des planètes','Le Vol continue désormais au-delà de Voyager 1 et du nuage d’Oort jusqu’aux étoiles, jusqu’à ce que toute la Voie lactée tourne sous vous, et jusqu’à Andromède. Cherchez une étoile, un pulsar ou une galaxie par son nom.'],
  it:['Oltre i pianeti','Il Volo ora prosegue oltre Voyager 1 e la nube di Oort fino alle stelle, finché l’intera Via Lattea ruota sotto di te, e poi fino ad Andromeda. Cerca qualsiasi stella, pulsar o galassia per nome.'],
  zh:['飞出行星之外','飞行现在会继续前进，越过旅行者1号和奥尔特云直抵群星，直到整个银河系在你下方旋转，再一路飞向仙女座。还可以按名称搜索任何恒星、脉冲星或星系。'],
  ja:['惑星の彼方へ','飛行はボイジャー1号とオールトの雲を越えて星々へ、天の川銀河全体が眼下で回るところまで、さらにアンドロメダへと続きます。恒星・パルサー・銀河を名前で検索できます。'],
  vi:['Vượt ra ngoài các hành tinh','Chuyến Bay giờ đi tiếp qua Voyager 1 và đám mây Oort tới các vì sao, cho đến khi cả Dải Ngân Hà xoay bên dưới bạn, rồi tới tận Tiên Nữ. Tìm bất kỳ ngôi sao, sao xung hay thiên hà nào theo tên.'],
  bg:['Отвъд планетите','Полетът вече продължава отвъд Вояджър 1 и облака на Оорт към звездите, докато целият Млечен път се завърти под теб, и нататък до Андромеда. Търси всяка звезда, пулсар или галактика по име.'],
  pt:['Além dos planetas','O Voo agora segue além da Voyager 1 e da nuvem de Oort até as estrelas, até a Via Láctea inteira girar abaixo de você, e continua até Andrômeda. Busque qualquer estrela, pulsar ou galáxia pelo nome.'],nn:['Hinsides planetane','Flukta går no vidare forbi Voyager 1 og Oortskya til stjernene, til heile Mjølkevegen dreiar seg under deg, og vidare til Andromeda. Søk etter kva stjerne, pulsar eller galakse som helst med namn.'],nb:['Hinsides planetene','Flukten går nå videre forbi Voyager 1 og Oortskyen til stjernene, til hele Melkeveien dreier seg under deg, og videre til Andromeda. Søk etter hvilken som helst stjerne, pulsar eller galakse med navn.']}},
 {id:'meditate',d:'2026-10-13',s:'◌',go:{p:'meditate.html',a:'scape'},t:{
  en:['Meditate','A new page for slow listening: the Sun’s hum, the thinkers’ heavens, each planet with its singing moons or a single voice, introduced by Hestia and the gods. Compose your own soundtrack, with bells.'],
  pl:['Medytacja','Nowa strona do spokojnego słuchania: szum Słońca, niebiosa myślicieli, każda planeta ze śpiewającymi księżycami albo pojedynczy głos, a przedstawiają je Hestia i bogowie. Ułóż własną ścieżkę dźwiękową z dzwonkami.'],
  cy:['Myfyrio','Tudalen newydd ar gyfer gwrando’n araf: si’r Haul, nefoedd y meddylwyr, pob planed gyda’i lleuadau’n canu neu un llais ar ei ben ei hun, wedi’u cyflwyno gan Hestia a’r duwiau. Cyfansoddwch eich trac sain eich hun, gyda chlychau.'],
  de:['Meditation','Eine neue Seite zum langsamen Hören: das Summen der Sonne, die Himmel der Denker, jeder Planet mit seinen singenden Monden oder eine einzelne Stimme, vorgestellt von Hestia und den Göttern. Stell dir deinen eigenen Soundtrack zusammen, mit Glocken.'],
  es:['Meditar','Una página nueva para escuchar despacio: el zumbido del Sol, los cielos de los pensadores, cada planeta con sus lunas cantoras o una sola voz, presentados por Hestia y los dioses. Compón tu propia banda sonora, con campanas.'],
  fr:['Méditer','Une nouvelle page pour écouter lentement : le bourdonnement du Soleil, les cieux des penseurs, chaque planète avec ses lunes qui chantent ou une seule voix, présentés par Hestia et les dieux. Composez votre propre bande-son, avec des cloches.'],
  it:['Medita','Una nuova pagina per l’ascolto lento: il ronzio del Sole, i cieli dei pensatori, ogni pianeta con le sue lune che cantano o una sola voce, presentati da Estia e dagli dèi. Componi la tua colonna sonora, con le campane.'],
  zh:['冥想','一个用来慢慢聆听的新页面：太阳的嗡鸣、思想家们的天穹、每颗行星与它歌唱的卫星，或单独一个声音，由赫斯提亚和众神引介。还可以编排带钟声的专属音轨。'],
  ja:['瞑想','ゆっくり聴くための新しいページ。太陽のハム、思想家たちの天球、歌う衛星をしたがえた惑星やひとつだけの声を、ヘスティアと神々が紹介します。鐘の入った自分だけのサウンドトラックも作れます。'],
  vi:['Thiền','Một trang mới để lắng nghe chậm rãi: tiếng ngân của Mặt Trời, bầu trời của các nhà tư tưởng, từng hành tinh với các mặt trăng đang hát hoặc chỉ một giọng, do Hestia và các vị thần giới thiệu. Tự soạn bản nhạc nền của riêng bạn, có chuông.'],
  bg:['Медитация','Нова страница за бавно слушане: бученето на Слънцето, небесата на мислителите, всяка планета с пеещите си луни или само един глас, представени от Хестия и боговете. Състави свой саундтрак, с камбанки.'],
  pt:['Meditar','Uma página nova para ouvir devagar: o zumbido do Sol, os céus dos pensadores, cada planeta com suas luas cantando ou uma única voz, apresentados por Héstia e pelos deuses. Monte sua própria trilha sonora, com sinos.'],nn:['Meditasjon','Ei ny side for langsam lytting: summinga til Sola, himlane til tenkjarane, kvar planet med sine syngande månar eller éi einskild stemme, introdusert av Hestia og gudane. Lag ditt eige lydspor, med klokker.'],nb:['Meditasjon','En ny side for langsom lytting: Solens summing, tenkernes himler, hver planet med sine syngende måner eller én enkelt stemme, introdusert av Hestia og gudene. Lag ditt eget lydspor, med klokker.']}},
 {id:'gsynth',d:'2026-10-13',s:'∿',go:{p:'synth.html',h:'galaxy'},t:{
  en:['The Galactic Synthesiser','Switch the Synth from Planets to Galaxy and play with stars, pulsars, the Milky Way’s rotation and the hydrogen of its spiral arms.'],
  pl:['Syntezator galaktyczny','Przełącz Syntezator z Planet na Galaktykę i graj gwiazdami, pulsarami, obrotem Drogi Mlecznej i wodorem jej ramion spiralnych.'],
  cy:['Y Syntheseisydd Galaethol','Newidiwch y Synth o Planedau i Galaeth a chwarae gyda sêr, pylsarau, cylchdro’r Llwybr Llaethog a hydrogen ei freichiau troellog.'],
  de:['Der galaktische Synthesizer','Schalt den Synthesizer von Planeten auf Galaxis um und spiel mit Sternen, Pulsaren, der Rotation der Milchstraße und dem Wasserstoff ihrer Spiralarme.'],
  es:['El Sintetizador Galáctico','Cambia el Sintetizador de Planetas a Galaxia y toca con estrellas, púlsares, la rotación de la Vía Láctea y el hidrógeno de sus brazos espirales.'],
  fr:['Le synthé galactique','Passez le Synthé de Planètes à Galaxie et jouez avec les étoiles, les pulsars, la rotation de la Voie lactée et l’hydrogène de ses bras spiraux.'],
  it:['Il Synth galattico','Passa il Synth da Pianeti a Galassia e suona con stelle, pulsar, la rotazione della Via Lattea e l’idrogeno dei suoi bracci a spirale.'],
  zh:['银河合成器','把合成器从“行星”切换到“银河”，用恒星、脉冲星、银河系的自转和旋臂中的氢来演奏。'],
  ja:['銀河シンセサイザー','シンセを「惑星」から「銀河」に切り替えて、恒星、パルサー、天の川銀河の回転、渦状腕の水素で演奏しましょう。'],
  vi:['Synth Thiên hà','Chuyển Synth từ Hành tinh sang Thiên hà và chơi nhạc với các vì sao, sao xung, chuyển động quay của Dải Ngân Hà và khí hydro trong các nhánh xoắn của nó.'],
  bg:['Галактическият синтезатор','Превключи Синтезатора от Планети на Галактика и свири със звезди, пулсари, въртенето на Млечния път и водорода в спиралните му ръкави.'],
  pt:['O Sintetizador Galáctico','Mude o Sintetizador de Planetas para Galáxia e toque com estrelas, pulsares, a rotação da Via Láctea e o hidrogênio dos seus braços espirais.'],nn:['Den galaktiske synthesizeren','Bytt synthen frå Planetar til Galakse og spel med stjerner, pulsarar, rotasjonen til Mjølkevegen og hydrogenet i spiralarmane.'],nb:['Den galaktiske synthesizeren','Bytt synthen fra Planeter til Galakse og spill med stjerner, pulsarer, Melkeveiens rotasjon og hydrogenet i spiralarmene.']}},
 // (29 Nov 2026) 'ldc' (Synthwave sings) taken out: Dance sings no words now (Martin)
 {id:'shell',d:'2026-10-13',s:'☰',go:{p:'index.html',h:'tour'},t:{
  en:['A clearer way around','One menu on every page, with the tour and the talk always one tap away, and this list in the ⋯ menu whenever you want it.'],
  pl:['Łatwiej się poruszać','Jedno menu na każdej stronie, oprowadzanie i prelekcja zawsze na jedno dotknięcie, a ta lista w menu ⋯, kiedy tylko zechcesz.'],
  cy:['Ffordd gliriach o gwmpas','Un ddewislen ar bob tudalen, gyda’r daith a’r sgwrs bob amser un tap i ffwrdd, a’r rhestr hon yn y ddewislen ⋯ pryd bynnag y mynnwch.'],
  de:['Leichter zurechtfinden','Ein Menü auf jeder Seite, Tour und Vortrag immer nur einen Tipp entfernt, und diese Liste jederzeit im Menü ⋯.'],
  es:['Moverse es más fácil','Un solo menú en cada página, con el recorrido y la charla siempre a un toque, y esta lista en el menú ⋯ cuando quieras.'],
  fr:['Se repérer plus facilement','Un seul menu sur chaque page, avec la visite et la présentation toujours à portée de doigt, et cette liste dans le menu ⋯ quand vous voulez.'],
  it:['Orientarsi è più facile','Un unico menu su ogni pagina, con il tour e la presentazione sempre a un tocco, e questo elenco nel menu ⋯ quando vuoi.'],
  zh:['更清晰的导航','每个页面都有同一个菜单，导览和讲解随时一键可达；这份列表也随时可在 ⋯ 菜单中找到。'],
  ja:['わかりやすくなったナビゲーション','どのページにも同じメニュー。ツアーと解説はいつでもワンタップ、この一覧も ⋯ メニューからいつでも開けます。'],
  vi:['Dễ tìm đường hơn','Một menu chung trên mọi trang, phần giới thiệu và bài thuyết trình luôn chỉ cách một lần chạm, và danh sách này nằm trong menu ⋯ bất cứ khi nào bạn cần.'],
  bg:['По-лесно ориентиране','Едно меню на всяка страница, обиколката и представянето винаги на едно докосване, а този списък е в менюто ⋯, когато поискаш.'],
  pt:['Mais fácil de navegar','Um só menu em todas as páginas, com o tour e a apresentação sempre a um toque, e esta lista no menu ⋯ quando você quiser.'],nn:['Ein klårare veg rundt','Éin meny på kvar side, med omvisinga og foredraget alltid eitt trykk unna, og denne lista i ⋯-menyen når du vil ha ho.'],nb:['En klarere vei rundt','Én meny på hver side, med omvisningen og foredraget alltid ett trykk unna, og denne listen i ⋯-menyen når du vil ha den.']}},
 {id:'langs',d:'2026-10-12',s:'⊕',go:{a:'lang'},t:{
  en:['Português and Български','Brazilian Portuguese and Bulgarian join the app, with the gods’ voices and the sung lyrics recorded in both. Twelve languages in all.'],
  pl:['Português i Български','Do aplikacji dołączają brazylijski portugalski i bułgarski, z głosami bogów i śpiewanymi tekstami nagranymi w obu językach. W sumie dwanaście języków.'],
  cy:['Português a Български','Mae Portiwgaleg Brasil a Bwlgareg yn ymuno â’r ap, gyda lleisiau’r duwiau a’r geiriau a genir wedi’u recordio yn y ddwy iaith. Deuddeg iaith i gyd.'],
  de:['Português und Български','Brasilianisches Portugiesisch und Bulgarisch sind dazugekommen, die Stimmen der Götter und die gesungenen Texte in beiden Sprachen aufgenommen. Zwölf Sprachen insgesamt.'],
  es:['Português y Български','El portugués de Brasil y el búlgaro llegan a la app, con las voces de los dioses y las letras cantadas grabadas en ambos idiomas. Doce idiomas en total.'],
  fr:['Português et Български','Le portugais du Brésil et le bulgare rejoignent l’appli, avec les voix des dieux et les paroles chantées enregistrées dans les deux langues. Douze langues en tout.'],
  it:['Português e Български','Il portoghese brasiliano e il bulgaro arrivano nell’app, con le voci degli dèi e i testi cantati registrati in entrambe le lingue. Dodici lingue in tutto.'],
  zh:['Português 与 Български','应用新增巴西葡萄牙语和保加利亚语，众神的声音和演唱的歌词都用这两种语言录制。现在共有十二种语言。'],
  ja:['Português と Български','ブラジル・ポルトガル語とブルガリア語が加わりました。神々の声も歌われる歌詞も、両方の言語で録音されています。全部で12言語です。'],
  vi:['Português và Български','Tiếng Bồ Đào Nha Brazil và tiếng Bulgaria gia nhập ứng dụng, giọng các vị thần và lời hát đều được thu âm bằng cả hai thứ tiếng. Tổng cộng mười hai ngôn ngữ.'],
  bg:['Português и Български','Бразилският португалски и българският се присъединяват към приложението, с гласовете на боговете и песните, записани и на двата езика. Общо дванадесет езика.'],
  pt:['Português e Български','O português do Brasil e o búlgaro chegam ao app, com as vozes dos deuses e as letras cantadas gravadas nos dois idiomas. São doze idiomas no total.'],nn:['Português og Български','Brasiliansk portugisisk og bulgarsk blir med i appen, med stemmene til gudane og dei sungne tekstene innspelte på begge. Tolv språk til saman.'],nb:['Português og Български','Brasiliansk portugisisk og bulgarsk blir med i appen, med gudenes stemmer og de sungne tekstene innspilt på begge. Tolv språk til sammen.']}},
 {id:'dances',d:'2026-10-12',s:'♫',go:{p:'dance.html',a:'style:horo'},t:{
  en:['Horo and Baile funk','Two new dances in the World row: the Bulgarian horo in its uneven metres, with kaval and gaida, and Rio’s Baile funk with its 808s and sirens.'],
  pl:['Horo i Baile funk','Dwa nowe tańce w rzędzie muzyki świata: bułgarskie horo w nieparzystych metrach, z kawałem i gajdą, oraz Baile funk z Rio z bębnami 808 i syrenami.'],
  cy:['Horo a Baile funk','Dwy ddawns newydd yn rhes Y Byd: yr horo Bwlgaraidd yn ei fesurau anghymesur, gyda’r kaval a’r gaida, a Baile funk Rio gyda’i 808au a’i seirenau.'],
  de:['Horo und Baile Funk','Zwei neue Tänze in der Reihe Welt: der bulgarische Horo in seinen ungeraden Takten, mit Kaval und Gaida, und Baile Funk aus Rio mit 808 und Sirenen.'],
  es:['Horo y Baile funk','Dos danzas nuevas en la fila Mundo: el horo búlgaro en sus compases irregulares, con kaval y gaida, y el Baile funk de Río con sus 808 y sus sirenas.'],
  fr:['Horo et Baile funk','Deux nouvelles danses dans la rangée Monde : le horo bulgare et ses mesures boiteuses, avec kaval et gaïda, et le Baile funk de Rio avec ses 808 et ses sirènes.'],
  it:['Horo e Baile funk','Due nuove danze nella fila Mondo: l’horo bulgaro con i suoi metri irregolari, kaval e gaida, e il Baile funk di Rio con le sue 808 e le sirene.'],
  zh:['霍罗舞与巴西放克','“世界”一栏新增两种舞曲：节拍不对称、有卡瓦尔笛和风笛伴奏的保加利亚霍罗舞，以及带着808鼓机和警笛声的里约巴西放克。'],
  ja:['ホロとバイリ・ファンク','「ワールド」の列に2つの新しいダンス。カヴァルとガイダが奏でる変拍子のブルガリアのホロと、808とサイレンが響くリオのバイリ・ファンクです。'],
  vi:['Horo và Baile funk','Hai điệu nhảy mới ở hàng Thế giới: horo Bulgaria với nhịp lẻ, có sáo kaval và kèn túi gaida, và Baile funk của Rio với tiếng trống 808 và còi hú.'],
  bg:['Хоро и Байле фънк','Два нови танца в реда Световна музика: българско хоро в неравноделни размери, с кавал и гайда, и Байле фънк от Рио с 808 и сирени.'],
  pt:['Horo e Funk carioca','Duas danças novas na fileira Músicas do mundo: o horo búlgaro, com seus compassos irregulares, kaval e gaida, e o funk carioca, com 808 e sirenes.'],nn:['Horo og Baile funk','To nye dansar i rada Verdsmusikk: den bulgarske horoen i dei ujamne taktartane sine, med kaval og gaida, og Baile funk frå Rio med 808-ar og sirenar.'],nb:['Horo og Baile funk','To nye danser i raden Verdensmusikk: den bulgarske horoen i sine ujevne taktarter, med kaval og gaida, og Rios Baile funk med 808-er og sirener.']}},
 {id:'ring',d:'2026-10-12',s:'◔',go:{p:'dance.html',a:'ringtone'},t:{
  en:['Ringtones and alarms','The Ringtone button beside Record catches the next 3, 30 or 60 seconds as a ringtone, notification or alarm for your phone.'],
  pl:['Dzwonki i alarmy','Przycisk Dzwonek obok Nagraj zapisuje kolejne 3, 30 lub 60 sekund jako dzwonek, powiadomienie albo alarm do telefonu.'],
  cy:['Tonau ffôn a larymau','Mae’r botwm Tôn ffôn wrth ymyl Recordio yn dal y 3, 30 neu 60 eiliad nesaf fel tôn ffôn, hysbysiad neu larwm i’ch ffôn.'],
  de:['Klingeltöne und Wecker','Der Knopf Klingelton neben Aufnehmen fängt die nächsten 3, 30 oder 60 Sekunden als Klingelton, Benachrichtigungston oder Weckton für dein Handy ein.'],
  es:['Tonos y alarmas','El botón Tono, junto a Grabar, capta los próximos 3, 30 o 60 segundos como tono de llamada, notificación o alarma para tu móvil.'],
  fr:['Sonneries et alarmes','Le bouton Sonnerie, à côté d’Enregistrer, capte les 3, 30 ou 60 secondes suivantes comme sonnerie, notification ou alarme pour votre téléphone.'],
  it:['Suonerie e sveglie','Il pulsante Suoneria accanto a Registra cattura i prossimi 3, 30 o 60 secondi come suoneria, notifica o sveglia per il telefono.'],
  zh:['铃声与闹钟','“录音”旁的“铃声”按钮会录下接下来的3、30或60秒，做成手机的来电铃声、通知音或闹钟。'],
  ja:['着信音とアラーム','「録音」の隣の「着信音」ボタンで、続く3秒・30秒・60秒を、スマートフォンの着信音・通知音・アラームにできます。'],
  vi:['Nhạc chuông và báo thức','Nút Nhạc chuông cạnh Ghi âm thu lại 3, 30 hoặc 60 giây tiếp theo làm nhạc chuông, âm báo hoặc báo thức cho điện thoại của bạn.'],
  bg:['Мелодии и аларми','Бутонът „Мелодия“ до „Запис“ улавя следващите 3, 30 или 60 секунди като мелодия за звънене, известие или аларма за телефона ти.'],
  pt:['Toques e alarmes','O botão Toque de celular, ao lado de Gravar, captura os próximos 3, 30 ou 60 segundos como toque, notificação ou alarme para o seu celular.'],nn:['Ringetonar og alarmar','Ringetone-knappen ved sida av Ta opp fangar dei neste 3, 30 eller 60 sekunda som ringetone, varsel eller alarm til telefonen din.'],nb:['Ringetoner og alarmer','Ringetone-knappen ved siden av Ta opp fanger de neste 3, 30 eller 60 sekundene som ringetone, varsel eller alarm til telefonen din.']}}
];
// (29 Nov) voice commands are hidden (voice.js VC_ON): their What's new item with them
if(!window.MOTS_VC_ON){const k=WN.findIndex(e=>e.id==='voice');if(k>=0)WN.splice(k,1)}
/* ---- the sheet's own words ---- */
const UI={
 en:{app:'Music of the Spheres',wn:'What’s new',since:'New since your last visit',all:'The latest additions to the app',show:'Show me',got:'Got it',more:'Show {n} more',close:'Close',nw:'New'},
 pl:{app:'Muzyka sfer',wn:'Co nowego',since:'Nowości od twojej ostatniej wizyty',all:'Najnowsze dodatki w aplikacji',show:'Pokaż',got:'Rozumiem',more:'Pokaż jeszcze {n}',close:'Zamknij',nw:'Nowe'},
 cy:{app:'Cerddoriaeth y Sfferau',wn:'Beth sy’n newydd',since:'Yn newydd ers eich ymweliad diwethaf',all:'Ychwanegiadau diweddaraf yr ap',show:'Dangos i mi',got:'Iawn',more:'Dangos {n} arall',close:'Cau',nw:'Newydd'},
 de:{app:'Musik der Sphären',wn:'Was ist neu',since:'Neu seit deinem letzten Besuch',all:'Das Neueste in der App',show:'Zeig’s mir',got:'Alles klar',more:'{n} weitere zeigen',close:'Schließen',nw:'Neu'},
 es:{app:'La música de las esferas',wn:'Novedades',since:'Lo nuevo desde tu última visita',all:'Lo último que ha llegado a la app',show:'Muéstramelo',got:'Entendido',more:'Ver {n} más',close:'Cerrar',nw:'Nuevo'},
 fr:{app:'La Musique des sphères',wn:'Nouveautés',since:'Nouveau depuis votre dernière visite',all:'Les derniers ajouts de l’appli',show:'Voir',got:'Compris',more:'Voir {n} de plus',close:'Fermer',nw:'Nouveau'},
 it:{app:'La musica delle sfere',wn:'Novità',since:'Le novità dalla tua ultima visita',all:'Le ultime aggiunte all’app',show:'Mostrami',got:'Ho capito',more:'Mostra altre {n}',close:'Chiudi',nw:'Nuovo'},
 zh:{app:'天球音乐',wn:'新功能',since:'自你上次访问以来的新内容',all:'应用最近新增的内容',show:'带我看看',got:'知道了',more:'再显示 {n} 项',close:'关闭',nw:'新'},
 ja:{app:'天球の音楽',wn:'新機能',since:'前回からの新しい機能',all:'アプリに加わった最近の機能',show:'見てみる',got:'OK',more:'あと{n}件を表示',close:'閉じる',nw:'NEW'},
 vi:{app:'Nhạc của các thiên cầu',wn:'Có gì mới',since:'Điểm mới từ lần bạn ghé gần nhất',all:'Những bổ sung mới nhất của ứng dụng',show:'Cho tôi xem',got:'Đã hiểu',more:'Xem thêm {n} mục',close:'Đóng',nw:'Mới'},
 bg:{app:'Музиката на сферите',wn:'Какво ново',since:'Ново от последното ти посещение',all:'Последните добавки в приложението',show:'Покажи ми',got:'Разбрах',more:'Покажи още {n}',close:'Затвори',nw:'Ново'},
 pt:{app:'A Música das Esferas',wn:'Novidades',since:'Novidades desde a sua última visita',all:'As últimas novidades do app',show:'Mostrar',got:'Entendi',more:'Mostrar mais {n}',close:'Fechar',nw:'Novo'},nn:{app:'Musikken til sfærane',wn:'Kva er nytt',since:'Nytt sidan sist du var her',all:'Det siste som er lagt til i appen',show:'Vis meg',got:'Greitt',more:'Vis {n} til',close:'Lukk',nw:'Ny'},nb:{app:'Sfærenes musikk',wn:'Hva er nytt',since:'Nytt siden sist du var her',all:'Det siste som er lagt til i appen',show:'Vis meg',got:'Greit',more:'Vis {n} til',close:'Lukk',nw:'Ny'}
};
const KEY='mots.whatsnew.seen',CAP=8;
// the feature list (features.json, window.MOTS_FEATURES): news whose "Show me" leads to a part that is not offered is left out
{const FE=window.MOTS_FEATURES||{},off=k=>FE[k]===false;
 const PG={'flight.html':'flight','synth.html':'synth','meditate.html':'meditate','weather.html':'weather'};
 const hidden=g=>{if(!g)return false;if(PG[g.p]&&off(PG[g.p]))return true;
   if(g.p==='index.html'&&g.h==='talk'&&off('talk'))return true;
   if(/^craft:/.test(g.a||'')&&off('today'))return true;
   // (BEGINNER, Martin 26 Nov) the dial's and Dance's controls a beginner does not get: the spectral lines, the zodiac keys, the ringtone
   if(window.MOTS_LEVEL==='beginner'&&/^(lines|zodiac|ringtone)$/.test(g.a||''))return true;
   // (VOYAGER-END) a Flight tour or ride: the Flight is not offered at Beginner
   if(window.MOTS_LEVEL==='beginner'&&g.p==='flight.html'&&/^tour=/.test(g.h||''))return true;
   return false};
 for(let i=WN.length-1;i>=0;i--)if(hidden(WN[i].go))WN.splice(i,1)}
// (XMAS) news dated ahead (the Christmas entry, 1 December) waits for its day by the visitor's own date
{const n=new Date(),td=n.getFullYear()+'-'+String(n.getMonth()+1).padStart(2,'0')+'-'+String(n.getDate()).padStart(2,'0');for(let i=WN.length-1;i>=0;i--)if(WN[i].d.slice(0,10)>td)WN.splice(i,1)}
const VERSION=WN.reduce((m,e)=>e.d>m?e.d:m,'');
const LS={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const cur=(document.documentElement.lang||'en').slice(0,2);
const U=Object.assign({},UI.en,UI[cur]||{});
const tx=e=>(e.t[cur]||e.t.en);
const LOC={zh:'zh-CN',pt:'pt-BR',en:'en-GB'}[cur]||cur;
const fmtD=d=>{try{const [y,m,dd]=d.slice(0,10).split('-').map(Number);return new Intl.DateTimeFormat(LOC,{day:'numeric',month:'long'}).format(new Date(y,m-1,dd))}catch(e){return d.slice(0,10)}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
// this page, as its file name in the language folder ('index.html' for the dial)
const HERE=(()=>{const m=location.pathname.match(/([a-z]+\.html)$/);return m?m[1]:'index.html'})();
let inFrame=false;try{inFrame=window.top!==window.self}catch(e){inFrame=true}
// a returning visitor: anything the app stored before this page started, apart from the volume each page remembers by itself
// (the dial's hint counter mots.hint counts earlier visits, so it counts here too)
const before=(()=>{try{return Object.keys(localStorage)}catch(e){return []}})();
// (keys written as any page starts, before this runs, do not count: the audio fix's sample rate, the tour's own marks, the hint counter's first visit)
const returning=before.some(k=>/^mots[._]/.test(k)&&!/^mots\.(vol\.|afix|toured$|tour$|qcap$|route$|lang$)/.test(k)&&k!==KEY&&!(k==='mots.hint'&&(+LS.get(k)||0)<2));
const seen0=LS.get(KEY);
// a brand-new visitor: the welcome tour is their introduction, so this version counts as seen
if(seen0===null&&!returning&&!inFrame)LS.set(KEY,VERSION);
const pending=()=>{if(inFrame||/[?&]show(=1)?\b/.test(location.search))return [];if(seen0===null)return returning?WN.slice():[];return WN.filter(e=>e.d>seen0)};
const isNew=e=>seen0!==null&&e.d>seen0||seen0===null&&returning;

/* ---- the sheet ---- */
let el=null,back=null;
function open(mode){
  if(el)close(true);
  const list=mode==='all'?WN.slice():pending();if(!list.length)return false;
  back=document.activeElement;
  el=document.createElement('div');el.id='wnSheet';el.className='wn';
  const capped=mode!=='all'&&list.length>CAP;
  // the date once per release, above its first item
  const item=(e,k)=>{const [h,p]=tx(e),day=!k||list[k-1].d.slice(0,10)!==e.d.slice(0,10);return `<li class="wn-i${capped&&k>=CAP?' wn-x':''}${day?' wn-day':''}"${capped&&k>=CAP?' hidden':''}>${day?`<div class="wn-d">${esc(fmtD(e.d))}</div>`:''}<span class="wn-s" aria-hidden="true">${e.s||'✦'}</span><div class="wn-b"><h3>${esc(h)}${mode==='all'&&isNew(e)?` <span class="wn-n">${esc(U.nw)}</span>`:''}</h3><p>${esc(p)}</p>${e.go&&!(e.go.p===HERE&&!e.go.h&&!e.go.a)?`<button type="button" class="wn-go" data-id="${e.id}">${esc(U.show)} <span aria-hidden="true">→</span></button>`:''}</div></li>`};
  el.innerHTML=`<div class="wn-bd"></div><div class="wn-c" role="dialog" aria-modal="true" aria-labelledby="wnT" aria-describedby="wnSub">
   <div class="wn-h"><span class="wn-grab" aria-hidden="true"></span><div class="wn-k">${esc(U.app)}</div><h2 id="wnT" tabindex="-1">${esc(U.wn)}</h2><p id="wnSub">${esc(mode==='all'?U.all:U.since)}</p>
   <button type="button" class="wn-close" aria-label="${esc(U.close)}" title="${esc(U.close)}">✕</button></div>
   <ol class="wn-l">${list.map(item).join('')}</ol>
   <div class="wn-f">${capped?`<button type="button" class="wn-more">${esc(U.more.replace('{n}',list.length-CAP))}</button>`:''}<button type="button" class="wn-ok">${esc(U.got)}</button></div></div>`;
  document.body.appendChild(el);
  el.querySelector('.wn-bd').onclick=()=>close();
  el.querySelector('.wn-close').onclick=()=>close();
  el.querySelector('.wn-ok').onclick=()=>close();
  const mb=el.querySelector('.wn-more');if(mb)mb.onclick=()=>{const first=el.querySelector('.wn-x');el.querySelectorAll('.wn-x').forEach(x=>x.hidden=false);mb.remove();if(first){const g=first.querySelector('.wn-go');(g||el.querySelector('.wn-ok')).focus({preventScroll:true});try{first.scrollIntoView({block:'nearest',behavior:calm()?'auto':'smooth'})}catch(e){}}};
  el.querySelectorAll('.wn-go').forEach(b=>b.onclick=()=>{const e=WN.find(x=>x.id===b.dataset.id);close(true);if(e)go(e.go)});
  // Esc and Tab are ours while the sheet is up, wherever the focus is (a page may listen for Esc itself)
  document.addEventListener('keydown',key,true);
  // seen: shown once, whichever page it opened on
  LS.set(KEY,VERSION);
  requestAnimationFrame(()=>{if(!el)return;el.classList.add('on');el.querySelector('#wnT').focus({preventScroll:true})});
  return true;
}
function close(now){if(!el)return;LS.set(KEY,VERSION);document.removeEventListener('keydown',key,true);const e=el;el=null;e.classList.remove('on');setTimeout(()=>e.remove(),now||calm()?0:320);
  const b=back;back=null;if(!now&&b&&b.focus&&document.contains(b)&&b!==document.body)try{b.focus({preventScroll:true})}catch(x){}}
function key(e){
  if(!el)return;
  if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();close();return}
  if(e.key!=='Tab')return;
  const f=[...el.querySelectorAll('button:not([hidden]),[href]')].filter(x=>x.offsetParent!==null);if(!f.length)return;
  if(!el.contains(document.activeElement)){e.preventDefault();f[0].focus();return}
  const a=f[0],z=f[f.length-1];
  if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}
}
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---- "Show me": go to the page (same language folder) and run the item's action there ---- */
function go(g){
  const p=g.p||HERE;
  if(p===HERE){
    if(g.h==='tour'&&window.MOTS&&MOTS.tour)MOTS.tour();
    else if(g.h&&location.hash!=='#'+g.h)location.hash=g.h;
    if(g.a)run(g.a);return}
  location.href=p+(g.a?'?wn='+encodeURIComponent(g.a):'')+(g.h?'#'+g.h:'');
}
// wait for something the page builds (up to 20 s)
function when(test,fn,ms){const t0=performance.now();const tick=()=>{let v=null;try{v=test()}catch(e){}if(v)return fn(v);if(performance.now()-t0<(ms||20000))setTimeout(tick,150)};tick()}
// a soft bronze ring that pulses three times round what the item is about
function pulse(x){if(!x)return;
  // in a closed <details> (a menu): open it; in the "⋯" menu: open that
  let d=x.closest('details');while(d){if(!d.open)d.open=true;d=d.parentElement&&d.parentElement.closest('details')}
  try{x.scrollIntoView({block:'center',inline:'nearest'})}catch(e){}
  x.classList.remove('wn-pulse');void x.offsetWidth;x.classList.add('wn-pulse');setTimeout(()=>x.classList.remove('wn-pulse'),3600);
  // still in view once late layout has settled
  setTimeout(()=>{const r=x.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)try{x.scrollIntoView({block:'center',inline:'nearest'})}catch(e){}},900)}
// the dial's today (its chip on the timeline; not the #today address, which would also scroll the page to the timeline)
const today=fn=>when(()=>document.querySelector('.tl-chip[data-t="today"]'),c=>{if(!c.classList.contains('on')&&c.getAttribute('aria-pressed')!=='true')c.click();setTimeout(fn,300)});
const vis=x=>x&&x.offsetParent!==null&&x.getClientRects().length>0;
const ACT={
  lang:()=>when(()=>document.getElementById('langMenu'),d=>{scrollTo({top:0});setTimeout(()=>{d.open=true;const s=d.querySelector('summary');if(s)s.focus({preventScroll:true})},120)}),
  tour:()=>{if(window.MOTS&&MOTS.tour)MOTS.tour()},
  // a spacecraft (craft.js): stand at it on the dial, in the today sky, and open its card, e.g. craft:voyager1
  craft:id=>today(()=>when(()=>window.MOTS_CRAFT&&document.getElementById('vp')&&document.querySelector('#vp option[value="sc_'+id+'"]')?document.getElementById('vp'):null,s=>{s.value='sc_'+id;s.dispatchEvent(new Event('change'));const i=document.getElementById('info');if(i)i.scrollIntoView({block:'nearest'})})),
  lines:()=>today(()=>when(()=>document.getElementById('linesSeg'),pulse)),
  // the sign the Sun is in today (tropical), its card opened from the dial's keyboard row of the twelve signs
  zodiac:()=>today(()=>when(()=>{const b=document.querySelectorAll('.zodkeys button');return b.length===12?b:null},b=>{
    const n=new Date(),doy=(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())-Date.UTC(n.getFullYear(),2,21))/864e5;const k=Math.floor(((doy%365)+365)%365/30.44)%12;
    setTimeout(()=>{b[k].click();when(()=>{const c=document.getElementById('zodCard');return c&&!c.hidden?c:null},c=>{const f=c.querySelector('.zc-acts button')||c.querySelector('button');if(f)f.focus({preventScroll:true})},3000)},400)})),
  find:()=>when(()=>document.getElementById('gSearchBtn'),b=>b.click()),
  // the flight: set course for Jupiter, whose ribbon then shows its major moons and “More moons ▸”
  // the flight: set course for a planet, the Moon, the Sun or a named star (from a tap on the weather page's sky), e.g. go:jupiter, go:Sirius
  go:v=>{const PL=['mercury','venus','earth','mars','jupiter','saturn','uranus','neptune','sun','moon'];
    if(PL.includes(v))when(()=>window.MOTS&&MOTS.app&&MOTS.app.travel&&MOTS.app._probe,()=>{try{MOTS.app.travel(v==='moon'?'earth:0':v)}catch(e){}},20000);
    else when(()=>window.FLYG&&FLYG.ST&&FLYG.ST.ready&&window.GALAXY&&GALAXY.search,()=>{try{const r=(GALAXY.search(v,{n:6})||[]).find(x=>x.kind==='star');if(r)FLYG.travel({star:r.row})}catch(e){}},40000)},
  moons:()=>when(()=>window.MOTS&&MOTS.app&&MOTS.app.travel&&MOTS.app._probe,()=>{try{MOTS.app.travel('jupiter')}catch(e){}},20000),
  fly:id=>when(()=>window.FLYG&&FLYG.ST&&FLYG.ST.ready,()=>{try{FLYG.travel(id)}catch(e){}},40000),
  // a deep-sky object: fly to it (fly_deepsky.js), e.g. ds:b33 the Horsehead
  ds:id=>when(()=>window.FLYG&&FLYG.ST&&FLYG.ST.ready&&FLYG.ds,()=>{try{FLYG.ds.travel(id)}catch(e){}},40000),
  // the Galactic year: fly above the Milky Way and play it on arrival (fly_gyear.js)
  gyear:()=>when(()=>window.FLYG&&FLYG.ST&&FLYG.ST.ready&&FLYG.gyear,()=>{try{FLYG.gyear.GY.want=true;FLYG.gyear.GY.dismissed=false;FLYG.travel('above')}catch(e){}},40000),
  // the Local Group year: fly above the Local Group and play it on arrival (fly_lgyear.js)
  lgyear:()=>when(()=>window.FLYG&&FLYG.ST&&FLYG.ST.ready&&FLYG.lgyear,()=>{try{FLYG.lgyear.chip()}catch(e){}},40000),
  style:v=>when(()=>document.querySelector(`#style button[data-v="${v}"]`),b=>{
    // on a phone only one genre shows at a time: its tab first
    const gp=b.closest('.sgrp'),box=document.getElementById('style');
    if(gp&&box&&!vis(b)){const grps=[...box.querySelectorAll('.sgrp')].filter(x=>!x.classList.contains('partygrp')&&x.querySelector('.lab'));const i=grps.indexOf(gp);const t=box.querySelectorAll('.stabs [role="tab"]')[i];if(t)t.click()}
    if(b.getAttribute('aria-pressed')!=='true')b.click();setTimeout(()=>pulse(b),150)}),
  // (HOW) a Dance style chosen and its Story sheet opened on "How the planets make it" (dance_story.js)
  story:v=>when(()=>window.MOTS&&MOTS.danceStory&&document.querySelector(`#style button[data-v="${v}"]`),()=>{ACT.style(v);setTimeout(()=>{try{MOTS.danceStory.open();const s=document.getElementById('danceStory'),h=s&&s.querySelector('.ds-mh');if(s&&h)s.scrollTop=Math.max(0,h.offsetTop-12)}catch(e){}},600)}),
  ringtone:()=>when(()=>document.getElementById('ringBtn'),b=>{const mm=b.closest('.mmenu');if(mm){const d=mm.closest('details');if(d){scrollTo({top:0});d.open=true}}setTimeout(()=>pulse(b),150)}),
  con:()=>when(()=>{const s=document.getElementById('scape');return s&&s.querySelector('option[value^="con:"]')?s:null},s=>{
    const o=s.querySelector('option[value="con:ori"]')||s.querySelector('option[value^="con:"]');if(o&&s.value!==o.value){s.value=o.value;s.dispatchEvent(new Event('change',{bubbles:true}))}pulse(s)}),
  scape:()=>when(()=>document.getElementById('scape'),pulse),
  // a thinker on the dial's timeline (thinker:bharata): its chip chosen and shown
  thinker:v=>when(()=>document.querySelector(`.tl-chip[data-t="${v}"]`),c=>{if(!c.classList.contains('on'))c.click();setTimeout(()=>pulse(document.querySelector(`.tl-chip[data-t="${v}"]`)),300)})
};
// the deep links of the home page use the same actions (home_link.js)
window.MOTS=window.MOTS||{};MOTS.wnAct=ACT;
// after the page has loaded and settled (the dial sizes its sky as it loads, which moves everything below it)
function run(a){const [k,v]=String(a).split(':');const f=ACT[k];if(!f)return;const go=()=>setTimeout(()=>{try{f(v)}catch(e){}},400);
  if(document.readyState==='complete')go();else addEventListener('load',go,{once:true})}

/* ---- always reachable: the "⋯" menu on every page, the dial's Extras menu, the help page's contents and every page's footer ---- */
const ICON='✧';
function entry(cls){const a=document.createElement('a');a.href='#whatsnew';a.className=cls;a.dataset.guide='wn';a.setAttribute('role','menuitem');
  a.innerHTML=`<span class="i" aria-hidden="true">${ICON}</span><span class="l">${esc(U.wn)}</span>`;
  a.onclick=e=>{e.preventDefault();const d=a.closest('details');if(d)d.open=false;setTimeout(()=>open('all'),0)};return a}
function wire(){
  document.querySelectorAll('.mots-more .mmenu').forEach(m=>{if(!m.querySelector('.g-wn'))m.appendChild(entry('g-wn'))});
  const ex=document.querySelector('details.extras .menu');if(ex&&!ex.querySelector('.g-wn')){const a=entry('g-wn');a.removeAttribute('data-guide');a.id='wnExtras';ex.appendChild(a)}
  const ol=document.querySelector('nav.toc ol');if(ol&&!ol.querySelector('.wn-toc')){const li=document.createElement('li');li.className='wn-toc';const a=document.createElement('a');a.href='#whatsnew';a.textContent=U.wn;a.onclick=e=>{e.preventDefault();open('all')};li.appendChild(a);ol.appendChild(li)}
  const f=document.getElementById('motsCopy');if(f&&!f.querySelector('.wn-foot')){const a=document.createElement('a');a.href='#whatsnew';a.className='wn-foot';a.textContent=ICON+' '+U.wn;a.onclick=e=>{e.preventDefault();open('all')};f.prepend(a,document.createElement('br'))}
}

/* ---- the look: bronze on deep blue, a centred card on a desktop, a bottom sheet on a phone ---- */
const css=document.createElement('style');css.id='wnCss';
css.textContent=`
#wnSheet{position:fixed;inset:0;z-index:85;display:grid;place-items:center;padding:16px;font-family:var(--f-body,"Alegreya Sans"),system-ui,sans-serif}
#wnSheet .wn-bd{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,rgba(9,11,24,.55),rgba(5,6,12,.86));-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px);opacity:0;transition:opacity .35s}
#wnSheet .wn-c{position:relative;width:min(600px,100%);max-height:min(86vh,780px);max-height:min(86dvh,780px);display:flex;flex-direction:column;background:linear-gradient(180deg,#11152b,#0b0e1f);border:1px solid rgba(201,152,79,.5);border-radius:16px;box-shadow:0 24px 80px rgba(0,0,0,.7),inset 0 1px 0 rgba(243,217,164,.06);color:var(--vellum,#e9e1cc);opacity:0;transform:translateY(14px) scale(.985);transition:opacity .35s,transform .35s cubic-bezier(.2,.8,.2,1);overflow:hidden}
#wnSheet.on .wn-bd{opacity:1}#wnSheet.on .wn-c{opacity:1;transform:none}
#wnSheet .wn-h{position:relative;padding:22px 64px 14px 26px;border-bottom:1px solid rgba(201,152,79,.18);flex:none}
#wnSheet .wn-grab{display:none}
#wnSheet .wn-k{font:600 12px/1.2 var(--f-body,"Alegreya Sans"),system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--bronze,#c9984f)}
#wnSheet h2{margin:6px 0 4px;font:400 clamp(28px,3.4vw,36px)/1.1 var(--f-display,"GFS Didot"),Georgia,serif;color:#f1e3bf;outline:none}
#wnSheet #wnSub{margin:0;color:#a39c89;font-size:15px;line-height:1.4}
#wnSheet .wn-close{position:absolute;top:12px;right:12px;appearance:none;border:1px solid transparent;background:transparent;color:#a39c89;border-radius:999px;width:var(--tap,2.75rem);height:var(--tap,2.75rem);min-width:44px;min-height:44px;font-size:18px;cursor:pointer;display:grid;place-items:center}
#wnSheet .wn-close:hover{color:#e9d093;border-color:rgba(201,152,79,.5)}
#wnSheet .wn-l{list-style:none;margin:0;padding:6px 26px 4px;overflow-y:auto;overscroll-behavior:contain;flex:1 1 auto;min-height:0;scrollbar-width:thin;scrollbar-color:rgba(201,152,79,.4) transparent}
#wnSheet .wn-i{display:grid;grid-template-columns:40px minmax(0,1fr);gap:14px;padding:16px 0;border-bottom:1px solid rgba(58,64,104,.55)}
#wnSheet .wn-i:last-child{border-bottom:0}
#wnSheet .wn-i[hidden]{display:none}
#wnSheet .wn-s{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;border:1px solid rgba(201,152,79,.55);background:radial-gradient(circle at 35% 30%,rgba(201,152,79,.22),rgba(201,152,79,.04) 70%);color:#e9d093;font:18px/1 var(--f-display,"GFS Didot"),Georgia,serif;margin-top:2px}
#wnSheet .wn-b{min-width:0}
#wnSheet .wn-d{grid-column:1/-1;margin:2px 0 -4px;font:600 12px/1.2 var(--f-body,"Alegreya Sans"),system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#8f897a;display:flex;align-items:center;gap:10px}
#wnSheet .wn-d::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,rgba(201,152,79,.35),transparent)}
#wnSheet .wn-day{border-top:0}
#wnSheet .wn-n{display:inline-block;vertical-align:3px;margin-left:6px;font:700 11px/1.5 var(--f-body,"Alegreya Sans"),system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#1a1408;background:linear-gradient(180deg,#e2b468,#c9984f);border-radius:999px;padding:1px 8px}
#wnSheet h3{margin:3px 0 4px;font:400 21px/1.2 var(--f-display,"GFS Didot"),Georgia,serif;color:#f3d9a4;overflow-wrap:anywhere}
#wnSheet .wn-b p{margin:0;color:#d8cfb8;font-size:16px;line-height:1.5;overflow-wrap:anywhere}
#wnSheet .wn-go{margin-top:10px;appearance:none;display:inline-flex;align-items:center;gap:.4em;min-height:44px;padding:8px 16px;border:1px solid rgba(201,152,79,.6);background:rgba(201,152,79,.06);color:var(--bronze,#c9984f);border-radius:999px;font:600 15px/1.2 var(--f-body,"Alegreya Sans"),system-ui,sans-serif;cursor:pointer;letter-spacing:.02em}
#wnSheet .wn-go:hover{background:rgba(201,152,79,.16);color:#f3d9a4;border-color:var(--bronze,#c9984f)}
#wnSheet .wn-f{flex:none;display:flex;gap:10px;align-items:center;justify-content:flex-end;flex-wrap:wrap;padding:12px 26px 18px;border-top:1px solid rgba(201,152,79,.18);background:rgba(8,10,22,.5)}
#wnSheet .wn-more{appearance:none;border:1px solid #2b3050;background:transparent;color:#e9e1cc;border-radius:999px;min-height:44px;padding:8px 18px;font:15px/1.2 var(--f-body,"Alegreya Sans"),system-ui,sans-serif;cursor:pointer;margin-right:auto}
#wnSheet .wn-more:hover{border-color:var(--bronze,#c9984f);color:#e9d093}
#wnSheet .wn-ok{appearance:none;border:0;background:linear-gradient(180deg,#e2b468,#c9984f);color:#1a1408;font:700 16px/1.2 var(--f-body,"Alegreya Sans"),system-ui,sans-serif;min-height:48px;padding:12px 30px;border-radius:999px;cursor:pointer;box-shadow:0 6px 22px rgba(201,152,79,.3)}
#wnSheet .wn-ok:hover{filter:brightness(1.07)}
#wnSheet button:focus-visible{outline:2px solid #f3d9a4;outline-offset:2px}
/* phones: a sheet from the bottom edge */
@media (max-width:600px){
  #wnSheet{padding:0;place-items:end stretch}
  #wnSheet .wn-c{width:100%;max-height:88vh;max-height:88dvh;border-radius:18px 18px 0 0;border-bottom:0;transform:translateY(40px)}
  #wnSheet .wn-h{padding:10px 60px 12px 18px}
  #wnSheet .wn-grab{display:block;width:40px;height:4px;border-radius:2px;background:#3a4068;margin:0 auto 10px;transform:translateX(21px)}
  #wnSheet h2{font-size:28px}
  #wnSheet .wn-close{top:8px;right:8px}
  #wnSheet .wn-l{padding:2px 18px}
  #wnSheet .wn-i{grid-template-columns:34px minmax(0,1fr);gap:12px;padding:14px 0}
  #wnSheet .wn-s{width:34px;height:34px;font-size:16px}
  #wnSheet h3{font-size:19px}
  #wnSheet .wn-b p{font-size:15.5px}
  #wnSheet .wn-f{padding:10px 18px calc(12px + env(safe-area-inset-bottom,0px))}
  #wnSheet .wn-ok{flex:1 1 auto}
  #wnSheet .wn-more{flex:1 1 auto;margin-right:0}
}
/* landscape phones: a centred card using the height */
@media (max-height:520px) and (orientation:landscape){
  #wnSheet{padding:8px}
  #wnSheet .wn-c{max-height:calc(100vh - 16px);max-height:calc(100dvh - 16px);width:min(640px,100%)}
  #wnSheet .wn-h{padding:10px 60px 8px 20px}#wnSheet h2{font-size:24px;margin:2px 0}#wnSheet #wnSub{font-size:14px}
  #wnSheet .wn-close{top:4px;right:6px}
  #wnSheet .wn-l{padding:0 20px}#wnSheet .wn-i{padding:10px 0}
  #wnSheet .wn-f{padding:6px 20px 8px}
}
@media (prefers-reduced-motion:reduce){#wnSheet .wn-c,#wnSheet .wn-bd{transition:none}}
/* the "⋯" menu's entry; on a desktop the menu also shows on the pages without the dial's Extras (its tour and talk are in the strip there) */
.mots-more .mmenu > a.g-wn .i{color:var(--bronze,#c9984f);width:1.1em;text-align:center}
details.extras .menu a.g-wn .i{color:var(--bronze,#c9984f);display:inline-block;margin-right:.4em}
/* the dial's Extras menu sits at the right end of the button row on a desktop: open it leftwards so it stays on screen */
@media not ((max-width:560px) or ((max-height:520px) and (orientation:landscape))){header.top.shell .ctl details.extras .menu{left:auto;right:0;transform:none}}
@media not ((max-width:560px) or ((max-height:520px) and (orientation:landscape))){
  header.top.shell nav.site > .mots-more{display:inline-block;flex:none}
  header.top.shell nav.site > .mots-more .mmenu > [data-guide="tour"],header.top.shell nav.site > .mots-more .mmenu > [data-guide="talk"]{display:none!important}
  header.top.shell nav.site > .mots-more summary{border:1px solid var(--bronze-dim,var(--line,#8a6a3a))}
  header.top.shell nav.site > .mots-more summary:hover,header.top.shell nav.site > .mots-more[open] summary{border-color:var(--bronze,#c9984f);background:rgba(201,152,79,.08)}
}
@media not ((pointer:coarse) or (max-width:760px)){
  .hud.tr .mots-more{display:inline-block}
  .hud.tr .mots-more .mmenu > [data-guide="tour"],.hud.tr .mots-more .mmenu > [data-guide="talk"]{display:none!important}
}
/* the help page's contents: a star in place of a numeral */
.toc li.wn-toc a::before,#tocSheet li.wn-toc a::before{content:"✧";font-family:inherit}
#motsCopy .wn-foot{display:inline-block;min-height:44px;line-height:44px;padding:0 10px;color:var(--bronze,#c9984f);text-decoration:none;font-size:.95rem}
#motsCopy .wn-foot:hover{color:#f3d9a4}
/* "Show me": a soft ring round the thing */
.wn-pulse{animation:wnPulse 1.1s ease-out 3;border-radius:12px}
@keyframes wnPulse{0%{box-shadow:0 0 0 0 rgba(233,208,147,.85)}100%{box-shadow:0 0 0 16px rgba(233,208,147,0)}}
@media (prefers-reduced-motion:reduce){.wn-pulse{animation:none;outline:2px solid #e9d093;outline-offset:3px}}
`;
document.head.appendChild(css);

/* ---- on start-up ---- */
// not while the welcome tour, the talk or the projector view is up, not in the talk's frames, not while the page is hidden
// nor while another modal dialog is up (the Synth's own first-visit tour #stour, a panel the visitor opened …)
const modal=()=>[...document.querySelectorAll('[aria-modal="true"]')].some(x=>!x.closest('#wnSheet')&&!x.hidden&&x.getClientRects().length>0&&getComputedStyle(x).visibility!=='hidden');
const busy=()=>!!(modal()||document.getElementById('tour')||document.getElementById('stour')||document.getElementById('showOffer')||document.getElementById('motsShow')||document.documentElement.classList.contains('mots-show')||document.documentElement.classList.contains('mots-proj')||document.hidden||/^#(tour|talk|show)$/i.test(location.hash)||/[?&](tour|show)\b/.test(location.search));
function auto(){
  if(!pending().length)return;
  // the visitor came for the tour or the talk: the sheet waits for another page
  if(/^#(tour|talk|show)(&ch=[a-z]+)?$/i.test(location.hash)||/[?&](tour|show)\b/.test(location.search))return;
  let n=0;const t=()=>{if(el||LS.get(KEY)===VERSION)return;if(busy()){n=0;setTimeout(t,500);return}
    // a quiet moment first: a second and a half of nothing in the way
    if(++n<3){setTimeout(t,500);return}open('new')};
  setTimeout(t,800);
}
function start(){
  wire();
  // the shell rebuilds its menus as the layout changes: keep the entry in them
  setTimeout(wire,150);setTimeout(wire,800);setTimeout(wire,2500);
  // ?wn=<action> from a "Show me" on another page
  const m=location.search.match(/[?&]wn=([^&#]+)/);
  if(m){const a=decodeURIComponent(m[1]);try{const q=location.search.replace(/([?&])wn=[^&#]*&?/,'$1').replace(/[?&]$/,'');history.replaceState(history.state,'',location.pathname+q+location.hash)}catch(e){}run(a)}
  if(/^#whatsnew$/i.test(location.hash)){try{history.replaceState(history.state,'',location.pathname+location.search)}catch(e){}open('all')}
  else if(!inFrame)auto();
}
addEventListener('hashchange',()=>{if(/^#whatsnew$/i.test(location.hash)){try{history.replaceState(history.state,'',location.pathname+location.search)}catch(e){}open('all')}});
window.MOTS=window.MOTS||{};MOTS.whatsnew={open:()=>open('all'),version:VERSION,items:WN,pending};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

/* ---------- voice commands: the app's menu and each page's own controls by voice ----------
   Built into every page with the shell (mklang.py appends voice_built.js to lang_built.js). The browser's speech recognition
   (Chrome, Edge; Safari in part; not Firefox) turns speech into words; the page then reads them as a command:
     - a few verbs are translated per language (VOICE below, from voice_vocab/<lang>.json): play, pause, stop, louder, next, help …
       and verbs that take a name: "go to …", "choose …", "fly to …", "find …", "stand on …", "language …";
     - the name after the verb, or a whole phrase without one, is matched against the controls the page itself shows, whose labels are
       already in its language: the site's page links, buttons, the Dial's tradition chips, Flight's destinations, Dance's styles, lists,
       the help page's contents, the weather page's search box and monuments. So "choose Plato", "fly to Mars", "weather in Cardiff",
       "show Stonehenge" and "open Help" need no translation of their own.
   Two ways to listen: tap the microphone (one command, then it stops) or Keep listening (it listens until switched off or the page is
   hidden, and acts only on what starts with the wake word, "Spheres", so the app's own singing is never taken for a command).
   The microphone is used only while the button is lit; the words are made by the browser's speech service (in Chrome, Google's). */
(()=>{
"use strict";
// (Martin, 29 Nov 2026: "Let's remove voice control, it's too problematic" — hidden, the code kept) false: no microphone button, no
// voice panel, no keep-listening, and Help's Voice commands section and its contents line hidden; What's new drops its item (whatsnew.js,
// window.MOTS_VC_ON). Setting both true brings it all back.
const VC_ON=false;
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const MOTS=window.MOTS=window.MOTS||{};
const LANG=(document.documentElement.lang||'en').slice(0,2);
const LOC={en:'en-GB',pl:'pl-PL',cy:'cy-GB',de:'de-DE',es:'es-ES',fr:'fr-FR',it:'it-IT',zh:'zh-CN',ja:'ja-JP',vi:'vi-VN',bg:'bg-BG',pt:'pt-BR',nb:'nb-NO',nn:'nb-NO'};
const VOICE=/*VOICE*/{"bg":{"wake":["сфери","сфера","spheres"],"stopListening":["спри да слушаш","престани да слушаш","довиждане","иди да спиш","край на слушането"],"help":["помощ","помогни","какво мога да кажа","команди","гласови команди"],"play":["пусни","изсвири","свири","пусни музика","стартирай","започни","включи музиката"],"pause":["пауза","направи пауза","спри за малко","изчакай","момент"],"resume":["продължи","продължи да свириш","възобнови","пусни пак","хайде продължи"],"stop":["спри","стоп","спри музиката","тишина","млъкни","престани да свириш"],"louder":["по-силно","по-високо","усили","усили звука","увеличи звука","направи по-силно"],"quieter":["по-тихо","по-слабо","намали","намали звука","смали звука","направи по-тихо"],"faster":["по-бързо","ускори","направи по-бързо","увеличи скоростта"],"slower":["по-бавно","забави","направи по-бавно","намали скоростта"],"next":["следващ","следващия","следваща","следващата","следващото","напред"],"prev":["предишен","предишния","предишна","предишната","предишното"],"back":["назад","върни се","върни се назад","върни"],"top":["превърти нагоре","нагоре","най-горе","към началото","върни се горе"],"down":["превърти надолу","надолу","по-надолу","още"],"close":["затвори","отказ","отмени","няма значение","остави"],"fullscreen":["цял екран","на цял екран","проектор","режим проектор"],"find":["намери","търси","потърси","издири","времето в","времето за","какво е времето в","покажи времето в"],"fly":["лети до","лети към","полети до","полети към","пътувай до","посети","заведи ме до","заведи ме на"],"stand":["застани на","застани в","слушай от","стой на","постави ме на"],"language":["език","смени езика на","смени на","промени езика на","превключи на"],"go":["отиди на","отиди в","отвори","покажи","покажи ми","иди на","иди в","заведи ме на"],"choose":["избери","изберете","избирам","маркирай","пусни","слушай","включи","изключи","запали","угаси"],"press":["натисни","докосни","кликни","кликни на","цъкни","натисни върху"],"ui":{"title":"Гласови команди","short":"Глас","tapSpeak":"Докосни и говори","close":"Затвори","listening":"Слушам… кажи команда.","nothing":"Не чух нищо. Докосни микрофона и говори.","heard":"„{t}“","notUnderstood":"Чух „{t}“, но това не е команда, която познавам. Кажи „помощ“, за да видиш какво можеш да кажеш.","keep":"Слушай непрекъснато","keepNote":"Докато слуша непрекъснато, започвай всяка команда с „{w}“, например „{w}, пусни“. Спира, когато напуснеш страницата или кажеш „{w}, спри да слушаш“.","keepOn":"Слушам. Започни с „{w}“…","wakeHeard":"Да?","stopped":"Спрях да слушам.","helpShown":"Ето какво можеш да кажеш.","noMic":"Микрофонът не беше разрешен, затова гласовите команди не могат да слушат. Можеш да го разрешиш в настройките на сайта в браузъра.","unsupported":"Този браузър не разпознава реч. Гласовите команди работят в Chrome и Edge.","privacy":"Микрофонът е включен само докато бутонът свети. Речевата услуга на браузъра превръща казаното в думи (в Chrome това е услугата на Google); приложението не запазва нищо.","whatCanISay":"Какво мога да кажа?","aPlay":"Свири.","aPause":"На пауза.","aStop":"Спряно.","aLouder":"По-силно.","aQuieter":"По-тихо.","aFaster":"По-бързо.","aSlower":"По-бавно.","aFind":"Търся {x}.","examples":[["пусни","стартира музиката на тази страница; „пауза“, „продължи“, „стоп“"],["по-силно","или „по-тихо“, „по-бързо“, „по-бавно“"],["отиди на времето","коя да е страница: Циферблат, Полет, Танц, Синтезатор, Медитация, Времето, Помощ, обиколката, беседата"],["избери Платон","коя да е небесна сфера, стил, звуков пейзаж или паметник по име; „следващ“, „предишен“"],["лети до Марс","в Полет: коя да е планета, луна или звезда"],["времето в Кардиф","на страницата за времето; „използвай моето местоположение“"],["покажи Стоунхендж","паметник на картата на страницата за времето"],["застани на Марс","мястото за слушане на Циферблата"],["Започни хармонията","или кой да е бутон, по неговия надпис"],["език уелски","сменя езика на приложението"],["спри да слушаш","изключва гласовите команди"]],"helpIntro":"Докосни микрофона в менюто, в края на връзките към страниците, и кажи команда. Гласовите команди работят в Chrome и Edge (и отчасти в Safari); бутонът се появява само там, където браузърът може да разпознава реч. Командата може да е дума от списъка по-долу или името на всичко, което страницата показва: страница, небе, стил танц, планета, към която да летиш, звуков пейзаж, паметник или самия надпис на бутон.","helpKeep":"Слушай непрекъснато, в гласовия панел, слуша, докато не го изключиш, не напуснеш страницата или екранът не угасне. За да не бъде музиката никога взета за команда, той реагира само на това, което започва с думата за събуждане.","aOpening":"Отварям Полет…"},"articles":[]},"cy":{"wake":["sfferau","sffêr","spheres"],"stopListening":["stopiwch wrando","rhoi'r gorau i wrando","hwyl fawr","cysgwch","stopia wrando"],"help":["cymorth","help","beth alla i ddweud","gorchmynion","gorchmynion llais"],"play":["chwarae","chwaraea","chwaraewch","dechrau","dechreua","dechreuwch chwarae"],"pause":["saib","oedi","arhoswch","aros","rho saib"],"resume":["ailddechrau","parhau","parhewch","ymlaen","dal ati"],"stop":["stopio","stopia","stopiwch","tawelwch","bydd yn dawel","gorffen"],"louder":["uwch","yn uwch","codi'r sain","sain i fyny","mwy o sain"],"quieter":["distawach","yn dawelach","gostwng y sain","sain i lawr","llai o sain"],"faster":["cyflymach","yn gyflymach","cyflymu","brysia"],"slower":["arafach","yn arafach","arafu","arafwch"],"next":["nesaf","y nesaf","yr un nesaf"],"prev":["blaenorol","y blaenorol","yr un blaenorol","yr un diwethaf"],"back":["yn ôl","ewch yn ôl","dos yn ôl","nôl"],"top":["sgrolio i fyny","i'r brig","i fyny","ewch i'r top"],"down":["sgrolio i lawr","i lawr","rhagor","mwy"],"close":["cau","caewch","canslo","dim ots","anghofia"],"fullscreen":["sgrin lawn","y sgrin lawn","taflunydd","modd taflunydd"],"find":["dod o hyd i","chwilio am","chwilio","edrych am","tywydd yn","tywydd ar gyfer","beth yw'r tywydd yn","tywydd yng","tywydd ym","y tywydd yng","y tywydd yn"],"fly":["hedfan i","hedfan at","teithio i","ymweld â","ewch â fi i","dos â fi i"],"stand":["sefyll ar","sefyll yn","gwrando o","gwrando ar","rho fi ar"],"language":["iaith","newid iaith i","newid i","newidiwch yr iaith i"],"go":["mynd i","ewch i","dos i","agor","agorwch","dangos","dangos i mi","dangoswch"],"choose":["dewis","dewiswch","dewisa","chwaraea","gwrando ar","clywed","troi ymlaen","troi i ffwrdd"],"press":["gwasgu","gwasgwch","tapio","clicio","cliciwch","pwyso"],"ui":{"title":"Gorchmynion llais","short":"Llais","tapSpeak":"Tapiwch a siaradwch","close":"Cau","listening":"Yn gwrando… dywedwch orchymyn.","nothing":"Chlywais i ddim byd. Tapiwch y meicroffon a siaradwch.","heard":"“{t}”","notUnderstood":"Clywais “{t}”, ond nid yw’n orchymyn rwy’n ei adnabod. Dywedwch “cymorth” i weld beth allwch chi ei ddweud.","keep":"Dal ati i wrando","keepNote":"Tra bydd yn dal ati i wrando, dechreuwch bob gorchymyn â “{w}”, er enghraifft “{w}, chwarae”. Mae’n stopio pan fyddwch yn gadael y dudalen neu’n dweud “{w}, stopiwch wrando”.","keepOn":"Yn gwrando. Dechreuwch â “{w}”…","wakeHeard":"Ie?","stopped":"Wedi stopio gwrando.","helpShown":"Dyma’r hyn y gallwch ei ddweud.","noMic":"Ni chaniatawyd y meicroffon, felly ni all gorchmynion llais wrando. Gallwch ei ganiatáu yng ngosodiadau gwefan y porwr.","unsupported":"Ni all y porwr hwn adnabod lleferydd. Mae gorchmynion llais yn gweithio yn Chrome ac Edge.","privacy":"Dim ond pan fydd y botwm wedi’i oleuo y mae’r meicroffon ymlaen. Mae gwasanaeth lleferydd eich porwr yn troi’r hyn a ddywedwch yn eiriau (yn Chrome, un Google yw hwnnw); nid yw’r ap yn cadw dim.","whatCanISay":"Beth alla i ei ddweud?","aPlay":"Yn chwarae.","aPause":"Wedi oedi.","aStop":"Wedi stopio.","aLouder":"Yn uwch.","aQuieter":"Yn dawelach.","aFaster":"Yn gyflymach.","aSlower":"Yn arafach.","aFind":"Yn chwilio am {x}.","examples":[["chwarae","dechrau’r gerddoriaeth ar y dudalen hon; “saib”, “parhau”, “stopio”"],["uwch","neu “distawach”, “cyflymach”, “arafach”"],["mynd i’r tywydd","unrhyw dudalen: Deial, Hedfan, Dawns, Synth, Myfyrio, Tywydd, Cymorth, y daith, y sgwrs"],["dewis Platon","unrhyw nef, arddull, tirwedd sain neu heneb wrth ei henw; “nesaf”, “blaenorol”"],["hedfan i Mawrth","ar Hedfan: unrhyw blaned, lleuad neu seren"],["tywydd yng Nghaerdydd","ar y dudalen dywydd; “defnyddio fy lleoliad”"],["dangos Côr y Cewri","heneb ar fap y dudalen dywydd"],["sefyll ar Mawrth","man gwrando’r Deial"],["Cychwyn yr harmoni","neu unrhyw fotwm, wrth ei label"],["iaith Saesneg","newid iaith yr ap"],["stopiwch wrando","diffodd gorchmynion llais"]],"helpIntro":"Tapiwch y meicroffon yn y ddewislen, ar ddiwedd dolenni’r tudalennau, a dywedwch orchymyn. Mae gorchmynion llais yn gweithio yn Chrome ac Edge (ac yn rhannol yn Safari); dim ond lle gall y porwr adnabod lleferydd y mae’r botwm yn ymddangos. Gall gorchymyn fod yn air o’r rhestr isod, neu’n enw unrhyw beth a ddangosir ar y dudalen: tudalen, nef, arddull ddawns, planed i hedfan iddi, tirlun sain, heneb, neu label botwm ei hun.","helpKeep":"Mae Dal ati i wrando, ym mhanel y llais, yn gwrando nes i chi ei ddiffodd, gadael y dudalen neu i’r sgrin ddiffodd. Fel na chymerir y gerddoriaeth byth am orchymyn, dim ond ar yr hyn sy’n dechrau â’r gair deffro y mae’n gweithredu.","aOpening":"Yn agor Hedfan…"},"articles":["y","yr","r"]},"de":{"wake":["sphären","sphäre","spheres"],"stopListening":["hör auf zuzuhören","nicht mehr zuhören","auf wiedersehen","schlaf ein","hör auf zu lauschen"],"help":["hilfe","was kann ich sagen","befehle","sprachbefehle","sprachsteuerung"],"play":["spiel","spiele","abspielen","starte","starten","los geht's","spiel ab"],"pause":["pause","pausiere","anhalten","warte","moment"],"resume":["weiter","weiterspielen","fortsetzen","setz fort","mach weiter"],"stop":["stopp","stop","halt","stoppe","aufhören","ruhe","sei still"],"louder":["lauter","lauter bitte","lautstärke hoch","mach lauter","dreh auf"],"quieter":["leiser","leiser bitte","lautstärke runter","mach leiser","dreh leiser"],"faster":["schneller","schneller bitte","beschleunige","mach schneller"],"slower":["langsamer","langsamer bitte","verlangsame","mach langsamer"],"next":["nächste","nächster","nächstes","das nächste","weiter zum nächsten"],"prev":["vorherige","vorheriger","vorheriges","das vorherige","zurück zum vorherigen"],"back":["zurück","geh zurück","gehe zurück"],"top":["nach oben scrollen","nach oben","ganz nach oben","scroll nach oben"],"down":["nach unten scrollen","nach unten","scroll nach unten","mehr"],"close":["schließ","schließe","schließen","abbrechen","vergiss es","egal"],"fullscreen":["vollbild","im vollbild","projektor","projektormodus"],"find":["finde","suche","such nach","suche nach","wetter in","wetter für","wie ist das wetter in"],"fly":["flieg nach","flieg zu","fliege nach","fliege zu","reise nach","besuche","bring mich nach","bring mich zu"],"stand":["stell dich auf","steh auf","stehe auf","hör von","hör zu von","stell mich auf"],"language":["sprache","wechsle die sprache zu","sprache wechseln zu","sprache ändern zu","wechsle zu"],"go":["geh zu","gehe zu","geh nach","öffne","zeig","zeig mir","zeige","bring mich zu"],"choose":["wähle","auswählen","such aus","spiel","hör","höre","hör dir an","schalte ein","schalte aus","aktiviere","deaktiviere"],"press":["drücke","drück","tippe","tipp auf","klicke","klick auf","betätige"],"ui":{"title":"Sprachbefehle","short":"Sprache","tapSpeak":"Tippen und sprechen","close":"Schließen","listening":"Ich höre zu… sag einen Befehl.","nothing":"Ich habe nichts gehört. Tippe auf das Mikrofon und sprich.","heard":"„{t}“","notUnderstood":"Ich habe „{t}“ gehört, aber das ist kein Befehl, den ich kenne. Sag „Hilfe“, um zu sehen, was du sagen kannst.","keep":"Dauerhaft zuhören","keepNote":"Solange die App dauerhaft zuhört, beginne jeden Befehl mit „{w}“, zum Beispiel „{w}, spiel“. Sie hört auf, wenn du die Seite verlässt oder „{w}, hör auf zuzuhören“ sagst.","keepOn":"Ich höre zu. Beginne mit „{w}“…","wakeHeard":"Ja?","stopped":"Zuhören beendet.","helpShown":"Das kannst du sagen.","noMic":"Das Mikrofon wurde nicht erlaubt, deshalb können Sprachbefehle nicht zuhören. Du kannst es in den Website-Einstellungen des Browsers erlauben.","unsupported":"Dieser Browser kann keine Sprache erkennen. Sprachbefehle funktionieren in Chrome und Edge.","privacy":"Das Mikrofon ist nur an, solange der Knopf leuchtet. Der Sprachdienst deines Browsers macht aus dem Gesprochenen Text (in Chrome ist das der von Google); die App speichert nichts.","whatCanISay":"Was kann ich sagen?","aPlay":"Wiedergabe.","aPause":"Pausiert.","aStop":"Gestoppt.","aLouder":"Lauter.","aQuieter":"Leiser.","aFaster":"Schneller.","aSlower":"Langsamer.","aFind":"Suche nach {x}.","examples":[["spiel","startet die Musik auf dieser Seite; „pause“, „weiter“, „stopp“"],["lauter","oder „leiser“, „schneller“, „langsamer“"],["geh zu Wetter","jede Seite: Scheibe, Flug, Tanz, Synthesizer, Meditation, Wetter, Hilfe, die Tour, der Vortrag"],["wähle Platon","jeder Himmel, Stil, Klangraum oder jedes Monument beim Namen; „nächste“, „vorherige“"],["flieg zu Mars","im Flug: jeder Planet, Mond oder Stern"],["Wetter in Cardiff","auf der Wetterseite; „meinen Standort verwenden“"],["zeig Stonehenge","ein Monument auf der Karte der Wetterseite"],["stell dich auf Mars","der Hörpunkt der Scheibe"],["Harmonie beginnen","oder jeder Knopf, mit seiner Beschriftung"],["Sprache Walisisch","wechselt die Sprache der App"],["hör auf zuzuhören","schaltet die Sprachbefehle aus"]],"helpIntro":"Tippe im Menü, am Ende der Seitenlinks, auf das Mikrofon und sprich einen Befehl. Sprachbefehle funktionieren in Chrome und Edge (und teilweise in Safari); die Schaltfläche erscheint nur dort, wo der Browser Sprache erkennen kann. Ein Befehl kann ein Wort aus der Liste unten sein oder der Name von allem, was die Seite zeigt: eine Seite, ein Himmel, ein Tanzstil, ein Planet zum Hinfliegen, eine Klanglandschaft, ein Monument oder die Beschriftung einer Schaltfläche.","helpKeep":"Dauerhaft zuhören, im Sprachfeld, hört zu, bis du es ausschaltest, die Seite verlässt oder der Bildschirm ausgeht. Damit die Musik nie für einen Befehl gehalten wird, reagiert es nur auf das, was mit dem Weckwort beginnt.","aOpening":"Flug wird geöffnet…"},"articles":["der","die","das","den","dem","des","ein","eine"]},"en":{"wake":["spheres","sphere"],"stopListening":["stop listening","goodbye","go to sleep"],"help":["help","what can i say","commands","voice commands"],"play":["play","start","begin","start playing"],"pause":["pause","wait","hold on"],"resume":["resume","continue","carry on","unpause"],"stop":["stop","stop playing","silence","be quiet"],"louder":["louder","volume up","turn it up","turn up"],"quieter":["quieter","softer","volume down","turn it down","turn down"],"faster":["faster","speed up"],"slower":["slower","slow down"],"next":["next","next one"],"prev":["previous","previous one","last one"],"back":["go back","back"],"top":["scroll up","top","go to the top"],"down":["scroll down","down","more"],"close":["close","cancel","never mind"],"fullscreen":["full screen","projector"],"find":["find","search for","search","look up","weather in","weather for","the weather in","what's the weather in"],"fly":["fly to","travel to","visit","take me to"],"stand":["stand on","listen from","stand at","stand in"],"language":["language","switch to","change language to"],"go":["go to","open","show me","show","take me to the"],"choose":["choose","select","pick","play","hear","listen to","turn on","turn off","switch on","switch off"],"press":["press","tap","click","push"],"ui":{"title":"Voice commands","short":"Voice","tapSpeak":"Tap and speak","close":"Close","listening":"Listening… say a command.","nothing":"I didn’t hear anything. Tap the microphone and speak.","heard":"“{t}”","notUnderstood":"Heard “{t}”, but it isn’t a command I know. Say “help” to see what you can say.","keep":"Keep listening","keepNote":"While it keeps listening, start each command with “{w}”, for example “{w}, play”. It stops when you leave the page or say “{w}, stop listening”.","keepOn":"Listening. Start with “{w}”…","wakeHeard":"Yes?","stopped":"Stopped listening.","helpShown":"Here is what you can say.","noMic":"The microphone wasn’t allowed, so voice commands can’t listen. You can allow it in the browser’s site settings.","unsupported":"This browser can’t recognise speech. Voice commands work in Chrome and Edge.","privacy":"The microphone is on only while the button is lit. Your browser’s speech service turns what you say into words (in Chrome, that is Google’s); the app keeps nothing.","whatCanISay":"What can I say?","aPlay":"Playing.","aPause":"Paused.","aStop":"Stopped.","aLouder":"Louder.","aQuieter":"Quieter.","aFaster":"Faster.","aSlower":"Slower.","aFind":"Searching for {x}.","examples":[["play","start the music on this page; “pause”, “continue”, “stop”"],["louder","or “quieter”, “faster”, “slower”"],["go to the weather","any page: Dial, Flight, Dance, Synth, Meditate, Weather, Help, the tour, the talk"],["choose Plato","any heaven, style, soundscape or monument by its name; “next”, “previous”"],["fly to Mars","on Flight: any planet, moon or star"],["weather in Cardiff","on the weather page; “use my location”"],["show Stonehenge","a monument on the weather page’s map"],["stand on Mars","the Dial’s listening post"],["Begin the harmony","or any button, by its label"],["language Welsh","switch the app’s language"],["stop listening","switch voice commands off"]],"helpIntro":"Tap the microphone in the menu, at the end of the page links, and say a command. Voice commands work in Chrome and Edge (and partly in Safari); the button appears only where the browser can recognise speech. A command can be a word from the list below, or the name of anything the page shows: a page, a heaven, a dance style, a planet to fly to, a soundscape, a monument, or a button’s own label.","helpKeep":"Keep listening, in the voice panel, listens until you switch it off, leave the page or the screen goes off. So that the music is never taken for a command, it acts only on what starts with the wake word.","aOpening":"Opening Flight…"},"articles":["the","a","an"]},"es":{"wake":["esferas","esfera","spheres"],"stopListening":["deja de escuchar","para de escuchar","adiós","hasta luego","duérmete"],"help":["ayuda","qué puedo decir","comandos","comandos de voz","ayúdame"],"play":["reproduce","reproducir","toca","empieza","comienza","inicia","pon música","dale al play"],"pause":["pausa","pausar","pon en pausa","espera","un momento"],"resume":["reanuda","reanudar","continúa","continuar","sigue","sigue tocando"],"stop":["para","detente","detén","alto","silencio","cállate","deja de tocar"],"louder":["más alto","más fuerte","sube el volumen","subir volumen","sube"],"quieter":["más bajo","más suave","baja el volumen","bajar volumen","más flojo"],"faster":["más rápido","más deprisa","acelera","acelerar"],"slower":["más lento","más despacio","ralentiza","frena"],"next":["siguiente","el siguiente","la siguiente","próximo","el próximo"],"prev":["anterior","el anterior","la anterior","el previo","el último"],"back":["vuelve","volver","vuelve atrás","atrás","ve atrás"],"top":["desplázate arriba","sube al principio","ve arriba","arriba del todo","al principio"],"down":["desplázate abajo","baja","abajo","más abajo","más"],"close":["cierra","cerrar","cancela","cancelar","olvídalo","déjalo"],"fullscreen":["pantalla completa","en pantalla completa","proyector","modo proyector"],"find":["busca","buscar","encuentra","localiza","el tiempo en","tiempo en","el tiempo para","qué tiempo hace en"],"fly":["vuela a","vuela hacia","viaja a","visita","llévame a","llévame hacia"],"stand":["ponte en","colócate en","escucha desde","párate en","ponme en"],"language":["idioma","cambia el idioma a","cambia a","cambiar idioma a","lengua"],"go":["ve a","ir a","abre","abrir","muestra","muéstrame","enséñame","llévame a"],"choose":["elige","escoge","selecciona","toca","reproduce","escucha","oye","activa","desactiva","enciende","apaga"],"press":["pulsa","presiona","toca","haz clic en","clica","aprieta"],"ui":{"title":"Comandos de voz","short":"Voz","tapSpeak":"Toca y habla","close":"Cerrar","listening":"Escuchando… di un comando.","nothing":"No he oído nada. Toca el micrófono y habla.","heard":"“{t}”","notUnderstood":"He oído “{t}”, pero no es un comando que conozca. Di “ayuda” para ver qué puedes decir.","keep":"Seguir escuchando","keepNote":"Mientras sigue escuchando, empieza cada comando con “{w}”, por ejemplo “{w}, reproduce”. Se detiene cuando sales de la página o dices “{w}, deja de escuchar”.","keepOn":"Escuchando. Empieza con “{w}”…","wakeHeard":"¿Sí?","stopped":"He dejado de escuchar.","helpShown":"Esto es lo que puedes decir.","noMic":"No se permitió el micrófono, así que los comandos de voz no pueden escuchar. Puedes permitirlo en la configuración del sitio del navegador.","unsupported":"Este navegador no puede reconocer la voz. Los comandos de voz funcionan en Chrome y Edge.","privacy":"El micrófono solo está activo mientras el botón está encendido. El servicio de voz de tu navegador convierte lo que dices en palabras (en Chrome, es el de Google); la app no guarda nada.","whatCanISay":"¿Qué puedo decir?","aPlay":"Reproduciendo.","aPause":"En pausa.","aStop":"Detenido.","aLouder":"Más alto.","aQuieter":"Más bajo.","aFaster":"Más rápido.","aSlower":"Más lento.","aFind":"Buscando {x}.","examples":[["reproduce","inicia la música de esta página; “pausa”, “continúa”, “para”"],["más alto","o “más bajo”, “más rápido”, “más lento”"],["ve al tiempo","cualquier página: Dial, Vuelo, Danza, Sintetizador, Meditar, Tiempo, Ayuda, el recorrido, la charla"],["elige Platón","cualquier cielo, estilo, paisaje sonoro o monumento por su nombre; “siguiente”, “anterior”"],["vuela a Marte","en Vuelo: cualquier planeta, luna o estrella"],["el tiempo en Cardiff","en la página del tiempo; “usar mi ubicación”"],["muestra Stonehenge","un monumento en el mapa de la página del tiempo"],["ponte en Marte","el puesto de escucha del Dial"],["Comenzar la armonía","o cualquier botón, por su etiqueta"],["idioma galés","cambia el idioma de la app"],["deja de escuchar","desactiva los comandos de voz"]],"helpIntro":"Toca el micrófono en el menú, al final de los enlaces de las páginas, y di un comando. Los comandos de voz funcionan en Chrome y Edge (y en parte en Safari); el botón aparece solo donde el navegador puede reconocer la voz. Un comando puede ser una palabra de la lista de abajo o el nombre de cualquier cosa que muestre la página: una página, un cielo, un estilo de danza, un planeta al que volar, un paisaje sonoro, un monumento o la etiqueta de un botón.","helpKeep":"Seguir escuchando, en el panel de voz, escucha hasta que lo desactives, salgas de la página o se apague la pantalla. Para que la música no se tome nunca por un comando, solo actúa sobre lo que empieza con la palabra de activación.","aOpening":"Abriendo Vuelo…"},"articles":["el","la","los","las","un","una"]},"fr":{"wake":["sphères","sphère","spheres"],"stopListening":["arrête d’écouter","arrête de écouter","au revoir","va dormir","cesse d’écouter"],"help":["aide","à l’aide","que puis-je dire","commandes","commandes vocales"],"play":["joue","jouer","lance","lancer","démarre","démarrer","mets de la musique","lecture"],"pause":["pause","mets en pause","fais une pause","attends","une seconde"],"resume":["reprends","reprendre","continue","continuer","reprise","poursuis"],"stop":["stop","arrête","arrête-toi","silence","tais-toi","arrête de jouer"],"louder":["plus fort","plus haut","monte le son","augmente le volume","monte le volume"],"quieter":["moins fort","plus doucement","plus bas","baisse le son","baisse le volume","diminue le volume"],"faster":["plus vite","plus rapide","accélère","accélérer"],"slower":["plus lentement","plus lent","ralentis","ralentir"],"next":["suivant","suivante","le suivant","la suivante","prochain","le prochain"],"prev":["précédent","précédente","le précédent","la précédente","le dernier"],"back":["retour","reviens","reviens en arrière","retourne","en arrière"],"top":["remonte","défile vers le haut","tout en haut","va en haut","vers le haut"],"down":["défile vers le bas","descends","vers le bas","en bas","plus"],"close":["ferme","fermer","annule","annuler","laisse tomber","peu importe"],"fullscreen":["plein écran","en plein écran","projecteur","mode projecteur"],"find":["trouve","cherche","chercher","recherche","rechercher","météo à","météo pour","quel temps fait-il à","la météo à"],"fly":["vole vers","vole à","envole-toi vers","voyage vers","visite","emmène-moi à","emmène-moi vers","emmène-moi sur"],"stand":["place-toi sur","mets-toi sur","tiens-toi sur","écoute depuis","installe-moi sur","place-moi sur"],"language":["langue","change la langue en","passe en","change de langue pour","passe la langue en"],"go":["va à","va sur","aller à","ouvre","ouvrir","montre","montre-moi","affiche","emmène-moi à"],"choose":["choisis","choisir","sélectionne","sélectionner","joue","écoute","écouter","active","désactive","allume","éteins"],"press":["appuie sur","presse","touche","clique sur","tape sur","cliquer sur"],"ui":{"title":"Commandes vocales","short":"Voix","tapSpeak":"Touchez et parlez","close":"Fermer","listening":"J’écoute… dites une commande.","nothing":"Je n’ai rien entendu. Touchez le micro et parlez.","heard":"« {t} »","notUnderstood":"J’ai entendu « {t} », mais ce n’est pas une commande que je connais. Dites « aide » pour voir ce que vous pouvez dire.","keep":"Écoute continue","keepNote":"Pendant l’écoute continue, commencez chaque commande par « {w} », par exemple « {w}, joue ». Elle s’arrête quand vous quittez la page ou dites « {w}, arrête d’écouter ».","keepOn":"J’écoute. Commencez par « {w} »…","wakeHeard":"Oui ?","stopped":"Écoute arrêtée.","helpShown":"Voici ce que vous pouvez dire.","noMic":"Le micro n’a pas été autorisé, donc les commandes vocales ne peuvent pas écouter. Vous pouvez l’autoriser dans les réglages du site du navigateur.","unsupported":"Ce navigateur ne sait pas reconnaître la parole. Les commandes vocales fonctionnent dans Chrome et Edge.","privacy":"Le micro n’est actif que lorsque le bouton est allumé. Le service vocal de votre navigateur transforme ce que vous dites en mots (dans Chrome, c’est celui de Google) ; l’appli ne garde rien.","whatCanISay":"Que puis-je dire ?","aPlay":"Lecture.","aPause":"En pause.","aStop":"Arrêté.","aLouder":"Plus fort.","aQuieter":"Moins fort.","aFaster":"Plus vite.","aSlower":"Plus lentement.","aFind":"Recherche de {x}.","examples":[["joue","lance la musique de cette page ; « pause », « continue », « stop »"],["plus fort","ou « moins fort », « plus vite », « plus lentement »"],["va à la météo","n’importe quelle page : Cadran, Vol, Danse, Synthé, Méditer, Météo, Aide, la visite, l’exposé"],["choisis Platon","n’importe quel ciel, style, paysage sonore ou monument par son nom ; « suivant », « précédent »"],["vole vers Mars","dans Vol : n’importe quelle planète, lune ou étoile"],["météo à Cardiff","sur la page météo ; « utilise ma position »"],["montre Stonehenge","un monument sur la carte de la page météo"],["place-toi sur Mars","le poste d’écoute du Cadran"],["Lancer l’harmonie","ou n’importe quel bouton, par son libellé"],["langue gallois","change la langue de l’appli"],["arrête d’écouter","désactive les commandes vocales"]],"helpIntro":"Touchez le microphone dans le menu, au bout des liens des pages, et dites une commande. Les commandes vocales fonctionnent dans Chrome et Edge (et en partie dans Safari) ; le bouton n’apparaît que là où le navigateur sait reconnaître la parole. Une commande peut être un mot de la liste ci-dessous, ou le nom de tout ce que la page montre : une page, un ciel, un style de danse, une planète où voler, un paysage sonore, un monument, ou l’intitulé d’un bouton.","helpKeep":"Écoute continue, dans le panneau vocal, écoute jusqu’à ce que vous l’éteigniez, quittiez la page ou que l’écran s’éteigne. Pour que la musique ne soit jamais prise pour une commande, il n’agit que sur ce qui commence par le mot d’éveil.","aOpening":"Ouverture de Vol…"},"articles":["le","la","les","un","une","des","du"]},"it":{"wake":["sfere","sfera","spheres"],"stopListening":["smetti di ascoltare","basta ascoltare","arrivederci","addio","vai a dormire"],"help":["aiuto","che cosa posso dire","cosa posso dire","comandi","comandi vocali"],"play":["riproduci","suona","avvia","inizia","fai partire","metti la musica","avvia la riproduzione"],"pause":["pausa","metti in pausa","aspetta","un attimo","fermati un attimo"],"resume":["riprendi","riprendere","continua","continuare","vai avanti","riprendi a suonare"],"stop":["stop","ferma","fermati","silenzio","smetti di suonare","zitto","basta"],"louder":["più forte","più alto","alza il volume","alza","volume su"],"quieter":["più piano","più basso","abbassa il volume","abbassa","volume giù"],"faster":["più veloce","più velocemente","accelera","velocizza"],"slower":["più lento","più lentamente","rallenta","rallentare"],"next":["prossimo","successivo","il prossimo","il successivo","avanti"],"prev":["precedente","il precedente","quello precedente","l’ultimo"],"back":["indietro","torna indietro","vai indietro","torna"],"top":["scorri in alto","scorri su","vai in cima","in cima","in alto"],"down":["scorri in basso","scorri giù","in basso","più giù","altro"],"close":["chiudi","chiudere","annulla","annullare","lascia stare","non importa"],"fullscreen":["schermo intero","a schermo intero","proiettore","modalità proiettore"],"find":["trova","cerca","cercare","ricerca","meteo a","meteo per","che tempo fa a","il meteo a"],"fly":["vola a","vola verso","viaggia verso","visita","portami a","portami su","portami verso"],"stand":["mettiti su","stai su","posizionati su","ascolta da","portami su","mettimi su"],"language":["lingua","cambia la lingua in","cambia lingua in","passa a","imposta la lingua"],"go":["vai a","vai in","apri","aprire","mostra","mostrami","fammi vedere","portami a"],"choose":["scegli","scegliere","seleziona","suona","ascolta","riproduci","attiva","disattiva","accendi","spegni"],"press":["premi","tocca","clicca","clicca su","schiaccia","tocca su"],"ui":{"title":"Comandi vocali","short":"Voce","tapSpeak":"Tocca e parla","close":"Chiudi","listening":"Ascolto… di’ un comando.","nothing":"Non ho sentito nulla. Tocca il microfono e parla.","heard":"“{t}”","notUnderstood":"Ho sentito “{t}”, ma non è un comando che conosco. Di’ “aiuto” per vedere cosa puoi dire.","keep":"Ascolto continuo","keepNote":"Mentre ascolta di continuo, inizia ogni comando con “{w}”, per esempio “{w}, riproduci”. Si ferma quando lasci la pagina o dici “{w}, smetti di ascoltare”.","keepOn":"Ascolto. Inizia con “{w}”…","wakeHeard":"Sì?","stopped":"Ascolto interrotto.","helpShown":"Ecco cosa puoi dire.","noMic":"Il microfono non è stato consentito, quindi i comandi vocali non possono ascoltare. Puoi consentirlo nelle impostazioni del sito del browser.","unsupported":"Questo browser non riconosce il parlato. I comandi vocali funzionano in Chrome e Edge.","privacy":"Il microfono è attivo solo mentre il pulsante è acceso. Il servizio vocale del browser trasforma ciò che dici in parole (in Chrome è quello di Google); l’app non conserva nulla.","whatCanISay":"Cosa posso dire?","aPlay":"In riproduzione.","aPause":"In pausa.","aStop":"Fermato.","aLouder":"Più forte.","aQuieter":"Più piano.","aFaster":"Più veloce.","aSlower":"Più lento.","aFind":"Cerco {x}.","examples":[["riproduci","avvia la musica in questa pagina; “pausa”, “continua”, “stop”"],["più forte","oppure “più piano”, “più veloce”, “più lento”"],["vai al meteo","qualsiasi pagina: Quadrante, Volo, Danza, Synth, Medita, Meteo, Aiuto, il tour, il discorso"],["scegli Platone","qualsiasi cielo, stile, paesaggio sonoro o monumento per nome; “prossimo”, “precedente”"],["vola a Marte","su Volo: qualsiasi pianeta, luna o stella"],["meteo a Cardiff","nella pagina del meteo; “usa la mia posizione”"],["mostra Stonehenge","un monumento sulla mappa della pagina del meteo"],["mettiti su Marte","il punto d’ascolto del Quadrante"],["Inizia l’armonia","oppure qualsiasi pulsante, dalla sua etichetta"],["lingua gallese","cambia la lingua dell’app"],["smetti di ascoltare","disattiva i comandi vocali"]],"helpIntro":"Tocca il microfono nel menu, in fondo ai link delle pagine, e di’ un comando. I comandi vocali funzionano in Chrome e Edge (e in parte in Safari); il pulsante compare solo dove il browser sa riconoscere il parlato. Un comando può essere una parola dell’elenco qui sotto, oppure il nome di qualunque cosa mostri la pagina: una pagina, un cielo, uno stile di danza, un pianeta verso cui volare, un paesaggio sonoro, un monumento o l’etichetta di un pulsante.","helpKeep":"Ascolto continuo, nel pannello vocale, ascolta finché non lo spegni, lasci la pagina o lo schermo si spegne. Perché la musica non venga mai scambiata per un comando, agisce solo su ciò che inizia con la parola di attivazione.","aOpening":"Apro Volo…"},"articles":["il","lo","la","i","gli","le","un","una"]},"ja":{"wake":["天球","てんきゅう","spheres"],"stopListening":["聞くのをやめて","聞くのをやめる","リスニング終了","さようなら","おやすみ","聞き取り終了"],"help":["ヘルプ","助けて","何と言えばいい","何て言えばいい","音声コマンド","コマンド一覧"],"play":["再生","再生して","演奏して","演奏","流して","スタート","始めて","音楽をかけて"],"pause":["一時停止","一時停止して","ポーズ","ちょっと待って","待って"],"resume":["再開","再開して","続けて","続きを再生","再生を続けて"],"stop":["停止","止めて","停止して","ストップ","静かに","再生を止めて"],"louder":["大きく","音を大きく","もっと大きく","音量を上げて","ボリュームを上げて","音量アップ"],"quieter":["小さく","音を小さく","もっと小さく","音量を下げて","ボリュームを下げて","音量ダウン"],"faster":["速く","もっと速く","速くして","早くして","スピードアップ","加速して"],"slower":["遅く","もっと遅く","遅くして","ゆっくりにして","スピードダウン","減速して"],"next":["次","次へ","次のもの","次をお願い","次にして"],"prev":["前","前へ","前のもの","ひとつ前","前のにして"],"back":["戻る","戻って","戻して","バック"],"top":["一番上へ","トップへ","上にスクロール","上へスクロール","先頭へ"],"down":["下にスクロール","下へスクロール","下へ","もっと見る","さらに"],"close":["閉じて","閉じる","キャンセル","やめて","やっぱりいい","取り消して"],"fullscreen":["全画面","全画面表示","フルスクリーン","プロジェクター","プロジェクターモード"],"find":["探して","検索","検索して","調べて","の天気","天気は","天気を教えて","を探して","を検索","を調べて","の天気を教えて"],"fly":["へ飛んで","に飛んで","飛んで","飛行して","へ行って","に連れて行って","へ連れて行って","を訪れて"],"stand":["に立って","に立つ","の上に立って","から聴いて","から聞いて","に立ちたい","で聴いて"],"language":["言語","言語を変えて","言語を切り替えて","に切り替えて","言語を","語にして","にして"],"go":["に行って","へ行って","に移動","へ移動","を開いて","開いて","を見せて","見せて","に行く","へ"],"choose":["を選んで","選んで","を選択","選択","を再生","を聴いて","を聞いて","をオン","をオフ","にして"],"press":["を押して","押して","をタップ","タップして","をクリック","クリックして","を押す"],"ui":{"title":"音声コマンド","short":"音声","tapSpeak":"タップして話す","close":"閉じる","listening":"聞いています… コマンドを話してください。","nothing":"何も聞こえませんでした。マイクをタップして話してください。","heard":"「{t}」","notUnderstood":"「{t}」と聞こえましたが、知っているコマンドではありません。「ヘルプ」と言うと、話せる内容が見られます。","keep":"聞き続ける","keepNote":"聞き続けている間は、すべてのコマンドの前に「{w}」を付けてください。例：「{w}、再生」。ページを離れるか「{w}、聞くのをやめて」と言うと止まります。","keepOn":"聞いています。「{w}」から始めてください…","wakeHeard":"はい？","stopped":"聞くのをやめました。","helpShown":"話せる内容はこちらです。","noMic":"マイクが許可されなかったため、音声コマンドは聞き取れません。ブラウザのサイト設定で許可できます。","unsupported":"このブラウザは音声認識に対応していません。音声コマンドは Chrome と Edge で使えます。","privacy":"マイクはボタンが点灯している間だけオンです。ブラウザの音声サービスが話した内容を文字にします（Chrome では Google のものです）。アプリは何も保存しません。","whatCanISay":"何と言えばいい？","aPlay":"再生中。","aPause":"一時停止しました。","aStop":"停止しました。","aLouder":"大きくしました。","aQuieter":"小さくしました。","aFaster":"速くしました。","aSlower":"遅くしました。","aFind":"{x}を検索しています。","examples":[["再生","このページの音楽を始める。「一時停止」「再開」「停止」"],["大きく","または「小さく」「速く」「遅く」"],["天気に行って","どのページでも：ダイヤル、飛行、舞、シンセ、瞑想、天気、使い方、ツアー、トーク"],["プラトンを選んで","天界・スタイル・サウンドスケープ・遺跡を名前で選ぶ。「次」「前」"],["火星へ飛んで","飛行ページで：惑星・月・星のどれでも"],["カーディフの天気","天気ページで。「現在地を使う」"],["ストーンヘンジを見せて","天気ページの地図上の遺跡"],["火星に立って","ダイヤルの聴取地点"],["ハーモニーを始める","または任意のボタン（ラベルで指定）"],["言語ウェールズ語","アプリの言語を切り替える"],["聞くのをやめて","音声コマンドをオフにする"]],"helpIntro":"メニューのページリンクの末尾にあるマイクをタップして、コマンドを話してください。音声コマンドはChromeとEdgeで使えます（Safariでは一部）。ボタンはブラウザーが音声を認識できる場所にだけ表示されます。コマンドは、下の一覧にある言葉でも、ページに表示されているものの名前でもかまいません。ページ、天界、ダンスのスタイル、飛んでいく惑星、サウンドスケープ、遺跡、ボタン自体のラベルなどです。","helpKeep":"音声パネルの「聞き続ける」は、オフにするか、ページを離れるか、画面が消えるまで聞き続けます。音楽がコマンドと取り違えられないよう、ウェイクワードで始まるものだけに反応します。","aOpening":"「飛行」を開いています…"},"articles":[]},"nb":{"wake":["sfærer","sfære","spheres"],"stopListening":["slutt å lytte","slutt å høre","ha det","farvel","gå og sov","stopp lyttingen"],"help":["hjelp","hva kan jeg si","kommandoer","talekommandoer","stemmekommandoer"],"play":["spill","spill av","start","begynn","start avspilling","sett på musikk"],"pause":["pause","sett på pause","vent","et øyeblikk","hold"],"resume":["fortsett","gjenoppta","spill videre","fortsett å spille","spill av igjen"],"stop":["stopp","stopp avspilling","slutt å spille","stillhet","vær stille","stans"],"louder":["høyere","sterkere","skru opp","øk lyden","høyere lyd","skru opp lyden"],"quieter":["lavere","svakere","skru ned","reduser lyden","lavere lyd","skru ned lyden"],"faster":["raskere","fortere","øk farten","øk hastigheten","skynd deg"],"slower":["saktere","langsommere","senk farten","senk hastigheten","ta det rolig"],"next":["neste","den neste","neste en","neste ett"],"prev":["forrige","den forrige","forrige en","den siste"],"back":["tilbake","gå tilbake","gå bakover"],"top":["rull opp","til toppen","gå til toppen","helt opp"],"down":["rull ned","nedover","rull nedover","mer"],"close":["lukk","avbryt","glem det","ikke noe","stopp det"],"fullscreen":["fullskjerm","i fullskjerm","projektor","projektormodus"],"find":["finn","søk","søk etter","let etter","slå opp","været i","været for","hvordan er været i","vær i"],"fly":["fly til","flyg til","reis til","besøk","ta meg til","ta meg med til"],"stand":["stå på","stå i","stå ved","lytt fra","sett meg på"],"language":["språk","bytt språk til","endre språk til","bytt til","skift språk til"],"go":["gå til","åpne","vis","vis meg","ta meg til","gå inn på"],"choose":["velg","velg ut","merk","spill","hør","lytt til","slå på","slå av","skru på","skru av"],"press":["trykk","trykk på","klikk","klikk på","tapp","berør"],"ui":{"title":"Talekommandoer","short":"Tale","tapSpeak":"Trykk og snakk","close":"Lukk","listening":"Lytter… si en kommando.","nothing":"Jeg hørte ingenting. Trykk på mikrofonen og snakk.","heard":"«{t}»","notUnderstood":"Jeg hørte «{t}», men det er ikke en kommando jeg kjenner. Si «hjelp» for å se hva du kan si.","keep":"Lytt hele tiden","keepNote":"Mens den lytter hele tiden, start hver kommando med «{w}», for eksempel «{w}, spill». Den stopper når du forlater siden eller sier «{w}, slutt å lytte».","keepOn":"Lytter. Start med «{w}»…","wakeHeard":"Ja?","stopped":"Sluttet å lytte.","helpShown":"Dette kan du si.","noMic":"Mikrofonen ble ikke tillatt, så talekommandoene kan ikke lytte. Du kan tillate den i nettstedsinnstillingene i nettleseren.","unsupported":"Denne nettleseren kan ikke gjenkjenne tale. Talekommandoer fungerer i Chrome og Edge.","privacy":"Mikrofonen er bare på mens knappen lyser. Nettleserens taletjeneste gjør det du sier om til ord (i Chrome er det Googles); appen lagrer ingenting.","whatCanISay":"Hva kan jeg si?","aPlay":"Spiller.","aPause":"Pauset.","aStop":"Stoppet.","aLouder":"Høyere.","aQuieter":"Lavere.","aFaster":"Raskere.","aSlower":"Saktere.","aFind":"Søker etter {x}.","examples":[["spill","starter musikken på denne siden; «pause», «fortsett», «stopp»"],["høyere","eller «lavere», «raskere», «saktere»"],["gå til været","en hvilken som helst side: Skive, Flukt, Dans, Synth, Meditasjon, Vær, Hjelp, omvisningen, foredraget"],["velg Platon","en hvilken som helst himmel, stil, lydlandskap eller severdighet ved navn; «neste», «forrige»"],["fly til Mars","i Flukt: en hvilken som helst planet, måne eller stjerne"],["været i Cardiff","på værsiden; «bruk posisjonen min»"],["vis Stonehenge","en severdighet på værsidens kart"],["stå på Mars","Skivens lyttepunkt"],["Start harmonien","eller en hvilken som helst knapp, ved navnet"],["språk walisisk","bytter appens språk"],["slutt å lytte","slår av talekommandoer"]],"helpIntro":"Trykk på mikrofonen i menyen, på slutten av sidelenkene, og si en kommando. Talekommandoer fungerer i Chrome og Edge (og delvis i Safari); knappen vises bare der nettleseren kan gjenkjenne tale. En kommando kan være et ord fra listen under, eller navnet på alt siden viser: en side, en himmel, en dansestil, en planet å fly til, et lydlandskap, et monument eller selve teksten på en knapp.","helpKeep":"Lytt hele tiden, i talepanelet, lytter til du slår det av, forlater siden eller skjermen slukner. For at musikken aldri skal bli tatt for en kommando, reagerer det bare på det som begynner med vekkeordet.","aOpening":"Åpner Flyging…"},"articles":["den","det","en","ei","et"]},"nn":{"wake":["sfærer","sfære","spheres"],"stopListening":["slutt å lytte","slutt å høre","ha det","farvel","gå og sov","stopp lyttinga"],"help":["hjelp","hva kan jeg si","kommandoer","talekommandoer","stemmekommandoer","kva kan eg seie"],"play":["spill","spill av","start","begynn","start avspilling","sett på musikk"],"pause":["pause","sett på pause","vent","et øyeblikk","hold"],"resume":["fortsett","gjenoppta","spill videre","fortsett å spille","spill av igjen"],"stop":["stopp","stopp avspilling","slutt å spille","stillhet","vær stille","stans"],"louder":["høyere","sterkere","skru opp","øk lyden","høgare","skru opp lyden"],"quieter":["lavere","svakere","skru ned","reduser lyden","lågare","skru ned lyden"],"faster":["raskere","fortere","øk farten","raskare","skynd deg"],"slower":["saktere","langsommere","senk farten","seinare","ta det rolig"],"next":["neste","den neste","neste en","neste ett"],"prev":["forrige","den forrige","den siste","førre"],"back":["tilbake","gå tilbake","gå bakover"],"top":["rull opp","til toppen","gå til toppen","helt opp"],"down":["rull ned","nedover","rull nedover","meir","mer"],"close":["lukk","avbryt","glem det","stopp det","lukke"],"fullscreen":["fullskjerm","i fullskjerm","projektor","projektormodus"],"find":["finn","søk","søk etter","let etter","slå opp","været i","været for","vêret i"],"fly":["fly til","flyg til","reis til","besøk","ta meg til","ta meg med til"],"stand":["stå på","stå i","stå ved","lytt fra","sett meg på"],"language":["språk","bytt språk til","endre språk til","bytt til","skift språk til","byt språk til"],"go":["gå til","åpne","opne","vis","vis meg","ta meg til","gå inn på"],"choose":["velg","velg ut","merk","spill","hør","lytt til","slå på","slå av","skru på","skru av","vel"],"press":["trykk","trykk på","klikk","klikk på","tapp","berør"],"ui":{"title":"Talekommandoar","short":"Tale","tapSpeak":"Trykk og snakk","close":"Lukk","listening":"Lytter… si en kommando.","nothing":"Eg høyrde ingenting. Trykk på mikrofonen og snakk.","heard":"«{t}»","notUnderstood":"Eg høyrde «{t}», men det er ikkje ei kommando eg kjenner. Sei «hjelp» for å sjå kva du kan seie.","keep":"Lytt heile tida","keepNote":"Medan han lyttar heile tida, start kvar kommando med «{w}», til dømes «{w}, spel». Han stoppar når du forlèt sida eller seier «{w}, slutt å lytte».","keepOn":"Lyttar. Start med «{w}»…","wakeHeard":"Ja?","stopped":"Slutta å lytte.","helpShown":"Dette kan du seie.","noMic":"Mikrofonen vart ikkje tillaten, så talekommandoane kan ikkje lytte. Du kan tillate han i nettstadinnstillingane i nettlesaren.","unsupported":"Denne nettlesaren kan ikkje kjenne att tale. Talekommandoar fungerer i Chrome og Edge.","privacy":"Mikrofonen er berre på medan knappen lyser. Taletenesta i nettlesaren gjer det du seier om til ord (i Chrome er det Google si); appen lagrar ingenting.","whatCanISay":"Kva kan eg seie?","aPlay":"Spelar.","aPause":"Pausa.","aStop":"Stoppa.","aLouder":"Høgare.","aQuieter":"Lågare.","aFaster":"Raskare.","aSlower":"Saktare.","aFind":"Søkjer etter {x}.","examples":[["spill","startar musikken på denne sida; «pause», «fortsett», «stopp»"],["høyere","eller «lavere», «raskere», «saktere»"],["gå til været","kva som helst side: Skive, Flukt, Dans, Synth, Meditasjon, Vêr, Hjelp, omvisinga, føredraget"],["velg Platon","kva som helst himmel, stil, lydlandskap eller severdigheit ved namn; «neste», «forrige»"],["fly til Mars","i Flukt: kva som helst planet, måne eller stjerne"],["været i Cardiff","på vêrsida; «bruk posisjonen min»"],["vis Stonehenge","ei severdigheit på kartet på vêrsida"],["stå på Mars","lyttepunktet til Skiva"],["Start harmonien","eller kva som helst knapp, ved namnet"],["språk walisisk","byter språket i appen"],["slutt å lytte","slår av talekommandoar"]],"helpIntro":"Trykk på mikrofonen i menyen, på slutten av sidelenkjene, og sei ein kommando. Talekommandoar fungerer i Chrome og Edge (og delvis i Safari); knappen blir berre vist der nettlesaren kan kjenne att tale. Ein kommando kan vere eit ord frå lista under, eller namnet på alt sida viser: ei side, ein himmel, ein dansestil, ei planet å fly til, eit lydlandskap, eit monument eller sjølve teksten på ein knapp.","helpKeep":"Lytt heile tida, i talepanelet, lyttar til du slår det av, forlèt sida eller skjermen sloknar. For at musikken aldri skal bli teken for ein kommando, reagerer det berre på det som byrjar med vekkjeordet.","aOpening":"Opnar Flyging…"},"articles":["den","det","ein","ei","eit"]},"pl":{"wake":["sfery","sfera","spheres"],"stopListening":["przestań słuchać","koniec słuchania","do widzenia","idź spać","wyłącz słuchanie"],"help":["pomoc","pomocy","co mogę powiedzieć","jakie są komendy","komendy głosowe","polecenia głosowe"],"play":["graj","zagraj","odtwórz","włącz muzykę","start","zacznij grać","uruchom"],"pause":["pauza","wstrzymaj","zatrzymaj na chwilę","poczekaj"],"resume":["wznów","kontynuuj","graj dalej","zagraj dalej","wróć do grania"],"stop":["stop","zatrzymaj","przestań grać","cisza","wyłącz muzykę","zamilknij"],"louder":["głośniej","zwiększ głośność","podgłośnij","pogłośnij"],"quieter":["ciszej","ciszej proszę","zmniejsz głośność","przycisz","ścisz"],"faster":["szybciej","przyspiesz","zwiększ tempo"],"slower":["wolniej","zwolnij","zmniejsz tempo"],"next":["następny","następna","następne","dalej","kolejny"],"prev":["poprzedni","poprzednia","poprzednie","cofnij do poprzedniego"],"back":["wróć","cofnij","wstecz","idź wstecz"],"top":["przewiń w górę","na górę","do góry","idź na górę"],"down":["przewiń w dół","w dół","na dół","więcej"],"close":["zamknij","anuluj","nieważne","zapomnij"],"fullscreen":["pełny ekran","na pełny ekran","projektor","tryb projektora"],"find":["znajdź","szukaj","wyszukaj","pogoda w","pogoda dla","jaka jest pogoda w","sprawdź pogodę w"],"fly":["leć do","leć na","lećmy do","polecimy do","odwiedź","zabierz mnie do","zabierz mnie na"],"stand":["stań na","stań w","słuchaj z","słuchaj na","postaw mnie na"],"language":["język","zmień język na","przełącz na","przełącz język na"],"go":["idź do","przejdź do","otwórz","pokaż","pokaż mi","zabierz mnie do"],"choose":["wybierz","zaznacz","zagraj","posłuchaj","włącz","wyłącz","uruchom"],"press":["naciśnij","kliknij","dotknij","wciśnij"],"ui":{"title":"Polecenia głosowe","short":"Głos","tapSpeak":"Dotknij i mów","close":"Zamknij","listening":"Słucham… powiedz polecenie.","nothing":"Nic nie usłyszałem. Dotknij mikrofonu i mów.","heard":"„{t}”","notUnderstood":"Usłyszałem „{t}”, ale to nie jest znane mi polecenie. Powiedz „pomoc”, by zobaczyć, co możesz powiedzieć.","keep":"Słuchaj stale","keepNote":"Gdy słucham stale, zaczynaj każde polecenie od „{w}”, na przykład „{w}, graj”. Przestanę, gdy opuścisz stronę lub powiesz „{w}, przestań słuchać”.","keepOn":"Słucham. Zacznij od „{w}”…","wakeHeard":"Tak?","stopped":"Przestałem słuchać.","helpShown":"Oto, co możesz powiedzieć.","noMic":"Mikrofon nie został dozwolony, więc polecenia głosowe nie mogą słuchać. Możesz go dozwolić w ustawieniach witryny w przeglądarce.","unsupported":"Ta przeglądarka nie rozpoznaje mowy. Polecenia głosowe działają w Chrome i Edge.","privacy":"Mikrofon jest włączony tylko wtedy, gdy przycisk świeci. Usługa mowy w przeglądarce zamienia to, co mówisz, na słowa (w Chrome jest to usługa Google); aplikacja niczego nie zachowuje.","whatCanISay":"Co mogę powiedzieć?","aPlay":"Gram.","aPause":"Wstrzymano.","aStop":"Zatrzymano.","aLouder":"Głośniej.","aQuieter":"Ciszej.","aFaster":"Szybciej.","aSlower":"Wolniej.","aFind":"Szukam: {x}.","examples":[["graj","uruchamia muzykę na tej stronie; „pauza”, „wznów”, „stop”"],["głośniej","albo „ciszej”, „szybciej”, „wolniej”"],["idź do pogody","dowolna strona: Tarcza, Lot, Taniec, Syntezator, Medytacja, Pogoda, Pomoc, wycieczka, opowieść"],["wybierz Platon","dowolne niebo, styl, pejzaż dźwiękowy lub zabytek po nazwie; „następny”, „poprzedni”"],["leć do Marsa","w Locie: dowolna planeta, księżyc lub gwiazda"],["pogoda w Cardiff","na stronie pogody; „użyj mojej lokalizacji”"],["pokaż Stonehenge","zabytek na mapie strony pogody"],["stań na Marsie","punkt nasłuchu Tarczy"],["Rozpocznij harmonię","albo dowolny przycisk, po jego etykiecie"],["język walijski","przełącza język aplikacji"],["przestań słuchać","wyłącza polecenia głosowe"]],"helpIntro":"Dotknij mikrofonu w menu, na końcu odnośników do stron, i powiedz polecenie. Polecenia głosowe działają w Chrome i Edge (częściowo w Safari); przycisk pojawia się tylko tam, gdzie przeglądarka rozpoznaje mowę. Poleceniem może być słowo z poniższej listy albo nazwa czegokolwiek, co pokazuje strona: strony, nieba, stylu tańca, planety, do której lecisz, pejzażu dźwiękowego, zabytku albo napisu na przycisku.","helpKeep":"Słuchaj stale, w panelu głosowym, słucha, dopóki go nie wyłączysz, nie opuścisz strony albo ekran nie zgaśnie. Żeby muzyka nigdy nie została wzięta za polecenie, reaguje tylko na to, co zaczyna się od słowa wywołującego.","aOpening":"Otwieram Lot…"},"articles":[]},"pt":{"wake":["esferas","esfera","spheres"],"stopListening":["pare de ouvir","para de ouvir","tchau","até logo","vá dormir","parar de escutar"],"help":["ajuda","me ajude","o que posso dizer","o que eu posso falar","comandos","comandos de voz"],"play":["toque","tocar","toca","reproduzir","reproduza","inicie","comece","iniciar","toque música","dar play"],"pause":["pausa","pause","pausar","espere","aguarde","um momento"],"resume":["retome","retomar","continue","continuar","prossiga","siga tocando"],"stop":["pare","parar","pare de tocar","silêncio","fique quieto","stop"],"louder":["mais alto","mais forte","aumente o volume","aumentar volume","volume para cima","aumenta"],"quieter":["mais baixo","mais fraco","diminua o volume","diminuir volume","volume para baixo","abaixe o volume"],"faster":["mais rápido","mais depressa","acelere","acelerar"],"slower":["mais devagar","mais lento","desacelere","diminua a velocidade"],"next":["próximo","próxima","o próximo","a próxima","seguinte","o seguinte"],"prev":["anterior","o anterior","a anterior","o último"],"back":["volte","voltar","volta","retorne","volte atrás"],"top":["role para cima","vá para o topo","ao topo","para cima","rolar para cima"],"down":["role para baixo","rolar para baixo","para baixo","mais abaixo","mais"],"close":["feche","fechar","cancele","cancelar","deixa pra lá","esqueça"],"fullscreen":["tela cheia","em tela cheia","projetor","modo projetor"],"find":["encontre","procure","busque","pesquise","achar","tempo em","previsão do tempo em","como está o tempo em","clima em"],"fly":["voe para","voe até","viaje para","viaje até","visite","leve-me para","leve-me até","me leve para"],"stand":["fique em","fique sobre","posicione-se em","ouça de","me coloque em","fique de pé em"],"language":["idioma","mude o idioma para","mudar idioma para","troque para","troque o idioma para","língua"],"go":["vá para","vá até","ir para","abra","abrir","mostre","me mostre","mostre-me","leve-me para"],"choose":["escolha","escolher","selecione","selecionar","toque","ouça","ligue","desligue","ative","desative"],"press":["pressione","aperte","toque em","clique em","clique","toque no"],"ui":{"title":"Comandos de voz","short":"Voz","tapSpeak":"Toque e fale","close":"Fechar","listening":"Ouvindo… diga um comando.","nothing":"Não ouvi nada. Toque no microfone e fale.","heard":"“{t}”","notUnderstood":"Ouvi “{t}”, mas não é um comando que eu conheça. Diga “ajuda” para ver o que você pode dizer.","keep":"Continuar ouvindo","keepNote":"Enquanto continua ouvindo, comece cada comando com “{w}”, por exemplo “{w}, toque”. Ele para quando você sai da página ou diz “{w}, pare de ouvir”.","keepOn":"Ouvindo. Comece com “{w}”…","wakeHeard":"Sim?","stopped":"Parei de ouvir.","helpShown":"Isto é o que você pode dizer.","noMic":"O microfone não foi permitido, então os comandos de voz não conseguem ouvir. Você pode permiti-lo nas configurações do site no navegador.","unsupported":"Este navegador não reconhece fala. Os comandos de voz funcionam no Chrome e no Edge.","privacy":"O microfone só fica ligado enquanto o botão está aceso. O serviço de voz do navegador transforma o que você diz em palavras (no Chrome, é o do Google); o app não guarda nada.","whatCanISay":"O que posso dizer?","aPlay":"Tocando.","aPause":"Em pausa.","aStop":"Parado.","aLouder":"Mais alto.","aQuieter":"Mais baixo.","aFaster":"Mais rápido.","aSlower":"Mais devagar.","aFind":"Procurando {x}.","examples":[["toque","inicia a música desta página; “pausa”, “continue”, “pare”"],["mais alto","ou “mais baixo”, “mais rápido”, “mais devagar”"],["vá para o tempo","qualquer página: Mostrador, Voo, Dança, Sintetizador, Meditar, Tempo, Ajuda, o passeio, a palestra"],["escolha Platão","qualquer céu, estilo, paisagem sonora ou monumento pelo nome; “próximo”, “anterior”"],["voe para Marte","no Voo: qualquer planeta, lua ou estrela"],["tempo em Cardiff","na página do tempo; “usar minha localização”"],["mostre Stonehenge","um monumento no mapa da página do tempo"],["fique em Marte","o ponto de escuta do Mostrador"],["Começar a harmonia","ou qualquer botão, pelo rótulo"],["idioma galês","troca o idioma do app"],["pare de ouvir","desliga os comandos de voz"]],"helpIntro":"Toque no microfone no menu, no fim dos links das páginas, e diga um comando. Os comandos de voz funcionam no Chrome e no Edge (e em parte no Safari); o botão só aparece onde o navegador consegue reconhecer fala. Um comando pode ser uma palavra da lista abaixo ou o nome de qualquer coisa que a página mostre: uma página, um céu, um estilo de dança, um planeta para onde voar, uma paisagem sonora, um monumento ou o próprio rótulo de um botão.","helpKeep":"Continuar ouvindo, no painel de voz, escuta até você desligá-lo, sair da página ou a tela apagar. Para que a música nunca seja tomada por um comando, ele só age sobre o que começa com a palavra de ativação.","aOpening":"Abrindo Voo…"},"articles":["o","a","os","as","um","uma"]},"vi":{"wake":["thiên cầu","các thiên cầu","spheres"],"stopListening":["ngừng nghe","dừng nghe","đừng nghe nữa","tạm biệt","đi ngủ đi","thôi không nghe"],"help":["trợ giúp","giúp đỡ","tôi có thể nói gì","lệnh","lệnh giọng nói","các lệnh"],"play":["phát","phát nhạc","chơi","bắt đầu","bắt đầu phát","mở nhạc","bắt đầu chơi"],"pause":["tạm dừng","dừng lại một chút","chờ chút","đợi chút","đợi đã"],"resume":["tiếp tục","phát tiếp","chơi tiếp","tiếp tục phát","làm tiếp"],"stop":["dừng","dừng lại","ngừng","dừng phát","im lặng","yên lặng","tắt nhạc"],"louder":["to hơn","lớn hơn","tăng âm lượng","tăng âm","mở to lên","to lên"],"quieter":["nhỏ hơn","khẽ hơn","giảm âm lượng","giảm âm","nhỏ lại","nhỏ tiếng lại"],"faster":["nhanh hơn","nhanh lên","tăng tốc","tăng tốc độ"],"slower":["chậm hơn","chậm lại","giảm tốc","giảm tốc độ"],"next":["tiếp theo","kế tiếp","cái tiếp theo","bài tiếp theo","cái kế tiếp"],"prev":["trước đó","cái trước","bài trước","cái trước đó","quay lại cái trước"],"back":["quay lại","trở lại","lùi lại","về trước"],"top":["cuộn lên","lên đầu","lên đầu trang","lên trên cùng","cuộn lên trên"],"down":["cuộn xuống","xuống dưới","cuộn xuống dưới","xem thêm","thêm nữa"],"close":["đóng","đóng lại","hủy","huỷ","thôi bỏ đi","không cần nữa"],"fullscreen":["toàn màn hình","chế độ toàn màn hình","máy chiếu","chế độ máy chiếu"],"find":["tìm","tìm kiếm","tìm giúp","tra cứu","thời tiết ở","thời tiết tại","thời tiết của","thời tiết ở đâu","xem thời tiết ở"],"fly":["bay đến","bay tới","bay đi","du hành đến","ghé thăm","đưa tôi đến","đưa tôi tới"],"stand":["đứng trên","đứng ở","đứng tại","nghe từ","đặt tôi trên","đứng trên bề mặt"],"language":["ngôn ngữ","đổi ngôn ngữ sang","chuyển ngôn ngữ sang","đổi sang","chuyển sang"],"go":["đi đến","đi tới","mở","mở ra","hiện","cho tôi xem","cho xem","chuyển đến","vào"],"choose":["chọn","lựa chọn","chọn lấy","phát","nghe","bật","tắt","mở bài"],"press":["nhấn","bấm","chạm","nhấp","ấn","nhấn vào","bấm vào"],"ui":{"title":"Lệnh giọng nói","short":"Giọng nói","tapSpeak":"Chạm và nói","close":"Đóng","listening":"Đang nghe… hãy nói một lệnh.","nothing":"Mình không nghe thấy gì. Hãy chạm vào micrô rồi nói.","heard":"“{t}”","notUnderstood":"Mình nghe được “{t}”, nhưng đó không phải lệnh mình biết. Hãy nói “trợ giúp” để xem bạn có thể nói gì.","keep":"Nghe liên tục","keepNote":"Khi đang nghe liên tục, hãy bắt đầu mỗi lệnh bằng “{w}”, ví dụ “{w}, phát”. Nó dừng khi bạn rời trang hoặc nói “{w}, ngừng nghe”.","keepOn":"Đang nghe. Hãy bắt đầu bằng “{w}”…","wakeHeard":"Dạ?","stopped":"Đã ngừng nghe.","helpShown":"Đây là những gì bạn có thể nói.","noMic":"Micrô chưa được cho phép nên lệnh giọng nói không thể nghe. Bạn có thể cho phép trong cài đặt trang web của trình duyệt.","unsupported":"Trình duyệt này không nhận dạng được giọng nói. Lệnh giọng nói hoạt động trong Chrome và Edge.","privacy":"Micrô chỉ bật khi nút đang sáng. Dịch vụ giọng nói của trình duyệt biến lời bạn nói thành chữ (trong Chrome là của Google); ứng dụng không lưu gì cả.","whatCanISay":"Tôi có thể nói gì?","aPlay":"Đang phát.","aPause":"Đã tạm dừng.","aStop":"Đã dừng.","aLouder":"To hơn.","aQuieter":"Nhỏ hơn.","aFaster":"Nhanh hơn.","aSlower":"Chậm hơn.","aFind":"Đang tìm {x}.","examples":[["phát","bắt đầu nhạc trên trang này; “tạm dừng”, “tiếp tục”, “dừng”"],["to hơn","hoặc “nhỏ hơn”, “nhanh hơn”, “chậm hơn”"],["đi đến thời tiết","trang bất kỳ: Mặt số, Bay, Vũ điệu, Synth, Thiền, Thời tiết, Trợ giúp, chuyến tham quan, bài nói"],["chọn Platon","bất kỳ cõi trời, phong cách, âm cảnh hay công trình nào theo tên; “tiếp theo”, “trước đó”"],["bay đến Sao Hỏa","trong Bay: hành tinh, mặt trăng hay ngôi sao bất kỳ"],["thời tiết ở Cardiff","trên trang thời tiết; “dùng vị trí của tôi”"],["cho tôi xem Stonehenge","một công trình trên bản đồ của trang thời tiết"],["đứng trên Sao Hỏa","điểm nghe của Mặt số"],["Bắt đầu hòa âm","hoặc nút bất kỳ, theo nhãn của nó"],["ngôn ngữ tiếng Wales","đổi ngôn ngữ của ứng dụng"],["ngừng nghe","tắt lệnh giọng nói"]],"helpIntro":"Hãy chạm vào micrô trong menu, ở cuối các liên kết trang, rồi nói một lệnh. Lệnh giọng nói hoạt động trong Chrome và Edge (và một phần trong Safari); nút chỉ xuất hiện ở nơi trình duyệt nhận dạng được giọng nói. Một lệnh có thể là một từ trong danh sách bên dưới, hoặc tên của bất cứ thứ gì trang đang hiển thị: một trang, một tầng trời, một phong cách khiêu vũ, một hành tinh để bay đến, một cảnh âm thanh, một di tích, hay chính nhãn của một nút.","helpKeep":"Nghe liên tục, trong bảng giọng nói, sẽ nghe cho đến khi bạn tắt nó, rời trang hoặc màn hình tắt. Để âm nhạc không bao giờ bị nhầm là lệnh, nó chỉ phản ứng với những gì bắt đầu bằng từ đánh thức.","aOpening":"Đang mở Bay…"},"articles":[]},"zh":{"wake":["天球","天体","spheres"],"stopListening":["停止聆听","别听了","停止监听","再见","去睡吧","停止收听"],"help":["帮助","我能说什么","可以说什么","语音命令","有哪些命令","语音指令"],"play":["播放","开始播放","开始","放音乐","播放音乐","开始演奏","演奏"],"pause":["暂停","暂停播放","等一下","稍等"],"resume":["继续","继续播放","恢复播放","接着播放","恢复"],"stop":["停止","停止播放","停下","安静","别放了","静音"],"louder":["大声一点","大声点","声音大一点","调大音量","音量调大","增大音量"],"quieter":["小声一点","小声点","声音小一点","调小音量","音量调小","减小音量"],"faster":["快一点","快点","加快","加速","速度加快"],"slower":["慢一点","慢点","减慢","减速","速度放慢"],"next":["下一个","下一首","下一页","下一项","下一个吧"],"prev":["上一个","上一首","上一页","上一项"],"back":["返回","后退","回去","回到上一页"],"top":["回到顶部","滚到顶部","向上滚动","往上滚动","到顶部"],"down":["向下滚动","往下滚动","往下","更多","下滑"],"close":["关闭","取消","算了","不用了","关掉"],"fullscreen":["全屏","全屏显示","投影模式","投影仪模式","进入全屏"],"find":["查找","搜索","寻找","找一下","查一下","天气在","查看天气","的天气","查询天气"],"fly":["飞往","飞到","飞向","带我去","前往","访问","去往","飞去","飞到这里","飞往这里"],"stand":["站在","站到","从这里听","站在这里","站到这里","站上","站上去"],"language":["语言","切换语言","切换到","语言切换到","更换语言","换成"],"go":["前往","打开","转到","去","显示","给我看","带我去","进入"],"choose":["选择","选","选中","播放","听","收听","打开","关闭","开启"],"press":["按","点击","点","按下","轻触"],"ui":{"title":"语音命令","short":"语音","tapSpeak":"点按并说话","close":"关闭","listening":"正在聆听…请说出命令。","nothing":"我什么也没听到。请点按麦克风并说话。","heard":"“{t}”","notUnderstood":"听到了“{t}”，但这不是我认识的命令。说“帮助”可以查看能说什么。","keep":"持续聆听","keepNote":"持续聆听时，请在每条命令前加上“{w}”，例如“{w}，播放”。离开页面或说“{w}，停止聆听”时会停止。","keepOn":"正在聆听。请以“{w}”开头…","wakeHeard":"在的？","stopped":"已停止聆听。","helpShown":"你可以这样说。","noMic":"麦克风未获允许，语音命令无法聆听。你可以在浏览器的网站设置中允许它。","unsupported":"此浏览器无法识别语音。语音命令可在 Chrome 和 Edge 中使用。","privacy":"只有按钮亮着时麦克风才开启。浏览器的语音服务会把你说的话转成文字（在 Chrome 中是 Google 的服务）；应用不会保存任何内容。","whatCanISay":"我能说什么？","aPlay":"正在播放。","aPause":"已暂停。","aStop":"已停止。","aLouder":"大声一点。","aQuieter":"小声一点。","aFaster":"快一点。","aSlower":"慢一点。","aFind":"正在搜索{x}。","examples":[["播放","开始本页的音乐；“暂停”、“继续”、“停止”"],["大声一点","或“小声一点”、“快一点”、“慢一点”"],["前往天气","任意页面：刻度盘、飞行、舞蹈、合成器、冥想、天气、说明、导览、讲解"],["选择柏拉图","按名称选择任意天界、风格、音景或古迹；“下一个”、“上一个”"],["飞往火星","在飞行页：任意行星、卫星或恒星"],["查看天气在加的夫","在天气页；“使用我的位置”"],["显示巨石阵","天气页地图上的古迹"],["站在火星","刻度盘的聆听点"],["奏响和谐","或任意按钮，按其标签"],["语言威尔士语","切换应用的语言"],["停止聆听","关闭语音命令"]],"helpIntro":"点按菜单中、页面链接末尾的麦克风，然后说出命令。语音命令可在 Chrome 和 Edge 中使用（Safari 中部分可用）；只有浏览器能识别语音的地方才会出现这个按钮。命令可以是下面列表中的词，也可以是页面上显示的任何内容的名称：页面、天界、舞蹈风格、要飞往的行星、声景、古迹，或按钮本身的标签。","helpKeep":"语音面板中的“持续聆听”会一直聆听，直到你把它关掉、离开页面或屏幕熄灭。为了不让音乐被误当成命令，它只响应以唤醒词开头的内容。","aOpening":"正在打开“飞行”…"},"articles":[]}}/*VOICE-END*/;
const V=Object.assign({},VOICE.en||{},VOICE[LANG]||{}),UI=Object.assign({},(VOICE.en||{}).ui,(VOICE[LANG]||{}).ui);
const tx=(k,o)=>{let s=UI[k]!=null?UI[k]:k;if(o)for(const a in o)s=s.split('{'+a+'}').join(o[a]);return s};
const SS={get:k=>{try{return sessionStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){}}};
const $=id=>document.getElementById(id);
const CJK=LANG==='zh'||LANG==='ja';

/* ---- words: lower case, no accents, no punctuation ---- */
const PUNCT=/[\u0000-/:-@[-`{-¿×÷ -⯿　-〿！-／：-＠［-｀｛-･]/g;
// the little words a name is said with ("the Moon", "le Soleil"), left out when names are compared
const ART=new Set(((VOICE[LANG]||VOICE.en||{}).articles||[]).map(x=>x.toLowerCase()));
const GRK={α:'alpha',β:'beta',γ:'gamma',δ:'delta',ε:'epsilon',ζ:'zeta',η:'eta',θ:'theta',ι:'iota',κ:'kappa',λ:'lambda',μ:'mu',ν:'nu',ξ:'xi',ο:'omicron',π:'pi',ρ:'rho',σ:'sigma',τ:'tau',υ:'upsilon',φ:'phi',χ:'chi',ψ:'psi',ω:'omega'};
const norm=s=>String(s||'').replace(/[α-ω]/g,c=>' '+GRK[c]+' ').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g,'').replace(PUNCT,' ').replace(/\s+/g,' ').trim();
const bare=s=>ART.size?s.split(' ').filter(w=>!ART.has(w)).join(' ')||s:s;
const grams=s=>{s=' '+s+' ';const g=new Map();for(let i=0;i<s.length-2;i++){const k=s.slice(i,i+3);g.set(k,(g.get(k)||0)+1)}return g};
function sim(a,b){if(!a||!b)return 0;if(a===b)return 1;
  const sh=a.length<b.length?a:b,lo=a.length<b.length?b:a;
  // a whole word (or, in Chinese and Japanese, a run of characters) of the label: "mars" in "ares mars"
  if(CJK?lo.includes(sh):(' '+lo+' ').includes(' '+sh+' '))return .8+.2*sh.length/lo.length;
  if(lo.includes(sh)&&sh.length>=4)return .7+.2*sh.length/lo.length;
  const A=grams(a),B=grams(b);let n=0,ta=0,tb=0;A.forEach((v,k)=>{ta+=v;if(B.has(k))n+=Math.min(v,B.get(k))});B.forEach(v=>tb+=v);
  return Math.max(2*n/(ta+tb)*.9,CJK?0:stems(a,b))}
// the same word with another ending ("Marsie", "Marsa" for Mars; "Platona" for Platon): every word said shares its stem with a word of the label
function stems(a,b){const W=b.split(' ');let tot=0;const ws=a.split(' ');
  for(const x of ws){let bw=0;for(const y of W){if(x===y){bw=1;break}let p=0;while(p<x.length&&p<y.length&&x[p]===y[p])p++;const m=Math.min(x.length,y.length);if(m>=3&&p>=Math.max(3,m-2))bw=Math.max(bw,.86)}
    if(!bw)return 0;tot+=bw}
  return .84*tot/ws.length}

/* ---- what the page offers: everything that can be pressed or chosen, with its label ---- */
const visible=el=>!!(el&&(el.offsetParent!==null||getComputedStyle(el).position==='fixed'));
const label=el=>{const a=el.getAttribute&&(el.getAttribute('aria-label')||el.getAttribute('title'));const t=(el.textContent||'').replace(/\s+/g,' ').trim();
  return (t&&t.length>1&&/[0-9A-Za-zÀ-ɏͰ-ԯ฀-๿Ḁ-῿぀-ヿ㐀-鿿가-힯]/.test(t)?t:a)||''};
function candidates(scope){const out=[],seen=new Set(),add=(el,kind,txt,pri)=>{if(!el||seen.has(el))return;seen.add(el);const n=norm(txt||label(el));if(n.length<2)return;out.push({el,kind,n,txt:(txt||label(el)).trim(),pri})};
  const q=(s,k,pri,all)=>document.querySelectorAll(s).forEach(el=>{if(all||visible(el))add(el,k,null,pri)});
  if(!scope||scope==='go'){q('nav.site a[href], .mmenu a[href], .mmenu button','page',1,true);if(document.querySelector('#toc, nav.toc, .toc'))q('#toc a[href^="#"], nav.toc a[href^="#"], .toc a[href^="#"]','section',1,true)}
  if(!scope||scope==='choose'){
    // lists: the visible ones, and the weather page's monuments and Meditate's soundscapes even when closed
    document.querySelectorAll('select').forEach(s=>{if(!visible(s)&&!/^(monSel|scape|preset|wxFacing|wxUnits)$/.test(s.id))return;s.querySelectorAll('option').forEach(o=>{if(o.value!=='')add(o,'option',o.textContent,s.id==='monSel'?1:2)})});
    q('.tl-chip','chip',1,true);q('.dest button','dest',1,true);q('#style button','style',1,true);
    q('button, [role=button], summary, a.btn','button',2,false);
    document.querySelectorAll('label').forEach(l=>{const i=l.querySelector('input[type=checkbox],input[type=radio]')||(l.htmlFor&&$(l.htmlFor));if(i&&(i.type==='checkbox'||i.type==='radio')&&visible(l))add(l,'toggle',null,2)})}
  return out}
// the Moon is Selene in the app's lists, in every language
const MOONW=new Set(['moon','ksiezyc','lleuad','mond','luna','lune','lua','月亮','月球','月','mat trang','луна','manen','mane','månen','måne'].map(w=>w.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase()));
const alias=a=>MOONW.has(a)?'selene':a;
// Welsh: a name after a preposition is mutated ("yng Nghaerdydd", "i Fangor", "ar Fawrth"); its root forms are tried too
const MUT=[['ngh','c'],['mh','p'],['nh','t'],['ng','g'],['ch','c'],['ph','p'],['th','t'],['dd','d'],['f','b'],['f','m'],['g','c'],['b','p'],['d','t'],['l','ll'],['r','rh'],['m','b'],['n','d']];
function unmut(w){const out=new Set([w]);if(LANG!=='cy')return [...out];for(const [m,r] of MUT)if(w.startsWith(m)&&w.length>m.length+1)out.add(r+w.slice(m.length));if(/^[aeiouwy]/.test(w))out.add('g'+w);return [...out]}
function forms(a){if(LANG!=='cy')return [a];let F=[''];for(const w of a.split(' ')){const n=[];for(const f of F)for(const v of unmut(w))n.push((f?f+' ':'')+v);F=n.slice(0,24)}return F}
function best(arg,list,prefer){const A=forms(alias(bare(norm(arg))));let b=null;for(const c of list){let s=0;for(const a of A)s=Math.max(s,sim(a,c.n),sim(a,bare(c.n)));if(prefer&&prefer(c))s+=.06;s-=c.pri*.01;if(!b||s>b.s)b={c,s}}return b}
function act(c){const el=c.el;
  if(c.kind==='option'){const s=el.closest('select');s.value=el.value;s.dispatchEvent(new Event('input',{bubbles:true}));s.dispatchEvent(new Event('change',{bubbles:true}));const d=s.closest('details');if(d&&!d.open)d.open=true}
  else{const d=el.closest('details');if(d&&!d.open&&el.tagName!=='SUMMARY')d.open=true;el.click()}
  try{if(el.scrollIntoView&&c.kind!=='page'&&c.kind!=='section')(el.closest('select')||el).scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}}

/* ---- the transport, the volume, the speed, next and previous ---- */
const startBtn=()=>$('begin')||$('play');
const ctx=()=>{try{return MOTS.audioCtx&&MOTS.audioCtx()}catch(e){return null}};
function play(){if(MOTS.projPaused&&!HU.on||HU.keep){resume();return true}if(HU.on){HU.keep=false;return true}const b=startBtn();if(!b)return false;if(!MOTS.transportOn)b.click();return true}
function stop(){const b=startBtn();if(MOTS.projPaused){MOTS.projPaused=false;const c=ctx();if(c)c.resume()}if(b&&MOTS.transportOn)b.click();return !!b}
function pause(){const c=ctx();if(!c||!MOTS.transportOn)return false;MOTS.projPaused=true;HU.keep=true;c.suspend();return true}
function resume(){const c=ctx();if(!c)return false;HU.keep=false;MOTS.projPaused=false;c.resume();return true}
function nudge(ids,dir){for(const id of ids){const r=$(id);if(r&&r.type==='range'){const lo=+r.min||0,hi=+(r.max||100),st=(hi-lo)/10;r.value=String(Math.max(lo,Math.min(hi,+r.value+dir*st)));r.dispatchEvent(new Event('input',{bubbles:true}));r.dispatchEvent(new Event('change',{bubbles:true}));return true}}return false}
function step(dir){for(const sel of ['.tl-chip','#style button','#dest button']){const all=[...document.querySelectorAll(sel)];const i=all.findIndex(x=>x.classList.contains('on')||x.getAttribute('aria-pressed')==='true'||x.getAttribute('aria-current'));
    if(all.length&&i>=0){const n=all[(i+dir+all.length)%all.length];n.click();return label(n)}}
  const m=$('monSel');if(m&&m.options.length>1){const i=Math.max(0,m.selectedIndex)+dir,o=m.options[(i+m.options.length)%m.options.length];if(o&&o.value){m.value=o.value;m.dispatchEvent(new Event('change',{bubbles:true}));return o.textContent}}
  return null}
function find(arg){const i=[...document.querySelectorAll('input[type=search], input[type=text]')].find(visible);if(!i)return false;
  if(LANG==='cy'){const w=arg.split(' '),f=w[0].toLowerCase();for(const [m,r] of MUT)if(f.startsWith(m)&&f.length>m.length+2){w[0]=r.toUpperCase()[0]+r.slice(1)+w[0].slice(m.length);break}arg=w.join(' ')}
  i.value=arg;MOTS.vcLast=arg;i.dispatchEvent(new Event('input',{bubbles:true}));
  const go=$('wxGo')||i.parentElement.querySelector('button');if(go)go.click();else i.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}));return true}

/* ---- reading a command ---- */
const phrases=k=>(V[k]||[]).map(norm).filter(Boolean).sort((a,b)=>b.length-a.length);
const VERBS=['stopListening','help','play','pause','resume','stop','louder','quieter','faster','slower','next','prev','back','top','down','close','fullscreen'];
const ARGV=['find','fly','stand','language','go','choose','press'];
function matchVerb(u){for(const k of VERBS)for(const p of phrases(k)){if(u===p)return {k};if(CJK?(u.startsWith(p)&&u.length-p.length<=1):false)return {k}}return null}
function matchArg(u){let hit=null;for(const k of ARGV)for(const p of phrases(k)){
    if(u.startsWith(p+(CJK?'':' '))&&u.length>p.length+1){const r={k,arg:u.slice(p.length).trim(),len:p.length};if(!hit||r.len>hit.len)hit=r}
    else if(u.endsWith((CJK?'':' ')+p)&&u.length>p.length+1){const r={k,arg:u.slice(0,u.length-p.length).trim(),len:p.length};if(!hit||r.len>hit.len)hit=r}}
  return hit}
const OK=.62;
function run(raw){const u=norm(raw);if(!u)return null;
  const v=matchVerb(u);
  if(v){const k=v.k;
    if(k==='stopListening'){keep(false);return tx('stopped')}
    if(k==='help'){openPanel(true);return tx('helpShown')}
    if(k==='play')return play()?tx('aPlay'):null;
    if(k==='pause')return pause()?tx('aPause'):null;
    if(k==='resume')return resume()?tx('aPlay'):null;
    if(k==='stop')return stop()?tx('aStop'):null;
    if(k==='louder'||k==='quieter')return nudge(['vol','wxVol'],k==='louder'?1:-1)?tx(k==='louder'?'aLouder':'aQuieter'):null;
    if(k==='faster'||k==='slower')return nudge(['speed','tempo'],k==='faster'?1:-1)?tx(k==='faster'?'aFaster':'aSlower'):null;
    if(k==='next'||k==='prev'){const n=step(k==='next'?1:-1);return n?'→ '+n:null}
    if(k==='back'){history.back();return '←'}
    if(k==='top'){scrollTo({top:0,behavior:'smooth'});return '↑'}
    if(k==='down'){scrollBy({top:innerHeight*.8,behavior:'smooth'});return '↓'}
    if(k==='close'){document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));document.querySelectorAll('details[open].mots-more, details[open].langmenu').forEach(d=>d.open=false);return '×'}
    if(k==='fullscreen'){if(MOTS.fullView){MOTS.fullView();return '⛶'}return null}}
  const a=matchArg(u);
  if(a){const {k,arg}=a;
    if(k==='find')return find(arg)?tx('aFind',{x:MOTS.vcLast||arg}):null;
    if(k==='language'){const ls=[...document.querySelectorAll('#langMenu .lmenu a')].map(el=>({el,kind:'page',n:norm(el.textContent),txt:el.textContent,pri:0}));const b=best(arg,ls);if(b&&b.s>=OK){act(b.c);return '→ '+b.c.txt}return null}
    if(k==='go'){const b=best(arg,candidates('go'));if(b&&b.s>=OK){act(b.c);return '→ '+b.c.txt}}
    if(k==='fly'&&!document.querySelector('.dest button')){SS.set('mots.vc.pending',JSON.stringify({k,arg,t:Date.now()}));location.href='flight.html';return tx('aOpening')}
    const pref=k==='fly'?(c=>c.kind==='dest'):k==='stand'?(c=>c.kind==='option'):k==='press'?(c=>c.kind==='button'||c.kind==='toggle'):null;
    const b=best(arg,candidates(k==='press'?'choose':null),pref);if(b&&b.s>=OK){act(b.c);return '→ '+b.c.txt}
    // "go to the weather in Cardiff" and the like: a search, where the page has one
    if(k==='go'&&find(arg))return tx('aFind',{x:arg});
    return null}
  // no verb, and a programme for the stage ("a dance night of Bach and Glass", "fly through the universe"): the Stage guide, ready to go
  if(MOTS.stageAsk&&u.split(' ').length>=3){const r=MOTS.stageAsk(raw,{voice:true});if(r)return r}
  // no verb: a control's own name ("Begin the harmony", "Plato", "Use my location")
  const b=best(u,candidates());if(b&&b.s>=.74){act(b.c);return '→ '+b.c.txt}
  return null}
// a "fly to …" said on another page: carried out here once Flight's lists are built (the stars and galaxies come a few seconds later)
{let pd=null;try{pd=JSON.parse(SS.get('mots.vc.pending')||'null')}catch(e){}
  if(pd&&Date.now()-pd.t<60000&&document.querySelector('#dest')){SS.set('mots.vc.pending','');let n=0;
    const go=()=>{const list=candidates(),b=best(pd.arg,list,c=>c.kind==='dest');
      if(b&&b.s>=OK&&b.c.kind==='dest'){if(window.FLYG&&!document.querySelector('#begin.on, #begin[aria-pressed=true]')){const bg=document.getElementById('begin');if(bg&&!MOTS.transportOn)bg.click()}act(b.c);status(tx('heard',{t:pd.arg})+' → '+b.c.txt)}
      else if(++n<40)setTimeout(go,500);else status(tx('notUnderstood',{t:pd.arg}),true)};
    setTimeout(go,800)}}
MOTS.vc={run,norm,sim,candidates};   // (for the tests; MOTS.voice is the Dance page's singing voice)

/* ---- listening ---- */
let rec=null,mode=null,keepOn=SS.get('mots.voice.keep')==='1',armed=0,restartT=0;
const wake=()=>(V.wake||['spheres']).map(norm);
const WK=()=>{const w=(V.wake||['Spheres'])[0];return w.charAt(0).toUpperCase()+w.slice(1)};
function strip(u){const n=norm(u);for(const w of wake()){if(n===w)return '';if(n.startsWith(w+' '))return n.slice(w.length+1);if(CJK&&n.startsWith(w))return n.slice(w.length)}return null}
function hear(text,final){
  if(mode==='keep'){const s=strip(text);
    if(s===null){if(armed&&performance.now()-armed<7000&&final){armed=0;say(text,run(text));unhushSoon()}return}
    hush(true,7000);
    if(s===''){if(final){armed=performance.now();status(tx('wakeHeard'))}return}
    if(final){armed=0;say(s,run(s));unhushSoon()}else status('“'+text+'”');return}
  if(final)say(text,run(text));else status('“'+text+'”')}
function say(text,res){status(res?tx('heard',{t:text})+' '+res:tx('notUnderstood',{t:text}),!res);if(res&&navigator.vibrate)try{navigator.vibrate(20)}catch(e){}}
function start(m){if(!SR){status(tx('unsupported'),true);return}stopRec();mode=m;
  rec=new SR();rec.lang=LOC[LANG]||'en-GB';rec.interimResults=true;rec.continuous=m==='keep';rec.maxAlternatives=3;
  rec.onresult=e=>{for(let i=e.resultIndex;i<e.results.length;i++){const r=e.results[i];
      // the likeliest of the alternatives that reads as a command, else the likeliest
      if(r.isFinal){let pick=r[0].transcript;if(mode!=='keep')for(let j=0;j<r.length;j++){const t=r[j].transcript;if(matchVerb(norm(t))||matchArg(norm(t))){pick=t;break}}hear(pick,true)}else hear(r[0].transcript,false)}};
  rec.onerror=e=>{if(e.error==='not-allowed'||e.error==='service-not-allowed'){keep(false);status(tx('noMic'),true)}else if(e.error==='no-speech'&&mode==='tap')status(tx('nothing'))};
  rec.onend=()=>{const was=mode;rec=null;light();unhushSoon();if(was==='keep'&&keepOn&&!document.hidden){clearTimeout(restartT);restartT=setTimeout(()=>{if(keepOn&&!rec)start('keep')},400)}else mode=null};
  try{rec.start();light(true);if(m==='tap'){hush(true);status(tx('listening'))}else status(tx('keepOn',{w:WK()}))}catch(e){rec=null;status(tx('unsupported'),true)}}
function stopRec(){if(rec){const r=rec;rec=null;mode=null;try{r.onend=null;r.abort()}catch(e){}light();hush(false)}}
function keep(on){keepOn=on;SS.set('mots.voice.keep',on?'1':'0');const k=$('vcKeep');if(k)k.checked=on;if(on)start('keep');else stopRec()}
// (HUSH) the music stops while a command is listened for, so the recognition hears only the voice: a short fade, then the sound is paused
// (the audio clock stands still, so the music carries on from where it was); afterwards it goes on, unless the command paused or stopped it
function duck(on){try{if(MOTS.sheetDuck)MOTS.sheetDuck(on)}catch(e){}}
const HU={on:false,t:0,c:null,limit:0};
function hush(on,ms){
  if(on){clearTimeout(HU.limit);if(ms)HU.limit=setTimeout(()=>hush(false),ms);if(HU.on)return;const c=ctx();
    // (the projector's pause flag: the pages keep a sound paused under it rather than waking it again)
    if(c&&c.state==='running'&&!MOTS.projPaused&&MOTS.transportOn!==false){HU.on=true;HU.c=c;HU.keep=false;duck(true);clearTimeout(HU.t);HU.t=setTimeout(()=>{if(HU.on){MOTS.projPaused=true;try{c.suspend()}catch(e){}}},200)}return}
  clearTimeout(HU.limit);if(!HU.on)return;HU.on=false;clearTimeout(HU.t);const c=HU.c;HU.c=null;
  if(HU.keep){duck(false);return}   // "pause" was the command: it stays paused
  MOTS.projPaused=false;if(c&&c.state==='suspended')c.resume().catch(()=>{});duck(false)}
const unhushSoon=()=>setTimeout(()=>{if(!(rec&&mode==='tap'))hush(false)},300);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopRec();else if(keepOn)start('keep')});

/* ---- the microphone in the menu, and its panel ---- */
const MIC='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
const css=document.createElement('style');css.textContent=`
.vcBtn{appearance:none;border:0;background:transparent;color:inherit;cursor:pointer;display:inline-flex;align-items:center;gap:.35em;font:inherit;padding:0 .7em;min-height:inherit}
.vcBtn.on{color:#ff8f7a}.vcBtn.on svg{animation:vcPulse 1.1s ease-in-out infinite}@keyframes vcPulse{50%{transform:scale(1.18)}}
@media (prefers-reduced-motion:reduce){.vcBtn.on svg{animation:none}}
#vcPanel{position:fixed;left:50%;bottom:max(14px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9500;width:min(30rem,calc(100% - 24px));background:#13162a;color:#e9e1cc;border:1px solid #c9984f;border-radius:14px;padding:.8em 1em;font:15px/1.45 "Alegreya Sans",system-ui,sans-serif;box-shadow:0 10px 40px rgba(0,0,0,.6)}
#vcPanel[hidden]{display:none}
#vcPanel .top{display:flex;align-items:center;gap:.6em}#vcPanel .st{flex:1;min-height:1.5em}#vcPanel .st.bad{color:#ff9d86}
#vcPanel button.x{appearance:none;border:1px solid #3a4068;background:transparent;color:#e9e1cc;border-radius:50%;width:2.4em;height:2.4em;cursor:pointer}
#vcPanel .mic{appearance:none;border:1px solid #c9984f;background:#2a2414;color:#f3d9a4;border-radius:50%;width:2.75em;height:2.75em;display:grid;place-items:center;cursor:pointer}
#vcPanel .mic.on{background:#5a2018;border-color:#ff8f7a;color:#ffd0c4}
#vcPanel label{display:flex;gap:.5em;align-items:center;margin-top:.6em;cursor:pointer;min-height:2.75em}#vcPanel label input{width:1.15em;height:1.15em;accent-color:#c9984f}
#vcPanel .note{color:#aea791;font-size:.88em;margin:.3em 0 0}
#vcPanel details{margin-top:.5em}#vcPanel summary{cursor:pointer;color:#c9984f;min-height:2.4em;display:flex;align-items:center}
#vcPanel ul{margin:.3em 0 0;padding-left:1.1em;color:#d8cfb8;max-height:40vh;overflow:auto}#vcPanel li{margin:.15em 0}
#vcPanel li i{color:#f3d9a4;font-style:normal}`;
document.head.appendChild(css);
let panel=null;
function openPanel(withHelp){if(!panel){panel=document.createElement('div');panel.id='vcPanel';panel.setAttribute('role','dialog');panel.setAttribute('aria-label',tx('title'));
    panel.innerHTML='<div class="top"><button type="button" class="mic" aria-label="'+tx('tapSpeak')+'" title="'+tx('tapSpeak')+'">'+MIC+'</button><div class="st" aria-live="polite"></div><button type="button" class="x" aria-label="'+tx('close')+'">×</button></div>'
      +'<label><input type="checkbox" id="vcKeep"><span>'+tx('keep')+'</span></label><p class="note">'+tx('keepNote',{w:WK()})+'</p>'
      +'<details><summary>'+tx('whatCanISay')+'</summary><ul>'+(UI.examples||[]).map(e=>'<li><i>“'+e[0]+'”</i> — '+e[1]+'</li>').join('')+'</ul></details>'
      +'<p class="note">'+tx('privacy')+'</p>';
    document.body.appendChild(panel);
    panel.querySelector('.mic').onclick=()=>{if(rec&&mode==='tap')stopRec();else start(keepOn?'keep':'tap')};
    panel.querySelector('.x').onclick=()=>{panel.hidden=true;if(mode==='tap')stopRec()};
    const k=panel.querySelector('#vcKeep');k.checked=keepOn;k.onchange=()=>keep(k.checked);
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&panel&&!panel.hidden){panel.hidden=true;if(mode==='tap')stopRec()}})}
  panel.hidden=false;if(withHelp){const d=panel.querySelector('details');d.open=true}light()}
function status(t,bad){if(!panel)openPanel();const s=panel.querySelector('.st');s.textContent=t;s.classList.toggle('bad',!!bad)}
function light(on){const live=!!rec;document.querySelectorAll('.vcBtn').forEach(b=>{b.classList.toggle('on',live);b.setAttribute('aria-pressed',String(live))});if(panel)panel.querySelector('.mic').classList.toggle('on',live)}
function micButton(cls){const b=document.createElement('button');b.type='button';b.className='vcBtn'+(cls?' '+cls:'');b.innerHTML=MIC+'<span class="l">'+tx('short')+'</span>';b.title=tx('title');b.setAttribute('aria-label',tx('title'));b.setAttribute('aria-pressed','false');
  b.onclick=e=>{e.preventDefault();e.stopPropagation();openPanel();if(rec&&mode==='tap')stopRec();else if(!rec)start(keepOn?'keep':'tap')};return b}
// into the site navigation (after the talk), and the "⋯" menu, once the shell has built them
function mount(){if(!SR||!VC_ON)return true;let done=true;
  const strip=document.querySelector('nav.site .strip');if(strip){if(!strip.querySelector('.vcBtn'))strip.appendChild(micButton('navItem'))}else done=false;
  const mm=document.querySelector('.mmenu');if(mm&&!mm.querySelector('.vcBtn'))mm.appendChild(micButton('mItem'));
  return done}
let tries=0;(function wait(){if(!mount()&&++tries<40)setTimeout(wait,250)})();
if(VC_ON&&keepOn&&SR)setTimeout(()=>{if(keepOn&&!rec)start('keep')},1500);
if(!VC_ON){const h=document.createElement('style');h.textContent='#voice,#vc-toc,.vcBtn{display:none!important}';document.head.appendChild(h)}
})();

/* ---------- the way home: the Home button and the star in every music world, deep links that open a world with one big "Tap to play",
   and the last world kept for the home page's "Carry on" and for the next launch (home_open.js). Built into every page with the shell
   (mklang.py appends this file to lang_built.js, with its words from home_i18n.json in place of HSTR).

   THE DEEP-LINK SCHEME: <page>#<the page's own hash>&<key>=<value>…  The page's own hashes and queries stay as they were
   (the dial's #<thinker> and #today, flight's #ds=<id>, weather's #sky= #site= #sol #mix, the synth's ?p= ?g=, #galaxy and #beats, meditate's #st=);
   the shared keys below are read here, taken off the address before the page's own scripts look at it, and applied when the page is ready:
     dial      vp=<viewpoint id, e.g. earth, sun, sc_voyager1>  sys=<planet: one planet and its moons>  hear=athens|text  open=stage|guide
               xm=<a Star of Bethlehem hypothesis: js1 js2 js3 (Jupiter and Saturn, 7 BC) jv (Jupiter and Venus, 2 BC) jr1 jr2 jr3 loop (Jupiter and Regulus)> (XMAS, with #bethlehem)
               own=1|0 (OWN-SKY, v7: the heaven's own time on or off for this visit)
               #timeline (v7, the home page's "more thinkers on the dial"): the dial at its row of heavens, with the Tap to play cover like any
               starting point (Plato plays after the tap); not a deep link of this kind: #talk&ch=<movement> starts the talk at a movement (show.js)
     flight    to=<helio oort acen sirius vela gc above gyear mag m31 m33 lg lgyear, or a planet>; tour=<a tour's key: planets, moons:jupiter,
               nebulae:best, ride:voyager1… (fly3d.js tourGroup)>
     dance     style=<style key>  mix=1 (the Sky mix switched on: with a club style, the club sky mix, Turn the Sky carried through the four club styles)
     meditate  preset=<preset key>  len=<minutes, 0 = open>
     any page  play  (a plain start: weather.html#play, flight.html#play, synth.html#play)
   e.g. index.html#today&vp=sc_voyager1 · index.html#kepler&hear=text · flight.html#to=lgyear · dance.html#style=waltz · meditate.html#preset=sun&len=20
   Any of these (and the pages' own deep hashes) opens with the "Tap to play" cover; the sound starts with that tap.

   Kept in localStorage: mots.last {u,s,l,t} (the last world: link, section, label, time) and mots.fav {section:{u,l,t}} (the star). ---------- */
(()=>{
"use strict";
let inFrame=false;try{inFrame=window.top!==window.self}catch(e){inFrame=true}
const HS=/*HSTR*/{"en":{"home":"Home","homeTip":"Home: all the worlds","star":"Make this my shortcut","starOn":"Your shortcut here (tap to remove)","saved":"Saved as your {s} shortcut","removed":"Shortcut removed","seeAll":"Your shortcuts","tap":"Tap to play","tapNote":"The sound starts with your tap.","sec_today":"Today’s solar system","sec_thinkers":"The thinkers","sec_world":"Around the world","sec_flight":"Flight","sec_galaxy":"The Galaxy","sec_localgroup":"The Local Group","sec_dance":"Dance","sec_meditate":"Meditate","sec_weather":"Weather","sec_synth":"Intergalactic synth","sec_stage":"Stage","wx_here":"Where you are","ga_synth":"The Galaxy on the synth","sy_planets":"The planets","fl_jupiter":"To Jupiter and its moons","to_oort":"Out to the Oort cloud","to_gc":"The galactic centre","to_above":"Above the Milky Way","to_gyear":"The Galactic year","to_m31":"Andromeda","to_lg":"Above the Local Group","to_lgyear":"The Local Group year","st_open":"Open Stage","st_guide":"The Stage guide","mixOn":"Sky mix","sec_xmas":"Christmas","sec_arithmos":"Arithmos","sec_blackholes":"Black holes","sec_cmb":"The oldest light","bk_ch":"Chapter {n} of {m}","bk_next":"Next: {t}","bk_end":"The end of the book","bk_home":"Back to the home page","bk_close":"Close"},"pl":{"home":"Start","homeTip":"Strona startowa: wszystkie światy","star":"Ustaw jako mój skrót","starOn":"Twój skrót tutaj (dotknij, by usunąć)","saved":"Zapisano jako Twój skrót: {s}","removed":"Skrót usunięty","seeAll":"Twoje skróty","tap":"Dotknij, by zagrać","tapNote":"Dźwięk włącza się po dotknięciu.","sec_today":"Dzisiejszy Układ Słoneczny","sec_thinkers":"Myśliciele","sec_world":"Dookoła świata","sec_flight":"Lot","sec_galaxy":"Galaktyka","sec_localgroup":"Grupa Lokalna","sec_dance":"Taniec","sec_meditate":"Medytacja","sec_weather":"Pogoda","sec_synth":"Syntezator międzygalaktyczny","sec_stage":"Scena","wx_here":"Tam, gdzie jesteś","ga_synth":"Galaktyka na syntezatorze","sy_planets":"Planety","fl_jupiter":"Do Jowisza i jego księżyców","to_oort":"Do obłoku Oorta","to_gc":"Centrum Galaktyki","to_above":"Ponad Drogą Mleczną","to_gyear":"Rok galaktyczny","to_m31":"Andromeda","to_lg":"Ponad Grupą Lokalną","to_lgyear":"Rok Grupy Lokalnej","st_open":"Otwórz Scenę","st_guide":"Przewodnik po Scenie","mixOn":"Miks z nieba","sec_xmas":"Boże Narodzenie","sec_arithmos":"Arithmos","sec_blackholes":"Czarne dziury","sec_cmb":"Najstarsze światło","bk_ch":"Rozdział {n} z {m}","bk_next":"Dalej: {t}","bk_end":"Koniec książki","bk_home":"Wróć do strony głównej","bk_close":"Zamknij"},"cy":{"home":"Cartref","homeTip":"Cartref: yr holl fydoedd","star":"Gwneud hwn yn llwybr byr i mi","starOn":"Eich llwybr byr yma (tapiwch i’w dynnu)","saved":"Wedi’i gadw fel eich llwybr byr {s}","removed":"Llwybr byr wedi’i dynnu","seeAll":"Eich llwybrau byr","tap":"Tapiwch i chwarae","tapNote":"Mae’r sain yn dechrau gyda’ch tap.","sec_today":"Cysawd yr haul heddiw","sec_thinkers":"Y meddylwyr","sec_world":"O gwmpas y byd","sec_flight":"Hedfan","sec_galaxy":"Yr Alaeth","sec_localgroup":"Y Grŵp Lleol","sec_dance":"Dawns","sec_meditate":"Myfyrio","sec_weather":"Tywydd","sec_synth":"Synth rhynggalaethol","sec_stage":"Llwyfan","wx_here":"Lle rydych chi","ga_synth":"Yr Alaeth ar y synth","sy_planets":"Y planedau","fl_jupiter":"I Iau a’i lleuadau","to_oort":"Allan i gwmwl Oort","to_gc":"Canol yr Alaeth","to_above":"Uwchben y Llwybr Llaethog","to_gyear":"Y Flwyddyn Alaethol","to_m31":"Andromeda","to_lg":"Uwchben y Grŵp Lleol","to_lgyear":"Blwyddyn y Grŵp Lleol","st_open":"Agor y Llwyfan","st_guide":"Canllaw’r Llwyfan","mixOn":"Cymysgu’r awyr","sec_xmas":"Nadolig","sec_arithmos":"Arithmos","sec_blackholes":"Tyllau duon","sec_cmb":"Y golau hynaf","bk_ch":"Pennod {n} o {m}","bk_next":"Nesaf: {t}","bk_end":"Diwedd y llyfr","bk_home":"Yn ôl i’r dudalen gartref","bk_close":"Cau"},"de":{"home":"Start","homeTip":"Startseite: alle Welten","star":"Als meine Verknüpfung speichern","starOn":"Deine Verknüpfung hier (tippen zum Entfernen)","saved":"Als deine Verknüpfung für {s} gespeichert","removed":"Verknüpfung entfernt","seeAll":"Deine Verknüpfungen","tap":"Zum Abspielen tippen","tapNote":"Der Ton startet mit deinem Tippen.","sec_today":"Das Sonnensystem heute","sec_thinkers":"Die Denker","sec_world":"Rund um die Welt","sec_flight":"Flug","sec_galaxy":"Die Galaxis","sec_localgroup":"Die Lokale Gruppe","sec_dance":"Tanz","sec_meditate":"Meditation","sec_weather":"Wetter","sec_synth":"Intergalaktischer Synthesizer","sec_stage":"Bühne","wx_here":"Wo du bist","ga_synth":"Die Galaxis auf dem Synthesizer","sy_planets":"Die Planeten","fl_jupiter":"Zu Jupiter und seinen Monden","to_oort":"Hinaus zur Oortschen Wolke","to_gc":"Das galaktische Zentrum","to_above":"Über der Milchstraße","to_gyear":"Das galaktische Jahr","to_m31":"Andromeda","to_lg":"Über der Lokalen Gruppe","to_lgyear":"Das Jahr der Lokalen Gruppe","st_open":"Bühne öffnen","st_guide":"Der Bühnen-Assistent","mixOn":"Himmelsmix","sec_xmas":"Weihnachten","sec_arithmos":"Arithmos","sec_blackholes":"Schwarze Löcher","sec_cmb":"Das älteste Licht","bk_ch":"Kapitel {n} von {m}","bk_next":"Weiter: {t}","bk_end":"Das Ende des Buchs","bk_home":"Zurück zur Startseite","bk_close":"Schließen"},"es":{"home":"Inicio","homeTip":"Inicio: todos los mundos","star":"Convertir en mi acceso directo","starOn":"Tu acceso directo aquí (toca para quitarlo)","saved":"Guardado como tu acceso directo de {s}","removed":"Acceso directo eliminado","seeAll":"Tus accesos directos","tap":"Toca para reproducir","tapNote":"El sonido empieza con tu toque.","sec_today":"El sistema solar hoy","sec_thinkers":"Los pensadores","sec_world":"Alrededor del mundo","sec_flight":"Vuelo","sec_galaxy":"La Galaxia","sec_localgroup":"El Grupo Local","sec_dance":"Danza","sec_meditate":"Meditar","sec_weather":"Tiempo","sec_synth":"Sintetizador intergaláctico","sec_stage":"Escenario","wx_here":"Donde estás","ga_synth":"La Galaxia en el sintetizador","sy_planets":"Los planetas","fl_jupiter":"A Júpiter y sus lunas","to_oort":"Hasta la nube de Oort","to_gc":"El centro galáctico","to_above":"Sobre la Vía Láctea","to_gyear":"El año galáctico","to_m31":"Andrómeda","to_lg":"Sobre el Grupo Local","to_lgyear":"El año del Grupo Local","st_open":"Abrir el Escenario","st_guide":"La guía del Escenario","mixOn":"Mezcla del cielo","sec_xmas":"Navidad","sec_arithmos":"Arithmos","sec_blackholes":"Agujeros negros","sec_cmb":"La luz más antigua","bk_ch":"Capítulo {n} de {m}","bk_next":"Siguiente: {t}","bk_end":"Fin del libro","bk_home":"Volver al inicio","bk_close":"Cerrar"},"fr":{"home":"Accueil","homeTip":"Accueil : tous les mondes","star":"En faire mon raccourci","starOn":"Votre raccourci ici (touchez pour le retirer)","saved":"Enregistré comme votre raccourci {s}","removed":"Raccourci retiré","seeAll":"Vos raccourcis","tap":"Touchez pour jouer","tapNote":"Le son démarre quand vous touchez.","sec_today":"Le système solaire aujourd’hui","sec_thinkers":"Les penseurs","sec_world":"Autour du monde","sec_flight":"Vol","sec_galaxy":"La Galaxie","sec_localgroup":"Le Groupe local","sec_dance":"Danse","sec_meditate":"Méditer","sec_weather":"Météo","sec_synth":"Synthé intergalactique","sec_stage":"Scène","wx_here":"Là où vous êtes","ga_synth":"La Galaxie au synthé","sy_planets":"Les planètes","fl_jupiter":"Vers Jupiter et ses lunes","to_oort":"Jusqu’au nuage d’Oort","to_gc":"Le centre galactique","to_above":"Au-dessus de la Voie lactée","to_gyear":"L’année galactique","to_m31":"Andromède","to_lg":"Au-dessus du Groupe local","to_lgyear":"L’année du Groupe local","st_open":"Ouvrir la Scène","st_guide":"Le guide de la Scène","mixOn":"Mix du ciel","sec_xmas":"Noël","sec_arithmos":"Arithmos","sec_blackholes":"Trous noirs","sec_cmb":"La plus vieille lumière","bk_ch":"Chapitre {n} sur {m}","bk_next":"Suivant : {t}","bk_end":"Fin du livre","bk_home":"Retour à l’accueil","bk_close":"Fermer"},"it":{"home":"Home","homeTip":"Home: tutti i mondi","star":"Rendilo la mia scorciatoia","starOn":"La tua scorciatoia qui (tocca per toglierla)","saved":"Salvato come tua scorciatoia per {s}","removed":"Scorciatoia rimossa","seeAll":"Le tue scorciatoie","tap":"Tocca per suonare","tapNote":"Il suono parte con il tuo tocco.","sec_today":"Il sistema solare oggi","sec_thinkers":"I pensatori","sec_world":"Intorno al mondo","sec_flight":"Volo","sec_galaxy":"La Galassia","sec_localgroup":"Il Gruppo Locale","sec_dance":"Danza","sec_meditate":"Medita","sec_weather":"Meteo","sec_synth":"Synth intergalattico","sec_stage":"Palco","wx_here":"Dove ti trovi","ga_synth":"La Galassia sul synth","sy_planets":"I pianeti","fl_jupiter":"Verso Giove e le sue lune","to_oort":"Fino alla nube di Oort","to_gc":"Il centro galattico","to_above":"Sopra la Via Lattea","to_gyear":"L’anno galattico","to_m31":"Andromeda","to_lg":"Sopra il Gruppo Locale","to_lgyear":"L’anno del Gruppo Locale","st_open":"Apri il Palco","st_guide":"La guida del Palco","mixOn":"Mix del cielo","sec_xmas":"Natale","sec_arithmos":"Arithmos","sec_blackholes":"Buchi neri","sec_cmb":"La luce più antica","bk_ch":"Capitolo {n} di {m}","bk_next":"Avanti: {t}","bk_end":"Fine del libro","bk_home":"Torna alla pagina iniziale","bk_close":"Chiudi"},"zh":{"home":"首页","homeTip":"首页：所有世界","star":"设为我的快捷方式","starOn":"这里是你的快捷方式（点按可移除）","saved":"已保存为你的「{s}」快捷方式","removed":"快捷方式已移除","seeAll":"你的快捷方式","tap":"点按播放","tapNote":"点按后开始播放声音。","sec_today":"今天的太阳系","sec_thinkers":"思想家","sec_world":"环游世界","sec_flight":"飞行","sec_galaxy":"银河系","sec_localgroup":"本星系群","sec_dance":"舞蹈","sec_meditate":"冥想","sec_weather":"天气","sec_synth":"星系际合成器","sec_stage":"舞台","wx_here":"你所在的地方","ga_synth":"合成器上的银河系","sy_planets":"行星","fl_jupiter":"前往木星和它的卫星","to_oort":"飞到奥尔特云","to_gc":"银河系中心","to_above":"银河系上方","to_gyear":"银河年","to_m31":"仙女座星系","to_lg":"本星系群上方","to_lgyear":"本星系群年","st_open":"打开舞台","st_guide":"舞台向导","mixOn":"天空混音","sec_xmas":"圣诞","sec_arithmos":"数（Arithmos）","sec_blackholes":"黑洞","sec_cmb":"最古老的光","bk_ch":"第{n}章，共{m}章","bk_next":"下一章：{t}","bk_end":"全书完","bk_home":"返回首页","bk_close":"关闭"},"ja":{"home":"ホーム","homeTip":"ホーム：すべての世界","star":"これをショートカットにする","starOn":"ここがあなたのショートカット（タップで解除）","saved":"「{s}」のショートカットとして保存しました","removed":"ショートカットを解除しました","seeAll":"あなたのショートカット","tap":"タップして再生","tapNote":"音はタップで始まります。","sec_today":"今日の太陽系","sec_thinkers":"思想家たち","sec_world":"世界をめぐる","sec_flight":"飛行","sec_galaxy":"銀河系","sec_localgroup":"局所銀河群","sec_dance":"舞","sec_meditate":"瞑想","sec_weather":"天気","sec_synth":"銀河間シンセ","sec_stage":"ステージ","wx_here":"いまいる場所","ga_synth":"シンセで奏でる銀河系","sy_planets":"惑星","fl_jupiter":"木星とその衛星へ","to_oort":"オールトの雲まで","to_gc":"銀河系の中心","to_above":"天の川の上へ","to_gyear":"銀河年","to_m31":"アンドロメダ","to_lg":"局所銀河群の上へ","to_lgyear":"局所銀河群の年","st_open":"ステージを開く","st_guide":"ステージガイド","mixOn":"スカイミックス","sec_xmas":"クリスマス","sec_arithmos":"アリトモス","sec_blackholes":"ブラックホール","sec_cmb":"最古の光","bk_ch":"第{n}章（全{m}章）","bk_next":"次へ：{t}","bk_end":"本はここまで","bk_home":"ホームに戻る","bk_close":"閉じる"},"vi":{"home":"Trang chủ","homeTip":"Trang chủ: mọi thế giới","star":"Đặt làm lối tắt của tôi","starOn":"Lối tắt của bạn ở đây (chạm để bỏ)","saved":"Đã lưu làm lối tắt {s} của bạn","removed":"Đã bỏ lối tắt","seeAll":"Lối tắt của bạn","tap":"Chạm để phát","tapNote":"Âm thanh bắt đầu khi bạn chạm.","sec_today":"Hệ Mặt Trời hôm nay","sec_thinkers":"Các nhà tư tưởng","sec_world":"Vòng quanh thế giới","sec_flight":"Bay","sec_galaxy":"Ngân Hà","sec_localgroup":"Nhóm Địa phương","sec_dance":"Vũ điệu","sec_meditate":"Thiền","sec_weather":"Thời tiết","sec_synth":"Synth liên thiên hà","sec_stage":"Sân khấu","wx_here":"Nơi bạn đang ở","ga_synth":"Ngân Hà trên synth","sy_planets":"Các hành tinh","fl_jupiter":"Đến Sao Mộc và các mặt trăng","to_oort":"Ra đến đám mây Oort","to_gc":"Tâm Ngân Hà","to_above":"Bên trên Ngân Hà","to_gyear":"Năm thiên hà","to_m31":"Tiên Nữ","to_lg":"Bên trên Nhóm Địa phương","to_lgyear":"Năm của Nhóm Địa phương","st_open":"Mở Sân khấu","st_guide":"Hướng dẫn Sân khấu","mixOn":"Phối theo bầu trời","sec_xmas":"Giáng sinh","sec_arithmos":"Arithmos","sec_blackholes":"Hố đen","sec_cmb":"Ánh sáng cổ xưa nhất","bk_ch":"Chương {n}/{m}","bk_next":"Tiếp theo: {t}","bk_end":"Hết sách","bk_home":"Về trang chủ","bk_close":"Đóng"},"bg":{"home":"Начало","homeTip":"Начало: всички светове","star":"Направи това мой пряк път","starOn":"Твоят пряк път тук (докосни, за да го махнеш)","saved":"Запазено като твой пряк път за „{s}“","removed":"Прекият път е премахнат","seeAll":"Твоите преки пътища","tap":"Докосни, за да свири","tapNote":"Звукът започва с твоето докосване.","sec_today":"Слънчевата система днес","sec_thinkers":"Мислителите","sec_world":"Около света","sec_flight":"Полет","sec_galaxy":"Галактиката","sec_localgroup":"Местната група","sec_dance":"Танц","sec_meditate":"Медитация","sec_weather":"Времето","sec_synth":"Междугалактически синтезатор","sec_stage":"Сцена","wx_here":"Където си","ga_synth":"Галактиката на синтезатора","sy_planets":"Планетите","fl_jupiter":"До Юпитер и спътниците му","to_oort":"До облака на Оорт","to_gc":"Центърът на Галактиката","to_above":"Над Млечния път","to_gyear":"Галактичната година","to_m31":"Андромеда","to_lg":"Над Местната група","to_lgyear":"Годината на Местната група","st_open":"Отвори Сцената","st_guide":"Пътеводител за Сцената","mixOn":"Небесен микс","sec_xmas":"Коледа","sec_arithmos":"Аритмос","sec_blackholes":"Черни дупки","sec_cmb":"Най-старата светлина","bk_ch":"Глава {n} от {m}","bk_next":"Напред: {t}","bk_end":"Краят на книгата","bk_home":"Към началната страница","bk_close":"Затвори"},"pt":{"home":"Início","homeTip":"Início: todos os mundos","star":"Tornar este meu atalho","starOn":"Seu atalho aqui (toque para remover)","saved":"Salvo como seu atalho de {s}","removed":"Atalho removido","seeAll":"Seus atalhos","tap":"Toque para tocar","tapNote":"O som começa com o seu toque.","sec_today":"O sistema solar hoje","sec_thinkers":"Os pensadores","sec_world":"Ao redor do mundo","sec_flight":"Voo","sec_galaxy":"A Galáxia","sec_localgroup":"O Grupo Local","sec_dance":"Dança","sec_meditate":"Meditar","sec_weather":"Tempo","sec_synth":"Sintetizador intergaláctico","sec_stage":"Palco","wx_here":"Onde você está","ga_synth":"A Galáxia no sintetizador","sy_planets":"Os planetas","fl_jupiter":"Até Júpiter e suas luas","to_oort":"Até a nuvem de Oort","to_gc":"O centro galáctico","to_above":"Acima da Via Láctea","to_gyear":"O ano galáctico","to_m31":"Andrômeda","to_lg":"Acima do Grupo Local","to_lgyear":"O ano do Grupo Local","st_open":"Abrir o Palco","st_guide":"O guia do Palco","mixOn":"Mix do céu","sec_xmas":"Natal","sec_arithmos":"Arithmos","sec_blackholes":"Buracos negros","sec_cmb":"A luz mais antiga","bk_ch":"Capítulo {n} de {m}","bk_next":"Próximo: {t}","bk_end":"Fim do livro","bk_home":"Voltar ao início","bk_close":"Fechar"},"nb":{"home":"Hjem","homeTip":"Hjem: alle verdenene","star":"Gjør dette til min snarvei","starOn":"Snarveien din her (trykk for å fjerne)","saved":"Lagret som snarveien din for {s}","removed":"Snarveien er fjernet","seeAll":"Snarveiene dine","tap":"Trykk for å spille","tapNote":"Lyden starter når du trykker.","sec_today":"Solsystemet i dag","sec_thinkers":"Tenkerne","sec_world":"Jorden rundt","sec_flight":"Flyging","sec_galaxy":"Galaksen","sec_localgroup":"Den lokale gruppen","sec_dance":"Dans","sec_meditate":"Meditasjon","sec_weather":"Vær","sec_synth":"Intergalaktisk synth","sec_stage":"Scene","wx_here":"Der du er","ga_synth":"Galaksen på synthen","sy_planets":"Planetene","fl_jupiter":"Til Jupiter og månene","to_oort":"Ut til Oortskyen","to_gc":"Det galaktiske sentrum","to_above":"Over Melkeveien","to_gyear":"Det galaktiske året","to_m31":"Andromeda","to_lg":"Over den lokale gruppen","to_lgyear":"Året i den lokale gruppen","st_open":"Åpne Scene","st_guide":"Sceneveiviseren","mixOn":"Himmelmiks","sec_xmas":"Jul","sec_arithmos":"Arithmos","sec_blackholes":"Sorte hull","sec_cmb":"Det eldste lyset","bk_ch":"Kapittel {n} av {m}","bk_next":"Neste: {t}","bk_end":"Slutten på boka","bk_home":"Tilbake til startsiden","bk_close":"Lukk"},"nn":{"home":"Heim","homeTip":"Heim: alle verdene","star":"Gjer dette til snarvegen min","starOn":"Snarvegen din her (trykk for å fjerne)","saved":"Lagra som snarvegen din for {s}","removed":"Snarvegen er fjerna","seeAll":"Snarvegane dine","tap":"Trykk for å spele","tapNote":"Lyden startar når du trykkjer.","sec_today":"Solsystemet i dag","sec_thinkers":"Tenkjarane","sec_world":"Jorda rundt","sec_flight":"Flyging","sec_galaxy":"Galaksen","sec_localgroup":"Den lokale gruppa","sec_dance":"Dans","sec_meditate":"Meditasjon","sec_weather":"Vêr","sec_synth":"Intergalaktisk synth","sec_stage":"Scene","wx_here":"Der du er","ga_synth":"Galaksen på synthen","sy_planets":"Planetane","fl_jupiter":"Til Jupiter og månane","to_oort":"Ut til Oortskya","to_gc":"Det galaktiske sentrumet","to_above":"Over Mjølkevegen","to_gyear":"Det galaktiske året","to_m31":"Andromeda","to_lg":"Over den lokale gruppa","to_lgyear":"Året i den lokale gruppa","st_open":"Opne Scene","st_guide":"Scenerettleiaren","mixOn":"Himmelmiks","sec_xmas":"Jul","sec_arithmos":"Arithmos","sec_blackholes":"Svarte hol","sec_cmb":"Det eldste ljoset","bk_ch":"Kapittel {n} av {m}","bk_next":"Neste: {t}","bk_end":"Slutten på boka","bk_home":"Tilbake til startsida","bk_close":"Lukk"}}/*HSTR-END*/;
const cur=(document.documentElement.lang||'en').slice(0,2);
const T=Object.assign({},HS.en,HS[cur]||{});
const LS={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},
  json:(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v}catch(e){return d}},put:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const file=(location.pathname.match(/([a-z]+\.html)$/)||[])[1]||'index.html';
const PAGE=file==='index.html'?'dial':file.slice(0,-5);
const WORLD=['dial','flight','dance','synth','meditate','weather'].includes(PAGE);
const SHOW=/[?&]show(=1)?\b/.test(location.search)||/[?&]homebg\b/.test(location.search);
// (BEGINNER, Martin 26 Nov) the dial or Dance simplified for a beginner (beginner_pre.js): the deep-link keys for the controls a beginner
// does not get are left out, and the last world keeps the link it had when this page plays the same heaven or style
const BEG=document.documentElement.classList.contains('beg');
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// wait for something the page builds (up to ms)
function when(test,fn,ms){const t0=Date.now();const tick=()=>{let v=null;try{v=test()}catch(e){}if(v){try{fn(v)}catch(e){console.warn('home',e)}return}if(Date.now()-t0<(ms||20000))setTimeout(tick,150)};tick()}
window.MOTS=window.MOTS||{};
const SEC=['today','thinkers','world','flight','galaxy','localgroup','dance','meditate','weather','synth','stage'];
// the feature list (features.json, window.MOTS_FEATURES from mklang.py): with "Around the world" offered, the world row's heavens are a section of their own
const FE=window.MOTS_FEATURES||{},WL=FE.world!==false&&FE._worlds||[];
const secOfThinker=k=>WL.includes(k)?'world':'thinkers';
const secName=s=>T['sec_'+s]||s;
MOTS.homeLink={T,secName,SEC};
// any page opened marks the visit as started, so a later plain visit to the dial in this visit stays on the dial (home_open.js)
if(!inFrame)try{sessionStorage.setItem('mots.launched','1')}catch(e){}

/* ---- (BOOK, Martin 25 Dec) the app read like a book: the home page's "Tour the thinkers" opens chapter 1 (the talk's thinkers movement,
   index.html#talk&ch=thinkers&book=1); each chapter's page then shows a slim bar at the bottom, "Chapter n of m · <title>" and
   "Next: <title> ›" (for the talk, once its movement is over: show.js sends mots-chend). The bar shows only on a page opened by the book's
   own link (the key book=<chapter> comes off the address here, before the page's scripts read it); it can be closed. Chapters the
   visitor's level does not offer (MOTS_FEATURES), and the new app's own pages where this app lacks them, are skipped. ---- */
(()=>{
  if(inFrame)return;
  let bk=null;
  if(location.hash.length>1){const keep=[];location.hash.slice(1).split('&').forEach(p=>{const m=/^book=(\w+)$/.exec(p);if(m)bk=m[1];else if(p)keep.push(p)});
    if(bk)try{history.replaceState(history.state,'',location.pathname+location.search+(keep.length?'#'+keep.join('&'):''))}catch(e){}}
  // (the world chapter: a heaven of the dial's world row, a different one each time, as the home page's "Around the world")
  const CH=[['thinkers','index.html#talk&ch=thinkers'],['world','index.html#'+(WL.length?WL[Math.floor(Math.random()*WL.length)]:'babylon')],['today','index.html#today&vp=earth'],
    ['flight','flight.html#tour=planets'],['galaxy','flight.html#to=gc'],['localgroup','flight.html#to=lg'],
    ['blackholes','blackholes.html',1],['cmb','cmb.html#first',1],['synth','synth.html#play'],['dance','dance.html#play'],['meditate','meditate.html']];
  let appF='';try{appF=window.MotsNative&&MotsNative.features?String(MotsNative.features()):''}catch(e){}
  const has=c=>FE[c[0]]!==false&&(!c[2]||appF.split(',').includes(c[0]));
  const L=CH.filter(has);
  const at=L.findIndex(c=>c[0]===bk);
  MOTS.book={chapters:L.map(c=>c[0]),link:k=>{const c=L.find(x=>x[0]===k);return c?c[1]+(c[1].includes('#')?'&':'#')+'book='+k:null}};
  if(!bk||at<0)return;
  const nx=L[at+1];
  const W=(k,d)=>T[k]||d;
  function bar(){
    if(document.getElementById('bookBar'))return;
    const st=document.createElement('style');
    st.textContent='#bookBar{position:fixed;left:8px;right:8px;bottom:calc(8px + env(safe-area-inset-bottom,0px));z-index:2147483000;display:flex;align-items:center;gap:10px;padding:8px 8px 8px 14px;border-radius:16px;background:rgba(14,16,34,.94);border:1px solid rgba(233,196,126,.45);box-shadow:0 6px 24px rgba(0,0,0,.5);color:#e8e2d0;font:14px/1.3 system-ui,sans-serif;max-width:640px;margin:0 auto}'
      +'#bookBar .bt{flex:1;min-width:0}#bookBar .bk{font-size:12px;opacity:.75;letter-spacing:.03em}#bookBar .bh{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}'
      +'#bookBar a.bn{flex:none;display:inline-flex;align-items:center;min-height:44px;padding:6px 14px;border-radius:22px;background:linear-gradient(180deg,#e9c47e,#c9984f);color:#1a1408;font-weight:700;font-size:14px;line-height:1.2;text-decoration:none;max-width:55%;text-align:center}'
      +'#bookBar button{flex:none;width:36px;height:44px;border:0;background:none;color:inherit;font-size:20px;opacity:.7;cursor:pointer}'
      // Flight fills the screen and keeps its own controls at the bottom: there the bar is only the Next button, at the top right under the header
      +'#bookBar.top{left:auto;right:8px;bottom:auto;top:calc(64px + env(safe-area-inset-top,0px));padding:4px 2px 4px 6px;gap:2px;max-width:70vw}#bookBar.top .bt{display:none}#bookBar.top a.bn{max-width:none}'
      +'#bookSp{height:96px}';
    document.head.appendChild(st);
    const d=document.createElement('div');d.id='bookBar';d.setAttribute('role','navigation');
    const n=W('bk_ch','Chapter {n} of {m}').replace('{n}',at+1).replace('{m}',L.length);
    const go=nx?`<a class="bn" href="${esc(MOTS.book.link(nx[0]))}">${esc(W('bk_next','Next: {t}').replace('{t}',secName(nx[0])))} ›</a>`
      :`<a class="bn" href="home.html">${esc(W('bk_home','Back to the home page'))}</a>`;
    d.innerHTML=`<div class="bt"><div class="bk">${esc(nx?n:W('bk_end','The end of the book'))}</div><div class="bh">${esc(secName(bk))}</div></div>${go}<button type="button" aria-label="${esc(W('bk_close','Close'))}">×</button>`;
    d.querySelector('button').onclick=()=>d.remove();
    // the next chapter on this same page (the dial's thinkers, world and today) only changes the hash: open it afresh, as the moons' links do
    d.querySelector('a.bn').onclick=e=>{try{const u=new URL(e.currentTarget.getAttribute('href'),location.href);
      if(u.pathname===location.pathname){e.preventDefault();location.hash=u.hash.slice(1);location.reload()}}catch(x){}};
    // (the "Tap to play" cover and the stop of the music go with the page as before; the next chapter's link is an ordinary page link)
    if(PAGE==='flight')d.classList.add('top');
    else{const sp=document.createElement('div');sp.id='bookSp';document.body.appendChild(sp);d.querySelector('button').addEventListener('click',()=>sp.remove())}
    document.body.appendChild(d)}
  const show=()=>{if(document.body)bar();else addEventListener('DOMContentLoaded',bar)};
  if(bk==='thinkers')document.addEventListener('mots-chend',show);else show();
})();
// (Martin 26 Dec: "the black holes and the cosmic background radiation don't share the same menus as the rest of the app, so there's no
// home button") the app-only pages Black holes and The oldest light get the Home button too (no star, deep links or "Carry on": not worlds)
const APPW=['blackholes','cmb'].includes(PAGE);
if(!WORLD&&PAGE!=='help'&&!APPW)return;

/* ---- the deep link: the shared keys come off the address before the page's own scripts read it ---- */
const MY=['vp','sys','hear','open','to','style','mix','preset','len','xm','own','tour'];
const DL={};
if(WORLD&&location.hash.length>1){
  const keep=[];location.hash.slice(1).split('&').forEach(p=>{const i=p.indexOf('='),k=i>0?p.slice(0,i):p;if(k==='play'&&i<0){DL.play='1';return}if(MY.includes(k)&&i>0){try{DL[k]=decodeURIComponent(p.slice(i+1))}catch(e){DL[k]=p.slice(i+1)}}else if(p)keep.push(p)});
  if(Object.keys(DL).length)try{history.replaceState(history.state,'',location.pathname+location.search+(keep.length?'#'+keep.join('&'):''))}catch(e){}
}
const H=location.hash,Q=location.search;
const nativeDeep=PAGE==='dial'?/^#[a-z0-9_]+$/.test(H)&&!/^#(tour|talk|show|whatsnew)$/i.test(H):
  PAGE==='flight'?/^#ds=/.test(H):PAGE==='weather'?/^#(sky=|site=|sol$|mix$)/.test(H):PAGE==='synth'?H==='#galaxy'||H==='#beats'||/[?&][pg]=/.test(Q):PAGE==='meditate'?/^#st=/.test(H):false;
const DEEP=WORLD&&!inFrame&&!SHOW&&(Object.keys(DL).length>0||nativeDeep);

/* ---- where we are: the section and the link that would bring us back to this setup ---- */
let flyDest=DL.to||null;
if(PAGE==='flight')document.addEventListener('click',e=>{const c=e.target.closest&&e.target.closest('.chip[data-g]');if(!c)return;const g=c.dataset.g;if(g==='bh')return;flyDest=g==='home'?null:g},true);
const GAL=['acen','sirius','vela','gc','above','gyear','bh'],LGP=['mag','m31','m33','lg','lgyear'];
function here(){
  try{
    if(PAGE==='dial'){const a=MOTS.app;if(!a||!a.setup)return null;const s=a.setup();
      if(s.thinker==='today'){const vp=s.vp?'&vp='+s.vp:'',sy=s.sys?'&sys='+s.sys:'';
        return {s:'today',u:'index.html#today'+vp+sy,l:s.sys?s.sysName:String(s.vpName||'').replace(/\s*\(.*$/,'')}}
      return {s:secOfThinker(s.thinker),u:'index.html#'+s.thinker+'&hear='+(s.written?'text':'athens'),l:s.name}}
    // (HOME-TOURS) a tour from the home page's Flight card: until the tap, and while that tour runs, this is where we are
    if(PAGE==='flight'&&DL.tour){const a=MOTS.app,t=a&&a.tourInfo&&a.tourInfo();if(tapPending||(t&&t.key===DL.tour)){let l='';try{const x=(MOTS.tourCatalog?MOTS.tourCatalog():[]).find(y=>y.key===DL.tour);l=x?x.title:''}catch(e){}
      return {s:'flight',u:'flight.html#tour='+DL.tour,l}}}
    if(PAGE==='flight'){const d=flyDest,ds=/^#ds=/.test(location.hash)?location.hash:'';
      const c=d&&document.querySelector('.chip[data-g="'+d+'"]');const lab=c?c.textContent.replace(/^[♪\s]+|[\s▸]+$/g,''):(d&&(T['to_'+d]||T['fl_'+d]))||'';
      if(d)return {s:GAL.includes(d)?'galaxy':LGP.includes(d)?'localgroup':'flight',u:'flight.html#to='+d,l:lab};
      if(ds)return {s:'galaxy',u:'flight.html'+ds,l:''};
      return {s:'flight',u:'flight.html#play',l:''}}
    if(PAGE==='dance'){const D=MOTS.dance&&MOTS.dance.D;if(!D)return null;const b=document.querySelector('#style button[data-v="'+D.style+'"]');
      return {s:'dance',u:'dance.html#style='+D.style+(D.mix?'&mix=1':''),l:(b?b.textContent.trim():D.style)+(D.mix&&T.mixOn?' · '+T.mixOn:'')}}
    if(PAGE==='meditate'){const p=$('preset'),n=$('lenSel');if(!p||!n)return null;const pv=p.value,lv=n.value,po=p.selectedOptions[0],lo=n.selectedOptions[0];
      return {s:'meditate',u:'meditate.html#'+(pv&&!/^track:/.test(pv)?'preset='+encodeURIComponent(pv)+'&':'')+'len='+lv,l:(po?po.textContent:'')+(lo?' · '+lo.textContent:'')}}
    if(PAGE==='weather'){const m=$('monSel'),sc=$('solCard');let h=/^#(sky|site)=/.test(location.hash)?location.hash:'';
      if(!h&&m&&m.value&&sc&&sc.open&&m.dataset.picked)h='#site='+m.value;
      const o=h&&m&&m.selectedOptions[0];return {s:'weather',u:'weather.html'+(h||'#play'),l:h?(o?o.textContent:''):T.wx_here}}
    if(PAGE==='synth'){const g=!!(window.GSYNTH&&GSYNTH.GS&&GSYNTH.GS.active);const q=location.search.replace(/([?&])(notour|show(=1)?)(?=&|$)/g,'$1').replace(/[?&]+$/,'').replace(/^&/,'?');
      return {s:g?'galaxy':'synth',u:'synth.html'+(g?(/[?&]g=/.test(q)?q:'')+'#galaxy':(/[?&]p=/.test(q)?q.replace(/[?&]g=[^&]*/,''):'#play')),l:g?T.ga_synth:T.sy_planets}}
  }catch(e){}
  return null;
}
MOTS.homeLink.here=here;
if(PAGE==='weather')document.addEventListener('change',e=>{if(e.target&&e.target.id==='monSel')e.target.dataset.picked='1'},true);

/* ---- the last world, for "Carry on" and the next launch ---- */
let tapPending=false;
function keep(){if(inFrame||SHOW||!WORLD)return;const h=here();if(!h||!h.u)return;
  if(BEG){const o=LS.json('mots.last',null);if(o&&typeof o.u==='string'&&o.u.split('&')[0]===h.u.split('&')[0])return}LS.put('mots.last',{u:h.u,s:h.s,l:h.l||'',t:Date.now()})}
if(WORLD&&!inFrame&&!SHOW){
  // a deep link is the last world at once, even before its tap
  if(DEEP&&!(BEG&&(()=>{const o=LS.json('mots.last',null),h0=(PAGE==='dial'?'index.html':file)+(H.split('&')[0]||'');return o&&typeof o.u==='string'&&o.u.split('&')[0]===h0})())){const u=location.pathname.match(/[a-z]+\.html$/)?file:'index.html';const s0=PAGE==='dial'?(location.hash==='#today'?'today':secOfThinker(location.hash.slice(1).split('&')[0])):PAGE==='flight'?(DL.to&&GAL.includes(DL.to)||/^#ds=/.test(H)?'galaxy':DL.to&&LGP.includes(DL.to)?'localgroup':'flight'):PAGE==='synth'&&H==='#galaxy'?'galaxy':PAGE;
    const parts=[];for(const k in DL)parts.push(k==='play'?'play':k+'='+encodeURIComponent(DL[k]));
    const hh=H.slice(1);LS.put('mots.last',{u:u+Q.replace(/[?&](notour|show(=1)?)(?=&|$)/g,'')+(hh||parts.length?'#'+[hh].concat(parts).filter(Boolean).join('&'):''),s:s0,l:'',t:Date.now()})}
  setInterval(()=>{if(!document.hidden&&!tapPending)keep()},3000);
  addEventListener('pagehide',()=>{if(!tapPending)keep()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&!tapPending)keep()});
}

/* ---- favourites: the star ---- */
const favs=()=>LS.json('mots.fav',{});
function favNow(){const h=here();if(!h)return null;const f=favs()[h.s];return {h,on:!!(f&&f.u===h.u)}}
function toast(html){let t=$('motsHomeToast');if(!t){t=document.createElement('div');t.id='motsHomeToast';t.setAttribute('role','status');t.setAttribute('aria-live','polite');document.body.appendChild(t)}
  t.innerHTML=html;t.classList.add('on');clearTimeout(toast.k);toast.k=setTimeout(()=>t.classList.remove('on'),4200)}
function starClick(){const n=favNow();if(!n)return;const F=favs();
  if(n.on){delete F[n.h.s];LS.put('mots.fav',F);toast(esc(T.removed))}
  else{F[n.h.s]={u:n.h.u,l:n.h.l||'',t:Date.now()};LS.put('mots.fav',F);toast(esc(String(T.saved).replace('{s}',secName(n.h.s)))+' · <a href="shortcuts.html">'+esc(T.seeAll)+' →</a>')}
  syncStar()}
let star=null;
function syncStar(){if(!star)return;const n=favNow();const on=!!(n&&n.on);star.setAttribute('aria-pressed',String(on));const t=on?T.starOn:T.star;star.title=t;star.setAttribute('aria-label',t);star.hidden=!n}
const HOUSE='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/></svg>';
const STAR='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" fill="var(--st-fill,none)" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>';
function buttons(){
  if(inFrame||SHOW)return;
  when(()=>document.querySelector('nav.site > .main'),main=>{
    if(main.querySelector('.mots-home'))return;
    const a=document.createElement('a');a.className='mots-home';a.href='home.html';a.innerHTML=HOUSE+'<span class="l">'+esc(T.home)+'</span>';a.title=T.homeTip;a.setAttribute('aria-label',T.homeTip);
    a.addEventListener('click',()=>keep());
    main.insertBefore(a,main.firstChild);
    if(WORLD){star=document.createElement('button');star.type='button';star.className='mots-star';star.innerHTML=STAR;star.onclick=starClick;
      const lm=main.querySelector('#langMenu');if(lm)main.insertBefore(star,lm);else main.appendChild(star);syncStar();setInterval(syncStar,1500)}
  },15000);
}
const css=document.createElement('style');css.id='homeLinkCss';
css.textContent=`
nav.site .mots-home,nav.site .mots-star{flex:none;display:inline-flex;align-items:center;justify-content:center;gap:.35em;min-width:var(--tap,2.75rem);min-height:var(--tap,2.75rem);padding:0 .7rem;border-radius:999px;border:1px solid var(--bronze,#c9984f);background:rgba(201,152,79,.1);color:#f3d9a4;text-decoration:none;font:600 .85rem/1 var(--f-body,"Alegreya Sans"),system-ui,sans-serif;cursor:pointer;box-sizing:border-box}
nav.site .mots-home:hover,nav.site .mots-star:hover{background:rgba(201,152,79,.22)}
nav.site .mots-star{padding:0;width:var(--tap,2.75rem);border-color:var(--line-2,#3a4068);background:transparent;color:var(--bronze,#c9984f)}
nav.site .mots-star[aria-pressed="true"]{--st-fill:currentColor;color:#e9d093;border-color:#e9d093;background:rgba(233,208,147,.12)}
nav.site .mots-star[hidden]{display:none}
@media (max-width:560px), (max-height:520px) and (orientation:landscape), (pointer:coarse) and (max-width:760px){nav.site .mots-home{padding:0;width:var(--tap,2.75rem)}nav.site .mots-home .l{display:none}}
nav.site.icons .mots-home .l{display:none}nav.site.icons .mots-home{padding:0;width:var(--tap,2.75rem)}
.hud.tl nav.site .mots-home,.hud.tl nav.site .mots-star{background:var(--glass,rgba(10,12,24,.78));backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
.hud.tl nav.site .mots-home{border-color:var(--bronze,#c9984f)}
#motsHomeToast{position:fixed;left:50%;bottom:18px;transform:translate(-50%,20px);z-index:95;max-width:calc(100vw - 32px);padding:10px 16px;border-radius:999px;background:#13162a;border:1px solid #c9984f;color:#e9e1cc;font:15px/1.35 "Alegreya Sans",system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.5);opacity:0;pointer-events:none;transition:opacity .25s,transform .25s;text-align:center}
#motsHomeToast.on{opacity:1;transform:translate(-50%,0);pointer-events:auto}#motsHomeToast a{color:#e9d093;font-weight:600;text-decoration:none;white-space:nowrap}
#motsTap{position:fixed;inset:0;z-index:90;display:grid;place-items:center;padding:16px;background:radial-gradient(ellipse at 50% 45%,rgba(9,11,24,.55),rgba(5,6,12,.88));-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px);cursor:pointer}
#motsTap .tp-b{appearance:none;border:0;background:none;color:#e9e1cc;display:flex;flex-direction:column;align-items:center;gap:14px;cursor:pointer;font:inherit;max-width:min(30rem,100%);text-align:center}
#motsTap .tp-i{width:112px;height:112px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(180deg,#e9c47e,#c9984f);color:#1a1408;font-size:44px;line-height:1;padding-left:8px;box-sizing:border-box;box-shadow:0 0 0 0 rgba(233,208,147,.55),0 10px 40px rgba(201,152,79,.35);animation:motsTapPulse 2.2s ease-out infinite}
#motsTap .tp-t{font:600 26px/1.15 var(--f-display,"GFS Didot"),Georgia,serif;color:#f1e3bf}
#motsTap .tp-s{font:16px/1.4 "Alegreya Sans",system-ui,sans-serif;color:#cfc6ae}
#motsTap .tp-n{font:14px/1.4 "Alegreya Sans",system-ui,sans-serif;color:#a39c89}
#motsTap .tp-b:focus-visible{outline:3px solid #c9984f;outline-offset:8px;border-radius:12px}
@keyframes motsTapPulse{0%{box-shadow:0 0 0 0 rgba(233,208,147,.55),0 10px 40px rgba(201,152,79,.35)}70%{box-shadow:0 0 0 22px rgba(233,208,147,0),0 10px 40px rgba(201,152,79,.35)}100%{box-shadow:0 0 0 0 rgba(233,208,147,0),0 10px 40px rgba(201,152,79,.35)}}
@media (prefers-reduced-motion:reduce){#motsTap .tp-i{animation:none}}
`;
(document.head||document.documentElement).appendChild(css);

/* ---- applying a deep link: what can be set before the tap is set at once; what starts sound (or a journey) waits for the tap ---- */
const ACT=()=>MOTS.wnAct||{};
function setSel(id,v){when(()=>{const s=$(id);return s&&s.querySelector('option[value="'+CSS.escape(v)+'"]')?s:null},s=>{if(s.value!==v){s.value=v;s.dispatchEvent(new Event('change',{bubbles:true}))}},20000)}
function before(){
  // (XMAS) the Star of Bethlehem's hypothesis: its date and sky set before the tap
  if(BEG){delete DL.vp;delete DL.own;delete DL.xm;delete DL.hear;delete DL.sys;delete DL.mix;if(DL.open==='stage'||DL.open==='guide')delete DL.open}
  if(PAGE==='dial'&&DL.xm)when(()=>MOTS.app&&MOTS.app.thinker&&MOTS.xmChip,f=>f(DL.xm),20000);
  // (OWN-SKY) the heaven's own time, for this visit (the visitor's own setting is left as it was)
  if(PAGE==='dial'&&DL.own)when(()=>MOTS.app&&MOTS.app.own,f=>f(DL.own==='1'),20000);
  if(PAGE==='dial'&&DL.vp)when(()=>{const s=$('vp');return MOTS.app&&s&&s.querySelector('option[value="'+CSS.escape(DL.vp)+'"]')?s:null},s=>{if(s.value!==DL.vp){s.value=DL.vp;s.dispatchEvent(new Event('change',{bubbles:true}))}},20000);
  if(PAGE==='dance'&&DL.style)when(()=>ACT().style,f=>f(DL.style),20000);
  // the Sky mix (in the club row: the club sky mix), switched on before the tap so the first break already moves on
  if(PAGE==='dance'&&DL.mix==='1')when(()=>{const b=$('mixOneBtn');return b&&MOTS.dance&&MOTS.dance.D?b:null},b=>{if(b.getAttribute('aria-pressed')!=='true')b.click()},20000);
  if(PAGE==='meditate'){if(DL.preset)setSel('preset',DL.preset);if(DL.len!=null)setTimeout(()=>setSel('lenSel',String(DL.len)),DL.preset?400:0)}
}
function after(){
  if(PAGE==='dial'){
    if(/^#timeline$/i.test(H))tlScroll();
    if(DL.hear)when(()=>MOTS.app&&MOTS.app.playing&&MOTS.app.playing(),()=>MOTS.app.interp(DL.hear==='text'?'text':'athens'),15000);
    if(DL.sys)when(()=>MOTS.app&&MOTS.app.system,()=>MOTS.app.system(DL.sys),15000);
  }
  // the Stage (and its guide) over the dial or the dance page
  if(PAGE==='dial'||PAGE==='dance'){
    if(DL.open==='stage')when(()=>$('stageBtn'),b=>setTimeout(()=>b.click(),600),15000);
    if(DL.open==='guide')when(()=>MOTS.stageGuide,f=>setTimeout(f,600),15000);
  }
  // (HOME-TOURS, Martin 27 Nov) flight.html#tour=<key>: the tour (or ride) starts with the tap (fly3d.js MOTS.app.startTour)
  if(PAGE==='flight'&&DL.tour)when(()=>MOTS.app&&MOTS.app.startTour,f=>setTimeout(()=>f(DL.tour),300),20000);
  if(PAGE==='flight'&&DL.to){const v=DL.to,A=ACT(),PL=['mercury','venus','earth','mars','jupiter','saturn','uranus','neptune','sun','moon'];
    if(PL.includes(v)&&A.go)A.go(v);else if(v==='gyear'&&A.gyear)A.gyear();else if(v==='lgyear'&&A.lgyear)A.lgyear();else if(A.fly)A.fly(v)}
}
function startBtn(){return $(PAGE==='dial'||PAGE==='flight'?'begin':'play')}
function play(){
  tapPending=false;const c=$('motsTap');if(c)c.remove();
  const go=b=>{if(b.getAttribute('aria-pressed')!=='true')b.click();after()};
  const b=startBtn();if(b&&!b.disabled)go(b);
  else{
    // the weather with no place yet: the tap asks for "Use my location" (the browser asks the visitor), then plays when the weather is in
    if(PAGE==='weather'){const w=$('wxHere');if(w)w.click()}
    when(()=>{const x=startBtn();return x&&!x.disabled?x:null},go,PAGE==='weather'?60000:30000)}
}
function cover(){
  if(!DEEP)return;
  // the welcome tour, the talk and What's new keep their own openings
  if(/^#(tour|talk|show|whatsnew)$/i.test(location.hash)||/[?&](tour|show|wn)=?/.test(location.search))return;
  tapPending=true;
  const h=here();
  const el=document.createElement('div');el.id='motsTap';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label',T.tap);
  const st=DL.open==='stage'||DL.open==='guide';const sub=st?T['st_'+(DL.open==='stage'?'open':'guide')]:(h&&h.l)||'';const sec=st?secName('stage'):h?secName(h.s):'';
  el.innerHTML='<button type="button" class="tp-b"><span class="tp-i" aria-hidden="true">▶</span><span class="tp-t">'+esc(T.tap)+'</span>'+(sec||sub?'<span class="tp-s">'+esc(sec)+(sub&&sub!==sec?' · '+esc(sub):'')+'</span>':'')+'<span class="tp-n">'+esc(T.tapNote)+'</span></button>';
  el.addEventListener('click',play);
  document.addEventListener('keydown',function k(e){if(!$('motsTap')){document.removeEventListener('keydown',k);return}if(e.key==='Escape'){tapPending=false;el.remove()}});
  document.body.appendChild(el);
  // the words under the button, once the page knows what it shows
  setTimeout(()=>{const x=$('motsTap'),h2=here();if(!x||!h2||DL.open)return;const s=x.querySelector('.tp-s'),txt=secName(h2.s)+(h2.l&&h2.l!==secName(h2.s)?' · '+h2.l:'');if(s)s.textContent=txt;else x.querySelector('.tp-t').insertAdjacentHTML('afterend','<span class="tp-s">'+esc(txt)+'</span>')},1500);
  try{el.querySelector('.tp-b').focus({preventScroll:true})}catch(e){}
}
// (v7) #timeline (the home page's "more thinkers on the dial"): the dial opens at its row of heavens (again after the tap, which may move the page)
const tlScroll=()=>when(()=>{const t=$('timeline');return t&&t.querySelector('.tl-chip')?t:null},t=>{const go=()=>{try{t.scrollIntoView({block:'start'})}catch(e){}};go();setTimeout(go,700);setTimeout(go,2000)},15000);
if(PAGE==='dial'&&!inFrame&&/^#timeline$/i.test(H))tlScroll();
const ready=()=>{buttons();if(DEEP){before();cover()}};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready);else ready();
})();

/* ---------- Settings: one sheet on every page (the sound quality and the language), opened from the home page's Settings tile and from the
   gear in every world's row (Home · Voice · Bookmark · Help · Settings · Feedback). Built into every page: mklang.py appends this file to
   lang_built.js and fills SSTR with the words (settings, settingsSub, lang, close from home_i18n; the quality labels from stage.js).
   On a page with the sound engine's quality (stage.js: MOTS.setQuality), a choice applies at once (the reverb and panning now, the number
   of voices when the sound next starts) and is remembered as chosen by hand; elsewhere (the home page) it is remembered for the next start.
   (Martin 12 Nov: "no easy way to reach Settings") ---------- */
(()=>{
"use strict";
const SS=/*SSTR*/{"en":{"settings":"Settings","settingsSub":"Sound quality, language","lang":"Language","close":"Close","soundcheck":"Sound check","q":{"later":"The reverb and panning change at once; the number of voices, when the sound next starts.","q":"Quality","min":"Lightest","eco":"Eco","std":"Standard","high":"High","note":{"min":"For phones that cannot keep up: a few voices, no echo, simple panning.","eco":"Fewer voices, plain panning and a light echo: for old phones and busy rooms.","std":"The usual balance of voices and effects.","high":"A convolution reverb instead of echoes, more voices and smoother filters: for computers and good tablets."},"auto":"Auto","autoNote":"The app chooses for this device and lightens the sound if it falls behind. Now:"}},"pl":{"settings":"Ustawienia","settingsSub":"Jakość dźwięku, język","lang":"Język","close":"Zamknij","soundcheck":"Test dźwięku","q":{"later":"Pogłos i panorama zmieniają się od razu; liczba głosów — przy następnym uruchomieniu dźwięku.","q":"Jakość","min":"Najlżejsza","eco":"Eko","std":"Standardowa","high":"Wysoka","note":{"min":"Dla telefonów, które nie nadążają: kilka głosów, bez echa, proste panoramowanie.","eco":"Mniej głosów, proste panoramowanie i lekkie echo: dla starych telefonów i obciążonych urządzeń.","std":"Zwykła równowaga głosów i efektów.","high":"Pogłos splotowy zamiast ech, więcej głosów i gładsze filtry: dla komputerów i dobrych tabletów."},"auto":"Auto","autoNote":"Aplikacja sama dobiera jakość do tego urządzenia i odciąża dźwięk, gdy nie nadąża. Teraz:"}},"cy":{"settings":"Gosodiadau","settingsSub":"Ansawdd sain, iaith","lang":"Iaith","close":"Cau","soundcheck":"Prawf sain","q":{"later":"Mae’r atsain a’r panio yn newid ar unwaith; nifer y lleisiau, pan fydd y sain yn dechrau nesaf.","q":"Ansawdd","min":"Ysgafnaf","eco":"Eco","std":"Safonol","high":"Uchel","note":{"min":"Ar gyfer ffonau na allant gadw i fyny: ychydig o leisiau, dim adlais, panio syml.","eco":"Llai o leisiau, panio plaen ac adlais ysgafn: ar gyfer hen ffonau a dyfeisiau prysur.","std":"Y cydbwysedd arferol o leisiau ac effeithiau.","high":"Atsain convolution yn lle adleisiau, mwy o leisiau a hidlwyr llyfnach: ar gyfer cyfrifiaduron a thabledi da."},"auto":"Awtomatig","autoNote":"Mae’r ap yn dewis ar gyfer y ddyfais hon ac yn ysgafnhau’r sain os yw’n methu cadw i fyny. Nawr:"}},"de":{"settings":"Einstellungen","settingsSub":"Klangqualität, Sprache","lang":"Sprache","close":"Schließen","soundcheck":"Soundcheck","q":{"later":"Hall und Panorama ändern sich sofort; die Zahl der Stimmen beim nächsten Start des Klangs.","q":"Qualität","min":"Minimal","eco":"Öko","std":"Standard","high":"Hoch","note":{"min":"Für Telefone, die nicht mitkommen: wenige Stimmen, kein Echo, einfaches Panorama.","eco":"Weniger Stimmen, einfaches Panorama und ein leichtes Echo: für alte Telefone und ausgelastete Geräte.","std":"Die übliche Balance aus Stimmen und Effekten.","high":"Ein Faltungshall statt Echos, mehr Stimmen und weichere Filter: für Computer und gute Tablets."},"auto":"Auto","autoNote":"Die App wählt für dieses Gerät und macht den Klang leichter, wenn es nicht mitkommt. Jetzt:"}},"es":{"settings":"Ajustes","settingsSub":"Calidad de sonido, idioma","lang":"Idioma","close":"Cerrar","soundcheck":"Prueba de sonido","q":{"later":"La reverberación y el panorama cambian al instante; el número de voces, la próxima vez que empiece el sonido.","q":"Calidad","min":"Mínima","eco":"Eco","std":"Estándar","high":"Alta","note":{"min":"Para teléfonos que no dan abasto: pocas voces, sin eco y un panorama sencillo.","eco":"Menos voces, panorama sencillo y un eco ligero: para teléfonos antiguos y dispositivos saturados.","std":"El equilibrio habitual de voces y efectos.","high":"Una reverberación por convolución en lugar de ecos, más voces y filtros más suaves: para ordenadores y buenas tabletas."},"auto":"Auto","autoNote":"La aplicación elige para este dispositivo y aligera el sonido si no da abasto. Ahora:"}},"fr":{"settings":"Réglages","settingsSub":"Qualité du son, langue","lang":"Langue","close":"Fermer","soundcheck":"Test du son","q":{"later":"La réverbération et le panoramique changent aussitôt ; le nombre de voix, au prochain démarrage du son.","q":"Qualité","min":"Minimale","eco":"Éco","std":"Standard","high":"Haute","note":{"min":"Pour les téléphones qui ne suivent pas : quelques voix, pas d’écho, un panoramique simple.","eco":"Moins de voix, un panoramique simple et un écho léger : pour les vieux téléphones et les appareils chargés.","std":"L’équilibre habituel entre voix et effets.","high":"Une réverbération à convolution au lieu d’échos, plus de voix et des filtres plus doux : pour les ordinateurs et les bonnes tablettes."},"auto":"Auto","autoNote":"L’application choisit pour cet appareil et allège le son s’il ne suit pas. Maintenant :"}},"it":{"settings":"Impostazioni","settingsSub":"Qualità audio, lingua","lang":"Lingua","close":"Chiudi","soundcheck":"Prova audio","q":{"later":"Riverbero e panoramica cambiano subito; il numero di voci, al prossimo avvio del suono.","q":"Qualità","min":"Minima","eco":"Eco","std":"Standard","high":"Alta","note":{"min":"Per i telefoni che non stanno al passo: poche voci, niente eco, panoramica semplice.","eco":"Meno voci, panoramica semplice e un’eco leggera: per telefoni vecchi e dispositivi sotto carico.","std":"Il consueto equilibrio di voci ed effetti.","high":"Un riverbero a convoluzione al posto delle eco, più voci e filtri più morbidi: per computer e buoni tablet."},"auto":"Auto","autoNote":"L’app sceglie per questo dispositivo e alleggerisce il suono se non sta al passo. Ora:"}},"zh":{"settings":"设置","settingsSub":"音质、语言","lang":"语言","close":"关闭","soundcheck":"声音检测","q":{"later":"混响和声像立即生效；声部数量在下次开始声音时生效。","q":"音质","min":"最轻","eco":"省电","std":"标准","high":"高","note":{"min":"适合跟不上的手机：少量声部，没有回声，简单的声像。","eco":"更少的声部、简单的声像和轻微的回声：适合旧手机和负载较重的设备。","std":"声部与效果的常规平衡。","high":"用卷积混响代替回声，更多声部、更平滑的滤波：适合电脑和性能好的平板。"},"auto":"自动","autoNote":"由应用为此设备选择，跟不上时减轻声音负载。当前："}},"ja":{"settings":"設定","settingsSub":"音質・言語","lang":"言語","close":"閉じる","soundcheck":"サウンドチェック","q":{"later":"リバーブとパンはすぐに変わります。声部の数は、次に音を始めたときに変わります。","q":"音質","min":"最軽量","eco":"エコ","std":"標準","high":"高","note":{"min":"処理が追いつかない端末向け。声部は少なく、エコーなし、単純なパン。","eco":"声部を減らし、単純なパンと軽いエコー。古い端末や負荷の高い端末向け。","std":"声部と効果の通常のバランス。","high":"エコーの代わりにコンボリューション・リバーブ、より多くの声部、より滑らかなフィルター。パソコンや性能のよいタブレット向け。"},"auto":"自動","autoNote":"アプリがこの端末に合わせて選び、追いつかないときは音を軽くします。現在："}},"vi":{"settings":"Cài đặt","settingsSub":"Chất lượng âm thanh, ngôn ngữ","lang":"Ngôn ngữ","close":"Đóng","soundcheck":"Kiểm tra âm thanh","q":{"later":"Tiếng vang và vị trí âm thanh thay đổi ngay; số giọng thay đổi khi âm thanh bắt đầu lần tới.","q":"Chất lượng","min":"Nhẹ nhất","eco":"Tiết kiệm","std":"Chuẩn","high":"Cao","note":{"min":"Cho điện thoại không theo kịp: vài giọng, không tiếng vọng, định vị đơn giản.","eco":"Ít giọng hơn, định vị đơn giản và tiếng vọng nhẹ: cho điện thoại cũ và thiết bị đang bận.","std":"Cân bằng thường dùng giữa các giọng và hiệu ứng.","high":"Tiếng vang tích chập thay cho tiếng vọng, nhiều giọng hơn và bộ lọc mượt hơn: cho máy tính và máy tính bảng tốt."},"auto":"Tự động","autoNote":"Ứng dụng tự chọn cho thiết bị này và làm nhẹ âm thanh nếu máy không theo kịp. Hiện tại:"}},"bg":{"settings":"Настройки","settingsSub":"Качество на звука, език","lang":"Език","close":"Затвори","soundcheck":"Проверка на звука","q":{"later":"Ревърбът и панорамата се променят веднага; броят на гласовете – при следващото пускане на звука.","q":"Качество","min":"Най-лек","eco":"Икономичен","std":"Стандартен","high":"Висок","note":{"min":"За телефони, които не смогват: няколко гласа, без ехо, проста панорама.","eco":"По-малко гласове, проста панорама и леко ехо: за стари телефони и натоварени устройства.","std":"Обичайният баланс между гласове и ефекти.","high":"Конволюционен ревърб вместо ехо, повече гласове и по-плавни филтри: за компютри и добри таблети."},"auto":"Авто","autoNote":"Приложението избира за това устройство и олекотява звука, ако то не смогва. Сега:"}},"pt":{"settings":"Configurações","settingsSub":"Qualidade do som, idioma","lang":"Idioma","close":"Fechar","soundcheck":"Teste de som","q":{"later":"O reverb e o pan mudam na hora; o número de vozes, na próxima vez que o som começar.","q":"Qualidade","min":"Mínima","eco":"Econômico","std":"Padrão","high":"Alta","note":{"min":"Para celulares que não dão conta: poucas vozes, sem eco e pan simples.","eco":"Menos vozes, pan simples e um eco leve: para celulares antigos e aparelhos sobrecarregados.","std":"O equilíbrio habitual entre vozes e efeitos.","high":"Um reverb de convolução em vez de ecos, mais vozes e filtros mais suaves: para computadores e bons tablets."},"auto":"Auto","autoNote":"O app escolhe para este aparelho e deixa o som mais leve se ele não der conta. Agora:"}},"nb":{"settings":"Innstillinger","settingsSub":"Lydkvalitet, språk","lang":"Språk","close":"Lukk","soundcheck":"Lydsjekk","q":{"later":"Romklangen og panoreringen endres med én gang; antall stemmer neste gang lyden starter.","q":"Kvalitet","min":"Lettest","eco":"Øko","std":"Standard","high":"Høy","note":{"min":"For telefoner som ikke henger med: noen få stemmer, ikke noe ekko, enkel panorering.","eco":"Færre stemmer, enkel panorering og et lett ekko: for gamle telefoner og travle rom.","std":"Den vanlige balansen mellom stemmer og effekter.","high":"En konvolusjonsromklang i stedet for ekko, flere stemmer og jevnere filtre: for datamaskiner og gode nettbrett."},"auto":"Auto","autoNote":"Appen velger for denne enheten og gjør lyden lettere hvis den ikke henger med. Nå:"}},"nn":{"settings":"Innstillingar","settingsSub":"Lydkvalitet, språk","lang":"Språk","close":"Lukk","soundcheck":"Lydsjekk","q":{"later":"Romklangen og panoreringa blir endra med éin gong; talet på stemmer neste gong lyden startar.","q":"Kvalitet","min":"Lettast","eco":"Øko","std":"Standard","high":"Høg","note":{"min":"For telefonar som ikkje heng med: nokre få stemmer, inkje ekko, enkel panorering.","eco":"Færre stemmer, enkel panorering og eit lett ekko: for gamle telefonar og travle rom.","std":"Den vanlege balansen mellom stemmer og effektar.","high":"Ein konvolusjonsromklang i staden for ekko, fleire stemmer og jamnare filter: for datamaskiner og gode nettbrett."},"auto":"Auto","autoNote":"Appen vel for denne eininga og gjer lyden lettare om ho ikkje heng med. No:"}}}/*SSTR-END*/;
const cur=(document.documentElement.lang||'en').slice(0,2);
const T=Object.assign({},SS.en,SS[cur]||{}),TQ=Object.assign({},(SS.en||{}).q||{},(SS[cur]||{}).q||{});
let inFrame=false;try{inFrame=window.top!==window.self}catch(e){inFrame=true}
const LS={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const QR={min:0,eco:1,std:2,high:3};
const qDefault=()=>matchMedia('(hover:none)').matches||/Android|iPhone|iPad/i.test(navigator.userAgent)?'eco':(navigator.hardwareConcurrency||4)<4?'std':'high';
const GEAR='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>';
// the quality now: the page's own when it has the sound engine, else the one remembered
const qNow=()=>{let q=null;try{if(window.MOTS&&MOTS.quality)q=MOTS.quality()}catch(e){}if(!(q in QR))q=LS.get('mots.quality');return q in QR?q:qDefault()};
// (AUTO) Auto: the app chooses and steps down by itself; it is on until a quality is chosen by hand
const qAuto=()=>LS.get('mots.quality.manual')!=='1';
const qNote=(Q,q)=>qAuto()?(Q.autoNote||'The app chooses for this device and lightens the sound if it falls behind. Now:')+' '+(Q[q]||q)+'.':((Q.note||{})[q]?Q.note[q]+' ':'')+(Q.later||'');
/* (STEADY in Settings, Martin 18 Nov: "Steady isn't an option") the Sound path and the Sky while the music plays, here too (Stage → Advanced is a
   supporter unlock in the Play app). The same keys as stage.js and the dial: mots.path (unset = Automatic) and mots.draw (unset =
   Automatic); on the dial MOTS.setPath / MOTS.setDraw apply them (the path from the next start of the sound, the sky at once). The words
   are stage.js's PATHT and SKYT (copied here, as this sheet is on every page). */
const PATHT={en:{h:'Sound path',auto:'Automatic',live:'Live',steady:'Steady',note:{auto:'Live, and Steady from the next start if this device is heard losing sound.',live:'The sound is made as it plays: taps are heard at once.',steady:'The sound is made a little ahead and played from a store: smooth on slow machines, heard up to 3 seconds after a tap (the sky is drawn as it is heard).'},next:'From the next start of the sound.',say:'Steadier sound for this device from the next start (Stage → Advanced → Sound path: Steady)'},
 pl:{h:'Tor dźwięku',auto:'Automatyczny',live:'Na żywo',steady:'Stabilny',note:{auto:'Na żywo, a Stabilny od następnego uruchomienia, jeśli to urządzenie gubi dźwięk.',live:'Dźwięk powstaje w trakcie grania: dotknięcia słychać od razu.',steady:'Dźwięk powstaje trochę wcześniej i gra z zapasu: płynnie na wolnych urządzeniach, słychać go do 3 sekund po dotknięciu (niebo rysuje się tak, jak słychać).'},next:'Od następnego uruchomienia dźwięku.',say:'Stabilniejszy dźwięk dla tego urządzenia od następnego uruchomienia (Scena → Zaawansowane → Tor dźwięku: Stabilny)'},
 cy:{h:'Llwybr y sain',auto:'Awtomatig',live:'Byw',steady:'Cyson',note:{auto:'Byw, a Cyson o’r cychwyn nesaf os clywir y ddyfais hon yn colli sain.',live:'Gwneir y sain wrth iddi chwarae: clywir tapiau ar unwaith.',steady:'Gwneir y sain ychydig ymlaen llaw a’i chwarae o storfa: llyfn ar beiriannau araf, a’i chlywed hyd at 3 eiliad ar ôl tap (lluniadir yr awyr fel y’i clywir).'},next:'O gychwyn nesaf y sain.',say:'Sain fwy cyson i’r ddyfais hon o’r cychwyn nesaf (Llwyfan → Uwch → Llwybr y sain: Cyson)'},
 de:{h:'Klangweg',auto:'Automatisch',live:'Live',steady:'Stabil',note:{auto:'Live, und ab dem nächsten Start Stabil, wenn dieses Gerät hörbar Klang verliert.',live:'Der Klang entsteht beim Spielen: Tippen ist sofort zu hören.',steady:'Der Klang entsteht etwas im Voraus und spielt aus einem Vorrat: flüssig auf langsamen Geräten, bis zu 3 Sekunden nach dem Tippen zu hören (der Himmel wird gezeichnet, wie er zu hören ist).'},next:'Ab dem nächsten Start des Klangs.',say:'Stabilerer Klang für dieses Gerät ab dem nächsten Start (Bühne → Erweitert → Klangweg: Stabil)'},
 es:{h:'Ruta del sonido',auto:'Automática',live:'En vivo',steady:'Estable',note:{auto:'En vivo, y Estable desde el próximo inicio si este dispositivo pierde sonido.',live:'El sonido se crea mientras suena: los toques se oyen al instante.',steady:'El sonido se crea un poco antes y suena desde una reserva: fluido en equipos lentos, se oye hasta 3 segundos después de un toque (el cielo se dibuja tal como se oye).'},next:'Desde el próximo inicio del sonido.',say:'Sonido más estable para este dispositivo desde el próximo inicio (Escenario → Avanzado → Ruta del sonido: Estable)'},
 fr:{h:'Chemin du son',auto:'Automatique',live:'Direct',steady:'Stable',note:{auto:'Direct, puis Stable dès le prochain démarrage si cet appareil perd du son.',live:'Le son est créé pendant qu’il joue : les touches s’entendent aussitôt.',steady:'Le son est créé un peu à l’avance et joué depuis une réserve : fluide sur les machines lentes, entendu jusqu’à 3 secondes après une touche (le ciel est dessiné tel qu’on l’entend).'},next:'Dès le prochain démarrage du son.',say:'Son plus stable pour cet appareil dès le prochain démarrage (Scène → Avancé → Chemin du son : Stable)'},
 it:{h:'Percorso del suono',auto:'Automatico',live:'Dal vivo',steady:'Stabile',note:{auto:'Dal vivo, e Stabile dal prossimo avvio se questo dispositivo perde suono.',live:'Il suono nasce mentre suona: i tocchi si sentono subito.',steady:'Il suono nasce un po’ prima e suona da una riserva: fluido sulle macchine lente, si sente fino a 3 secondi dopo un tocco (il cielo è disegnato come si sente).'},next:'Dal prossimo avvio del suono.',say:'Suono più stabile per questo dispositivo dal prossimo avvio (Palco → Avanzate → Percorso del suono: Stabile)'},
 zh:{h:'声音路径',auto:'自动',live:'实时',steady:'平稳',note:{auto:'先用实时；若此设备出现丢音，下次开始声音时改用平稳。',live:'声音边播放边生成：点按立即可闻。',steady:'声音提前生成并从缓存播放：慢设备上也流畅，点按后最多 3 秒才听到（星空按听到的时刻绘制）。'},next:'从下次开始声音时生效。',say:'从下次开始起，为此设备使用更平稳的声音（舞台 → 高级 → 声音路径：平稳）'},
 ja:{h:'音の経路',auto:'自動',live:'ライブ',steady:'安定',note:{auto:'ライブで再生し、この端末で音の途切れが聞こえたら次の開始から安定に切り替えます。',live:'音を鳴らしながら作ります：タップはすぐに聞こえます。',steady:'音を少し先に作って蓄えから再生します：遅い端末でもなめらかですが、タップから最大3秒遅れて聞こえます（空は聞こえるとおりに描かれます）。'},next:'次に音を始めたときから。',say:'次の開始から、この端末ではより安定した音にします（ステージ → 詳細設定 → 音の経路：安定）'},
 vi:{h:'Đường âm thanh',auto:'Tự động',live:'Trực tiếp',steady:'Ổn định',note:{auto:'Trực tiếp, và Ổn định từ lần bắt đầu sau nếu thiết bị này bị mất tiếng.',live:'Âm thanh được tạo khi phát: chạm là nghe ngay.',steady:'Âm thanh được tạo trước một chút và phát từ bộ đệm: mượt trên máy chậm, nghe chậm tới 3 giây sau khi chạm (bầu trời được vẽ đúng lúc nghe).'},next:'Từ lần bắt đầu âm thanh tiếp theo.',say:'Âm thanh ổn định hơn cho thiết bị này từ lần bắt đầu sau (Sân khấu → Nâng cao → Đường âm thanh: Ổn định)'},
 bg:{h:'Път на звука',auto:'Автоматично',live:'На живо',steady:'Стабилно',note:{auto:'На живо, а Стабилно от следващото пускане, ако това устройство губи звук.',live:'Звукът се създава, докато свири: докосванията се чуват веднага.',steady:'Звукът се създава малко предварително и свири от запас: гладко на бавни машини, чува се до 3 секунди след докосване (небето се рисува така, както се чува).'},next:'От следващото пускане на звука.',say:'По-стабилен звук за това устройство от следващото пускане (Сцена → Разширени → Път на звука: Стабилно)'},
 pt:{h:'Caminho do som',auto:'Automático',live:'Ao vivo',steady:'Estável',note:{auto:'Ao vivo, e Estável a partir do próximo início se este aparelho perder som.',live:'O som é criado enquanto toca: os toques soam na hora.',steady:'O som é criado um pouco antes e toca de uma reserva: suave em aparelhos lentos, ouvido até 3 segundos depois de um toque (o céu é desenhado como é ouvido).'},next:'A partir do próximo início do som.',say:'Som mais estável para este aparelho a partir do próximo início (Palco → Avançado → Caminho do som: Estável)'},
 nn:{h:'Lydveg',auto:'Automatisk',live:'Direkte',steady:'Stødig',note:{auto:'Direkte, og Stødig frå neste start om denne eininga mistar lyd.',live:'Lyden blir laga medan han spelar: trykk høyrest med éin gong.',steady:'Lyden blir laga litt på førehand og spela frå eit lager: jamt på trege maskiner, høyrest opptil 3 sekund etter eit trykk (himmelen blir teikna slik han høyrest).'},next:'Frå neste gong lyden startar.',say:'Stødigare lyd for denne eininga frå neste start (Scene → Avansert → Lydveg: Stødig)'},
 nb:{h:'Lydvei',auto:'Automatisk',live:'Direkte',steady:'Stødig',note:{auto:'Direkte, og Stødig fra neste start hvis denne enheten mister lyd.',live:'Lyden lages mens den spilles: trykk høres med en gang.',steady:'Lyden lages litt på forhånd og spilles fra et lager: jevnt på trege maskiner, høres opptil 3 sekunder etter et trykk (himmelen tegnes slik den høres).'},next:'Fra neste gang lyden starter.',say:'Stødigere lyd for denne enheten fra neste start (Scene → Avansert → Lydvei: Stødig)'}};
const SKYT={en:{h:'Sky while the music plays',auto:'Automatic',full:'Full',l15:'Lighter',still:'Still',note:'Drawing the sky less often leaves a slow computer or phone more time for the sound. Automatic draws it in full unless this device needed the Steady sound path.'},
 pl:{h:'Niebo podczas muzyki',auto:'Automatycznie',full:'Pełne',l15:'Lżejsze',still:'Nieruchome',note:'Rzadsze rysowanie nieba zostawia wolnemu komputerowi lub telefonowi więcej czasu na dźwięk. Automatycznie rysuje je w pełni, chyba że to urządzenie potrzebowało stabilnego toru dźwięku.'},
 cy:{h:'Yr awyr tra bo’r gerddoriaeth yn chwarae',auto:'Awtomatig',full:'Llawn',l15:'Ysgafnach',still:'Llonydd',note:'Mae lluniadu’r awyr yn llai aml yn gadael mwy o amser i gyfrifiadur neu ffôn araf ar gyfer y sain. Mae Awtomatig yn ei lluniadu’n llawn oni bai bod y ddyfais hon wedi bod angen y llwybr sain Cyson.'},
 de:{h:'Himmel während der Musik',auto:'Automatisch',full:'Voll',l15:'Leichter',still:'Still',note:'Wird der Himmel seltener gezeichnet, bleibt einem langsamen Computer oder Telefon mehr Zeit für den Klang. Automatisch zeichnet ihn voll, außer dieses Gerät brauchte den stabilen Klangweg.'},
 es:{h:'Cielo mientras suena la música',auto:'Automático',full:'Completo',l15:'Más ligero',still:'Quieto',note:'Dibujar el cielo con menos frecuencia deja a un ordenador o teléfono lento más tiempo para el sonido. Automático lo dibuja completo, salvo que este dispositivo haya necesitado la ruta de sonido Estable.'},
 fr:{h:'Ciel pendant la musique',auto:'Automatique',full:'Complet',l15:'Plus léger',still:'Immobile',note:'Dessiner le ciel moins souvent laisse plus de temps au son sur un ordinateur ou un téléphone lent. Automatique le dessine en entier, sauf si cet appareil a eu besoin du chemin du son Stable.'},
 it:{h:'Cielo durante la musica',auto:'Automatico',full:'Completo',l15:'Più leggero',still:'Fermo',note:'Disegnare il cielo meno spesso lascia più tempo al suono su un computer o un telefono lento. Automatico lo disegna completo, a meno che questo dispositivo non abbia avuto bisogno del percorso del suono Stabile.'},
 zh:{h:'音乐播放时的星空',auto:'自动',full:'完整',l15:'较轻',still:'静止',note:'减少星空的绘制，能让较慢的电脑或手机把更多时间留给声音。自动模式会完整绘制，除非此设备需要了平稳的声音路径。'},
 ja:{h:'音楽を流している間の空',auto:'自動',full:'通常',l15:'軽め',still:'静止',note:'空を描く回数を減らすと、遅いパソコンやスマートフォンでも音に時間を回せます。自動では、この端末が安定の音の経路を必要としない限り、通常どおり描きます。'},
 vi:{h:'Bầu trời khi nhạc phát',auto:'Tự động',full:'Đầy đủ',l15:'Nhẹ hơn',still:'Đứng yên',note:'Vẽ bầu trời thưa hơn giúp máy tính hay điện thoại chậm có thêm thời gian cho âm thanh. Tự động sẽ vẽ đầy đủ, trừ khi thiết bị này cần đường âm thanh Ổn định.'},
 bg:{h:'Небето, докато свири музиката',auto:'Автоматично',full:'Пълно',l15:'По-леко',still:'Неподвижно',note:'Когато небето се рисува по-рядко, бавният компютър или телефон има повече време за звука. Автоматично го рисува пълно, освен ако това устройство е имало нужда от стабилния път на звука.'},
 pt:{h:'Céu enquanto a música toca',auto:'Automático',full:'Completo',l15:'Mais leve',still:'Parado',note:'Desenhar o céu menos vezes deixa mais tempo para o som num computador ou celular lento. Automático desenha completo, a menos que este aparelho tenha precisado do caminho do som Estável.'},
 nn:{h:'Himmelen medan musikken spelar',auto:'Automatisk',full:'Full',l15:'Lettare',still:'Stille',note:'Når himmelen blir teikna sjeldnare, får ei treg datamaskin eller ein treg telefon meir tid til lyden. Automatisk teiknar han fullt, med mindre denne eininga trong den stødige lydvegen.'},
 nb:{h:'Himmelen mens musikken spiller',auto:'Automatisk',full:'Full',l15:'Lettere',still:'Stille',note:'Når himmelen tegnes sjeldnere, får en treg datamaskin eller telefon mer tid til lyden. Automatisk tegner den fullt, med mindre denne enheten trengte den stødige lydveien.'}};
const PX=PATHT[cur]||PATHT.en,KX=SKYT[cur]||SKYT.en;
const pMode=()=>{const v=LS.get('mots.path');return v==='live'||v==='steady'?v:'auto'};
// what Automatic is doing now: the dial knows; elsewhere, what it decided last on this device
const pNow=()=>{try{if(window.MOTS&&MOTS.path&&MOTS.path()==='steady')return 'steady'}catch(e){}return LS.get('mots.path.auto')==='steady'&&LS.get('mots.path.bad')!=='1'?'steady':'live'};
const kMode=()=>{const v=LS.get('mots.draw');return v==='full'||v==='15'||v==='still'?v:v==='20'?'15':'auto'};
const kNow=()=>{try{if(window.MOTS&&MOTS.drawMode){const m=MOTS.drawMode();if(/^15/.test(m))return '15';if(/^still/.test(m))return 'still'}}catch(e){}return LS.get('mots.draw.auto')&&pNow()==='steady'?'15':'full'};
const KL={full:'full',15:'l15',still:'still'};
// the same page in another language folder (relative, so it works wherever the site is served), keeping its place
function relLang(c){const inL=cur!=='en';return (inL?'../':'')+(c==='en'?'':c+'/')+location.pathname.split('/').pop()+location.hash}
let opener=null;
function open(from){
  let el=$('hSheet');if(el)el.remove();
  opener=from||document.activeElement;
  const Q=Object.assign({},TQ,(window.MOTS&&MOTS.qualityText)||{}),cap=LS.get('mots.qcap'),q=qNow();
  const L=window.MOTS&&MOTS.lang;
  el=document.createElement('div');el.id='hSheet';el.className='mots-set';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-labelledby','hSheetT');
  el.innerHTML=`<div class="sh"><h2 id="hSheetT">${esc(T.settings)}</h2>
   <h3 class="x-expert">${esc(Q.q)}</h3><div class="qs x-expert" role="group" aria-label="${esc(Q.q)}">${['auto','min','eco','std','high'].map(k=>`<button type="button" data-q="${k}"${k==='auto'?' class="qa"':''} aria-pressed="${k==='auto'?qAuto():!qAuto()&&k===q}"${k!=='auto'&&cap&&QR[k]>QR[cap]?' disabled':''}>${esc(Q[k]||(k==='auto'?'Auto':k))}</button>`).join('')}</div>
   <p class="note x-expert" id="hSheetNote">${esc(qNote(Q,q))}</p>
   <h3>${esc(PX.h)}</h3><div class="ps" role="group" aria-label="${esc(PX.h)}">${['auto','live','steady'].map(k=>`<button type="button" data-p="${k}" aria-pressed="${pMode()===k}">${esc(PX[k])}</button>`).join('')}</div>
   <p class="note" id="hSheetPNote"></p>
   <h3>${esc(KX.h)}</h3><div class="ks" role="group" aria-label="${esc(KX.h)}">${['auto','full','15','still'].map(k=>`<button type="button" data-k="${k}" aria-pressed="${kMode()===k}">${esc(k==='auto'?KX.auto:KX[KL[k]])}</button>`).join('')}</div>
   <p class="note" id="hSheetKNote"></p>
   ${L&&L.list&&L.list.length>1?`<h3>${esc(T.lang)}</h3><div class="langs">${L.list.map(([c,n])=>`<a href="${esc(c===L.cur?'#':relLang(c))}" lang="${c}" data-l="${c}"${c===L.cur?' aria-current="true"':''}>${esc(n)}</a>`).join('')}</div>`:''}
   ${window.MOTS_COMPAT&&MOTS_COMPAT.open?`<button type="button" class="close schk">${esc(T.soundcheck||'Sound check')}</button>`:''}
   <button type="button" class="close">${esc(T.close)}</button></div>`;
  document.body.appendChild(el);
  const shut=()=>{el.remove();document.removeEventListener('keydown',key);try{if(opener&&opener.focus)opener.focus()}catch(e){}};
  const key=e=>{if(e.key==='Escape')shut()};document.addEventListener('keydown',key);
  el.addEventListener('click',e=>{if(e.target===el)shut()});el.querySelector('.close:not(.schk)').onclick=shut;
  /* (SET-SCHK, Martin 5 Dec: "I can't load sound check from that page. Shouldn't sound check be in settings?") the Sound check from Settings on every page */
  {const sc=el.querySelector('.schk');if(sc)sc.onclick=()=>{shut();try{MOTS_COMPAT.open()}catch(e){}}}
  const sync=()=>{const now=qNow(),au=qAuto();el.querySelectorAll('.qs button').forEach(x=>x.setAttribute('aria-pressed',String(au?x.dataset.q==='auto':x.dataset.q===now)));
    const n=$('hSheetNote');if(n)n.textContent=qNote(Q,now);
    // the path and the sky: which is chosen, and on Automatic what it is doing now ("Automatic (→ Steady)")
    const pm=pMode(),pn=pNow();el.querySelectorAll('.ps button').forEach(x=>{x.setAttribute('aria-pressed',String(x.dataset.p===pm));x.textContent=x.dataset.p==='auto'&&pm==='auto'?PX.auto+' (→ '+PX[pn]+')':PX[x.dataset.p]});
    const pnote=$('hSheetPNote');if(pnote)pnote.textContent=(PX.note[pm]||'')+' '+((pm==='auto'?pn:pm)!==pn?PX.next:'');
    const km=kMode(),kn=kNow();el.querySelectorAll('.ks button').forEach(x=>{x.setAttribute('aria-pressed',String(x.dataset.k===km));x.textContent=x.dataset.k==='auto'&&km==='auto'?KX.auto+' (→ '+KX[KL[kn]]+')':(x.dataset.k==='auto'?KX.auto:KX[KL[x.dataset.k]])});
    const knote=$('hSheetKNote');if(knote)knote.textContent=KX.note};
  el.querySelectorAll('.qs button').forEach(b=>b.onclick=()=>{const k=b.dataset.q;
    if(k==='auto'){if(window.MOTS&&MOTS.setAuto){try{MOTS.setAuto()}catch(e){}}else{try{localStorage.removeItem('mots.quality.manual');localStorage.removeItem('mots.quality')}catch(e){}}sync();return}
    LS.set('mots.quality.manual','1');
    if(window.MOTS&&MOTS.setQuality){try{MOTS.setQuality(k)}catch(e){}if(qNow()!==k)LS.set('mots.quality',k)}else LS.set('mots.quality',k);sync()});
  el.querySelectorAll('.ps button').forEach(b=>b.onclick=()=>{const k=b.dataset.p;
    if(window.MOTS&&MOTS.setPath){try{MOTS.setPath(k)}catch(e){}}else{try{if(k==='auto')localStorage.removeItem('mots.path');else localStorage.setItem('mots.path',k);if(k==='steady')localStorage.removeItem('mots.path.bad')}catch(e){}}sync()});
  el.querySelectorAll('.ks button').forEach(b=>b.onclick=()=>{const k=b.dataset.k;
    if(window.MOTS&&MOTS.setDraw){try{MOTS.setDraw(k)}catch(e){}}else{try{if(k==='auto')localStorage.removeItem('mots.draw');else localStorage.setItem('mots.draw',k)}catch(e){}}sync()});
  el.querySelectorAll('.langs a').forEach(a=>a.onclick=e=>{const c=a.dataset.l;LS.set('mots.lang',c);if(c===(L&&L.cur)){e.preventDefault();shut()}});
  sync();const f=el.querySelector('.qs button[aria-pressed="true"]')||el.querySelector('.ps button[aria-pressed="true"]');if(f&&f.offsetParent)f.focus();else if(f){const g=el.querySelector('.ps button[aria-pressed="true"]');if(g)g.focus()}
  return el;
}
window.MOTS=window.MOTS||{};MOTS.settings={open,T};
/* ---- the gear in every world's row (the site navigation's row; lang.js builds it, home_link.js and voice.js add to it) ---- */
function gear(){
  if(inFrame||/[?&](show(=1)?|homebg)\b/.test(location.search))return;
  document.querySelectorAll('nav.site.row4 > .main').forEach(main=>{if(main.querySelector('.mots-set-btn')||document.querySelector('.mots-set-btn[data-nav]'))return;
    const b=document.createElement('button');b.type='button';b.className='mots-set-btn';b.title=T.settingsSub?T.settings+': '+T.settingsSub:T.settings;b.setAttribute('aria-label',T.settings);b.setAttribute('aria-haspopup','dialog');
    b.innerHTML=GEAR+'<span class="l">'+esc(T.settings)+'</span>';b.onclick=()=>open(b);
    // (NAV-MENU) into the row's "⋯" menu, first
    if(window.MOTS&&MOTS.navAdd&&MOTS.navAdd(b,1))return;
    const st=main.querySelector('.strip');if(st)st.appendChild(b);else main.appendChild(b)});
}
const css=document.createElement('style');css.id='setCss';
css.textContent=`
nav.site.row4 .mots-set-btn{order:4;flex:none;display:inline-flex;align-items:center;justify-content:center;gap:.35em;min-width:var(--tap,2.75rem);height:var(--tap,2.75rem);padding:0 .8rem;border-radius:999px;border:1px solid var(--line-2,#3a4068);background:transparent;color:var(--bronze,#c9984f);font:inherit;font-size:.85rem;cursor:pointer;box-sizing:border-box}
nav.site.row4 .mots-set-btn:hover{border-color:var(--bronze,#c9984f);background:rgba(201,152,79,.12)}
.hud.tl nav.site.row4 .mots-set-btn{background:var(--glass,rgba(10,12,24,.78))}
@media (max-width:560px), (max-height:520px) and (orientation:landscape), (pointer:coarse) and (max-width:760px){nav.site.row4 .mots-set-btn .l{display:none}nav.site.row4 .mots-set-btn{padding:0;width:var(--tap,2.75rem)}}
nav.site.icons .mots-set-btn .l{display:none}nav.site.icons .mots-set-btn{padding:0;width:var(--tap,2.75rem)}
#hSheet.mots-set{position:fixed;inset:0;z-index:96;display:grid;place-items:end center;background:rgba(5,6,12,.72);padding:0;font-family:var(--f-body,"Alegreya Sans"),system-ui,sans-serif}
#hSheet.mots-set .sh{width:min(34rem,100%);max-height:88vh;overflow:auto;background:#0d1022;border:1px solid rgba(201,152,79,.55);border-bottom:0;border-radius:16px 16px 0 0;padding:18px 18px 22px;display:flex;flex-direction:column;gap:10px;box-shadow:0 -12px 40px rgba(0,0,0,.5);box-sizing:border-box;color:#e9e1cc;text-align:left}
@media (min-width:700px){#hSheet.mots-set{place-items:center}#hSheet.mots-set .sh{border-radius:16px;border-bottom:1px solid rgba(201,152,79,.55)}}
#hSheet.mots-set h2{margin:0;font:400 26px/1.2 var(--f-display,"GFS Didot"),Georgia,serif;color:#e9d093;letter-spacing:0;text-transform:none}
#hSheet.mots-set h3{margin:8px 0 0;font:600 13px/1.2 var(--f-body,"Alegreya Sans"),system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#aea791}
#hSheet.mots-set .qs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
#hSheet.mots-set .qs button,#hSheet.mots-set .close{min-height:var(--tap,2.75rem);border-radius:999px;border:1px solid #3a4068;background:transparent;color:#e9e1cc;cursor:pointer;padding:6px 8px;font:inherit;font-size:15px;line-height:1.15}
#hSheet.mots-set .qs button.qa{grid-column:1/-1}
#hSheet.mots-set .ps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
#hSheet.mots-set .ks{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
#hSheet.mots-set .ps button,#hSheet.mots-set .ks button{min-height:var(--tap,2.75rem);border-radius:999px;border:1px solid #3a4068;background:transparent;color:#e9e1cc;cursor:pointer;padding:6px 8px;font:inherit;font-size:15px;line-height:1.15}
#hSheet.mots-set .ps button[aria-pressed="true"],#hSheet.mots-set .ks button[aria-pressed="true"]{border-color:#e9d093;background:rgba(233,208,147,.14);color:#e9d093}
#hSheet.mots-set .ks button[data-k="auto"]{grid-column:1/-1}
#hSheet.mots-set .qs button[aria-pressed="true"]{border-color:#e9d093;background:rgba(233,208,147,.14);color:#e9d093}
#hSheet.mots-set .qs button:disabled{opacity:.4;cursor:default}
#hSheet.mots-set .note{margin:0;font-size:14px;line-height:1.4;color:#aea791}
#hSheet.mots-set .langs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px}
#hSheet.mots-set .langs a{display:flex;align-items:center;min-height:var(--tap,2.75rem);padding:0 10px;border-radius:8px;color:#e9e1cc;text-decoration:none}
#hSheet.mots-set .langs a:hover{background:#1d2140;color:#e9d093}#hSheet.mots-set .langs a[aria-current]{color:#e9d093}#hSheet.mots-set .langs a[aria-current]::after{content:" ✓"}
#hSheet.mots-set .close{margin-top:8px;border-color:#c9984f;color:#e9d093}
`;
(document.head||document.documentElement).appendChild(css);
// the shell builds the row as the page loads (and rebuilds parts of it): keep the gear in it
function start(){gear();setTimeout(gear,150);setTimeout(gear,800);setTimeout(gear,2500)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

/* ---------- Send feedback: an email to the maker, with a few details about the device that help put things right ----------
   Built into every page: mklang.py appends this file to lang_built.js (after the shell, What's new and voice commands).
   Where it shows: the site navigation's strip (after Tour and Talk, "✉ Feedback"), the "⋯" menu (phones),
   the help page (a line under its title, with its own button only where the strip has no Feedback pill, and an entry in its contents) and every page's footer; on the home page, its links row.
   The message: subject "Music of the Spheres feedback"; a prompt line in the visitor's language, a blank line, then the details:
   the page, the app's version (What's new version and the offline copy's name), the language, whether it runs as the Play app,
   the Sound check's repairs (mots.afix, mots.afix.lite, mots.nowl) and the browser's user agent. Nothing else about the visitor.
   (Martin 12 Nov) In the Play app (mots.play, ?playapp=1 or an android-app referrer) a Feedback button opens a small sheet: first "Leave
   feedback on Google Play" (the app's Play page, where testers send private feedback), then "Email the developer". On the website the
   button emails at once, with a small "or on Google Play (testers)" link beside it in the footer, the help page and the home page's links.
   The row's pill keeps its word on phones too (m: the short word for a phone).
   ---------- */
(()=>{
"use strict";
const TO='martin.hollingham+spheres@gmail.com',SUBJ='Music of the Spheres feedback';
// the app's page on Google Play: the Play Store app's own link first (market:), the web address if that does not open
// (10 Dec) the Kotlin app says which package it is (native_shell.js, mots.pkg): the new uk.newbroman.spheres or the old one
const PKG=(()=>{try{const p=sessionStorage.getItem('mots.pkg');if(/^[a-z][a-z0-9_.]+$/.test(p||''))return p}catch(e){}return'io.github.newbroman.spheres'})(),GP_WEB='https://play.google.com/store/apps/details?id='+PKG,GP_APP='market://details?id='+PKG;
// b: the button, s: its short word in the strip, tip: its tooltip, p: the first line of the email, h: the line on the help page
const FB={
 en:{b:'Send feedback',s:'Feedback',tip:'Email the maker of the app: ideas, problems, anything',p:'Your feedback (what you liked, what went wrong, ideas):',h:'Found a problem, or have an idea? Email me: the message includes a few details about your device that help me put things right.',m:'Feedback',gp:'Leave feedback on Google Play',gpHow:'On the app’s Play page, scroll down to “Send private feedback” (the feedback box).',em:'Email the developer',gpWeb:'or on Google Play (testers)',close:'Close'},
 pl:{b:'Wyślij opinię',s:'Opinia',tip:'Napisz do twórcy aplikacji: pomysły, problemy, cokolwiek',p:'Twoja opinia (co się podobało, co nie działało, pomysły):',h:'Masz problem albo pomysł? Napisz do mnie: wiadomość zawiera kilka informacji o urządzeniu, które pomagają mi coś naprawić.',m:'Opinia',gp:'Zostaw opinię w Google Play',gpHow:'Na stronie aplikacji w Google Play przewiń w dół do „Wyślij prywatną opinię” (pole na opinię).',em:'Napisz e-mail do twórcy',gpWeb:'lub w Google Play (testerzy)',close:'Zamknij'},
 cy:{b:'Anfon adborth',s:'Adborth',tip:'E-bostiwch wneuthurwr yr ap: syniadau, problemau, unrhyw beth',p:'Eich adborth (beth oeddech chi’n ei hoffi, beth aeth o’i le, syniadau):',h:'Wedi cael problem, neu â syniad? Anfonwch e-bost ataf: mae’r neges yn cynnwys ychydig o fanylion am eich dyfais sy’n fy helpu i drwsio pethau.',m:'Adborth',gp:'Gadael adborth ar Google Play',gpHow:'Ar dudalen Play yr ap, sgroliwch i lawr at “Anfon adborth preifat” (y blwch adborth).',em:'E-bostio’r datblygwr',gpWeb:'neu ar Google Play (profwyr)',close:'Cau'},
 de:{b:'Feedback senden',s:'Feedback',tip:'Schreib dem Macher der App: Ideen, Probleme, alles',p:'Dein Feedback (was dir gefiel, was schiefging, Ideen):',h:'Ein Problem gefunden oder eine Idee? Schreib mir: Die Nachricht enthält ein paar Angaben zu deinem Gerät, die mir beim Beheben helfen.',m:'Feedback',gp:'Feedback bei Google Play geben',gpHow:'Scrolle auf der Play-Seite der App nach unten zu „Privates Feedback senden“ (dem Feedback-Feld).',em:'Dem Entwickler mailen',gpWeb:'oder bei Google Play (Tester)',close:'Schließen'},
 es:{b:'Enviar comentarios',s:'Comentarios',tip:'Escribe al creador de la app: ideas, problemas, lo que sea',p:'Tus comentarios (qué te gustó, qué falló, ideas):',h:'¿Has encontrado un problema o tienes una idea? Escríbeme: el mensaje incluye unos datos de tu dispositivo que me ayudan a arreglarlo.',m:'Opinión',gp:'Dejar comentarios en Google Play',gpHow:'En la página de la app en Play, baja hasta «Enviar comentarios privados» (el cuadro de comentarios).',em:'Escribir al desarrollador',gpWeb:'o en Google Play (testers)',close:'Cerrar'},
 fr:{b:'Envoyer un avis',s:'Avis',tip:'Écrire au créateur de l’appli : idées, problèmes, tout',p:'Votre avis (ce qui vous a plu, ce qui n’a pas marché, vos idées) :',h:'Un problème, une idée ? Écrivez-moi : le message contient quelques détails sur votre appareil qui m’aident à corriger.',m:'Avis',gp:'Donner son avis sur Google Play',gpHow:'Sur la page Play de l’appli, faites défiler jusqu’à « Envoyer un avis privé » (la zone d’avis).',em:'Écrire au développeur',gpWeb:'ou sur Google Play (testeurs)',close:'Fermer'},
 it:{b:'Invia un parere',s:'Parere',tip:'Scrivi all’autore dell’app: idee, problemi, qualsiasi cosa',p:'Il tuo parere (cosa ti è piaciuto, cosa non ha funzionato, idee):',h:'Hai trovato un problema o hai un’idea? Scrivimi: il messaggio contiene alcuni dati sul tuo dispositivo che mi aiutano a sistemare le cose.',m:'Parere',gp:'Lascia un parere su Google Play',gpHow:'Nella pagina Play dell’app, scorri fino a «Invia feedback privato» (la casella del feedback).',em:'Scrivi allo sviluppatore',gpWeb:'oppure su Google Play (tester)',close:'Chiudi'},
 zh:{b:'发送反馈',s:'反馈',tip:'给应用作者发邮件：想法、问题，什么都行',p:'你的反馈（喜欢什么、哪里出了问题、有什么想法）：',h:'发现问题或有想法？请给我发邮件：邮件附有几条关于你设备的信息，帮助我修复问题。',m:'反馈',gp:'在 Google Play 上留下反馈',gpHow:'在应用的 Play 页面向下滚动到“发送私人反馈”（反馈框）。',em:'给开发者发邮件',gpWeb:'或在 Google Play 上（测试者）',close:'关闭'},
 ja:{b:'フィードバックを送る',s:'フィードバック',tip:'アプリの作者にメール：アイデア、不具合、なんでも',p:'ご意見（気に入った点、うまくいかなかった点、アイデア）：',h:'不具合やアイデアはメールでお知らせください。メールには修正に役立つ端末の情報が少し含まれます。',m:'ご意見',gp:'Google Play でフィードバック',gpHow:'アプリの Play ページを下へスクロールし、「非公開のフィードバックを送信」（フィードバック欄）へ。',em:'開発者にメール',gpWeb:'または Google Play で（テスター）',close:'閉じる'},
 vi:{b:'Gửi góp ý',s:'Góp ý',tip:'Gửi email cho tác giả ứng dụng: ý tưởng, lỗi, bất cứ điều gì',p:'Góp ý của bạn (điều bạn thích, điều gì bị lỗi, ý tưởng):',h:'Bạn gặp lỗi hay có ý tưởng? Hãy gửi email cho tôi: thư có kèm vài thông tin về thiết bị của bạn để giúp tôi sửa lỗi.',m:'Góp ý',gp:'Góp ý trên Google Play',gpHow:'Trên trang Play của ứng dụng, cuộn xuống “Gửi ý kiến phản hồi riêng tư” (ô góp ý).',em:'Gửi email cho nhà phát triển',gpWeb:'hoặc trên Google Play (người thử nghiệm)',close:'Đóng'},
 bg:{b:'Изпрати отзив',s:'Отзив',tip:'Пиши на автора на приложението: идеи, проблеми, каквото и да е',p:'Твоят отзив (какво ти хареса, какво не работи, идеи):',h:'Откри проблем или имаш идея? Пиши ми: писмото съдържа няколко данни за устройството ти, които ми помагат да оправя нещата.',m:'Отзив',gp:'Остави отзив в Google Play',gpHow:'В страницата на приложението в Play превърти надолу до „Изпращане на частен отзив“ (полето за отзив).',em:'Пиши на разработчика',gpWeb:'или в Google Play (тестери)',close:'Затвори'},
 pt:{b:'Enviar comentários',s:'Comentários',tip:'Escreva para o criador do app: ideias, problemas, qualquer coisa',p:'Seu comentário (do que você gostou, o que deu errado, ideias):',h:'Encontrou um problema ou tem uma ideia? Escreva para mim: a mensagem inclui alguns dados do seu aparelho que me ajudam a corrigir.',m:'Opinião',gp:'Deixar comentário no Google Play',gpHow:'Na página do app no Play, role até “Enviar feedback particular” (a caixa de feedback).',em:'Escrever para o desenvolvedor',gpWeb:'ou no Google Play (testadores)',close:'Fechar'},
 nb:{b:'Send tilbakemelding',s:'Tilbakemelding',tip:'Send e-post til den som lagde appen: ideer, problemer, hva som helst',p:'Din tilbakemelding (hva du likte, hva som gikk galt, ideer):',h:'Fant du et problem, eller har du en idé? Send meg en e-post: meldingen har med noen opplysninger om enheten din som hjelper meg å rette feil.',m:'Innspill',gp:'Gi tilbakemelding på Google Play',gpHow:'På appens side i Play, rull ned til «Send privat tilbakemelding» (tilbakemeldingsfeltet).',em:'Send e-post til utvikleren',gpWeb:'eller på Google Play (testere)',close:'Lukk'},
 nn:{b:'Send tilbakemelding',s:'Tilbakemelding',tip:'Send e-post til den som laga appen: idear, problem, kva som helst',p:'Tilbakemeldinga di (kva du likte, kva som gjekk gale, idear):',h:'Fann du eit problem, eller har du ein idé? Send meg ein e-post: meldinga har med nokre opplysningar om eininga di som hjelper meg å retta feil.',m:'Innspel',gp:'Gje tilbakemelding på Google Play',gpHow:'På sida til appen i Play, rull ned til «Send privat tilbakemelding» (tilbakemeldingsfeltet).',em:'Send e-post til utviklaren',gpWeb:'eller på Google Play (testarar)',close:'Lukk'}
};
const cur=(document.documentElement.lang||'en').slice(0,2);
const F=Object.assign({},FB.en,FB[cur]||{});
const ICON='✉︎';
const LSg=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const SSg=k=>{try{return sessionStorage.getItem(k)}catch(e){return null}};
// the page within the app, whichever language folder it is in
const PAGE=(()=>{const m=location.pathname.match(/([a-z]+)\.html$/),p=m?m[1]:'index';return p==='index'?'dial':p})();
let ver='';
const version=()=>{const w=(window.MOTS&&MOTS.whatsnew&&MOTS.whatsnew.version)||'?';return w+(ver?' · '+ver:'')};
// the offline copy's name (mots-<fingerprint>, from sw.js): the build the visitor actually has
function readVer(){try{if(window.caches&&caches.keys)caches.keys().then(ks=>{const v=ks.filter(k=>/^mots-/.test(k)&&k!=='mots-ext').sort().pop();if(v&&v!==ver){ver=v;refresh()}}).catch(()=>{})}catch(e){}}
const isPlay=()=>SSg('mots.play')==='1'||LSg('mots.play')==='1'||/[?&]playapp=1/.test(location.search)||/^android-app:/.test(document.referrer||'');
function body(){
  const play=isPlay();
  let inst=false;try{inst=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}catch(e){}
  const ck='afix '+(LSg('mots.afix')||'0')+', lite '+(LSg('mots.afix.lite')||'0')+', nowl '+(LSg('mots.nowl')||'0')+(LSg('mots.route')?', route '+LSg('mots.route'):'');
  return F.p+'\n\n-- \n'+[
    'Page: '+PAGE,
    'Version: '+version(),
    'Language: '+cur,
    'Play app: '+(play?'yes':'no')+(inst?' (installed)':''),
    'Sound check: '+ck,
    'Browser: '+navigator.userAgent].join('\n');
}
const href=()=>'mailto:'+TO+'?subject='+encodeURIComponent(SUBJ)+'&body='+encodeURIComponent(body());
function refresh(){document.querySelectorAll('a.mots-fb').forEach(a=>{a.href=href()})}
// one link, in a menu (the full words) or in the strip (the short word, the full words in its title)
function link(cls,short){const a=document.createElement('a');a.className='mots-fb '+cls;a.href=href();a.title=F.tip;a.dataset.guide='fb';
  if(short)a.setAttribute('aria-label',F.b);
  a.innerHTML='<span class="i" aria-hidden="true">'+ICON+'</span><span class="l">'+(short?F.s:F.b)+'</span>'+(short&&F.m&&F.m!==F.s?'<span class="m">'+F.m+'</span>':'');
  if(short&&F.m&&F.m!==F.s)a.classList.add('has-m');
  // the details may have changed since the page opened (a repair in the Sound check): fresh ones on every tap
  const upd=()=>{a.href=href()};a.addEventListener('pointerdown',upd);a.addEventListener('focus',upd);
  a.addEventListener('click',e=>{upd();const d=a.closest('details');if(d)setTimeout(()=>{d.open=false},0);
    // in the Play app: the choice of Google Play (first) or an email
    if(isPlay()&&!a.dataset.direct){e.preventDefault();sheet(a)}});
  return a}
// open the app's Play page: the Play Store app (market:) and, if the page is still showing a moment later, the web address
function toPlay(e){if(e){if(e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;e.preventDefault()}
  let left=false;const gone=()=>{left=true};addEventListener('pagehide',gone,{once:true});document.addEventListener('visibilitychange',gone,{once:true});addEventListener('blur',gone,{once:true});
  try{location.href=GP_APP}catch(x){}
  setTimeout(()=>{if(!left&&!document.hidden)try{location.href=GP_WEB}catch(x){}},1400)}
// the small "or on Google Play (testers)" link on the website
function gpLink(cls){const a=document.createElement('a');a.className='mots-gp '+(cls||'');a.href=GP_WEB;a.target='_blank';a.rel='noopener';a.textContent=F.gpWeb;a.dataset.direct='1';return a}
// the Play app's sheet: Google Play first, highlighted, with how to find the feedback box; then the email
function sheet(from){let el=document.getElementById('fbSheet');if(el)el.remove();
  el=document.createElement('div');el.id='fbSheet';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-labelledby','fbSheetT');
  el.innerHTML='<div class="sh"><h2 id="fbSheetT"></h2><a class="fb-opt gp"><b></b><small></small></a><a class="fb-opt em"><b></b><small></small></a><button type="button" class="close"></button></div>';
  el.querySelector('h2').textContent=F.b;
  const gp=el.querySelector('.gp'),em=el.querySelector('.em');gp.href=GP_WEB;gp.querySelector('b').textContent='▶ '+F.gp;gp.querySelector('small').textContent=F.gpHow;
  em.href=href();em.querySelector('b').textContent=ICON+' '+F.em;em.querySelector('small').textContent=F.tip;
  const shut=()=>{el.remove();document.removeEventListener('keydown',key);try{if(from&&from.focus)from.focus()}catch(x){}};
  const key=e=>{if(e.key==='Escape')shut()};document.addEventListener('keydown',key);
  gp.addEventListener('click',e=>{toPlay(e);setTimeout(shut,300)});em.addEventListener('click',()=>{em.href=href();setTimeout(shut,300)});
  el.addEventListener('click',e=>{if(e.target===el)shut()});const c=el.querySelector('.close');c.textContent=F.close;c.onclick=shut;
  document.body.appendChild(el);try{gp.focus()}catch(x){}return el}
function wire(){
  // the strip of the site navigation: after the tour and the talk (or, in the home redesign's row, after Help)
  // (NAV-MENU) in the row's "⋯" menu, last, where the page has it
  const NA=window.MOTS&&MOTS.navAdd;
  if(NA){if(!document.querySelector('.mots-fb[data-nav]')){const a=link('g-fb');delete a.dataset.guide;MOTS.navAdd(a,4)}}
  else document.querySelectorAll('nav.site .strip').forEach(s=>{if(!s.querySelector('.mots-fb')){const row=!!s.closest('nav.site.row4');s.appendChild(link(row?'fb-pill':'g-fb act',true))}});
  // the "⋯" menus (on a desktop the strip has it, so there it hides: CSS below)
  document.querySelectorAll('.mots-more .mmenu').forEach(m=>{if(NA&&!m.parentElement.classList.contains('home-more'))return;if(!m.querySelector('.mots-fb')){const a=link('g-fb');a.setAttribute('role','menuitem');m.appendChild(a)}});
  // the help page: a line under its title, and its contents
  const pill=()=>document.querySelector('nav.site .strip .mots-fb');
  if(PAGE==='help'){
    const lede=document.querySelector('header.top .lede');
    if(lede&&!document.getElementById('fbHelp')){const p=document.createElement('p');p.id='fbHelp';p.className='fb-help';const t=document.createElement('span');t.textContent=F.h+' ';p.append(t);if(!pill())p.append(link('fb-btn'));if(!isPlay())p.append(gpLink('gp-help'));lede.insertAdjacentElement('afterend',p)}
    // (Martin 30 Nov) one Feedback button: where the strip has its pill just below, the line keeps its words and the Play link, and the pill is the button
    const hb=document.querySelector('#fbHelp .fb-btn');if(hb&&pill())hb.remove();
    const ol=document.querySelector('nav.toc ol');if(ol&&!ol.querySelector('.fb-toc')){const li=document.createElement('li');li.className='fb-toc';const a=link('');a.removeAttribute('data-guide');a.textContent=F.b;li.appendChild(a);ol.appendChild(li)}
  }
  // the home page's links row
  const hl=document.querySelector('main.hm nav.links');if(hl&&!hl.querySelector('.mots-fb')){const a=link('');a.removeAttribute('data-guide');a.textContent=F.b;a.id='hFeedback';hl.appendChild(a);if(!isPlay()){const g=gpLink('gp-home');g.id='hFeedbackGp';hl.appendChild(g)}}
  // the footer: under What's new
  const f=document.getElementById('motsCopy');if(f&&!f.querySelector('.mots-fb')){const a=link('fb-foot');a.removeAttribute('data-guide');const br=document.createElement('br');
    const wn=f.querySelector('.wn-foot');if(wn&&wn.nextSibling)f.insertBefore(a,wn.nextSibling.nextSibling);else f.prepend(a);a.insertAdjacentElement('afterend',br);
    if(!isPlay())a.insertAdjacentElement('afterend',gpLink('gp-foot'))}
}
const css=document.createElement('style');css.id='fbCss';
css.textContent=`
nav.site .strip a.g-fb .i,.mots-more .mmenu > a.g-fb .i{color:var(--bronze,#c9984f);width:1.1em;text-align:center;font-family:system-ui,sans-serif}
nav.site .strip a.g-fb{border-left:1px solid var(--line-2,var(--line,#3a4068))}
@media not ((max-width:560px) or ((max-height:520px) and (orientation:landscape))){header.top.shell nav.site > .mots-more .mmenu > [data-guide="fb"]{display:none!important}}
@media not ((pointer:coarse) or (max-width:760px)){.hud.tr .mots-more .mmenu > [data-guide="fb"]{display:none!important}}
#motsCopy .fb-foot{display:inline-flex;align-items:center;gap:.4em;min-height:44px;padding:0 10px;color:var(--bronze,#c9984f);text-decoration:none;font-size:.95rem}
#motsCopy .fb-foot:hover{text-decoration:underline}
.fb-help{margin:.8rem 0 0;font-size:.95rem;line-height:1.5;color:var(--vellum-dim,#aea791)}
.fb-help .fb-btn{display:flex;width:-webkit-max-content;width:max-content;max-width:100%;align-items:center;gap:.45em;margin:.5rem 0 0;padding:.45rem 1rem;min-height:2.75rem;box-sizing:border-box;border:1px solid var(--bronze,#c9984f);border-radius:999px;color:#f3d9a4;text-decoration:none;background:rgba(201,152,79,.12);white-space:nowrap}
.fb-help .fb-btn:hover{background:rgba(201,152,79,.24)}
.toc li.fb-toc a::before,#tocSheet li.fb-toc a::before{content:"✉\\FE0E";font-family:system-ui,sans-serif}
nav.site.row4 .fb-pill{order:4;flex:none;display:inline-flex;align-items:center;justify-content:center;gap:.35em;min-width:var(--tap,2.75rem);height:var(--tap,2.75rem);padding:0 .8rem;border-radius:999px;border:1px solid var(--line-2,#3a4068);background:transparent;color:var(--bronze,#c9984f);text-decoration:none;font-size:.85rem;box-sizing:border-box}
nav.site.row4 .fb-pill:hover{border-color:var(--bronze,#c9984f);background:rgba(201,152,79,.12)}
.hud.tl nav.site.row4 .fb-pill{background:var(--glass,rgba(10,12,24,.78))}
nav.site.row4 .fb-pill{order:5;border-color:var(--bronze,#c9984f);color:#f3d9a4;background:rgba(201,152,79,.1);font-weight:600;white-space:nowrap}nav.site.row4 .fb-pill .m{display:none}
/* (Martin 12 Nov) on a phone the pill keeps a word (its short phone word, m), the row closing up around it; then it drops the envelope and keeps the word (fb-word); only when even that cannot fit does it fall back to the icon (fb-icon, set by fit() below) */
@media (max-width:560px), (max-height:520px) and (orientation:landscape), (pointer:coarse) and (max-width:760px){nav.site.row4 > .main{gap:.4rem}nav.site.row4 .fb-pill{padding:0 .6rem;font-size:.8rem;gap:.3em}nav.site.row4 .fb-pill .m{display:inline}nav.site.row4 .fb-pill.has-m .l{display:none}}
nav.site.row4.fb-tight > .main{gap:.25rem}nav.site.row4.fb-tight .fb-pill{padding:0 .45rem;font-size:.75rem;height:2.5rem}
nav.site.row4.fb-tight .mots-home,nav.site.row4.fb-tight .vcBtn,nav.site.row4.fb-tight .mots-star,nav.site.row4.fb-tight .mots-help,nav.site.row4.fb-tight .mots-set-btn{width:2.5rem;min-width:2.5rem;height:2.5rem;min-height:2.5rem;padding:0}
nav.site.row4.fb-word .fb-pill .i{display:none}nav.site.row4.fb-word .fb-pill{padding:0 .5rem}
nav.site.row4.fb-icon .fb-pill .l,nav.site.row4.fb-icon .fb-pill .m{display:none}nav.site.row4.fb-icon .fb-pill{padding:0;width:var(--tap,2.75rem)}
a.mots-gp{color:var(--vellum-dim,#aea791);font-size:max(12px,.85em);text-decoration:underline;text-underline-offset:2px}a.mots-gp:hover{color:var(--bronze,#c9984f)}
#motsCopy .gp-foot{display:inline-flex;align-items:center;min-height:44px;padding:0 6px}.fb-help .gp-help{display:inline-block;margin:.45rem 0 0 .2rem}main.hm nav.links a.gp-home{font-size:.85em;opacity:.85}
#fbSheet{position:fixed;inset:0;z-index:97;display:grid;place-items:end center;background:rgba(5,6,12,.72);font-family:var(--f-body,"Alegreya Sans"),system-ui,sans-serif}
#fbSheet .sh{width:min(32rem,100%);box-sizing:border-box;background:#0d1022;border:1px solid rgba(201,152,79,.55);border-bottom:0;border-radius:16px 16px 0 0;padding:18px 18px 22px;display:flex;flex-direction:column;gap:10px;color:#e9e1cc;box-shadow:0 -12px 40px rgba(0,0,0,.5)}
@media (min-width:700px){#fbSheet{place-items:center}#fbSheet .sh{border-radius:16px;border-bottom:1px solid rgba(201,152,79,.55)}}
#fbSheet h2{margin:0 0 4px;font:400 24px/1.2 var(--f-display,"GFS Didot"),Georgia,serif;color:#e9d093}
#fbSheet .fb-opt{display:flex;flex-direction:column;gap:4px;padding:12px 14px;min-height:44px;border-radius:12px;border:1px solid #3a4068;color:#e9e1cc;text-decoration:none}
#fbSheet .fb-opt b{font-size:17px;font-weight:600}#fbSheet .fb-opt small{font-size:14px;line-height:1.35;color:#aea791}
#fbSheet .fb-opt.gp{border-color:#e9d093;background:rgba(233,208,147,.12)}#fbSheet .fb-opt.gp b{color:#f3d9a4}#fbSheet .fb-opt:hover{background:rgba(201,152,79,.2)}
#fbSheet .close{margin-top:6px;min-height:44px;border-radius:999px;border:1px solid #c9984f;background:transparent;color:#e9d093;font:inherit;font-size:15px;cursor:pointer}
`;
document.head.appendChild(css);
// the row on a phone: when the pill with its word would push the row past the screen, close the row up, then show only the icon
function fit(){document.querySelectorAll('nav.site.row4').forEach(n=>{const m=n.querySelector(':scope > .main');if(!m)return;n.classList.remove('fb-tight','fb-word','fb-icon');
  const over=()=>m.scrollWidth-m.clientWidth>1||m.getBoundingClientRect().right>innerWidth+1;if(over())n.classList.add('fb-tight');if(over())n.classList.add('fb-word');if(over()){n.classList.remove('fb-word');n.classList.add('fb-icon')}})}
addEventListener('resize',()=>fit());if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
function start(){wire();readVer();fit();setTimeout(fit,900);setTimeout(fit,2600);
  // the shell rebuilds its menus as the layout changes: keep the entry in them
  setTimeout(wire,150);setTimeout(wire,800);setTimeout(()=>{wire();readVer()},2500)}
window.MOTS=window.MOTS||{};MOTS.feedback={href,body,to:TO,subject:SUBJ,sheet,isPlay,play:GP_WEB};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

/* ---------- (BEGINNER, Martin 26 Nov) the parts a beginner does not get: the Synthesiser, Meditate, the Weather's Song and the Flight ----------
   Built into every page with the shell (mklang.py appends it to lang_built.js). At Beginner (window.MOTS_LEVEL, features.json) those parts
   are not offered (no home card, no tour step, no What's new); opened by their address anyway, the page shows a short note over itself
   ("This part is for Intermediate and Advanced. Change level on the home page") with the way home; it opens as before at the other
   levels, inside the Talk (?show) and in a frame. On the help page their cards in "The four ways to listen" are left out. */
(()=>{
"use strict";
const W=window,LV=W.MOTS_LEVEL;if(LV!=='beginner')return;
let inFrame=false;try{inFrame=W.top!==W.self}catch(e){inFrame=true}
if(inFrame||/[?&](show(=1)?|homebg)(&|$)/.test(location.search))return;
const BW={
 en:{note:'This part is for Intermediate and Advanced.',link:'Change level on the home page'},
 pl:{note:'Ta część jest dla poziomów Średni i Zaawansowany.',link:'Zmień poziom na stronie startowej'},
 cy:{note:'Mae’r rhan hon ar gyfer y lefelau Canolradd ac Uwch.',link:'Newidiwch y lefel ar y dudalen gartref'},
 de:{note:'Dieser Teil ist für die Stufen Fortgeschritten und Profi.',link:'Stufe auf der Startseite ändern'},
 es:{note:'Esta parte es para los niveles Intermedio y Avanzado.',link:'Cambia de nivel en la página de inicio'},
 fr:{note:'Cette partie est pour les niveaux Intermédiaire et Avancé.',link:'Changez de niveau sur la page d’accueil'},
 it:{note:'Questa parte è per i livelli Intermedio e Avanzato.',link:'Cambia livello nella pagina iniziale'},
 zh:{note:'这一部分适用于“进阶”和“高级”级别。',link:'在首页更改级别'},
 ja:{note:'この部分は「中級」と「上級」向けです。',link:'ホームページでレベルを変更'},
 vi:{note:'Phần này dành cho cấp độ Trung cấp và Nâng cao.',link:'Đổi cấp độ ở trang chủ'},
 bg:{note:'Тази част е за нивата „Среден“ и „Напреднал“.',link:'Смени нивото на началната страница'},
 pt:{note:'Esta parte é para os níveis Intermediário e Avançado.',link:'Mude o nível na página inicial'},
 nn:{note:'Denne delen er for nivåa Middels og Avansert.',link:'Byt nivå på heimesida'},
 nb:{note:'Denne delen er for nivåene Middels og Avansert.',link:'Bytt nivå på hjemmesiden'}};
const cur=(document.documentElement.lang||'en').slice(0,2),T=Object.assign({},BW.en,BW[cur]||{});
const file=(location.pathname.match(/([a-z]+)\.html$/)||[])[1]||'index';
const OFF={flight:1,synth:1,meditate:1,weather:1};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ready=f=>{if(document.body)f();else document.addEventListener('DOMContentLoaded',f)};
if(OFF[file]){
  const st=document.createElement('style');st.id='begNoteCss';
  st.textContent=`#begNote{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:16px;background:radial-gradient(ellipse at 50% 45%,rgba(9,11,24,.92),rgba(5,6,12,.98));color:#e9e1cc;font:18px/1.5 "Alegreya Sans",system-ui,sans-serif}
#begNote .bn{max-width:min(28rem,100%);display:flex;flex-direction:column;align-items:center;gap:18px;text-align:center;padding:24px 22px;border:1px solid rgba(201,152,79,.55);border-radius:14px;background:#0d1022;box-shadow:0 20px 70px rgba(0,0,0,.6)}
#begNote p{margin:0}
#begNote a{display:inline-flex;align-items:center;gap:.5em;min-height:44px;padding:0 1.2rem;border-radius:999px;border:1px solid #c9984f;background:rgba(201,152,79,.14);color:#f3d9a4;text-decoration:none;font-weight:600}
#begNote a:hover,#begNote a:focus-visible{background:rgba(201,152,79,.28)}
html.beg-off,html.beg-off body{overflow:hidden!important}`;
  (document.head||document.documentElement).appendChild(st);
  document.documentElement.classList.add('beg-off');
  const show=()=>{if(document.getElementById('begNote'))return;const d=document.createElement('div');d.id='begNote';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-labelledby','begNoteT');
    d.innerHTML=`<div class="bn"><p id="begNoteT">${esc(T.note)}</p><a href="home.html">⌂ ${esc(T.link)}</a></div>`;
    document.body.appendChild(d);const a=d.querySelector('a');try{a.focus()}catch(e){}
    // nothing behind it starts: a tap or a key that would reach the page is kept here
    ['click','pointerdown','touchstart','keydown'].forEach(t=>document.addEventListener(t,e=>{if(!d.contains(e.target)){e.stopPropagation();e.preventDefault()}},true));
    d.addEventListener('keydown',e=>e.stopPropagation());
    // the page's own covers (the welcome tour, "Tap to play") would sit under the note anyway; keep them quiet
    W.MOTS_BEG_OFF=true};
  ready(show);
}
// the help page: the cards of those parts in "The four ways to listen"
if(file==='help')ready(()=>{const box=document.querySelector('#pages .cards');if(!box)return;
  box.querySelectorAll('.card').forEach(c=>{if(c.id==='wx-card'||c.querySelector('a[href*="flight.html"],a[href*="synth.html"],a[href*="meditate.html"],a[href*="weather.html"]'))c.hidden=true})});
})();
/*LANG-END*/
