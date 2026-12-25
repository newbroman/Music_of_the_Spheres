/*LVPRE-START*/window.MOTS_LEVELS={"beginner":{"today":false,"thinkers":true,"world":true,"flight":false,"galaxy":false,"localgroup":false,"dance":true,"stage":false,"meditate":false,"weather":false,"synth":false,"talk":true,"expert":false,"blackholes":false,"cmb":false,"_worlds":["babylon","egypt","lu","bharata","ikhwan","slavic","welsh","maya","norse","sarngadeva","nguyentrai","java","dogon"],"_level":"beginner"},"intermediate":{"today":true,"thinkers":true,"world":true,"flight":true,"galaxy":false,"localgroup":false,"dance":true,"stage":true,"meditate":true,"weather":true,"synth":false,"talk":true,"expert":false,"blackholes":false,"cmb":false,"_worlds":["babylon","egypt","lu","bharata","ikhwan","slavic","welsh","maya","norse","sarngadeva","nguyentrai","java","dogon"],"_level":"intermediate"},"advanced":{"today":true,"thinkers":true,"world":true,"flight":true,"galaxy":true,"localgroup":true,"dance":true,"stage":true,"meditate":true,"weather":true,"synth":true,"talk":true,"expert":true,"blackholes":true,"cmb":true,"_worlds":["babylon","egypt","lu","bharata","ikhwan","slavic","welsh","maya","norse","sarngadeva","nguyentrai","java","dogon"],"_level":"advanced"}};(function(){var l=null;try{l=localStorage.getItem("mots.level")}catch(e){}if(!window.MOTS_LEVELS[l])l="beginner";window.MOTS_LEVEL=l;window.MOTS_FEATURES=window.MOTS_LEVELS[l];try{document.documentElement.classList.add("lv-"+l);var st=document.createElement("style");st.textContent="html:not(.lv-advanced) .x-expert{display:none!important}";(document.head||document.documentElement).appendChild(st)}catch(e){}})();
/* (BEGINNER, Martin 26 Nov) the Beginner level also simplifies the menus of the dial and of Dance.
   The first script of those two pages: release.sh puts it, after the level picker (features.py js()), into their LVPRE block
   (master/music-of-the-spheres.html, dance_body.html). Plain ES5: it runs before compat.js has anything to repair.
   At Beginner (and not in the Talk, ?show) it
   - marks the page html.beg and html.beg-dial / html.beg-dance (the rules below hide what a beginner does not get; the dial's own code
     reads html.beg-dial to listen from Earth facing the Sun on Today; home_link.js leaves out the deep-link keys a beginner cannot set);
   - keeps the settings of the hidden controls out of reach: those localStorage keys read as unset (each control's default) and what is
     written to them stays in this page, so the Intermediate and Advanced settings come back unchanged when the level is switched back.
   Dial at Beginner: the transport and Speed, Volume, the chooser of heavens, and Voices (Instruments, Human choir, Both); Record, the
   Talk, Voice control and the Sound check stay in the menu. Dance at Beginner: Play, the styles, Tempo and Volume (and Record). */
