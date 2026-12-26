
/*SHOW-START*//* ---------- the self-running show: about forty minutes through the app, with captions, played live ---------- */
(()=>{
"use strict";
// the show's captions in every language of the app (English when a language is missing)
const T_ALL={
en:{show:'Show',btn:'The talk',title:'The self-running show',pause:'Pause',play:'Play',prev:'Previous',next:'Next',exit:'End the show',tap:'Tap to start the sound',youHear:'You hear',chapters:'Chapters',opening:'Opening',
 S:{
  intro:{k:'A tour of the app',h:'Music of the Spheres',p:'The real solar system, sung by the Greek gods, and heard as thirteen thinkers and thirteen traditions of the world imagined it.'},
  idea:{k:'The oldest idea in astronomy',h:'The planets make music',p:'For two thousand years, from Pythagoras to Kepler, thinkers believed the planets made music as they moved. This is Plato’s cosmos, drawn over the real sky above Athens tonight.'},
  orb:{k:'Shakespeare, The Merchant of Venice (1596–97)',h:'“There’s not the smallest orb which thou behold’st / But in his motion like an angel sings”',p:'By Shakespeare’s day the idea was already two thousand years old.'},
  parts:{k:'In this show',h:'Six movements',p:'How the sky becomes sound · The thinkers, from Pythagoras to Kepler · A flight through the choir · The planets as a band, from the club to Bach and Glass · Instruments to play · On stage'},
  ch1:{k:'I',h:'How the sky becomes sound',p:'Nothing here is random: every voice comes from where the planets really are.'},
  pitch:{k:'Pitch',h:'Faster planets sing higher',p:'Each planet’s pitch follows its speed round the Sun: Mercury, the quickest, highest; Neptune lowest. The notes are tuned in Pythagorean ratios, the tuning the ancients used.'},
  sun:{k:'Where you stand',h:'Listening from the Sun',p:'Loudness follows size and distance from you, and each voice comes from its real direction. Here you listen from the Sun, with the planets all around.'},
  zeus:{k:'The voices',h:'Each planet is sung by its god',p:'Jupiter is Zeus, a bass singing a broad “aw”. Hermes is a countertenor, Aphrodite a soprano, Gaia an alto, Ares a tenor, Kronos a bass.'},
  moons:{k:'Moons',h:'Io, Europa and Ganymede: 1 : 2 : 4',p:'Moons sing as children. Jupiter’s three great moons orbit in a 1 : 2 : 4 resonance, and you can hear the rhythm.'},
  saturn:{k:'Where you stand',h:'Listening from Saturn',p:'Move your listening post and the whole sky turns around you: the Sun is now far away, and Jupiter sings close by.'},
  aspects:{k:'Key and aspects',h:'The zodiac sets the key',p:'The Sun’s sign of the zodiac sets the key. When two planets stand in an aspect, they sing its interval: opposition an octave, trine a fifth, square a fourth.'},
  year:{k:'Time',h:'A year a second',p:'Speed up time and the planets race round the Sun, their voices sliding as their distances change.'},
  web:{k:'How it is made',h:'A web page, not a studio',p:'Every voice is synthesised live by the browser from NASA JPL orbital data. The band plays recorded orchestral samples (Fluid R3, CC BY 3.0). It runs on any phone or computer, in fourteen languages.'},
  ch2:{k:'II',h:'The thinkers',p:'Twenty-six heavens over four thousand years: thirteen thinkers from Pythagoras to Kepler, and thirteen traditions of the world, from Babylon and Egypt to the Maya and the Dogon. Each pictured the cosmos differently, so each has its own drawing and its own rules for sound.'},
  th_maya:{p:'The Maya, millions of whom live in Mexico and Central America today, kept time in interlocking counts: thirteen numbers turning against twenty day names make two hundred and sixty days. The Dresden Codex counts Venus, the Great Star, in four stations of its five-hundred-and-eighty-four-day cycle; five cycles make exactly eight years.',y:'A reconstruction from the instruments of the Maya murals: rattles for the days, a turtle shell for the thirteen numbers, a skin drum for the twenty names, and a clay flute for Venus, silent while it is hidden. From Chichén Itzá, today’s date is struck in bars and dots, and the flute follows the real Venus.'},
  th_java:{p:'Java keeps a calendar of interlocking weeks: the five market days, Legi, Pahing, Pon, Wage and Kliwon, run beside the seven-day week, and the pair returns only after thirty-five days. The gamelan is made of cycles too, the great gong closing each one. The ethnomusicologist Judith Becker heard the two as one idea: meaning gathers where cycles coincide.',y:'A gamelan in sléndro: a ladrang, then the calendar played a day to a beat, the kenong closing every five days, the kempul every seven, and the great gong where they coincide. From Yogyakarta, the planets play gamelan parts, and a gong sounds when two of them meet (our mapping).'},
  th_sarngadeva:{p:'From the Yādava court of Devagiri, in the thirteenth century, Śārṅgadeva’s Ocean of Music opens on a cosmos of sound: “we worship nāda-brahman”. Nāda rises in the body from the navel to the mouth; twenty-two nāḍīs in the heart give the twenty-two śrutis, which he shows on a vīṇā of twenty-two strings; and each svara has a colour, a god, and a continent of its birth.',y:'Nāda rising through the body, the twenty-two strings plucked one by one, and the seven svaras on their seven continents, sung over a drone. From Devagiri, each graha plucks the string of its śruti (our mapping).'},
  written:{k:'Two ways to listen',h:'As they wrote it',p:'Only what the sources say: Plato’s Sirens each hold a single note.'},
  athens:{k:'Two ways to listen',h:'Heard from Athens',p:'Our interpretation: you stand in Athens as the real sky turns overhead, and each body sings as it moves.'},
  realtime:{k:'Time',h:'Real time',p:'And at its true pace, the sky turns once a day.'},
  ch3:{k:'III',h:'The flight',p:'Take a ship through the solar system in 3D. The choir is placed around you and turns with you.'},
  gaia:{k:'Departure',h:'In orbit with Gaia',p:'The Earth, with the Moon singing above her.'},
  tosat:{k:'Travelling',h:'To Kronos',p:'Setting course for Saturn. Near a planet, time slows so you can hear its moons.'},
  fmoons:{k:'Moons',h:'Every named moon sings',p:'All 173 moons with a name now sing, each on its real orbit: the small ones softly, those that orbit backwards with their melody upside down. Tap any body for its card and its facts.'},
  cruise:{k:'Cruising',h:'Through the choir',p:'On headphones, or in 5.1 surround, the gods move around you as the ship turns.'},
  above:{k:'Rising',h:'Above the planets',p:'The whole solar system below, every god singing at once.'},
  spectra:{k:'Light',h:'Hear the colour of a rock',p:'Pallas, Athena’s asteroid. Its card holds its facts and its measured reflectance spectrum, the sunlight it gives back colour by colour, which plays as a chord.'},
  deepsky:{k:'The deep sky',h:'The Horsehead',p:'165 nebulae, clusters and galaxies stand at their real places and sizes, from the Orion Nebula to the Pleiades. This is Barnard 33: the bright lines of the gas glowing behind it are held as notes.'},
  gyear:{k:'The Galactic year',h:'Round the Milky Way',p:'The Sun and its neighbours orbit the Galaxy as music: each star’s orbit, its swing and its bob through the disc make a chord, and stars caught by the bar keep its time.'},
  ch4:{k:'IV',h:'The band',p:'The same real sky now plays as a band, from the club to the ballroom and the concert hall.'},
  trance:{k:'Club · Trance',h:'The sky drives the music',p:'The Sun’s sign sets the key; Zeus, Kronos and Poseidon choose the chords; Aphrodite writes the melody. When planets come into aspect, the music builds, then drops.'},
  waltz:{k:'Ballroom · Viennese waltz',h:'An orchestra',p:'Each style is played by its own kind of band, on recorded instruments.'},
  tango:{k:'Ballroom · Tango',h:'Bandoneons and strings',p:''},
  samba:{k:'Latin · Samba',h:'Surdo, agogô and guitar',p:''},
  swing:{k:'Ballroom · Swing',h:'A big band',p:''},
  fandango:{k:'Flamenco · Fandango',h:'Guitar, castanets and palmas',p:''},
  bach:{k:'Concert · Bach',h:'Counterpoint',p:'Aphrodite’s sign composes a subject; the oboe answers, the harpsichord inverts it; a build becomes a stretto, and the climax brings the organ.'},
  mozart:{k:'Concert · Mozart',h:'An eight-bar period',p:'A question ending on the dominant, an answer coming home, over an Alberti bass.'},
  beethoven:{k:'Concert · Beethoven',h:'Short, short, short, long',p:'A whole movement grows from one small cell: a stormy theme, a lyrical one, and hammered cadences.'},
  wagner:{k:'Concert · Wagner',h:'Leitmotifs',p:'Every god has a motif of their own, which returns transformed as the sky turns, over chromatic harmony that never quite resolves.'},
  satie:{k:'Concert · Satie',h:'A slow three',p:'A bass note, a floating seventh chord, a sparse falling melody, as in the Gymnopédies.'},
  debussy:{k:'Concert · Debussy',h:'Gliding chords',p:'Ninth chords slide in parallel; the Moon chooses the scale, whole-tone while she waxes, pentatonic while she wanes.'},
  part:{k:'Concert · Pärt',h:'Tintinnabuli',p:'A melody moving step by step towards a central note, with a bell voice ringing the home triad.'},
  reich:{k:'Concert · Reich',h:'Phasing',p:'Three marimbas play one pattern, shifted by the real angles of Venus and Mars, so the patterns slide apart as the planets move.'},
  glass:{k:'Concert · Glass',h:'Additive arpeggios',p:'Organ figures that grow by a note each bar, threes against twos.'},
  holst:{k:'Concert · Holst',h:'The Planets',p:'Each section is a movement led by one god: the Sun’s sign or the strongest aspect chooses. Mars marches in five, Jupiter brings the big tune, Neptune’s choir fades away.'},
  hildegard:{k:'Concert · Hildegard',h:'Chant in Latin',p:'One human voice sings Hildegard of Bingen’s own twelfth-century words over a drone: a breath, a leap of a fifth or an octave, long melismas, and voices joining in organum at the climax.'},
  ravel:{k:'Concert · Ravel',h:'The dawn',p:'Water murmurs in the flutes and harp, birds call, and a broad melody rises from the cellos to the violins. Far off, a wordless chorus swells until the sun is up, with a soft timpani roll and crotales.'},
  morricone:{k:'Concert · Morricone',h:'A wide-open space',p:'In his manner, with none of his tunes: a whistle, a twanging guitar, a whip, men shouting, chimes, a wordless soprano and a trumpet, building to one huge climax.'},
  raga:{k:'World · Rāga',h:'The hour of the sky',p:'The time of day chooses a Hindustani rāga: the tanpura’s drone, an unmetred ālāp on the sitar, then a gat with tabla and a fast drut that lands on sam.'},
  gamelan:{k:'World · Gamelan',h:'Bronze in pairs',p:'A Javanese lancaran, the gong closing every sixteen beats, then the energy of Balinese kebyar, the moons interlocking in kotekan, and a slow Javanese close.'},
  mayaperc:{k:'World · Maya percussion',h:'Thirteen against twenty',p:'A reconstruction from the instruments painted at Bonampak: turtle shells on a cycle of thirteen, the drum on twenty, meeting only at two hundred and sixty, with sections shaped by the stations of Venus. No Maya music survives in notation.'},
  soul:{k:'Popular · Soul & gospel',h:'Call and response',p:'Aphrodite calls, the choir answers, the Hammond swells. The Moon’s element can mix funk, soul and disco.'},
  dub:{k:'Popular · Dub',h:'At the mixing desk',p:'A one-drop riddim pulled apart: the rim shot and the skank thrown into tape echo and spring reverb, drop-outs, a siren at the aspects.'},
  modal:{k:'Avant-garde & jazz · Modal jazz',h:'Improvised from the mode',p:'Muted trumpet and tenor saxophone take turns soloing over brushes, ride and a walking bass; the Moon’s element chooses the mode.'},
  moondog:{k:'Avant-garde & jazz · Moondog',h:'Snaketime',p:'A loping five, then seven, and a strict round: flute, oboe, harpsichord and violin enter two bars apart on a theme from Aphrodite’s sign.'},
  prog:{k:'Avant-garde & jazz · Prog rock',h:'Metres from the orbits',p:'Seven, five, nine or eleven eighths, chosen by the orbital ratio of the planets in aspect; Mellotron, Hammond and a Moog in unison with the bass.'},
  industrial:{k:'Avant-garde & jazz · Industrial',h:'Machines and voices',p:'A metal sheet for a snare, tape loops in the moons’ 1 : 2 : 4, a distorted drone, and Ares speaking the gods’ names through a ring modulator.'},
  ambient:{k:'Avant-garde & jazz · Ambient drift',h:'Lost in the echo',p:'Hazy dub-techno chords in a long tape echo, rain in the hiss, a pulse through a wall, voices far off.'},
  inst:{k:'V',h:'Instruments',p:'Play the sky yourself.'},
  synth:{k:'Synth · Planets',h:'The planets as oscillators',p:'A modular synthesiser whose oscillators are the planets, live from the sky of this moment. Choose which quantity sets each note and how the notes are tuned.'},
  gsynth:{k:'Synth · Galaxy',h:'Switch to the Galaxy',p:'Now the oscillators are stars, pulsars and the turning Milky Way. With dark matter its rings play the harmonic series; without it they slow by Kepler’s law and the chord sags.'},
  mxseq:{k:'Synth · Matrix and sequencer',h:'Wire the sky into the sound',p:'The modulation matrix sends the sky’s motions to pitch, filter, echo and more. On the step sequencer the beat is yours and the notes are the sky’s.'},
  score:{k:'Synth · Score',h:'Written as it plays',p:'The music is written out as it plays, one staff per god. Write score saves it as MusicXML for MuseScore, Sibelius or Dorico, or as MIDI.'},
  listen:{k:'Listen',h:'Your music as a solar system',p:'Play music to the microphone, or choose a file: its key becomes the Sun, its strongest notes the planets, its beat the moons. It listens on this device only.'},
  meditate:{k:'Meditate',h:'The Sun’s own hum',p:'The Sun really rings, in five-minute oscillations, sped up here into hearing. A session timer with a singing bowl, a breathing guide, and Hestia at the hearth.'},
  ch5:{k:'VI',h:'On stage',p:'Built to perform.'},
  stage:{k:'The Stage panel',h:'Headphones, PA, 5.1, lights',p:'Output for headphones, speakers, a PA or true 5.1 surround; MIDI out so the lights follow each god; projector view; and a Record button.'},
  langs:{k:'Everywhere',h:'Fourteen languages, offline',p:'English · Polski · Cymraeg · Deutsch · Español · Français · Italiano · 中文 · 日本語 · Tiếng Việt · Български · Português (Brasil) · Norsk (bokmål) · Norsk (nynorsk). Install it from the browser and it plays without a signal.'},
  end:{k:'Listen for yourself',h:'Music of the Spheres',p:'newbroman.github.io/Music_of_the_Spheres'}
 }},
pl:{show:'Pokaz',btn:'Prelekcja',title:'Pokaz, który gra sam',pause:'Pauza',play:'Odtwórz',prev:'Wstecz',next:'Dalej',exit:'Zakończ pokaz',tap:'Dotknij, aby włączyć dźwięk',youHear:'Słyszysz',chapters:'Rozdziały',opening:'Początek',
 S:{
  intro:{k:'Wycieczka po aplikacji',h:'Muzyka sfer',p:'Prawdziwy Układ Słoneczny śpiewany przez greckich bogów, w brzmieniu, jakie wyobrażało sobie trzynastu myślicieli oraz trzynaście tradycji świata.'},
  idea:{k:'Najstarsza idea w astronomii',h:'Planety tworzą muzykę',p:'Przez dwa tysiące lat, od Pitagorasa do Keplera, myśliciele wierzyli, że planety w ruchu wydają muzykę. To kosmos Platona, narysowany na prawdziwym niebie nad Atenami tej nocy.'},
  orb:{k:'Szekspir, Kupiec wenecki (1596–97)',h:'„Nie ma najmniejszej sfery, którą widzisz, / by w swym ruchu nie śpiewała jak anioł”',p:'W czasach Szekspira ta idea liczyła już dwa tysiące lat.'},
  parts:{k:'W tym pokazie',h:'Sześć części',p:'Jak niebo staje się dźwiękiem · Myśliciele, od Pitagorasa do Keplera · Lot przez chór · Planety jako zespół, od klubu po Bacha i Glassa · Instrumenty do grania · Na scenie'},
  ch1:{k:'I',h:'Jak niebo staje się dźwiękiem',p:'Nic tu nie jest przypadkowe: każdy głos pochodzi z miejsca, w którym naprawdę są planety.'},
  pitch:{k:'Wysokość dźwięku',h:'Szybsze planety śpiewają wyżej',p:'Wysokość dźwięku każdej planety wynika z jej prędkości wokół Słońca: Merkury, najszybszy, brzmi najwyżej; Neptun najniżej. Nuty są stroione w stosunkach pitagorejskich, jak u starożytnych.'},
  sun:{k:'Gdzie stoisz',h:'Słuchanie ze Słońca',p:'Głośność zależy od rozmiaru i odległości od ciebie, a każdy głos dochodzi ze swojego prawdziwego kierunku. Tu słuchasz ze Słońca, a planety są wokół ciebie.'},
  zeus:{k:'Głosy',h:'Każdą planetę śpiewa jej bóg',p:'Jowisz to Zeus, bas śpiewający szerokie „o”. Hermes jest kontratenorem, Afrodyta sopranem, Gaja altem, Ares tenorem, Kronos basem.'},
  moons:{k:'Księżyce',h:'Io, Europa i Ganimedes: 1 : 2 : 4',p:'Księżyce śpiewają jak dzieci. Trzy wielkie księżyce Jowisza krążą w rezonansie 1 : 2 : 4, a ty słyszysz ten rytm.'},
  saturn:{k:'Gdzie stoisz',h:'Słuchanie z Saturna',p:'Przesuń punkt słuchania, a całe niebo obróci się wokół ciebie: Słońce jest teraz daleko, a Jowisz śpiewa tuż obok.'},
  aspects:{k:'Tonacja i aspekty',h:'Zodiak wyznacza tonację',p:'Znak zodiaku, w którym stoi Słońce, wyznacza tonację. Gdy dwie planety tworzą aspekt, śpiewają jego interwał: opozycja oktawę, trygon kwintę, kwadratura kwartę.'},
  year:{k:'Czas',h:'Rok na sekundę',p:'Przyspiesz czas, a planety pędzą wokół Słońca, ich głosy zaś ślizgają się wraz ze zmianą odległości.'},
  web:{k:'Jak to powstało',h:'Strona internetowa, nie studio',p:'Każdy głos jest syntezowany na żywo przez przeglądarkę z danych orbitalnych NASA JPL. Zespół gra z nagranych próbek orkiestrowych (Fluid R3, CC BY 3.0). Działa na każdym telefonie i komputerze, w czternastu językach.'},
  ch2:{k:'II',h:'Myśliciele',p:'Dwadzieścia sześć niebios na przestrzeni czterech tysięcy lat: trzynastu myślicieli od Pitagorasa do Keplera oraz trzynaście tradycji świata, od Babilonu i Egiptu po Majów i Dogonów. Każde z nich widziało kosmos inaczej, więc każde ma własny rysunek i własne zasady dźwięku.'},
  th_maya:{p:'Majowie, których miliony żyją dziś w Meksyku i Ameryce Środkowej, liczyli czas w splecionych rachubach: trzynaście liczb obracających się wobec dwudziestu nazw dni daje dwieście sześćdziesiąt dni. Kodeks drezdeński liczy Wenus, Wielką Gwiazdę, w czterech stacjach jej cyklu, który trwa pięćset osiemdziesiąt cztery dni; pięć cykli to dokładnie osiem lat.',y:'Rekonstrukcja z instrumentów z majańskich malowideł: grzechotki dla dni, skorupa żółwia dla trzynastu liczb, bęben skórzany dla dwudziestu nazw i gliniany flet dla Wenus, milczący, gdy jest ukryta. Z Chichén Itzá dzisiejsza data jest wybijana kreskami i kropkami, a flet podąża za prawdziwą Wenus.'},
  th_java:{p:'Jawa prowadzi kalendarz splecionych tygodni: pięć dni targowych, Legi, Pahing, Pon, Wage i Kliwon, biegnie obok tygodnia siedmiodniowego, a ta para wraca dopiero po trzydziestu pięciu dniach. Gamelan też składa się z cykli, a wielki gong zamyka każdy z nich. Etnomuzykolożka Judith Becker usłyszała w obu jedną myśl: znaczenie zbiera się tam, gdzie cykle się spotykają.',y:'Gamelan w sléndro: ladrang, potem kalendarz grany dzień na uderzenie, kenong co pięć dni, kempul co siedem i wielki gong tam, gdzie się spotykają. Z Yogyakarty planety grają partie gamelanu, a gong brzmi, gdy dwie z nich się spotkają (nasze przyporządkowanie).'},
  th_sarngadeva:{p:'Z dworu Jadawów w Dewagiri, w trzynastym wieku, „Ocean muzyki” Śārṅgadewy otwiera się kosmosem dźwięku: „czcimy nāda-brahman”. Nāda wznosi się w ciele od pępka do ust; dwadzieścia dwie nāḍī w sercu dają dwadzieścia dwie śrutie, które pokazuje na wīnie o dwudziestu dwóch strunach; a każda swara ma barwę, boga i kontynent swych narodzin.',y:'Nāda wznosząca się przez ciało, dwadzieścia dwie struny szarpane po kolei i siedem swar na siedmiu kontynentach, śpiewanych nad burdonem. Z Dewagiri każda graha szarpie strunę swojej śrutii (nasze przyporządkowanie).'},
  written:{k:'Dwa sposoby słuchania',h:'Tak, jak napisali',p:'Tylko to, co mówią źródła: Syreny Platona śpiewają każda jeden dźwięk.'},
  athens:{k:'Dwa sposoby słuchania',h:'Słyszane z Aten',p:'Nasza interpretacja: stoisz w Atenach, gdy prawdziwe niebo obraca się nad tobą, a każde ciało śpiewa w ruchu.'},
  realtime:{k:'Czas',h:'Czas rzeczywisty',p:'A w prawdziwym tempie niebo obraca się raz na dobę.'},
  ch3:{k:'III',h:'Lot',p:'Przeleć statkiem przez Układ Słoneczny w 3D. Chór otacza cię i obraca się razem z tobą.'},
  gaia:{k:'Start',h:'Na orbicie z Gają',p:'Ziemia, a nad nią śpiewający Księżyc.'},
  tosat:{k:'W podróży',h:'Do Kronosa',p:'Kurs na Saturna. Przy planecie czas zwalnia, byś mógł usłyszeć jej księżyce.'},
  fmoons:{k:'Księżyce',h:'Śpiewa każdy nazwany księżyc',p:'Wszystkie 173 księżyce z nazwą śpiewają teraz, każdy na prawdziwej orbicie: małe cicho, a te krążące wstecz z melodią odwróconą do góry nogami. Dotknij dowolnego ciała, by otworzyć jego kartę z faktami.'},
  cruise:{k:'W przelocie',h:'Przez chór',p:'W słuchawkach lub w dźwięku przestrzennym 5.1 bogowie poruszają się wokół ciebie, gdy statek skręca.'},
  above:{k:'Wznoszenie',h:'Nad planetami',p:'Cały Układ Słoneczny w dole, każdy bóg śpiewa naraz.'},
  spectra:{k:'Światło',h:'Usłysz kolor skały',p:'Pallas, planetoida Ateny. Jej karta podaje fakty i zmierzone widmo odbiciowe, czyli światło słoneczne oddawane kolor po kolorze, które brzmi jako akord.'},
  deepsky:{k:'Głęboki kosmos',h:'Koński Łeb',p:'165 mgławic, gromad i galaktyk stoi w prawdziwych miejscach i rozmiarach, od Mgławicy w Orionie po Plejady. To Barnard 33: jasne linie gazu świecącego za nim brzmią jako trzymane nuty.'},
  gyear:{k:'Rok galaktyczny',h:'Wokół Drogi Mlecznej',p:'Słońce i jego sąsiedzi krążą wokół Galaktyki jako muzyka: orbita każdej gwiazdy, jej kołysanie i falowanie przez dysk tworzą akord, a gwiazdy schwytane przez poprzeczkę trzymają jej rytm.'},
  ch4:{k:'IV',h:'Zespół',p:'To samo prawdziwe niebo gra teraz jako zespół: od klubu po salę balową i salę koncertową.'},
  trance:{k:'Klub · Trance',h:'Niebo steruje muzyką',p:'Znak Słońca wyznacza tonację; Zeus, Kronos i Posejdon wybierają akordy; Afrodyta pisze melodię. Gdy planety tworzą aspekt, muzyka narasta, a potem opada.'},
  waltz:{k:'Sala balowa · Walc wiedeński',h:'Orkiestra',p:'Każdy styl gra swój własny zespół, na nagranych instrumentach.'},
  tango:{k:'Sala balowa · Tango',h:'Bandoneony i smyczki',p:''},
  samba:{k:'Latino · Samba',h:'Surdo, agogô i gitara',p:''},
  swing:{k:'Sala balowa · Swing',h:'Big band',p:''},
  fandango:{k:'Flamenco · Fandango',h:'Gitara, kastaniety i palmas',p:''},
  bach:{k:'Koncert · Bach',h:'Kontrapunkt',p:'Znak Afrodyty układa temat; obój odpowiada, klawesyn odwraca go; narastanie przechodzi w stretto, a w kulminacji wchodzą organy.'},
  mozart:{k:'Koncert · Mozart',h:'Ośmiotaktowy okres',p:'Pytanie kończące się na dominancie, odpowiedź wracająca do domu, nad basem Albertiego.'},
  beethoven:{k:'Koncert · Beethoven',h:'Krótka, krótka, krótka, długa',p:'Cała część wyrasta z jednej małej komórki: burzliwy temat, liryczny temat i wybijane kadencje.'},
  wagner:{k:'Koncert · Wagner',h:'Motywy przewodnie',p:'Każdy bóg ma własny motyw, który wraca przekształcony, gdy obraca się niebo, nad chromatyczną harmonią, która nigdy do końca się nie rozwiązuje.'},
  satie:{k:'Koncert · Satie',h:'Powolna trójka',p:'Dźwięk basu, unoszący się septymakord, rzadka opadająca melodia, jak w Gymnopédies.'},
  debussy:{k:'Koncert · Debussy',h:'Płynące akordy',p:'Akordy nonowe suną równolegle; Księżyc wybiera skalę: całotonową, gdy rośnie, pentatoniczną, gdy maleje.'},
  part:{k:'Koncert · Pärt',h:'Tintinnabuli',p:'Melodia poruszająca się krok po kroku ku centralnemu dźwiękowi i głos dzwonka, który powtarza trójdźwięk tonalny.'},
  reich:{k:'Koncert · Reich',h:'Phasing',p:'Trzy marimby grają jeden wzór, przesunięty o prawdziwe kąty Wenus i Marsa, więc wzory rozsuwają się, gdy planety się poruszają.'},
  glass:{k:'Koncert · Glass',h:'Arpeggia addytywne',p:'Figury organowe, które w każdym takcie rosną o jedną nutę, trójki przeciw dwójkom.'},
  holst:{k:'Koncert · Holst',h:'Planety',p:'Każda część to ustęp prowadzony przez jednego boga: wybiera znak Słońca albo najsilniejszy aspekt. Mars maszeruje na pięć, Jowisz wnosi wielki temat, chór Neptuna cichnie.'},
  hildegard:{k:'Koncert · Hildegarda',h:'Chorał po łacinie',p:'Jeden ludzki głos śpiewa własne, dwunastowieczne słowa Hildegardy z Bingen nad burdonem: oddech, skok o kwintę lub oktawę, długie melizmaty, a w kulminacji głosy dołączające w organum.'},
  ravel:{k:'Koncert · Ravel',h:'Świt',p:'Woda szemrze we fletach i harfie, ptaki wołają, a szeroka melodia wznosi się od wiolonczel do skrzypiec. Z oddali chór bez słów narasta, aż wzejdzie słońce, przy cichym tremolo kotłów i krotalach.'},
  morricone:{k:'Koncert · Morricone',h:'Szeroka przestrzeń',p:'W jego manierze, bez żadnego z jego tematów: gwizd, brzęcząca gitara, bicz, męskie okrzyki, dzwony, sopran bez słów i trąbka, narastające do jednej wielkiej kulminacji.'},
  raga:{k:'Świat · Rāga',h:'Godzina nieba',p:'Pora dnia wybiera hindustańską rāgę: burdon tanpury, swobodny ālāp na sitarze, potem gat z tablą i szybki drut, który ląduje na sam.'},
  gamelan:{k:'Świat · Gamelan',h:'Brązy w parach',p:'Jawajski lancaran, gong zamykający co szesnaście uderzeń, potem energia balijskiego kebyar, księżyce splecione w kotekan i wolne jawajskie zakończenie.'},
  mayaperc:{k:'Świat · Perkusja Majów',h:'Trzynaście wobec dwudziestu',p:'Rekonstrukcja z instrumentów namalowanych w Bonampak: skorupy żółwi w cyklu trzynastu, bęben w cyklu dwudziestu, spotykające się dopiero przy dwustu sześćdziesięciu, a części kształtują stacje Wenus. Muzyka Majów nie zachowała się w zapisie.'},
  soul:{k:'Popularne · Soul i gospel',h:'Zawołanie i odpowiedź',p:'Afrodyta woła, chór odpowiada, Hammond narasta. Żywioł Księżyca może miksować funk, soul i disco.'},
  dub:{k:'Popularne · Dub',h:'Przy stole mikserskim',p:'Riddim one drop rozebrany na części: rimshot i skank wrzucone w taśmowe echo i sprężynowy pogłos, wyciszenia, syrena przy aspektach.'},
  modal:{k:'Awangarda i jazz · Jazz modalny',h:'Improwizacja ze skali',p:'Trąbka z tłumikiem i saksofon tenorowy na zmianę grają solówki nad miotełkami, ride’em i walking bassem; żywioł Księżyca wybiera skalę.'},
  moondog:{k:'Awangarda i jazz · Moondog',h:'Snaketime',p:'Kołyszące pięć, potem siedem, i ścisły kanon: flet, obój, klawesyn i skrzypce wchodzą co dwa takty z tematem ze znaku Afrodyty.'},
  prog:{k:'Awangarda i jazz · Rock progresywny',h:'Metra z orbit',p:'Siedem, pięć, dziewięć lub jedenaście ósmych, według stosunku orbit planet w aspekcie; Mellotron, Hammond i Moog unisono z basem.'},
  industrial:{k:'Awangarda i jazz · Industrial',h:'Maszyny i głosy',p:'Blacha zamiast werbla, pętle taśmy w rytmie 1 : 2 : 4 księżyców, przesterowany burdon i Ares wymawiający imiona bogów przez modulator kołowy.'},
  ambient:{k:'Awangarda i jazz · Ambient',h:'Zagubione w echu',p:'Mgliste akordy dub techno w długim taśmowym echu, deszcz w szumie, puls zza ściany, odległe głosy.'},
  inst:{k:'V',h:'Instrumenty',p:'Zagraj niebo sam.'},
  synth:{k:'Syntezator · Planety',h:'Planety jako oscylatory',p:'Syntezator modułowy, którego oscylatorami są planety, na żywo z nieba tej chwili. Wybierz, która wielkość wyznacza każdą nutę i jak nuty są strojone.'},
  gsynth:{k:'Syntezator · Galaktyka',h:'Przełącz na Galaktykę',p:'Teraz oscylatorami są gwiazdy, pulsary i obracająca się Droga Mleczna. Z ciemną materią jej pierścienie grają szereg harmoniczny; bez niej zwalniają zgodnie z prawem Keplera, a akord opada.'},
  mxseq:{k:'Syntezator · Matryca i sekwencer',h:'Podłącz niebo do dźwięku',p:'Matryca modulacji kieruje ruchy nieba na wysokość, filtr, echo i więcej. W sekwencerze krokowym rytm jest twój, a nuty należą do nieba.'},
  score:{k:'Syntezator · Partytura',h:'Zapisywana na bieżąco',p:'Muzyka jest zapisywana w nutach w trakcie grania, jedna pięciolinia na boga. Zapisz partyturę zachowuje ją jako MusicXML dla MuseScore, Sibeliusa lub Dorico albo jako MIDI.'},
  listen:{k:'Słuchaj',h:'Twoja muzyka jako układ planetarny',p:'Zagraj muzykę do mikrofonu albo wybierz plik: jej tonacja staje się Słońcem, najsilniejsze nuty planetami, a rytm księżycami. Słucha tylko na tym urządzeniu.'},
  meditate:{k:'Medytacja',h:'Własne brzmienie Słońca',p:'Słońce naprawdę dźwięczy, w pięciominutowych oscylacjach, tu przyspieszonych do słyszalności. Licznik sesji z misą dźwiękową, przewodnik oddechu i Hestia przy palenisku.'},
  ch5:{k:'VI',h:'Na scenie',p:'Stworzone do występów.'},
  stage:{k:'Panel Scena',h:'Słuchawki, nagłośnienie, 5.1, światła',p:'Wyjście na słuchawki, głośniki, nagłośnienie lub prawdziwy dźwięk przestrzenny 5.1; MIDI out, by światła podążały za każdym bogiem; widok dla projektora i przycisk Nagraj.'},
  langs:{k:'Wszędzie',h:'Czternaście języków, offline',p:'English · Polski · Cymraeg · Deutsch · Español · Français · Italiano · 中文 · 日本語 · Tiếng Việt · Български · Português (Brasil) · Norsk (bokmål) · Norsk (nynorsk). Zainstaluj ją z przeglądarki, a zagra bez zasięgu.'},
  end:{k:'Posłuchaj sam',h:'Muzyka sfer',p:'newbroman.github.io/Music_of_the_Spheres'}
 }},
cy:{show:'Sioe',btn:'Y sgwrs',title:'Y sioe hunanredeg',pause:'Oedi',play:'Chwarae',prev:'Blaenorol',next:'Nesaf',exit:'Gorffen y sioe',tap:'Tapiwch i gychwyn y sain',youHear:'Rydych chi’n clywed',chapters:'Penodau',opening:'Agoriad',
 S:{
  intro:{k:'Taith drwy’r ap',h:'Cerddoriaeth y Sfferau',p:'Cysawd yr Haul go iawn, wedi’i ganu gan y duwiau Groegaidd, a’i glywed fel y’i dychmygai tri ar ddeg o feddylwyr a thri ar ddeg o draddodiadau’r byd.'},
  idea:{k:'Y syniad hynaf mewn seryddiaeth',h:'Mae’r planedau’n gwneud cerddoriaeth',p:'Am ddwy fil o flynyddoedd, o Pythagoras i Kepler, credai meddylwyr fod y planedau’n gwneud cerddoriaeth wrth symud. Dyma gosmos Platon, wedi’i dynnu dros yr awyr go iawn uwchben Athen heno.'},
  orb:{k:'Shakespeare, Marsiandïwr Fenis (1596–97)',h:'“Nid oes yr orb leiaf a welwch / Nad yw’n canu fel angel wrth symud”',p:'Erbyn oes Shakespeare, roedd y syniad eisoes yn ddwy fil oed.'},
  parts:{k:'Yn y sioe hon',h:'Chwe rhan',p:'Sut mae’r awyr yn troi’n sain · Y meddylwyr, o Pythagoras i Kepler · Hediad drwy’r côr · Y planedau fel band, o’r clwb i Bach a Glass · Offerynnau i’w chwarae · Ar y llwyfan'},
  ch1:{k:'I',h:'Sut mae’r awyr yn troi’n sain',p:'Does dim byd yma ar hap: daw pob llais o’r fan lle mae’r planedau go iawn.'},
  pitch:{k:'Traw',h:'Mae planedau cyflymach yn canu’n uwch',p:'Mae traw pob planed yn dilyn ei chyflymder o amgylch yr Haul: Mercher, y cyflymaf, sydd uchaf; Neifion sydd isaf. Mae’r nodau wedi’u tiwnio mewn cymarebau Pythagoraidd, y tiwnio a ddefnyddiai’r hynafiaid.'},
  sun:{k:'Lle rydych chi’n sefyll',h:'Gwrando o’r Haul',p:'Mae’r cryfder yn dilyn maint a phellter oddi wrthych, ac mae pob llais yn dod o’i gyfeiriad go iawn. Yma rydych chi’n gwrando o’r Haul, â’r planedau i gyd o’ch cwmpas.'},
  zeus:{k:'Y lleisiau',h:'Caiff pob planed ei chanu gan ei duw',p:'Iau yw Zeus, bas yn canu “aw” lydan. Mae Hermes yn wrthdenor, Aphrodite yn soprano, Gaia yn alto, Ares yn denor, Kronos yn fas.'},
  moons:{k:'Lleuadau',h:'Io, Europa a Ganymede: 1 : 2 : 4',p:'Mae lleuadau’n canu fel plant. Mae tair lleuad fawr Iau yn orbitio mewn cyseiniant 1 : 2 : 4, a gallwch glywed y rhythm.'},
  saturn:{k:'Lle rydych chi’n sefyll',h:'Gwrando o Sadwrn',p:'Symudwch eich safle gwrando ac mae’r awyr gyfan yn troi o’ch cwmpas: mae’r Haul bellach ymhell i ffwrdd, ac mae Iau’n canu gerllaw.'},
  aspects:{k:'Cywair ac agweddau',h:'Y Sidydd sy’n gosod y cywair',p:'Arwydd Sidydd yr Haul sy’n gosod y cywair. Pan fydd dwy blaned mewn agwedd, maen nhw’n canu ei chyfwng: gwrthwynebiad yn wythfed, trein yn bumed, sgwâr yn bedwerydd.'},
  year:{k:'Amser',h:'Blwyddyn yr eiliad',p:'Cyflymwch amser a bydd y planedau’n rasio o amgylch yr Haul, â’u lleisiau’n llithro wrth i’w pellteroedd newid.'},
  web:{k:'Sut mae’n cael ei wneud',h:'Tudalen we, nid stiwdio',p:'Mae’r porwr yn syntheseiddio pob llais yn fyw o ddata orbitol NASA JPL. Mae’r band yn chwarae samplau cerddorfaol wedi’u recordio (Fluid R3, CC BY 3.0). Mae’n rhedeg ar unrhyw ffôn neu gyfrifiadur, mewn pedair iaith ar ddeg.'},
  ch2:{k:'II',h:'Y meddylwyr',p:'Chwe nefoedd ar hugain dros bedair mil o flynyddoedd: tri ar ddeg o feddylwyr o Pythagoras i Kepler, a thri ar ddeg o draddodiadau’r byd, o Babilon a’r Aifft i’r Maya a’r Dogon. Roedd pob un yn darlunio’r cosmos yn wahanol, felly mae gan bob un ei lun ei hun a’i reolau ei hun ar gyfer sain.'},
  th_maya:{p:'Roedd y Maya, y mae miliynau ohonynt yn byw ym Mecsico a Chanolbarth America heddiw, yn cadw amser mewn cyfrifon cydblethedig: mae tri ar ddeg o rifau’n troi yn erbyn ugain o enwau dyddiau yn gwneud dau gant chwe deg o ddiwrnodau. Mae Codecs Dresden yn cyfrif Gwener, y Seren Fawr, mewn pedair gorsaf o’i chylch o bum cant wyth deg pedwar diwrnod; mae pum cylch yn union wyth mlynedd.',y:'Ail-greu o offerynnau murluniau’r Maya: ratlau i’r dyddiau, cragen crwban i’r tri ar ddeg rhif, drwm croen i’r ugain enw, a ffliwt glai i Wener, yn dawel tra bo hi ynghudd. O Chichén Itzá, mae dyddiad heddiw’n cael ei daro mewn barrau a dotiau, ac mae’r ffliwt yn dilyn y Wener go iawn.'},
  th_java:{p:'Mae Jafa’n cadw calendr o wythnosau cydblethedig: mae’r pum diwrnod marchnad, Legi, Pahing, Pon, Wage a Kliwon, yn rhedeg ochr yn ochr â’r wythnos saith diwrnod, a dim ond ar ôl tri deg pump o ddiwrnodau y daw’r pâr yn ôl. Mae’r gamelan hefyd wedi’i wneud o gylchoedd, a’r gong mawr yn cau pob un. Clywodd yr ethnogerddolegydd Judith Becker y ddau fel un syniad: mae ystyr yn crynhoi lle mae cylchoedd yn cyd-daro.',y:'Gamelan mewn sléndro: ladrang, wedyn y calendr wedi’i chwarae ddiwrnod i bob curiad, y kenong bob pum diwrnod, y kempul bob saith, a’r gong mawr lle maen nhw’n cyd-daro. O Yogyakarta, mae’r planedau’n chwarae rhannau gamelan, ac mae gong yn seinio pan fydd dwy ohonynt yn cwrdd (ein cysylltiad ni).'},
  th_sarngadeva:{p:'O lys y Yādavas yn Devagiri, yn y drydedd ganrif ar ddeg, mae ‘Cefnfor Cerddoriaeth’ Śārṅgadeva yn agor ar gosmos o sain: “addolwn nāda-brahman”. Mae nāda yn codi yn y corff o’r bogail i’r geg; mae dau ddeg dau nāḍī yn y galon yn rhoi’r dau ddeg dau śruti, a ddengys ar vīṇā dau dant ar hugain; ac mae gan bob svara liw, duw a chyfandir ei eni.',y:'Nāda yn codi drwy’r corff, y dau dant ar hugain wedi’u plycio fesul un, a’r saith svara ar eu saith cyfandir, wedi’u canu dros dôn bedal. O Devagiri, mae pob graha yn plycio tant ei śruti (ein mapio ni).'},
  written:{k:'Dwy ffordd i wrando',h:'Fel y’i hysgrifennwyd',p:'Dim ond yr hyn a ddywed y ffynonellau: mae pob un o Seirenau Platon yn dal un nodyn.'},
  athens:{k:'Dwy ffordd i wrando',h:'Clywed o Athen',p:'Ein dehongliad ni: rydych chi’n sefyll yn Athen wrth i’r awyr go iawn droi uwchben, ac mae pob corff yn canu wrth symud.'},
  realtime:{k:'Amser',h:'Amser real',p:'Ac ar ei gyflymder gwirioneddol, mae’r awyr yn troi unwaith y dydd.'},
  ch3:{k:'III',h:'Yr hediad',p:'Teithiwch mewn llong drwy Gysawd yr Haul mewn 3D. Mae’r côr o’ch cwmpas ac yn troi gyda chi.'},
  gaia:{k:'Gadael',h:'Mewn orbit gyda Gaia',p:'Y Ddaear, a’r Lleuad yn canu uwch ei phen.'},
  tosat:{k:'Teithio',h:'At Kronos',p:'Anelu am Sadwrn. Yn agos at blaned, mae amser yn arafu fel y gallwch glywed ei lleuadau.'},
  fmoons:{k:'Lleuadau',h:'Mae pob lleuad ag enw yn canu',p:'Mae pob un o’r 173 lleuad ag enw yn canu nawr, pob un ar ei horbit go iawn: y rhai bach yn dawel, a’r rhai sy’n troi am yn ôl â’u halaw â’i phen i lawr. Tapiwch unrhyw gorff i weld ei gerdyn a’i ffeithiau.'},
  cruise:{k:'Mordwyo',h:'Drwy’r côr',p:'Ar glustffonau, neu mewn sain amgylchynol 5.1, mae’r duwiau’n symud o’ch cwmpas wrth i’r llong droi.'},
  above:{k:'Esgyn',h:'Uwchben y planedau',p:'Cysawd yr Haul i gyd oddi tanoch, a phob duw yn canu ar unwaith.'},
  spectra:{k:'Golau',h:'Clywed lliw craig',p:'Pallas, asteroid Athena. Mae ei cherdyn yn dal ei ffeithiau a’i sbectrwm adlewyrchiad wedi’i fesur, golau’r haul y mae’n ei roi’n ôl fesul lliw, sy’n chwarae fel cord.'},
  deepsky:{k:'Y gofod pell',h:'Pen y Ceffyl',p:'Mae 165 o nifylau, clystyrau a galaethau yn eu lleoedd a’u meintiau go iawn, o Nifwl Orion i’r Pleiades. Dyma Barnard 33: caiff llinellau llachar y nwy sy’n tywynnu y tu ôl iddo eu dal fel nodau.'},
  gyear:{k:'Y flwyddyn galaethol',h:'O amgylch y Llwybr Llaethog',p:'Mae’r Haul a’i gymdogion yn cylchdroi’r Alaeth fel cerddoriaeth: orbit pob seren, ei siglo a’i phendilio drwy’r ddisg yw cord, ac mae sêr a ddaliwyd gan y bar yn cadw ei amser.'},
  ch4:{k:'IV',h:'Y band',p:'Mae’r un awyr go iawn bellach yn chwarae fel band, o’r clwb i’r neuadd ddawns a’r neuadd gyngerdd.'},
  trance:{k:'Clwb · Trance',h:'Yr awyr sy’n gyrru’r gerddoriaeth',p:'Arwydd yr Haul sy’n gosod y cywair; Zeus, Kronos a Poseidon sy’n dewis y cordiau; Aphrodite sy’n ysgrifennu’r alaw. Pan ddaw planedau i agwedd, mae’r gerddoriaeth yn cronni, ac yna’n gollwng.'},
  waltz:{k:'Neuadd ddawns · Walts Fiennaidd',h:'Cerddorfa',p:'Caiff pob arddull ei chwarae gan ei math ei hun o fand, ar offerynnau wedi’u recordio.'},
  tango:{k:'Neuadd ddawns · Tango',h:'Bandoneonau a llinynnau',p:''},
  samba:{k:'Lladin · Samba',h:'Surdo, agogô a gitâr',p:''},
  swing:{k:'Neuadd ddawns · Swing',h:'Band mawr',p:''},
  fandango:{k:'Fflamenco · Fandango',h:'Gitâr, castanetau a palmas',p:''},
  bach:{k:'Cyngerdd · Bach',h:'Gwrthbwynt',p:'Mae arwydd Aphrodite yn cyfansoddi testun; mae’r obo yn ateb, y harpsicord yn ei wrthdroi; mae’r cronni’n troi’n stretto, ac mae’r organ yn ymuno ar yr uchafbwynt.'},
  mozart:{k:'Cyngerdd · Mozart',h:'Cyfnod wyth bar',p:'Cwestiwn yn gorffen ar y dominydd, ateb yn dod adref, dros fas Alberti.'},
  beethoven:{k:'Cyngerdd · Beethoven',h:'Byr, byr, byr, hir',p:'Mae symudiad cyfan yn tyfu o un gell fach: thema stormus, un delynegol, a diweddebau wedi’u morthwylio.'},
  wagner:{k:'Cyngerdd · Wagner',h:'Leitmotifau',p:'Mae gan bob duw ei fotif ei hun, sy’n dychwelyd wedi’i drawsnewid wrth i’r awyr droi, dros harmoni gromatig nad yw byth yn datrys yn llwyr.'},
  satie:{k:'Cyngerdd · Satie',h:'Tri araf',p:'Nodyn bas, cord seithfed yn arnofio, alaw denau’n disgyn, fel yn y Gymnopédies.'},
  debussy:{k:'Cyngerdd · Debussy',h:'Cordiau’n llithro',p:'Mae cordiau nawfed yn llithro’n gyfochrog; y Lleuad sy’n dewis y raddfa, tôn gyfan wrth iddi dyfu, pentatonig wrth iddi leihau.'},
  part:{k:'Cyngerdd · Pärt',h:'Tintinnabuli',p:'Alaw yn symud gam wrth gam tua nodyn canolog, a llais cloch yn canu’r triad cartref.'},
  reich:{k:'Cyngerdd · Reich',h:'Cyfnewid ffas',p:'Mae tair marimba yn chwarae un patrwm, wedi’i symud gan onglau go iawn Gwener a Mawrth, felly mae’r patrymau’n llithro ar wahân wrth i’r planedau symud.'},
  glass:{k:'Cyngerdd · Glass',h:'Arpeggios adiol',p:'Ffigurau organ sy’n tyfu un nodyn bob bar, tri yn erbyn dau.'},
  holst:{k:'Cyngerdd · Holst',h:'Y Planedau',p:'Mae pob adran yn symudiad dan arweiniad un duw: arwydd yr Haul neu’r agwedd gryfaf sy’n dewis. Mae Mawrth yn martsio mewn pump, Iau yn dod â’r alaw fawr, a chôr Neifion yn pylu.'},
  hildegard:{k:'Cyngerdd · Hildegard',h:'Siant yn Lladin',p:'Un llais dynol yn canu geiriau Hildegard o Bingen ei hun, o’r ddeuddegfed ganrif, dros ddrôn: anadl, naid o bumed neu wythfed, melismâu hir, a lleisiau’n ymuno mewn organum yn yr uchafbwynt.'},
  ravel:{k:'Cyngerdd · Ravel',h:'Y wawr',p:'Mae dŵr yn murmur yn y ffliwtiau a’r delyn, adar yn galw, ac alaw lydan yn codi o’r sielos i’r ffidlau. O bell, mae côr heb eiriau yn chwyddo nes i’r haul godi, gyda rhol dawel ar y timpani a chrotales.'},
  morricone:{k:'Cyngerdd · Morricone',h:'Gwagle agored',p:'Yn ei fodd ef, heb yr un o’i alawon: chwiban, gitâr yn twangio, chwip, dynion yn gweiddi, clychau, soprano heb eiriau a thrwmped, yn codi at un uchafbwynt enfawr.'},
  raga:{k:'Y Byd · Rāga',h:'Awr yr awyr',p:'Amser y dydd sy’n dewis rāga Hindwstanaidd: bwrdwn y tanpura, ālāp heb fesur ar y sitar, wedyn gat gyda tabla a drut cyflym sy’n glanio ar sam.'},
  gamelan:{k:'Y Byd · Gamelan',h:'Efydd fesul pâr',p:'Lancaran Jafanaidd, y gong yn cau bob un ar bymtheg curiad, wedyn egni kebyar Bali, y lleuadau’n cydblethu mewn kotekan, a diweddglo Jafanaidd araf.'},
  mayaperc:{k:'Y Byd · Offerynnau taro’r Maya',h:'Tri ar ddeg yn erbyn ugain',p:'Ail-greu o’r offerynnau a beintiwyd yn Bonampak: cregyn crwban ar gylch o dri ar ddeg, y drwm ar ugain, yn cwrdd dim ond ar ddau gant chwe deg, a gorsafoedd Gwener yn siapio’r rhannau. Nid oes cerddoriaeth Maya wedi goroesi mewn nodiant.'},
  soul:{k:'Poblogaidd · Soul a gospel',h:'Galw ac ateb',p:'Aphrodite yn galw, y côr yn ateb, yr Hammond yn chwyddo. Gall elfen y Lleuad gymysgu ffync, soul a disgo.'},
  dub:{k:'Poblogaidd · Dub',h:'Wrth y ddesg gymysgu',p:'Riddim one drop wedi’i dynnu’n ddarnau: y rim shot a’r skank yn cael eu taflu i atsain tâp ac adlais sbring, toriadau, seiren wrth yr agweddau.'},
  modal:{k:'Avant-garde a jazz · Jazz moddol',h:'Byrfyfyr o’r modd',p:'Trwmped tawel a sacsoffon tenor yn cymryd eu tro i unawdu dros frwshys, ride a bas cerdded; elfen y Lleuad sy’n dewis y modd.'},
  moondog:{k:'Avant-garde a jazz · Moondog',h:'Snaketime',p:'Pump yn siglo, wedyn saith, a rownd gaeth: ffliwt, obo, harpsicord a ffidil yn dod i mewn ddau far ar wahân ar thema o arwydd Aphrodite.'},
  prog:{k:'Avant-garde a jazz · Roc blaengar',h:'Mesurau o’r orbitau',p:'Saith, pump, naw neu un ar ddeg o wythfedau, yn ôl cymhareb orbitau’r planedau mewn agwedd; Mellotron, Hammond a Moog yn unsain â’r bas.'},
  industrial:{k:'Avant-garde a jazz · Diwydiannol',h:'Peiriannau a lleisiau',p:'Dalen fetel yn lle drwm trap, dolenni tâp yn 1 : 2 : 4 y lleuadau, drôn ystumiedig, ac Ares yn dweud enwau’r duwiau drwy fodylydd cylch.'},
  ambient:{k:'Avant-garde a jazz · Ambient',h:'Ar goll yn yr atsain',p:'Cordiau dub-techno niwlog mewn atsain tâp hir, glaw yn yr hisian, pwls drwy wal, lleisiau pell.'},
  inst:{k:'V',h:'Offerynnau',p:'Chwaraewch yr awyr eich hun.'},
  synth:{k:'Synth · Planedau',h:'Y planedau fel osgiliaduron',p:'Syntheseisydd modiwlar a’i osgiliaduron yw’r planedau, yn fyw o awyr y funud hon. Dewiswch pa faint sy’n gosod pob nodyn a sut mae’r nodau’n cael eu tiwnio.'},
  gsynth:{k:'Synth · Galaeth',h:'Newid i’r Alaeth',p:'Nawr sêr, pylsarau a’r Llwybr Llaethog yn troi yw’r osgiliaduron. Gyda mater tywyll mae ei gylchoedd yn chwarae’r gyfres harmonig; hebddo maen nhw’n arafu yn ôl deddf Kepler ac mae’r cord yn sigo.'},
  mxseq:{k:'Synth · Matrics a dilyniannydd',h:'Gwifrio’r awyr i’r sain',p:'Mae’r matrics modiwleiddio yn anfon symudiadau’r awyr i’r traw, yr hidlydd, yr atsain a mwy. Ar y dilyniannydd camau, chi biau’r curiad, a’r awyr biau’r nodau.'},
  score:{k:'Synth · Sgôr',h:'Wedi’i ysgrifennu wrth chwarae',p:'Caiff y gerddoriaeth ei hysgrifennu wrth iddi chwarae, un erwydd i bob duw. Mae Ysgrifennu sgôr yn ei chadw fel MusicXML ar gyfer MuseScore, Sibelius neu Dorico, neu fel MIDI.'},
  listen:{k:'Gwrando',h:'Eich cerddoriaeth fel cysawd',p:'Chwaraewch gerddoriaeth i’r meicroffon, neu dewiswch ffeil: ei chywair yw’r Haul, ei nodau cryfaf yw’r planedau, a’i churiad yw’r lleuadau. Mae’n gwrando ar y ddyfais hon yn unig.'},
  meditate:{k:'Myfyrio',h:'Su’r Haul ei hun',p:'Mae’r Haul yn canu go iawn, mewn osgiliadau pum munud, wedi’u cyflymu yma i’w clywed. Amserydd sesiwn gyda phowlen ganu, canllaw anadlu, a Hestia wrth yr aelwyd.'},
  ch5:{k:'VI',h:'Ar y llwyfan',p:'Wedi’i adeiladu i berfformio.'},
  stage:{k:'Y panel Llwyfan',h:'Clustffonau, PA, 5.1, goleuadau',p:'Allbwn ar gyfer clustffonau, seinyddion, PA neu sain amgylchynol 5.1 go iawn; MIDI allan fel bod y goleuadau’n dilyn pob duw; golwg taflunydd; a botwm Recordio.'},
  langs:{k:'Ym mhobman',h:'Pedair iaith ar ddeg, all-lein',p:'English · Polski · Cymraeg · Deutsch · Español · Français · Italiano · 中文 · 日本語 · Tiếng Việt · Български · Português (Brasil) · Norsk (bokmål) · Norsk (nynorsk). Gosodwch ef o’r porwr a bydd yn chwarae heb signal.'},
  end:{k:'Gwrandewch drosoch eich hun',h:'Cerddoriaeth y Sfferau',p:'newbroman.github.io/Music_of_the_Spheres'}
 }},
de:{show:'Show',btn:'Der Vortrag',title:'Die selbstlaufende Show',pause:'Pause',play:'Abspielen',prev:'Zurück',next:'Weiter',exit:'Show beenden',tap:'Tippen, um den Ton zu starten',youHear:'Du hörst',chapters:'Kapitel',opening:'Anfang',
 S:{
  intro:{k:'Eine Tour durch die App',h:'Musik der Sphären',p:'Das echte Sonnensystem, gesungen von den griechischen Göttern und gehört, wie dreizehn Denker und dreizehn Traditionen der Welt es sich vorstellten.'},
  idea:{k:'Die älteste Idee der Astronomie',h:'Die Planeten machen Musik',p:'Zweitausend Jahre lang, von Pythagoras bis Kepler, glaubten Denker, die Planeten ließen auf ihren Bahnen Musik erklingen. Das ist Platons Kosmos, gezeichnet über den echten Himmel von Athen heute Nacht.'},
  orb:{k:'Shakespeare, Der Kaufmann von Venedig (1596–97)',h:'„Kein Himmelskreis, und sei er noch so klein, / der nicht in seiner Bewegung wie ein Engel singt“',p:'Zu Shakespeares Zeit war die Idee schon zweitausend Jahre alt.'},
  parts:{k:'In dieser Show',h:'Sechs Sätze',p:'Wie der Himmel zu Klang wird · Die Denker, von Pythagoras bis Kepler · Ein Flug durch den Chor · Die Planeten als Band, vom Club bis zu Bach und Glass · Instrumente zum Spielen · Auf der Bühne'},
  ch1:{k:'I',h:'Wie der Himmel zu Klang wird',p:'Nichts hier ist zufällig: Jede Stimme kommt von dort, wo die Planeten wirklich stehen.'},
  pitch:{k:'Tonhöhe',h:'Schnellere Planeten singen höher',p:'Die Tonhöhe jedes Planeten folgt seiner Geschwindigkeit um die Sonne: Merkur, der schnellste, singt am höchsten, Neptun am tiefsten. Die Töne sind in pythagoreischen Verhältnissen gestimmt, wie es die Alten taten.'},
  sun:{k:'Wo du stehst',h:'Hören von der Sonne aus',p:'Die Lautstärke folgt Größe und Entfernung von dir, und jede Stimme kommt aus ihrer echten Richtung. Hier hörst du von der Sonne aus, mit den Planeten rundum.'},
  zeus:{k:'Die Stimmen',h:'Jeden Planeten singt sein Gott',p:'Jupiter ist Zeus, ein Bass, der ein breites „o“ singt. Hermes ist ein Countertenor, Aphrodite ein Sopran, Gaia ein Alt, Ares ein Tenor, Kronos ein Bass.'},
  moons:{k:'Monde',h:'Io, Europa und Ganymed: 1 : 2 : 4',p:'Monde singen als Kinder. Jupiters drei große Monde umkreisen ihn in einer Resonanz von 1 : 2 : 4, und du kannst den Rhythmus hören.'},
  saturn:{k:'Wo du stehst',h:'Hören vom Saturn aus',p:'Verschiebe deinen Hörposten, und der ganze Himmel dreht sich um dich: Die Sonne ist nun weit weg, und Jupiter singt ganz nah.'},
  aspects:{k:'Tonart und Aspekte',h:'Der Tierkreis bestimmt die Tonart',p:'Das Tierkreiszeichen der Sonne bestimmt die Tonart. Stehen zwei Planeten im Aspekt, singen sie sein Intervall: Opposition eine Oktave, Trigon eine Quinte, Quadrat eine Quarte.'},
  year:{k:'Zeit',h:'Ein Jahr pro Sekunde',p:'Beschleunige die Zeit, und die Planeten rasen um die Sonne, ihre Stimmen gleiten, wenn sich die Abstände ändern.'},
  web:{k:'Wie es gemacht ist',h:'Eine Webseite, kein Studio',p:'Jede Stimme wird live vom Browser aus Bahndaten der NASA JPL synthetisiert. Die Band spielt aufgenommene Orchester-Samples (Fluid R3, CC BY 3.0). Es läuft auf jedem Handy und Computer, in vierzehn Sprachen.'},
  ch2:{k:'II',h:'Die Denker',p:'Sechsundzwanzig Himmel in viertausend Jahren: dreizehn Denker von Pythagoras bis Kepler und dreizehn Traditionen der Welt, von Babylon und Ägypten bis zu den Maya und den Dogon. Jeder stellte sich den Kosmos anders vor, darum hat jeder seine eigene Zeichnung und seine eigenen Regeln für den Klang.'},
  th_maya:{p:'Die Maya, von denen heute Millionen in Mexiko und Mittelamerika leben, maßen die Zeit in verzahnten Zählungen: Dreizehn Zahlen, die sich gegen zwanzig Tagesnamen drehen, ergeben zweihundertsechzig Tage. Der Dresdner Kodex zählt die Venus, den Großen Stern, in vier Stationen ihres Zyklus von fünfhundertvierundachtzig Tagen; fünf Zyklen sind genau acht Jahre.',y:'Eine Rekonstruktion aus den Instrumenten der Maya-Wandbilder: Rasseln für die Tage, ein Schildkrötenpanzer für die dreizehn Zahlen, eine Felltrommel für die zwanzig Namen und eine Tonflöte für die Venus, stumm, solange sie verborgen ist. Von Chichén Itzá aus wird das heutige Datum in Balken und Punkten geschlagen, und die Flöte folgt der wirklichen Venus.'},
  th_java:{p:'Java führt einen Kalender aus verzahnten Wochen: Die fünf Markttage Legi, Pahing, Pon, Wage und Kliwon laufen neben der Siebentagewoche, und das Paar kehrt erst nach fünfunddreißig Tagen wieder. Auch das Gamelan besteht aus Zyklen, der große Gong schließt jeden davon. Die Musikethnologin Judith Becker hörte beides als einen Gedanken: Bedeutung sammelt sich dort, wo Zyklen zusammenfallen.',y:'Ein Gamelan in Sléndro: ein Ladrang, dann der Kalender, ein Tag pro Schlag, das Kenong alle fünf Tage, das Kempul alle sieben und der große Gong, wo sie zusammenfallen. Von Yogyakarta aus spielen die Planeten Gamelan-Stimmen, und ein Gong erklingt, wenn zwei von ihnen sich treffen (unsere Zuordnung).'},
  th_sarngadeva:{p:'Vom Hof der Yādavas in Devagiri, im dreizehnten Jahrhundert, beginnt Śārṅgadevas „Ozean der Musik“ mit einem Kosmos aus Klang: „Wir verehren Nāda-brahman“. Nāda steigt im Körper vom Nabel zum Mund; zweiundzwanzig Nāḍīs im Herzen geben die zweiundzwanzig Śrutis, die er auf einer Vīṇā mit zweiundzwanzig Saiten zeigt; und jede Svara hat eine Farbe, einen Gott und einen Kontinent ihrer Geburt.',y:'Nāda, das durch den Körper aufsteigt, die zweiundzwanzig Saiten nacheinander gezupft, und die sieben Svaras auf ihren sieben Kontinenten, über einem Bordun gesungen. Von Devagiri aus zupft jeder Graha die Saite seiner Śruti (unsere Zuordnung).'},
  written:{k:'Zwei Arten zu hören',h:'Wie sie es schrieben',p:'Nur, was die Quellen sagen: Platons Sirenen halten jeweils einen einzigen Ton.'},
  athens:{k:'Zwei Arten zu hören',h:'Von Athen aus gehört',p:'Unsere Deutung: Du stehst in Athen, während sich der echte Himmel über dir dreht, und jeder Körper singt, während er sich bewegt.'},
  realtime:{k:'Zeit',h:'Echtzeit',p:'Und in seinem wahren Tempo dreht sich der Himmel einmal am Tag.'},
  ch3:{k:'III',h:'Der Flug',p:'Fliege mit einem Schiff in 3D durch das Sonnensystem. Der Chor ist um dich herum verteilt und dreht sich mit dir.'},
  gaia:{k:'Abflug',h:'Im Orbit mit Gaia',p:'Die Erde, mit dem Mond, der über ihr singt.'},
  tosat:{k:'Unterwegs',h:'Zu Kronos',p:'Kurs auf den Saturn. In der Nähe eines Planeten verlangsamt sich die Zeit, damit du seine Monde hören kannst.'},
  fmoons:{k:'Monde',h:'Jeder benannte Mond singt',p:'Alle 173 Monde mit Namen singen jetzt, jeder auf seiner echten Bahn: die kleinen leise, die rückläufigen mit ihrer Melodie auf dem Kopf. Tippe auf einen Körper für seine Karte mit seinen Daten.'},
  cruise:{k:'Reiseflug',h:'Durch den Chor',p:'Mit Kopfhörern oder in 5.1-Raumklang ziehen die Götter um dich herum, wenn sich das Schiff dreht.'},
  above:{k:'Aufstieg',h:'Über den Planeten',p:'Das ganze Sonnensystem unter dir, jeder Gott singt gleichzeitig.'},
  spectra:{k:'Licht',h:'Die Farbe eines Felsens hören',p:'Pallas, der Asteroid der Athene. Seine Karte zeigt seine Daten und sein gemessenes Reflexionsspektrum, das Sonnenlicht, das er Farbe für Farbe zurückwirft, als Akkord gespielt.'},
  deepsky:{k:'Der tiefe Himmel',h:'Der Pferdekopf',p:'165 Nebel, Sternhaufen und Galaxien stehen an ihren wahren Orten in wahrer Größe, vom Orionnebel bis zu den Plejaden. Das ist Barnard 33: Die hellen Linien des Gases, das hinter ihm leuchtet, klingen als gehaltene Töne.'},
  gyear:{k:'Das galaktische Jahr',h:'Rund um die Milchstraße',p:'Die Sonne und ihre Nachbarn umkreisen die Galaxis als Musik: Bahn, Pendeln und Auf und Ab jedes Sterns durch die Scheibe ergeben einen Akkord, und vom Balken eingefangene Sterne halten seinen Takt.'},
  ch4:{k:'IV',h:'Die Band',p:'Derselbe echte Himmel spielt jetzt als Band, vom Club über den Ballsaal bis zum Konzertsaal.'},
  trance:{k:'Club · Trance',h:'Der Himmel treibt die Musik',p:'Das Zeichen der Sonne bestimmt die Tonart; Zeus, Kronos und Poseidon wählen die Akkorde; Aphrodite schreibt die Melodie. Treten Planeten in einen Aspekt, baut sich die Musik auf und fällt dann ab.'},
  waltz:{k:'Ballsaal · Wiener Walzer',h:'Ein Orchester',p:'Jeder Stil wird von seiner eigenen Art von Band gespielt, auf aufgenommenen Instrumenten.'},
  tango:{k:'Ballsaal · Tango',h:'Bandoneons und Streicher',p:''},
  samba:{k:'Latin · Samba',h:'Surdo, Agogô und Gitarre',p:''},
  swing:{k:'Ballsaal · Swing',h:'Eine Bigband',p:''},
  fandango:{k:'Flamenco · Fandango',h:'Gitarre, Kastagnetten und Palmas',p:''},
  bach:{k:'Konzert · Bach',h:'Kontrapunkt',p:'Das Zeichen der Aphrodite komponiert ein Thema; die Oboe antwortet, das Cembalo kehrt es um; ein Aufbau wird zur Engführung, und im Höhepunkt setzt die Orgel ein.'},
  mozart:{k:'Konzert · Mozart',h:'Eine achttaktige Periode',p:'Eine Frage, die auf der Dominante endet, eine Antwort, die heimkehrt, über einem Alberti-Bass.'},
  beethoven:{k:'Konzert · Beethoven',h:'Kurz, kurz, kurz, lang',p:'Ein ganzer Satz wächst aus einer einzigen kleinen Zelle: ein stürmisches Thema, ein lyrisches und gehämmerte Kadenzen.'},
  wagner:{k:'Konzert · Wagner',h:'Leitmotive',p:'Jeder Gott hat sein eigenes Motiv, das verwandelt wiederkehrt, während sich der Himmel dreht, über chromatischer Harmonik, die sich nie ganz auflöst.'},
  satie:{k:'Konzert · Satie',h:'Ein langsamer Dreier',p:'Ein Basston, ein schwebender Septakkord, eine spärliche fallende Melodie, wie in den Gymnopédies.'},
  debussy:{k:'Konzert · Debussy',h:'Gleitende Akkorde',p:'Nonakkorde gleiten parallel; der Mond wählt die Skala: ganztönig, solange er zunimmt, pentatonisch, solange er abnimmt.'},
  part:{k:'Konzert · Pärt',h:'Tintinnabuli',p:'Eine Melodie, die schrittweise auf einen zentralen Ton zugeht, mit einer Glockenstimme, die den Grunddreiklang erklingen lässt.'},
  reich:{k:'Konzert · Reich',h:'Phasing',p:'Drei Marimbas spielen ein Muster, verschoben um die echten Winkel von Venus und Mars, sodass die Muster auseinandergleiten, während sich die Planeten bewegen.'},
  glass:{k:'Konzert · Glass',h:'Additive Arpeggien',p:'Orgelfiguren, die mit jedem Takt um einen Ton wachsen, Dreier gegen Zweier.'},
  holst:{k:'Konzert · Holst',h:'Die Planeten',p:'Jeder Abschnitt ist ein Satz, den ein Gott anführt: das Zeichen der Sonne oder der stärkste Aspekt entscheidet. Mars marschiert im Fünfertakt, Jupiter bringt die große Melodie, Neptuns Chor verklingt.'},
  hildegard:{k:'Konzert · Hildegard',h:'Gesang auf Latein',p:'Eine menschliche Stimme singt Hildegard von Bingens eigene Worte aus dem zwölften Jahrhundert über einem Bordun: ein Atemzug, ein Sprung um eine Quinte oder Oktave, lange Melismen, und im Höhepunkt Stimmen im Organum.'},
  ravel:{k:'Konzert · Ravel',h:'Der Tagesanbruch',p:'Wasser murmelt in Flöten und Harfe, Vögel rufen, und eine weite Melodie steigt von den Celli zu den Geigen auf. Von fern schwillt ein wortloser Chor an, bis die Sonne aufgeht, mit leisem Paukenwirbel und Crotales.'},
  morricone:{k:'Konzert · Morricone',h:'Ein weiter, offener Raum',p:'In seiner Art, ohne eine seiner Melodien: ein Pfeifen, eine schnarrende Gitarre, eine Peitsche, rufende Männer, Glocken, ein wortloser Sopran und eine Trompete, bis zu einem gewaltigen Höhepunkt.'},
  raga:{k:'Welt · Rāga',h:'Die Stunde des Himmels',p:'Die Tageszeit wählt einen hindustanischen Rāga: der Bordun der Tanpura, ein freier Ālāp auf der Sitar, dann ein Gat mit Tabla und ein schneller Drut, der auf Sam landet.'},
  gamelan:{k:'Welt · Gamelan',h:'Bronze in Paaren',p:'Ein javanischer Lancaran, der Gong schließt alle sechzehn Schläge, dann die Energie des balinesischen Kebyar, die Monde verzahnt im Kotekan, und ein langsamer javanischer Schluss.'},
  mayaperc:{k:'Welt · Maya-Perkussion',h:'Dreizehn gegen zwanzig',p:'Eine Rekonstruktion aus den in Bonampak gemalten Instrumenten: Schildkrötenpanzer im Zyklus von dreizehn, die Trommel im Zyklus von zwanzig, die sich erst bei zweihundertsechzig treffen, die Teile nach den Stationen der Venus. Keine Musik der Maya ist in Notation erhalten.'},
  soul:{k:'Populär · Soul & Gospel',h:'Ruf und Antwort',p:'Aphrodite ruft, der Chor antwortet, die Hammond schwillt an. Das Element des Mondes kann Funk, Soul und Disco mischen.'},
  dub:{k:'Populär · Dub',h:'Am Mischpult',p:'Ein One-Drop-Riddim, auseinandergenommen: Rimshot und Skank ins Bandecho und den Federhall geworfen, Aussetzer, eine Sirene bei den Aspekten.'},
  modal:{k:'Avantgarde & Jazz · Modal Jazz',h:'Aus dem Modus improvisiert',p:'Gedämpfte Trompete und Tenorsaxophon wechseln sich im Solo ab, über Besen, Ride und Walking Bass; das Element des Mondes wählt den Modus.'},
  moondog:{k:'Avantgarde & Jazz · Moondog',h:'Snaketime',p:'Ein wiegender Fünfer, dann ein Siebener, und ein strenger Kanon: Flöte, Oboe, Cembalo und Violine treten im Abstand von zwei Takten mit einem Thema aus Aphrodites Zeichen ein.'},
  prog:{k:'Avantgarde & Jazz · Progrock',h:'Metren aus den Bahnen',p:'Sieben, fünf, neun oder elf Achtel, gewählt nach dem Bahnverhältnis der Planeten im Aspekt; Mellotron, Hammond und ein Moog im Unisono mit dem Bass.'},
  industrial:{k:'Avantgarde & Jazz · Industrial',h:'Maschinen und Stimmen',p:'Eine Blechplatte als Snare, Bandschleifen im 1 : 2 : 4 der Monde, ein verzerrter Drone, und Ares spricht die Namen der Götter durch einen Ringmodulator.'},
  ambient:{k:'Avantgarde & Jazz · Ambient',h:'Im Echo verloren',p:'Verschleierte Dub-Techno-Akkorde in einem langen Bandecho, Regen im Rauschen, ein Puls durch die Wand, ferne Stimmen.'},
  inst:{k:'V',h:'Instrumente',p:'Spiel den Himmel selbst.'},
  synth:{k:'Synthesizer · Planeten',h:'Die Planeten als Oszillatoren',p:'Ein modularer Synthesizer, dessen Oszillatoren die Planeten sind, live aus dem Himmel dieses Augenblicks. Wähle, welche Größe jeden Ton bestimmt und wie die Töne gestimmt sind.'},
  gsynth:{k:'Synthesizer · Galaxis',h:'Umschalten auf die Galaxis',p:'Jetzt sind die Oszillatoren Sterne, Pulsare und die sich drehende Milchstraße. Mit Dunkler Materie spielen ihre Ringe die Obertonreihe; ohne sie werden sie nach Keplers Gesetz langsamer, und der Akkord sackt ab.'},
  mxseq:{k:'Synthesizer · Matrix und Sequenzer',h:'Den Himmel in den Klang verdrahten',p:'Die Modulationsmatrix leitet die Bewegungen des Himmels auf Tonhöhe, Filter, Echo und mehr. Im Step-Sequenzer gehört der Rhythmus dir und die Töne dem Himmel.'},
  score:{k:'Synthesizer · Partitur',h:'Geschrieben, während es spielt',p:'Die Musik wird beim Spielen in Noten mitgeschrieben, ein System pro Gott. Partitur schreiben speichert sie als MusicXML für MuseScore, Sibelius oder Dorico oder als MIDI.'},
  listen:{k:'Zuhören',h:'Deine Musik als Sonnensystem',p:'Spiel dem Mikrofon Musik vor oder wähle eine Datei: Ihre Tonart wird zur Sonne, ihre stärksten Töne zu Planeten, ihr Beat zu Monden. Gehört wird nur auf diesem Gerät.'},
  meditate:{k:'Meditation',h:'Das Summen der Sonne',p:'Die Sonne klingt wirklich, in Fünf-Minuten-Schwingungen, hier bis ins Hörbare beschleunigt. Ein Sitzungs-Timer mit Klangschale, eine Atemführung und Hestia am Herd.'},
  ch5:{k:'VI',h:'Auf der Bühne',p:'Gebaut für den Auftritt.'},
  stage:{k:'Das Bühnen-Panel',h:'Kopfhörer, PA, 5.1, Licht',p:'Ausgabe für Kopfhörer, Lautsprecher, eine PA oder echten 5.1-Raumklang; MIDI-Ausgang, damit das Licht jedem Gott folgt; Projektoransicht; und eine Taste Aufnehmen.'},
  langs:{k:'Überall',h:'Vierzehn Sprachen, offline',p:'English · Polski · Cymraeg · Deutsch · Español · Français · Italiano · 中文 · 日本語 · Tiếng Việt · Български · Português (Brasil) · Norsk (bokmål) · Norsk (nynorsk). Installiere sie über den Browser, und sie spielt auch ohne Empfang.'},
  end:{k:'Hör selbst',h:'Musik der Sphären',p:'newbroman.github.io/Music_of_the_Spheres'}
 }},
es:{show:'Espectáculo',btn:'La charla',title:'El espectáculo automático',pause:'Pausa',play:'Reproducir',prev:'Anterior',next:'Siguiente',exit:'Terminar el espectáculo',tap:'Toca para activar el sonido',youHear:'Oyes',chapters:'Capítulos',opening:'Inicio',
 S:{
  intro:{k:'Un recorrido por la app',h:'La música de las esferas',p:'El sistema solar real, cantado por los dioses griegos y oído como lo imaginaron trece pensadores y trece tradiciones del mundo.'},
  idea:{k:'La idea más antigua de la astronomía',h:'Los planetas hacen música',p:'Durante dos mil años, de Pitágoras a Kepler, los pensadores creyeron que los planetas producían música al moverse. Este es el cosmos de Platón, dibujado sobre el cielo real de Atenas esta noche.'},
  orb:{k:'Shakespeare, El mercader de Venecia (1596–97)',h:'«No hay la más pequeña esfera que contemples / que en su movimiento no cante como un ángel»',p:'En tiempos de Shakespeare, la idea ya tenía dos mil años.'},
  parts:{k:'En este espectáculo',h:'Seis movimientos',p:'Cómo el cielo se vuelve sonido · Los pensadores, de Pitágoras a Kepler · Un vuelo por el coro · Los planetas como banda, del club a Bach y Glass · Instrumentos para tocar · En el escenario'},
  ch1:{k:'I',h:'Cómo el cielo se vuelve sonido',p:'Nada aquí es aleatorio: cada voz viene de donde de verdad están los planetas.'},
  pitch:{k:'Altura',h:'Los planetas más rápidos cantan más agudo',p:'La altura de cada planeta sigue su velocidad alrededor del Sol: Mercurio, el más veloz, el más agudo; Neptuno, el más grave. Las notas se afinan en proporciones pitagóricas, la afinación de los antiguos.'},
  sun:{k:'Dónde estás',h:'Escuchar desde el Sol',p:'El volumen sigue el tamaño y la distancia desde ti, y cada voz llega desde su dirección real. Aquí escuchas desde el Sol, con los planetas a tu alrededor.'},
  zeus:{k:'Las voces',h:'Cada planeta lo canta su dios',p:'Júpiter es Zeus, un bajo que canta una «o» amplia. Hermes es contratenor, Afrodita soprano, Gea contralto, Ares tenor y Crono bajo.'},
  moons:{k:'Lunas',h:'Ío, Europa y Ganimedes: 1 : 2 : 4',p:'Las lunas cantan como niños. Las tres grandes lunas de Júpiter orbitan en resonancia 1 : 2 : 4, y puedes oír el ritmo.'},
  saturn:{k:'Dónde estás',h:'Escuchar desde Saturno',p:'Cambia tu puesto de escucha y todo el cielo gira a tu alrededor: el Sol queda ahora lejos y Júpiter canta muy cerca.'},
  aspects:{k:'Tonalidad y aspectos',h:'El zodiaco fija la tonalidad',p:'El signo del zodiaco del Sol fija la tonalidad. Cuando dos planetas forman un aspecto, cantan su intervalo: la oposición una octava, el trígono una quinta, la cuadratura una cuarta.'},
  year:{k:'Tiempo',h:'Un año por segundo',p:'Acelera el tiempo y los planetas corren alrededor del Sol, con sus voces deslizándose a medida que cambian sus distancias.'},
  web:{k:'Cómo está hecho',h:'Una página web, no un estudio',p:'El navegador sintetiza cada voz en directo a partir de datos orbitales de NASA JPL. La banda toca muestras orquestales grabadas (Fluid R3, CC BY 3.0). Funciona en cualquier móvil u ordenador, en catorce idiomas.'},
  ch2:{k:'II',h:'Los pensadores',p:'Veintiséis cielos a lo largo de cuatro mil años: trece pensadores, de Pitágoras a Kepler, y trece tradiciones del mundo, de Babilonia y Egipto a los mayas y los dogón. Cada uno imaginó el cosmos de forma distinta, así que cada uno tiene su propio dibujo y sus propias reglas de sonido.'},
  th_maya:{p:'Los mayas, millones de los cuales viven hoy en México y Centroamérica, medían el tiempo con cuentas entrelazadas: trece números que giran frente a veinte nombres de días forman doscientos sesenta días. El Códice de Dresde cuenta a Venus, la Gran Estrella, en cuatro estaciones de su ciclo de quinientos ochenta y cuatro días; cinco ciclos son exactamente ocho años.',y:'Una reconstrucción con los instrumentos de los murales mayas: sonajas para los días, un caparazón de tortuga para los trece números, un tambor de piel para los veinte nombres y una flauta de barro para Venus, callada mientras está oculta. Desde Chichén Itzá, la fecha de hoy se marca en barras y puntos, y la flauta sigue a la Venus real.'},
  th_java:{p:'Java lleva un calendario de semanas entrelazadas: los cinco días de mercado, Legi, Pahing, Pon, Wage y Kliwon, corren junto a la semana de siete días, y la pareja solo vuelve al cabo de treinta y cinco días. El gamelan también está hecho de ciclos, y el gran gong cierra cada uno. La etnomusicóloga Judith Becker oyó en ambos una sola idea: el sentido se reúne donde los ciclos coinciden.',y:'Un gamelan en sléndro: un ladrang y luego el calendario tocado un día por golpe, el kenong cada cinco días, el kempul cada siete y el gran gong donde coinciden. Desde Yogyakarta, los planetas tocan partes del gamelan y suena un gong cuando dos de ellos se encuentran (nuestra correspondencia).'},
  th_sarngadeva:{p:'Desde la corte de los Yādava en Devagiri, en el siglo trece, el «Océano de la música» de Śārṅgadeva se abre con un cosmos de sonido: «adoramos el nāda-brahman». El nāda sube por el cuerpo del ombligo a la boca; veintidós nāḍīs en el corazón dan las veintidós śrutis, que muestra en una vīṇā de veintidós cuerdas; y cada svara tiene un color, un dios y el continente donde nació.',y:'El nāda subiendo por el cuerpo, las veintidós cuerdas pulsadas una a una y los siete svaras en sus siete continentes, cantados sobre un bordón. Desde Devagiri, cada graha pulsa la cuerda de su śruti (nuestra correspondencia).'},
  written:{k:'Dos formas de escuchar',h:'Tal como se escribió',p:'Solo lo que dicen las fuentes: cada Sirena de Platón sostiene una única nota.'},
  athens:{k:'Dos formas de escuchar',h:'Oído desde Atenas',p:'Nuestra interpretación: estás en Atenas mientras el cielo real gira sobre ti, y cada cuerpo canta al moverse.'},
  realtime:{k:'Tiempo',h:'Tiempo real',p:'Y a su ritmo verdadero, el cielo gira una vez al día.'},
  ch3:{k:'III',h:'El vuelo',p:'Recorre el sistema solar en 3D a bordo de una nave. El coro te rodea y gira contigo.'},
  gaia:{k:'Partida',h:'En órbita con Gea',p:'La Tierra, con la Luna cantando sobre ella.'},
  tosat:{k:'De viaje',h:'Hacia Crono',p:'Rumbo a Saturno. Cerca de un planeta el tiempo se ralentiza para que puedas oír sus lunas.'},
  fmoons:{k:'Lunas',h:'Canta cada luna con nombre',p:'Las 173 lunas con nombre cantan ya, cada una en su órbita real: las pequeñas bajito, y las que giran al revés con la melodía invertida. Toca cualquier cuerpo para ver su ficha con sus datos.'},
  cruise:{k:'En crucero',h:'Por el coro',p:'Con auriculares, o en sonido envolvente 5.1, los dioses se mueven a tu alrededor mientras la nave gira.'},
  above:{k:'Ascenso',h:'Sobre los planetas',p:'Todo el sistema solar debajo, cada dios cantando a la vez.'},
  spectra:{k:'Luz',h:'Oír el color de una roca',p:'Palas, el asteroide de Atenea. Su ficha reúne sus datos y su espectro de reflectancia medido, la luz del Sol que devuelve color a color, que suena como un acorde.'},
  deepsky:{k:'El cielo profundo',h:'La Cabeza de Caballo',p:'165 nebulosas, cúmulos y galaxias están en su lugar y a su tamaño reales, de la nebulosa de Orión a las Pléyades. Esta es Barnard 33: las líneas brillantes del gas que resplandece tras ella se sostienen como notas.'},
  gyear:{k:'El año galáctico',h:'Alrededor de la Vía Láctea',p:'El Sol y sus vecinas recorren la Galaxia como música: la órbita, el vaivén y la oscilación de cada estrella a través del disco forman un acorde, y las estrellas atrapadas por la barra llevan su compás.'},
  ch4:{k:'IV',h:'La banda',p:'El mismo cielo real suena ahora como una banda, del club al salón de baile y la sala de conciertos.'},
  trance:{k:'Club · Trance',h:'El cielo impulsa la música',p:'El signo del Sol fija la tonalidad; Zeus, Crono y Poseidón eligen los acordes; Afrodita escribe la melodía. Cuando los planetas forman un aspecto, la música sube y luego cae.'},
  waltz:{k:'Salón de baile · Vals vienés',h:'Una orquesta',p:'Cada estilo lo toca su propio tipo de banda, con instrumentos grabados.'},
  tango:{k:'Salón de baile · Tango',h:'Bandoneones y cuerdas',p:''},
  samba:{k:'Latino · Samba',h:'Surdo, agogô y guitarra',p:''},
  swing:{k:'Salón de baile · Swing',h:'Una big band',p:''},
  fandango:{k:'Flamenco · Fandango',h:'Guitarra, castañuelas y palmas',p:''},
  bach:{k:'Concierto · Bach',h:'Contrapunto',p:'El signo de Afrodita compone un sujeto; el oboe responde, el clavecín lo invierte; una subida se convierte en stretto, y el clímax trae el órgano.'},
  mozart:{k:'Concierto · Mozart',h:'Un periodo de ocho compases',p:'Una pregunta que termina en la dominante, una respuesta que vuelve a casa, sobre un bajo de Alberti.'},
  beethoven:{k:'Concierto · Beethoven',h:'Corta, corta, corta, larga',p:'Todo un movimiento nace de una sola célula pequeña: un tema tormentoso, otro lírico y cadencias martilleadas.'},
  wagner:{k:'Concierto · Wagner',h:'Leitmotivs',p:'Cada dios tiene su propio motivo, que vuelve transformado mientras gira el cielo, sobre una armonía cromática que nunca acaba de resolverse.'},
  satie:{k:'Concierto · Satie',h:'Un tres lento',p:'Una nota grave, un acorde de séptima flotante, una melodía descendente y escasa, como en las Gymnopédies.'},
  debussy:{k:'Concierto · Debussy',h:'Acordes que se deslizan',p:'Los acordes de novena se deslizan en paralelo; la Luna elige la escala: de tonos enteros mientras crece, pentatónica mientras mengua.'},
  part:{k:'Concierto · Pärt',h:'Tintinnabuli',p:'Una melodía que avanza paso a paso hacia una nota central, con una voz de campana que repite la tríada de la tónica.'},
  reich:{k:'Concierto · Reich',h:'Phasing',p:'Tres marimbas tocan un mismo patrón, desfasado por los ángulos reales de Venus y Marte, de modo que los patrones se separan a medida que los planetas se mueven.'},
  glass:{k:'Concierto · Glass',h:'Arpegios aditivos',p:'Figuras de órgano que crecen una nota por compás, tres contra dos.'},
  holst:{k:'Concierto · Holst',h:'Los planetas',p:'Cada sección es un movimiento guiado por un dios: lo elige el signo del Sol o el aspecto más fuerte. Marte marcha en cinco, Júpiter trae la gran melodía, el coro de Neptuno se desvanece.'},
  hildegard:{k:'Concierto · Hildegarda',h:'Canto en latín',p:'Una voz humana canta las propias palabras de Hildegarda de Bingen, del siglo XII, sobre un bordón: una respiración, un salto de quinta u octava, largos melismas, y en el clímax voces que se suman en organum.'},
  ravel:{k:'Concierto · Ravel',h:'El amanecer',p:'El agua murmura en flautas y arpa, los pájaros cantan y una amplia melodía asciende de los violonchelos a los violines. A lo lejos, un coro sin palabras crece hasta que sale el sol, con un suave redoble de timbales y crótalos.'},
  morricone:{k:'Concierto · Morricone',h:'Un espacio abierto',p:'A su manera, sin ninguno de sus temas: un silbido, una guitarra vibrante, un látigo, hombres que gritan, campanas, una soprano sin palabras y una trompeta, hasta un clímax enorme.'},
  raga:{k:'Mundo · Rāga',h:'La hora del cielo',p:'La hora del día elige un rāga indostánico: el bordón de la tanpura, un ālāp libre en el sitar, y luego un gat con tabla y un drut rápido que cae en sam.'},
  gamelan:{k:'Mundo · Gamelan',h:'Bronces por parejas',p:'Un lancaran javanés, el gong cerrando cada dieciséis golpes, luego la energía del kebyar balinés, las lunas entrelazadas en kotekan y un cierre lento javanés.'},
  mayaperc:{k:'Mundo · Percusión maya',h:'Trece contra veinte',p:'Una reconstrucción con los instrumentos pintados en Bonampak: caparazones de tortuga en un ciclo de trece, el tambor en uno de veinte, que solo se encuentran a los doscientos sesenta, con secciones según las estaciones de Venus. No se conserva música maya escrita.'},
  soul:{k:'Popular · Soul y góspel',h:'Llamada y respuesta',p:'Afrodita llama, el coro responde, el Hammond crece. El elemento de la Luna puede mezclar funk, soul y disco.'},
  dub:{k:'Popular · Dub',h:'En la mesa de mezclas',p:'Un riddim one drop desmontado: el aro y el skank lanzados al eco de cinta y la reverberación de muelles, cortes, una sirena en los aspectos.'},
  modal:{k:'Vanguardia y jazz · Jazz modal',h:'Improvisado desde el modo',p:'Trompeta con sordina y saxo tenor se alternan en los solos sobre escobillas, ride y bajo caminante; el elemento de la Luna elige el modo.'},
  moondog:{k:'Vanguardia y jazz · Moondog',h:'Snaketime',p:'Un cinco que se balancea, luego un siete, y un canon estricto: flauta, oboe, clave y violín entran a dos compases de distancia con un tema del signo de Afrodita.'},
  prog:{k:'Vanguardia y jazz · Rock progresivo',h:'Compases de las órbitas',p:'Siete, cinco, nueve u once corcheas, según la razón orbital de los planetas en aspecto; Mellotron, Hammond y un Moog al unísono con el bajo.'},
  industrial:{k:'Vanguardia y jazz · Industrial',h:'Máquinas y voces',p:'Una plancha de metal como caja, bucles de cinta en el 1 : 2 : 4 de las lunas, un zumbido distorsionado, y Ares diciendo los nombres de los dioses por un modulador en anillo.'},
  ambient:{k:'Vanguardia y jazz · Ambient',h:'Perdido en el eco',p:'Acordes brumosos de dub techno en un largo eco de cinta, lluvia en el siseo, un pulso a través de la pared, voces lejanas.'},
  inst:{k:'V',h:'Instrumentos',p:'Toca el cielo tú mismo.'},
  synth:{k:'Sintetizador · Planetas',h:'Los planetas como osciladores',p:'Un sintetizador modular cuyos osciladores son los planetas, en directo desde el cielo de este momento. Elige qué magnitud fija cada nota y cómo se afinan las notas.'},
  gsynth:{k:'Sintetizador · Galaxia',h:'Cambia a la Galaxia',p:'Ahora los osciladores son estrellas, púlsares y la Vía Láctea que gira. Con materia oscura, sus anillos tocan la serie armónica; sin ella, se frenan según la ley de Kepler y el acorde se hunde.'},
  mxseq:{k:'Sintetizador · Matriz y secuenciador',h:'Conecta el cielo al sonido',p:'La matriz de modulación lleva los movimientos del cielo a la altura, el filtro, el eco y más. En el secuenciador por pasos, el ritmo es tuyo y las notas son del cielo.'},
  score:{k:'Sintetizador · Partitura',h:'Escrita mientras suena',p:'La música se escribe en notación mientras suena, un pentagrama por dios. Escribir partitura la guarda como MusicXML para MuseScore, Sibelius o Dorico, o como MIDI.'},
  listen:{k:'Escuchar',h:'Tu música como sistema solar',p:'Ponle música al micrófono o elige un archivo: su tonalidad se vuelve el Sol, sus notas más fuertes los planetas, su pulso las lunas. Solo escucha en este dispositivo.'},
  meditate:{k:'Meditar',h:'El zumbido del propio Sol',p:'El Sol vibra de verdad, en oscilaciones de cinco minutos, aquí aceleradas hasta oírse. Un temporizador de sesión con cuenco cantor, una guía de respiración y Hestia junto al hogar.'},
  ch5:{k:'VI',h:'En el escenario',p:'Hecho para actuar.'},
  stage:{k:'El panel Escenario',h:'Auriculares, PA, 5.1, luces',p:'Salida para auriculares, altavoces, un PA o sonido envolvente 5.1 real; MIDI de salida para que las luces sigan a cada dios; vista de proyector; y un botón Grabar.'},
  langs:{k:'En todas partes',h:'Catorce idiomas, sin conexión',p:'English · Polski · Cymraeg · Deutsch · Español · Français · Italiano · 中文 · 日本語 · Tiếng Việt · Български · Português (Brasil) · Norsk (bokmål) · Norsk (nynorsk). Instálala desde el navegador y suena sin señal.'},
  end:{k:'Escucha tú mismo',h:'La música de las esferas',p:'newbroman.github.io/Music_of_the_Spheres'}
 }},
fr:{show:'Spectacle',btn:'La présentation',title:'Le spectacle automatique',pause:'Pause',play:'Lecture',prev:'Précédent',next:'Suivant',exit:'Quitter le spectacle',tap:'Touchez pour lancer le son',youHear:'Vous entendez',chapters:'Chapitres',opening:'Ouverture',
 S:{
  intro:{k:'Visite de l’appli',h:'La Musique des sphères',p:'Le vrai système solaire, chanté par les dieux grecs, et entendu tel que treize penseurs et treize traditions du monde l’ont imaginé.'},
  idea:{k:'La plus ancienne idée de l’astronomie',h:'Les planètes font de la musique',p:'Pendant deux mille ans, de Pythagore à Kepler, les penseurs ont cru que les planètes faisaient de la musique en se déplaçant. Voici le cosmos de Platon, dessiné sur le vrai ciel d’Athènes ce soir.'},
  orb:{k:'Shakespeare, Le Marchand de Venise (1596–97)',h:'« Il n’est pas un orbe, si petit que tu le voies, / Qui, dans son mouvement, ne chante comme un ange »',p:'À l’époque de Shakespeare, l’idée avait déjà deux mille ans.'},
  parts:{k:'Au programme',h:'Six mouvements',p:'Comment le ciel devient son · Les penseurs, de Pythagore à Kepler · Un vol à travers le chœur · Les planètes en groupe, du club à Bach et Glass · Des instruments à jouer · Sur scène'},
  ch1:{k:'I',h:'Comment le ciel devient son',p:'Rien ici n’est le fruit du hasard : chaque voix vient de la position réelle des planètes.'},
  pitch:{k:'Hauteur',h:'Plus une planète est rapide, plus elle chante aigu',p:'La hauteur de chaque planète suit sa vitesse autour du Soleil : Mercure, la plus rapide, est la plus aiguë ; Neptune, la plus grave. Les notes sont accordées selon les rapports pythagoriciens, l’accord des Anciens.'},
  sun:{k:'Où vous vous tenez',h:'Écouter depuis le Soleil',p:'Le volume suit la taille et la distance, et chaque voix vient de sa direction réelle. Ici, vous écoutez depuis le Soleil, entouré des planètes.'},
  zeus:{k:'Les voix',h:'Chaque planète est chantée par son dieu',p:'Jupiter, c’est Zeus, une basse qui chante un large « o ». Hermès est un contre-ténor, Aphrodite une soprano, Gaïa une alto, Arès un ténor, Cronos une basse.'},
  moons:{k:'Lunes',h:'Io, Europe et Ganymède : 1 : 2 : 4',p:'Les lunes chantent comme des enfants. Les trois grandes lunes de Jupiter tournent en résonance 1 : 2 : 4, et l’on entend le rythme.'},
  saturn:{k:'Où vous vous tenez',h:'Écouter depuis Saturne',p:'Déplacez votre poste d’écoute et tout le ciel tourne autour de vous : le Soleil est désormais lointain, et Jupiter chante tout près.'},
  aspects:{k:'Tonalité et aspects',h:'Le zodiaque donne la tonalité',p:'Le signe du zodiaque du Soleil donne la tonalité. Quand deux planètes sont en aspect, elles chantent son intervalle : l’opposition une octave, le trigone une quinte, le carré une quarte.'},
  year:{k:'Temps',h:'Un an par seconde',p:'Accélérez le temps et les planètes filent autour du Soleil, leurs voix glissant au gré des changements de distance.'},
  web:{k:'Comment c’est fait',h:'Une page web, pas un studio',p:'Chaque voix est synthétisée en direct par le navigateur à partir des données orbitales de la NASA JPL. Le groupe joue des échantillons d’orchestre enregistrés (Fluid R3, CC BY 3.0). Cela fonctionne sur tout téléphone ou ordinateur, en quatorze langues.'},
  ch2:{k:'II',h:'Les penseurs',p:'Vingt-six cieux en quatre mille ans : treize penseurs, de Pythagore à Kepler, et treize traditions du monde, de Babylone et de l’Égypte aux Mayas et aux Dogons. Chacun a imaginé le cosmos à sa façon : chacun a donc son dessin et ses propres règles du son.'},
  th_maya:{p:'Les Mayas, dont des millions vivent aujourd’hui au Mexique et en Amérique centrale, comptaient le temps en cycles entrecroisés : treize nombres tournant face à vingt noms de jours font deux cent soixante jours. Le Codex de Dresde compte Vénus, la Grande Étoile, en quatre stations de son cycle de cinq cent quatre-vingt-quatre jours ; cinq cycles font exactement huit ans.',y:'Une reconstitution d’après les instruments des peintures murales mayas : des hochets pour les jours, une carapace de tortue pour les treize nombres, un tambour de peau pour les vingt noms et une flûte d’argile pour Vénus, muette tant qu’elle est cachée. Depuis Chichén Itzá, la date du jour est frappée en barres et en points, et la flûte suit la Vénus réelle.'},
  th_java:{p:'Java tient un calendrier de semaines entrecroisées : les cinq jours de marché, Legi, Pahing, Pon, Wage et Kliwon, courent à côté de la semaine de sept jours, et la paire ne revient qu’au bout de trente-cinq jours. Le gamelan aussi est fait de cycles, le grand gong clôturant chacun d’eux. L’ethnomusicologue Judith Becker y a entendu une seule idée : le sens se rassemble là où les cycles coïncident.',y:'Un gamelan en sléndro : un ladrang, puis le calendrier joué un jour par temps, le kenong tous les cinq jours, le kempul tous les sept et le grand gong là où ils coïncident. Depuis Yogyakarta, les planètes jouent des parties du gamelan, et un gong sonne quand deux d’entre elles se rencontrent (notre correspondance).'},
  th_sarngadeva:{p:'À la cour des Yādava à Devagiri, au treizième siècle, l’« Océan de la musique » de Śārṅgadeva s’ouvre sur un cosmos de son : « nous adorons le nāda-brahman ». Le nāda monte dans le corps du nombril à la bouche ; vingt-deux nāḍīs dans le cœur donnent les vingt-deux śrutis, qu’il montre sur une vīṇā à vingt-deux cordes ; et chaque svara a une couleur, un dieu et le continent de sa naissance.',y:'Le nāda qui monte dans le corps, les vingt-deux cordes pincées une à une et les sept svaras sur leurs sept continents, chantés sur un bourdon. Depuis Devagiri, chaque graha pince la corde de sa śruti (notre correspondance).'},
  written:{k:'Deux façons d’écouter',h:'Tel qu’il l’a écrit',p:'Seulement ce que disent les sources : les Sirènes de Platon tiennent chacune une seule note.'},
  athens:{k:'Deux façons d’écouter',h:'Entendu depuis Athènes',p:'Notre interprétation : vous êtes à Athènes pendant que le vrai ciel tourne au-dessus de vous, et chaque astre chante en se déplaçant.'},
  realtime:{k:'Temps',h:'Temps réel',p:'À son vrai rythme, le ciel fait un tour par jour.'},
  ch3:{k:'III',h:'Le vol',p:'Pilotez un vaisseau à travers le système solaire en 3D. Le chœur est placé autour de vous et tourne avec vous.'},
  gaia:{k:'Départ',h:'En orbite avec Gaïa',p:'La Terre, avec la Lune qui chante au-dessus d’elle.'},
  tosat:{k:'En route',h:'Vers Cronos',p:'Cap sur Saturne. Près d’une planète, le temps ralentit pour que vous entendiez ses lunes.'},
  fmoons:{k:'Lunes',h:'Chaque lune nommée chante',p:'Les 173 lunes qui portent un nom chantent désormais, chacune sur son orbite réelle : les petites doucement, celles qui tournent à rebours avec leur mélodie renversée. Touchez un corps pour sa fiche et ses données.'},
  cruise:{k:'En croisière',h:'À travers le chœur',p:'Au casque, ou en surround 5.1, les dieux se déplacent autour de vous à mesure que le vaisseau tourne.'},
  above:{k:'Ascension',h:'Au-dessus des planètes',p:'Tout le système solaire en dessous, chaque dieu chantant en même temps.'},
  spectra:{k:'Lumière',h:'Entendre la couleur d’un rocher',p:'Pallas, l’astéroïde d’Athéna. Sa fiche donne ses données et son spectre de réflectance mesuré, la lumière du Soleil qu’il renvoie couleur par couleur, joué comme un accord.'},
  deepsky:{k:'Le ciel profond',h:'La Tête de Cheval',p:'165 nébuleuses, amas et galaxies sont à leur vraie place et à leur vraie taille, de la nébuleuse d’Orion aux Pléiades. Voici Barnard 33 : les raies brillantes du gaz qui luit derrière elle sont tenues comme des notes.'},
  gyear:{k:'L’année galactique',h:'Autour de la Voie lactée',p:'Le Soleil et ses voisines font le tour de la Galaxie en musique : l’orbite, le va-et-vient et l’oscillation de chaque étoile à travers le disque forment un accord, et les étoiles prises par la barre suivent son rythme.'},
  ch4:{k:'IV',h:'Le groupe',p:'Le même ciel réel joue maintenant en groupe, du club à la salle de bal et à la salle de concert.'},
  trance:{k:'Club · Trance',h:'Le ciel mène la musique',p:'Le signe du Soleil donne la tonalité ; Zeus, Cronos et Poséidon choisissent les accords ; Aphrodite écrit la mélodie. Quand des planètes entrent en aspect, la musique monte, puis retombe.'},
  waltz:{k:'Salle de bal · Valse viennoise',h:'Un orchestre',p:'Chaque style est joué par sa propre formation, sur des instruments enregistrés.'},
  tango:{k:'Salle de bal · Tango',h:'Bandonéons et cordes',p:''},
  samba:{k:'Latin · Samba',h:'Surdo, agogô et guitare',p:''},
  swing:{k:'Salle de bal · Swing',h:'Un big band',p:''},
  fandango:{k:'Flamenco · Fandango',h:'Guitare, castagnettes et palmas',p:''},
  bach:{k:'Concert · Bach',h:'Contrepoint',p:'Le signe d’Aphrodite compose un sujet ; le hautbois répond, le clavecin l’inverse ; la montée devient un stretto, et le sommet fait entrer l’orgue.'},
  mozart:{k:'Concert · Mozart',h:'Une période de huit mesures',p:'Une question qui s’arrête sur la dominante, une réponse qui rentre à la maison, sur une basse d’Alberti.'},
  beethoven:{k:'Concert · Beethoven',h:'Brève, brève, brève, longue',p:'Tout un mouvement naît d’une seule petite cellule : un thème orageux, un thème lyrique et des cadences martelées.'},
  wagner:{k:'Concert · Wagner',h:'Leitmotivs',p:'Chaque dieu a son propre motif, qui revient transformé au fil du ciel, sur une harmonie chromatique qui ne se résout jamais tout à fait.'},
  satie:{k:'Concert · Satie',h:'Une lente mesure à trois temps',p:'Une note de basse, un accord de septième flottant, une mélodie clairsemée qui descend, comme dans les Gymnopédies.'},
  debussy:{k:'Concert · Debussy',h:'Accords glissants',p:'Des accords de neuvième glissent en parallèle ; la Lune choisit la gamme, par tons entiers quand elle croît, pentatonique quand elle décroît.'},
  part:{k:'Concert · Pärt',h:'Tintinnabuli',p:'Une mélodie qui avance pas à pas vers une note centrale, avec une voix de cloche qui égrène l’accord parfait de la tonique.'},
  reich:{k:'Concert · Reich',h:'Déphasage',p:'Trois marimbas jouent un même motif, décalé par les angles réels de Vénus et de Mars : les motifs se disjoignent à mesure que les planètes se déplacent.'},
  glass:{k:'Concert · Glass',h:'Arpèges additifs',p:'Des figures d’orgue qui s’allongent d’une note à chaque mesure, trois contre deux.'},
  holst:{k:'Concert · Holst',h:'Les Planètes',p:'Chaque section est un mouvement mené par un dieu : le signe du Soleil ou l’aspect le plus fort choisit. Mars marche à cinq temps, Jupiter apporte le grand thème, le chœur de Neptune s’éteint.'},
  hildegard:{k:'Concert · Hildegarde',h:'Chant en latin',p:'Une voix humaine chante les propres mots de Hildegarde de Bingen, du XIIe siècle, sur un bourdon : une respiration, un saut de quinte ou d’octave, de longs mélismes, et à l’apogée des voix qui se joignent en organum.'},
  ravel:{k:'Concert · Ravel',h:'Le lever du jour',p:'L’eau murmure aux flûtes et à la harpe, les oiseaux appellent, et une large mélodie monte des violoncelles aux violons. Au loin, un chœur sans paroles s’enfle jusqu’au soleil, sur un doux roulement de timbales et des crotales.'},
  morricone:{k:'Concert · Morricone',h:'Un grand espace ouvert',p:'À sa manière, sans aucun de ses thèmes : un sifflement, une guitare qui vibre, un fouet, des hommes qui crient, des cloches, une soprano sans paroles et une trompette, jusqu’à un immense apogée.'},
  raga:{k:'Monde · Rāga',h:'L’heure du ciel',p:'L’heure du jour choisit un rāga hindoustani : le bourdon du tanpura, un ālāp libre au sitar, puis un gat avec tabla et un drut rapide qui tombe sur sam.'},
  gamelan:{k:'Monde · Gamelan',h:'Bronzes par paires',p:'Un lancaran javanais, le gong fermant chaque cycle de seize temps, puis l’énergie du kebyar balinais, les lunes entrecroisées en kotekan, et une fin lente javanaise.'},
  mayaperc:{k:'Monde · Percussions mayas',h:'Treize contre vingt',p:'Une reconstitution d’après les instruments peints à Bonampak : carapaces de tortue sur un cycle de treize, tambour sur un cycle de vingt, qui ne se rejoignent qu’à deux cent soixante, les sections réglées par les stations de Vénus. Aucune musique maya n’a survécu en notation.'},
  soul:{k:'Populaire · Soul & gospel',h:'Appel et réponse',p:'Aphrodite appelle, le chœur répond, l’orgue Hammond gonfle. L’élément de la Lune peut mêler funk, soul et disco.'},
  dub:{k:'Populaire · Dub',h:'À la table de mixage',p:'Un riddim one drop démonté : le rim shot et le skank jetés dans l’écho à bande et la réverbération à ressort, des coupures, une sirène aux aspects.'},
  modal:{k:'Avant-garde et jazz · Jazz modal',h:'Improvisé sur le mode',p:'Trompette bouchée et saxophone ténor se relaient en solo sur balais, ride et basse marchante ; l’élément de la Lune choisit le mode.'},
  moondog:{k:'Avant-garde et jazz · Moondog',h:'Snaketime',p:'Un cinq qui se balance, puis un sept, et un canon strict : flûte, hautbois, clavecin et violon entrent à deux mesures d’écart sur un thème du signe d’Aphrodite.'},
  prog:{k:'Avant-garde et jazz · Rock progressif',h:'Des mesures tirées des orbites',p:'Sept, cinq, neuf ou onze croches, selon le rapport orbital des planètes en aspect ; Mellotron, Hammond et un Moog à l’unisson de la basse.'},
  industrial:{k:'Avant-garde et jazz · Industriel',h:'Machines et voix',p:'Une tôle pour caisse claire, des boucles de bande dans le 1 : 2 : 4 des lunes, un bourdon saturé, et Arès disant les noms des dieux à travers un modulateur en anneau.'},
  ambient:{k:'Avant-garde et jazz · Ambient',h:'Perdu dans l’écho',p:'Des accords dub-techno brumeux dans un long écho à bande, de la pluie dans le souffle, une pulsation à travers le mur, des voix lointaines.'},
  inst:{k:'V',h:'Instruments',p:'Jouez le ciel vous-même.'},
  synth:{k:'Synthé · Planètes',h:'Les planètes comme oscillateurs',p:'Un synthétiseur modulaire dont les oscillateurs sont les planètes, en direct du ciel de cet instant. Choisissez la grandeur qui fixe chaque note et la façon d’accorder les notes.'},
  gsynth:{k:'Synthé · Galaxie',h:'Passer à la Galaxie',p:'Les oscillateurs sont maintenant des étoiles, des pulsars et la Voie lactée qui tourne. Avec la matière noire, ses anneaux jouent la série harmonique ; sans elle, ils ralentissent selon la loi de Kepler et l’accord s’affaisse.'},
  mxseq:{k:'Synthé · Matrice et séquenceur',h:'Brancher le ciel sur le son',p:'La matrice de modulation envoie les mouvements du ciel vers la hauteur, le filtre, l’écho et plus encore. Dans le séquenceur pas à pas, le rythme est à vous, les notes au ciel.'},
  score:{k:'Synthé · Partition',h:'Écrite pendant qu’elle joue',p:'La musique s’écrit en notation pendant qu’elle joue, une portée par dieu. Écrire la partition l’enregistre en MusicXML pour MuseScore, Sibelius ou Dorico, ou en MIDI.'},
  listen:{k:'Écouter',h:'Votre musique en système solaire',p:'Faites écouter de la musique au micro ou choisissez un fichier : sa tonalité devient le Soleil, ses notes les plus fortes les planètes, sa pulsation les lunes. L’écoute reste sur cet appareil.'},
  meditate:{k:'Méditer',h:'Le bourdonnement du Soleil',p:'Le Soleil résonne vraiment, en oscillations de cinq minutes, accélérées ici jusqu’à l’audible. Un minuteur de séance avec bol chantant, un guide de respiration et Hestia au foyer.'},
  ch5:{k:'VI',h:'Sur scène',p:'Conçu pour le spectacle.'},
  stage:{k:'Le panneau Scène',h:'Casque, sono, 5.1, lumières',p:'Sortie pour casque, enceintes, sono ou vrai surround 5.1 ; sortie MIDI pour que les lumières suivent chaque dieu ; vue projecteur ; et un bouton Enregistrer.'},
  langs:{k:'Partout',h:'Quatorze langues, hors ligne',p:'English · Polski · Cymraeg · Deutsch · Español · Français · Italiano · 中文 · 日本語 · Tiếng Việt · Български · Português (Brasil) · Norsk (bokmål) · Norsk (nynorsk). Installez-la depuis le navigateur et elle joue sans réseau.'},
  end:{k:'Écoutez par vous-même',h:'La Musique des sphères',p:'newbroman.github.io/Music_of_the_Spheres'}
 }},
it:{show:'Spettacolo',btn:'La presentazione',title:'Lo spettacolo automatico',pause:'Pausa',play:'Riproduci',prev:'Indietro',next:'Avanti',exit:'Termina lo spettacolo',tap:'Tocca per avviare il suono',youHear:'Senti',chapters:'Capitoli',opening:'Apertura',
 S:{
  intro:{k:'Un tour dell’app',h:'La musica delle sfere',p:'Il vero sistema solare, cantato dagli dèi greci e ascoltato come lo immaginarono tredici pensatori e tredici tradizioni del mondo.'},
  idea:{k:'La più antica idea dell’astronomia',h:'I pianeti fanno musica',p:'Per duemila anni, da Pitagora a Keplero, i pensatori hanno creduto che i pianeti producessero musica muovendosi. Questo è il cosmo di Platone, disegnato sul vero cielo di Atene di stasera.'},
  orb:{k:'Shakespeare, Il mercante di Venezia (1596–97)',h:'«Non c’è orbe, per piccolo che sia tra quelli che contempli, / che nel suo moto non canti come un angelo»',p:'Ai tempi di Shakespeare l’idea aveva già duemila anni.'},
  parts:{k:'In questo spettacolo',h:'Sei movimenti',p:'Come il cielo diventa suono · I pensatori, da Pitagora a Keplero · Un volo attraverso il coro · I pianeti come band, dal club a Bach e Glass · Strumenti da suonare · Sul palco'},
  ch1:{k:'I',h:'Come il cielo diventa suono',p:'Qui niente è casuale: ogni voce nasce da dove si trovano davvero i pianeti.'},
  pitch:{k:'Altezza',h:'I pianeti più veloci cantano più acuto',p:'L’altezza di ogni pianeta segue la sua velocità attorno al Sole: Mercurio, il più rapido, è il più acuto; Nettuno il più grave. Le note sono accordate secondo i rapporti pitagorici, l’accordatura degli antichi.'},
  sun:{k:'Dove ti trovi',h:'Ascoltare dal Sole',p:'Il volume segue la dimensione e la distanza da te, e ogni voce arriva dalla sua direzione reale. Qui ascolti dal Sole, con i pianeti tutt’intorno.'},
  zeus:{k:'Le voci',h:'Ogni pianeta è cantato dal suo dio',p:'Giove è Zeus, un basso che canta una “o” ampia. Ermes è un controtenore, Afrodite un soprano, Gea un contralto, Ares un tenore, Crono un basso.'},
  moons:{k:'Lune',h:'Io, Europa e Ganimede: 1 : 2 : 4',p:'Le lune cantano come bambini. Le tre grandi lune di Giove orbitano in risonanza 1 : 2 : 4, e se ne sente il ritmo.'},
  saturn:{k:'Dove ti trovi',h:'Ascoltare da Saturno',p:'Sposta il tuo punto d’ascolto e tutto il cielo gira attorno a te: ora il Sole è lontano, e Giove canta vicino.'},
  aspects:{k:'Tonalità e aspetti',h:'Lo zodiaco dà la tonalità',p:'Il segno zodiacale del Sole dà la tonalità. Quando due pianeti sono in aspetto, cantano il suo intervallo: l’opposizione un’ottava, il trigono una quinta, la quadratura una quarta.'},
  year:{k:'Tempo',h:'Un anno al secondo',p:'Accelera il tempo e i pianeti corrono attorno al Sole, con le voci che scivolano al variare delle distanze.'},
  web:{k:'Come è fatto',h:'Una pagina web, non uno studio',p:'Ogni voce è sintetizzata dal vivo dal browser a partire dai dati orbitali della NASA JPL. La band suona campioni orchestrali registrati (Fluid R3, CC BY 3.0). Funziona su qualsiasi telefono o computer, in quattordici lingue.'},
  ch2:{k:'II',h:'I pensatori',p:'Ventisei cieli in quattromila anni: tredici pensatori, da Pitagora a Keplero, e tredici tradizioni del mondo, da Babilonia e dall’Egitto ai Maya e ai Dogon. Ciascuno ha immaginato il cosmo a modo suo, così ciascuno ha il proprio disegno e le proprie regole per il suono.'},
  th_maya:{p:'I Maya, milioni dei quali vivono oggi in Messico e in America centrale, misuravano il tempo con computi intrecciati: tredici numeri che ruotano contro venti nomi di giorni fanno duecentosessanta giorni. Il Codice di Dresda conta Venere, la Grande Stella, in quattro stazioni del suo ciclo di cinquecentottantaquattro giorni; cinque cicli sono esattamente otto anni.',y:'Una ricostruzione dagli strumenti dei murali maya: sonagli per i giorni, un carapace di tartaruga per i tredici numeri, un tamburo di pelle per i venti nomi e un flauto d’argilla per Venere, muto finché è nascosta. Da Chichén Itzá la data di oggi è battuta in barre e punti, e il flauto segue la Venere reale.'},
  th_java:{p:'Giava tiene un calendario di settimane intrecciate: i cinque giorni di mercato, Legi, Pahing, Pon, Wage e Kliwon, corrono accanto alla settimana di sette giorni, e la coppia ritorna solo dopo trentacinque giorni. Anche il gamelan è fatto di cicli, e il grande gong chiude ciascuno di essi. L’etnomusicologa Judith Becker vi sentì un’unica idea: il senso si raccoglie dove i cicli coincidono.',y:'Un gamelan in sléndro: un ladrang, poi il calendario suonato un giorno per battito, il kenong ogni cinque giorni, il kempul ogni sette e il grande gong dove coincidono. Da Yogyakarta i pianeti suonano parti del gamelan, e un gong suona quando due di loro si incontrano (la nostra corrispondenza).'},
  th_sarngadeva:{p:'Dalla corte degli Yādava a Devagiri, nel tredicesimo secolo, l’«Oceano della musica» di Śārṅgadeva si apre su un cosmo di suono: «adoriamo il nāda-brahman». Il nāda sale nel corpo dall’ombelico alla bocca; ventidue nāḍī nel cuore danno le ventidue śruti, che mostra su una vīṇā a ventidue corde; e ogni svara ha un colore, un dio e il continente in cui è nato.',y:'Il nāda che sale nel corpo, le ventidue corde pizzicate una a una e i sette svara sui loro sette continenti, cantati su un bordone. Da Devagiri, ogni graha pizzica la corda della sua śruti (la nostra corrispondenza).'},
  written:{k:'Due modi di ascoltare',h:'Come lo scrisse',p:'Solo ciò che dicono le fonti: le Sirene di Platone tengono ciascuna una sola nota.'},
  athens:{k:'Due modi di ascoltare',h:'Ascoltato da Atene',p:'La nostra interpretazione: ti trovi ad Atene mentre il vero cielo ruota sopra di te, e ogni corpo canta muovendosi.'},
  realtime:{k:'Tempo',h:'Tempo reale',p:'Al suo passo vero, il cielo compie un giro al giorno.'},
  ch3:{k:'III',h:'Il volo',p:'Guida un’astronave attraverso il sistema solare in 3D. Il coro è disposto attorno a te e ruota con te.'},
  gaia:{k:'Partenza',h:'In orbita con Gea',p:'La Terra, con la Luna che canta sopra di lei.'},
  tosat:{k:'In viaggio',h:'Verso Crono',p:'Rotta su Saturno. Vicino a un pianeta il tempo rallenta, così puoi sentire le sue lune.'},
  fmoons:{k:'Lune',h:'Canta ogni luna con un nome',p:'Tutte le 173 lune con un nome ora cantano, ciascuna sulla sua orbita reale: le piccole piano, quelle che girano all’indietro con la melodia capovolta. Tocca un corpo per la sua scheda con i suoi dati.'},
  cruise:{k:'In crociera',h:'Attraverso il coro',p:'In cuffia, o in surround 5.1, gli dèi si muovono attorno a te mentre l’astronave vira.'},
  above:{k:'In ascesa',h:'Sopra i pianeti',p:'Tutto il sistema solare in basso, ogni dio che canta insieme agli altri.'},
  spectra:{k:'Luce',h:'Sentire il colore di una roccia',p:'Pallade, l’asteroide di Atena. La sua scheda riporta i dati e lo spettro di riflettanza misurato, la luce del Sole che restituisce colore per colore, suonato come un accordo.'},
  deepsky:{k:'Il cielo profondo',h:'La Testa di Cavallo',p:'165 nebulose, ammassi e galassie stanno al loro posto e alla loro grandezza reali, dalla Nebulosa di Orione alle Pleiadi. Questa è Barnard 33: le righe luminose del gas che brilla dietro di lei sono tenute come note.'},
  gyear:{k:'L’anno galattico',h:'Intorno alla Via Lattea',p:'Il Sole e le sue vicine girano intorno alla Galassia come musica: orbita, oscillazione e ondeggiare di ogni stella attraverso il disco formano un accordo, e le stelle catturate dalla barra ne seguono il tempo.'},
  ch4:{k:'IV',h:'La band',p:'Lo stesso cielo reale ora suona come una band, dal club alla sala da ballo e alla sala da concerto.'},
  trance:{k:'Club · Trance',h:'Il cielo guida la musica',p:'Il segno del Sole dà la tonalità; Zeus, Crono e Poseidone scelgono gli accordi; Afrodite scrive la melodia. Quando i pianeti entrano in aspetto, la musica cresce e poi va in drop.'},
  waltz:{k:'Sala da ballo · Valzer viennese',h:'Un’orchestra',p:'Ogni stile è suonato da un tipo di band tutto suo, con strumenti registrati.'},
  tango:{k:'Sala da ballo · Tango',h:'Bandoneon e archi',p:''},
  samba:{k:'Latin · Samba',h:'Surdo, agogô e chitarra',p:''},
  swing:{k:'Sala da ballo · Swing',h:'Una big band',p:''},
  fandango:{k:'Flamenco · Fandango',h:'Chitarra, nacchere e palmas',p:''},
  bach:{k:'Concerto · Bach',h:'Contrappunto',p:'Il segno di Afrodite compone un soggetto; l’oboe risponde, il clavicembalo lo rovescia; un crescendo diventa stretto, e al culmine entra l’organo.'},
  mozart:{k:'Concerto · Mozart',h:'Un periodo di otto battute',p:'Una domanda che si ferma sulla dominante, una risposta che torna a casa, su un basso albertino.'},
  beethoven:{k:'Concerto · Beethoven',h:'Breve, breve, breve, lunga',p:'Un intero movimento nasce da un’unica piccola cellula: un tema tempestoso, uno lirico e cadenze martellate.'},
  wagner:{k:'Concerto · Wagner',h:'Leitmotiv',p:'Ogni dio ha un motivo tutto suo, che ritorna trasformato mentre il cielo gira, su un’armonia cromatica che non si risolve mai del tutto.'},
  satie:{k:'Concerto · Satie',h:'Un lento tre quarti',p:'Una nota di basso, un accordo di settima sospeso, una melodia rada che scende, come nelle Gymnopédies.'},
  debussy:{k:'Concerto · Debussy',h:'Accordi che scivolano',p:'Accordi di nona scivolano in parallelo; la Luna sceglie la scala, per toni interi mentre cresce, pentatonica mentre cala.'},
  part:{k:'Concerto · Pärt',h:'Tintinnabuli',p:'Una melodia che procede per gradi verso una nota centrale, con una voce di campana che suona l’accordo di tonica.'},
  reich:{k:'Concerto · Reich',h:'Phasing',p:'Tre marimba suonano lo stesso disegno, sfasato dagli angoli reali di Venere e Marte, così i disegni si separano via via che i pianeti si muovono.'},
  glass:{k:'Concerto · Glass',h:'Arpeggi additivi',p:'Figure d’organo che crescono di una nota a ogni battuta, tre contro due.'},
  holst:{k:'Concerto · Holst',h:'I pianeti',p:'Ogni sezione è un movimento guidato da un dio: scelgono il segno del Sole o l’aspetto più forte. Marte marcia in cinque, Giove porta il grande tema, il coro di Nettuno svanisce.'},
  hildegard:{k:'Concerto · Ildegarda',h:'Canto in latino',p:'Una voce umana canta le parole stesse di Ildegarda di Bingen, del XII secolo, sopra un bordone: un respiro, un salto di quinta o di ottava, lunghi melismi, e al culmine voci che si uniscono in organum.'},
  ravel:{k:'Concerto · Ravel',h:'L’alba',p:'L’acqua mormora nei flauti e nell’arpa, gli uccelli chiamano, e un’ampia melodia sale dai violoncelli ai violini. Da lontano un coro senza parole cresce finché il sole non è sorto, con un lieve rullo di timpani e crotali.'},
  morricone:{k:'Concerto · Morricone',h:'Uno spazio aperto',p:'Alla sua maniera, senza nessuno dei suoi temi: un fischio, una chitarra vibrante, una frusta, uomini che gridano, campane, un soprano senza parole e una tromba, fino a un culmine enorme.'},
  raga:{k:'Mondo · Rāga',h:'L’ora del cielo',p:'L’ora del giorno sceglie un rāga hindustani: il bordone della tanpura, un ālāp libero al sitar, poi un gat con la tabla e un drut veloce che atterra sul sam.'},
  gamelan:{k:'Mondo · Gamelan',h:'Bronzi a coppie',p:'Un lancaran giavanese, il gong che chiude ogni sedici battiti, poi l’energia del kebyar balinese, le lune intrecciate nel kotekan e una chiusa lenta giavanese.'},
  mayaperc:{k:'Mondo · Percussioni maya',h:'Tredici contro venti',p:'Una ricostruzione dagli strumenti dipinti a Bonampak: carapaci di tartaruga in un ciclo di tredici, il tamburo in uno di venti, che si incontrano solo a duecentosessanta, le sezioni secondo le stazioni di Venere. Nessuna musica maya è sopravvissuta in notazione.'},
  soul:{k:'Popolare · Soul e gospel',h:'Chiamata e risposta',p:'Afrodite chiama, il coro risponde, l’Hammond cresce. L’elemento della Luna può mescolare funk, soul e disco.'},
  dub:{k:'Popolare · Dub',h:'Al mixer',p:'Un riddim one drop smontato: il rim shot e lo skank gettati nell’eco a nastro e nel riverbero a molla, vuoti, una sirena agli aspetti.'},
  modal:{k:'Avanguardia e jazz · Jazz modale',h:'Improvvisato sul modo',p:'Tromba con sordina e sax tenore si alternano nei soli su spazzole, ride e walking bass; l’elemento della Luna sceglie il modo.'},
  moondog:{k:'Avanguardia e jazz · Moondog',h:'Snaketime',p:'Un cinque ondeggiante, poi un sette, e un canone rigoroso: flauto, oboe, clavicembalo e violino entrano a due battute di distanza su un tema dal segno di Afrodite.'},
  prog:{k:'Avanguardia e jazz · Rock progressivo',h:'Metri dalle orbite',p:'Sette, cinque, nove o undici ottavi, scelti dal rapporto orbitale dei pianeti in aspetto; Mellotron, Hammond e un Moog all’unisono con il basso.'},
  industrial:{k:'Avanguardia e jazz · Industrial',h:'Macchine e voci',p:'Una lamiera per rullante, loop di nastro nell’1 : 2 : 4 delle lune, un bordone distorto, e Ares che dice i nomi degli dèi attraverso un modulatore ad anello.'},
  ambient:{k:'Avanguardia e jazz · Ambient',h:'Perso nell’eco',p:'Accordi dub-techno velati in un lungo eco a nastro, pioggia nel fruscio, una pulsazione oltre il muro, voci lontane.'},
  inst:{k:'V',h:'Strumenti',p:'Suona il cielo tu stesso.'},
  synth:{k:'Synth · Pianeti',h:'I pianeti come oscillatori',p:'Un sintetizzatore modulare i cui oscillatori sono i pianeti, dal vivo dal cielo di questo momento. Scegli quale grandezza fissa ogni nota e come si accordano le note.'},
  gsynth:{k:'Synth · Galassia',h:'Passa alla Galassia',p:'Ora gli oscillatori sono stelle, pulsar e la Via Lattea che ruota. Con la materia oscura i suoi anelli suonano la serie armonica; senza, rallentano secondo la legge di Keplero e l’accordo si affloscia.'},
  mxseq:{k:'Synth · Matrice e sequencer',h:'Collega il cielo al suono',p:'La matrice di modulazione porta i moti del cielo su altezza, filtro, eco e altro. Nel sequencer a passi il ritmo è tuo e le note sono del cielo.'},
  score:{k:'Synth · Partitura',h:'Scritta mentre suona',p:'La musica viene scritta in notazione mentre suona, un pentagramma per dio. Scrivi partitura la salva come MusicXML per MuseScore, Sibelius o Dorico, oppure come MIDI.'},
  listen:{k:'Ascolta',h:'La tua musica come sistema solare',p:'Fai sentire musica al microfono o scegli un file: la sua tonalità diventa il Sole, le note più forti i pianeti, il ritmo le lune. L’ascolto resta su questo dispositivo.'},
  meditate:{k:'Medita',h:'Il ronzio del Sole',p:'Il Sole vibra davvero, in oscillazioni di cinque minuti, qui accelerate fino a diventare udibili. Un timer di sessione con campana tibetana, una guida al respiro ed Estia al focolare.'},
  ch5:{k:'VI',h:'Sul palco',p:'Pensato per esibirsi dal vivo.'},
  stage:{k:'Il pannello Palco',h:'Cuffie, PA, 5.1, luci',p:'Uscita per cuffie, altoparlanti, PA o vero surround 5.1; uscita MIDI perché le luci seguano ogni dio; vista proiettore; e un pulsante Registra.'},
  langs:{k:'Ovunque',h:'Quattordici lingue, anche offline',p:'English · Polski · Cymraeg · Deutsch · Español · Français · Italiano · 中文 · 日本語 · Tiếng Việt · Български · Português (Brasil) · Norsk (bokmål) · Norsk (nynorsk). Installala dal browser e suona anche senza segnale.'},
  end:{k:'Ascolta di persona',h:'La musica delle sfere',p:'newbroman.github.io/Music_of_the_Spheres'}
 }},
zh:{show:'演出',btn:'讲解',title:'自动演出',pause:'暂停',play:'播放',prev:'上一个',next:'下一个',exit:'结束演出',tap:'点按以开启声音',youHear:'你听到的',chapters:'章节',opening:'开场',
 S:{
  intro:{k:'应用导览',h:'天球音乐',p:'真实的太阳系，由希腊诸神歌唱，并按十三位思想家以及十三个世界传统所设想的方式聆听。'},
  idea:{k:'天文学中最古老的观念',h:'行星奏出音乐',p:'两千年来，从毕达哥拉斯到开普勒，思想家们相信行星在运行时会奏出音乐。这是柏拉图的宇宙，绘在今晚雅典上空的真实星空之上。'},
  orb:{k:'莎士比亚，《威尼斯商人》（1596–97）',h:'“你所见的最小的天体，运行之时，也如天使般歌唱”',p:'到莎士比亚的时代，这一观念已有两千年历史。'},
  parts:{k:'本场演出',h:'六个乐章',p:'天空如何化为声音 · 思想家，从毕达哥拉斯到开普勒 · 穿越合唱的飞行 · 化身乐队的行星，从俱乐部到巴赫与格拉斯 · 亲手演奏的乐器 · 登上舞台'},
  ch1:{k:'I',h:'天空如何化为声音',p:'这里没有任何随机之处：每一个声音都来自行星的真实位置。'},
  pitch:{k:'音高',h:'越快的行星，唱得越高',p:'每颗行星的音高取决于它绕太阳运行的速度：最快的水星音最高，海王星音最低。音符依毕达哥拉斯比例定调，这正是古人使用的律制。'},
  sun:{k:'你所在的位置',h:'从太阳聆听',p:'响度取决于大小和与你的距离，每个声音都来自它的真实方向。此刻你从太阳聆听，行星环绕在四周。'},
  zeus:{k:'声音',h:'每颗行星由它的神祇歌唱',p:'木星是宙斯，一位唱着宽广“啊”声的男低音。赫尔墨斯是假声男高音，阿佛洛狄忒是女高音，盖亚是女低音，阿瑞斯是男高音，克洛诺斯是男低音。'},
  moons:{k:'卫星',h:'木卫一、木卫二与木卫三：1 : 2 : 4',p:'卫星像孩子一样歌唱。木星的三颗大卫星以 1 : 2 : 4 的共振运行，你能听出其中的节奏。'},
  saturn:{k:'你所在的位置',h:'从土星聆听',p:'移动你的聆听位置，整个天空便绕着你转动：太阳此刻已远在天边，而木星就在近旁歌唱。'},
  aspects:{k:'调与相位',h:'黄道星座决定调',p:'太阳所在的星座决定调。当两颗行星成相位时，它们便唱出该相位的音程：对分相是八度，三分相是五度，四分相是四度。'},
  year:{k:'时间',h:'一秒一年',p:'加快时间，行星便绕着太阳飞驰，声音随距离的变化而滑动。'},
  web:{k:'它是如何制成的',h:'一个网页，而非录音棚',p:'每个声音都由浏览器依据 NASA JPL 的轨道数据实时合成。乐队演奏的是录制好的管弦乐采样（Fluid R3, CC BY 3.0）。它可在任何手机或电脑上运行，支持十四种语言。'},
  ch2:{k:'II',h:'思想家',p:'四千年间的二十六重天穹：十三位思想家（从毕达哥拉斯到开普勒），以及十三个世界传统，从巴比伦、埃及到玛雅与多贡人。各自描绘的宇宙不同，因此各有自己的图景和自己的声音法则。'},
  th_maya:{p:'玛雅人今天仍有数百万生活在墨西哥和中美洲。他们以交错的计数来记时：十三个数字与二十个日名相互转动，构成二百六十天。德累斯顿抄本按四个阶段计算金星的周期。金星被称为“大星”，它的周期长五百八十四天。五个周期恰好是八年。',y:'根据玛雅壁画中的乐器重建：沙铃代表日子，龟甲代表十三个数字，皮鼓代表二十个日名，陶笛代表金星，金星隐没时陶笛沉默。从奇琴伊察聆听，今天的日期用横杠和圆点敲出，陶笛追随真实的金星。'},
  th_java:{p:'爪哇保持着一套交错的星期：五个市集日 Legi、Pahing、Pon、Wage 和 Kliwon 与七天的星期并行，这一对名字要过三十五天才会重现。甘美兰也由周期构成，每个周期都由大锣结束。民族音乐学家朱迪丝·贝克尔从两者中听出同一个想法：意义汇聚在周期重合之处。',y:'一套斯伦德罗甘美兰：先是一首拉德朗，然后把历法一天一拍地演奏出来，克农每五天一响，肯普尔每七天一响，两者重合时大锣响起。从日惹聆听，行星演奏甘美兰的各个声部，两颗行星相遇时锣声响起（我们的对应）。'},
  th_sarngadeva:{p:'十三世纪，在德瓦吉里的亚达瓦宫廷，夏楞伽提婆的《乐海》以一个声音的宇宙开篇：“我们礼敬声梵”。纳达在身体中从脐升到口；心中二十二条脉生出二十二个什鲁提，他在二十二弦的维纳琴上加以演示；每个斯瓦拉都有自己的颜色、神祇和诞生的大洲。',y:'纳达沿身体升起，二十二根弦逐一拨响，七个斯瓦拉在各自的七大洲上，在持续音上唱出。从德瓦吉里听，每颗格拉哈拨响它所在什鲁提的那根弦（我们的对应）。'},
  written:{k:'两种聆听方式',h:'按原典',p:'只取文献所言：柏拉图的塞壬各自持守一个音。'},
  athens:{k:'两种聆听方式',h:'在雅典聆听',p:'我们的诠释：你站在雅典，真实的星空在头顶转动，每个天体在运行中歌唱。'},
  realtime:{k:'时间',h:'实时',p:'以它真实的节奏，天空一天转一圈。'},
  ch3:{k:'III',h:'飞行',p:'乘坐飞船以三维方式穿越太阳系。合唱环绕在你四周，并随你转动。'},
  gaia:{k:'启程',h:'与盖亚同在轨道上',p:'地球，月亮在她上方歌唱。'},
  tosat:{k:'航行中',h:'前往克洛诺斯',p:'航向土星。靠近行星时，时间会放慢，让你听到它的卫星。'},
  fmoons:{k:'卫星',h:'每颗命名的卫星都在歌唱',p:'全部173颗有名字的卫星现在都在歌唱，各自沿真实轨道运行：小卫星轻声唱，逆行的卫星把旋律倒过来唱。点按任何天体，即可打开载有资料的卡片。'},
  cruise:{k:'巡航',h:'穿越合唱',p:'戴上耳机，或使用 5.1 环绕声，随着飞船转向，诸神在你四周移动。'},
  above:{k:'上升',h:'凌驾于行星之上',p:'整个太阳系尽收脚下，每位神祇同时歌唱。'},
  spectra:{k:'光',h:'听见岩石的颜色',p:'智神星，雅典娜的小行星。它的卡片载有资料和实测的反射光谱，也就是它按颜色逐一反射回来的阳光，化作一个和弦奏响。'},
  deepsky:{k:'深空',h:'马头星云',p:'165个星云、星团和星系都在真实的位置、以真实的大小出现，从猎户座大星云到昴星团。这是巴纳德33：它身后发光气体的明亮谱线，化作持续的音。'},
  gyear:{k:'银河年',h:'绕银河系一周',p:'太阳和它的邻星化作音乐绕银河系运行：每颗星的公转、摆动和穿过银盘的起伏组成一个和弦，被棒俘获的星跟着它的节拍。'},
  ch4:{k:'IV',h:'乐队',p:'同一片真实的天空，如今化作一支乐队，从俱乐部到舞厅，再到音乐厅。'},
  trance:{k:'俱乐部 · Trance',h:'天空驱动音乐',p:'太阳所在的星座决定调；宙斯、克洛诺斯和波塞冬选择和弦；阿佛洛狄忒谱写旋律。当行星成相位时，音乐渐强，随后迎来高潮。'},
  waltz:{k:'舞厅 · 维也纳华尔兹',h:'一支管弦乐队',p:'每种风格都由各自的乐队演奏，使用录制的乐器音色。'},
  tango:{k:'舞厅 · 探戈',h:'班多钮手风琴与弦乐',p:''},
  samba:{k:'拉丁 · 桑巴',h:'苏尔多鼓、阿戈戈铃与吉他',p:''},
  swing:{k:'舞厅 · 摇摆',h:'一支大乐队',p:''},
  fandango:{k:'弗拉门戈 · 方丹戈',h:'吉他、响板与击掌',p:''},
  bach:{k:'音乐会 · 巴赫',h:'对位',p:'阿佛洛狄忒所在的星座谱出一个主题；双簧管作答，羽管键琴将它倒影；渐强化为紧接段，高潮处管风琴加入。'},
  mozart:{k:'音乐会 · 莫扎特',h:'八小节乐段',p:'一个终止在属和弦上的提问，一个回到主和弦的回答，伴以阿尔贝蒂低音。'},
  beethoven:{k:'音乐会 · 贝多芬',h:'短、短、短、长',p:'整个乐章从一个小小的动机生长出来：暴风雨般的主题、抒情的主题和铿锵的终止。'},
  wagner:{k:'音乐会 · 瓦格纳',h:'主导动机',p:'每位神都有自己的动机，随着天空运转以变形的方式回归，衬以从不完全解决的半音化和声。'},
  satie:{k:'音乐会 · 萨蒂',h:'缓慢的三拍',p:'一个低音，一个飘浮的七和弦，一段稀疏下行的旋律，一如《吉姆诺佩蒂》。'},
  debussy:{k:'音乐会 · 德彪西',h:'滑行的和弦',p:'九和弦平行滑动；月亮选择音阶：渐盈时用全音阶，渐亏时用五声音阶。'},
  part:{k:'音乐会 · 佩尔特',h:'钟鸣风格',p:'一段旋律逐级走向中心音，同时一个钟声声部轻响主和弦。'},
  reich:{k:'音乐会 · 赖希',h:'相位',p:'三架马林巴演奏同一个图案，并按金星与火星的真实夹角错开，于是随着行星运动，图案渐渐分离。'},
  glass:{k:'音乐会 · 格拉斯',h:'叠加琶音',p:'管风琴的音型每小节增加一个音，三对二。'},
  holst:{k:'音乐会 · 霍尔斯特',h:'行星组曲',p:'每一段都是由一位神主导的乐章：由太阳所在星座或最强的相位来选择。火星以五拍行进，木星带来宏大的主题，海王星的合唱渐渐消失。'},
  hildegard:{k:'音乐会 · 希尔德加德',h:'拉丁语圣咏',p:'一个人声在持续低音之上唱出宾根的希尔德加德十二世纪的原文：一次呼吸，一个五度或八度的跳进，长长的花腔，高潮时众声以奥尔加农加入。'},
  ravel:{k:'音乐会 · 拉威尔',h:'黎明',p:'流水在长笛与竖琴中潺潺，鸟儿鸣叫，一条宽广的旋律从大提琴升向小提琴。远处，无词的合唱渐渐壮大，直到太阳升起，伴着轻柔的定音鼓滚奏与古钹。'},
  morricone:{k:'音乐会 · 莫里康内',h:'开阔的空间',p:'只借他的风格，不引用他的任何旋律：口哨、颤动的吉他、鞭响、男声呼喊、钟声、无词女高音和小号，一路堆向巨大的高潮。'},
  raga:{k:'世界 · 拉格',h:'星空的时辰',p:'一天中的时辰选出一首印度斯坦拉格：坦普拉琴的持续音、西塔琴无节拍的阿拉普，然后是有塔布拉鼓的加特，以及落在“萨姆”上的快速德鲁特。'},
  gamelan:{k:'世界 · 甘美兰',h:'成对的铜乐器',p:'一首爪哇兰卡兰，大锣每十六拍结束一个周期，然后是巴厘克比亚尔的活力，卫星们以科特坎交错演奏，最后是缓慢的爪哇式结尾。'},
  mayaperc:{k:'世界 · 玛雅打击乐',h:'十三对二十',p:'根据博南帕克壁画中乐器的重建：龟甲按十三的周期敲击，鼓按二十的周期，直到二百六十才相会，乐段按金星的各阶段安排。没有任何玛雅音乐以记谱形式留存。'},
  soul:{k:'流行音乐 · 灵魂与福音',h:'呼与应',p:'阿佛洛狄忒呼唤，合唱回应，哈蒙德风琴渐强。月亮的元素可以在 funk、灵魂与 disco 之间切换。'},
  dub:{k:'流行音乐 · Dub',h:'在调音台前',p:'一段 one drop 节奏被拆开：鼓边击与反拍扫弦甩进磁带回声和弹簧混响，抽空，相位出现时响起警笛。'},
  modal:{k:'前卫与爵士 · 调式爵士',h:'从调式中即兴',p:'弱音小号与次中音萨克斯轮流独奏，衬以鼓刷、叮叮镲与行走贝斯；月亮的元素选择调式。'},
  moondog:{k:'前卫与爵士 · Moondog',h:'蛇形节奏',p:'摇晃的五拍，再到七拍，加上严格的轮唱：长笛、双簧管、羽管键琴和小提琴每隔两小节依次进入，主题来自阿佛洛狄忒所在的星座。'},
  prog:{k:'前卫与爵士 · 前卫摇滚',h:'从轨道得出的拍子',p:'七、五、九或十一个八分音符，由相位中两颗行星的轨道比决定；Mellotron、哈蒙德风琴和 Moog 与贝斯齐奏。'},
  industrial:{k:'前卫与爵士 · 工业',h:'机器与人声',p:'金属板当军鼓，磁带循环按卫星的 1 : 2 : 4 运转，失真的持续低音，阿瑞斯通过环形调制器念出众神之名。'},
  ambient:{k:'前卫与爵士 · 氛围漂移',h:'迷失在回声里',p:'朦胧的 dub techno 和弦淹没在长长的磁带回声中，嘶声里有雨，墙外传来脉动，远处有人声。'},
  inst:{k:'V',h:'乐器',p:'亲手演奏星空。'},
  synth:{k:'合成器 · 行星',h:'行星就是振荡器',p:'一台模块化合成器，它的振荡器就是行星，实时取自此刻的天空。选择由哪种量决定每个音，以及这些音如何调律。'},
  gsynth:{k:'合成器 · 银河',h:'切换到银河',p:'现在振荡器是恒星、脉冲星和旋转的银河系。有暗物质时，它的环奏出泛音列；没有暗物质，它们按开普勒定律变慢，和弦随之下沉。'},
  mxseq:{k:'合成器 · 矩阵与音序器',h:'把天空接入声音',p:'调制矩阵把天空的运动送往音高、滤波、回声等。在步进音序器上，节奏由你决定，音符由天空决定。'},
  score:{k:'合成器 · 乐谱',h:'边演奏边记谱',p:'音乐在演奏的同时被记成乐谱，每位神一行谱表。“记谱”可将其保存为MusicXML，用于MuseScore、Sibelius或Dorico，也可保存为MIDI。'},
  listen:{k:'聆听',h:'你的音乐化作太阳系',p:'对着麦克风播放音乐，或选择一个文件：它的调成为太阳，最强的音成为行星，节拍成为卫星。只在本设备上聆听。'},
  meditate:{k:'冥想',h:'太阳自己的嗡鸣',p:'太阳真的在振动，周期约五分钟，这里加速到可以听见。冥想计时器配有颂钵，还有呼吸引导，以及炉火旁的赫斯提亚。'},
  ch5:{k:'VI',h:'登上舞台',p:'为演出而生。'},
  stage:{k:'舞台面板',h:'耳机、扩声、5.1、灯光',p:'可输出到耳机、音箱、扩声系统或真正的 5.1 环绕声；MIDI 输出让灯光跟随每位神祇；投影视图；还有录音按钮。'},
  langs:{k:'无处不在',h:'十四种语言，离线可用',p:'English · Polski · Cymraeg · Deutsch · Español · Français · Italiano · 中文 · 日本語 · Tiếng Việt · Български · Português (Brasil) · Norsk (bokmål) · Norsk (nynorsk)。从浏览器安装后，没有网络也能播放。'},
  end:{k:'亲自聆听',h:'天球音乐',p:'newbroman.github.io/Music_of_the_Spheres'}
 }},
ja:{show:'ショー',btn:'解説',title:'自動再生ショー',pause:'一時停止',play:'再生',prev:'前へ',next:'次へ',exit:'ショーを終了',tap:'タップして音を開始',youHear:'聞こえるもの',chapters:'チャプター',opening:'オープニング',
 S:{
  intro:{k:'アプリのツアー',h:'天球の音楽',p:'本物の太陽系を、ギリシアの神々が歌い、十三人の思想家と世界の十三の伝統が思い描いたとおりに聴きます。'},
  idea:{k:'天文学で最も古い考え',h:'惑星は音楽を奏でる',p:'二千年にわたり、ピタゴラスからケプラーまで、思想家たちは惑星が動きながら音楽を奏でていると信じてきました。これは、今夜のアテネの本物の空に描かれたプラトンの宇宙です。'},
  orb:{k:'シェイクスピア『ヴェニスの商人』（1596–97）',h:'「そなたの目にするどんなに小さな天球も、動きながら天使のように歌っている」',p:'シェイクスピアの時代には、この考えはすでに二千年の歴史を持っていました。'},
  parts:{k:'このショーでは',h:'六つの楽章',p:'空が音になるまで · ピタゴラスからケプラーまでの思想家たち · 合唱の中を飛ぶ · バンドになった惑星、クラブからバッハとグラスまで · 自分で奏でる楽器 · ステージで'},
  ch1:{k:'I',h:'空が音になるまで',p:'ここに偶然はありません。すべての声は、惑星の実際の位置から生まれます。'},
  pitch:{k:'音高',h:'速い惑星ほど高く歌う',p:'各惑星の音高は、太陽のまわりを回る速さに従います。最も速い水星が最も高く、海王星が最も低い声です。音はピタゴラス比で調律されています。古代の人々が用いた調律です。'},
  sun:{k:'あなたの位置',h:'太陽から聴く',p:'音量は大きさとあなたからの距離に従い、各声は実際の方向から聞こえます。ここでは太陽から、惑星に囲まれて聴いています。'},
  zeus:{k:'声',h:'各惑星は自分の神が歌う',p:'木星はゼウス、広い「オー」の声で歌うバスです。ヘルメスはカウンターテナー、アプロディーテーはソプラノ、ガイアはアルト、アレスはテノール、クロノスはバスです。'},
  moons:{k:'衛星',h:'イオ、エウロパ、ガニメデ：1 : 2 : 4',p:'衛星は子どもとして歌います。木星の三つの大きな衛星は 1 : 2 : 4 の共鳴で公転しており、そのリズムを聴き取れます。'},
  saturn:{k:'あなたの位置',h:'土星から聴く',p:'聴く位置を動かすと、空全体があなたのまわりで回ります。太陽は遠くなり、木星がすぐそばで歌います。'},
  aspects:{k:'調とアスペクト',h:'黄道十二星座が調を決める',p:'太陽の星座が調を決めます。二つの惑星がアスペクトを作ると、その音程を歌います。オポジションはオクターヴ、トラインは5度、スクエアは4度です。'},
  year:{k:'時間',h:'1秒で1年',p:'時間を速めると、惑星は太陽のまわりを駆け巡り、距離が変わるにつれて声が滑らかに移ろいます。'},
  web:{k:'しくみ',h:'スタジオではなく、ウェブページ',p:'すべての声は、NASA JPL の軌道データをもとにブラウザーがリアルタイムで合成しています。バンドは録音されたオーケストラのサンプルを演奏します（Fluid R3, CC BY 3.0）。どのスマートフォンやコンピューターでも動作し、十四の言語に対応しています。'},
  ch2:{k:'II',h:'思想家たち',p:'四千年にわたる二十六の天空。ピタゴラスからケプラーまでの十三人の思想家と、バビロンやエジプトからマヤやドゴン族まで、世界の十三の伝統です。宇宙の描き方がそれぞれ異なるため、それぞれに固有の図と、音の規則があります。'},
  th_maya:{p:'マヤの人々は、いまも数百万人がメキシコと中央アメリカに暮らしています。彼らは組み合わさる数えかたで時を刻みました。十三の数が二十の日の名に対してめぐり、二百六十日をなします。ドレスデン絵文書は「大いなる星」金星を、五百八十四日の周期の四つの段階で数えます。五周期はちょうど八年です。',y:'マヤの壁画の楽器による復元です。日々にはラトル、十三の数には亀甲、二十の名には皮の太鼓、そして金星には土笛。金星が見えないあいだ笛は黙ります。チチェン・イッツァからは今日の日付を棒と点で打ち、笛は実際の金星を追います。'},
  th_java:{p:'ジャワには組み合わさる週の暦があります。Legi、Pahing、Pon、Wage、Kliwonの五つの市の日が七日の週と並んで流れ、その組み合わせは三十五日後にようやく戻ります。ガムランもまた周期でできていて、大ゴンがそれぞれを締めくくります。民族音楽学者ジュディス・ベッカーは両者にひとつの考えを聴き取りました。意味は周期が重なるところに集まる、と。',y:'スレンドロのガムラン。ラドランに続いて、暦を一日一拍で演奏します。クノンは五日ごと、クンプルは七日ごと、両者が重なるところで大ゴン。ジョグジャカルタからは、惑星がガムランのパートを奏で、二つが出会うとゴンが鳴ります（私たちの対応づけ）。'},
  th_sarngadeva:{p:'十三世紀、デーヴァギリのヤーダヴァ朝の宮廷で書かれたシャールンガデーヴァの「音楽の海」は、音の宇宙から始まります：「われらはナーダ・ブラフマンを崇める」。ナーダは身体の中を臍から口へと昇り、心臓の二十二本のナーディーが二十二のシュルティを生み、彼はそれを二十二弦のヴィーナーで示します。そして各スヴァラには、色と神と、生まれた大陸があります。',y:'身体を昇るナーダ、一本ずつ弾かれる二十二の弦、そして七つの大陸の上の七つのスヴァラが、ドローンの上で歌われます。デーヴァギリからは、各グラハが自分のシュルティの弦を弾きます（私たちの対応づけ）。'},
  written:{k:'二つの聴き方',h:'原典どおり',p:'資料が語ることだけを再現します。プラトンのセイレーンは、それぞれ一つの音を保ちます。'},
  athens:{k:'二つの聴き方',h:'アテネから聴く',p:'私たちの解釈です。あなたはアテネに立ち、本物の空が頭上を巡り、各天体は動きながら歌います。'},
  realtime:{k:'時間',h:'実時間',p:'本来の速さでは、空は一日に一回転します。'},
  ch3:{k:'III',h:'飛行',p:'宇宙船に乗って、3Dで太陽系をめぐります。合唱はあなたのまわりに配置され、あなたとともに回ります。'},
  gaia:{k:'出発',h:'ガイアとともに軌道へ',p:'地球と、その上空で歌う月。'},
  tosat:{k:'航行中',h:'クロノスへ',p:'土星へ針路を取ります。惑星の近くでは時間が遅くなり、衛星の声を聴けます。'},
  fmoons:{k:'衛星',h:'名前のある衛星はすべて歌う',p:'名前をもつ173個の衛星すべてが、本当の軌道で歌うようになりました。小さな衛星は静かに、逆行する衛星は旋律を上下反転して。天体をタップすると、データ入りのカードが開きます。'},
  cruise:{k:'巡航',h:'合唱の中を抜けて',p:'ヘッドホンや5.1サラウンドで聴くと、宇宙船が向きを変えるにつれて神々があなたのまわりを動きます。'},
  above:{k:'上昇',h:'惑星の上へ',p:'眼下に太陽系のすべてを望み、すべての神が同時に歌います。'},
  spectra:{k:'光',h:'岩の色を聴く',p:'パラス、アテナの小惑星。カードにはデータと、実測された反射スペクトル、つまり太陽の光を色ごとに返す割合があり、和音として鳴ります。'},
  deepsky:{k:'深宇宙',h:'馬頭星雲',p:'165の星雲・星団・銀河が、本当の位置と大きさで並びます。オリオン大星雲からプレアデス星団まで。これはバーナード33。背後で光るガスの明るい輝線が、持続音として響きます。'},
  gyear:{k:'銀河年',h:'天の川を一周',p:'太陽と近くの星々が、音楽となって銀河を巡ります。それぞれの星の公転・揺れ・円盤を抜ける上下動がひとつの和音になり、バーに捕らえられた星はその拍を刻みます。'},
  ch4:{k:'IV',h:'バンド',p:'同じ本物の空が、クラブからボールルーム、コンサートホールまで、バンドとして演奏します。'},
  trance:{k:'クラブ · Trance',h:'空が音楽を動かす',p:'太陽の星座が調を決め、ゼウス、クロノス、ポセイドンが和音を選び、アプロディーテーが旋律を書きます。惑星がアスペクトを作ると、音楽はビルドし、そしてドロップします。'},
  waltz:{k:'ボールルーム · ウィンナ・ワルツ',h:'オーケストラ',p:'それぞれのスタイルは、固有の編成のバンドが、録音された楽器で演奏します。'},
  tango:{k:'ボールルーム · タンゴ',h:'バンドネオンと弦楽器',p:''},
  samba:{k:'ラテン · サンバ',h:'スルド、アゴゴ、ギター',p:''},
  swing:{k:'ボールルーム · スウィング',h:'ビッグバンド',p:''},
  fandango:{k:'フラメンコ · ファンダンゴ',h:'ギター、カスタネット、パルマ',p:''},
  bach:{k:'コンサート · バッハ',h:'対位法',p:'アプロディーテーの星座が主題を作曲し、オーボエが応え、チェンバロがそれを反行させます。ビルドはストレッタとなり、頂点でオルガンが加わります。'},
  mozart:{k:'コンサート · モーツァルト',h:'8小節の楽節',p:'属和音で終わる問いかけと、主和音に戻る答えが、アルベルティ・バスの上で続きます。'},
  beethoven:{k:'コンサート · ベートーヴェン',h:'短・短・短・長',p:'ひとつの小さな動機から楽章全体が育ちます。嵐のような主題、叙情的な主題、そして打ち込まれる終止。'},
  wagner:{k:'コンサート · ワーグナー',h:'ライトモティーフ',p:'神々はそれぞれ自分の動機をもち、空のめぐりとともに姿を変えて戻ってきます。響くのは、決して解決しきらない半音階的な和声です。'},
  satie:{k:'コンサート · サティ',h:'ゆるやかな3拍子',p:'低音が一つ、漂う7の和音、まばらに下りる旋律。『ジムノペディ』のように。'},
  debussy:{k:'コンサート · ドビュッシー',h:'滑る和音',p:'9の和音が平行に滑ります。月が音階を選び、満ちていくあいだは全音音階、欠けていくあいだはペンタトニックです。'},
  part:{k:'コンサート · ペルト',h:'ティンティナブリ',p:'中心の音へ一歩ずつ進む旋律に、主和音を鳴らし続ける鐘の声部が重なります。'},
  reich:{k:'コンサート · ライヒ',h:'フェイジング',p:'三台のマリンバが同じパターンを演奏し、金星と火星の実際の角度でずらされます。惑星が動くにつれて、パターンは少しずつ離れていきます。'},
  glass:{k:'コンサート · グラス',h:'加算的アルペジオ',p:'小節ごとに音が一つずつ増えていくオルガンの音型。3対2で重なります。'},
  holst:{k:'コンサート · ホルスト',h:'惑星',p:'各セクションはひとりの神が率いる楽章。太陽の星座か最も強いアスペクトが選びます。火星は五拍子で行進し、木星は大きな旋律を運び、海王星の合唱は消えていきます。'},
  hildegard:{k:'コンサート · ヒルデガルト',h:'ラテン語の聖歌',p:'ひとつの人の声が、ドローンの上でビンゲンのヒルデガルト自身の十二世紀の言葉を歌います。息、五度や八度の跳躍、長いメリスマ、そしてクライマックスではオルガヌムで声が加わります。'},
  ravel:{k:'コンサート · ラヴェル',h:'夜明け',p:'フルートとハープに水がささやき、鳥が呼び交わし、広い旋律がチェロからヴァイオリンへと昇っていきます。遠くで言葉のない合唱が膨らみ、静かなティンパニのロールとクロタルとともに、太陽が昇ります。'},
  morricone:{k:'コンサート · モリコーネ',h:'広く開けた空間',p:'彼の作風だけを借り、旋律は一つも引用しません。口笛、震えるギター、鞭、男たちの叫び、鐘、言葉のないソプラノ、トランペットが、ひとつの巨大なクライマックスへ積み上がります。'},
  raga:{k:'ワールド · ラーガ',h:'空の時刻',p:'一日の時刻がヒンドゥスターニーのラーガを選びます。タンプーラのドローン、シタールの拍のないアーラープ、そしてタブラとのガットと、サムに着地する速いドルト。'},
  gamelan:{k:'ワールド · ガムラン',h:'対になった青銅',p:'ゴンが十六拍ごとに締めくくるジャワのランチャラン、続いてバリのクビャールの勢い、衛星たちが組み合わさるコテカン、そしてゆったりしたジャワの結び。'},
  mayaperc:{k:'ワールド · マヤの打楽器',h:'十三対二十',p:'ボナンパックに描かれた楽器による復元です。亀甲は十三の周期、太鼓は二十の周期で打たれ、二百六十でようやく重なります。各部分は金星の段階に従います。楽譜として残るマヤの音楽はありません。'},
  soul:{k:'ポピュラー · ソウル＆ゴスペル',h:'コールとレスポンス',p:'アフロディテが呼び、クワイアが応え、ハモンドが膨らみます。月のエレメントがファンク、ソウル、ディスコを混ぜます。'},
  dub:{k:'ポピュラー · ダブ',h:'ミキシング卓で',p:'ワンドロップのリディムを解体します。リムショットとスカンクはテープエコーとスプリングリバーブへ投げ込まれ、音が抜け落ち、アスペクトでサイレンが鳴ります。'},
  modal:{k:'アヴァンギャルドとジャズ · モードジャズ',h:'モードから即興で',p:'ミュートトランペットとテナーサックスが交代でソロを取り、ブラシ、ライド、ウォーキングベースが支えます。月のエレメントがモードを選びます。'},
  moondog:{k:'アヴァンギャルドとジャズ · ムーンドッグ',h:'スネイクタイム',p:'揺れる五拍子、次に七拍子、そして厳格な輪唱。フルート、オーボエ、チェンバロ、ヴァイオリンが二小節ずつ遅れて、アフロディテの星座から生まれた主題に加わります。'},
  prog:{k:'アヴァンギャルドとジャズ · プログレ',h:'軌道から生まれる拍子',p:'八分音符で七、五、九、十一。アスペクトにある惑星の軌道比が選びます。メロトロン、ハモンド、そしてベースとユニゾンのムーグ。'},
  industrial:{k:'アヴァンギャルドとジャズ · インダストリアル',h:'機械と声',p:'金属板がスネア、テープループは衛星の 1 : 2 : 4、歪んだドローン、そしてアレスがリングモジュレーターを通して神々の名を語ります。'},
  ambient:{k:'アヴァンギャルドとジャズ · アンビエント',h:'エコーの中に消えて',p:'かすんだダブテクノの和音が長いテープエコーに沈み、ヒスの中に雨、壁越しの脈動、遠くの声。'},
  inst:{k:'V',h:'楽器',p:'空を自分で奏でましょう。'},
  synth:{k:'シンセ · 惑星',h:'惑星がオシレーター',p:'惑星をオシレーターにしたモジュラー・シンセサイザー。今この瞬間の空からリアルタイムで鳴ります。どの量で各音を決めるか、どう調律するかを選べます。'},
  gsynth:{k:'シンセ · 銀河',h:'銀河に切り替える',p:'オシレーターが恒星、パルサー、回転する天の川になります。暗黒物質があればリングは倍音列を奏で、なければケプラーの法則どおりに遅くなり、和音が沈みます。'},
  mxseq:{k:'シンセ · マトリクスとシーケンサー',h:'空を音に結線する',p:'モジュレーション・マトリクスが空の動きを音高、フィルター、エコーなどへ送ります。ステップ・シーケンサーでは、リズムはあなたのもの、音は空のものです。'},
  score:{k:'シンセ · 楽譜',h:'鳴らしながら書く',p:'音楽は鳴っているそばから楽譜に書かれ、神ごとに一段の譜表になります。「楽譜を書く」で、MuseScore、Sibelius、Dorico 用の MusicXML か、MIDI として保存できます。'},
  listen:{k:'聴く',h:'あなたの音楽が太陽系に',p:'マイクに音楽を聴かせるか、ファイルを選びます。調は太陽に、いちばん強い音は惑星に、ビートは衛星になります。聴くのはこの端末の中だけです。'},
  th_bharata:{p:'サンスクリットで書かれた、もう一つの伝統です。聖仙バラタの作とされる演劇論『ナーティヤ・シャーストラ』は、七つの音（スヴァラ、今日の Sa Re Ga Ma Pa Dha Ni）を挙げ、オクターヴを二十二のシュルティに分けます。基本となる音階は二つ、シャドジャ・グラーマとマディヤマ・グラーマで、違いはパンチャマだけ、後者ではシュルティ一つ分低くなります。シュルティを示すため、バラタは二つのヴィーナーを同じに調弦し、一方を一段ずつ下げていきます。',y:'書かれたとおりに：ヴィーナーが七つのムールチャナーを上り下りし、歌い手が Sa と Pa のドローンの上で音の名を唱え、その合間に二つのヴィーナーが実験を行います。ウッジャインから聴く：七つのグラハがそれぞれ、通っているシュルティのスヴァラを弾き、歌い手は地平線の上にあるグラハのスヴァラを歌います。'},
  meditate:{k:'瞑想',h:'太陽そのもののうなり',p:'太陽は本当に五分周期で振動しています。ここではそれを耳に聞こえるまで速めます。シンギングボウル付きのセッション・タイマー、呼吸ガイド、そして炉辺のヘスティア。'},
  ch5:{k:'VI',h:'ステージで',p:'演奏のために作られました。'},
  stage:{k:'ステージ・パネル',h:'ヘッドホン、PA、5.1、照明',p:'ヘッドホン、スピーカー、PA、本格的な5.1サラウンドへの出力。照明が各神に合わせて動くMIDI出力。プロジェクター表示。そして録音ボタン。'},
  langs:{k:'どこでも',h:'十四の言語、オフラインでも',p:'English · Polski · Cymraeg · Deutsch · Español · Français · Italiano · 中文 · 日本語 · Tiếng Việt · Български · Português (Brasil) · Norsk (bokmål) · Norsk (nynorsk)。ブラウザーからインストールすれば、電波がなくても再生できます。'},
  end:{k:'あなたの耳で',h:'天球の音楽',p:'newbroman.github.io/Music_of_the_Spheres'}
 }},
vi:{show:'Trình diễn',btn:'Bài thuyết trình',title:'Buổi trình diễn tự chạy',pause:'Tạm dừng',play:'Phát',prev:'Trước',next:'Tiếp',exit:'Kết thúc trình diễn',tap:'Chạm để bắt đầu âm thanh',youHear:'Bạn đang nghe',chapters:'Chương',opening:'Mở đầu',
 S:{
  intro:{k:'Một vòng quanh ứng dụng',h:'Nhạc của các thiên cầu',p:'Hệ mặt trời thực, do các vị thần Hy Lạp cất tiếng hát, và được nghe như mười ba nhà tư tưởng cùng mười ba truyền thống trên thế giới đã hình dung.'},
  idea:{k:'Ý tưởng cổ xưa nhất của thiên văn học',h:'Các hành tinh tạo ra âm nhạc',p:'Suốt hai nghìn năm, từ Pythagoras đến Kepler, các nhà tư tưởng tin rằng các hành tinh tạo ra âm nhạc khi chuyển động. Đây là vũ trụ của Platon, vẽ trên bầu trời thực phía trên Athens đêm nay.'},
  orb:{k:'Shakespeare, Người lái buôn thành Venice (1596–97)',h:'“Không một thiên thể nhỏ nhất nào ngươi thấy / Mà trong chuyển động không hát như một thiên thần”',p:'Đến thời Shakespeare, ý tưởng ấy đã hai nghìn năm tuổi.'},
  parts:{k:'Trong buổi trình diễn này',h:'Sáu chương',p:'Bầu trời trở thành âm thanh như thế nào · Các nhà tư tưởng, từ Pythagoras đến Kepler · Một chuyến bay qua dàn hợp xướng · Các hành tinh như một ban nhạc, từ câu lạc bộ đến Bach và Glass · Nhạc cụ để chơi · Trên sân khấu'},
  ch1:{k:'I',h:'Bầu trời trở thành âm thanh như thế nào',p:'Ở đây không có gì là ngẫu nhiên: mỗi giọng đều đến từ nơi các hành tinh thực sự đang ở.'},
  pitch:{k:'Cao độ',h:'Hành tinh nhanh hơn hát cao hơn',p:'Cao độ của mỗi hành tinh đi theo tốc độ của nó quanh Mặt Trời: sao Thủy, nhanh nhất, cao nhất; sao Hải Vương thấp nhất. Các nốt được lên dây theo tỷ lệ Pythagoras, hệ âm mà người xưa dùng.'},
  sun:{k:'Nơi bạn đứng',h:'Nghe từ Mặt Trời',p:'Âm lượng đi theo kích thước và khoảng cách tới bạn, và mỗi giọng đến từ hướng thực của nó. Ở đây bạn nghe từ Mặt Trời, với các hành tinh vây quanh.'},
  zeus:{k:'Các giọng',h:'Mỗi hành tinh do vị thần của nó hát',p:'Sao Mộc là Zeus, một giọng bass hát tiếng “o” rộng. Hermes là countertenor, Aphrodite là soprano, Gaia là alto, Ares là tenor, Kronos là bass.'},
  moons:{k:'Mặt trăng',h:'Io, Europa và Ganymede: 1 : 2 : 4',p:'Các mặt trăng hát như trẻ em. Ba mặt trăng lớn của sao Mộc quay theo cộng hưởng 1 : 2 : 4, và bạn có thể nghe thấy nhịp điệu ấy.'},
  saturn:{k:'Nơi bạn đứng',h:'Nghe từ sao Thổ',p:'Dời vị trí nghe và cả bầu trời xoay quanh bạn: Mặt Trời giờ đã xa, và sao Mộc hát ngay bên cạnh.'},
  aspects:{k:'Giọng và góc chiếu',h:'Hoàng đạo quyết định giọng',p:'Cung hoàng đạo của Mặt Trời quyết định giọng. Khi hai hành tinh đứng ở một góc chiếu, chúng hát quãng của góc ấy: đối xung quãng tám, tam hợp quãng năm, vuông góc quãng bốn.'},
  year:{k:'Thời gian',h:'Một năm trong một giây',p:'Tăng tốc thời gian và các hành tinh lao quanh Mặt Trời, giọng của chúng trượt theo khoảng cách thay đổi.'},
  web:{k:'Cách làm ra nó',h:'Một trang web, không phải phòng thu',p:'Mỗi giọng được tổng hợp trực tiếp bởi trình duyệt từ dữ liệu quỹ đạo của NASA JPL. Ban nhạc chơi các mẫu dàn nhạc thu sẵn (Fluid R3, CC BY 3.0). Nó chạy trên mọi điện thoại hay máy tính, bằng mười bốn ngôn ngữ.'},
  ch2:{k:'II',h:'Các nhà tư tưởng',p:'Hai mươi sáu bầu trời trong bốn nghìn năm: mười ba nhà tư tưởng, từ Pythagoras đến Kepler, cùng mười ba truyền thống trên thế giới, từ Babylon và Ai Cập đến người Maya và người Dogon. Mỗi bên hình dung vũ trụ một cách khác nhau, nên mỗi bên có bản vẽ riêng và quy tắc âm thanh riêng.'},
  th_maya:{p:'Người Maya, hàng triệu người ngày nay vẫn sống ở México và Trung Mỹ, đo thời gian bằng những phép đếm đan xen: mười ba con số xoay vòng với hai mươi tên ngày tạo thành hai trăm sáu mươi ngày. Sách cổ Dresden đếm Sao Kim, Ngôi Sao Lớn, trong bốn trạm của chu kỳ năm trăm tám mươi tư ngày; năm chu kỳ đúng bằng tám năm.',y:'Một sự tái dựng từ các nhạc cụ trên bích họa Maya: lục lạc cho các ngày, mai rùa cho mười ba con số, trống da cho hai mươi tên, và sáo đất nung cho Sao Kim, im lặng khi nó ẩn. Từ Chichén Itzá, ngày hôm nay được gõ bằng vạch và chấm, và sáo theo Sao Kim thật.'},
  th_java:{p:'Java giữ một bộ lịch gồm các tuần đan xen: năm ngày chợ, Legi, Pahing, Pon, Wage và Kliwon, chạy song song với tuần bảy ngày, và cặp tên chỉ trở lại sau ba mươi lăm ngày. Gamelan cũng được làm từ các chu kỳ, gong lớn khép lại từng chu kỳ. Nhà dân tộc nhạc học Judith Becker nghe thấy ở cả hai một ý tưởng: ý nghĩa tụ lại nơi các chu kỳ trùng nhau.',y:'Một dàn gamelan ở sléndro: một bài ladrang, rồi lịch được chơi mỗi ngày một nhịp, kenong cứ năm ngày, kempul cứ bảy ngày, và gong lớn nơi chúng trùng nhau. Từ Yogyakarta, các hành tinh chơi các bè gamelan, và một tiếng gong vang lên khi hai hành tinh gặp nhau (cách gán của chúng tôi).'},
  th_sarngadeva:{p:'Từ triều đình Yādava ở Devagiri, vào thế kỷ mười ba, “Biển âm nhạc” của Śārṅgadeva mở đầu bằng một vũ trụ âm thanh: “chúng ta tôn thờ nāda-brahman”. Nāda dâng lên trong thân thể từ rốn đến miệng; hai mươi hai nāḍī trong tim tạo nên hai mươi hai śruti, mà ông trình bày trên một cây vīṇā hai mươi hai dây; và mỗi svara có một màu, một vị thần và một lục địa nơi nó sinh ra.',y:'Nāda dâng lên trong thân thể, hai mươi hai dây được gảy lần lượt, và bảy svara trên bảy lục địa của chúng, được hát trên một âm nền. Từ Devagiri, mỗi graha gảy dây của śruti của nó (cách đối ứng của chúng tôi).'},
  written:{k:'Hai cách nghe',h:'Như họ đã viết',p:'Chỉ những gì các nguồn nói: mỗi Siren của Platon giữ một nốt duy nhất.'},
  athens:{k:'Hai cách nghe',h:'Nghe từ Athens',p:'Cách diễn giải của chúng tôi: bạn đứng ở Athens khi bầu trời thực xoay trên đầu, và mỗi thiên thể hát khi chuyển động.'},
  realtime:{k:'Thời gian',h:'Thời gian thực',p:'Và ở nhịp thật của nó, bầu trời quay một vòng mỗi ngày.'},
  ch3:{k:'III',h:'Chuyến bay',p:'Lái một con tàu qua hệ mặt trời trong 3D. Dàn hợp xướng được đặt quanh bạn và xoay cùng bạn.'},
  gaia:{k:'Khởi hành',h:'Trên quỹ đạo cùng Gaia',p:'Trái Đất, với Mặt Trăng hát phía trên.'},
  tosat:{k:'Đang đi',h:'Tới Kronos',p:'Lên đường tới sao Thổ. Gần một hành tinh, thời gian chậm lại để bạn nghe được các mặt trăng của nó.'},
  fmoons:{k:'Mặt trăng',h:'Mọi mặt trăng có tên đều hát',p:'Cả 173 mặt trăng có tên giờ đều cất tiếng hát, mỗi mặt trăng trên quỹ đạo thật: những mặt trăng nhỏ hát khẽ, những mặt trăng quay ngược hát giai điệu lộn ngược. Chạm vào một thiên thể để xem thẻ thông tin của nó.'},
  cruise:{k:'Đang bay',h:'Xuyên qua dàn hợp xướng',p:'Với tai nghe, hoặc âm thanh vòm 5.1, các vị thần chuyển động quanh bạn khi con tàu xoay.'},
  above:{k:'Bay lên',h:'Phía trên các hành tinh',p:'Cả hệ mặt trời ở bên dưới, mọi vị thần cùng hát một lúc.'},
  spectra:{k:'Ánh sáng',h:'Nghe màu của một khối đá',p:'Pallas, tiểu hành tinh của Athena. Thẻ của nó có các số liệu và phổ phản xạ đã đo, tức ánh sáng Mặt Trời nó trả lại theo từng màu, vang lên thành một hợp âm.'},
  deepsky:{k:'Bầu trời sâu thẳm',h:'Tinh vân Đầu Ngựa',p:'165 tinh vân, cụm sao và thiên hà ở đúng vị trí và kích thước thật, từ Tinh vân Lạp Hộ đến Tua Rua. Đây là Barnard 33: các vạch sáng của đám khí rực sáng phía sau nó ngân thành nốt nhạc.'},
  gyear:{k:'Năm thiên hà',h:'Vòng quanh Ngân Hà',p:'Mặt Trời và các láng giềng đi quanh Thiên Hà thành âm nhạc: quỹ đạo, dao động và nhấp nhô qua đĩa của mỗi ngôi sao tạo thành một hợp âm, và những sao bị thanh giữ lại theo nhịp của nó.'},
  ch4:{k:'IV',h:'Ban nhạc',p:'Cũng bầu trời thực ấy giờ chơi như một ban nhạc, từ câu lạc bộ đến phòng khiêu vũ và phòng hòa nhạc.'},
  trance:{k:'Câu lạc bộ · Trance',h:'Bầu trời dẫn dắt âm nhạc',p:'Cung của Mặt Trời quyết định giọng; Zeus, Kronos và Poseidon chọn hợp âm; Aphrodite viết giai điệu. Khi các hành tinh vào góc chiếu, nhạc dâng lên rồi drop.'},
  waltz:{k:'Phòng khiêu vũ · Valse Vienna',h:'Một dàn nhạc',p:'Mỗi phong cách được chơi bởi loại ban nhạc riêng của nó, bằng nhạc cụ thu sẵn.'},
  tango:{k:'Phòng khiêu vũ · Tango',h:'Bandoneon và dàn dây',p:''},
  samba:{k:'Latin · Samba',h:'Surdo, agogô và guitar',p:''},
  swing:{k:'Phòng khiêu vũ · Swing',h:'Một big band',p:''},
  fandango:{k:'Flamenco · Fandango',h:'Guitar, castanet và palmas',p:''},
  bach:{k:'Hòa nhạc · Bach',h:'Đối âm',p:'Cung của Aphrodite soạn chủ đề; oboe đáp lại, harpsichord đảo ngược nó; đoạn dâng thành stretto, và cao trào đưa đàn organ vào.'},
  mozart:{k:'Hòa nhạc · Mozart',h:'Một chu kỳ tám ô nhịp',p:'Một câu hỏi kết ở bậc át, một câu trả lời về nhà, trên nền bass Alberti.'},
  beethoven:{k:'Hòa nhạc · Beethoven',h:'Ngắn, ngắn, ngắn, dài',p:'Cả một chương nhạc mọc lên từ một tế bào nhỏ: một chủ đề dữ dội, một chủ đề trữ tình và những kết nện mạnh.'},
  wagner:{k:'Hòa nhạc · Wagner',h:'Leitmotiv',p:'Mỗi vị thần có một motif riêng, quay lại trong hình thức biến đổi khi bầu trời xoay, trên nền hòa âm chromatic không bao giờ được giải quyết trọn vẹn.'},
  satie:{k:'Hòa nhạc · Satie',h:'Nhịp ba chậm',p:'Một nốt bass, một hợp âm bảy lơ lửng, một giai điệu thưa thớt đi xuống, như trong Gymnopédies.'},
  debussy:{k:'Hòa nhạc · Debussy',h:'Hợp âm lướt',p:'Hợp âm chín trượt song song; Mặt Trăng chọn thang âm, toàn cung khi trăng tròn dần, ngũ cung khi trăng khuyết dần.'},
  part:{k:'Hòa nhạc · Pärt',h:'Tintinnabuli',p:'Một giai điệu đi từng bậc về phía nốt trung tâm, với một giọng chuông ngân hợp âm ba chủ.'},
  reich:{k:'Hòa nhạc · Reich',h:'Lệch pha',p:'Ba marimba chơi một mẫu hình, dịch theo góc thực của sao Kim và sao Hỏa, nên các mẫu hình trượt xa nhau khi các hành tinh chuyển động.'},
  glass:{k:'Hòa nhạc · Glass',h:'Hợp âm rải cộng thêm',p:'Những hình nốt organ lớn thêm một nốt mỗi ô nhịp, ba chọi hai.'},
  holst:{k:'Hòa nhạc · Holst',h:'Các hành tinh',p:'Mỗi đoạn là một chương do một vị thần dẫn dắt: cung của Mặt Trời hoặc góc chiếu mạnh nhất quyết định. Sao Hỏa diễu hành nhịp năm, sao Mộc mang đến giai điệu lớn, dàn hợp xướng của sao Hải Vương tan dần.'},
  hildegard:{k:'Hòa nhạc · Hildegard',h:'Thánh ca bằng tiếng Latinh',p:'Một giọng người hát chính lời thế kỷ mười hai của Hildegard xứ Bingen trên nền âm nền: một hơi thở, một bước nhảy quãng năm hay quãng tám, những melisma dài, và các giọng nhập vào theo lối organum ở cao trào.'},
  ravel:{k:'Hòa nhạc · Ravel',h:'Bình minh',p:'Nước róc rách trong sáo và đàn harp, chim hót, và một giai điệu rộng dâng từ cello lên violin. Xa xa, một dàn hợp xướng không lời dâng lên cho tới khi mặt trời mọc, với tiếng trống timpani rền nhẹ và crotales.'},
  morricone:{k:'Hòa nhạc · Morricone',h:'Một khoảng không mênh mông',p:'Theo phong cách của ông, không dùng giai điệu nào của ông: tiếng huýt sáo, guitar rung dây, tiếng roi, đàn ông hô, chuông, một giọng soprano không lời và một cây trumpet, dâng lên tới một cao trào lớn.'},
  raga:{k:'Thế giới · Rāga',h:'Giờ của bầu trời',p:'Thời điểm trong ngày chọn một rāga Hindustan: tiếng ngân tanpura, phần ālāp tự do trên đàn sitar, rồi phần gat với trống tabla và phần drut nhanh rơi đúng sam.'},
  gamelan:{k:'Thế giới · Gamelan',h:'Đồng theo cặp',p:'Một bài lancaran Java, gong khép lại mỗi mười sáu nhịp, rồi năng lượng của kebyar Bali, các vệ tinh đan xen trong kotekan, và một đoạn kết Java chậm rãi.'},
  mayaperc:{k:'Thế giới · Bộ gõ Maya',h:'Mười ba đối hai mươi',p:'Một sự tái dựng từ các nhạc cụ được vẽ ở Bonampak: mai rùa theo chu kỳ mười ba, trống theo chu kỳ hai mươi, chỉ gặp nhau ở hai trăm sáu mươi, các đoạn theo các trạm của Sao Kim. Không có âm nhạc Maya nào còn lại dưới dạng bản ghi.'},
  soul:{k:'Đại chúng · Soul & gospel',h:'Gọi và đáp',p:'Aphrodite gọi, dàn hợp xướng đáp, đàn Hammond dâng lên. Nguyên tố của Mặt Trăng có thể trộn funk, soul và disco.'},
  dub:{k:'Đại chúng · Dub',h:'Tại bàn trộn âm',p:'Một riddim one-drop bị tháo rời: tiếng gõ vành và tiếng skank ném vào tape echo và spring reverb, những khoảng ngắt, một tiếng còi ở các góc chiếu.'},
  modal:{k:'Tiên phong & jazz · Jazz điệu thức',h:'Ứng tác từ điệu thức',p:'Trumpet gắn mute và saxophone tenor thay nhau solo trên chổi quét, cymbal ride và walking bass; nguyên tố của Mặt Trăng chọn điệu thức.'},
  moondog:{k:'Tiên phong & jazz · Moondog',h:'Snaketime',p:'Một nhịp năm lững thững, rồi bảy, và một bài hát đuổi nghiêm ngặt: sáo, oboe, harpsichord và violin lần lượt vào cách nhau hai ô nhịp trên một chủ đề từ cung của Aphrodite.'},
  prog:{k:'Tiên phong & jazz · Prog rock',h:'Nhịp từ các quỹ đạo',p:'Bảy, năm, chín hay mười một phần tám, chọn theo tỷ lệ quỹ đạo của các hành tinh đang ở góc chiếu; Mellotron, Hammond và một cây Moog đồng âm với bass.'},
  industrial:{k:'Tiên phong & jazz · Industrial',h:'Máy móc và giọng nói',p:'Một tấm kim loại làm snare, vòng lặp băng từ theo 1 : 2 : 4 của các mặt trăng, một âm nền méo tiếng, và Ares đọc tên các vị thần qua bộ điều chế vòng.'},
  ambient:{k:'Tiên phong & jazz · Ambient trôi dạt',h:'Lạc trong tiếng vọng',p:'Những hợp âm dub-techno mờ ảo trong tape echo dài, mưa trong tiếng rè, một nhịp đập xuyên qua tường, những giọng nói xa xăm.'},
  inst:{k:'V',h:'Nhạc cụ',p:'Tự tay chơi bầu trời.'},
  synth:{k:'Synth · Hành tinh',h:'Các hành tinh làm bộ dao động',p:'Một bộ tổng hợp âm thanh dạng mô-đun mà các bộ dao động là các hành tinh, trực tiếp từ bầu trời lúc này. Chọn đại lượng quyết định mỗi nốt và cách lên dây các nốt.'},
  gsynth:{k:'Synth · Thiên hà',h:'Chuyển sang Thiên hà',p:'Giờ các bộ dao động là các ngôi sao, sao xung và Ngân Hà đang quay. Có vật chất tối, các vòng của nó chơi chuỗi họa âm; không có, chúng chậm lại theo định luật Kepler và hợp âm chùng xuống.'},
  mxseq:{k:'Synth · Ma trận và bộ tuần tự',h:'Nối bầu trời vào âm thanh',p:'Ma trận điều biến đưa chuyển động của bầu trời tới cao độ, bộ lọc, tiếng vang và nhiều thứ khác. Trên bộ tuần tự theo bước, nhịp là của bạn, còn nốt là của bầu trời.'},
  score:{k:'Synth · Bản nhạc',h:'Viết ra trong khi chơi',p:'Âm nhạc được ghi thành nốt ngay khi vang lên, mỗi vị thần một khuông nhạc. Viết bản nhạc lưu nó thành MusicXML cho MuseScore, Sibelius hay Dorico, hoặc thành MIDI.'},
  listen:{k:'Lắng nghe',h:'Âm nhạc của bạn thành một hệ mặt trời',p:'Phát nhạc vào micrô hoặc chọn một tệp: giọng của bản nhạc thành Mặt Trời, những nốt mạnh nhất thành hành tinh, nhịp thành mặt trăng. Nó chỉ nghe trên thiết bị này.'},
  meditate:{k:'Thiền',h:'Tiếng ngân của chính Mặt Trời',p:'Mặt Trời thật sự rung, theo những dao động năm phút, ở đây được tăng tốc tới mức nghe được. Đồng hồ buổi thiền với chuông xoay, hướng dẫn hơi thở, và Hestia bên bếp lửa.'},
  ch5:{k:'VI',h:'Trên sân khấu',p:'Được làm ra để biểu diễn.'},
  stage:{k:'Bảng Sân khấu',h:'Tai nghe, PA, 5.1, ánh sáng',p:'Đầu ra cho tai nghe, loa, hệ thống PA hoặc âm thanh vòm 5.1 thực; MIDI ra để ánh sáng đi theo từng vị thần; chế độ máy chiếu; và một nút Ghi âm.'},
  langs:{k:'Ở mọi nơi',h:'Mười bốn ngôn ngữ, ngoại tuyến',p:'English · Polski · Cymraeg · Deutsch · Español · Français · Italiano · 中文 · 日本語 · Tiếng Việt · Български · Português (Brasil) · Norsk (bokmål) · Norsk (nynorsk). Cài đặt từ trình duyệt và nó chơi được không cần mạng.'},
  end:{k:'Hãy tự mình lắng nghe',h:'Nhạc của các thiên cầu',p:'newbroman.github.io/Music_of_the_Spheres'}
 }},
bg:{show:'Представяне',btn:'Представянето',title:'Самостоятелното представяне',pause:'Пауза',play:'Пусни',prev:'Назад',next:'Напред',exit:'Край на представянето',tap:'Докосни, за да пуснеш звука',youHear:'Чуваш',chapters:'Глави',opening:'Начало',
 S:{
  intro:{k:'Обиколка на приложението',h:'Музиката на сферите',p:'Истинската Слънчева система, изпята от гръцките богове и чута така, както са си я представяли тринадесет мислители и тринадесет традиции по света.'},
  idea:{k:'Най-старата идея в астрономията',h:'Планетите правят музика',p:'Две хиляди години, от Питагор до Кеплер, мислителите вярвали, че планетите създават музика, докато се движат. Това е космосът на Платон, начертан върху истинското небе над Атина тази нощ.'},
  orb:{k:'Шекспир, „Венецианският търговец“ (1596–97)',h:'„Най-малкото кълбо, което съзираш, / в движението си пее като ангел“',p:'По времето на Шекспир идеята вече е била на две хиляди години.'},
  parts:{k:'В това представяне',h:'Шест части',p:'Как небето става звук · Мислителите, от Питагор до Кеплер · Полет през хора · Планетите като група, от клуба до Бах и Глас · Инструменти за свирене · На сцената'},
  ch1:{k:'I',h:'Как небето става звук',p:'Нищо тук не е случайно: всеки глас идва от мястото, където планетите наистина са.'},
  pitch:{k:'Височина',h:'По-бързите планети пеят по-високо',p:'Височината на всяка планета следва скоростта ѝ около Слънцето: Меркурий, най-бързият, е най-високо; Нептун най-ниско. Тоновете са настроени в питагорейски отношения, строя, който са използвали древните.'},
  sun:{k:'Където стоиш',h:'Слушаш от Слънцето',p:'Силата на звука следва размера и разстоянието от теб, а всеки глас идва от истинската си посока. Тук слушаш от Слънцето, с планетите навсякъде около теб.'},
  zeus:{k:'Гласовете',h:'Всяка планета се пее от своя бог',p:'Юпитер е Зевс, бас, който пее широко „о“. Хермес е контратенор, Афродита сопрано, Гея алт, Арес тенор, Кронос бас.'},
  moons:{k:'Луни',h:'Йо, Европа и Ганимед: 1 : 2 : 4',p:'Луните пеят като деца. Трите големи луни на Юпитер обикалят в резонанс 1 : 2 : 4 и можеш да чуеш ритъма.'},
  saturn:{k:'Където стоиш',h:'Слушаш от Сатурн',p:'Премести мястото си за слушане и цялото небе се завърта около теб: Слънцето вече е далеч, а Юпитер пее наблизо.'},
  aspects:{k:'Тоналност и аспекти',h:'Зодиакът определя тоналността',p:'Зодиакалният знак на Слънцето определя тоналността. Когато две планети са в аспект, те пеят неговия интервал: опозицията октава, тригонът квинта, квадратурата кварта.'},
  year:{k:'Време',h:'Една година в секунда',p:'Ускори времето и планетите се понасят около Слънцето, а гласовете им се плъзгат, докато разстоянията им се променят.'},
  web:{k:'Как е направено',h:'Уеб страница, а не студио',p:'Всеки глас се синтезира на живо от браузъра по орбиталните данни на NASA JPL. Групата свири записани оркестрови семпли (Fluid R3, CC BY 3.0). Работи на всеки телефон или компютър, на четиринадесет езика.'},
  ch2:{k:'II',h:'Мислителите',p:'Двайсет и шест небеса за четири хиляди години: тринадесет мислители от Питагор до Кеплер и тринадесет традиции по света, от Вавилон и Египет до маите и догоните. Всеки си е представял космоса различно, затова всеки има своя рисунка и свои правила за звука.'},
  th_maya:{p:'Маите, милиони от които живеят днес в Мексико и Централна Америка, броят времето в преплетени цикли: тринайсет числа, въртящи се срещу двайсет имена на дни, правят двеста и шейсет дни. Дрезденският кодекс брои Венера, Голямата звезда, в четири станции от цикъла ѝ от петстотин осемдесет и четири дни; пет цикъла са точно осем години.',y:'Реконструкция по инструментите от маянските стенописи: дрънкалки за дните, костенурча черупка за тринайсетте числа, кожен барабан за двайсетте имена и глинена флейта за Венера, която мълчи, докато е скрита. От Чичен Ица днешната дата се отбива с чертички и точки, а флейтата следва истинската Венера.'},
  th_java:{p:'Ява води календар от преплетени седмици: петте пазарни дни, Леги, Пахинг, Пон, Ваге и Кливон, текат до седемдневната седмица, а двойката се връща едва след трийсет и пет дни. И гамеланът е изграден от цикли, като големият гонг затваря всеки от тях. Етномузиколожката Джудит Бекър чува в двете една идея: смисълът се събира там, където циклите съвпадат.',y:'Гамелан в слендро: ладранг, после календарът, изсвирен по един ден на удар, кенонгът на всеки пет дни, кемпулът на всеки седем, а големият гонг там, където съвпадат. От Джокякарта планетите свирят партии от гамелана и гонг звучи, когато две от тях се срещнат (нашето съответствие).'},
  th_sarngadeva:{p:'От двора на Ядавите в Девагири, през тринайсети век, „Океанът на музиката“ на Шарнгадева започва с космос от звук: „Почитаме нада-брахман“. Нада се издига в тялото от пъпа до устата; двайсет и две нади в сърцето дават двайсет и двете шрути, които той показва на вина с двайсет и две струни; а всяка свара има цвят, бог и континент, на който е родена.',y:'Нада, която се издига през тялото, двайсет и двете струни, дърпани една по една, и седемте свари на седемте си континента, изпети над бурдон. От Девагири всяка граха дръпва струната на своето шрути (нашето съответствие).'},
  written:{k:'Два начина да слушаш',h:'Както са го записали',p:'Само каквото казват изворите: всяка от Сирените на Платон държи един-единствен тон.'},
  athens:{k:'Два начина да слушаш',h:'Чуто от Атина',p:'Нашето тълкуване: стоиш в Атина, докато истинското небе се върти над теб, и всяко тяло пее, докато се движи.'},
  realtime:{k:'Време',h:'Реално време',p:'А в истинското си темпо небето се завърта веднъж на ден.'},
  ch3:{k:'III',h:'Полетът',p:'Прекоси Слънчевата система с кораб в 3D. Хорът е разположен около теб и се върти заедно с теб.'},
  gaia:{k:'Отпътуване',h:'В орбита с Гея',p:'Земята, а Луната пее над нея.'},
  tosat:{k:'На път',h:'Към Кронос',p:'Курс към Сатурн. Близо до планета времето се забавя, за да чуеш луните ѝ.'},
  fmoons:{k:'Луни',h:'Пее всяка луна с име',p:'Всичките 173 луни с име вече пеят, всяка по истинската си орбита: малките тихо, а обикалящите наобратно с обърната мелодия. Докосни някое тяло, за да видиш картата му с данни.'},
  cruise:{k:'В полет',h:'През хора',p:'Със слушалки или в 5.1 съраунд боговете се движат около теб, докато корабът се върти.'},
  above:{k:'Издигане',h:'Над планетите',p:'Цялата Слънчева система отдолу, всички богове пеят едновременно.'},
  spectra:{k:'Светлина',h:'Да чуеш цвета на скала',p:'Палада, астероидът на Атина. Картата ѝ съдържа данните и измерения ѝ отражателен спектър, слънчевата светлина, която връща цвят по цвят, и той звучи като акорд.'},
  deepsky:{k:'Дълбокият космос',h:'Конската глава',p:'165 мъглявини, купове и галактики са на истинските си места и в истинския си размер, от Мъглявината Орион до Плеядите. Това е Барнард 33: ярките линии на светещия зад нея газ звучат като задържани тонове.'},
  gyear:{k:'Галактичната година',h:'Около Млечния път',p:'Слънцето и съседите му обикалят Галактиката като музика: орбитата, люшкането и полюшването на всяка звезда през диска правят акорд, а звездите, уловени от бара, държат неговия такт.'},
  ch4:{k:'IV',h:'Групата',p:'Същото истинско небе сега свири като група, от клуба до балната зала и концертната зала.'},
  trance:{k:'Клуб · Транс',h:'Небето движи музиката',p:'Знакът на Слънцето определя тоналността; Зевс, Кронос и Посейдон избират акордите; Афродита пише мелодията. Когато планетите влязат в аспект, музиката нараства, после идва дропът.'},
  waltz:{k:'Бална зала · Виенски валс',h:'Оркестър',p:'Всеки стил се свири от свой вид група, на записани инструменти.'},
  tango:{k:'Бална зала · Танго',h:'Бандонеони и струнни',p:''},
  samba:{k:'Латино · Самба',h:'Сурдо, агого и китара',p:''},
  swing:{k:'Бална зала · Суинг',h:'Биг бенд',p:''},
  fandango:{k:'Фламенко · Фанданго',h:'Китара, кастанети и палмас',p:''},
  bach:{k:'Концерт · Бах',h:'Контрапункт',p:'Знакът на Афродита съчинява тема; обоят отговаря, клавесинът я обръща; нарастването става стрета, а кулминацията довежда органа.'},
  mozart:{k:'Концерт · Моцарт',h:'Осемтактов период',p:'Въпрос, който завършва на доминантата, и отговор, който се връща у дома, над албертиев бас.'},
  beethoven:{k:'Концерт · Бетовен',h:'Кратко, кратко, кратко, дълго',p:'Цяла част израства от една малка клетка: бурна тема, лирична тема и отсечени каденци.'},
  wagner:{k:'Концерт · Вагнер',h:'Лайтмотиви',p:'Всеки бог има свой мотив, който се връща преобразен, докато небето се върти, над хроматична хармония, която никога не се разрешава докрай.'},
  satie:{k:'Концерт · Сати',h:'Бавно на три',p:'Басов тон, носещ се септакорд, оскъдна низходяща мелодия, както в „Гимнопедии“.'},
  debussy:{k:'Концерт · Дебюси',h:'Плъзгащи се акорди',p:'Нонакордите се плъзгат успоредно; Луната избира гамата: цялотонова, докато расте, пентатонична, докато намалява.'},
  part:{k:'Концерт · Пярт',h:'Тинтинабули',p:'Мелодия, която върви стъпка по стъпка към централен тон, с камбанен глас, който звъни основното тризвучие.'},
  reich:{k:'Концерт · Райх',h:'Фазиране',p:'Три маримби свирят един модел, изместен според истинските ъгли на Венера и Марс, така че моделите се разминават, докато планетите се движат.'},
  glass:{k:'Концерт · Глас',h:'Адитивни арпежи',p:'Органови фигури, които растат с по един тон във всеки такт, три срещу две.'},
  holst:{k:'Концерт · Холст',h:'„Планетите“',p:'Всеки дял е част, водена от един бог: избира знакът на Слънцето или най-силният аспект. Марс марширува на пет, Юпитер носи голямата мелодия, хорът на Нептун заглъхва в далечината.'},
  hildegard:{k:'Концерт · Хилдегард',h:'Песнопение на латински',p:'Един човешки глас пее собствените думи на Хилдегард от Бинген от XII век над бурдон: дъх, скок на квинта или октава, дълги мелизми и гласове, които се присъединяват в органум при кулминацията.'},
  ravel:{k:'Концерт · Равел',h:'Зората',p:'Вода ромони във флейтите и арфата, птици се обаждат, а широка мелодия се издига от виолончелата към цигулките. Далеч безсловесен хор набъбва, докато слънцето изгрее, с тихо тремоло на тимпаните и кротали.'},
  morricone:{k:'Концерт · Мориконе',h:'Широко открито пространство',p:'В неговия маниер, без нито една негова мелодия: свирка, звънтяща китара, камшик, мъжки викове, камбанки, безсловесно сопрано и тромпет, които нарастват до една огромна кулминация.'},
  raga:{k:'Световна музика · Рага',h:'Часът на небето',p:'Часът от деня избира хиндустанска рага: бурдонът на танпурата, свободен алап на ситара, после гат с табла и бърз друт, който пада точно на сам.'},
  gamelan:{k:'Световна музика · Гамелан',h:'Бронз по двойки',p:'Явански ланчаран, гонгът затваря всеки шестнайсет удара, после енергията на балийския кебяр, луните, преплетени в котекан, и бавен явански край.'},
  mayaperc:{k:'Световна музика · Маянска перкусия',h:'Тринайсет срещу двайсет',p:'Реконструкция по инструментите, рисувани в Бонампак: костенурчени черупки в цикъл от тринайсет, барабанът в цикъл от двайсет, които се срещат едва при двеста и шейсет, а частите следват станциите на Венера. Не е оцеляла маянска музика в запис.'},
  soul:{k:'Поп · Соул и госпъл',h:'Зов и отговор',p:'Афродита зове, хорът отговаря, хамъндът набъбва. Стихията на Луната може да смесва фънк, соул и диско.'},
  dub:{k:'Поп · Дъб',h:'На миксерния пулт',p:'Уан-дроп риддим, разглобен на части: римшотът и скънкът, хвърлени в лентово ехо и пружинен ревърб, изчезвания, сирена при аспектите.'},
  modal:{k:'Авангард и джаз · Модален джаз',h:'Импровизация от лада',p:'Тромпет със сурдинка и тенор саксофон се редуват в сола над четки, райд чинел и уокинг бас; стихията на Луната избира лада.'},
  moondog:{k:'Авангард и джаз · Мундог',h:'Змийско време',p:'Поклащащо се на пет, после на седем, и строг канон: флейта, обой, клавесин и цигулка влизат през два такта с тема от знака на Афродита.'},
  prog:{k:'Авангард и джаз · Прогресив рок',h:'Размери от орбитите',p:'Седем, пет, девет или единадесет осмини, избрани от орбиталното отношение на планетите в аспект; мелотрон, хамънд и муг в унисон с баса.'},
  industrial:{k:'Авангард и джаз · Индъстриъл',h:'Машини и гласове',p:'Метален лист вместо малък барабан, лентови цикли в 1 : 2 : 4 на луните, изкривен бурдон и Арес, който изговаря имената на боговете през кръгов модулатор.'},
  ambient:{k:'Авангард и джаз · Амбиънт',h:'Изгубени в ехото',p:'Мъгливи дъб техно акорди в дълго лентово ехо, дъжд в шума, пулс през стена, далечни гласове.'},
  inst:{k:'V',h:'Инструменти',p:'Свири небето сам.'},
  synth:{k:'Синтезатор · Планети',h:'Планетите като осцилатори',p:'Модулен синтезатор, чиито осцилатори са планетите, на живо от небето в този миг. Избери коя величина задава всеки тон и как се настройват тоновете.'},
  gsynth:{k:'Синтезатор · Галактика',h:'Превключи на Галактиката',p:'Сега осцилаторите са звезди, пулсари и въртящият се Млечен път. С тъмна материя пръстените му свирят хармоничния ред; без нея те се забавят по закона на Кеплер и акордът провисва.'},
  mxseq:{k:'Синтезатор · Матрица и секвенсер',h:'Свържи небето със звука',p:'Модулационната матрица насочва движенията на небето към височината, филтъра, ехото и още. На стъпковия секвенсер ритъмът е твой, а тоновете са на небето.'},
  score:{k:'Синтезатор · Партитура',h:'Записана, докато свири',p:'Музиката се записва в ноти, докато звучи, по един петолиний на бог. „Запиши партитура“ я запазва като MusicXML за MuseScore, Sibelius или Dorico или като MIDI.'},
  listen:{k:'Слушай',h:'Твоята музика като слънчева система',p:'Пусни музика на микрофона или избери файл: тоналността ѝ става Слънцето, най-силните ѝ тонове стават планетите, а ритъмът ѝ – луните. Слуша само на това устройство.'},
  meditate:{k:'Медитация',h:'Бученето на самото Слънце',p:'Слънцето наистина трепти, в петминутни осцилации, тук ускорени до чуваемост. Таймер за сесия с пееща купа, водач за дишането и Хестия при огнището.'},
  ch5:{k:'VI',h:'На сцената',p:'Създадено за изпълнение.'},
  stage:{k:'Панелът „Сцена“',h:'Слушалки, озвучаване, 5.1, светлини',p:'Изход за слушалки, тонколони, озвучителна система или истински 5.1 съраунд; MIDI изход, за да следват светлините всеки бог; изглед за проектор; и бутон „Запис“.'},
  langs:{k:'Навсякъде',h:'Четиринадесет езика, офлайн',p:'English · Polski · Cymraeg · Deutsch · Español · Français · Italiano · 中文 · 日本語 · Tiếng Việt · Български · Português (Brasil) · Norsk (bokmål) · Norsk (nynorsk). Инсталирай го от браузъра и ще свири и без сигнал.'},
  end:{k:'Чуй сам',h:'Музиката на сферите',p:'newbroman.github.io/Music_of_the_Spheres'}
 }},
pt:{show:'Apresentação',btn:'A apresentação',title:'A apresentação automática',pause:'Pausar',play:'Tocar',prev:'Anterior',next:'Próxima',exit:'Encerrar a apresentação',tap:'Toque para ligar o som',youHear:'Você ouve',chapters:'Capítulos',opening:'Abertura',
 S:{
  intro:{k:'Um passeio pelo app',h:'A Música das Esferas',p:'O sistema solar real, cantado pelos deuses gregos e ouvido como treze pensadores e treze tradições do mundo o imaginaram.'},
  idea:{k:'A ideia mais antiga da astronomia',h:'Os planetas fazem música',p:'Durante dois mil anos, de Pitágoras a Kepler, os pensadores acreditaram que os planetas faziam música ao se mover. Este é o cosmos de Platão, desenhado sobre o céu real de Atenas esta noite.'},
  orb:{k:'Shakespeare, O Mercador de Veneza (1596–97)',h:'“Não há o menor orbe que contemplas / que em seu movimento não cante como um anjo”',p:'Na época de Shakespeare, a ideia já tinha dois mil anos.'},
  parts:{k:'Nesta apresentação',h:'Seis movimentos',p:'Como o céu se torna som · Os pensadores, de Pitágoras a Kepler · Um voo pelo coro · Os planetas como banda, do clube a Bach e Glass · Instrumentos para tocar · No palco'},
  ch1:{k:'I',h:'Como o céu se torna som',p:'Nada aqui é aleatório: cada voz vem de onde os planetas realmente estão.'},
  pitch:{k:'Altura',h:'Planetas mais rápidos cantam mais agudo',p:'A altura de cada planeta acompanha sua velocidade ao redor do Sol: Mercúrio, o mais rápido, é o mais agudo; Netuno, o mais grave. As notas são afinadas em razões pitagóricas, a afinação que os antigos usavam.'},
  sun:{k:'Onde você está',h:'Ouvindo do Sol',p:'A intensidade acompanha o tamanho e a distância até você, e cada voz vem da sua direção real. Aqui você ouve do Sol, com os planetas ao seu redor.'},
  zeus:{k:'As vozes',h:'Cada planeta é cantado pelo seu deus',p:'Júpiter é Zeus, um baixo cantando um “ó” amplo. Hermes é contratenor, Afrodite soprano, Gaia contralto, Ares tenor, Cronos baixo.'},
  moons:{k:'Luas',h:'Io, Europa e Ganimedes: 1 : 2 : 4',p:'As luas cantam como crianças. As três grandes luas de Júpiter orbitam em ressonância 1 : 2 : 4, e dá para ouvir o ritmo.'},
  saturn:{k:'Onde você está',h:'Ouvindo de Saturno',p:'Mude seu posto de escuta e o céu inteiro gira ao seu redor: o Sol agora está longe, e Júpiter canta bem perto.'},
  aspects:{k:'Tonalidade e aspectos',h:'O zodíaco define a tonalidade',p:'O signo do zodíaco em que está o Sol define a tonalidade. Quando dois planetas estão em aspecto, cantam o seu intervalo: oposição uma oitava, trígono uma quinta, quadratura uma quarta.'},
  year:{k:'Tempo',h:'Um ano por segundo',p:'Acelere o tempo e os planetas correm ao redor do Sol, com as vozes deslizando à medida que suas distâncias mudam.'},
  web:{k:'Como é feito',h:'Uma página da web, não um estúdio',p:'Cada voz é sintetizada ao vivo pelo navegador a partir dos dados orbitais do NASA JPL. A banda toca samples orquestrais gravados (Fluid R3, CC BY 3.0). Funciona em qualquer celular ou computador, em catorze idiomas.'},
  ch2:{k:'II',h:'Os pensadores',p:'Vinte e seis céus ao longo de quatro mil anos: treze pensadores, de Pitágoras a Kepler, e treze tradições do mundo, da Babilônia e do Egito aos maias e aos dogons. Cada um imaginou o cosmos de um jeito diferente, por isso cada um tem seu próprio desenho e suas próprias regras para o som.'},
  th_maya:{p:'Os maias, milhões dos quais vivem hoje no México e na América Central, mediam o tempo em contagens entrelaçadas: treze números girando contra vinte nomes de dias fazem duzentos e sessenta dias. O Códice de Dresden conta Vênus, a Grande Estrela, em quatro estações de seu ciclo de quinhentos e oitenta e quatro dias; cinco ciclos são exatamente oito anos.',y:'Uma reconstrução a partir dos instrumentos dos murais maias: chocalhos para os dias, um casco de tartaruga para os treze números, um tambor de couro para os vinte nomes e uma flauta de barro para Vênus, calada enquanto está oculta. De Chichén Itzá, a data de hoje é tocada em barras e pontos, e a flauta segue a Vênus real.'},
  th_java:{p:'Java mantém um calendário de semanas entrelaçadas: os cinco dias de feira, Legi, Pahing, Pon, Wage e Kliwon, correm ao lado da semana de sete dias, e o par só volta depois de trinta e cinco dias. O gamelan também é feito de ciclos, e o grande gong fecha cada um deles. A etnomusicóloga Judith Becker ouviu os dois como uma só ideia: o sentido se reúne onde os ciclos coincidem.',y:'Um gamelan em sléndro: um ladrang, depois o calendário tocado um dia por batida, o kenong a cada cinco dias, o kempul a cada sete e o grande gong onde coincidem. De Yogyakarta, os planetas tocam partes do gamelan, e um gong soa quando dois deles se encontram (nossa correspondência).'},
  th_sarngadeva:{p:'Da corte dos Yādava em Devagiri, no século treze, o “Oceano da música” de Śārṅgadeva abre com um cosmo de som: “adoramos o nāda-brahman”. O nāda sobe pelo corpo do umbigo à boca; vinte e duas nāḍīs no coração dão as vinte e duas śrutis, que ele mostra numa vīṇā de vinte e duas cordas; e cada svara tem uma cor, um deus e o continente onde nasceu.',y:'O nāda subindo pelo corpo, as vinte e duas cordas tocadas uma a uma e os sete svaras em seus sete continentes, cantados sobre um bordão. De Devagiri, cada graha dedilha a corda de sua śruti (nossa correspondência).'},
  written:{k:'Duas maneiras de ouvir',h:'Como eles escreveram',p:'Só o que as fontes dizem: as Sereias de Platão sustentam cada uma uma única nota.'},
  athens:{k:'Duas maneiras de ouvir',h:'Ouvido de Atenas',p:'Nossa interpretação: você está em Atenas enquanto o céu real gira acima, e cada corpo canta à medida que se move.'},
  realtime:{k:'Tempo',h:'Tempo real',p:'E no seu ritmo verdadeiro, o céu dá uma volta por dia.'},
  ch3:{k:'III',h:'O voo',p:'Pilote uma nave pelo sistema solar em 3D. O coro fica ao seu redor e gira com você.'},
  gaia:{k:'Partida',h:'Em órbita com Gaia',p:'A Terra, com a Lua cantando acima dela.'},
  tosat:{k:'Viagem',h:'Rumo a Cronos',p:'Traçando rota para Saturno. Perto de um planeta, o tempo desacelera para que você ouça suas luas.'},
  fmoons:{k:'Luas',h:'Toda lua com nome canta',p:'As 173 luas com nome agora cantam, cada uma em sua órbita real: as pequenas baixinho, e as que giram ao contrário com a melodia invertida. Toque em qualquer corpo para ver o cartão com seus dados.'},
  cruise:{k:'Em cruzeiro',h:'Através do coro',p:'Com fones de ouvido, ou em som surround 5.1, os deuses se movem ao seu redor quando a nave gira.'},
  above:{k:'Subindo',h:'Acima dos planetas',p:'O sistema solar inteiro lá embaixo, todos os deuses cantando ao mesmo tempo.'},
  spectra:{k:'Luz',h:'Ouvir a cor de uma rocha',p:'Palas, o asteroide de Atena. O cartão traz seus dados e seu espectro de refletância medido, a luz do Sol que ele devolve cor por cor, tocado como um acorde.'},
  deepsky:{k:'O céu profundo',h:'A Cabeça de Cavalo',p:'165 nebulosas, aglomerados e galáxias estão em seus lugares e tamanhos reais, da Nebulosa de Órion às Plêiades. Esta é Barnard 33: as linhas brilhantes do gás que brilha atrás dela soam como notas sustentadas.'},
  gyear:{k:'O ano galáctico',h:'Ao redor da Via Láctea',p:'O Sol e suas vizinhas dão a volta na Galáxia como música: a órbita, o vaivém e a oscilação de cada estrela pelo disco formam um acorde, e as estrelas presas pela barra seguem seu compasso.'},
  ch4:{k:'IV',h:'A banda',p:'O mesmo céu real agora toca como banda, do clube ao salão de baile e à sala de concertos.'},
  trance:{k:'Clube · Trance',h:'O céu conduz a música',p:'O signo do Sol define a tonalidade; Zeus, Cronos e Poseidon escolhem os acordes; Afrodite escreve a melodia. Quando os planetas entram em aspecto, a música cresce e depois vem o drop.'},
  waltz:{k:'Salão · Valsa vienense',h:'Uma orquestra',p:'Cada estilo é tocado pelo seu próprio tipo de banda, com instrumentos gravados.'},
  tango:{k:'Salão · Tango',h:'Bandoneóns e cordas',p:''},
  samba:{k:'Latinos · Samba',h:'Surdo, agogô e violão',p:''},
  swing:{k:'Salão · Swing',h:'Uma big band',p:''},
  fandango:{k:'Flamenco · Fandango',h:'Violão, castanholas e palmas',p:''},
  bach:{k:'Concerto · Bach',h:'Contraponto',p:'O signo de Afrodite compõe um sujeito; o oboé responde, o cravo o inverte; uma subida se torna um stretto, e o clímax traz o órgão.'},
  mozart:{k:'Concerto · Mozart',h:'Um período de oito compassos',p:'Uma pergunta que termina na dominante, uma resposta que volta para casa, sobre um baixo de Alberti.'},
  beethoven:{k:'Concerto · Beethoven',h:'Curta, curta, curta, longa',p:'Um movimento inteiro nasce de uma única célula pequena: um tema tempestuoso, outro lírico e cadências marteladas.'},
  wagner:{k:'Concerto · Wagner',h:'Leitmotivs',p:'Cada deus tem seu próprio motivo, que volta transformado enquanto o céu gira, sobre uma harmonia cromática que nunca se resolve de todo.'},
  satie:{k:'Concerto · Satie',h:'Um três lento',p:'Uma nota no baixo, um acorde de sétima flutuante, uma melodia descendente e esparsa, como nas Gymnopédies.'},
  debussy:{k:'Concerto · Debussy',h:'Acordes que deslizam',p:'Acordes de nona deslizam em paralelo; a Lua escolhe a escala, de tons inteiros enquanto cresce, pentatônica enquanto mingua.'},
  part:{k:'Concerto · Pärt',h:'Tintinnabuli',p:'Uma melodia que caminha passo a passo rumo a uma nota central, com uma voz de sino soando a tríade da tônica.'},
  reich:{k:'Concerto · Reich',h:'Defasagem',p:'Três marimbas tocam um mesmo padrão, deslocado pelos ângulos reais de Vênus e Marte, de modo que os padrões se separam à medida que os planetas se movem.'},
  glass:{k:'Concerto · Glass',h:'Arpejos aditivos',p:'Figuras de órgão que crescem uma nota a cada compasso, três contra dois.'},
  holst:{k:'Concerto · Holst',h:'Os Planetas',p:'Cada seção é um movimento conduzido por um deus: escolhe o signo do Sol ou o aspecto mais forte. Marte marcha em cinco, Júpiter traz o grande tema, o coro de Netuno se esvai.'},
  hildegard:{k:'Concerto · Hildegarda',h:'Canto em latim',p:'Uma voz humana canta as próprias palavras de Hildegarda de Bingen, do século XII, sobre um bordão: uma respiração, um salto de quinta ou de oitava, longos melismas, e no clímax vozes que se juntam em organum.'},
  ravel:{k:'Concerto · Ravel',h:'O amanhecer',p:'A água murmura nas flautas e na harpa, pássaros cantam, e uma melodia ampla sobe dos violoncelos aos violinos. Ao longe, um coro sem palavras cresce até o sol nascer, com um rufar suave de tímpanos e crotales.'},
  morricone:{k:'Concerto · Morricone',h:'Um espaço aberto',p:'À sua maneira, sem nenhuma de suas melodias: um assobio, uma guitarra vibrante, um chicote, homens gritando, sinos, uma soprano sem palavras e um trompete, crescendo até um clímax enorme.'},
  raga:{k:'Músicas do mundo · Rāga',h:'A hora do céu',p:'A hora do dia escolhe um rāga hindustani: o bordão da tanpura, um ālāp livre na cítara, depois um gat com tabla e um drut rápido que cai no sam.'},
  gamelan:{k:'Músicas do mundo · Gamelan',h:'Bronzes em pares',p:'Um lancaran javanês, o gong fechando a cada dezesseis batidas, depois a energia do kebyar balinês, as luas entrelaçadas em kotekan e um final lento javanês.'},
  mayaperc:{k:'Músicas do mundo · Percussão maia',h:'Treze contra vinte',p:'Uma reconstrução a partir dos instrumentos pintados em Bonampak: cascos de tartaruga num ciclo de treze, o tambor num de vinte, que só se encontram em duzentos e sessenta, com as seções segundo as estações de Vênus. Nenhuma música maia sobreviveu em notação.'},
  soul:{k:'Pop · Soul e gospel',h:'Chamada e resposta',p:'Afrodite chama, o coro responde, o Hammond cresce. O elemento da Lua pode misturar funk, soul e disco.'},
  dub:{k:'Pop · Dub',h:'Na mesa de mixagem',p:'Um riddim one-drop desmontado: o aro da caixa e o skank lançados no eco de fita e no reverb de mola, cortes, uma sirene nos aspectos.'},
  modal:{k:'Vanguarda e jazz · Jazz modal',h:'Improvisado sobre o modo',p:'Trompete com surdina e saxofone tenor revezam-se nos solos sobre vassourinhas, prato de condução e um walking bass; o elemento da Lua escolhe o modo.'},
  moondog:{k:'Vanguarda e jazz · Moondog',h:'Snaketime',p:'Um cinco gingado, depois um sete, e um cânone estrito: flauta, oboé, cravo e violino entram com dois compassos de distância num tema do signo de Afrodite.'},
  prog:{k:'Vanguarda e jazz · Rock progressivo',h:'Compassos vindos das órbitas',p:'Sete, cinco, nove ou onze colcheias, escolhidas pela razão orbital dos planetas em aspecto; Mellotron, Hammond e um Moog em uníssono com o baixo.'},
  industrial:{k:'Vanguarda e jazz · Industrial',h:'Máquinas e vozes',p:'Uma chapa de metal como caixa, loops de fita no 1 : 2 : 4 das luas, um bordão distorcido e Ares dizendo os nomes dos deuses por um modulador em anel.'},
  ambient:{k:'Vanguarda e jazz · Ambient à deriva',h:'Perdido no eco',p:'Acordes nebulosos de dub techno num longo eco de fita, chuva no chiado, uma pulsação através da parede, vozes ao longe.'},
  inst:{k:'V',h:'Instrumentos',p:'Toque o céu você mesmo.'},
  synth:{k:'Sintetizador · Planetas',h:'Os planetas como osciladores',p:'Um sintetizador modular cujos osciladores são os planetas, ao vivo a partir do céu deste momento. Escolha qual grandeza define cada nota e como as notas são afinadas.'},
  gsynth:{k:'Sintetizador · Galáxia',h:'Mude para a Galáxia',p:'Agora os osciladores são estrelas, pulsares e a Via Láctea girando. Com matéria escura, seus anéis tocam a série harmônica; sem ela, desaceleram pela lei de Kepler e o acorde afunda.'},
  mxseq:{k:'Sintetizador · Matriz e sequenciador',h:'Ligue o céu ao som',p:'A matriz de modulação leva os movimentos do céu à altura, ao filtro, ao eco e mais. No sequenciador de passos, o ritmo é seu e as notas são do céu.'},
  score:{k:'Sintetizador · Partitura',h:'Escrita enquanto toca',p:'A música é escrita em notação enquanto toca, uma pauta por deus. Escrever partitura a salva como MusicXML para MuseScore, Sibelius ou Dorico, ou como MIDI.'},
  listen:{k:'Ouvir',h:'Sua música como sistema solar',p:'Toque música para o microfone ou escolha um arquivo: a tonalidade vira o Sol, as notas mais fortes viram planetas, a batida vira luas. Ele só ouve neste aparelho.'},
  meditate:{k:'Meditar',h:'O zumbido do próprio Sol',p:'O Sol vibra de verdade, em oscilações de cinco minutos, aqui aceleradas até ficarem audíveis. Um timer de sessão com tigela cantante, um guia de respiração e Héstia junto à lareira.'},
  ch5:{k:'VI',h:'No palco',p:'Feito para apresentações ao vivo.'},
  stage:{k:'O painel Palco',h:'Fones, PA, 5.1, luzes',p:'Saída para fones de ouvido, alto-falantes, um PA ou surround 5.1 de verdade; saída MIDI para que as luzes sigam cada deus; modo projetor; e um botão Gravar.'},
  langs:{k:'Em toda parte',h:'Catorze idiomas, offline',p:'English · Polski · Cymraeg · Deutsch · Español · Français · Italiano · 中文 · 日本語 · Tiếng Việt · Български · Português (Brasil) · Norsk (bokmål) · Norsk (nynorsk). Instale pelo navegador e ele toca mesmo sem sinal.'},
  end:{k:'Ouça você mesmo',h:'A Música das Esferas',p:'newbroman.github.io/Music_of_the_Spheres'}
 }},nn:{show:'Framsyning',btn:'Foredraget',title:'Den sjølvgåande framsyninga',pause:'Pause',play:'Spel',prev:'Førre',next:'Neste',exit:'Avslutt framsyninga',tap:'Trykk for å starte lyden',youHear:'Du høyrer',chapters:'Kapittel',opening:'Opning',
 S:{
  intro:{k:'Ei omvising i appen',h:'Musikken til sfærane',p:'Det verkelege solsystemet, sunge av dei greske gudane, og høyrt slik tretten tenkjarar og tretten tradisjonar frå heile verda såg det for seg.'},
  idea:{k:'Den eldste ideen i astronomien',h:'Planetane lagar musikk',p:'I to tusen år, frå Pytagoras til Kepler, trudde tenkjarar at planetane laga musikk medan dei rørte seg. Dette er kosmos til Platon, teikna over den verkelege himmelen over Athen i kveld.'},
  orb:{k:'Shakespeare, Kjøpmannen i Venezia (1596–97)',h:'«Ikkje den minste sfære du ser / som ikkje syng i gangen sin som ein engel»',p:'På Shakespeares tid var tanken allereie to tusen år gammal.'},
  parts:{k:'I denne framsyninga',h:'Seks satsar',p:'Korleis himmelen blir til lyd · Tenkjarane, frå Pytagoras til Kepler · Ei flukt gjennom koret · Planetane som band, frå klubben til Bach og Glass · Instrument å spele på · På scenen'},
  ch1:{k:'I',h:'Korleis himmelen blir til lyd',p:'Ingenting her er tilfeldig: kvar stemme kjem frå der planetane verkeleg står.'},
  pitch:{k:'Tonehøgd',h:'Raskare planetar syng høgare',p:'Tonehøgda til kvar planet følgjer farten rundt Sola: Merkur, den raskaste, er høgast; Neptun lågast. Tonane er stemde i pytagoreiske forhold, stemminga dei gamle brukte.'},
  sun:{k:'Der du står',h:'Å lytte frå Sola',p:'Lydstyrken følgjer storleiken og avstanden frå deg, og kvar stemme kjem frå den verkelege retninga si. Her lyttar du frå Sola, med planetane rundt deg på alle kantar.'},
  zeus:{k:'Stemmene',h:'Kvar planet blir sungen av guden sin',p:'Jupiter er Zevs, ein bass som syng ei brei «å». Hermes er ein kontratenor, Afrodite ein sopran, Gaia ein alt, Ares ein tenor, Kronos ein bass.'},
  moons:{k:'Månar',h:'Io, Europa og Ganymedes: 1 : 2 : 4',p:'Månane syng som born. Dei tre store månane til Jupiter går i ein 1 : 2 : 4-resonans, og du kan høyre rytmen.'},
  saturn:{k:'Der du står',h:'Å lytte frå Saturn',p:'Flytt lyttarposten din, så vrir heile himmelen seg rundt deg: Sola er no langt unna, og Jupiter syng tett på.'},
  aspects:{k:'Toneart og aspekt',h:'Dyrekrinsen bestemmer tonearten',p:'Teiknet til Sola i dyrekrinsen bestemmer tonearten. Når to planetar står i eit aspekt, syng dei intervallet: opposisjon ein oktav, trigon ein kvint, kvadratur ein kvart.'},
  year:{k:'Tid',h:'Eit år i sekundet',p:'Skru opp tempoet på tida, så susar planetane rundt Sola, og stemmene glir etter kvart som avstandene endrar seg.'},
  web:{k:'Slik er han laga',h:'Ei nettside, ikkje eit studio',p:'Kvar stemme blir syntetisert live av nettlesaren ut frå banedata frå NASA JPL. Bandet spelar innspelte orkestersamplar (Fluid R3, CC BY 3.0). Det går på alle telefonar og datamaskiner, på fjorten språk.'},
  ch2:{k:'II',h:'Tenkjarane',p:'Tjueseks himlar gjennom fire tusen år: tretten tenkjarar frå Pythagoras til Kepler, og tretten tradisjonar frå heile verda, frå Babylon og Egypt til mayaene og dogonane. Kvar av dei såg for seg kosmos på sin måte, så kvar har si eiga teikning og sine eigne reglar for lyd.'},
  th_maya:{p:'Mayaene, av dei millionar som lever i Mexico og Mellom-Amerika i dag, heldt tida i samanvevde teljingar: tretten tal som vender mot tjue dagsnamn gir to hundre og seksti dagar. Dresden-kodeksen tel Venus, den store stjerna, i fire stasjonar av syklusen på fem hundre og åttifire dagar; fem syklusar blir nøyaktig åtte år.',y:'Ein rekonstruksjon ut frå instrumenta i veggmåleria til mayaene: raslar for dagane, eit skjelpaddeskall for dei tretten tala, ei skinntromme for dei tjue namna og ei leirfløyte for Venus, taus medan ho er skjult. Frå Chichén Itzá blir datoen i dag slått i strekar og prikkar, og fløyta følgjer den verkelege Venus.'},
  th_java:{p:'Java har ein kalender med samanvevde veker: dei fem marknadsdagane, Legi, Pahing, Pon, Wage og Kliwon, går ved sida av sjudagarsveka, og paret kjem attende først etter trettifem dagar. Gamelanen er òg laga av syklusar, og den store gongen avsluttar kvar av dei. Etnomusikologen Judith Becker høyrde dei to som éi idé: meining samlar seg der syklusane fell saman.',y:'Ein gamelan i sléndro: ein ladrang, deretter kalenderen spelt ein dag per slag, med kenong som avsluttar kvar femte dag, kempul kvar sjuande og den store gongen der dei fell saman. Frå Yogyakarta spelar planetane gamelanstemmer, og ein gong klingar når to av dei møtest (vår tilordning).'},
  th_sarngadeva:{p:'Frå Yādava-hoffet i Devagiri, på trettenhundretalet, opnar Musikkens hav av Śārṅgadeva med eit kosmos av lyd: «vi tilber nāda-brahman». Nāda stig i kroppen frå navlen til munnen; tjueto nāḍī i hjartet gir dei tjueto śrutiane, som han viser på ei vīṇā med tjueto strenger; og kvar svara har ein farge, ein gud og eit kontinent der ho vart fødd.',y:'Nāda som stig gjennom kroppen, dei tjueto strengene plukka éin etter éin, og dei sju svaraane på dei sju kontinenta sine, sungne over ein bordun. Frå Devagiri plukkar kvar graha strengen til śrutien sin (vår tilordning).'},
  written:{k:'To måtar å lytte på',h:'Slik dei skreiv det',p:'Berre det kjeldene seier: sirenene til Platon held kvar éin einskild tone.'},
  athens:{k:'To måtar å lytte på',h:'Høyrt frå Athen',p:'Vår tolking: du står i Athen medan den verkelege himmelen dreiar seg over deg, og kvart legeme syng medan det rører seg.'},
  realtime:{k:'Tid',h:'Sanntid',p:'Og i sitt sanne tempo dreiar himmelen seg éin gong i døgnet.'},
  ch3:{k:'III',h:'Flukta',p:'Ta eit skip gjennom solsystemet i 3D. Koret står rundt deg og dreiar seg med deg.'},
  gaia:{k:'Avreise',h:'I bane med Gaia',p:'Jorda, med Månen som syng over henne.'},
  tosat:{k:'På reise',h:'Til Kronos',p:'Kursen blir sett mot Saturn. Nær ein planet går tida saktare, så du kan høyre månane.'},
  fmoons:{k:'Månar',h:'Kvar måne med namn syng',p:'Alle 173 månane med namn syng no, kvar i si verkelege bane: dei små stille, dei som går baklengs med melodien opp ned. Trykk på eit kva som helst legeme for kortet og fakta om det.'},
  cruise:{k:'Cruising',h:'Gjennom koret',p:'På hovudtelefonar, eller i 5.1-surround, rører gudane seg rundt deg medan skipet dreiar.'},
  above:{k:'Stiging',h:'Over planetane',p:'Heile solsystemet under deg, kvar gud syng på éin gong.'},
  spectra:{k:'Lys',h:'Høyr fargen på ein stein',p:'Pallas, asteroiden til Athene. Kortet viser fakta om han og det målte refleksjonsspekteret, sollyset han gir attende farge for farge, som blir spelt som ein akkord.'},
  deepsky:{k:'Djupt rom',h:'Hestehovudtåka',p:'165 tåker, hopar og galaksar står på sine verkelege stader og i sine verkelege storleikar, frå Oriontåka til Plejadane. Dette er Barnard 33: dei lyse linjene frå gassen som glør bak han, blir haldne som tonar.'},
  gyear:{k:'Det galaktiske året',h:'Rundt Mjølkevegen',p:'Sola og naboane hennar går i bane rundt galaksen som musikk: banen til kvar stjerne, svingen og vuggen gjennom skiva blir ein akkord, og stjerner som er fanga av stonga held takta.'},
  ch4:{k:'IV',h:'Bandet',p:'Den same verkelege himmelen spelar no som eit band, frå klubben til ballsalen og konsertsalen.'},
  trance:{k:'Klubb · Trance',h:'Himmelen driv musikken',p:'Teiknet til Sola bestemmer tonearten; Zevs, Kronos og Poseidon vel akkordane; Afrodite skriv melodien. Når planetane kjem i aspekt, byggjer musikken seg opp og så kjem dropet.'},
  waltz:{k:'Ballsal · Wienarvals',h:'Eit orkester',p:'Kvar stil blir spelt av sin eigen type band, på innspelte instrument.'},
  tango:{k:'Ballsal · Tango',h:'Bandoneon og strykarar',p:''},
  samba:{k:'Latin · Samba',h:'Surdo, agogô og gitar',p:''},
  swing:{k:'Ballsal · Swing',h:'Eit storband',p:''},
  fandango:{k:'Flamenco · Fandango',h:'Gitar, kastanjettar og palmas',p:''},
  bach:{k:'Konsert · Bach',h:'Kontrapunkt',p:'Teiknet til Afrodite komponerer eit tema; oboen svarar, cembaloen speglvender det; ei oppbygging blir til ein stretto, og klimakset bringer inn orgelet.'},
  mozart:{k:'Konsert · Mozart',h:'Ein periode på åtte taktar',p:'Eit spørsmål som endar på dominanten, eit svar som kjem heim, over ein albertibass.'},
  beethoven:{k:'Konsert · Beethoven',h:'Kort, kort, kort, lang',p:'Ein heil sats veks frå éin liten celle: eit stormfullt tema, eit lyrisk og hamrande kadensar.'},
  wagner:{k:'Konsert · Wagner',h:'Leiemotiv',p:'Kvar gud har sitt eige motiv, som vender attende forvandla medan himmelen dreiar seg, over kromatisk harmoni som aldri heilt løyser seg opp.'},
  satie:{k:'Konsert · Satie',h:'Ein langsam tretakt',p:'Ein basstone, ein svevande septimakkord, ei spinkel fallande melodi, som i Gymnopédiene.'},
  debussy:{k:'Konsert · Debussy',h:'Glidande akkordar',p:'Nonakkordar glir parallelt; Månen vel skalaen, heiltone medan ho veks, pentatonisk medan ho minkar.'},
  part:{k:'Konsert · Pärt',h:'Tintinnabuli',p:'Ei melodi som rører seg trinnvis mot ein sentral tone, med ei klokkestemme som ringer heimetrekklangen.'},
  reich:{k:'Konsert · Reich',h:'Faseforskyving',p:'Tre marimbaer spelar eitt mønster, forskove etter dei verkelege vinklane mellom Venus og Mars, så mønstra glir frå kvarandre medan planetane rører seg.'},
  glass:{k:'Konsert · Glass',h:'Additive arpeggio',p:'Orgelfigurar som veks med éin tone for kvar takt, tre mot to.'},
  holst:{k:'Konsert · Holst',h:'Planetane',p:'Kvar del er ein sats leidd av éin gud: Teiknet til Sola eller det sterkaste aspektet vel. Mars marsjerer i fem, Jupiter bringer den store melodien, koret til Neptun forsvinn i det fjerne.'},
  hildegard:{k:'Konsert · Hildegard',h:'Song på latin',p:'Éi menneskestemme syng Hildegard av Bingens eigne ord frå det tolvte hundreåret over ein bordun: eit andedrag, eit sprang på ein kvint eller ein oktav, lange melismar, og stemmer som sluttar seg til i organum i klimakset.'},
  ravel:{k:'Konsert · Ravel',h:'Dagrenninga',p:'Vatn sildrar i fløytene og harpa, fuglar kallar, og ei brei melodi stig frå cellane til fiolinane. Langt borte svulmar eit kor utan ord til sola er oppe, med ein myk pauketremolo og crotales.'},
  morricone:{k:'Konsert · Morricone',h:'Eit ope landskap',p:'I hans manér, utan ei einaste av melodiane hans: ei plystring, ei klingande gitar, ein pisk, menn som ropar, klokkespel, ein sopran utan ord og ein trompet, som byggjer seg opp til eitt veldig klimaks.'},
  raga:{k:'Verda · Rāga',h:'Timen til himmelen',p:'Tida på døgnet vel ein hindustani rāga: bordunen til tanpuraen, ein ālāp utan fast takt på sitar, så ein gat med tabla og ein rask drut som landar på sam.'},
  gamelan:{k:'Verda · Gamelan',h:'Bronse i par',p:'Ein javanesisk lancaran, gongen som avsluttar kvar sekstande slag, så energien i balinesisk kebyar, månane som blir vevde saman i kotekan, og ei langsam javanesisk avslutning.'},
  mayaperc:{k:'Verda · Mayaslagverk',h:'Tretten mot tjue',p:'Ein rekonstruksjon ut frå instrumenta måla i Bonampak: skjelpaddeskall i ein syklus på tretten, trommen på tjue, som møtest først ved to hundre og seksti, med delar forma av stasjonane til Venus. Ingen mayamusikk er bevart i notasjon.'},
  soul:{k:'Pop · Soul og gospel',h:'Kall og svar',p:'Afrodite ropar, koret svarar, Hammondorgelet svulmar. Elementet til Månen kan blande funk, soul og disco.'},
  dub:{k:'Pop · Dub',h:'Ved miksebordet',p:'Ein one drop-riddim riven frå kvarandre: rim shot og skank kasta inn i båndekko og fjørromklang, drop-outs, ei sirene ved aspekta.'},
  modal:{k:'Avantgarde og jazz · Modal jazz',h:'Improvisert ut frå modusen',p:'Dempa trompet og tenorsaksofon vekslar på å ta solo over koster, ride og ein walking bass; elementet til Månen vel modusen.'},
  moondog:{k:'Avantgarde og jazz · Moondog',h:'Snaketime',p:'Ei lunkande fem, så sju, og ein streng kanon: fløyte, obo, cembalo og fiolin kjem inn med to taktars mellomrom på eit tema frå teiknet til Afrodite.'},
  prog:{k:'Avantgarde og jazz · Prog rock',h:'Taktartar frå banane',p:'Sju, fem, ni eller elleve åttedelar, valde etter baneforholdet mellom planetane i aspekt; mellotron, Hammond og ein Moog i unison med bassen.'},
  industrial:{k:'Avantgarde og jazz · Industrial',h:'Maskinar og stemmer',p:'Ei metallplate som skarptromme, båndsløyfer i 1 : 2 : 4 til månane, ein forvrengd bordun, og Ares som seier namna på gudane gjennom ein ringmodulator.'},
  ambient:{k:'Avantgarde og jazz · Ambient drift',h:'Fortapt i ekkoet',p:'Disige dub-techno-akkordar i eit langt båndekko, regn i susinga, ein puls gjennom ein vegg, stemmer langt unna.'},
  inst:{k:'V',h:'Instrument',p:'Spel på himmelen sjølv.'},
  synth:{k:'Synth · Planetar',h:'Planetane som oscillatorar',p:'Ein modulær synthesizer der oscillatorane er planetane, direkte frå himmelen akkurat no. Vel kva storleik som bestemmer kvar tone, og korleis tonane blir stemde.'},
  gsynth:{k:'Synth · Galakse',h:'Bytt til galaksen',p:'No er oscillatorane stjerner, pulsarar og den roterande Mjølkevegen. Med mørk materie spelar ringane den harmoniske rekkja; utan han går dei saktare etter lova til Kepler, og akkorden søkk.'},
  mxseq:{k:'Synth · Matrise og sekvensar',h:'Koble himmelen til lyden',p:'Modulasjonsmatrisa sender rørslene til himmelen til tonehøgd, filter, ekko og meir. På stegsekvenseren er beaten din og tonane himmelens.'},
  score:{k:'Synth · Partitur',h:'Skrive medan det blir spelt',p:'Musikken blir skriven ut medan han blir spelt, eitt system per gud. Skriv notar lagrar han som MusicXML for MuseScore, Sibelius eller Dorico, eller som MIDI.'},
  listen:{k:'Lytt',h:'Musikken din som eit solsystem',p:'Spel musikk for mikrofonen, eller vel ei fil: tonearten blir Sola, dei sterkaste tonane planetane, beaten månane. Han lyttar berre på denne eininga.'},
  meditate:{k:'Meditasjon',h:'Den eigne summinga til Sola',p:'Sola ringer verkeleg, i svingingar på fem minutt, her skrudd opp til høyrbart. Ei øktklokke med klangskål, ei pustehjelp og Hestia ved ildstaden.'},
  ch5:{k:'VI',h:'På scenen',p:'Bygd for å opptre.'},
  stage:{k:'Scenepanelet',h:'Hovudtelefonar, PA, 5.1, lys',p:'Utgang til hovudtelefonar, høgtalarar, PA eller ekte 5.1-surround; MIDI ut så lysa følgjer kvar gud; projektorvising; og ein Ta opp-knapp.'},
  langs:{k:'Overalt',h:'Fjorten språk, utan nett',p:'English · Polski · Cymraeg · Deutsch · Español · Français · Italiano · 中文 · 日本語 · Tiếng Việt · Български · Português (Brasil) · Norsk (bokmål) · Norsk (nynorsk). Installer han frå nettlesaren, så spelar han utan signal.'},
  end:{k:'Lytt sjølv',h:'Musikken til sfærane',p:'newbroman.github.io/Music_of_the_Spheres'}
 }},nb:{show:'Forestilling',btn:'Foredraget',title:'Den selvgående forestillingen',pause:'Pause',play:'Spill',prev:'Forrige',next:'Neste',exit:'Avslutt forestillingen',tap:'Trykk for å starte lyden',youHear:'Du hører',chapters:'Kapitler',opening:'Åpning',
 S:{
  intro:{k:'En omvisning i appen',h:'Sfærenes musikk',p:'Det virkelige solsystemet, sunget av de greske gudene, og hørt slik tretten tenkere og tretten tradisjoner fra hele verden forestilte seg det.'},
  idea:{k:'Astronomiens eldste idé',h:'Planetene lager musikk',p:'I to tusen år, fra Pytagoras til Kepler, trodde tenkere at planetene lagde musikk mens de beveget seg. Dette er Platons kosmos, tegnet over den virkelige himmelen over Athen i kveld.'},
  orb:{k:'Shakespeare, Kjøpmannen i Venezia (1596–97)',h:'«Der er ikke den minste sfære du ser / som ikke synger i sin gang som en engel»',p:'På Shakespeares tid var tanken allerede to tusen år gammel.'},
  parts:{k:'I denne forestillingen',h:'Seks satser',p:'Hvordan himmelen blir til lyd · Tenkerne, fra Pytagoras til Kepler · En flukt gjennom koret · Planetene som band, fra klubben til Bach og Glass · Instrumenter å spille på · På scenen'},
  ch1:{k:'I',h:'Hvordan himmelen blir til lyd',p:'Ingenting her er tilfeldig: hver stemme kommer fra der planetene virkelig står.'},
  pitch:{k:'Tonehøyde',h:'Raskere planeter synger høyere',p:'Hver planets tonehøyde følger farten rundt solen: Merkur, den raskeste, er høyest; Neptun lavest. Tonene er stemt i pytagoreiske forhold, stemmingen de gamle brukte.'},
  sun:{k:'Der du står',h:'Å lytte fra Solen',p:'Lydstyrken følger størrelsen og avstanden fra deg, og hver stemme kommer fra sin virkelige retning. Her lytter du fra Solen, med planetene rundt deg på alle kanter.'},
  zeus:{k:'Stemmene',h:'Hver planet synges av sin gud',p:'Jupiter er Zevs, en bass som synger en bred «å». Hermes er en kontratenor, Afrodite en sopran, Gaia en alt, Ares en tenor, Kronos en bass.'},
  moons:{k:'Måner',h:'Io, Europa og Ganymedes: 1 : 2 : 4',p:'Månene synger som barn. Jupiters tre store måner går i en 1 : 2 : 4-resonans, og du kan høre rytmen.'},
  saturn:{k:'Der du står',h:'Å lytte fra Saturn',p:'Flytt lytteposten din, så vrir hele himmelen seg rundt deg: Solen er nå langt unna, og Jupiter synger tett på.'},
  aspects:{k:'Toneart og aspekter',h:'Dyrekretsen bestemmer tonearten',p:'Solens tegn i dyrekretsen bestemmer tonearten. Når to planeter står i et aspekt, synger de intervallet: opposisjon en oktav, trigon en kvint, kvadratur en kvart.'},
  year:{k:'Tid',h:'Et år i sekundet',p:'Skru opp tempoet på tiden, så suser planetene rundt Solen, og stemmene glir etter hvert som avstandene endrer seg.'},
  web:{k:'Slik er den laget',h:'En nettside, ikke et studio',p:'Hver stemme syntetiseres live av nettleseren ut fra banedata fra NASA JPL. Bandet spiller innspilte orkestersamples (Fluid R3, CC BY 3.0). Det går på alle telefoner og datamaskiner, på fjorten språk.'},
  ch2:{k:'II',h:'Tenkerne',p:'Seksogtjue himler gjennom fire tusen år: tretten tenkere fra Pythagoras til Kepler, og tretten tradisjoner fra hele verden, fra Babylon og Egypt til mayaene og dogonene. Hver av dem så for seg kosmos på sin måte, så hver har sin egen tegning og sine egne regler for lyd.'},
  th_maya:{p:'Mayaene, hvorav millioner lever i Mexico og Mellom-Amerika i dag, holdt tiden i sammenvevde tellinger: tretten tall som vender mot tjue dagsnavn gir to hundre og seksti dager. Dresden-kodeksen teller Venus, den store stjernen, i fire stasjoner av syklusen på fem hundre og åttifire dager; fem sykluser blir nøyaktig åtte år.',y:'En rekonstruksjon ut fra instrumentene i mayaenes veggmalerier: raslere for dagene, et skilpaddeskall for de tretten tallene, en skinntromme for de tjue navnene og en leirfløyte for Venus, taus mens den er skjult. Fra Chichén Itzá slås dagens dato i streker og prikker, og fløyten følger den virkelige Venus.'},
  th_java:{p:'Java har en kalender med sammenvevde uker: de fem markedsdagene, Legi, Pahing, Pon, Wage og Kliwon, går ved siden av sjudagersuken, og paret kommer tilbake først etter trettifem dager. Gamelanen er også laget av sykluser, og den store gongen avslutter hver av dem. Etnomusikologen Judith Becker hørte de to som én idé: mening samler seg der syklusene faller sammen.',y:'En gamelan i sléndro: en ladrang, deretter kalenderen spilt en dag per slag, med kenong som avslutter hver femte dag, kempul hver sjuende og den store gongen der de faller sammen. Fra Yogyakarta spiller planetene gamelanstemmer, og en gong klinger når to av dem møtes (vår tilordning).'},
  th_sarngadeva:{p:'Fra Yādava-hoffet i Devagiri, på det tretten hundre tallet, åpner Śārṅgadevas Musikkens hav med et kosmos av lyd: «vi tilber nāda-brahman». Nāda stiger i kroppen fra navlen til munnen; tjueto nāḍī i hjertet gir de tjueto śrutiene, som han viser på en vīṇā med tjueto strenger; og hver svara har en farge, en gud og et kontinent der den ble født.',y:'Nāda som stiger gjennom kroppen, de tjueto strengene plukket én etter én, og de sju svaraene på sine sju kontinenter, sunget over en bordun. Fra Devagiri plukker hver graha strengen til sin śruti (vår tilordning).'},
  written:{k:'To måter å lytte på',h:'Slik de skrev det',p:'Bare det kildene sier: Platons sirener holder hver én enkelt tone.'},
  athens:{k:'To måter å lytte på',h:'Hørt fra Athen',p:'Vår tolkning: du står i Athen mens den virkelige himmelen dreier seg over deg, og hvert legeme synger mens det beveger seg.'},
  realtime:{k:'Tid',h:'Sanntid',p:'Og i sitt sanne tempo dreier himmelen seg én gang i døgnet.'},
  ch3:{k:'III',h:'Flukten',p:'Ta et skip gjennom solsystemet i 3D. Koret står rundt deg og dreier seg med deg.'},
  gaia:{k:'Avreise',h:'I bane med Gaia',p:'Jorden, med Månen som synger over henne.'},
  tosat:{k:'På reise',h:'Til Kronos',p:'Kursen settes mot Saturn. Nær en planet går tiden saktere, så du kan høre månene.'},
  fmoons:{k:'Måner',h:'Hver navngitte måne synger',p:'Alle 173 månene med navn synger nå, hver i sin virkelige bane: de små stille, de som går baklengs med melodien opp ned. Trykk på et hvilket som helst legeme for kortet og faktaene om det.'},
  cruise:{k:'Cruising',h:'Gjennom koret',p:'På hodetelefoner, eller i 5.1-surround, beveger gudene seg rundt deg mens skipet dreier.'},
  above:{k:'Stigning',h:'Over planetene',p:'Hele solsystemet under deg, hver gud synger på én gang.'},
  spectra:{k:'Lys',h:'Hør fargen på en stein',p:'Pallas, Athenes asteroide. Kortet viser fakta om den og det målte reflektansspekteret, sollyset den gir tilbake farge for farge, som spilles som en akkord.'},
  deepsky:{k:'Dypt rom',h:'Hestehodetåken',p:'165 tåker, hoper og galakser står på sine virkelige steder og i sine virkelige størrelser, fra Oriontåken til Plejadene. Dette er Barnard 33: de lyse linjene fra gassen som gløder bak den, holdes som toner.'},
  gyear:{k:'Det galaktiske året',h:'Rundt Melkeveien',p:'Solen og naboene dens går i bane rundt galaksen som musikk: hver stjernes bane, svingningen og vuggingen gjennom skiven blir en akkord, og stjerner som er fanget av stangen holder takten.'},
  ch4:{k:'IV',h:'Bandet',p:'Den samme virkelige himmelen spiller nå som et band, fra klubben til ballsalen og konsertsalen.'},
  trance:{k:'Klubb · Trance',h:'Himmelen driver musikken',p:'Solens tegn bestemmer tonearten; Zevs, Kronos og Poseidon velger akkordene; Afrodite skriver melodien. Når planetene kommer i aspekt, bygger musikken seg opp og så kommer dropet.'},
  waltz:{k:'Ballsal · Wienervals',h:'Et orkester',p:'Hver stil spilles av sin egen type band, på innspilte instrumenter.'},
  tango:{k:'Ballsal · Tango',h:'Bandoneoner og strykere',p:''},
  samba:{k:'Latin · Samba',h:'Surdo, agogô og gitar',p:''},
  swing:{k:'Ballsal · Swing',h:'Et storband',p:''},
  fandango:{k:'Flamenco · Fandango',h:'Gitar, kastanjetter og palmas',p:''},
  bach:{k:'Konsert · Bach',h:'Kontrapunkt',p:'Afrodites tegn komponerer et tema; oboen svarer, cembaloen speilvender det; en oppbygging blir til en stretto, og klimakset bringer inn orgelet.'},
  mozart:{k:'Konsert · Mozart',h:'En periode på åtte takter',p:'Et spørsmål som ender på dominanten, et svar som kommer hjem, over en albertibass.'},
  beethoven:{k:'Konsert · Beethoven',h:'Kort, kort, kort, lang',p:'En hel sats vokser fra én liten celle: et stormfullt tema, et lyrisk og hamrende kadenser.'},
  wagner:{k:'Konsert · Wagner',h:'Ledemotiver',p:'Hver gud har sitt eget motiv, som vender tilbake forvandlet mens himmelen dreier seg, over kromatisk harmoni som aldri helt løser seg opp.'},
  satie:{k:'Konsert · Satie',h:'En langsom tretakt',p:'En basstone, en svevende septimakkord, en spinkel fallende melodi, som i Gymnopédiene.'},
  debussy:{k:'Konsert · Debussy',h:'Glidende akkorder',p:'Nonakkorder glir parallelt; Månen velger skalaen, heltone mens hun vokser, pentatonisk mens hun avtar.'},
  part:{k:'Konsert · Pärt',h:'Tintinnabuli',p:'En melodi som beveger seg trinnvis mot en sentral tone, med en klokkestemme som ringer hjemmetrekklangen.'},
  reich:{k:'Konsert · Reich',h:'Faseforskyvning',p:'Tre marimbaer spiller ett mønster, forskjøvet etter de virkelige vinklene mellom Venus og Mars, så mønstrene glir fra hverandre mens planetene beveger seg.'},
  glass:{k:'Konsert · Glass',h:'Additive arpeggioer',p:'Orgelfigurer som vokser med én tone for hver takt, tre mot to.'},
  holst:{k:'Konsert · Holst',h:'Planetene',p:'Hver del er en sats ledet av én gud: Solens tegn eller det sterkeste aspektet velger. Mars marsjerer i fem, Jupiter bringer den store melodien, Neptuns kor forsvinner i det fjerne.'},
  hildegard:{k:'Konsert · Hildegard',h:'Sang på latin',p:'Én menneskestemme synger Hildegard av Bingens egne ord fra det tolvte århundre over en bordun: et åndedrag, et sprang på en kvint eller en oktav, lange melismer, og stemmer som slutter seg til i organum i klimakset.'},
  ravel:{k:'Konsert · Ravel',h:'Daggryet',p:'Vann sildrer i fløytene og harpen, fugler kaller, og en bred melodi stiger fra cellene til fiolinene. Langt borte svulmer et kor uten ord til solen er oppe, med en myk pauketremolo og crotales.'},
  morricone:{k:'Konsert · Morricone',h:'Et åpent landskap',p:'I hans manér, uten en eneste av melodiene hans: en fløyting, en klingende gitar, en pisk, menn som roper, klokkespill, en sopran uten ord og en trompet, som bygger seg opp til ett veldig klimaks.'},
  raga:{k:'Verden · Rāga',h:'Himmelens time',p:'Tiden på døgnet velger en hindustani rāga: tanpuraens bordun, en ālāp uten fast takt på sitar, så en gat med tabla og en rask drut som lander på sam.'},
  gamelan:{k:'Verden · Gamelan',h:'Bronse i par',p:'En javanesisk lancaran, gongen som avslutter hver sekstende slag, så energien i balinesisk kebyar, månene som veves sammen i kotekan, og en langsom javanesisk avslutning.'},
  mayaperc:{k:'Verden · Mayaslagverk',h:'Tretten mot tjue',p:'En rekonstruksjon ut fra instrumentene malt i Bonampak: skilpaddeskall i en syklus på tretten, trommen på tjue, som møtes først ved to hundre og seksti, med deler formet av Venus’ stasjoner. Ingen mayamusikk er bevart i notasjon.'},
  soul:{k:'Pop · Soul og gospel',h:'Kall og svar',p:'Afrodite roper, koret svarer, Hammondorgelet svulmer. Månens element kan blande funk, soul og disco.'},
  dub:{k:'Pop · Dub',h:'Ved miksebordet',p:'En one drop-riddim revet fra hverandre: rim shot og skank kastet inn i båndekko og fjærromklang, drop-outs, en sirene ved aspektene.'},
  modal:{k:'Avantgarde og jazz · Modal jazz',h:'Improvisert ut fra modusen',p:'Dempet trompet og tenorsaksofon veksler på å ta solo over koster, ride og en walking bass; Månens element velger modusen.'},
  moondog:{k:'Avantgarde og jazz · Moondog',h:'Snaketime',p:'En lunkende fem, så sju, og en streng kanon: fløyte, obo, cembalo og fiolin kommer inn med to takters mellomrom på et tema fra Afrodites tegn.'},
  prog:{k:'Avantgarde og jazz · Prog rock',h:'Taktarter fra banene',p:'Sju, fem, ni eller elleve åttedeler, valgt etter baneforholdet mellom planetene i aspekt; mellotron, Hammond og en Moog i unison med bassen.'},
  industrial:{k:'Avantgarde og jazz · Industrial',h:'Maskiner og stemmer',p:'En metallplate som skarptromme, båndsløyfer i månenes 1 : 2 : 4, en forvrengt bordun, og Ares som sier gudenes navn gjennom en ringmodulator.'},
  ambient:{k:'Avantgarde og jazz · Ambient drift',h:'Fortapt i ekkoet',p:'Disige dub-techno-akkorder i et langt båndekko, regn i susingen, en puls gjennom en vegg, stemmer langt unna.'},
  inst:{k:'V',h:'Instrumenter',p:'Spill på himmelen selv.'},
  synth:{k:'Synth · Planeter',h:'Planetene som oscillatorer',p:'En modulær synthesizer der oscillatorene er planetene, direkte fra himmelen akkurat nå. Velg hvilken størrelse som bestemmer hver tone, og hvordan tonene stemmes.'},
  gsynth:{k:'Synth · Galakse',h:'Bytt til galaksen',p:'Nå er oscillatorene stjerner, pulsarer og den roterende Melkeveien. Med mørk materie spiller ringene den harmoniske rekken; uten den går de saktere etter Keplers lov, og akkorden synker.'},
  mxseq:{k:'Synth · Matrise og sekvenser',h:'Koble himmelen til lyden',p:'Modulasjonsmatrisen sender himmelens bevegelser til tonehøyde, filter, ekko og mer. På trinnsekvenseren er beaten din og tonene himmelens.'},
  score:{k:'Synth · Partitur',h:'Skrevet mens det spilles',p:'Musikken skrives ut mens den spilles, ett system per gud. Skriv noter lagrer den som MusicXML for MuseScore, Sibelius eller Dorico, eller som MIDI.'},
  listen:{k:'Lytt',h:'Musikken din som et solsystem',p:'Spill musikk for mikrofonen, eller velg en fil: tonearten blir Solen, de sterkeste tonene planetene, beaten månene. Den lytter bare på denne enheten.'},
  meditate:{k:'Meditasjon',h:'Solens egen summing',p:'Solen ringer virkelig, i svingninger på fem minutter, her skrudd opp til hørbart. En øktklokke med klangskål, en pustehjelp og Hestia ved ildstedet.'},
  ch5:{k:'VI',h:'På scenen',p:'Bygget for å opptre.'},
  stage:{k:'Scenepanelet',h:'Hodetelefoner, PA, 5.1, lys',p:'Utgang til hodetelefoner, høyttalere, PA eller ekte 5.1-surround; MIDI ut så lysene følger hver gud; projektorvisning; og en Ta opp-knapp.'},
  langs:{k:'Overalt',h:'Fjorten språk, uten nett',p:'English · Polski · Cymraeg · Deutsch · Español · Français · Italiano · 中文 · 日本語 · Tiếng Việt · Български · Português (Brasil) · Norsk (bokmål) · Norsk (nynorsk). Installer den fra nettleseren, så spiller den uten signal.'},
  end:{k:'Lytt selv',h:'Sfærenes musikk',p:'newbroman.github.io/Music_of_the_Spheres'}
 }}};
const KEYS={"en": ["Presenter keys", "next / previous station", "first nine stations, 0 Today", "sound on / off", "time run / pause", "slower / faster", "as written / heard from Athens", "projector view", "this guide"], "pl": ["Klawisze prezentera", "następna / poprzednia stacja", "pierwsze dziewięć stacji, 0 Dziś", "dźwięk wł. / wył.", "czas biegnie / pauza", "wolniej / szybciej", "jak zapisali / słyszane z Aten", "widok projektora", "ta ściąga"], "cy": ["Bysellau’r cyflwynydd", "gorsaf nesaf / flaenorol", "y naw gorsaf gyntaf, 0 Heddiw", "sain ymlaen / i ffwrdd", "amser yn rhedeg / saib", "arafach / cyflymach", "fel yr ysgrifennwyd / o Athen", "golwg taflunydd", "y canllaw hwn"], "de": ["Tasten für Vortragende", "nächste / vorige Station", "die ersten neun Stationen, 0 Heute", "Klang an / aus", "Zeit läuft / Pause", "langsamer / schneller", "wie geschrieben / aus Athen gehört", "Projektoransicht", "diese Übersicht"], "es": ["Teclas del presentador", "estación siguiente / anterior", "las nueve primeras estaciones, 0 Hoy", "sonido sí / no", "el tiempo corre / pausa", "más lento / más rápido", "como lo escribieron / oído desde Atenas", "vista de proyector", "esta guía"], "fr": ["Touches du présentateur", "station suivante / précédente", "les neuf premières stations, 0 Aujourd’hui", "son activé / coupé", "le temps défile / pause", "plus lent / plus rapide", "tel qu’écrit / entendu depuis Athènes", "vue projecteur", "ce guide"], "it": ["Tasti del relatore", "stazione successiva / precedente", "le prime nove stazioni, 0 Oggi", "suono sì / no", "il tempo scorre / pausa", "più lento / più veloce", "come lo scrissero / ascoltato da Atene", "vista proiettore", "questa guida"], "zh": ["演讲者快捷键", "下一站 / 上一站", "前九站，0 为今天", "声音开 / 关", "时间运行 / 暂停", "更慢 / 更快", "按原典 / 在雅典聆听", "投影视图", "本说明"], "ja": ["発表者用キー", "次 / 前のステーション", "最初の9ステーション、0 は今日", "音のオン / オフ", "時間を進める / 止める", "遅く / 速く", "原典どおり / アテネから聴く", "プロジェクター表示", "このガイド"], "vi": ["Phím cho người trình bày", "trạm tiếp / trước", "chín trạm đầu, 0 Hôm nay", "bật / tắt âm thanh", "chạy / dừng thời gian", "chậm hơn / nhanh hơn", "như đã viết / nghe từ Athens", "chế độ máy chiếu", "hướng dẫn này"], "bg": ["Клавиши за представяне", "следваща / предишна спирка", "първите девет спирки, 0 Днес", "звук вкл. / изкл.", "времето тече / пауза", "по-бавно / по-бързо", "както са го записали / чуто от Атина", "изглед за проектор", "това упътване"], "pt": ["Teclas do apresentador", "estação seguinte / anterior", "as nove primeiras estações, 0 Hoje", "som ligado / desligado", "tempo corre / pausa", "mais lento / mais rápido", "como escreveram / ouvido de Atenas", "modo projetor", "este guia"],"nn":["Tastane i framsyninga", "neste / førre stasjon", "dei første ni stasjonane, 0 i dag", "lyd på / av", "tid går / pause", "langsamare / raskare", "slik det er skrive / høyrt frå Athen", "projektorvising", "denne rettleiinga"],"nb":["Tastene i forestillingen", "neste / forrige stasjon", "de første ni stasjonene, 0 i dag", "lyd på / av", "tid går / pause", "langsommere / raskere", "slik det er skrevet / hørt fra Athen", "projektorvisning", "denne veiledningen"]};
const T=T_ALL[(document.documentElement.lang||'en').slice(0,2)]||T_ALL.en;
/* (TALK-CH, v7, Martin 14 Nov) the talk from one movement: index.html#talk&ch=thinkers (the home page's "Tour the thinkers") starts at that
   movement's title card and, at its end, stops on a card offering to continue the talk or go back home. The movements by name: */
const CH_BY={sound:'ch1',thinkers:'ch2',flight:'ch3',band:'ch4',play:'inst',stage:'ch5'};
const CHW={en:['End of this movement','Continue the talk','Back home'],pl:['Koniec tej części','Dalej z prelekcją','Wróć do strony głównej'],cy:['Diwedd y symudiad hwn','Parhau â’r sgwrs','Yn ôl adref'],
  de:['Ende dieses Satzes','Den Vortrag fortsetzen','Zurück zur Startseite'],es:['Fin de este movimiento','Seguir con la charla','Volver al inicio'],fr:['Fin de ce mouvement','Poursuivre la présentation','Retour à l’accueil'],
  it:['Fine di questo movimento','Continua la presentazione','Torna alla pagina iniziale'],zh:['本乐章结束','继续讲解','返回首页'],ja:['この楽章はここまで','解説を続ける','ホームに戻る'],
  vi:['Hết phần này','Tiếp tục bài thuyết trình','Về trang chủ'],bg:['Край на тази част','Продължи представянето','Към началната страница'],pt:['Fim deste movimento','Continuar a apresentação','Voltar ao início'],
  nn:['Slutt på denne satsen','Hald fram med foredraget','Tilbake til startsida'],nb:['Slutt på denne satsen','Fortsett foredraget','Tilbake til startsiden']}[(document.documentElement.lang||'en').slice(0,2)]||['End of this movement','Continue the talk','Back home'];
let CHGO=null,CHEND=null;
/* ---- presenter keys on the dial (also for clickers, which send Page Down / Page Up) ---- */
(()=>{const app=()=>window.MOTS&&MOTS.app;if(!document.getElementById('timeline'))return;
  const KT=KEYS[(document.documentElement.lang||'en').slice(0,2)]||KEYS.en;let guide=null;
  const step=d=>{const a=app();if(!a)return;const o=a.order(),i=o.indexOf(a.current());a.thinker(o[(i+d+o.length)%o.length]);if(!a.playing())a.start()};
  const toggleGuide=()=>{if(guide){guide.remove();guide=null;return}guide=document.createElement('div');guide.id='keyGuide';guide.setAttribute('role','dialog');
    const rows=[['PgDn / PgUp  → / ←',KT[1]],['1 – 9, 0',KT[2]],['Space',KT[3]],['T',KT[4]],['−  /  +',KT[5]],['W',KT[6]],['P',KT[7]],['?',KT[8]]];
    guide.innerHTML='<h2>'+KT[0]+'</h2><table>'+rows.map(([k,v])=>'<tr><th>'+k+'</th><td>'+v+'</td></tr>').join('')+'</table>';
    guide.style.cssText='position:fixed;right:24px;bottom:24px;z-index:9999;background:rgba(12,14,30,.96);border:1px solid rgba(212,166,87,.6);border-radius:14px;padding:16px 22px;color:#efe6cf;font-size:clamp(14px,1rem,22px);box-shadow:0 10px 40px rgba(0,0,0,.5)';
    document.body.appendChild(guide);guide.querySelector('h2').style.cssText='margin:0 0 8px;font-size:1.1em;color:#d4a657';guide.querySelectorAll('th').forEach(t=>t.style.cssText='text-align:left;padding:3px 18px 3px 0;color:#d4a657;white-space:nowrap;font-weight:600');guide.onclick=toggleGuide};
  addEventListener('keydown',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey||el)return;
    const t=e.target,tag=t&&t.tagName;if(tag==='INPUT'||tag==='SELECT'||tag==='TEXTAREA'||(t&&t.isContentEditable))return;
    const a=app();if(!a)return;const k=e.key;let done=true;
    if(k==='PageDown'||k===']'||(k==='ArrowRight'&&tag!=='BUTTON'))step(1);
    else if(k==='PageUp'||k==='['||(k==='ArrowLeft'&&tag!=='BUTTON'))step(-1);
    else if(/^[0-9]$/.test(k)){const o=a.order(),i=k==='0'?o.indexOf('today'):(+k-1);if(o[i]){a.thinker(o[i]);if(!a.playing())a.start()}}
    else if(k===' '&&(tag==='BODY'||tag==='CANVAS'||!tag)){a.playing()?a.stop():a.start()}
    else if(k==='t'||k==='T')a.playTime(!a.timeRunning());
    else if(k==='-'||k==='_')a.speed(a.speedNow()/2);
    else if(k==='+'||k==='=')a.speed(a.speedNow()*2);
    else if(k==='w'||k==='W')a.interp(a.written()?'athens':'text');
    else if((k==='p'||k==='P')&&MOTS.projector)MOTS.projector(!document.documentElement.classList.contains('mots-proj'));
    else if(k==='?')toggleGuide();
    else done=false;
    if(done)e.preventDefault()});
})();
const A=()=>window.MOTS&&MOTS.app;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
// the scenes: page, seconds, caption (a key of T.S, or a thinker's own texts), card = a full title card, and what to do
const SC=[
 {pg:'dial',d:16,c:'intro',card:1,ch:1,go:a=>{a.thinker('plato');a.interp('athens');a.speed(1/48)}},
 {pg:'dial',d:34,c:'idea'},
 {pg:'dial',d:28,c:'orb'},
 {pg:'dial',d:26,c:'parts'},
 {pg:'dial',d:12,c:'ch1',card:1,ch:1,go:a=>{a.thinker('today');a.listenFrom('earth');a.speed(20)}},
 {pg:'dial',d:42,c:'pitch',go:a=>a.speed(60)},
 {pg:'dial',d:40,c:'sun',go:a=>a.listenFrom('sun')},
 {pg:'dial',d:40,c:'zeus',say:'jupiter',go:a=>a.audition('jupiter',narrOn)},
 {pg:'dial',d:35,c:'moons'},
 {pg:'dial',d:38,c:'saturn',go:a=>{a.unaudition();a.listenFrom('saturn')}},
 {pg:'dial',d:40,c:'aspects',go:a=>{a.listenFrom('earth');a.speed(30)}},
 {pg:'dial',d:35,c:'year',go:a=>a.speed(365)},
 {pg:'dial',d:35,c:'web',go:a=>a.speed(20)},
 {pg:'dial',d:14,c:'ch2',card:1,ch:1,go:a=>{a.interp('athens');a.thinker('pythagoras')}},
 {pg:'dial',d:60,th:'pythagoras'},
 {pg:'dial',d:50,th:'philolaus'},
 {pg:'dial',d:75,th:'plato'},
 {pg:'dial',d:38,c:'written',go:a=>{a.thinker('plato');a.interp('text')}},
 {pg:'dial',d:30,c:'athens',go:a=>a.interp('athens')},
 {pg:'dial',d:85,th:'aristotle'},
 {pg:'dial',d:50,th:'cicero'},
 {pg:'dial',d:55,th:'nicomachus'},
 {pg:'dial',d:70,th:'ptolemy'},
 {pg:'dial',d:45,th:'macrobius'},
 {pg:'dial',d:45,th:'boethius'},
 {pg:'dial',d:50,th:'eriugena'},
 {pg:'dial',d:45,th:'copernicus'},
 {pg:'dial',d:55,th:'fludd'},
 {pg:'dial',d:85,th:'kepler'},
 {pg:'dial',d:50,th:'lu'},
 {pg:'dial',d:50,th:'bharata'},
 {pg:'dial',d:50,th:'ikhwan'},
 {pg:'dial',d:55,th:'maya'},
 {pg:'dial',d:50,th:'sarngadeva'},
 {pg:'dial',d:50,th:'nguyentrai'},
 {pg:'dial',d:55,th:'java'},
 {pg:'dial',d:45,th:'sonic'},
 {pg:'dial',d:40,c:'realtime',go:a=>{a.thinker('plato');a.interp('athens');a.speed(1/86400)}},
 {pg:'dial',d:12,c:'ch3',card:1,ch:1,go:a=>a.speed(1/48)},
 {pg:'flight',d:30,c:'gaia',go:a=>a.orbit&&a.orbit('earth')},
 {pg:'flight',d:65,c:'tosat',say:'saturn',go:a=>a.travel('saturn',narrOn)},
 {pg:'flight',d:42,c:'fmoons',go:(a,w)=>flyMoons(a,w)},
 {pg:'flight',d:50,c:'cruise',go:a=>a.cruise()},
 {pg:'flight',d:55,c:'above',go:a=>{a.uncruise();a.above()}},
 {pg:'flight',d:42,c:'spectra',go:(a,w)=>flySpectrum(a,w)},
 {pg:'flight',d:42,c:'deepsky',go:(a,w)=>flyDeep(a,w)},
 {pg:'flight',d:45,c:'gyear',go:(a,w)=>flyGYear(a,w)},
 {pg:'dial',d:12,c:'ch4',card:1,ch:1},
 {pg:'dance',d:95,c:'trance',dance:'trance',sky:800},
 {pg:'dance',d:45,c:'waltz',dance:'waltz',sky:500},
 {pg:'dance',d:30,c:'tango',dance:'tango'},
 {pg:'dance',d:30,c:'samba',dance:'samba'},
 {pg:'dance',d:30,c:'swing',dance:'swing'},
 {pg:'dance',d:30,c:'fandango',dance:'fandango'},
 {pg:'dance',d:70,c:'bach',dance:'baroque'},
 {pg:'dance',d:45,c:'mozart',dance:'mozart'},
 {pg:'dance',d:40,c:'beethoven',dance:'beethoven',sky:600},
 {pg:'dance',d:40,c:'wagner',dance:'wagner',sky:600},
 {pg:'dance',d:45,c:'satie',dance:'satie'},
 {pg:'dance',d:45,c:'debussy',dance:'debussy'},
 {pg:'dance',d:45,c:'part',dance:'part'},
 {pg:'dance',d:60,c:'reich',dance:'reich',sky:900},
 {pg:'dance',d:50,c:'glass',dance:'glass',sky:500},
 {pg:'dance',d:50,c:'holst',dance:'holst',sky:600},
 {pg:'dance',d:50,c:'hildegard',dance:'hildegard',sky:400},
 {pg:'dance',d:55,c:'ravel',dance:'ravel',sky:600},
 {pg:'dance',d:50,c:'morricone',dance:'morricone',sky:600},
 {pg:'dance',d:40,c:'raga',dance:'raga',sky:600},
 {pg:'dance',d:40,c:'gamelan',dance:'gamelan',sky:600},
 {pg:'dance',d:40,c:'mayaperc',dance:'mayaperc',sky:600},
 {pg:'dance',d:40,c:'soul',dance:'soul',sky:700},
 {pg:'dance',d:45,c:'dub',dance:'dub',sky:700},
 {pg:'dance',d:45,c:'modal',dance:'modal',sky:600},
 {pg:'dance',d:40,c:'moondog',dance:'moondog',sky:600},
 {pg:'dance',d:45,c:'prog',dance:'prog',sky:700},
 {pg:'dance',d:35,c:'industrial',dance:'industrial',sky:700},
 {pg:'dance',d:40,c:'ambient',dance:'ambient',sky:500},
 {pg:'dial',d:12,c:'inst',card:1,ch:1,go:a=>{a.thinker('today');a.listenFrom('earth');a.speed(20)}},
 {pg:'synth',d:42,c:'synth',go:w=>synthGo(w,'planets')},
 {pg:'synth',d:42,c:'gsynth',go:w=>synthGo(w,'galaxy')},
 {pg:'synth',d:40,c:'mxseq',go:w=>synthGo(w,'matrix')},
 {pg:'synth',d:36,c:'score',go:w=>synthGo(w,'score')},
 {pg:'dial',d:36,c:'listen',go:()=>{try{MOTS.listen.open()}catch(e){}}},
 {pg:'meditate',d:45,c:'meditate',go:w=>medGo(w)},
 {pg:'dial',d:12,c:'ch5',card:1,ch:1,go:a=>{a.thinker('plato');a.interp('athens');a.speed(1/48)}},
 {pg:'dial',d:40,c:'stage'},
 {pg:'dial',d:35,c:'langs'},
 {pg:'dial',d:60,c:'end',card:1}
];
// captions and music get a little more room so the whole show runs about forty minutes
SC.forEach(x=>{if(!x.card)x.d=Math.round(x.d*1.1)});
const TOTAL=SC.reduce((s,x)=>s+x.d,0);
/* ---- (PROGRAMME) a chosen part of the show, from the Stage guide: {keys:[scene keys], mins, loop, caps:'narr'|'caps'|'none', minScene}.
   The scenes are the show's own (so each page is driven exactly as in the Talk), copied with new lengths: stretched up to three times and
   then repeated to fill the time asked for, or shortened to 0.6 and thinned evenly; minScene keeps a dance on one style long enough to dance to.
   Title cards stay in (they set the page up) but last 3 s and are not shown when the captions are off. The whole show is put back at the end. ---- */
const FULL=SC.slice();
let PROG=null,loopOn=false;
// besides the show's own scenes: 'dance:<style>' (any style of the Dance page) and 'med:<soundscape>' (a Meditate soundscape, th:plato…),
// played as in the Talk but captioned with the style's own label or the thinker's name
function findScene(k){const f=FULL.find(x=>keyOf(x)===k||x.c===k||x.th===k||x.dance===k);if(f)return f;
  if(/^dance:[a-z0-9]+$/.test(k))return {pg:'dance',d:240,c:k,dance:k.slice(6),auto:1};
  // (CERDD; WORDS, Martin 7 Dec) a heaven of the world row or the quiet row that is not one of the show's own scenes (the Wales heaven,
  // found by "cerdd dant" or "plygain", Egypt, the Norse…: stage.js NAMEW, NAMEH): played on the dial as the show's thinkers are; its captions are its card's
  if(['babylon','egypt','lu','bharata','ikhwan','slavic','welsh','maya','norse','sarngadeva','nguyentrai','java','dogon','polynesian','sami','aboriginal'].includes(k))return {pg:'dial',d:60,th:k};
  if(/^med:[a-z0-9:]+$/.test(k)){const id=k.slice(4);return {pg:'meditate',d:240,c:k,med:id,auto:1,go:w=>medScape(w,id)}}
  return null}
/* ---- (GROUP-TOUR, Martin 26 Nov) a tour of a group asked for on the Stage or by voice (stage.js tourAsk: o.group, "moons:saturn",
   "comets", "nebulae", "galaxies"…; several joined by ","): one scene, driven by the Flight's own tour engine (fly3d.js tourGroup), which
   visits each member of the group in order, orbiting each a while; it opens in orbit round the Earth and sets off at once. After the last
   member the ship stays in orbit there and the show holds (o.hold): it does not end, go back to the dial, or go on to anything else.
   Any control or drag in the Flight ends the tour where it is; ⏮ ⏭ step through the members, ❚❚ holds the tour. The captions name the
   member and how far through the group it is. ---- */
const TW={en:{to:'To {p}',list:'{n} to visit, in order: {l}',of:'{i} of {n}',end:'The tour ends here: the ship stays in orbit until you take the controls.',rend:'The ride ends here: the ship stays with {c} until you take the controls.'},
 pl:{to:'Kurs: {p}',list:'Do odwiedzenia ({n}), po kolei: {l}',of:'{i} z {n}',end:'Tu wycieczka się kończy: statek zostaje na orbicie, dopóki nie przejmiesz sterów.',rend:'Tu podróż się kończy: statek zostaje przy sondzie {c}, dopóki nie przejmiesz sterów.'},
 cy:{to:'At {p}',list:'{n} i ymweld â nhw, yn eu trefn: {l}',of:'{i} o {n}',end:'Dyma ddiwedd y daith: mae’r llong yn aros mewn orbit nes i chi gymryd y llyw.',rend:'Dyma ddiwedd y daith: mae’r llong yn aros gyda {c} nes i chi gymryd y llyw.'},
 de:{to:'Kurs auf {p}',list:'{n} Ziele, der Reihe nach: {l}',of:'{i} von {n}',end:'Hier endet die Tour: Das Schiff bleibt im Orbit, bis du das Steuer übernimmst.',rend:'Hier endet die Reise: Das Schiff bleibt bei {c}, bis du das Steuer übernimmst.'},
 es:{to:'Rumbo a {p}',list:'{n} por visitar, en orden: {l}',of:'{i} de {n}',end:'Aquí termina el recorrido: la nave sigue en órbita hasta que tomes los mandos.',rend:'Aquí termina el viaje: la nave sigue junto a la {c} hasta que tomes los mandos.'},
 fr:{to:'Cap sur {p}',list:'{n} étapes, dans l’ordre : {l}',of:'{i} sur {n}',end:'La visite s’arrête ici : le vaisseau reste en orbite jusqu’à ce que vous preniez les commandes.',rend:'Le voyage s’arrête ici : le vaisseau reste auprès de {c} jusqu’à ce que vous preniez les commandes.'},
 it:{to:'Rotta su {p}',list:'{n} tappe, in ordine: {l}',of:'{i} di {n}',end:'Il giro finisce qui: l’astronave resta in orbita finché non prendi i comandi.',rend:'Il viaggio finisce qui: l’astronave resta accanto a {c} finché non prendi i comandi.'},
 zh:{to:'前往{p}',list:'共{n}站，依次为：{l}',of:'第{i}/{n}站',end:'旅程到此结束：飞船会一直留在轨道上，直到你接手操控。',rend:'旅程到此结束：飞船会一直跟着{c}，直到你接手操控。'},
 ja:{to:'{p}へ',list:'全{n}か所、順に：{l}',of:'{i}／{n}',end:'ツアーはここで終わりです。操縦を始めるまで、船は軌道にとどまります。',rend:'旅はここで終わりです。操縦を始めるまで、船は{c}のそばにとどまります。'},
 vi:{to:'Tới {p}',list:'{n} điểm đến, lần lượt: {l}',of:'{i}/{n}',end:'Chuyến tham quan kết thúc ở đây: con tàu ở lại trên quỹ đạo cho đến khi bạn cầm lái.',rend:'Chuyến bay kết thúc ở đây: con tàu ở lại bên {c} cho đến khi bạn cầm lái.'},
 bg:{to:'Към {p}',list:'{n} спирки, поред: {l}',of:'{i} от {n}',end:'Обиколката свършва тук: корабът остава в орбита, докато не поемеш управлението.',rend:'Пътуването свършва тук: корабът остава до {c}, докато не поемеш управлението.'},
 pt:{to:'Rumo a {p}',list:'{n} paradas, em ordem: {l}',of:'{i} de {n}',end:'O passeio termina aqui: a nave fica em órbita até você assumir os controles.',rend:'A viagem termina aqui: a nave fica junto da {c} até você assumir os controles.'},
 nb:{to:'Kurs for {p}',list:'{n} stopp, i rekkefølge: {l}',of:'{i} av {n}',end:'Turen slutter her: skipet blir i bane til du tar over styringen.',rend:'Reisen slutter her: skipet blir hos {c} til du tar over styringen.'},
 nn:{to:'Kurs for {p}',list:'{n} stopp, i rekkjefølgje: {l}',of:'{i} av {n}',end:'Turen sluttar her: skipet blir verande i bane til du tek over styringa.',rend:'Reisa sluttar her: skipet blir verande hos {c} til du tek over styringa.'}};
const TWL=TW[(document.documentElement.lang||'en').slice(0,2)]||TW.en;
const twf=(t,o)=>String(t).replace(/\{(\w+)\}/g,(m,k)=>o[k]!=null?o[k]:m);
const TOUR_DW=20;   // seconds in orbit round each member
function groupScene(o){const sc={pg:'flight',d:60,c:'tour',group:o.group,cap:{k:o.title||'',h:'',p:''}};sc.go=(a,w)=>groupGo(a,sc,o);return sc}
function groupGo(a,sc,o){const g=gen,ride=/^ride:/.test(o.group),names=l=>{const m=l.filter(x=>!x.lead).map(x=>x.name);return m.length>14?m.slice(0,14).join(', ')+' …':m.join(', ')};
  const cap=(it,list,i,end)=>{const n=it.n||0;sc.cap={k:it.lead?o.title:o.title+' · '+twf(TWL.of,{i:it.k,n}),h:it.lead?twf(TWL.to,{p:it.name}):it.name,
    p:[i===0?twf(TWL.list,{n,l:names(list)}):'',end?(ride?twf(TWL.rend||TW.en.rend,{c:it.c}):TWL.end):''].filter(Boolean).join(' ')};caption(sc)};
  // (MOTS.tourDwellTest: test/moontour.mjs shortens the stay at each member, to visit the large groups in full)
  const dw=+(window.MOTS&&MOTS.tourDwellTest)||TOUR_DW;
  // (VOYAGER-TOUR) a ride with a spacecraft (fly_ride.js): from its launch, no wait at the Earth; the clock is the ride's own
  if(ride){a.tourGroup(o.group,{onStep:(i,list,ph)=>{if(g!==gen||!el||!list[i])return;cap(list[i],list,i,false);sc.d=Math.round((list.total||600)+6);left=Math.max(1,Math.round((list.total||600)-(list[i].t||0)))},
    onEnd:(why,i,list)=>{if(g!==gen||!el)return;held=true;left=0;if(why==='done'&&list&&list[i])cap(list[i],list,i,true)}});return}
  a.tourGroup(o.group,{fromEarth:1,dwell:dw*1000,
    onStep:(i,list,ph)=>{if(g!==gen||!el)return;if(ph==='go'){cap(list[i],list,i,false);sc.d=list.length*dw+6;left=Math.max(1,(list.length-i)*dw)}},
    onEnd:(why,i,list)=>{if(g!==gen||!el)return;held=true;left=0;if(why==='done'&&list&&list[i])cap(list[i],list,i,true)}})}
function buildProg(o){
  if(o.group)return [groupScene(o)];
  const L=(o.all?FULL:(o.keys||[]).map(findScene).filter(Boolean)).map(x=>({...x}));if(!L.length)return FULL.slice();
  const sum=()=>L.reduce((s,x)=>s+x.d,0);
  L.forEach(x=>{if(x.card&&o.caps==='none')x.d=3;else if(!x.card&&o.minScene)x.d=Math.max(x.d,o.minScene)});
  if(o.mins&&!o.loop){const tgt=o.mins*60;let f=tgt/sum();
    if(f>=1){f=Math.min(f,3);L.forEach(x=>{if(!x.card)x.d=Math.round(x.d*f)});
      const body=L.filter(x=>!x.card);let j=0,s=sum();while(body.length&&s<tgt*.95){const x={...body[j++%body.length]};L.push(x);s+=x.d}}
    else{f=Math.max(f,.6);L.forEach(x=>{if(!x.card)x.d=Math.max(12,Math.round(x.d*f))});
      // a scene that goes somewhere (flies to Saturn, among the moons, out of the plane) is kept before one that only stays: trimming the travel
      // first left the solar-system programme parked at the Earth (Martin 6 Nov)
      while(sum()>tgt*1.1){const body=L.map((x,k)=>x.card?-1:k).filter(k=>k>=0);if(body.length<3)break;const still=body.filter(k=>!L[k].go);
        L.splice(still.length?still[Math.floor(still.length/2)]:body[Math.floor(body.length/2)],1)}}}
  return L}
function useProg(o){PROG=o&&o.keys?o:null;loopOn=!!(PROG&&PROG.loop);SC.splice(0,SC.length,...(PROG?buildProg(PROG):FULL));CH=SC.map((x,k)=>x.ch?k:-1).filter(k=>k>=0);if(!CH.length)CH=[0];tickTot=0}
const css=document.createElement('style');
css.textContent=`
html.mots-show #motsProjX,html.mots-show #langHint{display:none!important}
html.mots-proj #motsShow,html.mots-proj #motsShow *{visibility:visible!important}
#motsShow{position:fixed;inset:0;z-index:9500;pointer-events:none;font-family:"Alegreya Sans",system-ui,sans-serif;color:#F1E6C8}
#motsShow iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:#05060c;opacity:0;transition:opacity .9s}
#motsShow iframe.on{opacity:1}
#motsShow.tour iframe.on{pointer-events:auto}
#motsShow .card{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.2vh;text-align:center;padding:6vh 8vw;background:radial-gradient(ellipse at 50% 45%,rgba(20,24,48,.84),rgba(5,6,12,.95));opacity:0;transition:opacity 1.2s}
#motsShow .card.on{opacity:1}
#motsShow .chend{position:absolute;inset:0;z-index:3;pointer-events:auto;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2vh;text-align:center;padding:6vh 8vw;background:radial-gradient(ellipse at 50% 45%,rgba(20,24,48,.9),rgba(5,6,12,.97))}
#motsShow .chend .k{font-size:clamp(14px,1.6vw,26px);letter-spacing:.3em;text-transform:uppercase;color:#D4A657}
#motsShow .chend h2{margin:0;font:400 clamp(32px,5vw,84px)/1.05 "Playfair Display","GFS Didot",Georgia,serif;color:#F1E6C8}
#motsShow .chend p{margin:0;font-size:clamp(16px,1.8vw,26px);color:#cfc6ae}
#motsShow .chend .cb{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin-top:1.5vh}
#motsShow .chend .go,#motsShow .chend .hm{appearance:none;border:0;border-radius:999px;padding:14px 26px;font:700 18px/1.1 "Alegreya Sans",system-ui,sans-serif;cursor:pointer;text-decoration:none}
#motsShow .chend .go{background:#D4A657;color:#14110A}#motsShow .chend .hm{background:transparent;border:1px solid #D4A657;color:#F1E6C8}
#motsShow.nocap .card,#motsShow.nocap .cap{display:none!important}
#motsShow .card .k{font-size:clamp(14px,1.6vw,26px);letter-spacing:.3em;text-transform:uppercase;color:#D4A657}
#motsShow .card h1{margin:0;font:400 clamp(36px,6.4vw,112px)/1.05 "Playfair Display","GFS Didot",Georgia,serif;color:#F1E6C8}
#motsShow .card p{margin:0;max-width:62ch;font-size:clamp(16px,2vw,38px);line-height:1.45;color:#D0C7AE}
#motsShow .cap{position:absolute;left:4vw;bottom:7vh;max-width:min(52vw,62ch);padding:2.4vh 2vw;border-radius:14px;background:linear-gradient(180deg,rgba(9,11,24,.8),rgba(9,11,24,.92));border-left:4px solid #D4A657;opacity:0;transform:translateY(12px);transition:opacity .8s,transform .8s;text-shadow:0 1px 4px rgba(0,0,0,.6)}
#motsShow .cap.on{opacity:1;transform:none}
#motsShow .cap .k{font-size:clamp(12px,1.2vw,24px);letter-spacing:.24em;text-transform:uppercase;color:#D4A657;margin-bottom:.6vh}
#motsShow .cap h2{margin:0 0 1vh;font:400 clamp(26px,3.2vw,68px)/1.12 "Playfair Display","GFS Didot",Georgia,serif;color:#F1E6C8}
#motsShow .cap p{margin:0;font-size:clamp(15px,1.6vw,34px);line-height:1.42;color:#DCD3BC}
#motsShow .cap p+p{margin-top:1vh}
#motsShow .cap .y{color:#D4A657}
#motsShow .bar{position:absolute;right:2vw;bottom:2.5vh;display:flex;gap:8px;align-items:center;pointer-events:auto;background:rgba(9,11,24,.78);border:1px solid #2b3050;border-radius:999px;padding:6px 10px;transition:opacity .6s}
#motsShow.idle .bar{opacity:0}
#motsShow .bar button{appearance:none;border:0;background:transparent;color:#F1E6C8;font-size:clamp(20px,1.3vw,30px);width:clamp(44px,2.8vw,60px);height:clamp(44px,2.8vw,60px);border-radius:50%;cursor:pointer}
#motsShow .bar button:hover{background:#1d2140;color:#E9D093}
#motsShow.nbig-on .bar .nr{display:none!important}
#motsShow .bar .nr{width:auto;min-width:clamp(44px,2.8vw,60px);border-radius:999px;padding:0 14px 0 10px;display:inline-flex;align-items:center;justify-content:center;gap:6px;font-size:clamp(18px,1.15vw,26px)}
#motsShow .bar .nr .nl{font:600 clamp(14px,.9vw,20px)/1 "Alegreya Sans",system-ui,sans-serif}
#motsShow .bar .nr[aria-pressed=true]{background:#D4A657;color:#14110A}
#motsShow .card .nbig{pointer-events:auto;appearance:none;margin-top:1vh;border:2px solid #D4A657;background:rgba(9,11,24,.6);color:#F1E6C8;font:700 clamp(18px,1.6vw,30px)/1.2 "Alegreya Sans",system-ui,sans-serif;padding:14px 26px;border-radius:999px;cursor:pointer;min-height:48px}
#motsShow .card .nbig:hover{background:#1d2140}
#motsShow .card .nbig[aria-pressed=true]{background:#D4A657;color:#14110A}
#motsShow .card .by{font-style:italic;font-size:clamp(15px,1.5vw,28px);color:#E9D093}
#motsShow .card .by[hidden]{display:none}
#motsShow audio{display:none}
#motsShow .bar .chb{width:auto;min-width:clamp(44px,2.8vw,60px);border-radius:999px;padding:0 14px 0 10px;display:inline-flex;align-items:center;justify-content:center;gap:6px;font-size:clamp(18px,1.15vw,26px)}
#motsShow .bar .chb .nl{font:600 clamp(14px,.9vw,20px)/1 "Alegreya Sans",system-ui,sans-serif}
#motsShow .bar .chb[aria-expanded=true]{background:#1d2140;color:#E9D093}
#motsShow .bar button:focus-visible,#motsShow .chm button:focus-visible{outline:3px solid #D4A657;outline-offset:2px}
#motsShow .chbk{position:absolute;inset:0;pointer-events:auto;background:rgba(5,6,12,.35);z-index:3}
#motsShow .chm{position:absolute;z-index:4;pointer-events:auto;display:grid;grid-template-columns:1fr;gap:2px;margin:0;padding:6px;min-width:min(17em,calc(100vw - 32px));max-width:calc(100vw - 32px);box-sizing:border-box;overflow-y:auto;background:rgba(12,14,30,.97);border:1px solid rgba(212,166,87,.6);border-radius:14px;box-shadow:0 10px 40px rgba(0,0,0,.55)}
#motsShow .chm[hidden]{display:none}
#motsShow .chm button{appearance:none;display:flex;align-items:center;gap:.7em;width:100%;min-height:44px;padding:6px 12px;border:0;border-left:3px solid transparent;border-radius:8px;background:transparent;color:#F1E6C8;font:500 clamp(15px,1vw,22px)/1.2 "Alegreya Sans",system-ui,sans-serif;text-align:left;cursor:pointer}
#motsShow .chm button:hover{background:#1d2140}
#motsShow .chm button .cn{flex:0 0 2.2em;font:400 1.05em/1 "Playfair Display","GFS Didot",Georgia,serif;color:#D4A657;text-align:center}
#motsShow .chm button[aria-current=true]{border-left-color:#D4A657;background:rgba(212,166,87,.14);color:#E9D093}
@media (max-height:500px) and (min-aspect-ratio:6/5){#motsShow .chm{grid-template-columns:1fr 1fr;grid-template-rows:repeat(4,auto);grid-auto-flow:column;min-width:min(30em,calc(100vw - 32px))}}
#motsShow .ticks{position:absolute;left:0;right:0;bottom:0;height:max(7px,.8vh);pointer-events:none}
#motsShow .ticks i{position:absolute;bottom:0;width:2px;height:100%;margin-left:-1px;background:rgba(241,230,200,.6)}
html.mots-show #lsBack{display:none}
html.mots-show #lsPanel{z-index:9400}
html.mots-show #lsPanel,html.mots-show #lsPanel *{visibility:visible!important}
@media (max-width:600px){#motsShow .bar .nr,#motsShow .bar .chb{padding:0;width:44px;min-width:0}#motsShow .bar .nr .nl,#motsShow .bar .chb .nl{display:none}#motsShow .bar{gap:4px;padding:4px 6px}#motsShow .bar .t{min-width:0}}
#motsShow .bar .t{font:clamp(14px,.9vw,22px)/1 "IBM Plex Mono",ui-monospace,monospace;color:#AEA791;padding:0 6px;min-width:8em;text-align:center}
/* a narrow phone: the elapsed time only (the progress line shows the rest), so ☰ fits in the bar */
@media (max-width:430px){#motsShow .bar .t{min-width:0;padding:0 2px}#motsShow .bar .t .tt{display:none}}
#motsShow .prog{position:absolute;left:0;bottom:0;height:max(3px,.3vh);background:#D4A657;width:0;transition:width 1s linear}
#motsShow .tap{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);pointer-events:auto;appearance:none;border:0;background:#D4A657;color:#14110A;font:700 20px/1 "Alegreya Sans",system-ui,sans-serif;padding:18px 28px;border-radius:999px;cursor:pointer;display:none}
@media (max-width:760px){#motsShow .cap{left:3vw;right:3vw;max-width:none;bottom:10vh}}
/* a portrait screen: the captions get the lower part of the screen and the picture moves up into the space above them */
@media (max-aspect-ratio:1/1){
html.mots-show{--showB:max(42vh,300px)}
html.mots-show.mots-proj #orrery,html.mots-show.mots-proj #dial,html.mots-show.mots-proj #scene{top:0!important;height:calc(100vh - var(--showB))!important}
#motsShow iframe{height:calc(100% - var(--showB))}
#motsShow::before{content:"";position:absolute;left:0;right:0;bottom:0;height:var(--showB);background:#05060c}
#motsShow .cap{left:3vw;right:3vw;max-width:none;bottom:auto;top:calc(100vh - var(--showB) + 1.5vh);max-height:calc(var(--showB) - 1.5vh - 72px);overflow-y:auto;padding:2vh 4vw;box-sizing:border-box}
#motsShow .cap h2{font-size:clamp(20px,6vw,44px)}
#motsShow .cap p{font-size:clamp(14px,3.9vw,26px)}
#motsShow .card{z-index:2}
html.mots-show #lsPanel{top:calc((100vh - var(--showB))/2);max-height:calc(100vh - var(--showB) - 16px)}
}
/* a landscape screen: the captions get a column of their own on the left and the picture (the orrery, the flight, the band's dial) moves into
   the space to its right, so a caption never covers it; the title cards still fill the screen */
@media (min-aspect-ratio:6/5) and (min-width:761px){
html.mots-show{--showL:clamp(280px,34vw,640px)}
html.mots-show.mots-proj #orrery,html.mots-show.mots-proj #dial,html.mots-show.mots-proj #scene{left:var(--showL)!important;width:calc(100vw - var(--showL))!important}
#motsShow iframe{left:var(--showL);width:calc(100% - var(--showL))}
#motsShow::before{content:"";position:absolute;left:0;top:0;bottom:0;width:var(--showL);background:#05060c}
#motsShow .cap{left:2.2vw;right:auto;width:calc(var(--showL) - 4.4vw);max-width:none;bottom:auto;top:50%;transform:translateY(calc(-50% + 12px));max-height:86vh;overflow:hidden;box-sizing:border-box}
#motsShow .cap.on{transform:translateY(-50%)}
#motsShow .cap h2{font-size:clamp(22px,2.5vw,56px)}
#motsShow .cap p{font-size:clamp(14px,1.3vw,30px)}
#motsShow .cap .k{font-size:clamp(11px,.95vw,20px)}
#motsShow .card{z-index:2}
html.mots-show #lsPanel{left:calc(var(--showL) + (100vw - var(--showL))/2);width:min(34em,calc(100vw - var(--showL) - 32px));top:45%;max-height:calc(100vh - 96px)}
}
@media (min-aspect-ratio:6/5) and (min-width:761px) and (max-height:500px){#motsShow .cap{padding:1.6vh 1.6vw}#motsShow .cap h2{font-size:clamp(18px,2.2vw,40px);margin-bottom:.6vh}#motsShow .cap p{font-size:clamp(12px,1.25vw,22px);line-height:1.35}}
`;
document.head.appendChild(css);
let showQ=null,el=null,frame=null,curPg='dial',i=-1,left=0,timer=null,tick=null,paused=false,elapsed=0,idleT=null,gen=0,held=false;
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
function capFor(sc){
  // a thinker's own texts from the dial; a language may give the Talk a shorter idea / hear (th_<id>) where the full one cannot fit a phone held sideways
  if(sc.th){const t=A().tt[sc.th],o=T.S['th_'+sc.th]||{};return {k:`${t.when} · ${t.work}`,h:t.name,p:o.p||t.idea,y:o.y||t.hear}}
  return T.S[sc.c]||sc.cap||autoCap(sc);
}
function autoCap(sc){const m=sc.med&&/^th:(.+)/.exec(sc.med),t=m&&A()&&A().tt&&A().tt[m[1]];if(t)return {k:`${t.when} · ${t.work}`,h:t.name,p:t.hear||''};return {k:'',h:sc.dance||sc.med||''}}
// a long caption (Macrobius, Ptolemy) on a short screen (a phone held sideways, 800×360): its text shrinks until it fits the space
// (to about 62 %), and only past that does the caption scroll; reset and fitted again when the window changes
function fitCap(cap){if(!cap)return;const els=[...cap.querySelectorAll('.k,h2,p')];els.forEach(e=>{e.style.fontSize='';e.style.lineHeight=''});cap.style.overflowY='';
  const base=els.map(e=>parseFloat(getComputedStyle(e).fontSize)||16);let k=1;
  for(let i=0;i<6&&cap.scrollHeight>cap.clientHeight+1;i++){k=Math.max(.62,k*Math.min(.96,Math.sqrt(cap.clientHeight/cap.scrollHeight)));els.forEach((e,j)=>{e.style.fontSize=(base[j]*k).toFixed(1)+'px';e.style.lineHeight='1.32'})}
  if(cap.scrollHeight>cap.clientHeight+1)cap.style.overflowY='auto'}
addEventListener('resize',()=>{const c=document.querySelector('#motsShow .cap.on');if(c)fitCap(c)});
/* ---- narration: Urania, the Muse of astronomy, reads each caption aloud. Her recorded clips are in voice/<lang>/talk/<key>.mp3 with an
   index.json of {key:[seconds,hash]}: the hash is of the caption as shown, so a clip whose text has since changed (a thinker's texts can be
   edited in the dial's table) is not played, and the device's own speech reads the new text instead. The clips are fetched when needed
   (the service worker keeps them once heard), never precached. While she speaks the music steps back, and a scene lasts at least as long
   as her reading and a breath. ---- */
const NARR={"en":{"b":"Narrate","big":"Narrate the talk","t":"Read the captions aloud","by":"I am Urania, the Muse of astronomy, and I will be your guide."},"pl":{"b":"Lektor","big":"Prelekcja z lektorem","t":"Czytaj podpisy na głos","by":"Jestem Urania, muza astronomii, i będę twoją przewodniczką."},"cy":{"b":"Adrodd","big":"Adrodd y sgwrs","t":"Darllen y capsiynau’n uchel","by":"Wrania ydw i, Awen seryddiaeth, a fi fydd eich tywysydd."},"de":{"b":"Vorlesen","big":"Den Vortrag vorlesen","t":"Die Texte laut vorlesen","by":"Ich bin Urania, die Muse der Astronomie, und ich führe dich durch diesen Vortrag."},"es":{"b":"Narrar","big":"Narrar la charla","t":"Leer los textos en voz alta","by":"Soy Urania, la musa de la astronomía, y seré tu guía."},"fr":{"b":"Narration","big":"Écouter la narration","t":"Lire les textes à voix haute","by":"Je suis Uranie, la muse de l’astronomie, et je serai votre guide."},"it":{"b":"Narrazione","big":"Ascolta la narrazione","t":"Leggi i testi ad alta voce","by":"Sono Urania, la musa dell’astronomia, e sarò la tua guida."},"zh":{"b":"朗读","big":"朗读讲解","t":"朗读字幕","by":"我是乌拉尼亚，司掌天文的缪斯，由我为你讲解。"},"ja":{"b":"朗読","big":"解説を朗読で聴く","t":"字幕を読み上げます","by":"わたしは天文をつかさどるムーサ、ウーラニアーです。この解説をご案内します。"},"vi":{"b":"Đọc lời","big":"Nghe đọc bài thuyết trình","t":"Đọc to phụ đề","by":"Tôi là Urania, nàng thơ của thiên văn học, và tôi sẽ dẫn đường cho bạn."},"bg":{"b":"Разказ","big":"Представянето с разказвач","t":"Чети надписите на глас","by":"Аз съм Урания, музата на астрономията, и ще те водя."},"pt":{"b":"Narração","big":"Narrar a apresentação","t":"Ler as legendas em voz alta","by":"Eu sou Urânia, a musa da astronomia, e vou guiar você."},"nn":{"b":"Les opp","big":"Les opp foredraget","t":"Les biletteksta høgt","by":"Eg er Urania, muse for astronomien, og eg skal vere guiden din."},"nb":{"b":"Les opp","big":"Les opp foredraget","t":"Les bildetekstene høyt","by":"Jeg er Urania, astronomiens muse, og jeg skal være guiden din."}};
const NL=(document.documentElement.lang||'en').slice(0,2),NT=NARR[NL]||NARR.en,CJ=/^(zh|ja)$/.test(NL);
const BCP={en:'en-GB',pl:'pl-PL',cy:'cy-GB',de:'de-DE',es:'es-ES',fr:'fr-FR',it:'it-IT',zh:'zh-CN',ja:'ja-JP',vi:'vi-VN',bg:'bg-BG',pt:'pt-BR',nn:'nn-NO',nb:'nb-NO'};
const NDELAY=1.1,BREATH=1.6;  // seconds before she starts (the caption fades in first), and of quiet after she ends
let narrOn=false;try{narrOn=localStorage.getItem('mots.talk.narrate')==='1'}catch(e){}
let nEndT=0,NX=null,nxP=null,nAudio=null,nBusy=false,nPend=null,nWait=false,nGen=0,nTTS=false,nKey='',nWatch=0;
const nBlob=new Map(),nBase=()=>(NL==='en'?'':'../')+'voice/'+NL+'/talk/';
const keyOf=sc=>sc.th?'th_'+sc.th:sc.c;
function h32(s){let h=0x811c9dc5;for(let k=0;k<s.length;k++){h^=s.charCodeAt(k);h=Math.imul(h,0x01000193)>>>0}return ('0000000'+h.toString(16)).slice(-8)}
function hashOf(sc){const c=capFor(sc);return h32([c.k||'',c.h||'',c.p||'',c.y||''].join('\n')+(keyOf(sc)==='intro'?'\n'+NT.by:''))}
function loadIndex(){return nxP||(nxP=fetch(nBase()+'index.json').then(r=>r.ok?r.json():null).then(j=>{NX=j&&j.clips||{};return NX}).catch(()=>{NX={};return NX}))}
const clipOK=sc=>{try{const x=NX&&NX[keyOf(sc)];return !!x&&x[1]===hashOf(sc)}catch(e){return false}};
// what she says: the caption in a spoken form (the clips were recorded from the same text, with the numbers written out in words)
function spoken(sc){const c=capFor(sc),k=keyOf(sc),p=c.p||'';let a;
  if(sc.th)a=[c.h,p,T.youHear+(CJ?'：':': ')+c.y];
  else if(k==='orb')a=[c.h,c.k.replace(/\s*[（(][^)）]*[)）]\s*$/,''),p];
  else if(k==='end')a=[c.k,c.h];
  else if(k==='langs')a=[c.h,p.split(/\((?:Brasil|nynorsk)\)[.。]?\s*/).pop()];   // the words after the list of languages (its last name ends in brackets)
  else a=[c.k.indexOf(' · ')>0?c.k.split(' · ').slice(1).join(' '):'',c.h,p.replace(/ · /g,CJ?'、':', ')];
  if(k==='intro')a.push(NT.by);
  return a.filter(x=>x&&x.trim()).map(s=>s.replace(/\s*[（(][^()（）]*\d[^()（）]*[)）]/g,'').replace(/ \/ /g,CJ?'，':', ').trim()).map(s=>/[.!?…”»"。！？」]$/.test(s)?s:s+(CJ?'。':'.')).join(' ')}
// how long she takes: the recorded length, or for the device's speech an estimate from the text
const nDur=sc=>clipOK(sc)?NX[keyOf(sc)][0]:spoken(sc).length/(CJ?6:14.5)+1;
const durOf=k=>{const sc=SC[k];return narrOn&&NX?Math.max(sc.d,Math.ceil(NDELAY+nDur(sc)+BREATH+(sc.say?SAYD:0))):sc.d};
const elapsedTo=k=>{let s=0;for(let j=0;j<k;j++)s+=durOf(j);return s};
const total=()=>elapsedTo(SC.length);
// the music of whatever page is playing steps back gently (the dial's and the flight's spectrum-sheet duck, the dance page's talkDuck)
function nDuck(on){try{const w=frame?frame.contentWindow:window,M=w.MOTS||{},f=M.talkDuck||M.sheetDuck;if(f)f(on)}catch(e){}}
function nStop(){nGen++;nBusy=false;nEndT=0;nPend=null;nWait=false;clearTimeout(nWatch);if(nAudio){try{nAudio.pause()}catch(e){}}
  if(nTTS){try{speechSynthesis.cancel()}catch(e){}nTTS=false}nDuck(false)}
// the scene's own time is up but she is still speaking: the next scene waits for her, then a breath
function nHold(){if(narrOn&&(nBusy||nPend)){nWait=true;return true}return false}
// a scene whose god introduces himself (say:): he speaks a moment after she has finished, never over her, and the next scene waits for him too
const SAYD=9.6;
function nEnd(g){if(g!==nGen)return;nBusy=false;nEndT=Date.now();clearTimeout(nWatch);setTimeout(()=>{if(g===nGen&&!nBusy)nDuck(false)},400);
  const sc=SC[i];let more=0;if(sc&&sc.say&&nKey===keyOf(sc)&&!paused){let a=null;try{a=sc.pg==='dial'?A():frame&&frame.contentWindow.MOTS&&frame.contentWindow.MOTS.app}catch(e){}
    if(a&&a.speak){setTimeout(()=>{if(g===nGen&&!paused)a.speak(sc.say)},600);more=SAYD}}
  if(nWait){nWait=false;timer=setTimeout(()=>{if(g===nGen&&!paused)advance()},(BREATH+more)*1000)}}
function narrate(sc){nStop();if(!narrOn||!el)return;const g=nGen;nPend=sc;nKey=keyOf(sc);
  setTimeout(async()=>{await loadIndex();if(g!==nGen||!el||paused||nPend!==sc)return;nPlay(sc,g)},NDELAY*1000)}
function blobOf(key){if(nBlob.has(key))return nBlob.get(key);const p=fetch(nBase()+key+'.mp3').then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>URL.createObjectURL(b));nBlob.set(key,p);p.catch(()=>nBlob.delete(key));return p}
async function nPlay(sc,g){nPend=null;nBusy=true;nDuck(true);const key=keyOf(sc);
  if(clipOK(sc)){try{const u=await blobOf(key);if(g!==nGen)return;nAudio.src=u;nAudio.dataset.key=key;nAudio.dataset.url=nBase()+key+'.mp3';
      nAudio.onended=()=>nEnd(g);nAudio.onerror=()=>{if(g===nGen)nSpeak(sc,g)};await nAudio.play();
      const nx=SC[i+1];if(nx&&clipOK(nx))blobOf(keyOf(nx)).catch(()=>{});return}catch(e){if(g!==nGen)return}}
  nSpeak(sc,g)}
// a missing clip: the device's own voice in the page's language, sentence by sentence (some engines cut a long utterance short)
function nSpeak(sc,g){const S=window.speechSynthesis;nAudio.removeAttribute('src');nAudio.dataset.key='';
  const vs=S?S.getVoices().filter(v=>v.lang.replace('_','-').toLowerCase().indexOf(NL)===0):[];
  if(!S||!vs.length){nEnd(g);return}
  const v=vs.find(x=>/natural|neural|enhanced|premium|google/i.test(x.name))||vs[0],txt=spoken(sc),parts=txt.match(/[^.!?。！？]+[.!?。！？”」»]*\s*/g)||[txt];
  let k=0;nTTS=true;S.cancel();
  const next=()=>{if(g!==nGen)return;if(k>=parts.length){nTTS=false;nEnd(g);return}const u=new SpeechSynthesisUtterance(parts[k++]);u.lang=BCP[NL]||NL;u.voice=v;u.rate=.95;u.onend=u.onerror=next;S.speak(u)};next();
  // an engine that never says it has finished must not hold the show
  nWatch=setTimeout(()=>{if(g===nGen&&nTTS){try{S.cancel()}catch(e){}nTTS=false;nEnd(g)}},(nDur(sc)*1.6+6)*1000)}
function nPause(p){if(!narrOn)return;
  if(p){if(nAudio&&!nAudio.paused)nAudio.pause();if(nTTS)try{speechSynthesis.pause()}catch(e){}}
  else if(nBusy){if(nTTS)try{speechSynthesis.resume()}catch(e){}else if(nAudio&&nAudio.src)nAudio.play().catch(()=>{});nDuck(true)}
  else if(nPend){const g=nGen;nPlay(nPend,g)}}
function narrUI(){if(!el)return;el.querySelectorAll('.nr,.nbig').forEach(b=>b.setAttribute('aria-pressed',String(narrOn)));const by=el.querySelector('.card .by');if(by)by.hidden=!narrOn}
// turned on or off part-way through a scene: she starts this scene from its beginning, and the scene's length follows
async function setNarr(on){narrOn=!!on;try{localStorage.setItem('mots.talk.narrate',narrOn?'1':'0')}catch(e){}narrUI();if(!el||i<0)return;
  const inScene=durOf(i)-left;if(narrOn)await loadIndex();if(!el)return;
  if(narrOn){narrate(SC[i]);left=Math.max(SC[i].d-inScene,Math.ceil(NDELAY+nDur(SC[i])+BREATH))}else{nStop();left=Math.max(1,SC[i].d-inScene)}
  elapsed=elapsedTo(i);if(!paused)arm()}
function caption(sc){
  const c=capFor(sc),card=el.querySelector('.card'),cap=el.querySelector('.cap'),g=gen;
  card.classList.remove('on');cap.classList.remove('on');
  // (Martin 26 Dec: "the narrate button shows up twice during the talk") while the opening card's big "Narrate the talk" shows, the
  // control bar's 🔊 Narrate is hidden, so exactly one Narrate is on screen; it comes back with the next scene
  el.classList.toggle('nbig-on',!!(sc.card&&sc===SC[0]));
  setTimeout(()=>{if(!el||g!==gen)return;
    if(sc.card){card.innerHTML=`<div class="k">${esc(c.k)}</div><h1>${esc(c.h)}</h1>${c.p?`<p>${esc(c.p)}</p>`:''}`+(sc===SC[0]?`<button type="button" class="nbig" aria-pressed="${narrOn}"><span aria-hidden="true">🔊 </span>${esc(NT.big)}</button><p class="by"${narrOn?'':' hidden'}>${esc(NT.by)}</p>`:'');
      const nb=card.querySelector('.nbig');if(nb)nb.onclick=()=>setNarr(!narrOn);card.classList.add('on')}
    else{cap.innerHTML=`<div class="k">${esc(c.k)}</div><h2>${esc(c.h)}</h2>${c.p?`<p>${esc(c.p)}</p>`:''}${c.y?`<p><span class="y">${esc(T.youHear)}:</span> ${esc(c.y)}</p>`:''}`;fitCap(cap);cap.classList.add('on')}
  },sc.card?400:700);
}
// the flight and the dance pages run in a frame over the dial (same site), so the show can drive them
// the instruments (the synthesiser and Meditate) are shown as pages, scrolled to the part being talked about; the show leaves the visitor's
// own settings as they were (whatever those pages remember while the show plays them is put back when the frame goes)
const PAGES={flight:'flight.html',dance:'dance.html',synth:'synth.html?show=1&notour',meditate:'meditate.html?show=1'};
const ready=(w,pg)=>w.MOTS&&w.MOTS.projector&&(pg==='flight'?w.MOTS.app:pg==='synth'?w.GSYNTH:pg==='meditate'?w.MEDITATE:true);
let lsSnap=null,lsPend=null;
function lsTake(){try{const S={};for(let k=0;k<localStorage.length;k++){const n=localStorage.key(k);S[n]=localStorage.getItem(n)}return S}catch(e){return null}}
function lsFlush(){const S=lsPend;lsPend=null;if(!S)return;try{const keep=/^mots\.(talk|quality)/,now=[];for(let k=0;k<localStorage.length;k++)now.push(localStorage.key(k));
  now.forEach(n=>{if(keep.test(n))return;if(!(n in S))localStorage.removeItem(n);else if(localStorage.getItem(n)!==S[n])localStorage.setItem(n,S[n])});
  for(const n in S)if(!keep.test(n)&&localStorage.getItem(n)===null)localStorage.setItem(n,S[n])}catch(e){}}
function framed(pg){
  lsFlush();lsSnap=pg==='synth'||pg==='meditate'?lsTake():null;
  // the synthesiser opens on the planets whatever mode it was left in
  if(pg==='synth')try{localStorage.setItem('mots.synthMode','planets')}catch(e){}
  return new Promise(res=>{
    frame=document.createElement('iframe');frame.dataset.pg=pg;frame.allow='autoplay; fullscreen; midi';frame.title=pg;
    frame.src=PAGES[pg]+(PAGES[pg].includes('?')?'':'?show=1');el.insertBefore(frame,el.firstChild);
    frame.onload=async()=>{const w=frame.contentWindow;for(let k=0;k<50&&!ready(w,pg);k++)await wait(100);
      if(pg==='flight'||pg==='dance')try{w.MOTS.projector(true,{noFS:true})}catch(e){}
      // the flight's cards and spectrum sheets that a scene opens stay in sight in its projector view
      if(pg==='flight')try{const st=w.document.createElement('style');st.textContent='html.mots-proj .bspop:not([hidden]),html.mots-proj .bspop:not([hidden]) *,html.mots-proj #bodySheet:not([hidden]),html.mots-proj #bodySheet:not([hidden]) *,html.mots-proj #galSheet:not([hidden]),html.mots-proj #galSheet:not([hidden]) *{visibility:visible!important}html.mots-proj .bspop:not([hidden]),html.mots-proj #bodySheet:not([hidden]),html.mots-proj #galSheet:not([hidden]){z-index:9002!important}';w.document.head.appendChild(st)}catch(e){}
      if(pg==='flight')try{tourUser(w)}catch(e){}
      frame.classList.add('on');res(w)};
  });
}
// (GROUP-TOUR) a tour (o.hold) ends where it is when the visitor takes over in the Flight: a key, the wheel, a drag or a control of the page
// (the show's own clicks are not trusted events, so they do not count)
// (RIDE-FIX, Martin 26 Nov) except on a ride's own controls (❚❚ / ▶, its speed) and its card, which a tap folds and unfolds
function tourUser(w){let d0=null;const end=()=>{if(!PROG||!PROG.hold||held||!el)return;clearTimeout(timer);held=true;try{w.MOTS.app.tourStop()}catch(e){}};
  const o={capture:true,passive:true},own=e=>!!(e.target&&e.target.closest&&e.target.closest('#rideCtl,#rideCard'));
  w.addEventListener('keydown',e=>{if(e.isTrusted&&!own(e))end()},o);w.addEventListener('wheel',e=>{if(e.isTrusted&&!own(e))end()},o);
  w.addEventListener('pointerdown',e=>{d0=e.isTrusted&&!own(e)?{x:e.clientX,y:e.clientY}:null},o);w.addEventListener('pointerup',()=>{d0=null},o);
  w.addEventListener('pointermove',e=>{if(d0&&e.isTrusted&&Math.hypot(e.clientX-d0.x,e.clientY-d0.y)>10){d0=null;end()}},o);
  w.addEventListener('click',e=>{if(e.isTrusted&&!own(e)&&e.target&&e.target.closest&&e.target.closest('button,a,input,select,.chip,[role=button]'))end()},o)}
// (the page's sound is closed only as the frame goes, after its own stop has suspended it: the flight suspends 0.6 s after its stop, and a
// suspend on a context already closed is an uncaught error)
function dropFrame(){if(!frame)return;const f=frame;frame=null;let c=null;try{const w=f.contentWindow;w.MOTS&&w.MOTS.app&&w.MOTS.app.stop();c=w.MOTS&&w.MOTS.audioCtx&&w.MOTS.audioCtx();if(c&&c.state==='running')c.suspend().catch(()=>{})}catch(e){}f.classList.remove('on');
  if(lsSnap){lsPend=lsSnap;lsSnap=null}setTimeout(()=>{try{if(c&&c.state!=='closed')c.close().catch(()=>{})}catch(e){}f.remove();lsFlush()},900)}
async function toPage(pg){
  if(pg===curPg)return pg==='dial'?null:frame&&frame.contentWindow;
  if(curPg!=='dial')dropFrame();
  curPg=pg;
  if(pg==='dial'){MOTS.hold=false;const c=ctxDial();if(c&&c.state==='suspended')try{await c.resume()}catch(e){}await A().start();return null}
  A().stop();MOTS.hold=true;{const c=ctxDial();if(c&&c.state==='running')setTimeout(()=>{if(curPg!=='dial')c.suspend()},400)}const w=await framed(pg);
  if(pg==='flight')await w.MOTS.app.start();
  return w;
}
// later in the same scene (nothing happens if the show has moved on, or is paused)
const later=(ms,fn)=>{const g=gen;setTimeout(()=>{if(g===gen&&el&&!paused)try{fn()}catch(e){console.warn('show',e)}},ms)};
const into=(w,sel,block)=>{try{const e=typeof sel==='string'?w.document.querySelector(sel):sel;if(e)e.scrollIntoView({behavior:'smooth',block:block||'start'})}catch(e){}};
// the flight: what a scene opened (a body's card, a spectrum, the deep sky's sheet) is put away before the next
function flyTidy(w){try{const x=w.document.querySelector('.bspop .gx');if(x)x.click()}catch(e){}try{w.MOTS.light.spectrum.close()}catch(e){}try{w.FLYG&&w.FLYG.closeSheet()}catch(e){}}
// every named moon sings: on course for Titan, and its card with its facts
function flyMoons(a,w){const k=a._probe(o=>o.byId.saturn.moons.findIndex(m=>/^Titan\b/.test(m.name)));if(k<0)return;const id='saturn:'+k;a.travel(id);
  later(9000,()=>a._probe(o=>o.openBodyPop(id,w.innerWidth*.62,w.innerHeight*.32)))}
// Pallas, Athena's asteroid: its card, then its measured spectrum heard as a chord
function flySpectrum(a,w){a.travel('pallas');later(2500,()=>a._probe(o=>o.openBodyPop('pallas',w.innerWidth*.62,w.innerHeight*.32)));
  later(17000,()=>{flyTidy(w);const nm=a._probe(o=>o.byId.pallas&&(o.byId.pallas.name||o.byId.pallas.god))||'Pallas';w.MOTS.light.spectrum.open({id:'pallas',name:nm})})}
// the Horsehead, then its bright lines as a chord
async function flyDeep(a,w){const F=w.FLYG;if(!F)return;try{await F.ready()}catch(e){}F.ds.jump('b33');later(16000,()=>F.ds.sheet('b33'))}
// the Galactic year: above the Milky Way, played
async function flyGYear(a,w){const F=w.FLYG;if(!F)return;try{await F.ready()}catch(e){}F.jump('above');later(1800,()=>{F.gyear.GY.dismissed=false;F.gyear.start()})}
// the synthesiser: playing the planets or the Galaxy, the matrix and the sequencer, the score written as it plays
async function synthGo(w,k){const d=w.document,G=w.GSYNTH;
  // whichever of its scenes the show starts at (a chapter, ⏮), the synthesiser is playing
  const play=()=>{const pl=d.getElementById('play');if(pl&&pl.getAttribute('aria-pressed')!=='true')pl.click()};
  // leaving the Score scene for another of the synthesiser's: the score the view started writing is stopped and put away, and the sky is back
  // (when the frame itself goes, the page goes with it, and what it remembered is restored)
  if(k!=='score'){try{if(w.MOTS.score&&w.MOTS.score.on){const sb=d.getElementById('scoreBtn');if(sb)sb.click()}const sp=d.getElementById('scorePanel');if(sp)sp.remove();
    const sk=d.querySelector('#floorSw button[data-v="sky"]');if(sk&&sk.getAttribute('aria-pressed')!=='true')sk.click()}catch(e){}}
  if(k==='planets'||k==='galaxy'){
    if(G){if(k==='galaxy'&&!G.active)await G.activate(!narrOn);else if(k==='planets'&&G.active)G.deactivate()}
    into(w,'.deck');later(15000,()=>into(w,'#strips','start'))}
  play();
  if(k==='matrix'){const m=d.getElementById('mx');into(w,m&&m.closest('section')||m);later(18000,()=>into(w,'#seqCard'))}
  else if(k==='score'){const b=d.querySelector('#floorSw button[data-v="score"]');if(b&&b.getAttribute('aria-pressed')!=='true')b.click();into(w,'.card.sky')}}
// Meditate: the Sun's own oscillations, a short session with the breathing guide (Hestia welcomes it when Urania is not speaking)
// a programme's quiet part in Meditate: that soundscape, in slow phrases, its god introducing it unless the narration speaks
function medScape(w,id){const M=w.MEDITATE;if(!M)return;const S=M.S;S.hestia=S.gods=!narrOn;S.len=0;
  try{M.setScape(id,false)}catch(e){}const b=w.document.getElementById('play');if(b&&S.state!=='running')b.click();else if(S.state!=='running')M.begin()}
function medGo(w){const M=w.MEDITATE;if(!M)return;const S=M.S;S.hestia=S.gods=!narrOn;S.pat='44';S.len=5;
  try{M.setScape('sun',false)}catch(e){}const b=w.document.getElementById('play');if(b&&S.state!=='running')b.click();else if(S.state!=='running')M.begin();
  into(w,'#hearth','center')}
async function danceDo(w,sc){
  const d=w.document,b=d.querySelector(`#style button[data-v="${sc.dance}"]`);if(b)b.click();else if(w.MOTS&&w.MOTS.dance&&w.MOTS.dance.set)w.MOTS.dance.set(sc.dance);
  if(sc.sky!=null){const s=d.getElementById('dpb');if(s){s.value=sc.sky;s.dispatchEvent(new Event('input'))}}
  if(!w.__showPlaying){await wait(150);const pl=d.getElementById('play');if(pl){pl.click();w.__showPlaying=true}}
}
async function run(n){
  if(paused&&el){paused=false;try{MOTS.projPaused=false;if(frame)frame.contentWindow.MOTS.projPaused=false}catch(e){}const b=el.querySelector('.pp');b.textContent='❚❚';b.title=T.pause;const c=ctxOf();if(c&&c.state==='suspended')c.resume().catch(()=>{})}
  clearTimeout(timer);gen++;held=false;i=Math.max(0,Math.min(SC.length-1,n));const sc=SC[i],g=gen;
  elapsed=elapsedTo(i);left=durOf(i);caption(sc);narrate(sc);
  try{
    lsClose();
    const w=await toPage(sc.pg);if(g!==gen)return;
    if(sc.pg==='dial'){if(sc.go)await sc.go(A());if(sc.th){A().interp('athens');A().thinker(sc.th)}}
    else if(sc.pg==='flight'){flyTidy(w);if(sc.go)await sc.go(w.MOTS.app,w)}
    else if(sc.pg==='dance'){await danceDo(w,sc);if(sc.auto&&!sc.cap){const b=w.document.querySelector(`#style button[data-v="${sc.dance}"]`);if(b&&g===gen){sc.cap={k:'',h:b.textContent.trim()};caption(sc)}}}
    else if(sc.go)await sc.go(w);
  }catch(e){console.warn('show',e)}
  checkSound();if(!paused)arm();
}
// (TALK-CH) the movement is over: the sound holds, and a card offers the rest of the talk or the home page
function chDone(){if(!el)return;try{document.dispatchEvent(new CustomEvent('mots-chend'))}catch(e){}   // (BOOK) the book's next-chapter bar (home_link.js)
  const c0=CH.filter(k=>k<=i).pop(),c=T.S[SC[c0].c]||T_ALL.en.S[SC[c0].c]||{};pause(true);
  let d=el.querySelector('.chend');if(!d){d=document.createElement('div');d.className='chend';el.appendChild(d)}
  d.innerHTML=`<div class="k">${esc(c.k||'')}</div><h2>${esc(c.h||'')}</h2><p>${esc(CHW[0])}</p><div class="cb"><button type="button" class="go">▶ ${esc(CHW[1])}</button><a class="hm" href="home.html">${esc(CHW[2])}</a></div>`;
  d.querySelector('.go').onclick=()=>{d.remove();const n=CHEND;CHEND=null;run(n)};d.querySelector('.hm').onclick=()=>{stop()};
  try{d.querySelector('.go').focus({preventScroll:true})}catch(e){}}
function lsClose(){const x=document.getElementById('lsX');if(x)x.click()}
function advance(){if(CHEND!=null&&i+1===CHEND){chDone();return}   // (TALK-CH) the end of the movement asked for
  if(i<SC.length-1)run(i+1);else if(loopOn){elapsed=0;run(0)}else if(PROG&&PROG.hold)held=true;else stop()}
function arm(){clearTimeout(timer);if(SC[i]&&SC[i].group)return;timer=setTimeout(()=>{if(nHold())return;const w=narrOn?BREATH*1000-(Date.now()-nEndT):0;if(w>0)timer=setTimeout(()=>{if(!paused)advance()},w);else advance()},left*1000)}
function fmt(s){s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function tickUI(){if(!el)return;if(!paused)left=Math.max(0,left-1);const done=elapsed+(SC[i]?durOf(i)-left:0),all=total();
  el.querySelector('.t').innerHTML=fmt(done)+'<span class="tt"> / '+fmt(all)+'</span>';ticks();el.querySelector('.prog').style.width=(100*done/all)+'%';
  if(nBusy&&!paused)nDuck(true)}
// a browser may hold the sound back until it gets a tap: offer one
const ctxDial=()=>{try{return MOTS.audioCtx&&MOTS.audioCtx()}catch(e){return null}};
const ctxOf=()=>{try{const w=frame?frame.contentWindow:window;return w.MOTS&&w.MOTS.audioCtx&&w.MOTS.audioCtx()}catch(e){return null}};
function checkSound(){setTimeout(()=>{if(!el)return;const c=ctxOf();el.querySelector('.tap').style.display=c&&c.state==='suspended'?'block':'none'},1800)}
// pause holds both the clock of the show and the sound of whatever page is playing (its audio is suspended, so it resumes exactly where it was)
function pause(p){paused=p;const b=el.querySelector('.pp');b.textContent=p?'▶':'❚❚';b.title=p?T.play:T.pause;
  // the dial and the dance page wake a suspended sound by themselves unless told the hold is deliberate
  try{MOTS.projPaused=p}catch(e){}try{if(frame)frame.contentWindow.MOTS.projPaused=p}catch(e){}
  const c=ctxOf();if(c&&c.state!=='closed'){try{p?c.suspend():c.resume()}catch(e){}}
  nPause(p);if(p)clearTimeout(timer);else if(!nWait)arm();
  if(SC[i]&&SC[i].group&&frame)try{frame.contentWindow.MOTS.app.tourHold(p)}catch(e){}}
// ⏮ ⏭: within a group's tour, its previous or next member
function stepOr(d){const sc=SC[i];if(sc&&sc.group){try{if(frame&&frame.contentWindow.MOTS.app.tourStep(d))held=false}catch(e){}return}run(i+d)}
function wake(){if(!el)return;el.classList.remove('idle');clearTimeout(idleT);idleT=setTimeout(()=>{if(el&&!chIsOpen())el.classList.add('idle')},3000)}
/* ---- the chapters: ☰ in the bar opens the movements (with the opening), the one playing marked; a choice starts that movement's title card,
   just as ⏮ ⏭ step (run), so the page, the music and the narration follow. Arrow keys move through the list, Escape or a tap outside closes it.
   Each movement's start is also a tick on the progress line. ---- */
let CH=SC.map((x,k)=>x.ch?k:-1).filter(k=>k>=0);
const chIsOpen=()=>!!(el&&!el.querySelector('.chm').hidden);
const chNow=()=>{let c=CH[0];for(const k of CH)if(k<=i)c=k;return c};
function chOpen(on){if(!el)return;const m=el.querySelector('.chm'),b=el.querySelector('.chb'),bk=el.querySelector('.chbk');
  if(!on){if(m.hidden)return;m.hidden=true;bk.hidden=true;b.setAttribute('aria-expanded','false');wake();return}
  const cur=chNow();
  m.innerHTML=CH.map(k=>{const c=T.S[SC[k].c]||T_ALL.en.S[SC[k].c],first=k===CH[0];
    return `<button type="button" role="menuitem" data-i="${k}"${k===cur?' aria-current="true"':''}><span class="cn" aria-hidden="true">${first?'✦':esc(c.k)}</span><span>${esc(first?(T.opening||T_ALL.en.opening):c.h)}</span></button>`}).join('');
  m.querySelectorAll('button').forEach(x=>x.onclick=()=>{CHEND=null;chOpen(false);el.querySelector('.chb').focus({preventScroll:true});run(+x.dataset.i)});
  // above the bar, at its right-hand edge, never taller than the space above it
  const r=el.querySelector('.bar').getBoundingClientRect();m.style.right=Math.max(8,innerWidth-r.right)+'px';m.style.bottom=(innerHeight-r.top+8)+'px';m.style.maxHeight=Math.max(120,r.top-16)+'px';
  m.hidden=false;bk.hidden=false;b.setAttribute('aria-expanded','true');el.classList.remove('idle');clearTimeout(idleT);
  (m.querySelector('[aria-current=true]')||m.querySelector('button')).focus({preventScroll:true})}
function chKey(e){const m=el.querySelector('.chm'),its=[...m.querySelectorAll('button')],k=its.indexOf(document.activeElement);
  if(e.key==='Escape'){e.preventDefault();e.stopPropagation();chOpen(false);el.querySelector('.chb').focus({preventScroll:true});return}
  const mv=e.key==='ArrowDown'||e.key==='ArrowRight'?1:e.key==='ArrowUp'||e.key==='ArrowLeft'?-1:0;
  if(mv){e.preventDefault();e.stopPropagation();its[(k+mv+its.length)%its.length].focus();return}
  if(e.key==='Home'||e.key==='End'){e.preventDefault();e.stopPropagation();its[e.key==='Home'?0:its.length-1].focus();return}
  if(e.key==='Tab'){chOpen(false);return}
  // Enter and Space press the focused item (the button's own click); nothing else reaches the show's keys while the list is open
  if(e.key===' '||e.key==='Enter')e.stopPropagation()}
let tickTot=0;
function ticks(){const all=total();if(!el||all===tickTot)return;tickTot=all;el.querySelector('.ticks').innerHTML=CH.slice(1).map(k=>`<i style="left:${(100*elapsedTo(k)/all).toFixed(3)}%"></i>`).join('')}
function key(e){if(!el)return;if(chIsOpen()){chKey(e);return}if(e.key===' '){e.preventDefault();pause(!paused)}else if(e.key==='ArrowRight'){e.preventDefault();stepOr(1)}else if(e.key==='ArrowLeft'){e.preventDefault();stepOr(-1)}else if(e.key==='Escape')stop();else if((e.key==='n'||e.key==='N')&&!e.ctrlKey&&!e.metaKey&&!e.altKey)setNarr(!narrOn)}
// outside the website itself (a preview, say) the show opens on the website, where it can drive every page
const SITE='https://newbroman.github.io/Music_of_the_Spheres/';
const onSite=()=>/(^|\.)github\.io$|^localhost$|^127\.0\.0\.1$/.test(location.hostname);
async function start(o){
  if(o&&!o.keys)o=null;
  if(!onSite()){window.open(SITE+((document.documentElement.lang||'en').slice(0,2)==='en'?'':document.documentElement.lang.slice(0,2)+'/')+'index.html?'+(o?'prog='+encodeURIComponent(JSON.stringify(o)):'show=1'),'_blank','noopener');return}
  if(el)return;useProg(o);const tour=document.getElementById('tour');if(tour)tour.remove();
  document.documentElement.classList.add('mots-show');
  el=document.createElement('div');el.id='motsShow';
  el.innerHTML=`<div class="card"></div><div class="cap"></div><button type="button" class="tap">${T.tap}</button><div class="bar"><button type="button" class="pv" title="${T.prev}" aria-label="${T.prev}">⏮</button><button type="button" class="pp" title="${T.pause}" aria-label="${T.pause}">❚❚</button><button type="button" class="nx" title="${T.next}" aria-label="${T.next}">⏭</button><button type="button" class="nr" aria-pressed="${narrOn}" title="${NT.t}" aria-label="${NT.b}"><span aria-hidden="true">🔊</span><span class="nl" aria-hidden="true">${NT.b}</span></button><button type="button" class="chb" aria-haspopup="true" aria-expanded="false" aria-controls="motsChm" title="${T.chapters||T_ALL.en.chapters}" aria-label="${T.chapters||T_ALL.en.chapters}"><span aria-hidden="true">☰</span><span class="nl" aria-hidden="true">${T.chapters||T_ALL.en.chapters}</span></button><span class="t"></span><button type="button" class="x" title="${T.exit}" aria-label="${T.exit}">✕</button></div><div class="prog"></div><div class="ticks"></div><div class="chbk" hidden></div><div class="chm" id="motsChm" role="menu" hidden aria-label="${T.chapters||T_ALL.en.chapters}"></div>`;
  if(PROG&&PROG.caps==='none')el.classList.add('nocap');
  // (GROUP-TOUR) a tour's Flight can be touched: a drag or a tap on its controls takes over, and ends the tour where it is
  if(PROG&&PROG.hold)el.classList.add('tour');
  if(PROG&&PROG.caps){narrOn=PROG.caps==='narr';narrUI()}
  document.body.appendChild(el);
  el.querySelector('.pv').onclick=()=>stepOr(-1);el.querySelector('.nx').onclick=()=>stepOr(1);el.querySelector('.pp').onclick=()=>pause(!paused);el.querySelector('.x').onclick=stop;el.querySelector('.nr').onclick=()=>setNarr(!narrOn);
  el.querySelector('.chb').onclick=()=>chOpen(!chIsOpen());el.querySelector('.chbk').onclick=()=>chOpen(false);
  nAudio=document.createElement('audio');nAudio.id='motsNarr';nAudio.preload='auto';el.appendChild(nAudio);
  el.querySelector('.tap').onclick=()=>{const c=ctxOf();if(c)c.resume();el.querySelector('.tap').style.display='none'};
  addEventListener('keydown',key,true);addEventListener('pointermove',wake);addEventListener('pointerdown',wake,true);wake();
  if(window.MOTS&&MOTS.projector)MOTS.projector(true);
  setTimeout(()=>dispatchEvent(new Event('resize')),60);
  showQ=null;try{const phone=matchMedia('(hover:none)').matches||/Android|iPhone|iPad/i.test(navigator.userAgent);
    if(phone&&MOTS.quality&&MOTS.setQuality&&MOTS.quality()!=='eco'&&MOTS.quality()!=='min'&&localStorage.getItem('mots.quality.manual')!=='1'){showQ=MOTS.quality();MOTS.setQuality('eco')}}catch(e){}
  paused=false;curPg='dial';tick=setInterval(tickUI,1000);
  try{await A().start()}catch(e){}
  if(narrOn)await Promise.race([loadIndex(),wait(3000)]);
  // (TALK-CH) from a movement's title card, to the next movement's
  const from=CHGO&&CH_BY[CHGO]?SC.findIndex(x=>x.card&&x.c===CH_BY[CHGO]):-1;CHGO=null;
  if(from>0){const nx=CH.find(k=>k>from);CHEND=nx!=null?nx:null}else CHEND=null;
  await run(from>0?from:0);
}
function stop(){
  CHEND=null;CHGO=null;lsClose();tickTot=0;nStop();paused=false;try{MOTS.projPaused=false}catch(e){}
  clearTimeout(timer);clearInterval(tick);gen++;removeEventListener('keydown',key,true);removeEventListener('pointermove',wake);removeEventListener('pointerdown',wake,true);
  dropFrame();MOTS.hold=false;if(el){el.remove();el=null}if(PROG){useProg(null);try{narrOn=localStorage.getItem('mots.talk.narrate')==='1'}catch(e){}}document.documentElement.classList.remove('mots-show');
  curPg='dial';try{A().stop()}catch(e){}{const c=ctxDial();if(c&&c.state==='suspended')c.resume().catch(()=>{})}
  if(showQ&&MOTS.setQuality){MOTS.setQuality(showQ);showQ=null}
  if(window.MOTS&&MOTS.projector&&document.documentElement.classList.contains('mots-proj'))MOTS.projector(false);
}
window.MOTS=window.MOTS||{};MOTS.show={start,stop,held:()=>held,scenes:SC,full:FULL,keyOf,build:buildProg,prog:()=>PROG,total:TOTAL,go:n=>el&&run(n),narrate:setNarr,narr:()=>({on:narrOn,busy:nBusy,pending:!!nPend,tts:nTTS,key:nKey,clip:nAudio?nAudio.dataset.key||'':'',src:nAudio?nAudio.currentSrc:'',index:NX,stale:NX?SC.filter(x=>!clipOK(x)).map(keyOf):null,total:total(),scene:i,left})};
// a Show button beside Stage, and an entry in the Extras menu
const add=()=>{
  // the dial's shell (lang.js) shows "The talk" beside the site navigation; the Show pill is only for a page without it
  const st=document.getElementById('stageBtn');if(st&&!document.getElementById('showBtn')&&!document.getElementById('guide')){const b=document.createElement('button');b.type='button';b.id='showBtn';b.className=st.className;b.style.cssText=st.style.cssText;b.textContent='▶ '+(T.btn||T.show);b.title=T.title;b.onclick=start;st.insertAdjacentElement('afterend',b)}
  const menu=document.querySelector('.extras .menu');if(menu&&!document.getElementById('showLink')){const a=document.createElement('a');a.href='#';a.id='showLink';a.textContent='▶ '+(T.btn||T.title);a.title=T.title;a.onclick=e=>{e.preventDefault();const d=menu.closest('details');if(d)d.open=false;start()};menu.prepend(a)}
};
const boot=()=>{add();
  // opened as ?show=1 or index.html#talk (the "The talk" links of the other pages): one tap starts the show (browsers need it for sound)
  if(ASKED&&onSite())offer()};
// read at once: the dial itself rewrites the hash to its thinker as it starts
const asked=()=>/[?&]show(=1)?\b/.test(location.search)||/^#(talk|show)(&ch=[a-z]+)?$/i.test(location.hash);
// (TALK-CH) the movement to start at, from #talk&ch=<movement>
const ASKCH=(location.hash.match(/^#(?:talk|show)&ch=([a-z]+)$/i)||[])[1]||null;
// ?prog=… : a programme chosen in the Stage guide on another page (or the website opened from a preview)
let ASKP=null;try{const q=new URLSearchParams(location.search).get('prog');if(q){ASKP=JSON.parse(q);if(!ASKP||!Array.isArray(ASKP.keys))ASKP=null}}catch(e){ASKP=null}
if(ASKP){try{history.replaceState(null,'',location.pathname)}catch(e){}}
const ASKED=asked()||!!ASKP;if(ASKED&&location.hash){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}
function offer(){
  if(location.hash){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}
  const t=document.getElementById('tour');if(t)t.remove();
  let b=document.getElementById('showOffer');if(b)return;
  b=document.createElement('button');b.type='button';b.id='showOffer';const P=ASKP&&(!MOTS.stageOpen||MOTS.stageOpen())?ASKP:null;
  b.innerHTML='<span style="display:block">▶ '+esc(P&&P.title||T.btn||T.title)+'</span><span style="display:block;margin-top:8px;font-size:15px;font-weight:400;opacity:.85">'+T.tap+'</span>';
  b.style.cssText='position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:9600;max-width:calc(100vw - 32px);appearance:none;border:0;background:#D4A657;color:#14110A;font:700 24px/1.15 "Alegreya Sans",system-ui,sans-serif;padding:22px 34px;border-radius:28px;cursor:pointer;box-shadow:0 10px 40px rgba(0,0,0,.6);text-align:center';
  if(!P&&ASKCH&&CH_BY[ASKCH]){const c=T.S[CH_BY[ASKCH]]||T_ALL.en.S[CH_BY[ASKCH]];if(c)b.firstChild.textContent='▶ '+(T.btn||T.title)+' · '+c.h}   // (TALK-CH)
  b.onclick=()=>{b.remove();if(P){if(P.out&&MOTS.setOut)try{MOTS.setOut(P.out)}catch(e){}start(P)}else{CHGO=ASKCH;start()}};document.body.appendChild(b);
}
// the hash can also change while the dial is open (a link on this page, or the back button)
addEventListener('hashchange',()=>{if(/^#(talk|show)$/i.test(location.hash)&&onSite())offer()});   // (a #talk&ch= link arriving by a hash change opens the whole talk)
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(boot,50));else setTimeout(boot,50);
})();
/*SHOW-END*/
