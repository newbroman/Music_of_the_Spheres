
/* ---------- con: the sounds of the constellations. Each star of a figure sings in its own voice, by the Galaxy engine's rules; a melody
   traced along the figure's lines, or all its stars as one breathing chord; and a short line spoken by the figure (or, for the modern ones,
   who named it). Shared by the dial, the Flight and Meditate (window.CON). The data are galaxy/constellations.json (the IAU / Sky &
   Telescope figures as digitised by Stellarium, every star a row of stars.json, with its voice numbers computed by galaxy.js at build
   time) and galaxy/conlines_<lang>.json (the spoken lines; voice/<lang>/con_<id>.mp3 when voice/manifest.json lists it, else the
   device's speech).
   The rules (stated on the card): a star's tone is the peak of its light lowered forty octaves; its body (the octaves below for giants,
   thin for dwarfs, glassy odd partials for white dwarfs) from its luminosity class; its timbre from its spectral lines (the 3 strongest as
   notches, folded about its tone) — or, when the page's sound is "Spectral lines", its line chord (its 6 strongest lines at their own
   forty-octave pitches); a vibrato at its rotation; loudness from its apparent brightness (galaxy.js's loudness: 1 at −1.5 mag, 0 at 6.5,
   with a floor so the faintest still sound); pan from its place in the figure, left to right as seen (north up); a note rings 0.9 s +
   2.2 s × its brightness. Melody: the walk along the lines (constellations.json "tr"), the time to the next star 0.14 s per degree of the
   line on the sky (0.5–2.4 s), a short breath where the walk turns back to a branch, then all its stars together as a chord. Chord: all
   its stars at once, each breathing at its own rate (its pulsation, as the engine's breathing); "Depth" (a choice, not physics) delays
   each star by 3.5 s × its distance / the farthest's. Voices: the chord takes the figure's brightest N stars (Eco 6, phone 10, else 16,
   High 24). Output: its own little chain (a gentle compressor and a soft clip at −3 dBFS) into the page's context, the page's music
   ducked while it sounds; or, in Meditate, straight into the page's own chain. ---------- */