(function(){try{
  var W=window,H=document.documentElement;
  if(W.MOTS_LEVEL!=='beginner'||/[?&]show(=1)?(&|$)/.test(location.search))return;
  var page=/dance\.html$/.test(location.pathname)?'dance':'dial';
  H.className+=' beg beg-'+page;
  var KEYS={
    // the dial: Heard from / As they wrote it, the heaven's own time, Gods' voices / spectral lines, the light channels, Sky / Score,
    // the constellations, the Mixer and its sends, Kepler's / Eriugena's / Ptolemy's choices, the carols' options
    dial:['mots.interp','mots.ownSky','mots.lines','mots.lines.true','mots.light.colour','mots.light.heat','mots.light.radio','mots.floor',
      'mots.con','mots.con.figs','mots.dial.mix','mots.beats.sends','mots.kepModern','mots.eriExt','mots.ptDia','mots.ptChr','mots.xc.sky','mots.xc.moon'],
    // Dance: the band's levels, the Sky mix, the party mix, the vocals' mode and synth level, the backdrop, Sky / Score, the quiz
    dance:['mots.mixvol','mots.mix','mots.mixpop','mots.party','mots.vocals2','mots.vocsynth','mots.dance.bg','mots.floor','mots.game.hard']}[page];
  var SP=W.Storage&&Storage.prototype;
  if(SP){var g=SP.getItem,s=SP.setItem,r=SP.removeItem,mem={};
    var mine=function(st,k){try{return st===W.localStorage&&KEYS.indexOf(String(k))>=0}catch(e){return false}};
    SP.getItem=function(k){return mine(this,k)?(Object.prototype.hasOwnProperty.call(mem,k)?mem[k]:null):g.apply(this,arguments)};
    SP.setItem=function(k,v){if(mine(this,k)){mem[k]=String(v);return}return s.apply(this,arguments)};
    SP.removeItem=function(k){if(mine(this,k)){delete mem[k];return}return r.apply(this,arguments)}}
  W.MOTS_BEG={page:page,keys:KEYS};
  var css=page==='dial'?
    // the viewpoint (Listening post), the Harmony settings but Volume, the dwarf planets' mode and the gods' greetings, the Choir's groups and
    // roster, the spectral lines and the light channels, the zoom and sky chips, the zodiac keys, Sky / Score, Listen; on a body's card the
    // system, "Listen from here", "Face toward" and the spectrum; on a heaven's card its own time, Heard from / As they wrote it, the
    // thinkers' and the carols' options, and the link to the Weather's map; the Stage, the score writer and the ringtone (the Mixer and the
    // quality row are Advanced already)
    '.today-only:not(.canon),#linesCtl,#lightCtl,.beg-x,#floorSw,#lsChip,#listenBtn,#listenLink,#stageBtn,#scoreBtn,#ringBtn,'+
    '#sysBtn,#hereBtn,#faceBtn,#info [data-bs],#info .skyLink,#info .ownsw,#info .interp,#kepSeg,#kepSeg+p.small,#eriSeg,#eriSeg+p.small,'+
    '.ptsh,.ptsh+p.small,#boeSeg,#info .xmch'
    :
    // the Modes and Mixer tabs, the party mix, the quiz and the Sky mix, Sky speed, the backdrop, Sky / Score, the band (the mixer), the
    // Euclid sky, the Stage, the score writer and the ringtone
    '.drw-t-modes,.drw-t-mix,.partygrp,#partyBtn,#gameBtn,#mixOneBtn,#modeHint,#quizBox,.beg-x,.bgsel,#floorSw,#skyBar,#stageBtn,#scoreBtn,#ringBtn';
  var st=document.createElement('style');st.id='begCss';
  st.textContent=css.split(',').map(function(x){return 'html.beg-'+page+' '+x}).join(',')+'{display:none!important}'+
    // Dance: Record alone in its tool strip is a pill of its own size, not a full-width tile
    (page==='dance'?'html.beg-dance .deck .tools{display:inline-flex;flex:0 0 auto;border-radius:999px}html.beg-dance .deck .tools button{flex-direction:row;gap:.4rem;padding:0 1rem;min-height:var(--tap)}html.beg-dance .deck .tools button::after{font-size:.85rem;letter-spacing:.02em}':'');
  (document.head||H).appendChild(st);
  // fields with no id of their own: the dial's Temple echo; Dance's Sky speed and the band's card
  var tag=function(){var x=[['verb','.field'],['dpb','.field'],['mix','section']];
    for(var i=0;i<x.length;i++){var e=document.getElementById(x[i][0]);if(!e||!e.closest)continue;if(x[i][0]==='mix'&&page!=='dance')continue;
      var f=e.closest(x[i][1]);if(f&&(' '+f.className+' ').indexOf(' beg-x ')<0)f.className+=' beg-x'}};
  tag();if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',tag);
}catch(e){}})();
/*LVPRE-END*/