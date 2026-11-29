
/* ================= (LOOPS, Martin 23 Nov) the tape-loop synthesiser: the fourth channel of the Synthesiser's mixer =================
   Brian Eno's idea in Music for Airports, borrowed in manner only (no note or loop of his): several tape loops of different lengths run at
   once and drift in and out of phase, so the music almost never repeats. Here every planet runs five loops at once, and each loop moves one
   property of its sound: when the note sounds, its pitch, its tape echo, its place around you and its brightness. Each loop's length
   comes from one of the planet's own properties, the same rule for every planet, so each planet's loops differ:
     Year          17.8 s × √(distance from the Sun in AU), Eno's rule from Dance: Mercury 11 s, the Earth 17.8 s, Neptune 98 s
     Day           the planet's day (its rotation), 4 s × ∛(hours): Jupiter 8.6 s, the Earth 11.5 s, Venus 72 s; backward spin runs the tape backwards
     Eccentricity  the Year loop, its tape fast near the Sun and slow far out (Kepler's second law; the stretch tripled so it can be heard):
                   Mercury and Mars lurch, Venus and Neptune run nearly even
     Moons         the Year loop shared among the planet's moons: Jupiter and Saturn busy, Mercury and Venus whole
   The notes are the Synthesiser's own (the sky through the Pitch law and the Tuning), read as each note sounds.
   It needs from synth.js only window.SYNHOOK (ac, out, playing, note, body, lon); the mixer (SYNMIX) switches it on and sets its level. */