(()=>{
"use strict";
const MOTS=window.MOTS=window.MOTS||{};
if(window.CON)return;
const LANG=(document.documentElement.lang||'en').slice(0,2);
const LOC={en:'en-GB',pl:'pl-PL',cy:'cy-GB',de:'de-DE',es:'es-ES',fr:'fr-FR',it:'it-IT',zh:'zh-CN',ja:'ja-JP',vi:'vi-VN',bg:'bg-BG',pt:'pt-BR',nn:'nn-NO',nb:'nb-NO'}[LANG]||'en-GB';
const BASE=LANG==='en'||!/\/(pl|cy|de|es|fr|it|zh|ja|vi|bg|pt|nb|nn)\/[^/]*$/.test(location.pathname)?'./':'../';
const LOWPOWER=matchMedia('(hover:none)').matches||/Android|iPhone|iPad/i.test(navigator.userAgent);
const REDUCED=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fill=(t,o)=>String(t).replace(/\{(\w+)\}/g,(m,k)=>o&&o[k]!=null?o[k]:m);
const nf=(x,d)=>{try{return Number(x).toLocaleString(LOC,{maximumFractionDigits:d||0})}catch(e){return String(Math.round(x))}};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const LY=3.2615637769;
/* ---------- words ---------- */
const TA={
 en:{lyS:'ly',hear:'Hear its stars',mel:'Melody',chd:'Chord',play:'Play',stop:'Stop',depth:'Depth',myth:'Hear the myth',fact:'Who named it',anc:'One of Ptolemy’s 48',mod:'Modern',argo:'part of the ship Argo',stars:'{n} stars',
   near:'Nearest: {s}, {ly} light-years',far:'Farthest: {s}, {ly} light-years',apart:'Its stars only look close together: they lie at very different distances.',seen:'north up, as seen from Earth',how:'How it sounds',
   r1:'Each star sings in its own voice: the peak of its light lowered forty octaves, coloured by its spectral lines (with “Spectral lines” chosen, its line chord).',
   r2:'Brighter stars are louder and ring longer; each is panned by its place in the figure, left to right as you see it.',
   r3:'Melody: the figure traced along its lines, the length of each line on the sky setting the time to the next star; it ends with all its stars together.',
   r4:'Chord: all its stars at once, each breathing at its own pace.',
   r5:'Depth is a choice, not physics: each star enters a little later the farther it is ({s} s for the farthest).',
   r6:'On this device the chord takes its {n} brightest stars.',sign:'Sign of the zodiac',pick:'Constellations',find:'Find a constellation',none:'Nothing found',figs:'Figures',close:'Close',
   load:'Loading the constellations…',rec:'recorded voice',dev:'device voice',all:'All 88 constellations',hearCon:'Its stars as a slow melody along the figure, with the chord breathing between; its myth as the introduction.'},
 pl:{lyS:'lś',hear:'Posłuchaj gwiazd',mel:'Melodia',chd:'Akord',play:'Odtwórz',stop:'Zatrzymaj',depth:'Głębia',myth:'Posłuchaj mitu',fact:'Kto go nazwał',anc:'Jeden z 48 Ptolemeusza',mod:'Nowożytny',argo:'część statku Argo',stars:'gwiazd: {n}',
   near:'Najbliższa: {s}, {ly} lat świetlnych',far:'Najdalsza: {s}, {ly} lat świetlnych',apart:'Jego gwiazdy tylko wydają się bliskie: leżą w bardzo różnych odległościach.',seen:'północ u góry, widok z Ziemi',how:'Jak to brzmi',
   r1:'Każda gwiazda śpiewa własnym głosem: szczyt jej światła obniżony o czterdzieści oktaw, zabarwiony jej liniami widmowymi (gdy wybrano „Linie widmowe” – jej akord linii).',
   r2:'Jaśniejsze gwiazdy brzmią głośniej i dłużej; każda jest ustawiona w panoramie według miejsca w figurze, od lewej do prawej, tak jak ją widzisz.',
   r3:'Melodia: figura prześledzona wzdłuż linii, a długość każdej linii na niebie wyznacza czas do następnej gwiazdy; na końcu wszystkie gwiazdy razem.',
   r4:'Akord: wszystkie gwiazdy naraz, każda oddycha we własnym tempie.',
   r5:'Głębia to wybór, nie fizyka: każda gwiazda wchodzi nieco później, im jest dalej ({s} s dla najdalszej).',
   r6:'Na tym urządzeniu akord tworzy {n} najjaśniejszych gwiazd.',sign:'Znak zodiaku',pick:'Gwiazdozbiory',find:'Znajdź gwiazdozbiór',none:'Nic nie znaleziono',figs:'Figury',close:'Zamknij',
   load:'Wczytuję gwiazdozbiory…',rec:'nagrany głos',dev:'głos urządzenia',all:'Wszystkie 88 gwiazdozbiorów',hearCon:'Jego gwiazdy jako powolna melodia wzdłuż figury, a między nimi oddychający akord; mit jako wprowadzenie.'},
 cy:{lyS:'bl',hear:'Gwrando ar ei sêr',mel:'Alaw',chd:'Cord',play:'Chwarae',stop:'Stopio',depth:'Dyfnder',myth:'Gwrando ar y chwedl',fact:'Pwy a’i henwodd',anc:'Un o 48 Ptolemi',mod:'Modern',argo:'rhan o’r llong Argo',stars:'{n} seren',
   near:'Agosaf: {s}, {ly} blwyddyn golau',far:'Pellaf: {s}, {ly} blwyddyn golau',apart:'Dim ond edrych yn agos at ei gilydd y mae ei sêr: maent ar bellteroedd gwahanol iawn.',seen:'y gogledd i fyny, fel y’i gwelir o’r Ddaear',how:'Sut mae’n swnio',
   r1:'Mae pob seren yn canu yn ei llais ei hun: brig ei golau wedi’i ostwng ddeugain wythfed, wedi’i liwio gan ei llinellau sbectrol (gyda “Llinellau sbectrol”, cord ei llinellau).',
   r2:'Mae sêr disgleiriach yn uwch ac yn canu’n hirach; mae pob un wedi’i phanio yn ôl ei lle yn y ffigur, o’r chwith i’r dde fel y’i gwelwch.',
   r3:'Alaw: olrhain y ffigur ar hyd ei linellau, hyd pob llinell yn yr awyr yn gosod yr amser at y seren nesaf; mae’n gorffen â’i holl sêr gyda’i gilydd.',
   r4:'Cord: ei holl sêr ar unwaith, pob un yn anadlu ar ei chyflymder ei hun.',
   r5:'Dewis yw dyfnder, nid ffiseg: mae pob seren yn dod i mewn ychydig yn hwyrach po bellaf ydyw ({s} e i’r bellaf).',
   r6:'Ar y ddyfais hon mae’r cord yn defnyddio ei {n} seren ddisgleiriaf.',sign:'Arwydd y sidydd',pick:'Cytserau',find:'Chwilio am gytser',none:'Dim canlyniad',figs:'Ffigurau',close:'Cau',
   load:'Yn llwytho’r cytserau…',rec:'llais wedi’i recordio',dev:'llais y ddyfais',all:'Pob un o’r 88 cytser',hearCon:'Ei sêr fel alaw araf ar hyd y ffigur, a’r cord yn anadlu rhyngddynt; ei chwedl yn gyflwyniad.'},
 de:{lyS:'Lj',hear:'Seine Sterne hören',mel:'Melodie',chd:'Akkord',play:'Abspielen',stop:'Stopp',depth:'Tiefe',myth:'Den Mythos hören',fact:'Wer es benannte',anc:'Eines der 48 des Ptolemäus',mod:'Neuzeitlich',argo:'Teil des Schiffes Argo',stars:'{n} Sterne',
   near:'Am nächsten: {s}, {ly} Lichtjahre',far:'Am fernsten: {s}, {ly} Lichtjahre',apart:'Seine Sterne scheinen nur nah beieinander: Sie stehen in sehr verschiedenen Entfernungen.',seen:'Norden oben, von der Erde aus gesehen',how:'Wie es klingt',
   r1:'Jeder Stern singt mit eigener Stimme: das Maximum seines Lichts, vierzig Oktaven tiefer, gefärbt von seinen Spektrallinien (mit „Spektrallinien“ als sein Linienakkord).',
   r2:'Hellere Sterne klingen lauter und länger; jeder steht im Stereobild an seinem Platz in der Figur, von links nach rechts, wie du sie siehst.',
   r3:'Melodie: die Figur entlang ihrer Linien nachgezeichnet; die Länge jeder Linie am Himmel bestimmt die Zeit bis zum nächsten Stern; am Ende klingen alle Sterne zusammen.',
   r4:'Akkord: alle Sterne zugleich, jeder atmet in seinem eigenen Tempo.',
   r5:'Tiefe ist eine Wahl, keine Physik: Jeder Stern setzt etwas später ein, je weiter er entfernt ist ({s} s für den fernsten).',
   r6:'Auf diesem Gerät bilden seine {n} hellsten Sterne den Akkord.',sign:'Tierkreiszeichen',pick:'Sternbilder',find:'Sternbild suchen',none:'Nichts gefunden',figs:'Figuren',close:'Schließen',
   load:'Die Sternbilder werden geladen …',rec:'aufgenommene Stimme',dev:'Gerätestimme',all:'Alle 88 Sternbilder',hearCon:'Seine Sterne als langsame Melodie entlang der Figur, dazwischen der atmende Akkord; sein Mythos als Einführung.'},
 es:{lyS:'a. l.',hear:'Escuchar sus estrellas',mel:'Melodía',chd:'Acorde',play:'Reproducir',stop:'Detener',depth:'Profundidad',myth:'Escuchar el mito',fact:'Quién la nombró',anc:'Una de las 48 de Ptolomeo',mod:'Moderna',argo:'parte de la nave Argo',stars:'{n} estrellas',
   near:'La más cercana: {s}, a {ly} años luz',far:'La más lejana: {s}, a {ly} años luz',apart:'Sus estrellas solo parecen juntas: están a distancias muy diferentes.',seen:'norte arriba, vista desde la Tierra',how:'Cómo suena',
   r1:'Cada estrella canta con su propia voz: el pico de su luz, cuarenta octavas más abajo, coloreado por sus líneas espectrales (con «Líneas espectrales», su acorde de líneas).',
   r2:'Las estrellas más brillantes suenan más fuerte y más tiempo; cada una se sitúa en el estéreo según su lugar en la figura, de izquierda a derecha tal como la ves.',
   r3:'Melodía: la figura recorrida por sus líneas; la longitud de cada línea en el cielo marca el tiempo hasta la estrella siguiente; termina con todas sus estrellas juntas.',
   r4:'Acorde: todas sus estrellas a la vez, cada una respirando a su propio ritmo.',
   r5:'La profundidad es una elección, no física: cada estrella entra un poco más tarde cuanto más lejos está ({s} s para la más lejana).',
   r6:'En este dispositivo el acorde usa sus {n} estrellas más brillantes.',sign:'Signo del zodiaco',pick:'Constelaciones',find:'Buscar una constelación',none:'No se encontró nada',figs:'Figuras',close:'Cerrar',
   load:'Cargando las constelaciones…',rec:'voz grabada',dev:'voz del dispositivo',all:'Las 88 constelaciones',hearCon:'Sus estrellas como una melodía lenta a lo largo de la figura, con el acorde respirando entre medias; su mito como introducción.'},
 fr:{lyS:'a.-l.',hear:'Écouter ses étoiles',mel:'Mélodie',chd:'Accord',play:'Jouer',stop:'Arrêter',depth:'Profondeur',myth:'Écouter le mythe',fact:'Qui l’a nommée',anc:'L’une des 48 de Ptolémée',mod:'Moderne',argo:'partie du navire Argo',stars:'{n} étoiles',
   near:'La plus proche : {s}, à {ly} années-lumière',far:'La plus lointaine : {s}, à {ly} années-lumière',apart:'Ses étoiles ne semblent proches qu’en apparence : elles sont à des distances très différentes.',seen:'nord en haut, vue depuis la Terre',how:'Comment elle sonne',
   r1:'Chaque étoile chante de sa propre voix : le pic de sa lumière abaissé de quarante octaves, coloré par ses raies spectrales (avec « Raies spectrales », son accord de raies).',
   r2:'Les étoiles plus brillantes sonnent plus fort et plus longtemps ; chacune est placée dans l’espace stéréo selon sa place dans la figure, de gauche à droite comme vous la voyez.',
   r3:'Mélodie : la figure parcourue le long de ses lignes ; la longueur de chaque ligne dans le ciel fixe le temps jusqu’à l’étoile suivante ; elle finit par toutes ses étoiles ensemble.',
   r4:'Accord : toutes ses étoiles à la fois, chacune respirant à son propre rythme.',
   r5:'La profondeur est un choix, pas de la physique : chaque étoile entre un peu plus tard qu’elle est lointaine ({s} s pour la plus lointaine).',
   r6:'Sur cet appareil, l’accord prend ses {n} étoiles les plus brillantes.',sign:'Signe du zodiaque',pick:'Constellations',find:'Chercher une constellation',none:'Rien trouvé',figs:'Figures',close:'Fermer',
   load:'Chargement des constellations…',rec:'voix enregistrée',dev:'voix de l’appareil',all:'Les 88 constellations',hearCon:'Ses étoiles en lente mélodie le long de la figure, l’accord respirant entre deux ; son mythe en introduction.'},
 it:{lyS:'a.l.',hear:'Ascolta le sue stelle',mel:'Melodia',chd:'Accordo',play:'Suona',stop:'Ferma',depth:'Profondità',myth:'Ascolta il mito',fact:'Chi la nominò',anc:'Una delle 48 di Tolomeo',mod:'Moderna',argo:'parte della nave Argo',stars:'{n} stelle',
   near:'La più vicina: {s}, a {ly} anni luce',far:'La più lontana: {s}, a {ly} anni luce',apart:'Le sue stelle sembrano vicine solo in apparenza: si trovano a distanze molto diverse.',seen:'nord in alto, vista dalla Terra',how:'Come suona',
   r1:'Ogni stella canta con la propria voce: il picco della sua luce abbassato di quaranta ottave, colorato dalle sue righe spettrali (con «Righe spettrali», il suo accordo di righe).',
   r2:'Le stelle più brillanti suonano più forte e più a lungo; ognuna è collocata nello stereo secondo il suo posto nella figura, da sinistra a destra come la vedi.',
   r3:'Melodia: la figura percorsa lungo le sue linee; la lunghezza di ogni linea nel cielo stabilisce il tempo fino alla stella seguente; finisce con tutte le sue stelle insieme.',
   r4:'Accordo: tutte le sue stelle insieme, ognuna respira al proprio ritmo.',
   r5:'La profondità è una scelta, non fisica: ogni stella entra un po’ più tardi quanto più è lontana ({s} s per la più lontana).',
   r6:'Su questo dispositivo l’accordo usa le sue {n} stelle più brillanti.',sign:'Segno dello zodiaco',pick:'Costellazioni',find:'Cerca una costellazione',none:'Nessun risultato',figs:'Figure',close:'Chiudi',
   load:'Caricamento delle costellazioni…',rec:'voce registrata',dev:'voce del dispositivo',all:'Tutte le 88 costellazioni',hearCon:'Le sue stelle in una lenta melodia lungo la figura, con l’accordo che respira tra l’una e l’altra; il suo mito come introduzione.'},
 zh:{lyS:'光年',hear:'聆听它的星',mel:'旋律',chd:'和弦',play:'播放',stop:'停止',depth:'纵深',myth:'聆听神话',fact:'谁为它命名',anc:'托勒密四十八星座之一',mod:'近代星座',argo:'南船座的一部分',stars:'{n} 颗星',
   near:'最近：{s}，{ly} 光年',far:'最远：{s}，{ly} 光年',apart:'它的星只是看上去靠在一起：它们的距离相差很大。',seen:'北在上，从地球看',how:'怎样发声',
   r1:'每颗星用自己的声音歌唱：其光谱峰值降低四十个八度，并带上它的谱线色彩（选择“谱线”时，是它的谱线和弦）。',
   r2:'越亮的星越响、余音越长；每颗星按它在图形中的位置从左到右分布在立体声中，如你所见。',
   r3:'旋律：沿图形的连线描画，每条线在天空中的长度决定到下一颗星的时间；最后所有星一起响起。',
   r4:'和弦：所有星同时发声，各自以自己的节奏呼吸。',
   r5:'纵深是一种选择，不是物理：越远的星进入得越晚（最远的星晚 {s} 秒）。',
   r6:'在此设备上，和弦只用它最亮的 {n} 颗星。',sign:'黄道星座',pick:'星座',find:'查找星座',none:'未找到',figs:'连线',close:'关闭',
   load:'正在载入星座……',rec:'录制的声音',dev:'设备语音',all:'全部八十八个星座',hearCon:'它的星沿着图形奏出缓慢的旋律，其间是呼吸的和弦；以它的神话作为开场。'},
 ja:{lyS:'光年',hear:'星々を聴く',mel:'旋律',chd:'和音',play:'再生',stop:'停止',depth:'奥行き',myth:'神話を聴く',fact:'名づけた人',anc:'プトレマイオスの48星座のひとつ',mod:'近代の星座',argo:'アルゴー船座の一部',stars:'{n} 個の星',
   near:'最も近い星：{s}、{ly} 光年',far:'最も遠い星：{s}、{ly} 光年',apart:'星々は近くに見えるだけで、距離はまったく違います。',seen:'北が上、地球から見た姿',how:'音のしくみ',
   r1:'星はそれぞれ自分の声で歌います。光のピークを40オクターブ下げ、スペクトル線で色づけた音です（「スペクトル線」を選ぶと線の和音）。',
   r2:'明るい星ほど大きく長く響きます。星座の中の位置に合わせて、見たとおり左から右へ定位します。',
   r3:'旋律：星座の線をたどります。空の上の線の長さが次の星までの時間を決め、最後にすべての星が一緒に鳴ります。',
   r4:'和音：すべての星が同時に鳴り、それぞれの速さで呼吸します。',
   r5:'奥行きは物理ではなく選択です。遠い星ほど少し遅れて入ります（最も遠い星で {s} 秒）。',
   r6:'この端末では、和音に明るい {n} 個の星を使います。',sign:'黄道十二宮',pick:'星座',find:'星座をさがす',none:'見つかりません',figs:'星座線',close:'閉じる',
   load:'星座を読み込み中…',rec:'録音の声',dev:'端末の音声',all:'88星座すべて',hearCon:'星座の線に沿ったゆっくりした旋律と、その間に呼吸する和音。神話が導入になります。'},
 vi:{lyS:'năm AS',hear:'Nghe các ngôi sao',mel:'Giai điệu',chd:'Hợp âm',play:'Phát',stop:'Dừng',depth:'Chiều sâu',myth:'Nghe thần thoại',fact:'Ai đặt tên',anc:'Một trong 48 chòm của Ptolemy',mod:'Chòm sao hiện đại',argo:'một phần của con thuyền Argo',stars:'{n} ngôi sao',
   near:'Gần nhất: {s}, {ly} năm ánh sáng',far:'Xa nhất: {s}, {ly} năm ánh sáng',apart:'Các ngôi sao chỉ trông có vẻ gần nhau: chúng ở những khoảng cách rất khác nhau.',seen:'phía bắc ở trên, nhìn từ Trái Đất',how:'Âm thanh được tạo ra thế nào',
   r1:'Mỗi ngôi sao hát bằng giọng riêng: đỉnh ánh sáng của nó hạ xuống bốn mươi quãng tám, nhuốm màu các vạch quang phổ (khi chọn “Vạch quang phổ”, là hợp âm vạch của nó).',
   r2:'Sao sáng hơn vang to hơn và lâu hơn; mỗi sao được đặt trong âm thanh nổi theo vị trí của nó trong hình, từ trái sang phải như bạn thấy.',
   r3:'Giai điệu: hình được vẽ theo các đường nối; độ dài mỗi đường trên bầu trời quyết định thời gian đến ngôi sao kế tiếp; cuối cùng mọi ngôi sao cùng vang lên.',
   r4:'Hợp âm: mọi ngôi sao cùng lúc, mỗi sao thở theo nhịp riêng.',
   r5:'Chiều sâu là một lựa chọn, không phải vật lý: sao càng xa càng vào muộn hơn một chút ({s} giây với sao xa nhất).',
   r6:'Trên thiết bị này hợp âm dùng {n} ngôi sao sáng nhất.',sign:'Cung hoàng đạo',pick:'Chòm sao',find:'Tìm chòm sao',none:'Không tìm thấy',figs:'Hình chòm',close:'Đóng',
   load:'Đang tải các chòm sao…',rec:'giọng đã ghi âm',dev:'giọng của thiết bị',all:'Cả 88 chòm sao',hearCon:'Các ngôi sao thành giai điệu chậm dọc theo hình, xen giữa là hợp âm đang thở; thần thoại của nó làm lời mở đầu.'},
 bg:{lyS:'св. г.',hear:'Чуй звездите му',mel:'Мелодия',chd:'Акорд',play:'Пусни',stop:'Спри',depth:'Дълбочина',myth:'Чуй мита',fact:'Кой го е нарекъл',anc:'Едно от 48-те на Птолемей',mod:'Съвременно',argo:'част от кораба Арго',stars:'{n} звезди',
   near:'Най-близка: {s}, {ly} светлинни години',far:'Най-далечна: {s}, {ly} светлинни години',apart:'Звездите му само изглеждат близо една до друга: те са на много различни разстояния.',seen:'северът е горе, както се вижда от Земята',how:'Как звучи',
   r1:'Всяка звезда пее със собствен глас: върхът на светлината ѝ, свален с четиридесет октави, оцветен от спектралните ѝ линии (при „Спектрални линии“ – акордът на линиите ѝ).',
   r2:'По-ярките звезди звучат по-силно и по-дълго; всяка е разположена в стереото според мястото си във фигурата, отляво надясно, както я виждаш.',
   r3:'Мелодия: фигурата се проследява по линиите ѝ; дължината на всяка линия на небето определя времето до следващата звезда; накрая всички звезди звучат заедно.',
   r4:'Акорд: всички звезди наведнъж, всяка диша със собствено темпо.',
   r5:'Дълбочината е избор, не физика: всяка звезда влиза малко по-късно, колкото е по-далеч ({s} s за най-далечната).',
   r6:'На това устройство акордът използва {n}-те най-ярки звезди.',sign:'Зодиакален знак',pick:'Съзвездия',find:'Намери съзвездие',none:'Нищо не е намерено',figs:'Фигури',close:'Затвори',
   load:'Съзвездията се зареждат…',rec:'записан глас',dev:'глас на устройството',all:'Всички 88 съзвездия',hearCon:'Звездите му като бавна мелодия по фигурата, а между тях дишащият акорд; митът му като въведение.'},
 pt:{lyS:'a.l.',hear:'Ouvir suas estrelas',mel:'Melodia',chd:'Acorde',play:'Tocar',stop:'Parar',depth:'Profundidade',myth:'Ouvir o mito',fact:'Quem a nomeou',anc:'Uma das 48 de Ptolomeu',mod:'Moderna',argo:'parte do navio Argo',stars:'{n} estrelas',
   near:'Mais próxima: {s}, a {ly} anos-luz',far:'Mais distante: {s}, a {ly} anos-luz',apart:'Suas estrelas só parecem próximas: estão a distâncias muito diferentes.',seen:'norte para cima, vista da Terra',how:'Como soa',
   r1:'Cada estrela canta com sua própria voz: o pico da sua luz rebaixado quarenta oitavas, colorido por suas linhas espectrais (com “Linhas espectrais”, seu acorde de linhas).',
   r2:'Estrelas mais brilhantes soam mais forte e por mais tempo; cada uma fica no estéreo conforme seu lugar na figura, da esquerda para a direita, como você a vê.',
   r3:'Melodia: a figura percorrida ao longo de suas linhas; o comprimento de cada linha no céu define o tempo até a próxima estrela; termina com todas as estrelas juntas.',
   r4:'Acorde: todas as estrelas ao mesmo tempo, cada uma respirando no seu ritmo.',
   r5:'A profundidade é uma escolha, não física: cada estrela entra um pouco mais tarde quanto mais distante está ({s} s para a mais distante).',
   r6:'Neste aparelho o acorde usa suas {n} estrelas mais brilhantes.',sign:'Signo do zodíaco',pick:'Constelações',find:'Encontrar uma constelação',none:'Nada encontrado',figs:'Figuras',close:'Fechar',
   load:'Carregando as constelações…',rec:'voz gravada',dev:'voz do aparelho',all:'Todas as 88 constelações',hearCon:'Suas estrelas como uma melodia lenta ao longo da figura, com o acorde respirando entre elas; seu mito como introdução.'},nn:{lyS:'ly',hear:'Lytt til stjernene',mel:'Melodi',chd:'Akkord',play:'Spel',stop:'Stopp',depth:'Djup',myth:'Høyr myten',fact:'Kven gav namnet',anc:'Ein av dei 48 til Ptolemaios',mod:'Moderne',argo:'del av skipet Argo',stars:'{n} stjerner',
   near:'Næraste: {s}, {ly} lysår',far:'Lengst unna: {s}, {ly} lysår',apart:'Stjernene ser berre ut til å stå tett: dei ligg på svært ulik avstand.',seen:'nord opp, sett frå Jorda',how:'Slik høyrest det ut',
   r1:'Kvar stjerne syng med si eiga stemme: toppen av lyset senka førti oktavar, farga av spektrallinjene (med «Spektrallinjer» valt, linjeakkorden).',
   r2:'Lysare stjerner er sterkare og klingar lenger; kvar av dei blir panorert etter plassen i figuren, frå venstre til høgre slik du ser han.',
   r3:'Melodi: figuren teikna langs linjene sine, der lengda på kvar linje på himmelen avgjer tida til neste stjerne; han endar med alle stjernene saman.',
   r4:'Akkord: alle stjernene på éin gong, og kvar pustar i sitt eige tempo.',
   r5:'Djup er eit val, ikkje fysikk: jo lenger unna ei stjerne er, desto litt seinare kjem ho inn ({s} s for den fjerraste).',
   r6:'På denne eininga tek akkorden dei {n} lysaste stjernene.',sign:'Dyrekrinsteikn',pick:'Stjernebilete',find:'Finn eit stjernebilete',none:'Fann ingenting',figs:'Figurar',close:'Lukk',
   load:'Lastar stjernebileta …',rec:'innspelt stemme',dev:'stemma til eininga',all:'Alle 88 stjernebileta',hearCon:'Stjernene som ein langsam melodi langs figuren, med akkorden som pustar mellom tonane; myten som innleiing.'},nb:{lyS:'ly',hear:'Lytt til stjernene',mel:'Melodi',chd:'Akkord',play:'Spill',stop:'Stopp',depth:'Dybde',myth:'Hør myten',fact:'Hvem ga den navn',anc:'En av Ptolemaios’ 48',mod:'Moderne',argo:'del av skipet Argo',stars:'{n} stjerner',
   near:'Nærmest: {s}, {ly} lysår',far:'Lengst unna: {s}, {ly} lysår',apart:'Stjernene ser bare ut til å stå tett: de ligger på svært ulik avstand.',seen:'nord opp, sett fra Jorden',how:'Slik høres den ut',
   r1:'Hver stjerne synger med sin egen stemme: toppen av lyset senket førti oktaver, farget av spektrallinjene (med «Spektrallinjer» valgt, linjeakkorden).',
   r2:'Lysere stjerner er sterkere og klinger lenger; hver av dem panoreres etter plassen i figuren, fra venstre til høyre slik du ser den.',
   r3:'Melodi: figuren tegnet langs linjene sine, der lengden på hver linje på himmelen bestemmer tiden til neste stjerne; den ender med alle stjernene sammen.',
   r4:'Akkord: alle stjernene på én gang, og hver puster i sitt eget tempo.',
   r5:'Dybde er et valg, ikke fysikk: jo lenger unna en stjerne er, desto litt senere kommer den inn ({s} s for den fjerneste).',
   r6:'På denne enheten tar akkorden de {n} lyseste stjernene.',sign:'Dyrekretstegn',pick:'Stjernebilder',find:'Finn et stjernebilde',none:'Fant ingenting',figs:'Figurer',close:'Lukk',
   load:'Laster stjernebildene …',rec:'innspilt stemme',dev:'enhetens stemme',all:'Alle 88 stjernebildene',hearCon:'Stjernene som en langsom melodi langs figuren, med akkorden som puster mellom tonene; myten som innledning.'}};
const TX=Object.assign({},TA.en,TA[LANG]||{});
// the deep-sky objects within the figure (galaxy/deepsky.json; GALAXY.dsoInCon where the page has the engine): their names in each language
const DSW={en:'Nebulae, clusters and galaxies here',pl:'Mgławice, gromady i galaktyki',cy:'Nifylau, clystyrau a galaethau yma',de:'Nebel, Sternhaufen und Galaxien hier',es:'Nebulosas, cúmulos y galaxias',fr:'Nébuleuses, amas et galaxies',it:'Nebulose, ammassi e galassie',zh:'这里的星云、星团和星系',ja:'ここにある星雲・星団・銀河',vi:'Tinh vân, cụm sao và thiên hà ở đây',bg:'Мъглявини, купове и галактики тук',pt:'Nebulosas, aglomerados e galáxias aqui',nn:'Tåker, hopar og galaksar her',nb:'Tåker, hopper og galakser her'};
const DSMORE={en:'and {n} more',pl:'i {n} innych',cy:'a {n} arall',de:'und {n} weitere',es:'y {n} más',fr:'et {n} autres',it:'e altri {n}',zh:'另有 {n} 个',ja:'ほか {n} 件',vi:'và {n} thiên thể khác',bg:'и още {n}',pt:'e mais {n}',nn:'og {n} til',nb:'og {n} til'};
let DSP=null;
function dsoData(){if(DSP)return DSP;const g=window.GALAXY;DSP=(g&&g.ready&&g.data&&g.data.deepsky?Promise.resolve(g.data.deepsky):fetch(BASE+'galaxy/deepsky.json').then(r=>r.ok?r.json():null)).catch(()=>null);return DSP}
function dsoFill(c){const el=CARD&&CARD.querySelector('.cdso');if(!el)return;dsoData().then(J=>{if(!J||!CS||CS.c!==c)return;const g=window.GALAXY;
  const list=(g&&g.dsoInCon&&g.ready?g.dsoInCon(c.ab):J.objs.filter(o=>o.con===c.ab&&!o.part&&!o.part0&&o.t!=='lg'&&o.t!=='rad').sort((a,b)=>(a.m?0:1)-(b.m?0:1)||(a.v!=null?a.v:9)-(b.v!=null?b.v:9)));if(!list.length)return;
  const nm=o=>{const v=J.nm&&J.nm[o.id];return (v&&LANG!=='en'&&v[LANG])||o.n},fly=!!(window.FLYG&&FLYG.ds),top=list.slice(0,10);
  el.innerHTML=`<b>${esc(DSW[LANG]||DSW.en)}</b> `+top.map(o=>{const des=o.des&&o.des[0]&&o.des[0]!==nm(o)?` <small>${esc(o.des[0])}</small>`:'';return fly?`<button type="button" class="cdsl" data-a="dso" data-id="${esc(o.id)}">${esc(nm(o))}${des}</button>`:`<a class="cdsl" href="flight.html#ds=${encodeURIComponent(o.id)}">${esc(nm(o))}${des}</a>`}).join(' · ')+(list.length>top.length?' · '+esc(fill(DSMORE[LANG]||DSMORE.en,{n:list.length-top.length})):'');el.hidden=false})}
/* ---------- the data ---------- */
let DATA=null,LINES=null,LP=null,MAN=null,MANP=null;
function load(){if(LP)return LP;
  const g=window.GALAXY,have=g&&g.data&&g.data.constellations;
  const dj=have?Promise.resolve(g.data.constellations):fetch(BASE+'galaxy/constellations.json').then(r=>{if(!r.ok)throw new Error('constellations '+r.status);return r.json()});
  const lj=fetch(BASE+'galaxy/conlines_'+LANG+'.json').then(r=>r.ok?r.json():fetch(BASE+'galaxy/conlines_en.json').then(r2=>r2.json())).catch(()=>null);
  LP=Promise.all([dj,lj]).then(([d,l])=>{DATA=prep(d);LINES=l&&l.lines||{};CON.ready=true;CON.data=DATA;return DATA}).catch(e=>{LP=null;throw e});return LP}
function prep(d){const f={};d.meta.sf.forEach((k,i)=>f[k]=i);d.F=f;d.byId={};d.con.forEach(c=>{d.byId[c.id]=c;d.byId[c.ab.toLowerCase()]=c});return d}
const conOf=q=>DATA&&q!=null?DATA.byId[String(q).toLowerCase()]||null:null;
const starArr=(c,i)=>DATA.stars[c.s[i]];
const sv=(c,i,k)=>starArr(c,i)[DATA.F[k]];
function starName(c,i){const a=starArr(c,i),n=a[DATA.F.n]||a[DATA.F.bf]||('HIP '+a[0]);const G=window.GALAXY;if(G&&G.ready&&G.data.names&&LANG!=='en'){const v=(G.data.names.stars||{})[a[DATA.F.n]]||(G.data.names.stars||{})[a[DATA.F.bf]];if(v&&v[LANG])return v[LANG]}return n}
const conName=c=>c.names[LANG]||c.names.en||c.la;
const lineOf=c=>LINES&&LINES[c.key]||null;
/** the voice numbers of figure star i, rebuilt from the table exactly as GALAXY.figureVoice does (tests compare the two in the Flight) */
function foldLine(nm,f0){let f=299792.458e12/nm/1099511627776;const lo=f0/Math.SQRT2;while(f<lo)f*=2;while(f>=lo*2)f/=2;return f}
function voiceOf(arr){const F=DATA.F,kb=DATA.kinds[arr[F.kind]],tb=DATA.tables[arr[F.t]],T=arr[F.T]||5772,f0=arr[F.f0];
  const bright=clamp(.25+Math.log10(T/3000)/1.2*.5,0,1);
  return {f0,kind:arr[F.kind],body:{sub:kb[0],sub2:kb[1],h2:kb[2],h3:kb[3],h5:kb[4],odd:!!kb[5],lp:kb[6],saw:kb[7]+bright*.1},
    fl:tb.fl.map(([nm,gain,q])=>({f:foldLine(nm,f0),gain,q,nm})),ch:tb.ch.map(([f,amp])=>({f,amp})),rgb:arr[F.rgb],br:arr[F.br],vr:arr[F.vr],vd:arr[F.vd]}}
// galaxy.js's loudness: 1 at −1.5 mag, 0 at 6.5
const loudOf=m=>clamp((6.5-m)/8,0,1);
/** the voice budget for the chord: the figure's brightest N */
function cap(){const q=MOTS.quality?MOTS.quality():'std';return q==='min'?4:q==='eco'?6:q==='high'?24:LOWPOWER?10:16}
const lite=()=>{const q=MOTS.quality?MOTS.quality():'std';return q==='eco'||q==='min'?2:LOWPOWER?1:0};   // 0 full, 1 phone (one notch, no vibrato on chords), 2 eco (no notches)
/** the figure as notes: per star its voice, loudness, pan; the walk with its timing */
function score(c,o){o=o||{};const n=c.s.length,xs=c.xy.map(p=>p[0]),mx=Math.max(1e-6,...xs.map(Math.abs));
  const stars=c.s.map((_,i)=>{const a=starArr(c,i),mag=a[DATA.F.mag];return {i,v:voiceOf(a),mag,loud:loudOf(mag),pan:clamp(.85*c.xy[i][0]/mx,-.85,.85),d:a[DATA.F.d]}});
  const k=(o.tempo||1)*.14,ev=[];let t=0,last=null;
  c.tr.forEach((st,si)=>{st.forEach((i,j)=>{
    if(j===0){if(si>0)t+=.7;ev.push({t,i,again:si>0&&ev.some(e=>e.i===i)});last=i;return}
    const a=c.xy[last],b=c.xy[i],ang=Math.hypot(a[0]-b[0],a[1]-b[1]);t+=clamp(k*ang,.5*(o.tempo||1),2.4*(o.tempo||1));ev.push({t,i});last=i})});
  const order=stars.slice().sort((a,b)=>a.mag-b.mag),N=Math.min(n,o.cap||cap()),chord=order.slice(0,N).map(s=>s.i),dmax=Math.max(...chord.map(i=>stars[i].d));
  return {stars,ev,end:t,chord,dmax}}
/* ---------- sound ---------- */
const WAVES=new WeakMap();
function waveOf(ac,s){let m=WAVES.get(ac);if(!m)WAVES.set(ac,m=new Map());const key=s.v.f0+':'+s.v.kind;let w=m.get(key);if(w)return w;
  const b=s.v.body,k=b.sub2>0?4:b.sub>0?2:1,N=k*8+1,re=new Float32Array(N+1),im=new Float32Array(N+1);
  im[k]=1;if(k>=2)im[k/2]+=b.sub;if(k===4)im[1]+=b.sub2;if(2*k<=N)im[2*k]+=b.h2;if(3*k<=N)im[3*k]+=b.h3;if(5*k<=N)im[5*k]+=b.h5;
  for(let m2=1;m2<=8&&m2*k<=N;m2++)im[m2*k]+=b.saw/m2*(b.odd&&m2%2===0?.2:1);
  w={wave:ac.createPeriodicWave(re,im,{disableNormalization:false}),k};m.set(key,w);return w}
function noteTone(ac,out,s,t,dur,amp,o){const v=s.v,L=o.lite,nodes=[],w=waveOf(ac,s);
  const osc=ac.createOscillator();osc.setPeriodicWave(w.wave);osc.frequency.value=v.f0/w.k;
  const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=Math.min(9000,v.f0*Math.max(1.5,v.body.lp)*1.6);lp.Q.value=.5;osc.connect(lp);let prev=lp;
  const nf=L>=2?0:L===1?1:3;for(let j=0;j<Math.min(nf,v.fl.length);j++){const pk=ac.createBiquadFilter();pk.type='peaking';pk.frequency.value=v.fl[j].f;pk.gain.value=v.fl[j].gain*1.3;pk.Q.value=v.fl[j].q;prev.connect(pk);prev=pk;nodes.push(pk)}
  const g=ac.createGain();g.gain.value=0;prev.connect(g);
  if(v.vd>0&&!(L&&o.held)){const lf=ac.createOscillator(),ld=ac.createGain();lf.frequency.value=Math.min(8,v.vr||4);ld.gain.value=Math.min(10,v.vd)*.7;lf.connect(ld);ld.connect(osc.detune);nodes.push(lf,ld);return {src:[osc,lf],g,nodes:nodes.concat([osc,lp,g])}}
  nodes.push(osc,lp,g);return {src:[osc],g,nodes}}
function noteLines(ac,out,s,t,dur,amp,o){const v=s.v,n=o.lite?3:6,ls=v.ch.slice(0,n);let q=0;ls.forEach(L=>q+=L.amp*L.amp);const k=1/Math.sqrt(Math.max(q,1e-6));
  const g=ac.createGain();g.gain.value=0;const src=[],nodes=[g];ls.forEach((L,j)=>{const x=ac.createOscillator();x.type='sine';x.frequency.value=L.f;x.detune.value=((j*7)%5-2)*1.2;const gg=ac.createGain();gg.gain.value=L.amp*k*.9;x.connect(gg);gg.connect(g);src.push(x);nodes.push(x,gg)});
  return {src,g,nodes}}
/** one star sounding: from t for dur seconds (Infinity: held until released), peak amp, panned */
function note(ac,out,s,t,dur,amp,o){const N=(o.lines?noteLines:noteTone)(ac,out,s,t,dur,amp,o),pan=ac.createStereoPanner?ac.createStereoPanner():null;
  let tail=N.g;if(o.breath&&!(o.lite>=2)){const bg=ac.createGain(),lf=ac.createOscillator(),ld=ac.createGain();bg.gain.value=1;lf.frequency.value=clamp(s.v.br||.1,.03,.5);ld.gain.value=.22;lf.connect(ld);ld.connect(bg.gain);N.g.connect(bg);tail=bg;N.src.push(lf);N.nodes.push(bg,lf,ld)}
  if(pan){pan.pan.value=s.pan;tail.connect(pan);pan.connect(out);N.nodes.push(pan)}else tail.connect(out);
  const a=Math.max(.0001,amp),att=o.att||.06;N.g.gain.setValueAtTime(0,t);N.g.gain.linearRampToValueAtTime(a,t+att);
  if(isFinite(dur)){N.g.gain.setTargetAtTime(0,t+Math.max(att,dur),.4);N.src.forEach(x=>{x.start(t);x.stop(t+dur+3)})}else N.src.forEach(x=>x.start(t));
  N.release=(t1,tc)=>{try{N.g.gain.cancelScheduledValues(t1);N.g.gain.setValueAtTime(N.g.gain.value,t1);N.g.gain.setTargetAtTime(0,t1,tc||.5);N.src.forEach(x=>{try{x.stop(t1+(tc||.5)*7)}catch(e){}})}catch(e){}};
  N.t0=t;N.dur=dur;N.i=s.i;return N}
function softClip(){const n=2048,cv=new Float32Array(n),k=.45,c=.69;for(let i=0;i<n;i++){const x=i/(n-1)*2-1,a=Math.abs(x);cv[i]=(a<=k?a:k+(c-k)*Math.tanh((a-k)/(c-k)))*Math.sign(x)}return cv}
/** a player on an audio context: into dest (its own gentle compressor + soft clip, unless o.raw) */
function Player(ac,dest,po){po=po||{};const P={ac,notes:[],timer:0,gen:0,mode:null,c:null,lit:new Map()};
  const mg=ac.createGain();mg.gain.value=1;P.master=mg;
  if(po.raw)mg.connect(dest);
  // (LIGHTEST) no compressor of its own: the soft clip alone (no oversampling), a little lower, with the page's limiter after it
  else if(MOTS.quality&&MOTS.quality()==='min'){mg.gain.value=.7;const cl=ac.createWaveShaper();cl.curve=softClip();mg.connect(cl);cl.connect(dest);P.nodes=[cl]}
  else{const cp=ac.createDynamicsCompressor();cp.threshold.value=-12;cp.knee.value=6;cp.ratio.value=4;cp.attack.value=.01;cp.release.value=.25;const cl=ac.createWaveShaper();cl.curve=softClip();cl.oversample='2x';mg.connect(cp);cp.connect(cl);cl.connect(dest);P.nodes=[cp,cl]}
  P.light=(i,lvl,t)=>{P.lit.set(i,{lvl,t,until:t})};
  P.stop=(fade)=>{P.gen++;clearTimeout(P.timer);const t=ac.currentTime;P.notes.forEach(N=>N.release(t,(fade||.6)/3));P.notes=[];P.mode=null;if(P.onState)P.onState(null)};
  P.dispose=()=>{P.stop(.3);setTimeout(()=>{try{mg.disconnect()}catch(e){}(P.nodes||[]).forEach(n=>{try{n.disconnect()}catch(e){}})},3000)};
  const prune=()=>{const t=ac.currentTime;P.notes=P.notes.filter(N=>!(isFinite(N.dur)&&t>N.t0+N.dur+3))};
  /** the melody: the walk, then all its stars together (held hold seconds); o.loop: again after a rest; o.att, o.chordAtt: the notes' attack (s; default 0.06, the chord's 0.6) */
  P.melody=(c,o)=>{P.stop(.3);P.evs=[];o=o||{};const gen=P.gen,sc=score(c,o),t0=ac.currentTime+.12,lines=!!o.lines,L=o.lite!=null?o.lite:lite(),base=(o.level||1)*(lines?.05:.12);
    P.mode='melody';P.c=c;P.sc=sc;P.t0=t0;if(P.onState)P.onState('melody');
    // the notes are scheduled a few seconds ahead, so a long figure costs little and Stop is immediate
    let k=0;const step=()=>{if(gen!==P.gen)return;prune();const now=ac.currentTime;
      while(k<sc.ev.length&&t0+sc.ev[k].t<now+2.5){const e=sc.ev[k],s=sc.stars[e.i],dur=.9+2.2*s.loud;
        P.notes.push(note(ac,mg,s,t0+e.t,dur,base*(.3+.7*s.loud)*(e.again?.65:1),{lines,lite:L,att:o.att}));P.ev(e.i,t0+e.t,dur);k++}
      if(k>=sc.ev.length){const tc=t0+sc.end+1.1,hold=o.hold||6;if(!P.chordAt){P.chordAt=tc;chordNotes(c,sc,tc,hold,{lines,lite:L,depth:o.depth,level:o.level,att:o.chordAtt});
        P.timer=setTimeout(()=>{if(gen!==P.gen)return;P.chordAt=0;if(o.loop){const rest=o.rest||8;P.timer=setTimeout(()=>{if(gen===P.gen)P.melody(c,o)},rest*1000)}else{P.mode=null;if(P.onState)P.onState(null)}},(tc-ac.currentTime+hold+2.6)*1000);return}}
      P.timer=setTimeout(step,400)};P.chordAt=0;step();return sc};
  function chordNotes(c,sc,t,hold,o){const N=sc.chord.length,lines=o.lines;let q=0;sc.chord.forEach(i=>{const s=sc.stars[i];q+=Math.pow(.3+.7*s.loud,2)});
    const base=(o.level||1)*(lines?.08:.105)/Math.sqrt(Math.max(1,q))*1.3;
    sc.chord.forEach(i=>{const s=sc.stars[i],dl=o.depth?3.5*s.d/sc.dmax:0;P.notes.push(note(ac,mg,s,t+dl,hold,base*(.3+.7*s.loud),{lines,lite:o.lite,held:1,breath:!isFinite(hold)||hold>8,att:o.att||.6}));P.ev(i,t+dl,hold)})}
  /** the chord: all its (brightest N) stars, breathing, held until stop (or for o.hold seconds) */
  P.chord=(c,o)=>{P.stop(.3);P.evs=[];o=o||{};const sc=score(c,o),t=ac.currentTime+.12,L=o.lite!=null?o.lite:lite();P.mode='chord';P.c=c;P.sc=sc;P.t0=t;if(P.onState)P.onState('chord');
    chordNotes(c,sc,t,o.hold||Infinity,{lines:!!o.lines,lite:L,depth:o.depth,level:o.level,att:o.att});
    if(o.hold){const gen=P.gen;P.timer=setTimeout(()=>{if(gen===P.gen){P.mode=null;if(P.onState)P.onState(null)}},(o.hold+3)*1000)}return sc};
  P.ev=(i,t,dur)=>{(P.evs||(P.evs=[])).push({i,t,dur});if(P.evs.length>400)P.evs.splice(0,200)};
  /** how lit each star is now (0..1), for the drawings */
  P.glow=()=>{const t=ac.currentTime,out=new Map();(P.evs||[]).forEach(e=>{if(t<e.t)return;const u=t-e.t,lv=u<.08?u/.08:isFinite(e.dur)&&u>e.dur?Math.exp(-(u-e.dur)/.45):1;if(lv>.02)out.set(e.i,Math.max(out.get(e.i)||0,lv))});return out};
  return P}
/* ---------- the output on the dial and the Flight: the page's context when it runs, else our own ---------- */
let SAC=null,PL=null,PLAC=null;
const pageVol=()=>{const v=document.getElementById('vol');return v?clamp((+v.value||0)/100,0,1):1};
function ctxOf(spec){let ac=null;try{ac=spec&&spec.ac?spec.ac():null}catch(e){}if(!ac||ac.state==='closed'){if(!SAC){const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;SAC=new A()}ac=SAC}if(ac.state!=='running')ac.resume().catch(()=>{});return ac}
function player(spec){const ac=ctxOf(spec);if(!ac)return null;if(PL&&PLAC===ac)return PL;if(PL)PL.dispose();PLAC=ac;const vol=ac.createGain();vol.gain.value=pageVol();vol.connect(ac.destination);PL=Player(ac,vol);PL.vol=vol;
  PL.onState=st=>{duck(!!st||SPK.on);syncCard()};return PL}
let duckT=0;function duck(on){clearTimeout(duckT);const f=()=>{try{if(MOTS.sheetDuck)MOTS.sheetDuck(on)}catch(e){}};if(on)f();else duckT=setTimeout(f,400)}
/* ---------- the spoken line: a recorded clip when voice/manifest.json lists it, else the device's speech ---------- */
const SPK={on:false,last:null,src:null};
function manifest(){if(MANP)return MANP;MANP=fetch(BASE+'voice/manifest.json').then(r=>r.ok?r.json():{}).catch(()=>({})).then(m=>MAN=m||{});return MANP}
const FEM=/female|woman|frau|femme|mujer|donna|kobieta|женск|nữ|女|Zira|Hazel|Susan|Samantha|Karen|Moira|Tessa|Fiona|Amelie|Anna|Alice|Paulina|Monica|Luciana|Joana|Kyoko|Ting-Ting|Daria|Ewa|Zosia|Gwyneth/i;
function pickVoice(sex){let V=[];try{V=speechSynthesis.getVoices()}catch(e){}const pre=LANG==='nn'?['nn','nb','no']:LANG==='nb'?['nb','no','nn']:[LANG],rk=v=>pre.findIndex(p=>String(v.lang||'').toLowerCase().replace('_','-').startsWith(p)),same=V.filter(v=>rk(v)>=0).sort((a,b)=>rk(a)-rk(b));if(!same.length)return null;
  const isF=v=>FEM.test(v.name);return sex==='f'?(same.find(isF)||same[0]):(same.find(v=>!isF(v))||same[0])}
function stopSpeak(){try{speechSynthesis.cancel()}catch(e){}if(SPK.src){try{SPK.src.stop()}catch(e){}SPK.src=null}SPK.on=false;if(PL&&PL.master)PL.master.gain.setTargetAtTime(1,PL.ac.currentTime,.3);duck(!!(PL&&PL.mode));syncCard()}
/** speak the figure's line: resolves {src: 'clip'|'tts'|'none', text} when it has been heard */
function speak(c,spec){const L=lineOf(c);if(!L)return Promise.resolve({src:'none'});stopSpeak();const text=L.t,key=c.key,ac=ctxOf(spec);
  SPK.on=true;SPK.last={key,text,src:null,sex:L.s,god:L.g};duck(true);if(PL&&PL.master&&PL.mode)PL.master.gain.setTargetAtTime(.45,PL.ac.currentTime,.3);syncCard();
  const done=r=>{if(SPK.last&&SPK.last.key===key){SPK.on=false;SPK.src=null;if(PL&&PL.master)PL.master.gain.setTargetAtTime(1,PL.ac.currentTime,.4);duck(!!(PL&&PL.mode));syncCard()}return r};
  const tts=()=>new Promise(res=>{SPK.last.src='tts';CON.spoke.push({key,src:'tts',text});syncCard();if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){res({src:'none',text});return}
    try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text),v=pickVoice(L.s);if(v){u.voice=v;u.lang=v.lang}else u.lang=LOC;u.rate=.92;u.pitch=L.s==='m'?.85:1.05;
      let fin=false;const end=()=>{if(fin)return;fin=true;res({src:'tts',text})};u.onend=u.onerror=end;setTimeout(end,text.length*95+4000);speechSynthesis.speak(u)}catch(e){res({src:'none',text})}});
  return manifest().then(m=>{const have=m&&m[LANG]&&m[LANG][key];if(!have||!ac)return tts();
    return fetch(BASE+'voice/'+LANG+'/'+key+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(a=>ac.decodeAudioData(a)).then(buf=>new Promise(res=>{
      SPK.last.src='clip';CON.spoke.push({key,src:'clip',text});syncCard();const s=ac.createBufferSource(),g=ac.createGain();g.gain.value=.95*pageVol();s.buffer=buf;s.connect(g);g.connect(ac.destination);SPK.src=s;s.onended=()=>res({src:'clip',text});s.start()})).catch(()=>tts())}).then(done,done)}
