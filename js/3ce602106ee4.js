
/* ================= THE LOCAL GROUP YEAR (lgyear.js): ten billion years of the Local Group, as music =================
   Used by the Flight (above the Local Group, fly_lgyear.js). Plain browser JS; the only global is window.LGYEAR. The positions today are
   the app's own (galaxy.js: GALAXY.galaxy(id), galaxyPos, K.R0, K.V0, the Sun's peculiar motion), so the dots start on the galaxies drawn.
   THE MODEL (stated on the card, "Why it is music"):
   · six galaxies, each a Hernquist sphere (potential −GM/(r + a)), pulled by all the others: a pair feels −G Mi Mj/(r + aij) with
     aij = √(ai² + aj²), so the sum is a true potential and the energy is conserved without friction (tested: < 1 % over 10 Gyr);
   · masses (M☉): the Milky Way 1.0 (±0.2) ×10¹² and Andromeda 1.3 (±0.4) ×10¹², Triangulum 3 (±1) ×10¹¹, the LMC 1.5 (±0.5) ×10¹¹
     (Sawala et al. 2025, Nature Astronomy — their fiducial values); the SMC 2.4×10⁹ (its dynamical mass, Di Teodoro et al. 2019); the
     Sagittarius dwarf 4×10⁸ (Vasiliev & Belokurov 2020, the remnant today). Scales a: the Milky Way 25 kpc, which gives its measured
     2.1×10¹¹ M☉ within 21 kpc (Watkins et al. 2019); the LMC 15 kpc, its 2×10¹⁰ within 8.7 kpc (van der Marel & Kallivayalil 2014:
     1.7×10¹⁰); Andromeda 25, Triangulum 10, the SMC 2, Sagittarius 1.5 kpc;
   · velocities today: the LMC and the SMC from their HST proper motions (Kallivayalil et al. 2013), the Sagittarius dwarf from Gaia
     (Vasiliev & Belokurov 2020), Andromeda as each future says, all with the app's line-of-sight velocities, distances and Sun (R0 8.21 kpc,
     V0 233.1 km/s, Schönrich et al. 2010); Triangulum moving relative to Andromeda as Patel et al. 2017a found (HST and VLBA proper motions:
     152 km/s towards it, 133 km/s across), it stays Andromeda's satellite in "A near miss" and falls into the Milky Way at about 5 Gyr (4.9) in "They merge" (published simulations show both outcomes);
   · dynamical friction: Chandrasekhar's formula for the lighter galaxy of each pair inside the heavier one's r200, its halo's density and an
     isothermal dispersion (v_c/√2), Coulomb logarithm ½ ln(1 + (r/ε)²) with ε from the satellite's scale (Jethwa et al. 2016, as Sawala
     et al. 2025), the force shared so momentum is conserved. Not modelled: tidal stripping (the Sagittarius dwarf is being torn apart: its
     strikes fade), the galaxies' changing shapes, the rest of the Local Group;
   · leapfrog (kick–drift–kick), 0.5 Myr steps, 10 Gyr, in the frame of the Local Group's centre of mass (its drift removed for drawing).
   TWO FUTURES within the published uncertainties (the card says ≈ 50 % chance of a merger within 10 Gyr, Sawala et al. 2025; illustrations,
   not predictions; the Milky Way 1.0×10¹² M☉ in both):
   "They merge": Andromeda 1.7×10¹² M☉ (+1σ) moving as HST and its satellites say (van der Marel et al. 2012a: (66.1, −76.3, 45.1) km/s,
     109 km/s towards us, 17 km/s across). The model: first pass 5.2 Gyr at 88 kpc, second 7.6 Gyr at 36 kpc, merged (within 20 kpc for
     good) at 7.95 Gyr (Sawala et al.: median 7.6 Gyr);
   "A near miss": Andromeda 1.3×10¹² M☉ (the central value) moving as Gaia EDR3 says, its proper motion taken 20 % larger (Salomon et al.
     2021: (48.98, −36.85) µas/yr ± (10.5, 8.1), so +0.9σ in each): about 84 km/s across. The model: they pass 7.3 Gyr from now, 249 kpc
     apart, and part (Sawala et al.: passes wider than about 200 kpc do not merge).
   Both: the LMC sinks into the Milky Way in about 4 Gyr (merged at 4.0–4.1 Gyr; Cautun et al. 2019: 2.4 Gyr), the SMC into the LMC in about
   2 Gyr; the Sagittarius dwarf's pericentres 15–16 kpc, apocentres 46–48 kpc, 0.69 Gyr apart (Johnston et al. 1999: 13 and 41 kpc,
   0.55–0.75 Gyr; Law & Majewski 2010: 0.85 Gyr); Triangulum's first pericentre round Andromeda 1.1–1.2 Gyr from now at 136–153 kpc
   (Patel et al. 2017a: none closer than 100 kpc in the last 3 Gyr; a long-period orbit if Andromeda is massive).
   THE MUSIC (stated on the card, "The rules"):
   · each satellite's orbit is a rhythm: a soft strike at each pericentre (closest to its host), its pitch its orbital frequency (once per
     orbit, pericentre to pericentre) raised 63 octaves — the same for all, so the ratios are true (a 1-Gyr orbit = 292 Hz);
   · the Milky Way and Andromeda hold a drone each, in their own colours: the first rings of their rotation chords (the Flight's 61-octave
     rule, ≈ 110 Hz for the Milky Way). Andromeda's sits above the Milky Way's by their distance — a semitone for every 50 kpc — so the
     interval closes as they approach; both swell at a close pass; merged, the two drones become one; a near miss opens the interval again;
   · the LMC's fall is a glide (its angle swept per unit time round the Milky Way, raised 63 octaves) that rises as it sinks and ends in the
     Milky Way's drone when it merges;
   · each galaxy is heard from where it is on the screen (stereo panners only).
   Calm: soft attacks, long decays, nothing sustained above −40 dBFS per partial, a voice budget (24 desktop / 12 phone / 8 eco and lightest),
   the page's own limiter after it. Time: ¼ Gyr a second by default (¼, ½, 1, 2: the whole run in 40, 20, 10 or 5 s). */
