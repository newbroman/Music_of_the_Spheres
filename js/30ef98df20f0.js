
/* galaxy.js — the shared galactic engine of Music of the Spheres (step 2 of the Galaxy extension).
   Plain browser JS, no imports; defines window.GALAXY and nothing else. No Web Audio here: every sound rule is a pure
   function returning numbers, so the Galactic Synthesiser, interstellar Flight, the Galaxy page and the dial layer share
   one set of physics and one set of stated mappings.

   Units, throughout, unless a function says otherwise:
     angles in degrees at the API (ra, dec, l, b, facing), radians internally;  distances in parsecs (pc) for stars and
     listeners, kiloparsecs (kpc) for the Galaxy's rotation and arms;  velocities in km/s;  time offsets in years (yr) for
     stars, million years (Myr) for the Sun's orbit;  frequencies in Hz;  gains in dB;  loudness 0..1.
   Frames:
     heliocentric galactic xyz (pc): x toward the Galactic centre (l = 0), y toward l = 90°, z toward the north
       Galactic pole. This is the frame listeners and sources use ("L" below).
     galactocentric "Reid" frame (kpc): R and azimuth β measured from the centre, β = 0 toward the Sun and increasing in
       the direction of rotation (clockwise seen from the NGP), as in Reid et al. 2019 and sunorbit.json.
     Web Audio frame (as the planetary pages use it): ax = dx, ay = dz (up), az = -dy; the listener faces along
       (cos φ, 0, -sin φ) for a facing angle φ in the plane, so the right ear points 90° clockwise of the facing.
   Approximations are marked "APPROX" where they are made. */