/* ---------- the card ---------- */
let CARD=null,CS=null,CV=null,RAF=0,OPT={mode:'melody',depth:false};
try{const o=JSON.parse(localStorage.getItem('mots.con')||'{}');if(o.mode==='chord'||o.mode==='melody')OPT.mode=o.mode;OPT.depth=!!o.depth}catch(e){}
const saveOpt=()=>{try{localStorage.setItem('mots.con',JSON.stringify(OPT))}catch(e){}};
function css(){if(document.getElementById('conStyle'))return;const st=document.createElement('style');st.id='conStyle';st.textContent=`
.ccard{position:fixed;z-index:72;left:1rem;bottom:1rem;width:min(25rem,calc(100vw - 2rem));max-height:min(86vh,46rem);overflow:auto;overscroll-behavior:contain;background:rgba(10,12,24,.97);border:1px solid var(--bronze-dim,#8a6a3a);border-radius:12px;padding:.95rem 1.05rem 1rem;box-shadow:0 12px 40px rgba(0,0,0,.65);color:var(--vellum,#e9e1cc);font-family:var(--f-body,'Alegreya Sans',system-ui,sans-serif);font-size:.92rem;line-height:1.45;text-align:left;box-sizing:border-box}
.ccard.right{left:auto;right:1rem}.ccard[hidden]{display:none}
.ccard .cx{position:absolute;top:.3rem;right:.3rem;width:var(--tap,2.75rem);height:var(--tap,2.75rem);border:0;background:transparent;color:var(--vellum-dim,#aea791);font-size:1.5rem;line-height:1;cursor:pointer;border-radius:50%}
.ccard .cx:hover{color:var(--vellum,#e9e1cc)}
.ccard .chd{padding-right:2.6rem}
.ccard .cgr{font-family:var(--f-display,'Playfair Display','GFS Didot',Georgia,serif);color:var(--bronze,#c9984f);font-size:1rem;line-height:1.2}
.ccard h3{font-family:var(--f-display,'Playfair Display','GFS Didot',Georgia,serif);font-weight:400;font-size:1.55rem;line-height:1.1;margin:.05rem 0 0;color:var(--vellum,#e9e1cc)}
.ccard h3:focus{outline:none}
.ccard .csub{color:var(--vellum-dim,#aea791);font-size:.84rem;margin-top:.15rem}
.ccard .cfig{position:relative;margin:.65rem 0 .2rem;border-radius:9px;background:radial-gradient(ellipse at 50% 40%,#0d1230 0%,#05060f 75%);border:1px solid rgba(201,152,79,.2);overflow:hidden}
.ccard canvas{display:block;width:100%;height:11rem}
.ccard .cnow{position:absolute;left:.55rem;top:.35rem;font-family:var(--f-mono,'IBM Plex Mono',monospace);font-size:.68rem;color:#f3d9a4;pointer-events:none;text-shadow:0 0 6px #000;max-width:90%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ccard .cfig small{position:absolute;right:.5rem;bottom:.3rem;font-family:var(--f-mono,'IBM Plex Mono',monospace);font-size:.62rem;letter-spacing:.04em;color:rgba(233,225,204,.45);pointer-events:none}
.ccard .cmyth{margin:.55rem 0 .2rem;display:flex;gap:.55rem;align-items:flex-start}
.ccard .cmyth q{flex:1;font-style:italic;color:var(--vellum,#e9e1cc);quotes:none;line-height:1.42}
.ccard .cmyth q.on{color:#f3d9a4}
.ccard .cmyth button{flex:none}
.ccard .cmyth .ctag{display:block;font-style:normal;font-family:var(--f-mono,'IBM Plex Mono',monospace);font-size:.62rem;color:var(--vellum-dim,#aea791);margin-top:.15rem}
.ccard .crow{display:flex;flex-wrap:wrap;gap:.4rem;align-items:center;margin-top:.65rem}
.ccard .cseg{display:inline-flex;border:1px solid var(--bronze-dim,#8a6a3a);border-radius:999px;overflow:hidden}
.ccard .cseg button{appearance:none;border:0;background:transparent;color:var(--bronze,#c9984f);font:inherit;font-size:.88rem;min-height:var(--tap,2.75rem);padding:.3rem .85rem;cursor:pointer}
.ccard .cseg button[aria-pressed=true]{background:rgba(201,152,79,.22);color:#f3d9a4}
.ccard .cbtn{appearance:none;min-height:var(--tap,2.75rem);padding:.35rem .95rem;border-radius:999px;border:1px solid var(--bronze-dim,#8a6a3a);background:transparent;color:var(--bronze,#c9984f);font:inherit;font-size:.9rem;cursor:pointer;line-height:1.2}
.ccard .cbtn:hover,.ccard .cseg button:hover{border-color:var(--bronze,#c9984f);color:#f3d9a4}
.ccard .cbtn.go{background:linear-gradient(180deg,#d9ab5e,#b88a40);color:#1a1206;border-color:#d9ab5e;font-weight:600}
.ccard .cbtn.go.on{background:rgba(201,152,79,.18);color:#f3d9a4}
.ccard .cbtn.say{min-width:var(--tap,2.75rem);padding:.3rem .6rem}
.ccard label.cdep{display:inline-flex;align-items:center;gap:.4rem;min-height:var(--tap,2.75rem);color:var(--vellum,#e9e1cc);font-size:.88rem;cursor:pointer;padding:0 .3rem}
.ccard label.cdep input{width:1.15rem;height:1.15rem;accent-color:var(--bronze,#c9984f);margin:0}
.ccard .cfacts{margin:.6rem 0 0;font-size:.82rem;color:var(--vellum-dim,#aea791)}
.ccard .cfacts b{color:var(--vellum,#e9e1cc);font-weight:600}
.ccard .cdso{margin:.5rem 0 0;font-size:.82rem;line-height:1.55;color:var(--vellum-dim,#aea791)}.ccard .cdso b{color:var(--vellum,#e9e1cc);font-weight:600;display:block;margin-bottom:.1rem}
.ccard .cdsl{appearance:none;background:transparent;border:0;padding:0;margin:0;font:inherit;color:var(--vellum,#e9e1cc);cursor:pointer;text-decoration:underline dotted rgba(201,152,79,.75);text-underline-offset:3px}.ccard .cdsl small{color:var(--vellum-dim,#aea791);font-size:.86em}.ccard .cdsl:hover{color:var(--bronze,#c9984f)}
@media (pointer:coarse){.ccard .cdsl{display:inline-flex;align-items:center;min-height:var(--tap,44px)}}
.ccard details{margin-top:.55rem;border-top:1px solid rgba(201,152,79,.18);padding-top:.35rem}
.ccard summary{cursor:pointer;min-height:var(--tap,2.75rem);display:flex;align-items:center;color:var(--bronze,#c9984f);font-size:.88rem}
.ccard details ul{margin:.2rem 0 0;padding-left:1.1rem;font-size:.82rem;color:var(--vellum-dim,#aea791)}
.ccard details li{margin:.25rem 0}
.ccard .cacts{display:flex;flex-wrap:wrap;gap:.4rem;margin-top:.6rem}
.cpick{position:fixed;z-index:73;inset:auto 1rem 1rem auto;width:min(22rem,calc(100vw - 2rem));max-height:min(80vh,40rem);display:flex;flex-direction:column;background:rgba(10,12,24,.97);border:1px solid var(--bronze-dim,#8a6a3a);border-radius:12px;box-shadow:0 12px 40px rgba(0,0,0,.65);color:var(--vellum,#e9e1cc);font-family:var(--f-body,'Alegreya Sans',system-ui,sans-serif);box-sizing:border-box;padding:.8rem .8rem .5rem}
.cpick[hidden]{display:none}
.cpick h3{font-family:var(--f-display,'Playfair Display','GFS Didot',Georgia,serif);font-weight:400;font-size:1.3rem;margin:0 2.6rem .5rem 0}
.cpick input{width:100%;box-sizing:border-box;min-height:var(--tap,2.75rem);border-radius:8px;border:1px solid var(--bronze-dim,#8a6a3a);background:#070914;color:var(--vellum,#e9e1cc);font:inherit;padding:.3rem .7rem}
.cpick ul{list-style:none;margin:.5rem 0 0;padding:0;overflow:auto;flex:1}
.cpick li button{width:100%;text-align:left;appearance:none;background:transparent;border:0;border-top:1px solid rgba(201,152,79,.14);color:var(--vellum,#e9e1cc);font:inherit;min-height:var(--tap,2.75rem);padding:.35rem .3rem;cursor:pointer;display:flex;justify-content:space-between;gap:.6rem;align-items:center}
.cpick li button:hover,.cpick li button:focus{background:rgba(201,152,79,.12)}
.cpick li small{color:var(--vellum-dim,#aea791);font-size:.78rem;text-align:right}
.cpick .cx{position:absolute;top:.3rem;right:.3rem;width:var(--tap,2.75rem);height:var(--tap,2.75rem);border:0;background:transparent;color:var(--vellum-dim,#aea791);font-size:1.5rem;cursor:pointer}
@media (max-width:760px){.ccard,.ccard.right,.cpick{left:0;right:0;bottom:0;width:auto;border-radius:12px 12px 0 0;max-height:min(78vh,40rem);padding-bottom:calc(.9rem + env(safe-area-inset-bottom,0px))}.ccard canvas{height:9.5rem}.ccard h3{font-size:1.4rem}}
@media (min-width:761px) and (max-height:520px){.ccard{top:0;bottom:0;left:0;right:auto;width:min(25rem,55vw);max-height:none;border-radius:0 12px 12px 0}.ccard.right{left:auto;right:0;border-radius:12px 0 0 12px}.ccard canvas{height:7.5rem}}
@media (prefers-reduced-motion:no-preference){.ccard,.cpick{animation:ccIn .18s ease-out}@keyframes ccIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}}
.mots-proj .ccard,.mots-proj .cpick{display:none}`;document.head.appendChild(st)}
function build(){if(CARD)return;css();const d=document.createElement('div');d.className='ccard';d.id='conCard';d.setAttribute('role','dialog');d.hidden=true;document.body.appendChild(d);CARD=d;
  d.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!CS)return;const a=b.dataset.a;
    if(b.classList.contains('cx')){close();return}
    if(a==='mode'){OPT.mode=b.dataset.v;saveOpt();if(PL&&PL.mode)play();else syncCard()}
    else if(a==='play'){if(PL&&PL.mode&&PL.c===CS.c){PL.stop(.8);syncCard()}else play()}
    else if(a==='say'){if(SPK.on)stopSpeak();else speak(CS.c,CS.spec)}
    else if(a==='act'){const x=(CS.spec.acts||[])[+b.dataset.i];if(x)x.fn(CS.c,b)}
    else if(a==='dso'&&window.FLYG&&FLYG.ds){const id=b.dataset.id,o=window.GALAXY&&GALAXY.dso(id);close();if(o&&o.far)FLYG.ds.look(id);else FLYG.ds.travel(id)}});
  d.addEventListener('change',e=>{if(e.target.dataset.a==='depth'){OPT.depth=e.target.checked;saveOpt();if(PL&&PL.mode==='chord')play()}});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&CARD&&!CARD.hidden){e.stopPropagation();close()}},true);
  document.addEventListener('pointerdown',e=>{if(CARD&&!CARD.hidden&&!CARD.contains(e.target)&&!(CS&&CS.spec.keepOpen&&CS.spec.keepOpen(e)))close()},true)}
