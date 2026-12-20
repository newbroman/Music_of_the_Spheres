
/* ================= (POCKET, Martin 18 Dec) the pocket synth: the fifth channel of the Synthesiser's mixer =================
   An original little drone synth in the manner of the hand-held patchable noise boxes (the methods only: no circuit, firmware, mode set or
   panel of anyone's is copied). One lo-fi complex oscillator with three ways of sounding, a slow oscillator (the LFO) that also clocks an
   8-bit shift register whose last three bits make a stepped voltage (Steps), and a patch bay. The new thing: the planets are patch
   sources. Each planet sends its orbit as a wave (one turn of the wave is one Year loop, 17.8 s × √distance from the Sun as in Loops, sped
   up by the Orbit speed; it runs fast near the Sun, by Kepler's second law), and each can reset the LFO every time it comes round.
     Sounds  Fold: a sine phase-modulated by a second sine, then folded back on itself
             Grit: a short loop of random values played at the pitch, so noise turns into a buzzing tone as the loop shortens
             Ring: two pulse waves combined bit by bit (exclusive or), a hard metallic one-bit sound
     Steps   the bit fed into the register each time the LFO turns: Loop (the old bit comes back: an 8-step pattern), Flip (it comes back
             inverted: 16 steps), Chance (a coin toss) or Sky (the planets' own bits, each 1 when the planet stands in Aries to Virgo)
   (POCKET-APP, Martin 19 Dec: "on Google Play as an internal test … port it to the Kotlin app … portrait-first, big touch targets and
   cables you can drag with a thumb") The sound is the AudioWorklet 'mots-pocket' below; the app plays its Kotlin twin
   (android-native engine/wa/Worklets.kt, Pocket), so the processor is driven by AudioParams only (k-rate; the reset is a counter) and
   posts one number back (the register, the LFO's shape and phase), which is all the app's bridge carries. Its random numbers come from a
   seeded xorshift, the same in both, so the two can be compared sample for sample (PocketTest).
   All 14 languages (19 Dec). "Pocket" stays a name in every language, as "Beats" does.
   It needs from synth.js only window.SYNHOOK (ac, out, playing, note, body, lon); the mixer (SYNMIX) switches it on and sets its level. */