(function () {
  'use strict';
  const DEG = Math.PI / 180, TAU = 2 * Math.PI;
  const K = {
    C_KMS: 299792.458,               // speed of light, km/s
    PC_KM: 3.0856775814913673e13,    // one parsec in km
    PC_LY: 3.2615637769,             // light-years per parsec
    AU_PC: 4.84813681e-6,            // parsecs per astronomical unit
    KMS_PCYR: 1.0227121650537077e-6, // 1 km/s expressed in pc/yr
    KMSKPC_RADS: 3.2407792896664e-17,// 1 km/s/kpc expressed in rad/s
    WIEN_M_K: 2.897771955e-3,        // Wien's displacement constant, m·K
    OCT_LIGHT: 40,                   // the forty-octave rule of the Light layer
    HI_MHZ: 1420.405751768,          // the 21-cm line
    OCT_HI: 21,                      // 1420.405 MHz / 2^21 = 677.3 Hz
    DM_CONST: 4.148808e3,            // dispersion: Δt(s) = 4148.808 · DM · (f_MHz^-2 − fref_MHz^-2)
    OBLIQ: 23.439279444,             // J2000 mean obliquity, deg
    R0: 8.21, V0: 233.1, Z0: 20.8,   // defaults, replaced from sunorbit.json at load (kpc, km/s, pc)
    SUN: { T: 5772, M: 4.83, L: 1 }
  };

  /* ───────── 1. data ───────── */
  const D = { stars: null, pulsars: null, radio: null, frb: null, rotation: null, sunorbit: null, seismo: null, localgroup: null, names: null, starradio: null, bodyspectra: null, blackholes: null, constellations: null, galaxyspectra: null, deepsky: null };
  const G = { version: '0.9.0', K, data: D, ready: false, large: false };
  const FILES = ['stars', 'pulsars', 'radio', 'frb', 'rotation', 'sunorbit', 'seismo'];
  const OPTIONAL = ['localgroup', 'names', 'starradio', 'bodyspectra', 'blackholes', 'constellations', 'galaxyspectra', 'deepsky'];   // steps 4b/4c/4f and the constellations: the Local Group, the search names, the stars' radio table, the bodies' spectra, the black holes, the constellation figures; a page without them still works
  let fetchFn = (u) => fetch(u).then(r => { if (!r.ok) throw new Error(u + ' ' + r.status); return r.json(); });
  G.setFetch = (f) => { fetchFn = f; };  // tests supply a file-reading shim
  let baseUrl = '';

  /** Load the bundled JSON from `<base>galaxy/*.json` (base defaults to the page's directory, e.g. './').
   *  Resolves to GALAXY itself once the tables are built. Safe to call twice (returns the same promise). */
  G.load = function (base) {
    if (G._p) return G._p;
    baseUrl = base == null ? './' : base;
    G._p = Promise.all(FILES.concat(OPTIONAL).map((f, i) => { const p = fetchFn(baseUrl + 'galaxy/' + f + '.json'); return i < FILES.length ? p : p.catch(() => null); })).then(arr => {
      FILES.concat(OPTIONAL).forEach((f, i) => { D[f] = arr[i]; });
      build(); G.ready = true; return G;
    });
    return G._p;
  };
  /** Optional large Gaia star pack `galaxy/stars_large.json` ({meta, stars:[...]} in the stars.json row format).
   *  Rows whose `id` or `hip` is already present are skipped; tables are rebuilt. Resolves to the number added. */
  G.loadLarge = function (base) {
    return fetchFn((base == null ? baseUrl : base) + 'galaxy/stars_large.json').then(j => {
      const have = new Set(), haveHip = new Set();
      D.stars.stars.forEach(s => { have.add(s.id); if (s.hip) haveHip.add(s.hip); });
      let n = 0;
      (j.stars || []).forEach(s => { if (have.has(s.id) || (s.hip && haveHip.has(s.hip))) return; have.add(s.id); D.stars.stars.push(s); n++; });
      G.large = true; build(); return n;
    });
  };

  /* ───────── 2. coordinates ───────── */
  // IAU 1958 pole at J2000 (Reid & Brunthaler 2004): αp = 192.85948°, δp = 27.12825°, l of the north celestial pole = 122.93192°.
  // Rotation matrix equatorial → galactic (rows = the galactic x, y, z axes in equatorial coordinates), the standard
  // J2000 matrix (Hipparcos vol. 1 §1.5.3) that follows from those three angles; build_stars.py used the same pole.
  const EG = [[-0.0548755604162154, -0.8734370902348850, -0.4838350155487132],
              [+0.4941094278755837, -0.4448296299600112, +0.7469822444972189],
              [-0.8676661490190047, -0.1980763734312015, +0.4559837761750669]];
  G.GAL_POLE = { ra: 192.85948, dec: 27.12825, lNCP: 122.93192 };
  const vTmp = [0, 0, 0];
  /** Equatorial (deg) → galactic (deg). Returns {l (0..360), b}. `out` optional for allocation-free use. */
  G.eqToGal = function (ra, dec, out) {
    const r = ra * DEG, d = dec * DEG, cd = Math.cos(d);
    const x = cd * Math.cos(r), y = cd * Math.sin(r), z = Math.sin(d), m = EG;
    const gx = m[0][0] * x + m[0][1] * y + m[0][2] * z, gy = m[1][0] * x + m[1][1] * y + m[1][2] * z, gz = m[2][0] * x + m[2][1] * y + m[2][2] * z;
    out = out || {}; let l = Math.atan2(gy, gx) / DEG; if (l < 0) l += 360;
    out.l = l; out.b = Math.asin(Math.max(-1, Math.min(1, gz))) / DEG; return out;
  };
  /** Galactic (deg) → equatorial (deg). Returns {ra (0..360), dec}. */
  G.galToEq = function (l, b, out) {
    const L = l * DEG, B = b * DEG, cb = Math.cos(B), x = cb * Math.cos(L), y = cb * Math.sin(L), z = Math.sin(B), m = EG;
    const ex = m[0][0] * x + m[1][0] * y + m[2][0] * z, ey = m[0][1] * x + m[1][1] * y + m[2][1] * z, ez = m[0][2] * x + m[1][2] * y + m[2][2] * z;
    out = out || {}; let ra = Math.atan2(ey, ex) / DEG; if (ra < 0) ra += 360;
    out.ra = ra; out.dec = Math.asin(Math.max(-1, Math.min(1, ez))) / DEG; return out;
  };
  /** Unit vector of galactic (l, b) in the heliocentric galactic frame. */
  G.dirGal = function (l, b, out) { const L = l * DEG, B = b * DEG, c = Math.cos(B); out = out || {}; out.x = c * Math.cos(L); out.y = c * Math.sin(L); out.z = Math.sin(B); return out; };
  /** (l, b) in degrees of a vector; also returns d (its length). */
  G.lbOf = function (x, y, z, out) { out = out || {}; const d = Math.hypot(x, y, z); let l = Math.atan2(y, x) / DEG; if (l < 0) l += 360; out.l = l; out.b = d ? Math.asin(z / d) / DEG : 0; out.d = d; return out; };
  // galactic xyz ↔ J2000 ecliptic xyz (for interstellar Flight, which continues the planetary pages' ecliptic frame: x to the vernal point, z to the north ecliptic pole)
  const CE = Math.cos(K.OBLIQ * DEG), SE = Math.sin(K.OBLIQ * DEG);
  /** Heliocentric galactic vector → J2000 ecliptic vector (same units). */
  G.galToEcl = function (v, out) {
    const m = EG, x = m[0][0] * v.x + m[1][0] * v.y + m[2][0] * v.z, y = m[0][1] * v.x + m[1][1] * v.y + m[2][1] * v.z, z = m[0][2] * v.x + m[1][2] * v.y + m[2][2] * v.z; // equatorial
    out = out || {}; out.x = x; out.y = CE * y + SE * z; out.z = -SE * y + CE * z; return out;
  };
  /** J2000 ecliptic vector → heliocentric galactic vector. */
  G.eclToGal = function (v, out) {
    const x = v.x, y = CE * v.y - SE * v.z, z = SE * v.y + CE * v.z, m = EG; // equatorial
    out = out || {}; out.x = m[0][0] * x + m[0][1] * y + m[0][2] * z; out.y = m[1][0] * x + m[1][1] * y + m[1][2] * z; out.z = m[2][0] * x + m[2][1] * y + m[2][2] * z; return out;
  };

  /* precomputed tables (built at load; typed arrays so the hot paths allocate nothing) */
  const T = { n: 0, X: null, Y: null, Z: null, VX: null, VY: null, VZ: null, M: null, rows: null,  // stars (incl. the Sun at index 0)
    np: 0, PX: null, PY: null, PZ: null, PM: null, prow: null,     // pulsars: pc and "radio magnitude" −2.5 log10(S1400 Jy) at the Sun
    nr: 0, RX: null, RY: null, RZ: null, RM: null, rrow: null,     // radio sources (with d; extragalactic ones are placed at their distance)
    rotR0: 0.5, rotDR: 0.5, rotV: null, rotVbar: null, rotVobs: null, rotN: 0,
    orbT0: -300, orbDT: 1, orb: null, orbN: 0, arms: null,
    ng: 0, GX: null, GY: null, GZ: null, GM: null, grow: [] };                   // the Local Group galaxies (pc, absolute V)
  function build() {
    const c = D.sunorbit.constants; K.R0 = c.R0_kpc.v; K.V0 = c.V0_kms.v; K.Z0 = c.z0_pc.v;
    // stars: index 0 is the Sun (not in stars.json), so a listener elsewhere can hear it
    const S = D.stars.stars, n = S.length + 1; T.n = n; T.rows = new Array(n);
    T.X = new Float64Array(n); T.Y = new Float64Array(n); T.Z = new Float64Array(n); T.VX = new Float64Array(n); T.VY = new Float64Array(n); T.VZ = new Float64Array(n); T.M = new Float64Array(n);
    T.rows[0] = G.SUN_ROW = { id: 0, n: 'Sun', sp: 'G2V', lc: 'V', T: K.SUN.T, L: 1, R: 1, mass: 1, lg: 4.438, M: K.SUN.M, mag: -26.74, d: 0, ra: 0, dec: 0, l: 0, b: 0, pmra: 0, pmdec: 0, rv: 0, sun: true };
    T.M[0] = K.SUN.M;
    const v = vTmp;
    for (let i = 0; i < S.length; i++) {
      const s = S[i], k = i + 1; T.rows[k] = s;
      const lb = ('l' in s) ? s : G.eqToGal(s.ra, s.dec, { });
      const L = lb.l * DEG, B = lb.b * DEG, cb = Math.cos(B), d = s.d;
      T.X[k] = d * cb * Math.cos(L); T.Y[k] = d * cb * Math.sin(L); T.Z[k] = d * Math.sin(B);
      T.M[k] = ('M' in s) ? s.M : s.mag - 5 * Math.log10(Math.max(d, 1e-6) / 10);
      velocity(s, v); T.VX[k] = v[0]; T.VY[k] = v[1]; T.VZ[k] = v[2];
    }
    // pulsars
    const P = D.pulsars.pulsars; T.np = P.length; T.prow = P;
    T.PX = new Float64Array(T.np); T.PY = new Float64Array(T.np); T.PZ = new Float64Array(T.np); T.PM = new Float64Array(T.np);
    P.forEach((p, i) => { const L = p.gl * DEG, B = p.gb * DEG, d = (p.d || 1) * 1000, cb = Math.cos(B); T.PX[i] = d * cb * Math.cos(L); T.PY[i] = d * cb * Math.sin(L); T.PZ[i] = d * Math.sin(B); T.PM[i] = radioMag(p.S1400 != null ? p.S1400 / 1000 : (p.S400 != null ? p.S400 / 1000 * 0.2 : 1e-3)); });
    // radio sources (skipping the Sun and Jupiter, which the planetary pages already play)
    const R = D.radio.sources.filter(r => !r.in_app); T.nr = R.length; T.rrow = R;
    T.RX = new Float64Array(T.nr); T.RY = new Float64Array(T.nr); T.RZ = new Float64Array(T.nr); T.RM = new Float64Array(T.nr);
    R.forEach((r, i) => { const lb = G.eqToGal(r.ra, r.dec, {}); r.gl = lb.l; r.gb = lb.b; const d = (r.d_kpc != null ? r.d_kpc * 1000 : r.d_Mpc * 1e6), L = lb.l * DEG, B = lb.b * DEG, cb = Math.cos(B); T.RX[i] = d * cb * Math.cos(L); T.RY[i] = d * cb * Math.sin(L); T.RZ[i] = d * Math.sin(B); T.RM[i] = radioMag(r.S1400); });
    // rotation curve on its uniform grid
    const m = D.rotation.model, o = D.rotation.combined; T.rotN = m.length; T.rotR0 = m[0].R; T.rotDR = m[1].R - m[0].R;
    T.rotV = Float64Array.from(m, r => r.v); T.rotVbar = Float64Array.from(m, r => r.vbar); T.rotVobs = Float64Array.from(m, (r, i) => (o[i] ? o[i].v : r.v));
    // the Sun's orbit, uniform in t
    const ob = D.sunorbit.orbit.rows; T.orbN = ob.length; T.orbT0 = ob[0][0]; T.orbDT = ob[1][0] - ob[0][0]; T.orb = ob;
    // arms, with tan ψ precomputed
    T.arms = D.sunorbit.spiral.arms.map(a => Object.assign({}, a, { tlt: Math.tan(a.psi_lt * DEG), tgt: Math.tan(a.psi_gt * DEG), bk: a.beta_kink * DEG }));
    // the Local Group (optional table): heliocentric galactic pc from l, b, d (kpc)
    const LG = D.localgroup ? D.localgroup.galaxies : []; T.ng = LG.length; T.grow = LG;
    T.GX = new Float64Array(T.ng); T.GY = new Float64Array(T.ng); T.GZ = new Float64Array(T.ng); T.GM = new Float64Array(T.ng);
    LG.forEach((g, i) => { const L = g.l * DEG, B = g.b * DEG, d = g.d * 1000, cb = Math.cos(B); T.GX[i] = d * cb * Math.cos(L); T.GY[i] = d * cb * Math.sin(L); T.GZ[i] = d * Math.sin(B); T.GM[i] = g.M; g.__g = i; });
    // the stars' radio table and the binaries' orbits (optional), by HYG id
    T.radioById = new Map(); T.orbitById = new Map();
    if (D.starradio) { (D.starradio.radio || []).forEach(r => T.radioById.set(r.id, r)); (D.starradio.orbits || []).forEach(o => { if (!T.orbitById.has(o.id)) T.orbitById.set(o.id, o); if (o.comp != null && !T.orbitById.has(o.comp)) T.orbitById.set(o.comp, o); }); }
    T.sysOf = new Map(); for (let i = 1; i < n; i++) { const r = T.rows[i]; if (r.sys != null) { let a = T.sysOf.get(r.sys); if (!a) T.sysOf.set(r.sys, a = []); a.push(r); } }
    placeSystems();
    bud.reset();
    G.filters.cache.clear();
    G.starVoice.cache.clear(); G.spectrum.cache.clear(); G.starRGB.cache.clear(); if (G.lineChord) G.lineChord.cache.clear(); if (G.galaxyPop) { G.galaxyPop.cache.clear(); G.galaxySpectrum.cache.clear(); }
    srch.index = null; T.byHip = null;
    (D.deepsky ? D.deepsky.objs : []).forEach(o => { delete o.__st; delete o.__col; }); buildDS();
  }
  /** The members of a catalogued system placed with their primary (step 5, interstellar Flight at close range). The rows of a
   *  system (`sys`) carry independent parallaxes and radial velocities whose errors (0.1 pc, 10 km/s) dwarf the system's real size
   *  (tens of AU), so, seen from beside the primary, a companion from its own row would float a thousand AU off or drift away. Here
   *  each companion keeps its own direction on the sky but is set at the primary's distance; when starradio.json gives the pair's
   *  semi-major axis the separation is made that a_au (along the catalogued sky offset, or due east when the rows coincide, as
   *  Sirius B's does with Sirius); and the companion takes the primary's space velocity, so the system moves as one. APPROX: a circular
   *  orbit of radius a, the companion's place on it unknown. Stars without `sys` (Proxima) are untouched; far from the system (the
   *  dial, the synthesiser) the difference is invisible. */
  function placeSystems() {
    T.sysOf.forEach((rows, sys) => {
      const prim = rows.find(r => r.cmp === 'A') || rows.find(r => r.id === sys) || rows.slice().sort((a, b) => (a.mag != null ? a.mag : 99) - (b.mag != null ? b.mag : 99))[0];
      const kp = idx(prim); if (kp < 0) return;
      const Px = T.X[kp], Py = T.Y[kp], Pz = T.Z[kp], dP = Math.hypot(Px, Py, Pz); if (!(dP > 0)) return;
      for (let j = 0; j < rows.length; j++) {
        const r = rows[j]; if (r === prim) continue; const k = idx(r); if (k < 0) continue;
        const d0 = Math.hypot(T.X[k], T.Y[k], T.Z[k]) || dP, ux = T.X[k] / d0, uy = T.Y[k] / d0, uz = T.Z[k] / d0;
        let x = ux * dP, y = uy * dP, z = uz * dP;                    // at the primary's distance, its own direction
        const o = T.orbitById.get(r.id) || (rows.length === 2 ? T.orbitById.get(prim.id) : null);   // the pair's orbit: named for both, or the primary's only orbit when the system is a pair (Capella)
        const a = o && o.a_au > 0 && ((o.id === prim.id && (o.comp === r.id || (o.comp == null && rows.length === 2))) || (o.id === r.id && o.comp === prim.id)) ? o.a_au * K.AU_PC : 0;
        if (a > 0) {
          let sx = x - Px, sy = y - Py, sz = z - Pz, s = Math.hypot(sx, sy, sz);
          if (s < 1e-9) {   // the rows coincide: due east on the sky (the equatorial east vector in the galactic frame)
            const ra = (r.ra || 0) * DEG, ex = -Math.sin(ra), ey = Math.cos(ra), ez = 0, m = EG;
            sx = m[0][0] * ex + m[0][1] * ey + m[0][2] * ez; sy = m[1][0] * ex + m[1][1] * ey + m[1][2] * ez; sz = m[2][0] * ex + m[2][1] * ey + m[2][2] * ez; s = Math.hypot(sx, sy, sz) || 1;
          }
          x = Px + sx / s * a; y = Py + sy / s * a; z = Pz + sz / s * a;
        }
        T.X[k] = x; T.Y[k] = y; T.Z[k] = z; T.VX[k] = T.VX[kp]; T.VY[k] = T.VY[kp]; T.VZ[k] = T.VZ[kp]; r.__placed = prim;
      }
    });
  }
  /** The primary of a star's catalogued system when it was placed beside one (placeSystems), else null. */
  G.primaryOf = function (s) { return s.__placed || null; };
  /** The members of a star's catalogued system (itself included), or [s] when it has none. */
  G.systemOf = function (s) { return (s.sys != null && T.sysOf.get(s.sys)) || [s]; };
  /** A star's radius in AU from its catalogued radius (R☉ = 0.00465047 AU), else from L and T, a white dwarf 0.013 R☉, else the Sun's. */
  G.starRadiusAU = function (s) {
    const Tk = s.T || 5772, sp = String(s.sp || '').trim(), wd = /^D[ABCOQZX]?/.test(sp) || /^WD/.test(sp) || s.lc === 'WD';
    const R = s.R > 0 ? s.R : (s.L > 0 ? Math.sqrt(s.L) * Math.pow(5772 / Tk, 2) : wd ? .013 : 1);
    return R * 0.00465047;
  };
  /** "Radio magnitude": −2.5 log10(S / 1 Jy) at 1.4 GHz — Vela (1.05 Jy) ≈ 0, Cas A (2100 Jy) ≈ −8.3, the Crab pulsar (14 mJy) ≈ 4.6. */
  function radioMag(SJy) { return -2.5 * Math.log10(Math.max(SJy, 1e-9)); }
  G.radioMag = radioMag;
  /** Space velocity of a star in pc/yr, in the galactic frame (proper motion + radial velocity). APPROX: needs d; stars without rv get 0. */
  function velocity(s, out) {
    const d = s.d || 0, rv = s.rv || 0;
    // tangential velocity in the equatorial tangent frame (km/s): 4.74047 km/s per (″/yr · pc)
    const ve = 4.74047e-3 * (s.pmra || 0) * d, vn = 4.74047e-3 * (s.pmdec || 0) * d;
    const r = s.ra * DEG, dc = s.dec * DEG, sr = Math.sin(r), cr = Math.cos(r), sd = Math.sin(dc), cd = Math.cos(dc);
    // equatorial unit vectors: radial, east, north
    const ux = cd * cr, uy = cd * sr, uz = sd, ex = -sr, ey = cr, nx = -sd * cr, ny = -sd * sr, nz = cd;
    const vx = rv * ux + ve * ex + vn * nx, vy = rv * uy + ve * ey + vn * ny, vz = rv * uz + vn * nz; // km/s equatorial
    const m = EG, k = K.KMS_PCYR;
    out[0] = k * (m[0][0] * vx + m[0][1] * vy + m[0][2] * vz); out[1] = k * (m[1][0] * vx + m[1][1] * vy + m[1][2] * vz); out[2] = k * (m[2][0] * vx + m[2][1] * vy + m[2][2] * vz);
    return out;
  }
  /** Heliocentric galactic position (pc) of a catalogue star (any row with ra, dec, d; or a precomputed one). */
  G.posHelio = function (s, out) {
    out = out || {}; const k = idx(s);
    if (k >= 0) { out.x = T.X[k]; out.y = T.Y[k]; out.z = T.Z[k]; return out; }
    const lb = G.eqToGal(s.ra, s.dec, {}), L = lb.l * DEG, B = lb.b * DEG, cb = Math.cos(B), d = s.d || 0;
    out.x = d * cb * Math.cos(L); out.y = d * cb * Math.sin(L); out.z = d * Math.sin(B); return out;
  };
  function idx(s) { if (s === T.rows[0]) return 0; if (s.__k != null && T.rows[s.__k] === s) return s.__k; const k = T.rows.indexOf(s); if (k >= 0) s.__k = k; return k; }
  /** Position (pc) of a star at a time offset tYr (years from J2000). APPROX: straight-line motion at constant velocity
   *  (proper motion + radial velocity), good to ~1 % of the displacement over ±1 Myr; perspective acceleration and the
   *  Galactic potential are ignored. */
  G.posAt = function (s, tYr, out) {
    out = out || {}; const k = idx(s);
    if (k >= 0) { out.x = T.X[k] + T.VX[k] * tYr; out.y = T.Y[k] + T.VY[k] * tYr; out.z = T.Z[k] + T.VZ[k] * tYr; return out; }
    G.posHelio(s, out); velocity(s, vTmp); out.x += vTmp[0] * tYr; out.y += vTmp[1] * tYr; out.z += vTmp[2] * tYr; return out;
  };
  /** Space velocity {vx, vy, vz} of a star in km/s (galactic frame). */
  G.velocity = function (s, out) { out = out || {}; const k = idx(s), q = 1 / K.KMS_PCYR; if (k >= 0) { out.vx = T.VX[k] * q; out.vy = T.VY[k] * q; out.vz = T.VZ[k] * q; } else { velocity(s, vTmp); out.vx = vTmp[0] * q; out.vy = vTmp[1] * q; out.vz = vTmp[2] * q; } return out; };
  /** Galactocentric cylindrical coordinates of a heliocentric galactic point (pc): {R (kpc), beta (deg, Reid frame),
   *  z (pc above the mid-plane, including the Sun's z0)}. */
  G.toGC = function (p, out) { out = out || {}; const xg = K.R0 - p.x / 1000, yg = p.y / 1000; out.R = Math.hypot(xg, yg); let b = Math.atan2(yg, xg) / DEG; if (b <= -180) b += 360; out.beta = b; out.z = p.z + K.Z0; out.xg = xg; out.yg = yg; return out; };
  /** Inverse of toGC: {R (kpc), beta (deg), z (pc)} → heliocentric galactic pc. */
  G.fromGC = function (g, out) { out = out || {}; const b = g.beta * DEG; out.x = (K.R0 - g.R * Math.cos(b)) * 1000; out.y = g.R * Math.sin(b) * 1000; out.z = (g.z || 0) - K.Z0; return out; };

  /* the Sun's orbit and the arms */
  /** The Sun's galactic state at time tMyr (−300…+300, clamped): {t, R (kpc), phi (deg travelled since today), z (pc),
   *  vR, vz (km/s), omega (deg/Myr), orbitPhase (0..1 of a 230.6-Myr circuit), vertPhase (0..1, 0 = crossing the plane
   *  upward), clamped}. Linear interpolation between the 1-Myr rows. */
  G.sunAt = function (tMyr, out) {
    out = out || {}; const o = T.orb, N = T.orbN; let u = (tMyr - T.orbT0) / T.orbDT, cl = false;
    if (u < 0) { u = 0; cl = true; } if (u > N - 1) { u = N - 1; cl = true; }
    const i = Math.min(N - 2, Math.floor(u)), f = u - i, a = o[i], b = o[i + 1];
    out.t = tMyr; out.R = a[1] + (b[1] - a[1]) * f; out.phi = a[2] + (b[2] - a[2]) * f; out.z = a[3] + (b[3] - a[3]) * f; out.vR = a[4] + (b[4] - a[4]) * f; out.vz = a[5] + (b[5] - a[5]) * f;
    out.omega = (b[2] - a[2]) / T.orbDT; out.clamped = cl;
    out.orbitPhase = ((out.phi / 360) % 1 + 1) % 1;
    // APPROX: the vertical motion as a harmonic oscillator z = A sin θ, vz = A ν cos θ (ν = 78.6 km/s/kpc → 0.080 rad/Myr)
    const vo = D.sunorbit.constants.vertical_oscillation, amp = vo.amplitude_pc, nu = vo.nu0_kms_kpc * K.KMSKPC_RADS * 3.15576e13, vzPcMyr = out.vz * 1.0227121650537077;
    out.vertPhase = ((Math.atan2(out.z / amp, vzPcMyr / (amp * nu)) / TAU) % 1 + 1) % 1;
    return out;
  };
  /** Radius (kpc) of arm `a` (an entry of GALAXY.arms()) at azimuth beta (deg, Reid frame). Extrapolates beyond
   *  beta_range (APPROX: the arms were traced over ~100° only; elsewhere they are log-spiral extrapolations). */
  G.armRadius = function (a, beta) { const b = beta * DEG, t = b < a.bk ? a.tlt : a.tgt; return a.R_kink * Math.exp(-(b - a.bk) * t); };
  G.arms = () => T.arms;
  /** Nearest arm to a galactocentric point: {arm (id), dist (kpc, signed: + outside the arm), width (kpc), inRange}.
   *  Tries the three windings β, β±360° (the 3-kpc arm is excluded unless opts.all). */
  G.nearestArm = function (R, beta, out, all) {
    out = out || {}; let best = 1e9, bid = null, bw = 0, inr = false;
    for (let i = 0; i < T.arms.length; i++) {
      const a = T.arms[i]; if (!all && a.id === '3kpc') continue;
      for (let w = -1; w <= 1; w++) {
        const bb = beta + 360 * w; if (bb < a.beta_range[0] - 200 || bb > a.beta_range[1] + 200) continue;
        const ra = G.armRadius(a, bb), d = (R - ra) * Math.cos(Math.atan(bb * DEG < a.bk ? a.tlt : a.tgt));  // APPROX: perpendicular distance ≈ ΔR cos ψ
        if (Math.abs(d) < Math.abs(best)) { best = d; bid = a.id; bw = a.width; inr = bb >= a.beta_range[0] && bb <= a.beta_range[1]; }
      }
    }
    out.arm = bid; out.dist = best; out.width = bw; out.inRange = inr; return out;
  };
  /** The Sun's arm crossings for a pattern speed Ωp (km/s/kpc; nearest of the tabulated 20, 25, 28.2, 30):
   *  [{arm, t (Myr), extrap}], past negative. Illustrative only (see README). */
  G.crossings = function (omegaP) { const tab = D.sunorbit.crossings.reid2019, keys = Object.keys(tab); let k = keys[0]; keys.forEach(x => { if (Math.abs(+x - omegaP) < Math.abs(+k - omegaP)) k = x; }); return tab[k]; };

  /* rotation curve */
  function interp(arr, R) { let u = (R - T.rotR0) / T.rotDR; if (u <= 0) return arr[0] * Math.max(R, 1e-3) / T.rotR0; /* APPROX: solid-body inside 0.5 kpc */ if (u >= T.rotN - 1) return arr[T.rotN - 1] * Math.sqrt(((T.rotN - 1) * T.rotDR + T.rotR0) / R); /* APPROX: Keplerian beyond 25 kpc */ const i = Math.floor(u), f = u - i; return arr[i] + (arr[i + 1] - arr[i]) * f; }
  /** Circular speed (km/s) at radius R (kpc). curve: 'model' (McMillan 2017 total, default), 'baryons' (no dark
   *  matter), 'obs' (Eilers 2019 + Sofue 2020), 'flat' (V0 everywhere). `dm === false` means 'baryons'. */
  G.V = function (R, curve) { if (curve === false || curve === 'baryons') return interp(T.rotVbar, R); if (curve === 'obs') return interp(T.rotVobs, R); if (curve === 'flat') return K.V0; return interp(T.rotV, R); };
  /** Angular speed Ω = V/R in km/s/kpc (multiply by K.KMSKPC_RADS for rad/s). */
  G.Omega = function (R, curve) { return G.V(R, curve) / Math.max(R, 1e-3); };
  /** Orbital period at R in Myr. */
  G.periodMyr = function (R, curve) { return TAU / (G.Omega(R, curve) * K.KMSKPC_RADS) / 3.15576e13; };

  /* ───────── 3. sound rules ───────── */
  /** Star tone (Hz): Wien peak of a black body at T (K), lowered forty octaves. 5772 K → 502 nm → 543 Hz. */
  G.starTone = function (T_K) { const lam = K.WIEN_M_K / Math.max(T_K, 300); return K.C_KMS * 1e3 / lam / Math.pow(2, K.OCT_LIGHT); };
  /** The pitch of a wavelength (nm) under the forty-octave rule, folded into the octave [f0/√2, f0·√2) about f0. */
  G.foldLine = function (nm, f0) { let f = K.C_KMS * 1e12 / nm / Math.pow(2, K.OCT_LIGHT); const lo = f0 / Math.SQRT2; while (f < lo) f *= 2; while (f >= lo * 2) f /= 2; return f; };
  // spectral lines (nm) and their strength (0..1) by spectral class; negative gain = absorption. TiO bands are broad (low Q).
  const LINES = [
    { n: 'He II 468.6', nm: 468.6, q: 30, wn: 1, w: { O: 1 } },
    { n: 'He I 447.1', nm: 447.1, q: 30, wn: 1, w: { O: .6, B: .8 } }, { n: 'He I 587.6', nm: 587.6, q: 30, wn: 1, w: { O: .5, B: .7 } },
    { n: 'Hα', nm: 656.28, q: 25, wn: 4, main: 1, w: { O: .3, B: .6, A: 1, F: .7, G: .35, K: .15 } }, { n: 'Hβ', nm: 486.13, q: 25, wn: 3.5, main: 1, w: { O: .3, B: .6, A: 1, F: .7, G: .3, K: .1 } },
    { n: 'Hγ', nm: 434.05, q: 25, wn: 3, main: 1, w: { B: .5, A: .9, F: .6, G: .25 } }, { n: 'Hδ', nm: 410.17, q: 25, wn: 3, main: 1, w: { B: .4, A: .8, F: .5, G: .2 } },
    { n: 'Ca II K 393.4', nm: 393.37, q: 20, wn: 2, main: 1, w: { A: .3, F: .8, G: 1, K: 1, M: .5 } }, { n: 'Ca II H 396.8', nm: 396.85, q: 20, wn: 2, main: 1, w: { A: .3, F: .7, G: .9, K: .9, M: .4 } },
    { n: 'G band CH 430.5', nm: 430.5, q: 12, wn: 5, w: { F: .3, G: .7, K: .7 } }, { n: 'Fe I 438.4', nm: 438.36, q: 30, wn: .8, w: { F: .3, G: .5, K: .5 } },
    { n: 'Mg b 517.5', nm: 517.5, q: 15, wn: 2.5, main: 1, w: { F: .3, G: .7, K: .8, M: .4 } }, { n: 'Fe I 527.0', nm: 527.04, q: 30, wn: .8, w: { G: .4, K: .5 } },
    { n: 'Na D 589.3', nm: 589.3, q: 20, wn: 1.2, main: 1, w: { F: .2, G: .6, K: .9, M: 1 } }, { n: 'Ca I 422.7', nm: 422.67, q: 25, wn: .8, w: { G: .3, K: .7, M: .9 } },
    { n: 'CN 388.3', nm: 388.3, q: 10, wn: 6, w: { G: .2, K: .4 } },
    { n: 'TiO 476', nm: 476.1, q: 6, wn: 14, w: { M: .6 } }, { n: 'TiO 495', nm: 495.4, q: 6, wn: 14, w: { M: .7 } }, { n: 'TiO 517', nm: 516.7, q: 6, wn: 14, main: 1, w: { M: .8 } },
    { n: 'TiO 545', nm: 544.8, q: 6, wn: 14, w: { M: .8 } }, { n: 'TiO 562', nm: 561.5, q: 6, wn: 14, w: { M: .9 } }, { n: 'TiO 586', nm: 585.9, q: 6, wn: 14, w: { M: .8 } },
    { n: 'TiO 616', nm: 615.9, q: 6, wn: 14, main: 1, w: { M: 1 } }, { n: 'TiO 665', nm: 665.1, q: 6, wn: 14, w: { M: .9 } }, { n: 'TiO 705', nm: 705.5, q: 6, wn: 14, main: 1, w: { M: 1 } }, { n: 'TiO 759', nm: 758.9, q: 6, wn: 14, w: { M: .9 } },
    { n: 'C₂ Swan 516.5', nm: 516.5, q: 8, wn: 10, main: 1, w: { C: 1 } }, { n: 'C₂ Swan 473.7', nm: 473.7, q: 8, wn: 10, w: { C: .8 } }
  ];
  G.LINES = LINES;
  /** Parse a spectral type string → {cls ('O'…'M', 'C' carbon/S, 'WD'), sub (0..9.9 or null), lc}. */
  G.parseSp = function (sp) {
    const s = (sp || '').trim(); let cls = null, sub = null;
    if (/^D[ABCOQZ]?/.test(s) || /^WD/.test(s)) cls = 'WD';
    else { const m = s.match(/^(?:sd|esd|d|g|c|k)?([OBAFGKMLTYSCNR])\s?(\d(?:\.\d)?)?/); if (m) { cls = m[1]; sub = m[2] != null ? +m[2] : null; if (cls === 'N' || cls === 'R') cls = 'C'; if (cls === 'S') cls = 'M'; if (cls === 'L' || cls === 'T' || cls === 'Y') cls = 'M'; } }
    const lc = /^(sd|esd)|VI\b/.test(s) ? 'VI' : /III/.test(s) ? 'III' : /II/.test(s) ? 'II' : /IV/.test(s) ? 'IV' : /V/.test(s) ? 'V' : /I[ab]*\b/.test(s) ? 'I' : (cls === 'WD' ? 'WD' : null);
    return { cls, sub, lc };
  };
  /** Timbre filters for a star: the strongest absorption lines of its spectral class folded into the octave about its tone.
   *  Returns up to opts.max (default 8) of {f (Hz), gain (dB, negative), q, line}, strongest first. Cached per star row.
   *  Depth: −3 dB × strength × (1 + opts.depth) (default depth 1 → up to −6 dB); the sum is intended for peaking filters. */
  G.filters = function (star, opts) {
    const c = G.filters.cache, mx = (opts && opts.max) || 8; let m = c.get(star); if (m && m[mx]) return m[mx]; if (!m) c.set(star, m = {});
    const o = opts || {}, p = classOf(star), cls = p.cls;
    const f0 = G.starTone(star.T || 5772), depth = -3 * (1 + (o.depth == null ? 1 : o.depth));
    // within a class the lines shift with subtype: Balmer strongest at A0 fading to F; molecular bands strengthen toward M9 (APPROX: linear ramps)
    const ramp = rampOf(cls, p.sub);
    const r = [];
    for (let i = 0; i < LINES.length; i++) { const L = LINES[i], w = L.w[cls]; if (!w) continue; r.push({ f: G.foldLine(L.nm, f0), gain: depth * w * ramp, q: L.q, line: L.n }); }
    r.sort((a, b) => a.gain - b.gain); r.length = Math.min(r.length, o.max || 8); r.f0 = f0; r.cls = cls;
    m[mx] = r; return r;
  };
  G.filters.cache = new Map();

  /* ───────── 3b. colour, spectrum and the voice of a star (step 4c: each star its own) ───────── */
  /** Spectral class of a star row: parsed from `sp`, else by temperature. */
  function classOf(star) { const p = G.parseSp(star.sp); return { cls: p.cls || (star.T > 30000 ? 'O' : star.T > 10000 ? 'B' : star.T > 7500 ? 'A' : star.T > 6000 ? 'F' : star.T > 5200 ? 'G' : star.T > 3700 ? 'K' : 'M'), sub: p.sub, lc: p.lc }; }
  /** Line-strength ramp within a class (APPROX, as filters()): Balmer strongest at A0 fading to F; TiO strengthens toward M9. */
  function rampOf(cls, sub) { const s = sub == null ? 5 : sub; return cls === 'M' ? 0.5 + s / 18 : cls === 'A' ? 1.1 - s / 20 : 1; }
  G.classOf = classOf;

  /* CIE 1931 2° colour-matching functions: the multi-lobe Gaussian fit of Wyman, Sloan & Shirley 2013 (JCGT 2, 1), good to ~1 % */
  function gl(x, mu, s1, s2) { const t = (x - mu) / (x < mu ? s1 : s2); return Math.exp(-.5 * t * t); }
  /** [x̄, ȳ, z̄] at wavelength nm. */
  G.cmf = function (nm) { return [1.056 * gl(nm, 599.8, 37.9, 31.0) + 0.362 * gl(nm, 442.0, 16.0, 26.7) - 0.065 * gl(nm, 501.1, 20.4, 26.2), 0.821 * gl(nm, 568.8, 46.9, 40.5) + 0.286 * gl(nm, 530.9, 16.3, 31.1), 1.217 * gl(nm, 437.0, 11.8, 36.0) + 0.681 * gl(nm, 459.0, 26.0, 13.8)]; };
  /** Planck spectral radiance B_λ (relative units) at wavelength nm and temperature T (K). */
  G.planck = function (nm, T) { const x = 1.4387769e7 / (nm * Math.max(T, 1)); return Math.pow(nm, -5) / (Math.exp(Math.min(x, 700)) - 1); };
  /** Wien peak wavelength (nm) of a black body at T. */
  G.wienPeak = function (T) { return K.WIEN_M_K / Math.max(T, 1) * 1e9; };
  const SRGB = (X, Y, Z) => [3.2406 * X - 1.5372 * Y - 0.4986 * Z, -0.9689 * X + 1.8758 * Y + 0.0415 * Z, 0.0557 * X - 0.2040 * Y + 1.0570 * Z];
  const gam = v => v <= 0 ? 0 : v >= 1 ? 1 : v <= .0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - .055;
  /** The true colour of a star of temperature T: its Planck spectrum through the CIE colour-matching functions → XYZ →
   *  linear sRGB (D65), normalised so the brightest channel is 1, then gamma-encoded. Returns [r, g, b] in 0..1. The Sun
   *  (5772 K) comes out white with a hint of yellow, an M dwarf orange-red, a B star blue-white; a 6500-K star is the sRGB
   *  white itself. Cached per 10 K. */
  G.starRGB = function (T) {
    const key = Math.round(T / 10), c = G.starRGB.cache; let r = c.get(key); if (r) return r;
    let X = 0, Y = 0, Z = 0; for (let nm = 380; nm <= 780; nm += 5) { const b = G.planck(nm, key * 10), m = G.cmf(nm); X += b * m[0]; Y += b * m[1]; Z += b * m[2]; }
    const lin = SRGB(X, Y, Z).map(v => v < 0 ? 0 : v), mx = Math.max(lin[0], lin[1], lin[2]) || 1; r = lin.map(v => gam(v / mx)); c.set(key, r); return r;
  };
  G.starRGB.cache = new Map();
  /** The colour of monochromatic light at wavelength nm, as sRGB [r, g, b] in 0..1 (gamma-encoded): CMF → XYZ → linear sRGB,
   *  out-of-gamut colours clipped to the gamut (a fifth of the excess added as white), normalised to full brightness; the ends
   *  of the visible range (below 400 nm, above 700 nm) are dimmed as the eye sees them (APPROX). */
  G.wavelengthRGB = function (nm) {
    const m = G.cmf(nm < 405 ? 405 : nm > 680 ? 680 : nm); let lin = SRGB(m[0], m[1], m[2]);   // beyond 405/680 nm the fit's lobes are tiny and the hue is held, only the brightness falls const mn = Math.min(lin[0], lin[1], lin[2]); if (mn < 0) lin = lin.map(v => Math.max(0, v - .2 * mn));
    const mx = Math.max(lin[0], lin[1], lin[2]) || 1; const dim = nm < 420 ? Math.max(.25, (nm - 380) / 40 * .75 + .25) : nm > 680 ? Math.max(.25, 1 - (nm - 680) / 70 * .75) : 1;
    return lin.map(v => gam(v / mx * dim));
  };

  /** The visible spectrum of a star for drawing and for the "hear the spectrum" sweep: {T, cls, sub, peak_nm (Wien), f0 (Hz, the
   *  Wien tone), lo, hi (nm), planck: Float32Array (n samples lo..hi, relative to the peak in that range), trans: Float32Array (the
   *  transmission 0..1 after the absorption lines, Gaussian profiles of the stated drawing widths), lines: [{n, nm, w (strength
   *  0..1 for this class), wn (width nm), main, f (Hz folded into the octave about f0), fs (Hz by the forty-octave rule, unfolded)}]
   *  strongest first}. opts.n samples (256), opts.lo/hi (380/750). Cached per star and n. */
  G.spectrum = function (star, opts) {
    const o = opts || {}, n = o.n || 256, lo = o.lo || 380, hi = o.hi || 750, key = n + ':' + lo + ':' + hi, c = G.spectrum.cache; let m = c.get(star); if (m && m[key]) return m[key]; if (!m) c.set(star, m = {});
    const T = star.T || 5772, cl = classOf(star), cls = star.lc === 'WD' || /^D/.test(String(star.sp || '').trim()) ? (cl.cls === 'WD' ? 'A' : cl.cls) : cl.cls, ramp = rampOf(cls, cl.sub), f0 = G.starTone(T);
    const lines = []; for (let i = 0; i < LINES.length; i++) { const L = LINES[i], w = L.w[cls]; if (!w) continue; lines.push({ n: L.n, nm: L.nm, w: Math.min(1, w * ramp), wn: L.wn, q: L.q, main: !!L.main, f: G.foldLine(L.nm, f0), fs: K.C_KMS * 1e12 / L.nm / Math.pow(2, K.OCT_LIGHT) }); }
    lines.sort((a, b) => b.w - a.w);
    const planck = new Float32Array(n), trans = new Float32Array(n); let mx = 0;
    for (let i = 0; i < n; i++) { const nm = lo + (hi - lo) * i / (n - 1), b = G.planck(nm, T); planck[i] = b; if (b > mx) mx = b; let t = 1; for (let j = 0; j < lines.length; j++) { const L = lines[j], d = (nm - L.nm) / (L.wn * .6); if (d > -4 && d < 4) t *= 1 - .9 * L.w * Math.exp(-.5 * d * d); } trans[i] = t; }
    for (let i = 0; i < n; i++) planck[i] /= mx || 1;
    const out = { T, cls, sub: cl.sub, peak_nm: G.wienPeak(T), f0, lo, hi, n, planck, trans, lines }; m[key] = out; return out;
  };
  G.spectrum.cache = new Map();

  /* the extra lines of the line chord (step 4d: "Hear its lines"), beyond the drawing table LINES: the Balmer series to high orders converging
     on the Balmer limit (364.6 nm) for the hot stars, the He I lines of the B stars, Na D split into D1/D2, the Mg b triplet, more Fe I
     for the Sun's kind, the C₂ Swan bands of carbon stars. Wavelengths in air (nm), widths wn (nm) as drawn, strengths per class 0..1 (APPROX,
     as LINES). The Balmer members n = 7… come from the Rydberg formula (vacuum → air /1.000284) with a decrement of 0.84 per order. */
  const BALMER_LIMIT_NM = 364.6;
  function balmerNm(n) { return 1 / (1.0967758e7 * (1 / 4 - 1 / (n * n))) * 1e9 / 1.000284; }
  const CHORD_EXTRA = [
    { n: 'Hε', nm: 397.01, q: 25, wn: 2.5, w: { O: .25, B: .35, A: .7, F: .4, G: .15 } },
    { n: 'He I 402.6', nm: 402.62, q: 30, wn: 1, w: { O: .3, B: .45 } }, { n: 'He I 471.3', nm: 471.31, q: 30, wn: 1, w: { O: .25, B: .4 } },
    { n: 'He I 492.2', nm: 492.19, q: 30, wn: 1, w: { O: .3, B: .45 } }, { n: 'He I 501.6', nm: 501.57, q: 30, wn: 1, w: { O: .35, B: .5 } }, { n: 'He I 667.8', nm: 667.82, q: 30, wn: 1, w: { O: .3, B: .45 } },
    { n: 'He II 541.1', nm: 541.1, q: 30, wn: 1, w: { O: .7 } }, { n: 'He II 420.0', nm: 420.0, q: 30, wn: 1, w: { O: .5 } },
    { n: 'Na D2 589.0', nm: 588.995, q: 20, wn: 1, w: { F: .2, G: .6, K: .9, M: 1 } }, { n: 'Na D1 589.6', nm: 589.592, q: 20, wn: 1, w: { F: .15, G: .5, K: .8, M: .9 } },
    { n: 'Mg b1 518.4', nm: 518.36, q: 15, wn: 1, w: { F: .3, G: .7, K: .8, M: .4 } }, { n: 'Mg b2 517.3', nm: 517.27, q: 15, wn: 1, w: { F: .3, G: .65, K: .75, M: .35 } }, { n: 'Mg b4 516.7', nm: 516.73, q: 15, wn: 1, w: { F: .25, G: .55, K: .65, M: .3 } },
    { n: 'Fe I 404.6', nm: 404.58, q: 30, wn: .8, w: { F: .3, G: .5, K: .5 } }, { n: 'Fe I 440.5', nm: 440.48, q: 30, wn: .8, w: { F: .3, G: .45, K: .45 } }, { n: 'Fe I 495.8', nm: 495.76, q: 30, wn: .8, w: { G: .35, K: .4 } },
    { n: 'MgH 521', nm: 521.0, q: 8, wn: 12, dir: -1, w: { K: .5, M: .35 } },
    { n: 'C₂ Swan 563.5', nm: 563.5, q: 8, wn: 10, w: { C: .7 } }, { n: 'C₂ Swan 438.3', nm: 438.3, q: 8, wn: 10, w: { C: .5 } }, { n: 'CN 421.6', nm: 421.6, q: 10, wn: 8, w: { C: .6 } }
  ];
  for (let n = 8; n <= 18; n++) CHORD_EXTRA.push({ n: 'H' + n, nm: +balmerNm(n).toFixed(2), q: 25, wn: 1.6, balmer: n, w: { O: .25 * Math.pow(.84, n - 6), B: .35 * Math.pow(.84, n - 6), A: .75 * Math.pow(.84, n - 6), F: .45 * Math.pow(.84, n - 6), G: .12 * Math.pow(.84, n - 6) } });
  G.CHORD_EXTRA = CHORD_EXTRA; G.BALMER_LIMIT_NM = BALMER_LIMIT_NM; G.balmerNm = balmerNm;
  /* the chord's finer rules by subtype (APPROX, beyond rampOf): in B stars He I peaks at B2 and fades to B9 while the Balmer lines grow
     toward A0; in K stars the Balmer lines fade toward K9 while Ca I, the MgH and CN bands grow, and the first TiO bands appear from K5 */
  function chordWeight(L, cls, sub) {
    let w = L.w[cls] || 0; const s = sub == null ? 5 : sub;
    if (cls === 'B') { if (/^He/.test(L.n)) w *= Math.max(.15, 1 - Math.abs(s - 2) / 8); else if (/^H(α|β|γ|δ|ε|\d)/.test(L.n)) w *= .5 + s / 18; }
    else if (cls === 'K') { if (/^H(α|β|γ|δ|ε|\d)/.test(L.n)) w *= Math.max(.2, 1 - s / 6); else if (/^(Ca I |MgH|CN)/.test(L.n)) w *= .7 + s / 15; else if (/^TiO/.test(L.n) && !w) w = .3 * Math.pow(Math.max(0, s - 4) / 5, 1.5); }
    return w;
  }
  G.chordWeight = chordWeight;
  /** The line chord of a star ("Hear its lines"): every absorption line of its class as a sustained note at its wavelength lowered forty
   *  octaves — unfolded, so the same element sings the same note in every star (Hα 656.28 nm → 415.5 Hz; the Balmer limit 364.6 nm → 747.8 Hz).
   *  Returns {T, cls, sub, f0 (the Wien tone), lines: [{n, nm, w (strength 0..1, by class and subtype, as spectrum()), wn (width nm), f (Hz),
   *  cents (the line's width in cents: 1200 log2 of its wavelength span), broad (wn ≥ 5 nm: a band, played as a cluster or band-limited noise),
   *  dir (+1: a band degrading to the red, as TiO and C₂; −1: to the violet, as MgH),
   *  amp (0..1 relative amplitude, w^opts.gamma), balmer (n, when it is a Balmer member)}] strongest first, at most opts.max (24),
   *  rms (the RMS one gets from amplitudes amp·opts.level as sines: opts.level √(Σ amp²/2)), level (opts.level, default 0.09), dop (the
   *  Doppler factor for opts.rv km/s × opts.exag, applied to f when given), bed: {f0, amp (the continuum bed at the Wien tone, −22 dB)}}.
   *  Stars of one class and subtype share their lines; only their motion (and the Wien bed) tells them apart. Cached per star and options. */
  G.lineChord = function (star, opts) {
    const o = opts || {}, mx = o.max || 24, gamma = o.gamma == null ? 1 : o.gamma, level = o.level == null ? .09 : o.level, exag = o.exag || 1, rv = o.rv != null ? o.rv : (star.rv || 0);
    const key = mx + ':' + gamma + ':' + level + ':' + exag + ':' + rv, c = G.lineChord.cache; let m = c.get(star); if (m && m[key]) return m[key]; if (!m) c.set(star, m = {});
    const T = star.T || 5772, cl = classOf(star), cls = star.lc === 'WD' || /^D/.test(String(star.sp || '').trim()) ? (cl.cls === 'WD' ? 'A' : cl.cls) : cl.cls, ramp = rampOf(cls, cl.sub), f0 = G.starTone(T);
    const dop = G.doppler(rv, exag), lines = [];
    const add = L => { const w = chordWeight(L, cls, cl.sub); if (!(w > 0)) return; const wn = L.wn, span = Math.max(.05, wn), fs = K.C_KMS * 1e12 / L.nm / Math.pow(2, K.OCT_LIGHT);
      lines.push({ n: L.n, nm: L.nm, w: Math.min(1, w * ramp), wn, dir: L.dir || 1, f: fs * dop, f0: fs, cents: 1200 * Math.log2((L.nm + span / 2) / (L.nm - span / 2)), broad: wn >= 5, main: !!L.main, balmer: L.balmer || (/^H[αβγδε]$/.test(L.n) ? { 'Hα': 3, 'Hβ': 4, 'Hγ': 5, 'Hδ': 6, 'Hε': 7 }[L.n] : 0) }); };
    LINES.forEach(add); CHORD_EXTRA.forEach(add);
    // Na D and Mg b appear in both tables (a single line for the drawing, split for the chord): keep the split ones
    const out = lines.filter(L => !(L.n === 'Na D 589.3' || L.n === 'Mg b 517.5'));
    out.sort((a, b) => b.w - a.w); out.length = Math.min(out.length, mx);
    let q = 0; out.forEach(L => { L.amp = Math.pow(L.w, gamma); q += L.amp * L.amp; });
    const res = { T, cls, sub: cl.sub, f0, lines: out, rms: level * Math.sqrt(q / 2), level, dop, rv, exag, bed: { f0: f0 * dop, amp: level * Math.pow(10, -22 / 20) }, limitHz: K.C_KMS * 1e12 / BALMER_LIMIT_NM / Math.pow(2, K.OCT_LIGHT) * dop };
    m[key] = res; return res;
  };
  G.lineChord.cache = new Map();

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
  G.BODYSPEC = BODYSPEC; G.bodyChord = (id, o) => BODYSPEC.chord(D.bodyspectra, id, o); G.bodySpectrum = (id, o) => BODYSPEC.spectrum(D.bodyspectra, id, o);

  /* typical equatorial rotation speeds (km/s) by class — dwarfs (Glebocki & Gnacinski 2005; Royer 2009 for A stars), giants and
     supergiants (de Medeiros & Mayor 1999; Zorec 2023) — used when a star has no measured v sin i (APPROX; stated as "typical") */
  const VROT = { V: { O: 170, B: 150, A: 120, F: 50, G: 2, K: 2, M: 2, C: 4 }, IV: { O: 120, B: 100, A: 80, F: 30, G: 3, K: 2.5, M: 2, C: 4 }, III: { O: 90, B: 80, A: 60, F: 25, G: 4, K: 3, M: 3, C: 3 }, I: { O: 90, B: 60, A: 30, F: 15, G: 8, K: 7, M: 6, C: 5 } };
  /** The luminosity kind of a star for its voice: 'wd' (white dwarf), 'I' (supergiant), 'III' (giant, incl. II), 'IV' (subgiant), 'V' (dwarf), 'VI' (subdwarf). */
  function kindOf(star, cl) { const sp = String(star.sp || '').trim(); if (/^D[ABCOQZX]?/.test(sp) || /^WD/.test(sp) || star.lc === 'WD' || cl.cls === 'WD') return 'wd'; const lc = star.lc || cl.lc || ''; const R = star.R || 1;
    if (/^I\b|^I[ab]/.test(lc) || lc === 'I' || (!lc && R > 50)) return 'I'; if (/^II/.test(lc) || (!lc && R > 5)) return 'III'; if (lc === 'IV') return 'IV'; if (lc === 'VI') return 'VI'; return 'V'; }
  /** A rough temperature for a bare spectral class + subtype (Pecaut & Mamajek 2013 for dwarfs; cooler for giants), for companions named only in `sp`. */
  function tempOfClass(cls, sub, giant) { const s = sub == null ? 5 : sub, t = { O: [45000, 30000], B: [30000, 10500], A: [9700, 7500], F: [7300, 6100], G: [5950, 5300], K: [5200, 3900], M: [3800, 2600], C: [3800, 2600] }[cls] || [5772, 5772]; return (t[0] + (t[1] - t[0]) * s / 10) * (giant && /[GKM]/.test(cls) ? .93 : 1); }
  /** The voice recipe of a star: every rule it is heard by, from its own data, as numbers (the pages turn them into words). Cached.
   *   f0            the Wien tone (Hz), forty octaves below the peak of its light
   *   kind          'wd' | 'I' | 'III' | 'IV' | 'V' | 'VI', from its luminosity class (or its radius when the class is missing)
   *   body          register and body from the kind: sub (gain of the octave below), sub2 (two octaves below), h2/h3/h5 (upper partials), odd
   *                 (white dwarfs: odd partials, glassy), lp (lowpass as a multiple of f0), saw (the sawtooth edge), spread (detune of the
   *                 second oscillator, cents: broad for giants)
   *   breath        {P_d (the fundamental pulsation period 0.04 d √(R³/M), Sun ≈ 1 h), rate (Hz: 0.26 Hz × √(P☉/P), the Sun breathes every
   *                 4 s, a giant slower), depth}
   *   rot           {v (km/s, measured when `vsini` is in the row, else typical for its class: typical:true; 'n' in the type ×1.5, 's' ×0.5),
   *                 P_d (= 2πR/v), rate (Hz: 1/P raised 20 octaves, ≤ 14 Hz; the Sun's 25 d → 0.5 Hz, Vega's day → 11 Hz), depth (cents: 2 + v/15, ≤ 14)}
   *   lines         the spectral-line filters (as filters(), all of them, strongest first)
   *   melody        {steps: [{f, dur}]} its strongest lines' folded frequencies in a seeded order with seeded durations 1.1–2.8 s — the
   *                 star's own micro-melody, different for neighbours of the same type; seed = its catalogue id
   *   variable      null, or {P_d, amp (mag), type, depth (0..1 = clamp(amp × .45, .1, .85)), cycleS (one cycle in 6 + 2 log10 P_d seconds,
   *                 or the real period when shorter than that), irregular (no period: a slow seeded wander instead)}
   *   companions    [{name, sp, T, f, ratio (f/f0), cents, kind: 'catalogue' | 'spectrum', row?, weight (0..1 relative level), P_d (orbital
   *                 period when known from starradio.json)}] — the other members of its catalogued system, and any second type in its `sp`
   *   orbit         the starradio.json orbit row for its system, or null
   *   radio         starRadio(star)
   *   bright        0..1 from temperature (hot → 1), for the sawtooth edge as before */
  G.starVoice = function (star) {
    const c = G.starVoice.cache; let v = c.get(star); if (v) return v;
    const cl = classOf(star), kind = kindOf(star, cl), Tk = star.T || 5772, f0 = G.starTone(Tk), sp = String(star.sp || '');
    const R = star.R > 0 ? star.R : (star.L > 0 ? Math.sqrt(star.L) * Math.pow(5772 / Tk, 2) : kind === 'wd' ? .013 : 1), M = star.mass > 0 ? star.mass : kind === 'I' ? 15 : kind === 'III' ? 1.5 : kind === 'wd' ? .6 : 1;
    const bright = Math.max(0, Math.min(1, .25 + Math.log10(Tk / 3000) / 1.2 * .5));
    const BODY = { wd: { sub: 0, sub2: 0, h2: .18, h3: .42, h5: .22, odd: true, lp: 7, saw: .04, spread: 1 }, I: { sub: .55, sub2: .3, h2: .14, h3: .05, h5: 0, odd: false, lp: 1.6, saw: .06, spread: 9 }, III: { sub: .4, sub2: .1, h2: .18, h3: .06, h5: 0, odd: false, lp: 2, saw: .08, spread: 6 }, IV: { sub: .18, sub2: 0, h2: .22, h3: .08, h5: 0, odd: false, lp: 2.4, saw: .12, spread: 3 }, V: { sub: .06, sub2: 0, h2: .25, h3: .1, h5: 0, odd: false, lp: 3, saw: .15, spread: 2 }, VI: { sub: 0, sub2: 0, h2: .25, h3: .12, h5: .02, odd: false, lp: 3.4, saw: .15, spread: 1.5 } };
    const body = Object.assign({}, BODY[kind]); body.saw += bright * .1;
    // breathing: the fundamental pulsation period P = 0.04 d √(R³/M) (Sun ≈ 0.04 d ≈ 1 h), heard as 0.26 Hz × √(P☉/P) — the Sun every 4 s, Arcturus every ~40 s, Betelgeuse at the floor
    const P_d = .04 * Math.sqrt(R * R * R / M), bRate = Math.max(.015, Math.min(.6, .26 * Math.sqrt(.04 / P_d))), breath = { P_d, rate: bRate, depth: kind === 'I' ? .22 : kind === 'III' ? .16 : kind === 'wd' ? .05 : .1 };
    // rotation: measured v sin i when the row has one, else typical for its class; 'n'/'nn' (nebulous lines) fast, 's' (sharp) slow
    let vrot = star.vsini > 0 ? star.vsini : (VROT[kind === 'wd' ? 'V' : kind === 'VI' ? 'V' : kind] || VROT.V)[cl.cls] || 5, typical = !(star.vsini > 0);
    if (kind === 'wd') vrot = 2 * Math.PI * R * 696000 / 86400;                      // white dwarfs: a day's turn (APPROX)
    else if (typical) { if (/[VIab0-9]n{1,2}(?![a-z])|[VIab0-9]n{1,2}e/.test(sp)) vrot *= 1.5; else if (/[VIab0-9]s(?![a-z])/.test(sp)) vrot *= .5; }
    const Prot_d = 2 * Math.PI * R * 696000 / vrot / 86400, rRate = Math.min(14, Math.pow(2, 20) / (Prot_d * 86400)), rot = { v: vrot, P_d: Prot_d, rate: rRate, depth: Math.min(14, 2 + vrot / 15), typical };
    // the lines, and the micro-melody of the strongest ones
    const F = G.filters(star, { max: 40 }), rng = G.rng((star.id || 0) * 7919 + 17), top = F.slice(0, Math.min(6, F.length)), order = top.map((_, i) => i);
    for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); const t = order[i]; order[i] = order[j]; order[j] = t; }
    const steps = order.map(i => ({ f: top[i].f, dur: 1.1 + 1.7 * rng(), line: top[i].line })); if (!steps.length) steps.push({ f: f0, dur: 2, line: null });
    // variability
    let variable = null; const va = star.var; if (va && (va.P > 0 || G.varAmp(star) > 0)) { const amp = G.varAmp(star) || .3, P = va.P || 0; variable = { P_d: P, amp, type: va.t || '', depth: Math.max(.1, Math.min(.85, amp * .45)), cycleS: P > 0 ? Math.min(6 + 2 * Math.log10(Math.max(P, 1e-3)), Math.max(P * 86400, .5)) : 0, irregular: !(P > 0), wanderHz: .03 + .05 * rng() }; }
    // companions: the other stars of its catalogued system, and a second type written in its own spectral type ("M1Ib + B2.5V")
    const companions = [], sysRows = star.sys != null && T.sysOf ? T.sysOf.get(star.sys) : null, orbit = T.orbitById ? (T.orbitById.get(star.id) || null) : null;
    if (sysRows) sysRows.forEach(r => { if (r === star) return; const f = G.starTone(r.T || 5772); companions.push({ name: r.n || r.bf || r.gl || ('HIP ' + r.hip), sp: r.sp || '', T: r.T || 5772, f, ratio: f / f0, cents: 1200 * Math.log2(f / f0), kind: 'catalogue', row: r, weight: Math.max(.05, Math.min(.6, Math.pow(10, -.4 * ((r.M != null ? r.M : 5) - (star.M != null ? star.M : 5))))), P_d: orbit && (orbit.id === r.id || orbit.comp === r.id || orbit.id === star.id) ? orbit.P_d : null }); });
    const plus = sp.split('+'); if (plus.length > 1) for (let i = 1; i < plus.length; i++) { const q = G.parseSp(plus[i].trim()); if (!q.cls || q.cls === 'WD') continue; const Tc = tempOfClass(q.cls, q.sub, /I{2,3}/.test(q.lc || '')), f = G.starTone(Tc); if (companions.some(x => Math.abs(x.T - Tc) / Tc < .08)) continue; companions.push({ name: plus[i].trim(), sp: plus[i].trim(), T: Tc, f, ratio: f / f0, cents: 1200 * Math.log2(f / f0), kind: 'spectrum', weight: /III/.test(q.lc || '') ? .35 : .15, P_d: orbit && !sysRows ? orbit.P_d : null }); }
    v = { f0, T: Tk, cls: cl.cls, sub: cl.sub, kind, R, M, bright, body, breath, rot, lines: F, melody: { steps, seed: star.id || 0 }, variable, companions, orbit, radio: G.starRadio(star) };
    c.set(star, v); return v;
  };
  G.starVoice.cache = new Map();

  /* ───────── 3c. the radio emission of stars (starradio.json) ───────── */
  const QUIET = { kind: ['quiet'], limit_mJy: 1, quiet: true, default: true };
  /** The starradio.json row of a star (by HYG id; the Sun is 0), or the default: radio-quiet, below detection. */
  G.starRadio = function (star) { const r = T.radioById && T.radioById.get(star.id != null ? star.id : -1); if (r) return r; return Object.assign({ id: star.id }, QUIET); };
  /** The stated sonification of a star's radio emission: {quiet, kind, masers: [{sp, MHz, oct, f (Hz)}] each line lowered by the whole
   *  number of octaves that brings it nearest 600 Hz (H₂O 22.235 GHz −25 → 663 Hz; SiO 43.122 GHz −26 → 643 Hz; OH 1612/1665/1667 MHz −21 →
   *  769/794/795 Hz, so the real 2-MHz spacing of the OH main lines becomes a 1-Hz beat), flares: {perS (bursts per second when a day
   *  passes in opts.daySeconds (20) seconds), durS: [lo, hi] (the real minutes at the same speed-up), peak (0..1 from log flux: 1 mJy → .3,
   *  1 Jy → 1), cont: {level (0..1 as the flare peak scale), alpha, dBPerOct, GHz}, level (the loudest of continuum and flares, 0 when quiet)}. */
  G.radioSound = function (starOrRow, opts) {
    const o = opts || {}, r = starOrRow && starOrRow.kind ? starOrRow : G.starRadio(starOrRow), day = o.daySeconds || 20, out = { quiet: r.kind.length === 1 && r.kind[0] === 'quiet', kind: r.kind, est: !!r.est, masers: [], flares: null, cont: null, level: 0, limit_mJy: r.limit_mJy, row: r };
    const lvl = mJy => Math.max(0, Math.min(1, .3 + .233 * Math.log10(Math.max(mJy, 1e-3))));   // 0.05 mJy → 0, 1 mJy → .3, 1 Jy → 1
    (r.masers || []).forEach(m => { const oct = Math.round(Math.log2(m.MHz * 1e6 / 600)); out.masers.push({ sp: m.sp, MHz: m.MHz, S_Jy: m.S_Jy, oct, f: m.MHz * 1e6 / Math.pow(2, oct), note: m.note }); });
    if (r.cont) { out.cont = { level: r.id === 0 ? 1 : lvl(r.cont.S_mJy), alpha: r.cont.alpha == null ? 0 : r.cont.alpha, dBPerOct: 10 * (r.cont.alpha == null ? 0 : r.cont.alpha) * Math.log10(2), GHz: r.cont.GHz, mech: r.cont.mech }; out.level = out.cont.level; }
    if (r.flares) { const f = r.flares; out.flares = { perS: f.rate_per_day / day, durS: [f.dur_min[0] * 60 / 86400 * day, f.dur_min[1] * 60 / 86400 * day], peak: r.id === 0 ? 1 : lvl(f.peak_mJy), GHz: f.GHz, ratePerDay: f.rate_per_day, durMin: f.dur_min, peak_mJy: f.peak_mJy }; out.level = Math.max(out.level, out.flares.peak); }
    return out;
  };
  /** Radio flare times for a radioSound() recipe over spanS seconds (seeded Poisson): [{t, dur, amp (0..1)}] sorted. */
  G.radioFlares = function (rs, seed, spanS) { const out = [], f = rs.flares; if (!f) return out; const r = G.rng(seed || 3); let t = -Math.log(1 - r()) / f.perS; while (t < spanS) { out.push({ t, dur: f.durS[0] + (f.durS[1] - f.durS[0]) * r(), amp: f.peak * (.4 + .6 * r()) }); t += -Math.log(1 - r()) / f.perS; } return out; };

  /** Apparent V magnitude of a star of absolute magnitude M at distance dPc (inverse square: 5 log10(d/10 pc)). */
  G.apparentMag = function (M, dPc) { return M + 5 * Math.log10(Math.max(dPc, 1e-6) / 10); };
  /** Loudness 0..1 from an apparent magnitude: 1 at m ≤ opts.bright (default −1.5, Sirius), 0 at m ≥ opts.limit
   *  (default 6.5, the naked-eye limit), linear in magnitude between — i.e. ~4 dB per magnitude, a clamped
   *  inverse-square law. opts.gamma (default 1) bends the curve. */
  G.loudness = function (m, opts) { const b = opts && opts.bright != null ? opts.bright : -1.5, l = opts && opts.limit != null ? opts.limit : 6.5; let x = (l - m) / (l - b); x = x < 0 ? 0 : x > 1 ? 1 : x; const g = opts && opts.gamma; return g && g !== 1 ? Math.pow(x, g) : x; };
  /** Star loudness and distance from a listener L {x,y,z} (pc): {mag, loud, d}. The star's own position is `pos` (pc). */
  G.starLoudness = function (star, pos, L, out, opts) { out = out || {}; const d = Math.hypot(pos.x - L.x, pos.y - L.y, pos.z - L.z); const M = ('M' in star) ? star.M : K.SUN.M; out.d = d; out.mag = G.apparentMag(M, d); out.loud = d < 1e-4 ? 0 : G.loudness(out.mag, opts); return out; };

  /** Direction of a source from a listener. src, L: heliocentric galactic pc; facing: the listener's facing in the
   *  galactic plane, degrees (0 = toward the Galactic centre, 90 = toward l = 90°; same sense as the planetary pages'
   *  facing angle). Returns {az (deg, 0 ahead, + to the right), el (deg), pan (−1..1 = sin az · cos el), d (pc),
   *  ax, ay, az3 (unit vector in the Web Audio frame for a PannerNode, after the listener is turned to face +x: use
   *  setListener(facing) as the planetary pages do), self (true if coincident)}. */
  G.direction = function (src, L, facing, out) {
    out = out || {}; const dx = src.x - L.x, dy = src.y - L.y, dz = src.z - L.z, d = Math.hypot(dx, dy, dz); out.d = d;
    if (d < 1e-9) { out.az = 0; out.el = 90; out.pan = 0; out.ax = 0; out.ay = 1; out.az3 = 0; out.self = true; return out; }
    out.self = false; const f = (facing || 0) * DEG, cf = Math.cos(f), sf = Math.sin(f);
    const fx = (dx * cf + dy * sf) / d, rt = (dx * sf - dy * cf) / d, up = dz / d;            // ahead, right, up
    out.az = Math.atan2(rt, fx) / DEG; out.el = Math.asin(Math.max(-1, Math.min(1, up))) / DEG; out.pan = rt;
    out.ax = dx / d; out.ay = dz / d; out.az3 = -dy / d; return out;
  };
  /** The planetary pages' facing rule in this frame: angle (deg) from L toward target (both pc), plus a turn (deg). */
  G.facingToward = function (L, target, turn) { return Math.atan2(target.y - L.y, target.x - L.x) / DEG + (turn || 0); };

  /** Doppler factor for a radial velocity rv (km/s, + receding), exaggerated ×exag (1, 100, 1000…): multiply a
   *  frequency by it. Relativistic form, |β| clamped to 0.95. The Sun's own motion is not removed (heliocentric rv). */
  G.doppler = function (rv, exag) { let b = (rv || 0) * (exag || 1) / K.C_KMS; b = b > .95 ? .95 : b < -.95 ? -.95 : b; return Math.sqrt((1 - b) / (1 + b)); };
  /** Line-of-sight velocity (km/s, + receding) of a star as seen from a listener moving with the Sun at position L. */
  G.radialVelocity = function (star, pos, L, out) { const v = G.velocity(star, out || {}); const dx = pos.x - L.x, dy = pos.y - L.y, dz = pos.z - L.z, d = Math.hypot(dx, dy, dz) || 1; return (v.vx * dx + v.vy * dy + v.vz * dz) / d; };

  /** Light-curve shape: brightness 0..1 (1 = maximum light) at phase 0..1 for a GCVS type. Phase 0 is the epoch
   *  of maximum (or primary minimum for eclipsing types). mmd = GCVS M−m (rise time, or eclipse duration D for
   *  eclipsing stars) as % of the period. Shapes (APPROX, idealised):
   *   Cepheids (DCEP, DCEPS, CEP, CW/W Vir) and RR Lyrae ab (RR, RRAB): a saw — fast rise over mmd %, slow decline with a slight bump;
   *   RRC, DSCT, BCEP, ACV, ELL, GCAS, SR/L: sinusoid;  Mira (M): sinusoid with a sharper maximum;
   *   EA (Algol): flat with a V-shaped primary eclipse of width D and a shallow secondary;  EB: eclipses on a sinusoid;  EW: cos 2φ. */
  G.lightCurve = function (type, phase, mmd) {
    const t = (type || '').toUpperCase(), ph = phase - Math.floor(phase);
    if (/^(DCEP|CEP|CW|RRAB|RR(?!C))/.test(t)) { const m = Math.min(.5, Math.max(.05, (mmd || (t[0] === 'R' ? 15 : 25)) / 100)); if (ph > 1 - m) return (ph - (1 - m)) / m; const x = ph / (1 - m); return 1 - Math.pow(x, .8) + .08 * Math.sin(TAU * x) * x; }
    if (/^EA/.test(t)) { const D = Math.min(.4, Math.max(.03, (mmd || 12) / 100)), half = D / 2; let dp = Math.min(ph, 1 - ph); if (dp < half) return 1 - (1 - dp / half); const ds = Math.abs(ph - .5); if (ds < half) return 1 - .15 * (1 - ds / half); return 1; }
    if (/^EB/.test(t)) { const D = Math.min(.4, Math.max(.05, (mmd || 15) / 100)), half = D / 2; let v = .85 + .15 * Math.cos(2 * TAU * ph); const dp = Math.min(ph, 1 - ph); if (dp < half) v *= dp / half; return v; }
    if (/^EW/.test(t)) return .55 + .45 * Math.cos(2 * TAU * ph);
    if (/^M(\b|$)/.test(t)) { const c = Math.cos(TAU * ph); return .5 + .5 * Math.sign(c) * Math.pow(Math.abs(c), .7); }
    return .5 + .5 * Math.cos(TAU * ph);
  };
  /** Variable-star brightness 0..1 at Julian Date jd (shape of its type; 1 for constant stars). */
  G.varBright = function (star, jd) { const v = star.var; if (!v || !v.P) return 1; const ep = (v.ep != null ? v.ep + 2400000 : 2451545); return G.lightCurve(v.t, (jd - ep) / v.P, v.mmd); };
  /** Apparent magnitude of a variable at jd, between its GCVS max and min (uses the catalogue mag if no range). */
  G.varMag = function (star, jd) { const v = star.var; if (!v || !v.P || v.mx == null || v.mn == null) return star.mag; const mn = v.mn < v.mx ? v.mx + v.mn : v.mn; return mn - (mn - v.mx) * G.varBright(star, jd); };
  /** Light-curve amplitude (mag, ≥ 0) of a variable; 0 for constant stars. GCVS gives either the minimum magnitude or, flagged,
   *  the amplitude: a 'minimum' brighter than the maximum is the amplitude (older catalogue files carry it that way). */
  G.varAmp = function (star) { const v = star.var; if (!v || v.mx == null || v.mn == null) return 0; return v.mn < v.mx ? v.mn : v.mn - v.mx; };

  /** How a pulsar is heard: {f (Hz = its spin frequency), mode: 'tone' (f ≥ 20 Hz, heard directly as a buzz or
   *  tone), 'beat' (2–20 Hz) or 'click' (< 2 Hz), period (s), msp}. Nothing is transposed: pulsars are audible as they are. */
  G.pulsarSound = function (p, out) { out = out || {}; const f = p.F0 || 1 / p.P0; out.f = f; out.period = 1 / f; out.mode = f >= 20 ? 'tone' : f >= 2 ? 'beat' : 'click'; out.msp = f > 33; return out; };
  /** Dispersion delay (s) of frequency fMHz relative to fRefMHz (∞ if omitted) for dispersion measure DM (pc cm⁻³). */
  G.dispersionDelay = function (DM, fMHz, fRefMHz) { return K.DM_CONST * DM * (1 / (fMHz * fMHz) - (fRefMHz ? 1 / (fRefMHz * fRefMHz) : 0)); };
  /** The dispersion "whistle" of one pulse: the real sweep across a radio band [hiMHz → loMHz] (default 800 → 400 MHz,
   *  CHIME's band) lasts dur seconds; it is mapped onto an audio glide from fTop to fBottom (default 2 kHz → 200 Hz,
   *  a 1:10 range like the band's 1:4 in frequency squared… stated as a mapping). Returns {dur (s, × opts.stretch),
   *  points: [{t, f}] with n points following the real Δt ∝ f⁻² law}. Crab (DM 56.8): 1.10 s; Vela: 1.32 s. */
  G.dispersionSweep = function (DM, opts) {
    const o = opts || {}, hi = o.hiMHz || 800, lo = o.loMHz || 400, fT = o.fTop || 2000, fB = o.fBottom || 200, n = o.n || 16, st = o.stretch || 1;
    const dur = G.dispersionDelay(DM, lo, hi) * st, pts = o.points || new Array(n);
    for (let i = 0; i < n; i++) { const u = i / (n - 1), fm = hi * Math.pow(lo / hi, u); pts[i] = { t: G.dispersionDelay(DM, fm, hi) * st, f: fT * Math.pow(fB / fT, u) }; }
    return { dur, points: pts, DM };
  };

  /** The rotation chord. radii: array of R (kpc); default rings R_max/n, n = 1…8 with R_max = 24 kpc, so a flat
   *  curve gives the harmonic series on the outermost ring. opts.curve as in V(); opts.dm === false → baryons only.
   *  opts.octaves: the stated transposition (default 61 octaves: Ω(24 kpc) = 9.2 km/s/kpc → 4.7×10⁻¹⁷ Hz → ~110 Hz).
   *  Returns {freqs (Hz), omegas (km/s/kpc), radii, octaves, periodsMyr}. */
  G.rotationChord = function (radii, opts) {
    const o = opts || {}, curve = o.dm === false ? 'baryons' : (o.curve || 'model'), oct = o.octaves == null ? 61 : o.octaves, k = Math.pow(2, oct) * K.KMSKPC_RADS / TAU;
    const R = radii || G.rotationChord.defaultRadii, n = R.length, out = o.out || { freqs: new Float64Array(n), omegas: new Float64Array(n), periodsMyr: new Float64Array(n) };
    for (let i = 0; i < n; i++) { const w = G.Omega(R[i], curve); out.omegas[i] = w; out.freqs[i] = w * k; out.periodsMyr[i] = TAU / (w * K.KMSKPC_RADS) / 3.15576e13; }
    out.radii = R; out.octaves = oct; out.curve = curve;
    // the harmonic each ring *should* play on a flat curve: R_max / R (rounded when within 2 %)
    if (!out.expected || out.expected.length !== n) out.expected = new Int32Array(n); let Rm = 0; for (let i = 0; i < n; i++) if (R[i] > Rm) Rm = R[i];
    for (let i = 0; i < n; i++) { const q = Rm / R[i], h = Math.round(q); out.expected[i] = Math.abs(q - h) < .02 * q ? h : 0; }
    return out;
  };
  G.rotationChord.defaultRadii = [24, 12, 8, 6, 4.8, 4, 24 / 7, 3];
  /** Harmonic snap: how far a set of frequencies is from the harmonic series on its lowest member (or opts.f1).
   *  opts.expected (e.g. a chord's .expected): the harmonic each voice should be, else the nearest integer multiple.
   *  Returns {harmonics, cents (signed deviation of each), maxCents, rmsCents, snapped (Hz)}. */
  G.harmonicSnap = function (freqs, opts) {
    const n = freqs.length; let f1 = opts && opts.f1; if (!f1) { f1 = Infinity; for (let i = 0; i < n; i++) if (freqs[i] < f1) f1 = freqs[i]; }
    const ex = opts && opts.expected, out = (opts && opts.out) || { harmonics: new Int32Array(n), cents: new Float64Array(n), snapped: new Float64Array(n) }; let mx = 0, ss = 0;
    for (let i = 0; i < n; i++) { const r = freqs[i] / f1, h = (ex && ex[i]) || Math.max(1, Math.round(r)), c = 1200 * Math.log2(r / h); out.harmonics[i] = h; out.cents[i] = c; out.snapped[i] = h * f1; const a = Math.abs(c); if (a > mx) mx = a; ss += c * c; }
    out.maxCents = mx; out.rmsCents = Math.sqrt(ss / n); out.f1 = f1; return out;
  };

  /** 21-cm line-of-sight profile at galactic longitude l (deg) in the plane: samples along the line of sight,
   *  [{v (km/s, + receding), weight, arm (id or null), R (kpc), d (kpc)}], step opts.step kpc (0.25) out to opts.dmax
   *  (30 kpc). v = (Ω(R) − Ω0) R0 sin l with the rotation curve opts.curve. Weight = HI surface density
   *  (McMillan 2017 HI disc, Σ ∝ exp(−Rm/R − R/Rd), Rm = 4, Rd = 7 kpc) × path length × (1 + A·gauss(arm distance/width))
   *  with A = opts.armBoost (2.5) — the arms as density ridges (APPROX; the real gas has non-circular motions and the
   *  far side is as bright as the near). Also returns .terminal (km/s, the tangent-point velocity, |l| < 90° only).
   *  The returned array is reused between calls unless opts.copy. */
  const hiBuf = [];
  G.hiProfile = function (l, opts) {
    const o = opts || {}, step = o.step || .25, dmax = o.dmax || 30, A = o.armBoost == null ? 2.5 : o.armBoost, curve = o.curve || 'model';
    const L = l * DEG, sl = Math.sin(L), cl = Math.cos(L), R0 = K.R0, W0 = G.Omega(R0, curve), out = o.copy ? [] : hiBuf;
    const na = G.hiProfile._na || (G.hiProfile._na = {}), pool = G.hiProfile._pool || (G.hiProfile._pool = []);
    let i = 0;
    for (let d = step / 2; d < dmax; d += step) {
      const R = Math.sqrt(R0 * R0 + d * d - 2 * R0 * d * cl); if (R < .3) continue;
      const v = (G.Omega(R, curve) - W0) * R0 * sl;
      const sig = Math.exp(-4 / R - R / 7);                                      // HI surface density, relative
      const beta = Math.atan2(d * sl, R0 - d * cl) / DEG; G.nearestArm(R, beta, na);
      const g = Math.exp(-.5 * (na.dist / (na.width || .3)) * (na.dist / (na.width || .3)));
      const w = sig * step * (1 + A * g) * (R > 20 ? Math.exp(-(R - 20) / 2) : 1);  // the disc truncates beyond ~20 kpc
      const e = o.copy ? {} : (pool[i] || (pool[i] = {})); e.v = v; e.weight = w; e.arm = g > .3 ? na.arm : null; e.R = R; e.d = d; e.beta = beta; out[i++] = e;
    }
    out.length = i;
    out.terminal = Math.abs(sl) < 1 && cl > 0 ? (G.Omega(R0 * Math.abs(sl), curve) - W0) * R0 * sl : null;
    return out;
  };
  /** Cluster the profile into one component per arm (+ 'disc'): [{arm, v (weighted mean), weight, vmin, vmax}], sorted by v. */
  G.hiClusters = function (profile) {
    const m = new Map();
    for (let i = 0; i < profile.length; i++) { const e = profile[i], k = (e.arm || 'disc') + (e.d > K.R0 ? ':far' : ':near'); let c = m.get(k); if (!c) m.set(k, c = { arm: e.arm || 'disc', far: e.d > K.R0, v: 0, weight: 0, vmin: 1e9, vmax: -1e9 }); c.v += e.v * e.weight; c.weight += e.weight; if (e.v < c.vmin) c.vmin = e.v; if (e.v > c.vmax) c.vmax = e.v; }
    const out = []; m.forEach(c => { if (c.weight > 0) { c.v /= c.weight; out.push(c); } }); out.sort((a, b) => a.v - b.v); return out;
  };
  /** The pitch (Hz) of 21-cm gas at line-of-sight velocity v (km/s, + receding): 1420.405 MHz lowered 21 octaves
   *  (677.3 Hz), Doppler-shifted with the velocity exaggerated ×exag (default 1000: 100 km/s → −33 %). */
  G.hiPitch = function (v, exag) { return K.HI_MHZ * 1e6 / Math.pow(2, K.OCT_HI) * G.doppler(v, exag == null ? 1000 : exag); };

  /** Radio source as noise: {alpha, dBPerOct (spectral slope of the power spectrum = 10·α·log10 2 ≈ 3.01 α),
   *  colour ('white' |α| < .15, 'pink' to −.5… named loosely), S (Jy at 1.4 GHz in year `year`, with fading),
   *  mag (radio magnitude), loud (0..1 on the radio scale: 1 at −8 (Cas A), 0 at +5)}. */
  G.radioNoise = function (src, year, out) {
    out = out || {}; const a = src.alpha == null ? -.7 : src.alpha; let S = src.S1400 || 0;
    if (src.fade && year != null) S *= Math.pow(1 - src.fade.pct_per_yr / 100, year - (src.fade.epoch0 || src.S1400_epoch || 1980));
    out.alpha = a; out.dBPerOct = 10 * a * Math.log10(2); out.colour = a > -.15 && a < .15 ? 'white' : a >= .15 ? 'blue' : a > -.6 ? 'pinkish' : a > -1.2 ? 'pink' : 'brown';
    out.S = S; out.mag = radioMag(S); out.loud = G.loudness(out.mag, { bright: -8, limit: 5 }); return out;
  };

  /** Seeded PRNG (mulberry32): returns a function giving uniform [0,1). */
  G.rng = function (seed) { let a = (seed >>> 0) || 1; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  /** Sgr A* flares over spanDays, from the statistics in radio.json (var): near-infrared flares (Poisson, 4/day,
   *  1–2 h, amplitude 10–100× quiescent, log-uniform), X-ray flares (1.1/day, 1–100×), sub-mm wobbles (30–120 min,
   *  ±20 %) and a slow radio wander (10–30 % over 1–30 d). Returns sorted [{t (days), dur (days), amp (× quiescent),
   *  band}]. Use sgrLevel() to read the combined level at a time. */
  G.sgrFlares = function (seed, spanDays, opts) {
    const s = T.rrow.find(r => r.id === 'sgra') || {}, V = (s.var) || {}, r = G.rng(seed || 1), out = [], o = opts || {};
    const nirRate = o.nirPerDay || V.nir_flares_per_day || 4, xRate = o.xrayPerDay || V.xray_flares_per_day || 1.1;
    const poisson = (rate, band, durLo, durHi, ampLo, ampHi) => { let t = -Math.log(1 - r()) / rate; while (t < spanDays) { out.push({ t, dur: (durLo + (durHi - durLo) * r()) / 24, amp: Math.exp(Math.log(ampLo) + (Math.log(ampHi) - Math.log(ampLo)) * r()), band }); t += -Math.log(1 - r()) / rate; } };
    poisson(nirRate, 'nir', 1, 2, 10, 100); poisson(xRate, 'xray', .5, 1.5, 1, 100);
    const sm = V.submm_timescale_min || { lo: 30, hi: 120 }; let t = 0; while (t < spanDays) { const d = (sm.lo + (sm.hi - sm.lo) * r()) / 1440; out.push({ t, dur: d, amp: .8 + .4 * r(), band: 'submm' }); t += d; }
    const rp = V.radio_pct || { lo: 10, hi: 30, timescale_d: { lo: 1, hi: 30 } }; t = 0; while (t < spanDays) { const d = rp.timescale_d.lo + (rp.timescale_d.hi - rp.timescale_d.lo) * r(); out.push({ t, dur: d, amp: 1 + (rp.lo + (rp.hi - rp.lo) * r()) / 100 * (r() < .5 ? -1 : 1), band: 'radio' }); t += d; }
    out.sort((a, b) => a.t - b.t); return out;
  };
  /** Combined Sgr A* level (× quiescent) at time t (days) from a flare list: radio and sub-mm multiply; the loudest
   *  NIR/X-ray flare adds a triangular (rise ¼, fall ¾) pulse scaled by opts.flareGain (default .05: a 100× flare → +5). */
  G.sgrLevel = function (flares, t, opts) {
    let lv = 1, add = 0; const g = opts && opts.flareGain != null ? opts.flareGain : .05;
    for (let i = 0; i < flares.length; i++) { const f = flares[i]; if (f.t > t) break; const u = (t - f.t) / f.dur; if (u > 1) continue; if (f.band === 'radio' || f.band === 'submm') lv *= f.amp; else { const sh = u < .25 ? u / .25 : 1 - (u - .25) / .75; add = Math.max(add, (f.amp - 1) * sh * g); } }
    return lv + add;
  };
  /** FRB events over spanDays from frb.json: periodic repeaters burst only in their active window (FRB 20180916B:
   *  16.35-d cycle, 5-d window; FRB 20121102A: 157 d, 56 % duty), at opts.repeatRate bursts per active day (1);
   *  other repeaters at opts.repeatRate/4 per day; one-off bursts arrive as a Poisson stream at opts.oneOffPerDay
   *  (0.3), each drawn from the non-repeaters. Returns sorted [{t (days), frb (row), DM, width_ms, fluence, sweep}]
   *  where sweep is the dispersionSweep duration (s) across 400–800 MHz. */
  G.frbEvents = function (seed, spanDays, opts) {
    const o = opts || {}, r = G.rng(seed || 7), rows = D.frb.frbs, out = [], rr = o.repeatRate == null ? 1 : o.repeatRate, oo = o.oneOffPerDay == null ? .3 : o.oneOffPerDay;
    const once = rows.filter(f => !f.repeater && !f.rp), reps = rows.filter(f => f.repeater || f.rp);
    const push = (t, f) => out.push({ t, frb: f, DM: f.DM, width_ms: f.width_ms || 2, fluence: f.fluence || 1, sweep: G.dispersionDelay(f.DM, 400, 800) });
    reps.forEach(f => {
      const P = f.period_d, win = f.active_window_d || (P ? .56 * P : 0), rate = P ? rr : rr / 4, ph0 = r();
      let t = -Math.log(1 - r()) / rate;
      while (t < spanDays) { if (!P || ((t / P + ph0) % 1) * P < win) push(t, f); t += -Math.log(1 - r()) / rate; }
    });
    let t = -Math.log(1 - r()) / oo; while (t < spanDays && once.length) { push(t, once[Math.floor(r() * once.length)]); t += -Math.log(1 - r()) / oo; }
    out.sort((a, b) => a.t - b.t); return out;
  };

  /** The Sun's p-modes (BiSON, seismo.json) sped up into hearing: {octaves, modes: [{f (Hz), w (relative power), n, l, nu (µHz)}]}.
   *  Default transposition 17 octaves (×131 072): νmax 3090 µHz → 405 Hz, Δν 135 µHz → 17.7 Hz; the 5.4-minute
   *  oscillation becomes 2.5 ms. opts.minW drops the faintest modes (default 1e-3 of the strongest). */
  G.sunModes = function (opts) {
    const o = opts || {}, oct = o.octaves == null ? 17 : o.octaves, k = 1e-6 * Math.pow(2, oct), S = D.seismo.sun, mw = o.minW == null ? 1e-3 : o.minW;
    let wmax = 0; S.modes.forEach(m => { if (m.w > wmax) wmax = m.w; });
    const modes = []; S.modes.forEach(m => { if (m.w >= mw * wmax) modes.push({ f: m.nu * k, w: m.w / wmax, n: m.n, l: m.l, nu: m.nu }); });
    return { octaves: oct, modes, numax: S.numax * k, dnu: S.dnu * k };
  };
  /** Modes of a star from νmax and Δν (µHz) by the asymptotic relation ν(n,l) = Δν (n + l/2 + ε) − l(l+1) D0, with the
   *  Sun's ε = 1.525 and D0 = δν02/6 scaled with Δν (APPROX; real giants show mixed modes). The envelope is Gaussian,
   *  FWHM 0.66 νmax^0.88, with visibilities 1 : 1.5 : 0.5 : 0.05 for l = 0…3. Transposition: opts.octaves, or the integer
   *  octave count that brings νmax nearest opts.target Hz (default 400) — so a red giant with νmax 30 µHz is raised
   *  ~24 octaves while the Sun needs 17. Returns {octaves, modes:[{f, w, n, l, nu}], numax (Hz), dnu (Hz)}. Pass a
   *  seismo.json star row or any {numax, dnu}. */
  G.starModes = function (st, opts) {
    const o = opts || {}, numax = st.numax, dnu = st.dnu, S = D.seismo.sun, eps = S.eps || 1.525, D0 = (S.d02 || 9.04) / (S.dnu || 135.1) * dnu / 6;
    const oct = o.octaves != null ? o.octaves : Math.round(Math.log2((o.target || 400) / (numax * 1e-6))), k = 1e-6 * Math.pow(2, oct);
    const fw = .66 * Math.pow(numax, .88), sg = fw / 2.3548, n0 = Math.round(numax / dnu - eps), span = o.nRange || Math.max(3, Math.ceil(1.5 * fw / dnu)), vis = [1, 1.5, .5, .05], lmax = o.lmax == null ? 2 : o.lmax, modes = [];
    for (let n = Math.max(1, n0 - span); n <= n0 + span; n++) for (let l = 0; l <= lmax; l++) { const nu = dnu * (n + l / 2 + eps) - l * (l + 1) * D0, w = vis[l] * Math.exp(-.5 * ((nu - numax) / sg) * ((nu - numax) / sg)); if (w > 1e-3) modes.push({ f: nu * k, w, n, l, nu }); }
    return { octaves: oct, modes, numax: numax * k, dnu: dnu * k };
  };
  /** The seismo.json row for a stars.json row (by id), or null. */
  G.seismoOf = function (star) { if (!G.seismoOf._m) { G.seismoOf._m = new Map(); D.seismo.stars.forEach(s => G.seismoOf._m.set(s.id, s)); } return G.seismoOf._m.get(star.id) || null; };

  /* ───────── 4. voice budget ───────── */
  const bud = { score: null, ix: null, pool: [], out: [], reset() { bud.score = new Float64Array(T.n + T.np + T.nr); bud.ix = new Int32Array(T.n + T.np + T.nr); } };
  function cmpScore(a, b) { return bud.score[b] - bud.score[a]; }
  /** Default budget from the app's quality setting if present (eco 16, standard 32, high 64), else by touch points. */
  G.defaultBudget = function () { try { const q = window.MOTS && MOTS.quality && MOTS.quality(); if (q === 'eco') return 16; if (q === 'high') return 64; if (q) return 32; } catch (e) { } try { return (navigator.maxTouchPoints > 1 && Math.min(screen.width, screen.height) < 700) ? 20 : 48; } catch (e) { return 32; } };
  /** The N most audible sources for a listener L {x,y,z} (pc, heliocentric galactic), sorted loudest first.
   *  opts: n (default defaultBudget()), tYr (star positions at this time offset; 0), stars/pulsars/radio (booleans,
   *  default true), starGain/pulsarGain/radioGain (multiply loudness; default 1, .7, .5), limit/bright (passed to
   *  loudness for stars), jd (apply variable-star light curves if given), facing (deg; fills az/el/pan).
   *  Returns a reused array (copy it if you keep it) of {kind: 'star'|'pulsar'|'radio', row, i, loud, mag, d (pc),
   *  x, y, z (pc, heliocentric), az, el, pan}. No allocation after the first call for a given n. */
  G.audible = function (L, opts) {
    const o = opts || {}, N = o.n || G.defaultBudget(), t = o.tYr || 0, sc = bud.score, ix = bud.ix, lx = L ? L.x : 0, ly = L ? L.y : 0, lz = L ? L.z : 0;
    const gs = o.starGain == null ? 1 : o.starGain, gp = o.pulsarGain == null ? .7 : o.pulsarGain, gr = o.radioGain == null ? .5 : o.radioGain;
    const br = o.bright == null ? -1.5 : o.bright, lim = o.limit == null ? 6.5 : o.limit, inv = 1 / (lim - br); let m = 0;
    if (o.stars !== false) for (let i = 0; i < T.n; i++) {
      const dx = T.X[i] + T.VX[i] * t - lx, dy = T.Y[i] + T.VY[i] * t - ly, dz = T.Z[i] + T.VZ[i] * t - lz, d2 = dx * dx + dy * dy + dz * dz;
      if (d2 < 1e-8) { continue; }                                     // where you stand
      let mag = T.M[i] + 2.5 * Math.log10(d2 / 100);                   // 5 log10(d/10)
      if (o.jd != null && T.rows[i].var) mag += G.varMag(T.rows[i], o.jd) - T.rows[i].mag;
      let x = (lim - mag) * inv; if (x <= 0) continue; if (x > 1) x = 1; sc[i] = x * gs; ix[m++] = i;
    }
    if (o.pulsars !== false) for (let i = 0; i < T.np; i++) {
      const dx = T.PX[i] - lx, dy = T.PY[i] - ly, dz = T.PZ[i] - lz, d2 = dx * dx + dy * dy + dz * dz, d0 = (T.prow[i].d || 1) * 1000;
      if (d2 < 1e-8) continue; const mag = T.PM[i] + 2.5 * Math.log10(d2 / (d0 * d0));
      let x = (5 - mag) / 13; if (x <= 0) continue; if (x > 1) x = 1; sc[T.n + i] = x * gp; ix[m++] = T.n + i;   // radio scale: 1 at −8, 0 at +5
    }
    if (o.radio !== false) for (let i = 0; i < T.nr; i++) {
      const dx = T.RX[i] - lx, dy = T.RY[i] - ly, dz = T.RZ[i] - lz, d2 = dx * dx + dy * dy + dz * dz, r = T.rrow[i], d0 = r.d_kpc != null ? r.d_kpc * 1000 : r.d_Mpc * 1e6;
      if (d2 < 1e-8) continue; const mag = T.RM[i] + 2.5 * Math.log10(d2 / (d0 * d0));
      let x = (5 - mag) / 13; if (x <= 0) continue; if (x > 1) x = 1; sc[T.n + T.np + i] = x * gr; ix[m++] = T.n + T.np + i;
    }
    // partial selection: sort the candidate indices by score (m ≤ ~1,200: a plain sort is well under a millisecond)
    const cand = ix.subarray(0, m); cand.sort(cmpScore);
    const n = Math.min(N, m), out = bud.out; out.length = n;
    for (let j = 0; j < n; j++) {
      const i = cand[j], e = bud.pool[j] || (bud.pool[j] = {}); out[j] = e; e.i = i; e.loud = sc[i];
      if (i < T.n) { e.kind = 'star'; e.row = T.rows[i]; e.x = T.X[i] + T.VX[i] * t; e.y = T.Y[i] + T.VY[i] * t; e.z = T.Z[i] + T.VZ[i] * t; e.mag = T.M[i] + 5 * Math.log10(Math.hypot(e.x - lx, e.y - ly, e.z - lz) / 10); }
      else if (i < T.n + T.np) { const k = i - T.n; e.kind = 'pulsar'; e.row = T.prow[k]; e.x = T.PX[k]; e.y = T.PY[k]; e.z = T.PZ[k]; e.mag = T.PM[k] + 5 * Math.log10(Math.hypot(e.x - lx, e.y - ly, e.z - lz) / ((e.row.d || 1) * 1000)); }
      else { const k = i - T.n - T.np; e.kind = 'radio'; e.row = T.rrow[k]; e.x = T.RX[k]; e.y = T.RY[k]; e.z = T.RZ[k]; e.mag = T.RM[k] + 5 * Math.log10(Math.hypot(e.x - lx, e.y - ly, e.z - lz) / (e.row.d_kpc != null ? e.row.d_kpc * 1000 : e.row.d_Mpc * 1e6)); }
      const dx = e.x - lx, dy = e.y - ly, dz = e.z - lz; e.d = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (o.facing != null) { const f = o.facing * DEG, cf = Math.cos(f), sf = Math.sin(f), fx = (dx * cf + dy * sf) / e.d, rt = (dx * sf - dy * cf) / e.d; e.az = Math.atan2(rt, fx) / DEG; e.el = Math.asin(dz / e.d) / DEG; e.pan = rt; }
    }
    return out;
  };
  /** Find a star row by IAU name, Bayer/Flamsteed (`bf`), HIP or HYG id; or a pulsar by J/B name. */
  G.find = function (q) { const s = String(q).toLowerCase(); for (let i = 1; i < T.n; i++) { const r = T.rows[i]; if ((r.n && r.n.toLowerCase() === s) || (r.bf && r.bf.toLowerCase() === s) || (r.gl && r.gl.toLowerCase() === s) || String(r.hip) === s || String(r.id) === s) return r; } for (let i = 0; i < T.np; i++) { const p = T.prow[i]; if (p.j.toLowerCase() === s || (p.b && p.b.toLowerCase() === s)) return p; } return G.galaxy(q); };
  G.tables = () => T;
  G.stars = () => T.rows; G.pulsars = () => T.prow; G.radio = () => T.rrow;


  /* ───────── 4b. the Local Group (localgroup.json; step 4b of the extension) ───────── */
  /** The galaxy rows (the Milky Way first, at Sgr A*), or [] when the table is not loaded. */
  G.galaxies = () => T.grow;
  /** A galaxy row by id (`m31`, `lmc`…), name or other name (case-insensitive), or null. */
  G.galaxy = function (q) { const s = String(q).toLowerCase(); for (let i = 0; i < T.ng; i++) { const g = T.grow[i]; if (g.id === s || g.n.toLowerCase() === s || (g.alt && g.alt.some(a => a.toLowerCase() === s))) return g; } return null; };
  /** Heliocentric galactic position (pc) of a galaxy row. */
  G.galaxyPos = function (g, out) { out = out || {}; const i = g.__g; if (i != null && T.grow[i] === g) { out.x = T.GX[i]; out.y = T.GY[i]; out.z = T.GZ[i]; return out; } const L = g.l * DEG, B = g.b * DEG, d = g.d * 1000, cb = Math.cos(B); out.x = d * cb * Math.cos(L); out.y = d * cb * Math.sin(L); out.z = d * Math.sin(B); return out; };
  /** Apparent V magnitude, loudness and distance of a galaxy from a listener L (pc): {mag, loud, d}. Same rule as the stars
   *  (inverse square on the absolute magnitude). opts as loudness(). */
  G.galaxyLoudness = function (g, L, out, opts) { out = out || {}; const p = G.galaxyPos(g, gTmp), d = Math.hypot(p.x - L.x, p.y - L.y, p.z - L.z); out.d = d; out.mag = G.apparentMag(g.M, d); out.loud = d < 1 ? 0 : G.loudness(out.mag, opts); return out; };
  const gTmp = { x: 0, y: 0, z: 0 };
  /** Unit vectors of a galaxy's frame in heliocentric galactic coordinates: u (the line of sight from the Sun), n (north on the
   *  sky), e (east), a (the major axis on the sky at position angle pa, E of N), b (the sky direction 90° east of it), N (the
   *  disc normal: u tilted by the inclination i about the major axis; APPROX: which side is nearer is not decided by i and
   *  pa alone — the convention here is the sky's b side tilting away). For the Milky Way N is the galactic pole. */
  G.galaxyFrame = function (g, out) {
    out = out || {}; const i = (g.disc && g.disc.i != null ? g.disc.i : (g.ell != null ? Math.acos(Math.max(0, 1 - g.ell)) / DEG : 0)) * DEG, pa = (g.disc && g.disc.pa != null ? g.disc.pa : (g.pa || 0)) * DEG;
    const r = g.ra * DEG, dc = g.dec * DEG, sr = Math.sin(r), cr = Math.cos(r), sd = Math.sin(dc), cd = Math.cos(dc);
    const eq = { u: [cd * cr, cd * sr, sd], e: [-sr, cr, 0], n: [-sd * cr, -sd * sr, cd] }, m = EG, rot = v => ({ x: m[0][0] * v[0] + m[0][1] * v[1] + m[0][2] * v[2], y: m[1][0] * v[0] + m[1][1] * v[1] + m[1][2] * v[2], z: m[2][0] * v[0] + m[2][1] * v[1] + m[2][2] * v[2] });
    const cp = Math.cos(pa), sp = Math.sin(pa), a = [eq.n[0] * cp + eq.e[0] * sp, eq.n[1] * cp + eq.e[1] * sp, eq.n[2] * cp + eq.e[2] * sp], b = [-eq.n[0] * sp + eq.e[0] * cp, -eq.n[1] * sp + eq.e[1] * cp, -eq.n[2] * sp + eq.e[2] * cp];
    const ci = Math.cos(i), si = Math.sin(i), N = [eq.u[0] * ci + b[0] * si, eq.u[1] * ci + b[1] * si, eq.u[2] * ci + b[2] * si];
    out.u = rot(eq.u); out.n = rot(eq.n); out.e = rot(eq.e); out.a = rot(a); out.b = rot(b); out.N = g.id === 'mw' ? { x: 0, y: 0, z: 1 } : rot(N); out.i = i / DEG; out.pa = pa / DEG;
    if (g.id === 'mw') { out.a = { x: 1, y: 0, z: 0 }; out.b = { x: 0, y: 1, z: 0 }; }
    return out;
  };
  /** Circular speed (km/s) at radius R (kpc) in a galaxy with a `rot` table (M31, M33, LMC, SMC): the observed curve, or the
   *  baryons-only curve when dm === false. Solid body inside the first point, Keplerian beyond the last (APPROX). The Milky
   *  Way (`id: 'mw'`) uses V(). Returns NaN for a galaxy without a curve. */
  G.galaxyV = function (g, R, dm) {
    if (g.id === 'mw' || g.rot_ref === 'rotation.json') return G.V(R, dm === false ? 'baryons' : 'model');
    const r = g.rot; if (!r) return NaN; const tab = dm === false ? r.vbar : r.v, R0 = r.R[0], dR = r.R[1] - r.R[0], n = r.R.length;
    let u = (R - R0) / dR; if (u <= 0) return tab[0] * Math.max(R, 1e-3) / R0; if (u >= n - 1) return tab[n - 1] * Math.sqrt(r.R[n - 1] / R);
    const i = Math.floor(u), f = u - i; return tab[i] + (tab[i + 1] - tab[i]) * f;
  };
  /** The rotation chord of a galaxy, as rotationChord() for the Milky Way: rings at R_max/n (n = 1…opts.n, default 8) with
   *  R_max = its visible extent (disc.rmax), Ω = V/R, the same 61-octave transposition, so the galaxies can be compared:
   *  M31 (flat ~250 km/s) ≈ 90 Hz on its outer ring, the Milky Way ≈ 110 Hz, M33 ≈ 100 Hz, the LMC ≈ 120 Hz. opts.dm === false:
   *  baryons only. Returns {freqs, omegas, radii, periodsMyr, expected, octaves, galaxy}. */
  G.galaxyChord = function (g, opts) {
    const o = opts || {}, n = o.n || 8, Rm = o.rmax || (g.id === 'mw' ? G.rotationChord.defaultRadii[0] : 0) || (g.disc && g.disc.rmax) || (g.rot ? g.rot.R[g.rot.R.length - 1] / 1.2 : 10), radii = new Array(n);
    for (let i = 0; i < n; i++) radii[i] = Rm / (i + 1);
    const oct = o.octaves == null ? 61 : o.octaves, k = Math.pow(2, oct) * K.KMSKPC_RADS / TAU, out = o.out || { freqs: new Float64Array(n), omegas: new Float64Array(n), periodsMyr: new Float64Array(n), expected: new Int32Array(n) };
    for (let i = 0; i < n; i++) { const w = G.galaxyV(g, radii[i], o.dm) / radii[i]; out.omegas[i] = w; out.freqs[i] = w * k; out.periodsMyr[i] = TAU / (w * K.KMSKPC_RADS) / 3.15576e13; out.expected[i] = i + 1; }
    out.radii = radii; out.octaves = oct; out.galaxy = g.id; out.dm = o.dm !== false; return out;
  };
  /** The most audible galaxies for a listener L (pc): the N loudest by apparent magnitude (sorted, loudest first), each
   *  {kind: 'galaxy', row, loud, mag, d, x, y, z}. opts: n (default 6), bright/limit (passed to loudness), exclude (a row to
   *  skip, e.g. the one you stand inside). Allocation-free after the first call. */
  const gPool = [], gOut = [];
  G.audibleGalaxies = function (L, opts) {
    const o = opts || {}, N = o.n || 6, lx = L.x, ly = L.y, lz = L.z, br = o.bright == null ? -1.5 : o.bright, lim = o.limit == null ? 6.5 : o.limit, inv = 1 / (lim - br); let m = 0;
    for (let i = 0; i < T.ng; i++) { const g = T.grow[i]; if (g === o.exclude) continue; const dx = T.GX[i] - lx, dy = T.GY[i] - ly, dz = T.GZ[i] - lz, d2 = dx * dx + dy * dy + dz * dz; if (d2 < 1) continue;
      const mag = T.GM[i] + 2.5 * Math.log10(d2 / 100); let x = (lim - mag) * inv; if (x <= 0) continue; if (x > 1) x = 1;
      const e = gPool[m] || (gPool[m] = {}); e.kind = 'galaxy'; e.row = g; e.loud = x; e.mag = mag; e.x = T.GX[i]; e.y = T.GY[i]; e.z = T.GZ[i]; e.d = Math.sqrt(d2); m++; }
    gOut.length = m; for (let j = 0; j < m; j++) gOut[j] = gPool[j]; gOut.sort((a, b) => b.loud - a.loud || a.mag - b.mag); gOut.length = Math.min(m, N); return gOut;
  };

  /* ───────── 4b′. the integrated spectra of the galaxies (galaxyspectra.json; "Spectrum" and "Hear its lines" on a galaxy) ─────────
     A galaxy's light is the sum of its stars and its glowing gas: the absorption lines of its stellar populations (old, intermediate,
     young; their depths at solar metallicity, metal lines × m^mz with m = 10^(0.3·[Fe/H]), old metal-poor Balmer lines × (1 + 0.8(1 − m)))
     on the black body of its B−V temperature with its 4000-Å break, plus — where stars form — its H II regions' emission lines, scaled
     from its Hα equivalent width by the stated ratios (Case B Balmer decrement, [N II] and [O III] doublets fixed by atomic physics).
     Every galaxy is "a typical spectrum for its kind", shaped by its own measured numbers; see build_galaxyspectra.py and README. */
  const GS_F = nm => K.C_KMS * 1e12 / nm / Math.pow(2, K.OCT_LIGHT);
  const gsRow = q => (q && typeof q === 'object') ? q : G.galaxy(q);
  const clampN = (x, a, b) => x < a ? a : x > b ? b : x;
  /** The population recipe of a galaxy (row or id): {id, kind, own (a per-galaxy entry exists), mix {old, inter, young}, feh, fehSrc
   *  ('measured' from localgroup.json, else 'typical'), m (metal factor), d4000, ewHa (Å; 0 = no emission), N2, O3, O2, S2, sf (star-forming),
   *  typical: true, refs: [full references], note}, or null without the table or the row. Cached per row. */
  G.galaxyPop = function (q) {
    const g = gsRow(q), S = D.galaxyspectra; if (!g || !S) return null; const c = G.galaxyPop.cache; let r = c.get(g); if (r) return r;
    const def = S.defaults[g.k] || S.defaults.spheroidal, own = S.galaxies[g.id] || null, e = Object.assign({}, def, own || {});
    const mix = Object.assign({ old: 0, inter: 0, young: 0 }, (own && own.mix) || def.mix);
    const feh = g.feh != null ? g.feh : (e.feh != null ? e.feh : -1.5), m = clampN(Math.pow(10, .3 * feh), .15, 1.25);
    const P = S.pops, dOld = 1.3 + .6 * Math.min(m, 1), d4000 = mix.old * dOld + mix.inter * P.inter.d4000 + mix.young * P.young.d4000;
    const ew = e.ewHa || 0, keys = (e.r || []).concat(ew > 0 ? ['Osterbrock & Ferland 2006', 'Storey & Zeippen 2000'] : []).concat(['Kauffmann et al. 2003']);
    r = { id: g.id, kind: g.k, own: !!own, mix, feh, fehSrc: g.feh != null ? 'measured' : 'typical', m, d4000, ewHa: ew, N2: e.N2 || 0, O3: e.O3 || 0, O2: e.O2 || 0, S2: e.S2 || 0,
      sf: ew > 0, typical: true, refs: keys.filter((k, i) => keys.indexOf(k) === i).map(k => S.refs[k] || k), note: e.note || '' };
    c.set(g, r); return r;
  };
  G.galaxyPop.cache = new Map();
  function gsCont(T, d, nm) { return G.planck(nm, T) * (1 / d + (1 - 1 / d) / (1 + Math.exp(-(nm - 400) / 1.5))); }
  /** The integrated visible spectrum of a galaxy (row or id) for drawing and the sweep: {id, pop, T, lo, hi, n, nm (Float32Array),
   *  cont (the continuum with its 4000-Å break, normalised to 1 at its maximum in range), trans (after the absorption lines, 0..1),
   *  em (the emission over the continuum, in continuum units), abs: [{n, nm, wn, w (depth 0..1), main}], emis: [{n, nm, wn, ew (Å),
   *  peak (× continuum), w (0..1 loudness weight)}], peak_nm, f0 (the Wien tone of T), rv}. opts.n (256), lo/hi (meta: 360/750 nm). Null
   *  without the table. Lines are at rest wavelengths (the shift of ±300 km/s is 0.4–0.7 nm, drawn by the sheet if wanted). */
  G.galaxySpectrum = function (q, opts) {
    const g = gsRow(q), pop = G.galaxyPop(g); if (!pop) return null; const S = D.galaxyspectra, o = opts || {}, n = o.n || 256, lo = o.lo || S.meta.lo, hi = o.hi || S.meta.hi, key = n + ':' + lo + ':' + hi, c = G.galaxySpectrum.cache;
    let mm = c.get(g); if (mm && mm[key]) return mm[key]; if (!mm) c.set(g, mm = {});
    const T = g.T || 5000, abs = [], emis = [], mix = pop.mix, m = pop.m, P = ['old', 'inter', 'young'];
    S.lines.forEach(L => { let d = 0; P.forEach((p, j) => { let x = L[3 + j]; if (L[6] > 0) x *= Math.pow(m, L[6]); else if (p === 'old') x *= 1 + .8 * (1 - Math.min(m, 1)); d += mix[p] * x; });
      d = Math.min(.9, d); if (d >= .02) abs.push({ n: L[0], nm: L[1], wn: L[2], w: d, main: d >= .12 }); });
    if (pop.ewHa > 0) { const cHa = gsCont(T, pop.d4000, 656.28), dec = S.meta.balmer_dec;
      S.em.forEach(E => { const k = E[3], r = E[4], fr = k === 'Ha' ? r : k === 'Hb' ? r / dec : k === 'N2' ? pop.N2 * r : k === 'S2' ? pop.S2 * r : k === 'O3' ? pop.O3 * r / dec : k === 'O2' ? pop.O2 * r / dec : 0;
        const ew = pop.ewHa * fr * cHa / gsCont(T, pop.d4000, E[1]); if (!(ew >= .3)) return;
        emis.push({ n: E[0], nm: E[1], wn: E[2], ew, peak: ew / (1.0645 * E[2] * 10), w: Math.pow(Math.min(1, ew / 20), .7) }); }); }
    abs.sort((a, b) => b.w - a.w); emis.sort((a, b) => b.ew - a.ew);
    const nmA = new Float32Array(n), cont = new Float32Array(n), trans = new Float32Array(n), em = new Float32Array(n); let mx = 0;
    for (let i = 0; i < n; i++) { const x = lo + (hi - lo) * i / (n - 1); nmA[i] = x; cont[i] = gsCont(T, pop.d4000, x); if (cont[i] > mx) mx = cont[i];
      let t = 1; for (const L of abs) { const u = (x - L.nm) / (L.wn * .6); if (u > -4 && u < 4) t *= 1 - L.w * Math.exp(-.5 * u * u); } trans[i] = t;
      let e = 0; for (const E of emis) { const u = (x - E.nm) / (E.wn / 2.3548); if (u > -5 && u < 5) e += E.peak * Math.exp(-.5 * u * u); } em[i] = e; }
    for (let i = 0; i < n; i++) cont[i] /= mx || 1;
    const out = { id: g.id, pop, T, lo, hi, n, nm: nmA, cont, trans, em, abs, emis, peak_nm: G.wienPeak(T), f0: G.starTone(T), rv: g.rv != null ? g.rv : null };
    mm[key] = out; return out;
  };
  G.galaxySpectrum.cache = new Map();
  /** "Hear its lines" for a galaxy (row or id): every absorption line of its populations and every emission line of its gas as a held note
   *  by the forty-octave rule, unfolded (Hα 656.3 nm → 415.5 Hz, as in every star), Doppler-shifted by its radial velocity × opts.exag.
   *  Where an emission line and an absorption line share a wavelength (the Balmer lines of a star-forming galaxy) the stronger is kept: the
   *  gas fills in the stars' dip. In the format of bodyChord (abs: true), for the shared chord graph: {id, pop, lines: [{n, nm, w, wn, f0, f,
   *  cents, broad, sym, dir, em, amp (w^gamma), a (absolute amplitude)}] strongest first (≤ opts.max, 24), nAbs, nEm, rms, level (opts.level,
   *  0.09: the lines sum as sines to this RMS), dop, rv, exag, abs: true, bed: {f0 (the Wien tone × dop), amp} (its continuum, 22 dB under)}.
   *  Absorption loudness = depth, emission = min(1, EW/20 Å)^0.7, then ^gamma (1.25). Null without the table. */
  G.galaxyLineChord = function (q, opts) {
    const g = gsRow(q), sp = G.galaxySpectrum(g); if (!sp) return null; const o = opts || {}, gam = o.gamma == null ? 1.25 : o.gamma, lv = o.level == null ? .09 : o.level, exag = o.exag || 1, rv = o.rv != null ? o.rv : (g.rv || 0), dop = G.doppler(rv, exag);
    const mk = (L, em) => { const f0 = GS_F(L.nm), h = Math.max(.05, L.wn) / 2; return { n: L.n, nm: L.nm, w: Math.min(1, L.w), wn: L.wn, f0, f: f0 * dop, cents: Math.min(700, 1200 * Math.log2((L.nm + h) / (L.nm - h))), broad: L.wn >= 5, sym: 1, dir: 1, em, ew: L.ew, amp: Math.pow(Math.min(1, L.w), gam) }; };
    let lines = sp.abs.map(L => mk(L, false)); sp.emis.forEach(E => { const e = mk(E, true), j = lines.findIndex(L => !L.em && Math.abs(L.nm - E.nm) < .5); if (j >= 0) { if (e.w >= lines[j].w) lines[j] = e; } else lines.push(e); });
    lines.sort((a, b) => b.w - a.w); lines = lines.slice(0, o.max || 24);
    const q2 = lines.reduce((s, L) => s + L.amp * L.amp, 0), A = q2 ? lv / Math.sqrt(q2 / 2) : 0; lines.forEach(L => { L.a = A * L.amp; });
    return { id: g.id, pop: sp.pop, T: sp.T, lines, nAbs: lines.filter(L => !L.em).length, nEm: lines.filter(L => L.em).length, rms: q2 ? lv : 0, level: lv, dop, rv, exag, abs: true,
      bed: { f0: sp.f0 * dop, amp: A * lv * Math.pow(10, -22 / 20) }, hiHz: GS_F(sp.lo) * dop, loHz: GS_F(sp.hi) * dop };
  };


  /* ───────── 4i. the deep-sky objects (deepsky.json: the Messier and Caldwell lists and well-known extras) ─────────
     Every object is placed by its RA/Dec and its cited distance with the same transform as the stars (eqToGal, heliocentric galactic
     pc). Its size is its catalogued angular size at that distance (rpc: the major semi-axis in pc). The sound rules, all stated:
     an emission nebula or a planetary is its bright lines, each a held note at its wavelength lowered forty octaves (unfolded, as every
     star: Hα 656.3 nm → 415.5 Hz, [O III] 500.7 → 544.6, Hβ 486.1 → 560.9), each line's power ∝ its intensity (amplitude ∝ √I); a
     reflection nebula is its star's absorption-line chord tilted to the blue (× (550/λ)²: dust scatters blue light more); a supernova
     remnant its lines over synchrotron noise; a cluster its stars' Wien tones (catalogue members when the bundled stars reach it, else
     the typical stars of its age); a dark nebula is silence: the stars behind it dimmed to a hush. */
  const DS = { rows: [], all: [], byId: new Map(), X: null, Y: null, Z: null, link: new Map(), F: new Map() };
  function buildDS() {
    const J = D.deepsky; DS.rows = []; DS.all = []; DS.byId.clear(); DS.link.clear(); DS.F.clear(); if (!J) return;
    DS.all = J.objs; J.objs.forEach(o => { DS.byId.set(o.id, o); if (o.lg || o.rad) { const k = (o.lg ? 'g:' : 'r:') + (o.lg || o.rad); DS.link.set(k, (DS.link.get(k) || []).concat(o.des, o.alt || [])); }
      if (o.rad && o.t !== 'rad') { const k = 'r:' + o.rad; DS.link.set(k, (DS.link.get(k) || []).concat(o.des)); } });
    DS.rows = J.objs.filter(o => o.d > 0 && o.ra != null && !o.far);
    const n = DS.rows.length; DS.X = new Float64Array(n); DS.Y = new Float64Array(n); DS.Z = new Float64Array(n);
    DS.rows.forEach((o, i) => { const lb = G.eqToGal(o.ra, o.dec, {}); o.gl = lb.l; o.gb = lb.b; const L = lb.l * DEG, B = lb.b * DEG, cb = Math.cos(B); DS.X[i] = o.d * cb * Math.cos(L); DS.Y[i] = o.d * cb * Math.sin(L); DS.Z[i] = o.d * Math.sin(B); o.__d = i; });
    J.objs.forEach(o => { if (o.far && o.ra != null && o.gl == null) { const lb = G.eqToGal(o.ra, o.dec, {}); o.gl = lb.l; o.gb = lb.b; } });
  }
  G.DS_KIND = { hii: 'emission', rn: 'reflection', pn: 'planetary', snr: 'remnant', dn: 'dark', oc: 'open', gc: 'globular', sc: 'starcloud', ast: 'asterism', dbl: 'double', gal: 'galaxy', lg: 'galaxy', rad: 'galaxy' };
  /** Every deep-sky row (deepsky.json objs: drawn, far, and the links to localgroup.json / radio.json), or [] without the table. */
  G.deepsky = () => DS.all;
  /** The rows placed in 3-D (a distance, not a far galaxy), with gl, gb (galactic l, b) set. */
  G.dsoPlaced = () => DS.rows;
  /** A row by id ('m42', 'b33', 'ic434') or designation ('M 42', 'M42', 'NGC 1976', 'Barnard 33', 'C 99'), or null. */
  G.dso = function (q) { if (q && typeof q === 'object') return q; const s = String(q || '').toLowerCase(); if (DS.byId.has(s)) return DS.byId.get(s); const f = s.replace(/\s+/g, '');
    for (const o of DS.all) { if (o.des.some(x => x.toLowerCase().replace(/\s+/g, '') === f) || (o.n && o.n.toLowerCase() === s)) return o; } return null; };
  /** The deep-sky ids linked to a Local Group galaxy (`g:m31`) or a radio row (`r:cena`): their designations, for the search. */
  G.dsoLinks = k => DS.link.get(k) || [];
  /** Heliocentric galactic position (pc). */
  G.dsoPos = function (o, out) { out = out || {}; const i = o.__d; if (i != null && DS.rows[i] === o) { out.x = DS.X[i]; out.y = DS.Y[i]; out.z = DS.Z[i]; return out; }
    const lb = G.eqToGal(o.ra, o.dec, {}), L = lb.l * DEG, B = lb.b * DEG, cb = Math.cos(B), d = o.d || 0; out.x = d * cb * Math.cos(L); out.y = d * cb * Math.sin(L); out.z = d * Math.sin(B); return out; };
  /** Its sky frame (n north, e east, u away from the Sun; galactic unit vectors) and its axes on the sky: a (major axis, at pa E of N), b. */
  G.dsoFrame = function (o) { let f = DS.F.get(o); if (f) return f; const F = G.skyFrame(o.ra, o.dec), p = (o.pa || 0) * DEG, c = Math.cos(p), s = Math.sin(p);
    f = { n: F.n, e: F.e, u: F.u, a: { x: F.n.x * c + F.e.x * s, y: F.n.y * c + F.e.y * s, z: F.n.z * c + F.e.z * s }, b: { x: -F.n.x * s + F.e.x * c, y: -F.n.y * s + F.e.y * c, z: -F.n.z * s + F.e.z * c } }; DS.F.set(o, f); return f; };
  /** Size: {a, b (semi-axes pc), r (the larger, pc), arcmin (major axis as catalogued)}; a point source (asterism, double star) has 0. */
  G.dsoSize = function (o) { const d = o.d || 0, A = o.a || 0, B = o.b || A, k = Math.tan(1 / 120 * DEG); return { a: d * Math.tan(A / 120 * DEG), b: d * Math.tan(B / 120 * DEG), r: d * Math.tan(A / 120 * DEG), arcmin: A }; };
  /** Default surface brightness (V mag/arcsec²) for a type without a catalogued magnitude (APPROX, typical of the type). */
  const DS_SB = { hii: 21.5, rn: 21.5, pn: 19.5, snr: 23.5, oc: 21, gc: 19.5, sc: 21, dn: 99 };
  /** Mean surface brightness (V mag per arcsec²) over its catalogued ellipse: v + 2.5 log10(π a b / 4) (a, b in arcsec), else typical. */
  G.dsoSB = function (o) { if (o.sb != null) return o.sb; if (o.v != null && o.a) { const A = o.a * 60, B = (o.b || o.a) * 60; return o.v + 2.5 * Math.log10(Math.PI * A * B / 4); } return DS_SB[o.t] != null ? DS_SB[o.t] : 22; };
  /** Integrated apparent magnitude seen from L (pc): its V (or the typical surface brightness × its area) moved by the inverse square. */
  G.dsoMag = function (o, L) { const p = G.dsoPos(o, gTmp), d = Math.hypot(p.x - L.x, p.y - L.y, p.z - L.z) || 1e-6; let v = o.v;
    if (v == null) { const A = (o.a || 1) * 60, B = (o.b || o.a || 1) * 60; v = G.dsoSB(o) - 2.5 * Math.log10(Math.PI * A * B / 4); } return v + 5 * Math.log10(d / (o.d || d)); };
  /** The emission lines of a nebula (planetary, H II region, remnant): [{n, nm, key, I (relative to Hβ = 100), meas (true if measured for
   *  this object), f (Hz, forty octaves down, unfolded)}], strongest first, and {tpl, src (its reference key), measured ('all' | [keys]),
   *  sync (a synchrotron continuum)}. Null for objects without lines. */
  G.dsoLines = function (o) { const J = D.deepsky; if (!J) return null; let k = o.lines; if (!k) { if (o.t === 'hii') k = 'hii'; else if (o.t === 'pn') k = 'pn'; else if (o.t === 'snr') k = 'shock'; else return null; }
    const T = J.tpl[k], M = J.tmeta[k]; if (!T) return null; const out = [];
    J.lines.forEach(([n, nm, key]) => { const I = T[key]; if (!(I > 0)) return; out.push({ n, nm, key, I, meas: M.meas === 'all' || (Array.isArray(M.meas) && M.meas.indexOf(key) >= 0), f: K.C_KMS * 1e12 / nm / Math.pow(2, K.OCT_LIGHT) }); });
    out.sort((a, b) => b.I - a.I); return { tpl: k, src: M.src, measured: M.meas, sync: !!M.sync, lines: out }; };
  /** The colour of its light, honest to its type (gamma-encoded sRGB 0..1): emission lines summed through the CIE colour-matching functions
   *  (core: all lines; edge: the low-ionisation lines Hα, [N II], [S II], [O I] that glow at the rim); a reflection nebula its star's light
   *  × (550/λ)²; a cluster its stars' (a typical star of its age); a dark nebula black. {core, edge}. */
  G.dsoColor = function (o) { if (o.__col) return o.__col; const lin = v => Math.pow(v, 2.2);
    // each line's photons in the colour a broadband camera records them (wavelengthRGB, linear), weighted by its intensity — the photographs'
    // convention: Hα red, Hβ blue-cyan, [O III] teal — so an H II region reads red-pink and a planetary's [O III] core teal
    const mix = list => { let r = 0, g = 0, b = 0; list.forEach(([nm, w]) => { const c = G.wavelengthRGB(nm); r += lin(c[0]) * w; g += lin(c[1]) * w; b += lin(c[2]) * w; });
      const m = Math.max(r, g, b) || 1; return [r, g, b].map(v => gam(v / m)); };
    let core = [1, 1, 1], edge = null; const L = G.dsoLines(o);
    if (L) { const hi = /^(O3b|O3c|O3a|HeII|Ne3|Hb|Hg|Hd)$/, lo = /^(Ha|N2b|N2c|S2a|S2b|O1a|O1b|Hb|N1)$/;
      core = mix(L.lines.filter(x => o.t === 'pn' ? hi.test(x.key) : true).map(x => [x.nm, x.I])); edge = mix(L.lines.filter(x => lo.test(x.key)).map(x => [x.nm, x.I])); }
    else if (o.t === 'rn') { const T0 = (o.star && o.star.T) || 15000; let r = 0, g = 0, b = 0; for (let nm = 380; nm <= 720; nm += 5) { const w = G.planck(nm, T0) * Math.pow(550 / nm, 2), c = G.wavelengthRGB(nm); r += lin(c[0]) * w; g += lin(c[1]) * w; b += lin(c[2]) * w; } const m = Math.max(r, g, b) || 1; core = [r, g, b].map(v => gam(v / m)); }
    else if (o.t === 'dn') core = [0, 0, 0];
    else { const s = G.dsoStars(o); let r = 0, g = 0, b = 0, w = 0; s.stars.forEach(x => { const c = G.starRGB(x.T); r += c[0] * x.w; g += c[1] * x.w; b += c[2] * x.w; w += x.w; }); core = w ? [r / w, g / w, b / w] : [1, 1, 1]; }
    if (L) core = core.map(v => v + (1 - v) * .2);   // a little white: the nebular continuum and the eye's own blending of the lines
    o.__col = { core, edge: edge || core }; return o.__col; };
  /** A cluster's stars for the chord: its catalogue members when the bundled stars reach it (within its radius on the sky and ±25 % in
   *  distance), brightest first, else the typical stars of a cluster of its age (log age; globulars 12 Gyr): {members (bool), stars: [{T, w
   *  (weight: relative light), n (name or null), f (Hz, its Wien tone)}]} at most 8. Also used for the colour of star clouds. */
  const AGE_T = [[6.5, [36000, 30000, 24000, 3600]], [7.0, [27000, 22000, 17000, 3800]], [7.5, [19000, 15000, 12000, 4000]], [8.0, [14000, 11500, 9500, 4500]], [8.5, [10500, 9000, 7800, 4700]], [9.0, [8000, 7200, 6500, 4800]], [9.5, [6600, 6200, 5800, 4700]], [10.2, [9000, 6300, 5600, 4500, 3900]]];
  G.dsoStars = function (o) { if (o.__st) return o.__st; let members = false, stars = [];
    if (o.t === 'oc' && o.d < 700 && T.rows) { const rad = Math.max(o.r50 ? o.r50 * 1.6 : 0, (o.a || 10) / 2) / 60, F = G.dirGal(o.gl != null ? o.gl : G.eqToGal(o.ra, o.dec).l, o.gb != null ? o.gb : G.eqToGal(o.ra, o.dec).b), cr = Math.cos(rad * DEG);
      for (let i = 1; i < T.n; i++) { const r = T.rows[i]; if (!(r.d > o.d * .75 && r.d < o.d * 1.25)) continue; const dd = Math.hypot(T.X[i], T.Y[i], T.Z[i]) || 1; if ((T.X[i] * F.x + T.Y[i] * F.y + T.Z[i] * F.z) / dd < cr) continue; stars.push({ T: r.T || 6000, w: Math.pow(10, -.4 * (r.mag || 6)), n: r.n || r.bf || null, row: r }); }
      stars.sort((a, b) => b.w - a.w); stars = stars.slice(0, 8); members = stars.length >= 3; }
    if (!members) { const ag = o.t === 'gc' ? 10.1 : (o.age || 8); let row = AGE_T[0]; for (const r of AGE_T) if (ag >= r[0] - .25) row = r; stars = row[1].map((T0, i) => ({ T: T0, w: i === row[1].length - 1 && T0 < 4200 ? .6 : 1 / (1 + i * .5), n: null })); }
    const mx = Math.max.apply(null, stars.map(s => s.w)) || 1; stars.forEach(s => { s.w /= mx; s.f = G.starTone(s.T); });
    o.__st = { members, stars }; return o.__st; };
  /** "Hear its lines" for a deep-sky object, in the chord-graph format (abs: true; L.a absolute amplitudes summing to opts.level RMS, 0.09):
   *  {id, kind, lines: [{n, nm, w, wn, f0, f, cents, broad, sym, dir, em, amp, a, I?, meas?, T?}], rms, level, dop, rv, exag, abs: true,
   *  em (true: bright lines), arp (a cluster: enter one by one), sync (add synchrotron noise), hush (a dark nebula: silence), typical (not
   *  measured for this object), src (reference key), bed: {f0, amp} | null}. opts.exag × its radial velocity (globulars) for the Doppler. */
  G.dsoLineChord = function (q, opts) {
    const o = G.dso(q); if (!o) return null; const op = opts || {}, lv = op.level == null ? .09 : op.level, exag = op.exag || 1, rv = o.rv || 0, dop = G.doppler(rv, exag), mx = op.max || 16;
    const out = { id: o.id, kind: G.DS_KIND[o.t] || o.t, lines: [], rms: 0, level: lv, dop, rv, exag, abs: true, em: false, arp: false, sync: false, hush: false, typical: true, src: null, bed: null };
    const mk = (n, nm, w, wn, extra) => { const f0 = K.C_KMS * 1e12 / nm / Math.pow(2, K.OCT_LIGHT), h = Math.max(.05, wn) / 2; return Object.assign({ n, nm, w: Math.min(1, w), wn, f0, f: f0 * dop, cents: Math.min(700, 1200 * Math.log2((nm + h) / (nm - h))), broad: wn >= 5, sym: 1, dir: 1, em: false, amp: Math.min(1, w) }, extra || {}); };
    const L = G.dsoLines(o);
    if (L) { const Imax = L.lines[0].I; L.lines.filter(x => x.I >= Imax * .01).slice(0, mx).forEach(x => out.lines.push(mk(x.n, x.nm, Math.sqrt(x.I / Imax), .1, { em: true, I: x.I, meas: x.meas, key: x.key })));
      out.em = true; out.sync = L.sync; out.src = L.src; out.typical = !(L.measured === 'all' || (Array.isArray(L.measured) && L.measured.length)); out.partial = Array.isArray(L.measured) && L.measured.length > 0; }
    else if (o.t === 'rn') { const T0 = (o.star && o.star.T) || 15000, C = G.lineChord({ T: T0, sp: '', id: -1 }, { gamma: 1.25 }); C.lines.slice(0, mx).forEach(x => { const blue = Math.pow(550 / x.nm, 2); out.lines.push(mk(x.n, x.nm, Math.min(1, x.w * blue / 1.6), x.wn, { broad: x.broad, dir: x.dir })); });
      out.bed = { f0: G.starTone(T0 * 1.25) * dop, amp: lv * Math.pow(10, -18 / 20) }; out.T = T0; }
    else if (o.t === 'oc' || o.t === 'gc' || o.t === 'sc') { const S = G.dsoStars(o); S.stars.forEach(x => { const lam = K.WIEN_M_K / x.T * 1e9; out.lines.push(mk(x.n || (Math.round(x.T / 100) * 100 + ' K'), lam, Math.sqrt(x.w), .1, { T: x.T, f0: x.f, f: x.f * dop })); }); out.arp = true; out.members = S.members; out.typical = !S.members; }
    else if (o.t === 'dn') { out.hush = true; const P = o.parentglow && G.dso(o.parentglow), PL = P && G.dsoLines(P); if (!PL) return out;
      // a dark nebula silhouetted against a glowing one (the Horsehead on IC 434): the glow's bright lines around it, quiet and reddened as
      // through the dust's edge (A_V = 1 × (550/λ)^1.7, APPROX), at a quarter of the level, under the hush
      const Imax = PL.lines[0].I; PL.lines.filter(x => x.I >= Imax * .01).slice(0, mx).forEach(x => { const t = Math.pow(10, -.4 * Math.pow(550 / x.nm, 1.7)); out.lines.push(mk(x.n, x.nm, Math.sqrt(x.I / Imax) * t, .1, { em: true, I: x.I, meas: x.meas, key: x.key })); });
      out.em = true; out.glow = P.id; out.src = PL.src; const q2 = out.lines.reduce((s, x) => s + x.amp * x.amp, 0), A = q2 ? lv * .25 / Math.sqrt(q2 / 2) : 0; out.lines.forEach(x => { x.a = A * x.amp; }); out.rms = lv * .25; return out; }
    else return out;
    const q2 = out.lines.reduce((s, x) => s + x.amp * x.amp, 0), A = q2 ? lv / Math.sqrt(q2 / 2) : 0; out.lines.forEach(x => { x.a = A * x.amp; }); out.rms = q2 ? lv : 0; return out; };
  /** For drawing the Spectrum sheet: {kind, lo, hi, n, nm (Float32Array), I (the light at each wavelength, 0..1 of its maximum), cont
   *  (the continuum alone, same scale), lines (dsoLines or the chord's), T (a reflection nebula's or a cluster's dominant temperature)}. */
  G.dsoSpectrum = function (q, opts) {
    const o = G.dso(q); if (!o) return null; const op = opts || {}, n = op.n || 512, lo = op.lo || 360, hi = op.hi || 750, nm = new Float32Array(n), I = new Float32Array(n), cont = new Float32Array(n);
    const L = G.dsoLines(o), kind = G.DS_KIND[o.t] || o.t; let Tc = 0;
    for (let i = 0; i < n; i++) nm[i] = lo + (hi - lo) * i / (n - 1);
    if (L) { const Imax = L.lines[0].I, wd = 0.9; for (let i = 0; i < n; i++) { let s = L.sync ? .045 * Math.pow(nm[i] / 500, .7) : .012; cont[i] = s; L.lines.forEach(x => { const u = (nm[i] - x.nm) / wd; if (u > -5 && u < 5) s += x.I / Imax * Math.exp(-.5 * u * u); }); I[i] = s; } }
    else if (o.t === 'rn') { Tc = (o.star && o.star.T) || 15000; const sp = G.spectrum({ T: Tc, sp: '', id: -1 }, { n, lo, hi }); let m = 0; for (let i = 0; i < n; i++) { const v = sp.planck[i] * Math.pow(550 / nm[i], 2); cont[i] = v; I[i] = v * sp.trans[i]; if (v > m) m = v; } for (let i = 0; i < n; i++) { cont[i] /= m; I[i] /= m; } }
    else if (o.t === 'dn') { Tc = 5200; let m = 0; for (let i = 0; i < n; i++) { const v = G.planck(nm[i], Tc) * Math.pow(10, -.4 * 3 * Math.pow(550 / nm[i], 1.7)); cont[i] = v; if (v > m) m = v; } for (let i = 0; i < n; i++) { cont[i] /= m * 6; I[i] = cont[i]; } }
    else { const S = G.dsoStars(o); let m = 0; for (let i = 0; i < n; i++) { let v = 0; S.stars.forEach(x => { v += x.w * G.planck(nm[i], x.T) / G.planck(K.WIEN_M_K / x.T * 1e9, x.T); }); cont[i] = v; I[i] = v; if (v > m) m = v; } for (let i = 0; i < n; i++) { cont[i] /= m || 1; I[i] /= m || 1; } Tc = S.stars[0] ? S.stars[0].T : 6000; }
    return { id: o.id, kind, lo, hi, n, nm, I, cont, lines: L ? L.lines : null, sync: !!(L && L.sync), T: Tc };
  };
  /** The deep-sky objects within a constellation (IAU abbreviation): drawn ones and far galaxies, Messier first, then by brightness. */
  G.dsoInCon = function (ab) { return DS.all.filter(o => o.con === ab && !o.part && !o.part0 && o.t !== 'lg' && o.t !== 'rad').sort((a, b) => (a.m ? 0 : 1) - (b.m ? 0 : 1) || (a.v != null ? a.v : 9) - (b.v != null ? b.v : 9)); };
  /** Its facts table for a language (dsfacts_<lang>.json, loaded by the page), set by the page: G.dsoFacts = {...}. */
  G.dsoFact = (o, lang) => { const f = G.dsoFacts && G.dsoFacts[lang]; return (f && f[o.id]) || null; };
  G.dsoFacts = {};

  /* ───────── 4c. search (names.json + the catalogues) ───────── */
  const srch = { index: null, greek: null, con: null };
  const GREEK_FALLBACK = 'α alpha,β beta,γ gamma,δ delta,ε epsilon,ζ zeta,η eta,θ theta,ι iota,κ kappa,λ lambda,μ mu,ν nu,ξ xi,ο omicron,π pi,ρ rho,σ sigma,τ tau,υ upsilon,φ phi,χ chi,ψ psi,ω omega';
  /** Fold a name for matching: compatibility + canonical decomposition, accents off, lower case, ł/đ/ø/ß/æ folded, Greek letters
   *  and their Latin spellings written out as the full Latin name, superscripts and punctuation dropped, spaces collapsed. */
  G.fold = function (s) {
    let t = String(s == null ? '' : s).normalize('NFKC').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    t = t.replace(/ł/g, 'l').replace(/đ/g, 'd').replace(/ø/g, 'o').replace(/ß/g, 'ss').replace(/æ/g, 'ae').replace(/œ/g, 'oe').replace(/[’'`´]/g, '').replace(/[¹²³⁰-⁹]/g, '').replace(/[-_.,;:/()\[\]]+/g, ' ');
    const gk = greekTable(); t = t.replace(/[α-ω]/g, c => ' ' + gk.sym[c] + ' ');
    // Latin spellings of the letters (alf, bet, alpha…) as whole words, and a letter glued to a digit (alpha1)
    t = t.replace(/\b([a-z]+)(\d)?\b/g, (m, w, dgt) => (gk.name[w] ? gk.name[w] : m));   // a Greek letter's digit goes (alpha1 → alpha); any other word keeps it (M1, C9)
    return t.replace(/\s+/g, ' ').trim();
  };
  function greekTable() { if (srch.greek) return srch.greek; const sym = {}, name = {}; const rows = (D.names && D.names.greek) || GREEK_FALLBACK.split(',').map(x => { const p = x.split(' '); return { s: p[0], n: p.slice(1) }; });
    rows.forEach(r => { sym[r.s] = r.n[0]; r.n.forEach(x => { name[x] = r.n[0]; }); }); srch.greek = { sym, name }; return srch.greek; }
  function conTable() { if (srch.con) return srch.con; const m = {}; ((D.names && D.names.con) || []).forEach(c => { m[c.ab] = c; m[c.ab.toLowerCase()] = c; }); srch.con = m; return m; }
  /** The constellation record (names.json) for an abbreviation such as `CMa`, or null. */
  G.constellation = ab => conTable()[ab] || null;
  // the search index: for every object a list of folded keys; built once, rebuilt when the large pack arrives
  function buildIndex() {
    const ix = [], con = conTable(), nm = D.names || {}, SN = nm.stars || {}, OB = nm.objects || {}, LANGS = nm.meta ? nm.meta.langs : [];
    const push = (kind, row, keys, name, mag) => { const ks = []; keys.forEach(k => { if (k == null || k === '') return; const f = G.fold(k); if (f && ks.indexOf(f) < 0) ks.push(f); }); if (ks.length) ix.push({ kind, row, keys: ks, name, mag }); };
    const conNames = ab => { const c = con[ab]; if (!c) return [ab]; const out = [ab, c.la, c.gen]; LANGS.forEach(l => out.push(c[l])); return out; };
    // the famous-star names by IAU name and by Bayer id
    const byN = {}, byBf = {}; Object.keys(SN).forEach(k => { const v = SN[k], arr = Object.keys(v).filter(x => x !== 'bf').map(x => v[x]); if (v.bf) byBf[v.bf] = arr; byN[k] = arr; });
    for (let i = 1; i < T.n; i++) { const r = T.rows[i], keys = [r.n, r.bf]; const nm2 = (r.n && byN[r.n]) || (r.bf && byBf[r.bf]) || (r.bf && byN[r.bf]); if (nm2) keys.push.apply(keys, nm2);
      if (r.bf) { const m = r.bf.match(/^(\S+)\s+(\w+)$/); if (m) conNames(m[2]).forEach(c => keys.push(m[1] + ' ' + c)); }
      if (r.hip) keys.push('hip ' + r.hip, 'hip' + r.hip); if (r.hd) keys.push('hd ' + r.hd, 'hd' + r.hd); if (r.gl) { keys.push(r.gl, String(r.gl).replace(/^(gl|gj|nn|wo)\s*/i, 'gliese ')); }
      if (r.gaia) keys.push('gaia ' + r.gaia, r.gaia, 'gaia dr3 ' + r.gaia);
      push('star', r, keys, r.n || r.bf || (r.hip ? 'HIP ' + r.hip : r.gl || ('HYG ' + r.id)), r.mag); }
    for (let i = 0; i < T.np; i++) { const p = T.prow[i], keys = [p.j, 'psr ' + p.j, p.b, p.b && 'psr ' + p.b, p.nm], o = OB[p.j]; if (o) Object.keys(o).forEach(l => o[l].split(',').forEach(x => keys.push(x))); push('pulsar', p, keys, p.b || p.j, T.PM[i]); }
    for (let i = 0; i < T.nr; i++) { if (D.blackholes && T.rrow[i].id === 'sgra') continue; const r = T.rrow[i], keys = [r.n].concat(r.alt || [], dsKeys(G.dsoLinks('r:' + r.id))), o = OB[r.id]; if (o) Object.keys(o).forEach(l => o[l].split(',').forEach(x => keys.push(x))); push('radio', r, keys, r.n, T.RM[i]); }
    for (let i = 0; i < T.ng; i++) { const g = T.grow[i], keys = [g.n, g.id].concat(g.alt || [], dsKeys(G.dsoLinks('g:' + g.id))), o = OB[g.id]; if (o) Object.keys(o).forEach(l => o[l].split(',').forEach(x => keys.push(x))); push('galaxy', g, keys, g.n, g.mag); }
    // the black holes (step 4f): their names, other names, localized names, the words for "black hole" in the twelve languages, and 
    G.blackholes().forEach(b => { const keys = [b.n, b.id].concat(b.alt || [], BH_WORDS); if (b.nm) Object.keys(b.nm).forEach(l => keys.push(b.nm[l])); const o = OB[b.id]; if (o) Object.keys(o).forEach(l => o[l].split(',').forEach(x => keys.push(x)));
      push('blackhole', b, keys, b.n, b.id === 'sgra' ? -60 : -50 - Math.log10(b.M || b.M_lim || 1)); });   // Sgr A* first, then the heaviest
    // the deep-sky objects (deepsky.json): every designation with and without its space (M42, NGC 2024, B33, Barnard 33, C 99, Caldwell 99),
    // the names and other names, and the names in the twelve languages; brighter and Messier objects first among equals
    const DN = (D.deepsky && D.deepsky.nm) || {};
    DS.all.forEach(o => { if (o.t === 'lg' || o.t === 'rad') return; const keys = [o.n].concat(o.alt || [], dsKeys(o.des)); const nn = DN[o.id]; if (nn) Object.keys(nn).forEach(l => keys.push(nn[l]));
      push('dso', o, keys, o.n, (o.v != null ? o.v : 8) - 6 - (o.m ? 1 : 0) - (nn ? 1 : 0)); });
    // the constellations themselves: choosing one lists its stars
    Object.keys(con).forEach(ab => { if (ab !== con[ab].ab) return; const c = con[ab]; push('constellation', c, conNames(ab), c.la, -99); });
    srch.index = ix; return ix;
  }
  // a designation in every spelling: as written, without the space, and Messier / Caldwell / Barnard written out
  function dsKeys(des) { const out = []; (des || []).forEach(x => { out.push(x, x.replace(/\s+/g, '')); let m = x.match(/^M (\d+)$/); if (m) out.push('Messier ' + m[1]); m = x.match(/^C (\d+)$/); if (m) out.push('Caldwell ' + m[1]); m = x.match(/^Barnard (\d+)$/); if (m) out.push('B ' + m[1], 'B' + m[1]); }); return out; }
  /** Search the catalogues: stars (IAU names, Bayer/Flamsteed in any spelling — "alpha Cen", "α Cen", "Alpha Centauri", "61 Cyg",
   *  HIP/HD/Gliese/Gaia numbers, the localized names of famous stars), pulsars, radio sources, the Local Group galaxies and the
   *  constellations (in all twelve languages). Accent- and case-insensitive. Returns at most opts.n (default 12) of
   *  {kind: 'star'|'pulsar'|'radio'|'galaxy'|'dso'|'blackhole'|'constellation', row, name, score}, best first (exact > prefix > word prefix >
   *  substring, then brighter first). For a constellation, G.constellationStars(row) lists its stars. */
  G.search = function (q, opts) {
    const o = opts || {}, N = o.n || 12, f = G.fold(q); if (!f) return [];
    const ix = srch.index || buildIndex(), out = [], words = f.split(' '), cjk = /[぀-ヿ㐀-鿿가-힯]/.test(f);
    if (f.length < (cjk ? 1 : 2)) return [];
    for (let i = 0; i < ix.length; i++) { const e = ix[i]; let best = 0;
      for (let j = 0; j < e.keys.length && best < 4; j++) { const k = e.keys[j]; if (k === f) { best = 4; break; } if (k.startsWith(f)) { if (best < 3) best = 3; continue; }
        if (words.length > 1) { const kw = k.split(' '); if (words.every(w => kw.some(x => x.startsWith(w)))) { if (best < 2) best = 2; continue; } }
        if ((' ' + k).indexOf(' ' + f) >= 0) { if (best < 2) best = 2; continue; } if (f.length >= 3 && k.indexOf(f) >= 0 && best < 1) best = 1; }
      if (best) out.push({ kind: e.kind, row: e.row, name: e.name, score: best, mag: e.mag }); }
    out.sort((a, b) => b.score - a.score || (a.kind === 'constellation' ? -1 : b.kind === 'constellation' ? 1 : 0) || (a.kind === 'radio' && b.kind === 'dso' ? 1 : a.kind === 'dso' && b.kind === 'radio' ? -1 : 0) || a.mag - b.mag); out.length = Math.min(out.length, N); return out;   // a nebula before its radio name (M1 before Taurus A)
  };
  /** The stars of a constellation (record or abbreviation), brightest first. */
  G.constellationStars = function (c) { const ab = typeof c === 'string' ? c : c.ab, out = []; for (let i = 1; i < T.n; i++) { const r = T.rows[i]; if (r.con === ab) out.push(r); } out.sort((a, b) => a.mag - b.mag); return out; };
  /** A localized display name for a catalogue object in language `lang`: names.json first, else the catalogue's own. */
  G.nameOf = function (kind, row, lang) { const nm = D.names || {}; if (kind === 'star') { const v = (nm.stars || {})[row.n] || (row.bf && (nm.stars || {})[row.bf]); if (v && v[lang] && lang !== 'en') return v[lang]; return row.n || row.bf || (row.hip ? 'HIP ' + row.hip : row.gl || ('HYG ' + row.id)); }
    if (kind === 'blackhole') { if (row.nm && row.nm[lang]) return row.nm[lang]; const ob = (nm.objects || {})[row.id]; if (ob && ob[lang]) return ob[lang].split(',')[0].trim(); return row.n; }
    if (kind === 'dso') { const v = D.deepsky && D.deepsky.nm[row.id]; return (v && v[lang] && lang !== 'en') ? v[lang] : row.n; }
    if (kind === 'constellation') return row[lang] || row.la; const o = (nm.objects || {})[kind === 'pulsar' ? row.j : row.id]; if (o && o[lang]) return o[lang].split(',')[0].trim(); return kind === 'pulsar' ? (row.b || row.j) : row.n; };

  /* ───────── 4g. the constellation figures (constellations.json: the sounds of the constellations) ─────────
     The IAU / Sky & Telescope stick figures of the 88 constellations, each star a stars.json row by HIP. The pages that have no engine
     (the dial, Meditate) play them from the compact voice numbers stored with each star; figureVoice() rebuilds those numbers here, and
     test_engine.mjs checks they equal starVoice / filters / lineChord for every figure star, so every page hears one rule. */
  /** All figures: [{id, ab, la, names, anc, gr, key, who, sex, ra, dec, lam, bet, size, s (indices into the figure-star table), xy (deg,
   *  east to the left), seg, tr (the walk: strokes of indices into s), near, far}]; [] without the table. */
  G.figures = () => (D.constellations && D.constellations.con) || [];
  /** One figure by abbreviation or id ('Ori', 'ori'), or null. */
  G.figure = function (q) { const s = String(q).toLowerCase(); return G.figures().find(c => c.id === s) || null; };
  /** The stars.json rows of a figure, in its own order (c.s), or [] — a row missing from the catalogue (it should not be) is null. */
  G.figureRows = function (c) { if (!c || !D.constellations) return []; if (!T.byHip) { T.byHip = new Map(); for (let i = 1; i < T.n; i++) { const r = T.rows[i]; if (r.hip) T.byHip.set(r.hip, r); } }
    const S = D.constellations.stars; return c.s.map(i => T.byHip.get(S[i][0]) || null); };
  /** A figure star (its compact array in constellations.json) as named fields. */
  G.figureStar = function (arr) { const f = D.constellations.meta.sf, o = {}; f.forEach((k, i) => { o[k] = arr[i]; }); return o; };
  /** The voice numbers of a figure star, rebuilt from the compact table exactly as the pages without the engine rebuild them:
   *  {f0, kind, body: {sub, sub2, h2, h3, h5, odd, lp, saw}, fl: [{f (folded about f0), gain, q, nm}], ch: [{f, amp}], rgb, br, vr, vd}. */
  G.figureVoice = function (arr) { const C = D.constellations, s = G.figureStar(arr), kb = C.kinds[s.kind], tb = C.tables[s.t], T = s.T || 5772;
    const bright = Math.max(0, Math.min(1, .25 + Math.log10(T / 3000) / 1.2 * .5));
    return { f0: s.f0, kind: s.kind, body: { sub: kb[0], sub2: kb[1], h2: kb[2], h3: kb[3], h5: kb[4], odd: !!kb[5], lp: kb[6], saw: kb[7] + bright * .1 },
      fl: tb.fl.map(([nm, gain, q]) => ({ f: G.foldLine(nm, s.f0), gain, q, nm })), ch: tb.ch.map(([f, amp]) => ({ f, amp })), rgb: s.rgb, br: s.br, vr: s.vr, vd: s.vd }; };
  /** Bump if a page rebuilds the voices differently from figureVoice(). */
  G.FIGURE_VOICE = 1;

  /* ───────── 4f. black holes (blackholes.json; step 4f of the extension) ─────────
     Sagittarius A* with its S-stars on their published Keplerian orbits, the stellar black holes with real orbits (Gaia BH1–3,
     Cygnus X-1, V404 Cygni, A0620−00), the quiet supermassive black holes of the Local Group, GW150914's chirp. All in plain
     numbers; the Flight turns them into pictures and sound and states every rule. Units: au, km/s, solar masses, seconds. */
  const BHK = { RG_KM: 1.476625, TG_S: 4.925491e-6, AU_KM: 1.495978707e8, KMS_AUYR: 4.740470463533348, JD2000: 2451545.0 };
  G.BHK = BHK;
  const BH_WORDS = ['black hole', 'schwarzes loch', 'czarna dziura', 'twll du', 'agujero negro', 'trou noir', 'buco nero', '黑洞', 'ブラックホール', 'hố đen', 'черна дупка', 'buraco negro'];
  /** All black-hole rows: Sgr A* first, then the others (blackholes.json), or [] when the table is not loaded. */
  G.blackholes = function () { const B = D.blackholes; if (!B) return []; if (!G.blackholes._c) G.blackholes._c = [B.sgra].concat(B.bhs); return G.blackholes._c; };
  /** A black-hole row by id ('sgra', 'gaiabh1', 'cygx1', 'm31bh' …) or name (case-insensitive), or null. */
  G.blackhole = function (q) { const s = String(q).toLowerCase(); return G.blackholes().find(b => b.id === s || b.n.toLowerCase() === s || (b.alt || []).some(a => a.toLowerCase() === s)) || null; };
  /** GW150914's published parameters (blackholes.json gw), or null. */
  G.gwEvent = () => (D.blackholes && D.blackholes.gw) || null;
  /** The gravitational radius GM/c² of a mass M (solar masses) in au; the shadow's diameter 2√27 GM/c² (Schwarzschild). */
  G.rgAU = M => BHK.RG_KM * M / BHK.AU_KM;
  G.shadowAU = M => 2 * Math.sqrt(27) * G.rgAU(M);
  /** The period (s, as seen from far away) of a circular orbit at r gravitational radii round a mass M: 2π r^1.5 GM/c³. ISCO: r = 6. */
  G.orbitPeriodS = (M, r) => 2 * Math.PI * Math.pow(r, 1.5) * BHK.TG_S * M;
  /** Hawking temperature (K) of a black hole of M solar masses: 6.17 × 10⁻⁸ K / M. */
  G.hawkingK = M => 6.17e-8 / M;
  /** Heliocentric position (pc, galactic) of a black-hole row: its own ra/dec/d, its host galaxy's centre, or Sgr A* at the model's centre. */
  G.bhPos = function (b, out) {
    out = out || {}; if (b.id === 'sgra') return G.fromGC({ R: 0, beta: 0, z: 0 }, out);
    if (b.host) { const g = G.galaxy(b.host); if (g) return G.galaxyPos(g, out); }
    const lb = G.eqToGal(b.ra, b.dec, {}), L = lb.l * DEG, B = lb.b * DEG, cb = Math.cos(B), d = b.d_pc || 0; out.x = d * cb * Math.cos(L); out.y = d * cb * Math.sin(L); out.z = d * Math.sin(B); return out;
  };
  /** The sky frame of a direction (ra, dec in degrees), as unit vectors in heliocentric galactic coordinates: n (north on the sky),
   *  e (east), u (away from the Sun along the line of sight). Orbits given in the sky frame (x north, y east, z away) are turned into
   *  the galactic frame with skyToGal. */
  G.skyFrame = function (ra, dec, out) {
    out = out || {}; const r = ra * DEG, dc = dec * DEG, sr = Math.sin(r), cr = Math.cos(r), sd = Math.sin(dc), cd = Math.cos(dc), m = EG;
    const rot = (x, y, z) => ({ x: m[0][0] * x + m[0][1] * y + m[0][2] * z, y: m[1][0] * x + m[1][1] * y + m[1][2] * z, z: m[2][0] * x + m[2][1] * y + m[2][2] * z });
    out.u = rot(cd * cr, cd * sr, sd); out.e = rot(-sr, cr, 0); out.n = rot(-sd * cr, -sd * sr, cd); return out;
  };
  G.skyToGal = function (F, xn, ye, zu, out) { out = out || {}; out.x = F.n.x * xn + F.e.x * ye + F.u.x * zu; out.y = F.n.y * xn + F.e.y * ye + F.u.y * zu; out.z = F.n.z * xn + F.e.z * ye + F.u.z * zu; return out; };
  /** Solve Kepler's equation E − e sin E = M (radians), robust to e → 1. */
  function keplerE(Mm, e) { let M = Mm % (2 * Math.PI); if (M < -Math.PI) M += 2 * Math.PI; else if (M > Math.PI) M -= 2 * Math.PI; let E = e > .8 ? (M < 0 ? -Math.PI * .5 : Math.PI * .5) + M * .5 : M + e * Math.sin(M);
    for (let k = 0; k < 60; k++) { const f = E - e * Math.sin(E) - M, d = 1 - e * Math.cos(E), dE = -f / d; E += Math.max(-.5, Math.min(.5, dE)); if (Math.abs(dE) < 1e-13) break; } return E; }
  G.keplerE = keplerE;
  /** A body on a Keplerian orbit in the sky frame at time jd. el: {a (au), e, i, Om (position angle of the ascending node), om
   *  (argument of pericentre), deg; tp (decimal year) or Tp_jd; P (yr) or P_d}. The visual-binary convention (Thiele–Innes): x north,
   *  y east, z away from the Sun, so dz/dt is the radial velocity (+ receding) and the ascending node is where the body recedes.
   *  Returns {x, y, z (au), vx, vy, vz (km/s), r (au), v (km/s), nu (true anomaly, rad), ph (mean-anomaly phase 0..1)}. */
  G.kepler = function (el, jd, out) {
    out = out || {}; const P = el.P_d ? el.P_d / 365.25 : el.P, t0 = el.Tp_jd != null ? el.Tp_jd : BHK.JD2000 + (el.tp - 2000) * 365.25, e = el.e, a = el.a;
    const ph = ((((jd - t0) / 365.25) / P) % 1 + 1) % 1, E = keplerE(2 * Math.PI * ph, e), n = 2 * Math.PI / P, cE = Math.cos(E), sE = Math.sin(E), q = Math.sqrt(1 - e * e), dE = n / (1 - e * cE);
    const X = cE - e, Y = q * sE, dX = -sE * dE, dY = q * cE * dE, i = el.i * DEG, O = el.Om * DEG, w = el.om * DEG, cw = Math.cos(w), sw = Math.sin(w), cO = Math.cos(O), sO = Math.sin(O), ci = Math.cos(i), si = Math.sin(i);
    const A = cw * cO - sw * sO * ci, B = cw * sO + sw * cO * ci, F = -sw * cO - cw * sO * ci, Gt = -sw * sO + cw * cO * ci, C = sw * si, H = cw * si, k = a * BHK.KMS_AUYR;
    out.x = a * (A * X + F * Y); out.y = a * (B * X + Gt * Y); out.z = a * (C * X + H * Y); out.vx = k * (A * dX + F * dY); out.vy = k * (B * dX + Gt * dY); out.vz = k * (C * dX + H * dY);
    out.r = a * (1 - e * cE); out.v = Math.hypot(out.vx, out.vy, out.vz); out.nu = 2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(E / 2), Math.sqrt(1 - e) * Math.cos(E / 2)); out.ph = ph; return out;
  };
  /** The S-stars round Sgr A* at time jd: [{row, x, y, z (au, heliocentric-galactic offsets from Sgr A*), vx, vy, vz (km/s, galactic), r (au),
   *  v (km/s), vr (km/s, as seen from the Sun: + receding), ph}] — reused array. */
  const ssOut = [], ssPool = [], ssTmp = {}, ssV = {};
  G.sStars = function (jd) {
    const S = D.blackholes && D.blackholes.sgra; if (!S) return [];
    const F = G.sStars._F || (G.sStars._F = G.skyFrame(S.ra, S.dec)); ssOut.length = 0;
    S.sstars.forEach((s, k) => { const o = ssPool[k] || (ssPool[k] = {}), el = s.__el || (s.__el = { a: s.a_au, e: s.e, i: s.i, Om: s.Om, om: s.om, tp: s.tp, P: s.P });
      G.kepler(el, jd, ssTmp); G.skyToGal(F, ssTmp.x, ssTmp.y, ssTmp.z, o); G.skyToGal(F, ssTmp.vx, ssTmp.vy, ssTmp.vz, ssV);
      o.vx = ssV.x; o.vy = ssV.y; o.vz = ssV.z; o.r = ssTmp.r; o.v = ssTmp.v; o.vr = ssTmp.vz; o.ph = ssTmp.ph; o.row = s; ssOut.push(o); });
    return ssOut;
  };
  /** A star's orbit sampled for drawing: n points [x, y, z, ph] (au, galactic offsets from the black hole) evenly in mean anomaly. */
  G.sStarTrack = function (s, n) {
    const S = D.blackholes.sgra, F = G.skyFrame(S.ra, S.dec), el = { a: s.a_au, e: s.e, i: s.i, Om: s.Om, om: s.om, tp: 0, Tp_jd: 0, P: s.P }, out = new Float32Array(n * 4), o = {}, g = {};
    for (let j = 0; j < n; j++) { const jd = j / n * s.P * 365.25; G.kepler(el, jd, o); G.skyToGal(F, o.x, o.y, o.z, g); out[j * 4] = g.x; out[j * 4 + 1] = g.y; out[j * 4 + 2] = g.z; out[j * 4 + 3] = j / n; }
    return out;
  };
  /** A binary with a black hole (Gaia BH1–3, Cygnus X-1, V404 Cyg, A0620−00) at time jd: the companion star's offset from the barycentre
   *  (au, galactic) and velocity (km/s, galactic, without the systemic γ), the black hole's offset (opposite, scaled by the mass ratio),
   *  and the radial velocity of the star as seen from the Sun (+ receding, with γ): {sx, sy, sz, svx, svy, svz, bx, by, bz, rv, ph, r}. */
  G.bhBinary = function (b, jd, out) {
    out = out || {}; const o = b.orb, c = b.comp, Mt = b.M + c.mass, aT = Math.pow(o.P_d / 365.25, 2 / 3) * Math.pow(Mt, 1 / 3), aS = aT * b.M / Mt;
    const el = b.__el || (b.__el = { a: aS, e: o.e, i: o.i, Om: o.Om || 0, om: o.om || 0, Tp_jd: o.Tp_jd, P_d: o.P_d }), F = b.__F || (b.__F = G.skyFrame(b.ra, b.dec)), k = {}, g = {};
    G.kepler(el, jd, k); G.skyToGal(F, k.x, k.y, k.z, g); out.sx = g.x; out.sy = g.y; out.sz = g.z; G.skyToGal(F, k.vx, k.vy, k.vz, g); out.svx = g.x; out.svy = g.y; out.svz = g.z;
    const q = c.mass / b.M; out.bx = -out.sx * q; out.by = -out.sy * q; out.bz = -out.sz * q; out.rv = k.vz + (o.gamma || 0); out.ph = k.ph; out.r = k.r * (1 + q); out.aT = aT; return out;
  };
  /** The systemic space velocity of a black-hole system (km/s, galactic): its γ along the line of sight (proper motion not modelled). */
  G.bhGammaVec = function (b, out) { out = out || {}; const F = b.__F || (b.__F = G.skyFrame(b.ra, b.dec)), gm = (b.orb && b.orb.gamma) || 0; out.x = F.u.x * gm; out.y = F.u.y * gm; out.z = F.u.z * gm; return out; };
  /** Relativistic Doppler factor (multiply a frequency) for a source moving with velocity v (km/s vector) seen along the unit vector n̂ from the
   *  listener to the source: 1 / (γ (1 + β·n̂)) — the longitudinal and the transverse (time-dilation) parts. exag scales the velocity (|β| ≤ 0.95). */
  G.dopplerVec = function (vx, vy, vz, nx, ny, nz, exag) { const x = exag || 1; let bx = vx * x / K.C_KMS, by = vy * x / K.C_KMS, bz = vz * x / K.C_KMS, b2 = bx * bx + by * by + bz * bz;
    if (b2 > .9025) { const s = .95 / Math.sqrt(b2); bx *= s; by *= s; bz *= s; b2 = .9025; } return Math.sqrt(1 - b2) / (1 + bx * nx + by * ny + bz * nz); };
  /** Gravitational frequency shift of light from radius rE to radius rO (both in gravitational radii; Infinity for far away): √(1 − 2/rE) / √(1 − 2/rO). */
  G.gravShift = (rE, rO) => Math.sqrt(1 - 2 / rE) / Math.sqrt(1 - 2 / (rO || Infinity));
  /** A hot spot on a circular orbit at r gravitational radii (Schwarzschild): its speed v (c) as a static observer there measures it,
   *  √(M/(r − 2M)), its Lorentz γ, the period at infinity for a mass M (s), and g(cosα, rO) — the frequency factor of its light reaching
   *  a static listener at rO for an emission direction at angle α from its motion: √(1 − 2/r) / (γ (1 − v cos α)) / √(1 − 2/rO). */
  G.hotSpot = function (M, r) { const v = Math.sqrt(1 / (r - 2)), gm = 1 / Math.sqrt(1 - v * v), base = Math.sqrt(1 - 2 / r) / gm;
    return { r, v, gamma: gm, P_s: G.orbitPeriodS(M, r), g: (ca, rO) => base / (1 - v * ca) / Math.sqrt(1 - 2 / (rO || Infinity)), gmin: base / (1 + v), gmax: base / (1 - v), gperp: base }; };
  /** The accretion flow's spectrum: flux density S(ν) (Jy) for Sgr A* (blackholes.json flow): a smooth broken power law rising as ν^0.3
   *  to its peak at 230 GHz (2.4 Jy), falling as ν^−1.3 into the infrared. */
  G.flowS = function (nu, fl) { const f = fl || D.blackholes.sgra.flow, x = nu / (f.nu_pk_GHz * 1e9); return f.S_pk_Jy * 2 / (Math.pow(x, -f.alpha_lo) + Math.pow(x, -f.alpha_hi)); };
  /** The flow's spectrum lowered `oct` octaves (default the table's 28: 230 GHz → 857 Hz), as an audio power spectrum (relative). */
  G.flowAudioPSD = function (fHz, fl) { const f = fl || D.blackholes.sgra.flow; return G.flowS(fHz * Math.pow(2, f.oct), f); };
  /** In-place radix-2 complex FFT (inverse when inv). */
  function fft(re, im, inv) { const n = re.length; for (let i = 1, j = 0; i < n; i++) { let bit = n >> 1; for (; j & bit; bit >>= 1) j ^= bit; j ^= bit; if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
    for (let len = 2; len <= n; len <<= 1) { const ang = (inv ? 2 : -2) * Math.PI / len, wr = Math.cos(ang), wi = Math.sin(ang); for (let i = 0; i < n; i += len) { let cr = 1, ci = 0; for (let j = 0; j < len / 2; j++) { const a = i + j, b2 = a + len / 2, vr = re[b2] * cr - im[b2] * ci, vi = re[b2] * ci + im[b2] * cr; re[b2] = re[a] - vr; im[b2] = im[a] - vi; re[a] += vr; im[a] += vi; const t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t; } } } }
  G.fft = fft;
  /** A loopable noise of n samples (n a power of two) at sample rate sr whose power spectrum is psd(f) (any function of Hz), random phases
   *  from a seed; normalised to an RMS of `rms` (default 0.25). The loop joins seamlessly (it is periodic by construction). */
  G.shapedNoise = function (seed, n, sr, psd, rms) { const r = G.rng(seed || 3), re = new Float64Array(n), im = new Float64Array(n);
    for (let k = 1; k < n / 2; k++) { const f = k * sr / n, a = Math.sqrt(Math.max(0, psd(f))), ph = 2 * Math.PI * r(); re[k] = a * Math.cos(ph); im[k] = a * Math.sin(ph); re[n - k] = re[k]; im[n - k] = -im[k]; }
    fft(re, im, true); let q = 0; for (let i = 0; i < n; i++) q += re[i] * re[i]; const s = (rms == null ? .25 : rms) / Math.sqrt(q / n || 1), out = new Float32Array(n); for (let i = 0; i < n; i++) out[i] = re[i] * s; return out; };
  /** An X-ray binary's flicker as it is, in real time: a light curve 1 + x(t) of n samples at fs (Hz) whose fluctuations x have the
   *  power spectrum of zero-centred Lorentzians Σ r_i² / (1 + (f/f_i)²) (Cygnus X-1's hard state: humps near 0.2 and 2 Hz) and the
   *  total fractional rms `rms`; floored at 0.05. Periodic, so it loops. */
  G.flickerCurve = function (seed, n, fs, lor, rms) { const x = G.shapedNoise(seed, n, fs, f => { let p = 0; lor.forEach(([f0, w]) => { p += w * w / (1 + (f / f0) * (f / f0)); }); return p; }, rms);
    for (let i = 0; i < n; i++) x[i] = Math.max(.05, 1 + x[i]); return x; };
  /** GW150914's chirp synthesised from its published parameters (not LIGO's data): the leading-order inspiral f(τ) = (1/π)(5/256τ)^{3/8}
   *  (GM_c/c³)^{−5/8} with the detector-frame chirp mass, amplitude ∝ f^{2/3}, a smooth merger rising to the ringdown frequency (250 Hz)
   *  and the ringdown's exponential decay (4 ms). opts: stretch (1 = as it arrived; 4 = each moment held four times as long at the same
   *  frequencies), sr, fStart (30 Hz). Returns {sr, data (peak 1), f (Hz per sample), tMerge (s), dur (s), cycles35to150, f35 (s), fPeak}. */
  G.gwChirp = function (opts) {
    const o = opts || {}, gw = G.gwEvent() || { Mc_det: 30.2, f_ring: 250, tau_ring_ms: 4 }, sr = o.sr || 44100, k = o.stretch || 1, tc = gw.Mc_det * BHK.TG_S, c58 = Math.pow(tc, 5 / 8);
    const tauOf = f => 5 / 256 / Math.pow(Math.PI * f * c58, 8 / 3), fOf = tau => Math.pow(5 / (256 * tau), 3 / 8) / c58 / Math.PI;
    const f0 = o.fStart || 30, fm = 140, fr = gw.f_ring, tr = gw.tau_ring_ms / 1000, tau0 = tauOf(f0), taum = tauOf(fm), tm = tau0 - taum, tmr = (fr - fm) / (3 / 8 * fm / taum), tpk = tm + .0025;
    const pre = .04, post = .06, durU = tm + .03 + post, n = Math.round((durU * k + pre) * sr), data = new Float32Array(n), fr2 = new Float32Array(n);
    let ph = 0, pk = 0, c35 = null, cyc = 0, f35t = null, fPk = 0, aPk = 0;
    for (let i = 0; i < n; i++) { const t = Math.max(0, (i / sr - pre) / k); let f, A;
      if (t < tm) { f = fOf(tau0 - t); A = Math.pow(f / fm, 2 / 3); } else { f = fr - (fr - fm) * Math.exp(-(t - tm) / tmr); A = Math.pow(f / fm, 2 / 3) * (t > tpk ? Math.exp(-(t - tpk) / tr) : 1); }
      const fade = Math.min(1, (i / sr) / (pre + .03 * k)); ph += 2 * Math.PI * f / sr; data[i] = A * fade * Math.sin(ph); fr2[i] = f; if (Math.abs(data[i]) > pk) pk = Math.abs(data[i]);
      if (A * fade > aPk) { aPk = A * fade; fPk = f; } if (f >= 35 && f35t == null) { f35t = i / sr; c35 = ph; } if (f <= 150 && f35t != null && t < tm) cyc = (ph - c35) / (2 * Math.PI); }
    for (let i = 0; i < n; i++) data[i] /= pk;
    return { sr, data, f: fr2, tMerge: pre + tm * k, dur: n / sr, cycles35to150: cyc, f35: f35t, fPeak: fPk, stretch: k };
  };
  /** V404 Cygni's 2015 outburst replayed as its shape (schematic, from the account in blackholes.json): quiescence, the onset on 15 June
   *  (day 0), rising activity, ~16 giant flares above 6 Crab between days ~5 and 12 (the brightest on day 10.93), the decline from day 12
   *  back towards quiescence by day 25. Returns {days, n, perDay, flux: Float32Array (Crab-like units, log-ish dynamic range 1e-3…50)}. */
  G.v404Outburst = function (seed, perDay) {
    const b = G.blackhole('v404cyg'), ob = (b && b.outburst) || { days: 25, peak_day: 10.93, n_big: 16, decline_day: 12 }, pd = perDay || 48, n = Math.round(ob.days * pd), r = G.rng(seed || 2015), flux = new Float32Array(n);
    const big = []; for (let j = 0; j < ob.n_big - 1; j++) big.push([4.5 + 7.3 * r(), 6 + 24 * Math.pow(r(), 2), .04 + .14 * r()]); big.push([ob.peak_day, 50, .12]);
    for (let i = 0; i < n; i++) { const d = i / pd; let base = d < 0 ? 1e-3 : d < 5 ? .02 * Math.pow(50, d / 5) : d < ob.decline_day ? 1 + .8 * Math.sin(d * 2.1) * .5 : Math.max(1e-3, 1.4 * Math.exp(-(d - ob.decline_day) / 2.2));
      base *= Math.exp(.6 * (r() - .5) * (d > 1 && d < 14 ? 1 : .3)); let fl = 0; big.forEach(([t0, a, w]) => { const u = (d - t0) / w; if (u > -1 && u < 3) fl = Math.max(fl, a * (u < 0 ? 1 + u : Math.exp(-u * 1.6))); });
      if (d > 1 && d < 12.5 && r() < .06) fl = Math.max(fl, base * (2 + 6 * r())); flux[i] = Math.max(base, fl); }
    return { days: ob.days, n, perDay: pd, flux };
  };

  /* ───────── 4h. the galactic year: every star's three frequencies, its orbit, and the patterns' resonances ─────────
     A star near the Sun goes round the Galaxy (Ω), swings in and out about a guiding radius (the radial epicycle, κ) and bobs through
     the disc (ν). Everything here comes from the app's own tables: the rotation curve (rotation.json, McMillan 2017) gives Ω and κ,
     the same model's densities (rotation.json model_params) give ν, the Sun's constants come from sunorbit.json, the arms from Reid
     et al. 2019 and the pattern speeds from sunorbit.json (arms 25 km/s/kpc, the table's 20/25/28.2/30; the bar 39 ± 3.5, Portail et al.
     2017, as also Bovy et al. 2019's 41 ± 3). Units: kpc, km/s, Myr, pc for heights; frequencies in km/s/kpc (× K.KMSKPC_MYR for rad/Myr). */
  K.KMSKPC_MYR = K.KMSKPC_RADS * 3.15576e13;   // 1 km/s/kpc in rad/Myr (1.0227e-3); also 1 km/s in kpc/Myr
  K.GN = 4.300917e-3;                          // Newton's G in pc (km/s)² / M☉
  K.GY_OCT = 60;                                // the galactic year's octave rule: Ω/2π raised 60 octaves (one below the rotation chord's 61)
  /** κ (km/s/kpc), the radial epicyclic frequency of a near-circular orbit at R: κ² = R dΩ²/dR + 4Ω² = 2Ω²(1 + dlnV/dlnR), with the
   *  slope from a central difference ±0.25 kpc (one grid step of the tabulated curve), so κ is continuous. curve as in V(). */
  G.kappa = function (R, curve) { const h = .25, V = G.V(R, curve), s = (G.V(R + h, curve) - G.V(Math.max(R - h, .05), curve)) / (R + h - Math.max(R - h, .05)), W = V / Math.max(R, 1e-3); return Math.sqrt(Math.max(0, 2 * W * W * (1 + s * R / Math.max(V, 1e-6)))); };
  /** dV²/dR at R ((km/s)² per kpc), the term the vertical frequency needs. */
  function dV2(R, curve) { const h = .25, a = Math.max(R - h, .05), b = R + h, va = G.V(a, curve), vb = G.V(b, curve); return (vb * vb - va * va) / (b - a); }
  /** The model's mid-plane mass density at R (M☉/pc³): McMillan 2017's bulge, thin and thick discs, HI and H₂ discs and NFW halo,
   *  with the parameters in rotation.json (model_params). At R0 it gives 0.1144, as sunorbit.json's local density 0.1143. opts.z (pc):
   *  the density at that height instead (discs exponential/sech², bulge and halo as at the plane: APPROX, fine for |z| < 1 kpc). */
  G.density = function (R, opts) {
    const P = D.rotation.model_params, z = Math.abs((opts && opts.z) || 0), Rp = R * 1000;
    const bu = P.bulge, r = Math.hypot(R, z / 1000 / bu.q), rb = bu.rho0_Msun_pc3 / Math.pow(1 + r / bu.r0_kpc, bu.alpha) * Math.exp(-Math.pow(r / bu.rcut_kpc, 2));
    let s = rb;
    [P.thin_disc, P.thick_disc].forEach(d => { const zd = d.zd_kpc * 1000; s += d.Sigma0_Msun_pc2 / (2 * zd) * Math.exp(-Rp / (d.Rd_kpc * 1000)) * Math.exp(-z / zd); });
    [P.HI_disc, P.H2_disc].forEach(d => { const zd = d.zd_kpc * 1000, c = 1 / Math.cosh(z / (2 * zd)); s += d.Sigma0_Msun_pc2 / (4 * zd) * Math.exp(-d.Rm_kpc / Math.max(R, .05) - R / d.Rd_kpc) * c * c; });
    const h = P.halo, x = Math.hypot(R, z / 1000) / h.rh_kpc; s += h.rho0_Msun_pc3 / (x * (1 + x) * (1 + x));
    return s;
  };
  /** The disc's mass per pc² between the plane and height z (pc) at R (one side), M☉/pc² — the discs integrated exactly, the
   *  bulge and halo as their mid-plane density × z (APPROX). */
  function surfBelow(R, z) {
    const P = D.rotation.model_params, Rp = R * 1000; z = Math.abs(z);
    let s = (G.density(R) - discMid(R, P)) * z;
    [P.thin_disc, P.thick_disc].forEach(d => { const zd = d.zd_kpc * 1000; s += d.Sigma0_Msun_pc2 / 2 * Math.exp(-Rp / (d.Rd_kpc * 1000)) * (1 - Math.exp(-z / zd)); });
    [P.HI_disc, P.H2_disc].forEach(d => { const zd = d.zd_kpc * 1000; s += d.Sigma0_Msun_pc2 / 2 * Math.exp(-d.Rm_kpc / Math.max(R, .05) - R / d.Rd_kpc) * Math.tanh(z / (2 * zd)); });
    return s;
  }
  function discMid(R, P) { const Rp = R * 1000; let s = 0; [P.thin_disc, P.thick_disc].forEach(d => { const zd = d.zd_kpc * 1000; s += d.Sigma0_Msun_pc2 / (2 * zd) * Math.exp(-Rp / (d.Rd_kpc * 1000)); }); [P.HI_disc, P.H2_disc].forEach(d => { const zd = d.zd_kpc * 1000; s += d.Sigma0_Msun_pc2 / (4 * zd) * Math.exp(-d.Rm_kpc / Math.max(R, .05) - R / d.Rd_kpc); }); return s; }
  /** The vertical pull at height z (pc) above the plane at R: dΦ/dz in (km/s)²/pc, from Poisson's equation in a thin, nearly flat
   *  disc: ∂²Φ/∂z² = 4πGρ − (1/R) dV²/dR, integrated from the plane. */
  G.vertForce = function (R, z, curve) { const s = Math.sign(z) || 0; return s * (4 * Math.PI * K.GN * surfBelow(R, z) - Math.abs(z) * dV2(R, curve) / (R * 1e6)); };
  /** ν (km/s/kpc), the small-amplitude vertical frequency at R: ν² = 4πGρ(R, 0) − (1/R) dV²/dR. */
  G.nu = function (R, curve) { const n2 = 4 * Math.PI * K.GN * G.density(R) - dV2(R, curve) / (R * 1e6); return Math.sqrt(Math.max(0, n2)) * 1000; };
  /** The guiding radius (kpc) of angular momentum L = R·v_T (kpc·km/s): where a circular orbit has the same L (R·V(R) = L). */
  G.guidingRadius = function (L, curve) { let a = .05, b = 80; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (m * G.V(m, curve) < L) a = m; else b = m; } return (a + b) / 2; };
  /** A star's galactocentric state from its heliocentric galactic position (pc) and velocity relative to the Sun (km/s), adding the
   *  Sun's motion (V0 plus Schönrich et al. 2010's U, V, W from sunorbit.json). {R, beta (deg), z (pc above the mid-plane), vR (out), vT
   *  (along the rotation), vz (km/s)}. */
  G.galState = function (p, v, out) {
    out = out || {}; const pec = D.sunorbit.constants.sun_peculiar_kms, xg = K.R0 - p.x / 1000, yg = p.y / 1000, R = Math.hypot(xg, yg);
    const vx = -(v.vx + pec.U), vy = v.vy + K.V0 + pec.V;
    out.R = R; out.beta = Math.atan2(yg, xg) / DEG; out.z = p.z + K.Z0; out.vR = (xg * vx + yg * vy) / R; out.vT = (xg * vy - yg * vx) / R; out.vz = v.vz + pec.W;
    return out;
  };
  const SUN_P = { x: 0, y: 0, z: 0 }, SUN_V = { vx: 0, vy: 0, vz: 0 };
  /** The epicycle approximation for a star (a catalogue row, 'sun', or {x, y, z (pc), vx, vy, vz (km/s, heliocentric)}): its guiding
   *  radius Rg, Ω and κ at Rg, ν from the local density where the star is now (nuG: at Rg) (km/s/kpc), the radial amplitude X (kpc) and phase psiR (R = Rg + X cos(κt + psiR)), the vertical amplitude
   *  Z (pc) and phase psiZ (z = Z cos(νt + psiZ)), the periods (Myr) and the three notes (Hz) by the galactic year's octave rule:
   *  f = (ω / 2π) · 2^opts.octaves (default K.GY_OCT = 60). opts.curve: as in V(). */
  G.epicycle = function (src, opts) {
    const o = opts || {}, curve = o.curve, oct = o.octaves == null ? K.GY_OCT : o.octaves, out = {};
    let p, v; if (src === 'sun' || src === T.rows[0]) { p = SUN_P; v = SUN_V; out.sun = true; } else if (src && src.vx != null && src.ra == null) { p = src; v = src; } else { p = G.posHelio(src, {}); v = G.velocity(src, {}); out.row = src; }
    const s = G.galState(p, v, {}); Object.assign(out, s);
    out.L = s.R * s.vT; out.Rg = G.guidingRadius(out.L, curve); out.Vc = G.V(out.Rg, curve);
    out.Omega = out.Vc / out.Rg; out.kappa = G.kappa(out.Rg, curve); out.nu = G.nu(s.R, curve); out.nuG = G.nu(out.Rg, curve); out.gamma = 2 * out.Omega / out.kappa;
    const k = K.KMSKPC_MYR, kap = out.kappa * k, nuR = out.nu * k;   // rad/Myr
    const dR = s.R - out.Rg, vRk = s.vR * k; out.X = Math.hypot(dR, vRk / kap); out.psiR = Math.atan2(-vRk / kap, dR);
    const vzp = s.vz * k * 1000; out.Z = Math.hypot(s.z, vzp / nuR); out.psiZ = Math.atan2(-vzp / nuR, s.z);   // z in pc, vz in pc/Myr
    out.e = out.X / out.Rg; out.beta0 = s.beta;
    out.periods = { orb: TAU / (out.Omega * k), rad: TAU / kap, vert: TAU / (out.nu * k) };
    const f = w => w * k / TAU / 3.15576e13 * Math.pow(2, oct);
    out.octaves = oct; out.freqs = { O: f(out.Omega), K: f(out.kappa), N: f(out.nu) };
    return out;
  };
  /** Where the epicycle approximation puts a star tMyr from now: {R (kpc), beta (deg, Reid frame), z (pc)}. */
  G.epiAt = function (ep, t, out) {
    out = out || {}; const k = K.KMSKPC_MYR, th = ep.kappa * k * t + ep.psiR;
    out.R = ep.Rg + ep.X * Math.cos(th); out.beta = ep.beta0 + (ep.Omega * k * t - ep.gamma * ep.X / ep.Rg * (Math.sin(th) - Math.sin(ep.psiR))) / DEG; out.z = ep.Z * Math.cos(ep.nu * k * t + ep.psiZ);
    return out;
  };
  /** The orbit itself, integrated in the app's potential: in the plane R'' = L²/R³ − V(R)²/R, β' = L/R² (the rotation curve is the
   *  potential's radial force), and through the disc z'' = −dΦ/dz (G.vertForce at the star's R); leapfrog, step opts.dt Myr (0.5),
   *  from opts.t0 to opts.t1 (0…460 Myr: two galactic years). `ep` may also be the last state of an earlier orbit
   *  ({R, vR, beta, z, vz, L}: G.orbitEnd) to continue it. Returns {t0, dt, n, R, beta (deg, unwrapped), z (pc), vR, vz (km/s), L, and the
   *  measured frequencies: radPeriod (between pericentres), omegaMean (mean dβ/dt over whole radial periods, km/s/kpc), vertPeriod
   *  (twice the mean gap between plane crossings), peri (times of pericentres), cross (times of plane crossings, ±1 = upward/downward)}.
   *  The planar and vertical motions are integrated together but coupled only through R (APPROX: the disc's thickness is ignored in
   *  the planar force; fine for |z| < 1 kpc). Cost ~1 ms per galactic year. */
  G.orbit = function (ep, opts) {
    const o = opts || {}, curve = o.curve, dt = Math.abs(o.dt || .5), t0 = o.t0 || 0, t1 = o.t1 == null ? 460 : o.t1, n = Math.max(2, Math.round(Math.abs(t1 - t0) / dt) + 1), k = K.KMSKPC_MYR, sgn = t1 < t0 ? -1 : 1, h = Math.abs(dt) * sgn;
    const Ra = new Float32Array(n), Ba = new Float64Array(n), Za = new Float32Array(n), VRa = new Float32Array(n), VZa = new Float32Array(n);
    const L = ep.L * k;   // kpc²/Myr
    let R = ep.R, vR = ep.vR * k, b = ep.beta * DEG, z = ep.z, vz = ep.vz * k * 1000;   // kpc, kpc/Myr, rad, pc, pc/Myr
    const fR = R => { const Vk = G.V(R, curve) * k; return L * L / (R * R * R) - Vk * Vk / R; };
    const fz = (R, z) => -G.vertForce(R, z, curve) * k * k * 1e6;   // (km/s)²/pc → pc/Myr²
    let aR = fR(R), az = fz(R, z);
    for (let i = 0; i < n; i++) {
      Ra[i] = R; Ba[i] = b / DEG; Za[i] = z; VRa[i] = vR / k; VZa[i] = vz / (k * 1000);
      if (i === n - 1) break;
      vR += .5 * h * aR; vz += .5 * h * az;
      const Rm = R + .5 * h * vR; b += h * L / (Rm * Rm);
      R += h * vR; z += h * vz;
      aR = fR(R); az = fz(R, z); vR += .5 * h * aR; vz += .5 * h * az;
    }
    const out = { t0, dt: h, n, R: Ra, beta: Ba, z: Za, vR: VRa, vz: VZa, L: ep.L, peri: [], cross: [] };
    for (let i = 1; i < n - 1; i++) if (Ra[i] <= Ra[i - 1] && Ra[i] < Ra[i + 1]) { const a = Ra[i - 1], c = Ra[i + 1], d = a - 2 * Ra[i] + c, f = d > 0 ? .5 * (a - c) / d : 0; out.peri.push(t0 + (i + f) * h); }
    for (let i = 1; i < n; i++) if ((Za[i - 1] < 0) !== (Za[i] < 0)) { const f = Za[i - 1] / (Za[i - 1] - Za[i]); out.cross.push({ t: t0 + (i - 1 + f) * h, dir: Za[i] > Za[i - 1] ? 1 : -1 }); }
    const pk = out.peri; if (pk.length >= 2) { out.radPeriod = Math.abs(pk[pk.length - 1] - pk[0]) / (pk.length - 1); const ia = Math.round((pk[0] - t0) / h), ib = Math.round((pk[pk.length - 1] - t0) / h); out.omegaMean = Math.abs((Ba[ib] - Ba[ia]) * DEG / ((pk[pk.length - 1] - pk[0]) * k)); }
    const cr = out.cross; if (cr.length >= 3) out.vertPeriod = 2 * Math.abs(cr[cr.length - 1].t - cr[0].t) / (cr.length - 1);
    return out;
  };
  /** The last state of an integrated orbit, to continue it with G.orbit: {R, vR, beta, z, vz, L}. */
  G.orbitEnd = function (o) { const i = o.n - 1; return { R: o.R[i], vR: o.vR[i], beta: o.beta[i], z: o.z[i], vz: o.vz[i], L: o.L }; };
  /** A point of an integrated orbit at time t (Myr; linear between steps, clamped): {R, beta, z}. */
  G.orbitAt = function (orb, t, out) { out = out || {}; let u = (t - orb.t0) / orb.dt; u = u < 0 ? 0 : u > orb.n - 1 ? orb.n - 1 : u; const i = Math.min(orb.n - 2, Math.floor(u)), f = u - i; out.R = orb.R[i] + (orb.R[i + 1] - orb.R[i]) * f; out.beta = orb.beta[i] + (orb.beta[i + 1] - orb.beta[i]) * f; out.z = orb.z[i] + (orb.z[i + 1] - orb.z[i]) * f; return out; };
  /** The rotating patterns: the bar (m = 2) and the spiral arms (m = 4, the four major arms of the Reid et al. 2019 model). Pattern
   *  speeds (km/s/kpc) from sunorbit.json: the arms 25 (20…30; opts.arms picks another), the bar 39 (Portail et al. 2017, 39 ± 3.5;
   *  Sanders et al. 2019 41 ± 3; Bovy et al. 2019 41 ± 3; opts.bar another), and its angle today, 27° from the Sun–centre line
   *  (Wegg & Gerhard 2013), leading in the first quadrant (APPROX: its near end towards l > 0). */
  G.patterns = function (opts) {
    const sp = D.sunorbit.spiral, b = sp.bar, o = opts || {};
    return { bar: { id: 'bar', m: 2, Om: o.bar || b.pattern_speed_kms_kpc.v, range: b.pattern_speed_kms_kpc.range, src: b.pattern_speed_kms_kpc.src, angle: b.angle_deg.v, half: b.half_length_kpc.v },
      arms: { id: 'arms', m: 4, Om: o.arms || sp.pattern_speed_kms_kpc.v, range: sp.pattern_speed_kms_kpc.range, src: sp.pattern_speed_kms_kpc.src } };
  };
  /** How near a star is to the resonances of the bar and the arms. A pattern of m arms turning at Ωp pulls on a star m(Ω − Ωp) times per
   *  unit time (as the star sees it); the star swings in and out κ times. Corotation: Ω = Ωp; Lindblad: m(Ω − Ωp) = ∓κ (inner, outer);
   *  the bar's 4:1 (ultraharmonic) outer resonance: 4(Ω − Ωp) = −κ. For each: delta = m(Ω − Ωp) ± κ (km/s/kpc, the forcing heard against
   *  the swing; 0 at resonance), q = |delta| / κ, and slipMyr = 2π / |delta| (how long the star takes to slip one whole swing against the
   *  pattern; long = locked). Frequencies: opts.freqs {Omega, kappa} (e.g. from an integrated orbit) or the epicycle's.
   *  Returns {list: [{pattern, kind, m, Om, delta, q, slipMyr}], nearest}. */
  G.resonances = function (ep, opts) {
    const o = opts || {}, P = o.patterns || G.patterns(o), W = (o.freqs && o.freqs.Omega) || ep.Omega, Kp = (o.freqs && o.freqs.kappa) || ep.kappa, list = [];
    [[P.bar, 'CR', 2, 0], [P.bar, 'ILR', 2, -1], [P.bar, 'OLR', 2, 1], [P.bar, 'OLR4', 4, 1], [P.arms, 'CR', 4, 0], [P.arms, 'ILR', 4, -1], [P.arms, 'OLR', 4, 1]].forEach(([p, kind, m, s]) => {
      const d = m * (W - p.Om) + s * Kp, q = Math.abs(d) / Kp; list.push({ pattern: p.id, kind, m, Om: p.Om, delta: d, q, slipMyr: TAU / (Math.max(Math.abs(d), 1e-9) * K.KMSKPC_MYR) }); });
    let best = list[0]; list.forEach(x => { if (x.q < best.q) best = x; });
    return { list, nearest: best };
  };
  /** The radius (kpc) of a resonance of a pattern Ωp with m arms for circular orbits on the curve: kind 'CR', 'ILR', 'OLR' or 'OLR4'. null if none in 0.3…40 kpc. */
  G.resonanceRadius = function (Om, m, kind, curve) {
    const s = kind === 'ILR' ? -1 : kind === 'CR' ? 0 : 1, mm = kind === 'OLR4' ? 4 : m, f = R => G.Omega(R, curve) + s * G.kappa(R, curve) / mm - Om;
    let a = .3, b = 40, fa = f(a), fb = f(b); if (fa * fb > 0) { if (kind !== 'ILR') return null; let best = null, bv = 1e9; for (let R = .3; R < 10; R += .05) { const v = Math.abs(f(R)); if (v < bv) { bv = v; best = R; } } return bv < .5 ? best : null; }
    for (let i = 0; i < 60; i++) { const c = (a + b) / 2, fc = f(c); if (fa * fc <= 0) { b = c; fb = fc; } else { a = c; fa = fc; } } return (a + b) / 2;
  };
  /** The arms the Sun (or any integrated orbit) crosses, live, for a pattern speed Ωp: in the pattern's frame (β − Ωp t) the star's
   *  radius passes an arm's radius (Reid 2019 log-spirals; G.nearestArm). [{arm, t (Myr), R, beta (pattern frame), extrap}], the 3-kpc
   *  arm excluded. For the Sun's own orbit this reproduces sunorbit.json's tabulated crossings (G.crossings). */
  G.armCrossingsAlong = function (orb, Om) {
    const out = [], k = K.KMSKPC_MYR / DEG, na = {}; let prev = null;
    for (let i = 0; i < orb.n; i++) {
      const t = orb.t0 + i * orb.dt, bp = orb.beta[i] - Om * k * t, R = orb.R[i]; G.nearestArm(R, ((bp + 180) % 360 + 360) % 360 - 180, na);
      if (prev && prev.arm === na.arm && (prev.dist < 0) !== (na.dist < 0)) { const f = prev.dist / (prev.dist - na.dist); out.push({ arm: na.arm, t: t - orb.dt + f * orb.dt, R, beta: ((bp + 180) % 360 + 360) % 360 - 180, extrap: !na.inRange }); }
      prev = { arm: na.arm, dist: na.dist };
    }
    return out;
  };
  /** The heliocentric (U toward the centre, V along the rotation, W north) velocity of a catalogue star, km/s, relative to the Sun. */
  G.uvw = function (s) { const v = G.velocity(s, {}); return { U: v.vx, V: v.vy, W: v.vz }; };
  /** Is a star in the Hercules stream? Its velocity relative to the Sun in the stream's box: −70 < U < −15 and −70 < V < −35 km/s (U toward
   *  the centre; Dehnen 1998, Antoja et al. 2008: centred near (U, V) = (−35, −50)). Needs a measured radial velocity. */
  G.isHercules = function (s) { if (!s || s.rv == null || !s.d) return false; const u = G.uvw(s); return u.U > -70 && u.U < -15 && u.V > -70 && u.V < -35; };
  /** The choir of the galactic year: real neighbours with full 3-D velocities (measured radial velocity, distance < opts.dmax pc, 60),
   *  picked across their guiding radii so the harmonic series is heard (inner stars higher and faster): opts.n (16) stars at evenly
   *  spaced quantiles of Rg, the brightest named star in each slice, plus up to opts.herc (3) members of the Hercules stream. Each entry:
   *  {row, ep (G.epicycle), herc}. Deterministic. */
  G.gyChoir = function (opts) {
    const o = opts || {}, n = o.n == null ? 16 : o.n, nh = o.herc == null ? 3 : o.herc, dmax = o.dmax || 60, rows = T.rows, cand = [], herc = [];
    for (let i = 1; i < T.n; i++) { const s = rows[i]; if (s.rv == null || !s.d || s.d > dmax || s.cmp === 'B' || s.cmp === 'C' || s.fig) continue; const ep = G.epicycle(s, o); if (!(ep.Rg > 4 && ep.Rg < 14) || ep.Z > 1500) continue; const e = { row: s, ep, herc: G.isHercules(s) }; (e.herc ? herc : cand).push(e); }
    cand.sort((a, b) => a.ep.Rg - b.ep.Rg); const out = [];
    const score = e => (e.row.n ? 0 : 3) + e.row.mag;
    for (let j = 0; j < n && cand.length; j++) { const a = Math.floor(j * cand.length / n), b = Math.max(a + 1, Math.floor((j + 1) * cand.length / n)); let best = null; for (let i = a; i < b; i++) if (!best || score(cand[i]) < score(best)) best = cand[i]; if (best && out.indexOf(best) < 0) out.push(best); }
    herc.sort((a, b) => score(a) - score(b)); herc.slice(0, nh).forEach(e => out.push(e));
    out.sort((a, b) => a.ep.Rg - b.ep.Rg); return out;
  };
  /** The Sun's galactic year as numbers: its epicycle (Ω, κ, ν, periods, notes), its integrated orbit's measured periods, and its
   *  resonances (opts as for G.patterns). */
  G.sunYear = function (opts) { const ep = G.epicycle('sun', opts), orb = G.orbit(ep, Object.assign({ t0: 0, t1: 920 }, opts)); return { ep, orb, res: G.resonances(ep, opts) }; };

  /* ───────── 5. gods ───────── */
  /** Who speaks for what. `choice` picks the settings option for the pulsars and the black hole: 'forge' (Hephaestus
   *  and Nyx) or 'chaos' (the Cyclopes and Chaos). Keys are stable ids for the twelve-language text to attach to;
   *  `name` is the English display name. Entries marked suggested:true are proposals, not decisions. */
  const GODS = {
    milkyWay: { key: 'hera', name: 'Hera', why: 'galaxias kyklos, the milky circle of her spilled milk' },
    hydrogen: { key: 'hera', name: 'Hera', why: 'the milk itself: the gas of the arms', suggested: true },
    pulsars: { forge: { key: 'hephaestus', name: 'Hephaestus', why: 'the forge: hammer-blows that keep time' }, chaos: { key: 'cyclopes', name: 'the Cyclopes', why: 'the one-eyed smiths, each pulse a stroke' } },
    blackHole: { forge: { key: 'nyx', name: 'Nyx', why: 'Night, from whom nothing returns' }, chaos: { key: 'chaos', name: 'Chaos', why: 'the void before the gods' } },
    stars: { key: 'astraeus', name: 'Astraeus', why: 'father of the stars and the winds', suggested: true },
    variables: { key: 'hecate', name: 'Hecate', why: 'the waxing and waning torch', suggested: true },
    radio: { key: 'iris', name: 'Iris', why: 'messenger across the dark; the FRBs are her flashes', suggested: true },
    starquakes: { key: 'poseidon', name: 'Poseidon', why: 'the earth-shaker, here the star-shaker', suggested: true },
    sunOrbit: { key: 'helios', name: 'Helios', why: 'the Sun on its galactic year', suggested: true }
  };
  G.GODS = GODS;
  /** The speaker for a topic ('milkyWay', 'pulsars', 'blackHole', 'stars', …) under a settings choice ('forge' | 'chaos'). */
  G.speaker = function (topic, choice) { const g = GODS[topic]; if (!g) return null; return g.key ? g : (g[choice || 'forge'] || g.forge); };

  if (typeof window !== 'undefined') window.GALAXY = G; else if (typeof globalThis !== 'undefined') globalThis.GALAXY = G;
})();