const linesMode=spec=>{try{if(spec&&spec.lines)return !!spec.lines();const L=MOTS.light&&MOTS.light.lines;return !!(L&&L.mode&&L.mode()==='lines')}catch(e){return false}};
function play(){if(!CS)return;const P=player(CS.spec);if(!P)return;stopSpeak();const o={lines:linesMode(CS.spec),depth:OPT.depth};if(OPT.mode==='chord')P.chord(CS.c,o);else P.melody(CS.c,o);anim();syncCard();CON.played.push({id:CS.c.id,mode:OPT.mode,lines:o.lines,depth:o.depth,t:Date.now()})}
/** open the card: q = id or abbreviation; spec = {side:'left'|'right', ac:()=>ctx, lines:()=>bool, acts:[{t,fn}], onOpen, onClose, keepOpen(e)} */
function open(q,spec){spec=spec||{};build();return load().then(()=>{const c=conOf(q);if(!c)return null;const was=CS&&CS.c;if(PL&&PL.mode&&was!==c)PL.stop(.5);if(SPK.on&&was!==c)stopSpeak();
    const back=CARD.hidden?document.activeElement:(CS&&CS.back);CS={c,spec,back};render();CARD.classList.toggle('right',spec.side==='right');const hid=CARD.hidden;CARD.hidden=false;
    if(hid||spec.focus!==false){const h=CARD.querySelector('h3');if(h)h.focus({preventScroll:true})}if(spec.onOpen)spec.onOpen(c);anim();return c})}
