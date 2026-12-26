(() => {
  "use strict";
  const T = {
    stage: "Scène",
    title: "Direct et scène",
    output: "Sortie",
    hrtf: "Casque",
    stereo: "Enceintes",
    pa: "Sono",
    mono: "Mono",
    "5.1": "5.1",
    s51No: "Le 5.1 demande une sortie à six canaux, et cet appareil en propose {n}. Branchez un ordinateur à un récepteur 5.1 en HDMI (réglé sur PCM multicanal) ou utilisez une carte son USB 5.1. Les téléphones ne donnent au navigateur que de la stéréo.",
    test: "Tester les enceintes",
    outNote: { hrtf: "Placement 3D complet, pour le casque.", stereo: "Gauche et droite simples, pour une paire d’enceintes.", pa: "Pour une sono dans une salle : la stéréo est resserrée afin que les personnes proches d’une enceinte entendent chaque dieu.", "5.1": "Vrai surround : chaque dieu vient de sa propre direction autour de la salle, devant, sur les côtés ou derrière, avec les basses dans le caisson. Enceintes selon la disposition 5.1 standard ; utilisez Tester les enceintes pour vérifier le câblage.", mono: "Tout dans les deux enceintes : pour une sono mono, ou une seule enceinte." },
    midi: "Sortie MIDI",
    midiOff: "Désactivée",
    midiConnect: "Connecter le MIDI",
    midiNone: "Aucun appareil MIDI trouvé. Branchez-en un, puis appuyez de nouveau sur Connecter.",
    midiNo: "Ce navigateur n’a pas de Web MIDI. Utilisez Chrome ou Edge sur Android, Windows, Mac ou Linux (pas sur iPhone).",
    midiDenied: "L’autorisation MIDI a été refusée.",
    clock: "Envoyer l’horloge MIDI",
    midiMap: "Ce qui est envoyé",
    map: "Chaque dieu joue sur son propre canal MIDI, avec sa hauteur réelle : 1 Hélios (Soleil), 2 Hermès, 3 Aphrodite, 4 Gaïa, 5 Arès, 6 Zeus, 7 Cronos, 8 Ouranos, 9 Poséidon, 10 lunes de Jupiter, 11 tout le reste. Sur une console lumière, n’importe quelle note d’un canal peut déclencher la scène de ce dieu. Le canal 16 porte le spectacle : CC 20 la section (intro 0, groove 32, montée 64, drop 96, break 127), CC 21 le volume global, et une note à chaque changement de section (36 intro, 37 groove, 38 montée, 39 drop, 40 break). Les bourdons du cadran envoient aussi CC 20 sur leur propre canal pour leur volume.",
    proj: "Vue projecteur",
    projNote: "Plein écran, commandes masquées. Touchez le bouton du coin ou appuyez sur Échap pour revenir.",
    exit: "Quitter la vue projecteur",
    awake: "Garder l’écran allumé",
    close: "Fermer"
  };
  const LS = { get: (k) => {
    try {
      return localStorage.getItem(k);
    } catch (e) {
      return null;
    }
  }, set: (k, v) => {
    try {
      localStorage.setItem(k, v);
    } catch (e) {
    }
  } };
  const MOTS = window.MOTS = window.MOTS || {};
  const LANG = (document.documentElement.lang || "en").slice(0, 2);
  const QT = {
    en: { later: "The reverb and panning change at once; the number of voices, when the sound next starts.", q: "Quality", min: "Lightest", eco: "Eco", std: "Standard", high: "High", note: { min: "For phones that cannot keep up: a few voices, no echo, simple panning.", eco: "Fewer voices, plain panning and a light echo: for old phones and busy rooms.", std: "The usual balance of voices and effects.", high: "A convolution reverb instead of echoes, more voices and smoother filters: for computers and good tablets." }, level: "Level", tip: "Headphones and speakers are fine as they are. For a PA, take the sound out through a USB audio interface or DAC for a clean line level; the level here is kept just under the limit, so a hot input, not the app, is what distorts.", lim: "limiting", auto: "Auto", autoNote: "The app chooses for this device and lightens the sound if it falls behind. Now:" },
    pl: { later: "Pogłos i panorama zmieniają się od razu; liczba głosów — przy następnym uruchomieniu dźwięku.", q: "Jakość", min: "Najlżejsza", eco: "Eko", std: "Standardowa", high: "Wysoka", note: { min: "Dla telefonów, które nie nadążają: kilka głosów, bez echa, proste panoramowanie.", eco: "Mniej głosów, proste panoramowanie i lekkie echo: dla starych telefonów i obciążonych urządzeń.", std: "Zwykła równowaga głosów i efektów.", high: "Pogłos splotowy zamiast ech, więcej głosów i gładsze filtry: dla komputerów i dobrych tabletów." }, level: "Poziom", tip: "Słuchawki i głośniki wystarczą takie, jakie są. Do nagłośnienia wyprowadź dźwięk przez interfejs audio USB lub przetwornik DAC, aby mieć czysty poziom liniowy; tutaj poziom jest trzymany tuż pod granicą, więc zniekształca za gorące wejście, nie aplikacja.", lim: "ogranicza", auto: "Auto", autoNote: "Aplikacja sama dobiera jakość do tego urządzenia i odciąża dźwięk, gdy nie nadąża. Teraz:" },
    cy: { later: "Mae’r atsain a’r panio yn newid ar unwaith; nifer y lleisiau, pan fydd y sain yn dechrau nesaf.", q: "Ansawdd", min: "Ysgafnaf", eco: "Eco", std: "Safonol", high: "Uchel", note: { min: "Ar gyfer ffonau na allant gadw i fyny: ychydig o leisiau, dim adlais, panio syml.", eco: "Llai o leisiau, panio plaen ac adlais ysgafn: ar gyfer hen ffonau a dyfeisiau prysur.", std: "Y cydbwysedd arferol o leisiau ac effeithiau.", high: "Atsain convolution yn lle adleisiau, mwy o leisiau a hidlwyr llyfnach: ar gyfer cyfrifiaduron a thabledi da." }, level: "Lefel", tip: "Mae clustffonau a seinyddion yn iawn fel y maent. Ar gyfer PA, ewch â’r sain allan drwy ryngwyneb sain USB neu DAC er mwyn cael lefel llinell lân; yma cedwir y lefel ychydig o dan y terfyn, felly mewnbwn rhy boeth, nid yr ap, sy’n ystumio.", lim: "yn cyfyngu", auto: "Awtomatig", autoNote: "Mae’r ap yn dewis ar gyfer y ddyfais hon ac yn ysgafnhau’r sain os yw’n methu cadw i fyny. Nawr:" },
    de: { later: "Hall und Panorama ändern sich sofort; die Zahl der Stimmen beim nächsten Start des Klangs.", q: "Qualität", min: "Minimal", eco: "Öko", std: "Standard", high: "Hoch", note: { min: "Für Telefone, die nicht mitkommen: wenige Stimmen, kein Echo, einfaches Panorama.", eco: "Weniger Stimmen, einfaches Panorama und ein leichtes Echo: für alte Telefone und ausgelastete Geräte.", std: "Die übliche Balance aus Stimmen und Effekten.", high: "Ein Faltungshall statt Echos, mehr Stimmen und weichere Filter: für Computer und gute Tablets." }, level: "Pegel", tip: "Kopfhörer und Lautsprecher sind so in Ordnung. Für eine PA den Ton über ein USB-Audiointerface oder einen DAC ausgeben, damit ein sauberer Line-Pegel anliegt; der Pegel hier bleibt knapp unter der Grenze, verzerrt wird also ein zu heißer Eingang, nicht die App.", lim: "begrenzt", auto: "Auto", autoNote: "Die App wählt für dieses Gerät und macht den Klang leichter, wenn es nicht mitkommt. Jetzt:" },
    es: { later: "La reverberación y el panorama cambian al instante; el número de voces, la próxima vez que empiece el sonido.", q: "Calidad", min: "Mínima", eco: "Eco", std: "Estándar", high: "Alta", note: { min: "Para teléfonos que no dan abasto: pocas voces, sin eco y un panorama sencillo.", eco: "Menos voces, panorama sencillo y un eco ligero: para teléfonos antiguos y dispositivos saturados.", std: "El equilibrio habitual de voces y efectos.", high: "Una reverberación por convolución en lugar de ecos, más voces y filtros más suaves: para ordenadores y buenas tabletas." }, level: "Nivel", tip: "Los auriculares y los altavoces van bien tal como están. Para un equipo de PA, saca el sonido por una interfaz de audio USB o un DAC para tener un nivel de línea limpio; aquí el nivel se mantiene justo bajo el límite, así que lo que distorsiona es una entrada demasiado alta, no la aplicación.", lim: "limitando", auto: "Auto", autoNote: "La aplicación elige para este dispositivo y aligera el sonido si no da abasto. Ahora:" },
    fr: { later: "La réverbération et le panoramique changent aussitôt ; le nombre de voix, au prochain démarrage du son.", q: "Qualité", min: "Minimale", eco: "Éco", std: "Standard", high: "Haute", note: { min: "Pour les téléphones qui ne suivent pas : quelques voix, pas d’écho, un panoramique simple.", eco: "Moins de voix, un panoramique simple et un écho léger : pour les vieux téléphones et les appareils chargés.", std: "L’équilibre habituel entre voix et effets.", high: "Une réverbération à convolution au lieu d’échos, plus de voix et des filtres plus doux : pour les ordinateurs et les bonnes tablettes." }, level: "Niveau", tip: "Casque et enceintes conviennent tels quels. Pour une sono, sortez le son par une interface audio USB ou un DAC afin d’avoir un niveau ligne propre ; ici le niveau reste juste sous la limite, donc c’est une entrée trop chaude qui distord, pas l’application.", lim: "limitation", auto: "Auto", autoNote: "L’application choisit pour cet appareil et allège le son s’il ne suit pas. Maintenant :" },
    it: { later: "Riverbero e panoramica cambiano subito; il numero di voci, al prossimo avvio del suono.", q: "Qualità", min: "Minima", eco: "Eco", std: "Standard", high: "Alta", note: { min: "Per i telefoni che non stanno al passo: poche voci, niente eco, panoramica semplice.", eco: "Meno voci, panoramica semplice e un’eco leggera: per telefoni vecchi e dispositivi sotto carico.", std: "Il consueto equilibrio di voci ed effetti.", high: "Un riverbero a convoluzione al posto delle eco, più voci e filtri più morbidi: per computer e buoni tablet." }, level: "Livello", tip: "Cuffie e altoparlanti vanno bene così come sono. Per un impianto PA, porta il suono fuori con un’interfaccia audio USB o un DAC per avere un livello di linea pulito; qui il livello resta appena sotto il limite, quindi a distorcere è un ingresso troppo caldo, non l’app.", lim: "limitazione", auto: "Auto", autoNote: "L’app sceglie per questo dispositivo e alleggerisce il suono se non sta al passo. Ora:" },
    zh: { later: "混响和声像立即生效；声部数量在下次开始声音时生效。", q: "音质", min: "最轻", eco: "省电", std: "标准", high: "高", note: { min: "适合跟不上的手机：少量声部，没有回声，简单的声像。", eco: "更少的声部、简单的声像和轻微的回声：适合旧手机和负载较重的设备。", std: "声部与效果的常规平衡。", high: "用卷积混响代替回声，更多声部、更平滑的滤波：适合电脑和性能好的平板。" }, level: "电平", tip: "耳机和音箱按原样使用即可。接扩声系统时，请通过 USB 声卡或 DAC 输出，以获得干净的线路电平；这里的电平始终保持在上限之下，因此失真来自过热的输入，而不是本应用。", lim: "限幅中", auto: "自动", autoNote: "由应用为此设备选择，跟不上时减轻声音负载。当前：" },
    ja: { later: "リバーブとパンはすぐに変わります。声部の数は、次に音を始めたときに変わります。", q: "音質", min: "最軽量", eco: "エコ", std: "標準", high: "高", note: { min: "処理が追いつかない端末向け。声部は少なく、エコーなし、単純なパン。", eco: "声部を減らし、単純なパンと軽いエコー。古い端末や負荷の高い端末向け。", std: "声部と効果の通常のバランス。", high: "エコーの代わりにコンボリューション・リバーブ、より多くの声部、より滑らかなフィルター。パソコンや性能のよいタブレット向け。" }, level: "レベル", tip: "ヘッドホンやスピーカーはそのままで問題ありません。PA につなぐときは USB オーディオインターフェースや DAC を通して出力し、きれいなライン・レベルにしてください。ここでのレベルは常に上限のすぐ下に保たれるので、歪むとすれば入力が大きすぎるためで、アプリのせいではありません。", lim: "リミッター動作中", auto: "自動", autoNote: "アプリがこの端末に合わせて選び、追いつかないときは音を軽くします。現在：" },
    vi: { later: "Tiếng vang và vị trí âm thanh thay đổi ngay; số giọng thay đổi khi âm thanh bắt đầu lần tới.", q: "Chất lượng", min: "Nhẹ nhất", eco: "Tiết kiệm", std: "Chuẩn", high: "Cao", note: { min: "Cho điện thoại không theo kịp: vài giọng, không tiếng vọng, định vị đơn giản.", eco: "Ít giọng hơn, định vị đơn giản và tiếng vọng nhẹ: cho điện thoại cũ và thiết bị đang bận.", std: "Cân bằng thường dùng giữa các giọng và hiệu ứng.", high: "Tiếng vang tích chập thay cho tiếng vọng, nhiều giọng hơn và bộ lọc mượt hơn: cho máy tính và máy tính bảng tốt." }, level: "Mức", tip: "Tai nghe và loa dùng được như vốn có. Với hệ thống PA, hãy đưa âm thanh ra qua giao diện âm thanh USB hoặc DAC để có mức line sạch; mức ở đây luôn được giữ ngay dưới giới hạn, nên nếu có méo tiếng thì do đầu vào quá nóng, không phải do ứng dụng.", lim: "đang giới hạn", auto: "Tự động", autoNote: "Ứng dụng tự chọn cho thiết bị này và làm nhẹ âm thanh nếu máy không theo kịp. Hiện tại:" },
    bg: { later: "Ревърбът и панорамата се променят веднага; броят на гласовете – при следващото пускане на звука.", q: "Качество", min: "Най-лек", eco: "Икономичен", std: "Стандартен", high: "Висок", note: { min: "За телефони, които не смогват: няколко гласа, без ехо, проста панорама.", eco: "По-малко гласове, проста панорама и леко ехо: за стари телефони и натоварени устройства.", std: "Обичайният баланс между гласове и ефекти.", high: "Конволюционен ревърб вместо ехо, повече гласове и по-плавни филтри: за компютри и добри таблети." }, level: "Ниво", tip: "Слушалките и тонколоните са наред и така. За озвучителна система изведи звука през USB аудиоинтерфейс или DAC за чисто линейно ниво; нивото тук се държи точно под границата, така че изкривява твърде силният вход, а не приложението.", lim: "ограничаване", auto: "Авто", autoNote: "Приложението избира за това устройство и олекотява звука, ако то не смогва. Сега:" },
    pt: { later: "O reverb e o pan mudam na hora; o número de vozes, na próxima vez que o som começar.", q: "Qualidade", min: "Mínima", eco: "Econômico", std: "Padrão", high: "Alta", note: { min: "Para celulares que não dão conta: poucas vozes, sem eco e pan simples.", eco: "Menos vozes, pan simples e um eco leve: para celulares antigos e aparelhos sobrecarregados.", std: "O equilíbrio habitual entre vozes e efeitos.", high: "Um reverb de convolução em vez de ecos, mais vozes e filtros mais suaves: para computadores e bons tablets." }, level: "Nível", tip: "Fones de ouvido e alto-falantes funcionam bem como estão. Para um sistema de som (PA), tire o som por uma interface de áudio USB ou um DAC para ter um nível de linha limpo; aqui o nível fica logo abaixo do limite, então o que distorce é uma entrada quente demais, não o app.", lim: "limitando", auto: "Auto", autoNote: "O app escolhe para este aparelho e deixa o som mais leve se ele não der conta. Agora:" },
    nn: { later: "Romklangen og panoreringa blir endra med éin gong; talet på stemmer neste gong lyden startar.", q: "Kvalitet", min: "Lettast", eco: "Øko", std: "Standard", high: "Høg", note: { min: "For telefonar som ikkje heng med: nokre få stemmer, inkje ekko, enkel panorering.", eco: "Færre stemmer, enkel panorering og eit lett ekko: for gamle telefonar og travle rom.", std: "Den vanlege balansen mellom stemmer og effektar.", high: "Ein konvolusjonsromklang i staden for ekko, fleire stemmer og jamnare filter: for datamaskiner og gode nettbrett." }, level: "Nivå", tip: "Hovudtelefonar og høgtalarar går fint som dei er. For ei PA kan du ta lyden ut gjennom eit USB-lydgrensesnitt eller ein DAC for eit reint linjenivå; nivået her blir halde like under grensa, så det er eit for sterkt inngangssignal, ikkje appen, som forvrengjer.", lim: "avgrensar", auto: "Auto", autoNote: "Appen vel for denne eininga og gjer lyden lettare om ho ikkje heng med. No:" },
    nb: { later: "Romklangen og panoreringen endres med én gang; antall stemmer neste gang lyden starter.", q: "Kvalitet", min: "Lettest", eco: "Øko", std: "Standard", high: "Høy", note: { min: "For telefoner som ikke henger med: noen få stemmer, ikke noe ekko, enkel panorering.", eco: "Færre stemmer, enkel panorering og et lett ekko: for gamle telefoner og travle rom.", std: "Den vanlige balansen mellom stemmer og effekter.", high: "En konvolusjonsromklang i stedet for ekko, flere stemmer og jevnere filtre: for datamaskiner og gode nettbrett." }, level: "Nivå", tip: "Hodetelefoner og høyttalere går fint som de er. For en PA kan du ta lyden ut gjennom et USB-lydgrensesnitt eller en DAC for et rent linjenivå; nivået her holdes like under grensen, så det er et for sterkt inngangssignal, ikke appen, som forvrenger.", lim: "begrenser", auto: "Auto", autoNote: "Appen velger for denne enheten og gjør lyden lettere hvis den ikke henger med. Nå:" }
  };
  const Q = QT[LANG] || QT.en;
  const LOWP = matchMedia("(hover:none)").matches || /Android|iPhone|iPad/i.test(navigator.userAgent);
  const QRANK = { min: 0, eco: 1, std: 2, high: 3 };
  const qcap = () => {
    const c = LS.get("mots.qcap");
    return QRANK[c] != null ? c : null;
  };
  const capped = (q) => {
    const c = qcap();
    return !!c && QRANK[q] > QRANK[c];
  };
  const qDefault = () => LOWP ? "eco" : (navigator.hardwareConcurrency || 4) < 4 ? "std" : "high";
  let quality = LS.get("mots.quality");
  if (!["min", "eco", "std", "high"].includes(quality)) quality = qDefault();
  if (capped(quality)) quality = qcap();
  const qFns = [];
  MOTS.quality = () => quality;
  MOTS.qualityText = Q;
  MOTS.onQuality = (fn) => {
    qFns.push(fn);
  };
  MOTS.setQuality = (q, tmp) => {
    if (!QT.en[q] || q === quality || capped(q)) return;
    quality = q;
    if (!tmp) LS.set("mots.quality", q);
    qFns.forEach((f) => {
      try {
        f(q);
      } catch (e) {
      }
    });
    syncQ();
  };
  MOTS.qualityAuto = () => LS.get("mots.quality.manual") !== "1";
  MOTS.setAuto = () => {
    try {
      localStorage.removeItem("mots.quality.manual");
      localStorage.removeItem("mots.quality");
    } catch (e) {
    }
    const d = qDefault(), q = capped(d) ? qcap() : d;
    if (q !== quality) {
      quality = q;
      qFns.forEach((f) => {
        try {
          f(q);
        } catch (e) {
        }
      });
    }
    syncQ();
  };
  let VIS_T = 0;
  document.addEventListener("visibilitychange", () => {
    VIS_T = performance.now();
  });
  {
    const LP = /* @__PURE__ */ new Map();
    const st = (c) => {
      let s = LP.get(c);
      if (!s) {
        s = { f: [0, 0, -1], u: [0, 1, 0], p: [0, 0, 0], list: /* @__PURE__ */ new Set(), all: true };
        LP.set(c, s);
      }
      return s;
    };
    const panOf = (s, n) => {
      const x = n.__x - s.p[0], y = n.__y - s.p[1], z = n.__z - s.p[2], d = Math.hypot(x, y, z);
      if (d < 1e-9) return 0;
      const f = s.f, u = s.u, rx = f[1] * u[2] - f[2] * u[1], ry = f[2] * u[0] - f[0] * u[2], rz = f[0] * u[1] - f[1] * u[0], rl = Math.hypot(rx, ry, rz) || 1;
      return Math.max(-1, Math.min(1, (x * rx + y * ry + z * rz) / (d * rl)));
    };
    const apply = (c, s, n) => {
      const v = panOf(s, n);
      if (Math.abs(v - n.__pan) < 0.01) return;
      const t = c.currentTime, pp = n.pan;
      try {
        pp.setTargetAtTime(v, t, 0.02);
      } catch (e) {
        pp.value = v;
      }
      n.__pan = v;
    };
    let T2 = null;
    const tick = () => {
      let any = false;
      LP.forEach((s, c) => {
        if (c.state === "closed") {
          LP.delete(c);
          return;
        }
        s.list.forEach((n) => {
          any = true;
          if (s.all || n.__d) {
            n.__d = false;
            apply(c, s, n);
          }
        });
        s.all = false;
      });
      if (!any) {
        clearInterval(T2);
        T2 = null;
      }
    };
    const prm = (n, v0) => {
      let v = v0;
      const o = {
        get value() {
          return v;
        },
        set value(x) {
          if (isFinite(x)) {
            v = +x;
            n.__d = true;
          }
        },
        defaultValue: v0,
        minValue: -34e37,
        maxValue: 34e37,
        automationRate: "a-rate",
        setValueAtTime(x) {
          o.value = x;
          return o;
        },
        setTargetAtTime(x) {
          o.value = x;
          return o;
        },
        linearRampToValueAtTime(x) {
          o.value = x;
          return o;
        },
        exponentialRampToValueAtTime(x) {
          o.value = x;
          return o;
        },
        setValueCurveAtTime(a) {
          if (a && a.length) o.value = a[a.length - 1];
          return o;
        },
        cancelScheduledValues() {
          return o;
        },
        cancelAndHoldAtTime() {
          return o;
        }
      };
      return o;
    };
    MOTS.lite = {
      on: () => quality === "min",
      panner(c) {
        const n = c.createStereoPanner(), s = st(c);
        n.__lite = true;
        n.__x = 0;
        n.__y = 0;
        n.__z = -1;
        n.__pan = 0;
        const px = prm(n, 0), py = prm(n, 0), pz = prm(n, 0);
        Object.defineProperty(n, "__x", { get: () => px.value });
        Object.defineProperty(n, "__y", { get: () => py.value });
        Object.defineProperty(n, "__z", { get: () => pz.value });
        n.positionX = px;
        n.positionY = py;
        n.positionZ = pz;
        n.orientationX = prm(n, 1);
        n.orientationY = prm(n, 0);
        n.orientationZ = prm(n, 0);
        n.setPosition = (x, y, z) => {
          px.value = x;
          py.value = y;
          pz.value = z;
        };
        n.setOrientation = () => {
        };
        Object.assign(n, { panningModel: "equalpower", distanceModel: "linear", refDistance: 1, maxDistance: 1e4, rolloffFactor: 0, coneInnerAngle: 360, coneOuterAngle: 360, coneOuterGain: 0 });
        const dc = n.disconnect;
        n.disconnect = function(...a) {
          if (!a.length) s.list.delete(n);
          return dc.apply(n, a);
        };
        s.list.add(n);
        n.__d = true;
        if (!T2) T2 = setInterval(tick, 50);
        return n;
      },
      // where the listener is and faces: f forward, u up, p position (any may be left out)
      listen(c, o) {
        if (!c || !o) return;
        const s = st(c);
        ["f", "u", "p"].forEach((k) => {
          if (o[k]) s[k] = o[k].slice(0, 3);
        });
        s.all = true;
      }
    };
  }
  {
    const QD = { en: "Lighter sound for this device, so it plays smoothly (Stage → Quality: ", pl: "Lżejszy dźwięk dla tego urządzenia, żeby grało płynnie (Scena → Jakość: ", cy: "Sain ysgafnach i’r ddyfais hon, er mwyn iddi chwarae’n llyfn (Llwyfan → Ansawdd: ", de: "Leichterer Klang für dieses Gerät, damit es flüssig spielt (Bühne → Qualität: ", es: "Sonido más ligero para este dispositivo, para que suene fluido (Escenario → Calidad: ", fr: "Son allégé pour cet appareil, pour une lecture fluide (Scène → Qualité : ", it: "Suono più leggero per questo dispositivo, perché suoni fluido (Palco → Qualità: ", zh: "为此设备减轻声音负载，让播放更流畅（舞台 → 音质：", ja: "この端末向けに音を軽くして、なめらかに再生します（ステージ → 音質：", vi: "Âm thanh nhẹ hơn cho thiết bị này để phát mượt mà (Sân khấu → Chất lượng: ", bg: "По-лек звук за това устройство, за да свири гладко (Сцена → Качество: ", pt: "Som mais leve para este aparelho, para tocar sem travar (Palco → Qualidade: ", nn: "Lettare lyd for denne eininga, så han blir spela jamt (Scene → Kvalitet: ", nb: "Lettere lyd for denne enheten, så den spilles jevnt (Scene → Kvalitet: " };
    let last = null, bad = 0, cool = 0;
    const say = (q) => {
      const t = document.createElement("div");
      t.setAttribute("role", "status");
      t.style.cssText = 'position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:9500;max-width:min(92vw,560px);background:#13162a;color:#e9e1cc;border:1px solid #c9984f;border-radius:12px;padding:10px 14px;font:15px/1.4 "Alegreya Sans",system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.5);transition:opacity .6s';
      const zh = LANG === "zh" || LANG === "ja";
      t.textContent = (QD[LANG] || QD.en) + (QT[LANG] || QT.en)[q] + (zh ? "）" : ")");
      document.body.appendChild(t);
      setTimeout(() => {
        t.style.opacity = "0";
        setTimeout(() => t.remove(), 700);
      }, 7e3);
    };
    let seen = null;
    setInterval(() => {
      const c = ctx;
      if (c && c !== seen) {
        seen = c;
        c.addEventListener("statechange", () => {
          last = null;
        });
      }
      if (!c || c.state !== "running" || document.hidden || performance.now() - VIS_T < 8e3 || MOTS.projPaused) {
        last = null;
        return;
      }
      const now = { w: performance.now() / 1e3, a: c.currentTime, u: c.playoutStats ? c.playoutStats.fallbackFramesEvents || 0 : null };
      if (last) {
        const lag = now.w - last.w - (now.a - last.a), under = now.u != null && last.u != null && now.u > last.u;
        if (lag > 0.05 || under) bad++;
        else bad = Math.max(0, bad - 1);
      }
      last = now;
      if (cool > 0) {
        cool--;
        return;
      }
      if (bad >= 2 && quality !== "min") {
        const q = quality === "high" ? "std" : quality === "std" ? "eco" : "min", hand = LS.get("mots.quality.manual") === "1";
        bad = 0;
        cool = 5;
        MOTS.setQuality(q, hand);
        say(q);
        if (!document.hidden && LS.get("mots.quality.manual") !== "1") {
          LS.set("mots.qcap", q);
          if (MOTS.greyRefresh) MOTS.greyRefresh();
        }
        if (q === "min" && LOWP) {
          try {
            if (!LS.get("mots.afix") && LS.get("mots.route") !== "media") {
              LS.set("mots.afix", "1");
              if (window.MOTS_COMPAT && MOTS_COMPAT.flog) MOTS_COMPAT.flog("larger output buffer from the next start (stepped down to Lightest)");
            }
          } catch (e) {
          }
        }
      }
    }, 2e3);
  }
  MOTS.makeIR = (c, sec = 3.2) => {
    const len = Math.floor(c.sampleRate * sec), buf = c.createBuffer(2, len, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      let lp = 0;
      for (let k = 0; k < len; k++) {
        const t = k / len;
        const w = (Math.random() * 2 - 1) * Math.pow(1 - t, 2.6);
        lp += (w - lp) * (0.55 - 0.4 * t);
        d[k] = k < c.sampleRate * 0.012 ? 0 : lp;
      }
      [0.019, 0.027, 0.041, 0.053].forEach((s, j) => {
        const at = Math.floor(s * c.sampleRate * (1 + ch * 0.07));
        if (at < len) d[at] += 0.5 / (j + 1);
      });
    }
    return buf;
  };
  let ctx = null, mode = LS.get("mots.out"), inNode = null, an = null, G = null;
  const outFns = [];
  const _c = AudioNode.prototype.connect;
  function build(c) {
    ctx = c;
    inNode = c.createGain();
    inNode.channelCount = 2;
    inNode.channelCountMode = "explicit";
    inNode.channelInterpretation = "speakers";
    const sp = c.createChannelSplitter(2), mg = c.createChannelMerger(2);
    try {
      SAFE = c.createDynamicsCompressor();
      SAFE.threshold.value = BG_PHONE ? -3 : -1.5;
      SAFE.knee.value = 0;
      SAFE.ratio.value = 20;
      SAFE.attack.value = 2e-3;
      SAFE.release.value = 0.1;
      _c.call(inNode, SAFE);
      const st = c.createGain();
      st.gain.value = BG_PHONE ? 0.67 : 1;
      _c.call(SAFE, st);
      _c.call(st, sp);
    } catch (e) {
      SAFE = null;
      _c.call(inNode, sp);
    }
    G = { ll: c.createGain(), lr: c.createGain(), rl: c.createGain(), rr: c.createGain() };
    _c.call(sp, G.ll, 0);
    _c.call(sp, G.lr, 0);
    _c.call(sp, G.rl, 1);
    _c.call(sp, G.rr, 1);
    _c.call(G.ll, mg, 0, 0);
    _c.call(G.rl, mg, 0, 0);
    _c.call(G.lr, mg, 0, 1);
    _c.call(G.rr, mg, 0, 1);
    let lite = false;
    try {
      lite = localStorage.getItem("mots.afix.lite") === "1";
    } catch (e) {
    }
    if (lite) GUARD = c.createGain();
    else {
      GUARD = c.createWaveShaper();
      GUARD.curve = softCurve();
      GUARD.oversample = guardOS();
    }
    _c.call(mg, GUARD);
    _c.call(GUARD, c.destination);
    an = c.createAnalyser();
    an.fftSize = 1024;
    _c.call(GUARD, an);
    setWidth(true);
  }
  let GUARD = null, SAFE = null;
  const guardOS = () => {
    const q = BG.q0 || quality;
    return q === "eco" || q === "min" ? "none" : q === "high" ? "4x" : "2x";
  };
  qFns.push(() => {
    if (GUARD && "oversample" in GUARD) GUARD.oversample = guardOS();
  });
  const WIDTH = { hrtf: 1, stereo: 1, pa: 0.55, mono: 0 };
  function setWidth(now) {
    var _a;
    if (!G) return;
    const w = (_a = WIDTH[mode]) != null ? _a : 1, a = (1 + w) / 2, b = (1 - w) / 2, t = ctx.currentTime, tc = now ? 1e-3 : 0.08;
    G.ll.gain.setTargetAtTime(a, t, tc);
    G.rr.gain.setTargetAtTime(a, t, tc);
    G.lr.gain.setTargetAtTime(b, t, tc);
    G.rl.gain.setTargetAtTime(b, t, tc);
  }
  AudioNode.prototype.connect = function(t, ...r) {
    try {
      if (t instanceof AudioDestinationNode && !r.length) {
        if (!inNode || ctx !== this.context) build(this.context);
        return _c.call(this, inNode);
      }
    } catch (e) {
    }
    return _c.call(this, t, ...r);
  };
  MOTS.onOut = (fn) => {
    outFns.push(fn);
    if (mode) fn(mode);
  };
  MOTS.setOut = (m) => {
    if (m === "5.1" && !surOK()) {
      msgOut(T.s51No.replace("{n}", MOTS.surround ? MOTS.surround.channels() : 2));
      return;
    }
    mode = m;
    LS.set("mots.out", m);
    if (MOTS.surround && SUR.cfg) surApply(m === "5.1");
    setWidth();
    outFns.forEach((f) => f(m));
    syncOut();
  };
  MOTS.outMode = () => mode;
  MOTS.audioCtx = () => ctx;
  MOTS.defaultOut = (m) => {
    if (!mode) mode = m;
    syncOut();
  };
  const bgNote = (t) => {
    try {
      window.MOTS_COMPAT && MOTS_COMPAT.bgNote && MOTS_COMPAT.bgNote(t);
    } catch (e) {
    }
  };
  {
    const S0 = AudioContext.prototype.suspend;
    AudioContext.prototype.suspend = function() {
      this.__ownSus = performance.now();
      return S0.apply(this, arguments);
    };
  }
  const BG = {
    el: null,
    msd: null,
    on: false,
    q: [],
    w: null,
    ms: false,
    gD: null,
    gS: null,
    c: null,
    mode: null,
    rt: 0,
    st: { n: 0, hid: 0, w0: 0, a0: 0, lastW: 0, gaps: 0, max: 0, agc: 0, state: false }
  };
  {
    const m = (location.search.match(/[?&]bg=(mix|stream)\b/) || [])[1];
    if (m) LS.set("mots.bg", m);
  }
  const bgMode = () => BG.mode || (BG.mode = LS.get("mots.bg") || (/iPhone|iPad|Macintosh/i.test(navigator.userAgent) && !/Android/i.test(navigator.userAgent) ? "stream" : "mix"));
  function bgIcon() {
    const l = document.querySelector('link[rel~="icon"],link[rel="apple-touch-icon"]');
    return l ? l.href : "";
  }
  function bgSession(state) {
    const ms = navigator.mediaSession;
    if (!ms) return;
    try {
      if (!BG.ms) {
        BG.ms = true;
        ms.setActionHandler("pause", () => {
          MOTS.projPaused = true;
          try {
            ctx && ctx.suspend();
          } catch (e) {
          }
          if (BG.el) BG.el.pause();
          ms.playbackState = "paused";
        });
        ms.setActionHandler("play", () => {
          MOTS.projPaused = false;
          try {
            ctx && ctx.resume();
          } catch (e) {
          }
          if (BG.el && BG.on) BG.el.play().catch(() => {
          });
          ms.playbackState = "playing";
        });
        try {
          ms.setActionHandler("stop", () => {
            MOTS.projPaused = true;
            try {
              ctx && ctx.suspend();
            } catch (e) {
            }
            if (BG.el) BG.el.pause();
            ms.playbackState = "paused";
          });
        } catch (e) {
        }
      }
      const ic = bgIcon();
      ms.metadata = new MediaMetadata({ title: document.title.split(" · ")[0] || "Music of the Spheres", artist: "Music of the Spheres", artwork: ic ? [{ src: ic, sizes: "512x512" }] : [] });
      ms.playbackState = state;
    } catch (e) {
    }
  }
  function bgClock() {
    if (BG.w) return;
    try {
      BG.w = new Worker(URL.createObjectURL(new Blob(["setInterval(()=>postMessage(0),40)"], { type: "text/javascript" })));
      BG.w.onmessage = () => {
        const now = performance.now(), hid = (document.hidden || window.__motsNatHidden) && (BG.on || BG.dk);
        if (hid) {
          const s = BG.st;
          if (s.lastW) {
            const g = now - s.lastW;
            if (g > 250) s.gaps++;
            if (g > s.max) s.max = g;
          }
          s.lastW = now;
          try {
            agcTick();
          } catch (e) {
          }
          if (BG.on && BG_PHONE && ctx && ctx.state === "running" && !MOTS.projPaused) {
            const w = s.lw;
            if (!w || now - w.t > 8e3) {
              s.lw = { t: now, a: ctx.currentTime };
            } else if (now - w.t >= 4e3) {
              const r = (ctx.currentTime - w.a) / ((now - w.t) / 1e3);
              s.lw = { t: now, a: ctx.currentTime };
              if (r < 0.93 && quality !== "min") {
                if (BG.q0 == null) BG.q0 = quality;
                s.lite = true;
                try {
                  MOTS.setQuality("min", true);
                } catch (e) {
                }
              }
            }
          }
          if (BG.on && ctx && ctx.state !== "running" && ctx.state !== "closed" && !MOTS.projPaused && !(ctx.__ownSus > s.w0) && now - BG.rt > 2e3) {
            BG.rt = now;
            s.wd = (s.wd || 0) + 1;
            ctx.resume().then(() => {
              if (!s.wdOk) {
                s.wdOk = true;
                bgNote("the phone paused the sound; resumed it");
              }
            }).catch((e) => {
              if (!s.wdNo) {
                s.wdNo = true;
                bgNote("the phone paused the sound and refused to resume (" + (e && e.name || e) + ")");
              }
            });
          }
        }
        if (!BG.q.length) return;
        const q = BG.q;
        BG.q = [];
        if (hid) q.forEach((cb) => {
          try {
            cb(now);
          } catch (e) {
          }
        });
        else q.forEach((cb) => _raf(cb));
      };
    } catch (e) {
    }
  }
  const _raf = window.requestAnimationFrame.bind(window);
  const BG_PHONE = matchMedia("(hover:none)").matches || /Android|iPhone|iPad/i.test(navigator.userAgent);
  const BLUR = { q: [], t: 0 };
  const blurred = () => !BG_PHONE && !document.hidden && !document.hasFocus() && !document.documentElement.classList.contains("mots-proj");
  window.requestAnimationFrame = (cb) => {
    if ((document.hidden || window.__motsNatHidden) && (BG.on || BG.dk)) {
      BG.q.push(cb);
      bgClock();
      return -1;
    }
    if (blurred()) {
      BLUR.q.push(cb);
      if (!BLUR.t) BLUR.t = setTimeout(() => {
        BLUR.t = 0;
        const q = BLUR.q;
        BLUR.q = [];
        q.forEach((f) => _raf(f));
      }, 45);
      return -1;
    }
    return _raf(cb);
  };
  MOTS.background = () => document.hidden || blurred();
  const ST0 = AudioParam.prototype.setTargetAtTime;
  {
    const ST = ST0, CH2 = /* @__PURE__ */ new WeakMap();
    AudioParam.prototype.setTargetAtTime = function(v, t, tc) {
      if ((BG.on || BG.dk) && ctx) try {
        if (t - ctx.currentTime < 0.03) {
          const w = performance.now(), p = CH2.get(this);
          if (p && w - p.w < 1500) {
            const g = (w - p.w) / 1e3;
            p.pk = Math.max(g, p.pk * 0.97);
            if (v !== 0 && p.v !== 0 && Math.abs(v - p.v) <= Math.abs(p.v) * 0.5) tc = Math.max(tc, Math.min(0.4, 0.6 * p.pk));
            p.w = w;
            p.v = v;
          } else CH2.set(this, { w, v, pk: 0 });
        }
      } catch (e) {
      }
      return ST.call(this, v, t, tc);
    };
  }
  function bgWire() {
    if (BG.c === ctx && BG.gD) return;
    BG.c = ctx;
    BG.msd = ctx.createMediaStreamDestination();
    BG.gD = ctx.createGain();
    BG.gS = ctx.createGain();
    BG.gS.gain.value = 0;
    try {
      GUARD.disconnect(ctx.destination);
    } catch (e) {
    }
    _c.call(GUARD, BG.gD);
    _c.call(BG.gD, ctx.destination);
    _c.call(GUARD, BG.gS);
    _c.call(BG.gS, BG.msd);
    if (BG.el) BG.el.srcObject = BG.msd.stream;
  }
  function bgSet(p, v, t, tc) {
    p.cancelScheduledValues(t);
    p.setValueAtTime(p.value, t);
    ST0.call(p, v, t, tc);
  }
  function bgRoute(hidden) {
    try {
      if (window.MotsNative) {
        window.__motsNatPulse = () => { if (!BG.dk || !(document.hidden || window.__motsNatHidden) || !BG.q.length) return; const q = BG.q; BG.q = []; const now = performance.now(); q.forEach((cb) => { try { cb(now); } catch (e) {} }); };
        if (hidden && !BG.dk) { BG.dk = true; bgClock(); BG.sky = MOTS.skyHidden; MOTS.skyHidden = () => true; }
        else if (!hidden && BG.dk) { BG.dk = false; MOTS.skyHidden = BG.sky; BG.sky = void 0; const q = BG.q; BG.q = []; q.forEach((cb) => _raf(cb)); }
        return;
      }
      if (!ctx || !GUARD || typeof SUR !== "undefined" && SUR.on) return;
      if (!BG_PHONE) {
        if (hidden && !BG.dk) {
          BG.dk = true;
          bgClock();
          BG.sky = MOTS.skyHidden;
          MOTS.skyHidden = () => true;
        } else if (!hidden && BG.dk) {
          BG.dk = false;
          MOTS.skyHidden = BG.sky;
          BG.sky = void 0;
          const q = BG.q;
          BG.q = [];
          q.forEach((cb) => _raf(cb));
        }
        return;
      }
      if (hidden && !BG.on && BG.media) {
        BG.on = true;
        bgClock();
        BG.st.n++;
        BG.st.w0 = performance.now();
        BG.st.a0 = ctx.currentTime;
        BG.st.mode = "media";
        BG.sky = MOTS.skyHidden;
        MOTS.skyHidden = () => true;
        return;
      }
      if (!hidden && BG.on && BG.media) {
        BG.on = false;
        MOTS.skyHidden = BG.sky;
        BG.sky = void 0;
        const q = BG.q;
        BG.q = [];
        q.forEach((cb) => _raf(cb));
        return;
      }
      if (hidden && !BG.on) {
        if (ctx.state !== "running" || MOTS.projPaused) {
          if (!MOTS.projPaused && ctx.state !== "closed" && BG.lastNo !== ctx.state) {
            BG.lastNo = ctx.state;
            bgNote("hidden while the sound was " + ctx.state + ", so it was not kept playing");
          }
          return;
        }
        bgWire();
        if (!BG.el) {
          BG.el = new Audio();
          BG.el.setAttribute("playsinline", "");
          BG.el.srcObject = BG.msd.stream;
        }
        BG.on = true;
        bgClock();
        const s = BG.st;
        s.n++;
        s.w0 = performance.now();
        s.a0 = ctx.currentTime;
        s.lastW = 0;
        s.gaps = 0;
        s.max = 0;
        s.state = false;
        s.mode = bgMode();
        s.wd = 0;
        s.wdOk = false;
        s.wdNo = false;
        if (!s.watch) {
          s.watch = true;
          ctx.addEventListener("statechange", () => {
            if (BG.on) {
              s.state = true;
              if (ctx.state !== "running" && !(ctx.__ownSus > s.w0) && !MOTS.projPaused) bgNote("while hidden the phone set the sound to " + ctx.state);
            }
          });
        }
        BG.sky = MOTS.skyHidden;
        MOTS.skyHidden = () => true;
        BG.q0 = null;
        s.lw = null;
        s.lite = false;
        try {
          if (quality !== "eco" && quality !== "min" && LS.get("mots.quality.manual") !== "1") {
            BG.q0 = quality;
            MOTS.setQuality("eco", true);
          }
        } catch (e) {
        }
        const t = ctx.currentTime, stream = s.mode === "stream";
        bgSet(BG.gS.gain, stream ? 0 : 0.01, t, 0.02);
        BG.el.play().then(() => {
          bgSession("playing");
          if (stream && BG.on) {
            const t2 = ctx.currentTime;
            bgSet(BG.gS.gain, 1, t2, 0.03);
            BG.gD.gain.cancelScheduledValues(t2);
            ST0.call(BG.gD.gain, 1e-4, t2 + 0.15, 0.04);
          }
        }).catch((e) => {
          bgNote("the background player was refused (" + (e && e.name || e) + ")");
          bgRoute(false);
        });
      } else if (!hidden && BG.on) {
        const t = ctx.currentTime, s = BG.st;
        BG.on = false;
        bgSet(BG.gD.gain, 1, t, 0.03);
        BG.gS.gain.cancelScheduledValues(t);
        ST0.call(BG.gS.gain, 0, t + (s.mode === "stream" ? 0.15 : 0), 0.04);
        setTimeout(() => {
          if (!BG.on && BG.el) BG.el.pause();
        }, 500);
        MOTS.skyHidden = BG.sky;
        BG.sky = void 0;
        if (BG.q0) {
          const q2 = BG.q0;
          BG.q0 = null;
          MOTS.setQuality(q2, true);
        }
        const q = BG.q;
        BG.q = [];
        q.forEach((cb) => _raf(cb));
        s.hid = (performance.now() - s.w0) / 1e3;
        s.aud = ctx.currentTime - s.a0;
        if (s.mode === "mix" && s.hid > 20 && !s.state && !MOTS.projPaused && s.aud < s.hid * 0.5 && !LS.get("mots.bg")) {
          LS.set("mots.bg", "stream");
          BG.mode = "stream";
          s.fell = true;
        }
        s.tip = false;
        if (s.hid > 15 && !s.state && !MOTS.projPaused && s.aud < s.hid * 0.93) {
          const lt = +(LS.get("mots.bgtip") || 0);
          if (Date.now() - lt > 3 * 864e5) {
            LS.set("mots.bgtip", String(Date.now()));
            s.tip = true;
            bgTip();
          }
        }
        if (s.hid > 15) bgNote("hidden " + s.hid.toFixed(0) + " s · sound clock " + s.aud.toFixed(0) + " s (" + Math.round(100 * s.aud / Math.max(0.1, s.hid)) + "%) · " + s.mode + (s.fell ? " → stream next time" : "") + (s.tip ? " → battery tip shown" : "") + (s.lite ? " · went Lightest while hidden" : "") + " · late ticks " + s.gaps + (s.wd ? " · watchdog " + s.wd : ""));
        if (s.hid > 15 && MOTS.steadyHid) {
          try {
            const h = MOTS.steadyHid();
            if (h) bgNote(h);
          } catch (e) {
          }
        }
        if (/[?&]bgdiag\b/.test(location.search)) bgDiag(s);
      }
    } catch (e) {
    }
  }
  const BGT = {
    en: "Your phone held back the sound while the screen was off. To let it play smoothly: Settings → Apps → Chrome → Battery → Unrestricted, and the same for Music of the Spheres.",
    pl: "Telefon wstrzymywał dźwięk przy wyłączonym ekranie. Aby grało płynnie: Ustawienia → Aplikacje → Chrome → Bateria → Bez ograniczeń, i to samo dla Music of the Spheres.",
    cy: "Fe wnaeth eich ffôn ddal y sain yn ôl tra oedd y sgrin i ffwrdd. I’w gadael i chwarae’n llyfn: Gosodiadau → Apiau → Chrome → Batri → Dim cyfyngiad, a’r un peth ar gyfer Music of the Spheres.",
    de: "Ihr Telefon hat den Ton bei ausgeschaltetem Bildschirm gebremst. Damit er flüssig spielt: Einstellungen → Apps → Chrome → Akku → Nicht eingeschränkt, und dasselbe für Music of the Spheres.",
    es: "Tu teléfono frenó el sonido con la pantalla apagada. Para que suene fluido: Ajustes → Aplicaciones → Chrome → Batería → Sin restricciones, y lo mismo para Music of the Spheres.",
    fr: "Votre téléphone a freiné le son écran éteint. Pour une lecture fluide : Paramètres → Applications → Chrome → Batterie → Non restreinte, et de même pour Music of the Spheres.",
    it: "Il telefono ha frenato l’audio a schermo spento. Perché suoni fluido: Impostazioni → App → Chrome → Batteria → Senza restrizioni, e lo stesso per Music of the Spheres.",
    zh: "屏幕关闭时，手机限制了声音。要让它流畅播放：设置 → 应用 → Chrome → 电池 → 无限制；Music of the Spheres 也同样设置。",
    ja: "画面オフの間、スマートフォンが音を抑えていました。なめらかに再生するには：設定 → アプリ → Chrome → バッテリー → 制限なし。Music of the Spheres も同じように設定してください。",
    vi: "Điện thoại đã kìm âm thanh khi tắt màn hình. Để phát mượt: Cài đặt → Ứng dụng → Chrome → Pin → Không hạn chế, và làm tương tự cho Music of the Spheres.",
    bg: "Телефонът задържаше звука при изключен екран. За да свири плавно: Настройки → Приложения → Chrome → Батерия → Без ограничения, и същото за Music of the Spheres.",
    pt: "Seu celular segurou o som com a tela desligada. Para tocar sem falhas: Configurações → Apps → Chrome → Bateria → Sem restrições, e o mesmo para o Music of the Spheres.",
    nb: "Telefonen holdt igjen lyden mens skjermen var av. For at den skal spille jevnt: Innstillinger → Apper → Chrome → Batteri → Ubegrenset, og det samme for Music of the Spheres.",
    nn: "Telefonen heldt att lyden medan skjermen var av. For at han skal spele jamt: Innstillingar → Appar → Chrome → Batteri → Ubegrensa, og det same for Music of the Spheres."
  };
  function bgTip() {
    try {
      const t = document.createElement("div");
      t.setAttribute("role", "status");
      t.style.cssText = 'position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:9500;max-width:min(92vw,560px);background:#13162a;color:#e9e1cc;border:1px solid #c9984f;border-radius:12px;padding:10px 14px;font:15px/1.4 "Alegreya Sans",system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.5);transition:opacity .6s;cursor:pointer';
      t.textContent = BGT[LANG] || BGT.en;
      t.onclick = () => t.remove();
      document.body.appendChild(t);
      setTimeout(() => {
        t.style.opacity = "0";
        setTimeout(() => t.remove(), 700);
      }, 2e4);
    } catch (e) {
    }
  }
  function bgDiag(s) {
    const d = document.createElement("div");
    d.setAttribute("role", "status");
    d.style.cssText = 'position:fixed;left:8px;right:8px;top:8px;z-index:9600;background:#13162a;color:#e9e1cc;border:1px solid #c9984f;border-radius:10px;padding:8px 10px;font:13px/1.4 "IBM Plex Mono",monospace;white-space:pre-wrap';
    d.textContent = "background ".concat(s.mode).concat(s.fell ? " → stream next time" : "", "\nhidden ").concat(s.hid.toFixed(1), " s · sound clock ").concat(s.aud.toFixed(1), " s (").concat(Math.round(100 * s.aud / Math.max(0.1, s.hid)), "%)\nworker gaps >250 ms: ").concat(s.gaps, ", longest ").concat(Math.round(s.max), " ms\nstate changed: ").concat(s.state, " · quality ").concat(quality);
    document.body.appendChild(d);
    setTimeout(() => d.remove(), 15e3);
    d.onclick = () => d.remove();
  }
  document.addEventListener("visibilitychange", () => bgRoute(document.visibilityState === "hidden"));
  const mediaWanted = () => BG_PHONE && LS.get("mots.route") === "media";
  function mediaRoute() {
    try {
      if (!mediaWanted() || !ctx || !GUARD || ctx.state !== "running" || MOTS.projPaused || typeof SUR !== "undefined" && SUR.on) return;
      if (BG.media && BG.el && !BG.el.paused) return;
      bgWire();
      if (!BG.el) {
        BG.el = new Audio();
        BG.el.setAttribute("playsinline", "");
        BG.el.srcObject = BG.msd.stream;
      }
      BG.el.play().then(() => {
        BG.media = true;
        const t = ctx.currentTime;
        bgSet(BG.gS.gain, 1, t, 0.03);
        BG.gD.gain.cancelScheduledValues(t);
        ST0.call(BG.gD.gain, 0, t + 0.15, 0.04);
        BG.gD.gain.setValueAtTime(0, t + 0.6);
        bgSession("playing");
      }).catch((e) => {
        if (!BG.mErr) {
          BG.mErr = 1;
          bgNote("the media route was refused (" + (e && e.name || e) + ")");
        }
      });
    } catch (e) {
    }
  }
  setInterval(mediaRoute, 1e3);
  document.addEventListener("pointerup", () => setTimeout(mediaRoute, 50), true);
  addEventListener("pagehide", () => bgRoute(true));
  setInterval(() => {
    if (ctx && ctx.state === "running" && !MOTS.projPaused && navigator.mediaSession && navigator.mediaSession.playbackState !== "playing") bgSession("playing");
  }, 3e3);
  MOTS.bg = () => ({ on: BG.on, desk: !!BG.dk, phone: BG_PHONE, queued: BG.q.length, el: !!BG.el, blurred: blurred(), mode: bgMode(), st: Object.assign({}, BG.st, { watch: void 0 }), gD: BG.gD ? BG.gD.gain.value : null, gS: BG.gS ? BG.gS.gain.value : null });
  if (window.MotsNative) {
    const BL = { req: 0, on: false, t0: 0, a0: 0, w: 0 };
    let bl = [];
    try {
      bl = JSON.parse(localStorage.getItem("mots.bglog") || "[]");
    } catch (e) {
    }
    const hidNow = () => !!(document.hidden || window.__motsNatHidden), put = (x) => {
      bl.push(x);
      if (bl.length > 60) bl = bl.slice(-60);
      try {
        localStorage.setItem("mots.bglog", JSON.stringify(bl));
      } catch (e) {
      }
    };
    const rq = window.requestAnimationFrame;
    window.requestAnimationFrame = (cb) => {
      if (hidNow()) BL.req++;
      return rq(cb);
    };
    const line = (why) => {
      const n = /* @__PURE__ */ new Date(), hh = n.toTimeString().slice(0, 8);
      let nat = "";
      try {
        const i = MOTS.native && MOTS.native().info;
        if (i) nat = " · app v" + i.voices + " und " + i.underruns + " lead " + i.lead;
      } catch (e) {
      }
      const a = ctx ? ctx.currentTime : 0, w = performance.now(), clk2 = BL.w ? " clock " + Math.round(100 * (a - BL.a0) / Math.max(1e-3, (w - BL.w) / 1e3)) + "%" : "";
      BL.a0 = a;
      BL.w = w;
      put(hh + " " + why + " · frames " + BL.req + " q " + BG.q.length + " dk " + (BG.dk ? 1 : 0) + " bg " + (BG.on ? 1 : 0) + " · " + (ctx ? ctx.state : "-") + clk2 + " · " + (MOTS.path ? MOTS.path() : "?") + nat);
      BL.req = 0;
    };
    document.addEventListener("visibilitychange", () => {
      const h = hidNow();
      if (h && !BL.on) {
        BL.on = true;
        bl = [];
        BL.w = 0;
        line("screen off (hidden " + document.hidden + ", app " + !!window.__motsNatHidden + ")");
      } else if (!h && BL.on) {
        BL.on = false;
        line("back");
      }
    });
    setInterval(() => {
      if (BL.on) line("…");
    }, 2e3);
    (MOTS.diagLines = MOTS.diagLines || []).push(() => bl.length ? "last screen-off run:\n  " + bl.slice(-30).join("\n  ") : "last screen-off run: none yet");
  }
  const RING = [[0, 2], [30, 0], [110, 4], [250, 5], [330, 1], [360, 2]];
  let maxCh = 0;
  try {
    const tc = new (window.AudioContext || window.webkitAudioContext)();
    maxCh = tc.destination.maxChannelCount || 2;
    tc.close && tc.close();
  } catch (e) {
  }
  const SUR = { cfg: null, items: [], merger: null, out6: null, lfe: null, timer: null, on: false };
  const surOK = () => (SUR.cfg ? SUR.cfg.ctx.destination.maxChannelCount : maxCh) >= 6;
  function surGains(az, spread) {
    az = (az % 360 + 360) % 360;
    const g = [0, 0, 0, 0, 0, 0];
    for (let k = 0; k < RING.length - 1; k++) {
      const [a0, c0] = RING[k], [a1, c1] = RING[k + 1];
      if (az >= a0 && az <= a1) {
        const t = (az - a0) / (a1 - a0);
        g[c0] += Math.cos(t * Math.PI / 2);
        g[c1] += Math.sin(t * Math.PI / 2);
        break;
      }
    }
    if (spread > 0) for (const c of [0, 1, 2, 4, 5]) g[c] = Math.sqrt((1 - spread) * g[c] * g[c] + spread / 5);
    return g;
  }
  function lv(prm, def) {
    try {
      return prm ? prm.value : def;
    } catch (e) {
      return def;
    }
  }
  function azOf(it) {
    if (it.az) {
      const a = it.az();
      return a == null ? null : [a, 0];
    }
    const p = it.node, L = SUR.cfg.ctx.listener;
    const x = lv(p.positionX, 0), y = lv(p.positionY, 0), z = lv(p.positionZ, 0);
    let fx = lv(L.forwardX, 0), fy = lv(L.forwardY, 0), fz = lv(L.forwardZ, -1);
    const ux = lv(L.upX, 0), uy = lv(L.upY, 1), uz = lv(L.upZ, 0);
    const rx = fy * uz - fz * uy, ry = fz * ux - fx * uz, rz = fx * uy - fy * ux;
    const front = x * fx + y * fy + z * fz, right = x * rx + y * ry + z * rz, len = Math.hypot(front, right);
    return [Math.atan2(-right, front) * 180 / Math.PI, Math.max(0, Math.min(1, 1 - len / 0.15))];
  }
  function surTick() {
    if (!SUR.on) return;
    const t = SUR.cfg.ctx.currentTime;
    for (const it of SUR.items) {
      const r = azOf(it);
      if (!r) continue;
      const g = surGains(r[0], r[1]);
      it.g.forEach((n, k) => {
        if (n) n.gain.setTargetAtTime(g[k], t, 0.06);
      });
    }
  }
  function surBuild() {
    const c = SUR.cfg.ctx;
    if (SUR.merger) return;
    SUR.merger = c.createChannelMerger(6);
    SUR.lfeIn = c.createGain();
    const lp = c.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 110;
    _c.call(SUR.lfeIn, lp);
    _c.call(lp, SUR.lfeG = c.createGain());
    SUR.lfeG.gain.value = 0.6;
    _c.call(SUR.lfeG, SUR.merger, 0, 3);
    SUR.out6 = c.createWaveShaper();
    SUR.out6.curve = softCurve();
    SUR.out6.oversample = "2x";
    SUR.items.forEach(wire);
  }
  function wire(it) {
    const c = SUR.cfg.ctx;
    if (it.g || !SUR.merger) return;
    it.gR = c.createGain();
    it.gR.gain.value = SUR.on ? 1 : 0;
    _c.call(it.in, it.gR);
    it.g = [0, 1, 2, 3, 4, 5].map((k) => {
      if (k === 3) return null;
      const n = c.createGain();
      n.gain.value = 0;
      _c.call(it.gR, n);
      _c.call(n, SUR.merger, 0, k);
      return n;
    });
    _c.call(it.gR, SUR.lfeIn);
    if (SUR.cfg.verb) {
      it.gV = c.createGain();
      it.gV.gain.value = SUR.on ? 0.7 : 0;
      _c.call(it.in, it.gV);
      _c.call(it.gV, SUR.cfg.verb);
    }
  }
  MOTS.surround = {
    supported: surOK,
    channels: () => SUR.cfg ? SUR.cfg.ctx.destination.maxChannelCount : maxCh,
    // a page hands over its output chain: master (volume), lim (its stereo limiter), entry (where six-channel voices join), verb (reverb input), bypass [[from,to,alt]] links to reroute in 5.1
    attach(cfg) {
      SUR.cfg = cfg;
      masterAttach(cfg);
      if (mode === "5.1" && !surApply(true)) {
        mode = "stereo";
        outFns.forEach((f) => f(mode));
        syncOut();
      }
    },
    // a voice's panner: sources connected to it are split between its stereo path and the surround speakers
    add(node, opts = {}) {
      const c = node.context, it = { node, az: opts.az || null };
      it.in = c.createGain();
      it.gS = c.createGain();
      _c.call(it.in, it.gS);
      _c.call(it.gS, node);
      it.gS.gain.value = SUR.on ? 0 : 1;
      node.__sur = it;
      SUR.items.push(it);
      if (SUR.merger) wire(it);
      return node;
    }
  };
  function surApply(on) {
    const C = SUR.cfg;
    if (!C) return;
    const c = C.ctx, t = c.currentTime;
    if (on && !surOK()) return false;
    surBuild();
    if (on === SUR.on) return true;
    SUR.on = on;
    const d = c.destination;
    if (on) {
      d.channelCount = 6;
      d.channelCountMode = "explicit";
      d.channelInterpretation = "speakers";
      try {
        C.agc.disconnect(C.lim);
      } catch (e) {
      }
      (C.bypass || []).forEach(([a, b, alt]) => {
        try {
          a.disconnect(b);
        } catch (e) {
        }
        a.connect(alt);
      });
      _c.call(SUR.merger, C.entry);
      _c.call(C.agc, SUR.out6);
      _c.call(SUR.out6, d);
      if (c.__rec) _c.call(SUR.out6, c.__rec);
      if (an) _c.call(SUR.out6, an);
      SUR.timer = setInterval(surTick, 50);
      surTick();
    } else {
      clearInterval(SUR.timer);
      try {
        SUR.merger.disconnect();
      } catch (e) {
      }
      try {
        C.agc.disconnect(SUR.out6);
      } catch (e) {
      }
      try {
        SUR.out6.disconnect();
      } catch (e) {
      }
      (C.bypass || []).forEach(([a, b, alt]) => {
        try {
          a.disconnect(alt);
        } catch (e) {
        }
        a.connect(b);
      });
      _c.call(C.agc, C.lim);
      d.channelCount = 2;
      d.channelCountMode = "explicit";
      d.channelInterpretation = "speakers";
    }
    SUR.items.forEach((it) => {
      it.gS.gain.setTargetAtTime(on ? 0 : 1, t, 0.05);
      if (it.gR) it.gR.gain.setTargetAtTime(on ? 1 : 0, t, 0.05);
      if (it.gV) it.gV.gain.setTargetAtTime(on ? 0.7 : 0, t, 0.05);
    });
    return true;
  }
  MOTS.surround._s = SUR;
  MOTS.surround.test = () => {
    const C = SUR.cfg;
    if (!C || !SUR.on) return false;
    const c = C.ctx;
    let t = c.currentTime + 0.1;
    [[0, 880], [2, 880], [1, 880], [5, 660], [4, 660], [3, 55]].forEach(([ch, f]) => {
      const o = c.createOscillator(), g = c.createGain();
      o.frequency.value = f;
      o.type = ch === 3 ? "sine" : "triangle";
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.35, t + 0.03);
      g.gain.setValueAtTime(0.35, t + 0.6);
      g.gain.exponentialRampToValueAtTime(1e-3, t + 0.95);
      o.connect(g);
      _c.call(g, SUR.merger, 0, ch);
      o.start(t);
      o.stop(t + 1);
      t += 1.1;
    });
    return true;
  };
  const _c2 = AudioNode.prototype.connect;
  AudioNode.prototype.connect = function(t, ...r) {
    if (t && t.__sur && this !== t.__sur.gS) return _c.call(this, t.__sur.in, ...r);
    return _c2.call(this, t, ...r);
  };
  function softCurve() {
    const n = 2048, cv = new Float32Array(n), k = 0.8;
    for (let i = 0; i < n; i++) {
      const x = i / (n - 1) * 2 - 1, a = Math.abs(x);
      cv[i] = (a <= k ? a : k + (1 - k) * Math.tanh((a - k) / (1 - k))) * Math.sign(x);
    }
    return cv;
  }
  const AGC = { duck: 1, ref: Math.pow(10, -15 / 20), refP: Math.pow(10, -2.5 / 20), floor: 0.25, buf: null, envR: 0, envP: 0, cur: 0, envPre: 0, curPre: 1, timer: null };
  function masterAttach(C) {
    const c = C.ctx;
    if (!C.master || !C.lim || C.agc) return;
    C.trim = C.trim || 1;
    C.limiter = C.limiter || (C.lim instanceof DynamicsCompressorNode ? C.lim : null);
    const agc = C.agc = c.createGain();
    agc.gain.value = C.trim;
    AGC.cur = C.trim;
    AGC.envR = AGC.envP = AGC.envPre = 0;
    AGC.curPre = 1;
    try {
      C.master.disconnect(C.lim);
    } catch (e) {
    }
    _c.call(C.master, agc);
    _c.call(agc, C.lim);
    if (BG_PHONE) {
      AGC.ref = Math.pow(10, -17 / 20);
      AGC.refP = Math.pow(10, -6 / 20);
    }
    if (C.limiter) {
      const L = C.limiter;
      L.threshold.value = BG_PHONE ? -3 : -1;
      L.knee.value = 0;
      L.ratio.value = 20;
      L.attack.value = 1e-3;
      L.release.value = 0.08;
    }
    C.an2 = c.createAnalyser();
    C.an2.fftSize = 2048;
    C.an2.smoothingTimeConstant = 0;
    _c.call(C.master, C.an2);
    if (C.agcPre && C.preIn) {
      C.anPre = c.createAnalyser();
      C.anPre.fftSize = 2048;
      C.anPre.smoothingTimeConstant = 0;
      _c.call(C.preIn, C.anPre);
      C.preRef = Math.pow(10, (C.preRefDb || -22) / 20);
    }
    AGC.buf = new Float32Array(2048);
    clearInterval(AGC.timer);
    AGC.timer = setInterval(agcTick, 50);
  }
  function levelOf(an2) {
    const b = AGC.buf;
    an2.getFloatTimeDomainData(b);
    let q = 0, pk = 0;
    for (let i = 0; i < b.length; i++) {
      const x = b[i], a = x < 0 ? -x : x;
      q += x * x;
      if (a > pk) pk = a;
    }
    return [Math.sqrt(q / b.length), pk];
  }
  const agcK = (a, k) => 1 - Math.pow(1 - a, k);
  function agcTick() {
    const C = SUR.cfg;
    if (!C || !C.agc || C.ctx.state !== "running") return;
    const t = C.ctx.currentTime;
    const wn = performance.now();
    if (AGC.lw && wn - AGC.lw < 40) return;
    const k = AGC.lw ? Math.min(20, (wn - AGC.lw) / 50) : 1;
    AGC.lw = wn;
    if (C.anPre) {
      const [r] = levelOf(C.anPre);
      if (r > 2e-4) {
        AGC.envPre += (r - AGC.envPre) * agcK(r > AGC.envPre ? 0.18 : 0.02, k);
        const g2 = Math.max(0.2, Math.min(1, C.preRef / Math.max(AGC.envPre, 1e-6))), g02 = AGC.curPre;
        if (Math.abs(g2 - g02) > g02 * 0.01) {
          AGC.curPre = g2;
          C.agcPre.gain.setTargetAtTime(g2, t, g2 < g02 ? 0.15 : 1.5);
        }
      }
    }
    const [rms, peak] = levelOf(C.an2), g0 = AGC.cur;
    if (rms < 2e-4) return;
    AGC.envR += (rms - AGC.envR) * agcK(rms > AGC.envR ? 0.12 : 0.0125, k);
    AGC.envP = Math.max(peak, AGC.envP * Math.pow(0.98, k));
    let g = Math.min(C.trim, AGC.ref / Math.max(AGC.envR, 1e-6), AGC.refP / Math.max(AGC.envP, 1e-6));
    g = Math.max(C.trim * AGC.floor, g);
    if (Math.abs(g - g0) > g0 * 0.01) {
      AGC.cur = g;
      C.agc.gain.setTargetAtTime(g * AGC.duck, t, g < g0 ? 0.12 : 1.2);
    }
  }
  function masterDuck(k, tc) {
    AGC.duck = k;
    const C = SUR.cfg;
    if (C && C.agc) C.agc.gain.setTargetAtTime(AGC.cur * k, C.ctx.currentTime, tc || 0.25);
  }
  (MOTS.diagLines = MOTS.diagLines || []).push(() => {
    if (!an || !ctx) return "output: not built yet";
    const b = new Float32Array(an.fftSize);
    an.getFloatTimeDomainData(b);
    let q = 0, pk = 0;
    for (const x of b) {
      q += x * x;
      pk = Math.max(pk, Math.abs(x));
    }
    const dB = (x) => x > 1e-7 ? (20 * Math.log10(x)).toFixed(1) : "−∞";
    return "output: level " + dB(Math.sqrt(q / b.length)) + " dB, peak " + dB(pk) + " dB · " + ctx.state + " · route " + (BG.media ? "media player" + (BG.on ? " (hidden)" : "") : BG.on ? "background (" + BG.st.mode + ")" : "direct") + (BG.gD ? " · direct " + BG.gD.gain.value.toFixed(3) + " stream " + BG.gS.gain.value.toFixed(3) : "") + " · level control " + AGC.cur.toFixed(2) + (AGC.duck !== 1 ? " ducked " + AGC.duck : "") + " · quality " + quality + (LS.get("mots.quality.manual") === "1" ? " (chosen by hand)" : LS.get("mots.quality") ? " (stepped down)" : " (default)") + (qcap() ? " · measured limit " + qcap() : "") + (SAFE ? " · safety −" + (-SAFE.reduction).toFixed(1) + " dB" : "");
  });
  MOTS.master = { duck: masterDuck, gain: () => AGC.cur, pre: () => AGC.curPre, trim: () => SUR.cfg ? SUR.cfg.trim : 1, reduction: () => {
    const C = SUR.cfg;
    return C && C.limiter ? -C.limiter.reduction : 0;
  }, safe: () => SAFE ? -SAFE.reduction : 0, analyser: () => an, softCurve };
  const CH = { sun: 0, mercury: 1, venus: 2, earth: 3, mars: 4, jupiter: 5, saturn: 6, uranus: 7, neptune: 8, "jupiter-moons": 9, io: 9, europa: 9, ganymede: 9, callisto: 9 };
  const CTL = 15, SEC = { intro: 0, groove: 1, build: 2, drop: 3, break: 4 };
  let access = null, out = null, clockOn = LS.get("mots.clock") === "1";
  const M = MOTS.midi = {};
  Object.defineProperty(M, "on", { get: () => !!out || !!(MOTS.score && MOTS.score.on) || DT.on });
  const DT = MOTS.dishTap = {
    on: false,
    hits: [],
    held: {},
    /* (DISH-PULSE, Martin 5 Dec: "in the house styles the dish should pulse with the music; in the slower dances with no strong rhythm the
       patterns should merge") the drum strokes (hits with no pitch) are kept too: pulse() is the beat's envelope (each stroke decays in 0.14 s),
       density() the strokes in the last 4 s, from which the page chooses how fast the dish eases */
    drums: [],
    pulse() {
      const now = performance.now();
      let p = 0;
      for (const d of this.drums) {
        if (d.s > now) continue;
        const x = d.a * Math.exp(-(now - d.s) / 140);
        if (x > p) p = x;
      }
      return p;
    },
    density() {
      const now = performance.now();
      let n = 0;
      for (const d of this.drums) if (d.s <= now && d.s > now - 4e3) n++;
      return n;
    },
    // a note's own flash (a stroke with no pitch within 30 ms of a pitched note of the same voice, either order) is not a drum stroke
    lp: {},
    hit(t, f, lvl, len, id) {
      if (!this.on) return;
      if (f > 0 && id) {
        this.lp[id] = t;
        const s0 = toMs(t);
        this.drums = this.drums.filter((d) => !(d.id === id && Math.abs(d.s - s0) < 30));
      }
      if (!(f > 0)) {
        if (id && this.lp[id] != null && Math.abs(this.lp[id] - t) < 0.03) return;
        const s2 = toMs(t);
        this.drums.push({ s: s2, id, a: Math.max(0.2, Math.min(1, lvl == null ? 0.6 : lvl)) });
        if (this.drums.length > 96) this.drums.splice(0, 32);
        return;
      }
      const s = toMs(t), e = s + Math.max(180, Math.min(4e3, (len || 0.25) * 1e3));
      this.hits.push({ f, a: Math.max(0.05, Math.min(1, lvl == null ? 0.5 : lvl)), s, e });
      if (this.hits.length > 240) this.hits.splice(0, 60);
    },
    hold(id, f, lvl) {
      if (!this.on) return;
      if (lvl > 0.02 && f > 0) this.held[id] = { f, a: Math.min(1, lvl) };
      else delete this.held[id];
    },
    set(v) {
      this.on = !!v;
      if (!v) {
        this.hits = [];
        this.held = {};
        this.last = null;
        this.drums = [];
      }
    },
    /* (DISH-GLOW, Martin 5 Dec: in quiet stretches of Eno-like styles the dish went blank) a note lingers after it ends, fading over 4 s,
       as its echo does, so the pattern dims between notes instead of vanishing; (5 Dec) and each struck note flares for its first ~0.6 s */
    tones() {
      const now = performance.now(), out2 = [], G2 = 4e3;
      this.hits = this.hits.filter((h) => h.e + G2 > now);
      for (const h of this.hits) if (h.s <= now) {
        const a = now < h.e ? h.a * (1 - 0.7 * (now - h.s) / (h.e - h.s)) * (0.6 + 0.8 * Math.exp(-(now - h.s) / 600)) : h.a * 0.3 * Math.pow(1 - (now - h.e) / G2, 2);
        if (a > 3e-3) out2.push({ f: h.f, a });
      }
      for (const id in this.held) out2.push({ f: this.held[id].f, a: this.held[id].a });
      for (const x of out2) x.a = Math.pow(Math.max(0, x.a), 0.4);
      if (out2.length) {
        this.last = out2.map((x) => ({ f: x.f, a: x.a }));
        this.lastT = now;
      } else if (this.last && now - this.lastT < 2e4) return this.last.map((x) => ({ f: x.f, a: x.a * 0.15 }));
      return out2;
    }
  };
  const SCR = () => MOTS.score && MOTS.score.on ? MOTS.score : null;
  const chOf = (id) => {
    var _a;
    return (_a = CH[id]) != null ? _a : 10;
  };
  M.channel = chOf;
  const toMs = (t) => {
    if (!ctx || t == null) return performance.now();
    try {
      const o = ctx.getOutputTimestamp();
      if (o && o.performanceTime) return o.performanceTime + (t - o.contextTime) * 1e3;
    } catch (e) {
    }
    return performance.now() + (t - ctx.currentTime) * 1e3;
  };
  const send = (d, ms) => {
    if (!out) return;
    try {
      out.send(d, ms && ms > performance.now() ? ms : void 0);
    } catch (e) {
    }
  };
  const noteOf = (f) => Math.max(0, Math.min(127, Math.round(69 + 12 * Math.log2(f / 440))));
  const lastPitched = {};
  M.hit = (id, t, f, lvl, len) => {
    const sc = SCR();
    if (sc) sc.hit(id, t, f, lvl, len);
    DT.hit(t, f, lvl, len, id);
    outHit(id, t, f, lvl, len);
  };
  function outHit(id, t, f, lvl, len) {
    if (!out) return;
    const ch = chOf(id), ms = toMs(t);
    if (!f) {
      if (Math.abs((lastPitched[ch] || -1e9) - ms) < 12) return;
    } else lastPitched[ch] = ms;
    const n = f ? noteOf(f) : 60, v = Math.max(1, Math.min(127, Math.round(30 + (lvl || 0.5) * 160)));
    send([144 | ch, n, v], ms);
    send([128 | ch, n, 0], ms + Math.max(60, Math.min(4e3, (len || 0.2) * 1e3)));
  }
  ;
  const held = {};
  M.hold = (id, f, level) => {
    const sc = SCR();
    if (sc) sc.hold(id, f, level);
    DT.hold(id, f, level);
    if (!out || !(id in CH)) return;
    const ch = chOf(id), h = held[id] || (held[id] = { n: -1, cc: -1 });
    const on = level > 0.02 && f > 0, n = on ? noteOf(f) : -1;
    if (n !== h.n) {
      if (h.n >= 0) send([128 | ch, h.n, 0]);
      if (n >= 0) send([144 | ch, n, Math.max(1, Math.min(127, Math.round(40 + level * 120)))]);
      h.n = n;
    }
    const cc = Math.min(127, Math.round(Math.min(1, level * 1.6) * 127));
    if (Math.abs(cc - h.cc) >= 3 || cc === 0 && h.cc !== 0) {
      send([176 | ch, 20, cc]);
      h.cc = cc;
    }
  };
  M.section = (name, t) => {
    const sc = SCR();
    if (sc) sc.section(name, t);
    if (!out) return;
    const k = SEC[name];
    if (k == null) return;
    const ms = toMs(t);
    send([176 | CTL, 20, [0, 32, 64, 96, 127][k]], ms);
    send([144 | CTL, 36 + k, 100], ms);
    send([128 | CTL, 36 + k, 0], ms + 200);
  };
  let tempo = 0, running = false, clockT = null, nextTick = 0;
  M.bar = (t, beats, sub, bpm) => {
    const sc = SCR();
    if (sc) sc.bar(t, beats, sub, bpm);
  };
  M.lyric = (id, t, f, lvl, len, text, syl) => {
    const sc = SCR();
    if (sc) sc.lyric(id, t, f, lvl, len, text, syl);
    DT.hit(t, f, lvl, len, id);
    outHit(id, t, f, lvl, len);
  };
  M.transport = (play, bpm) => {
    MOTS.transportOn = !!play;
    if (play) MOTS.projPaused = false;
    const sc = SCR();
    if (sc) sc.transport(play, bpm);
    if (MOTS.score && MOTS.score.play) try {
      MOTS.score.play(play);
    } catch (e) {
    }
    tempo = bpm || tempo;
    if (play && !running) {
      running = true;
      if (out && clockOn) send([250]);
      nextTick = performance.now() + 20;
      startClock();
    } else if (!play && running) {
      running = false;
      if (out && clockOn) send([252]);
      stopClock();
    }
  };
  function startClock() {
    stopClock();
    if (!clockOn || !out || !tempo) return;
    clockT = setInterval(() => {
      const now = performance.now(), per = 6e4 / tempo / 24;
      if (nextTick < now - 200) nextTick = now;
      while (nextTick < now + 100) {
        send([248], nextTick);
        nextTick += per;
      }
    }, 25);
  }
  function stopClock() {
    if (clockT) {
      clearInterval(clockT);
      clockT = null;
    }
  }
  function allOff() {
    if (!out) return;
    for (let c = 0; c < 16; c++) {
      send([176 | c, 123, 0]);
      send([176 | c, 20, 0]);
    }
    Object.keys(held).forEach((k) => delete held[k]);
  }
  let lastL = -1;
  setInterval(() => {
    if (!out || !an) return;
    const b = new Float32Array(an.fftSize);
    an.getFloatTimeDomainData(b);
    let q = 0;
    for (const x of b) q += x * x;
    const v = Math.min(127, Math.round(Math.sqrt(q / b.length) * 700));
    if (Math.abs(v - lastL) >= 2) {
      send([176 | CTL, 21, v]);
      lastL = v;
    }
  }, 50);
  async function connectMIDI() {
    if (!navigator.requestMIDIAccess) {
      msg(T.midiNo);
      return;
    }
    try {
      access = access || await navigator.requestMIDIAccess({ sysex: false });
      access.onstatechange = fillOuts;
      fillOuts();
      if (!access.outputs.size) msg(T.midiNone);
      else msg("");
    } catch (e) {
      msg(T.midiDenied);
      MIDI_DENIED = true;
      if (MOTS.greyRefresh) MOTS.greyRefresh();
    }
  }
  let MIDI_DENIED = false;
  function pickOut(id) {
    allOff();
    stopClock();
    out = null;
    if (access && id) {
      out = access.outputs.get(id) || null;
      if (out) {
        LS.set("mots.midiOut", out.name);
        if (running && clockOn) {
          send([250]);
          startClock();
        }
      }
    } else LS.set("mots.midiOut", "");
  }
  function fillOuts() {
    const s = document.getElementById("stMidi");
    if (!s || !access) return;
    const want = LS.get("mots.midiOut");
    s.innerHTML = '<option value="">'.concat(T.midiOff, "</option>") + [...access.outputs.values()].map((o) => '<option value="'.concat(o.id, '">').concat(o.name.replace(/</g, "&lt;"), "</option>")).join("");
    const m = [...access.outputs.values()].find((o) => out ? o.id === out.id : o.name === want);
    if (m) {
      s.value = m.id;
      if (!out) pickOut(m.id);
    }
    s.hidden = false;
  }
  function msg(t) {
    const e = document.getElementById("stMidiMsg");
    if (e) {
      e.textContent = t;
      e.hidden = !t;
    }
  }
  const CANVAS = ["orrery", "dial", "scene"].map((i) => document.getElementById(i)).find(Boolean);
  const css = document.createElement("style");
  css.textContent = "html.mots-proj,html.mots-proj body{overflow:hidden!important}\nhtml.mots-proj body *{visibility:hidden!important}\nhtml.mots-proj #".concat(CANVAS ? CANVAS.id : "none", '{visibility:visible!important;position:fixed!important;top:0!important;left:0!important;right:0!important;bottom:auto!important;width:100vw!important;height:calc(100vh - var(--capH,0px))!important;max-width:none!important;max-height:none!important;margin:0!important;border:0!important;border-radius:0!important;aspect-ratio:auto!important;z-index:9000!important;background:#05060c!important}\n#motsProjX{position:fixed;top:max(12px,1.2vh);right:max(12px,1.2vw);z-index:9001;appearance:none;border:1px solid #c9984f;background:rgba(10,12,24,.7);color:#e9e1cc;border-radius:999px;width:clamp(44px,3.2vw,72px);height:clamp(44px,3.2vw,72px);font:clamp(20px,1.5vw,32px)/1 system-ui,sans-serif;cursor:pointer;transition:opacity .6s;display:none}\nhtml.mots-proj #motsProjX{display:block;visibility:visible!important}html.mots-proj.idle #motsProjX{opacity:0}html.mots-proj.idle{cursor:none}\n#motsCap{display:none;position:fixed;left:3vw;bottom:4vh;z-index:9001;max-width:min(70vw,calc(28vw + 400px));padding:1.6vh 2vw 1.8vh;border-left:4px solid #d4a657;border-radius:14px;background:linear-gradient(180deg,rgba(9,11,24,.72),rgba(9,11,24,.88));font-family:"Alegreya Sans",system-ui,sans-serif;color:#f1e6c8;pointer-events:none;text-shadow:0 1px 4px rgba(0,0,0,.6)}\nhtml.mots-proj #labels,html.mots-proj #labels *{visibility:visible!important}\nhtml.mots-proj #labels{z-index:9000!important}\nhtml.mots-proj #motsCap{display:block;visibility:visible!important}\nhtml.mots-proj #motsCap{left:0;right:0;bottom:0;max-width:none;border-radius:0;border-left:0;border-top:3px solid #d4a657;padding:.7vh 2vw .9vh;background:#13162a}\nhtml.mots-proj #motsCap .k{display:none}\nhtml.mots-proj #motsCap h2{display:inline;font-size:clamp(18px,1.7vw,34px);margin-right:.8em}\nhtml.mots-proj #motsCap p{display:inline;font-size:clamp(14px,1.15vw,24px)}\nhtml.mots-proj #motsCap .d{display:inline;margin:0 0 0 .8em;font-size:clamp(13px,1.05vw,22px)}\nhtml.mots-proj #motsCap *{visibility:visible!important}html.mots-show #motsCap{display:none!important}\n#motsCap:empty{display:none!important}\n#motsCap .d{margin-top:.9vh;font-size:clamp(15px,1.45vw,30px);color:#a9c8ee;font-variant-numeric:tabular-nums;letter-spacing:.02em}\n#motsClk{position:fixed;top:max(12px,1.2vh);right:calc(max(12px,1.2vw) + clamp(52px,3.8vw,84px));z-index:9001;display:none;appearance:none;border:1px solid #c9984f;background:rgba(10,12,24,.7);color:#e9e1cc;border-radius:999px;width:clamp(44px,3.2vw,72px);height:clamp(44px,3.2vw,72px);font:clamp(18px,1.3vw,28px)/1 system-ui,sans-serif;cursor:pointer;transition:opacity .4s}\n.motsTp{position:fixed;top:max(12px,1.2vh);z-index:9001;display:none;appearance:none;border:1px solid #c9984f;background:rgba(10,12,24,.7);color:#e9e1cc;border-radius:999px;width:clamp(44px,3.2vw,72px);height:clamp(44px,3.2vw,72px);font:clamp(17px,1.25vw,27px)/1 system-ui,sans-serif;cursor:pointer;transition:opacity .4s;padding:0}\n#motsPP{right:calc(max(12px,1.2vw) + 3*clamp(52px,3.8vw,84px))}#motsStop{right:calc(max(12px,1.2vw) + 2*clamp(52px,3.8vw,84px))}\nhtml.mots-proj .motsTp{display:block;visibility:visible!important}html.mots-proj.idle .motsTp{opacity:0}html.mots-show .motsTp{display:none!important}\nhtml.mots-proj #motsClk{display:block;visibility:visible!important}html.mots-proj.idle #motsClk{opacity:0}#motsClk[aria-pressed=false]{opacity:.55}\n#motsCap .k{font-size:clamp(13px,1.15vw,26px);letter-spacing:.14em;color:#d4a657;margin-bottom:.5vh;font-family:"GFS Didot",Georgia,serif}\n#motsCap h2{margin:0;font:400 clamp(28px,3.4vw,72px)/1.1 "GFS Didot",Georgia,serif;color:#f1e6c8;text-wrap:balance}\n#motsCap p{margin:.6vh 0 0;font-size:clamp(16px,1.6vw,34px);line-height:1.35;color:#dcd3bc}\n#stPanel{--u:clamp(15px,10px + .4vw,26px);position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:60;width:min(32em,calc(100% - 32px));max-height:calc(100% - 32px);overflow:auto;background:#13162a;color:#e9e1cc;border:1px solid #c9984f;border-radius:12px;padding:1em 1.1em;font:var(--u)/1.45 "Alegreya Sans",system-ui,sans-serif;box-shadow:0 10px 40px rgba(0,0,0,.6)}\n#stPanel h2{font:400 1.5em/1.2 "GFS Didot",Georgia,serif;margin:0 0 .5em;color:#e9d093}#stPanel h3{font:600 .78em/1 system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#aea791;margin:1em 0 .4em}\n#stPanel .seg{display:flex;flex-wrap:wrap;border:1px solid #3a4068;border-radius:8px;overflow:hidden}#stPanel .seg button{flex:1 1 auto;appearance:none;border:0;border-right:1px solid #3a4068;background:transparent;color:#e9e1cc;padding:.6em .7em;font:inherit;cursor:pointer;min-height:44px}\n#stPanel .seg button:last-child{border-right:0}#stPanel .seg button[aria-pressed="true"]{background:#2a2414;color:#e9d093}\n#stPanel .b{appearance:none;border:1px solid #c9984f;background:transparent;color:#e9d093;border-radius:999px;padding:.6em 1.1em;font:inherit;cursor:pointer;min-height:44px}\n#stPanel .b:hover{background:rgba(201,152,79,.12)}\n#stPanel select{width:100%;margin-top:6px;background:#0c0e1c;color:#e9e1cc;border:1px solid #3a4068;border-radius:8px;padding:.5em;font:inherit;min-height:44px}\n#stPanel .n{color:#aea791;font-size:.93em;margin:6px 0 0}#stPanel label{display:flex;gap:8px;align-items:center;margin-top:8px;cursor:pointer;min-height:44px}#stPanel label input{width:1.1em;height:1.1em;accent-color:#c9984f}#stPanel details{margin-top:8px;color:#aea791;font-size:.93em}#stPanel summary{cursor:pointer;color:#e9e1cc;min-height:44px;display:flex;align-items:center;gap:.5em;list-style:none}#stPanel summary::-webkit-details-marker{display:none}#stPanel summary::before{content:"▸";color:#c9984f;font-size:.9em;flex:0 0 auto;transition:transform .2s}#stPanel details[open]>summary::before{transform:rotate(90deg)}#stPanel details>p{margin:.4em 0 0 1.3em}@media (prefers-reduced-motion:reduce){#stPanel summary::before{transition:none}}\n#stPanel .row{display:flex;justify-content:space-between;gap:10px;align-items:center;margin-top:1em;flex-wrap:wrap}\n#stPanel :focus-visible{outline:3px solid #c9984f;outline-offset:2px}\n#stMeter{display:block;width:100%;height:44px;border:1px solid #3a4068;border-radius:8px;margin-top:4px}\n/* (PROJ-SMALL, Martin 4 Dec: "in full screen mode make the playback, pause and rewind buttons etc smaller") the full view\'s buttons a\n   third smaller, closer together, and the view switch (Sky | Score | Dish) scaled to match; they still fade when not touched */\nhtml.mots-proj #motsProjX,html.mots-proj #motsClk,html.mots-proj #motsPP,html.mots-proj #motsStop{width:clamp(30px,2.2vw,48px);height:clamp(30px,2.2vw,48px);font-size:clamp(14px,1vw,20px)}\nhtml.mots-proj #motsClk{right:calc(max(10px,1vw) + clamp(36px,2.6vw,56px))}html.mots-proj #motsStop{right:calc(max(10px,1vw) + 2*clamp(36px,2.6vw,56px))}html.mots-proj #motsPP{right:calc(max(10px,1vw) + 3*clamp(36px,2.6vw,56px))}\nhtml.mots-proj #motsProjX{right:max(10px,1vw);top:max(10px,1vh)}html.mots-proj #motsClk,html.mots-proj #motsPP,html.mots-proj #motsStop{top:max(10px,1vh)}\nhtml.mots-proj #floorSw{transform:scale(.78);transform-origin:top left}');
  document.head.appendChild(css);
  const X = document.createElement("button");
  X.id = "motsProjX";
  X.type = "button";
  X.textContent = "✕";
  X.title = X.ariaLabel = T.exit;
  document.body.appendChild(X);
  const CAP = document.createElement("div");
  CAP.id = "motsCap";
  CAP.setAttribute("aria-live", "polite");
  document.body.appendChild(CAP);
  let capT = null;
  const CLK_T = { "en": "Show the date and the speed of time", "pl": "Pokaż datę i tempo upływu czasu", "cy": "Dangos y dyddiad a chyflymder amser", "de": "Datum und Zeitraffer anzeigen", "es": "Mostrar la fecha y la velocidad del tiempo", "fr": "Afficher la date et la vitesse du temps", "it": "Mostra la data e la velocità del tempo", "zh": "显示日期和时间流速", "ja": "日付と時間の速さを表示", "vi": "Hiện ngày tháng và tốc độ thời gian", "bg": "Покажи датата и скоростта на времето", "pt": "Mostrar a data e a velocidade do tempo", "nn": "Vis datoen og farten på tida", "nb": "Vis datoen og tidens fart" };
  let clkOn = LS.get("mots.projClock") !== "0";
  const CLK = document.createElement("button");
  CLK.id = "motsClk";
  CLK.type = "button";
  CLK.textContent = "🕒";
  CLK.title = CLK.ariaLabel = CLK_T[(document.documentElement.lang || "en").slice(0, 2)] || CLK_T.en;
  CLK.setAttribute("aria-pressed", String(clkOn));
  document.body.appendChild(CLK);
  const clk = (v) => {
    clkOn = v;
    LS.set("mots.projClock", v ? "1" : "0");
    CLK.setAttribute("aria-pressed", String(v));
    capTick();
  };
  CLK.onclick = () => clk(!clkOn);
  addEventListener("keydown", (e) => {
    if ((e.key === "d" || e.key === "D") && document.documentElement.classList.contains("mots-proj") && !e.ctrlKey && !e.metaKey) {
      clk(!clkOn);
      e.preventDefault();
    }
  });
  const esc = (t) => String(t == null ? "" : t).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
  function capTick() {
    let c = null;
    try {
      c = MOTS.nowPlaying && MOTS.nowPlaying();
    } catch (e) {
    }
    if (!c || !c.h) {
      if (CAP.innerHTML) CAP.innerHTML = "";
      return;
    }
    const html = (c.k ? '<div class="k">'.concat(esc(c.k), "</div>") : "") + "<h2>".concat(esc(c.h), "</h2>") + (c.p ? "<p>".concat(esc(c.p), "</p>") : "") + (clkOn && c.d ? '<div class="d">'.concat(esc(c.d), "</div>") : "");
    if (html !== CAP.innerHTML) CAP.innerHTML = html;
  }
  let idleT = null;
  const wake = () => {
    document.documentElement.classList.remove("idle");
    clearTimeout(idleT);
    idleT = setTimeout(() => document.documentElement.classList.add("idle"), 3e3);
  };
  function proj(on, o = {}) {
    const h = document.documentElement;
    h.classList.toggle("mots-proj", on);
    if (on) {
      const p = document.getElementById("stPanel");
      if (p) p.remove();
      wake();
      addEventListener("pointermove", wake);
      addEventListener("pointerdown", wake);
      if (!o.noFS && h.requestFullscreen && !document.fullscreenElement) h.requestFullscreen().catch(() => {
      });
      lock(true);
      capTick();
      clearInterval(capT);
      capT = setInterval(capTick, 400);
    } else {
      removeEventListener("pointermove", wake);
      removeEventListener("pointerdown", wake);
      h.classList.remove("idle");
      if (!o.noFS && document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {
      });
      lock(awakeOn);
      clearInterval(capT);
      capT = null;
      CAP.innerHTML = "";
    }
    dispatchEvent(new Event("resize"));
  }
  X.onclick = () => proj(false);
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && document.documentElement.classList.contains("mots-proj")) proj(false);
  });
  document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement && document.documentElement.classList.contains("mots-proj")) proj(false);
  });
  let awakeOn = LS.get("mots.awake") !== "0", sentinel = null;
  async function lock(on) {
    try {
      if (on && !sentinel && navigator.wakeLock) {
        sentinel = await navigator.wakeLock.request("screen");
        sentinel.addEventListener("release", () => {
          sentinel = null;
        });
      } else if (!on && sentinel) {
        await sentinel.release();
        sentinel = null;
      }
    } catch (e) {
    }
  }
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && (awakeOn || document.documentElement.classList.contains("mots-proj"))) lock(true);
  });
  addEventListener("pointerdown", () => {
    if (awakeOn) lock(true);
  }, { once: true });
  MOTS.projector = proj;
  {
    let h0 = -1;
    const fit = () => {
      const h = document.documentElement.classList.contains("mots-proj") && CAP.innerHTML ? Math.ceil(CAP.getBoundingClientRect().height) : 0;
      if (h !== h0) {
        h0 = h;
        document.documentElement.style.setProperty("--capH", h + "px");
        dispatchEvent(new Event("resize"));
      }
    };
    if (window.ResizeObserver) new ResizeObserver(fit).observe(CAP);
    setInterval(fit, 600);
  }
  {
    const PT = { en: ["Play", "Pause", "Stop"], pl: ["Graj", "Pauza", "Stop"], cy: ["Chwarae", "Saib", "Stopio"], de: ["Abspielen", "Pause", "Stopp"], es: ["Reproducir", "Pausa", "Detener"], fr: ["Lecture", "Pause", "Arrêt"], it: ["Riproduci", "Pausa", "Stop"], ja: ["再生", "一時停止", "停止"], zh: ["播放", "暂停", "停止"], vi: ["Phát", "Tạm dừng", "Dừng"], bg: ["Пусни", "Пауза", "Спри"], pt: ["Tocar", "Pausar", "Parar"], nn: ["Spel", "Pause", "Stopp"], nb: ["Spill", "Pause", "Stopp"] }[(document.documentElement.lang || "en").slice(0, 2)] || ["Play", "Pause", "Stop"];
    const mk = (id, t) => {
      const b = document.createElement("button");
      b.id = id;
      b.type = "button";
      b.className = "motsTp";
      b.textContent = t;
      document.body.appendChild(b);
      return b;
    };
    const PP = mk("motsPP", "▶"), ST = mk("motsStop", "■");
    ST.title = ST.ariaLabel = PT[2];
    const pageBtn = () => document.getElementById("begin") || document.getElementById("play");
    const ctx2 = () => {
      try {
        return MOTS.audioCtx && MOTS.audioCtx();
      } catch (e) {
        return null;
      }
    };
    const sync = () => {
      const on = MOTS.transportOn && !MOTS.projPaused;
      PP.textContent = on ? "❚❚" : "▶";
      PP.title = PP.ariaLabel = on ? PT[1] : PT[0];
      ST.disabled = !MOTS.transportOn;
      ST.style.opacity = MOTS.transportOn ? "" : ".45";
    };
    PP.onclick = async () => {
      const c = ctx2();
      if (!MOTS.transportOn) {
        const b = pageBtn();
        if (b) b.click();
      } else if (MOTS.projPaused) {
        MOTS.projPaused = false;
        if (c && c.resume) await c.resume();
      } else {
        MOTS.projPaused = true;
        if (c && c.suspend) await c.suspend();
      }
      setTimeout(sync, 150);
    };
    ST.onclick = async () => {
      if (!MOTS.transportOn) return;
      const c = ctx2();
      if (MOTS.projPaused) {
        MOTS.projPaused = false;
        if (c && c.resume) await c.resume();
      }
      const b = pageBtn();
      if (b) b.click();
      setTimeout(sync, 200);
    };
    setInterval(() => {
      if (document.documentElement.classList.contains("mots-proj")) sync();
    }, 500);
    addEventListener("resize", async () => {
      if (!document.documentElement.classList.contains("mots-proj") && MOTS.projPaused) {
        MOTS.projPaused = false;
        const c = ctx2();
        if (c && c.resume) await c.resume();
        if (MOTS.transportOn) {
          const b = pageBtn();
          if (b) b.click();
        }
      }
    });
    addEventListener("keydown", (e) => {
      if (document.documentElement.classList.contains("mots-proj") && (e.key === "k" || e.key === "K")) {
        PP.click();
        e.preventDefault();
      }
    });
  }
  {
    const F = () => {
      const c = document.getElementById("orrery") || document.getElementById("dial");
      return c && c.parentElement;
    };
    let lt = 0, lx = 0, ly = 0;
    const FV = { t: 0 };
    const fullView = (o = {}) => {
      const h = document.documentElement;
      if (h.classList.contains("mots-show") || h.classList.contains("mots-proj")) return;
      if (MOTS.stageLocked() && !SUP.free) {
        if (!o.tap) openPanel();
        return;
      }
      FV.t = performance.now();
      proj(true);
    };
    MOTS.fullView = fullView;
    const dbl = () => {
      const h = document.documentElement;
      if (h.classList.contains("mots-show")) return;
      if (h.classList.contains("mots-proj")) {
        if (performance.now() - FV.t > 700) proj(false);
        return;
      }
      if (MOTS.stageLocked() && !SUP.free) {
        openPanel();
        return;
      }
      fullView();
    };
    {
      const FT = { en: "Full screen", pl: "Pełny ekran", cy: "Sgrin lawn", de: "Vollbild", es: "Pantalla completa", fr: "Plein écran", it: "Schermo intero", zh: "全屏", ja: "全画面", vi: "Toàn màn hình", bg: "Цял екран", pt: "Tela cheia", nn: "Fullskjerm", nb: "Fullskjerm" }[(document.documentElement.lang || "en").slice(0, 2)] || "Full screen";
      const st = document.createElement("style");
      st.textContent = ".fvBtn{position:absolute;right:.55rem;bottom:.55rem;z-index:4;width:44px;height:44px;display:grid;place-items:center;padding:0;border-radius:50%;border:1px solid rgba(201,152,79,.55);background:rgba(10,12,26,.72);color:#e9d3a8;font-size:1.25rem;line-height:1;cursor:pointer;-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}.fvBtn:hover,.fvBtn:focus-visible{border-color:#c9984f;color:#f3d9a4;outline:none}html.mots-proj .fvBtn,html.mots-show .fvBtn{display:none!important}";
      document.head.appendChild(st);
      const add = () => {
        const f = F();
        if (!f || f.querySelector(".fvBtn")) return !!f;
        if (getComputedStyle(f).position === "static") f.style.position = "relative";
        const b = document.createElement("button");
        b.type = "button";
        b.className = "fvBtn";
        b.textContent = "⛶";
        b.title = FT;
        b.setAttribute("aria-label", FT);
        b.onclick = (e) => {
          e.stopPropagation();
          fullView();
        };
        f.appendChild(b);
        return true;
      };
      if (!add()) {
        let n = 0;
        const iv = setInterval(() => {
          if (add() || ++n > 40) clearInterval(iv);
        }, 250);
      }
    }
    document.addEventListener("pointerup", (e) => {
      const f = F();
      if (!f || !f.contains(e.target) || e.target.closest("button,a,input,select,label,[role=dialog]")) return;
      if (e.timeStamp - lt < 350 && Math.hypot(e.clientX - lx, e.clientY - ly) < 40) {
        lt = 0;
        dbl();
      } else {
        lt = e.timeStamp;
        lx = e.clientX;
        ly = e.clientY;
      }
    }, true);
  }
  function msgOut(t) {
    const n = document.getElementById("stOutNote");
    if (n) n.textContent = t;
  }
  function syncOut() {
    const tb = document.getElementById("stTest");
    if (tb) tb.hidden = mode !== "5.1";
    document.querySelectorAll("#stOut button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.v === mode)));
    const n = document.getElementById("stOutNote");
    if (n) n.textContent = T.outNote[mode] || "";
  }
  const PATHT = {
    en: { h: "Sound path", auto: "Automatic", live: "Live", steady: "Steady", note: { auto: "Live, and Steady from the next start if this device is heard losing sound.", live: "The sound is made as it plays: taps are heard at once.", steady: "The sound is made a little ahead and played from a store: smooth on slow machines, heard up to 3 seconds after a tap (the sky is drawn as it is heard)." }, next: "From the next start of the sound.", say: "Steadier sound for this device from the next start (Stage → Advanced → Sound path: Steady)" },
    pl: { h: "Tor dźwięku", auto: "Automatyczny", live: "Na żywo", steady: "Stabilny", note: { auto: "Na żywo, a Stabilny od następnego uruchomienia, jeśli to urządzenie gubi dźwięk.", live: "Dźwięk powstaje w trakcie grania: dotknięcia słychać od razu.", steady: "Dźwięk powstaje trochę wcześniej i gra z zapasu: płynnie na wolnych urządzeniach, słychać go do 3 sekund po dotknięciu (niebo rysuje się tak, jak słychać)." }, next: "Od następnego uruchomienia dźwięku.", say: "Stabilniejszy dźwięk dla tego urządzenia od następnego uruchomienia (Scena → Zaawansowane → Tor dźwięku: Stabilny)" },
    cy: { h: "Llwybr y sain", auto: "Awtomatig", live: "Byw", steady: "Cyson", note: { auto: "Byw, a Cyson o’r cychwyn nesaf os clywir y ddyfais hon yn colli sain.", live: "Gwneir y sain wrth iddi chwarae: clywir tapiau ar unwaith.", steady: "Gwneir y sain ychydig ymlaen llaw a’i chwarae o storfa: llyfn ar beiriannau araf, a’i chlywed hyd at 3 eiliad ar ôl tap (lluniadir yr awyr fel y’i clywir)." }, next: "O gychwyn nesaf y sain.", say: "Sain fwy cyson i’r ddyfais hon o’r cychwyn nesaf (Llwyfan → Uwch → Llwybr y sain: Cyson)" },
    de: { h: "Klangweg", auto: "Automatisch", live: "Live", steady: "Stabil", note: { auto: "Live, und ab dem nächsten Start Stabil, wenn dieses Gerät hörbar Klang verliert.", live: "Der Klang entsteht beim Spielen: Tippen ist sofort zu hören.", steady: "Der Klang entsteht etwas im Voraus und spielt aus einem Vorrat: flüssig auf langsamen Geräten, bis zu 3 Sekunden nach dem Tippen zu hören (der Himmel wird gezeichnet, wie er zu hören ist)." }, next: "Ab dem nächsten Start des Klangs.", say: "Stabilerer Klang für dieses Gerät ab dem nächsten Start (Bühne → Erweitert → Klangweg: Stabil)" },
    es: { h: "Ruta del sonido", auto: "Automática", live: "En vivo", steady: "Estable", note: { auto: "En vivo, y Estable desde el próximo inicio si este dispositivo pierde sonido.", live: "El sonido se crea mientras suena: los toques se oyen al instante.", steady: "El sonido se crea un poco antes y suena desde una reserva: fluido en equipos lentos, se oye hasta 3 segundos después de un toque (el cielo se dibuja tal como se oye)." }, next: "Desde el próximo inicio del sonido.", say: "Sonido más estable para este dispositivo desde el próximo inicio (Escenario → Avanzado → Ruta del sonido: Estable)" },
    fr: { h: "Chemin du son", auto: "Automatique", live: "Direct", steady: "Stable", note: { auto: "Direct, puis Stable dès le prochain démarrage si cet appareil perd du son.", live: "Le son est créé pendant qu’il joue : les touches s’entendent aussitôt.", steady: "Le son est créé un peu à l’avance et joué depuis une réserve : fluide sur les machines lentes, entendu jusqu’à 3 secondes après une touche (le ciel est dessiné tel qu’on l’entend)." }, next: "Dès le prochain démarrage du son.", say: "Son plus stable pour cet appareil dès le prochain démarrage (Scène → Avancé → Chemin du son : Stable)" },
    it: { h: "Percorso del suono", auto: "Automatico", live: "Dal vivo", steady: "Stabile", note: { auto: "Dal vivo, e Stabile dal prossimo avvio se questo dispositivo perde suono.", live: "Il suono nasce mentre suona: i tocchi si sentono subito.", steady: "Il suono nasce un po’ prima e suona da una riserva: fluido sulle macchine lente, si sente fino a 3 secondi dopo un tocco (il cielo è disegnato come si sente)." }, next: "Dal prossimo avvio del suono.", say: "Suono più stabile per questo dispositivo dal prossimo avvio (Palco → Avanzate → Percorso del suono: Stabile)" },
    zh: { h: "声音路径", auto: "自动", live: "实时", steady: "平稳", note: { auto: "先用实时；若此设备出现丢音，下次开始声音时改用平稳。", live: "声音边播放边生成：点按立即可闻。", steady: "声音提前生成并从缓存播放：慢设备上也流畅，点按后最多 3 秒才听到（星空按听到的时刻绘制）。" }, next: "从下次开始声音时生效。", say: "从下次开始起，为此设备使用更平稳的声音（舞台 → 高级 → 声音路径：平稳）" },
    ja: { h: "音の経路", auto: "自動", live: "ライブ", steady: "安定", note: { auto: "ライブで再生し、この端末で音の途切れが聞こえたら次の開始から安定に切り替えます。", live: "音を鳴らしながら作ります：タップはすぐに聞こえます。", steady: "音を少し先に作って蓄えから再生します：遅い端末でもなめらかですが、タップから最大3秒遅れて聞こえます（空は聞こえるとおりに描かれます）。" }, next: "次に音を始めたときから。", say: "次の開始から、この端末ではより安定した音にします（ステージ → 詳細設定 → 音の経路：安定）" },
    vi: { h: "Đường âm thanh", auto: "Tự động", live: "Trực tiếp", steady: "Ổn định", note: { auto: "Trực tiếp, và Ổn định từ lần bắt đầu sau nếu thiết bị này bị mất tiếng.", live: "Âm thanh được tạo khi phát: chạm là nghe ngay.", steady: "Âm thanh được tạo trước một chút và phát từ bộ đệm: mượt trên máy chậm, nghe chậm tới 3 giây sau khi chạm (bầu trời được vẽ đúng lúc nghe)." }, next: "Từ lần bắt đầu âm thanh tiếp theo.", say: "Âm thanh ổn định hơn cho thiết bị này từ lần bắt đầu sau (Sân khấu → Nâng cao → Đường âm thanh: Ổn định)" },
    bg: { h: "Път на звука", auto: "Автоматично", live: "На живо", steady: "Стабилно", note: { auto: "На живо, а Стабилно от следващото пускане, ако това устройство губи звук.", live: "Звукът се създава, докато свири: докосванията се чуват веднага.", steady: "Звукът се създава малко предварително и свири от запас: гладко на бавни машини, чува се до 3 секунди след докосване (небето се рисува така, както се чува)." }, next: "От следващото пускане на звука.", say: "По-стабилен звук за това устройство от следващото пускане (Сцена → Разширени → Път на звука: Стабилно)" },
    pt: { h: "Caminho do som", auto: "Automático", live: "Ao vivo", steady: "Estável", note: { auto: "Ao vivo, e Estável a partir do próximo início se este aparelho perder som.", live: "O som é criado enquanto toca: os toques soam na hora.", steady: "O som é criado um pouco antes e toca de uma reserva: suave em aparelhos lentos, ouvido até 3 segundos depois de um toque (o céu é desenhado como é ouvido)." }, next: "A partir do próximo início do som.", say: "Som mais estável para este aparelho a partir do próximo início (Palco → Avançado → Caminho do som: Estável)" },
    nn: { h: "Lydveg", auto: "Automatisk", live: "Direkte", steady: "Stødig", note: { auto: "Direkte, og Stødig frå neste start om denne eininga mistar lyd.", live: "Lyden blir laga medan han spelar: trykk høyrest med éin gong.", steady: "Lyden blir laga litt på førehand og spela frå eit lager: jamt på trege maskiner, høyrest opptil 3 sekund etter eit trykk (himmelen blir teikna slik han høyrest)." }, next: "Frå neste gong lyden startar.", say: "Stødigare lyd for denne eininga frå neste start (Scene → Avansert → Lydveg: Stødig)" },
    nb: { h: "Lydvei", auto: "Automatisk", live: "Direkte", steady: "Stødig", note: { auto: "Direkte, og Stødig fra neste start hvis denne enheten mister lyd.", live: "Lyden lages mens den spilles: trykk høres med en gang.", steady: "Lyden lages litt på forhånd og spilles fra et lager: jevnt på trege maskiner, høres opptil 3 sekunder etter et trykk (himmelen tegnes slik den høres)." }, next: "Fra neste gang lyden starter.", say: "Stødigere lyd for denne enheten fra neste start (Scene → Avansert → Lydvei: Stødig)" }
  };
  const PTX = PATHT[LANG] || PATHT.en;
  MOTS.pathText = PATHT;
  MOTS.setPath = (m) => {
    if (!PATHT.en[m]) return;
    try {
      if (m === "auto") localStorage.removeItem("mots.path");
      else localStorage.setItem("mots.path", m);
      if (m === "steady") localStorage.removeItem("mots.path.bad");
    } catch (e) {
    }
    syncP();
    try {
      if (window.MOTS_COMPAT && MOTS_COMPAT.flog) MOTS_COMPAT.flog("sound path: " + m + " (chosen)");
    } catch (e) {
    }
  };
  MOTS.pathSay = () => {
    const t = document.createElement("div");
    t.setAttribute("role", "status");
    t.style.cssText = 'position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:9500;max-width:min(92vw,560px);background:#13162a;color:#e9e1cc;border:1px solid #c9984f;border-radius:12px;padding:10px 14px;font:15px/1.4 "Alegreya Sans",system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.5);transition:opacity .6s';
    t.textContent = PTX.say;
    document.body.appendChild(t);
    setTimeout(() => {
      t.style.opacity = "0";
      setTimeout(() => t.remove(), 700);
    }, 9e3);
    syncP();
  };
  function syncP() {
    const m = MOTS.pathMode ? MOTS.pathMode() : "auto";
    document.querySelectorAll("#stP button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.v === m)));
    const n = document.getElementById("stPNote");
    if (n) {
      const now = MOTS.path ? MOTS.path() : "live";
      n.textContent = PTX.note[m] + " " + (now !== (m === "auto" ? now : m) ? PTX.next : "");
    }
  }
  const SKYT = {
    en: { h: "Sky while the music plays", auto: "Automatic", full: "Full", l15: "Lighter", still: "Still", note: "Drawing the sky less often leaves a slow computer or phone more time for the sound. Automatic draws it in full unless this device needed the Steady sound path." },
    pl: { h: "Niebo podczas muzyki", auto: "Automatycznie", full: "Pełne", l15: "Lżejsze", still: "Nieruchome", note: "Rzadsze rysowanie nieba zostawia wolnemu komputerowi lub telefonowi więcej czasu na dźwięk. Automatycznie rysuje je w pełni, chyba że to urządzenie potrzebowało stabilnego toru dźwięku." },
    cy: { h: "Yr awyr tra bo’r gerddoriaeth yn chwarae", auto: "Awtomatig", full: "Llawn", l15: "Ysgafnach", still: "Llonydd", note: "Mae lluniadu’r awyr yn llai aml yn gadael mwy o amser i gyfrifiadur neu ffôn araf ar gyfer y sain. Mae Awtomatig yn ei lluniadu’n llawn oni bai bod y ddyfais hon wedi bod angen y llwybr sain Cyson." },
    de: { h: "Himmel während der Musik", auto: "Automatisch", full: "Voll", l15: "Leichter", still: "Still", note: "Wird der Himmel seltener gezeichnet, bleibt einem langsamen Computer oder Telefon mehr Zeit für den Klang. Automatisch zeichnet ihn voll, außer dieses Gerät brauchte den stabilen Klangweg." },
    es: { h: "Cielo mientras suena la música", auto: "Automático", full: "Completo", l15: "Más ligero", still: "Quieto", note: "Dibujar el cielo con menos frecuencia deja a un ordenador o teléfono lento más tiempo para el sonido. Automático lo dibuja completo, salvo que este dispositivo haya necesitado la ruta de sonido Estable." },
    fr: { h: "Ciel pendant la musique", auto: "Automatique", full: "Complet", l15: "Plus léger", still: "Immobile", note: "Dessiner le ciel moins souvent laisse plus de temps au son sur un ordinateur ou un téléphone lent. Automatique le dessine en entier, sauf si cet appareil a eu besoin du chemin du son Stable." },
    it: { h: "Cielo durante la musica", auto: "Automatico", full: "Completo", l15: "Più leggero", still: "Fermo", note: "Disegnare il cielo meno spesso lascia più tempo al suono su un computer o un telefono lento. Automatico lo disegna completo, a meno che questo dispositivo non abbia avuto bisogno del percorso del suono Stabile." },
    zh: { h: "音乐播放时的星空", auto: "自动", full: "完整", l15: "较轻", still: "静止", note: "减少星空的绘制，能让较慢的电脑或手机把更多时间留给声音。自动模式会完整绘制，除非此设备需要了平稳的声音路径。" },
    ja: { h: "音楽を流している間の空", auto: "自動", full: "通常", l15: "軽め", still: "静止", note: "空を描く回数を減らすと、遅いパソコンやスマートフォンでも音に時間を回せます。自動では、この端末が安定の音の経路を必要としない限り、通常どおり描きます。" },
    vi: { h: "Bầu trời khi nhạc phát", auto: "Tự động", full: "Đầy đủ", l15: "Nhẹ hơn", still: "Đứng yên", note: "Vẽ bầu trời thưa hơn giúp máy tính hay điện thoại chậm có thêm thời gian cho âm thanh. Tự động sẽ vẽ đầy đủ, trừ khi thiết bị này cần đường âm thanh Ổn định." },
    bg: { h: "Небето, докато свири музиката", auto: "Автоматично", full: "Пълно", l15: "По-леко", still: "Неподвижно", note: "Когато небето се рисува по-рядко, бавният компютър или телефон има повече време за звука. Автоматично го рисува пълно, освен ако това устройство е имало нужда от стабилния път на звука." },
    pt: { h: "Céu enquanto a música toca", auto: "Automático", full: "Completo", l15: "Mais leve", still: "Parado", note: "Desenhar o céu menos vezes deixa mais tempo para o som num computador ou celular lento. Automático desenha completo, a menos que este aparelho tenha precisado do caminho do som Estável." },
    nn: { h: "Himmelen medan musikken spelar", auto: "Automatisk", full: "Full", l15: "Lettare", still: "Stille", note: "Når himmelen blir teikna sjeldnare, får ei treg datamaskin eller ein treg telefon meir tid til lyden. Automatisk teiknar han fullt, med mindre denne eininga trong den stødige lydvegen." },
    nb: { h: "Himmelen mens musikken spiller", auto: "Automatisk", full: "Full", l15: "Lettere", still: "Stille", note: "Når himmelen tegnes sjeldnere, får en treg datamaskin eller telefon mer tid til lyden. Automatisk tegner den fullt, med mindre denne enheten trengte den stødige lydveien." }
  };
  const SKX = SKYT[LANG] || SKYT.en;
  function syncSky() {
    const v = MOTS.drawChoice ? MOTS.drawChoice() : "auto";
    document.querySelectorAll("#stSky button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.v === v)));
  }
  function syncQ() {
    const au = MOTS.qualityAuto();
    document.querySelectorAll("#stQ button").forEach((b) => b.setAttribute("aria-pressed", String(au ? b.dataset.v === "auto" : b.dataset.v === quality)));
    const n = document.getElementById("stQNote");
    if (n) n.textContent = au ? (Q.autoNote || QT.en.autoNote) + " " + Q[quality] + ". " + (Q.note[quality] || "") : (Q.note[quality] || "") + " " + Q.later;
  }
  const MET = { peak: 0, hold: 0, raf: 0 };
  function meterLoop() {
    const cv = document.getElementById("stMeter");
    if (!cv) return;
    const g = cv.getContext("2d");
    const dpr = Math.min(3, devicePixelRatio || 1), W = Math.max(1, Math.round(cv.clientWidth || 600)), H = 44;
    if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) {
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
    }
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    let rms = 0, pk = 0;
    if (an && ctx && ctx.state === "running") {
      const b = new Float32Array(an.fftSize);
      an.getFloatTimeDomainData(b);
      let q = 0;
      for (const x2 of b) {
        q += x2 * x2;
        const a = x2 < 0 ? -x2 : x2;
        if (a > pk) pk = a;
      }
      rms = Math.sqrt(q / b.length);
    }
    MET.peak = Math.max(pk, MET.peak * 0.9);
    if (pk >= MET.hold) {
      MET.hold = pk;
      MET.holdT = performance.now();
    } else if (performance.now() - (MET.holdT || 0) > 1500) MET.hold = Math.max(pk, MET.hold * 0.96);
    const red = MOTS.master.reduction(), hot = red > 1 || MET.hold > 0.97, x = (v) => Math.max(0, Math.min(1, 1 + 20 * Math.log10(Math.max(v, 1e-5)) / 60)) * W;
    g.clearRect(0, 0, W, H);
    g.fillStyle = "#0c0e1c";
    g.fillRect(0, 0, W, H);
    const grd = g.createLinearGradient(0, 0, W, 0);
    grd.addColorStop(0, "#5e8f6a");
    grd.addColorStop(0.7, "#c9984f");
    grd.addColorStop(0.97, "#d35a3a");
    g.fillStyle = grd;
    g.fillRect(0, 8, x(rms), H - 16);
    g.fillStyle = hot ? "#ff5a3a" : "#e9d093";
    g.fillRect(x(MET.peak) - 2, 4, 3, H - 8);
    g.fillStyle = hot ? "#ff5a3a" : "#aea791";
    g.fillRect(x(MET.hold) - 1, 2, 2, H - 4);
    g.font = '500 12px "IBM Plex Mono",ui-monospace,monospace';
    g.textBaseline = "alphabetic";
    g.textAlign = "right";
    g.fillStyle = "#aea791";
    [[-18, "-18"], [-6, "-6"], [-1, "-1"]].forEach(([d, l]) => {
      const px = x(Math.pow(10, d / 20));
      g.fillRect(px, 0, 1, H);
      g.fillText(l, px - 3, 13);
    });
    g.textAlign = "left";
    if (hot) {
      g.fillStyle = "#ff5a3a";
      g.fillText(Q.lim + (red > 1 ? " " + red.toFixed(0) + " dB" : ""), 6, H - 6);
    }
    MET.raf = requestAnimationFrame(meterLoop);
  }
  const TS = {
    en: { t: "Become a supporter", b: "In the app, the Stage panel (PA and 5.1 sound, MIDI for lights, the projector view) is for supporters. Choose any amount: each one opens the panel for good on this device and helps keep the project going.", s: "Supporter", m: "Friend", l: "Studio", ok: "Thank you! The Stage panel is open.", fail: "The purchase didn’t go through, and nothing was charged.", na: "Purchases aren’t available just now. Check you are online and signed in to Google Play.", c: "Not now", own: "Owned", pend: "Thank you! Google Play is still waiting for the payment to clear. The Stage panel opens by itself once it does; open the app again later.", yr: "Your support:", un: "Stage unlocked", pat: "The {L} level adds a licence to use what you make with the app commercially (recordings, Beats exports).", up: "Upgrade to {L}", lic: "commercial licence included", bn: "In the app, the Stage panel (PA and 5.1 sound, MIDI for lights, the projector view) is for supporters. Choose any amount: each one unlocks Stage for your Google account, comes back if you reinstall, and helps keep the project going. {L} also includes a licence to use what you make with the app commercially.", pendU: "Thank you! Google Play is still waiting for the payment to clear. The {L} licence is added once it does; open the app again later." },
    pl: { t: "Zostań wspierającym", b: "W aplikacji panel Scena (dźwięk na nagłośnienie i 5.1, MIDI do świateł, widok projektora) jest dla wspierających. Wybierz dowolną kwotę: każda otwiera panel na stałe na tym urządzeniu i pomaga rozwijać projekt.", s: "Wspierający", m: "Przyjaciel", l: "Studio", ok: "Dziękuję! Panel Scena jest otwarty.", fail: "Zakup się nie udał i nic nie zostało pobrane.", na: "Zakupy są teraz niedostępne. Sprawdź połączenie z internetem i logowanie do Google Play.", c: "Nie teraz", own: "Kupione", pend: "Dziękuję! Google Play wciąż czeka na potwierdzenie płatności. Panel Scena otworzy się sam, gdy to nastąpi; otwórz aplikację ponownie później.", yr: "Twoje wsparcie:", un: "Panel Scena odblokowany", pat: "Poziom {L} dodaje licencję na komercyjne wykorzystanie tego, co tworzysz w aplikacji (nagrania, eksporty z Beats).", up: "Przejdź na {L}", lic: "z licencją komercyjną", bn: "W aplikacji panel Scena (dźwięk na nagłośnienie i 5.1, MIDI do świateł, widok projektora) jest dla wspierających. Wybierz dowolną kwotę: każda odblokowuje panel na Twoim koncie Google, wraca po ponownej instalacji i pomaga rozwijać projekt. Poziom {L} daje też licencję na komercyjne wykorzystanie tego, co tworzysz w aplikacji.", pendU: "Dziękuję! Google Play wciąż czeka na potwierdzenie płatności. Licencja poziomu {L} zostanie dodana, gdy to nastąpi; otwórz aplikację ponownie później." },
    cy: { t: "Dewch yn gefnogwr", b: "Yn yr ap, mae’r panel Llwyfan (sain PA a 5.1, MIDI ar gyfer goleuadau, golwg taflunydd) ar gyfer cefnogwyr. Dewiswch unrhyw swm: mae pob un yn agor y panel am byth ar y ddyfais hon ac yn helpu i gadw’r prosiect i fynd.", s: "Cefnogwr", m: "Cyfaill", l: "Stiwdio", ok: "Diolch! Mae’r panel Llwyfan ar agor.", fail: "Ni aeth y pryniant drwodd, ac ni chodwyd dim.", na: "Nid oes modd prynu ar hyn o bryd. Gwiriwch eich bod ar-lein ac wedi mewngofnodi i Google Play.", c: "Dim nawr", own: "Wedi’i brynu", pend: "Diolch! Mae Google Play yn dal i aros i’r taliad fynd drwodd. Bydd y panel Llwyfan yn agor ohono’i hun wedyn; agorwch yr ap eto yn nes ymlaen.", yr: "Eich cefnogaeth:", un: "Llwyfan wedi’i ddatgloi", pat: "Mae lefel {L} yn ychwanegu trwydded i ddefnyddio’r hyn rydych chi’n ei greu gyda’r ap yn fasnachol (recordiadau, allforion Beats).", up: "Uwchraddio i {L}", lic: "trwydded fasnachol wedi’i chynnwys", bn: "Yn yr ap, mae’r panel Llwyfan (sain PA a 5.1, MIDI ar gyfer goleuadau, golwg taflunydd) ar gyfer cefnogwyr. Dewiswch unrhyw swm: mae pob un yn datgloi’r Llwyfan ar gyfer eich cyfrif Google, yn dod yn ôl os byddwch chi’n ailosod yr ap, ac yn helpu i gadw’r prosiect i fynd. Mae lefel {L} hefyd yn cynnwys trwydded i ddefnyddio’r hyn rydych chi’n ei greu gyda’r ap yn fasnachol.", pendU: "Diolch! Mae Google Play yn dal i aros i’r taliad fynd drwodd. Bydd trwydded {L} yn cael ei hychwanegu wedyn; agorwch yr ap eto yn nes ymlaen." },
    de: { t: "Unterstützer werden", b: "In der App ist das Bühnen-Panel (PA- und 5.1-Ton, MIDI für Licht, Projektoransicht) für Unterstützer. Wählen Sie einen beliebigen Betrag: Jeder öffnet das Panel dauerhaft auf diesem Gerät und hilft, das Projekt weiterzuführen.", s: "Unterstützer", m: "Freund", l: "Studio", ok: "Danke! Das Bühnen-Panel ist geöffnet.", fail: "Der Kauf ist nicht zustande gekommen; es wurde nichts berechnet.", na: "Käufe sind gerade nicht möglich. Prüfen Sie, ob Sie online und bei Google Play angemeldet sind.", c: "Nicht jetzt", own: "Gekauft", pend: "Danke! Google Play wartet noch auf die Bestätigung der Zahlung. Danach öffnet sich das Bühnen-Panel von selbst; öffnen Sie die App später noch einmal.", yr: "Ihre Unterstützung:", un: "Bühne freigeschaltet", pat: "Die Stufe {L} fügt eine Lizenz hinzu, mit der Sie das, was Sie mit der App erstellen, kommerziell nutzen dürfen (Aufnahmen, Beats-Exporte).", up: "Upgrade auf {L}", lic: "kommerzielle Lizenz inklusive", bn: "In der App ist das Bühnen-Panel (PA- und 5.1-Ton, MIDI für Licht, Projektoransicht) für Unterstützer. Wählen Sie einen beliebigen Betrag: Jeder schaltet die Bühne für Ihr Google-Konto frei, bleibt nach einer Neuinstallation erhalten und hilft, das Projekt weiterzuführen. Die Stufe {L} enthält außerdem eine Lizenz, das mit der App Erstellte kommerziell zu nutzen.", pendU: "Danke! Google Play wartet noch auf die Bestätigung der Zahlung. Danach kommt die {L}-Lizenz hinzu; öffnen Sie die App später noch einmal." },
    es: { t: "Apoya el proyecto", b: "En la aplicación, el panel Escenario (sonido para PA y 5.1, MIDI para luces, vista de proyector) es para quienes apoyan el proyecto. Elige cualquier cantidad: cada una abre el panel para siempre en este dispositivo y ayuda a mantener el proyecto.", s: "Apoyo", m: "Amigo", l: "Estudio", ok: "¡Gracias! El panel Escenario está abierto.", fail: "La compra no se completó y no se ha cobrado nada.", na: "Las compras no están disponibles ahora. Comprueba que tienes conexión y has iniciado sesión en Google Play.", c: "Ahora no", own: "Comprado", pend: "¡Gracias! Google Play aún espera a que se confirme el pago. Cuando se confirme, el panel Escenario se abrirá solo; vuelve a abrir la aplicación más tarde.", yr: "Tu apoyo:", un: "Escenario desbloqueado", pat: "El nivel {L} añade una licencia para usar comercialmente lo que creas con la app (grabaciones, exportaciones de Beats).", up: "Pasar a {L}", lic: "licencia comercial incluida", bn: "En la aplicación, el panel Escenario (sonido para PA y 5.1, MIDI para luces, vista de proyector) es para quienes apoyan el proyecto. Elige cualquier cantidad: cada una desbloquea el Escenario en tu cuenta de Google, vuelve si reinstalas la app y ayuda a mantener el proyecto. El nivel {L} incluye además una licencia para usar comercialmente lo que creas con la app.", pendU: "¡Gracias! Google Play aún espera a que se confirme el pago. Cuando se confirme, se añadirá la licencia {L}; vuelve a abrir la aplicación más tarde." },
    fr: { t: "Devenir soutien", b: "Dans l’application, le panneau Scène (son pour sono et 5.1, MIDI pour les lumières, vue projecteur) est réservé aux soutiens. Choisissez un montant : chacun ouvre le panneau pour de bon sur cet appareil et aide à faire vivre le projet.", s: "Soutien", m: "Ami", l: "Studio", ok: "Merci ! Le panneau Scène est ouvert.", fail: "L’achat n’a pas abouti, et rien n’a été débité.", na: "Les achats sont indisponibles pour le moment. Vérifiez que vous êtes en ligne et connecté à Google Play.", c: "Plus tard", own: "Acheté", pend: "Merci ! Google Play attend encore la confirmation du paiement. Le panneau Scène s’ouvrira ensuite tout seul ; rouvrez l’application plus tard.", yr: "Votre soutien :", un: "Scène débloquée", pat: "Le niveau {L} ajoute une licence pour utiliser commercialement ce que vous créez avec l’application (enregistrements, exports Beats).", up: "Passer à {L}", lic: "licence commerciale incluse", bn: "Dans l’application, le panneau Scène (son pour sono et 5.1, MIDI pour les lumières, vue projecteur) est réservé aux soutiens. Choisissez un montant : chacun débloque la Scène pour votre compte Google, revient après une réinstallation et aide à faire vivre le projet. Le niveau {L} inclut en plus une licence pour utiliser commercialement ce que vous créez avec l’application.", pendU: "Merci ! Google Play attend encore la confirmation du paiement. La licence {L} sera ajoutée ensuite ; rouvrez l’application plus tard." },
    it: { t: "Diventa sostenitore", b: "Nell’app, il pannello Palco (suono per impianto PA e 5.1, MIDI per le luci, vista proiettore) è per i sostenitori. Scegli un importo qualsiasi: ognuno apre il pannello per sempre su questo dispositivo e aiuta a portare avanti il progetto.", s: "Sostenitore", m: "Amico", l: "Studio", ok: "Grazie! Il pannello Palco è aperto.", fail: "L’acquisto non è andato a buon fine e non è stato addebitato nulla.", na: "Gli acquisti non sono disponibili ora. Controlla di essere online e di aver eseguito l’accesso a Google Play.", c: "Non ora", own: "Acquistato", pend: "Grazie! Google Play sta ancora aspettando la conferma del pagamento. Poi il pannello Palco si aprirà da solo; riapri l’app più tardi.", yr: "Il tuo sostegno:", un: "Palco sbloccato", pat: "Il livello {L} aggiunge una licenza per usare commercialmente ciò che crei con l’app (registrazioni, esportazioni di Beats).", up: "Passa a {L}", lic: "licenza commerciale inclusa", bn: "Nell’app, il pannello Palco (suono per impianto PA e 5.1, MIDI per le luci, vista proiettore) è per i sostenitori. Scegli un importo qualsiasi: ognuno sblocca il Palco per il tuo account Google, torna dopo una reinstallazione e aiuta a portare avanti il progetto. Il livello {L} include anche una licenza per usare commercialmente ciò che crei con l’app.", pendU: "Grazie! Google Play sta ancora aspettando la conferma del pagamento. Poi verrà aggiunta la licenza {L}; riapri l’app più tardi." },
    zh: { t: "成为支持者", b: "在应用中，舞台面板（扩声与 5.1 声音、灯光 MIDI、投影视图）供支持者使用。任选一个金额：每一个都会在此设备上永久打开该面板，并帮助项目继续发展。", s: "支持者", m: "朋友", l: "工作室版", ok: "谢谢！舞台面板已打开。", fail: "购买未完成，未产生任何扣款。", na: "目前无法购买。请确认已联网并登录 Google Play。", c: "以后再说", own: "已拥有", pend: "谢谢！Google Play 仍在等待付款确认。确认后舞台面板会自动打开；请稍后再打开应用。", yr: "您的支持：", un: "舞台已解锁", pat: "{L}另含商业许可：可将您用本应用制作的内容（录音、Beats 导出）用于商业用途。", up: "升级到{L}", lic: "含商业许可", bn: "在应用中，舞台面板（扩声与 5.1 声音、灯光 MIDI、投影视图）供支持者使用。任选一个金额：每一个都会为您的 Google 账号解锁舞台，重新安装后也会恢复，并帮助项目继续发展。{L}还包含商业许可，可将您用本应用制作的内容用于商业用途。", pendU: "谢谢！Google Play 仍在等待付款确认。确认后将添加{L}的商业许可；请稍后再打开应用。" },
    ja: { t: "サポーターになる", b: "アプリでは、ステージパネル（PA・5.1 サラウンド、照明用 MIDI、プロジェクター表示）はサポーター向けです。金額はどれでもかまいません。どれを選んでも、この端末でパネルがずっと使えるようになり、プロジェクトの継続を支えます。", s: "サポーター", m: "フレンド", l: "スタジオ", ok: "ありがとうございます！ステージパネルが使えるようになりました。", fail: "購入は完了しませんでした。料金は請求されていません。", na: "現在は購入できません。オンラインで Google Play にログインしているか確認してください。", c: "今はしない", own: "購入済み", pend: "ありがとうございます！Google Play は支払いの確認を待っています。確認されるとステージパネルが自動で使えるようになります。後でもう一度アプリを開いてください。", yr: "あなたのサポート：", un: "ステージ利用可能", pat: "{L}には、このアプリで作ったもの（録音、Beats の書き出し）を商用利用できるライセンスが付きます。", up: "{L}にアップグレード", lic: "商用ライセンス付き", bn: "アプリでは、ステージパネル（PA・5.1 サラウンド、照明用 MIDI、プロジェクター表示）はサポーター向けです。金額はどれでもかまいません。どれを選んでも、お使いの Google アカウントでステージが使えるようになり、再インストールしても元に戻り、プロジェクトの継続を支えます。{L}には、このアプリで作ったものを商用利用できるライセンスも付きます。", pendU: "ありがとうございます！Google Play は支払いの確認を待っています。確認されると{L}のライセンスが追加されます。後でもう一度アプリを開いてください。" },
    vi: { t: "Trở thành người ủng hộ", b: "Trong ứng dụng, bảng Sân khấu (âm thanh PA và 5.1, MIDI cho ánh sáng, chế độ máy chiếu) dành cho người ủng hộ. Hãy chọn một khoản bất kỳ: mỗi khoản mở bảng này vĩnh viễn trên thiết bị này và giúp dự án tiếp tục.", s: "Người ủng hộ", m: "Bạn hữu", l: "Studio", ok: "Cảm ơn bạn! Bảng Sân khấu đã mở.", fail: "Giao dịch không thành công và không có khoản nào bị tính.", na: "Hiện không thể mua. Hãy kiểm tra bạn đang trực tuyến và đã đăng nhập Google Play.", c: "Để sau", own: "Đã sở hữu", pend: "Cảm ơn bạn! Google Play vẫn đang chờ xác nhận thanh toán. Khi xong, bảng Sân khấu sẽ tự mở; hãy mở lại ứng dụng sau.", yr: "Sự ủng hộ của bạn:", un: "Đã mở Sân khấu", pat: "Gói {L} có thêm giấy phép dùng những gì bạn tạo bằng ứng dụng cho mục đích thương mại (bản ghi âm, tệp xuất từ Beats).", up: "Nâng cấp lên {L}", lic: "kèm giấy phép thương mại", bn: "Trong ứng dụng, bảng Sân khấu (âm thanh PA và 5.1, MIDI cho ánh sáng, chế độ máy chiếu) dành cho người ủng hộ. Hãy chọn một khoản bất kỳ: mỗi khoản mở Sân khấu cho tài khoản Google của bạn, vẫn còn sau khi cài lại ứng dụng và giúp dự án tiếp tục. Gói {L} còn kèm giấy phép dùng những gì bạn tạo bằng ứng dụng cho mục đích thương mại.", pendU: "Cảm ơn bạn! Google Play vẫn đang chờ xác nhận thanh toán. Khi xong, giấy phép {L} sẽ được thêm; hãy mở lại ứng dụng sau." },
    bg: { t: "Стани поддръжник", b: "В приложението панелът „Сцена“ (звук за озвучителна система и 5.1, MIDI за осветлението, изглед за проектор) е за поддръжниците. Избери каквато и да е сума: всяка отваря панела завинаги на това устройство и помага проектът да продължи.", s: "Поддръжник", m: "Приятел", l: "Студио", ok: "Благодаря! Панелът „Сцена“ е отворен.", fail: "Покупката не мина и нищо не е таксувано.", na: "В момента покупките не са достъпни. Провери дали си онлайн и влязъл в Google Play.", c: "Не сега", own: "Закупено", pend: "Благодаря! Google Play все още чака плащането да бъде потвърдено. След това панелът „Сцена“ ще се отвори сам; отвори приложението отново по-късно.", yr: "Твоята подкрепа:", un: "„Сцена“ е отключена", pat: "Нивото „{L}“ добавя лиценз за търговско използване на това, което създаваш с приложението (записи, експорти от Beats).", up: "Премини към „{L}“", lic: "включен търговски лиценз", bn: "В приложението панелът „Сцена“ (звук за озвучителна система и 5.1, MIDI за осветлението, изглед за проектор) е за поддръжниците. Избери каквато и да е сума: всяка отключва „Сцена“ за твоя профил в Google, връща се след преинсталиране и помага проектът да продължи. Нивото „{L}“ дава и лиценз за търговско използване на това, което създаваш с приложението.", pendU: "Благодаря! Google Play все още чака плащането да бъде потвърдено. След това ще бъде добавен лицензът „{L}“; отвори приложението отново по-късно." },
    pt: { t: "Torne-se apoiador", b: "No app, o painel Palco (som para PA e 5.1, MIDI para a iluminação, a visão de projetor) é para apoiadores. Escolha qualquer valor: cada um abre o painel para sempre neste aparelho e ajuda a manter o projeto.", s: "Apoiador", m: "Amigo", l: "Estúdio", ok: "Obrigado! O painel Palco está aberto.", fail: "A compra não foi concluída, e nada foi cobrado.", na: "As compras não estão disponíveis agora. Verifique se você está on-line e conectado ao Google Play.", c: "Agora não", own: "Comprado", pend: "Obrigado! O Google Play ainda está aguardando a confirmação do pagamento. Depois disso, o painel Palco abre sozinho; abra o app novamente mais tarde.", yr: "Seu apoio:", un: "Palco desbloqueado", pat: "O nível {L} adiciona uma licença para usar comercialmente o que você cria com o app (gravações, exportações do Beats).", up: "Passar para {L}", lic: "licença comercial incluída", bn: "No app, o painel Palco (som para PA e 5.1, MIDI para a iluminação, a visão de projetor) é para apoiadores. Escolha qualquer valor: cada um desbloqueia o Palco na sua conta do Google, volta depois de reinstalar e ajuda a manter o projeto. O nível {L} inclui também uma licença para usar comercialmente o que você cria com o app.", pendU: "Obrigado! O Google Play ainda está aguardando a confirmação do pagamento. Depois disso, a licença {L} é adicionada; abra o app novamente mais tarde." },
    nn: { t: "Bli ein støttespelar", b: "I appen er Scene-panelet (PA og 5.1-lyd, MIDI for lys, projektorvisinga) for støttespelarar. Vel eit valfritt beløp: kvart av dei opnar panelet for godt på denne eininga og hjelper prosjektet vidare.", s: "Støttespelar", m: "Venn", l: "Studio", ok: "Takk! Scene-panelet er ope.", fail: "Kjøpet gjekk ikkje gjennom, og ingenting vart belasta.", na: "Kjøp er ikkje tilgjengelege akkurat no. Sjekk at du er på nett og logga inn på Google Play.", c: "Ikkje no", own: "Kjøpt", pend: "Takk! Google Play ventar framleis på at betalinga skal gå gjennom. Scene-panelet opnar seg sjølv når ho har gjort det; opna appen att seinare.", yr: "Støtta di:", un: "Scene låst opp", pat: "{L}-nivået gir i tillegg ein lisens til å bruke det du lagar med appen kommersielt (opptak, Beats-eksportar).", up: "Oppgrader til {L}", lic: "kommersiell lisens inkludert", bn: "I appen er Scene-panelet (PA og 5.1-lyd, MIDI for lys, projektorvisinga) for støttespelarar. Vel eit valfritt beløp: kvart av dei låser opp Scene for Google-kontoen din, kjem att om du installerer appen på nytt, og hjelper prosjektet vidare. {L}-nivået gir i tillegg ein lisens til å bruke det du lagar med appen kommersielt.", pendU: "Takk! Google Play ventar framleis på at betalinga skal gå gjennom. {L}-lisensen kjem til når ho har gjort det; opna appen att seinare." },
    nb: { t: "Bli en støttespiller", b: "I appen er Scene-panelet (PA og 5.1-lyd, MIDI for lys, projektorvisningen) for støttespillere. Velg et valgfritt beløp: hvert av dem åpner panelet for godt på denne enheten og hjelper prosjektet videre.", s: "Støttespiller", m: "Venn", l: "Studio", ok: "Takk! Scene-panelet er åpent.", fail: "Kjøpet gikk ikke gjennom, og ingenting ble belastet.", na: "Kjøp er ikke tilgjengelige akkurat nå. Sjekk at du er på nett og logget inn på Google Play.", c: "Ikke nå", own: "Kjøpt", pend: "Takk! Google Play venter fortsatt på at betalingen skal gå gjennom. Scene-panelet åpner seg selv når den har gjort det; åpne appen igjen senere.", yr: "Din støtte:", un: "Scene låst opp", pat: "{L}-nivået gir i tillegg en lisens til å bruke det du lager med appen kommersielt (opptak, Beats-eksporter).", up: "Oppgrader til {L}", lic: "kommersiell lisens inkludert", bn: "I appen er Scene-panelet (PA og 5.1-lyd, MIDI for lys, projektorvisningen) for støttespillere. Velg et valgfritt beløp: hvert av dem låser opp Scene for Google-kontoen din, kommer tilbake hvis du installerer appen på nytt, og hjelper prosjektet videre. {L}-nivået gir i tillegg en lisens til å bruke det du lager med appen kommersielt.", pendU: "Takk! Google Play venter fortsatt på at betalingen skal gå gjennom. {L}-lisensen legges til når den har gjort det; åpne appen igjen senere." }
  };
  const SUP = { pkg: "io.github.newbroman.spheres", bill: "https://play.google.com/billing", skus: [["supporter_small", "s", "£1.99"], ["supporter_medium", "m", "£4.99"], ["supporter_large", "l", "£9.99"]], svc: null, testing: true, mark: "mots.native-ack.1", nat: false };
  const ts = () => {
    const S = TS[(document.documentElement.lang || "en").slice(0, 2)] || TS.en;
    if (!S._f) {
      const f = {};
      for (const k in S) f[k] = typeof S[k] === "string" ? S[k].replace(/\{L\}/g, S.l) : S[k];
      S._f = f;
    }
    return S._f;
  };
  const SS = { get: (k) => {
    try {
      return sessionStorage.getItem(k);
    } catch (e) {
      return null;
    }
  }, set: (k, v) => {
    try {
      sessionStorage.setItem(k, v);
    } catch (e) {
    }
  } };
  if (document.referrer.startsWith("android-app://" + SUP.pkg)) SS.set("mots.play", "1");
  const inPlayApp = () => SS.get("mots.play") === "1" || /[?&]playapp=1/.test(location.search);
  const isSupporter = () => LS.get("mots.supporter") === "1";
  const LARGE = "supporter_large", markLarge = (list) => {
    if (list && list.some((p) => p && p.itemId === LARGE)) LS.set("mots.sup.large", "1");
  };
  MOTS.commercial = () => LS.get("mots.sup.large") === "1";
  MOTS.playApp = () => inPlayApp();
  (MOTS.diagLines = MOTS.diagLines || []).push(() => inPlayApp() ? "Play purchases: billing " + ("getDigitalGoodsService" in window ? "yes" : "no") + (window.MotsBilling ? " (app)" : "") + " · last list " + (SUP.last || "not asked yet") + " · supporter " + (isSupporter() ? "yes" : "no") + " · owned " + ([...typeof owned === "function" ? owned() : []].join(", ") || "none") + (SUP.nat ? " · app acknowledges" : "") + (MOTS.keepAudible ? " · keep-audible " + MOTS.keepAudible() : "") : "");
  (() => {
    if (!window.MotsNative) return;
    let kc = null;
    const W = () => window.MOTS_WA && MOTS_WA.on && MOTS_WA.real && MOTS_WA.real.AudioContext;
    const make = () => {
      if (kc || !W()) return;
      try {
        kc = (() => {
          try {
            return new MOTS_WA.real.AudioContext({ latencyHint: "playback" });
          } catch (e) {
            return new MOTS_WA.real.AudioContext();
          }
        })();
        const o = kc.createOscillator(), g = kc.createGain();
        o.frequency.value = 30;
        g.gain.value = 1e-3;
        o.connect(g);
        g.connect(kc.destination);
        o.start();
        kc.suspend();
      } catch (e) {
        kc = null;
      }
    };
    addEventListener("pointerdown", make, { capture: true, passive: true });
    const sync = () => {
      if (!kc) return;
      const c = MOTS.audioCtx && MOTS.audioCtx(), run = c && c.state === "running";
      try {
        if (document.hidden && run) kc.resume();
        else kc.suspend();
      } catch (e) {
      }
    };
    document.addEventListener("visibilitychange", sync);
    setInterval(() => {
      if (document.hidden) sync();
    }, 5e3);
    MOTS.keepAudible = () => kc ? kc.state : "none";
  })();
  MOTS.tierL = () => ts().l;
  const owned = () => {
    const o = new Set((LS.get("mots.sup.own") || "").split(",").filter(Boolean));
    if (MOTS.commercial()) o.add(LARGE);
    return o;
  }, markOwn = (id) => {
    if (!SUP.skus.some((s) => s[0] === id)) return;
    const o = new Set((LS.get("mots.sup.own") || "").split(",").filter(Boolean));
    o.add(id);
    LS.set("mots.sup.own", [...o].join(","));
  };
  MOTS.stageLocked = () => inPlayApp() && !isSupporter();
  async function billing() {
    if (SUP.svc) return SUP.svc;
    if (!("getDigitalGoodsService" in window)) return null;
    try {
      SUP.svc = await window.getDigitalGoodsService(SUP.bill);
    } catch (e) {
      SUP.svc = null;
    }
    return SUP.svc;
  }
  async function settle(svc) {
    try {
      let ps;
      try {
        ps = await svc.listPurchases();
        SUP.last = (/* @__PURE__ */ new Date()).toTimeString().slice(0, 8) + " " + (ps || []).map((p) => p && p.itemId).join(", ");
      } catch (e) {
        SUP.last = (/* @__PURE__ */ new Date()).toTimeString().slice(0, 8) + " error " + (e && e.message || e);
        throw e;
      }
      markLarge(ps);
      if (ps.some((p) => p && p.itemId === SUP.mark)) {
        SUP.nat = true;
        const own = ps.filter((p) => p && SUP.skus.some((s) => s[0] === p.itemId));
        own.forEach((p) => markOwn(p.itemId));
        if (own.length) {
          LS.set("mots.supporter", "1");
          LS.set("mots.sup.pending", "");
        }
        return own.length > 0;
      }
      let any = false;
      for (const p of ps) {
        if (SUP.skus.some((s) => s[0] === p.itemId)) {
          markOwn(p.itemId);
          try {
            await svc.consume(p.purchaseToken);
            LS.set("mots.sup.pending", "");
          } catch (e) {
            LS.set("mots.sup.pending", "1");
          }
          any = true;
        }
      }
      if (any) LS.set("mots.supporter", "1");
      return any;
    } catch (e) {
      return false;
    }
  }
  async function restore(svc) {
    try {
      if (SUP.nat || !svc.listPurchaseHistory) return false;
      const h = await svc.listPurchaseHistory();
      markLarge(h);
      if (h && h.some((p) => SUP.skus.some((s) => s[0] === p.itemId))) {
        LS.set("mots.supporter", "1");
        return true;
      }
    } catch (e) {
    }
    return false;
  }
  if (inPlayApp()) {
    const go = () => billing().then(async (svc) => {
      if (!svc) return;
      if (!await settle(svc) && !isSupporter()) await restore(svc);
      else if (!SUP.nat && isSupporter() && !MOTS.commercial() && !LS.get("mots.sup.lchk") && svc.listPurchaseHistory) {
        try {
          markLarge(await svc.listPurchaseHistory());
          LS.set("mots.sup.lchk", "1");
        } catch (e) {
        }
      }
    }).catch(() => {
    });
    if ("requestIdleCallback" in window) requestIdleCallback(go, { timeout: 8e3 });
    else setTimeout(go, 3e3);
  }
  async function sellable() {
    const svc = await billing();
    if (!svc) {
      SUP.why = "billing";
      return false;
    }
    if (await settle(svc) || await restore(svc)) return false;
    try {
      const d = await svc.getDetails(SUP.skus.map((x) => x[0]));
      if (d && d.length) return true;
      SUP.why = "products";
      return false;
    } catch (e) {
      SUP.why = "error";
      return false;
    }
  }
  async function buy(sku, msg2, pt) {
    const svc = await billing();
    if (!svc) {
      msg2(ts().na);
      return false;
    }
    try {
      const rq = new PaymentRequest([{ supportedMethods: SUP.bill, data: { sku } }], { total: { label: "Total", amount: { currency: "GBP", value: "0" } } });
      const r = await rq.show();
      const tok = r.details && r.details.purchaseToken;
      if (!SUP.nat) {
        try {
          const ps = await svc.listPurchases();
          SUP.nat = ps.some((p) => p && p.itemId === SUP.mark);
        } catch (e) {
        }
      }
      if (SUP.nat && tok === "") {
        markOwn(sku);
        LS.set("mots.supporter", "1");
        if (sku === LARGE) LS.set("mots.sup.large", "1");
        SUP.last = (SUP.last || "") + " · owned by Play: " + sku;
        try {
          await r.complete("success");
        } catch (e) {
        }
        return true;
      }
      if (SUP.nat) {
        let paid = false;
        try {
          paid = await settle(svc) && owned().has(sku);
        } catch (e) {
        }
        try {
          await r.complete("success");
        } catch (e) {
        }
        if (!paid) {
          msg2(pt || ts().pend);
          return "pend";
        }
        if (sku === LARGE) LS.set("mots.sup.large", "1");
        return true;
      }
      try {
        if (tok) await svc.consume(tok);
        LS.set("mots.sup.pending", "");
      } catch (e) {
        LS.set("mots.sup.pending", "1");
      }
      LS.set("mots.supporter", "1");
      markOwn(sku);
      if (sku === LARGE) LS.set("mots.sup.large", "1");
      try {
        await r.complete("success");
      } catch (e) {
      }
      return true;
    } catch (e) {
      msg2(ts().fail);
      return false;
    }
  }
  function testNote() {
    if (!SUP.testing) return "";
    const N = { "en": ["Testing the supporter purchase", "While Music of the Spheres is in testing, testers buy with Google’s test card, so no money is taken. You’ll see “Test card, always approves” on Google’s payment screen before you confirm. If that line isn’t there, cancel and let me know. When the app is released, the same buttons become real purchases, handled entirely by Google Play."], "pl": ["Testowanie zakupu wsparcia", "Dopóki Music of the Spheres jest w fazie testów, testerzy płacą testową kartą Google, więc żadne pieniądze nie są pobierane. Przed potwierdzeniem na ekranie płatności Google zobaczysz „Test card, always approves”. Jeśli tego napisu nie ma, anuluj i daj mi znać. Po premierze aplikacji te same przyciski będą prawdziwymi zakupami, obsługiwanymi w całości przez Google Play."], "cy": ["Profi’r pryniant cefnogwr", "Tra bo Music of the Spheres yn cael ei brofi, mae profwyr yn prynu gyda cherdyn prawf Google, felly does dim arian yn cael ei gymryd. Fe welwch “Test card, always approves” ar sgrin dalu Google cyn i chi gadarnhau. Os nad yw’r llinell honno yno, canslwch a rhowch wybod i mi. Pan gaiff yr ap ei ryddhau, bydd yr un botymau’n bryniannau go iawn, wedi’u trin yn llwyr gan Google Play."], "de": ["Den Unterstützer-Kauf testen", "Solange Music of the Spheres im Test ist, kaufen Tester mit der Testkarte von Google, es wird also kein Geld abgebucht. Vor dem Bestätigen zeigt der Zahlungsbildschirm von Google „Test card, always approves“. Fehlt diese Zeile, brich ab und sag mir Bescheid. Nach der Veröffentlichung werden dieselben Schaltflächen zu echten Käufen, vollständig über Google Play abgewickelt."], "es": ["Probar la compra de apoyo", "Mientras Music of the Spheres está en pruebas, los probadores compran con la tarjeta de prueba de Google, así que no se cobra nada. Antes de confirmar verás «Test card, always approves» en la pantalla de pago de Google. Si no aparece esa línea, cancela y avísame. Cuando se publique la app, estos mismos botones serán compras reales, gestionadas por completo por Google Play."], "fr": ["Tester l’achat de soutien", "Tant que Music of the Spheres est en test, les testeurs paient avec la carte de test de Google : aucun argent n’est prélevé. Avant de confirmer, l’écran de paiement de Google affiche « Test card, always approves ». Si cette ligne n’apparaît pas, annulez et prévenez-moi. À la sortie de l’application, ces mêmes boutons deviendront de vrais achats, entièrement gérés par Google Play."], "it": ["Provare l’acquisto di sostegno", "Finché Music of the Spheres è in prova, i tester acquistano con la carta di prova di Google, quindi non viene addebitato nulla. Prima di confermare, la schermata di pagamento di Google mostra «Test card, always approves». Se quella riga non c’è, annulla e fammelo sapere. Quando l’app sarà pubblicata, questi stessi pulsanti diventeranno acquisti reali, gestiti interamente da Google Play."], "zh": ["测试支持者购买", "Music of the Spheres 仍在测试阶段，测试者使用 Google 的测试卡购买，不会扣任何钱。确认前，Google 付款界面会显示“Test card, always approves”。如果没有这一行，请取消并告诉我。应用正式发布后，这些按钮将变为真实购买，全部由 Google Play 处理。"], "ja": ["サポーター購入のテスト", "Music of the Spheres はテスト中のため、テスターは Google のテストカードで購入し、料金は一切かかりません。確定する前に、Google の支払い画面に「Test card, always approves」と表示されます。この表示がない場合はキャンセルして知らせてください。アプリの公開後は、同じボタンが Google Play が扱う実際の購入になります。"], "vi": ["Thử mua gói ủng hộ", "Trong thời gian Music of the Spheres đang thử nghiệm, người thử mua bằng thẻ thử của Google nên không bị trừ tiền. Trước khi xác nhận, màn hình thanh toán của Google sẽ hiện “Test card, always approves”. Nếu không thấy dòng đó, hãy huỷ và báo cho tôi. Khi ứng dụng phát hành, các nút này sẽ thành giao dịch thật, do Google Play xử lý hoàn toàn."], "bg": ["Тестване на покупката за поддръжници", "Докато Music of the Spheres е в процес на тестване, тестващите купуват с тестовата карта на Google, така че не се взимат пари. Преди да потвърдиш, на екрана за плащане на Google ще видиш „Test card, always approves“. Ако този ред липсва, откажи и ми съобщи. Когато приложението излезе, същите бутони ще станат истински покупки, изцяло обработвани от Google Play."], "pt": ["Testando a compra de apoiador", "Enquanto o Music of the Spheres está em teste, os testadores compram com o cartão de teste do Google, então nenhum dinheiro é cobrado. Antes de confirmar, você verá “Test card, always approves” na tela de pagamento do Google. Se essa linha não aparecer, cancele e me avise. Quando o app for lançado, esses mesmos botões passarão a ser compras reais, processadas inteiramente pelo Google Play."], "nn": ["Test av støttekjøpet", "Medan Musikken til sfærane er under testing, betaler testarar med testkortet til Google, så det blir ikkje trekt nokon pengar. På betalingsskjermen til Google ser du «Test card, always approves» før du stadfestar. Viss den linja ikkje står der, avbryt du og gir meg beskjed. Når appen er gitt ut, blir dei same knappane til ekte kjøp, som Google Play tek seg av heilt og fullt."], "nb": ["Test av støttekjøpet", "Mens Sfærenes musikk er under testing, betaler testere med Googles testkort, så det trekkes ingen penger. På Googles betalingsskjerm ser du «Test card, always approves» før du bekrefter. Hvis den linjen ikke står der, avbryter du og gir meg beskjed. Når appen er utgitt, blir de samme knappene til ekte kjøp, som Google Play tar seg av helt og holdent."] };
    const n = N[(document.documentElement.lang || "en").slice(0, 2)] || N.en;
    return '<p class="n" style="margin-top:0;padding:8px 10px;border:1px solid rgba(201,152,79,.45);border-radius:8px"><b>'.concat(n[0], "</b><br>").concat(n[1], "</p>");
  }
  const RVH = "c90f7ed269b72a7dd2ab7d6faabe61ba285b43eea5a17a0d0691bf3a581de2df";
  const RV = {
    en: ["Reviewer code", "Code", "Open", "That code isn’t right."],
    pl: ["Kod dla recenzenta", "Kod", "Otwórz", "Ten kod jest nieprawidłowy."],
    cy: ["Cod adolygydd", "Cod", "Agor", "Nid yw’r cod yna’n gywir."],
    de: ["Prüfercode", "Code", "Öffnen", "Dieser Code stimmt nicht."],
    es: ["Código de revisor", "Código", "Abrir", "Ese código no es correcto."],
    fr: ["Code de vérification", "Code", "Ouvrir", "Ce code n’est pas valide."],
    it: ["Codice per il revisore", "Codice", "Apri", "Questo codice non è corretto."],
    zh: ["审核人员代码", "代码", "打开", "代码不正确。"],
    ja: ["審査用コード", "コード", "開く", "コードが正しくありません。"],
    vi: ["Mã dành cho người duyệt", "Mã", "Mở", "Mã này không đúng."],
    bg: ["Код за проверяващия", "Код", "Отвори", "Този код не е верен."],
    pt: ["Código do revisor", "Código", "Abrir", "Esse código não está correto."],
    nb: ["Kode for kontrollør", "Kode", "Åpne", "Den koden stemmer ikke."],
    nn: ["Kode for kontrollør", "Kode", "Opne", "Den koden stemmer ikkje."]
  };
  const rvT = () => RV[(document.documentElement.lang || "en").slice(0, 2)] || RV.en;
  function rvHtml() {
    const R = rvT();
    return '<p class="n" style="margin:.6em 0 0;opacity:.75"><a href="#" id="stRv" style="color:inherit">'.concat(R[0], "</a></p>") + '<div class="row" id="stRvRow" hidden><input id="stRvIn" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="'.concat(R[0], '" placeholder="').concat(R[1], '" style="flex:1 1 8em;min-width:0;font:inherit;padding:.4em .6em;border-radius:8px;border:1px solid #3a4068;background:#0d1024;color:inherit"><button type="button" class="b" id="stRvGo">').concat(R[2], "</button></div>");
  }
  async function rvCheck(code) {
    const c = String(code || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (c.length < 12 || !(window.crypto && crypto.subtle && window.TextEncoder)) return false;
    try {
      const d = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode("mots-rv:" + c)));
      return Array.from(d, (b) => b.toString(16).padStart(2, "0")).join("") === RVH;
    } catch (e) {
      return false;
    }
  }
  function rvWire(p, msg2, done) {
    const a = p.querySelector("#stRv"), row = p.querySelector("#stRvRow"), inp = p.querySelector("#stRvIn"), go = p.querySelector("#stRvGo");
    if (!a) return;
    a.onclick = (e) => {
      e.preventDefault();
      row.hidden = !row.hidden;
      if (!row.hidden) inp.focus();
    };
    const tryIt = async () => {
      go.disabled = true;
      const ok = await rvCheck(inp.value);
      go.disabled = false;
      if (ok) {
        LS.set("mots.supporter", "1");
        LS.set("mots.sup.reviewer", "1");
        row.hidden = true;
        done();
      } else msg2(rvT()[3]);
    };
    go.onclick = tryIt;
    inp.onkeydown = (e) => {
      if (e.key === "Enter") tryIt();
    };
  }
  MOTS.reviewerCheck = rvCheck;
  const SPK_T = {
    en: ["Wi-Fi speakers", "Play the sound on a DLNA speaker or player on the same Wi-Fi. It plays a few seconds behind the phone.", "Choose a Wi-Fi speaker", "Playing on {n}"],
    bg: ["Wi-Fi колони", "Пуснете звука на DLNA колона или плейър в същата Wi-Fi мрежа. Свири няколко секунди след телефона.", "Изберете Wi-Fi колона", "Свири на {n}"],
    cy: ["Seinyddion Wi-Fi", "Chwaraewch y sain ar seinydd neu chwaraewr DLNA ar yr un Wi-Fi. Mae’n chwarae ychydig eiliadau y tu ôl i’r ffôn.", "Dewis seinydd Wi-Fi", "Yn chwarae ar {n}"],
    de: ["WLAN-Lautsprecher", "Den Klang auf einem DLNA-Lautsprecher oder -Player im selben WLAN spielen. Er spielt ein paar Sekunden nach dem Handy.", "WLAN-Lautsprecher wählen", "Spielt auf {n}"],
    es: ["Altavoces Wi-Fi", "Reproduce el sonido en un altavoz o reproductor DLNA de la misma red Wi-Fi. Suena unos segundos después que el móvil.", "Elegir un altavoz Wi-Fi", "Sonando en {n}"],
    fr: ["Enceintes Wi-Fi", "Jouer le son sur une enceinte ou un lecteur DLNA du même Wi-Fi. Elle joue quelques secondes après le téléphone.", "Choisir une enceinte Wi-Fi", "Joue sur {n}"],
    it: ["Altoparlanti Wi-Fi", "Riproduci il suono su un altoparlante o lettore DLNA della stessa rete Wi-Fi. Suona qualche secondo dopo il telefono.", "Scegli un altoparlante Wi-Fi", "In riproduzione su {n}"],
    ja: ["Wi-Fiスピーカー", "同じWi-Fi上のDLNAスピーカーやプレーヤーで音を鳴らします。スマートフォンより数秒遅れます。", "Wi-Fiスピーカーを選ぶ", "{n}で再生中"],
    nb: ["Wi-Fi-høyttalere", "Spill lyden på en DLNA-høyttaler eller -spiller på samme Wi-Fi. Den spiller noen sekunder etter telefonen.", "Velg en Wi-Fi-høyttaler", "Spiller på {n}"],
    nn: ["Wi-Fi-høgtalarar", "Spel lyden på ein DLNA-høgtalar eller -spelar på same Wi-Fi. Han spelar nokre sekund etter telefonen.", "Vel ein Wi-Fi-høgtalar", "Spelar på {n}"],
    pl: ["Głośniki Wi-Fi", "Odtwarzaj dźwięk na głośniku lub odtwarzaczu DLNA w tej samej sieci Wi-Fi. Gra kilka sekund później niż telefon.", "Wybierz głośnik Wi-Fi", "Gra na {n}"],
    pt: ["Alto-falantes Wi-Fi", "Toque o som em um alto-falante ou player DLNA da mesma rede Wi-Fi. Ele toca alguns segundos depois do celular.", "Escolher um alto-falante Wi-Fi", "Tocando em {n}"],
    vi: ["Loa Wi-Fi", "Phát âm thanh trên loa hoặc đầu phát DLNA trong cùng mạng Wi-Fi. Loa phát chậm hơn điện thoại vài giây.", "Chọn loa Wi-Fi", "Đang phát trên {n}"],
    zh: ["Wi-Fi 音箱", "在同一 Wi-Fi 上的 DLNA 音箱或播放器上播放声音。会比手机晚几秒。", "选择 Wi-Fi 音箱", "正在 {n} 上播放"]
  };
  const spkOn = () => {
    try {
      return !!(window.MotsNative && MotsNative.features && String(MotsNative.features()).split(",").includes("speakers"));
    } catch (e) {
      return false;
    }
  };
  function spkHtml() {
    if (!spkOn()) return "";
    const W = SPK_T[String(document.documentElement.lang || "en").slice(0, 2)] || SPK_T.en;
    return "<h3>".concat(W[0], '</h3><p class="n" style="margin-top:0">').concat(W[1], '</p><div class="row"><button type="button" class="b" id="stSpk">').concat(W[2], '</button></div><p class="n" id="stSpkNow" hidden></p>');
  }
  function spkWire(p) {
    const b = p.querySelector("#stSpk");
    if (!b) return;
    const W = SPK_T[String(document.documentElement.lang || "en").slice(0, 2)] || SPK_T.en, now = p.querySelector("#stSpkNow");
    const sync = () => {
      let n = "";
      try {
        n = MotsNative.speakerName();
      } catch (e) {
      }
      now.hidden = !n;
      now.textContent = n ? W[3].replace("{n}", n) : "";
    };
    b.onclick = () => {
      try {
        MotsNative.speakers();
      } catch (e) {
      }
    };
    sync();
    const t = setInterval(() => {
      if (!document.body.contains(p)) {
        clearInterval(t);
        return;
      }
      sync();
    }, 1500);
  }
  function supportPanel() {
    let p = document.getElementById("stPanel");
    if (p) {
      p.remove();
      return;
    }
    const S = ts();
    p = document.createElement("div");
    p.id = "stPanel";
    p.setAttribute("role", "dialog");
    p.setAttribute("aria-label", S.t);
    p.innerHTML = "<h2>".concat(S.t, '</h2><p class="n" style="margin-top:0">').concat(SUP.nat ? S.bn : S.b, "</p>").concat(testNote(), '<div class="row" id="stTiers">').concat(((own) => SUP.skus.map(([id, k, pr]) => own.has(id) ? '<button type="button" class="b" data-sku="'.concat(id, '" data-own disabled><b>').concat(S[k], "</b> <span>").concat(S.own, "</span></button>") : '<button type="button" class="b" data-sku="'.concat(id, '"><b>').concat(S[k], "</b> <span>").concat(pr, "</span></button>")).join(""))(owned()), "</div>").concat(rvHtml(), '<p class="n" id="stSupMsg" hidden></p>').concat(spkHtml(), '<div class="row"><button type="button" class="b" id="stClose">').concat(S.c, "</button></div>");
    document.body.appendChild(p);
    spkWire(p);
    const msg2 = (t) => {
      const m = p.querySelector("#stSupMsg");
      m.textContent = t;
      m.hidden = false;
    };
    p.querySelector("#stClose").onclick = () => p.remove();
    rvWire(p, msg2, () => {
      msg2(S.ok);
      setTimeout(() => {
        if (p.isConnected) {
          p.className = "guide";
          guide({ step: 1 });
        } else openPanel();
      }, 1400);
    });
    p.querySelectorAll("#stTiers button").forEach((b) => b.onclick = async () => {
      p.querySelectorAll("#stTiers button").forEach((x) => x.disabled = true);
      const got = await buy(b.dataset.sku, msg2);
      if (got === true) {
        msg2(S.ok);
        setTimeout(() => {
          if (p.isConnected) {
            p.className = "guide";
            guide({ step: 1 });
          } else openPanel();
        }, 1400);
      } else if (got !== "pend") p.querySelectorAll("#stTiers button").forEach((x) => x.disabled = x.hasAttribute("data-own"));
    });
    billing().then(async (svc) => {
      if (!svc) return;
      if (await settle(svc) || await restore(svc)) {
        if (p.isConnected) {
          p.className = "guide";
          guide({ step: 1 });
        } else openPanel();
        return;
      }
      try {
        const d = await svc.getDetails(SUP.skus.map((s) => s[0]));
        for (const it of d) {
          const b = p.querySelector('[data-sku="'.concat(it.itemId, '"]:not([data-own]) span'));
          if (b && it.price) b.textContent = new Intl.NumberFormat(document.documentElement.lang || "en", { style: "currency", currency: it.price.currency }).format(it.price.value);
        }
      } catch (e) {
      }
    });
  }
  function supLine() {
    if (!inPlayApp()) return "";
    const o = owned();
    if (!o.size && !isSupporter()) return "";
    const S = ts(), cjk = /^(zh|ja)/.test(document.documentElement.lang || ""), names = SUP.skus.filter((s) => o.has(s[0])).map((s) => S[s[1]]), who = names.length ? names.join(cjk ? "、" : ", ") : S.un;
    const head = "<b>".concat(S.yr, "</b> ").concat(who, " · ").concat(S.own);
    if (o.has(LARGE)) return '<div id="stSup" class="sup" data-tier="l"><p class="n">'.concat(head, " · ").concat(S.lic, "</p></div>");
    return '<div id="stSup" class="sup" data-tier="'.concat(names.length ? SUP.skus.filter((s) => o.has(s[0])).pop()[1] : "?", '"><p class="n">').concat(head, '</p><p class="n">').concat(S.pat, "</p>") + '<div class="row" style="margin-top:.5em"><button type="button" class="b" id="stUp"'.concat(SUP.upPend ? " disabled" : "", "><b>").concat(S.up, "</b> <span>").concat(SUP.lp || SUP.skus[2][2], '</span></button></div><p class="n" id="stUpMsg"').concat(SUP.upPend ? "" : " hidden", ">").concat(SUP.upPend ? S.pendU : "", "</p></div>");
  }
  function supWire(p) {
    const b = p.querySelector("#stUp");
    if (!b) return;
    const msg2 = (t) => {
      const m = p.querySelector("#stUpMsg");
      if (m) {
        m.textContent = t;
        m.hidden = false;
      }
    };
    b.onclick = async () => {
      b.disabled = true;
      const got = await buy(LARGE, msg2, ts().pendU);
      if (got === true) {
        const x = p.querySelector("#stSup");
        if (x) {
          x.outerHTML = supLine();
          const n = p.querySelector("#stSup");
          if (n) n.insertAdjacentHTML("beforeend", '<p class="n">'.concat((ts().ok.match(/^[^!！]*[!！]/) || [""])[0], "</p>"));
        }
      } else if (got === "pend") SUP.upPend = true;
      else b.disabled = false;
    };
    if (!SUP.lp) billing().then(async (svc) => {
      if (!svc) return;
      try {
        const d = await svc.getDetails([LARGE]);
        const it = d && d.find((x) => x.itemId === LARGE);
        if (it && it.price) {
          SUP.lp = new Intl.NumberFormat(document.documentElement.lang || "en", { style: "currency", currency: it.price.currency }).format(it.price.value);
          const sp = p.querySelector("#stUp span");
          if (sp) sp.textContent = SUP.lp;
        }
      } catch (e) {
      }
    });
  }
  function openAdvanced(reuse) {
    let p = document.getElementById("stPanel");
    const keep = !!(p && reuse);
    if (p && !keep) {
      p.remove();
      return;
    }
    if (MOTS.stageLocked() && !SUP.free) {
      sellable().then((ok) => {
        if (ok && MOTS.stageLocked()) supportPanel();
        else {
          SUP.free = true;
          openAdvanced();
        }
      });
      return;
    }
    if (keep) {
      p.className = "";
      p.scrollTop = 0;
    } else {
      p = document.createElement("div");
      p.id = "stPanel";
      p.setAttribute("role", "dialog");
      p.setAttribute("aria-label", T.title);
    }
    const WHY = { en: { billing: "Opened free: Google Play billing is not available here.", products: "Opened free: Google Play is not offering the supporter purchases on this device yet.", error: "Opened free: Google Play could not be reached." }, pl: { billing: "Otwarte bezpłatnie: płatności Google Play nie są tu dostępne.", products: "Otwarte bezpłatnie: Google Play nie oferuje jeszcze zakupów wsparcia na tym urządzeniu.", error: "Otwarte bezpłatnie: nie udało się połączyć z Google Play." }, cy: { billing: "Wedi agor am ddim: nid yw taliadau Google Play ar gael yma.", products: "Wedi agor am ddim: nid yw Google Play yn cynnig y pryniannau cefnogwr ar y ddyfais hon eto.", error: "Wedi agor am ddim: methu cyrraedd Google Play." }, de: { billing: "Kostenlos geöffnet: Google-Play-Abrechnung ist hier nicht verfügbar.", products: "Kostenlos geöffnet: Google Play bietet die Unterstützer-Käufe auf diesem Gerät noch nicht an.", error: "Kostenlos geöffnet: Google Play war nicht erreichbar." }, es: { billing: "Abierto gratis: la facturación de Google Play no está disponible aquí.", products: "Abierto gratis: Google Play aún no ofrece las compras de apoyo en este dispositivo.", error: "Abierto gratis: no se pudo contactar con Google Play." }, fr: { billing: "Ouvert gratuitement : la facturation Google Play n’est pas disponible ici.", products: "Ouvert gratuitement : Google Play ne propose pas encore les achats de soutien sur cet appareil.", error: "Ouvert gratuitement : Google Play est injoignable." }, it: { billing: "Aperto gratis: la fatturazione di Google Play non è disponibile qui.", products: "Aperto gratis: Google Play non offre ancora gli acquisti di sostegno su questo dispositivo.", error: "Aperto gratis: impossibile raggiungere Google Play." }, ja: { billing: "無料で開きました：ここでは Google Play の課金を利用できません。", products: "無料で開きました：この端末ではまだ Google Play でサポーター購入が提供されていません。", error: "無料で開きました：Google Play に接続できませんでした。" }, zh: { billing: "已免费打开：此处无法使用 Google Play 结算。", products: "已免费打开：Google Play 尚未在此设备上提供支持者购买。", error: "已免费打开：无法连接 Google Play。" }, vi: { billing: "Mở miễn phí: thanh toán Google Play không khả dụng ở đây.", products: "Mở miễn phí: Google Play chưa cung cấp các gói ủng hộ trên thiết bị này.", error: "Mở miễn phí: không kết nối được với Google Play." }, bg: { billing: "Отворено безплатно: плащанията през Google Play не са достъпни тук.", products: "Отворено безплатно: Google Play все още не предлага покупките за поддръжници на това устройство.", error: "Отворено безплатно: няма връзка с Google Play." }, pt: { billing: "Aberto grátis: o faturamento do Google Play não está disponível aqui.", products: "Aberto grátis: o Google Play ainda não oferece as compras de apoiador neste aparelho.", error: "Aberto grátis: não foi possível acessar o Google Play." }, nn: { billing: "Opna gratis: Google Play-fakturering er ikkje tilgjengeleg her.", products: "Opna gratis: Google Play tilbyr ikkje støttekjøpa på denne eininga enno.", error: "Opna gratis: Fekk ikkje kontakt med Google Play." }, nb: { billing: "Åpnet gratis: Google Play-fakturering er ikke tilgjengelig her.", products: "Åpnet gratis: Google Play tilbyr ikke støttekjøpene på denne enheten ennå.", error: "Åpnet gratis: Fikk ikke kontakt med Google Play." } }[(document.documentElement.lang || "en").slice(0, 2)];
    const why = inPlayApp() && !isSupporter() && SUP.free && SUP.why && WHY ? '<p class="n" style="opacity:.7;margin-top:0">'.concat((WHY || {})[SUP.why] || "", "</p>") : "";
    p.innerHTML = "<h2>".concat(T.title, "</h2>").concat(why, "\n  <h3>").concat(T.output, '</h3><div class="seg" id="stOut">').concat(["hrtf", "stereo", "pa", "mono", "5.1"].map((v) => '<button type="button" data-v="'.concat(v, '" aria-pressed="false">').concat(T[v], "</button>")).join(""), '</div><p class="n" id="stOutNote"></p><button type="button" class="b" id="stTest" hidden style="margin-top:8px">').concat(T.test, "</button>\n  <h3>").concat(Q.q, '</h3><div class="seg" id="stQ">').concat(["auto", "min", "eco", "std", "high"].map((v) => '<button type="button" data-v="'.concat(v, '" aria-pressed="false">').concat(Q[v], "</button>")).join(""), '</div><p class="n" id="stQNote"></p>\n  ').concat(MOTS.pathMode ? "<h3>".concat(PTX.h, '</h3><div class="seg" id="stP">').concat(["auto", "live", "steady"].map((v) => '<button type="button" data-v="'.concat(v, '" aria-pressed="false">').concat(PTX[v], "</button>")).join(""), '</div><p class="n" id="stPNote"></p>') : "", "\n  ").concat(MOTS.drawChoice ? "<h3>".concat(SKX.h, '</h3><div class="seg" id="stSky">').concat([["auto", SKX.auto], ["full", SKX.full], ["15", SKX.l15], ["still", SKX.still]].map(([v, l]) => '<button type="button" data-v="'.concat(v, '" aria-pressed="false">').concat(l, "</button>")).join(""), '</div><p class="n">').concat(SKX.note, "</p>") : "", "\n  <h3>").concat(Q.level, '</h3><canvas id="stMeter" width="600" height="44" aria-label="').concat(Q.level, '"></canvas><p class="n" style="margin-top:4px">').concat(Q.tip, "</p>\n  ").concat(spkHtml(), "\n  <h3>").concat(T.midi, '</h3><button type="button" class="b" id="stMidiGo">').concat(T.midiConnect, '</button><select id="stMidi" hidden aria-label="').concat(T.midi, '"></select><p class="n" id="stMidiMsg" hidden></p>\n  <label><input type="checkbox" id="stClock"').concat(clockOn ? " checked" : "", "> ").concat(T.clock, "</label>\n  <details><summary>").concat(T.midiMap, "</summary><p>").concat(T.map, "</p></details>\n  <h3>").concat(T.proj, '</h3><p class="n" style="margin-top:0">').concat(T.projNote, '</p>\n  <label><input type="checkbox" id="stAwake"').concat(awakeOn ? " checked" : "", "> ").concat(T.awake, '</label>\n  <div class="row"><button type="button" class="b" id="stProj">').concat(T.proj, '</button><button type="button" class="b" id="stClose">').concat(T.close, "</button></div>");
    if (!keep) document.body.appendChild(p);
    spkWire(p);
    syncOut();
    p.querySelectorAll("#stOut button").forEach((b) => b.onclick = () => MOTS.setOut(b.dataset.v));
    p.querySelector("#stTest").onclick = () => MOTS.surround.test();
    p.querySelectorAll("#stQ button").forEach((b) => b.onclick = () => {
      if (b.dataset.v === "auto") {
        MOTS.setAuto();
        return;
      }
      LS.set("mots.quality.manual", "1");
      MOTS.setQuality(b.dataset.v);
      syncQ();
    });
    syncQ();
    p.querySelectorAll("#stP button").forEach((b) => b.onclick = () => MOTS.setPath(b.dataset.v));
    syncP();
    p.querySelectorAll("#stSky button").forEach((b) => b.onclick = () => {
      MOTS.setDraw(b.dataset.v);
      syncSky();
    });
    syncSky();
    meterLoop();
    p.querySelector("#stMidiGo").onclick = connectMIDI;
    if (access) fillOuts();
    p.querySelector("#stMidi").onchange = (e) => pickOut(e.target.value);
    p.querySelector("#stClock").onchange = (e) => {
      clockOn = e.target.checked;
      LS.set("mots.clock", clockOn ? "1" : "0");
      if (clockOn && running) {
        send([250]);
        startClock();
      } else {
        if (running) send([252]);
        stopClock();
      }
    };
    p.querySelector("#stAwake").onchange = (e) => {
      awakeOn = e.target.checked;
      LS.set("mots.awake", awakeOn ? "1" : "0");
      lock(awakeOn);
    };
    p.querySelector("#stProj").onclick = () => proj(true);
    p.querySelector("#stClose").onclick = () => p.remove();
  }
  const GD = {
    talk: { min: 0, len: "as", words: "caps", th: {
      sound: ["ch1", "pitch", "sun", "zeus", "moons", "saturn", "aspects", "year", "web"],
      greeks: ["ch2", "pythagoras", "philolaus", "plato", "written", "athens", "aristotle", "cicero", "nicomachus", "ptolemy", "macrobius"],
      medieval: ["ch2", "boethius", "eriugena", "copernicus", "fludd", "kepler"],
      world: ["ch2", "lu", "bharata", "ikhwan", "maya", "sarngadeva", "nguyentrai", "java", "sonic"],
      thinkers: ["ch2", "pythagoras", "philolaus", "plato", "written", "athens", "aristotle", "cicero", "nicomachus", "ptolemy", "macrobius", "boethius", "eriugena", "copernicus", "fludd", "kepler", "lu", "bharata", "ikhwan", "maya", "sarngadeva", "nguyentrai", "java", "sonic", "realtime"]
    } },
    dance: { min: 300, len: "loop", words: "none", th: {
      club: ["ch4", "trance", "dub", "prog", "industrial", "soul", "ambient"],
      ballroom: ["ch4", "waltz", "tango", "samba", "swing", "fandango"],
      classical: ["ch4", "hildegard", "bach", "mozart", "beethoven", "wagner", "holst", "ravel"],
      avant: ["ch4", "satie", "debussy", "part", "moondog", "reich", "glass"],
      worldd: ["ch4", "raga", "gamelan", "mayaperc", "modal", "morricone"],
      alldance: ["ch4", "trance", "waltz", "tango", "samba", "swing", "fandango", "bach", "mozart", "beethoven", "wagner", "satie", "debussy", "part", "reich", "glass", "holst", "hildegard", "ravel", "morricone", "raga", "gamelan", "mayaperc", "soul", "dub", "modal", "moondog", "prog", "industrial", "ambient"]
    } },
    flight: { min: 0, len: "as", words: "caps", th: {
      solar: ["ch3", "gaia", "tosat", "fmoons", "cruise", "above"],
      deep: ["ch3", "spectra", "deepsky", "gyear"],
      allflight: ["ch3", "gaia", "tosat", "fmoons", "cruise", "above", "spectra", "deepsky", "gyear"]
    } },
    calm: { min: 240, len: "loop", words: "none", th: {
      quietth: ["med:th:pythagoras", "med:th:plato", "med:th:macrobius", "med:th:boethius", "med:th:eriugena", "med:th:kepler"],
      quietcomp: ["dance:hildegard", "dance:tallis", "dance:guqin", "dance:gagaku", "dance:satie", "dance:debussy", "dance:part", "dance:feldman", "dance:cage", "dance:eno", "dance:glass", "dance:reich"],
      quietmix: ["med:th:plato", "dance:hildegard", "med:th:boethius", "dance:tallis", "med:th:kepler", "dance:part", "med:th:lu", "dance:guqin", "dance:feldman", "med:th:java", "dance:eno"],
      calm: ["realtime", "meditate", "ambient", "part", "realtime"]
    } },
    whole: { min: 0, len: "as", words: "caps", th: { whole: "*" } }
  };
  const GT_ALL = {
    en: {
      q1: "What are you putting on?",
      q2: "Which part?",
      q3: "Length, sound and words",
      ev: { talk: ["A talk", "The thinkers, and how the sky becomes music"], dance: ["A dance night", "The planets as a band"], flight: ["A flight tour", "Through the solar system and out to the galaxy"], calm: ["Ambient or meditation", "Slow and quiet, the sky in real time"], whole: ["The whole show", "Everything, about an hour"] },
      th: {
        sound: "How the sky becomes sound",
        greeks: "The Greeks: Pythagoras to Ptolemy",
        medieval: "Middle Ages to Kepler",
        world: "Skies of the world: China, India, the Maya, Java",
        thinkers: "Every thinker",
        club: "Club: trance, dub, prog, industrial",
        ballroom: "Ballroom: waltz, tango, samba, swing",
        classical: "Classical: Hildegard to Ravel",
        avant: "Avant-garde: Satie, Debussy, Pärt, Reich, Glass",
        worldd: "World and film: raga, gamelan, Morricone",
        alldance: "Every style",
        solar: "The solar system",
        deep: "The universe: deep sky and the galaxy",
        allflight: "The whole flight",
        quietth: "Quiet thinkers: Pythagoras, Plato, Boethius, Kepler…",
        quietcomp: "Quiet composers: Hildegard, Tallis, Satie, Pärt, Feldman, Cage, Eno, Glass, Reich",
        quietmix: "Thinkers and composers in turn",
        calm: "The sky in real time, and meditation",
        whole: "The whole show",
        mine: "Your choice"
      },
      len: "Length",
      as: "As written",
      asN: "As written, about {n} min",
      m20: "20 min",
      m45: "45 min",
      m90: "1½ hours",
      loop: "Until I stop it",
      out: "Sound",
      words: "Words",
      narr: "Spoken and captioned",
      caps: "Captions only",
      none: "Music only",
      ask: "Or say what you want",
      askPh: "“a tour of the avant-garde composers”",
      askGo: "Find it",
      mic: "Speak",
      heard: "Heard: {t}",
      notFound: "I couldn’t match that. Try a thinker, a composer, a dance, “flight” or “meditation”.",
      again: "Run again",
      back: "Back",
      start: "Start on the projector",
      advanced: "Advanced settings: output, quality, MIDI lights",
      close: "Close",
      soon: "Starting in {n} s",
      cancel: "Cancel",
      lights: "MIDI lights are connected and will follow the music."
    },
    pl: { "q1": "Co przygotowujesz?", "q2": "Którą część?", "q3": "Czas trwania, dźwięk i słowa", "ev": { "talk": ["Prelekcja", "Myśliciele i to, jak niebo staje się muzyką"], "dance": ["Wieczór taneczny", "Planety jako zespół"], "flight": ["Wycieczka lotem", "Przez Układ Słoneczny aż do galaktyki"], "calm": ["Ambient lub medytacja", "Powoli i cicho, niebo w czasie rzeczywistym"], "whole": ["Cały pokaz", "Wszystko, około godziny"] }, "th": { "quietth": "Spokojni myśliciele: Pitagoras, Platon, Boecjusz, Kepler…", "quietcomp": "Spokojni kompozytorzy: Hildegarda, Tallis, Satie, Pärt, Feldman, Cage, Eno, Glass, Reich", "quietmix": "Myśliciele i kompozytorzy na zmianę", "sound": "Jak niebo staje się dźwiękiem", "greeks": "Grecy: od Pitagorasa do Ptolemeusza", "medieval": "Od średniowiecza do Keplera", "world": "Nieba świata: Chiny, Indie, Majowie, Jawa", "thinkers": "Wszyscy myśliciele", "club": "Klub: trance, dub, prog, industrial", "ballroom": "Sala balowa: walc, tango, samba, swing", "classical": "Klasyka: od Hildegardy do Ravela", "avant": "Awangarda: Satie, Debussy, Pärt, Reich, Glass", "worldd": "Świat i film: raga, gamelan, Morricone", "alldance": "Każdy styl", "solar": "Układ Słoneczny", "deep": "Wszechświat: głębokie niebo i galaktyka", "allflight": "Cały lot", "calm": "Niebo w czasie rzeczywistym i medytacja", "whole": "Cały pokaz", "mine": "Twój wybór" }, "len": "Długość", "as": "Wg scenariusza", "asN": "Wg scenariusza, ok. {n} min", "m20": "20 min", "m45": "45 min", "m90": "1½ godz.", "loop": "Dopóki nie zatrzymam", "out": "Dźwięk", "words": "Słowa", "narr": "Czytane i z napisami", "caps": "Tylko napisy", "none": "Tylko muzyka", "ask": "Albo powiedz, czego chcesz", "askPh": "„wycieczka po kompozytorach awangardy”", "askGo": "Znajdź", "mic": "Mów", "heard": "Usłyszano: {t}", "notFound": "Nie udało się tego dopasować. Spróbuj: myśliciel, kompozytor, taniec, „lot” lub „medytacja”.", "again": "Jeszcze raz", "back": "Wstecz", "start": "Uruchom na projektorze", "advanced": "Ustawienia zaawansowane: wyjście, jakość, światła MIDI", "close": "Zamknij", "soon": "Start za {n} s", "cancel": "Anuluj", "lights": "Światła MIDI są podłączone i będą podążać za muzyką." },
    cy: { "q1": "Beth ydych chi’n ei gyflwyno?", "q2": "Pa ran?", "q3": "Hyd, sain a geiriau", "ev": { "talk": ["Sgwrs", "Y meddylwyr, a sut mae’r awyr yn troi’n gerddoriaeth"], "dance": ["Noson ddawns", "Y planedau fel band"], "flight": ["Taith hedfan", "Drwy’r system heulol ac allan i’r alaeth"], "calm": ["Amgylchynol neu fyfyrdod", "Araf a thawel, yr awyr mewn amser real"], "whole": ["Y sioe gyfan", "Popeth, tua awr"] }, "th": { "quietth": "Meddylwyr tawel: Pythagoras, Platon, Boethius, Kepler…", "quietcomp": "Cyfansoddwyr tawel: Hildegard, Tallis, Satie, Pärt, Feldman, Cage, Eno, Glass, Reich", "quietmix": "Meddylwyr a chyfansoddwyr bob yn ail", "sound": "Sut mae’r awyr yn troi’n sain", "greeks": "Y Groegiaid: o Pythagoras i Ptolemi", "medieval": "O’r Oesoedd Canol i Kepler", "world": "Awyr y byd: Tsieina, India, y Maya, Jafa", "thinkers": "Pob meddyliwr", "club": "Clwb: trance, dub, prog, diwydiannol", "ballroom": "Neuadd ddawns: waltz, tango, samba, swing", "classical": "Clasurol: o Hildegard i Ravel", "avant": "Avant-garde: Satie, Debussy, Pärt, Reich, Glass", "worldd": "Y byd a ffilm: raga, gamelan, Morricone", "alldance": "Pob arddull", "solar": "Y system heulol", "deep": "Y bydysawd: yr awyr ddofn a’r alaeth", "allflight": "Yr hediad cyfan", "calm": "Yr awyr mewn amser real, a myfyrdod", "whole": "Y sioe gyfan", "mine": "Eich dewis chi" }, "len": "Hyd", "as": "Fel y’i hysgrifennwyd", "asN": "Fel y’i hysgrifennwyd, tua {n} mun", "m20": "20 mun", "m45": "45 mun", "m90": "1½ awr", "loop": "Nes i mi ei atal", "out": "Sain", "words": "Geiriau", "narr": "Llafar a chapsiynau", "caps": "Capsiynau yn unig", "none": "Cerddoriaeth yn unig", "ask": "Neu dywedwch beth sydd ei eisiau arnoch", "askPh": "“taith o amgylch y cyfansoddwyr avant-garde”", "askGo": "Dod o hyd iddo", "mic": "Siaradwch", "heard": "Clywyd: {t}", "notFound": "Doeddwn i ddim yn gallu cyfateb hynny. Rhowch gynnig ar feddyliwr, cyfansoddwr, dawns, “hedfan” neu “myfyrdod”.", "again": "Rhedeg eto", "back": "Yn ôl", "start": "Dechrau ar y taflunydd", "advanced": "Gosodiadau uwch: allbwn, ansawdd, goleuadau MIDI", "close": "Cau", "soon": "Yn dechrau ymhen {n} eiliad", "cancel": "Canslo", "lights": "Mae’r goleuadau MIDI wedi’u cysylltu a byddant yn dilyn y gerddoriaeth." },
    de: { "q1": "Was bringst du auf die Bühne?", "q2": "Welcher Teil?", "q3": "Länge, Ton und Text", "ev": { "talk": ["Ein Vortrag", "Die Denker und wie aus dem Himmel Musik wird"], "dance": ["Eine Tanznacht", "Die Planeten als Band"], "flight": ["Ein Rundflug", "Durch das Sonnensystem hinaus zur Galaxis"], "calm": ["Ambient oder Meditation", "Langsam und leise, der Himmel in Echtzeit"], "whole": ["Die ganze Show", "Alles, etwa eine Stunde"] }, "th": { "quietth": "Stille Denker: Pythagoras, Platon, Boethius, Kepler…", "quietcomp": "Stille Komponisten: Hildegard, Tallis, Satie, Pärt, Feldman, Cage, Eno, Glass, Reich", "quietmix": "Denker und Komponisten im Wechsel", "sound": "Wie der Himmel zu Klang wird", "greeks": "Die Griechen: von Pythagoras bis Ptolemäus", "medieval": "Vom Mittelalter bis Kepler", "world": "Himmel der Welt: China, Indien, die Maya, Java", "thinkers": "Alle Denker", "club": "Club: Trance, Dub, Prog, Industrial", "ballroom": "Ballsaal: Walzer, Tango, Samba, Swing", "classical": "Klassik: von Hildegard bis Ravel", "avant": "Avantgarde: Satie, Debussy, Pärt, Reich, Glass", "worldd": "Welt und Film: Raga, Gamelan, Morricone", "alldance": "Jeder Stil", "solar": "Das Sonnensystem", "deep": "Das Universum: tiefer Himmel und die Galaxis", "allflight": "Der ganze Flug", "calm": "Der Himmel in Echtzeit und Meditation", "whole": "Die ganze Show", "mine": "Deine Wahl" }, "len": "Länge", "as": "Wie geschrieben", "asN": "Wie geschrieben, etwa {n} Min.", "m20": "20 Min.", "m45": "45 Min.", "m90": "1½ Stunden", "loop": "Bis ich es stoppe", "out": "Ton", "words": "Text", "narr": "Gesprochen und mit Untertiteln", "caps": "Nur Untertitel", "none": "Nur Musik", "ask": "Oder sag, was du willst", "askPh": "„eine Tour durch die Avantgarde-Komponisten“", "askGo": "Finden", "mic": "Sprechen", "heard": "Gehört: {t}", "notFound": "Das konnte ich nicht zuordnen. Versuch einen Denker, einen Komponisten, einen Tanz, „Flug“ oder „Meditation“.", "again": "Nochmal", "back": "Zurück", "start": "Auf dem Projektor starten", "advanced": "Erweiterte Einstellungen: Ausgabe, Qualität, MIDI-Lichter", "close": "Schließen", "soon": "Start in {n} s", "cancel": "Abbrechen", "lights": "MIDI-Lichter sind verbunden und folgen der Musik." },
    es: { "q1": "¿Qué vas a presentar?", "q2": "¿Qué parte?", "q3": "Duración, sonido y palabras", "ev": { "talk": ["Una charla", "Los pensadores y cómo el cielo se vuelve música"], "dance": ["Una noche de baile", "Los planetas como banda"], "flight": ["Un recorrido en vuelo", "Por el sistema solar y más allá, hasta la galaxia"], "calm": ["Ambiental o meditación", "Lento y tranquilo, el cielo en tiempo real"], "whole": ["El espectáculo completo", "Todo, alrededor de una hora"] }, "th": { "quietth": "Pensadores serenos: Pitágoras, Platón, Boecio, Kepler…", "quietcomp": "Compositores serenos: Hildegarda, Tallis, Satie, Pärt, Feldman, Cage, Eno, Glass, Reich", "quietmix": "Pensadores y compositores, alternados", "sound": "Cómo el cielo se vuelve sonido", "greeks": "Los griegos: de Pitágoras a Ptolomeo", "medieval": "De la Edad Media a Kepler", "world": "Cielos del mundo: China, India, los mayas, Java", "thinkers": "Todos los pensadores", "club": "Club: trance, dub, prog, industrial", "ballroom": "Salón de baile: vals, tango, samba, swing", "classical": "Clásica: de Hildegarda a Ravel", "avant": "Vanguardia: Satie, Debussy, Pärt, Reich, Glass", "worldd": "Mundo y cine: raga, gamelán, Morricone", "alldance": "Todos los estilos", "solar": "El sistema solar", "deep": "El universo: cielo profundo y la galaxia", "allflight": "Todo el vuelo", "calm": "El cielo en tiempo real y meditación", "whole": "El espectáculo completo", "mine": "Tu elección" }, "len": "Duración", "as": "Como está escrito", "asN": "Como está escrito, unos {n} min", "m20": "20 min", "m45": "45 min", "m90": "1½ horas", "loop": "Hasta que lo pare", "out": "Sonido", "words": "Palabras", "narr": "Con voz y subtítulos", "caps": "Solo subtítulos", "none": "Solo música", "ask": "O di lo que quieres", "askPh": "«un recorrido por los compositores de vanguardia»", "askGo": "Buscar", "mic": "Hablar", "heard": "Oído: {t}", "notFound": "No he podido encontrar eso. Prueba con un pensador, un compositor, un baile, «vuelo» o «meditación».", "again": "Repetir", "back": "Atrás", "start": "Empezar en el proyector", "advanced": "Ajustes avanzados: salida, calidad, luces MIDI", "close": "Cerrar", "soon": "Empieza en {n} s", "cancel": "Cancelar", "lights": "Las luces MIDI están conectadas y seguirán la música." },
    fr: { "q1": "Que présentez-vous ?", "q2": "Quelle partie ?", "q3": "Durée, son et texte", "ev": { "talk": ["Une conférence", "Les penseurs, et comment le ciel devient musique"], "dance": ["Une soirée dansante", "Les planètes en groupe"], "flight": ["Un vol guidé", "À travers le système solaire, jusqu’à la galaxie"], "calm": ["Ambiant ou méditation", "Lent et calme, le ciel en temps réel"], "whole": ["Tout le spectacle", "Tout, environ une heure"] }, "th": { "quietth": "Penseurs paisibles : Pythagore, Platon, Boèce, Kepler…", "quietcomp": "Compositeurs paisibles : Hildegarde, Tallis, Satie, Pärt, Feldman, Cage, Eno, Glass, Reich", "quietmix": "Penseurs et compositeurs en alternance", "sound": "Comment le ciel devient son", "greeks": "Les Grecs : de Pythagore à Ptolémée", "medieval": "Du Moyen Âge à Kepler", "world": "Ciels du monde : Chine, Inde, les Mayas, Java", "thinkers": "Tous les penseurs", "club": "Club : trance, dub, prog, industriel", "ballroom": "Bal : valse, tango, samba, swing", "classical": "Classique : de Hildegarde à Ravel", "avant": "Avant-garde : Satie, Debussy, Pärt, Reich, Glass", "worldd": "Monde et cinéma : raga, gamelan, Morricone", "alldance": "Tous les styles", "solar": "Le système solaire", "deep": "L’univers : ciel profond et galaxie", "allflight": "Tout le vol", "calm": "Le ciel en temps réel, et méditation", "whole": "Tout le spectacle", "mine": "Votre choix" }, "len": "Durée", "as": "Comme écrit", "asN": "Comme écrit, environ {n} min", "m20": "20 min", "m45": "45 min", "m90": "1½ h", "loop": "Jusqu’à l’arrêt", "out": "Son", "words": "Texte", "narr": "Parlé et sous-titré", "caps": "Sous-titres seuls", "none": "Musique seule", "ask": "Ou dites ce que vous voulez", "askPh": "« une visite des compositeurs d’avant-garde »", "askGo": "Trouver", "mic": "Parler", "heard": "Entendu : {t}", "notFound": "Je n’ai pas trouvé de correspondance. Essayez un penseur, un compositeur, une danse, « vol » ou « méditation ».", "again": "Relancer", "back": "Retour", "start": "Démarrer sur le projecteur", "advanced": "Réglages avancés : sortie, qualité, lumières MIDI", "close": "Fermer", "soon": "Départ dans {n} s", "cancel": "Annuler", "lights": "Les lumières MIDI sont connectées et suivront la musique." },
    it: { "q1": "Cosa porti in scena?", "q2": "Quale parte?", "q3": "Durata, suono e parole", "ev": { "talk": ["Una conferenza", "I pensatori e come il cielo diventa musica"], "dance": ["Una serata di ballo", "I pianeti come una band"], "flight": ["Un volo guidato", "Attraverso il sistema solare fino alla galassia"], "calm": ["Ambient o meditazione", "Lento e silenzioso, il cielo in tempo reale"], "whole": ["Tutto lo spettacolo", "Tutto, circa un’ora"] }, "th": { "quietth": "Pensatori quieti: Pitagora, Platone, Boezio, Keplero…", "quietcomp": "Compositori quieti: Ildegarda, Tallis, Satie, Pärt, Feldman, Cage, Eno, Glass, Reich", "quietmix": "Pensatori e compositori, a turno", "sound": "Come il cielo diventa suono", "greeks": "I Greci: da Pitagora a Tolomeo", "medieval": "Dal Medioevo a Keplero", "world": "Cieli del mondo: Cina, India, i Maya, Giava", "thinkers": "Tutti i pensatori", "club": "Club: trance, dub, prog, industrial", "ballroom": "Sala da ballo: valzer, tango, samba, swing", "classical": "Classica: da Ildegarda a Ravel", "avant": "Avanguardia: Satie, Debussy, Pärt, Reich, Glass", "worldd": "Mondo e cinema: raga, gamelan, Morricone", "alldance": "Ogni stile", "solar": "Il sistema solare", "deep": "L’universo: cielo profondo e la galassia", "allflight": "Tutto il volo", "calm": "Il cielo in tempo reale e meditazione", "whole": "Tutto lo spettacolo", "mine": "La tua scelta" }, "len": "Durata", "as": "Come scritto", "asN": "Come scritto, circa {n} min", "m20": "20 min", "m45": "45 min", "m90": "1½ ore", "loop": "Finché non lo fermo", "out": "Suono", "words": "Parole", "narr": "Parlato e sottotitolato", "caps": "Solo sottotitoli", "none": "Solo musica", "ask": "Oppure di’ cosa vuoi", "askPh": "«un tour dei compositori d’avanguardia»", "askGo": "Trova", "mic": "Parla", "heard": "Sentito: {t}", "notFound": "Non sono riuscito a trovare una corrispondenza. Prova con un pensatore, un compositore, una danza, «volo» o «meditazione».", "again": "Ripeti", "back": "Indietro", "start": "Avvia sul proiettore", "advanced": "Impostazioni avanzate: uscita, qualità, luci MIDI", "close": "Chiudi", "soon": "Si parte tra {n} s", "cancel": "Annulla", "lights": "Le luci MIDI sono collegate e seguiranno la musica." },
    ja: { "q1": "何を上演しますか？", "q2": "どの部分ですか？", "q3": "長さ・音・言葉", "ev": { "talk": ["講演", "思想家たちと、空が音楽になるまで"], "dance": ["ダンスナイト", "バンドとしての惑星たち"], "flight": ["飛行ツアー", "太陽系を抜けて銀河へ"], "calm": ["アンビエントまたは瞑想", "ゆっくり静かに、リアルタイムの空"], "whole": ["ショー全体", "すべてを約1時間で"] }, "th": { "quietth": "静かな思想家：ピタゴラス、プラトン、ボエティウス、ケプラー…", "quietcomp": "静かな作曲家：ヒルデガルト、タリス、サティ、ペルト、フェルドマン、ケージ、イーノ、グラス、ライヒ", "quietmix": "思想家と作曲家を交互に", "sound": "空が音になるまで", "greeks": "ギリシャ人たち：ピタゴラスからプトレマイオスまで", "medieval": "中世からケプラーまで", "world": "世界の空：中国、インド、マヤ、ジャワ", "thinkers": "すべての思想家", "club": "クラブ：トランス、ダブ、プログ、インダストリアル", "ballroom": "ボールルーム：ワルツ、タンゴ、サンバ、スウィング", "classical": "クラシック：ヒルデガルトからラヴェルまで", "avant": "前衛：サティ、ドビュッシー、ペルト、ライヒ、グラス", "worldd": "ワールドと映画：ラーガ、ガムラン、モリコーネ", "alldance": "すべてのスタイル", "solar": "太陽系", "deep": "宇宙：深宇宙と銀河", "allflight": "飛行のすべて", "calm": "リアルタイムの空と瞑想", "whole": "ショー全体", "mine": "お好みで" }, "len": "長さ", "as": "原稿どおり", "asN": "原稿どおり（約{n}分）", "m20": "20分", "m45": "45分", "m90": "1½時間", "loop": "止めるまで", "out": "音", "words": "言葉", "narr": "音声と字幕", "caps": "字幕のみ", "none": "音楽のみ", "ask": "または、したいことを話してください", "askPh": "「前衛の作曲家たちをめぐるツアー」", "askGo": "探す", "mic": "話す", "heard": "認識：{t}", "notFound": "一致するものが見つかりませんでした。思想家、作曲家、ダンス、「飛行」や「瞑想」などを試してください。", "again": "もう一度", "back": "戻る", "start": "プロジェクターで開始", "advanced": "詳細設定：出力、音質、MIDIライト", "close": "閉じる", "soon": "{n}秒後に開始", "cancel": "キャンセル", "lights": "MIDIライトが接続され、音楽に合わせて動きます。" },
    zh: { "q1": "你要呈现什么？", "q2": "哪一部分？", "q3": "时长、声音与文字", "ev": { "talk": ["讲座", "思想家们，以及天空如何化为音乐"], "dance": ["舞会之夜", "行星组成的乐队"], "flight": ["飞行之旅", "穿过太阳系，飞向银河系"], "calm": ["氛围或冥想", "缓慢而安静，实时的天空"], "whole": ["完整演出", "全部内容，约一小时"] }, "th": { "quietth": "宁静的思想家：毕达哥拉斯、柏拉图、波爱修斯、开普勒……", "quietcomp": "宁静的作曲家：希尔德加德、塔利斯、萨蒂、佩尔特、费尔德曼、凯奇、伊诺、格拉斯、赖希", "quietmix": "思想家与作曲家轮流", "sound": "天空如何化为声音", "greeks": "希腊人：从毕达哥拉斯到托勒密", "medieval": "从中世纪到开普勒", "world": "世界各地的天空：中国、印度、玛雅、爪哇", "thinkers": "所有思想家", "club": "俱乐部：trance、dub、prog、industrial", "ballroom": "舞厅：华尔兹、探戈、桑巴、摇摆", "classical": "古典：从希尔德加德到拉威尔", "avant": "前卫：萨蒂、德彪西、帕特、莱希、格拉斯", "worldd": "世界与电影：拉格、甘美兰、莫里康内", "alldance": "所有风格", "solar": "太阳系", "deep": "宇宙：深空与银河系", "allflight": "完整飞行", "calm": "实时的天空，与冥想", "whole": "完整演出", "mine": "自选" }, "len": "时长", "as": "按原稿", "asN": "按原稿，约 {n} 分钟", "m20": "20 分钟", "m45": "45 分钟", "m90": "1½ 小时", "loop": "直到我停止", "out": "声音", "words": "文字", "narr": "朗读并配字幕", "caps": "仅字幕", "none": "仅音乐", "ask": "或者直接说你想要什么", "askPh": "“一次前卫作曲家之旅”", "askGo": "查找", "mic": "说话", "heard": "听到：{t}", "notFound": "没能匹配。请试试思想家、作曲家、舞蹈、“飞行”或“冥想”。", "again": "再运行一次", "back": "返回", "start": "在投影仪上开始", "advanced": "高级设置：输出、音质、MIDI 灯光", "close": "关闭", "soon": "{n} 秒后开始", "cancel": "取消", "lights": "MIDI 灯光已连接，将跟随音乐。" },
    vi: { "q1": "Bạn sắp trình diễn gì?", "q2": "Phần nào?", "q3": "Thời lượng, âm thanh và lời", "ev": { "talk": ["Một buổi nói chuyện", "Các nhà tư tưởng, và cách bầu trời trở thành âm nhạc"], "dance": ["Một đêm khiêu vũ", "Các hành tinh như một ban nhạc"], "flight": ["Một chuyến bay tham quan", "Xuyên hệ Mặt Trời và ra tới thiên hà"], "calm": ["Ambient hoặc thiền", "Chậm và yên tĩnh, bầu trời theo thời gian thực"], "whole": ["Toàn bộ buổi trình diễn", "Tất cả, khoảng một tiếng"] }, "th": { "quietth": "Những nhà tư tưởng tĩnh lặng: Pythagoras, Platon, Boethius, Kepler…", "quietcomp": "Những nhà soạn nhạc tĩnh lặng: Hildegard, Tallis, Satie, Pärt, Feldman, Cage, Eno, Glass, Reich", "quietmix": "Lần lượt nhà tư tưởng và nhà soạn nhạc", "sound": "Bầu trời trở thành âm thanh như thế nào", "greeks": "Người Hy Lạp: từ Pythagoras đến Ptolemy", "medieval": "Từ Trung Cổ đến Kepler", "world": "Bầu trời thế giới: Trung Quốc, Ấn Độ, người Maya, Java", "thinkers": "Mọi nhà tư tưởng", "club": "Câu lạc bộ: trance, dub, prog, industrial", "ballroom": "Khiêu vũ: waltz, tango, samba, swing", "classical": "Cổ điển: từ Hildegard đến Ravel", "avant": "Tiên phong: Satie, Debussy, Pärt, Reich, Glass", "worldd": "Thế giới và điện ảnh: raga, gamelan, Morricone", "alldance": "Mọi phong cách", "solar": "Hệ Mặt Trời", "deep": "Vũ trụ: bầu trời sâu và thiên hà", "allflight": "Toàn bộ chuyến bay", "calm": "Bầu trời theo thời gian thực, và thiền", "whole": "Toàn bộ buổi trình diễn", "mine": "Lựa chọn của bạn" }, "len": "Thời lượng", "as": "Như đã viết", "asN": "Như đã viết, khoảng {n} phút", "m20": "20 phút", "m45": "45 phút", "m90": "1½ giờ", "loop": "Đến khi tôi dừng", "out": "Âm thanh", "words": "Lời", "narr": "Đọc và có phụ đề", "caps": "Chỉ phụ đề", "none": "Chỉ nhạc", "ask": "Hoặc nói điều bạn muốn", "askPh": "“một chuyến tham quan các nhà soạn nhạc tiên phong”", "askGo": "Tìm", "mic": "Nói", "heard": "Đã nghe: {t}", "notFound": "Tôi không khớp được. Hãy thử một nhà tư tưởng, một nhà soạn nhạc, một điệu nhảy, “bay” hoặc “thiền”.", "again": "Chạy lại", "back": "Quay lại", "start": "Bắt đầu trên máy chiếu", "advanced": "Cài đặt nâng cao: đầu ra, chất lượng, đèn MIDI", "close": "Đóng", "soon": "Bắt đầu sau {n} giây", "cancel": "Hủy", "lights": "Đèn MIDI đã kết nối và sẽ chạy theo âm nhạc." },
    bg: { "q1": "Какво представяш?", "q2": "Коя част?", "q3": "Продължителност, звук и думи", "ev": { "talk": ["Лекция", "Мислителите и как небето се превръща в музика"], "dance": ["Танцова вечер", "Планетите като група"], "flight": ["Полет-обиколка", "През Слънчевата система и навън към галактиката"], "calm": ["Амбиент или медитация", "Бавно и тихо, небето в реално време"], "whole": ["Цялото представяне", "Всичко, около час"] }, "th": { "quietth": "Тихи мислители: Питагор, Платон, Боеций, Кеплер…", "quietcomp": "Тихи композитори: Хилдегард, Талис, Сати, Пярт, Фелдман, Кейдж, Ино, Глас, Райх", "quietmix": "Мислители и композитори последователно", "sound": "Как небето става звук", "greeks": "Гърците: от Питагор до Птолемей", "medieval": "От Средновековието до Кеплер", "world": "Небесата на света: Китай, Индия, маите, Ява", "thinkers": "Всички мислители", "club": "Клуб: транс, даб, прог, индъстриъл", "ballroom": "Балната зала: валс, танго, самба, суинг", "classical": "Класика: от Хилдегард до Равел", "avant": "Авангард: Сати, Дебюси, Перт, Райх, Глас", "worldd": "Свят и кино: рага, гамелан, Мориконе", "alldance": "Всеки стил", "solar": "Слънчевата система", "deep": "Вселената: дълбокото небе и галактиката", "allflight": "Целият полет", "calm": "Небето в реално време и медитация", "whole": "Цялото представяне", "mine": "Твоят избор" }, "len": "Продължителност", "as": "Както е написано", "asN": "Както е написано, около {n} мин", "m20": "20 мин", "m45": "45 мин", "m90": "1½ часа", "loop": "Докато го спра", "out": "Звук", "words": "Думи", "narr": "Озвучено и със субтитри", "caps": "Само субтитри", "none": "Само музика", "ask": "Или кажи какво искаш", "askPh": "„обиколка на авангардните композитори“", "askGo": "Намери", "mic": "Говори", "heard": "Чуто: {t}", "notFound": "Не успях да го съпоставя. Опитай с мислител, композитор, танц, „полет“ или „медитация“.", "again": "Пусни отново", "back": "Назад", "start": "Старт на проектора", "advanced": "Разширени настройки: изход, качество, MIDI светлини", "close": "Затвори", "soon": "Започва след {n} с", "cancel": "Отказ", "lights": "MIDI светлините са свързани и ще следват музиката." },
    pt: { "q1": "O que você vai apresentar?", "q2": "Qual parte?", "q3": "Duração, som e palavras", "ev": { "talk": ["Uma palestra", "Os pensadores e como o céu vira música"], "dance": ["Uma noite de dança", "Os planetas como uma banda"], "flight": ["Um passeio de voo", "Pelo sistema solar e além, até a galáxia"], "calm": ["Ambiente ou meditação", "Lento e silencioso, o céu em tempo real"], "whole": ["A apresentação completa", "Tudo, cerca de uma hora"] }, "th": { "quietth": "Pensadores serenos: Pitágoras, Platão, Boécio, Kepler…", "quietcomp": "Compositores serenos: Hildegard, Tallis, Satie, Pärt, Feldman, Cage, Eno, Glass, Reich", "quietmix": "Pensadores e compositores, alternados", "sound": "Como o céu se torna som", "greeks": "Os gregos: de Pitágoras a Ptolomeu", "medieval": "Da Idade Média a Kepler", "world": "Céus do mundo: China, Índia, os maias, Java", "thinkers": "Todos os pensadores", "club": "Clube: trance, dub, prog, industrial", "ballroom": "Salão de baile: valsa, tango, samba, swing", "classical": "Clássica: de Hildegarda a Ravel", "avant": "Vanguarda: Satie, Debussy, Pärt, Reich, Glass", "worldd": "Mundo e cinema: raga, gamelão, Morricone", "alldance": "Todos os estilos", "solar": "O sistema solar", "deep": "O universo: céu profundo e a galáxia", "allflight": "O voo inteiro", "calm": "O céu em tempo real e meditação", "whole": "A apresentação completa", "mine": "Sua escolha" }, "len": "Duração", "as": "Como escrito", "asN": "Como escrito, cerca de {n} min", "m20": "20 min", "m45": "45 min", "m90": "1½ hora", "loop": "Até eu parar", "out": "Som", "words": "Palavras", "narr": "Narrado e legendado", "caps": "Só legendas", "none": "Só música", "ask": "Ou diga o que você quer", "askPh": "“um passeio pelos compositores de vanguarda”", "askGo": "Buscar", "mic": "Falar", "heard": "Ouvido: {t}", "notFound": "Não consegui encontrar. Tente um pensador, um compositor, uma dança, “voo” ou “meditação”.", "again": "Repetir", "back": "Voltar", "start": "Iniciar no projetor", "advanced": "Configurações avançadas: saída, qualidade, luzes MIDI", "close": "Fechar", "soon": "Começa em {n} s", "cancel": "Cancelar", "lights": "As luzes MIDI estão conectadas e vão acompanhar a música." },
    nb: { "q1": "Hva setter du opp?", "q2": "Hvilken del?", "q3": "Lengde, lyd og ord", "ev": { "talk": ["Et foredrag", "Tenkerne, og hvordan himmelen blir til musikk"], "dance": ["En danseaften", "Planetene som et band"], "flight": ["En flytur", "Gjennom solsystemet og ut til galaksen"], "calm": ["Ambient eller meditasjon", "Rolig og stille, himmelen i sanntid"], "whole": ["Hele forestillingen", "Alt, omtrent en time"] }, "th": { "quietth": "Stille tenkere: Pythagoras, Platon, Boethius, Kepler…", "quietcomp": "Stille komponister: Hildegard, Tallis, Satie, Pärt, Feldman, Cage, Eno, Glass, Reich", "quietmix": "Tenkere og komponister etter tur", "sound": "Hvordan himmelen blir til lyd", "greeks": "Grekerne: fra Pythagoras til Ptolemaios", "medieval": "Middelalderen til Kepler", "world": "Verdens himler: Kina, India, mayaene, Java", "thinkers": "Alle tenkerne", "club": "Klubb: trance, dub, prog, industrial", "ballroom": "Ballsal: vals, tango, samba, swing", "classical": "Klassisk: fra Hildegard til Ravel", "avant": "Avantgarde: Satie, Debussy, Pärt, Reich, Glass", "worldd": "Verden og film: raga, gamelan, Morricone", "alldance": "Alle stiler", "solar": "Solsystemet", "deep": "Universet: det dype himmelrommet og galaksen", "allflight": "Hele flyturen", "calm": "Himmelen i sanntid, og meditasjon", "whole": "Hele forestillingen", "mine": "Ditt valg" }, "len": "Lengde", "as": "Som skrevet", "asN": "Som skrevet, omtrent {n} min", "m20": "20 min", "m45": "45 min", "m90": "1½ time", "loop": "Til jeg stopper det", "out": "Lyd", "words": "Ord", "narr": "Opplest og med teksting", "caps": "Bare teksting", "none": "Bare musikk", "ask": "Eller si hva du vil", "askPh": "«en omvisning blant avantgarde-komponistene»", "askGo": "Finn", "mic": "Snakk", "heard": "Hørte: {t}", "notFound": "Jeg fant ingen treff. Prøv en tenker, en komponist, en dans, «flytur» eller «meditasjon».", "again": "Kjør igjen", "back": "Tilbake", "start": "Start på projektoren", "advanced": "Avanserte innstillinger: utgang, kvalitet, MIDI-lys", "close": "Lukk", "soon": "Starter om {n} s", "cancel": "Avbryt", "lights": "MIDI-lysene er koblet til og følger musikken." },
    nn: { "q1": "Kva set du opp?", "q2": "Kva del?", "q3": "Lengd, lyd og ord", "ev": { "talk": ["Eit føredrag", "Tenkjarane, og korleis himmelen blir til musikk"], "dance": ["Ei danskveld", "Planetane som eit band"], "flight": ["Ein flytur", "Gjennom solsystemet og ut til galaksen"], "calm": ["Ambient eller meditasjon", "Roleg og stille, himmelen i sanntid"], "whole": ["Heile framsyninga", "Alt, omtrent ein time"] }, "th": { "quietth": "Stille tenkjarar: Pythagoras, Platon, Boethius, Kepler…", "quietcomp": "Stille komponistar: Hildegard, Tallis, Satie, Pärt, Feldman, Cage, Eno, Glass, Reich", "quietmix": "Tenkjarar og komponistar etter tur", "sound": "Korleis himmelen blir til lyd", "greeks": "Grekarane: frå Pythagoras til Ptolemaios", "medieval": "Mellomalderen til Kepler", "world": "Himlane i verda: Kina, India, mayaene, Java", "thinkers": "Alle tenkjarane", "club": "Klubb: trance, dub, prog, industrial", "ballroom": "Ballsal: vals, tango, samba, swing", "classical": "Klassisk: frå Hildegard til Ravel", "avant": "Avantgarde: Satie, Debussy, Pärt, Reich, Glass", "worldd": "Verda og film: raga, gamelan, Morricone", "alldance": "Alle stilar", "solar": "Solsystemet", "deep": "Universet: djuphimmelen og galaksen", "allflight": "Heile flukta", "calm": "Himmelen i sanntid, og meditasjon", "whole": "Heile framsyninga", "mine": "Ditt val" }, "len": "Lengd", "as": "Som skrive", "asN": "Som skrive, omtrent {n} min", "m20": "20 min", "m45": "45 min", "m90": "1½ time", "loop": "Til eg stoppar det", "out": "Lyd", "words": "Ord", "narr": "Opplese og med teksting", "caps": "Berre teksting", "none": "Berre musikk", "ask": "Eller sei kva du vil", "askPh": "«ein omvising blant avantgarde-komponistane»", "askGo": "Finn", "mic": "Snakk", "heard": "Høyrde: {t}", "notFound": "Eg fann ingen treff. Prøv ein tenkjar, ein komponist, ein dans, «flukt» eller «meditasjon».", "again": "Køyr igjen", "back": "Tilbake", "start": "Start på projektoren", "advanced": "Avanserte innstillingar: utgang, kvalitet, MIDI-lys", "close": "Lukk", "soon": "Startar om {n} s", "cancel": "Avbryt", "lights": "MIDI-lysa er kopla til og følgjer musikken." }
  };
  const GT = GT_ALL[LANG] || GT_ALL.en;
  const gt = (k, o) => {
    let v = k.split(".").reduce((a, x) => a && a[x], GT);
    if (v == null) v = k.split(".").reduce((a, x) => a && a[x], GT_ALL.en);
    if (o) for (const x in o) v = String(v).replace("{" + x + "}", o[x]);
    return v;
  };
  const gesc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const showOn = () => !!(MOTS.show && MOTS.show.full);
  function natMin(o) {
    if (!showOn()) return 0;
    try {
      const L = MOTS.show.build(Object.assign({}, o, { mins: 0, loop: false }));
      return Math.max(1, Math.round(L.reduce((s, x) => s + x.d, 0) / 60));
    } catch (e) {
      return 0;
    }
  }
  function progFor(ev, th, set) {
    const E = GD[ev], k = E.th[th];
    return Object.assign({ ev, th, title: th === "mine" ? gt("th.mine") : gt("th." + th), keys: k === "*" ? [] : k, all: k === "*" ? 1 : 0, minScene: E.min || 0, caps: E.words, mins: 0, loop: E.len === "loop" }, set || {});
  }
  MOTS.stageOpen = () => !MOTS.stageLocked() || SUP.free || SS.get("mots.prog.ok") === "1";
  function launch(o) {
    const p = document.getElementById("stPanel");
    LS.set("mots.guide.last", JSON.stringify(o));
    SS.set("mots.prog.ok", "1");
    if (o.out) try {
      MOTS.setOut(o.out);
    } catch (e) {
    }
    if (showOn()) {
      if (p) p.remove();
      if (document.documentElement.classList.contains("mots-show")) MOTS.show.stop();
      MOTS.show.start(o);
    } else location.href = "index.html?prog=" + encodeURIComponent(JSON.stringify(o));
  }
  const KW = {
    greeks: "greek greeks greece ancient antiquity athens",
    medieval: "medieval middle ages renaissance",
    world: "world traditions cultures china chinese india indian maya mayan java javanese islamic arab vietnam",
    sound: "how it works science physics explained explain pitch",
    thinkers: "thinkers philosophers philosophy history lecture talk",
    club: "club trance techno house rave dub prog industrial edm electronic party",
    ballroom: "ballroom waltz tango samba swing fandango latin",
    classical: "classical baroque orchestra orchestral symphony composer",
    avant: "avant garde avantgarde minimal minimalist minimalism experimental modern modernist",
    worldd: "raga gamelan film soundtrack morricone jazz modal percussion",
    alldance: "dance dancing disco dances styles",
    solar: "solar system planets planet moons fly flight voyage spaceship journey travel",
    deep: "universe galaxy galaxies deep sky stars nebula nebulae cosmos milky way space",
    allflight: "",
    quietth: "quiet thinkers",
    quietcomp: "quiet composers",
    quietmix: "thinkers and composers",
    calm: "meditation meditate ambient calm relax relaxing sleep chill peaceful drone real time",
    whole: "whole show everything full show entire"
  };
  const NAMES = {
    pythagoras: "pythagoras",
    philolaus: "philolaus",
    plato: "plato",
    aristotle: "aristotle",
    cicero: "cicero",
    macrobius: "macrobius",
    nicomachus: "nicomachus",
    ptolemy: "ptolemy",
    boethius: "boethius",
    eriugena: "eriugena",
    copernicus: "copernicus",
    fludd: "fludd",
    kepler: "kepler",
    trance: "trance",
    waltz: "waltz",
    tango: "tango",
    samba: "samba",
    swing: "swing",
    fandango: "fandango",
    bach: "bach",
    mozart: "mozart",
    beethoven: "beethoven",
    wagner: "wagner",
    satie: "satie",
    debussy: "debussy",
    part: "arvo pärt",
    reich: "reich",
    glass: "philip glass",
    holst: "holst",
    hildegard: "hildegard",
    ravel: "ravel",
    morricone: "morricone",
    raga: "raga",
    gamelan: "gamelan",
    dub: "dub",
    moondog: "moondog",
    industrial: "industrial",
    "dance:cage": "cage",
    "dance:feldman": "feldman",
    "dance:eno": "eno",
    "dance:tallis": "tallis",
    "dance:guqin": "guqin",
    "dance:gagaku": "gagaku"
  };
  const NAMEW = { welsh: "cerdd_dant penillion canu_penillion plygain eisteddfod cyfalaw", "dance:cerdd": "cerdd_dant penillion cyfalaw", "dance:plygain": "plygain" };
  const WORLDROW = ["babylon", "egypt", "lu", "bharata", "ikhwan", "slavic", "welsh", "maya", "norse", "sarngadeva", "nguyentrai", "java", "dogon"], QUIETROW = ["polynesian", "sami", "aboriginal"];
  const NAMEH = {
    babylon: "babylon babylonian babylonians babilon babilonu babilonia babylone babylonier mul_apin ammisaduqa вавилон вавилонците 巴比伦 バビロン",
    egypt: "egypt egyptian egyptians egipt egiptu egipcie aifft agypten agyptische egipto egypte egyptienne egitto egito ai_cap египет book_of_nut 埃及 エジプト",
    lu: "pitch_pipes pitch_pipe lushi_chunqiu huainanzi piszczałki pibau_traw stimmpfeifen tubos_de_afinacion tuyaux_sonores canne_sonore ong_luat тоновите_тръбички stemmepipene stemmepiperne 十二律 律管",
    bharata: "bharata natyasastra natyashastra natya_shastra бхарата 婆罗多 バラタ",
    ikhwan: "ikhwan ikhwan_al_safa brethren_of_purity bracia_czystości brodyr_y_purdeb lautere_bruder lauteren_bruder hermanos_de_la_pureza freres_de_la_purete fratelli_della_purezza anh_em_thuan_khiet братята_на_чистотата irmaos_da_pureza renhetens_brødre reinskapens_brør 精诚兄弟会 純正同胞団",
    slavic: "slavs slavic slavonic perun słowianie słowian slafiaid slawen eslavos slavi nguoi_slav славяни славяните slaverne slavarane 斯拉夫 スラヴ",
    welsh: "wales welsh cymru gymru nghymru coligny walia walii galles pays_de_galles pais_de_gales xu_wales уелс 威尔士 ウェールズ",
    maya: "maya mayan mayas majowie majow maias mayaene маите dresden_codex 玛雅 マヤ",
    norse: "norse edda eddas snorri sturluson gylfaginning ragnarok nordowie llychlynwyr nordgermanen nordicos nordiques norreni nguoi_bac_au скандинавците nordboerne nordboarane 北欧",
    sarngadeva: "sarngadeva sarngadewa sangitaratnakara шарнгадева 夏楞伽提婆 シャールンガデーヴァ",
    nguyentrai: "nguyen_trai нгуен_чай 阮廌 グエン",
    java: "java javanese jawa jafa giava gamelan ява 爪哇 ジャワ",
    dogon: "dogon dogons dogonowie dogonene dogonane sigui bandiagara догоните догон 多贡 ドゴン",
    polynesian: "polynesia polynesian polinezja polinesia polynesie polynesien полинезия 波利尼西亚 ポリネシア",
    sami: "sami saami sapmi joik yoik saamowie samene samane samis саамите саами 萨米 サーミ",
    aboriginal: "aboriginal aboriginals aborigines aborigine torres_strait aborygeni aborygenow cynfrodorion aborigenes aborigeni aboriginer аборигените аборигени 澳大利亚原住民 托雷斯 アボリジナル アボリジニ"
  };
  const NAMEX = { pl: ["sami"] }, NAMEL = { fr: { slavic: "slaves" }, es: { welsh: "gales" } };
  function worldHeavens() {
    const F = window.MOTS_FEATURES || {};
    if (F.world === false) return [];
    const wl = Array.isArray(F._worlds) ? F._worlds : WORLDROW;
    return WORLDROW.filter((k) => wl.includes(k)).concat(QUIETROW);
  }
  function namedHeavens(u) {
    const out2 = [], X2 = (NAMEX[LANG] || []).map(nrm);
    const hit = (w) => {
      w = nrm(w);
      if (!w || X2.includes(w)) return false;
      if (/[぀-ヿ㐀-鿿]/.test(w)) return u.includes(w);
      return u.includes(" " + w + " ") || LANG === "cy" && w.length >= 7 && u.includes(" " + w.slice(2) + " ");
    };
    for (const k of worldHeavens()) {
      const ws = NAMEH[k].split(" ").concat(((NAMEL[LANG] || {})[k] || "").split(" "));
      if (ws.some((w) => hit(w))) out2.push(k);
    }
    return out2;
  }
  MOTS.stageHeavens = () => worldHeavens();
  const nrm = (s) => String(s).normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[\s\x21-\x2f\x3a-\x40\x5b-\x60\x7b-\x7e\u00a0-\u00bf\u2010-\u206f\u3000-\u303f\uff01-\uff0f]+/g, " ").trim();
  const EVOF = {};
  for (const e in GD) for (const t in GD[e].th) EVOF[t] = e;
  const TPL = {
    earth: "earth gaia gaja gaea gaïa gea ziemia daear ddaear erde tierra terre terra 地球 trái_đất земя земята jorda jorden",
    mars: "mars ares marte mawrth 火星 sao_hỏa марс арес",
    jupiter: "jupiter zeus jowisz iau giove júpiter 木星 sao_mộc юпитер зевс",
    saturn: "saturn kronos cronus chronos cronos crono saturno saturne sadwrn 土星 sao_thổ сатурн кронос",
    uranus: "uranus ouranos uranos uran urano wranws 天王星 sao_thiên_vương уран",
    neptune: "neptune poseidon posejdon neptun neptuno nettuno netuno neifion poséidon poseidón poseidone 海王星 sao_hải_vương нептун посейдон",
    pluto: "pluto hades pluton plutone plutón plutão plwton 冥王星 sao_diêm_vương плутон хадес",
    eris: "eris ерида 阋神星 エリス",
    haumea: "haumea хаумеа 妊神星 ハウメア",
    makemake: "makemake макемаке 鸟神星 マケマケ"
  };
  const TPN = {
    en: { earth: "the Earth", mars: "Mars", jupiter: "Jupiter", saturn: "Saturn", uranus: "Uranus", neptune: "Neptune", pluto: "Pluto", eris: "Eris", haumea: "Haumea", makemake: "Makemake" },
    pl: { earth: "Ziemia", mars: "Mars", jupiter: "Jowisz", saturn: "Saturn", uranus: "Uran", neptune: "Neptun", pluto: "Pluton" },
    cy: { earth: "y Ddaear", mars: "Mawrth", jupiter: "Iau", saturn: "Sadwrn", uranus: "Wranws", neptune: "Neifion", pluto: "Plwton" },
    de: { earth: "der Erde", mars: "Mars", jupiter: "Jupiter", saturn: "Saturn", uranus: "Uranus", neptune: "Neptun", pluto: "Pluto" },
    es: { earth: "la Tierra", mars: "Marte", jupiter: "Júpiter", saturn: "Saturno", uranus: "Urano", neptune: "Neptuno", pluto: "Plutón" },
    fr: { earth: "la Terre", mars: "Mars", jupiter: "Jupiter", saturn: "Saturne", uranus: "Uranus", neptune: "Neptune", pluto: "Pluton" },
    it: { earth: "la Terra", mars: "Marte", jupiter: "Giove", saturn: "Saturno", uranus: "Urano", neptune: "Nettuno", pluto: "Plutone" },
    zh: { earth: "地球", mars: "火星", jupiter: "木星", saturn: "土星", uranus: "天王星", neptune: "海王星", pluto: "冥王星" },
    ja: { earth: "地球", mars: "火星", jupiter: "木星", saturn: "土星", uranus: "天王星", neptune: "海王星", pluto: "冥王星" },
    vi: { earth: "Trái Đất", mars: "Sao Hỏa", jupiter: "Sao Mộc", saturn: "Sao Thổ", uranus: "Sao Thiên Vương", neptune: "Sao Hải Vương", pluto: "Sao Diêm Vương" },
    bg: { earth: "Земята", mars: "Марс", jupiter: "Юпитер", saturn: "Сатурн", uranus: "Уран", neptune: "Нептун", pluto: "Плутон" },
    pt: { earth: "a Terra", mars: "Marte", jupiter: "Júpiter", saturn: "Saturno", uranus: "Urano", neptune: "Netuno", pluto: "Plutão" },
    nb: { earth: "Jorden", mars: "Mars", jupiter: "Jupiter", saturn: "Saturn", uranus: "Uranus", neptune: "Neptun", pluto: "Pluto" },
    nn: { earth: "Jorda", mars: "Mars", jupiter: "Jupiter", saturn: "Saturn", uranus: "Uranus", neptune: "Neptun", pluto: "Pluto" }
  };
  const TPT = {
    en: { moons: "The moons of {p}", all: "The moons of the planets", planets: "The planets, one by one", comets: "The comets", dwarfs: "The dwarf planets", tno: "Beyond Neptune", asteroids: "The asteroids", craft: "The spacecraft", nebulae: "The nebulae", clusters: "The star clusters", galaxies: "The galaxies" },
    pl: { moons: "Księżyce: {p}", all: "Księżyce planet", planets: "Planety, jedna po drugiej", comets: "Komety", dwarfs: "Planety karłowate", tno: "Za Neptunem", asteroids: "Planetoidy", craft: "Sondy kosmiczne", nebulae: "Mgławice", clusters: "Gromady gwiazd", galaxies: "Galaktyki" },
    cy: { moons: "Lleuadau {p}", all: "Lleuadau’r planedau", planets: "Y planedau, un ar y tro", comets: "Y comedau", dwarfs: "Y corblanedau", tno: "Y tu hwnt i Neifion", asteroids: "Yr asteroidau", craft: "Y llongau gofod", nebulae: "Y nifylau", clusters: "Y clystyrau sêr", galaxies: "Y galaethau" },
    de: { moons: "Die Monde von {p}", all: "Die Monde der Planeten", planets: "Die Planeten, einer nach dem anderen", comets: "Die Kometen", dwarfs: "Die Zwergplaneten", tno: "Jenseits des Neptun", asteroids: "Die Asteroiden", craft: "Die Raumsonden", nebulae: "Die Nebel", clusters: "Die Sternhaufen", galaxies: "Die Galaxien" },
    es: { moons: "Las lunas de {p}", all: "Las lunas de los planetas", planets: "Los planetas, uno a uno", comets: "Los cometas", dwarfs: "Los planetas enanos", tno: "Más allá de Neptuno", asteroids: "Los asteroides", craft: "Las naves espaciales", nebulae: "Las nebulosas", clusters: "Los cúmulos estelares", galaxies: "Las galaxias" },
    fr: { moons: "Les lunes {de}{p}", all: "Les lunes des planètes", planets: "Les planètes, une à une", comets: "Les comètes", dwarfs: "Les planètes naines", tno: "Au-delà de Neptune", asteroids: "Les astéroïdes", craft: "Les sondes spatiales", nebulae: "Les nébuleuses", clusters: "Les amas d’étoiles", galaxies: "Les galaxies" },
    it: { moons: "Le lune di {p}", all: "Le lune dei pianeti", planets: "I pianeti, uno alla volta", comets: "Le comete", dwarfs: "I pianeti nani", tno: "Oltre Nettuno", asteroids: "Gli asteroidi", craft: "Le sonde spaziali", nebulae: "Le nebulose", clusters: "Gli ammassi stellari", galaxies: "Le galassie" },
    zh: { moons: "{p}的卫星", all: "行星的卫星", planets: "逐一造访行星", comets: "彗星", dwarfs: "矮行星", tno: "海王星以外", asteroids: "小行星", craft: "航天器", nebulae: "星云", clusters: "星团", galaxies: "星系" },
    ja: { moons: "{p}の衛星", all: "惑星の衛星", planets: "惑星をひとつずつ", comets: "彗星", dwarfs: "準惑星", tno: "海王星の彼方", asteroids: "小惑星", craft: "探査機", nebulae: "星雲", clusters: "星団", galaxies: "銀河" },
    vi: { moons: "Các mặt trăng của {p}", all: "Các mặt trăng của các hành tinh", planets: "Lần lượt từng hành tinh", comets: "Các sao chổi", dwarfs: "Các hành tinh lùn", tno: "Bên kia Sao Hải Vương", asteroids: "Các tiểu hành tinh", craft: "Các tàu vũ trụ", nebulae: "Các tinh vân", clusters: "Các cụm sao", galaxies: "Các thiên hà" },
    bg: { moons: "Луните на {p}", all: "Луните на планетите", planets: "Планетите, една по една", comets: "Кометите", dwarfs: "Планетите джуджета", tno: "Отвъд Нептун", asteroids: "Астероидите", craft: "Космическите апарати", nebulae: "Мъглявините", clusters: "Звездните купове", galaxies: "Галактиките" },
    pt: { moons: "As luas de {p}", all: "As luas dos planetas", planets: "Os planetas, um a um", comets: "Os cometas", dwarfs: "Os planetas anões", tno: "Além de Netuno", asteroids: "Os asteroides", craft: "As naves espaciais", nebulae: "As nebulosas", clusters: "Os aglomerados estelares", galaxies: "As galáxias" },
    nb: { moons: "Månene til {p}", all: "Planetenes måner", planets: "Planetene, én etter én", comets: "Kometene", dwarfs: "Dvergplanetene", tno: "Bortenfor Neptun", asteroids: "Asteroidene", craft: "Romfartøyene", nebulae: "Tåkene", clusters: "Stjernehopene", galaxies: "Galaksene" },
    nn: { moons: "Månane til {p}", all: "Månane til planetane", planets: "Planetane, éin etter éin", comets: "Kometane", dwarfs: "Dvergplanetane", tno: "Bortanfor Neptun", asteroids: "Asteroidane", craft: "Romfartøya", nebulae: "Tåkene", clusters: "Stjernehopane", galaxies: "Galaksane" }
  };
  const TPW = {
    moons: "moon moons moonlets satellite satellites księżyc księżyce księżyców księżycach księżycami lleuad lleuadau leuadau mond monde monden luna lunas lune lunes lua luas måne måner månar månene månane 卫星 衛星 mặt_trăng луна луни луните спътник спътници спътниците",
    planets: "planets planety planetach planetami planedau planeten planetas planètes pianeti 行星 惑星 hành_tinh планети планетите planeter planetene planetane",
    comets: "comet comets kometa komety komet kometach comed comedau kometen cometa cometas comète comètes comete 彗星 sao_chổi комета комети кометите kometer kometene kometane",
    dwarfs: "dwarf dwarfs karłowate karłowatych karłowata corblaned corblanedau corrblanedau zwergplanet zwergplaneten enano enanos naine naines nano nani 矮行星 準惑星 hành_tinh_lùn джудже джуджета anão anões dvergplanet dvergplaneter dvergplanetar dvergplanetene dvergplanetane",
    tno: "transneptunian trans_neptunian tno tnos kuiper kuipera kuipergürtel kuiperbeltet planetoids plutoids beyond_neptune beyond_uranus transuranian trans_uranian transneptunowe transneptunowych za_neptunem tu_hwnt_i_neifion transneptunische transneptunischen jenseits_des_neptun transneptunianos más_allá_de_neptuno transneptuniens au_delà_de_neptune transnettuniani oltre_nettuno 海王星外 海王星以遠 太陽系外縁 柯伊伯 カイパー ngoài_sao_hải_vương транснептунови отвъд_нептун кайпер transnetunianos além_de_netuno transneptunske bortenfor_neptun bortanfor_neptun",
    asteroids: "asteroid asteroids asteroidy planetoidy asteroidau asteroiden planetoiden asteroide asteroides astéroïde astéroïdes asteroidi 小行星 小惑星 tiểu_hành_tinh астероид астероиди астероидите asteroider asteroidar asteroidene asteroidane",
    craft: "spacecraft probes space_probes sondy statki_kosmiczne llongau_gofod raumsonden raumfahrzeuge sondas naves_espaciales sondes sonde_spaziali 航天器 探测器 探査機 宇宙機 tàu_vũ_trụ космически_апарати сонди romsonder romfartøy romfartøya romfartøyene",
    nebulae: "nebulae nebulas mgławice mgławic mgławicach nifylau nebel nebulosas nébuleuses nebulose 星云 星雲 tinh_vân мъглявини мъглявините tåker tåkene tåkar",
    clusters: "clusters star_clusters gromady gromad gromadach clystyrau sternhaufen cúmulos amas ammassi 星团 星団 cụm_sao звездни_купове купове aglomerados stjernehoper stjernehopene stjernehopar stjernehopane",
    galaxies: "galaxies galaktyki galaktyk galaktykach galaethau galaxien galaxias galassie 星系 銀河 thiên_hà галактики галактиките galáxias galakser galaksene galaksar galaksane"
  };
  const TPX = { fr: ["monde"], it: ["alle"] };
  const TPA = "all every whole full complete entire wszystkie wszystkich wszystkimi każda każdą każdy każdej cały całą pełna pełny pob holl gyfan i_gyd alle allen jede jeden jedes ganze gesamte vollständig vollständige todas todos cada completo completa entero toutes tous chaque complet complète entière tutte tutti ogni intero 所有 全部 每个 每一个 すべて 全て mọi tất_cả toàn_bộ всички всяка всеки цялата hver hvert hele kvar kvart heile";
  const TPS = {
    nebulae: "nebula mgławica mgławicę mgławicy nifwl nebulosa nébuleuse мъглявина tåke tåka",
    clusters: "cluster star_cluster gromada gromadę gromady clwstwr cúmulo ammasso aglomerado купа stjernehop",
    galaxies: "galaxy galaktyka galaktykę galaktyki galaeth galaxie galaxia galassia galáxia галактика galakse"
  };
  const TPD = ["nebulae", "clusters", "galaxies"];
  const TPDL = {
    en: ["the 10 best known", "every one"],
    pl: ["wybór 10", "wszystkie"],
    cy: ["detholiad o 10", "pob un"],
    de: ["Auswahl von 10", "vollständig"],
    es: ["selección de 10", "completo"],
    fr: ["sélection de 10", "au complet"],
    it: ["selezione di 10", "completo"],
    zh: ["精选10个", "全部"],
    ja: ["代表的な10", "すべて"],
    vi: ["10 nổi tiếng nhất", "tất cả"],
    bg: ["избрани 10", "всички"],
    pt: ["seleção de 10", "completo"],
    nb: ["utvalg på 10", "alle"],
    nn: ["utval på 10", "alle"]
  };
  function tourCompose(o, full) {
    const DL = TPDL[LANG] || TPDL.en;
    o.full = !!full;
    o.group = o.gk.map((k) => TPD.includes(k) ? k + (full ? "" : ":best") : k).join(",");
    o.title = o.gk.map((k, i) => TPD.includes(k) ? o.gt[i] + " (" + DL[full ? 1 : 0] + ")" : o.gt[i]).join(" · ");
    return o;
  }
  const RDT = {
    en: "Ride with {c}",
    pl: "W drodze z sondą {c}",
    cy: "Teithio gyda {c}",
    de: "Mit {c} unterwegs",
    es: "Viaje con la {c}",
    fr: "En route avec {c}",
    it: "In viaggio con {c}",
    zh: "与{c}同行",
    ja: "{c}と旅する",
    vi: "Bay cùng {c}",
    bg: "Пътуване с {c}",
    pt: "Viagem com a {c}",
    nb: "Reis med {c}",
    nn: "Reis med {c}"
  };
  const RDN = { zh: ["旅行者1号", "旅行者2号"], ja: ["ボイジャー1号", "ボイジャー2号"], bg: ["Вояджър 1", "Вояджър 2"] };
  const rideName = (k) => {
    const n = RDN[LANG];
    return n ? n[k === "voyager2" ? 1 : 0] : k === "voyager2" ? "Voyager 2" : "Voyager 1";
  };
  const rideTitle = (k) => (RDT[LANG] || RDT.en).replace("{c}", rideName(k));
  const RDRX = new RegExp("(?:(?:^|\\s)(voyager[a-z]*|вояджър[а-я]*)|(" + [nrm("旅行者"), nrm("ボイジャー")].join("|") + "))\\s*(1|2|ii|i|one|two|un|dau|" + nrm("一") + "|" + nrm("二") + ")?(?![a-z0-9а-я])");
  function rideAsk(u) {
    const m0 = u.match(RDRX);
    if (!m0) return null;
    const m = [m0[0], m0[1] || m0[2], m0[3]];
    if (LANG === "fr" && m[1] === "voyager" && !m[2] && !/(?:^|\s)(sonde|sondes|la|les|avec)\s+voyager\s/.test(u)) return null;
    const n = m[2], k = n === "2" || n === "ii" || n === "two" || n === "dau" || n === "二" ? "voyager2" : "voyager1";
    return { ev: "flight", th: "tour", keys: ["tour"], group: "ride:" + k, ride: k, tour: 1, title: rideTitle(k), all: 0, minScene: 0, caps: "caps", mins: 0, loop: false, hold: 1 };
  }
  function tourAsk(u, has) {
    const rd = rideAsk(u);
    if (rd) return rd;
    const words = u.trim().split(" "), skip = TPX[LANG] || [];
    const any = (list) => list.split(" ").some((w) => !skip.includes(w) && has(w));
    const named = (list) => list.split(" ").some((w) => {
      const n = nrm(w);
      if (!/^[a-z]+$/.test(n) || n.length < 4) return has(w);
      return words.some((x) => x === n || x.startsWith(n) && x.length - n.length <= 2);
    });
    const L = TPT[LANG] || TPT.en, N = TPN[LANG] || TPN.en, keys = [], titles = [];
    const fill = (s, id) => {
      const p = N[id] || TPN.en[id];
      return s.replace("{de}", /^[aeiouyàâéèêëîïôûüh]/i.test(p) ? "d’" : "de ").replace("{p}", p);
    };
    const add = (k, t) => {
      keys.push(k);
      titles.push(t);
    };
    if (any(TPW.moons)) {
      const pids = Object.keys(TPL).filter((id) => named(TPL[id]));
      if (pids.length) pids.forEach((id) => add("moons:" + id, fill(L.moons, id)));
      else add("moons:*", L.all);
    }
    const dw = any(TPW.dwarfs), as = any(TPW.asteroids), tn = any(TPW.tno);
    if (any(TPW.planets) && !dw && !as && !tn && !keys.length) add("planets", L.planets);
    if (dw) add("dwarfs", L.dwarfs);
    if (tn) add("tno", L.tno);
    if (as) add("asteroids", L.asteroids);
    const every = any(TPA);
    for (const g of ["comets", "craft", "nebulae", "clusters", "galaxies"]) if (any(TPW[g]) || every && TPS[g] && any(TPS[g])) add(g, L[g]);
    if (!keys.length) return null;
    if (keys.some((k) => TPD.includes(k))) return tourCompose({ ev: "flight", th: "tour", keys: ["tour"], gk: keys, gt: titles, tour: 1, all: 0, minScene: 0, caps: "caps", mins: 0, loop: false, hold: 1 }, every);
    return { ev: "flight", th: "tour", keys: ["tour"], group: keys.join(","), tour: 1, title: titles.join(" · "), all: 0, minScene: 0, caps: "caps", mins: 0, loop: false, hold: 1 };
  }
  const TPP = { en: "Tour", pl: "Wycieczka", cy: "Taith", de: "Tour", es: "Recorrido", fr: "Visite", it: "Giro", zh: "游览", ja: "ツアー", vi: "Tham quan", bg: "Обиколка", pt: "Passeio", nb: "Tur", nn: "Tur" };
  const TPG = {
    en: "tour tours",
    pl: "wycieczka wycieczki wycieczkę wycieczek",
    cy: "taith teithiau",
    de: "tour touren rundgang",
    es: "recorrido recorridos tour",
    fr: "visite visites tour",
    it: "giro giri tour",
    zh: "游览 巡游",
    ja: "ツアー",
    vi: "tham quan chuyến",
    bg: "обиколка обиколки",
    pt: "passeio passeios tour",
    nb: "tur turer",
    nn: "tur turar"
  };
  function tourCatalog() {
    const L = TPT[LANG] || TPT.en, N = TPN[LANG] || TPN.en, DL = TPDL[LANG] || TPDL.en, out2 = [];
    const fill = (s, id) => {
      const p = N[id] || TPN.en[id];
      return s.replace("{de}", /^[aeiouyàâéèêëîïôûüh]/i.test(p) ? "d’" : "de ").replace("{p}", p);
    };
    ["earth", "mars", "jupiter", "saturn", "uranus", "neptune", "pluto"].forEach((id) => out2.push({ key: "moons:" + id, title: fill(L.moons, id) }));
    out2.push({ key: "moons:*", title: L.all });
    ["planets", "dwarfs", "tno", "asteroids", "comets", "craft"].forEach((k) => out2.push({ key: k, title: L[k] }));
    TPD.forEach((k) => out2.push({ key: k + ":best", title: L[k] + " (" + DL[0] + ")" }, { key: k, title: L[k] + " (" + DL[1] + ")" }));
    ["voyager1", "voyager2"].forEach((k) => out2.push({ key: "ride:" + k, title: rideTitle(k), ride: 1 }));
    return out2;
  }
  const tpLabel = (x) => {
    if (x.ride) return x.title;
    const lc = LANG !== "de" && !/^(zh|ja)$/.test(LANG), t = lc ? x.title.charAt(0).toLowerCase() + x.title.slice(1) : x.title;
    return (TPP[LANG] || TPP.en) + (LANG === "zh" || LANG === "ja" ? "：" : /:/.test(t) ? " · " : ": ") + t;
  };
  MOTS.tourCatalog = () => tourCatalog();
  MOTS.tourSearch = (q) => {
    const u = " " + nrm(q) + " ";
    if (u.trim().length < 2) return [];
    const has = (w) => {
      w = nrm(w);
      return !!w && (/^[\x00-\x7f]+$/.test(w) ? u.includes(" " + w + " ") || LANG === "cy" && w.length >= 7 && u.includes(w.slice(2) + " ") : u.includes(w));
    };
    const cat = tourCatalog().map((x) => ({ key: x.key, label: tpLabel(x) })), out2 = [], add = (k) => {
      const x = cat.find((y) => y.key === k);
      if (x && !out2.includes(x)) out2.push(x);
    };
    const gen = new Set(nrm((TPG[LANG] || "") + " " + TPG.en).split(" ")), qw = u.trim().split(" ");
    if (qw.every((w) => gen.has(w))) return cat;
    let o = null;
    try {
      o = tourAsk(u, has);
    } catch (e) {
    }
    if (o) {
      if (o.ride) {
        const m = u.match(RDRX);
        if (m && m[3]) add(o.group);
        else {
          add("ride:voyager1");
          add("ride:voyager2");
        }
      } else for (const k of o.gk || o.group.split(",")) {
        const g = k.replace(/:best$/, "");
        if (TPD.includes(g)) {
          if (o.full) {
            add(g);
            add(g + ":best");
          } else {
            add(g + ":best");
            add(g);
          }
        } else add(k);
      }
    }
    const rest = qw.filter((w) => !gen.has(w)).join(" ");
    if (rest.length >= 3 || /[\u3040-\u30ff\u3400-\u9fff]/.test(rest) && rest.length >= 2) cat.forEach((x) => {
      if (nrm(x.label).includes(rest)) add(x.key);
    });
    return out2;
  };
  function ask(text) {
    const raw = String(text || "").toLowerCase(), u = " " + nrm(text) + " ";
    if (u.trim().length < 2) return null;
    const has = (w) => {
      w = nrm(w);
      return !!w && (/^[\x00-\x7f]+$/.test(w) ? u.includes(" " + w + " ") || LANG === "cy" && w.length >= 7 && u.includes(w.slice(2) + " ") : u.includes(w));
    };
    const sc = {};
    for (const t in EVOF) {
      let n = 0;
      for (const w of KW[t].split(" ")) if (w && has(w)) n += 1;
      for (const w of nrm(gt("th." + t)).split(" ")) if (w.length >= 4 && has(w)) n += 0.5;
      sc[t] = n;
    }
    const evs = {};
    for (const e in GD) {
      let n = 0;
      for (const w of nrm(gt("ev." + e + ".0")).split(" ")) if (w.length >= 4 && has(w)) n += 1;
      evs[e] = n;
    }
    if (sc.solar && sc.deep) {
      sc.allflight = sc.solar + sc.deep + 0.5;
    }
    if (evs.flight && !sc.solar && !sc.deep) sc.allflight = 0.6;
    if (evs.dance || has("dance") || has("dancing")) {
      for (const t in GD.dance.th) if (sc[t]) sc[t] += 0.5;
    }
    const named = [];
    const tt = MOTS.app && MOTS.app.tt || {};
    for (const k in NAMES) {
      const n = NAMES[k];
      if ((k === "part" ? raw.includes("pärt") || has("arvo") : has(n.split(" ").pop())) && !(k === "glass" && !has("philip") && !sc.avant && !evs.dance)) named.push(k);
    }
    for (const k in NAMEW) if (!named.includes(k) && (k !== "welsh" || worldHeavens().includes("welsh")) && NAMEW[k].split(" ").some((w) => has(w))) named.push(k);
    for (const k of namedHeavens(u)) if (!named.includes(k)) named.push(k);
    const named0 = named.length;
    const wh = worldHeavens(), offW = (k) => (WORLDROW.includes(k) || QUIETROW.includes(k)) && !wh.includes(k);
    const nw = {};
    for (const k in tt) {
      const n = tt[k] && tt[k].name;
      if (n) new Set(nrm(n).split(" ")).forEach((w) => {
        nw[w] = (nw[w] || 0) + 1;
      });
    }
    for (const k in tt) {
      const n = tt[k] && tt[k].name;
      if (n && !named.includes(k) && !offW(k) && nrm(n).split(" ").some((w) => w.length >= 4 && nw[w] < 2 && has(w))) named.push(k);
    }
    const calmW = /\b(quiet|restful|calm|meditat\w*|relax\w*|sleep|gentle|peaceful|soothing)\b/.test(u) || ["tawel", "llonydd", "myfyrdod", "cichy", "cicha", "cisi", "spokojn", "medytac", "ruhig", "stille", "sereno", "tranquil", "calme", "paisible", "quieto", "quieti", "静か", "安静", "宁静", "yen tinh", "тих", "спокой", "rolig", "meditasjon", "meditasjon"].some((w) => u.includes(nrm(w)));
    if (calmW) {
      for (const t of ["quietth", "quietcomp", "quietmix"]) sc[t] += 0.5;
      if (has("thinkers") || has("philosophers")) sc.quietth += 1;
      if (has("composers") || has("music")) sc.quietcomp += 1;
      if (sc.quietth > 1 && sc.quietcomp > 1) sc.quietmix += 2;
    }
    if (!named0 && !calmW && !has("dance") && !has("dancing") && !Object.keys(GD.dance.th).some((t) => KW[t].split(" ").some((w) => w && has(w)))) {
      const tr = tourAsk(u, has);
      if (tr) return tr;
    }
    let best = null;
    for (const t in sc) if (sc[t] > 0 && (!best || sc[t] > sc[best])) best = t;
    const o = {};
    let m;
    if (/all night|non ?stop|loop|forever|until i stop|keep going|repeat/.test(u)) o.loop = true;
    else if (m = u.match(/(\d+(?:[.,]\d+)?)\s*(h|hr|hrs|hour|hours|godz\w*|awr|oriau|stunde\w*|heures?|ore|ora|horas?|час\w*|gio|時間|小时|timer?|time)\b/)) o.mins = Math.round(parseFloat(m[1].replace(",", ".")) * 60);
    else if (m = u.match(/(\d+)\s*(m|min|mins|minutes?|minut\w*|munud\w*|minuten|minutos|minuti|минут\w*|phut|分)/)) o.mins = +m[1];
    else if (/half an hour/.test(u)) o.mins = 30;
    else if (/an hour|one hour/.test(u)) o.mins = 60;
    if (/music only|no words|without words|no captions|no text|instrumental/.test(u)) o.caps = "none";
    else if (/narrat|spoken|read (it|aloud)|voice ?over/.test(u)) o.caps = "narr";
    else if (/captions?|subtitles?/.test(u)) o.caps = "caps";
    const namedH = named.some((k) => WORLDROW.includes(k) || QUIETROW.includes(k));
    if (named.length >= 2 || named.length && (!best || sc[best] < (namedH ? 2.5 : 1.5))) {
      const order = showOn() ? MOTS.show.full.map((x) => x.th || x.dance || x.c) : [];
      named.sort((a, b) => order.indexOf(a) - order.indexOf(b));
      if (calmW) {
        const q = named.map((k) => k.startsWith("dance:") ? k : GD.talk.th.thinkers.includes(k) ? "med:th:" + k : "dance:" + (k === "bach" ? "baroque" : k));
        const p2 = progFor("calm", "quietmix", o);
        p2.th = "mine";
        p2.title = gt("th.mine");
        p2.keys = q;
        return p2;
      }
      const ev = named.every((k) => k.startsWith("dance:") || GD.dance.th.alldance.includes(k)) ? "dance" : named.every((k) => GD.talk.th.thinkers.includes(k)) ? "talk" : "whole";
      const card = ev === "dance" ? "ch4" : ev === "talk" ? "ch2" : null;
      const p = progFor(ev === "whole" ? "talk" : ev, ev === "dance" ? "alldance" : "thinkers", o);
      p.ev = ev === "whole" ? "talk" : ev;
      p.th = "mine";
      p.title = gt("th.mine");
      p.keys = (card ? [card] : []).concat(named);
      p.all = 0;
      return p;
    }
    if (!best) {
      let e = null;
      for (const x in evs) if (evs[x] && (!e || evs[x] > evs[e])) e = x;
      if (!e) return null;
      best = Object.keys(GD[e].th).pop();
    }
    return progFor(EVOF[best], best, o);
  }
  const GCSS = document.createElement("style");
  GCSS.textContent = "\n#stPanel.guide{width:min(40em,calc(100% - 32px));z-index:9400}\n#stPanel.guide .tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(13em,1fr));gap:.5em}\n#stPanel.guide .tile{appearance:none;text-align:left;border:1px solid #3a4068;background:#191d36;color:#e9e1cc;border-radius:10px;padding:.7em .85em;font:inherit;cursor:pointer;min-height:56px}\n#stPanel.guide .tile b{display:block;color:#e9d093;font-weight:600}#stPanel.guide .tile span{display:block;font-size:.85em;opacity:.78;margin-top:.15em}\n#stPanel.guide .tile:hover,#stPanel.guide .tile:focus-visible{border-color:#c9984f;outline:none}\n#stPanel.guide .ask{display:flex;gap:.4em;margin-top:.3em}#stPanel.guide .ask input{flex:1;min-width:0;background:#0d1020;color:#e9e1cc;border:1px solid #3a4068;border-radius:8px;padding:.55em .7em;font:inherit;min-height:44px}\n#stPanel.guide .go{appearance:none;border:0;background:linear-gradient(180deg,#d7a75d,#a87a37);color:#1a1206;font:inherit;font-weight:700;border-radius:999px;padding:.7em 1.3em;min-height:48px;cursor:pointer}\n#stPanel.guide .lnk{appearance:none;border:0;background:none;color:#aea791;text-decoration:underline;font:inherit;font-size:.9em;cursor:pointer;padding:.4em 0;min-height:44px;text-align:left}\n#stPanel.guide .msg{color:#e9b3a0;font-size:.9em;margin:.35em 0 0}#stPanel.guide .rec{font-size:.9em;opacity:.85;margin:.2em 0 .6em}\n#stPanel .sup{border-top:1px solid #3a4068;margin-top:1em;padding-top:.6em}#stPanel .sup .n b{color:#e9d093;font-weight:600}#stPanel .sup .b b{font-weight:600}\n#stPanel.guide .row{display:flex;flex-wrap:wrap;gap:.5em;align-items:center;justify-content:space-between;margin-top:1em}";
  document.head.appendChild(GCSS);
  const SRc = window.SpeechRecognition || window.webkitSpeechRecognition;
  const SRL = { en: "en-GB", pl: "pl-PL", cy: "cy-GB", de: "de-DE", es: "es-ES", fr: "fr-FR", it: "it-IT", ja: "ja-JP", zh: "zh-CN", vi: "vi-VN", bg: "bg-BG", pt: "pt-BR", nb: "nb-NO", nn: "nn-NO" };
  let GS = { step: 1, ev: null, th: null, o: null }, cdT = null;
  function guide(st) {
    clearInterval(cdT);
    let p = document.getElementById("stPanel"), fresh = false;
    if (p && !p.classList.contains("guide")) {
      p.remove();
      p = null;
    }
    if (st) GS = Object.assign({ step: 1, ev: null, th: null, o: null }, st);
    if (!p) {
      fresh = true;
      p = document.createElement("div");
      p.id = "stPanel";
      p.className = "guide";
      p.setAttribute("role", "dialog");
      p.setAttribute("aria-label", T.title);
    }
    const foot = '<div class="row"><button type="button" class="lnk x-expert" data-a="adv">'.concat(gesc(gt("advanced")), '</button><button type="button" class="b" data-a="x">').concat(gesc(gt("close")), "</button></div>");
    let h = "<h2>".concat(gesc(T.title), "</h2>");
    if (GS.step === 1) {
      let last = null;
      try {
        last = JSON.parse(LS.get("mots.guide.last") || "null");
      } catch (e) {
      }
      h += "<h3>".concat(gesc(gt("q1")), "</h3>") + (last && last.th && GD[last.ev] ? '<p class="rec"><button type="button" class="lnk" data-a="again">↻ '.concat(gesc(gt("again")), ": ").concat(gesc(last.title = last.tour ? last.title : gt("th." + last.th)), "</button></p>") : "") + '<div class="tiles">'.concat(Object.keys(GD).map((e) => '<button type="button" class="tile" data-ev="'.concat(e, '"><b>').concat(gesc(gt("ev." + e + ".0")), "</b><span>").concat(gesc(gt("ev." + e + ".1")), "</span></button>")).join(""), "</div>\n      <h3>").concat(gesc(gt("ask")), '</h3><form class="ask"><input type="text" enterkeyhint="go" aria-label="').concat(gesc(gt("ask")), '" placeholder="').concat(gesc(gt("askPh")), '">').concat(SRc ? '<button type="button" class="b" data-a="mic" title="'.concat(gesc(gt("mic")), '" aria-label="').concat(gesc(gt("mic")), '">🎤</button>') : "", '<button type="submit" class="b">').concat(gesc(gt("askGo")), '</button></form><p class="msg" hidden></p>') + supLine() + foot;
      p.innerHTML = h;
      supWire(p);
      p.querySelectorAll("[data-ev]").forEach((b) => b.onclick = () => {
        const e = b.dataset.ev, ts2 = Object.keys(GD[e].th);
        if (ts2.length === 1) guide({ step: 3, ev: e, th: ts2[0], o: progFor(e, ts2[0]) });
        else guide({ step: 2, ev: e });
      });
      const ag = p.querySelector("[data-a=again]");
      if (ag) ag.onclick = () => guide({ step: 3, ev: last.ev, th: last.th, o: last });
      const inp = p.querySelector(".ask input"), msg2 = p.querySelector(".msg");
      const tryAsk = (t) => {
        const o = ask(t);
        if (o) guide({ step: 3, ev: o.ev, th: o.th, o, heard: t });
        else {
          msg2.textContent = gt("notFound");
          msg2.hidden = false;
        }
      };
      p.querySelector(".ask").onsubmit = (e) => {
        e.preventDefault();
        tryAsk(inp.value);
      };
      const mic = p.querySelector("[data-a=mic]");
      if (mic) mic.onclick = () => {
        try {
          const r = new SRc();
          r.lang = SRL[LANG] || "en-GB";
          r.interimResults = false;
          r.maxAlternatives = 1;
          mic.disabled = true;
          r.onresult = (e) => {
            const t = e.results[0][0].transcript;
            inp.value = t;
            tryAsk(t);
          };
          r.onend = () => {
            mic.disabled = false;
          };
          r.onerror = () => {
            mic.disabled = false;
          };
          r.start();
        } catch (e) {
          mic.disabled = false;
        }
      };
    } else if (GS.step === 2) {
      const ts2 = Object.keys(GD[GS.ev].th);
      h += "<h3>".concat(gesc(gt("ev." + GS.ev + ".0")), " · ").concat(gesc(gt("q2")), '</h3><div class="tiles">').concat(ts2.map((t) => '<button type="button" class="tile" data-th="'.concat(t, '"><b>').concat(gesc(gt("th." + t)), "</b></button>")).join(""), '</div>\n      <div class="row"><button type="button" class="b" data-a="back">← ').concat(gesc(gt("back")), "</button></div>") + foot;
      p.innerHTML = h;
      p.querySelectorAll("[data-th]").forEach((b) => b.onclick = () => guide({ step: 3, ev: GS.ev, th: b.dataset.th, o: progFor(GS.ev, b.dataset.th) }));
    } else {
      const o = GS.o, nat = o.hold ? 0 : natMin(Object.assign({}, o, { loop: false, mins: 0 }));
      if (!o.out) o.out = mode === "stereo" || mode === "pa" || mode === "5.1" ? mode : "pa";
      const lv2 = o.loop ? "loop" : o.mins ? String(o.mins) : "as";
      const LEN = [["as", nat ? gt("asN", { n: nat }) : gt("as")], ["20", gt("m20")], ["45", gt("m45")], ["90", gt("m90")], ["loop", gt("loop")]];
      if (o.hold) LEN.splice(1);
      const RIDE = o.ride ? ["voyager1", "voyager2"].map((k) => [k, rideName(k)]) : null;
      const DEEP = o.gk && o.gk.some((k) => TPD.includes(k)) ? [["best", (TPDL[LANG] || TPDL.en)[0]], ["all", (TPDL[LANG] || TPDL.en)[1]]] : null;
      if (o.mins && !["20", "45", "90"].includes(String(o.mins))) LEN.splice(1, 0, [String(o.mins), o.mins + " min"]);
      const seg = (id, list, cur) => '<div class="seg" id="'.concat(id, '">').concat(list.map(([v, l]) => '<button type="button" data-v="'.concat(v, '" aria-pressed="').concat(v === cur, '">').concat(gesc(l), "</button>")).join(""), "</div>");
      h += (GS.heard ? '<p class="rec">'.concat(gesc(gt("heard", { t: GS.heard })), "</p>") : "") + '<h3 class="rdt">'.concat(gesc(gt("ev." + o.ev + ".0")), " · ").concat(gesc(o.title), "</h3>\n      ").concat(RIDE ? seg("gRide", RIDE, o.ride) : "").concat(DEEP ? seg("gDeep", DEEP, o.full ? "all" : "best") : "", "<h3>").concat(gesc(gt("len")), "</h3>").concat(seg("gLen", LEN, lv2), "\n      <h3>").concat(gesc(gt("out")), "</h3>").concat(seg("gOut", [["pa", T.pa], ["stereo", T.stereo], ["hrtf", T.hrtf]].concat(mode === "5.1" ? [["5.1", "5.1"]] : []), o.out), "\n      <h3>").concat(gesc(gt("words")), "</h3>").concat(seg("gWords", [["narr", gt("narr")], ["caps", gt("caps")], ["none", gt("none")]], o.caps), "\n      ").concat(out ? '<p class="rec">'.concat(gesc(gt("lights")), "</p>") : "", '\n      <div class="row"><button type="button" class="b" data-a="back">← ').concat(gesc(gt("back")), '</button><button type="button" class="go" data-a="go">▶ ').concat(gesc(gt("start")), '</button></div>\n      <p class="msg" id="gSoon" hidden></p>') + foot;
      p.innerHTML = h;
      const pick = (id, f2) => p.querySelectorAll("#" + id + " button").forEach((b) => b.onclick = () => {
        clearInterval(cdT);
        const s = p.querySelector("#gSoon");
        if (s) s.hidden = true;
        p.querySelectorAll("#" + id + " button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        f2(b.dataset.v);
      });
      if (DEEP) pick("gDeep", (v) => {
        tourCompose(o, v === "all");
        const h2 = p.querySelector("h3.rdt");
        if (h2) h2.textContent = gt("ev." + o.ev + ".0") + " · " + o.title;
      });
      if (RIDE) pick("gRide", (v) => {
        o.ride = v;
        o.group = "ride:" + v;
        o.title = rideTitle(v);
        const h2 = p.querySelector("h3.rdt");
        if (h2) h2.textContent = gt("ev." + o.ev + ".0") + " · " + o.title;
      });
      pick("gLen", (v) => {
        o.loop = v === "loop";
        o.mins = v === "as" || v === "loop" ? 0 : +v;
      });
      pick("gOut", (v) => {
        o.out = v;
      });
      pick("gWords", (v) => {
        o.caps = v;
      });
      p.querySelector("[data-a=go]").onclick = () => launch(o);
      if (GS.auto) {
        let n = 8;
        const s = p.querySelector("#gSoon");
        const show = () => {
          s.innerHTML = gesc(gt("soon", { n })) + ' <button type="button" class="lnk">'.concat(gesc(gt("cancel")), "</button>");
          s.hidden = false;
          s.querySelector("button").onclick = () => {
            clearInterval(cdT);
            s.hidden = true;
          };
        };
        show();
        cdT = setInterval(() => {
          if (!document.body.contains(p)) {
            clearInterval(cdT);
            return;
          }
          if (--n <= 0) {
            clearInterval(cdT);
            launch(o);
          } else show();
        }, 1e3);
      }
    }
    const bk = p.querySelector("[data-a=back]");
    if (bk) bk.onclick = () => guide(GS.step === 3 && Object.keys(GD[GS.ev].th).length > 1 && GS.th !== "mine" ? { step: 2, ev: GS.ev } : { step: 1 });
    p.querySelector("[data-a=adv]").onclick = () => {
      clearInterval(cdT);
      openAdvanced(true);
    };
    p.querySelector("[data-a=x]").onclick = () => {
      clearInterval(cdT);
      p.remove();
    };
    if (fresh) document.body.appendChild(p);
    else p.scrollTop = 0;
    const f = p.querySelector(".go") || p.querySelector(".tile") || p.querySelector(".b");
    if (f) try {
      f.focus({ preventScroll: true });
    } catch (e) {
    }
  }
  MOTS.stageAsk = (text, opt = {}) => {
    const o = ask(text);
    if (!o) return null;
    if (MOTS.stageLocked() && !SUP.free && SS.get("mots.prog.ok") !== "1") {
      openPanel();
      return "→ " + T.stage;
    }
    guide({ step: 3, ev: o.ev, th: o.th, o, heard: text, auto: !!opt.voice });
    return "→ " + o.title;
  };
  MOTS.stageGuide = () => openPanel();
  MOTS.stageFind = (text) => ask(text);
  function openPanel() {
    const p = document.getElementById("stPanel");
    if (p) {
      clearInterval(cdT);
      p.remove();
      return;
    }
    if (MOTS.stageLocked() && !SUP.free) {
      sellable().then((ok) => {
        if (ok && MOTS.stageLocked()) supportPanel();
        else {
          SUP.free = true;
          openPanel();
        }
      });
      return;
    }
    guide({ step: 1 });
  }
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const p = document.getElementById("stPanel");
      if (p) p.remove();
    }
  });
  const rec = document.getElementById("recBtn");
  if (rec) {
    const b = document.createElement("button");
    b.type = "button";
    b.id = "stageBtn";
    b.className = rec.className.replace(/\brec\b/, "").trim();
    b.textContent = T.stage;
    b.setAttribute("aria-haspopup", "dialog");
    b.onclick = openPanel;
    rec.insertAdjacentElement("afterend", b);
    {
      const cs = getComputedStyle(rec);
      ["border", "borderRadius", "padding", "font", "color", "background", "letterSpacing", "textTransform", "minHeight", "lineHeight"].forEach((k) => b.style[k] = cs[k]);
    }
  }
  if (LS.get("mots.midiOut") && navigator.permissions && navigator.requestMIDIAccess) navigator.permissions.query({ name: "midi" }).then((s) => {
    if (s.state === "granted") connectMIDI();
  }).catch(() => {
  });
  {
    let refresh = function() {
      if (busy) return;
      busy = true;
      try {
        RULES.forEach(([sel, f]) => document.querySelectorAll(sel).forEach((el) => {
          let w = "";
          try {
            w = f(el) || "";
          } catch (e) {
          }
          set(el, w);
        }));
        NOTES.forEach(([id, sel, at, named]) => {
          const els = [...document.querySelectorAll(sel)].filter((e) => e.hasAttribute("data-na"));
          const after = at();
          const old = document.getElementById(id);
          if (!els.length || !after) {
            if (old) old.remove();
            return;
          }
          const by = /* @__PURE__ */ new Map();
          els.forEach((e) => {
            const w = e.getAttribute("data-na");
            if (!by.has(w)) by.set(w, []);
            by.get(w).push(e.textContent.replace(/\s+/g, " ").trim());
          });
          const esc2 = (x) => String(x).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
          let h = [...by].map(([w, ns]) => (named ? "<b>" + esc2(ns.join(LANG === "zh" || LANG === "ja" ? "、" : ", ")) + "</b>" + (LANG === "zh" || LANG === "ja" ? "：" : ": ") : "") + esc2(w)).join("<br>");
          if (id === "naQ") h += '<br><button type="button" class="mots-again">' + esc2(NA.again) + "</button>";
          const n = noteOf2(id, after);
          if (n.innerHTML !== h) {
            n.innerHTML = h;
            const a = n.querySelector(".mots-again");
            if (a) a.onclick = () => MOTS.qcap.again();
          }
        });
        {
          const r = document.getElementById("stProj"), old = document.getElementById("naFs");
          if (r && !CAN.fs()) {
            const row = r.closest(".row") || r;
            if (!old) {
              const n = document.createElement("p");
              n.id = "naFs";
              n.className = "mots-na-note";
              n.textContent = NA.fs;
              row.insertAdjacentElement("beforebegin", n);
            }
          } else if (old) old.remove();
        }
      } finally {
        busy = false;
      }
    };
    const NAT = {
      en: { rec: "This browser can’t record sound", ring: "This browser can’t capture sound", midi: "No Web MIDI in this browser", midiDen: "MIDI permission was refused", s51: "Needs a 6-channel output; this device has {n}", mic: "No microphone access in this browser", fs: "Full screen isn’t available here: the view fills the window instead.", d3: "3D needs Standard or High quality", voice: "No speech voice for this language on this device", heavyP: "Too heavy for this phone (measured)", heavyD: "Too heavy for this device (measured)", again: "Measure again" },
      pl: { rec: "Ta przeglądarka nie nagrywa dźwięku", ring: "Ta przeglądarka nie może przechwycić dźwięku", midi: "Brak Web MIDI w tej przeglądarce", midiDen: "Odmówiono dostępu do MIDI", s51: "Wymaga wyjścia 6-kanałowego; to urządzenie ma {n}", mic: "Brak dostępu do mikrofonu w tej przeglądarce", fs: "Pełny ekran nie jest tu dostępny: widok wypełnia okno.", d3: "Dźwięk 3D wymaga jakości Standardowej lub Wysokiej", voice: "Brak głosu mowy dla tego języka na tym urządzeniu", heavyP: "Za ciężkie dla tego telefonu (zmierzone)", heavyD: "Za ciężkie dla tego urządzenia (zmierzone)", again: "Zmierz ponownie" },
      cy: { rec: "Ni all y porwr hwn recordio sain", ring: "Ni all y porwr hwn gipio sain", midi: "Dim Web MIDI yn y porwr hwn", midiDen: "Gwrthodwyd caniatâd MIDI", s51: "Angen allbwn 6 sianel; mae gan y ddyfais hon {n}", mic: "Dim mynediad at feicroffon yn y porwr hwn", fs: "Does dim sgrin lawn yma: mae’r olwg yn llenwi’r ffenestr yn lle hynny.", d3: "Mae 3D angen ansawdd Safonol neu Uchel", voice: "Dim llais llefaru i’r iaith hon ar y ddyfais hon", heavyP: "Rhy drwm i’r ffôn hwn (wedi’i fesur)", heavyD: "Rhy drwm i’r ddyfais hon (wedi’i fesur)", again: "Mesur eto" },
      de: { rec: "Dieser Browser kann keinen Ton aufnehmen", ring: "Dieser Browser kann keinen Ton mitschneiden", midi: "Kein Web MIDI in diesem Browser", midiDen: "MIDI-Zugriff wurde verweigert", s51: "Braucht einen 6-Kanal-Ausgang; dieses Gerät hat {n}", mic: "Kein Mikrofonzugriff in diesem Browser", fs: "Vollbild ist hier nicht verfügbar: Die Ansicht füllt stattdessen das Fenster.", d3: "3D braucht die Qualität Standard oder Hoch", voice: "Keine Sprachstimme für diese Sprache auf diesem Gerät", heavyP: "Zu schwer für dieses Telefon (gemessen)", heavyD: "Zu schwer für dieses Gerät (gemessen)", again: "Erneut messen" },
      es: { rec: "Este navegador no puede grabar sonido", ring: "Este navegador no puede capturar sonido", midi: "Este navegador no tiene Web MIDI", midiDen: "Se denegó el permiso de MIDI", s51: "Necesita una salida de 6 canales; este dispositivo tiene {n}", mic: "Este navegador no da acceso al micrófono", fs: "La pantalla completa no está disponible aquí: la vista llena la ventana.", d3: "El 3D necesita calidad Estándar o Alta", voice: "No hay voz de lectura para este idioma en este dispositivo", heavyP: "Demasiado pesado para este teléfono (medido)", heavyD: "Demasiado pesado para este dispositivo (medido)", again: "Medir de nuevo" },
      fr: { rec: "Ce navigateur ne peut pas enregistrer le son", ring: "Ce navigateur ne peut pas capturer le son", midi: "Pas de Web MIDI dans ce navigateur", midiDen: "L’accès MIDI a été refusé", s51: "Il faut une sortie 6 canaux ; cet appareil en a {n}", mic: "Pas d’accès au micro dans ce navigateur", fs: "Le plein écran n’est pas disponible ici : la vue remplit la fenêtre.", d3: "La 3D demande la qualité Standard ou Haute", voice: "Aucune voix de synthèse pour cette langue sur cet appareil", heavyP: "Trop lourd pour ce téléphone (mesuré)", heavyD: "Trop lourd pour cet appareil (mesuré)", again: "Mesurer à nouveau" },
      it: { rec: "Questo browser non può registrare il suono", ring: "Questo browser non può catturare il suono", midi: "Nessun Web MIDI in questo browser", midiDen: "Il permesso MIDI è stato negato", s51: "Serve un’uscita a 6 canali; questo dispositivo ne ha {n}", mic: "Nessun accesso al microfono in questo browser", fs: "Lo schermo intero non è disponibile qui: la vista riempie la finestra.", d3: "Il 3D richiede la qualità Standard o Alta", voice: "Nessuna voce di sintesi per questa lingua su questo dispositivo", heavyP: "Troppo pesante per questo telefono (misurato)", heavyD: "Troppo pesante per questo dispositivo (misurato)", again: "Misura di nuovo" },
      zh: { rec: "此浏览器无法录音", ring: "此浏览器无法截取声音", midi: "此浏览器不支持 Web MIDI", midiDen: "MIDI 权限被拒绝", s51: "需要 6 声道输出；此设备只有 {n} 个", mic: "此浏览器无法使用麦克风", fs: "此处无法全屏：视图会填满窗口。", d3: "3D 需要“标准”或“高”音质", voice: "此设备上没有该语言的语音", heavyP: "对这部手机负担过重（已测量）", heavyD: "对此设备负担过重（已测量）", again: "重新测量" },
      ja: { rec: "このブラウザーでは録音できません", ring: "このブラウザーでは音を取り込めません", midi: "このブラウザーには Web MIDI がありません", midiDen: "MIDI の使用が拒否されました", s51: "6 チャンネル出力が必要です（この端末は {n}）", mic: "このブラウザーではマイクを使えません", fs: "ここでは全画面にできません。表示はウィンドウいっぱいに広がります。", d3: "3D には「標準」か「高」の音質が必要です", voice: "この端末にはこの言語の音声がありません", heavyP: "このスマートフォンには重すぎます（測定済み）", heavyD: "この端末には重すぎます（測定済み）", again: "もう一度測定" },
      vi: { rec: "Trình duyệt này không ghi âm được", ring: "Trình duyệt này không thu được âm thanh", midi: "Trình duyệt này không có Web MIDI", midiDen: "Quyền MIDI đã bị từ chối", s51: "Cần đầu ra 6 kênh; thiết bị này có {n}", mic: "Trình duyệt này không truy cập được micrô", fs: "Không có chế độ toàn màn hình ở đây: khung nhìn sẽ lấp đầy cửa sổ.", d3: "3D cần chất lượng Chuẩn hoặc Cao", voice: "Thiết bị này không có giọng đọc cho ngôn ngữ này", heavyP: "Quá nặng cho điện thoại này (đã đo)", heavyD: "Quá nặng cho thiết bị này (đã đo)", again: "Đo lại" },
      bg: { rec: "Този браузър не може да записва звук", ring: "Този браузър не може да улови звука", midi: "Няма Web MIDI в този браузър", midiDen: "Достъпът до MIDI беше отказан", s51: "Нужен е 6-канален изход; това устройство има {n}", mic: "Няма достъп до микрофона в този браузър", fs: "Цял екран не е достъпен тук: изгледът запълва прозореца.", d3: "3D изисква качество Стандартен или Висок", voice: "Няма глас за този език на това устройство", heavyP: "Твърде тежко за този телефон (измерено)", heavyD: "Твърде тежко за това устройство (измерено)", again: "Измери отново" },
      pt: { rec: "Este navegador não consegue gravar som", ring: "Este navegador não consegue capturar som", midi: "Este navegador não tem Web MIDI", midiDen: "A permissão de MIDI foi negada", s51: "Precisa de uma saída de 6 canais; este aparelho tem {n}", mic: "Este navegador não dá acesso ao microfone", fs: "Tela cheia não está disponível aqui: a visão ocupa a janela.", d3: "O 3D precisa da qualidade Padrão ou Alta", voice: "Não há voz de leitura para este idioma neste aparelho", heavyP: "Pesado demais para este celular (medido)", heavyD: "Pesado demais para este aparelho (medido)", again: "Medir de novo" },
      nn: { rec: "Denne nettlesaren kan ikkje ta opp lyd", ring: "Denne nettlesaren kan ikkje fange lyd", midi: "Ingen Web MIDI i denne nettlesaren", midiDen: "MIDI-løyvet vart avslått", s51: "Treng ein 6-kanals utgang; denne eininga har {n}", mic: "Ingen mikrofontilgang i denne nettlesaren", fs: "Fullskjerm er ikkje tilgjengeleg her: visinga fyller vindauget i staden.", d3: "3D krev kvaliteten Standard eller Høg", voice: "Ingen talestemme for dette språket på denne eininga", heavyP: "For tungt for denne telefonen (målt)", heavyD: "For tungt for denne eininga (målt)", again: "Mål på nytt" },
      nb: { rec: "Denne nettleseren kan ikke ta opp lyd", ring: "Denne nettleseren kan ikke fange lyd", midi: "Ingen Web MIDI i denne nettleseren", midiDen: "MIDI-tillatelsen ble avslått", s51: "Trenger en 6-kanals utgang; denne enheten har {n}", mic: "Ingen mikrofontilgang i denne nettleseren", fs: "Fullskjerm er ikke tilgjengelig her: visningen fyller vinduet i stedet.", d3: "3D krever kvaliteten Standard eller Høy", voice: "Ingen talestemme for dette språket på denne enheten", heavyP: "For tungt for denne telefonen (målt)", heavyD: "For tungt for denne enheten (målt)", again: "Mål på nytt" }
    };
    const NA = NAT[LANG] || NAT.en, heavy = () => LOWP ? NA.heavyP : NA.heavyD;
    const AC = window.AudioContext || window.webkitAudioContext, ACP = AC ? AC.prototype : {};
    const CAN = {
      rec: () => {
        const M2 = window.MediaRecorder;
        if (!M2 || !ACP.createMediaStreamDestination) return false;
        if (typeof M2.isTypeSupported !== "function") return true;
        return ["audio/mp4", "audio/webm", "audio/ogg", "audio/webm;codecs=opus", "audio/ogg;codecs=opus"].some((t) => {
          try {
            return M2.isTypeSupported(t);
          } catch (e) {
            return false;
          }
        });
      },
      ring: () => !!AC && (!!(window.AudioWorkletNode && "audioWorklet" in ACP) || !!ACP.createScriptProcessor),
      midi: () => !!navigator.requestMIDIAccess,
      mic: () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia),
      fs: () => !!document.documentElement.requestFullscreen
    };
    let VOK = true;
    const vCheck = () => {
      let n = 0;
      try {
        const S = window.speechSynthesis;
        n = S ? (S.getVoices() || []).filter((v) => String(v.lang || "").toLowerCase().replace("_", "-").slice(0, 2) === LANG).length : 0;
      } catch (e) {
      }
      if (n) {
        if (!VOK) {
          VOK = true;
          refresh();
        }
        return;
      }
      if (vCheck.f) return;
      vCheck.f = 1;
      try {
        fetch((LANG === "en" ? "" : "../") + "voice/manifest.json").then((r) => r.ok ? r.json() : null).then((m) => {
          if (!m) return;
          const ok = !!(m[LANG] && Object.keys(m[LANG]).length);
          if (ok !== VOK) {
            VOK = ok;
            refresh();
          }
        }).catch(() => {
        });
      } catch (e) {
      }
    };
    try {
      if (window.speechSynthesis && speechSynthesis.addEventListener) speechSynthesis.addEventListener("voiceschanged", vCheck);
    } catch (e) {
    }
    setTimeout(vCheck, window.speechSynthesis ? 2500 : 0);
    try {
      if (navigator.permissions && navigator.requestMIDIAccess) navigator.permissions.query({ name: "midi" }).then((s) => {
        const f = () => {
          const d = s.state === "denied";
          if (d !== MIDI_DENIED) {
            MIDI_DENIED = d;
            refresh();
          }
        };
        f();
        s.onchange = f;
      }).catch(() => {
      });
    } catch (e) {
    }
    const fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);
    const lo = () => quality === "eco" || quality === "min";
    const RULES = [
      ["#recBtn", () => CAN.rec() ? "" : NA.rec],
      ["#ringBtn", () => CAN.ring() ? "" : NA.ring],
      ["#stMidiGo,#stMidi,#stClock", () => !CAN.midi() ? NA.midi : MIDI_DENIED ? NA.midiDen : ""],
      ['#stOut button[data-v="5.1"]', () => surOK() ? "" : fill(NA.s51, { n: MOTS.surround.channels() || 2 })],
      ['#stOut button[data-v="hrtf"],#spatial button[data-v="hrtf"],#hrtf', () => lo() ? NA.d3 : ""],
      ["#lsMic", () => CAN.mic() ? "" : NA.mic],
      ["#speak,#gods", () => VOK ? "" : NA.voice],
      ["#stQ button", (b) => capped(b.dataset.v) ? heavy() : ""]
    ];
    const lab = (el) => el.closest("label") || el;
    const NOTES = [
      ["naOut", "#stOut button", () => document.getElementById("stOutNote"), true],
      ["naQ", "#stQ button", () => document.getElementById("stQNote"), true],
      ["naMidi", "#stMidiGo", () => document.getElementById("stMidiMsg"), false],
      ["naSpatial", "#spatial button", () => document.getElementById("spatial"), true],
      ["naHrtf", "#hrtf", () => {
        const e = document.getElementById("hrtf");
        return e && lab(e);
      }, false],
      ["naSpeak", "#speak", () => {
        const e = document.getElementById("speak");
        return e && lab(e);
      }, false],
      ["naGods", "#gods", () => {
        const e = document.getElementById("gods");
        return e && e.closest(".field") || e && lab(e);
      }, false],
      ["naMic", "#lsMic", () => {
        const e = document.getElementById("lsMic");
        return e && (e.closest(".row") || e);
      }, false]
    ];
    const css2 = document.createElement("style");
    css2.textContent = '.mots-na{opacity:.55;cursor:not-allowed!important}#stPanel .seg button.mots-na:hover,#stPanel .b.mots-na:hover{background:transparent}.mots-na-note{margin:4px 0 0;font-size:.86em;line-height:1.35;color:#c9c1aa;font-style:normal;text-align:left}.mots-na-note b{font-weight:600;color:#ddd4bb}.mots-na-note .mots-again{appearance:none;border:1px solid #c9984f;background:transparent;color:#e9d093;border-radius:999px;padding:.35em .9em;font:inherit;cursor:pointer;min-height:44px;margin:4px 0 0 0;display:inline-flex;align-items:center}.mots-na-note .mots-again:hover{background:rgba(201,152,79,.12)}.mots-na-note .mots-again:focus-visible{outline:3px solid #c9984f;outline-offset:2px}#motsNaSay{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:9600;max-width:min(92vw,520px);background:#13162a;color:#e9e1cc;border:1px solid #c9984f;border-radius:12px;padding:10px 14px;font:15px/1.4 "Alegreya Sans",system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.5);transition:opacity .4s}';
    document.head.appendChild(css2);
    const naSay = (t) => {
      let d = document.getElementById("motsNaSay");
      if (!d) {
        d = document.createElement("div");
        d.id = "motsNaSay";
        d.setAttribute("role", "status");
        document.body.appendChild(d);
      }
      d.textContent = t;
      d.style.opacity = "1";
      clearTimeout(naSay.t);
      naSay.t = setTimeout(() => {
        d.style.opacity = "0";
        setTimeout(() => {
          if (d.style.opacity === "0") d.remove();
        }, 450);
      }, 4e3);
    };
    const set = (el, why) => {
      const was = el.getAttribute("data-na");
      if ((was || "") === why) return;
      const inp = el.tagName === "INPUT" || el.tagName === "SELECT", L = inp ? el.closest("label") : null;
      if (why) {
        if (was == null) el.setAttribute("data-na-t", el.getAttribute("title") || "");
        el.setAttribute("data-na", why);
        el.setAttribute("aria-disabled", "true");
        el.classList.add("mots-na");
        el.title = why;
        if (inp) {
          el.disabled = true;
          if (L) {
            L.classList.add("mots-na");
            L.setAttribute("data-na", why);
            L.title = why;
          }
        }
      } else {
        const t = el.getAttribute("data-na-t");
        el.removeAttribute("data-na");
        el.removeAttribute("data-na-t");
        el.removeAttribute("aria-disabled");
        el.classList.remove("mots-na");
        if (t) el.title = t;
        else el.removeAttribute("title");
        if (inp) {
          el.disabled = false;
          if (L) {
            L.classList.remove("mots-na");
            L.removeAttribute("data-na");
            L.removeAttribute("title");
          }
        }
      }
    };
    const noteOf2 = (id, after) => {
      let n = document.getElementById(id);
      if (n && n.previousElementSibling === after) return n;
      if (n) n.remove();
      n = document.createElement("p");
      n.id = id;
      n.className = "mots-na-note";
      after.insertAdjacentElement("afterend", n);
      return n;
    };
    let busy = false;
    MOTS.greyRefresh = refresh;
    MOTS.qcap = {
      get: qcap,
      capped,
      // clear the measured limit (and a quality chosen by hand), so the watchdog can find it again from the device's usual quality
      again() {
        try {
          localStorage.removeItem("mots.qcap");
          localStorage.removeItem("mots.quality.manual");
        } catch (e) {
        }
        const d = qDefault();
        if (QRANK[d] > QRANK[quality]) MOTS.setQuality(d);
        refresh();
        try {
          const c = window.MOTS_COMPAT;
          if (c && c.flog) c.flog("quality limit cleared (Measure again)");
        } catch (e) {
        }
      }
    };
    MOTS.caps = { rec: CAN.rec, ring: CAN.ring, midi: CAN.midi, mic: CAN.mic, fullscreen: CAN.fs, surround: surOK, voice: () => VOK, midiDenied: () => MIDI_DENIED };
    document.addEventListener("click", (e) => {
      const t = e.target && e.target.closest ? e.target.closest(".mots-na") : null;
      if (!t) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      naSay(t.getAttribute("data-na") || t.title || "");
    }, true);
    qFns.push(() => refresh());
    const go = () => {
      refresh();
      if (window.MutationObserver) new MutationObserver(refresh).observe(document.body, { childList: true, subtree: true });
    };
    if (document.body) go();
    else addEventListener("DOMContentLoaded", go);
  }
})();
{
  let stickyClose2 = function(el, isOpen, close) {
    if (!el || el.__px) return;
    el.__px = 1;
    const b = document.createElement("button");
    b.type = "button";
    b.className = "mots-px";
    b.textContent = "×";
    b.title = X;
    b.setAttribute("aria-label", X);
    b.onclick = () => close();
    el.insertBefore(b, el.firstChild);
    const seen = () => {
      const o = isOpen();
      if (o && !open.has(el)) {
        open.add(el);
        try {
          history.pushState({ motsPanel: 1 }, "");
        } catch (e) {
        }
      } else if (!o && open.has(el)) {
        open.delete(el);
        try {
          if (history.state && history.state.motsPanel) history.back();
        } catch (e) {
        }
      }
    };
    el.__pxSeen = seen;
    seen();
    new MutationObserver(seen).observe(el, { attributes: true, attributeFilter: ["hidden", "class", "style"] });
  };
  var stickyClose = stickyClose2;
  const X = { en: "Close", pl: "Zamknij", cy: "Cau", de: "Schließen", es: "Cerrar", fr: "Fermer", it: "Chiudi", zh: "关闭", ja: "閉じる", vi: "Đóng", bg: "Затвори", pt: "Fechar", nb: "Lukk", nn: "Lukk" }[(document.documentElement.lang || "en").slice(0, 2)] || "Close";
  const css = document.createElement("style");
  css.textContent = ".mots-px{position:sticky;top:0;float:right;z-index:5;margin:-4px -4px 4px 8px;width:44px;height:44px;border-radius:50%;border:1px solid var(--bronze,#c9984f);background:rgba(8,10,20,.94);color:var(--vellum,#e9e1cc);font:400 24px/1 system-ui,sans-serif;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;box-shadow:0 3px 12px rgba(0,0,0,.5)}.mots-px:focus-visible{outline:2px solid var(--bronze,#c9984f);outline-offset:2px}";
  document.head.appendChild(css);
  const open = /* @__PURE__ */ new Set();
  addEventListener("popstate", () => {
    open.forEach((el) => {
      open.delete(el);
      try {
        el.__pxClose && el.__pxClose();
      } catch (e) {
      }
    });
  });
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    for (const el of open) {
      try {
        el.__pxClose && el.__pxClose();
      } catch (x) {
      }
    }
  });
  const hook = () => {
    const fp = document.getElementById("panel"), fc = document.getElementById("closeNav");
    if (fp && fc && fp.classList.contains("panel") && !fp.__px) {
      fp.__pxClose = () => {
        if (!fp.hidden) fc.click();
      };
      stickyClose2(fp, () => !fp.hidden, () => fc.click());
    }
    const sp = document.getElementById("stPanel");
    if (sp && !sp.__px) {
      const c = () => {
        const b = sp.querySelector("#stClose");
        if (b) b.click();
        else sp.remove();
      };
      sp.__pxClose = c;
      stickyClose2(sp, () => sp.isConnected, c);
    }
    open.forEach((el) => {
      if (!el.isConnected) {
        open.delete(el);
        try {
          if (history.state && history.state.motsPanel) history.back();
        } catch (e) {
        }
      }
    });
  };
  const go = () => {
    hook();
    new MutationObserver(hook).observe(document.body, { childList: true });
  };
  if (document.body) go();
  else addEventListener("DOMContentLoaded", go);
}