(function(){
'use strict';
const TAU=2*Math.PI,DEG=Math.PI/180;
const LANG=((typeof document!=='undefined'&&document.documentElement.lang)||'en').slice(0,2);
/* ---------- the words: every string the Local Group year shows (en here; the other eleven languages are written by lgyear_i18n.py between the markers, mirroring these keys).
   full: each galaxy's name as the subject of a sentence; toH / withH: the host galaxies after "closest to" / "merged with" (the case some languages need) ---------- */
/*LGY-TEXTS*/const TX_ALL={"en":{"title":"Local Group year",
"chip":"Local Group year",
"play":"♪ Play the Local Group year",
"again":"♪ Play again",
"stop":"■ Stop",
"pause":"❚❚",
"resume":"▶",
"pauseL":"Pause",
"resumeL":"Resume",
"close":"Close",
"lead":"Ten billion years of our neighbourhood as music: the Milky Way and Andromeda falling together, Triangulum, the Magellanic Clouds and the Sagittarius dwarf on their orbits.",
"future":"Future",
"merge":"They merge",
"miss":"A near miss",
"odds":"Recent work finds roughly a 50 % chance that the Milky Way and Andromeda merge within 10 billion years (Sawala et al. 2025). The two futures are illustrations within the uncertainties, not predictions.",
"spd":"Billion years a second",
"mergedName":"Milky Way + Andromeda",
"one":"The Milky Way and Andromeda: one galaxy",
"rate":"{g} billion years a second",
"date":"{d}",
"now":"Today",
"gyr":"{n} billion years",
"gyrK":1,
"fut":"{n} billion years from now",
"sep":"Milky Way – Andromeda: {d} kpc ({ly} million light years)",
"ev":{"peri":"{n} passes closest to {h}","pass":"The Milky Way and Andromeda pass, {d} kpc apart","merge":"The Milky Way and Andromeda merge","lmerge":"The LMC merges with the Milky Way","end":"10 billion years: the end of the run"},
"legend":"Trails: the Milky Way (gold), Andromeda (blue-white), Triangulum (pale blue), the Magellanic Clouds (red-orange), the Sagittarius dwarf (violet). Seen from above the plane of their motion.",
"names":{"mw":"Milky Way","m31":"Andromeda","m33":"Triangulum","lmc":"LMC","smc":"SMC","sgr":"Sagittarius dwarf"},
"full":{"mw":"the Milky Way","m31":"Andromeda","m33":"Triangulum","lmc":"the LMC","smc":"the SMC","sgr":"the Sagittarius dwarf"},
"toH":{"mw":"the Milky Way","m31":"Andromeda","lmc":"the LMC"},
"withH":{"mw":"the Milky Way","m31":"Andromeda","lmc":"the LMC"},
"merged":"merged with {h}",
"rules":"The rules",
"why":"Why it is music",
"r":["Rhythm: each satellite sounds a soft strike when it passes closest to its host (its pericentre): the Sagittarius dwarf round the Milky Way about every {sgr}, the SMC round the LMC, Triangulum round Andromeda.","Pitch: each strike is its orbit’s frequency (once per orbit) raised 63 octaves, the same for every galaxy, so the ratios are true: an orbit of a billion years is 292 Hz; the Sagittarius dwarf plays {fsgr} Hz.","The Milky Way and Andromeda each hold a drone: the first rings of their rotation chords (the Milky Way about {fmw} Hz). Andromeda’s sits above by their distance, a semitone for every 50 kpc: {st} semitones today. The interval closes as they approach, both swell at a close pass; when they merge the two drones become one.","The Large Magellanic Cloud is on its first fall towards us: a slow glide (the angle it sweeps round the Milky Way, raised 63 octaves) that rises as it sinks, until it merges.","Each galaxy is heard from where it is on the screen. The Sagittarius dwarf is being torn apart by the Milky Way’s tides, so its strikes fade."],
"e":["<b>Falling together.</b> Andromeda is 2.5 million light years away and coming towards us at about 110 km/s. Whether it hits depends on its sideways motion, a few tens of km/s that is very hard to measure (a proper motion of a few millionths of a degree a year), and on the masses of the two galaxies. Hubble found it moving almost straight at us (van der Marel et al. 2012); Gaia finds more sideways motion (Salomon et al. 2021).","<b>Fifty-fifty.</b> Following thousands of possible starting points, Sawala et al. (2025) find about a 50 % chance of a merger within 10 billion years. Triangulum’s pull makes a merger more likely, the Large Magellanic Cloud’s less. Here the first future uses a heavier Andromeda and Hubble’s motion; the second Andromeda’s middle mass and Gaia’s motion, a little more sideways (within its errors).","<b>Friction.</b> A galaxy moving through another’s dark matter drags a wake behind it, which pulls it back (dynamical friction, Chandrasekhar 1943). That is why a close pass leads to a merger, and why the Large Magellanic Cloud, a tenth of the Milky Way’s mass, will sink into it within a few billion years (Cautun et al. 2019).","<b>Where this model differs.</b> In “They merge” Triangulum also falls into the Milky Way, at about 5 billion years; published simulations show both outcomes, depending on Andromeda’s and Triangulum’s masses and motions. The Large Magellanic Cloud merges with the Milky Way at about 4 billion years here (Cautun et al. 2019 give about 2.4), and the Small Magellanic Cloud sinks into it within about 2 billion years, so it strikes only once.","<b>Kepler, one scale up.</b> The planets’ year is set by the Sun’s mass and their distance; so is a satellite galaxy’s. The Sagittarius dwarf goes round in about a billion years, Triangulum round Andromeda in several: the same law, a thousand million times slower — raised 63 octaves, a melody."],
"src":"Sources: van der Marel et al. 2012, 2019; Kallivayalil et al. 2013; Brunthaler et al. 2005; Patel et al. 2017; Vasiliev & Belokurov 2020; Salomon et al. 2021; Watkins et al. 2019; Cautun et al. 2019; Sawala et al. 2025.",
"model":"Model: six galaxies as soft spheres pulling on each other, with dynamical friction; no tidal stripping. Masses and motions within the published ranges.",
"tapHint":"Tap a dot for its name."},
"pl":{"title":"Rok Grupy Lokalnej",
"chip":"Rok Grupy Lokalnej",
"play":"♪ Zagraj rok Grupy Lokalnej",
"again":"♪ Zagraj ponownie",
"stop":"■ Stop",
"pause":"❚❚",
"resume":"▶",
"pauseL":"Pauza",
"resumeL":"Wznów",
"close":"Zamknij",
"lead":"Dziesięć miliardów lat naszego sąsiedztwa jako muzyka: Droga Mleczna i Andromeda spadają ku sobie, a Trójkąt, Obłoki Magellana i Karłowata Galaktyka Strzelca krążą po swoich orbitach.",
"future":"Przyszłość",
"merge":"Łączą się",
"miss":"Mijają się",
"odds":"Najnowsze prace dają około 50 % szans, że Droga Mleczna i Andromeda połączą się w ciągu 10 miliardów lat (Sawala et al. 2025). Obie przyszłości to ilustracje w granicach niepewności, a nie prognozy.",
"spd":"Miliardy lat na sekundę",
"mergedName":"Droga Mleczna + Andromeda",
"one":"Droga Mleczna i Andromeda: jedna galaktyka",
"rate":"{g} mld lat na sekundę",
"date":"{d}",
"now":"Dziś",
"gyr":"{n} mld lat",
"gyrK":1,
"fut":"za {n} mld lat",
"sep":"Droga Mleczna – Andromeda: {d} kpc ({ly} mln lat świetlnych)",
"ev":{"peri":"{n} przechodzi najbliżej {h}","pass":"Droga Mleczna i Andromeda mijają się w odległości {d} kpc","merge":"Droga Mleczna i Andromeda łączą się","lmerge":"Wielki Obłok Magellana łączy się z Drogą Mleczną","end":"10 miliardów lat: koniec przebiegu"},
"legend":"Ślady: Droga Mleczna (złoty), Andromeda (niebiesko-biały), Trójkąt (bladoniebieski), Obłoki Magellana (czerwono-pomarańczowy), Karłowata Galaktyka Strzelca (fioletowy). Widok z góry na płaszczyznę ich ruchu.",
"names":{"mw":"Droga Mleczna","m31":"Andromeda","m33":"Trójkąt","lmc":"WOM","smc":"MOM","sgr":"Karłowata Galaktyka Strzelca"},
"full":{"mw":"Droga Mleczna","m31":"Andromeda","m33":"Trójkąt","lmc":"Wielki Obłok Magellana","smc":"Mały Obłok Magellana","sgr":"Karłowata Galaktyka Strzelca"},
"toH":{"mw":"Drogi Mlecznej","m31":"Andromedy","lmc":"Wielkiego Obłoku Magellana"},
"withH":{"mw":"Drogą Mleczną","m31":"Andromedą","lmc":"Wielkim Obłokiem Magellana"},
"merged":"scalenie z {h}",
"rules":"Reguły",
"why":"Dlaczego to muzyka",
"r":["Rytm: każda galaktyka satelitarna wydaje ciche uderzenie, gdy przechodzi najbliżej swojego gospodarza (w perycentrum): Karłowata Galaktyka Strzelca wokół Drogi Mlecznej mniej więcej co {sgr}, Mały Obłok Magellana wokół Wielkiego, Trójkąt wokół Andromedy.","Wysokość dźwięku: każde uderzenie ma częstotliwość swojej orbity (raz na obieg) podniesioną o 63 oktawy, taką samą dla każdej galaktyki, więc proporcje są prawdziwe: orbita trwająca miliard lat daje 292 Hz; Karłowata Galaktyka Strzelca gra {fsgr} Hz.","Droga Mleczna i Andromeda mają po jednym burdonie: to pierwsze dzwonienia ich akordów rotacji (Droga Mleczna około {fmw} Hz). Burdon Andromedy leży wyżej o ich odległość, półton na każde 50 kpc: dziś {st} półtonów. Interwał zamyka się w miarę zbliżania, oba burdony narastają przy bliskim przejściu; gdy galaktyki się połączą, dwa burdony stają się jednym.","Wielki Obłok Magellana spada ku nam po raz pierwszy: to powolne glissando (kąt, który zakreśla wokół Drogi Mlecznej, podniesiony o 63 oktawy), które rośnie, gdy Obłok się zapada, aż do połączenia.","Każdą galaktykę słychać stamtąd, gdzie jest na ekranie. Karłowata Galaktyka Strzelca jest rozrywana przez pływy Drogi Mlecznej, więc jej uderzenia zanikają."],
"e":["<b>Spadają ku sobie.</b> Andromeda jest oddalona o 2,5 miliona lat świetlnych i zbliża się do nas z prędkością około 110 km/s. To, czy się zderzymy, zależy od jej ruchu bocznego, kilkudziesięciu km/s, który bardzo trudno zmierzyć (ruch własny rzędu kilku milionowych stopnia na rok), oraz od mas obu galaktyk. Hubble znalazł ją poruszającą się niemal prosto na nas (van der Marel et al. 2012); Gaia widzi więcej ruchu bocznego (Salomon et al. 2021).","<b>Pół na pół.</b> Śledząc tysiące możliwych punktów startu, Sawala et al. (2025) znajdują około 50 % szans na połączenie w ciągu 10 miliardów lat. Przyciąganie Trójkąta zwiększa szansę na połączenie, a Wielkiego Obłoku Magellana ją zmniejsza. Tu pierwsza przyszłość używa cięższej Andromedy i ruchu z Hubble’a; druga środkowej masy Andromedy i ruchu z Gai, nieco bardziej bocznego (w granicach jego błędów).","<b>Tarcie.</b> Galaktyka poruszająca się w ciemnej materii innej ciągnie za sobą smugę, która ją hamuje (tarcie dynamiczne, Chandrasekhar 1943). Dlatego bliskie przejście kończy się połączeniem i dlatego Wielki Obłok Magellana, o masie jednej dziesiątej Drogi Mlecznej, zapadnie się w nią w ciągu kilku miliardów lat (Cautun et al. 2019).","<b>Czym ten model się różni.</b> W „Łączą się” Trójkąt także spada na Drogę Mleczną, po około 5 miliardach lat; opublikowane symulacje pokazują oba wyniki, zależnie od mas i ruchów Andromedy i Trójkąta. Wielki Obłok Magellana łączy się tu z Drogą Mleczną po około 4 miliardach lat (Cautun et al. 2019 podają około 2,4), a Mały Obłok Magellana zapada się w niego w ciągu około 2 miliardów lat, więc uderza tylko raz.","<b>Kepler, o skalę wyżej.</b> Rok planet wyznaczają masa Słońca i ich odległość; tak samo jest z galaktyką satelitarną. Karłowata Galaktyka Strzelca obiega Drogę Mleczną w około miliard lat, Trójkąt Andromedę w kilka: to samo prawo, tysiąc milionów razy wolniej — podniesione o 63 oktawy, melodia."],
"src":"Źródła: van der Marel et al. 2012, 2019; Kallivayalil et al. 2013; Brunthaler et al. 2005; Patel et al. 2017; Vasiliev & Belokurov 2020; Salomon et al. 2021; Watkins et al. 2019; Cautun et al. 2019; Sawala et al. 2025.",
"model":"Model: sześć galaktyk jako miękkie kule przyciągające się nawzajem, z tarciem dynamicznym; bez zrywania pływowego. Masy i ruchy w granicach opublikowanych zakresów.",
"tapHint":"Dotknij kropki, by zobaczyć nazwę."},
"cy":{"title":"Blwyddyn y Grŵp Lleol",
"chip":"Blwyddyn y Grŵp Lleol",
"play":"♪ Chwarae blwyddyn y Grŵp Lleol",
"again":"♪ Chwarae eto",
"stop":"■ Stopio",
"pause":"❚❚",
"resume":"▶",
"pauseL":"Saib",
"resumeL":"Ailddechrau",
"close":"Cau",
"lead":"Deg biliwn o flynyddoedd o’n cymdogaeth fel cerddoriaeth: y Llwybr Llaethog ac Andromeda’n disgyn at ei gilydd, y Triongl, Cymylau Magellan a chorrach y Saethwr ar eu horbitau.",
"future":"Dyfodol",
"merge":"Maen nhw’n uno",
"miss":"O drwch blewyn",
"odds":"Mae gwaith diweddar yn canfod tua 50 % o siawns y bydd y Llwybr Llaethog ac Andromeda yn uno o fewn 10 biliwn o flynyddoedd (Sawala et al. 2025). Darluniau o fewn yr ansicrwydd yw’r ddau ddyfodol, nid rhagfynegiadau.",
"spd":"Biliynau o flynyddoedd yr eiliad",
"mergedName":"Y Llwybr Llaethog + Andromeda",
"one":"Y Llwybr Llaethog ac Andromeda: un galaeth",
"rate":"{g} biliwn o flynyddoedd yr eiliad",
"date":"{d}",
"now":"Heddiw",
"gyr":"{n} biliwn o flynyddoedd",
"gyrK":1,
"fut":"ymhen {n} biliwn o flynyddoedd",
"sep":"Y Llwybr Llaethog – Andromeda: {d} kpc ({ly} miliwn o flynyddoedd golau)",
"ev":{"peri":"Mae {n} yn pasio agosaf at {h}","pass":"Mae’r Llwybr Llaethog ac Andromeda yn pasio ei gilydd, {d} kpc ar wahân","merge":"Mae’r Llwybr Llaethog ac Andromeda yn uno","lmerge":"Mae Cwmwl Mawr Magellan yn uno â’r Llwybr Llaethog","end":"10 biliwn o flynyddoedd: diwedd y rhediad"},
"legend":"Llwybrau: y Llwybr Llaethog (aur), Andromeda (glas-wyn), y Triongl (glas golau), Cymylau Magellan (coch-oren), corrach y Saethwr (fioled). Wedi’u gweld oddi uchod, ar blân eu symudiad.",
"names":{"mw":"Y Llwybr Llaethog","m31":"Andromeda","m33":"Y Triongl","lmc":"LMC","smc":"SMC","sgr":"Corrach y Saethwr"},
"full":{"mw":"y Llwybr Llaethog","m31":"Andromeda","m33":"galaeth y Triongl","lmc":"Cwmwl Mawr Magellan","smc":"Cwmwl Bach Magellan","sgr":"Corrach y Saethwr"},
"toH":{"mw":"y Llwybr Llaethog","m31":"Andromeda","lmc":"Gwmwl Mawr Magellan"},
"withH":{"mw":"â’r Llwybr Llaethog","m31":"ag Andromeda","lmc":"â Chwmwl Mawr Magellan"},
"merged":"wedi uno {h}",
"rules":"Y rheolau",
"why":"Pam mae’n gerddoriaeth",
"r":["Rhythm: mae pob galaeth loeren yn canu trawiad meddal pan ddaw agosaf at ei chynheiliad (ei pericentr): corrach y Saethwr o amgylch y Llwybr Llaethog tua phob {sgr}, Cwmwl Bach Magellan o amgylch y Cwmwl Mawr, y Triongl o amgylch Andromeda.","Traw: mae pob trawiad yn amledd ei horbit (unwaith bob cylchdro) wedi’i godi 63 wythfed, yr un fath i bob galaeth, felly mae’r cymarebau’n wir: mae orbit o filiwn o flynyddoedd yn 292 Hz; mae corrach y Saethwr yn chwarae {fsgr} Hz.","Mae gan y Llwybr Llaethog ac Andromeda nodyn parhaus yr un: cylch cyntaf eu cordiau cylchdro (y Llwybr Llaethog tua {fmw} Hz). Mae un Andromeda yn uwch o ran y pellter rhyngddynt, hanner tôn am bob 50 kpc: {st} hanner tôn heddiw. Mae’r cyfwng yn cau wrth iddyn nhw nesáu, ac mae’r ddau’n chwyddo wrth basio’n agos; pan fyddan nhw’n uno, daw’r ddau nodyn parhaus yn un.","Mae Cwmwl Mawr Magellan ar ei gwymp cyntaf tuag atom: llithriad araf (yr ongl y mae’n ei hysgubo o amgylch y Llwybr Llaethog, wedi’i chodi 63 wythfed) sy’n codi wrth iddo suddo, nes iddo uno.","Clywir pob galaeth o’r man lle mae hi ar y sgrin. Mae llanw’r Llwybr Llaethog yn rhwygo corrach y Saethwr, felly mae ei drawiadau’n pylu."],
"e":["<b>Disgyn at ei gilydd.</b> Mae Andromeda 2.5 miliwn o flynyddoedd golau i ffwrdd ac yn dod tuag atom ar tua 110 km/s. Mae a fydd yn taro yn dibynnu ar ei symudiad ar led, rhai degau o km/s sy’n anodd iawn eu mesur (mudiant priodol o rai miliynfedau o radd y flwyddyn), ac ar fasau’r ddwy galaeth. Gwelodd Hubble hi’n symud bron yn syth tuag atom (van der Marel et al. 2012); mae Gaia’n gweld mwy o symud ar led (Salomon et al. 2021).","<b>Hanner a hanner.</b> Wrth ddilyn miloedd o fannau cychwyn posibl, mae Sawala et al. (2025) yn cael tua 50 % o siawns o uno o fewn 10 biliwn o flynyddoedd. Mae tyniad y Triongl yn gwneud uno’n fwy tebygol, un Cwmwl Mawr Magellan yn llai tebygol. Yma mae’r dyfodol cyntaf yn defnyddio Andromeda drymach a symudiad Hubble; yr ail fàs canol Andromeda a symudiad Gaia, ychydig yn fwy ar led (o fewn ei wallau).","<b>Ffrithiant.</b> Mae galaeth sy’n symud drwy fater tywyll un arall yn llusgo llwybr y tu ôl iddi, sy’n ei thynnu’n ôl (ffrithiant dynamig, Chandrasekhar 1943). Dyna pam mae pasio agos yn arwain at uno, a pham y bydd Cwmwl Mawr Magellan, degfed ran o fàs y Llwybr Llaethog, yn suddo i mewn iddo o fewn ychydig biliynau o flynyddoedd (Cautun et al. 2019).","<b>Ble mae’r model hwn yn wahanol.</b> Yn “Maen nhw’n uno” mae’r Triongl hefyd yn disgyn i’r Llwybr Llaethog, ar ôl tua 5 biliwn o flynyddoedd; mae efelychiadau cyhoeddedig yn dangos y ddau ganlyniad, gan ddibynnu ar fasau a symudiadau Andromeda a’r Triongl. Mae Cwmwl Mawr Magellan yn uno â’r Llwybr Llaethog ar ôl tua 4 biliwn o flynyddoedd yma (mae Cautun et al. 2019 yn rhoi tua 2.4), ac mae Cwmwl Bach Magellan yn suddo iddo o fewn tua 2 biliwn o flynyddoedd, felly dim ond unwaith y mae’n taro.","<b>Kepler, un raddfa i fyny.</b> Mae blwyddyn y planedau wedi’i phennu gan fàs yr Haul a’u pellter; felly hefyd un galaeth loeren. Mae corrach y Saethwr yn mynd o amgylch mewn tua biliwn o flynyddoedd, y Triongl o amgylch Andromeda mewn sawl un: yr un gyfraith, fil miliwn gwaith yn arafach — wedi’i chodi 63 wythfed, alaw."],
"src":"Ffynonellau: van der Marel et al. 2012, 2019; Kallivayalil et al. 2013; Brunthaler et al. 2005; Patel et al. 2017; Vasiliev & Belokurov 2020; Salomon et al. 2021; Watkins et al. 2019; Cautun et al. 2019; Sawala et al. 2025.",
"model":"Model: chwe galaeth fel sfferau meddal yn tynnu ar ei gilydd, gyda ffrithiant dynamig; dim tynnu llanw. Masau a symudiadau o fewn yr amrediadau cyhoeddedig.",
"tapHint":"Tapiwch ddot am ei enw."},
"de":{"title":"Jahr der Lokalen Gruppe",
"chip":"Jahr der Lokalen Gruppe",
"play":"♪ Das Jahr der Lokalen Gruppe spielen",
"again":"♪ Noch einmal spielen",
"stop":"■ Stopp",
"pause":"❚❚",
"resume":"▶",
"pauseL":"Pause",
"resumeL":"Weiter",
"close":"Schließen",
"lead":"Zehn Milliarden Jahre unserer Nachbarschaft als Musik: die Milchstraße und Andromeda fallen aufeinander zu, dazu die Dreiecksgalaxie, die Magellanschen Wolken und die Sagittarius-Zwerggalaxie auf ihren Bahnen.",
"future":"Zukunft",
"merge":"Sie verschmelzen",
"miss":"Knapp vorbei",
"odds":"Neuere Arbeiten ergeben eine Wahrscheinlichkeit von etwa 50 %, dass die Milchstraße und Andromeda innerhalb von 10 Milliarden Jahren verschmelzen (Sawala et al. 2025). Die beiden Zukünfte sind Illustrationen innerhalb der Unsicherheiten, keine Vorhersagen.",
"spd":"Milliarden Jahre pro Sekunde",
"mergedName":"Milchstraße + Andromeda",
"one":"Die Milchstraße und Andromeda: eine Galaxie",
"rate":"{g} Milliarden Jahre pro Sekunde",
"date":"{d}",
"now":"Heute",
"gyr":"{n} Milliarden Jahre",
"gyrK":1,
"fut":"in {n} Milliarden Jahren",
"sep":"Milchstraße – Andromeda: {d} kpc ({ly} Millionen Lichtjahre)",
"ev":{"peri":"{n} kommt {h} am nächsten","pass":"Die Milchstraße und Andromeda ziehen aneinander vorbei, {d} kpc voneinander entfernt","merge":"Die Milchstraße und Andromeda verschmelzen","lmerge":"Die Große Magellansche Wolke verschmilzt mit der Milchstraße","end":"10 Milliarden Jahre: das Ende des Laufs"},
"legend":"Spuren: die Milchstraße (gold), Andromeda (blauweiß), die Dreiecksgalaxie (hellblau), die Magellanschen Wolken (rotorange), die Sagittarius-Zwerggalaxie (violett). Gesehen von oben auf die Ebene ihrer Bewegung.",
"names":{"mw":"Milchstraße","m31":"Andromeda","m33":"Dreiecksgalaxie","lmc":"LMC","smc":"SMC","sgr":"Sagittarius-Zwerggalaxie"},
"full":{"mw":"die Milchstraße","m31":"Andromeda","m33":"die Dreiecksgalaxie","lmc":"die Große Magellansche Wolke","smc":"die Kleine Magellansche Wolke","sgr":"die Sagittarius-Zwerggalaxie"},
"toH":{"mw":"der Milchstraße","m31":"Andromeda","lmc":"der Großen Magellanschen Wolke"},
"withH":{"mw":"der Milchstraße","m31":"Andromeda","lmc":"der Großen Magellanschen Wolke"},
"merged":"mit {h} verschmolzen",
"rules":"Die Regeln",
"why":"Warum es Musik ist",
"r":["Rhythmus: Jede Satellitengalaxie spielt einen leisen Schlag, wenn sie ihrem Wirt am nächsten kommt (im Perizentrum): die Sagittarius-Zwerggalaxie um die Milchstraße etwa alle {sgr}, die Kleine Magellansche Wolke um die Große, die Dreiecksgalaxie um Andromeda.","Tonhöhe: Jeder Schlag ist die Frequenz seiner Bahn (einmal pro Umlauf), 63 Oktaven angehoben, für jede Galaxie gleich, sodass die Verhältnisse stimmen: eine Bahn von einer Milliarde Jahren ergibt 292 Hz; die Sagittarius-Zwerggalaxie spielt {fsgr} Hz.","Die Milchstraße und Andromeda halten je einen Bordun: die ersten Ringe ihrer Rotationsakkorde (die Milchstraße etwa {fmw} Hz). Der von Andromeda liegt um ihren Abstand darüber, einen Halbton je 50 kpc: heute {st} Halbtöne. Das Intervall schließt sich, wenn sie sich nähern, beide schwellen bei einem nahen Vorbeigang an; verschmelzen sie, werden die beiden Borduntöne zu einem.","Die Große Magellansche Wolke fällt zum ersten Mal auf uns zu: ein langsames Glissando (der Winkel, den sie um die Milchstraße überstreicht, 63 Oktaven angehoben), das steigt, während sie einsinkt, bis sie verschmilzt.","Jede Galaxie ist von dort zu hören, wo sie auf dem Bildschirm steht. Die Sagittarius-Zwerggalaxie wird von den Gezeiten der Milchstraße zerrissen, darum verklingen ihre Schläge."],
"e":["<b>Aufeinander zufallen.</b> Andromeda ist 2,5 Millionen Lichtjahre entfernt und kommt mit etwa 110 km/s auf uns zu. Ob sie uns trifft, hängt von ihrer Seitwärtsbewegung ab, einigen Dutzend km/s, die sehr schwer zu messen sind (eine Eigenbewegung von wenigen Millionstel Grad im Jahr), und von den Massen der beiden Galaxien. Hubble fand sie fast geradewegs auf uns zufliegend (van der Marel et al. 2012); Gaia findet mehr Seitwärtsbewegung (Salomon et al. 2021).","<b>Fifty-fifty.</b> Anhand tausender möglicher Ausgangspunkte finden Sawala et al. (2025) eine Wahrscheinlichkeit von etwa 50 % für eine Verschmelzung innerhalb von 10 Milliarden Jahren. Der Zug der Dreiecksgalaxie macht eine Verschmelzung wahrscheinlicher, der der Großen Magellanschen Wolke weniger wahrscheinlich. Hier nutzt die erste Zukunft eine schwerere Andromeda und Hubbles Bewegung; die zweite Andromedas mittlere Masse und Gaias Bewegung, etwas stärker seitwärts (innerhalb ihrer Fehler).","<b>Reibung.</b> Eine Galaxie, die sich durch die Dunkle Materie einer anderen bewegt, zieht eine Spur hinter sich her, die sie zurückzieht (dynamische Reibung, Chandrasekhar 1943). Darum führt ein naher Vorbeigang zur Verschmelzung, und darum wird die Große Magellansche Wolke, ein Zehntel der Masse der Milchstraße, innerhalb weniger Milliarden Jahre in sie einsinken (Cautun et al. 2019).","<b>Wo dieses Modell abweicht.</b> In „Sie verschmelzen“ fällt auch die Dreiecksgalaxie in die Milchstraße, nach etwa 5 Milliarden Jahren; veröffentlichte Simulationen zeigen beide Ausgänge, je nach den Massen und Bewegungen von Andromeda und der Dreiecksgalaxie. Die Große Magellansche Wolke verschmilzt hier nach etwa 4 Milliarden Jahren mit der Milchstraße (Cautun et al. 2019 nennen etwa 2,4), und die Kleine Magellansche Wolke sinkt innerhalb von etwa 2 Milliarden Jahren in sie ein, sodass sie nur einmal zuschlägt.","<b>Kepler, eine Skala höher.</b> Das Jahr der Planeten wird von der Masse der Sonne und ihrem Abstand bestimmt; bei einer Satellitengalaxie ist es ebenso. Die Sagittarius-Zwerggalaxie läuft in etwa einer Milliarde Jahren um, die Dreiecksgalaxie um Andromeda in mehreren: dasselbe Gesetz, tausend Millionen Mal langsamer — 63 Oktaven angehoben, eine Melodie."],
"src":"Quellen: van der Marel et al. 2012, 2019; Kallivayalil et al. 2013; Brunthaler et al. 2005; Patel et al. 2017; Vasiliev & Belokurov 2020; Salomon et al. 2021; Watkins et al. 2019; Cautun et al. 2019; Sawala et al. 2025.",
"model":"Modell: sechs Galaxien als weiche Kugeln, die einander anziehen, mit dynamischer Reibung; ohne Gezeitenabrieb. Massen und Bewegungen innerhalb der veröffentlichten Bereiche.",
"tapHint":"Punkt antippen, um den Namen zu sehen."},
"es":{"title":"Año del Grupo Local",
"chip":"Año del Grupo Local",
"play":"♪ Tocar el año del Grupo Local",
"again":"♪ Tocar de nuevo",
"stop":"■ Parar",
"pause":"❚❚",
"resume":"▶",
"pauseL":"Pausa",
"resumeL":"Seguir",
"close":"Cerrar",
"lead":"Diez mil millones de años de nuestro vecindario como música: la Vía Láctea y Andrómeda cayendo una hacia la otra, el Triángulo, las Nubes de Magallanes y la enana de Sagitario en sus órbitas.",
"future":"Futuro",
"merge":"Se fusionan",
"miss":"Pasan de largo",
"odds":"Trabajos recientes estiman una probabilidad de alrededor del 50 % de que la Vía Láctea y Andrómeda se fusionen en 10 mil millones de años (Sawala et al. 2025). Los dos futuros son ilustraciones dentro de las incertidumbres, no predicciones.",
"spd":"Miles de millones de años por segundo",
"mergedName":"Vía Láctea + Andrómeda",
"one":"La Vía Láctea y Andrómeda: una galaxia",
"rate":"{g} mil millones de años por segundo",
"date":"{d}",
"now":"Hoy",
"gyr":"{n} mil millones de años",
"gyrK":1,
"fut":"dentro de {n} mil millones de años",
"sep":"Vía Láctea – Andrómeda: {d} kpc ({ly} millones de años luz)",
"ev":{"peri":"{n} pasa más cerca de {h}","pass":"La Vía Láctea y Andrómeda se cruzan, a {d} kpc una de otra","merge":"La Vía Láctea y Andrómeda se fusionan","lmerge":"La Gran Nube de Magallanes se fusiona con la Vía Láctea","end":"10 mil millones de años: el final del recorrido"},
"legend":"Estelas: la Vía Láctea (oro), Andrómeda (blanco azulado), el Triángulo (azul pálido), las Nubes de Magallanes (rojo anaranjado), la enana de Sagitario (violeta). Vistas desde arriba del plano de su movimiento.",
"names":{"mw":"Vía Láctea","m31":"Andrómeda","m33":"Triángulo","lmc":"LMC","smc":"SMC","sgr":"Enana de Sagitario"},
"full":{"mw":"la Vía Láctea","m31":"Andrómeda","m33":"la galaxia del Triángulo","lmc":"la Gran Nube de Magallanes","smc":"la Pequeña Nube de Magallanes","sgr":"la enana de Sagitario"},
"toH":{"mw":"la Vía Láctea","m31":"Andrómeda","lmc":"la Gran Nube de Magallanes"},
"withH":{"mw":"con la Vía Láctea","m31":"con Andrómeda","lmc":"con la Gran Nube de Magallanes"},
"merged":"fusión {h}",
"rules":"Las reglas",
"why":"Por qué es música",
"r":["Ritmo: cada galaxia satélite toca un golpe suave cuando pasa más cerca de su anfitriona (su pericentro): la enana de Sagitario alrededor de la Vía Láctea más o menos cada {sgr}, la Pequeña Nube de Magallanes alrededor de la Grande, el Triángulo alrededor de Andrómeda.","Altura: cada golpe es la frecuencia de su órbita (una vez por vuelta) subida 63 octavas, igual para todas las galaxias, así que las proporciones son reales: una órbita de mil millones de años da 292 Hz; la enana de Sagitario toca {fsgr} Hz.","La Vía Láctea y Andrómeda sostienen cada una un bordón: los primeros anillos de sus acordes de rotación (la Vía Láctea unos {fmw} Hz). El de Andrómeda queda por encima según la distancia entre ambas, un semitono por cada 50 kpc: hoy {st} semitonos. El intervalo se cierra a medida que se acercan y ambos crecen en un paso cercano; cuando se fusionan, los dos bordones se vuelven uno.","La Gran Nube de Magallanes está en su primera caída hacia nosotros: un glissando lento (el ángulo que barre alrededor de la Vía Láctea, subido 63 octavas) que sube a medida que se hunde, hasta que se fusiona.","Cada galaxia se oye desde donde está en la pantalla. La enana de Sagitario está siendo desgarrada por las mareas de la Vía Láctea, así que sus golpes se apagan."],
"e":["<b>Cayendo una hacia la otra.</b> Andrómeda está a 2,5 millones de años luz y se acerca a nosotros a unos 110 km/s. Que choque o no depende de su movimiento lateral, unas pocas decenas de km/s muy difíciles de medir (un movimiento propio de unas millonésimas de grado al año), y de las masas de las dos galaxias. Hubble la encontró moviéndose casi derecha hacia nosotros (van der Marel et al. 2012); Gaia encuentra más movimiento lateral (Salomon et al. 2021).","<b>Cincuenta y cincuenta.</b> Siguiendo miles de puntos de partida posibles, Sawala et al. (2025) encuentran una probabilidad de alrededor del 50 % de fusión en 10 mil millones de años. La atracción del Triángulo hace más probable la fusión; la de la Gran Nube de Magallanes, menos. Aquí el primer futuro usa una Andrómeda más pesada y el movimiento de Hubble; el segundo, la masa central de Andrómeda y el movimiento de Gaia, algo más lateral (dentro de sus errores).","<b>Fricción.</b> Una galaxia que se mueve por la materia oscura de otra arrastra una estela que la frena (fricción dinámica, Chandrasekhar 1943). Por eso un paso cercano lleva a una fusión, y por eso la Gran Nube de Magallanes, con una décima parte de la masa de la Vía Láctea, se hundirá en ella en unos pocos miles de millones de años (Cautun et al. 2019).","<b>En qué difiere este modelo.</b> En «Se fusionan» el Triángulo también cae en la Vía Láctea, hacia los 5 mil millones de años; las simulaciones publicadas muestran ambos resultados, según las masas y los movimientos de Andrómeda y del Triángulo. La Gran Nube de Magallanes se fusiona aquí con la Vía Láctea hacia los 4 mil millones de años (Cautun et al. 2019 dan unos 2,4), y la Pequeña Nube de Magallanes se hunde en ella en unos 2 mil millones de años, de modo que golpea una sola vez.","<b>Kepler, una escala más arriba.</b> El año de los planetas lo fijan la masa del Sol y su distancia; lo mismo ocurre con una galaxia satélite. La enana de Sagitario da la vuelta en unos mil millones de años, el Triángulo alrededor de Andrómeda en varios: la misma ley, mil millones de veces más lenta — subida 63 octavas, una melodía."],
"src":"Fuentes: van der Marel et al. 2012, 2019; Kallivayalil et al. 2013; Brunthaler et al. 2005; Patel et al. 2017; Vasiliev & Belokurov 2020; Salomon et al. 2021; Watkins et al. 2019; Cautun et al. 2019; Sawala et al. 2025.",
"model":"Modelo: seis galaxias como esferas blandas que se atraen entre sí, con fricción dinámica; sin arranque de marea. Masas y movimientos dentro de los rangos publicados.",
"tapHint":"Toca un punto para ver su nombre."},
"fr":{"title":"Année du Groupe local",
"chip":"Année du Groupe local",
"play":"♪ Jouer l’année du Groupe local",
"again":"♪ Rejouer",
"stop":"■ Arrêter",
"pause":"❚❚",
"resume":"▶",
"pauseL":"Pause",
"resumeL":"Reprendre",
"close":"Fermer",
"lead":"Dix milliards d’années de notre voisinage en musique : la Voie lactée et Andromède qui tombent l’une vers l’autre, le Triangle, les Nuages de Magellan et la naine du Sagittaire sur leurs orbites.",
"future":"Futur",
"merge":"Elles fusionnent",
"miss":"Elles se manquent",
"odds":"Des travaux récents trouvent environ 50 % de chances que la Voie lactée et Andromède fusionnent d’ici 10 milliards d’années (Sawala et al. 2025). Les deux futurs sont des illustrations dans les incertitudes, pas des prédictions.",
"spd":"Milliards d’années par seconde",
"mergedName":"Voie lactée + Andromède",
"one":"La Voie lactée et Andromède : une seule galaxie",
"rate":"{g} Ga par seconde",
"date":"{d}",
"now":"Aujourd’hui",
"gyr":"{n} Ga",
"gyrK":1,
"fut":"dans {n} Ga",
"sep":"Voie lactée – Andromède : {d} kpc ({ly} millions d’années-lumière)",
"ev":{"peri":"{n} passe au plus près {h}","pass":"La Voie lactée et Andromède se croisent, à {d} kpc l’une de l’autre","merge":"La Voie lactée et Andromède fusionnent","lmerge":"Le Grand Nuage de Magellan fusionne avec la Voie lactée","end":"10 milliards d’années : la fin du parcours"},
"legend":"Traînées : la Voie lactée (or), Andromède (blanc bleuté), le Triangle (bleu pâle), les Nuages de Magellan (rouge orangé), la naine du Sagittaire (violet). Vu de dessus, dans le plan de leur mouvement.",
"names":{"mw":"Voie lactée","m31":"Andromède","m33":"Triangle","lmc":"LMC","smc":"SMC","sgr":"Naine du Sagittaire"},
"full":{"mw":"la Voie lactée","m31":"Andromède","m33":"la galaxie du Triangle","lmc":"le Grand Nuage de Magellan","smc":"le Petit Nuage de Magellan","sgr":"la naine du Sagittaire"},
"toH":{"mw":"de la Voie lactée","m31":"d’Andromède","lmc":"du Grand Nuage de Magellan"},
"withH":{"mw":"avec la Voie lactée","m31":"avec Andromède","lmc":"avec le Grand Nuage de Magellan"},
"merged":"fusion {h}",
"rules":"Les règles",
"why":"Pourquoi c’est de la musique",
"r":["Rythme : chaque galaxie satellite joue un coup doux quand elle passe au plus près de son hôte (son péricentre) : la naine du Sagittaire autour de la Voie lactée environ tous les {sgr}, le Petit Nuage de Magellan autour du Grand, le Triangle autour d’Andromède.","Hauteur : chaque coup a la fréquence de son orbite (une fois par tour) élevée de 63 octaves, la même pour toutes les galaxies, donc les rapports sont vrais : une orbite d’un milliard d’années donne 292 Hz ; la naine du Sagittaire joue {fsgr} Hz.","La Voie lactée et Andromède tiennent chacune un bourdon : les premiers anneaux de leurs accords de rotation (la Voie lactée environ {fmw} Hz). Celui d’Andromède est plus haut selon leur distance, un demi-ton par 50 kpc : aujourd’hui {st} demi-tons. L’intervalle se resserre à mesure qu’elles s’approchent, et les deux bourdons enflent lors d’un passage proche ; quand elles fusionnent, les deux bourdons n’en font plus qu’un.","Le Grand Nuage de Magellan est dans sa première chute vers nous : un glissando lent (l’angle qu’il balaie autour de la Voie lactée, élevé de 63 octaves) qui monte à mesure qu’il s’enfonce, jusqu’à la fusion.","Chaque galaxie s’entend depuis l’endroit où elle est à l’écran. La naine du Sagittaire est déchirée par les marées de la Voie lactée, si bien que ses coups s’estompent."],
"e":["<b>Tomber l’une vers l’autre.</b> Andromède est à 2,5 millions d’années-lumière et se rapproche de nous à environ 110 km/s. Qu’elle nous heurte ou non dépend de son mouvement latéral, quelques dizaines de km/s très difficiles à mesurer (un mouvement propre de quelques millionièmes de degré par an), et des masses des deux galaxies. Hubble l’a trouvée presque droit sur nous (van der Marel et al. 2012) ; Gaia trouve plus de mouvement latéral (Salomon et al. 2021).","<b>Moitié-moitié.</b> En suivant des milliers de points de départ possibles, Sawala et al. (2025) trouvent environ 50 % de chances de fusion d’ici 10 milliards d’années. L’attraction du Triangle rend la fusion plus probable, celle du Grand Nuage de Magellan moins. Ici le premier futur utilise une Andromède plus lourde et le mouvement de Hubble ; le second la masse médiane d’Andromède et le mouvement de Gaia, un peu plus latéral (dans ses erreurs).","<b>Frottement.</b> Une galaxie qui traverse la matière noire d’une autre traîne derrière elle un sillage qui la retient (frottement dynamique, Chandrasekhar 1943). C’est pourquoi un passage proche mène à une fusion, et pourquoi le Grand Nuage de Magellan, dix fois moins massif que la Voie lactée, s’enfoncera en elle en quelques milliards d’années (Cautun et al. 2019).","<b>Où ce modèle diffère.</b> Dans « Elles fusionnent », le Triangle tombe lui aussi dans la Voie lactée, au bout d’environ 5 milliards d’années ; les simulations publiées montrent les deux issues, selon les masses et les mouvements d’Andromède et du Triangle. Le Grand Nuage de Magellan fusionne ici avec la Voie lactée au bout d’environ 4 milliards d’années (Cautun et al. 2019 donnent environ 2,4), et le Petit Nuage de Magellan s’enfonce en lui en environ 2 milliards d’années, de sorte qu’il ne frappe qu’une fois.","<b>Kepler, une échelle plus haut.</b> L’année des planètes est fixée par la masse du Soleil et leur distance ; il en va de même pour une galaxie satellite. La naine du Sagittaire fait le tour en environ un milliard d’années, le Triangle autour d’Andromède en plusieurs : la même loi, un milliard de fois plus lente — élevée de 63 octaves, une mélodie."],
"src":"Sources : van der Marel et al. 2012, 2019 ; Kallivayalil et al. 2013 ; Brunthaler et al. 2005 ; Patel et al. 2017 ; Vasiliev & Belokurov 2020 ; Salomon et al. 2021 ; Watkins et al. 2019 ; Cautun et al. 2019 ; Sawala et al. 2025.",
"model":"Modèle : six galaxies comme des sphères molles qui s’attirent, avec frottement dynamique ; sans arrachement par les marées. Masses et mouvements dans les fourchettes publiées.",
"tapHint":"Touchez un point pour voir son nom."},
"it":{"title":"Anno del Gruppo Locale",
"chip":"Anno del Gruppo Locale",
"play":"♪ Suona l’anno del Gruppo Locale",
"again":"♪ Suona di nuovo",
"stop":"■ Ferma",
"pause":"❚❚",
"resume":"▶",
"pauseL":"Pausa",
"resumeL":"Riprendi",
"close":"Chiudi",
"lead":"Dieci miliardi di anni del nostro vicinato come musica: la Via Lattea e Andromeda che cadono l’una verso l’altra, il Triangolo, le Nubi di Magellano e la nana del Sagittario sulle loro orbite.",
"future":"Futuro",
"merge":"Si fondono",
"miss":"Si mancano",
"odds":"Lavori recenti trovano una probabilità di circa il 50 % che la Via Lattea e Andromeda si fondano entro 10 miliardi di anni (Sawala et al. 2025). I due futuri sono illustrazioni entro le incertezze, non previsioni.",
"spd":"Miliardi di anni al secondo",
"mergedName":"Via Lattea + Andromeda",
"one":"La Via Lattea e Andromeda: una sola galassia",
"rate":"{g} miliardi di anni al secondo",
"date":"{d}",
"now":"Oggi",
"gyr":"{n} miliardi di anni",
"gyrK":1,
"fut":"tra {n} miliardi di anni",
"sep":"Via Lattea – Andromeda: {d} kpc ({ly} milioni di anni luce)",
"ev":{"peri":"{n} passa più vicino a {h}","pass":"La Via Lattea e Andromeda si incrociano, a {d} kpc di distanza","merge":"La Via Lattea e Andromeda si fondono","lmerge":"La Grande Nube di Magellano si fonde con la Via Lattea","end":"10 miliardi di anni: la fine della corsa"},
"legend":"Scie: la Via Lattea (oro), Andromeda (bianco-azzurro), il Triangolo (azzurro pallido), le Nubi di Magellano (rosso-arancio), la nana del Sagittario (viola). Viste dall’alto del piano del loro moto.",
"names":{"mw":"Via Lattea","m31":"Andromeda","m33":"Triangolo","lmc":"LMC","smc":"SMC","sgr":"Nana del Sagittario"},
"full":{"mw":"la Via Lattea","m31":"Andromeda","m33":"la galassia del Triangolo","lmc":"la Grande Nube di Magellano","smc":"la Piccola Nube di Magellano","sgr":"la nana del Sagittario"},
"toH":{"mw":"alla Via Lattea","m31":"ad Andromeda","lmc":"alla Grande Nube di Magellano"},
"withH":{"mw":"con la Via Lattea","m31":"con Andromeda","lmc":"con la Grande Nube di Magellano"},
"merged":"fusione {h}",
"rules":"Le regole",
"why":"Perché è musica",
"r":["Ritmo: ogni galassia satellite suona un colpo lieve quando passa più vicina al suo ospite (al pericentro): la nana del Sagittario intorno alla Via Lattea circa ogni {sgr}, la Piccola Nube di Magellano intorno alla Grande, il Triangolo intorno ad Andromeda.","Altezza: ogni colpo è la frequenza della sua orbita (una volta per giro) alzata di 63 ottave, uguale per ogni galassia, quindi i rapporti sono veri: un’orbita di un miliardo di anni dà 292 Hz; la nana del Sagittario suona {fsgr} Hz.","La Via Lattea e Andromeda tengono ciascuna un bordone: i primi anelli dei loro accordi di rotazione (la Via Lattea circa {fmw} Hz). Quello di Andromeda sta sopra in ragione della loro distanza, un semitono ogni 50 kpc: oggi {st} semitoni. L’intervallo si chiude mentre si avvicinano, entrambi crescono in un passaggio ravvicinato; quando si fondono, i due bordoni diventano uno.","La Grande Nube di Magellano è alla sua prima caduta verso di noi: un lento glissando (l’angolo che spazza intorno alla Via Lattea, alzato di 63 ottave) che sale mentre affonda, finché si fonde.","Ogni galassia si sente da dove si trova sullo schermo. La nana del Sagittario viene fatta a pezzi dalle maree della Via Lattea, perciò i suoi colpi si spengono."],
"e":["<b>Cadere l’una verso l’altra.</b> Andromeda è a 2,5 milioni di anni luce e si avvicina a noi a circa 110 km/s. Se ci colpirà dipende dal suo moto laterale, poche decine di km/s molto difficili da misurare (un moto proprio di pochi milionesimi di grado all’anno), e dalle masse delle due galassie. Hubble l’ha trovata quasi dritta verso di noi (van der Marel et al. 2012); Gaia trova più moto laterale (Salomon et al. 2021).","<b>Cinquanta e cinquanta.</b> Seguendo migliaia di possibili punti di partenza, Sawala et al. (2025) trovano circa il 50 % di probabilità di una fusione entro 10 miliardi di anni. L’attrazione del Triangolo rende più probabile la fusione, quella della Grande Nube di Magellano meno. Qui il primo futuro usa un’Andromeda più pesante e il moto di Hubble; il secondo la massa centrale di Andromeda e il moto di Gaia, un po’ più laterale (entro i suoi errori).","<b>Attrito.</b> Una galassia che si muove nella materia oscura di un’altra si trascina dietro una scia che la frena (attrito dinamico, Chandrasekhar 1943). Per questo un passaggio ravvicinato porta a una fusione, e per questo la Grande Nube di Magellano, un decimo della massa della Via Lattea, affonderà in essa entro pochi miliardi di anni (Cautun et al. 2019).","<b>Dove questo modello differisce.</b> In «Si fondono» anche il Triangolo cade nella Via Lattea, dopo circa 5 miliardi di anni; le simulazioni pubblicate mostrano entrambi gli esiti, a seconda delle masse e dei moti di Andromeda e del Triangolo. La Grande Nube di Magellano si fonde qui con la Via Lattea dopo circa 4 miliardi di anni (Cautun et al. 2019 ne danno circa 2,4), e la Piccola Nube di Magellano affonda in essa in circa 2 miliardi di anni, così colpisce una volta sola.","<b>Keplero, una scala più su.</b> L’anno dei pianeti è fissato dalla massa del Sole e dalla loro distanza; lo stesso vale per una galassia satellite. La nana del Sagittario compie un giro in circa un miliardo di anni, il Triangolo intorno ad Andromeda in parecchi: la stessa legge, mille milioni di volte più lenta — alzata di 63 ottave, una melodia."],
"src":"Fonti: van der Marel et al. 2012, 2019; Kallivayalil et al. 2013; Brunthaler et al. 2005; Patel et al. 2017; Vasiliev & Belokurov 2020; Salomon et al. 2021; Watkins et al. 2019; Cautun et al. 2019; Sawala et al. 2025.",
"model":"Modello: sei galassie come sfere morbide che si attirano, con attrito dinamico; senza strappi mareali. Masse e moti entro gli intervalli pubblicati.",
"tapHint":"Tocca un punto per vederne il nome."},
"zh":{"title":"本星系群年",
"chip":"本星系群年",
"play":"♪ 播放本星系群年",
"again":"♪ 再播放一次",
"stop":"■ 停止",
"pause":"❚❚",
"resume":"▶",
"pauseL":"暂停",
"resumeL":"继续",
"close":"关闭",
"lead":"邻里的一百亿年化作音乐：银河系与仙女座星系相互坠落，三角座星系、麦哲伦云和人马座矮星系沿各自的轨道运行。",
"future":"未来",
"merge":"它们并合",
"miss":"擦肩而过",
"odds":"近期研究发现，银河系与仙女座星系有大约 50 % 的可能在 100 亿年内并合（Sawala et al. 2025）。这两种未来是在不确定性范围内的示意，而不是预测。",
"spd":"每秒多少亿年",
"mergedName":"银河系 + 仙女座星系",
"one":"银河系与仙女座星系：合为一个星系",
"rate":"每秒 {g} 亿年",
"date":"{d}",
"now":"今天",
"gyr":"{n} 亿年",
"gyrK":10,
"fut":"{n} 亿年后",
"sep":"银河系 – 仙女座星系：{d} kpc（{ly} 百万光年）",
"ev":{"peri":"{n}经过离{h}最近的位置","pass":"银河系与仙女座星系擦肩而过，相距 {d} kpc","merge":"银河系与仙女座星系并合","lmerge":"大麦哲伦云并入银河系","end":"100 亿年：运行结束"},
"legend":"轨迹：银河系（金色）、仙女座星系（蓝白色）、三角座星系（淡蓝色）、麦哲伦云（红橙色）、人马座矮星系（紫色）。从它们运动平面的上方俯视。",
"names":{"mw":"银河系","m31":"仙女座星系","m33":"三角座星系","lmc":"大麦哲伦云","smc":"小麦哲伦云","sgr":"人马座矮星系"},
"full":{"mw":"银河系","m31":"仙女座星系","m33":"三角座星系","lmc":"大麦哲伦云","smc":"小麦哲伦云","sgr":"人马座矮星系"},
"toH":{"mw":"银河系","m31":"仙女座星系","lmc":"大麦哲伦云"},
"withH":{"mw":"银河系","m31":"仙女座星系","lmc":"大麦哲伦云"},
"merged":"并入{h}",
"rules":"规则",
"why":"为什么这是音乐",
"r":["节奏：每个卫星星系在最靠近它的主星系时（近心点）奏出一记轻击：人马座矮星系绕银河系，大约每 {sgr} 一次；小麦哲伦云绕大麦哲伦云；三角座星系绕仙女座星系。","音高：每一记轻击的音高是它轨道的频率（每圈一次）升高 63 个八度，所有星系都一样，所以比例是真实的：一条 10 亿年的轨道对应 292 Hz；人马座矮星系奏 {fsgr} Hz。","银河系和仙女座星系各持一个持续低音：它们旋转和弦的第一环（银河系约 {fmw} Hz）。仙女座星系的低音按两者的距离高于银河系的，每 50 kpc 一个半音：今天是 {st} 个半音。两者靠近时音程收窄，近距离掠过时两个低音都会增强；并合后，两个低音合而为一。","大麦哲伦云正第一次向我们坠落：一段缓慢的滑音（它绕银河系扫过的角度，升高 63 个八度），随着它下沉而上升，直到并入。","每个星系都从它在屏幕上的位置传来。人马座矮星系正被银河系的潮汐撕碎，所以它的击打声渐渐减弱。"],
"e":["<b>相互坠落。</b>仙女座星系距我们 250 万光年，正以约 110 km/s 朝我们而来。它是否会撞上，取决于它的横向运动（几十 km/s，极难测量，自行只有每年百万分之几度）以及两个星系的质量。哈勃发现它几乎径直朝我们运动（van der Marel et al. 2012）；盖亚发现更多横向运动（Salomon et al. 2021）。","<b>五五开。</b>追踪成千上万种可能的起点后，Sawala et al.（2025）得出 100 亿年内并合的可能性约为 50 %。三角座星系的引力使并合更可能，大麦哲伦云的则使之更不可能。这里第一种未来采用较重的仙女座星系和哈勃测得的运动；第二种采用仙女座星系的中间质量和盖亚测得的运动，横向分量略大（在其误差之内）。","<b>摩擦。</b>一个星系穿过另一个星系的暗物质时，会在身后拖出一道尾迹把自己拉回去（动力学摩擦，Chandrasekhar 1943）。这就是近距离掠过会导致并合的原因，也是质量只有银河系十分之一的大麦哲伦云会在几十亿年内沉入银河系的原因（Cautun et al. 2019）。","<b>这个模型的不同之处。</b>在“它们并合”中，三角座星系也在大约 50 亿年时落入银河系；已发表的模拟显示两种结果都有，取决于仙女座星系和三角座星系的质量与运动。大麦哲伦云在这里约 40 亿年时并入银河系（Cautun et al. 2019 给出约 24 亿年），小麦哲伦云约 20 亿年内沉入大麦哲伦云，因此只撞击一次。","<b>开普勒，再上一个尺度。</b>行星的年由太阳的质量和它们的距离决定；卫星星系也是如此。人马座矮星系约 10 亿年绕一圈，三角座星系绕仙女座星系要几十亿年：同一条定律，慢了十亿倍——升高 63 个八度，就是一段旋律。"],
"src":"来源：van der Marel et al. 2012, 2019; Kallivayalil et al. 2013; Brunthaler et al. 2005; Patel et al. 2017; Vasiliev & Belokurov 2020; Salomon et al. 2021; Watkins et al. 2019; Cautun et al. 2019; Sawala et al. 2025.",
"model":"模型：六个星系视为相互吸引的软球，含动力学摩擦；不含潮汐剥离。质量与运动取自已发表的范围之内。",
"tapHint":"点按圆点查看名称。"},
"ja":{"title":"局所銀河群年",
"chip":"局所銀河群年",
"play":"♪ 局所銀河群年を再生",
"again":"♪ もう一度再生",
"stop":"■ 停止",
"pause":"❚❚",
"resume":"▶",
"pauseL":"一時停止",
"resumeL":"再開",
"close":"閉じる",
"lead":"私たちの近所の 100 億年を音楽にしました。天の川銀河とアンドロメダがたがいに落ち込み、さんかく座銀河、マゼラン雲、いて座矮小銀河がそれぞれの軌道を巡ります。",
"future":"未来",
"merge":"合体する",
"miss":"すれ違う",
"odds":"最近の研究では、天の川銀河とアンドロメダが 100 億年以内に合体する確率はおよそ 50 %とされています（Sawala et al. 2025）。二つの未来は不確かさの範囲内での例示であり、予測ではありません。",
"spd":"毎秒あたり（億年）",
"mergedName":"天の川銀河 + アンドロメダ",
"one":"天の川銀河とアンドロメダ：ひとつの銀河",
"rate":"毎秒 {g} 億年",
"date":"{d}",
"now":"今日",
"gyr":"{n} 億年",
"gyrK":10,
"fut":"{n} 億年後",
"sep":"天の川銀河 – アンドロメダ：{d} kpc（{ly} 百万光年）",
"ev":{"peri":"{n}が{h}に最も近づく","pass":"天の川銀河とアンドロメダがすれ違う（距離 {d} kpc）","merge":"天の川銀河とアンドロメダが合体する","lmerge":"大マゼラン雲が天の川銀河に合体する","end":"100 億年：実行の終わり"},
"legend":"軌跡：天の川銀河（金）、アンドロメダ（青白）、さんかく座銀河（淡い青）、マゼラン雲（赤橙）、いて座矮小銀河（紫）。運動する面を真上から見ています。",
"names":{"mw":"天の川銀河","m31":"アンドロメダ","m33":"さんかく座銀河","lmc":"大マゼラン雲","smc":"小マゼラン雲","sgr":"いて座矮小銀河"},
"full":{"mw":"天の川銀河","m31":"アンドロメダ","m33":"さんかく座銀河","lmc":"大マゼラン雲","smc":"小マゼラン雲","sgr":"いて座矮小銀河"},
"toH":{"mw":"天の川銀河","m31":"アンドロメダ","lmc":"大マゼラン雲"},
"withH":{"mw":"天の川銀河","m31":"アンドロメダ","lmc":"大マゼラン雲"},
"merged":"{h}に合体",
"rules":"ルール",
"why":"なぜ音楽なのか",
"r":["リズム：衛星銀河はそれぞれ、母銀河に最も近づくとき（近心点）にやわらかな一打を鳴らします。いて座矮小銀河は天の川銀河のまわりをおよそ {sgr} ごとに、小マゼラン雲は大マゼラン雲のまわりを、さんかく座銀河はアンドロメダのまわりを巡ります。","音高：一打の音は軌道の周波数（一周に一度）を 63 オクターブ上げたもので、どの銀河も同じ移し方なので比は本物です。10 億年の軌道は 292 Hz、いて座矮小銀河は {fsgr} Hz です。","天の川銀河とアンドロメダはそれぞれドローン（持続音）を保ちます。自転和音の最初の環の音です（天の川銀河はおよそ {fmw} Hz）。アンドロメダの音は両者の距離に応じて上にあり、50 kpc ごとに半音。今日は {st} 半音です。近づくほど音程は狭まり、近いすれ違いでは両方がふくらみ、合体すると二つのドローンはひとつになります。","大マゼラン雲は私たちに向かう最初の落下の途中です。天の川銀河のまわりに掃く角度を 63 オクターブ上げた、ゆっくりしたグリッサンドが、沈むにつれて上がり、合体するまで続きます。","それぞれの銀河は画面上の位置から聞こえます。いて座矮小銀河は天の川銀河の潮汐力で引き裂かれつつあるので、その打音は薄れていきます。"],
"e":["<b>たがいに落ち込む二つの銀河。</b>アンドロメダは 250 万光年の距離にあり、毎秒約 110 km で私たちに近づいています。衝突するかどうかは、測るのがとても難しい横向きの運動（数十 km/s、固有運動にして年に百万分の数度）と、二つの銀河の質量しだいです。ハッブルはほぼまっすぐ私たちへ向かっていると見ました（van der Marel et al. 2012）。ガイアはより大きな横向きの運動を見いだしています（Salomon et al. 2021）。","<b>五分五分。</b>何千通りもの出発点をたどって、Sawala et al.（2025）は 100 億年以内に合体する確率をおよそ 50 %と見積もりました。さんかく座銀河の引力は合体を起こりやすくし、大マゼラン雲の引力は起こりにくくします。ここでは、最初の未来はより重いアンドロメダとハッブルの運動を、二つ目はアンドロメダの中央値の質量とガイアの運動（誤差の範囲で、やや横向き）を使っています。","<b>摩擦。</b>別の銀河の暗黒物質の中を動く銀河は、後ろに航跡を引いて引き戻されます（力学的摩擦、Chandrasekhar 1943）。だから近いすれ違いは合体につながり、質量が天の川銀河の 10 分の 1 の大マゼラン雲も、数十億年のうちに天の川銀河に沈み込みます（Cautun et al. 2019）。","<b>このモデルが違う点。</b>「合体する」では、さんかく座銀河も約 50 億年で天の川銀河に落ち込みます。発表されているシミュレーションには両方の結果があり、アンドロメダとさんかく座銀河の質量と運動によります。大マゼラン雲はここでは約 40 億年で天の川銀河に合体し（Cautun et al. 2019 では約 24 億年）、小マゼラン雲は約 20 億年で大マゼラン雲に沈み込むため、衝突するのは一度だけです。","<b>ケプラー、ひとつ上の規模で。</b>惑星の年は太陽の質量と距離で決まりますが、衛星銀河も同じです。いて座矮小銀河は約 10 億年で一周し、さんかく座銀河はアンドロメダのまわりを数十億年で一周します。同じ法則が 10 億倍遅くなったもの。63 オクターブ上げれば、旋律になります。"],
"src":"出典：van der Marel et al. 2012, 2019; Kallivayalil et al. 2013; Brunthaler et al. 2005; Patel et al. 2017; Vasiliev & Belokurov 2020; Salomon et al. 2021; Watkins et al. 2019; Cautun et al. 2019; Sawala et al. 2025.",
"model":"モデル：互いに引き合う六つのやわらかい球としての銀河、力学的摩擦あり、潮汐による剥ぎ取りなし。質量と運動は発表された範囲内。",
"tapHint":"点をタップすると名前が出ます。"},
"vi":{"title":"Năm của Nhóm Địa phương",
"chip":"Năm của Nhóm Địa phương",
"play":"♪ Phát năm của Nhóm Địa phương",
"again":"♪ Phát lại",
"stop":"■ Dừng",
"pause":"❚❚",
"resume":"▶",
"pauseL":"Tạm dừng",
"resumeL":"Tiếp tục",
"close":"Đóng",
"lead":"Mười tỷ năm của vùng lân cận chúng ta thành âm nhạc: Ngân Hà và Tiên Nữ rơi về phía nhau, cùng Tam Giác, các đám mây Magellan và thiên hà lùn Nhân Mã trên quỹ đạo của chúng.",
"future":"Tương lai",
"merge":"Chúng hợp nhất",
"miss":"Lướt qua nhau",
"odds":"Các nghiên cứu gần đây cho thấy khoảng 50 % khả năng Ngân Hà và Tiên Nữ hợp nhất trong vòng 10 tỷ năm (Sawala et al. 2025). Hai kịch bản tương lai chỉ là minh họa trong phạm vi sai số, không phải dự đoán.",
"spd":"Tỷ năm mỗi giây",
"mergedName":"Ngân Hà + Tiên Nữ",
"one":"Ngân Hà và Tiên Nữ: một thiên hà",
"rate":"{g} tỷ năm mỗi giây",
"date":"{d}",
"now":"Hôm nay",
"gyr":"{n} tỷ năm",
"gyrK":1,
"fut":"{n} tỷ năm nữa",
"sep":"Ngân Hà – Tiên Nữ: {d} kpc ({ly} triệu năm ánh sáng)",
"ev":{"peri":"{n} đi qua gần {h} nhất","pass":"Ngân Hà và Tiên Nữ đi ngang qua nhau, cách nhau {d} kpc","merge":"Ngân Hà và Tiên Nữ hợp nhất","lmerge":"Đám mây Magellan Lớn hợp nhất với Ngân Hà","end":"10 tỷ năm: kết thúc lượt chạy"},
"legend":"Vệt quỹ đạo: Ngân Hà (vàng), Tiên Nữ (trắng xanh), Tam Giác (xanh nhạt), các đám mây Magellan (đỏ cam), thiên hà lùn Nhân Mã (tím). Nhìn từ phía trên mặt phẳng chuyển động của chúng.",
"names":{"mw":"Ngân Hà","m31":"Tiên Nữ","m33":"Tam Giác","lmc":"LMC","smc":"SMC","sgr":"Thiên hà lùn Nhân Mã"},
"full":{"mw":"Ngân Hà","m31":"Tiên Nữ","m33":"thiên hà Tam Giác","lmc":"Đám mây Magellan Lớn","smc":"Đám mây Magellan Nhỏ","sgr":"thiên hà lùn Nhân Mã"},
"toH":{"mw":"Ngân Hà","m31":"Tiên Nữ","lmc":"Đám mây Magellan Lớn"},
"withH":{"mw":"Ngân Hà","m31":"Tiên Nữ","lmc":"Đám mây Magellan Lớn"},
"merged":"hợp nhất với {h}",
"rules":"Các quy tắc",
"why":"Vì sao đây là âm nhạc",
"r":["Nhịp: mỗi thiên hà vệ tinh gõ một nhịp nhẹ khi đi qua gần thiên hà chủ nhất (điểm cận tâm): thiên hà lùn Nhân Mã quanh Ngân Hà cứ khoảng {sgr} một lần, Đám mây Magellan Nhỏ quanh Đám mây Lớn, Tam Giác quanh Tiên Nữ.","Cao độ: mỗi nhịp có tần số quỹ đạo của nó (mỗi vòng một lần) được nâng lên 63 quãng tám, như nhau cho mọi thiên hà, nên các tỉ lệ là thật: một quỹ đạo một tỷ năm ứng với 292 Hz; thiên hà lùn Nhân Mã chơi {fsgr} Hz.","Ngân Hà và Tiên Nữ mỗi thiên hà giữ một âm nền: vòng đầu tiên trong hợp âm quay của chúng (Ngân Hà khoảng {fmw} Hz). Âm nền của Tiên Nữ cao hơn theo khoảng cách giữa hai thiên hà, cứ 50 kpc một nửa cung: hôm nay là {st} nửa cung. Quãng thu hẹp lại khi chúng đến gần, cả hai đều dâng lên khi lướt qua gần; khi hợp nhất, hai âm nền thành một.","Đám mây Magellan Lớn đang rơi lần đầu về phía chúng ta: một nốt trượt chậm (góc nó quét quanh Ngân Hà, nâng lên 63 quãng tám) đi lên khi nó chìm xuống, cho đến khi hợp nhất.","Mỗi thiên hà được nghe từ vị trí của nó trên màn hình. Thiên hà lùn Nhân Mã đang bị thủy triều của Ngân Hà xé nát, nên các nhịp của nó mờ dần."],
"e":["<b>Rơi về phía nhau.</b> Tiên Nữ cách chúng ta 2,5 triệu năm ánh sáng và đang lao về phía chúng ta với khoảng 110 km/s. Việc nó có va vào hay không phụ thuộc vào chuyển động ngang của nó, vài chục km/s rất khó đo (chuyển động riêng chỉ vài phần triệu độ mỗi năm), và vào khối lượng của hai thiên hà. Hubble thấy nó chuyển động gần như thẳng về phía chúng ta (van der Marel et al. 2012); Gaia thấy nhiều chuyển động ngang hơn (Salomon et al. 2021).","<b>Năm mươi – năm mươi.</b> Theo dõi hàng nghìn điểm xuất phát có thể có, Sawala et al. (2025) thấy khoảng 50 % khả năng hợp nhất trong 10 tỷ năm. Lực hút của Tam Giác làm hợp nhất dễ xảy ra hơn, còn của Đám mây Magellan Lớn thì ít hơn. Ở đây kịch bản thứ nhất dùng Tiên Nữ nặng hơn và chuyển động do Hubble đo; kịch bản thứ hai dùng khối lượng trung tâm của Tiên Nữ và chuyển động do Gaia đo, ngang hơn một chút (trong phạm vi sai số).","<b>Ma sát.</b> Một thiên hà chuyển động qua vật chất tối của thiên hà khác kéo theo sau một vệt làm nó chậm lại (ma sát động lực, Chandrasekhar 1943). Đó là lý do một lần lướt qua gần dẫn đến hợp nhất, và là lý do Đám mây Magellan Lớn, có khối lượng bằng một phần mười Ngân Hà, sẽ chìm vào Ngân Hà trong vài tỷ năm (Cautun et al. 2019).","<b>Mô hình này khác ở đâu.</b> Trong “Chúng hợp nhất”, Tam Giác cũng rơi vào Ngân Hà sau khoảng 5 tỷ năm; các mô phỏng đã công bố cho thấy cả hai kết quả, tùy khối lượng và chuyển động của Tiên Nữ và Tam Giác. Ở đây Đám mây Magellan Lớn hợp nhất với Ngân Hà sau khoảng 4 tỷ năm (Cautun et al. 2019 cho khoảng 2,4), và Đám mây Magellan Nhỏ chìm vào nó trong khoảng 2 tỷ năm, nên nó chỉ va chạm một lần.","<b>Kepler, lên một thang bậc.</b> Năm của các hành tinh do khối lượng Mặt Trời và khoảng cách của chúng quyết định; thiên hà vệ tinh cũng vậy. Thiên hà lùn Nhân Mã đi một vòng trong khoảng một tỷ năm, Tam Giác quanh Tiên Nữ trong vài tỷ năm: cùng một định luật, chậm hơn một tỷ lần — nâng lên 63 quãng tám, thành giai điệu."],
"src":"Nguồn: van der Marel et al. 2012, 2019; Kallivayalil et al. 2013; Brunthaler et al. 2005; Patel et al. 2017; Vasiliev & Belokurov 2020; Salomon et al. 2021; Watkins et al. 2019; Cautun et al. 2019; Sawala et al. 2025.",
"model":"Mô hình: sáu thiên hà như những quả cầu mềm hút lẫn nhau, có ma sát động lực; không có sự bóc tách do thủy triều. Khối lượng và chuyển động nằm trong các khoảng đã công bố.",
"tapHint":"Chạm vào một chấm để xem tên."},
"bg":{"title":"Година на Местната група",
"chip":"Година на Местната група",
"play":"♪ Пусни годината на Местната група",
"again":"♪ Пусни отново",
"stop":"■ Спри",
"pause":"❚❚",
"resume":"▶",
"pauseL":"Пауза",
"resumeL":"Продължи",
"close":"Затвори",
"lead":"Десет милиарда години от нашия квартал като музика: Млечният път и Андромеда падат една към друга, а Триъгълникът, Магелановите облаци и джуджето в Стрелец обикалят по своите орбити.",
"future":"Бъдеще",
"merge":"Сливат се",
"miss":"Разминават се",
"odds":"Скорошни изследвания дават около 50 % шанс Млечният път и Андромеда да се слеят в рамките на 10 милиарда години (Sawala et al. 2025). Двете бъдеща са илюстрации в рамките на неопределеностите, а не прогнози.",
"spd":"Милиарда години в секунда",
"mergedName":"Млечният път + Андромеда",
"one":"Млечният път и Андромеда: една галактика",
"rate":"{g} млрд години в секунда",
"date":"{d}",
"now":"Днес",
"gyr":"{n} млрд години",
"gyrK":1,
"fut":"след {n} млрд години",
"sep":"Млечният път – Андромеда: {d} kpc ({ly} млн светлинни години)",
"ev":{"peri":"{n} минава най-близо до {h}","pass":"Млечният път и Андромеда се разминават на {d} kpc една от друга","merge":"Млечният път и Андромеда се сливат","lmerge":"Големият Магеланов облак се слива с Млечния път","end":"10 милиарда години: краят на пускането"},
"legend":"Следи: Млечният път (златно), Андромеда (синьо-бяло), Триъгълникът (бледосиньо), Магелановите облаци (червено-оранжево), джуджето в Стрелец (виолетово). Гледано отгоре, върху равнината на движението им.",
"names":{"mw":"Млечният път","m31":"Андромеда","m33":"Триъгълник","lmc":"LMC","smc":"SMC","sgr":"Джудже в Стрелец"},
"full":{"mw":"Млечният път","m31":"Андромеда","m33":"галактиката Триъгълник","lmc":"Големият Магеланов облак","smc":"Малкият Магеланов облак","sgr":"джуджето в Стрелец"},
"toH":{"mw":"Млечния път","m31":"Андромеда","lmc":"Големия Магеланов облак"},
"withH":{"mw":"Млечния път","m31":"Андромеда","lmc":"Големия Магеланов облак"},
"merged":"сливане с {h}",
"rules":"Правилата",
"why":"Защо е музика",
"r":["Ритъм: всяка галактика спътник свири мек удар, когато мине най-близо до галактиката домакин (в перицентъра си): джуджето в Стрелец около Млечния път приблизително на всеки {sgr}, Малкият Магеланов облак около Големия, Триъгълникът около Андромеда.","Височина: всеки удар е честотата на орбитата му (веднъж на обиколка), повдигната с 63 октави, еднаква за всички галактики, затова отношенията са истински: орбита от един милиард години дава 292 Hz; джуджето в Стрелец свири {fsgr} Hz.","Млечният път и Андромеда държат по един бордон: първите пръстени на акордите им на въртене (Млечният път около {fmw} Hz). Този на Андромеда е по-горе според разстоянието между тях, един полутон на всеки 50 kpc: днес {st} полутона. Интервалът се стеснява, докато се приближават, и двата набъбват при близко минаване; когато се слеят, двата бордона стават един.","Големият Магеланов облак е в първото си падане към нас: бавно глисандо (ъгълът, който описва около Млечния път, повдигнат с 63 октави), което се издига, докато той потъва, чак до сливането.","Всяка галактика се чува оттам, където е на екрана. Джуджето в Стрелец се разкъсва от приливите на Млечния път, затова ударите му заглъхват."],
"e":["<b>Падат една към друга.</b> Андромеда е на 2,5 милиона светлинни години и се приближава към нас с около 110 km/s. Дали ще ни удари, зависи от страничното ѝ движение, няколко десетки km/s, които са много трудни за измерване (собствено движение от няколко милионни от градуса годишно), и от масите на двете галактики. Хъбъл я намира да се движи почти право към нас (van der Marel et al. 2012); Gaia намира повече странично движение (Salomon et al. 2021).","<b>Петдесет на петдесет.</b> Следвайки хиляди възможни начални точки, Sawala et al. (2025) намират около 50 % шанс за сливане в рамките на 10 милиарда години. Притеглянето на Триъгълника прави сливането по-вероятно, а това на Големия Магеланов облак — по-малко вероятно. Тук първото бъдеще използва по-тежка Андромеда и движението от Хъбъл; второто — средната маса на Андромеда и движението от Gaia, малко по-странично (в рамките на грешките му).","<b>Триене.</b> Галактика, която се движи през тъмната материя на друга, влачи подире си диря, която я дърпа назад (динамично триене, Chandrasekhar 1943). Затова близкото минаване води до сливане и затова Големият Магеланов облак, с десета от масата на Млечния път, ще потъне в него в рамките на няколко милиарда години (Cautun et al. 2019).","<b>Къде този модел се различава.</b> В „Сливат се“ Триъгълникът също пада в Млечния път, след около 5 милиарда години; публикуваните симулации показват и двата изхода, в зависимост от масите и движенията на Андромеда и Триъгълника. Големият Магеланов облак се слива тук с Млечния път след около 4 милиарда години (Cautun et al. 2019 дават около 2,4), а Малкият Магеланов облак потъва в него за около 2 милиарда години, така че удря само веднъж.","<b>Кеплер, един мащаб по-нагоре.</b> Годината на планетите се определя от масата на Слънцето и тяхното разстояние; същото важи за галактика спътник. Джуджето в Стрелец обикаля за около милиард години, Триъгълникът около Андромеда — за няколко: същият закон, хиляда милиона пъти по-бавно — повдигнат с 63 октави, мелодия."],
"src":"Източници: van der Marel et al. 2012, 2019; Kallivayalil et al. 2013; Brunthaler et al. 2005; Patel et al. 2017; Vasiliev & Belokurov 2020; Salomon et al. 2021; Watkins et al. 2019; Cautun et al. 2019; Sawala et al. 2025.",
"model":"Модел: шест галактики като меки сфери, които се привличат, с динамично триене; без приливно откъсване. Маси и движения в рамките на публикуваните граници.",
"tapHint":"Докосни точка, за да видиш името ѝ."},
"pt":{"title":"Ano do Grupo Local",
"chip":"Ano do Grupo Local",
"play":"♪ Tocar o ano do Grupo Local",
"again":"♪ Tocar de novo",
"stop":"■ Parar",
"pause":"❚❚",
"resume":"▶",
"pauseL":"Pausar",
"resumeL":"Retomar",
"close":"Fechar",
"lead":"Dez bilhões de anos da nossa vizinhança como música: a Via Láctea e Andrômeda caindo uma em direção à outra, o Triângulo, as Nuvens de Magalhães e a anã de Sagitário em suas órbitas.",
"future":"Futuro",
"merge":"Elas se fundem",
"miss":"Elas se desencontram",
"odds":"Trabalhos recentes estimam uma chance de cerca de 50 % de que a Via Láctea e Andrômeda se fundam em 10 bilhões de anos (Sawala et al. 2025). Os dois futuros são ilustrações dentro das incertezas, não previsões.",
"spd":"Bilhões de anos por segundo",
"mergedName":"Via Láctea + Andrômeda",
"one":"A Via Láctea e Andrômeda: uma só galáxia",
"rate":"{g} bilhões de anos por segundo",
"date":"{d}",
"now":"Hoje",
"gyr":"{n} bilhões de anos",
"gyrK":1,
"fut":"daqui a {n} bilhões de anos",
"sep":"Via Láctea – Andrômeda: {d} kpc ({ly} milhões de anos-luz)",
"ev":{"peri":"{n} passa mais perto {h}","pass":"A Via Láctea e Andrômeda se cruzam, a {d} kpc uma da outra","merge":"A Via Láctea e Andrômeda se fundem","lmerge":"A Grande Nuvem de Magalhães se funde com a Via Láctea","end":"10 bilhões de anos: o fim do percurso"},
"legend":"Rastros: a Via Láctea (ouro), Andrômeda (branco-azulado), o Triângulo (azul pálido), as Nuvens de Magalhães (vermelho-alaranjado), a anã de Sagitário (violeta). Vistas de cima do plano do seu movimento.",
"names":{"mw":"Via Láctea","m31":"Andrômeda","m33":"Triângulo","lmc":"LMC","smc":"SMC","sgr":"Anã de Sagitário"},
"full":{"mw":"a Via Láctea","m31":"Andrômeda","m33":"a galáxia do Triângulo","lmc":"a Grande Nuvem de Magalhães","smc":"a Pequena Nuvem de Magalhães","sgr":"a anã de Sagitário"},
"toH":{"mw":"da Via Láctea","m31":"de Andrômeda","lmc":"da Grande Nuvem de Magalhães"},
"withH":{"mw":"com a Via Láctea","m31":"com Andrômeda","lmc":"com a Grande Nuvem de Magalhães"},
"merged":"fusão {h}",
"rules":"As regras",
"why":"Por que é música",
"r":["Ritmo: cada galáxia satélite toca uma batida suave quando passa mais perto de sua anfitriã (no pericentro): a anã de Sagitário em torno da Via Láctea aproximadamente a cada {sgr}, a Pequena Nuvem de Magalhães em torno da Grande, o Triângulo em torno de Andrômeda.","Altura: cada batida é a frequência de sua órbita (uma vez por volta) elevada 63 oitavas, igual para todas as galáxias, então as proporções são reais: uma órbita de um bilhão de anos dá 292 Hz; a anã de Sagitário toca {fsgr} Hz.","A Via Láctea e Andrômeda sustentam cada uma um bordão: os primeiros anéis de seus acordes de rotação (a Via Láctea cerca de {fmw} Hz). O de Andrômeda fica acima conforme a distância entre elas, um semitom a cada 50 kpc: hoje {st} semitons. O intervalo se fecha à medida que se aproximam, e os dois crescem numa passagem próxima; quando se fundem, os dois bordões viram um só.","A Grande Nuvem de Magalhães está em sua primeira queda em nossa direção: um glissando lento (o ângulo que varre em torno da Via Láctea, elevado 63 oitavas) que sobe à medida que ela afunda, até se fundir.","Cada galáxia é ouvida de onde está na tela. A anã de Sagitário está sendo despedaçada pelas marés da Via Láctea, por isso suas batidas se apagam."],
"e":["<b>Caindo uma em direção à outra.</b> Andrômeda está a 2,5 milhões de anos-luz e se aproxima de nós a cerca de 110 km/s. Se ela nos atinge depende de seu movimento lateral, algumas dezenas de km/s muito difíceis de medir (um movimento próprio de poucos milionésimos de grau por ano), e das massas das duas galáxias. O Hubble a encontrou movendo-se quase direto para nós (van der Marel et al. 2012); o Gaia encontra mais movimento lateral (Salomon et al. 2021).","<b>Meio a meio.</b> Seguindo milhares de pontos de partida possíveis, Sawala et al. (2025) encontram cerca de 50 % de chance de fusão em 10 bilhões de anos. A atração do Triângulo torna a fusão mais provável, a da Grande Nuvem de Magalhães menos. Aqui o primeiro futuro usa uma Andrômeda mais pesada e o movimento do Hubble; o segundo, a massa central de Andrômeda e o movimento do Gaia, um pouco mais lateral (dentro de seus erros).","<b>Atrito.</b> Uma galáxia que se move pela matéria escura de outra arrasta atrás de si um rastro que a freia (atrito dinâmico, Chandrasekhar 1943). Por isso uma passagem próxima leva a uma fusão, e por isso a Grande Nuvem de Magalhães, com um décimo da massa da Via Láctea, afundará nela em poucos bilhões de anos (Cautun et al. 2019).","<b>Onde este modelo difere.</b> Em “Elas se fundem” o Triângulo também cai na Via Láctea, após cerca de 5 bilhões de anos; as simulações publicadas mostram os dois resultados, conforme as massas e os movimentos de Andrômeda e do Triângulo. A Grande Nuvem de Magalhães se funde aqui com a Via Láctea após cerca de 4 bilhões de anos (Cautun et al. 2019 dão cerca de 2,4), e a Pequena Nuvem de Magalhães afunda nela em cerca de 2 bilhões de anos, de modo que atinge uma só vez.","<b>Kepler, uma escala acima.</b> O ano dos planetas é fixado pela massa do Sol e pela distância deles; o mesmo vale para uma galáxia satélite. A anã de Sagitário dá a volta em cerca de um bilhão de anos, o Triângulo em torno de Andrômeda em vários: a mesma lei, um bilhão de vezes mais lenta — elevada 63 oitavas, uma melodia."],
"src":"Fontes: van der Marel et al. 2012, 2019; Kallivayalil et al. 2013; Brunthaler et al. 2005; Patel et al. 2017; Vasiliev & Belokurov 2020; Salomon et al. 2021; Watkins et al. 2019; Cautun et al. 2019; Sawala et al. 2025.",
"model":"Modelo: seis galáxias como esferas macias que se atraem, com atrito dinâmico; sem arrancamento por marés. Massas e movimentos dentro das faixas publicadas.",
"tapHint":"Toque em um ponto para ver o nome."},"nn":{"title":"Året til Lokalgruppa",
"chip":"Året til Lokalgruppa",
"play":"♪ Spel Året til Lokalgruppa",
"again":"♪ Spel igjen",
"stop":"■ Stopp",
"pause":"❚❚",
"resume":"▶",
"pauseL":"Pause",
"resumeL":"Hald fram",
"close":"Lukk",
"lead":"Ti milliardar år i nabolaget vårt som musikk: Mjølkevegen og Andromeda som fell mot kvarandre, Trekanten, Magellanske skyer og dverggalaksen i Skytten på banane sine.",
"future":"Framtid",
"merge":"Dei smeltar saman",
"miss":"Eit nesten-samanstøyt",
"odds":"Nyare arbeid finn omtrent 50 % sjanse for at Mjølkevegen og Andromeda smeltar saman innan 10 milliardar år (Sawala et al. 2025). Dei to framtidene er illustrasjonar innanfor uvissa, ikkje spådommar.",
"spd":"Milliardar år i sekundet",
"mergedName":"Mjølkevegen + Andromeda",
"one":"Mjølkevegen og Andromeda: éin galakse",
"rate":"{g} milliardar år i sekundet",
"date":"{d}",
"now":"I dag",
"gyr":"{n} milliardar år",
"gyrK":1,
"fut":"{n} milliardar år frå no",
"sep":"Mjølkevegen – Andromeda: {d} kpc ({ly} millionar lysår)",
"ev":{"peri":"{n} passerer nærmast {h}","pass":"Mjølkevegen og Andromeda passerer kvarandre, {d} kpc frå kvarandre","merge":"Mjølkevegen og Andromeda smeltar saman","lmerge":"Store magellanske sky smeltar saman med Mjølkevegen","end":"10 milliardar år: slutten på køyringa"},
"legend":"Spor: Mjølkevegen (gull), Andromeda (blåkvit), Trekanten (blek blå), Magellanske skyer (raudoransje), dverggalaksen i Skytten (fiolett). Sett ovanfrå, over rørsleplanet deira.",
"names":{"mw":"Mjølkevegen","m31":"Andromeda","m33":"Trekanten","lmc":"LMC","smc":"SMC","sgr":"Skyttens dverg"},
"full":{"mw":"Mjølkevegen","m31":"Andromeda","m33":"Trekanten","lmc":"LMC","smc":"SMC","sgr":"Dverggalaksen i Skytten"},
"toH":{"mw":"Mjølkevegen","m31":"Andromeda","lmc":"LMC"},
"withH":{"mw":"Mjølkevegen","m31":"Andromeda","lmc":"LMC"},
"merged":"smelta saman med {h}",
"rules":"Reglane",
"why":"Kvifor det er musikk",
"r":["Rytme: kvar satellitt gir eit mjukt slag når han passerer nærmast verten sin (perisenteret): dverggalaksen i Skytten rundt Mjølkevegen omtrent kvar {sgr}, SMC rundt LMC, Trekanten rundt Andromeda.","Tonehøgd: kvart slag er frekvensen til bana (éin gong per omløp) heva 63 oktavar, lik for alle galaksar, så forholda er sanne: ei bane på ein milliard år er 292 Hz; dverggalaksen i Skytten spelar {fsgr} Hz.","Mjølkevegen og Andromeda held kvar sin bordun: dei første ringane i rotasjonsakkordane sine (Mjølkevegen omtrent {fmw} Hz). Den til Andromeda ligg over med avstanden mellom dei, ein halvtone for kvar 50 kpc: {st} halvtonar i dag. Intervallet lukkar seg når dei nærmar seg, begge svulmar ved ein nær passering; når dei smeltar saman, blir dei to bordunane til éin.","Store magellanske sky er i sitt første fall mot oss: eit sakte glid (vinkelen ho sveipar rundt Mjølkevegen, heva 63 oktavar) som stig medan ho søkk, til ho smeltar saman.","Kvar galakse blir høyrd der ho står på skjermen. Dverggalaksen i Skytten blir riven i stykke av tidevatnet til Mjølkevegen, så slaga hennar døyr bort."],
"e":["<b>Fell mot kvarandre.</b> Andromeda er 2,5 millionar lysår unna og kjem mot oss med omtrent 110 km/s. Om ho treffer, avheng av sidebevegelsen, nokre få titals km/s som er svært vanskeleg å måle (ei eigenrørsle på nokre få milliondelar av ein grad i året), og av massane til dei to galaksane. Hubble fann at ho rører seg nesten rett mot oss (van der Marel et al. 2012); Gaia finn meir sidebevegelse (Salomon et al. 2021).","<b>Femti–femti.</b> Ved å følgje tusenvis av moglege utgangspunkt finn Sawala et al. (2025) omtrent 50 % sjanse for ei samansmelting innan 10 milliardar år. Trekkrafta frå Trekanten gjer ei samansmelting meir sannsynleg, den frå Store magellanske sky mindre. Her brukar den første framtida ein tyngre Andromeda og rørsla frå Hubble; den andre midtmassen til Andromeda og rørsla frå Gaia, litt meir sidelengs (innanfor feilmarginane).","<b>Friksjon.</b> Ei galakse som rører seg gjennom den mørke materien til ei anna, dreg eit kjølvatn etter seg som trekkjer henne tilbake (dynamisk friksjon, Chandrasekhar 1943). Difor fører ein nær passering til samansmelting, og difor vil Store magellanske sky, ein tidel av massen til Mjølkevegen, søkke inn i henne i løpet av nokre få milliardar år (Cautun et al. 2019).","<b>Der denne modellen avvik.</b> I «Dei smeltar saman» fell òg Trekanten inn i Mjølkevegen, etter omtrent 5 milliardar år; publiserte simuleringar viser begge utfall, avhengig av massane og rørslene til Andromeda og Trekanten. Store magellanske sky smeltar saman med Mjølkevegen etter omtrent 4 milliardar år her (Cautun et al. 2019 gir omtrent 2,4), og Vesle magellanske sky søkk inn i henne i løpet av omtrent 2 milliardar år, så ho slår berre éin gong.","<b>Kepler, éin skala opp.</b> Åra til planetane blir bestemde av massen til Sola og avstanden deira; det same gjeld ei satellittgalakse. Dverggalaksen i Skytten brukar omtrent ein milliard år rundt, Trekanten rundt Andromeda fleire: same lov, tusen millionar gonger saktare — heva 63 oktavar, ei melodi."],
"src":"Kjelder: van der Marel et al. 2012, 2019; Kallivayalil et al. 2013; Brunthaler et al. 2005; Patel et al. 2017; Vasiliev & Belokurov 2020; Salomon et al. 2021; Watkins et al. 2019; Cautun et al. 2019; Sawala et al. 2025.",
"model":"Modell: seks galaksar som mjuke kuler som trekkjer på kvarandre, med dynamisk friksjon; ingen tidevassavstripping. Massar og rørsler innanfor dei publiserte områda.",
"tapHint":"Trykk på ein prikk for å sjå namnet."},"nb":{"title":"Den lokale gruppens år",
"chip":"Den lokale gruppens år",
"play":"♪ Spill Den lokale gruppens år",
"again":"♪ Spill igjen",
"stop":"■ Stopp",
"pause":"❚❚",
"resume":"▶",
"pauseL":"Pause",
"resumeL":"Fortsett",
"close":"Lukk",
"lead":"Ti milliarder år i nabolaget vårt som musikk: Melkeveien og Andromeda som faller mot hverandre, Trekanten, Magellanske skyer og Skyttens dverggalakse på banene sine.",
"future":"Fremtid",
"merge":"De smelter sammen",
"miss":"Et nesten-sammenstøt",
"odds":"Nyere arbeid finner omtrent 50 % sjanse for at Melkeveien og Andromeda smelter sammen innen 10 milliarder år (Sawala et al. 2025). De to fremtidene er illustrasjoner innenfor usikkerhetene, ikke spådommer.",
"spd":"Milliarder år i sekundet",
"mergedName":"Melkeveien + Andromeda",
"one":"Melkeveien og Andromeda: én galakse",
"rate":"{g} milliarder år i sekundet",
"date":"{d}",
"now":"I dag",
"gyr":"{n} milliarder år",
"gyrK":1,
"fut":"{n} milliarder år fra nå",
"sep":"Melkeveien – Andromeda: {d} kpc ({ly} millioner lysår)",
"ev":{"peri":"{n} passerer nærmest {h}","pass":"Melkeveien og Andromeda passerer hverandre, {d} kpc fra hverandre","merge":"Melkeveien og Andromeda smelter sammen","lmerge":"Store magellanske sky smelter sammen med Melkeveien","end":"10 milliarder år: slutten på kjøringen"},
"legend":"Spor: Melkeveien (gull), Andromeda (blåhvit), Trekanten (blek blå), Magellanske skyer (rødoransje), Skyttens dverggalakse (fiolett). Sett ovenfra, over bevegelsesplanet deres.",
"names":{"mw":"Melkeveien","m31":"Andromeda","m33":"Trekanten","lmc":"LMC","smc":"SMC","sgr":"Skyttens dverg"},
"full":{"mw":"Melkeveien","m31":"Andromeda","m33":"Trekanten","lmc":"LMC","smc":"SMC","sgr":"Skyttens dverggalakse"},
"toH":{"mw":"Melkeveien","m31":"Andromeda","lmc":"LMC"},
"withH":{"mw":"Melkeveien","m31":"Andromeda","lmc":"LMC"},
"merged":"smeltet sammen med {h}",
"rules":"Reglene",
"why":"Hvorfor det er musikk",
"r":["Rytme: hver satellitt gir et mykt slag når den passerer nærmest verten sin (perisenteret): Skyttens dverggalakse rundt Melkeveien omtrent hver {sgr}, SMC rundt LMC, Trekanten rundt Andromeda.","Tonehøyde: hvert slag er banens frekvens (én gang per omløp) hevet 63 oktaver, likt for alle galakser, så forholdene er sanne: en bane på en milliard år er 292 Hz; Skyttens dverggalakse spiller {fsgr} Hz.","Melkeveien og Andromeda holder hver sin bordun: de første ringene i rotasjonsakkordene deres (Melkeveien omtrent {fmw} Hz). Andromedas ligger over med avstanden mellom dem, en halvtone for hver 50 kpc: {st} halvtoner i dag. Intervallet lukker seg når de nærmer seg, begge svulmer ved en nær passering; når de smelter sammen, blir de to bordunene til én.","Store magellanske sky er i sitt første fall mot oss: et sakte glid (vinkelen den sveiper rundt Melkeveien, hevet 63 oktaver) som stiger mens den synker, til den smelter sammen.","Hver galakse høres der den står på skjermen. Skyttens dverggalakse rives i stykker av Melkeveiens tidevann, så slagene dens dør bort."],
"e":["<b>Faller mot hverandre.</b> Andromeda er 2,5 millioner lysår unna og kommer mot oss med omtrent 110 km/s. Om den treffer, avhenger av sidebevegelsen, noen få titalls km/s som er svært vanskelig å måle (en egenbevegelse på noen få milliondeler av en grad i året), og av massene til de to galaksene. Hubble fant at den beveger seg nesten rett mot oss (van der Marel et al. 2012); Gaia finner mer sidebevegelse (Salomon et al. 2021).","<b>Femti–femti.</b> Ved å følge tusenvis av mulige utgangspunkter finner Sawala et al. (2025) omtrent 50 % sjanse for en sammensmelting innen 10 milliarder år. Trekantens trekkraft gjør en sammensmelting mer sannsynlig, Store magellanske skys mindre. Her bruker den første fremtiden en tyngre Andromeda og Hubbles bevegelse; den andre Andromedas midtre masse og Gaias bevegelse, litt mer sidelengs (innenfor feilmarginene).","<b>Friksjon.</b> En galakse som beveger seg gjennom den mørke materien til en annen, drar et kjølvann etter seg som trekker den tilbake (dynamisk friksjon, Chandrasekhar 1943). Derfor fører en nær passering til sammensmelting, og derfor vil Store magellanske sky, en tidel av Melkeveiens masse, synke inn i den i løpet av noen få milliarder år (Cautun et al. 2019).","<b>Hvor denne modellen avviker.</b> I «De smelter sammen» faller også Trekanten inn i Melkeveien, etter omtrent 5 milliarder år; publiserte simuleringer viser begge utfall, avhengig av massene og bevegelsene til Andromeda og Trekanten. Store magellanske sky smelter sammen med Melkeveien etter omtrent 4 milliarder år her (Cautun et al. 2019 gir omtrent 2,4), og Lille magellanske sky synker inn i den i løpet av omtrent 2 milliarder år, så den slår bare én gang.","<b>Kepler, én skala opp.</b> Planetenes år bestemmes av Solens masse og avstanden deres; det samme gjelder en satellittgalakse. Skyttens dverggalakse bruker omtrent en milliard år rundt, Trekanten rundt Andromeda flere: samme lov, tusen millioner ganger saktere — hevet 63 oktaver, en melodi."],
"src":"Kilder: van der Marel et al. 2012, 2019; Kallivayalil et al. 2013; Brunthaler et al. 2005; Patel et al. 2017; Vasiliev & Belokurov 2020; Salomon et al. 2021; Watkins et al. 2019; Cautun et al. 2019; Sawala et al. 2025.",
"model":"Modell: seks galakser som myke kuler som trekker på hverandre, med dynamisk friksjon; ingen tidevannsavstripping. Masser og bevegelser innenfor de publiserte områdene.",
"tapHint":"Trykk på en prikk for å se navnet."}};/*LGY-TEXTS-END*/
const deep=(a,b)=>{const o=Array.isArray(a)?[]:{};for(const k in a)o[k]=(b&&a[k]&&typeof a[k]==='object'&&!Array.isArray(a[k])&&typeof b[k]==='object')?deep(a[k],b[k]):(b&&b[k]!==undefined?b[k]:a[k]);return o};
const TX=deep(TX_ALL.en,TX_ALL[LANG]||{});
const uf=(t,o)=>String(t).replace(/\{(\w+)\}/g,(m,k)=>o[k]!==undefined?o[k]:m);
const clamp=(v,lo,hi)=>v<lo?lo:v>hi?hi:v;

/* ---------- constants ---------- */
const KMS=1.0227121650537077e-3;            // 1 km/s in kpc/Myr
const GN=4.30091e-6*KMS*KMS;                 // G in kpc³ M☉⁻¹ Myr⁻²
const H0=0.070*KMS;                          // 70 km/s/Mpc in 1/Myr (for r200)
const OCT=63;                                // the orbits' octave rule: 1/P raised 63 octaves (a 1-Gyr orbit = 292 Hz)
const SEMI_KPC=50;                           // the drone interval: a semitone for every 50 kpc between the Milky Way and Andromeda
const TEND=10000,DT=.5,SAMP=2,RMERGE=20;      // Myr, Myr, Myr (stored samples), kpc (merged: within 20 kpc for good, Sawala et al. 2025's threshold)
const SPD=[.25,.5,1,2],DEF_SPD=.25;              // billion years per second (¼: the whole run in 40 s)
const YR_S=3.15576e13;                       // seconds in a Myr
const hz=PMyr=>1/(PMyr*YR_S)*Math.pow(2,OCT);
// the galaxies: id (galaxy.js), mass (M☉), Hernquist scale a (kpc), colour, velocity today
const BODIES=[
  {k:'mw',id:'mw',M:1.0e12,a:25,col:[1,.82,.42]},
  {k:'m31',id:'m31',M:1.3e12,a:25,col:[.82,.88,1]},
  {k:'m33',id:'m33',M:3e11,a:10,col:[.6,.76,1]},
  {k:'lmc',id:'lmc',M:1.5e11,a:15,col:[1,.55,.33],pm:[1.910,.229]},                            // Kallivayalil et al. 2013 (HST), mas/yr
  {k:'smc',id:'smc',M:2.4e9,a:2,col:[1,.66,.45],pm:[.772,-1.117]},                               // Kallivayalil et al. 2013
  {k:'sgr',id:'sagittariusdsph',M:4e8,a:1.5,col:[.62,.5,.86],pm:[-2.692,-1.359]}];             // Vasiliev & Belokurov 2020 (Gaia)
const HOST={sgr:'mw',lmc:'mw',smc:'lmc',m33:'m31'};
// Triangulum's velocity relative to Andromeda (km/s): Patel et al. 2017a, Table 1 (from the HST and VLBA proper motions; 152 km/s towards it,
// 133 km/s across), kept in both futures, so it stays Andromeda's satellite whichever way Andromeda moves
const M33REL=[-24,177,94];
// the two futures (Sawala et al. 2025: MW 1.0 ± 0.2, M31 1.3 ± 0.4 ×10¹² M☉; M31's proper motion from HST or Gaia)
const FUT={
  merge:{mw:1.0e12,m31:1.7e12,m31vel:[66.1,-76.3,45.1]},                                           // van der Marel et al. 2012a: HST + satellites
  miss:{mw:1.0e12,m31:1.3e12,m31pm:[.04898,-.03685],pmScale:1.2}};                              // Salomon et al. 2021: Gaia EDR3 (48.98, −36.85 µas/yr), taken at +0.9σ (×1.2)
// ICRS → Galactic (the Hipparcos rotation)
const TG=[[-0.0548755604162154,-0.8734370902348850,-0.4838350155487132],[0.4941094278755837,-0.4448296299600112,0.7469822444972189],[-0.8676661490190047,-0.1980763734312015,0.4559837761750669]];
// a galaxy's Galactocentric velocity (km/s; X from the Sun towards the centre, Y the direction of rotation, Z the north Galactic pole) from its
// line-of-sight velocity (km/s), distance (kpc) and proper motion (mas/yr), with the app's Sun
function obsVel(G,row,pm){const a=row.ra*DEG,b=row.dec*DEG,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b),k=4.740470463*row.d,rv=row.rv||0;
  const r=[cb*ca,cb*sa,sb],ea=[-sa,ca,0],ed=[-sb*ca,-sb*sa,cb],v=[0,0,0],g=[0,0,0];for(let i=0;i<3;i++)v[i]=rv*r[i]+k*(pm[0]*ea[i]+pm[1]*ed[i]);
  for(let i=0;i<3;i++)g[i]=TG[i][0]*v[0]+TG[i][1]*v[1]+TG[i][2]*v[2];
  const c=G.data&&G.data.sunorbit&&G.data.sunorbit.constants,pec=c&&c.sun_peculiar_kms||{U:11.1,V:12.24,W:7.25};
  return [g[0]+pec.U,g[1]+pec.V+G.K.V0,g[2]+pec.W]}
function erf(x){const t=1/(1+.3275911*x),y=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-x*x);return y}