function close(){if(!CARD||CARD.hidden)return;CARD.hidden=true;const s=CS;if(PL&&PL.mode)PL.stop(.8);stopSpeak();CS=null;cancelAnimationFrame(RAF);RAF=0;if(s&&s.spec.onClose)s.spec.onClose(s.c);
  const b=s&&s.back;if(b&&b.focus&&document.contains(b)&&b!==document.body)try{b.focus({preventScroll:true})}catch(e){}}
function lyOf(c,i){return nf(sv(c,i,'d')*LY,sv(c,i,'d')*LY<100?1:0)}
function render(){const {c,spec}=CS,L=lineOf(c),n=c.s.length,sc=score(c),capN=sc.chord.length,dmax=sc.dmax*LY;
  const sub=[c.la!==conName(c)?esc(c.la):'',c.anc?esc(TX.anc)+(c.argo?' · '+esc(TX.argo):''):esc(TX.mod),esc(fill(TX.stars,{n}))].filter(Boolean).join(' · ');
  CARD.setAttribute('aria-label',conName(c));
  CARD.innerHTML=`<button type="button" class="cx" aria-label="${esc(TX.close)}">×</button>
<div class="chd">${c.gr?`<div class="cgr" lang="grc">${esc(c.gr)}</div>`:''}<h3 tabindex="-1">${esc(conName(c))}</h3><div class="csub">${sub}</div></div>
<div class="cfig"><canvas aria-hidden="true"></canvas><span class="cnow" aria-hidden="true"></span><small>${esc(TX.seen)}</small></div>
${L?`<div class="cmyth"><q>${esc(L.t)}<span class="ctag" hidden></span></q><button type="button" class="cbtn say" data-a="say" aria-label="${esc(c.anc?TX.myth:TX.fact)}" title="${esc(c.anc?TX.myth:TX.fact)}">▶</button></div>`:''}
<div class="crow"><span class="cseg" role="group" aria-label="${esc(TX.hear)}"><button type="button" data-a="mode" data-v="melody">${esc(TX.mel)}</button><button type="button" data-a="mode" data-v="chord">${esc(TX.chd)}</button></span>
<button type="button" class="cbtn go" data-a="play"></button><label class="cdep"><input type="checkbox" data-a="depth"${OPT.depth?' checked':''}> ${esc(TX.depth)}</label></div>
<p class="cfacts">${esc(TX.apart)}<br><b>${esc(fill(TX.near,{s:starName(c,c.near),ly:lyOf(c,c.near)}))}</b> · <b>${esc(fill(TX.far,{s:starName(c,c.far),ly:lyOf(c,c.far)}))}</b></p>
<p class="cdso" hidden></p>
${(spec.acts||[]).length?`<div class="cacts">${spec.acts.map((a,i)=>`<button type="button" class="cbtn" data-a="act" data-i="${i}">${esc(a.t)}</button>`).join('')}</div>`:''}
<details><summary>${esc(TX.how)}</summary><ul><li>${esc(TX.r1)}</li><li>${esc(TX.r2)}</li><li>${esc(TX.r3)}</li><li>${esc(TX.r4)}</li><li>${esc(fill(TX.r5,{s:'3.5'}))}</li>${capN<n?`<li>${esc(fill(TX.r6,{n:capN}))}</li>`:''}</ul></details>`;
  CV=CARD.querySelector('canvas');CV.dataset.top='30';CV.dataset.bot='22';syncCard();draw(CV,c,null,true);dsoFill(c)}