(()=>{
'use strict';
const PK_ALL={
en:{title:'Pocket',hint:'A little drone synth with the planets as its patch cables. Pick a sound, move the sliders, then drag a cable from a planet down to a knob: its orbit moves that knob as it goes round the Sun.',
  knobs:{pitch:'Pitch',timbre:'Timbre',wave:'Shape',rate:'LFO rate'},
  knobTips:{pitch:'The note: two octaves either way of the planet it is tuned to',timbre:'How rough the sound is',wave:'Changes the shape of the sound; try it with each sound',rate:'How fast the LFO runs (it also clocks Steps)'},
  sound:'Sound',sounds:{fold:'Fold',grit:'Grit',ring:'Ring'},
  soundTips:{fold:'A sine wave bent by a second one, then folded back on itself',grit:'A loop of random values played as a note: noise turns into a buzzing tone',ring:'Two pulse waves combined bit by bit: hard and metallic'},
  shape:'LFO',shapes:{tri:'Triangle',sq:'Square'},
  data:'Steps',datas:{loop:'Loop',flip:'Flip',chance:'Chance',sky:'Sky'},
  dataTips:{loop:'An 8-step pattern that repeats',flip:'A 16-step pattern that repeats',chance:'A new step by chance each time',sky:'The planets write the pattern: a planet in Aries to Virgo is a 1'},
  tune:'Tuned to',free:'Free',patch:'Patch bay',depth:'Amount',unplug:'Unplug',full:'This knob already has four cables',
  dests:{pitch:'Pitch',timbre:'Timbre',wave:'Shape',rate:'LFO rate',reset:'Reset'},
  srcs:{off:'—',lfo:'LFO',steps:'Steps'},orbit:'{p}’s orbit',none:'no cable',
  wireTip:'Drag a cable from a planet, the LFO or Steps down to a knob, or tap one and then the other. A knob takes up to four cables, added together, and a source can feed several knobs. Drag a cable’s end away, or tap the knob, to unplug its newest cable; ✕ below unplugs any one. Reset restarts the LFO each time one of its planets comes round.',
  speed:'Orbit speed',speedTip:'How much faster than the Year loops the planets go round',
  noWorklet:'This browser can’t run the Pocket’s sound (it needs AudioWorklet).',
  scope:'The LFO and the eight bits of Steps'},
pl:{title:'Pocket',hint:'Mały syntezator burdonowy, w którym planety są kablami krosowymi. Wybierz dźwięk, przesuń suwaki, a potem przeciągnij kabel od planety w dół do pokrętła: jej orbita porusza tym pokrętłem, gdy planeta okrąża Słońce.',
  knobs:{pitch:'Wysokość',timbre:'Barwa',wave:'Kształt',rate:'Tempo LFO'},
  knobTips:{pitch:'Dźwięk: do dwóch oktaw w górę lub w dół od planety, do której jest nastrojony',timbre:'Jak szorstki jest dźwięk',wave:'Zmienia kształt dźwięku; wypróbuj z każdym dźwiękiem',rate:'Jak szybko biegnie LFO (taktuje też Kroki)'},
  sound:'Dźwięk',sounds:{fold:'Zgięcie',grit:'Ziarno',ring:'Dzwon'},
  soundTips:{fold:'Sinusoida wyginana przez drugą, a potem zawijana sama na siebie',grit:'Pętla losowych wartości grana jak nuta: szum zmienia się w brzęczący ton',ring:'Dwie fale prostokątne łączone bit po bicie: twardo i metalicznie'},
  shape:'LFO',shapes:{tri:'Trójkąt',sq:'Prostokąt'},
  data:'Kroki',datas:{loop:'Pętla',flip:'Odwrót',chance:'Traf',sky:'Niebo'},
  dataTips:{loop:'Powtarzający się wzór 8 kroków',flip:'Powtarzający się wzór 16 kroków',chance:'Za każdym razem nowy krok, losowo',sky:'Wzór piszą planety: planeta w znakach od Barana do Panny to 1'},
  tune:'Nastrojony do',free:'Swobodnie',patch:'Krosownica',depth:'Siła',unplug:'Odłącz',full:'To pokrętło ma już cztery kable',
  dests:{pitch:'Wysokość',timbre:'Barwa',wave:'Kształt',rate:'Tempo LFO',reset:'Reset'},
  srcs:{off:'—',lfo:'LFO',steps:'Kroki'},orbit:'Orbita: {p}',none:'bez kabla',
  wireTip:'Przeciągnij kabel od planety, LFO lub Kroków w dół do pokrętła albo dotknij jednego, a potem drugiego. Pokrętło przyjmuje do czterech kabli, które się sumują, a jedno źródło może zasilać kilka pokręteł. Odciągnij koniec kabla albo dotknij pokrętła, by odłączyć jego najnowszy kabel; ✕ poniżej odłącza dowolny. Reset uruchamia LFO od nowa za każdym razem, gdy któraś z jego planet zatoczy pełny krąg.',
  speed:'Prędkość orbit',speedTip:'Ile razy szybciej niż pętle Roku planety okrążają Słońce',
  noWorklet:'Ta przeglądarka nie odtworzy dźwięku Pocket (potrzebny jest AudioWorklet).',
  scope:'LFO i osiem bitów Kroków'},
cy:{title:'Pocket',hint:'Synth drôn bach gyda’r planedau’n geblau patsio iddo. Dewiswch sain, symudwch y llithryddion, yna llusgwch gebl o blaned i lawr at fwlyn: mae ei horbit yn symud y bwlyn wrth iddi fynd o amgylch yr Haul.',
  knobs:{pitch:'Traw',timbre:'Ansawdd',wave:'Siâp',rate:'Cyfradd LFO'},
  knobTips:{pitch:'Y nodyn: hyd at ddau wythfed y naill ffordd neu’r llall i’r blaned y mae wedi’i diwnio iddi',timbre:'Pa mor arw yw’r sain',wave:'Yn newid siâp y sain; rhowch gynnig arno gyda phob sain',rate:'Pa mor gyflym mae’r LFO yn rhedeg (mae hefyd yn clocio’r Camau)'},
  sound:'Sain',sounds:{fold:'Plyg',grit:'Graean',ring:'Cloch'},
  soundTips:{fold:'Ton sin wedi’i phlygu gan un arall, yna wedi’i phlygu’n ôl arni’i hun',grit:'Dolen o werthoedd ar hap yn cael ei chwarae fel nodyn: mae sŵn yn troi’n dôn suo',ring:'Dwy don guriad wedi’u cyfuno did wrth did: caled a metelaidd'},
  shape:'LFO',shapes:{tri:'Triongl',sq:'Sgwâr'},
  data:'Camau',datas:{loop:'Dolen',flip:'Fflip',chance:'Siawns',sky:'Awyr'},
  dataTips:{loop:'Patrwm 8 cam sy’n ailadrodd',flip:'Patrwm 16 cam sy’n ailadrodd',chance:'Cam newydd ar hap bob tro',sky:'Y planedau sy’n ysgrifennu’r patrwm: mae planed rhwng yr Hwrdd a’r Forwyn yn 1'},
  tune:'Wedi’i diwnio i',free:'Rhydd',patch:'Bwrdd patsio',depth:'Swm',unplug:'Datgysylltu',full:'Mae gan y bwlyn hwn bedwar cebl yn barod',
  dests:{pitch:'Traw',timbre:'Ansawdd',wave:'Siâp',rate:'Cyfradd LFO',reset:'Ailosod'},
  srcs:{off:'—',lfo:'LFO',steps:'Camau'},orbit:'Orbit {p}',none:'dim cebl',
  wireTip:'Llusgwch gebl o blaned, yr LFO neu’r Camau i lawr at fwlyn, neu tapiwch un ac yna’r llall. Mae bwlyn yn cymryd hyd at bedwar cebl, wedi’u hadio at ei gilydd, a gall un ffynhonnell fwydo sawl bwlyn. Llusgwch ben cebl i ffwrdd, neu tapiwch y bwlyn, i ddatgysylltu ei gebl mwyaf newydd; mae ✕ isod yn datgysylltu unrhyw un. Mae Ailosod yn ailgychwyn yr LFO bob tro y daw un o’i blanedau rownd.',
  speed:'Cyflymder yr orbitau',speedTip:'Faint yn gyflymach na dolenni’r Flwyddyn mae’r planedau’n mynd o amgylch',
  noWorklet:'Ni all y porwr hwn chwarae sain Pocket (mae angen AudioWorklet arno).',
  scope:'Yr LFO ac wyth did y Camau'},
de:{title:'Pocket',hint:'Ein kleiner Drone-Synth, dessen Patchkabel die Planeten sind. Wähl einen Klang, beweg die Regler und zieh dann ein Kabel von einem Planeten hinunter zu einem Knopf: Seine Bahn bewegt diesen Knopf, während er die Sonne umrundet.',
  knobs:{pitch:'Tonhöhe',timbre:'Klangfarbe',wave:'Form',rate:'LFO-Tempo'},
  knobTips:{pitch:'Der Ton: bis zu zwei Oktaven über oder unter dem Planeten, auf den er gestimmt ist',timbre:'Wie rau der Klang ist',wave:'Ändert die Form des Klangs; probier es mit jedem Klang aus',rate:'Wie schnell der LFO läuft (er taktet auch die Schritte)'},
  sound:'Klang',sounds:{fold:'Falten',grit:'Körnig',ring:'Ring'},
  soundTips:{fold:'Eine Sinuswelle, von einer zweiten verbogen und dann auf sich selbst zurückgefaltet',grit:'Eine Schleife aus Zufallswerten, als Ton gespielt: Rauschen wird zu einem summenden Klang',ring:'Zwei Pulswellen, Bit für Bit verknüpft: hart und metallisch'},
  shape:'LFO',shapes:{tri:'Dreieck',sq:'Rechteck'},
  data:'Schritte',datas:{loop:'Schleife',flip:'Kippen',chance:'Zufall',sky:'Himmel'},
  dataTips:{loop:'Ein Muster aus 8 Schritten, das sich wiederholt',flip:'Ein Muster aus 16 Schritten, das sich wiederholt',chance:'Jedes Mal ein neuer Schritt, per Zufall',sky:'Die Planeten schreiben das Muster: Ein Planet zwischen Widder und Jungfrau ist eine 1'},
  tune:'Gestimmt auf',free:'Frei',patch:'Steckfeld',depth:'Stärke',unplug:'Ausstecken',full:'Dieser Knopf hat schon vier Kabel',
  dests:{pitch:'Tonhöhe',timbre:'Klangfarbe',wave:'Form',rate:'LFO-Tempo',reset:'Reset'},
  srcs:{off:'—',lfo:'LFO',steps:'Schritte'},orbit:'Bahn von {p}',none:'kein Kabel',
  wireTip:'Zieh ein Kabel von einem Planeten, dem LFO oder den Schritten hinunter zu einem Knopf, oder tipp erst das eine, dann das andere an. Ein Knopf nimmt bis zu vier Kabel, deren Wirkung sich addiert, und eine Quelle kann mehrere Knöpfe speisen. Zieh ein Kabelende weg oder tipp den Knopf an, um sein neuestes Kabel auszustecken; ✕ unten steckt jedes einzelne aus. Reset startet den LFO neu, sobald einer seiner Planeten eine Runde vollendet.',
  speed:'Bahntempo',speedTip:'Wie viel schneller als die Jahresschleifen die Planeten kreisen',
  noWorklet:'Dieser Browser kann den Klang von Pocket nicht abspielen (er braucht AudioWorklet).',
  scope:'Der LFO und die acht Bits der Schritte'},
es:{title:'Pocket',hint:'Un pequeño sintetizador de bordón con los planetas como cables de conexión. Elige un sonido, mueve los deslizadores y luego arrastra un cable desde un planeta hasta una perilla: su órbita mueve esa perilla mientras da la vuelta al Sol.',
  knobs:{pitch:'Altura',timbre:'Timbre',wave:'Forma',rate:'Velocidad del LFO'},
  knobTips:{pitch:'La nota: hasta dos octavas arriba o abajo del planeta al que está afinado',timbre:'Lo áspero que es el sonido',wave:'Cambia la forma del sonido; pruébalo con cada sonido',rate:'Lo rápido que va el LFO (también marca el paso de los Pasos)'},
  sound:'Sonido',sounds:{fold:'Pliegue',grit:'Grano',ring:'Anillo'},
  soundTips:{fold:'Una onda senoidal curvada por otra y luego plegada sobre sí misma',grit:'Un bucle de valores al azar tocado como una nota: el ruido se vuelve un tono zumbante',ring:'Dos ondas de pulso combinadas bit a bit: duro y metálico'},
  shape:'LFO',shapes:{tri:'Triángulo',sq:'Cuadrada'},
  data:'Pasos',datas:{loop:'Bucle',flip:'Volteo',chance:'Azar',sky:'Cielo'},
  dataTips:{loop:'Un patrón de 8 pasos que se repite',flip:'Un patrón de 16 pasos que se repite',chance:'Cada vez un paso nuevo, al azar',sky:'Los planetas escriben el patrón: un planeta entre Aries y Virgo es un 1'},
  tune:'Afinado a',free:'Libre',patch:'Panel de conexiones',depth:'Cantidad',unplug:'Desconectar',full:'Esta perilla ya tiene cuatro cables',
  dests:{pitch:'Altura',timbre:'Timbre',wave:'Forma',rate:'Velocidad del LFO',reset:'Reinicio'},
  srcs:{off:'—',lfo:'LFO',steps:'Pasos'},orbit:'Órbita de {p}',none:'sin cable',
  wireTip:'Arrastra un cable desde un planeta, el LFO o los Pasos hasta una perilla, o toca uno y luego el otro. Una perilla admite hasta cuatro cables, que se suman, y una fuente puede alimentar varias perillas. Aparta el extremo de un cable, o toca la perilla, para desconectar su cable más reciente; la ✕ de abajo desconecta cualquiera. Reinicio vuelve a arrancar el LFO cada vez que uno de sus planetas completa una vuelta.',
  speed:'Velocidad orbital',speedTip:'Cuánto más rápido que los bucles del Año giran los planetas',
  noWorklet:'Este navegador no puede reproducir el sonido de Pocket (necesita AudioWorklet).',
  scope:'El LFO y los ocho bits de los Pasos'},
fr:{title:'Pocket',hint:'Un petit synthé à bourdon dont les câbles de patch sont les planètes. Choisissez un son, bougez les curseurs, puis tirez un câble d’une planète jusqu’à un bouton : son orbite fait varier ce bouton tandis qu’elle tourne autour du Soleil.',
  knobs:{pitch:'Hauteur',timbre:'Timbre',wave:'Forme',rate:'Vitesse du LFO'},
  knobTips:{pitch:'La note : jusqu’à deux octaves au-dessus ou au-dessous de la planète sur laquelle elle est accordée',timbre:'La rugosité du son',wave:'Change la forme du son ; essayez-le avec chaque son',rate:'La vitesse du LFO (il cadence aussi les Pas)'},
  sound:'Son',sounds:{fold:'Pli',grit:'Grain',ring:'Anneau'},
  soundTips:{fold:'Une sinusoïde déformée par une autre, puis repliée sur elle-même',grit:'Une boucle de valeurs au hasard jouée comme une note : le bruit devient un son bourdonnant',ring:'Deux ondes d’impulsion combinées bit à bit : dur et métallique'},
  shape:'LFO',shapes:{tri:'Triangle',sq:'Carré'},
  data:'Pas',datas:{loop:'Boucle',flip:'Bascule',chance:'Hasard',sky:'Ciel'},
  dataTips:{loop:'Un motif de 8 pas qui se répète',flip:'Un motif de 16 pas qui se répète',chance:'Un nouveau pas au hasard à chaque fois',sky:'Les planètes écrivent le motif : une planète du Bélier à la Vierge vaut 1'},
  tune:'Accordé sur',free:'Libre',patch:'Baie de brassage',depth:'Dose',unplug:'Débrancher',full:'Ce bouton a déjà quatre câbles',
  dests:{pitch:'Hauteur',timbre:'Timbre',wave:'Forme',rate:'Vitesse du LFO',reset:'Remise à zéro'},
  srcs:{off:'—',lfo:'LFO',steps:'Pas'},orbit:'Orbite de {p}',none:'aucun câble',
  wireTip:'Tirez un câble d’une planète, du LFO ou des Pas jusqu’à un bouton, ou touchez l’un puis l’autre. Un bouton accepte jusqu’à quatre câbles, qui s’additionnent, et une source peut alimenter plusieurs boutons. Écartez le bout d’un câble, ou touchez le bouton, pour débrancher son câble le plus récent ; la ✕ ci-dessous débranche n’importe lequel. Remise à zéro relance le LFO chaque fois qu’une de ses planètes boucle son tour.',
  speed:'Vitesse des orbites',speedTip:'Combien de fois plus vite que les boucles de l’Année les planètes tournent',
  noWorklet:'Ce navigateur ne peut pas jouer le son de Pocket (il lui faut AudioWorklet).',
  scope:'Le LFO et les huit bits des Pas'},
it:{title:'Pocket',hint:'Un piccolo synth a bordone che ha i pianeti come cavi di patch. Scegli un suono, muovi i cursori, poi trascina un cavo da un pianeta giù fino a una manopola: la sua orbita muove quella manopola mentre gira intorno al Sole.',
  knobs:{pitch:'Altezza',timbre:'Timbro',wave:'Forma',rate:'Velocità LFO'},
  knobTips:{pitch:'La nota: fino a due ottave sopra o sotto il pianeta a cui è accordato',timbre:'Quanto è ruvido il suono',wave:'Cambia la forma del suono; provalo con ogni suono',rate:'Quanto corre veloce l’LFO (scandisce anche i Passi)'},
  sound:'Suono',sounds:{fold:'Piega',grit:'Grana',ring:'Anello'},
  soundTips:{fold:'Una sinusoide piegata da un’altra, poi ripiegata su sé stessa',grit:'Un loop di valori casuali suonato come una nota: il rumore diventa un tono ronzante',ring:'Due onde a impulsi combinate bit per bit: duro e metallico'},
  shape:'LFO',shapes:{tri:'Triangolo',sq:'Quadra'},
  data:'Passi',datas:{loop:'Loop',flip:'Ribalta',chance:'Caso',sky:'Cielo'},
  dataTips:{loop:'Uno schema di 8 passi che si ripete',flip:'Uno schema di 16 passi che si ripete',chance:'Ogni volta un passo nuovo, a caso',sky:'Lo schema lo scrivono i pianeti: un pianeta tra l’Ariete e la Vergine vale 1'},
  tune:'Accordato su',free:'Libero',patch:'Patch bay',depth:'Quantità',unplug:'Scollega',full:'Questa manopola ha già quattro cavi',
  dests:{pitch:'Altezza',timbre:'Timbro',wave:'Forma',rate:'Velocità LFO',reset:'Reset'},
  srcs:{off:'—',lfo:'LFO',steps:'Passi'},orbit:'Orbita di {p}',none:'nessun cavo',
  wireTip:'Trascina un cavo da un pianeta, dall’LFO o dai Passi giù fino a una manopola, oppure tocca prima l’uno e poi l’altra. Una manopola accetta fino a quattro cavi, che si sommano, e una sorgente può alimentare più manopole. Allontana l’estremità di un cavo, o tocca la manopola, per scollegarne il cavo più recente; la ✕ qui sotto scollega quello che vuoi. Reset fa ripartire l’LFO ogni volta che uno dei suoi pianeti completa un giro.',
  speed:'Velocità delle orbite',speedTip:'Quanto più veloci dei loop dell’Anno girano i pianeti',
  noWorklet:'Questo browser non può riprodurre il suono di Pocket (serve AudioWorklet).',
  scope:'L’LFO e gli otto bit dei Passi'},
zh:{title:'Pocket',hint:'一台小小的持续音合成器，用行星当跳线。选一种声音，拖动滑块，再从一颗行星拖一根线到下面的旋钮上：行星绕太阳运行时，它的轨道就带动那个旋钮。',
  knobs:{pitch:'音高',timbre:'音色',wave:'波形',rate:'LFO 速率'},
  knobTips:{pitch:'音符：在所调到的行星上下各两个八度之内',timbre:'声音有多粗糙',wave:'改变声音的形状；每种声音都试试',rate:'LFO 跑得多快（它也为“步进”打拍子）'},
  sound:'声音',sounds:{fold:'折叠',grit:'颗粒',ring:'环'},
  soundTips:{fold:'一条正弦波被另一条弯曲，再折回到自身',grit:'把一串随机数值循环当作音符来奏：噪声变成嗡嗡的音',ring:'两条脉冲波逐位组合：坚硬而带金属感'},
  shape:'LFO',shapes:{tri:'三角',sq:'方波'},
  data:'步进',datas:{loop:'循环',flip:'翻转',chance:'随机',sky:'天空'},
  dataTips:{loop:'一个重复的 8 步图案',flip:'一个重复的 16 步图案',chance:'每次随机生成新的一步',sky:'由行星写出图案：位于白羊座到处女座之间的行星记为 1'},
  tune:'调到',free:'自由',patch:'跳线盘',depth:'量',unplug:'拔出',full:'这个旋钮已经插了四根线',
  dests:{pitch:'音高',timbre:'音色',wave:'波形',rate:'LFO 速率',reset:'重置'},
  srcs:{off:'—',lfo:'LFO',steps:'步进'},orbit:'{p}的轨道',none:'没有连线',
  wireTip:'从一颗行星、LFO 或“步进”拖一根线到下面的旋钮，或者先点一个、再点另一个。一个旋钮最多插四根线，效果相加；一个来源也可以连到好几个旋钮。把线头拖开，或点一下旋钮，就拔出它最新的那根线；下方的 ✕ 可以拔出任意一根。每当它所连的某颗行星转完一圈，“重置”就让 LFO 从头开始。',
  speed:'轨道速度',speedTip:'行星绕行比“年”循环快多少倍',
  noWorklet:'这个浏览器无法播放 Pocket 的声音（需要 AudioWorklet）。',
  scope:'LFO 和“步进”的八个位'},
ja:{title:'Pocket',hint:'惑星をパッチケーブルにした小さなドローン・シンセです。音を選び、スライダーを動かしてから、惑星から下のつまみへケーブルを引いてください。惑星が太陽を回るにつれ、その軌道がつまみを動かします。',
  knobs:{pitch:'音高',timbre:'音色',wave:'波形',rate:'LFO 速度'},
  knobTips:{pitch:'音：合わせた惑星から上下それぞれ 2 オクターヴまで',timbre:'音のざらつき',wave:'音の形を変えます。どの音でも試してみてください',rate:'LFO の速さ（ステップのクロックにもなります）'},
  sound:'音',sounds:{fold:'フォールド',grit:'グリット',ring:'リング'},
  soundTips:{fold:'サイン波をもうひとつの波で曲げ、さらに折り返したもの',grit:'ランダムな値のループを音として鳴らします。ノイズがうなる音に変わります',ring:'2 つのパルス波をビットごとに組み合わせたもの。硬く金属的な音です'},
  shape:'LFO',shapes:{tri:'三角',sq:'矩形'},
  data:'ステップ',datas:{loop:'ループ',flip:'フリップ',chance:'ランダム',sky:'空'},
  dataTips:{loop:'くり返す 8 ステップのパターン',flip:'くり返す 16 ステップのパターン',chance:'毎回ランダムに新しいステップ',sky:'惑星がパターンを書きます。おひつじ座からおとめ座にある惑星が 1 です'},
  tune:'合わせる惑星',free:'自由',patch:'パッチベイ',depth:'量',unplug:'抜く',full:'このつまみにはもう 4 本つながっています',
  dests:{pitch:'音高',timbre:'音色',wave:'波形',rate:'LFO 速度',reset:'リセット'},
  srcs:{off:'—',lfo:'LFO',steps:'ステップ'},orbit:'{p}の軌道',none:'ケーブルなし',
  wireTip:'惑星、LFO、ステップから下のつまみへケーブルを引くか、片方をタップしてからもう片方をタップします。つまみには 4 本までつなげ、その効果は足し合わされます。ひとつの元から何本でも出せます。ケーブルの端を引き離すか、つまみをタップすると、いちばん新しいケーブルが抜けます。下の ✕ でどれでも抜けます。リセットは、つないだ惑星のどれかが一周するたびに LFO を最初から動かします。',
  speed:'軌道の速さ',speedTip:'「年」ループより何倍速く惑星が回るか',
  noWorklet:'このブラウザでは Pocket の音を鳴らせません（AudioWorklet が必要です）。',
  scope:'LFO とステップの 8 ビット'},
vi:{title:'Pocket',hint:'Một bộ tổng hợp âm nền nhỏ, lấy các hành tinh làm dây nối. Chọn một âm thanh, kéo các thanh trượt, rồi kéo một dây từ một hành tinh xuống một núm: quỹ đạo của nó làm núm ấy chuyển động khi hành tinh đi quanh Mặt Trời.',
  knobs:{pitch:'Cao độ',timbre:'Âm sắc',wave:'Dạng',rate:'Tốc độ LFO'},
  knobTips:{pitch:'Nốt: tối đa hai quãng tám cao hoặc thấp hơn hành tinh mà nó được lên dây theo',timbre:'Âm thanh thô ráp đến đâu',wave:'Đổi dạng của âm thanh; hãy thử với từng âm thanh',rate:'LFO chạy nhanh đến đâu (nó cũng đánh nhịp cho Bước)'},
  sound:'Âm thanh',sounds:{fold:'Gấp',grit:'Hạt',ring:'Vòng'},
  soundTips:{fold:'Một sóng sin bị một sóng khác bẻ cong, rồi gấp ngược vào chính nó',grit:'Một vòng lặp các giá trị ngẫu nhiên được chơi như một nốt: tiếng ồn hóa thành âm rè rè',ring:'Hai sóng xung ghép với nhau từng bit: cứng và mang chất kim loại'},
  shape:'LFO',shapes:{tri:'Tam giác',sq:'Vuông'},
  data:'Bước',datas:{loop:'Lặp',flip:'Lật',chance:'Ngẫu nhiên',sky:'Bầu trời'},
  dataTips:{loop:'Một mẫu 8 bước lặp lại',flip:'Một mẫu 16 bước lặp lại',chance:'Mỗi lần một bước mới, ngẫu nhiên',sky:'Các hành tinh viết nên mẫu: hành tinh nằm từ Bạch Dương đến Xử Nữ là 1'},
  tune:'Lên dây theo',free:'Tự do',patch:'Bảng nối dây',depth:'Lượng',unplug:'Rút ra',full:'Núm này đã có bốn dây',
  dests:{pitch:'Cao độ',timbre:'Âm sắc',wave:'Dạng',rate:'Tốc độ LFO',reset:'Đặt lại'},
  srcs:{off:'—',lfo:'LFO',steps:'Bước'},orbit:'Quỹ đạo của {p}',none:'không có dây',
  wireTip:'Kéo một dây từ một hành tinh, LFO hoặc Bước xuống một núm, hoặc chạm vào cái này rồi cái kia. Một núm nhận tối đa bốn dây, cộng dồn với nhau, và một nguồn có thể nối tới nhiều núm. Kéo đầu dây ra xa, hoặc chạm vào núm, để rút dây mới nhất của nó; dấu ✕ bên dưới rút bất kỳ dây nào. Đặt lại cho LFO chạy lại từ đầu mỗi khi một trong các hành tinh của nó đi hết một vòng.',
  speed:'Tốc độ quỹ đạo',speedTip:'Các hành tinh quay nhanh hơn các vòng Năm bao nhiêu lần',
  noWorklet:'Trình duyệt này không phát được âm thanh của Pocket (cần AudioWorklet).',
  scope:'LFO và tám bit của Bước'},
bg:{title:'Pocket',hint:'Малък бурдонен синтезатор, чиито пач кабели са планетите. Избери звук, премести плъзгачите, а после изтегли кабел от планета надолу до копче: орбитата ѝ движи това копче, докато тя обикаля Слънцето.',
  knobs:{pitch:'Височина',timbre:'Тембър',wave:'Форма',rate:'Темпо на LFO'},
  knobTips:{pitch:'Тонът: до две октави нагоре или надолу от планетата, по която е настроен',timbre:'Колко груб е звукът',wave:'Променя формата на звука; пробвай с всеки звук',rate:'Колко бързо върви LFO (той дава и такта на Стъпките)'},
  sound:'Звук',sounds:{fold:'Гънка',grit:'Зърно',ring:'Пръстен'},
  soundTips:{fold:'Синусоида, огъната от друга и после прегъната върху себе си',grit:'Примка от случайни стойности, свирена като тон: шумът се превръща в бръмчащ звук',ring:'Две импулсни вълни, съчетани бит по бит: твърдо и метално'},
  shape:'LFO',shapes:{tri:'Триъгълник',sq:'Правоъгълник'},
  data:'Стъпки',datas:{loop:'Примка',flip:'Обръщане',chance:'Случай',sky:'Небе'},
  dataTips:{loop:'Шаблон от 8 стъпки, който се повтаря',flip:'Шаблон от 16 стъпки, който се повтаря',chance:'Всеки път нова стъпка, случайно',sky:'Планетите пишат шаблона: планета от Овен до Дева е 1'},
  tune:'Настроен по',free:'Свободно',patch:'Пач панел',depth:'Сила',unplug:'Изключи',full:'Това копче вече има четири кабела',
  dests:{pitch:'Височина',timbre:'Тембър',wave:'Форма',rate:'Темпо на LFO',reset:'Нулиране'},
  srcs:{off:'—',lfo:'LFO',steps:'Стъпки'},orbit:'Орбита на {p}',none:'без кабел',
  wireTip:'Изтегли кабел от планета, от LFO или от Стъпките надолу до копче или докосни първо едното, после другото. Едно копче приема до четири кабела, които се събират, а един източник може да захранва няколко копчета. Издърпай края на кабел встрани или докосни копчето, за да изключиш най-новия му кабел; ✕ отдолу изключва който и да е. Нулиране пуска LFO отначало всеки път, когато някоя от неговите планети направи пълен кръг.',
  speed:'Скорост на орбитите',speedTip:'Колко пъти по-бързо от примките на Годината обикалят планетите',
  noWorklet:'Този браузър не може да възпроизведе звука на Pocket (нужен е AudioWorklet).',
  scope:'LFO и осемте бита на Стъпките'},
pt:{title:'Pocket',hint:'Um pequeno sintetizador de bordão que usa os planetas como cabos de patch. Escolha um som, mexa os controles deslizantes e depois arraste um cabo de um planeta até um botão: a órbita dele move esse botão enquanto ele dá a volta ao Sol.',
  knobs:{pitch:'Altura',timbre:'Timbre',wave:'Forma',rate:'Velocidade do LFO'},
  knobTips:{pitch:'A nota: até duas oitavas acima ou abaixo do planeta em que está afinada',timbre:'O quanto o som é áspero',wave:'Muda a forma do som; experimente com cada som',rate:'A velocidade do LFO (ele também marca o compasso dos Passos)'},
  sound:'Som',sounds:{fold:'Dobra',grit:'Grão',ring:'Anel'},
  soundTips:{fold:'Uma onda senoidal curvada por outra e depois dobrada sobre si mesma',grit:'Um loop de valores aleatórios tocado como nota: o ruído vira um tom zumbido',ring:'Duas ondas de pulso combinadas bit a bit: duro e metálico'},
  shape:'LFO',shapes:{tri:'Triângulo',sq:'Quadrada'},
  data:'Passos',datas:{loop:'Loop',flip:'Virada',chance:'Acaso',sky:'Céu'},
  dataTips:{loop:'Um padrão de 8 passos que se repete',flip:'Um padrão de 16 passos que se repete',chance:'Um passo novo a cada vez, por acaso',sky:'Os planetas escrevem o padrão: um planeta de Áries a Virgem vale 1'},
  tune:'Afinado em',free:'Livre',patch:'Painel de patch',depth:'Quantidade',unplug:'Desconectar',full:'Este botão já tem quatro cabos',
  dests:{pitch:'Altura',timbre:'Timbre',wave:'Forma',rate:'Velocidade do LFO',reset:'Reinício'},
  srcs:{off:'—',lfo:'LFO',steps:'Passos'},orbit:'Órbita de {p}',none:'sem cabo',
  wireTip:'Arraste um cabo de um planeta, do LFO ou dos Passos até um botão, ou toque em um e depois no outro. Um botão aceita até quatro cabos, que se somam, e uma fonte pode alimentar vários botões. Afaste a ponta de um cabo, ou toque no botão, para desconectar o cabo mais recente dele; o ✕ abaixo desconecta qualquer um. Reinício faz o LFO recomeçar cada vez que um dos planetas ligados a ele completa uma volta.',
  speed:'Velocidade das órbitas',speedTip:'Quantas vezes mais rápido que os loops do Ano os planetas giram',
  noWorklet:'Este navegador não consegue tocar o som do Pocket (precisa de AudioWorklet).',
  scope:'O LFO e os oito bits dos Passos'},
nb:{title:'Pocket',hint:'En liten dronesynth med planetene som patchekabler. Velg en lyd, flytt glidebryterne, og dra så en kabel fra en planet ned til en knapp: banen dens beveger knappen mens planeten går rundt solen.',
  knobs:{pitch:'Tonehøyde',timbre:'Klangfarge',wave:'Form',rate:'LFO-fart'},
  knobTips:{pitch:'Tonen: opptil to oktaver over eller under planeten den er stemt etter',timbre:'Hvor ru lyden er',wave:'Endrer formen på lyden; prøv den med hver lyd',rate:'Hvor fort LFO-en går (den gir også takten til Trinn)'},
  sound:'Lyd',sounds:{fold:'Fold',grit:'Grus',ring:'Ring'},
  soundTips:{fold:'En sinusbølge bøyd av en annen, og så brettet tilbake på seg selv',grit:'En sløyfe av tilfeldige verdier spilt som en tone: støy blir til en summende lyd',ring:'To pulsbølger satt sammen bit for bit: hardt og metallisk'},
  shape:'LFO',shapes:{tri:'Trekant',sq:'Firkant'},
  data:'Trinn',datas:{loop:'Sløyfe',flip:'Vend',chance:'Tilfeldig',sky:'Himmel'},
  dataTips:{loop:'Et mønster på 8 trinn som gjentar seg',flip:'Et mønster på 16 trinn som gjentar seg',chance:'Et nytt trinn tilfeldig hver gang',sky:'Planetene skriver mønsteret: en planet fra Væren til Jomfruen er 1'},
  tune:'Stemt etter',free:'Fri',patch:'Koblingsbrett',depth:'Mengde',unplug:'Koble fra',full:'Denne knappen har allerede fire kabler',
  dests:{pitch:'Tonehøyde',timbre:'Klangfarge',wave:'Form',rate:'LFO-fart',reset:'Nullstill'},
  srcs:{off:'—',lfo:'LFO',steps:'Trinn'},orbit:'Banen til {p}',none:'ingen kabel',
  wireTip:'Dra en kabel fra en planet, LFO-en eller Trinn ned til en knapp, eller trykk på den ene og så den andre. En knapp tar opptil fire kabler, som legges sammen, og én kilde kan føde flere knapper. Dra en kabelende bort, eller trykk på knappen, for å koble fra den nyeste kabelen; ✕ nedenfor kobler fra hvilken som helst. Nullstill starter LFO-en på nytt hver gang en av planetene dens har gått en runde.',
  speed:'Banefart',speedTip:'Hvor mye fortere enn År-sløyfene planetene går rundt',
  noWorklet:'Denne nettleseren kan ikke spille lyden til Pocket (den trenger AudioWorklet).',
  scope:'LFO-en og de åtte bitene i Trinn'},
nn:{title:'Pocket',hint:'Ein liten dronesynth med planetane som patchekablar. Vel ein lyd, flytt glidebrytarane, og dra så ein kabel frå ein planet ned til ein knapp: banen hans flyttar knappen medan planeten går rundt sola.',
  knobs:{pitch:'Tonehøgd',timbre:'Klangfarge',wave:'Form',rate:'LFO-fart'},
  knobTips:{pitch:'Tonen: opptil to oktavar over eller under planeten han er stemd etter',timbre:'Kor ru lyden er',wave:'Endrar forma på lyden; prøv han med kvar lyd',rate:'Kor fort LFO-en går (han gjev òg takten til Steg)'},
  sound:'Lyd',sounds:{fold:'Fald',grit:'Grus',ring:'Ring'},
  soundTips:{fold:'Ei sinusbølgje bøygd av ei anna, og så bretta attende på seg sjølv',grit:'Ei sløyfe av tilfeldige verdiar spela som ein tone: støy vert til ein summande lyd',ring:'To pulsbølgjer sette saman bit for bit: hardt og metallisk'},
  shape:'LFO',shapes:{tri:'Trekant',sq:'Firkant'},
  data:'Steg',datas:{loop:'Sløyfe',flip:'Vend',chance:'Tilfeldig',sky:'Himmel'},
  dataTips:{loop:'Eit mønster på 8 steg som gjentek seg',flip:'Eit mønster på 16 steg som gjentek seg',chance:'Eit nytt steg tilfeldig kvar gong',sky:'Planetane skriv mønsteret: ein planet frå Vêren til Jomfrua er 1'},
  tune:'Stemd etter',free:'Fri',patch:'Koplingsbrett',depth:'Mengd',unplug:'Kople frå',full:'Denne knappen har alt fire kablar',
  dests:{pitch:'Tonehøgd',timbre:'Klangfarge',wave:'Form',rate:'LFO-fart',reset:'Nullstill'},
  srcs:{off:'—',lfo:'LFO',steps:'Steg'},orbit:'Banen til {p}',none:'ingen kabel',
  wireTip:'Dra ein kabel frå ein planet, LFO-en eller Steg ned til ein knapp, eller trykk på den eine og så den andre. Ein knapp tek opptil fire kablar, som vert lagde saman, og éi kjelde kan føde fleire knappar. Dra ein kabelende bort, eller trykk på knappen, for å kople frå den nyaste kabelen; ✕ nedanfor koplar frå kva som helst av dei. Nullstill startar LFO-en på nytt kvar gong ein av planetane hans har gått ein runde.',
  speed:'Banefart',speedTip:'Kor mykje fortare enn År-sløyfene planetane går rundt',
  noWorklet:'Denne nettlesaren kan ikkje spele lyden til Pocket (han treng AudioWorklet).',
  scope:'LFO-en og dei åtte bitane i Steg'}
};
const LANG=(document.documentElement.lang||'en').slice(0,2),T=PK_ALL[LANG]||PK_ALL.en;
const LS={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const H=()=>window.SYNHOOK||null;
const $=id=>document.getElementById(id);
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
const TAU=Math.PI*2;
const IDS=['mercury','venus','earth','mars','jupiter','saturn','uranus','neptune'];
// distance from the Sun (AU) and eccentricity (the same values as Loops)
const ORB={mercury:{a:.387,e:.2056},venus:{a:.723,e:.0068},earth:{a:1,e:.0167},mars:{a:1.524,e:.0934},jupiter:{a:5.203,e:.0484},saturn:{a:9.537,e:.0539},uranus:{a:19.19,e:.0473},neptune:{a:30.07,e:.0086}};
const SOUNDS=['fold','grit','ring'],SHAPES=['tri','sq'],DATAS=['loop','flip','chance','sky'],DESTS=['pitch','timbre','wave','rate','reset'];
const KEY='mots.synth.pocket';
const PK={on:false,lvl:.7,sound:'fold',shape:'tri',data:'loop',tune:'earth',speed:8,
  knobs:{pitch:0,timbre:.35,wave:.3,rate:.35},
  // (POCKET-MULTI, Martin 19 Dec: "Can we patch multiple leads into the same inputs outputs") each knob a list of cables, up to MAXC, added together
  patch:{pitch:[{src:'steps',d:.25}],timbre:[{src:'lfo',d:.4}],wave:[{src:'mars',d:.5}],rate:[],reset:[]}};
const MAXC=4;
try{const s=JSON.parse(LS.get(KEY)||'{}');['on','lvl','sound','shape','data','tune','speed'].forEach(k=>{if(s[k]!=null)PK[k]=s[k]});
  if(s.knobs)Object.assign(PK.knobs,s.knobs);if(s.patch)DESTS.forEach(k=>{const v=s.patch[k];if(Array.isArray(v))PK.patch[k]=v.filter(c=>c&&c.src&&c.src!=='off').slice(0,MAXC);else if(v&&v.src)PK.patch[k]=v.src==='off'?[]:[{src:v.src,d:v.d==null?0.5:v.d}]})}catch(e){}
const save=()=>LS.set(KEY,JSON.stringify(PK));

/* ---------- the sound: an AudioWorklet, its twin in the app's Kotlin (keep the two in step, line for line) ----------
   Parameters, all k-rate: pitch (Hz), timbre, wave (0…1), rate (LFO, Hz), ext0…ext3 (a planet's orbit for each patchable knob, −1…1),
   sound (0 Fold, 1 Grit, 2 Ring), shape (0 triangle, 1 square), data (0 Loop, 1 Flip, 2 Chance, 3 Sky), and for each of pitch, timbre,
   wave, rate (0…3): l0…l3 how much of the LFO, s0…s3 how much of Steps, ext0…ext3 everything else already summed (the planets' cables,
   each orbit times its amount); several cables into one knob add up (POCKET-MULTI). sky (the planets' eight bits), reset (a counter:
   each change restarts the LFO). It posts reg×8192 + shape×4096 + the LFO's phase in 4000ths, every 12 quanta. */
const WK=`
const TAU=Math.PI*2;
const fold=x=>{x=(x+1)/4;x-=Math.floor(x);return x<.5?4*x-1:3-4*x};
const PN=['pitch','timbre','wave','rate','ext0','ext1','ext2','ext3','sound','shape','data','l0','l1','l2','l3','s0','s1','s2','s3','sky','reset'];
const DEF={pitch:110,timbre:.3,wave:.3,rate:1};
class Pocket extends AudioWorkletProcessor{
  static get parameterDescriptors(){return PN.map(n=>({name:n,defaultValue:DEF[n]||0,automationRate:'k-rate'}))}
  constructor(){super();this.p=0;this.q=0;this.l=0;this.reg=165;this.hold=0;this.hv=0;this.y1=0;this.x1=0;this.r=2463534242;
    this.tab=new Float32Array(64);for(let i=0;i<64;i++)this.tab[i]=this.rnd()*2-1;this.gi=0;this.gp=0;this.skyI=0;this.tick=0;this.lastReset=null}
  rnd(){let x=this.r;x^=x<<13;x>>>=0;x^=x>>>17;x^=x<<5;x>>>=0;this.r=x;return x/4294967296}
  clock(data,sky){const top=(this.reg>>7)&1;let b;
    if(data===0)b=top;else if(data===1)b=top^1;else if(data===2)b=this.rnd()<.5?1:0;else{b=(sky>>(this.skyI&7))&1;this.skyI++}
    this.reg=((this.reg<<1)|b)&255}
  process(_,outs,P){const out=outs[0],L=out[0],R=out[1]||null,n=L.length,sr=sampleRate;
    const sound=Math.round(P.sound[0]),shape=Math.round(P.shape[0]),data=Math.round(P.data[0]),sky=Math.round(P.sky[0]);
    const a0=P.l0[0],a1=P.l1[0],a2=P.l2[0],a3=P.l3[0],b0=P.s0[0],b1=P.s1[0],b2=P.s2[0],b3=P.s3[0],e0=P.ext0[0],e1=P.ext1[0],e2=P.ext2[0],e3=P.ext3[0];
    const kp=P.pitch[0],kt=P.timbre[0],kw=P.wave[0],kr=P.rate[0],rs=P.reset[0];
    if(this.lastReset!==null&&rs!==this.lastReset){this.l=0;this.clock(data,sky)}this.lastReset=rs;
    for(let i=0;i<n;i++){
      // the LFO first: its value and Steps feed the knobs
      const lfo=shape===0?(this.l<.5?4*this.l-1:3-4*this.l):(this.l<.5?1:-1),st=(this.reg&7)/3.5-1;
      const m0=a0*lfo+b0*st+e0,m1=a1*lfo+b1*st+e1,m2=a2*lfo+b2*st+e2,m3=a3*lfo+b3*st+e3;
      const pitch=kp*Math.pow(2,m0*2);
      const tim=Math.min(1,Math.max(0,kt+m1*.5));
      const wav=Math.min(1,Math.max(0,kw+m2*.5));
      const rate=kr*Math.pow(2,m3*3);
      // the LFO turns: a triangle clocks the register at each peak and trough, a square at each edge
      const l0=this.l;this.l+=rate/sr;if(this.l>=1)this.l-=1;
      if((l0<.5&&this.l>=.5)||this.l<l0)this.clock(data,sky);
      // the voice runs at half the sample rate (held for two samples): the lo-fi grain of a small chip
      if(this.hold<=0){this.hold=2;const dt=2*pitch/sr;let y=0;
        if(sound===0){this.q+=dt*(1+Math.round(wav*6)/2);this.q-=Math.floor(this.q);this.p+=dt;this.p-=Math.floor(this.p);
          y=Math.sin(TAU*this.p+tim*5*Math.sin(TAU*this.q));y=fold(y*(1+wav*3))*.8}
        else if(sound===1){const len=2+Math.round((1-tim)*(1-tim)*60);if(this.gi>=len)this.gi%=len;this.gp+=dt*len;
          while(this.gp>=1){this.gp-=1;this.gi=(this.gi+1)%len;if(this.rnd()<wav*.08)this.tab[this.gi]=this.rnd()*2-1}
          const a=this.tab[this.gi],b=this.tab[(this.gi+1)%len];y=(a+(b-a)*this.gp*(1-tim))*.7}
        else{this.p+=dt;this.p-=Math.floor(this.p);this.q+=dt*(1+tim*7.3);this.q-=Math.floor(this.q);
          const a=this.p<.08+wav*.84?1:0,b=this.q<.5?1:0;y=(a^b)?0.5:-0.5}
        // 6-bit steps on the way out
        this.hv=Math.round(y*32)/32}
      this.hold--;
      // a blocker for the offset, then a soft clip
      const x=this.hv,yb=x-this.x1+.995*this.y1;this.x1=x;this.y1=yb;const v=Math.tanh(yb*1.2)*.6;
      L[i]=v;if(R)R[i]=v}
    if(++this.tick%12===0)this.port.postMessage(this.reg*8192+shape*4096+Math.min(4095,Math.floor(this.l*4000)));
    return true}}
registerProcessor('mots-pocket',Pocket);`;
window.POCKET_WK=WK;   // (tests) the processor's source
let ctx=null,node=null,bus=null,lp=null,failed=false,loading=null,view={lfo:0,reg:0,shape:0},sent={},resets=0;
function build(){const h=H(),c=h&&h.ac();if(!c)return false;if(ctx===c&&node)return true;if(failed)return false;
  if(!(c.audioWorklet&&window.AudioWorkletNode)){failed=true;render();return false}
  if(loading&&ctx===c)return false;ctx=c;sent={};
  loading=c.audioWorklet.addModule(URL.createObjectURL(new Blob([WK],{type:'text/javascript'}))).then(()=>{
    bus=c.createGain();bus.gain.value=0;lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=7000;lp.Q.value=.3;
    node=new AudioWorkletNode(c,'mots-pocket',{numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[2]});node.connect(lp);lp.connect(bus);bus.connect(h.out());
    node.port.onmessage=e=>{const v=+e.data;if(!isFinite(v))return;const r=v%8192;view={reg:Math.floor(v/8192),shape:r>=4096?1:0,lfo:(r%4096)/4000}};send()}).catch(()=>{failed=true;render()});
  return false}
const tgt=(p,v,tc)=>{try{p.setTargetAtTime(v,ctx.currentTime,tc)}catch(e){}};
// a parameter, sent only when it changes (in the app each one crosses to Kotlin): a step for the switches, a glide for the knobs
function setP(name,v,glide){if(!node)return;const o=sent[name];if(o!=null&&Math.abs(o-v)<(glide?1e-4*Math.max(1,Math.abs(v)):1e-9))return;sent[name]=v;
  const p=node.parameters.get(name);if(!p)return;try{if(glide)p.setTargetAtTime(v,ctx.currentTime,glide);else p.setValueAtTime(v,ctx.currentTime)}catch(e){}}
// the knobs as the worklet wants them
const baseNote=()=>{if(PK.tune==='free')return 0;const h=H(),f=h&&h.note?h.note(PK.tune):null;return f&&isFinite(f)&&f>20?f:110};
function pitchHz(){const k=PK.knobs.pitch;if(PK.tune==='free')return 40*Math.pow(2,(k+1)/2*5);let f=baseNote();while(f>440)f/=2;while(f<55)f*=2;return f*Math.pow(2,k*2)}
const rateHz=()=>.05*Math.pow(2,PK.knobs.rate*11);   // 0.05 Hz … 100 Hz
// a knob's cables of one kind, their amounts added
const sumOf=(k,f)=>PK.patch[k].reduce((a,c)=>a+(f(c.src)?c.d:0),0);
let skyWord=0;
function send(){if(!node)return;setP('sound',SOUNDS.indexOf(PK.sound));setP('shape',SHAPES.indexOf(PK.shape));setP('data',DATAS.indexOf(PK.data));setP('sky',skyWord);
  DESTS.slice(0,4).forEach((k,i)=>{setP('l'+i,sumOf(k,s=>s==='lfo'));setP('s'+i,sumOf(k,s=>s==='steps'))})}

/* ---------- the planets: each one's orbit as a wave, from where it stands round the Sun now ---------- */
const kepler=(m,e)=>{e=Math.min(.85,e*3);if(e<1e-4)return m;const M=m*TAU;let E=M;for(let i=0;i<6;i++)E-=(E-e*Math.sin(E)-M)/(1-e*Math.cos(E));
  const v=2*Math.atan2(Math.sqrt(1+e)*Math.sin(E/2),Math.sqrt(1-e)*Math.cos(E/2));return((v/TAU)%1+1)%1};
const yearLen=id=>17.8*Math.sqrt(ORB[id].a);
let PH={},last=0,flash={};
function orbitVal(id){return Math.sin(TAU*kepler(((PH[id]%1)+1)%1,ORB[id].e))}

/* ---------- the clock (25 a second): the planets move, the knobs follow ---------- */
function tick(){const h=H(),c=h&&h.ac();if(!c)return;
  const live=PK.on&&h.playing();
  if(!live){if(bus)tgt(bus.gain,0,.15);last=0;return}
  if(!build())return;tgt(bus.gain,PK.lvl*.8,.1);
  const now=c.currentTime,dt=last?Math.min(.5,now-last):0;last=now;let sky=0;
  IDS.forEach((id,i)=>{if(PH[id]==null){const lo=h.lon?h.lon(id):null;PH[id]=lo!=null?((lo/TAU)%1+1)%1:Math.random()}
    const before=PH[id];PH[id]+=dt*PK.speed/yearLen(id);
    if(Math.floor(PH[id])>Math.floor(before)){flash[id]=performance.now();if(PK.patch.reset.some(c=>c.src===id))setP('reset',++resets)}
    // Sky: the planet's bit is 1 while it stands in the first six signs (its longitude now, not the sped-up orbit)
    const lo=h.lon?h.lon(id):null,deg=lo!=null?((lo*180/Math.PI)%360+360)%360:PH[id]%1*360;if(deg<180)sky|=1<<i});
  if(sky!==skyWord){skyWord=sky;setP('sky',sky)}
  setP('pitch',pitchHz(),.03);setP('timbre',PK.knobs.timbre,.03);setP('wave',PK.knobs.wave,.03);setP('rate',rateHz(),.03);
  DESTS.slice(0,4).forEach((k,i)=>{let v=0;PK.patch[k].forEach(c=>{if(IDS.includes(c.src))v+=c.d*orbitVal(c.src)});setP('ext'+i,v,.05)});
  paint()}
setInterval(tick,40);

/* ---------- switched on and off, and its level, from the mixer ---------- */
function setOn(on){PK.on=!!on;save();if(!on&&bus&&ctx)tgt(bus.gain,0,.15);const c=$('pocketCard');if(c)c.classList.toggle('off',!PK.on)}
function setLvl(x){PK.lvl=clamp(x,0,1);save();if(bus&&PK.on)tgt(bus.gain,PK.lvl*.8,.05)}

/* ---------- the panel, phone first (POCKET-APP): one column, big buttons and sliders, the patch bay a tall panel of thumb-sized jacks ---------- */
function god(id){const h=H(),b=h&&h.body?h.body(id):null;return b?b.god:id}
function colour(id){const h=H(),b=h&&h.body?h.body(id):null;return b&&b.color?b.color:'#c9984f'}
const srcName=s=>IDS.includes(s)?god(s):T.srcs[s];
function seg(key,name,list,cur,names,tips){return `<div class="pkseg" role="group" aria-label="${esc(name)}" data-key="${key}" style="--n:${list.length}"><span class="lab">${esc(name)}</span><div class="pkbtns">${list.map(k=>`<button type="button" data-v="${k}" aria-pressed="${k===cur}" title="${esc(tips?tips[k]:'')}">${esc(names[k])}</button>`).join('')}</div></div>`}
function knob(k){const v=PK.knobs[k],lo=k==='pitch'?-100:0;return `<div class="pkknob" title="${esc(T.knobTips[k])}"><label for="pk_${k}">${esc(T.knobs[k])}</label><input type="range" id="pk_${k}" data-k="${k}" min="${lo}" max="100" value="${Math.round(v*100)}"></div>`}
function render(){const C=$('pocketctl');if(!C)return;$('pocketTitle').firstChild.nodeValue=T.title+' ';{const c=$('pocketCard');if(c)c.setAttribute('aria-label',T.title)}$('pocketHint').textContent=T.hint;
  C.innerHTML=(failed?`<p class="small pkwarn">${esc(T.noWorklet)}</p>`:'')+
    `<div class="pkpanel"><canvas id="pkScope" width="640" height="120" aria-label="${esc(T.scope)}" role="img"></canvas>
    ${seg('sound',T.sound,SOUNDS,PK.sound,T.sounds,T.soundTips)}
    <div class="pkknobs">${['pitch','timbre','wave','rate'].map(knob).join('')}</div>
    ${seg('shape',T.shape,SHAPES,PK.shape,T.shapes)}${seg('data',T.data,DATAS,PK.data,T.datas,T.dataTips)}
    <div class="pkrow"><label for="pkTune">${esc(T.tune)}</label><select id="pkTune"><option value="free"${PK.tune==='free'?' selected':''}>${esc(T.free)}</option>${IDS.map(id=>`<option value="${id}"${id===PK.tune?' selected':''}>${esc(god(id))}</option>`).join('')}</select></div>
    <div class="pkknob" title="${esc(T.speedTip)}"><label for="pkSpeed">${esc(T.speed)} <output id="pkSpeedOut">×${PK.speed}</output></label><input type="range" id="pkSpeed" min="0" max="7" step="1" value="${Math.round(Math.log2(PK.speed))}"></div>
    <h3 class="pkh">${esc(T.patch)}</h3>
    <p class="small pkwtip">${esc(T.wireTip)}</p><svg id="pkWires" viewBox="0 0 360 380" role="group" aria-label="${esc(T.patch)}"></svg>
    <div class="pkamts" id="pkAmts"></div></div>`;
  C.querySelectorAll('.pkknobs input').forEach(x=>x.oninput=()=>{PK.knobs[x.dataset.k]=x.value/100;save()});
  C.querySelectorAll('.pkseg').forEach(g=>{const key=g.dataset.key;g.querySelectorAll('button').forEach(b=>b.onclick=()=>{PK[key]=b.dataset.v;save();send();
    g.querySelectorAll('button').forEach(o=>o.setAttribute('aria-pressed',String(o===b)))})});
  $('pkTune').onchange=e=>{PK.tune=e.target.value;save()};
  $('pkSpeed').oninput=e=>{PK.speed=Math.pow(2,+e.target.value);$('pkSpeedOut').textContent='×'+PK.speed;save()};
  wires();amounts();setOn(PK.on)}
// under the patch bay, each knob's cables: where from, how much (Reset has no amount), and ✕ to unplug that one
function amounts(){const A=$('pkAmts');if(!A)return;
  A.innerHTML=DESTS.map(k=>{const L=PK.patch[k];if(!L.length)return `<div class="pkamt empty" data-k="${k}"><span class="who">${esc(T.none)} <span class="arr" aria-hidden="true">→</span> <b>${esc(T.dests[k])}</b></span></div>`;
    return L.map((c,i)=>`<div class="pkamt" data-k="${k}" data-i="${i}" style="--c:${srcCol(c.src)}">
    <span class="who">${esc(srcName(c.src))} <span class="arr" aria-hidden="true">→</span> <b>${esc(T.dests[k])}</b></span>
    <button type="button" class="x" aria-label="${esc(T.unplug+': '+srcName(c.src)+' → '+T.dests[k])}" title="${esc(T.unplug)}">✕</button>
    ${k==='reset'?'':`<input type="range" min="0" max="100" value="${Math.round(c.d*100)}" aria-label="${esc(srcName(c.src)+' → '+T.dests[k]+': '+T.depth)}" title="${esc(T.depth)}">`}</div>`).join('')}).join('');
  A.querySelectorAll('.pkamt[data-i]').forEach(r=>{const k=r.dataset.k,i=+r.dataset.i,d=r.querySelector('input');
    if(d)d.oninput=()=>{const c=PK.patch[k][i];if(c){c.d=d.value/100;save();send()}};
    r.querySelector('.x').onclick=()=>{PK.patch[k].splice(i,1);changed()}})}

/* ---------- (POCKET-WIRES, Martin 18 Dec: "Can we draw wires as links"; POCKET-APP 19 Dec: for a thumb; POCKET-MULTI 19 Dec: several
   cables into one knob) the patch bay: the sources (the LFO, Steps and the eight planets) in two rows at the top, the five knobs along the
   bottom, every jack about a thumb wide. A cable is dragged from a source to a knob (the nearest jack within reach takes it, so a thumb
   need not be exact), or a source is tapped and then a knob. A knob takes up to MAXC cables, whose effects add up, and a source can feed
   any number of knobs (one cable from a source to a given knob). A knob's newest cable end can be picked up and dropped on another knob,
   or dropped anywhere else to unplug it; a tap on a plugged knob unplugs its newest cable; ✕ in the list below unplugs any one. Reset
   takes only planets. The cables sag, in the colour of their source, and glow as their planet comes round. A swipe that starts away from
   the jacks scrolls the page as usual. ---------- */
const SVGNS='http://www.w3.org/2000/svg',VW=360,VH=380;
const SRCJ=['lfo','steps'].concat(IDS);
const SPOS=s=>{const i=SRCJ.indexOf(s);return{x:36+(i%5)*72,y:i<5?52:150}},DPOS=k=>({x:36+DESTS.indexOf(k)*72,y:316});
const srcCol=s=>IDS.includes(s)?colour(s):s==='lfo'?'#e9c46a':'#9fd3c7';
const cableD=(a,b)=>{const sag=50+Math.abs(b.x-a.x)*.25;return `M${a.x},${a.y} C${a.x},${a.y+sag} ${b.x},${b.y-sag*.55} ${b.x},${b.y}`};
const REACH=40;   // how far from a jack's centre a touch still finds it (viewBox units; a jack is 52 across)
let armed=null,drag=null;
const svgEl=(n,at)=>{const e=document.createElementNS(SVGNS,n);for(const k in at)e.setAttribute(k,at[k]);return e};
function nearest(p,kind){let best=null,bd=1e9;(kind==='s'?SRCJ:DESTS).forEach(x=>{const q=kind==='s'?SPOS(x):DPOS(x),d=Math.hypot(q.x-p.x,q.y-p.y);if(d<bd){bd=d;best=x}});return bd<=REACH?best:null}
const has=k=>PK.patch[k].length>0;
// about how wide a label is at 13 px: CJK and kana a full em, capitals and wide letters more than the rest
const textW=t=>[...t].reduce((w,c)=>w+(c.codePointAt(0)>=0x2E80?13:/[A-ZÆØÅ]|[mwMW]/.test(c)?9:/[ilj.,’ ]/.test(c)?3.6:7),0);
function wires(){const S=$('pkWires');if(!S)return;S.textContent='';
  const gC=svgEl('g',{class:'cables'}),gJ=svgEl('g',{}),gT=svgEl('g',{class:'labels'});
  const jack=(p,cls,data,label,ring,lx,ly)=>{const g=svgEl('g',Object.assign({class:'jack '+cls,tabindex:'0',role:'button','aria-label':label},data));
    g.appendChild(svgEl('circle',{cx:p.x,cy:p.y,r:26,class:'plate'}));
    g.appendChild(svgEl('circle',{cx:p.x,cy:p.y,r:17,fill:'rgba(0,0,0,.4)',stroke:ring,'stroke-width':4,class:'ring'}));g.appendChild(svgEl('circle',{cx:p.x,cy:p.y,r:7,fill:'#05060c'}));
    const t=svgEl('text',{x:lx,y:ly,'text-anchor':'middle'});
    // a long label (in some languages): on two lines at a space, growing away from the jack, or else squeezed to fit its column
    const sp=label.length>10?[...label.matchAll(/ /g)].map(m=>m.index).sort((x,y)=>Math.abs(x-label.length/2)-Math.abs(y-label.length/2))[0]:undefined;
    if(sp!==undefined){const up=ly<p.y;[label.slice(0,sp),label.slice(sp+1)].forEach((w,i)=>{const ts=svgEl('tspan',{x:lx,y:ly+(up?(i-1)*14:i*14)});ts.textContent=w;t.appendChild(ts)})}
    else{t.textContent=label;}
    gT.appendChild(t);gJ.appendChild(g)};
  SRCJ.forEach(s=>{const p=SPOS(s),nm=srcName(s);jack(p,'src'+(armed===s?' armed':''),{'data-s':s},nm,srcCol(s),p.x,p.y-32)});
  DESTS.forEach(k=>{const p=DPOS(k),L=PK.patch[k];jack(p,'dst'+(L.length?' plugged':''),{'data-k':k},T.dests[k],'rgba(233,224,200,.6)',p.x,p.y+46);
    // several plugs in one jack sit side by side
    const shown=L.filter((c,i)=>SRCJ.includes(c.src)&&!(drag&&drag.moved&&drag.from===k&&drag.idx===i)),n=shown.length;
    shown.forEach((c,i)=>{const a=SPOS(c.src),col=srcCol(c.src),b={x:p.x+(i-(n-1)/2)*(n>2?9:12),y:p.y};
      gC.appendChild(svgEl('path',{d:cableD(a,b),class:'cable','data-s':c.src,stroke:col,style:'color:'+col}));
      gC.appendChild(svgEl('circle',{cx:a.x,cy:a.y,r:9,fill:col}));gC.appendChild(svgEl('circle',{cx:b.x,cy:b.y,r:n>1?7:9,fill:col}))})});
  S.appendChild(gJ);S.appendChild(gC);S.appendChild(gT);
  // any label line wider than its column (wide scripts, long words) is squeezed to fit (estimated: the panel may be folded, with no layout)
  gT.querySelectorAll('text').forEach(t=>{const L=t.querySelectorAll('tspan');(L.length?[...L]:[t]).forEach(e=>{if(textW(e.textContent)>66){e.setAttribute('textLength',66);e.setAttribute('lengthAdjust','spacingAndGlyphs')}})});
  if(S._wired)return;S._wired=true;
  const pt=e=>{const r=S.getBoundingClientRect();return{x:(e.clientX-r.left)*VW/r.width,y:(e.clientY-r.top)*VH/r.height}};
  // a touch that lands on a jack is the patch bay's, not the page's scroll
  S.addEventListener('touchstart',e=>{const t=e.touches[0];if(!t)return;const p=pt(t);if(nearest(p,'s')||nearest(p,'d'))e.preventDefault()},{passive:false});
  S.addEventListener('pointerdown',e=>{const p=pt(e),s=nearest(p,'s'),k=s?null:nearest(p,'d');
    // a source is armed and a knob is tapped: one more cable into it (on a touch screen there is no click after a touch the patch bay took)
    if(k&&armed){e.preventDefault();plug(k,armed);armed=null;wires();return}
    if(!s&&!(k&&has(k)))return;e.preventDefault();
    // from a knob: its newest cable is picked up
    const idx=k?PK.patch[k].length-1:-1,c=k?PK.patch[k][idx]:null,src=s||c.src;
    drag={s:src,d:c?c.d:null,from:s?null:k,idx,moved:false,x0:e.clientX,y0:e.clientY,start:SPOS(src),path:svgEl('path',{class:'cable live',stroke:srcCol(src)}),over:null};
    try{S.setPointerCapture(e.pointerId)}catch(x){}});
  S.addEventListener('pointermove',e=>{if(!drag)return;if(!drag.moved&&Math.hypot(e.clientX-drag.x0,e.clientY-drag.y0)>8){drag.moved=true;if(drag.from)wires();S.appendChild(drag.path)}
    if(!drag.moved)return;const p=pt(e),k=nearest(p,'d');drag.path.setAttribute('d',cableD(drag.start,k?DPOS(k):p));
    if(k!==drag.over){S.querySelectorAll('.jack.dst').forEach(j=>j.classList.toggle('over',j.dataset.k===k));drag.over=k}});
  const end=(e,cancel)=>{if(!drag)return;const d=drag;drag=null;d.path.remove();S.querySelectorAll('.jack.over').forEach(j=>j.classList.remove('over'));
    if(cancel){wires();return}
    if(!d.moved){if(d.from)plug(d.from,'off');else{armed=armed===d.s?null:d.s;wires()}return}
    const k=nearest(pt(e),'d');
    if(!d.from){if(k)plug(k,d.s);else wires();return}
    if(k===d.from){wires();return}
    // a lifted cable: to another knob that can take it, or nowhere (unplugged); a knob that can't take it leaves it where it was
    if(k&&!canTake(k,d.s)){refuse(k);wires();return}
    PK.patch[d.from].splice(d.idx,1);if(k)plug(k,d.s,d.d);else changed()};
  S.addEventListener('pointerup',e=>end(e,false));S.addEventListener('pointercancel',e=>end(e,true));
  // a mouse click on a knob's jack while a source is armed (pointerdown has usually taken it already)
  S.addEventListener('click',e=>{if(!armed)return;const k=nearest(pt(e),'d');if(k){plug(k,armed);armed=null;wires()}});
  S.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const j=e.target.closest('.jack');if(!j)return;e.preventDefault();
    if(j.dataset.s){armed=armed===j.dataset.s?null:j.dataset.s;wires();const n=S.querySelector(`.jack[data-s="${j.dataset.s}"]`);if(n)n.focus()}
    else{const k=j.dataset.k;if(armed){plug(k,armed);armed=null}else if(has(k))plug(k,'off');const n=S.querySelector(`.jack[data-k="${k}"]`);if(n)n.focus()}})}
const okFor=(k,s)=>k!=='reset'||IDS.includes(s);
// a knob can take this source: the right kind, not already plugged in, and room for one more
const canTake=(k,s)=>okFor(k,s)&&(PK.patch[k].some(c=>c.src===s)||PK.patch[k].length<MAXC);
function refuse(k){const j=$('pkWires').querySelector('.jack[data-k="'+k+'"]');if(j){j.classList.add('no');setTimeout(()=>j.classList.remove('no'),450)}}
function changed(){save();send();wires();amounts()}
// a cable from s into knob k ('off': the knob's newest cable out); d, its amount when it is a cable moved from another knob
function plug(k,s,d){if(!PK.patch[k]){wires();amounts();return}
  const L=PK.patch[k];
  if(s==='off'){L.pop();changed();return}
  if(!canTake(k,s)){refuse(k);if(okFor(k,s)&&L.length>=MAXC&&typeof toast==='function')try{toast(T.full,2500)}catch(e){}wires();return}
  if(L.some(c=>c.src===s)){wires();return}
  L.push({src:s,d:d!=null?d:k==='reset'?1:.5});changed();
  try{if(navigator.vibrate&&navigator.userActivation&&navigator.userActivation.hasBeenActive)navigator.vibrate(12)}catch(e){}}
// the scope: the LFO as a moving dot on its wave, the eight bits of the register (the last three, which make Steps, brighter); the cables
// of planets coming round glow
function paint(){const cv=$('pkScope');if(!cv||cv.offsetParent===null)return;const g=cv.getContext('2d'),W=cv.width,Hh=cv.height;g.clearRect(0,0,W,Hh);
  const lw=W*.5;g.strokeStyle='rgba(233,224,200,.35)';g.lineWidth=2;g.beginPath();
  for(let x=0;x<=lw;x+=3){const u=x/lw,y=view.shape===0?(u<.5?4*u-1:3-4*u):(u<.5?1:-1);g.lineTo(x+8,Hh/2-y*Hh*.36)}g.stroke();
  const u=view.lfo||0,y=view.shape===0?(u<.5?4*u-1:3-4*u):(u<.5?1:-1);g.fillStyle='#e9c46a';g.beginPath();g.arc(u*lw+8,Hh/2-y*Hh*.36,8,0,TAU);g.fill();
  const bw=(W-lw-32)/8;for(let i=0;i<8;i++){const on=(view.reg>>(7-i))&1,last3=i>=5;g.fillStyle=on?(last3?'#e9c46a':'rgba(233,196,106,.45)'):'rgba(255,255,255,.08)';
    g.fillRect(lw+24+i*bw,Hh*.28,bw-5,Hh*.44)}
  const t=performance.now();document.querySelectorAll('#pkWires .cable[data-s]').forEach(c=>{const s=c.dataset.s;c.classList.toggle('hit',IDS.includes(s)&&t-(flash[s]||0)<260)})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render);else render();

window.POCKET={PK,setOn,setLvl,render};
})();