/* ---------- the model: integrate the six galaxies 10 Gyr forward; their pericentres, passes and mergers ---------- */
function model(G,opts){const o=opts||{},fut=FUT[o.future]?o.future:'merge',F=FUT[fut],fric=o.friction!==false,K=G.K;
  const B=BODIES.map((b,i)=>Object.assign({},b,{i}));const by={};B.forEach(b=>by[b.k]=b);
  by.mw.M=o.mw||F.mw;by.m31.M=o.m31||F.m31;const pmS=o.pmScale||F.pmScale||1;
  const n=B.length,x=new Float64Array(n*3),v=new Float64Array(n*3),ac=new Float64Array(n*3);
  // positions today: the app's own (heliocentric galactic pc → Galactocentric kpc)
  B.forEach(b=>{const row=G.galaxy(b.id);b.row=row;let X=0,Y=0,Z=0;if(b.k!=='mw'){const p=G.galaxyPos(row,{});X=p.x/1000-K.R0;Y=p.y/1000;Z=(p.z+K.Z0)/1000}
    x[b.i*3]=X;x[b.i*3+1]=Y;x[b.i*3+2]=Z;
    let vv=[0,0,0];if(b.k==='m31')vv=F.m31vel||obsVel(G,row,F.m31pm.map(q=>q*pmS));else if(b.k==='m33')vv=by.m31.v0.map((q,j)=>q+M33REL[j]);else if(b.pm)vv=obsVel(G,row,b.pm);b.v0=vv.slice();
    for(let j=0;j<3;j++)v[b.i*3+j]=vv[j]*KMS});
  B.forEach(b=>{const rs=b.a/1.7;b.eps=rs>=8?2.2*rs-14:.45*rs;b.r200=Math.cbrt(GN*b.M/(100*H0*H0))});
  const aij=(i,j)=>Math.sqrt(B[i].a*B[i].a+B[j].a*B[j].a);
  function accel(){ac.fill(0);
    for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const dx=x[j*3]-x[i*3],dy=x[j*3+1]-x[i*3+1],dz=x[j*3+2]-x[i*3+2],r=Math.sqrt(dx*dx+dy*dy+dz*dz)+1e-9,s=r+aij(i,j),f=GN/(s*s*r);
      ac[i*3]+=f*B[j].M*dx;ac[i*3+1]+=f*B[j].M*dy;ac[i*3+2]+=f*B[j].M*dz;ac[j*3]-=f*B[i].M*dx;ac[j*3+1]-=f*B[i].M*dy;ac[j*3+2]-=f*B[i].M*dz;
      if(!fric)continue;
      // dynamical friction on the lighter (s) through the heavier (h) inside its r200; shared by mass so momentum is kept
      const sI=B[i].M<=B[j].M?i:j,hI=sI===i?j:i,S=B[sI],Hh=B[hI];if(r>Hh.r200)continue;
      const ux=v[sI*3]-v[hI*3],uy=v[sI*3+1]-v[hI*3+1],uz=v[sI*3+2]-v[hI*3+2],u=Math.sqrt(ux*ux+uy*uy+uz*uz);if(u<1e-9)continue;
      const ha=Hh.a,rho=Hh.M*ha/(TAU*r*Math.pow(r+ha,3)),vc=Math.sqrt(GN*Hh.M*r)/(r+ha),X=u/vc,Fx=erf(X)-2*X/Math.sqrt(Math.PI)*Math.exp(-X*X),lnL=.5*Math.log(1+Math.pow(r/S.eps,2));
      const c=2*TAU*GN*GN*S.M*rho*lnL*Fx/(u*u*u),ws=Hh.M/(S.M+Hh.M),wh=S.M/(S.M+Hh.M);
      ac[sI*3]-=c*ux*ws;ac[sI*3+1]-=c*uy*ws;ac[sI*3+2]-=c*uz*ws;ac[hI*3]+=c*ux*wh;ac[hI*3+1]+=c*uy*wh;ac[hI*3+2]+=c*uz*wh}}
  function energy(){let E=0;for(let i=0;i<n;i++){E+=.5*B[i].M*(v[i*3]*v[i*3]+v[i*3+1]*v[i*3+1]+v[i*3+2]*v[i*3+2]);
    for(let j=i+1;j<n;j++){const r=Math.hypot(x[j*3]-x[i*3],x[j*3+1]-x[i*3+1],x[j*3+2]-x[i*3+2]);E-=GN*B[i].M*B[j].M/(r+aij(i,j))}}return E}
  // the centre of mass's drift (momentum is conserved): removed when drawing, so the Local Group stays in view
  let Mt=0;const Vc=[0,0,0];B.forEach(b=>{Mt+=b.M;for(let j=0;j<3;j++)Vc[j]+=b.M*v[b.i*3+j]});for(let j=0;j<3;j++)Vc[j]/=Mt;
  const NS=Math.round(TEND/SAMP)+1,P=B.map(()=>new Float32Array(NS*3)),pairs=[];
  // the pairs whose closest approaches are events: each satellite round its host; the Milky Way and Andromeda
  B.forEach(b=>{if(HOST[b.k])pairs.push({s:b.i,h:by[HOST[b.k]].i,k:b.k,d:new Float32Array(NS),peri:[],apo:[]})});pairs.push({s:by.m31.i,h:by.mw.i,k:'pair',d:new Float32Array(NS),peri:[],apo:[]});
  // (and Triangulum's distance from the Milky Way: in "They merge" it is drawn in to the Milky Way, not to Andromeda, at 5 to 6 Gyr)
  pairs.push({s:by.m33.i,h:by.mw.i,k:'m33w',d:new Float32Array(NS),peri:[],apo:[]});
  const pairOf=k=>pairs.find(p=>p.k===k);
  const E0=energy();let maxDrift=0,step=0;const nStep=Math.round(TEND/DT),per=Math.round(SAMP/DT);
  const store=si=>{B.forEach(b=>{const a=P[b.i];for(let j=0;j<3;j++)a[si*3+j]=x[b.i*3+j]});pairs.forEach(p=>{p.d[si]=Math.hypot(x[p.s*3]-x[p.h*3],x[p.s*3+1]-x[p.h*3+1],x[p.s*3+2]-x[p.h*3+2])})};
  store(0);accel();
  // the closest and farthest approaches, every step: a turning point counts once the separation has moved on from it by 2 % (and 0.5 kpc),
  // so the jitter of a plateau or of two merged centres is not a rhythm
  const last=pairs.map(p=>({dir:0,ext:p.d[0],te:0}));
  for(step=1;step<=nStep;step++){
    for(let k=0;k<n*3;k++)v[k]+=ac[k]*DT*.5;for(let k=0;k<n*3;k++)x[k]+=v[k]*DT;accel();for(let k=0;k<n*3;k++)v[k]+=ac[k]*DT*.5;
    const t=step*DT;
    pairs.forEach((p,pi)=>{const d=Math.hypot(x[p.s*3]-x[p.h*3],x[p.s*3+1]-x[p.h*3+1],x[p.s*3+2]-x[p.h*3+2]),L=last[pi],th=Math.max(.5,.02*L.ext);
      if(L.dir===0){if(d<L.ext-th){L.dir=-1;L.ext=d;L.te=t}else if(d>L.ext+th){L.dir=1;L.ext=d;L.te=t}}
      else if(L.dir<0){if(d<L.ext){L.ext=d;L.te=t}else if(d>L.ext+th){p.peri.push({t:L.te,r:L.ext});L.dir=1;L.ext=d;L.te=t}}
      else{if(d>L.ext){L.ext=d;L.te=t}else if(d<L.ext-th){p.apo.push({t:L.te,r:L.ext});L.dir=-1;L.ext=d;L.te=t}}});
    if(step%per===0)store(step/per);
    if(!fric&&step%50===0){const e=energy();maxDrift=Math.max(maxDrift,Math.abs((e-E0)/E0))}}
  // mergers: the moment after which two stay within RMERGE for good (to the end of the run)
  // (each pair at its own scale: the Milky Way and Andromeda 20 kpc, Sawala et al. 2025's threshold; a satellite a fifth of its host's scale)
  const RM={pair:RMERGE,m33:RMERGE,m33w:RMERGE,lmc:RMERGE/2,smc:RMERGE/4,sgr:RMERGE/4};
  const mergeT=p=>{const R=RM[p.k]||RMERGE;if(p.d[NS-1]>=R)return null;let i=NS-1;while(i>0&&p.d[i-1]<R)i--;return i*SAMP};
  const M={G,B,by,fut,F,NS,P,pairs,pairOf,Vc,E0,maxDrift,friction:fric,TEND,SAMP};
  M.tMerge=mergeT(pairOf('pair'));M.tLmerge=mergeT(pairOf('lmc'));M.tSmerge=mergeT(pairOf('smc'));{const a=mergeT(pairOf('m33')),b=mergeT(pairOf('m33w'));M.tM33merge=a==null?b:b==null?a:Math.min(a,b);M.m33host=b!=null&&(a==null||b<=a)?'mw':'m31'}
  // the events: each pericentre with its orbit's frequency (pericentre to pericentre; the first from the next, a lone one from its energy)
  const ev=[];
  pairs.forEach(p=>{if(p.k==='pair'||p.k==='m33w')return;const L=p.peri;
    // a satellite merged with its host (within 20 kpc for good) has no more orbits
    const tm=p.k==='m33'?M.tM33merge:mergeT(p);
    L.forEach((e,j)=>{if(tm!=null&&e.t>=tm)return;let Pm=j>0?e.t-L[j-1].t:j+1<L.length?L[j+1].t-e.t:null;
      if(Pm==null){Pm=keplerP(M,p,e.t)}e.P=Pm;e.f=hz(Pm);ev.push({t:e.t,k:'peri',b:B[p.s],h:B[p.h],r:e.r,P:Pm,f:e.f})})});
  pairOf('pair').peri.forEach(e=>{if(e.r<500&&(M.tMerge==null||e.t<M.tMerge))ev.push({t:e.t,k:'pass',r:e.r})});
  if(M.tMerge!=null)ev.push({t:M.tMerge,k:'merge'});if(M.tLmerge!=null)ev.push({t:M.tLmerge,k:'lmerge'});if(M.tSmerge!=null)ev.push({t:M.tSmerge,k:'smerge'});
  ev.push({t:TEND,k:'end'});ev.sort((a,b)=>a.t-b.t);M.ev=ev;
  // the drift-free position of a body at time t (Myr), Galactocentric kpc
  M.at=(b,t,out)=>{out=out||[0,0,0];const u=clamp(t/SAMP,0,NS-1),i=Math.min(NS-2,Math.floor(u)),f=u-i,a=P[b.i];for(let j=0;j<3;j++)out[j]=a[i*3+j]*(1-f)+a[i*3+3+j]*f-Vc[j]*clamp(t,0,TEND);return out};
  M.sep=(k,t)=>{const p=pairOf(k),u=clamp(t/SAMP,0,NS-1),i=Math.min(NS-2,Math.floor(u)),f=u-i;return p.d[i]*(1-f)+p.d[i+1]*f};
  // the LMC's angular speed round the Milky Way (rad/Myr), from the samples
  M.lmcOmega=t=>{const i=clamp(Math.round(t/SAMP),1,NS-2),l=by.lmc.i,m=by.mw.i,r=[0,0,0],u=[0,0,0];for(let j=0;j<3;j++){r[j]=P[l][i*3+j]-P[m][i*3+j];u[j]=((P[l][i*3+3+j]-P[m][i*3+3+j])-(P[l][i*3-3+j]-P[m][i*3-3+j]))/(2*SAMP)}
    const cx=r[1]*u[2]-r[2]*u[1],cy=r[2]*u[0]-r[0]*u[2],cz=r[0]*u[1]-r[1]*u[0],r2=r[0]*r[0]+r[1]*r[1]+r[2]*r[2];return Math.sqrt(cx*cx+cy*cy+cz*cz)/Math.max(r2,1)};
  // the plane of the motion: the Milky Way–Andromeda orbit's angular momentum (summed over the run), else Triangulum's round them
  {const mw=by.mw.i,ma=by.m31.i,m3=by.m33.i,Lsum=[0,0,0],cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
    for(let i=1;i<NS;i+=5){const r=[0,1,2].map(j=>P[ma][i*3+j]-P[mw][i*3+j]),r0=[0,1,2].map(j=>P[ma][i*3-3+j]-P[mw][i*3-3+j]),c=cr(r0,r);for(let j=0;j<3;j++)Lsum[j]+=c[j]}
    let L=Math.hypot(Lsum[0],Lsum[1],Lsum[2]);
    if(L<1e-6*Math.pow(M.sep('pair',0),2)){const r=[0,1,2].map(j=>P[m3][j]-P[ma][j]),q=[0,1,2].map(j=>P[ma][j]-P[mw][j]);const c=cr(q,r);Lsum[0]=c[0];Lsum[1]=c[1];Lsum[2]=c[2];L=Math.hypot(c[0],c[1],c[2])}
    M.normal=Lsum.map(c=>c/L)}
  // the frequencies the rules quote
  {const s=pairOf('sgr').peri;M.sgrP=s.length>1?(s[s.length>2?2:1].t-s[0].t)/(s.length>2?2:1):s.length?s[0].P||keplerP(M,pairOf('sgr'),0):800;M.fSgr=hz(M.sgrP)}
  M.stats=()=>{const o={future:fut,tMerge:M.tMerge,tLmerge:M.tLmerge,tSmerge:M.tSmerge,tM33merge:M.tM33merge,maxDrift:M.maxDrift};pairs.forEach(p=>{o[p.k]={peri:p.peri.map(e=>[Math.round(e.t),+e.r.toFixed(1)]),apo:p.apo.map(e=>[Math.round(e.t),+e.r.toFixed(1)])}});return o};
  return M}