function syncCard(){if(!CARD||CARD.hidden||!CS)return;const on=!!(PL&&PL.mode&&PL.c===CS.c);
  CARD.querySelectorAll('[data-a="mode"]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===OPT.mode)));
  const p=CARD.querySelector('[data-a="play"]');if(p){p.textContent=on?'■ '+TX.stop:'▶ '+TX.hear;p.classList.toggle('on',on);p.setAttribute('aria-pressed',String(on))}
  const s=CARD.querySelector('[data-a="say"]');if(s){s.textContent=SPK.on?'■':'▶';s.setAttribute('aria-pressed',String(SPK.on))}
  const q=CARD.querySelector('.cmyth q');if(q)q.classList.toggle('on',SPK.on);
  const tg=CARD.querySelector('.ctag');if(tg){const l=SPK.last;if(l&&l.key===CS.c.key&&l.src){tg.hidden=false;tg.textContent=l.src==='clip'?TX.rec:TX.dev}else tg.hidden=true}}
/** draw a figure into a canvas: its lines, its stars in their true colours sized by brightness, lit as they sound (glow: Map i → 0..1) */
function draw(cv,c,glow,force){if(!cv)return;const r=cv.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1),W=Math.max(1,Math.round(r.width*dpr)),H=Math.max(1,Math.round(r.height*dpr));
  if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}const g=cv.getContext('2d');g.clearRect(0,0,W,H);
  const xs=c.xy.map(p=>p[0]),ys=c.xy.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),pad=16*dpr,pt=(cv.dataset.top?+cv.dataset.top:16)*dpr,pb=(cv.dataset.bot?+cv.dataset.bot:16)*dpr;
  const k=Math.min((W-2*pad)/Math.max(x1-x0,1),(H-pt-pb)/Math.max(y1-y0,1)),cx=W/2-(x0+x1)/2*k,cy=pt+(H-pt-pb)/2+(y0+y1)/2*k,P=i=>[cx+c.xy[i][0]*k,cy-c.xy[i][1]*k];
  const gl=glow||new Map(),heard=CS&&CS.c===c&&PL&&PL.evs?new Set(PL.evs.filter(e=>e.t<=PL.ac.currentTime&&PL.c===c).map(e=>e.i)):new Set();
  g.lineCap='round';c.seg.forEach(([a,b])=>{const A=P(a),B=P(b),lit=heard.has(a)&&heard.has(b);g.strokeStyle=lit?'rgba(243,217,164,.62)':'rgba(201,152,79,.36)';g.lineWidth=(lit?1.5:1.1)*dpr;g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(B[0],B[1]);g.stroke()});
  c.s.forEach((_,i)=>{const [x,y]=P(i),m=sv(c,i,'mag'),rgb=sv(c,i,'rgb'),rr=Math.max(1.3,3.9-.55*m)*dpr,lv=gl.get(i)||0;
    if(lv>0){const R=rr*(3.2+4*lv),gr=g.createRadialGradient(x,y,0,x,y,R);gr.addColorStop(0,`rgba(${parseInt(rgb.slice(0,2),16)},${parseInt(rgb.slice(2,4),16)},${parseInt(rgb.slice(4),16)},${(.55*lv).toFixed(3)})`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,R,0,6.2832);g.fill()}
    g.fillStyle='#'+rgb;g.globalAlpha=.75+.25*Math.max(lv,loudOf(m));g.beginPath();g.arc(x,y,rr*(1+.35*lv),0,6.2832);g.fill();g.globalAlpha=1})}