(()=>{
'use strict';
/*LP_ALL*/
const LP_ALL={
en:{title:'Tape loops',hint:'Every planet runs five tape loops at once, each a different length, so they drift in and out of phase like Brian Eno’s loops. Each loop moves one thing about the planet’s sound, and its length comes from one of the planet’s own properties. The notes are the Synthesiser’s own, from the sky.',speed:'Tape speed',speedTip:'Stretches or squeezes every loop at once: slower is longer and sparser.',lenFrom:'Length from',depth:'Depth',
  lanes:{note:'Note',pitch:'Pitch',echo:'Echo',pan:'Pan',bright:'Brightness'},
  laneTips:{note:'When the note sounds: once each time the loop comes round. Off: a held tone, moved by the other loops.',pitch:'Steps the note up and down a pentatonic scale as the loop turns.',echo:'How much goes into the tape echo.',pan:'Moves the planet round you, left to right.',bright:'Opens and closes the tone.'},
  srcs:{year:'Year',day:'Day',ecc:'Eccentricity',moons:'Moons',off:'Off'},
  srcTips:{year:'17.8 s × the square root of the distance from the Sun: Mercury 11 s, the Earth 18 s, Neptune 98 s.',day:'The planet’s rotation: Jupiter 9 s, the Earth 12 s, Venus 72 s, backwards for a backward spin.',ecc:'The Year loop, fast near the Sun and slow far out, as Kepler’s second law says: Mercury and Mars lurch, Venus runs even.',moons:'The Year loop shared among the planet’s moons: Jupiter and Saturn busy, Mercury and Venus whole.',off:'This loop does nothing.'},
  muteTip:'Tap to leave this planet out (or bring it back)',secs:'{n} s'},
pl:{title:'Pętle taśmy',hint:'Każda planeta prowadzi naraz pięć pętli taśmy, każdą innej długości, więc rozjeżdżają się i schodzą jak pętle Briana Eno. Każda pętla porusza jedną cechę dźwięku planety, a jej długość wynika z jednej z cech samej planety. Dźwięki są dźwiękami Syntezatora, z nieba.',speed:'Prędkość taśmy',speedTip:'Rozciąga lub ściska wszystkie pętle naraz: wolniej to dłużej i rzadziej.',lenFrom:'Długość z',depth:'Głębia',
  lanes:{note:'Dźwięk',pitch:'Wysokość',echo:'Echo',pan:'Panorama',bright:'Jasność'},
  laneTips:{note:'Kiedy brzmi dźwięk: raz za każdym obrotem pętli. Wył.: dźwięk trzymany, poruszany przez pozostałe pętle.',pitch:'Przesuwa dźwięk w górę i w dół skali pentatonicznej, gdy pętla się obraca.',echo:'Ile trafia do echa taśmy.',pan:'Przesuwa planetę wokół ciebie, z lewa na prawo.',bright:'Otwiera i zamyka barwę.'},
  srcs:{year:'Rok',day:'Doba',ecc:'Mimośród',moons:'Księżyce',off:'Wył.'},
  srcTips:{year:'17,8 s × pierwiastek z odległości od Słońca: Merkury 11 s, Ziemia 18 s, Neptun 98 s.',day:'Obrót planety: Jowisz 9 s, Ziemia 12 s, Wenus 72 s, wstecz przy obrocie wstecznym.',ecc:'Pętla Roku, szybka blisko Słońca i wolna daleko, jak mówi drugie prawo Keplera: Merkury i Mars szarpią, Wenus biegnie równo.',moons:'Pętla Roku dzielona między księżyce planety: Jowisz i Saturn gęsto, Merkury i Wenus w całości.',off:'Ta pętla nic nie robi.'},
  muteTip:'Dotknij, by pominąć tę planetę (lub ją przywrócić)',secs:'{n} s'},
cy:{title:'Dolenni tâp',hint:'Mae pob planed yn rhedeg pum dolen dâp ar unwaith, pob un o hyd gwahanol, felly maen nhw’n crwydro i mewn ac allan o gam fel dolenni Brian Eno. Mae pob dolen yn symud un peth am sain y blaned, ac mae ei hyd yn dod o un o briodweddau’r blaned ei hun. Nodau’r Syntheseinydd yw’r nodau, o’r awyr.',speed:'Cyflymder y tâp',speedTip:'Yn ymestyn neu’n gwasgu pob dolen ar unwaith: arafach yw hirach a phrinnach.',lenFrom:'Hyd o',depth:'Dyfnder',
  lanes:{note:'Nodyn',pitch:'Traw',echo:'Atsain',pan:'Pan',bright:'Disgleirdeb'},
  laneTips:{note:'Pryd mae’r nodyn yn swnio: unwaith bob tro mae’r ddolen yn dod rownd. I ffwrdd: tôn wedi’i dal, wedi’i symud gan y dolenni eraill.',pitch:'Yn camu’r nodyn i fyny ac i lawr graddfa bentatonig wrth i’r ddolen droi.',echo:'Faint sy’n mynd i atsain y tâp.',pan:'Yn symud y blaned o’ch cwmpas, o’r chwith i’r dde.',bright:'Yn agor ac yn cau’r lliw tôn.'},
  srcs:{year:'Blwyddyn',day:'Diwrnod',ecc:'Echreiddiad',moons:'Lleuadau',off:'I ffwrdd'},
  srcTips:{year:'17.8 e × ail isradd y pellter o’r Haul: Mercher 11 e, y Ddaear 18 e, Neifion 98 e.',day:'Cylchdro’r blaned: Iau 9 e, y Ddaear 12 e, Gwener 72 e, tuag yn ôl i droelli tuag yn ôl.',ecc:'Dolen y Flwyddyn, yn gyflym ger yr Haul ac yn araf ymhell allan, fel y dywed ail ddeddf Kepler: mae Mercher a Mawrth yn hercian, Gwener yn rhedeg yn wastad.',moons:'Dolen y Flwyddyn wedi’i rhannu rhwng lleuadau’r blaned: Iau a Sadwrn yn brysur, Mercher a Gwener yn gyfan.',off:'Nid yw’r ddolen hon yn gwneud dim.'},
  muteTip:'Tapiwch i adael y blaned hon allan (neu i’w dychwelyd)',secs:'{n} e'},
de:{title:'Bandschleifen',hint:'Jeder Planet lässt fünf Bandschleifen zugleich laufen, jede anders lang, sodass sie wie Brian Enos Schleifen in und aus der Phase driften. Jede Schleife bewegt eine Eigenschaft seines Klangs, und ihre Länge kommt aus einer Eigenschaft des Planeten selbst. Die Töne sind die des Synthesizers, vom Himmel.',speed:'Bandgeschwindigkeit',speedTip:'Dehnt oder staucht alle Schleifen zugleich: langsamer heißt länger und spärlicher.',lenFrom:'Länge aus',depth:'Tiefe',
  lanes:{note:'Ton',pitch:'Tonhöhe',echo:'Echo',pan:'Panorama',bright:'Helligkeit'},
  laneTips:{note:'Wann der Ton erklingt: einmal bei jedem Umlauf der Schleife. Aus: ein gehaltener Ton, von den anderen Schleifen bewegt.',pitch:'Führt den Ton auf einer pentatonischen Skala auf und ab, während die Schleife läuft.',echo:'Wie viel ins Bandecho geht.',pan:'Bewegt den Planeten um dich herum, von links nach rechts.',bright:'Öffnet und schließt den Klang.'},
  srcs:{year:'Jahr',day:'Tag',ecc:'Exzentrizität',moons:'Monde',off:'Aus'},
  srcTips:{year:'17,8 s × Wurzel des Abstands zur Sonne: Merkur 11 s, die Erde 18 s, Neptun 98 s.',day:'Die Drehung des Planeten: Jupiter 9 s, die Erde 12 s, Venus 72 s, rückwärts bei rückläufiger Drehung.',ecc:'Die Jahresschleife, schnell nahe der Sonne und langsam weit draußen, wie Keplers zweites Gesetz sagt: Merkur und Mars ruckeln, Venus läuft gleichmäßig.',moons:'Die Jahresschleife geteilt unter den Monden des Planeten: Jupiter und Saturn dicht, Merkur und Venus ganz.',off:'Diese Schleife tut nichts.'},
  muteTip:'Tippen, um diesen Planeten auszulassen (oder zurückzuholen)',secs:'{n} s'},
es:{title:'Bucles de cinta',hint:'Cada planeta hace sonar cinco bucles de cinta a la vez, cada uno de distinta longitud, así que se desfasan y se reencuentran como los bucles de Brian Eno. Cada bucle mueve una cosa del sonido del planeta, y su longitud sale de una propiedad del propio planeta. Las notas son las del Sintetizador, del cielo.',speed:'Velocidad de la cinta',speedTip:'Estira o comprime todos los bucles a la vez: más lento es más largo y más espaciado.',lenFrom:'Longitud según',depth:'Profundidad',
  lanes:{note:'Nota',pitch:'Altura',echo:'Eco',pan:'Panorama',bright:'Brillo'},
  laneTips:{note:'Cuándo suena la nota: una vez cada vuelta del bucle. Desactivado: un tono sostenido, movido por los otros bucles.',pitch:'Sube y baja la nota por una escala pentatónica mientras gira el bucle.',echo:'Cuánto va al eco de cinta.',pan:'Mueve el planeta a tu alrededor, de izquierda a derecha.',bright:'Abre y cierra el timbre.'},
  srcs:{year:'Año',day:'Día',ecc:'Excentricidad',moons:'Lunas',off:'No'},
  srcTips:{year:'17,8 s × la raíz de la distancia al Sol: Mercurio 11 s, la Tierra 18 s, Neptuno 98 s.',day:'La rotación del planeta: Júpiter 9 s, la Tierra 12 s, Venus 72 s, al revés si gira al revés.',ecc:'El bucle del Año, rápido cerca del Sol y lento lejos, como dice la segunda ley de Kepler: Mercurio y Marte dan tirones, Venus va parejo.',moons:'El bucle del Año repartido entre las lunas del planeta: Júpiter y Saturno, densos; Mercurio y Venus, enteros.',off:'Este bucle no hace nada.'},
  muteTip:'Toca para dejar fuera este planeta (o recuperarlo)',secs:'{n} s'},
fr:{title:'Boucles de bande',hint:'Chaque planète fait tourner cinq boucles de bande à la fois, chacune d’une longueur différente, si bien qu’elles se décalent et se retrouvent comme les boucles de Brian Eno. Chaque boucle fait varier une chose du son de la planète, et sa longueur vient d’une propriété de la planète elle-même. Les notes sont celles du Synthé, venues du ciel.',speed:'Vitesse de la bande',speedTip:'Étire ou resserre toutes les boucles à la fois : plus lent, c’est plus long et plus clairsemé.',lenFrom:'Longueur selon',depth:'Profondeur',
  lanes:{note:'Note',pitch:'Hauteur',echo:'Écho',pan:'Panoramique',bright:'Brillance'},
  laneTips:{note:'Quand la note sonne : une fois à chaque tour de boucle. Désactivé : un son tenu, que font bouger les autres boucles.',pitch:'Fait monter et descendre la note sur une gamme pentatonique au fil de la boucle.',echo:'Ce qui part dans l’écho à bande.',pan:'Déplace la planète autour de vous, de gauche à droite.',bright:'Ouvre et ferme le timbre.'},
  srcs:{year:'Année',day:'Jour',ecc:'Excentricité',moons:'Lunes',off:'Non'},
  srcTips:{year:'17,8 s × la racine de la distance au Soleil : Mercure 11 s, la Terre 18 s, Neptune 98 s.',day:'La rotation de la planète : Jupiter 9 s, la Terre 12 s, Vénus 72 s, à l’envers pour une rotation à l’envers.',ecc:'La boucle de l’Année, rapide près du Soleil et lente au loin, comme le dit la deuxième loi de Kepler : Mercure et Mars cahotent, Vénus est régulière.',moons:'La boucle de l’Année partagée entre les lunes de la planète : Jupiter et Saturne denses, Mercure et Vénus entières.',off:'Cette boucle ne fait rien.'},
  muteTip:'Touchez pour laisser cette planète de côté (ou la reprendre)',secs:'{n} s'},
it:{title:'Loop di nastro',hint:'Ogni pianeta fa girare cinque loop di nastro insieme, ognuno di lunghezza diversa, così si sfasano e si ritrovano come i loop di Brian Eno. Ogni loop muove un aspetto del suono del pianeta, e la sua lunghezza viene da una proprietà del pianeta stesso. Le note sono quelle del Synth, dal cielo.',speed:'Velocità del nastro',speedTip:'Allunga o accorcia tutti i loop insieme: più lento è più lungo e più rado.',lenFrom:'Lunghezza da',depth:'Profondità',
  lanes:{note:'Nota',pitch:'Altezza',echo:'Eco',pan:'Panorama',bright:'Brillantezza'},
  laneTips:{note:'Quando suona la nota: una volta a ogni giro del loop. Spento: un suono tenuto, mosso dagli altri loop.',pitch:'Sposta la nota su e giù lungo una scala pentatonica mentre il loop gira.',echo:'Quanto va nell’eco a nastro.',pan:'Muove il pianeta intorno a te, da sinistra a destra.',bright:'Apre e chiude il timbro.'},
  srcs:{year:'Anno',day:'Giorno',ecc:'Eccentricità',moons:'Lune',off:'No'},
  srcTips:{year:'17,8 s × la radice della distanza dal Sole: Mercurio 11 s, la Terra 18 s, Nettuno 98 s.',day:'La rotazione del pianeta: Giove 9 s, la Terra 12 s, Venere 72 s, all’indietro per una rotazione retrograda.',ecc:'Il loop dell’Anno, veloce vicino al Sole e lento lontano, come dice la seconda legge di Keplero: Mercurio e Marte strattonano, Venere scorre regolare.',moons:'Il loop dell’Anno diviso tra le lune del pianeta: Giove e Saturno fitti, Mercurio e Venere interi.',off:'Questo loop non fa nulla.'},
  muteTip:'Tocca per escludere questo pianeta (o riprenderlo)',secs:'{n} s'},
zh:{title:'磁带循环',hint:'每颗行星同时运行五条磁带循环，长度各不相同，所以它们像布莱恩·伊诺的循环一样时而错开、时而重合。每条循环改变行星声音的一个方面，它的长度来自行星自身的一项性质。音来自合成器，也就是来自天空。',speed:'磁带速度',speedTip:'同时拉长或压缩所有循环：越慢越长、越稀疏。',lenFrom:'长度来自',depth:'深度',
  lanes:{note:'音',pitch:'音高',echo:'回声',pan:'声像',bright:'明亮度'},
  laneTips:{note:'音何时响起：循环每转一圈响一次。关：一个持续的音，由其他循环来推动。',pitch:'循环转动时，让音沿五声音阶上下移动。',echo:'送入磁带回声的多少。',pan:'让行星在你周围从左到右移动。',bright:'让音色变亮或变暗。'},
  srcs:{year:'年',day:'日',ecc:'偏心率',moons:'卫星',off:'关'},
  srcTips:{year:'17.8 秒 × 与太阳距离的平方根：水星 11 秒，地球 18 秒，海王星 98 秒。',day:'行星的自转：木星 9 秒，地球 12 秒，金星 72 秒，逆向自转则磁带倒放。',ecc:'“年”循环，靠近太阳时快、远离时慢，正如开普勒第二定律：水星和火星一顿一顿，金星平稳。',moons:'“年”循环由行星的卫星分摊：木星和土星密集，水星和金星完整。',off:'这条循环不起作用。'},
  muteTip:'点按可去掉这颗行星（或加回来）',secs:'{n} 秒'},
ja:{title:'テープ・ループ',hint:'惑星はそれぞれ五本のテープ・ループを同時に回します。長さはすべて違うので、ブライアン・イーノのループのように位相がずれては重なります。各ループは惑星の音のひとつの要素を動かし、その長さは惑星自身の性質から決まります。音はシンセの音、つまり空から来る音です。',speed:'テープ速度',speedTip:'すべてのループをまとめて伸び縮みさせます。遅いほど長く、まばらになります。',lenFrom:'長さの元',depth:'深さ',
  lanes:{note:'音',pitch:'音高',echo:'エコー',pan:'パン',bright:'明るさ'},
  laneTips:{note:'音が鳴るとき：ループが一巡するたびに一回。オフ：持続音になり、ほかのループで動きます。',pitch:'ループが回るにつれて、音をペンタトニックの音階で上下させます。',echo:'テープ・エコーへ送る量。',pan:'惑星をあなたのまわりで左右に動かします。',bright:'音色を明るくしたり暗くしたりします。'},
  srcs:{year:'年',day:'日',ecc:'離心率',moons:'衛星',off:'オフ'},
  srcTips:{year:'17.8 秒 × 太陽からの距離の平方根：水星 11 秒、地球 18 秒、海王星 98 秒。',day:'惑星の自転：木星 9 秒、地球 12 秒、金星 72 秒。逆向きの自転ならテープも逆回し。',ecc:'「年」のループが、ケプラーの第二法則どおり太陽の近くで速く遠くで遅くなります。水星と火星はぎくしゃく、金星はなめらか。',moons:'「年」のループを惑星の衛星で分け合います。木星と土星はにぎやか、水星と金星はそのまま。',off:'このループは何もしません。'},
  muteTip:'タップでこの惑星を外します（もう一度で戻します）',secs:'{n} 秒'},
vi:{title:'Vòng băng',hint:'Mỗi hành tinh chạy cùng lúc năm vòng băng, mỗi vòng một độ dài, nên chúng lệch pha rồi lại gặp nhau như các vòng lặp của Brian Eno. Mỗi vòng làm thay đổi một điều trong âm thanh của hành tinh, và độ dài của nó lấy từ một tính chất của chính hành tinh. Các nốt là nốt của Bộ tổng hợp, đến từ bầu trời.',speed:'Tốc độ băng',speedTip:'Kéo dài hay thu ngắn mọi vòng cùng lúc: chậm hơn là dài hơn và thưa hơn.',lenFrom:'Độ dài theo',depth:'Độ sâu',
  lanes:{note:'Nốt',pitch:'Cao độ',echo:'Tiếng vọng',pan:'Vị trí',bright:'Độ sáng'},
  laneTips:{note:'Khi nào nốt vang: một lần mỗi khi vòng quay hết. Tắt: một âm ngân giữ, do các vòng khác làm chuyển động.',pitch:'Đưa nốt lên xuống theo thang ngũ cung khi vòng quay.',echo:'Lượng đưa vào tiếng vọng của băng.',pan:'Đưa hành tinh đi quanh bạn, từ trái sang phải.',bright:'Làm âm sắc sáng lên hay tối đi.'},
  srcs:{year:'Năm',day:'Ngày',ecc:'Độ lệch tâm',moons:'Vệ tinh',off:'Tắt'},
  srcTips:{year:'17,8 giây × căn bậc hai khoảng cách tới Mặt Trời: Sao Thủy 11 giây, Trái Đất 18 giây, Sao Hải Vương 98 giây.',day:'Sự tự quay của hành tinh: Sao Mộc 9 giây, Trái Đất 12 giây, Sao Kim 72 giây, chạy ngược nếu tự quay ngược.',ecc:'Vòng Năm, nhanh khi gần Mặt Trời và chậm khi ở xa, như định luật thứ hai của Kepler: Sao Thủy và Sao Hỏa giật cục, Sao Kim đều đặn.',moons:'Vòng Năm chia cho các vệ tinh của hành tinh: Sao Mộc và Sao Thổ dày đặc, Sao Thủy và Sao Kim nguyên vẹn.',off:'Vòng này không làm gì.'},
  muteTip:'Chạm để bỏ hành tinh này ra (hoặc đưa trở lại)',secs:'{n} giây'},
bg:{title:'Лентови примки',hint:'Всяка планета върти едновременно пет лентови примки, всяка с различна дължина, затова те се разминават и пак се срещат като примките на Брайън Ино. Всяка примка движи едно нещо в звука на планетата, а дължината ѝ идва от свойство на самата планета. Тоновете са тоновете на Синтезатора, от небето.',speed:'Скорост на лентата',speedTip:'Разтяга или свива всички примки наведнъж: по-бавно значи по-дълго и по-рядко.',lenFrom:'Дължина от',depth:'Дълбочина',
  lanes:{note:'Тон',pitch:'Височина',echo:'Ехо',pan:'Панорама',bright:'Яркост'},
  laneTips:{note:'Кога звучи тонът: веднъж при всяко завъртане на примката. Изкл.: задържан тон, движен от другите примки.',pitch:'Мести тона нагоре и надолу по пентатонична гама, докато примката се върти.',echo:'Колко отива в лентовото ехо.',pan:'Движи планетата около теб, отляво надясно.',bright:'Отваря и затваря тембъра.'},
  srcs:{year:'Година',day:'Ден',ecc:'Ексцентрицитет',moons:'Луни',off:'Изкл.'},
  srcTips:{year:'17,8 s × корен от разстоянието до Слънцето: Меркурий 11 s, Земята 18 s, Нептун 98 s.',day:'Въртенето на планетата: Юпитер 9 s, Земята 12 s, Венера 72 s, наобратно при обратно въртене.',ecc:'Примката на Годината, бърза близо до Слънцето и бавна далеч от него, както казва вторият закон на Кеплер: Меркурий и Марс подскачат, Венера върви равно.',moons:'Примката на Годината, поделена между луните на планетата: Юпитер и Сатурн гъсто, Меркурий и Венера цели.',off:'Тази примка не прави нищо.'},
  muteTip:'Докосни, за да изключиш тази планета (или да я върнеш)',secs:'{n} s'},
pt:{title:'Loops de fita',hint:'Cada planeta gira cinco loops de fita ao mesmo tempo, cada um de um comprimento, e assim eles se desencontram e se reencontram como os loops de Brian Eno. Cada loop mexe numa coisa do som do planeta, e o seu comprimento vem de uma propriedade do próprio planeta. As notas são as do Sintetizador, vindas do céu.',speed:'Velocidade da fita',speedTip:'Estica ou encolhe todos os loops de uma vez: mais lento é mais longo e mais espaçado.',lenFrom:'Comprimento de',depth:'Profundidade',
  lanes:{note:'Nota',pitch:'Altura',echo:'Eco',pan:'Panorama',bright:'Brilho'},
  laneTips:{note:'Quando a nota soa: uma vez a cada volta do loop. Desligado: um som sustentado, movido pelos outros loops.',pitch:'Leva a nota para cima e para baixo numa escala pentatônica enquanto o loop gira.',echo:'Quanto vai para o eco de fita.',pan:'Move o planeta à sua volta, da esquerda para a direita.',bright:'Abre e fecha o timbre.'},
  srcs:{year:'Ano',day:'Dia',ecc:'Excentricidade',moons:'Luas',off:'Não'},
  srcTips:{year:'17,8 s × a raiz da distância ao Sol: Mercúrio 11 s, a Terra 18 s, Netuno 98 s.',day:'A rotação do planeta: Júpiter 9 s, a Terra 12 s, Vênus 72 s, ao contrário para uma rotação ao contrário.',ecc:'O loop do Ano, rápido perto do Sol e lento longe dele, como diz a segunda lei de Kepler: Mercúrio e Marte dão solavancos, Vênus corre regular.',moons:'O loop do Ano dividido entre as luas do planeta: Júpiter e Saturno densos, Mercúrio e Vênus inteiros.',off:'Este loop não faz nada.'},
  muteTip:'Toque para deixar este planeta de fora (ou trazê-lo de volta)',secs:'{n} s'},
nb:{title:'Båndsløyfer',hint:'Hver planet kjører fem båndsløyfer samtidig, hver med sin lengde, så de glir inn og ut av fase som Brian Enos sløyfer. Hver sløyfe beveger én ting ved planetens lyd, og lengden kommer fra en egenskap ved planeten selv. Tonene er Synthesizerens egne, fra himmelen.',speed:'Båndfart',speedTip:'Strekker eller presser alle sløyfene samtidig: saktere er lengre og glissere.',lenFrom:'Lengde fra',depth:'Dybde',
  lanes:{note:'Tone',pitch:'Tonehøyde',echo:'Ekko',pan:'Panorering',bright:'Klarhet'},
  laneTips:{note:'Når tonen klinger: én gang hver gang sløyfa går rundt. Av: en holdt tone som de andre sløyfene beveger.',pitch:'Flytter tonen opp og ned en pentatonisk skala mens sløyfa går.',echo:'Hvor mye som går til båndekkoet.',pan:'Flytter planeten rundt deg, fra venstre til høyre.',bright:'Åpner og lukker klangen.'},
  srcs:{year:'År',day:'Døgn',ecc:'Eksentrisitet',moons:'Måner',off:'Av'},
  srcTips:{year:'17,8 s × kvadratroten av avstanden til Sola: Merkur 11 s, Jorda 18 s, Neptun 98 s.',day:'Planetens rotasjon: Jupiter 9 s, Jorda 12 s, Venus 72 s, baklengs ved baklengs rotasjon.',ecc:'Årssløyfa, rask nær Sola og langsom langt ute, slik Keplers andre lov sier: Merkur og Mars rykker, Venus går jevnt.',moons:'Årssløyfa delt mellom planetens måner: Jupiter og Saturn tette, Merkur og Venus hele.',off:'Denne sløyfa gjør ingenting.'},
  muteTip:'Trykk for å utelate denne planeten (eller ta den tilbake)',secs:'{n} s'},
nn:{title:'Bandsløyfer',hint:'Kvar planet køyrer fem bandsløyfer samstundes, kvar med si lengd, så dei glir inn og ut av fase som sløyfene til Brian Eno. Kvar sløyfe flyttar éin ting ved lyden til planeten, og lengda kjem frå ein eigenskap ved planeten sjølv. Tonane er dei til Synthesizeren, frå himmelen.',speed:'Bandfart',speedTip:'Strekkjer eller pressar alle sløyfene samstundes: seinare er lengre og glissare.',lenFrom:'Lengd frå',depth:'Djupn',
  lanes:{note:'Tone',pitch:'Tonehøgd',echo:'Ekko',pan:'Panorering',bright:'Klårleik'},
  laneTips:{note:'Når tonen klingar: éin gong kvar gong sløyfa går rundt. Av: ein halden tone som dei andre sløyfene flyttar.',pitch:'Flyttar tonen opp og ned ein pentatonisk skala medan sløyfa går.',echo:'Kor mykje som går til bandekkoet.',pan:'Flyttar planeten rundt deg, frå venstre til høgre.',bright:'Opnar og lukkar klangen.'},
  srcs:{year:'År',day:'Døgn',ecc:'Eksentrisitet',moons:'Månar',off:'Av'},
  srcTips:{year:'17,8 s × kvadratrota av avstanden til Sola: Merkur 11 s, Jorda 18 s, Neptun 98 s.',day:'Rotasjonen til planeten: Jupiter 9 s, Jorda 12 s, Venus 72 s, baklengs ved baklengs rotasjon.',ecc:'Årssløyfa, rask nær Sola og langsam langt ute, slik den andre lova til Kepler seier: Merkur og Mars rykkjer, Venus går jamt.',moons:'Årssløyfa delt mellom månane til planeten: Jupiter og Saturn tette, Merkur og Venus heile.',off:'Denne sløyfa gjer ingenting.'},
  muteTip:'Trykk for å utelate denne planeten (eller ta han tilbake)',secs:'{n} s'}};
/*LP_ALL-END*/
// (Martin 23 Nov: say which of the Synthesiser's settings Loops uses) only its notes; the sound is Loops' own
const LP_OWN={"en": "They follow its Pitch law, Tuning and octaves; the sound is Loops’ own soft piano, not the Synthesiser’s voices.", "pl": "Idą za jego Prawem wysokości, Strojeniem i oktawami; brzmienie to własny miękki fortepian Pętli, nie głosy Syntezatora.", "cy": "Maen nhw’n dilyn ei Gyfraith traw, ei Diwnio a’i wythfedau; piano meddal Dolenni ei hun yw’r sain, nid lleisiau’r Syntheseinydd.", "de": "Sie folgen seinem Tonhöhengesetz, seiner Stimmung und seinen Oktaven; der Klang ist das eigene sanfte Klavier von Schleifen, nicht die Stimmen des Synthesizers.", "es": "Siguen su Ley de altura, su Afinación y sus octavas; el sonido es el piano suave propio de Bucles, no las voces del Sintetizador.", "fr": "Elles suivent sa Loi de hauteur, son Accord et ses octaves ; le son est le piano doux propre à Boucles, pas les voix du Synthé.", "it": "Seguono la sua Legge dell’altezza, l’Intonazione e le ottave; il suono è il morbido pianoforte di Loop, non le voci del Synth.", "zh": "它们遵循合成器的音高法则、律制和八度；声音是“循环”自己的柔和钢琴，而不是合成器的声部。", "ja": "音はシンセの音高の法則・音律・オクターブに従いますが、音色はシンセの声ではなく、ループ自身の柔らかなピアノです。", "vi": "Chúng theo Luật cao độ, Hệ âm và các quãng tám của nó; âm thanh là cây piano êm của riêng Vòng, không phải các giọng của Bộ tổng hợp.", "bg": "Те следват неговия Закон за височината, Строя и октавите; звукът е собственото меко пиано на Примки, а не гласовете на Синтезатора.", "pt": "Seguem a sua Lei de altura, a Afinação e as oitavas; o som é o piano suave do próprio Loops, não as vozes do Sintetizador.", "nb": "De følger Tonehøyderegelen, Stemmingen og oktavene; lyden er Sløyfers eget myke piano, ikke Synthesizerens stemmer.", "nn": "Dei følgjer Tonehøgderegelen, Stemminga og oktavane; lyden er det eigne mjuke pianoet til Sløyfer, ikkje stemmene til Synthesizeren."};
/*SYNTH-LISTEN*/const LP_FAST={en:'Up to ×8, ×2 to start: faster shortens every loop, the notes keep their pitch.',
 pl:'Do ×8, na start ×2: szybciej skraca każdą pętlę, dźwięki zachowują wysokość.',
 cy:'Hyd at ×8, ×2 i ddechrau: mae cyflymach yn byrhau pob dolen, mae’r nodau’n cadw eu traw.',
 de:'Bis ×8, zu Beginn ×2: schneller kürzt jede Schleife, die Töne behalten ihre Höhe.',
 es:'Hasta ×8, ×2 al empezar: más rápido acorta cada bucle; las notas conservan su altura.',
 fr:'Jusqu’à ×8, ×2 au départ : plus vite raccourcit chaque boucle, les notes gardent leur hauteur.',
 it:'Fino a ×8, ×2 all’inizio: più veloce accorcia ogni loop, le note mantengono l’altezza.',
 zh:'最高 ×8，初始 ×2：越快，每条循环越短，音高不变。',
 ja:'最大 ×8、はじめは ×2：速くするほど各ループが短くなり、音の高さは変わりません。',
 vi:'Tới ×8, bắt đầu ở ×2: nhanh hơn thì mỗi vòng ngắn lại, các nốt giữ nguyên cao độ.',
 bg:'До ×8, в началото ×2: по-бързо скъсява всяка примка, тоновете запазват височината си.',
 pt:'Até ×8, ×2 de início: mais rápido encurta cada loop; as notas mantêm a altura.',
 nb:'Opptil ×8, ×2 til å begynne med: raskere gjør hver sløyfe kortere, tonene beholder tonehøyden.',
 nn:'Opp til ×8, ×2 til å byrje med: raskare gjer kvar sløyfe kortare, tonane held på tonehøgda.'};
const LANG=(document.documentElement.lang||'en').slice(0,2),T=LP_ALL[LANG]||LP_ALL.en;
const LS={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const H=()=>window.SYNHOOK||null;
const $=id=>document.getElementById(id);
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
const TAU=Math.PI*2;
const IDS=['mercury','venus','earth','mars','jupiter','saturn','uranus','neptune'];
const LANES=['note','pitch','echo','pan','bright'],SRCS=['year','day','ecc','moons','off'];
// the planets' own numbers (the same as the dial's), so the module needs nothing more than the hook for the sky
const DATA={mercury:{a:.387,e:.2056,rot:1407.6,moons:0},venus:{a:.723,e:.0068,rot:-5832.5,moons:0},earth:{a:1,e:.0167,rot:23.934,moons:1},
  mars:{a:1.524,e:.0934,rot:24.623,moons:2},jupiter:{a:5.203,e:.0484,rot:9.925,moons:4},saturn:{a:9.537,e:.0539,rot:10.656,moons:7},
  uranus:{a:19.19,e:.0473,rot:-17.24,moons:5},neptune:{a:30.07,e:.0086,rot:16.11,moons:2}};

/* ---------- state, kept on this device ---------- */
const KEY='mots.synth.loops';
// (SYNTH-LISTEN, Martin 24 Nov: tape loops faster) the tape speed runs to ×8 and starts at ×2; it shortens the loops, the notes keep their pitch
const LP={on:false,lvl:.8,speed:2,lanes:{note:{src:'year',d:1},pitch:{src:'off',d:.5},echo:{src:'day',d:.6},pan:{src:'ecc',d:.7},bright:{src:'moons',d:.5}},mute:{}};
try{const o=JSON.parse(LS.get(KEY)||'null');if(o){LP.on=!!o.on;if(o.lvl>=0&&o.lvl<=1)LP.lvl=o.lvl;if(o.speed>=.25&&o.speed<=8)LP.speed=o.speed;/*SYNTH-LISTEN: to ×8*/
  if(o.lanes)LANES.forEach(k=>{const l=o.lanes[k];if(l&&SRCS.includes(l.src))LP.lanes[k]={src:l.src,d:clamp(+l.d||0,0,1)}});if(o.mute)IDS.forEach(id=>{if(o.mute[id])LP.mute[id]=true})}}catch(e){}
let saveT=0;const save=()=>{clearTimeout(saveT);saveT=setTimeout(()=>LS.set(KEY,JSON.stringify(LP)),250)};

/* ---------- the loops ---------- */
// a loop's length in seconds at tape speed 1, and which way its tape runs
function lenOf(src,id){const p=DATA[id],yr=17.8*Math.sqrt(p.a);
  if(src==='day')return 4*Math.cbrt(Math.abs(p.rot));
  if(src==='moons')return yr/(1+Math.log2(1+p.moons));
  return yr}
const dirOf=(src,id)=>src==='day'&&DATA[id].rot<0?-1:1;
// Kepler's second law: the share of the orbit swept by a given share of the time (mean anomaly → true anomaly), the stretch tripled
function kepler(m,e){e=Math.min(.85,e*3);if(e<1e-4)return m;const M=m*TAU;let E=M;for(let i=0;i<6;i++)E-=(E-e*Math.sin(E)-M)/(1-e*Math.cos(E));
  const nu=2*Math.atan2(Math.sqrt(1+e)*Math.sin(E/2),Math.sqrt(1-e)*Math.cos(E/2));return ((nu/TAU)%1+1)%1}
// where a lane's tape is: its running phase, warped for Eccentricity
const shown=(src,id,ph)=>src==='ecc'?kepler(((ph%1)+1)%1,DATA[id].e):((ph%1)+1)%1;
// the pentatonic steps the Pitch loop walks (just intonation), n steps from the note
const PENT=[1,9/8,5/4,3/2,5/3];
const stepRatio=n=>PENT[((n%5)+5)%5]*Math.pow(2,Math.floor(n/5));

/* ---------- the sound: one soft voice a planet, a pan, a lowpass, a send into a shared tape echo ---------- */
let ctx=null,bus=null,echoIn=null,V={},ST={};
function build(){const h=H(),c=h&&h.ac();if(!c)return false;if(ctx===c&&bus)return true;
  ctx=c;V={};bus=c.createGain();bus.gain.value=0;bus.connect(h.out());
  // the tape echo: a long delay with a slow wow, its repeats darkening and thinning
  echoIn=c.createGain();const d=c.createDelay(4);d.delayTime.value=2.9;const fb=c.createGain();fb.gain.value=.5;const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2400;
  const hp=c.createBiquadFilter();hp.type='highpass';hp.frequency.value=180;const ret=c.createGain();ret.gain.value=.75;
  echoIn.connect(d);d.connect(lp);lp.connect(hp);hp.connect(fb);fb.connect(d);hp.connect(ret);ret.connect(bus);
  const wow=c.createOscillator();wow.frequency.value=.21;const wd=c.createGain();wd.gain.value=.004;wow.connect(wd);wd.connect(d.delayTime);wow.start();
  return true}
function voice(id){if(V[id])return V[id];const c=ctx,v={};
  v.o1=c.createOscillator();v.o1.type='sine';v.o2=c.createOscillator();v.o2.type='triangle';v.o3=c.createOscillator();v.o3.type='sine';
  v.env=c.createGain();v.env.gain.value=0;v.ping=c.createGain();v.ping.gain.value=0;
  const g2=c.createGain();g2.gain.value=.3;v.o1.connect(v.env);v.o2.connect(g2);g2.connect(v.env);v.o3.connect(v.ping);v.ping.connect(v.env);
  v.lp=c.createBiquadFilter();v.lp.type='lowpass';v.lp.frequency.value=2200;v.lp.Q.value=.5;v.env.connect(v.lp);
  v.out=c.createGain();v.out.gain.value=.13*(id==='jupiter'||id==='saturn'?1.15:1);v.lp.connect(v.out);
  try{v.pan=c.createStereoPanner();v.out.connect(v.pan);v.pan.connect(bus)}catch(e){v.pan=null;v.out.connect(bus)}
  v.send=c.createGain();v.send.gain.value=0;v.out.connect(v.send);v.send.connect(echoIn);
  [v.o1,v.o2,v.o3].forEach(o=>o.start());v.f=0;v.held=false;return V[id]=v}
const tgt=(p,v,tc)=>{try{p.setTargetAtTime(v,ctx.currentTime,tc)}catch(e){}};
// the planet's note now: the Synthesiser's, or (before it has one) a fifth-spaced stand-in
function noteOf(id){const h=H(),f=h&&h.note?h.note(id):null;return f&&isFinite(f)&&f>20?f:110*Math.pow(1.5,IDS.indexOf(id)%4)}
function setF(v,f,t,glide){[[v.o1,1],[v.o2,1],[v.o3,2]].forEach(([o,k])=>{const p=o.frequency;p.cancelScheduledValues(t);if(glide)p.setTargetAtTime(f*k,t,glide);else p.setValueAtTime(f*k,t)});v.f=f}
// one note: a soft, dulled piano-like strike that dies away slowly, a brighter ping on top
function strike(v,t,f){setF(v,f,t,0);const g=v.env.gain,p=v.ping.gain;
  g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(1,t+.025);g.setTargetAtTime(0,t+.03,2.4);
  p.cancelScheduledValues(t);p.setValueAtTime(.35,t);p.setTargetAtTime(0,t+.01,.35)}

/* ---------- the clock ---------- */
let last=0,flash={};
function tick(){
  const h=H(),c=h&&h.ac();if(!c)return;
  const live=LP.on&&h.playing();
  if(!live){if(bus)tgt(bus.gain,0,.15);last=0;return}
  if(!build())return;tgt(bus.gain,LP.lvl,.1);
  const now=c.currentTime,dt=last?Math.min(.5,now-last):0;last=now;
  IDS.forEach(id=>{
    const v=voice(id);let s=ST[id];
    // the start: every tape set running from where the planet stands round the Sun (as in Dance)
    if(!s){const lo=h.lon?h.lon(id):null,ph0=lo!=null?((lo/TAU)%1+1)%1:Math.random();s=ST[id]={};LANES.forEach((k,i)=>s[k]=ph0+i*.137)}
    const val={};
    LANES.forEach(k=>{const L=LP.lanes[k];if(L.src==='off'){val[k]=null;return}
      const before=s[k],step=dt*LP.speed*dirOf(L.src,id)/lenOf(L.src,id);s[k]=before+step;
      const w=shown(L.src,id,s[k]);val[k]=Math.sin(TAU*w);
      // the Note loop sounds as its tape comes round (Eccentricity: four times a loop, bunched near the Sun)
      if(k==='note'&&dt>0&&!LP.mute[id]){const marks=L.src==='ecc'?4:1,wb=shown(L.src,id,before)*marks,wa=w*marks;
        const crossed=step>0?Math.floor(s[k])>Math.floor(before)||(marks>1&&Math.floor(wa)!==Math.floor(wb)):Math.floor(s[k])<Math.floor(before);
        if(crossed){let f=noteOf(id);if(val.pitch!=null||LP.lanes.pitch.src!=='off'){const pv=Math.sin(TAU*shown(LP.lanes.pitch.src,id,s.pitch||0));f*=stepRatio(Math.round(LP.lanes.pitch.d*4*pv))}
          strike(v,now+.04,f);flash[id]=performance.now();v.held=false}}});
    // the Pitch loop on a held tone glides it from step to step
    const pit=val.pitch!=null?stepRatio(Math.round(LP.lanes.pitch.d*4*val.pitch)):1;
    if(LP.lanes.note.src==='off'||LP.mute[id]){const want=LP.mute[id]?0:.32;if(!v.held||Math.abs(v.env.gain.value-want)>.01){v.env.gain.cancelScheduledValues(now);tgt(v.env.gain,want,.8);v.held=true}
      const f=noteOf(id)*pit;if(Math.abs(f-v.f)>.01)setF(v,f,now,.25)}
    const d=k=>LP.lanes[k].d;
    tgt(v.send.gain,val.echo!=null?d('echo')*(.5+.5*val.echo)*.9:.2,.2);
    if(v.pan)tgt(v.pan.pan,val.pan!=null?clamp(d('pan')*val.pan,-1,1):0,.2);
    tgt(v.lp.frequency,val.bright!=null?clamp(2200*Math.pow(2,d('bright')*2*val.bright),300,9000):2200,.2);
  });
  paint();
}
setInterval(tick,40);

/* ---------- switched on and off, and its level, from the mixer ---------- */
function setOn(on){LP.on=!!on;save();if(!on&&bus&&ctx){tgt(bus.gain,0,.15);Object.values(V).forEach(v=>{tgt(v.env.gain,0,.3);v.held=false})}
  const c=$('loopCard');if(c)c.classList.toggle('off',!LP.on)}
function setLvl(x){LP.lvl=clamp(x,0,1);save();if(bus&&LP.on)tgt(bus.gain,LP.lvl,.05)}

/* ---------- the panel ---------- */
function render(){const C=$('loopctl'),Pl=$('loopPl');if(!C)return;$('loopTitle').firstChild.nodeValue=T.title+' ';$('loopHint').textContent=T.hint+' '+(LP_OWN[LANG]||LP_OWN.en);
  const sp=Math.round(Math.log2(LP.speed)*100);
  C.innerHTML=`<div class="field lpspeed" title="${esc(T.speedTip+' '+(LP_FAST[LANG]||LP_FAST.en))}"><label for="lpSpeed">${esc(T.speed)} <output id="lpSpeedOut">×${LP.speed.toFixed(2)}</output></label><input type="range" id="lpSpeed" min="-200" max="300" step="1" value="${sp}"></div>
    <div class="lplanes" role="table">${LANES.map(k=>{const L=LP.lanes[k];return `<div class="lprow" role="row" data-k="${k}"><span class="lab" role="rowheader" title="${esc(T.laneTips[k])}">${esc(T.lanes[k])}</span>
      <select aria-label="${esc(T.lanes[k])}: ${esc(T.lenFrom)}" title="${esc(T.srcTips[L.src])}">${SRCS.map(s=>`<option value="${s}"${s===L.src?' selected':''}>${esc(T.srcs[s])}</option>`).join('')}</select>
      <input type="range" min="0" max="100" value="${Math.round(L.d*100)}" aria-label="${esc(T.lanes[k])}: ${esc(T.depth)}" title="${esc(T.depth)}"${L.src==='off'?' disabled':''}></div>`}).join('')}</div>`;
  $('lpSpeed').oninput=e=>{LP.speed=Math.pow(2,e.target.value/100);$('lpSpeedOut').textContent='×'+LP.speed.toFixed(2);save();chips()};
  C.querySelectorAll('.lprow').forEach(r=>{const k=r.dataset.k,s=r.querySelector('select'),d=r.querySelector('input');
    s.onchange=()=>{LP.lanes[k].src=s.value;s.title=T.srcTips[s.value];d.disabled=s.value==='off';save();chips()};
    d.oninput=()=>{LP.lanes[k].d=d.value/100;save()}});
  chips();setOn(LP.on)}
// one chip a planet: its Note loop's length, a ring round its colour showing how far round the loop it is; a tap leaves it out
function chips(){const Pl=$('loopPl'),h=H();if(!Pl)return;const L=LP.lanes.note;
  Pl.innerHTML=IDS.map(id=>{const b=h&&h.body?h.body(id):null,god=b?b.god:id,col=b?b.color:'#c9984f',len=L.src==='off'?'':T.secs.replace('{n}',(lenOf(L.src,id)/LP.speed).toFixed(L.src==='day'||lenOf(L.src,id)/LP.speed<10?1:0));
    return `<button type="button" class="lpc${LP.mute[id]?' mute':''}" data-id="${id}" aria-pressed="${!LP.mute[id]}" title="${esc(T.muteTip)}" style="--c:${col}"><span class="ring"><i></i></span><b>${esc(god)}</b><small>${esc(len)}</small></button>`}).join('');
  Pl.querySelectorAll('.lpc').forEach(x=>x.onclick=()=>{const id=x.dataset.id;LP.mute[id]=!LP.mute[id];if(!LP.mute[id])delete LP.mute[id];save();chips()})}
function paint(){const Pl=$('loopPl');if(!Pl||Pl.offsetParent===null)return;const L=LP.lanes.note,t=performance.now();
  Pl.querySelectorAll('.lpc').forEach(x=>{const id=x.dataset.id,s=ST[id];if(!s)return;const w=L.src==='off'?0:shown(L.src,id,s.note);
    x.style.setProperty('--p',(w*360).toFixed(1)+'deg');x.classList.toggle('hit',t-(flash[id]||0)<250)})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render);else render();

window.LOOPS={LP,setOn,setLvl,render,lenOf,kepler};
})();