// a lone pericentre's period: the radial period of a Kepler orbit with the pair's energy and the two masses
function keplerP(M,p,t){const i=clamp(Math.round(t/M.SAMP),1,M.NS-2),s=M.B[p.s],h=M.B[p.h],P=M.P,r=[0,0,0],u=[0,0,0];
  for(let j=0;j<3;j++){r[j]=P[s.i][i*3+j]-P[h.i][i*3+j];u[j]=((P[s.i][i*3+3+j]-P[h.i][i*3+3+j])-(P[s.i][i*3-3+j]-P[h.i][i*3-3+j]))/(2*M.SAMP)}
  const d=Math.hypot(r[0],r[1],r[2]),GMt=GN*(s.M+h.M),E=.5*(u[0]*u[0]+u[1]*u[1]+u[2]*u[2])-GMt/(d+Math.hypot(s.a,h.a));
  if(E>=0)return 20000;const a=-GMt/(2*E);return TAU*Math.sqrt(a*a*a/GMt)}

/* ---------- export (the player and the words follow) ---------- */
const LGY={TX,TX_ALL,LANG,SPD,DEF_SPD,OCT,SEMI_KPC,TEND,RMERGE,BODIES,FUT,HOST,model,hz,uf,obsVel,KMS};
/* ---------- the player ---------- */
const LEVEL=1.4;   // the strikes' gain (the drones are fixed below −40 dBFS a partial and are not scaled by it)
let WAVES=null;
// the strike's waves: a warm bell (fundamental, a soft octave and twelfth); for a low orbit (below 90 Hz) a richer one, heard through its overtones
const wavesOf=ac=>{if(WAVES&&WAVES.ac===ac)return WAVES;const pw=(h)=>{const re=new Float32Array(h.length),im=new Float32Array(h);return ac.createPeriodicWave(re,im)};
  WAVES={ac,bell:pw([0,1,.14,.05,.02]),deep:pw([0,1,.55,.4,.25,.14,.08]),bright:pw([0,1,.22,.07])};return WAVES};