function anim(){if(RAF)return;const step=()=>{RAF=0;if(!CARD||CARD.hidden||!CS)return;const on=PL&&PL.c===CS.c&&(PL.mode||PL.evs&&PL.evs.some(e=>PL.ac.currentTime<e.t+(isFinite(e.dur)?e.dur:1e9)+2));
    const gw=on?PL.glow():null;draw(CV,CS.c,gw);const nw=CARD.querySelector('.cnow');if(nw){let t='';if(gw&&gw.size&&PL.mode==='melody'){let bi=-1,bt=-1;(PL.evs||[]).forEach(e=>{if(e.t<=PL.ac.currentTime&&e.t>bt&&gw.has(e.i)){bt=e.t;bi=e.i}});
      if(bi>=0){const c=CS.c;t=starName(c,bi)+' · '+nf(sv(c,bi,'T'))+' K · '+nf(sv(c,bi,'f0'))+' Hz · '+lyOf(c,bi)+' '+TX.lyS}}if(nw.textContent!==t)nw.textContent=t}if(CON.onFrame)try{CON.onFrame(CS.c,on?PL.glow():null)}catch(e){}if(on||SPK.on)RAF=requestAnimationFrame(REDUCED?()=>setTimeout(step,250):step);else{const nw=CARD.querySelector('.cnow');if(nw)nw.textContent=''}};RAF=requestAnimationFrame(step)}
