(() => {
  "use strict";
  const HD = window.MOTS_HOME;
  const T = HD.T, N = HD.N;
  const LS = {
    get: (k) => {
      try {
        return localStorage.getItem(k);
      } catch (e) {
        return null;
      }
    },
    set: (k, v) => {
      try {
        localStorage.setItem(k, v);
      } catch (e) {
      }
    },
    json: (k, d) => {
      try {
        const v = JSON.parse(localStorage.getItem(k) || "null");
        return v == null ? d : v;
      } catch (e) {
        return d;
      }
    },
    put: (k, v) => {
      try {
        localStorage.setItem(k, JSON.stringify(v));
      } catch (e) {
      }
    }
  };
  const SS = { get: (k) => {
    try {
      return sessionStorage.getItem(k);
    } catch (e) {
      return null;
    }
  } };
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const PAGE = document.body.dataset.page;
  let inFrame = false;
  try {
    inFrame = window.top !== window.self;
  } catch (e) {
    inFrame = true;
  }
  if (!inFrame && PAGE === "home") LS.set("mots.homeSeen", "1");
  const inApp = SS.get("mots.play") === "1" || /[?&]playapp=1/.test(location.search);
  const secName = (s) => T["sec_" + s] || s;
  const favs = () => LS.json("mots.fav", {});
  const LV = window.MOTS_LEVEL || "beginner", atLv = (x) => !x.lv || x.lv.includes(LV);
  const appHas = (k) => {
    try {
      return !!(window.MotsNative && typeof MotsNative.features === "function" && String(MotsNative.features()).split(",").indexOf(k) >= 0);
    } catch (e) {
      return false;
    }
  };
  const SECS = HD.SEC.filter((s) => !s.app || appHas(s.k)).filter(atLv).map((s) => Object.assign({}, s, { c: s.c.filter(atLv) }, s.tours ? { tours: s.tours.filter(atLv) } : {}));
  const XSEASON = (() => {
    const n = /* @__PURE__ */ new Date(), m = n.getMonth();
    return /[?&]xmas=1\b/.test(location.search) || m === 11 || m === 0 && n.getDate() <= 6;
  })();
  const WL = HD.WORLDS || ["babylon"];
  const WORLD = "index.html#" + WL[Math.floor(Math.random() * WL.length)];
  SECS.forEach((s) => s.c.forEach((c) => {
    if (c.u === "index.html#world") c.u = WORLD;
  }));
  const secOf = (k) => SECS.find((s) => s.k === k);
  const label = (c) => c.n != null ? c.n : T[c.t] || c.t;
  const HOUSE = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/></svg>';
  const STAR = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" fill="currentColor"/></svg>';
  function home() {
    const PL = HD.PLAY.filter((k) => N.think[k]);
    let k0 = PL.indexOf(LS.get("mots.home.pick"));
    let pick = Math.floor(Math.random() * (PL.length - (k0 >= 0 ? 1 : 0)));
    if (k0 >= 0 && pick >= k0) pick++;
    let who = PL[pick] || "plato";
    LS.set("mots.home.pick", who);
    let frame = null, win = null, state = "idle";
    const pp = $("hpPlay"), pn = $("hpName"), ps = $("hpSub");
    const nameOf = (id) => {
      try {
        const t = win && win.MOTS && win.MOTS.app && win.MOTS.app.tt[id];
        if (t && t.name) return t.name;
      } catch (e) {
      }
      return N.think[id] || id;
    };
    function paint() {
      pn.textContent = nameOf(who);
      pn.setAttribute("aria-label", T.change + ": " + nameOf(who));
      pp.textContent = state === "playing" ? "❚❚" : "▶";
      pp.setAttribute("aria-label", state === "playing" ? T.pauseM : T.playM);
      pp.setAttribute("aria-pressed", String(state === "playing"));
      pp.classList.toggle("busy", state === "loading");
      ps.textContent = state === "loading" ? T.loading : state === "idle" ? T.tapListen : T.eachVisit;
    }
    const ready = (w) => {
      try {
        return w && w.MOTS && w.MOTS.app && w.MOTS.app.start && w.MOTS.app.thinker;
      } catch (e) {
        return false;
      }
    };
    async function load() {
      if (frame) return;
      state = "loading";
      paint();
      frame = document.createElement("iframe");
      frame.id = "hpFrame";
      frame.title = T.playing;
      frame.allow = "autoplay";
      frame.setAttribute("aria-hidden", "true");
      frame.tabIndex = -1;
      frame.src = "index.html?homebg&notour#" + who;
      document.body.appendChild(frame);
      await new Promise((r) => frame.onload = r);
      const w = frame.contentWindow;
      for (let i = 0; i < 120 && !ready(w); i++) await new Promise((r) => setTimeout(r, 100));
      if (!ready(w)) {
        state = "idle";
        frame.remove();
        frame = null;
        paint();
        return;
      }
      win = w;
      try {
        if (w.MOTS.app.current() !== who) w.MOTS.app.thinker(who);
      } catch (e) {
      }
      try {
        await w.MOTS.app.start();
      } catch (e) {
      }
      state = "playing";
      paint();
    }
    async function toggle() {
      if (state === "loading") return;
      if (!frame) {
        await load();
        return;
      }
      try {
        if (state === "playing") {
          win.MOTS.app.stop();
          state = "paused";
        } else {
          await win.MOTS.app.start();
          state = "playing";
        }
      } catch (e) {
      }
      paint();
    }
    function next() {
      const i = PL.indexOf(who);
      who = PL[(i + 1) % PL.length];
      LS.set("mots.home.pick", who);
      if (win) try {
        win.MOTS.app.thinker(who);
        if (state !== "playing") {
          win.MOTS.app.start();
          state = "playing";
        }
      } catch (e) {
      }
      paint();
    }
    pp.onclick = toggle;
    pn.onclick = next;
    window.MOTS = window.MOTS || {};
    MOTS.tourBegin = () => {
      if (who !== "plato" && PL.includes("plato")) {
        who = "plato";
        LS.set("mots.home.pick", who);
        if (win) try {
          win.MOTS.app.thinker(who);
        } catch (e) {
        }
      }
      if (state === "playing") paint();
      else toggle();
      MOTS.bookStart();
    };
    MOTS.bookStart = () => {
      const d = document.getElementById("w-thinkers");
      if (!d) return;
      d.open = true;
      const b = d.querySelector(".tourb");
      if (b) b.classList.add("lead");
      setTimeout(() => {
        try {
          d.scrollIntoView({ behavior: "smooth", block: "start" });
        } catch (e) {
          d.scrollIntoView();
        }
      }, 350);
    };
    addEventListener("pagehide", () => {
      try {
        if (win) win.MOTS.app.stop();
      } catch (e) {
      }
      if (frame) {
        frame.remove();
        frame = null;
        win = null;
      }
      state = "idle";
    });
    addEventListener("pageshow", (e) => {
      if (e.persisted) {
        state = "idle";
        paint();
      }
    });
    paint();
    {
      const box2 = $("hLvl"), note = $("hLvlNote"), LVS = HD.LEVELS || ["beginner", "intermediate", "advanced"];
      if (box2) {
        box2.innerHTML = LVS.map((l) => '<button type="button" data-l="'.concat(l, '" aria-pressed="').concat(l === LV, '" title="').concat(esc(T["lvd_" + l] || ""), '">').concat(esc(T["lv_" + l] || l), "</button>")).join("");
        note.textContent = T["lvd_" + LV] || "";
        box2.onclick = (e) => {
          const b = e.target.closest("button[data-l]");
          if (!b || b.dataset.l === LV) return;
          LS.set("mots.level", b.dataset.l);
          box2.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
          note.textContent = T["lvd_" + b.dataset.l] || "";
          setTimeout(() => location.reload(), 150);
        };
      }
      const ip = document.querySelector("header.intro p");
      if (ip && HD.INTRO && HD.INTRO[LV]) ip.textContent = HD.INTRO[LV];
    }
    const last = LS.json("mots.last", null), co = $("hCarry");
    if (last && typeof last.u === "string" && /^[a-z]+\.html/.test(last.u) && secOf(last.s)) {
      co.href = last.u;
      co.querySelector(".ct").textContent = String(T.carry).replace("{s}", secName(last.s));
      co.querySelector(".cs").textContent = T.carrySub + (last.l ? " · " + last.l : "");
      co.hidden = false;
    }
    const F = favs();
    const box = $("hWorlds");
    const chipsHtml = (a, cl) => a.length ? '<div class="'.concat(cl, '">').concat(a.map((c) => '<a class="chip'.concat(c.fav ? " fav" : "").concat(c.cls ? " " + c.cls : "", '" href="').concat(esc(c.u), '"').concat(c.fav ? ' title="'.concat(esc(T.favMark), '"') : "", ">").concat(c.fav ? STAR + " " : "").concat(c.d ? '<span class="tn">'.concat(esc(c.l), '</span><span class="td">').concat(esc(c.d), "</span>") : esc(c.l), "</a>")).join(""), "</div>") : "";
    SECS.forEach((s) => {
      const d = document.createElement("details");
      d.className = "world";
      d.id = "w-" + s.k;
      const stIn = s.k === "dance" && (typeof HD.STAGE_IN === "string" ? HD.STAGE_IN : (HD.STAGE_IN || {})[LV]) === "dance";
      const tag = s.k === "stage" && inApp ? T.tag_stageApp : T["tag_" + s.k] + (stIn ? " · " + secName("stage") : "");
      const desc = T["d_" + s.k] + (s.k === "stage" || stIn ? (stIn ? " " + T.d_stage : "") + " " + (inApp ? T.d_stageApp : T.d_stageWeb) : "");
      const f = F[s.k];
      let chips = s.c.map((c) => ({ l: label(c), d: c.d || "", u: c.u, fav: !!(f && f.u === c.u), cls: c.cls || "" }));
      if (f && f.u && !chips.some((c) => c.fav) && !(s.tours || []).some((c) => c.u === f.u)) chips.unshift({ l: f.l || T.favMark, u: f.u, fav: true });
      d.innerHTML = '<summary><span class="wt">'.concat(esc(secName(s.k)), '</span><span class="wg">').concat(esc(tag), "</span></summary>\n      <p>").concat(esc(desc), "</p>") + // (v7) the card's tour (the talk from its thinkers movement); (Martin 25 Dec) at the top of the card, above the thinkers
      (s.tour ? '<div class="tourrow"><a class="tourb" href="'.concat(esc(s.tour.u), '">').concat(esc(label(s.tour)), "</a></div>") : "") + "".concat(chipsHtml(chips.filter((c) => c.d), "chips tkg")).concat(chipsHtml(chips.filter((c) => !c.d), "chips")) + // (HOME-TOURS, Martin 27 Nov) the Flight's tours, each a starting point of its own under a small heading (Intermediate and up)
      (s.tours && s.tours.length ? '<h3 class="csub">'.concat(esc(s.toursH || "Tours"), "</h3>").concat(chipsHtml(s.tours.map((c) => ({ l: label(c), u: c.u, fav: !!(f && f.u === c.u), cls: "trc" })), "chips tours")) : "");
      d.addEventListener("toggle", () => {
        if (d.open) box.querySelectorAll("details.world[open]").forEach((x) => {
          if (x !== d) x.open = false;
        });
      });
      box.appendChild(d);
    });
    {
      const n = /* @__PURE__ */ new Date(), m = n.getMonth(), on = /[?&]xmas=1\b/.test(location.search) || m === 11 || m === 0 && n.getDate() <= 6;
      if (on && HD.XMAS && T.sec_xmas) {
        const d = document.createElement("details");
        d.className = "world xmas";
        d.id = "w-xmas";
        d.innerHTML = '<summary><span class="wt">✶ '.concat(esc(T.sec_xmas), '</span><span class="wg">').concat(esc(T.tag_xmas), "</span></summary>\n      <p>").concat(esc(T.d_xmas), '</p><div class="chips">').concat(HD.XMAS.map((c) => '<a class="chip" href="'.concat(esc(c.u), '">').concat(esc(label(c)), "</a>")).join(""), "</div>");
        d.addEventListener("toggle", () => {
          if (d.open) box.querySelectorAll("details.world[open]").forEach((x) => {
            if (x !== d) x.open = false;
          });
        });
        box.insertBefore(d, box.firstChild);
      }
    }
    {
      const it = document.querySelector("header.intro");
      if (it) {
        if (LS.get("mots.home.intro")) {
          it.hidden = true;
        } else {
          LS.set("mots.home.intro", "1");
          setTimeout(() => {
            it.style.transition = "opacity .8s,max-height .8s,margin .8s";
            it.style.maxHeight = it.offsetHeight + "px";
            it.style.overflow = "hidden";
            requestAnimationFrame(() => {
              it.style.opacity = "0";
              it.style.maxHeight = "0";
              it.style.margin = "0";
            });
            setTimeout(() => {
              it.hidden = true;
            }, 900);
          }, 2e4);
        }
      }
    }
    $("hCheck").onclick = (e) => {
      e.preventDefault();
      const C = window.MOTS_COMPAT;
      if (C && C.open) C.open();
      else location.href = "index.html?diag";
    };
    $("hSet").onclick = (e) => {
      e.preventDefault();
      if (window.MOTS && MOTS.settings && MOTS.settings.open) MOTS.settings.open($("hSet"));
      else settings();
    };
    $("hTour").onclick = (e) => {
      e.preventDefault();
      if (window.MOTS && MOTS.tour) MOTS.tour();
    };
    if (/^#tour$/i.test(location.hash)) {
      try {
        history.replaceState(null, "", location.pathname + location.search);
      } catch (e) {
      }
    }
  }
  const QR = { min: 0, eco: 1, std: 2, high: 3 };
  const qDefault = () => matchMedia("(hover:none)").matches || /Android|iPhone|iPad/i.test(navigator.userAgent) ? "eco" : (navigator.hardwareConcurrency || 4) < 4 ? "std" : "high";
  function settings() {
    var _a;
    let el = $("hSheet");
    if (el) {
      el.remove();
    }
    const Q = N.q, cap = LS.get("mots.qcap");
    let q = LS.get("mots.quality");
    if (!(q in QR)) q = qDefault();
    const au = () => LS.get("mots.quality.manual") !== "1", note = (k) => au() ? (Q.autoNote || "The app chooses for this device and lightens the sound if it falls behind. Now:") + " " + (Q[k] || k) + "." : Q.later;
    const L = window.MOTS && MOTS.lang;
    el = document.createElement("div");
    el.id = "hSheet";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-labelledby", "hSheetT");
    el.innerHTML = '<div class="sh"><h2 id="hSheetT">'.concat(esc(T.settings), "</h2>\n   <h3>").concat(esc(Q.q), '</h3><div class="qs x-expert" role="group" aria-label="').concat(esc(Q.q), '">').concat(["auto", "min", "eco", "std", "high"].map((k) => '<button type="button" data-q="'.concat(k, '"').concat(k === "auto" ? ' class="qa"' : "", ' aria-pressed="').concat(k === "auto" ? au() : !au() && k === q, '"').concat(k !== "auto" && cap && QR[k] > QR[cap] ? " disabled" : "", ">").concat(esc(Q[k] || (k === "auto" ? "Auto" : k)), "</button>")).join(""), '</div>\n   <p class="note" id="hSheetNote">').concat(esc(note(q)), "</p>\n   ").concat(L && L.list.length > 1 ? "<h3>".concat(esc(T.lang), '</h3><div class="langs">').concat(L.list.map(([c, n]) => '<a href="'.concat(esc(c === L.cur ? "#" : relLang(c)), '" lang="').concat(c, '" data-l="').concat(c, '"').concat(c === L.cur ? ' aria-current="true"' : "", ">").concat(esc(n), "</a>")).join(""), "</div>") : "", '\n   <button type="button" class="close">').concat(esc(T.close), "</button></div>");
    document.body.appendChild(el);
    const shut = () => {
      el.remove();
      document.removeEventListener("keydown", key);
      try {
        $("hSet").focus();
      } catch (e) {
      }
    };
    const key = (e) => {
      if (e.key === "Escape") shut();
    };
    document.addEventListener("keydown", key);
    el.addEventListener("click", (e) => {
      if (e.target === el) shut();
    });
    el.querySelector(".close").onclick = shut;
    el.querySelectorAll(".qs button").forEach((b) => b.onclick = () => {
      const k = b.dataset.q;
      if (k === "auto") {
        try {
          localStorage.removeItem("mots.quality.manual");
          localStorage.removeItem("mots.quality");
        } catch (e) {
        }
      } else {
        LS.set("mots.quality", k);
        LS.set("mots.quality.manual", "1");
      }
      el.querySelectorAll(".qs button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      const n = $("hSheetNote");
      if (n) n.textContent = note(k === "auto" ? cap && QR[qDefault()] > QR[cap] ? cap : qDefault() : k);
    });
    el.querySelectorAll(".langs a").forEach((a) => a.onclick = (e) => {
      const c = a.dataset.l;
      LS.set("mots.lang", c);
      if (c === (L && L.cur)) {
        e.preventDefault();
        shut();
      }
    });
    (_a = el.querySelector('.qs button[aria-pressed="true"]')) == null ? void 0 : _a.focus();
  }
  function relLang(c) {
    const inL = document.documentElement.lang !== "en";
    return (inL ? "../" : "") + (c === "en" ? "" : c + "/") + location.pathname.split("/").pop();
  }
  function shortcuts() {
    const F = favs(), ul = $("scList");
    SECS.filter((s) => s.k !== "stage").forEach((s) => {
      const f = F[s.k], u = f && f.u ? f.u : s.c[0].u;
      const li = document.createElement("li");
      li.className = "sc-row" + (f ? "" : " unset");
      li.innerHTML = '<div class="sc-top"><a class="sc-main" href="'.concat(esc(u), '"><b>').concat(f ? STAR + " " : "").concat(esc(secName(s.k)), "</b><span>").concat(esc(f ? f.l || T.favMark : T.sc_none), '</span></a>\n      <button type="button" class="sc-add" aria-expanded="false">').concat(esc(T.sc_add), '</button></div>\n      <div class="sc-how" hidden><p>').concat(esc(T.sc_how), '</p><div class="sc-acts"><a class="sc-btn" href="').concat(esc(u), '">').concat(esc(T.sc_openIt), ' →</a><button type="button" class="sc-btn sc-copy">').concat(esc(T.sc_copy), "</button></div><code>").concat(esc(new URL(u, location.href).href), "</code></div>");
      const add = li.querySelector(".sc-add"), how = li.querySelector(".sc-how");
      add.onclick = () => {
        const o = how.hidden;
        how.hidden = !o;
        add.setAttribute("aria-expanded", String(o));
      };
      li.querySelector(".sc-copy").onclick = async (e) => {
        const b = e.currentTarget, href = new URL(u, location.href).href;
        let ok = false;
        try {
          await navigator.clipboard.writeText(href);
          ok = true;
        } catch (x) {
          try {
            const r = document.createRange();
            r.selectNodeContents(li.querySelector("code"));
            const sel = getSelection();
            sel.removeAllRanges();
            sel.addRange(r);
            ok = document.execCommand("copy");
          } catch (y) {
          }
        }
        if (ok) {
          b.textContent = T.sc_copied;
          setTimeout(() => {
            b.textContent = T.sc_copy;
          }, 2200);
        }
      };
      ul.appendChild(li);
    });
  }
  if (PAGE === "home") home();
  else if (PAGE === "shortcuts") shortcuts();
})();