function player(ac,dest,M,opts){
  const o=opts||{},G=M.G,q=(typeof window!=='undefined'&&window.MOTS&&MOTS.quality)?MOTS.quality():'',lite=!!o.eco||q==='eco'||q==='min',low=!!o.low;
  const budget=o.budget||(lite?8:low?12:24),NP=lite?1:low?2:3,TS=lite||low?.7:1;   // phones: two partials a drone, Eco and Lightest one; shorter tails
  const P={M,gps:o.gps||DEF_SPD,t:o.t0||0,on:false,timer:0,dropped:0,events:0,active:0,recent:[],last:null,done:false,merged:false,lmerged:false};
  const mk=(v,to)=>{const g=ac.createGain();g.gain.value=v;if(to)g.connect(to);return g};
  const out=mk(0,dest);P.out=out;const dr=mk(0,dest);   // the strikes (out) and the held voices (dr)
  const W=wavesOf(ac);
  const pan=(v,to)=>{if(ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=clamp(v,-1,1);p.connect(to);return p}return to};
  const setPan=(p,v,now)=>{if(p&&p.pan)p.pan.setTargetAtTime(clamp(v,-1,1),now,.15)};
  // the two drones: the first rings of each galaxy's rotation chord (61 octaves), Andromeda's raised by their distance
  const mwF=G.rotationChord(G.rotationChord.defaultRadii.slice(0,NP),{octaves:61}).freqs,m31=G.galaxy('m31'),m31F=m31&&G.galaxyChord?G.galaxyChord(m31,{n:NP}).freqs:mwF;
  P.fMW=mwF[0];const A=[.0055,.003,.0018];
  const dMW={p:pan(0,dr),g:null,os:[]},dM31={p:pan(0,dr),g:null,os:[]};dMW.g=mk(0,dMW.p);dM31.g=mk(0,dM31.p);
  for(let k=0;k<NP;k++){const a=ac.createOscillator();a.type='sine';a.frequency.value=mwF[k];const g=mk(A[k],dMW.g);a.connect(g);dMW.os.push(a);
    const b=ac.createOscillator();b.setPeriodicWave(W.bright);b.frequency.value=m31F[k]/m31F[0]*mwF[0];const h=mk(A[k]*.85,dM31.g);b.connect(h);dM31.os.push(b)}
  // Andromeda breathes a little (a slow vibrato of ±6 cents), the Milky Way holds still: two characters
  const lfo=ac.createOscillator();lfo.frequency.value=.11;const lfoG=mk(6);lfo.connect(lfoG);dM31.os.forEach(b=>lfoG.connect(b.detune));
  // the LMC's glide
  const gl={p:pan(0,dr),g:null,os:ac.createOscillator()};gl.g=mk(0,gl.p);gl.os.type='sine';gl.os.frequency.value=300;gl.os.connect(gl.g);
  const srcs=dMW.os.concat(dM31.os,[lfo,gl.os]);const HELD=NP*2+1;
  // the voice budget: strikes still sounding at their start (end times, so an offline render counts the same as live)
  const ENDS=[];const room=t=>{for(let i=ENDS.length-1;i>=0;i--)if(ENDS[i]<=t)ENDS.splice(i,1);P.active=ENDS.length+HELD;return ENDS.length+HELD<budget};
  function note(t,f,amp,pv,tau,wave){tau*=TS;if(!room(t)){P.dropped++;return}const os=ac.createOscillator();os.setPeriodicWave(wave||(f<90?W.deep:W.bell));os.frequency.value=f;const g=mk(0);os.connect(g);g.connect(pan(pv,out));
    g.gain.setValueAtTime(0,t);g.gain.setTargetAtTime(amp,t,.02);g.gain.setTargetAtTime(0,t+.09,tau);const end=t+.09+tau*3.5;ENDS.push(end);P.active=ENDS.length+HELD;os.start(t);os.stop(end);os.onended=()=>{try{g.disconnect()}catch(e){}}}
  const panOf=(k,t)=>o.pan?o.pan(k,t):0;
  const sgrFade=t=>Math.exp(-t/2500);   // the Sagittarius dwarf is being torn into a stream: its strikes fade
  function play(e,at){P.events++;const k=e.k;
    if(k==='peri'){const b=e.b.k,amp=b==='m33'?.075:b==='lmc'?.065:b==='smc'?.055:.055*sgrFade(e.t);if(amp<.006)return;note(at,e.f,amp,panOf(b,e.t),b==='m33'?2:1.3)}
    else if(k==='pass'){const pv=(panOf('mw',e.t)+panOf('m31',e.t))/2;note(at,P.fMW/2,.06,pv,2.6,W.deep);note(at+.18,P.fMW,.035,pv,2.2)}
    else if(k==='merge'){const pv=panOf('mw',e.t);[1,2,3].forEach((h,j)=>note(at+j*.22,P.fMW*h,.045/h,pv,3.2))}
    else if(k==='lmerge'||k==='smerge'){note(at,P.fMW*2,.035,panOf(k==='lmerge'?'lmc':'smc',e.t),2)}
    if(k!=='end')P.recent.push({e,at});if(P.recent.length>6)P.recent.shift();P.last=e}
  // the clock (Myr): events are scheduled a little ahead on the audio clock
  let tA=null,aLast=null;const LOOK=.35;
  P.rate=()=>P.on?P.gps*1000:0;
  P.tick=function(now){if(now==null)now=ac.currentTime;if(aLast==null){aLast=now;tA=P.t}const dtA=Math.max(0,now-aLast);aLast=now;
    if(P.on){P.t=Math.min(M.TEND,P.t+P.gps*1000*dtA)}
    // the end of the run: the page is told a moment after the last events (the 'end' marker at 10 Gyr has been scheduled)
    if(P.on&&P.t>=M.TEND&&!P.done&&tA!=null&&tA>=M.TEND){P.done=true;if(o.onEnd)setTimeout(o.onEnd,0)}
    const t=P.t,d=M.sep('pair',t),merged=M.tMerge!=null&&t>=M.tMerge,lm=M.tLmerge!=null&&t>=M.tLmerge;P.merged=merged;P.lmerged=lm;
    // the drones: Andromeda above the Milky Way by a semitone per 50 kpc; both swell within 300 kpc; merged, Andromeda's fades into the Milky Way's
    const sw=1+.8*clamp((300-d)/250,0,1),iv=Math.pow(2,d/(12*SEMI_KPC)),live=P.started&&!P.done?1:0;   // held while paused
    dMW.g.gain.setTargetAtTime(live*sw*(merged?1.1:1),now,.4);dM31.g.gain.setTargetAtTime(live*sw*(merged?0:1),now,merged?1.2:.4);
    dM31.os.forEach((b,k)=>b.frequency.setTargetAtTime(m31F[k]/m31F[0]*mwF[0]*iv,now,.25));
    setPan(dMW.p,panOf('mw',t)*.8,now);setPan(dM31.p,panOf('m31',t)*.8,now);
    // the LMC's glide: its angular speed round the Milky Way raised 63 octaves, fading in its last 300 Myr before it merges
    const om=M.lmcOmega(t),fl=clamp(om/TAU/YR_S*Math.pow(2,OCT),60,1200),lf=M.tLmerge==null?1:clamp((M.tLmerge-t)/300,0,1);
    gl.os.frequency.setTargetAtTime(fl,now,.35);gl.g.gain.setTargetAtTime(live*.0045*lf,now,.4);setPan(gl.p,panOf('lmc',t)*.85,now);
    const r=P.rate();if(!P.on||!r){tA=P.t;return}
    const tB=Math.min(M.TEND+1,P.t+r*LOOK);if(tA==null)tA=P.t;if(tB<=tA){return}
    for(const e of M.ev){if(e.t>tA&&e.t<=tB)play(e,Math.max(now+.02,now+(e.t-P.t)/r))}tA=tB};
  P.start=function(t0,fade){if(t0!=null)P.t=t0;P.on=true;P.done=false;tA=null;aLast=null;const t=ac.currentTime,tc=(fade==null?1.5:fade)/3;
    out.gain.cancelScheduledValues(t);out.gain.setTargetAtTime(o.level==null?LEVEL:o.level,t,tc);dr.gain.cancelScheduledValues(t);dr.gain.setTargetAtTime(1,t,tc);
    if(!P.started){P.started=true;srcs.forEach(s=>s.start(o.offline?0:t))}
    if(!o.offline&&!P.timer)P.timer=setInterval(()=>{try{P.tick()}catch(e){console.warn(e)}},90)};
  P.pause=function(){P.on=false};P.resume=function(){if(P.t>=M.TEND)return;P.on=true;tA=null;aLast=null};
  P.stop=function(fade){P.on=false;const t=ac.currentTime,f=fade==null?1.2:fade;[out,dr].forEach(g=>{g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(0,t,f/3)});clearInterval(P.timer);P.timer=0;
    setTimeout(()=>{srcs.forEach(s=>{try{s.stop()}catch(e){}});try{out.disconnect();dr.disconnect()}catch(e){}},f*2500+300)};
  P.setSpeed=g=>{P.gps=g};P.setLevel=(v,tc)=>{out.gain.setTargetAtTime(v,ac.currentTime,tc||.2)};
  P.state=function(){const t=P.t,d=M.sep('pair',t);return {t,d,rate:P.rate(),gps:P.gps,merged:P.merged,lmerged:P.lmerged,recent:P.recent,last:P.last,active:P.active,dropped:P.dropped,events:P.events,done:P.t>=M.TEND}};
  return P}