/* ---------- the picker: all 88, filtered as you type ---------- */
let PK=null;
const fold=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
function list(){return DATA?DATA.con.slice().sort((a,b)=>conName(a).localeCompare(conName(b),LOC)):[]}
function picker(spec){css();if(!PK){PK=document.createElement('div');PK.className='cpick';PK.setAttribute('role','dialog');PK.setAttribute('aria-label',TX.pick);PK.hidden=true;document.body.appendChild(PK);
    PK.innerHTML=`<button type="button" class="cx" aria-label="${esc(TX.close)}">×</button><h3>${esc(TX.all)}</h3><input type="search" placeholder="${esc(TX.find)}" aria-label="${esc(TX.find)}"><ul></ul>`;
    PK.querySelector('.cx').onclick=()=>{PK.hidden=true};PK.querySelector('input').oninput=()=>fillPick();
    PK.addEventListener('click',e=>{const b=e.target.closest('li button');if(!b)return;PK.hidden=true;if(PK.spec.pick)PK.spec.pick(b.dataset.id);else open(b.dataset.id,PK.spec)});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&PK&&!PK.hidden){e.stopPropagation();PK.hidden=true}},true);
    document.addEventListener('pointerdown',e=>{if(PK&&!PK.hidden&&!PK.contains(e.target))PK.hidden=true},true)}
  PK.spec=spec||{};PK.hidden=false;const ul=PK.querySelector('ul');ul.innerHTML=`<li><small>${esc(TX.load)}</small></li>`;load().then(()=>{fillPick();PK.querySelector('input').focus({preventScroll:true})})}
function fillPick(){const q=fold(PK.querySelector('input').value.trim()),ul=PK.querySelector('ul'),L=list().filter(c=>!q||[conName(c),c.la,c.ab,c.names.en].some(x=>fold(x).includes(q)));
  ul.innerHTML=L.length?L.map(c=>`<li><button type="button" data-id="${c.id}"><span>${esc(conName(c))}</span><small>${esc(c.la!==conName(c)?c.la:'')}${c.anc?' · '+esc(c.gr):''}</small></button></li>`).join(''):`<li><small>${esc(TX.none)}</small></li>`}
/* ---------- offline measurement: a figure rendered as the card plays it ---------- */
function render_(q,mode,secs,o){o=o||{};return load().then(()=>{const c=conOf(q),sr=44100,dur=secs||(mode==='chord'?10:score(c,o).end+10),ac=new OfflineAudioContext(2,Math.round(sr*dur),sr),P=Player(ac,ac.destination);
  P.notes=[];const sc=score(c,o);
  if(mode==='chord'){P.chord(c,Object.assign({hold:dur-3},o))}else{
    // the melody scheduled whole (the live player schedules it a little ahead; the notes are the same)
    const t0=.12,lines=!!o.lines,L=o.lite!=null?o.lite:lite(),base=(o.level||1)*(lines?.05:.12);sc.ev.forEach(e=>{const s=sc.stars[e.i];note(ac,P.master,s,t0+e.t,.9+2.2*s.loud,base*(.3+.7*s.loud)*(e.again?.65:1),{lines,lite:L})});
    const tc=t0+sc.end+1.1;let q2=0;sc.chord.forEach(i=>{const s=sc.stars[i];q2+=Math.pow(.3+.7*s.loud,2)});const b2=(o.level||1)*(lines?.08:.105)/Math.sqrt(Math.max(1,q2))*1.3;
    sc.chord.forEach(i=>{const s=sc.stars[i],dl=o.depth?3.5*s.d/sc.dmax:0;note(ac,P.master,s,tc+dl,6,b2*(.3+.7*s.loud),{lines,lite:L,held:1,att:.6})})}
  return ac.startRendering().then(buf=>{const a=buf.getChannelData(0),b=buf.getChannelData(1);let q=0,pk=0;const win=Math.round(sr*.5),rms=[];let wq=0,wn=0;
    for(let i=0;i<a.length;i++){const m=(a[i]+b[i])/2;q+=a[i]*a[i]+b[i]*b[i];pk=Math.max(pk,Math.abs(a[i]),Math.abs(b[i]));wq+=m*m;if(++wn===win){rms.push(Math.sqrt(wq/wn));wq=0;wn=0}}
    // clicks: any sample-to-sample jump larger than the signal's own slope allows
    let jump=0;for(let i=2;i<a.length;i++){const d2=Math.abs(a[i]-2*a[i-1]+a[i-2]);if(d2>jump)jump=d2}
    const B=44,nb=Math.floor(a.length/B),bm=new Float32Array(nb);for(let k=0;k<nb;k++){let m=0;for(let i=Math.max(2,k*B);i<(k+1)*B;i++){const d2=Math.abs(a[i]-2*a[i-1]+a[i-2]);if(d2>m)m=d2}bm[k]=m}
    let spike=0;for(let k=15;k<nb-15;k++){let s2=0;for(let j=k-15;j<=k+15;j++)if(j!==k)s2+=bm[j];const avg=s2/30;if(bm[k]>1e-4&&avg>0)spike=Math.max(spike,bm[k]/Math.max(avg,1e-4))}
    const act=rms.filter(x=>x>.004);return {id:c.id,mode,secs:dur,rms:Math.sqrt(q/(2*a.length)),rmsActive:act.length?Math.sqrt(act.reduce((s,x)=>s+x*x,0)/act.length):0,peak:pk,peakDb:20*Math.log10(pk||1e-9),
      windows:rms.map(x=>Math.round(x*1000)/1000),maxD2:jump,spike,events:sc.ev.length,end:sc.end,chord:sc.chord.length}})})}
const CON={ready:false,data:null,load,open,close,isOpen:()=>!!(CARD&&!CARD.hidden),current:()=>CS?CS.c:null,figure:conOf,list,name:conName,starName,line:lineOf,score,voiceOf,cap,
  Player,player:spec=>player(spec),playing:()=>PL&&PL.mode?{mode:PL.mode,id:PL.c&&PL.c.id}:null,stop:()=>{if(PL)PL.stop(.6);syncCard()},glow:()=>PL&&PL.mode?PL.glow():null,
  speak,stopSpeak,speaking:()=>SPK.on,lastSpoken:()=>SPK.last,spoke:[],played:[],picker,draw,render:render_,TX,LANG,BASE,opt:OPT,
  play:(q,mode,spec)=>open(q,Object.assign({},spec||{})).then(c=>{if(!c)return null;if(mode)OPT.mode=mode;play();return c}),onFrame:null,_pl:()=>PL};
window.CON=CON;
})();
