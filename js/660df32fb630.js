(() => {
  "use strict";
  const MOTS = window.MOTS = window.MOTS || {};
  const LANG = (document.documentElement.lang || "en").slice(0, 2);
  const TXT = {
    en: { sky: "Sky", view: "View", nostart: "Press Play: the score is written as the music plays.", by: "the planets, via Music of the Spheres", score: "Score", btn: "Write score", stop: "Stop", writing: "Writing the score", show: "Show the score", hide: "Hide the score", midi: "Save MIDI file", xml: "Save MusicXML", close: "Close", done: "Your score", bars: "bars", notes: "notes", start: "Start the sound first, then write the score.", tip: "MusicXML opens in MuseScore, Sibelius or Dorico; the MIDI file in any sequencer. One staff per god, with the tempo, the time signature and the key of the Sun’s sign.", loading: "Loading the notation…", nolib: "The notation could not be drawn (offline?). The score is still being written and can be saved.", empty: "Nothing has sounded yet.", key: "Key", drums: "drums", other: "The others", moons: "Jupiter’s moons", title: "Music of the Spheres" },
    pl: { sky: "Niebo", view: "Widok", nostart: "Naciśnij Graj: partytura zapisuje się, gdy gra muzyka.", by: "planety, przez Muzykę sfer", score: "Partytura", btn: "Zapisz partyturę", stop: "Stop", writing: "Zapisuję partyturę", show: "Pokaż partyturę", hide: "Ukryj partyturę", midi: "Zapisz plik MIDI", xml: "Zapisz MusicXML", close: "Zamknij", done: "Twoja partytura", bars: "taktów", notes: "nut", start: "Najpierw włącz dźwięk, potem zapisuj partyturę.", tip: "MusicXML otwiera się w MuseScore, Sibeliusie lub Dorico; plik MIDI w każdym sekwencerze. Jedna pięciolinia na boga, z tempem, metrum i tonacją znaku Słońca.", loading: "Wczytuję notację…", nolib: "Nie udało się narysować nut (brak sieci?). Partytura jest nadal zapisywana i można ją zachować.", empty: "Nic jeszcze nie zabrzmiało.", key: "Tonacja", drums: "perkusja", other: "Pozostali", moons: "Księżyce Jowisza", title: "Muzyka sfer" },
    cy: { sky: "Awyr", view: "Golwg", nostart: "Pwyswch Chwarae: ysgrifennir y sgôr wrth i’r gerddoriaeth chwarae.", by: "y planedau, drwy Gerddoriaeth y Sfferau", score: "Sgôr", btn: "Ysgrifennu sgôr", stop: "Stopio", writing: "Yn ysgrifennu’r sgôr", show: "Dangos y sgôr", hide: "Cuddio’r sgôr", midi: "Cadw ffeil MIDI", xml: "Cadw MusicXML", close: "Cau", done: "Eich sgôr", bars: "bar", notes: "nodyn", start: "Dechreuwch y sain yn gyntaf, yna ysgrifennwch y sgôr.", tip: "Mae MusicXML yn agor yn MuseScore, Sibelius neu Dorico; y ffeil MIDI mewn unrhyw ddilyniannydd. Un erwydd i bob duw, gyda’r tempo, yr arwydd amser a chywair arwydd yr Haul.", loading: "Yn llwytho’r nodiant…", nolib: "Ni ellid tynnu’r nodiant (all-lein?). Mae’r sgôr yn dal i gael ei hysgrifennu a gellir ei chadw.", empty: "Nid oes dim wedi seinio eto.", key: "Cywair", drums: "drymiau", other: "Y lleill", moons: "Lleuadau Iau", title: "Cerddoriaeth y Sfferau" },
    de: { sky: "Himmel", view: "Ansicht", nostart: "Auf Abspielen drücken: die Partitur entsteht, während die Musik spielt.", by: "die Planeten, durch Musik der Sphären", score: "Partitur", btn: "Partitur schreiben", stop: "Stopp", writing: "Partitur wird geschrieben", show: "Partitur zeigen", hide: "Partitur ausblenden", midi: "MIDI-Datei speichern", xml: "MusicXML speichern", close: "Schließen", done: "Ihre Partitur", bars: "Takte", notes: "Noten", start: "Erst den Klang starten, dann die Partitur schreiben.", tip: "MusicXML öffnet sich in MuseScore, Sibelius oder Dorico; die MIDI-Datei in jedem Sequenzer. Ein System je Gott, mit Tempo, Taktart und der Tonart des Sonnenzeichens.", loading: "Notation wird geladen…", nolib: "Die Notation konnte nicht gezeichnet werden (offline?). Die Partitur wird weiter geschrieben und kann gespeichert werden.", empty: "Noch hat nichts geklungen.", key: "Tonart", drums: "Schlagzeug", other: "Die anderen", moons: "Jupiters Monde", title: "Musik der Sphären" },
    es: { sky: "Cielo", view: "Vista", nostart: "Pulsa Reproducir: la partitura se escribe mientras suena la música.", by: "los planetas, a través de La música de las esferas", score: "Partitura", btn: "Escribir partitura", stop: "Detener", writing: "Escribiendo la partitura", show: "Mostrar la partitura", hide: "Ocultar la partitura", midi: "Guardar archivo MIDI", xml: "Guardar MusicXML", close: "Cerrar", done: "Tu partitura", bars: "compases", notes: "notas", start: "Inicia primero el sonido y luego escribe la partitura.", tip: "MusicXML se abre en MuseScore, Sibelius o Dorico; el archivo MIDI en cualquier secuenciador. Un pentagrama por dios, con el tempo, el compás y la tonalidad del signo del Sol.", loading: "Cargando la notación…", nolib: "No se pudo dibujar la notación (¿sin conexión?). La partitura se sigue escribiendo y se puede guardar.", empty: "Todavía no ha sonado nada.", key: "Tonalidad", drums: "percusión", other: "Los demás", moons: "Lunas de Júpiter", title: "La música de las esferas" },
    fr: { sky: "Ciel", view: "Vue", nostart: "Appuyez sur Jouer : la partition s’écrit pendant que la musique joue.", by: "les planètes, par La Musique des sphères", score: "Partition", btn: "Écrire la partition", stop: "Arrêter", writing: "Écriture de la partition", show: "Afficher la partition", hide: "Masquer la partition", midi: "Enregistrer le fichier MIDI", xml: "Enregistrer le MusicXML", close: "Fermer", done: "Votre partition", bars: "mesures", notes: "notes", start: "Lancez d’abord le son, puis écrivez la partition.", tip: "Le MusicXML s’ouvre dans MuseScore, Sibelius ou Dorico ; le fichier MIDI dans tout séquenceur. Une portée par dieu, avec le tempo, la mesure et la tonalité du signe du Soleil.", loading: "Chargement de la notation…", nolib: "La notation n’a pas pu être dessinée (hors ligne ?). La partition continue de s’écrire et peut être enregistrée.", empty: "Rien n’a encore sonné.", key: "Tonalité", drums: "percussions", other: "Les autres", moons: "Lunes de Jupiter", title: "La Musique des sphères" },
    it: { sky: "Cielo", view: "Vista", nostart: "Premi Suona: la partitura si scrive mentre la musica suona.", by: "i pianeti, tramite La musica delle sfere", score: "Partitura", btn: "Scrivi partitura", stop: "Ferma", writing: "Scrivo la partitura", show: "Mostra la partitura", hide: "Nascondi la partitura", midi: "Salva file MIDI", xml: "Salva MusicXML", close: "Chiudi", done: "La tua partitura", bars: "battute", notes: "note", start: "Avvia prima il suono, poi scrivi la partitura.", tip: "Il MusicXML si apre in MuseScore, Sibelius o Dorico; il file MIDI in qualsiasi sequencer. Un pentagramma per dio, con il tempo, il metro e la tonalità del segno del Sole.", loading: "Carico la notazione…", nolib: "Non è stato possibile disegnare la notazione (offline?). La partitura continua a essere scritta e si può salvare.", empty: "Non ha ancora suonato nulla.", key: "Tonalità", drums: "percussioni", other: "Gli altri", moons: "Lune di Giove", title: "La musica delle sfere" },
    zh: { sky: "天空", view: "视图", nostart: "按下播放：乐谱会随着音乐的播放而写出。", by: "行星，经由天球音乐", score: "乐谱", btn: "记谱", stop: "停止", writing: "正在记谱", show: "显示乐谱", hide: "隐藏乐谱", midi: "保存 MIDI 文件", xml: "保存 MusicXML", close: "关闭", done: "你的乐谱", bars: "小节", notes: "音符", start: "请先开始声音，再记谱。", tip: "MusicXML 可在 MuseScore、Sibelius 或 Dorico 中打开；MIDI 文件可在任何音序器中打开。每位神一行谱表，含速度、拍号和太阳星座的调。", loading: "正在加载记谱……", nolib: "无法绘制乐谱（离线？）。乐谱仍在记录，可以保存。", empty: "还没有声音。", key: "调", drums: "打击乐", other: "其他", moons: "木星的卫星", title: "天球音乐" },
    ja: { sky: "空", view: "表示", nostart: "再生を押してください。音楽が鳴ると楽譜が書かれていきます。", by: "惑星たち、天球の音楽を通して", score: "楽譜", btn: "楽譜を書く", stop: "停止", writing: "楽譜を書いています", show: "楽譜を表示", hide: "楽譜を隠す", midi: "MIDI ファイルを保存", xml: "MusicXML を保存", close: "閉じる", done: "あなたの楽譜", bars: "小節", notes: "音符", start: "先に音を始めてから、楽譜を書いてください。", tip: "MusicXML は MuseScore、Sibelius、Dorico で開けます。MIDI ファイルはどのシーケンサーでも。神ごとに一段の五線で、テンポ、拍子、太陽の星座の調つき。", loading: "記譜を読み込んでいます…", nolib: "楽譜を描けませんでした（オフライン？）。楽譜の記録は続いており、保存できます。", empty: "まだ何も鳴っていません。", key: "調", drums: "打楽器", other: "その他", moons: "木星の衛星", title: "天球の音楽" },
    vi: { sky: "Bầu trời", view: "Hiển thị", nostart: "Nhấn Phát: bản nhạc được viết ra khi nhạc vang lên.", by: "các hành tinh, qua Nhạc của các thiên cầu", score: "Bản nhạc", btn: "Viết bản nhạc", stop: "Dừng", writing: "Đang viết bản nhạc", show: "Hiện bản nhạc", hide: "Ẩn bản nhạc", midi: "Lưu tệp MIDI", xml: "Lưu MusicXML", close: "Đóng", done: "Bản nhạc của bạn", bars: "ô nhịp", notes: "nốt", start: "Hãy bắt đầu âm thanh trước, rồi mới viết bản nhạc.", tip: "MusicXML mở được trong MuseScore, Sibelius hoặc Dorico; tệp MIDI mở trong mọi trình sequencer. Mỗi vị thần một khuông nhạc, kèm nhịp độ, số chỉ nhịp và giọng của cung Mặt Trời.", loading: "Đang tải phần ký âm…", nolib: "Không vẽ được bản ký âm (ngoại tuyến?). Bản nhạc vẫn đang được viết và có thể lưu lại.", empty: "Chưa có gì vang lên.", key: "Giọng", drums: "bộ gõ", other: "Những vị khác", moons: "Các mặt trăng của sao Mộc", title: "Nhạc của các thiên cầu" },
    bg: { sky: "Небе", view: "Изглед", nostart: "Натисни „Пусни“: партитурата се записва, докато музиката свири.", by: "планетите, чрез „Музиката на сферите“", score: "Партитура", btn: "Запиши партитура", stop: "Спри", writing: "Партитурата се записва", show: "Покажи партитурата", hide: "Скрий партитурата", midi: "Запази MIDI файл", xml: "Запази MusicXML", close: "Затвори", done: "Твоята партитура", bars: "такта", notes: "ноти", start: "Първо пусни звука, после запиши партитурата.", tip: "MusicXML се отваря в MuseScore, Sibelius или Dorico; MIDI файлът – във всеки секвенсер. По един нотоносец за всеки бог, с темпото, размера и тоналността на зодиакалния знак на Слънцето.", loading: "Нотописът се зарежда…", nolib: "Нотописът не можа да бъде начертан (няма връзка?). Партитурата продължава да се записва и може да бъде запазена.", empty: "Още нищо не е прозвучало.", key: "Тоналност", drums: "барабани", other: "Останалите", moons: "Спътниците на Юпитер", title: "Музиката на сферите" },
    pt: { sky: "Céu", view: "Visão", nostart: "Pressione Tocar: a partitura é escrita enquanto a música toca.", by: "os planetas, por meio de A Música das Esferas", score: "Partitura", btn: "Escrever partitura", stop: "Parar", writing: "Escrevendo a partitura", show: "Mostrar a partitura", hide: "Ocultar a partitura", midi: "Salvar arquivo MIDI", xml: "Salvar MusicXML", close: "Fechar", done: "Sua partitura", bars: "compassos", notes: "notas", start: "Primeiro inicie o som, depois escreva a partitura.", tip: "O MusicXML abre no MuseScore, Sibelius ou Dorico; o arquivo MIDI, em qualquer sequenciador. Uma pauta por deus, com o andamento, a fórmula de compasso e a tonalidade do signo do Sol.", loading: "Carregando a notação…", nolib: "Não foi possível desenhar a notação (sem conexão?). A partitura continua sendo escrita e pode ser salva.", empty: "Nada soou ainda.", key: "Tonalidade", drums: "bateria", other: "Os outros", moons: "Luas de Júpiter", title: "A Música das Esferas" },
    nn: { sky: "Himmel", view: "Visning", nostart: "Trykk Spel: partituret blir skrive medan musikken speler.", by: "planetane, via Musikken til sfærane", score: "Partitur", btn: "Skriv notar", stop: "Stopp", writing: "Skriv partituret", show: "Vis partituret", hide: "Gøym partituret", midi: "Lagre MIDI-fil", xml: "Lagre MusicXML", close: "Lukk", done: "Partituret ditt", bars: "taktar", notes: "tonar", start: "Start lyden først, og skriv så partituret.", tip: "MusicXML opnast i MuseScore, Sibelius eller Dorico; MIDI-fila i ein kva som helst sequencer. Eitt system per gud, med tempo, taktart og tonearten til teiknet til Sola.", loading: "Lastar notasjonen …", nolib: "Notasjonen kunne ikkje teiknast (fråkopla?). Partituret blir framleis skrive og kan lagrast.", empty: "Ingenting har klunge enno.", key: "Toneart", drums: "trommer", other: "Dei andre", moons: "Månane til Jupiter", title: "Musikken til sfærane" },
    nb: { sky: "Himmel", view: "Visning", nostart: "Trykk Spill: partituret skrives mens musikken spilles.", by: "planetene, via Sfærenes musikk", score: "Partitur", btn: "Skriv noter", stop: "Stopp", writing: "Skriver partituret", show: "Vis partituret", hide: "Skjul partituret", midi: "Lagre MIDI-fil", xml: "Lagre MusicXML", close: "Lukk", done: "Partituret ditt", bars: "takter", notes: "toner", start: "Start lyden først, og skriv så partituret.", tip: "MusicXML åpnes i MuseScore, Sibelius eller Dorico; MIDI-filen i en hvilken som helst sequencer. Ett system per gud, med tempo, taktart og tonearten til Solens tegn.", loading: "Laster notasjonen …", nolib: "Notasjonen kunne ikke tegnes (frakoblet?). Partituret skrives fortsatt og kan lagres.", empty: "Ingenting har klinget ennå.", key: "Toneart", drums: "trommer", other: "De andre", moons: "Jupiters måner", title: "Sfærenes musikk" }
  };
  const T = TXT[LANG] || TXT.en;
  const LOWP = matchMedia("(hover:none)").matches || /Android|iPhone|iPad/i.test(navigator.userAgent);
  const NAMES_EN = { sun: "Apollo", mercury: "Hermes", venus: "Aphrodite", earth: "Gaia", mars: "Ares", jupiter: "Zeus", saturn: "Kronos", uranus: "Ouranos", neptune: "Poseidon", "jupiter-moons": T.moons };
  const PART_OF = (id) => ({ io: "jupiter-moons", europa: "jupiter-moons", ganymede: "jupiter-moons", callisto: "jupiter-moons" })[id] || id;
  const ORDER = ["sun", "mercury", "venus", "earth", "mars", "jupiter", "jupiter-moons", "saturn", "uranus", "neptune"];
  const MODES = { C: "ionian", D: "dorian", E: "phrygian", F: "lydian", G: "mixolydian", A: "aeolian", B: "locrian" };
  const ABC_MODE = { ionian: "", dorian: "Dor", phrygian: "Phr", lydian: "Lyd", mixolydian: "Mix", aeolian: "m", locrian: "Loc", major: "", minor: "m", none: "" };
  const STEPS = ["C", "D", "E", "F", "G", "A", "B"], STEP_PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const SHARP_ORDER = ["F", "C", "G", "D", "A", "E", "B"], FLAT_ORDER = ["B", "E", "A", "D", "G", "C", "F"];
  const DIV = 4;
  const chOf = (id) => {
    const c = MOTS.midi && MOTS.midi.channel ? MOTS.midi.channel(id) : 10, p = S.parts[id];
    if (p && !p.pitched) return 9;
    return c === 9 ? 10 : c;
  };
  const esc = (t) => String(t == null ? "" : t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const S = { on: false, ctx: null, t0: 0, parts: {}, bars: [], sections: [], tempo: 60, held: {}, n: 0, view: false, lib: null, drawn: "", page: "", info: null };
  MOTS.score = { get on() {
    return S.on;
  } };
  const pageName = () => {
    var _a;
    return ((_a = document.getElementById("recBtn")) == null ? void 0 : _a.dataset.name) || "music-of-the-spheres";
  };
  const now = () => S.ctx ? S.ctx.currentTime : 0;
  function part(id) {
    const k = PART_OF(id);
    let p = S.parts[k];
    if (!p) {
      p = S.parts[k] = { id: k, notes: [], drum: 0, pitched: 0 };
    }
    return p;
  }
  function addNote(id, t, f, lvl, d) {
    if (!S.on) return;
    const p = part(id);
    const n = { t: t - S.t0, d: Math.max(0.05, d || 0.2), f: f || 0, v: Math.max(1, Math.min(127, Math.round(30 + (lvl == null ? 0.5 : lvl) * 160))) };
    if (n.t < -0.05) return;
    if (f > 0) {
      n.m = 69 + 12 * Math.log2(f / 440);
      n.k = Math.round(n.m);
      n.c = Math.round((n.m - n.k) * 100);
      p.pitched++;
    } else {
      n.k = 60;
      n.c = 0;
      p.drum++;
    }
    p.notes.push(n);
    S.n++;
    if (p.notes.length > 2e4) p.notes.splice(0, 5e3);
  }
  const lastP = {};
  MOTS.score.hit = (id, t, f, lvl, len) => {
    if (!S.on) return;
    const k = PART_OF(id);
    if (f) markP(k, t);
    else if ((lastP[k] || []).some((x) => Math.abs(x - t) < 0.03)) return;
    addNote(id, t, f, lvl, len);
  };
  function markP(k, t) {
    const a = lastP[k] || (lastP[k] = []);
    a.push(t);
    if (a.length > 12) a.shift();
  }
  MOTS.score.hold = (id, f, level) => {
    if (!S.on) return;
    const t = now() - S.t0, h = S.held[id] || (S.held[id] = { on: false, k: -1, t: 0, v: 0, f: 0 });
    const on = level > 0.02 && f > 0;
    const k = on ? Math.round(69 + 12 * Math.log2(f / 440)) : -1;
    if (on && h.on && Math.abs(69 + 12 * Math.log2(f / 440) - h.k) < 0.6) return;
    if (h.on) {
      const d = t - h.t;
      if (d > 0.08) {
        const p = part(id), m = 69 + 12 * Math.log2(h.f / 440), kk = Math.round(m);
        p.notes.push({ t: h.t, d, f: h.f, k: kk, c: Math.round((m - kk) * 100), v: Math.max(1, Math.min(127, Math.round(40 + h.v * 120))) });
        p.pitched++;
        S.n++;
      }
    }
    h.on = on;
    h.k = k;
    h.t = t;
    h.v = level;
    h.f = f;
    h.last = t;
  };
  MOTS.score.attack = (id, f, flourish) => {
    if (!S.on || !f) return;
    const t = now() - S.t0, h = S.held[id];
    if (h && h.on) {
      const d = t - h.t;
      if (d > 0.08) {
        const p = part(id), m = 69 + 12 * Math.log2(h.f / 440), kk = Math.round(m);
        p.notes.push({ t: h.t, d, f: h.f, k: kk, c: Math.round((m - kk) * 100), v: Math.max(1, Math.min(127, Math.round(40 + h.v * 120))) });
        p.pitched++;
        S.n++;
      }
    }
    let t1 = t;
    if (flourish) {
      [1, 9 / 8, 81 / 64, 9 / 8].forEach((r, k) => addNote(id, S.t0 + t + k * 0.13, f * r, h && h.on ? h.v : 0.5, 0.13));
      t1 = t + 0.52;
    }
    if (h && h.on) {
      h.t = t1;
      h.f = f;
      h.k = Math.round(69 + 12 * Math.log2(f / 440));
    } else addNote(id, S.t0 + t1, f, 0.5, 0.6);
  };
  MOTS.score.lyric = (id, t, f, lvl, len, text, syl) => {
    if (!S.on || !f) return;
    const p = part(id);
    addNote(id, t, f, lvl, len);
    const n = p.notes[p.notes.length - 1];
    if (n && Math.abs(n.t - (t - S.t0)) < 1e-6) {
      n.ly = text || "";
      n.syl = syl || "single";
      markP(PART_OF(id), t);
    }
  };
  MOTS.score.section = (name, t) => {
    if (S.on) S.sections.push({ t: t - S.t0, name });
  };
  MOTS.score.transport = (play, bpm) => {
    if (S.on && bpm) S.tempo = bpm;
  };
  MOTS.score.bar = (t, beats, sub, bpm) => {
    if (!S.on) return;
    const b = { t: t - S.t0, beats: beats || 4, sub: sub || 4, bpm: bpm || S.tempo };
    const L = S.bars[S.bars.length - 1];
    if (L && Math.abs(L.t - b.t) < 0.01) return;
    S.bars.push(b);
    S.tempo = b.bpm;
  };
  function openNotes(partId) {
    const t = now() - S.t0, out = [];
    for (const id in S.held) {
      const h = S.held[id];
      if (h.on && PART_OF(id) === partId && t - h.t > 0.08) {
        const m = 69 + 12 * Math.log2(h.f / 440), kk = Math.round(m);
        out.push({ t: h.t, d: t - h.t, f: h.f, k: kk, c: Math.round((m - kk) * 100), v: Math.max(1, Math.min(127, Math.round(40 + h.v * 120))) });
      }
    }
    return out;
  }
  function closeHeld() {
    const t = now() - S.t0;
    for (const id in S.held) {
      const h = S.held[id];
      if (h.on) {
        const p = part(id), d = t - h.t, m = 69 + 12 * Math.log2(h.f / 440), kk = Math.round(m);
        if (d > 0.08) {
          p.notes.push({ t: h.t, d, f: h.f, k: kk, c: Math.round((m - kk) * 100), v: Math.max(1, Math.min(127, Math.round(40 + h.v * 120))) });
          p.pitched++;
          S.n++;
        }
        h.on = false;
      }
    }
  }
  function measures() {
    const end = (S.stopT != null ? S.stopT : now()) - S.t0;
    const M = [];
    if (S.bars.length) {
      const B = S.bars;
      for (let k = 0; k < B.length; k++) {
        const b = B[k], beat = 60 / b.bpm, len = k + 1 < B.length ? B[k + 1].t - b.t : b.beats * beat;
        M.push(mk(b.t, len, b.beats, b.sub, b.bpm));
      }
      let last = M[M.length - 1];
      while (last.t + last.len < end - 0.02 && M.length < 4e3) {
        last = mk(last.t + last.len, last.len, last.beats, last.sub, last.bpm);
        M.push(last);
      }
    } else {
      let t = 0;
      const bpm = 60, len = 4;
      while (t < end || !M.length) {
        M.push(mk(t, len, 4, 4, bpm));
        t += len;
        if (M.length > 4e3) break;
      }
    }
    let off = 0;
    M.forEach((m) => {
      m.off = off;
      off += m.div;
    });
    return M;
    function mk(t, len, beats, sub, bpm) {
      const comp = sub === 6 || sub === 3, half = beats % 1 !== 0, div = Math.round(beats * (comp ? 6 : 4));
      return { t, len, beats, sub, bpm, div, ts: half ? [Math.round(beats * 2), 8] : comp ? [beats * 3, 8] : [beats, 4], qpm: comp ? bpm * 1.5 : bpm };
    }
  }
  function posOf(M, t) {
    let lo = 0, hi = M.length - 1;
    while (lo < hi) {
      const mid = lo + hi + 1 >> 1;
      if (M[mid].t <= t) lo = mid;
      else hi = mid - 1;
    }
    const m = M[lo];
    return m.off + (t - m.t) / m.len * m.div;
  }
  function measAt(M, pos) {
    let lo = 0, hi = M.length - 1;
    while (lo < hi) {
      const mid = lo + hi + 1 >> 1;
      if (M[mid].off <= pos) lo = mid;
      else hi = mid - 1;
    }
    return lo;
  }
  function quantise(M, p, open) {
    const out = [], total = M[M.length - 1].off + M[M.length - 1].div;
    const list = open ? p.notes.concat(openNotes(p.id)) : p.notes;
    for (const n of list) {
      let a = Math.round(posOf(M, n.t)), b = Math.max(a + 1, Math.round(posOf(M, n.t + n.d)));
      if (a >= total || b <= 0) continue;
      a = Math.max(0, a);
      b = Math.min(b, total);
      if (b - a > 3) b = Math.min(total, a + Math.round((b - a) / 2) * 2);
      let s = a;
      while (s < b) {
        const mi = measAt(M, s), m = M[mi], e = Math.min(b, m.off + m.div);
        if (e > s) out.push({ meas: mi, start: s - m.off, dur: e - s, k: n.k, c: n.c, v: n.v, drum: !n.f, tieS: e < b, tieE: s > a, ly: s === a ? n.ly : void 0, syl: n.syl });
        s = e;
      }
    }
    out.sort((x, y) => x.meas - y.meas || x.start - y.start || x.k - y.k);
    return out;
  }
  function voicesOf(notes, div) {
    const V = [];
    for (const n of notes) {
      let v = V.find((v2) => v2.last && v2.last.start === n.start && v2.last.dur === n.dur);
      if (v) {
        if (!v.last.notes.some((x) => x.k === n.k)) v.last.notes.push(n);
        continue;
      }
      v = V.find((v2) => v2.end <= n.start);
      if (!v) {
        if (V.length >= 4) {
          const w = V.find((v2) => v2.last && v2.last.start === n.start);
          if (w) w.last.notes.push(n);
          continue;
        }
        v = { end: 0, items: [], last: null };
        V.push(v);
      }
      const it = { start: n.start, dur: n.dur, notes: [n] };
      v.items.push(it);
      v.last = it;
      v.end = n.start + n.dur;
    }
    return V;
  }
  const PIECES = [32, 24, 16, 12, 8, 6, 4, 3, 2, 1];
  function splitDur(d) {
    const r = [];
    for (const p of PIECES) while (d >= p) {
      r.push(p);
      d -= p;
    }
    return r;
  }
  const TYPE = { 1: ["16th", 0], 2: ["eighth", 0], 3: ["eighth", 1], 4: ["quarter", 0], 6: ["quarter", 1], 8: ["half", 0], 12: ["half", 1], 16: ["whole", 0], 24: ["whole", 1], 32: ["breve", 0] };
  function titleOf() {
    const d = /* @__PURE__ */ new Date(), base = (S.info && S.info.title || T.title).replace(/ · /g, " — ");
    let ds;
    try {
      ds = d.toLocaleDateString(document.documentElement.lang || "en", { day: "numeric", month: "short", year: "numeric" });
    } catch (e) {
      ds = d.toISOString().slice(0, 10);
    }
    return base + " — " + ds;
  }
  function keyOf() {
    const i = S.info && S.info.key || {};
    let f = i.fifths | 0;
    f = Math.max(-7, Math.min(7, f));
    const pc = i.pc == null ? null : (i.pc % 12 + 12) % 12;
    let abc = "C";
    if (pc != null) {
      const [st, al] = spell(pc + 60, f);
      abc = st + (al === 1 ? "#" : al === -1 ? "b" : "");
    }
    return { fifths: f, mode: i.mode || "none", name: i.name || (pc != null ? abc.replace("#", "♯").replace("b", "♭") : ""), abc };
  }
  function spell(k, fifths) {
    const pc = (k % 12 + 12) % 12, oct = Math.floor(k / 12) - 1;
    const sharp = [[0, "C", 0], [1, "C", 1], [2, "D", 0], [3, "D", 1], [4, "E", 0], [5, "F", 0], [6, "F", 1], [7, "G", 0], [8, "G", 1], [9, "A", 0], [10, "A", 1], [11, "B", 0]];
    const flat = [[0, "C", 0], [1, "D", -1], [2, "D", 0], [3, "E", -1], [4, "E", 0], [5, "F", 0], [6, "G", -1], [7, "G", 0], [8, "A", -1], [9, "A", 0], [10, "B", -1], [11, "B", 0]];
    const [, st, al] = (fifths < 0 ? flat : sharp)[pc];
    let o = oct;
    return [st, al, o];
  }
  function keyAlter(fifths) {
    const a = {};
    if (fifths > 0) SHARP_ORDER.slice(0, fifths).forEach((s) => a[s] = 1);
    if (fifths < 0) FLAT_ORDER.slice(0, -fifths).forEach((s) => a[s] = -1);
    return a;
  }
  function nameOf(id) {
    const nm = S.info && S.info.names;
    return nm && nm[id] || NAMES_EN[id] || (id === "other" ? T.other : id.charAt(0).toUpperCase() + id.slice(1));
  }
  function partList() {
    const ids = Object.keys(S.parts).filter((k) => S.parts[k].notes.length);
    ids.sort((a, b) => {
      const ia = ORDER.indexOf(a), ib = ORDER.indexOf(b);
      if (ia >= 0 && ib >= 0) return ia - ib;
      if (ia >= 0) return -1;
      if (ib >= 0) return 1;
      return S.parts[b].notes.length - S.parts[a].notes.length;
    });
    return ids;
  }
  function partListOpen() {
    for (const id in S.held) if (S.held[id].on) part(id);
    const ids = Object.keys(S.parts).filter((k) => S.parts[k].notes.length || openNotes(k).length);
    ids.sort((a, b) => {
      const ia = ORDER.indexOf(a), ib = ORDER.indexOf(b);
      if (ia >= 0 && ib >= 0) return ia - ib;
      if (ia >= 0) return -1;
      if (ib >= 0) return 1;
      return S.parts[b].notes.length - S.parts[a].notes.length;
    });
    return ids;
  }
  function clefOf(p, open) {
    const list = open ? p.notes.concat(openNotes(p.id)) : p.notes;
    let s = 0, n = 0;
    for (const x of list) if (x.f) {
      s += x.k;
      n++;
    }
    if (!n) return "perc";
    return s / n < 60 ? "bass" : "treble";
  }
  function musicXML() {
    const M = measures(), ids = partList(), K = keyOf(), d = /* @__PURE__ */ new Date();
    let x = '<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 4.0 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">\n<score-partwise version="4.0">\n';
    const title = titleOf();
    x += "<work><work-title>".concat(esc(title), '</work-title></work>\n<identification><creator type="composer">').concat(esc(T.by), "</creator><encoding><software>Music of the Spheres</software><encoding-date>").concat(d.toISOString().slice(0, 10), "</encoding-date></encoding></identification>\n");
    x += "<part-list>" + ids.map((id, i) => '<score-part id="P'.concat(i + 1, '"><part-name>').concat(esc(nameOf(id)), "</part-name>").concat(chOf(id) === 9 ? "" : '<midi-instrument id="P'.concat(i + 1, '-I1"><midi-channel>').concat(chOf(id) + 1, "</midi-channel><midi-program>1</midi-program></midi-instrument>"), "</score-part>")).join("") + "</part-list>\n";
    const secAt = {};
    S.sections.forEach((s) => {
      const mi = measAt(M, Math.round(posOf(M, s.t)));
      secAt[mi] = s.name;
    });
    ids.forEach((id, pi) => {
      const p = S.parts[id], Q = quantise(M, p), clef = clefOf(p);
      x += '<part id="P'.concat(pi + 1, '">\n');
      let qi = 0;
      M.forEach((m, mi) => {
        x += '<measure number="'.concat(mi + 1, '">');
        const prev = M[mi - 1];
        const attrs = [];
        if (mi === 0) attrs.push("<divisions>".concat(DIV, "</divisions><key><fifths>").concat(K.fifths, "</fifths>").concat(K.mode !== "none" ? "<mode>".concat(K.mode, "</mode>") : "", "</key>"));
        if (mi === 0 || prev.ts[0] !== m.ts[0] || prev.ts[1] !== m.ts[1]) attrs.push("<time><beats>".concat(m.ts[0], "</beats><beat-type>").concat(m.ts[1], "</beat-type></time>"));
        if (mi === 0) attrs.push(clef === "perc" ? "<clef><sign>percussion</sign><line>2</line></clef>" : clef === "bass" ? "<clef><sign>F</sign><line>4</line></clef>" : "<clef><sign>G</sign><line>2</line></clef>");
        if (attrs.length) x += "<attributes>" + attrs.join("") + "</attributes>";
        if (pi === 0 && (mi === 0 || Math.abs(prev.qpm - m.qpm) > 0.5)) {
          const dot = m.ts[1] === 8 && m.beats % 1 === 0;
          x += '<direction placement="above"><direction-type><metronome><beat-unit>quarter</beat-unit>'.concat(dot ? "<beat-unit-dot/>" : "", "<per-minute>").concat(Math.round(m.bpm), '</per-minute></metronome></direction-type><sound tempo="').concat(Math.round(m.qpm), '"/></direction>');
        }
        if (pi === 0 && secAt[mi]) x += '<direction placement="above"><direction-type><rehearsal>'.concat(esc(secAt[mi].charAt(0).toUpperCase() + secAt[mi].slice(1)), "</rehearsal></direction-type></direction>");
        const notes = [];
        while (qi < Q.length && Q[qi].meas === mi) notes.push(Q[qi++]);
        if (!notes.length) {
          x += '<note><rest measure="yes"/><duration>'.concat(m.div, "</duration><voice>1</voice></note>");
        } else {
          const V = voicesOf(notes, m.div);
          V.forEach((v, vi) => {
            let cur = 0;
            if (vi) x += "<backup><duration>".concat(m.div, "</duration></backup>");
            for (const it of v.items) {
              if (it.start > cur) x += rests(it.start - cur, vi + 1);
              const pieces = splitDur(it.dur);
              let off = 0;
              pieces.forEach((pd, k) => {
                it.notes.forEach((n, ni) => {
                  const [ty, dots] = TYPE[pd];
                  const tS = n.tieS || k < pieces.length - 1, tE = n.tieE || k > 0;
                  x += "<note>" + (ni ? "<chord/>" : "");
                  if (n.drum) x += "<unpitched><display-step>C</display-step><display-octave>5</display-octave></unpitched>";
                  else {
                    const [st, al, oc] = spell(n.k, K.fifths);
                    x += "<pitch><step>".concat(st, "</step>").concat(al ? "<alter>".concat(al, "</alter>") : "", "<octave>").concat(oc, "</octave></pitch>");
                  }
                  x += "<duration>".concat(pd, "</duration>").concat(tS ? '<tie type="start"/>' : "").concat(tE ? '<tie type="stop"/>' : "", "<voice>").concat(vi + 1, "</voice><type>").concat(ty, "</type>").concat("<dot/>".repeat(dots));
                  if (!n.drum) {
                    const [st, al] = spell(n.k, K.fifths), ka = keyAlter(K.fifths)[st] || 0;
                    if (al !== ka) x += "<accidental>".concat(al === 1 ? "sharp" : al === -1 ? "flat" : "natural", "</accidental>");
                  }
                  if (n.drum) x += "<notehead>x</notehead>";
                  if (tS || tE) x += "<notations>".concat(tE ? '<tied type="stop"/>' : "").concat(tS ? '<tied type="start"/>' : "", "</notations>");
                  if (n.ly != null && k === 0 && !ni) x += '<lyric number="1"><syllabic>'.concat(n.syl || "single", "</syllabic><text>").concat(esc(n.ly), "</text></lyric>");
                  x += "</note>";
                });
                off += pd;
              });
              cur = it.start + it.dur;
            }
            if (cur < m.div) x += rests(m.div - cur, vi + 1);
          });
        }
        x += "</measure>\n";
      });
      x += "</part>\n";
    });
    return x + "</score-partwise>\n";
    function rests(d2, v) {
      return splitDur(d2).map((pd) => {
        const [ty, dots] = TYPE[pd];
        return "<note><rest/><duration>".concat(pd, "</duration><voice>").concat(v, "</voice><type>").concat(ty, "</type>").concat("<dot/>".repeat(dots), "</note>");
      }).join("");
    }
  }
  function midiFile() {
    const M = measures(), ids = partList(), K = keyOf(), TPQ = 480, TPD = TPQ / DIV;
    const tick2 = (t) => Math.max(0, Math.round(posOf(M, Math.max(0, t)) * TPD));
    const vlq = (n) => {
      const b = [n & 127];
      while (n >>= 7) b.unshift(n & 127 | 128);
      return b;
    };
    const str = (s) => Array.from(new TextEncoder().encode(s));
    const meta = (type, data) => [255, type, ...vlq(data.length), ...data];
    const track = (evs) => {
      evs.sort((a, b) => a.t - b.t || a.o - b.o);
      const out = [];
      let last = 0;
      for (const e of evs) {
        out.push(...vlq(e.t - last), ...e.d);
        last = e.t;
      }
      out.push(0, 255, 47, 0);
      return [...str("MTrk"), ...u32(out.length), ...out];
    };
    const u32 = (n) => [n >>> 24 & 255, n >>> 16 & 255, n >>> 8 & 255, n & 255];
    const T0 = [];
    let o = 0;
    const title = titleOf();
    T0.push({ t: 0, o: o++, d: meta(3, str(title)) });
    T0.push({ t: 0, o: o++, d: meta(1, str(T.by)) });
    T0.push({ t: 0, o: o++, d: meta(89, [K.fifths & 255, /minor/.test(K.mode) || /aeolian|dorian|phrygian|locrian/.test(K.mode) ? 1 : 0]) });
    M.forEach((m, i) => {
      const prev = M[i - 1];
      const t = Math.round(m.off * TPD);
      if (!prev || prev.ts[0] !== m.ts[0] || prev.ts[1] !== m.ts[1]) T0.push({ t, o: o++, d: meta(88, [m.ts[0], Math.log2(m.ts[1]), 24, 8]) });
      const us = Math.round(m.len / (m.div / DIV) * 1e6);
      if (!prev || Math.abs(prev.len / prev.div - m.len / m.div) > 1e-6) T0.push({ t, o: o++, d: meta(81, [us >> 16 & 255, us >> 8 & 255, us & 255]) });
    });
    S.sections.forEach((s) => T0.push({ t: tick2(s.t), o: o++, d: meta(6, str(s.name)) }));
    const tracks = [track(T0)];
    ids.forEach((id) => {
      const p = S.parts[id], ch = chOf(id), E = [];
      let q = 0;
      E.push({ t: 0, o: q++, d: meta(3, str(nameOf(id))) });
      E.push({ t: 0, o: q++, d: [176 | ch, 101, 0] }, { t: 0, o: q++, d: [176 | ch, 100, 0] }, { t: 0, o: q++, d: [176 | ch, 6, 2] }, { t: 0, o: q++, d: [176 | ch, 38, 0] }, { t: 0, o: q++, d: [192 | ch, 0] });
      for (const n of p.notes) {
        const a = tick2(n.t), b = Math.max(a + 1, tick2(n.t + n.d));
        if (n.f && Math.abs(n.c) >= 5) {
          const bend = Math.max(0, Math.min(16383, Math.round(8192 + n.c / 200 * 8192)));
          E.push({ t: a, o: q++, d: [224 | ch, bend & 127, bend >> 7] });
        }
        if (n.ly != null) E.push({ t: a, o: q++, d: meta(5, str(n.syl === "begin" || n.syl === "middle" ? n.ly + "-" : n.ly)) });
        E.push({ t: a, o: q++, d: [144 | ch, n.k, n.v] });
        E.push({ t: b, o: q++, d: [128 | ch, n.k, 0] });
      }
      tracks.push(track(E));
    });
    const head = [...str("MThd"), ...u32(6), 0, 1, tracks.length >> 8 & 255, tracks.length & 255, TPQ >> 8 & 255, TPQ & 255];
    return new Uint8Array([...head, ...tracks.flat()]);
  }
  function abcOf(fromMeas, toMeas, maxStaves, o = {}) {
    const M = measures(), K = keyOf();
    if (!M.length) return "";
    const lo = M[fromMeas].off, hi = M[toMeas - 1].off + M[toMeas - 1].div, inWin = (n) => posOf(M, n.t + n.d) > lo && posOf(M, n.t) < hi;
    let ids = partListOpen().map((id) => [id, S.parts[id].notes.concat(openNotes(id)).filter(inWin).length]).filter((x) => x[1] > 0);
    const parts = {};
    ids.forEach(([id]) => parts[id] = S.parts[id]);
    if (ids.length > maxStaves) {
      const keep = ids.slice().sort((a, b) => b[1] - a[1]).slice(0, Math.max(1, maxStaves - 1)).map((x) => x[0]);
      const rest = ids.filter((x) => !keep.includes(x[0])).map((x) => x[0]);
      if (rest.length) {
        const g = { id: "other", notes: [], drum: 0, pitched: 0, ids: rest };
        rest.forEach((id) => {
          const p = S.parts[id];
          g.notes = g.notes.concat(p.notes);
          g.drum += p.drum;
          g.pitched += p.pitched;
        });
        parts.other = g;
        ids = ids.filter((x) => keep.includes(x[0])).concat([["other", 1]]);
      }
    }
    const PL = partListOpen().concat(["other"]);
    ids = ids.map((x) => x[0]).sort((a, b) => PL.indexOf(a) - PL.indexOf(b));
    if (!ids.length) return "";
    const m0 = M[fromMeas], ka = keyAlter(K.fifths), short = !!o.short;
    const nm = (id) => {
      if (id === "other") {
        const g = parts.other;
        return short ? T.other : T.other + " (" + g.ids.map(nameOf).join(", ") + ")";
      }
      const n = nameOf(id);
      return short && n.length > 9 ? n.slice(0, 8) + "…" : n;
    };
    let abc = "X:1\n%%stretchlast 1\n".concat(o.staffsep ? "%%staffsep " + o.staffsep + "\n" : "").concat(short ? "%%voicefont Times 11 bold\n" : "", "L:1/16\nM:").concat(m0.ts[0], "/").concat(m0.ts[1], "\nQ:").concat(m0.ts[1] === 8 && m0.beats % 1 === 0 ? "3/8" : "1/4", "=").concat(Math.round(m0.bpm), "\n%%score ").concat(ids.map((_, i) => i + 1).join(" "), "\n");
    const openOf = (id) => id === "other" ? parts.other.ids.flatMap(openNotes) : openNotes(id);
    ids.forEach((id, i) => {
      const p = parts[id], clef = clefOfList(p.notes.concat(openOf(id)));
      abc += "V:".concat(i + 1, " clef=").concat(clef === "perc" ? "perc" : clef, ' name="').concat(nm(id).replace(/"/g, ""), '" snm="').concat(nameOf(id === "other" ? "other" : id).slice(0, 4).replace(/"/g, ""), '"\n');
    });
    abc += "K:".concat(K.mode === "none" ? "C" : K.abc + ((ABC_MODE[K.mode] || "").length > 1 ? " " : "") + (ABC_MODE[K.mode] || ""), "\n");
    ids.forEach((id, i) => {
      const p = parts[id], Q = quantiseList(M, p.notes.concat(openOf(id))).filter((n) => n.meas >= fromMeas && n.meas < toMeas);
      let line = "[V:".concat(i + 1, "]");
      for (let mi = fromMeas; mi < toMeas; mi++) {
        const m = M[mi], prev = M[mi - 1];
        if (mi > fromMeas && prev && (prev.ts[0] !== m.ts[0] || prev.ts[1] !== m.ts[1])) line += "[M:".concat(m.ts[0], "/").concat(m.ts[1], "]");
        const notes = Q.filter((n) => n.meas === mi);
        if (!notes.length) {
          line += "z".concat(m.div, "|");
          continue;
        }
        const V = voicesOf(notes, m.div).slice(0, 2), acc = {};
        line += V.map((v) => {
          let s = "", cur = 0;
          for (const it of v.items) {
            if (it.start > cur) s += splitDur(it.start - cur).map((d) => "z" + d).join("");
            const pieces = splitDur(it.dur);
            pieces.forEach((pd, k) => {
              const tie = k < pieces.length - 1 || it.notes.some((n) => n.tieS);
              const ns = it.notes.map((n) => abcPitch(n, K.fifths, ka, acc)).join("");
              s += (it.notes.length > 1 ? "[" + ns + "]" : ns) + pd + (tie ? "-" : "");
            });
            cur = it.start + it.dur;
          }
          if (cur < m.div) s += splitDur(m.div - cur).map((d) => "z" + d).join("");
          return s;
        }).join("&");
        line += "|";
      }
      abc += line + "\n";
      if (Q.some((n) => n.ly != null)) {
        let w = "w:";
        for (let mi = fromMeas; mi < toMeas; mi++) {
          const m = M[mi], notes = Q.filter((n) => n.meas === mi);
          if (!notes.length) continue;
          const V = voicesOf(notes, m.div)[0];
          for (const it of V.items) {
            const n = it.notes[0], pieces = splitDur(it.dur).length;
            if (n.tieE) w += " " + "_".repeat(pieces);
            else {
              const t = n.ly == null ? "*" : n.ly.replace(/\s/g, "~") || "_";
              w += " " + t + (n.syl === "begin" || n.syl === "middle" ? "-" : "") + "_".repeat(pieces - 1);
            }
          }
        }
        abc += w + "\n";
      }
    });
    return abc;
  }
  function clefOfList(list) {
    let s = 0, n = 0;
    for (const x of list) if (x.f) {
      s += x.k;
      n++;
    }
    if (!n) return "perc";
    return s / n < 60 ? "bass" : "treble";
  }
  function quantiseList(M, list) {
    return quantise(M, { notes: list }, false);
  }
  function abcPitch(n, fifths, ka, acc) {
    if (n.drum) return "B";
    const [st, al, oc] = spell(n.k, fifths);
    const key = st + oc, want = al, have = key in acc ? acc[key] : ka[st] || 0;
    let a = "";
    if (want !== have) {
      a = want === 1 ? "^" : want === -1 ? "_" : "=";
      acc[key] = want;
    }
    let s = st;
    if (oc >= 5) {
      s = st.toLowerCase() + "'".repeat(oc - 5);
    } else if (oc < 4) s = st + ",".repeat(4 - oc);
    return a + s;
  }
  const css = document.createElement("style");
  css.textContent = '\n#floorSw{position:absolute;top:10px;right:12px;z-index:6;display:inline-flex;border:1px solid #c9984f;border-radius:999px;overflow:hidden;background:rgba(10,12,24,.78);font:14px/1 "Alegreya Sans",system-ui,sans-serif;box-shadow:0 2px 10px rgba(0,0,0,.4)}\n.datebar{max-width:calc(100% - 215px)}\n#floorSw button{appearance:none;border:0;background:transparent;color:#e9e1cc;padding:0 .9em;min-height:36px;min-width:44px;font:inherit;cursor:pointer;letter-spacing:.02em}\n#floorSw button+button{border-left:1px solid rgba(201,152,79,.5)}\n#floorSw button[aria-pressed="true"]{background:linear-gradient(180deg,#d7a75d,#a87a37);color:#1a1206;font-weight:700}\n#floorSw button:focus-visible{outline:3px solid #c9984f;outline-offset:-3px}\n#scoreFloor{position:absolute;inset:0;z-index:4;display:none;background:#f6efdc;color:#1a1206;overflow:hidden;font:14px/1.4 "Alegreya Sans",system-ui,sans-serif}\n#scoreFloor.on{display:block}\nhtml.mots-proj.mots-score #motsCap{left:0;right:0;bottom:0;max-width:none;border-radius:0;border-left:0;border-top:3px solid #d4a657;padding:.7vh 2vw .9vh;background:#13162a}\nhtml.mots-proj.mots-score #motsCap .k{display:none}\nhtml.mots-proj.mots-score #motsCap h2{display:inline;font-size:clamp(18px,1.7vw,34px);margin-right:.8em}\nhtml.mots-proj.mots-score #motsCap p{display:inline;font-size:clamp(14px,1.15vw,24px)}\nhtml.mots-proj.mots-score #motsCap .d{display:inline;margin:0 0 0 .8em;font-size:clamp(13px,1.05vw,22px)}\n#scoreFloor .hd{position:absolute;left:0;right:0;top:0;padding:8px 12px;display:flex;gap:10px;align-items:baseline;pointer-events:none;z-index:2}\n#scoreFloor .hd b{font:400 clamp(16px,1.2vw + 10px,24px)/1.1 "Playfair Display","Playfair Display","GFS Didot",Georgia,serif;color:#4a3a1a}\n#scoreFloor .hd span{color:#6f5a30;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#scoreFloor .sh{position:absolute;left:0;right:0;top:0;height:44px;background:linear-gradient(180deg,#f6efdc 55%,rgba(246,239,220,0));pointer-events:none;z-index:1}\n#scoreFloor .ab{position:absolute;left:8px;right:8px;top:40px;bottom:6px;display:flex;align-items:center;justify-content:center}\n#scoreFloor .ab>div{width:100%;max-height:100%}\n#scoreFloor svg{display:block;max-width:100%;height:auto}\n#scoreFloor .n{color:#6f5a30;text-align:center;padding:0 1em}\n#scoreFloor .now .abcjs-note,#scoreFloor .now .abcjs-rest,#scoreFloor .now .abcjs-stem,#scoreFloor .now .abcjs-beam-elem,#scoreFloor .now .abcjs-ledger{fill:#9a5a12;stroke:#9a5a12}\nhtml.mots-proj #scoreFloor.on,html.mots-proj #scoreFloor.on *{visibility:visible!important}\nhtml.mots-proj #scoreFloor.on{position:fixed!important;inset:0!important;z-index:9000!important}\nhtml.mots-proj #floorSw,html.mots-proj #floorSw *{visibility:visible!important}\nhtml.mots-proj #floorSw{position:fixed;top:max(12px,1.2vh);left:max(12px,1.2vw);right:auto;z-index:9001;transition:opacity .6s}\nhtml.mots-proj #scoreFloor .hd{padding-left:calc(max(12px,1.2vw) + 160px)}\nhtml.mots-proj #scoreFloor .ab{bottom:22vh}\nhtml.mots-proj.idle #floorSw{opacity:0}\n#scorePanel{position:fixed;right:16px;bottom:16px;z-index:50;width:min(380px,calc(100% - 32px));background:#13162a;color:#e9e1cc;border:1px solid #c9984f;border-radius:10px;padding:12px 14px;font:15px/1.4 "Alegreya Sans",system-ui,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.5)}\n#scorePanel .t{font-family:"Playfair Display","Playfair Display","GFS Didot",Georgia,serif;color:#c9984f;margin-bottom:6px}\n#scorePanel .row{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}\n#scorePanel .row>*{flex:1 1 auto;text-align:center;text-decoration:none;border-radius:999px;padding:9px 14px;font:inherit;cursor:pointer;min-height:44px;display:inline-flex;align-items:center;justify-content:center}\n#scorePanel .pri{background:linear-gradient(180deg,#d7a75d,#a87a37);color:#1a1206;font-weight:700;border:0}\n#scorePanel .sec{appearance:none;border:1px solid #2b3050;background:transparent;color:#a39c89}\n#scorePanel .nm{font-size:12px;color:#a39c89;margin-top:6px;word-break:break-all}\nhtml.mots-show #scoreFloor,html.mots-show #floorSw,html.mots-show #scorePanel,html.mots-show #scoreBtn{display:none!important}\n#scoreBtn[aria-pressed="true"]{background:#5a2b2b!important;color:#f2c7c7!important;border-color:#8a4444!important}';
  document.head.appendChild(css);
  let libP = null;
  function lib() {
    if (window.ABCJS) return Promise.resolve(window.ABCJS);
    if (libP) return libP;
    const local = (LANG === "en" ? "" : "../") + "abcjs-basic-min.js", cdn = "https://cdnjs.cloudflare.com/ajax/libs/abcjs/6.4.4/abcjs-basic-min.js";
    const load = (src) => new Promise((ok, no) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = () => window.ABCJS ? ok(window.ABCJS) : no(new Error("abcjs"));
      s.onerror = () => {
        s.remove();
        no(new Error("abcjs"));
      };
      document.head.appendChild(s);
    });
    return libP = load(local).catch(() => load(cdn)).catch((e) => {
      libP = null;
      throw e;
    });
  }
  const CANVAS = ["orrery", "dial"].map((i) => document.getElementById(i)).find(Boolean);
  const FLOOR = CANVAS && CANVAS.parentElement;
  let sw = null, fl = null, armed = false, lastBars = -1, lastDraw = 0;
  function floorBuild() {
    if (fl || !FLOOR) return;
    fl = document.createElement("div");
    fl.id = "scoreFloor";
    fl.setAttribute("role", "img");
    fl.setAttribute("aria-label", T.score);
    fl.innerHTML = '<div class="sh"></div><div class="hd"><b>'.concat(esc(T.score), '</b><span id="scoreMeta"></span></div><div class="ab"><div id="scoreAbc"><p class="n">').concat(esc(T.nostart), "</p></div></div>");
    CANVAS.insertAdjacentElement("afterend", fl);
    sw = document.createElement("div");
    sw.id = "floorSw";
    sw.setAttribute("role", "group");
    sw.setAttribute("aria-label", T.view);
    sw.innerHTML = '<button type="button" data-v="sky" aria-pressed="true">'.concat(esc(T.sky), '</button><button type="button" data-v="score" aria-pressed="false">').concat(esc(T.score), "</button>");
    sw.querySelectorAll("button").forEach((b) => b.onclick = () => view(b.dataset.v === "score"));
    FLOOR.appendChild(sw);
    addEventListener("resize", () => {
      if (S.view) draw(true);
    });
  }
  MOTS.skyHidden = () => S.view;
  let capH0 = 0;
  setInterval(() => {
    const c = document.getElementById("motsCap");
    const h = c && document.documentElement.classList.contains("mots-proj") ? c.offsetHeight : 0;
    if (h !== capH0) {
      capH0 = h;
      if (S.view) draw(true);
    }
  }, 700);
  function view(on) {
    floorBuild();
    if (!fl) {
      S.view = false;
      return;
    }
    S.view = on;
    fl.classList.toggle("on", on);
    document.documentElement.classList.toggle("mots-score", on);
    if (CANVAS) CANVAS.style.visibility = on ? "hidden" : "";
    if (sw) sw.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.v === "score" === on)));
    try {
      localStorage.setItem("mots.floor", on ? "score" : "sky");
    } catch (e) {
    }
    if (on) {
      S.drawn = "";
      armed = true;
      autoStart();
      lib().then(() => draw(true)).catch(() => {
        const a = document.getElementById("scoreAbc");
        if (a) a.innerHTML = '<p class="n">'.concat(esc(T.nolib), "</p>");
      });
    }
    syncPanel();
  }
  function autoStart() {
    if (!S.view || S.on || !armed) return;
    const ctx = MOTS.audioCtx && MOTS.audioCtx();
    if (ctx && ctx.state === "running" && MOTS.playing !== false) {
      armed = false;
      start();
    }
  }
  MOTS.score.play = (p) => {
    if (p) {
      armed = true;
      MOTS.playing = true;
      autoStart();
    } else MOTS.playing = false;
  };
  setInterval(() => {
    autoStart();
    if (S.view && S.on && LOWP) {
      const n = S.ctx ? measures().length : 0;
      if (n !== lastBars || Date.now() - lastDraw > 4e3) draw(false);
    }
  }, 500);
  function draw(force) {
    const a = document.getElementById("scoreAbc");
    if (!a || !window.ABCJS || !fl) return;
    if (!S.ctx) {
      a.innerHTML = '<p class="n">'.concat(esc(T.nostart), "</p>");
      return;
    }
    const cap = document.getElementById("motsCap"), capH = document.documentElement.classList.contains("mots-proj") && cap && cap.offsetHeight ? Math.ceil(cap.getBoundingClientRect().height) + 8 : 0;
    const ab = a.closest(".ab");
    if (ab) ab.style.bottom = capH ? capH + "px" : "";
    const M = measures(), n = M.length, W = fl.clientWidth || 600, H = (fl.clientHeight || 600) - capH;
    const narrow = W < 560, bars = LOWP ? narrow ? 2 : 3 : W > 1100 ? 4 : narrow ? 2 : 3, maxStaves = LOWP ? narrow ? 3 : 4 : 10, to = n, from = Math.max(0, to - bars);
    const abc = abcOf(from, to, maxStaves, { short: narrow, staffsep: narrow ? 44 : 52 });
    if (!force && abc === S.drawn) return;
    S.drawn = abc;
    lastBars = n;
    lastDraw = Date.now();
    if (!abc) {
      a.innerHTML = '<p class="n">'.concat(esc(T.empty), "</p>");
      return;
    }
    const staves = (abc.match(/^V:/gm) || []).length, need = staves * (narrow ? 80 : 96) + 70, sw0 = Math.max(W - 16, Math.round(need * (W - 16) / (H - 46)));
    try {
      let w = sw0, txt = abc, b = bars;
      for (let k = 0; k < 3; k++) {
        a.innerHTML = "";
        ABCJS.renderAbc(a, txt, { responsive: "resize", scale: 1, add_classes: true, paddingtop: 4, paddingbottom: 4, paddingleft: 0, paddingright: 0, staffwidth: w });
        const svg = a.querySelector("svg");
        if (!svg) break;
        let bw = 0;
        try {
          bw = svg.getBBox().width;
        } catch (e) {
        }
        const vw = svg.viewBox && svg.viewBox.baseVal ? svg.viewBox.baseVal.width : 0;
        if (!bw || !vw || bw <= vw + 2) break;
        if ((W - 16) / bw < 0.55 && b > 1) {
          b--;
          txt = abcOf(Math.max(0, to - b), to, maxStaves, { short: narrow, staffsep: narrow ? 44 : 52 });
          w = Math.max(sw0, Math.round(bw * b / (b + 1)));
        } else w = Math.round(bw + 8);
      }
    } catch (e) {
      a.innerHTML = '<pre class="n" style="white-space:pre-wrap;text-align:left">'.concat(esc(abc), "</pre>");
    }
    a.querySelectorAll(".now").forEach((x) => x.classList.remove("now"));
    a.querySelectorAll(".abcjs-m" + (to - from - 1)).forEach((x) => x.classList.add("now"));
    const K = keyOf(), meta = document.getElementById("scoreMeta");
    if (meta) meta.textContent = "".concat(T.key, ": ").concat(K.name || "—").concat(K.mode !== "none" ? " " + K.mode : "", " · ").concat(n, " ").concat(T.bars, " · ").concat(S.n, " ").concat(T.notes);
  }
  {
    let want = null;
    try {
      want = localStorage.getItem("mots.floor");
    } catch (e) {
    }
    const init = () => {
      floorBuild();
      if (want === "score") view(true);
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else setTimeout(init, 0);
  }
  const rec = document.getElementById("recBtn");
  if (!rec) return;
  const btn = document.createElement("button");
  btn.type = "button";
  btn.id = "scoreBtn";
  btn.className = rec.className.replace(/\brec\b/, "").trim();
  btn.setAttribute("aria-pressed", "false");
  btn.title = T.tip;
  const label = () => {
    btn.innerHTML = '<span aria-hidden="true">𝄞</span> ' + esc(T.btn || T.score);
  };
  label();
  (document.getElementById("stageBtn") || rec).insertAdjacentElement("afterend", btn);
  {
    const cs = getComputedStyle(rec);
    ["border", "borderRadius", "padding", "font", "color", "background", "letterSpacing", "textTransform", "minHeight", "lineHeight"].forEach((k) => btn.style[k] = cs[k]);
  }
  let tick = 0, lastURLs = [];
  const clock = (s) => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
  function panel() {
    let p = document.getElementById("scorePanel");
    if (!p) {
      p = document.createElement("div");
      p.id = "scorePanel";
      p.setAttribute("role", "dialog");
      document.body.appendChild(p);
    }
    return p;
  }
  function syncPanel() {
    if (!S.on) return;
    if (S.view) {
      const p2 = document.getElementById("scorePanel");
      if (p2 && p2.classList.contains("live")) p2.remove();
      return;
    }
    const p = panel();
    const M = S.ctx ? measures() : [];
    if (!p.classList.contains("live")) {
      p.className = "live";
      p.innerHTML = '<div class="t"><span id="scoreT1"></span></div><div class="n" style="color:#a39c89" id="scoreT2"></div>\n    <div class="row">'.concat(FLOOR ? '<button type="button" class="sec" id="scoreShow"></button>' : "", '<button type="button" class="pri" id="scoreStop">').concat(esc(T.stop), "</button></div>");
      const sh2 = p.querySelector("#scoreShow");
      if (sh2) sh2.onclick = () => view(!S.view);
      p.querySelector("#scoreStop").onclick = stop;
    }
    p.querySelector("#scoreT1").textContent = "".concat(T.writing, " · ").concat(clock(now() - S.t0));
    p.querySelector("#scoreT2").textContent = "".concat(M.length, " ").concat(T.bars, " · ").concat(S.n, " ").concat(T.notes);
    const sh = p.querySelector("#scoreShow");
    if (sh) sh.textContent = S.view ? T.hide : T.show;
  }
  function stamp() {
    const d = /* @__PURE__ */ new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0") + "-" + String(d.getHours()).padStart(2, "0") + String(d.getMinutes()).padStart(2, "0");
  }
  function start() {
    const ctx = MOTS.audioCtx && MOTS.audioCtx();
    if (!ctx || ctx.state !== "running") {
      const p = panel();
      p.className = "";
      p.innerHTML = '<div style="display:flex;justify-content:space-between;gap:10px;align-items:center"><span>'.concat(esc(T.start), '</span><button type="button" class="sec" id="scoreClose" style="border-radius:6px;padding:6px 10px">').concat(esc(T.close), "</button></div>");
      p.querySelector("#scoreClose").onclick = () => p.remove();
      return;
    }
    S.ctx = ctx;
    S.t0 = ctx.currentTime;
    S.parts = {};
    S.bars = [];
    S.sections = [];
    S.held = {};
    S.n = 0;
    S.stopT = null;
    S.page = pageName();
    try {
      S.info = MOTS.scoreInfo ? MOTS.scoreInfo() : null;
    } catch (e) {
      S.info = null;
    }
    S.tempo = 60;
    S.on = true;
    btn.classList.add("on");
    btn.setAttribute("aria-pressed", "true");
    const upd = () => {
      btn.innerHTML = '<span aria-hidden="true">■</span> ' + esc(T.stop) + " " + clock(now() - S.t0);
      try {
        S.info = MOTS.scoreInfo ? MOTS.scoreInfo() || S.info : S.info;
      } catch (e) {
      }
      if (document.getElementById("scorePanel")) syncPanel();
      if (S.view && !LOWP) draw(false);
    };
    upd();
    tick = setInterval(upd, 500);
    syncPanel();
  }
  function stop() {
    if (!S.on) return;
    closeHeld();
    S.stopT = now();
    S.on = false;
    clearInterval(tick);
    btn.classList.remove("on");
    btn.setAttribute("aria-pressed", "false");
    label();
    if (S.view) draw(true);
    lastURLs.forEach((u) => URL.revokeObjectURL(u));
    lastURLs = [];
    const base = S.page + "-" + stamp(), M = measures();
    const xml = new Blob([musicXML()], { type: "application/vnd.recordare.musicxml+xml" }), mid = new Blob([midiFile()], { type: "audio/midi" });
    const ux = URL.createObjectURL(xml), um = URL.createObjectURL(mid);
    lastURLs.push(ux, um);
    const p = panel();
    p.className = "";
    p.innerHTML = '<div class="t">'.concat(esc(T.done), " · ").concat(clock(S.stopT - S.t0), '</div><div class="n" style="color:#a39c89">').concat(M.length, " ").concat(esc(T.bars), " · ").concat(S.n, " ").concat(esc(T.notes), '</div>\n    <div class="row"><a class="pri" href="').concat(um, '" download="').concat(base, '.mid">').concat(esc(T.midi), '</a><a class="pri" href="').concat(ux, '" download="').concat(base, '.musicxml">').concat(esc(T.xml), '</a></div>\n    <div class="row"><button type="button" class="sec" id="scoreClose">').concat(esc(T.close), '</button></div><div class="nm">').concat(esc(base), ".mid · ").concat(esc(base), '.musicxml</div><div class="nm">').concat(esc(T.tip), "</div>");
    p.querySelector("#scoreClose").onclick = () => p.remove();
    if (window.claude && window.claude.use) p.querySelectorAll("a[download]").forEach((a) => {
      a.onclick = async (e) => {
        e.preventDefault();
        let dl = null;
        try {
          dl = await window.claude.use("downloads");
        } catch (x) {
        }
        if (!dl) return;
        try {
          await dl.save({ filename: a.getAttribute("download"), data: a.href === um ? mid : xml });
        } catch (x) {
        }
      };
    });
    MOTS.score.last = { xml, mid, base };
  }
  btn.onclick = async () => {
    if (S.on) {
      stop();
      return;
    }
    const ctx = MOTS.audioCtx && MOTS.audioCtx();
    if (!ctx || ctx.state !== "running") {
      const s = document.querySelector(rec.dataset.start);
      if (s && s.getAttribute("aria-pressed") !== "true") s.click();
      await new Promise((r) => setTimeout(r, 600));
    }
    start();
  };
  MOTS.score.start = start;
  MOTS.score.stop = stop;
  MOTS.score.xml = musicXML;
  MOTS.score.midi = midiFile;
  MOTS.score.abc = () => {
    const M = measures();
    return abcOf(Math.max(0, M.length - 4), M.length, 6);
  };
  MOTS.score.state = S;
  MOTS.score.view = view;
  MOTS.score.draw = () => draw(true);
})();