/* ---------- words ---------- */
const LOC={en:'en-GB',pl:'pl-PL',cy:'cy-GB',de:'de-DE',es:'es-ES',fr:'fr-FR',it:'it-IT',zh:'zh-CN',ja:'ja-JP',vi:'vi-VN',bg:'bg-BG',pt:'pt-BR',nn:'nn-NO',nb:'nb-NO'}[LANG]||'en-GB';
function fmt(x,d){return Number(x).toLocaleString(LOC,{maximumFractionDigits:d||0,minimumFractionDigits:d||0})}
// billions of years as the language counts them: ×1 (billion), or ×10 where the unit is 10⁸ years (zh, ja: 亿, 億; gyrK 10)
function yrs(g,d){const K=+TX.gyrK||1;if(K===1)return fmt(g,d);const y=g*K;return fmt(y,Math.abs(y-Math.round(y))<.05?0:1)}
function dateWord(t){return t<50?TX.now:uf(TX.fut,{n:yrs(t/1000,1)})}
function rateWord(g){return uf(TX.rate,{g:yrs(g,g<.5?2:g<1?1:0)})}
function sepWord(d){return uf(TX.sep,{d:fmt(d,0),ly:fmt(d*3.26156/1000,2)})}
function evWord(e){const N=TX.full;if(e.k==='peri'){const s=uf(TX.ev.peri,{n:N[e.b.k],h:TX.toH[e.h.k]});return s.charAt(0).toUpperCase()+s.slice(1)}if(e.k==='pass')return uf(TX.ev.pass,{d:fmt(e.r,0)});return TX.ev[e.k]||''}
function rules(M){const G=M.G,f=G.rotationChord(G.rotationChord.defaultRadii.slice(0,1),{octaves:61}).freqs[0];
  return [uf(TX.r[0],{sgr:uf(TX.gyr,{n:yrs(M.sgrP/1000,1)})}),uf(TX.r[1],{fsgr:fmt(M.fSgr,0)}),uf(TX.r[2],{fmw:fmt(f,0),st:fmt(M.sep('pair',0)/SEMI_KPC,0)}),TX.r[3],TX.r[4]]}

/* ---------- an offline rendering (tests, the recordings): secs of a future from today ---------- */
function render(G,opts){const o=Object.assign({secs:20,sr:44100,future:'merge'},opts||{}),ac=new OfflineAudioContext(2,Math.round(o.sr*o.secs),o.sr),M=o.model||model(G,o);
  const p=player(ac,ac.destination,M,Object.assign({},o,{offline:true}));p.start(o.t0||0,.6);
  for(let now=0;now<o.secs;now+=.09)p.tick(now);
  return ac.startRendering().then(buf=>({buf,player:p,model:M}))}
Object.assign(LGY,{player,render,rules,dateWord,rateWord,sepWord,evWord,fmt,yrs});

window.LGYEAR=LGY;
})();
