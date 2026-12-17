/* Almanca Öğren — tek sayfalık uygulama (sunucu gerektirmez).
   İlerleme tarayıcının localStorage'ında saklanır. */
(function () {
  "use strict";

  /* ───────────── Yardımcılar ───────────── */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const today = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const addDays = (iso, n) => { const d = new Date(iso + "T12:00:00"); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
  const fmtDate = (iso) => new Date(iso).toLocaleDateString("tr-TR", { day: "numeric", month: "short" });

  const ICON = {
    speak: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
    back: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    slow: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/></svg>'
  };

  /* ───────────── Kurs verisi ───────────── */
  const LEVELS = window.COURSE.levels;
  const LESSONS = window.LESSONS || {};
  const UNITS = [];
  LEVELS.forEach((lv) => lv.units.forEach((u, i) => { u.level = lv.id; u.num = i + 1; u.ready = !!LESSONS[u.id]; UNITS.push(u); }));
  const unitById = (id) => UNITS.find((u) => u.id === id);
  const readyUnits = () => UNITS.filter((u) => u.ready);

  /* İsimlerden artikel çıkar: "der Tisch" → {art:"der", noun:"Tisch"} */
  function splitArticle(de) {
    const m = /^(der|die|das)\s+(.+)$/.exec(de);
    return m ? { art: m[1], noun: m[2] } : null;
  }
  function allVocab() {
    const out = [];
    readyUnits().forEach((u) => LESSONS[u.id].sections.forEach((s) => {
      if (s.type === "vocab") s.items.forEach((it) => out.push(Object.assign({ lesson: u.id }, it)));
    }));
    return out;
  }

  /* ───────────── Kayıt (localStorage) ───────────── */
  const KEY = "almanca-progress-v1";
  let memoryStore = null; // localStorage kapalıysa
  function blankState() {
    return { v: 1, lessons: {}, cards: {}, tests: [], days: [], settings: { theme: "system", rate: 0.9 } };
  }
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return blankState();
      return Object.assign(blankState(), JSON.parse(raw));
    } catch (e) { return memoryStore || blankState(); }
  }
  let S = load();
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { memoryStore = S; }
  }
  function markActive() {
    const t = today();
    if (!S.days.includes(t)) { S.days.push(t); S.days = S.days.slice(-400); save(); }
  }
  function streak() {
    let n = 0, d = today();
    if (!S.days.includes(d)) d = addDays(d, -1); // bugün henüz çalışmadıysa seri dünden sayılır
    while (S.days.includes(d)) { n++; d = addDays(d, -1); }
    return n;
  }
  const lessonState = (id) => S.lessons[id] || {};
  const isDone = (id) => (lessonState(id).best || 0) >= 70;

  /* ───────────── Ses ─────────────
     1. Önce hazır kayıt: audio-<seviye>.js dosyalarındaki doğal ses (Piper "Thorsten", CC0).
     2. Kayıt yoksa: tarayıcının Almanca sesi (Web Speech API), en iyi ses otomatik seçilir. */
  const audioKey = (text) => String(text).replace(/\s*\(.*?\)/g, "").replace(/\s+/g, " ").trim();
  /* Robotik "Eloquence" sesleri (iOS/macOS) ve efekt sesleri asla otomatik seçilmez. */
  const BAD_VOICE = /^(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox)\b/i;
  function voiceScore(v) {
    let s = 0;
    if (/premium|enhanced|geliştirilmiş|natural|neural|online|wavenet/i.test(v.name)) s += 100;
    if (/google/i.test(v.name)) s += 40;
    if (/\b(anna|helena|petra|markus|yannick|martin|katja|conrad|amala|killian|hedda|stefan|vicki|seraphina|florian)\b/i.test(v.name)) s += 30;
    if (/de[-_]DE/i.test(v.lang)) s += 10;
    if (BAD_VOICE.test(v.name)) s -= 500;
    return s;
  }
  const SILENT_MP3 = "data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//NwwAAAAAAAAAAAAEluZm8AAAAPAAAABgAAAykAWlpaWlpaWlpaWlpaWlpaWnt7e3t7e3t7e3t7e3t7e3t7nJycnJycnJycnJycnJycnL29vb29vb29vb29vb29vb293t7e3t7e3t7e3t7e3t7e3t7/////////////////////AAAAAExhdmM2MC4zMQAAAAAAAAAAAAAAACQCowAAAAAAAAMpso+sIAAAAAAAAAAAAAAAAAD/80DEAAAAA0gAAAAATEFNRTMuMTAwVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQsRbAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQMSkAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NCxKMAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NAxKQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/80LEowAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=";

  const SPEECH = {
    tts: "speechSynthesis" in window,
    voices: [],
    voice: null,
    el: null,
    btn: null,
    unlocked: false,
    packs: {}, // seviye → Promise
    init() {
      this.el = new Audio();
      this.el.preload = "auto";
      this.el.addEventListener("ended", () => this.setPlaying(null));
      this.el.addEventListener("error", () => this.setPlaying(null));
      if (this.tts) {
        const load = () => {
          this.voices = speechSynthesis.getVoices().filter((v) => /^de([-_]|$)/i.test(v.lang));
          this.pickVoice();
        };
        load();
        speechSynthesis.addEventListener?.("voiceschanged", load);
        setTimeout(load, 800); // Safari: voiceschanged her zaman gelmez
      }
      /* iPad/iPhone: ses ancak bir dokunuşla başlatılabilir. İlk dokunuşta sessizce "kilidi aç". */
      const unlock = () => {
        if (this.unlocked) return;
        this.unlocked = true;
        try { this.el.src = SILENT_MP3; const p = this.el.play(); if (p) p.catch(() => {}); } catch (e) {}
        if (this.tts) { try { const u = new SpeechSynthesisUtterance(" "); u.volume = 0; speechSynthesis.speak(u); } catch (e) {} }
      };
      ["pointerdown", "keydown", "touchend"].forEach((ev) => document.addEventListener(ev, unlock, { capture: true, passive: true }));
    },
    pickVoice() {
      const chosen = S.settings.voice && this.voices.find((v) => v.voiceURI === S.settings.voice);
      this.voice = chosen || this.voices.slice().sort((a, b) => voiceScore(b) - voiceScore(a))[0] || null;
    },
    /* Ses paketi: audio-a1.js gibi bir dosya, window.AUDIO_PACKS["A1"] = { "metin": "base64 mp3" } yazar. */
    loadPack(level) {
      if (!level) return Promise.resolve();
      const id = level.toLowerCase();
      if (!this.packs[id]) {
        this.packs[id] = new Promise((resolve) => {
          const s = document.createElement("script");
          s.src = "audio-" + id + ".js";
          s.async = true;
          s.onload = s.onerror = () => resolve();
          document.head.appendChild(s);
        });
      }
      return this.packs[id];
    },
    clip(text) {
      const packs = window.AUDIO_PACKS || {};
      const key = audioKey(text);
      for (const k in packs) if (packs[k][key]) return packs[k][key];
      return null;
    },
    hasRecordings() { return Object.keys(window.AUDIO_PACKS || {}).length > 0; },
    setPlaying(btn) {
      if (this.btn) this.btn.classList.remove("playing");
      this.btn = btn || null;
      if (this.btn) this.btn.classList.add("playing");
    },
    stop() {
      try { this.el.pause(); } catch (e) {}
      if (this.tts && (speechSynthesis.speaking || speechSynthesis.pending)) speechSynthesis.cancel();
      this.setPlaying(null);
    },
    rate(slow) {
      const r = { 0.7: 0.8, 0.9: 1, 1: 1.15 }[Number(S.settings.rate)] || 1;
      return slow ? Math.min(r, 0.75) : r;
    },
    speak(text, slow, btn) {
      const key = audioKey(text);
      if (!key) return;
      this.stop();
      const data = this.clip(key);
      if (data) {
        this.setPlaying(btn);
        this.el.src = "data:audio/mpeg;base64," + data;
        this.el.playbackRate = this.rate(slow);
        if ("preservesPitch" in this.el) this.el.preservesPitch = true;
        const p = this.el.play();
        if (p) p.catch(() => { this.setPlaying(null); this.speakTTS(key, slow, btn); });
        return;
      }
      this.speakTTS(key, slow, btn);
    },
    speakTTS(text, slow, btn) {
      if (!this.tts) { toast("Bu tarayıcı sesli okumayı desteklemiyor. Ayarlar sayfasına bak."); return; }
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "de-DE";
      if (this.voice) u.voice = this.voice;
      u.rate = (slow ? 0.65 : 0.9) * this.rate(false);
      u.onstart = () => this.setPlaying(btn);
      u.onend = () => this.setPlaying(null);
      u.onerror = (e) => {
        this.setPlaying(null);
        if (e.error !== "interrupted" && e.error !== "canceled") toast("Ses çalınamadı. Cihazın sessizde olmadığından emin ol.");
      };
      this.lastUtterance = u; // Safari: referans tutulmazsa konuşma yarıda kesilebilir
      // cancel() hemen ardından speak() bazı tarayıcılarda konuşmayı yutar: kısa bir ara ver.
      setTimeout(() => speechSynthesis.speak(u), 60);
    }
  };
  const speakBtn = (text, extra = "") => `<button type="button" class="speak ${extra}" data-say="${esc(text)}" aria-label="Dinle: ${esc(audioKey(text))}" title="Dinle">${ICON.speak}</button>`;

  /* ───────────── Toast ───────────── */
  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  /* ───────────── Cevap kontrolü ───────────── */
  const clean = (s) => String(s).trim().replace(/[.,!?;:"'„“»«¿¡]/g, "").replace(/\s+/g, " ");
  const fold = (s) => s.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss");
  /* Dönüş: {ok:boolean, note?:string} */
  function check(input, answers) {
    const a = clean(input);
    if (!a) return { ok: false };
    for (const ans of answers) {
      const b = clean(ans);
      if (a === b) return { ok: true };
    }
    for (const ans of answers) {
      const b = clean(ans);
      if (a.toLowerCase() === b.toLowerCase()) return { ok: true, note: "Büyük/küçük harfe dikkat: " + ans };
      if (fold(a) === fold(b)) return { ok: true, note: "Yazımı: " + ans + " (ä, ö, ü, ß harflerini kullanmaya çalış)" };
    }
    return { ok: false };
  }

  /* ───────────── Yönlendirme ───────────── */
  const routes = [
    [/^\/?$/, viewHome, "home"],
    [/^\/dersler(?:#\w+)?$/, viewRoadmap, "dersler"],
    [/^\/ders\/([\w-]+)$/, viewLesson, "dersler"],
    [/^\/ders\/([\w-]+)\/test$/, viewLessonQuiz, "dersler"],
    [/^\/gramer$/, viewGrammar, "gramer"],
    [/^\/testler$/, viewTests, "testler"],
    [/^\/test\/([\w-]+)$/, viewSpecialTest, "testler"],
    [/^\/kartlar$/, viewCards, "kartlar"],
    [/^\/ayarlar$/, viewSettings, "ayarlar"]
  ];
  let cleanup = null;
  function router() {
    const path = decodeURIComponent(location.hash.replace(/^#/, "")) || "/";
    if (cleanup) { cleanup(); cleanup = null; }
    SPEECH.stop();
    if (MENU.open) MENU.set(false, true);
    const main = $("#main");
    for (const [re, fn, nav] of routes) {
      const m = re.exec(path);
      if (m) {
        $$("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === nav));
        window.scrollTo(0, 0);
        fn(main, ...m.slice(1));
        main.focus({ preventScroll: true });
        return;
      }
    }
    main.innerHTML = `<div class="empty"><h2>Sayfa bulunamadı</h2><p>Aradığın sayfa yok ya da taşınmış.</p><a class="btn btn-primary" href="#/">Ana sayfaya dön</a></div>`;
  }

  /* ───────────── Öneriler ───────────── */
  function nextLesson() { return readyUnits().find((u) => !isDone(u.id)) || null; }
  function weakLesson() {
    return readyUnits()
      .filter((u) => lessonState(u.id).best != null && lessonState(u.id).best < 85)
      .sort((a, b) => lessonState(a.id).best - lessonState(b.id).best)[0] || null;
  }
  function cardDeck() {
    // Açılmış derslerin kelimeleri
    return allVocab().filter((v) => lessonState(v.lesson).opened);
  }
  function dueCards() {
    const t = today();
    return cardDeck().filter((v) => { const c = S.cards[v.de]; return !c || c.due <= t; });
  }
  function levelProgress(lv) {
    const total = lv.units.length;
    const done = lv.units.filter((u) => isDone(u.id)).length;
    return { total, done, pct: Math.round((done / total) * 100) };
  }

  /* ───────────── Ana sayfa ───────────── */
  function viewHome(main) {
    const next = nextLesson();
    const weak = weakLesson();
    const due = dueCards().length;
    const started = Object.keys(S.lessons).length > 0;
    const doneCount = UNITS.filter((u) => isDone(u.id)).length;
    const known = Object.values(S.cards).filter((c) => c.box >= 4).length;

    const lead = next
      ? `<section class="lead">
          <div class="label"><span class="mark">${started ? "Sıradaki ders" : "Buradan başla"}</span></div>
          <h1>${esc(next.tr)}</h1>
          <div class="de-title" lang="de">${esc(next.de)}</div>
          <a class="btn btn-primary" href="#/ders/${next.id}">${started ? "Derse devam et" : "Derse başla"} ${ICON.arrow}</a>
          <span class="meta num">${next.level} · Ünite ${next.num} · yaklaşık ${LESSONS[next.id].minutes} dakika</span>
        </section>`
      : `<section class="lead"><div class="label"><span class="mark">Tebrikler</span></div><h1>Hazır olan bütün dersleri bitirdin</h1>
          <p class="muted">Yeni dersler eklenene kadar testler ve kelime kartlarıyla tekrar yapabilirsin.</p></section>`;

    const tasks = [];
    if (due > 0) tasks.push(listRow("#/kartlar", `${due} kelime kartını tekrar et`, "Kısa ve düzenli tekrar kelimeleri kalıcı yapar.", "~" + Math.max(2, Math.ceil(due / 8)) + " dk"));
    if (weak && (!next || weak.id !== next.id)) tasks.push(listRow(`#/ders/${weak.id}/test`, `Pekiştir: ${weak.tr}`, `En iyi sonucun %${lessonState(weak.id).best}`, "Test"));
    tasks.push(listRow("#/test/artikel", "der, die, das?", "20 isimlik artikel antrenmanı", "~2 dk"));
    tasks.push(listRow("#/test/dinleme", "Dinleme antrenmanı", "10 cümleyi dinle ve yaz", "~5 dk"));

    main.innerHTML = `
      ${lead}
      <div class="split section">
        <section>
          <h2 class="section-title">Bugün için</h2>
          <ul class="list">${tasks.slice(0, 4).join("")}</ul>
        </section>
        <section>
          <h2 class="section-title">İlerleme</h2>
          <dl class="facts">
            <dt>${streak()}</dt><dd>gün üst üste çalıştın</dd>
            <dt>${doneCount}</dt><dd>ünite tamamlandı (toplam ${UNITS.length})</dd>
            <dt>${known}</dt><dd>kelimeyi iyi biliyorsun</dd>
          </dl>
          <ul class="levels section" style="margin-top:var(--s6)">
            ${LEVELS.map((lv) => {
              const p = levelProgress(lv);
              const ready = lv.units.filter((u) => u.ready).length;
              return `<li><span class="code" lang="de">${lv.id}</span><a href="#/dersler#${lv.id}">${esc(lv.title.split("· ")[1])}</a>
                <span class="count">${ready ? p.done + " / " + p.total : "hazırlanıyor"}</span>
                <div class="bar" aria-hidden="true"><span style="width:${p.pct}%"></span></div></li>`;
            }).join("")}
          </ul>
        </section>
      </div>`;
  }
  function listRow(href, title, sub, end, endClass = "") {
    return `<li><a class="list-row" href="${href}"><span class="main-text"><span class="title">${esc(title)}</span>${sub ? `<span class="sub">${esc(sub)}</span>` : ""}</span>${end ? `<span class="end ${endClass}">${esc(end)}</span>` : ""}<span class="arrow" aria-hidden="true">→</span></a></li>`;
  }

  /* ───────────── Ders haritası ───────────── */
  function viewRoadmap(main) {
    const next = nextLesson();
    main.innerHTML = `
      <div class="page-head">
        <h1>Dersler</h1>
        <p>Dersler sırayla ilerler; sıradaki ders sarıyla işaretli. İstediğin derse atlayabilirsin. Testinden en az %70 aldığın ders tamamlanmış sayılır.</p>
      </div>
      ${LEVELS.map((lv) => {
        const p = levelProgress(lv);
        return `<section class="level-block" id="lvl-${lv.id}">
          <div class="level-head"><h2><span class="code" lang="de">${lv.id}</span> · ${esc(lv.title.split("· ")[1])}</h2><span class="count">${p.done} / ${p.total} tamamlandı</span></div>
          <p class="level-desc">${esc(lv.desc)}</p>
          <ol class="toc">${lv.units.map((u) => tocRow(u, next)).join("")}</ol>
        </section>`;
      }).join("")}`;
    const anchor = location.hash.split("#")[2];
    if (anchor) { const el = document.getElementById("lvl-" + anchor); if (el) el.scrollIntoView(); }
  }
  function tocRow(u, next) {
    const st = lessonState(u.id);
    const done = isDone(u.id);
    const rec = next && next.id === u.id;
    if (!u.ready) {
      return `<li><div class="toc-row soon"><span class="n">${u.num}</span><span><span class="t">${esc(u.tr)}</span><span class="d" lang="de">${esc(u.de)}</span></span><span class="s">yakında</span></div></li>`;
    }
    const status = done ? `✓ %${st.best}` : rec ? `<span class="mark">sıradaki</span>` : st.best != null ? `%${st.best}` : "";
    return `<li><a class="toc-row ${done ? "done" : ""}" href="#/ders/${u.id}"><span class="n">${u.num}</span><span><span class="t">${esc(u.tr)}</span><span class="d" lang="de">${esc(u.de)}</span></span><span class="s">${status}</span></a></li>`;
  }

  /* ───────────── Ders sayfası ───────────── */
  function renderSection(s) {
    const title = s.title ? `<h2>${esc(s.title)}</h2>` : "";
    switch (s.type) {
      case "text":
        return `<div class="block">${title}<div class="prose">${s.html}</div></div>`;
      case "tip":
        return `<div class="block"><div class="callout tip"><h3>${esc(s.title || "İpucu")}</h3>${s.html}</div></div>`;
      case "mistake":
        return `<div class="block"><div class="callout mistake"><h3>${esc(s.title || "Sık yapılan hatalar")}</h3>${s.html}</div></div>`;
      case "table":
        return `<div class="block">${title}<div class="table-wrap"><table><thead><tr>${s.head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${s.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>${s.note ? `<p class="note">${s.note}</p>` : ""}</div>`;
      case "vocab":
        return `<div class="block">${title}<div class="vocab">${s.items.map(vocabItem).join("")}</div></div>`;
      case "examples":
        return `<div class="block">${title}<div class="examples">${s.items.map((e) => `<div class="example">${speakBtn(e.de)}<span><span class="de" lang="de">${esc(e.de)}</span><span class="tr">${esc(e.tr)}</span></span></div>`).join("")}</div></div>`;
      default:
        return "";
    }
  }
  function colorNoun(de) {
    const sp = splitArticle(de);
    return sp ? `<span class="g-${sp.art}">${sp.art}</span> ${esc(sp.noun)}` : esc(de);
  }
  function vocabItem(v) {
    const say = v.pl ? v.de + ". " + v.pl : v.de;
    return `<div class="vocab-item">${speakBtn(say)}<span><span class="de" lang="de">${colorNoun(v.de)}${v.pl ? ` <span class="pl">· ${esc(v.pl)}</span>` : ""}</span><span class="tr">${esc(v.tr)}</span></span></div>`;
  }

  function viewLesson(main, id) {
    const u = unitById(id);
    if (!u) return router404(main);
    if (!u.ready) {
      main.innerHTML = `<div class="narrow"><a class="back-link" href="#/dersler">${ICON.back} Dersler</a>
        <p class="muted num">${u.level} · Ünite ${u.num}</p><h1>${esc(u.tr)}</h1><p class="de" lang="de">${esc(u.de)}</p>
        <div class="empty"><p>Bu ders henüz hazırlanıyor.${u.sum ? " Konusu: " + esc(u.sum) : ""}</p><a class="btn btn-primary" href="#/dersler">Hazır derslere dön</a></div></div>`;
      return;
    }
    const L = LESSONS[id];
    S.lessons[id] = Object.assign({}, S.lessons[id], { opened: true, last: today() });
    SPEECH.loadPack(u.level);
    save(); markActive();
    const idx = UNITS.indexOf(u);
    const prev = UNITS[idx - 1], nxt = UNITS[idx + 1];
    main.innerHTML = `<article class="narrow">
      <a class="back-link" href="#/dersler">${ICON.back} Dersler</a>
      <header class="lesson-head">
        <div class="meta">${u.level} · Ünite ${u.num} · yaklaşık ${L.minutes} dakika${isDone(id) ? ` · <span class="ok">✓ tamamlandı, %${lessonState(id).best}</span>` : ""}</div>
        <h1>${esc(u.tr)}</h1>
        <div class="de-title" lang="de">${esc(u.de)}</div>
        <ul class="goals">${L.goals.map((g) => `<li>${esc(g)}</li>`).join("")}</ul>
      </header>
      <p class="intro">${L.intro}</p>
      ${L.sections.map(renderSection).join("")}
      ${L.summary ? `<section class="block recap"><h2>Kısaca</h2><ol>${L.summary.map((x) => `<li>${x}</li>`).join("")}</ol></section>` : ""}
      <div class="lesson-foot">
        <a class="btn btn-primary" href="#/ders/${id}/test">Alıştırmalara başla (${L.exercises.length} soru) ${ICON.arrow}</a>
        <span class="spacer"></span>
        ${prev ? `<a class="btn btn-ghost" href="#/ders/${prev.id}">${ICON.back} Önceki</a>` : ""}
        ${nxt && nxt.ready ? `<a class="btn btn-ghost" href="#/ders/${nxt.id}">Sonraki ${ICON.arrow}</a>` : ""}
      </div>
    </article>`;
  }
  function router404(main) { main.innerHTML = `<div class="empty"><h2>Ders bulunamadı</h2><a class="btn btn-primary" href="#/dersler">Derslere dön</a></div>`; }

  /* ───────────── Quiz motoru ───────────── */
  const TYPE_LABEL = { mc: "Doğru cevabı seç", fill: "Boşluğu doldur", order: "Cümleyi kur", listen: "Dinle ve yaz", art: "Artikeli seç" };

  function runQuiz(main, opts) {
    const items = opts.items;
    let i = 0, score = 0;
    const wrong = [];

    function header() {
      return `<a class="back-link" href="${opts.backHref}">${ICON.back} ${esc(opts.backLabel)}</a>
        <div class="quiz-top"><div class="bar"><span style="width:${(i / items.length) * 100}%"></span></div><span class="quiz-count">${i + 1} / ${items.length}</span></div>`;
    }

    const onKey = (e) => {
      if (e.target.matches("input, textarea, select") || e.metaKey || e.ctrlKey || e.altKey) return;
      const n = Number(e.key);
      if (n >= 1 && n <= 9) {
        const btns = $$(".option:not([disabled]), .art-btn:not([disabled])");
        if (btns[n - 1]) { e.preventDefault(); btns[n - 1].click(); }
      }
    };
    document.addEventListener("keydown", onKey);
    cleanup = () => document.removeEventListener("keydown", onKey);

    function show() {
      if (i >= items.length) return finish();
      const q = items[i];
      let body = "";
      if (q.t === "mc") {
        body = `<div class="q-text">${esc(q.q)}</div><div class="options">${q.o.map((o, k) => `<button type="button" class="option" data-k="${k}">${esc(o)}</button>`).join("")}</div>
          <p class="kbd-hint">Klavyeyle: ${q.o.map((_, k) => `<kbd>${k + 1}</kbd>`).join(" ")}</p>`;
      } else if (q.t === "fill") {
        const parts = q.q.split("___");
        body = `<div class="fill-line" lang="de">${esc(parts[0])}<input class="input inline" lang="de" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Cevap">${esc(parts[1] || "")}</div>
          ${q.h ? `<div class="q-hint">${esc(q.h)}</div>` : ""}${umlautBar()}`;
      } else if (q.t === "order") {
        const words = shuffle(q.w);
        if (words.join(" ") === q.w.join(" ") && q.w.length > 1) words.reverse();
        body = `<div class="q-text">${esc(q.tr)}</div><div class="q-hint">Kelimelere dokunarak Almanca cümleyi kur.</div>
          <div class="answer-line" lang="de" id="line" aria-label="Kurduğun cümle"></div>
          <div class="chips" id="pool">${words.map((w, k) => `<button type="button" class="chip" lang="de" data-w="${esc(w)}" data-id="${k}">${esc(w)}</button>`).join("")}</div>`;
      } else if (q.t === "listen") {
        body = `<div class="q-text">${esc(q.p || "Duyduğunu yaz.")}</div>
          <div class="listen-box">${speakBtn(q.de, "lg")}<button type="button" class="btn btn-ghost" data-slow="${esc(q.de)}">${ICON.slow} Yavaş dinle</button></div>
          <input class="input" lang="de" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Cevap" placeholder="Buraya yaz…">${umlautBar()}`;
      } else if (q.t === "art") {
        body = `<div class="art-noun" lang="de">${esc(q.n)}</div><div class="q-hint">${esc(q.tr)}</div>
          <div class="art-buttons">${["der", "die", "das"].map((a) => `<button type="button" class="art-btn ${a}" data-art="${a}" lang="de">${a}</button>`).join("")}</div>
          <p class="kbd-hint">Klavyeyle: <kbd>1</kbd> der · <kbd>2</kbd> die · <kbd>3</kbd> das</p>`;
      }
      const needsCheck = q.t === "fill" || q.t === "listen" || q.t === "order";
      main.innerHTML = `<div class="narrow">${header()}
        <div class="q-type">${TYPE_LABEL[q.t]}</div>
        ${body}
        <div id="fb" aria-live="polite"></div>
        <div class="quiz-actions">${needsCheck ? `<button type="button" class="btn btn-primary" id="check">Kontrol et</button><button type="button" class="btn btn-ghost" id="skip">Bilmiyorum</button>` : ""}</div>
      </div>`;
      bind(q);
      if (q.t === "listen") setTimeout(() => SPEECH.speak(q.de, false, $(".speak.lg")), 250);
      const inp = $("#ans");
      if (inp && window.matchMedia("(pointer:fine)").matches) inp.focus();
    }

    function umlautBar() {
      return `<div class="umlauts" aria-label="Özel harfler">${["ä", "ö", "ü", "ß", "Ä", "Ö", "Ü"].map((c) => `<button type="button" data-ins="${c}" tabindex="-1">${c}</button>`).join("")}</div>`;
    }

    function bind(q) {
      let answered = false;
      const done = (ok, correctText, note) => {
        if (answered) return; answered = true;
        if (ok) score++; else wrong.push({ q, correct: correctText });
        const fb = $("#fb");
        fb.innerHTML = `<div class="feedback ${ok ? "ok" : "bad"}">
          <strong class="${ok ? "ok-t" : "bad-t"}">${ok ? "✓ Doğru!" : "✗ Yanlış"}</strong>
          ${!ok && correctText ? `Doğru cevap: <b lang="de">${esc(correctText)}</b><br>` : ""}
          ${note ? esc(note) + "<br>" : ""}
          ${q.ex ? `<span class="muted">${esc(q.ex)}</span>` : ""}
          ${q.t === "order" || q.t === "listen" ? `<span class="muted">${esc(q.tr || "")}</span>` : ""}
        </div>`;
        const actions = $(".quiz-actions");
        actions.innerHTML = `<button type="button" class="btn btn-primary" id="next">${i + 1 < items.length ? "Devam et" : "Sonucu gör"} ${ICON.arrow}</button>`;
        $("#next").focus();
        $("#next").onclick = () => { i++; show(); };
        if (q.t === "order") SPEECH.speak(correctText);
      };

      if (q.t === "mc") {
        $$(".option").forEach((b) => b.onclick = () => {
          const k = Number(b.dataset.k);
          $$(".option").forEach((x) => { x.disabled = true; if (Number(x.dataset.k) === q.a) x.classList.add("correct"); });
          if (k !== q.a) b.classList.add("wrong");
          done(k === q.a, q.o[q.a]);
        });
      }
      if (q.t === "art") {
        $$(".art-btn").forEach((b) => b.onclick = () => {
          const ok = b.dataset.art === q.a;
          $$(".art-btn").forEach((x) => { x.disabled = true; if (x.dataset.art === q.a) x.classList.add("picked", "right-pick"); });
          if (!ok) b.classList.add("picked", "wrong-pick");
          done(ok, q.a + " " + q.n);
          SPEECH.speak(q.a + " " + q.n);
        });
      }
      if (q.t === "fill" || q.t === "listen") {
        const inp = $("#ans");
        const answers = q.t === "listen" ? (q.a || [q.de]) : q.a;
        const submit = () => {
          if (answered) return;
          if (!inp.value.trim()) { inp.focus(); return; }
          const r = check(inp.value, answers);
          inp.classList.add(r.ok ? "correct" : "wrong");
          inp.readOnly = true;
          done(r.ok, answers[0], r.note);
        };
        $("#check").onclick = submit;
        inp.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); answered ? $("#next").click() : submit(); } });
        $$("[data-ins]").forEach((b) => b.onclick = () => {
          const s = inp.selectionStart ?? inp.value.length, e = inp.selectionEnd ?? inp.value.length;
          inp.value = inp.value.slice(0, s) + b.dataset.ins + inp.value.slice(e);
          inp.focus(); inp.setSelectionRange(s + 1, s + 1);
        });
        $("#skip").onclick = () => { inp.readOnly = true; inp.classList.add("wrong"); done(false, answers[0]); };
      }
      if (q.t === "order") {
        const line = $("#line"), pool = $("#pool");
        const move = (chip) => {
          if (answered) return;
          (chip.parentElement === pool ? line : pool).appendChild(chip);
        };
        [line, pool].forEach((el) => el.addEventListener("click", (e) => { const c = e.target.closest(".chip"); if (c) move(c); }));
        $("#check").onclick = () => {
          if (answered) return;
          const built = $$(".chip", line).map((c) => c.dataset.w).join(" ");
          if (!built) return toast("Önce kelimelere dokunarak cümleyi kur.");
          const r = check(built, q.a);
          line.classList.add(r.ok ? "correct" : "wrong");
          done(r.ok, q.a[0] + ((q.tr || "").trim().endsWith("?") ? "?" : "."), r.note);
        };
        $("#skip").onclick = () => { if (answered) return; line.classList.add("wrong"); done(false, q.a[0] + ((q.tr || "").trim().endsWith("?") ? "?" : ".")); };
      }
    }

    function finish() {
      const pct = Math.round((score / items.length) * 100);
      if (opts.onFinish) opts.onFinish(pct, score, items.length);
      markActive();
      const msg = pct >= 90 ? "Harika! Bu konuya hâkimsin." : pct >= 70 ? "Güzel! Ders tamamlandı sayılır." : pct >= 50 ? "Fena değil. Dersi bir kez daha okuyup tekrar dene." : "Bu konuyu tekrar etmekte fayda var. Acele etme!";
      main.innerHTML = `<div class="narrow"><div class="result">
        <p class="muted">${esc(opts.title)}</p>
        <div class="score">%${pct}</div>
        <p class="muted">${score} / ${items.length} doğru · ${msg}</p>
        <div class="actions">
          <button type="button" class="btn" id="again">Tekrar dene</button>
          ${opts.nextHref ? `<a class="btn btn-primary" href="${opts.nextHref}">${esc(opts.nextLabel)} ${ICON.arrow}</a>` : ""}
        </div>
        ${wrong.length ? `<div class="review-list"><h2 class="section-title">Gözden geçir</h2>${wrong.map((w) => `<div class="review-item">${esc(questionText(w.q))} → <b lang="de">${esc(w.correct)}</b></div>`).join("")}</div>` : ""}
      </div></div>`;
      $("#again").onclick = () => { i = 0; score = 0; wrong.length = 0; const sh = shuffle(items); items.length = 0; items.push(...sh); show(); };
    }

    show();
  }
  function questionText(q) {
    if (q.t === "mc") return q.q;
    if (q.t === "fill") return q.q;
    if (q.t === "order") return q.tr;
    if (q.t === "listen") return "Dinleme (" + (q.tr || "") + ")";
    if (q.t === "art") return q.n + " (" + q.tr + ")";
    return "";
  }

  /* Ses paketlerini yükle, sonra çiz (kullanıcı bu arada başka sayfaya geçtiyse çizme). */
  function withPacks(levels, fn) {
    const h = location.hash;
    Promise.all([...new Set(levels)].map((l) => SPEECH.loadPack(l))).then(() => { if (location.hash === h) fn(); });
  }
  const readyLevels = () => [...new Set(readyUnits().map((u) => u.level))];

  function viewLessonQuiz(main, id) {
    const u = unitById(id);
    if (!u || !u.ready) return router404(main);
    const L = LESSONS[id];
    const idx = UNITS.indexOf(u);
    const nxt = UNITS.slice(idx + 1).find((x) => x.ready);
    withPacks([u.level], () => runQuiz(main, {
      title: u.tr,
      items: L.exercises.slice(),
      backHref: "#/ders/" + id,
      backLabel: "Derse dön",
      nextHref: nxt ? "#/ders/" + nxt.id : "#/dersler",
      nextLabel: nxt ? "Sonraki ders" : "Derslere dön",
      onFinish(pct) {
        const st = Object.assign({ opened: true }, S.lessons[id]);
        st.best = Math.max(st.best || 0, pct);
        st.last = today();
        S.lessons[id] = st;
        S.tests.unshift({ name: u.level + " · " + u.tr, pct, date: new Date().toISOString() });
        S.tests = S.tests.slice(0, 50);
        save();
      }
    }));
  }

  /* ───────────── Gramer ───────────── */
  function viewGrammar(main) {
    const groups = LEVELS.map((lv) => {
      const items = [];
      lv.units.filter((u) => u.ready).forEach((u) => LESSONS[u.id].sections.forEach((s) => { if (s.grammar) items.push({ u, s }); }));
      return { lv, items };
    });
    main.innerHTML = `<div class="narrow">
      <div class="page-head"><h1>Gramer</h1><p>Derslerdeki bütün gramer kuralları tek yerde. Bir konuyu hızlıca hatırlamak için kullan.</p></div>
      <input class="input search" id="gsearch" type="search" placeholder="Ara: artikel, sein, soru…" aria-label="Gramer konularında ara">
      <div id="glist">
      ${groups.map(({ lv, items }) => `<section class="g-level">
        <h2 class="list-head">${esc(lv.title)}</h2>
        ${items.length ? items.map(({ u, s }) => `<details class="g-item" data-search="${esc((s.title + " " + u.tr + " " + u.de).toLowerCase())}">
            <summary><span>${esc(s.title)} <span class="g-src">· ${esc(u.tr)}</span></span></summary>
            <div class="g-body">${renderSection(Object.assign({}, s, { title: "" }))}<p class="g-src" style="margin-top:var(--s3)">Bu kural <a href="#/ders/${u.id}">${esc(u.tr)}</a> dersinden.</p></div>
          </details>`).join("") : `<p class="muted">Bu seviyenin gramer konuları dersler eklendikçe burada görünecek.</p>`}
      </section>`).join("")}
      </div></div>`;
    const inp = $("#gsearch");
    inp.addEventListener("input", () => {
      const q = inp.value.trim().toLowerCase();
      $$(".g-item").forEach((d) => { const hit = !q || d.dataset.search.includes(q) || d.textContent.toLowerCase().includes(q); d.hidden = !hit; if (q && hit) d.open = true; });
    });
  }

  /* ───────────── Testler ───────────── */
  function allExercises() {
    const out = [];
    readyUnits().forEach((u) => LESSONS[u.id].exercises.forEach((e) => out.push(e)));
    return out;
  }
  function articleItems() {
    const seen = new Set(), out = [];
    allVocab().forEach((v) => {
      const sp = splitArticle(v.de);
      if (sp && !seen.has(sp.noun)) { seen.add(sp.noun); out.push({ t: "art", n: sp.noun, a: sp.art, tr: v.tr }); }
    });
    readyUnits().forEach((u) => LESSONS[u.id].exercises.forEach((e) => { if (e.t === "art" && !seen.has(e.n)) { seen.add(e.n); out.push(e); } }));
    return out;
  }
  function listenItems() {
    const out = [];
    readyUnits().forEach((u) => {
      const L = LESSONS[u.id];
      L.exercises.forEach((e) => { if (e.t === "listen") out.push(e); });
      L.sections.forEach((s) => { if (s.type === "examples") s.items.forEach((x) => out.push({ t: "listen", de: x.de, tr: x.tr, p: "Duyduğun cümleyi yaz." })); });
    });
    return out;
  }
  const SPECIAL = {
    artikel: { title: "Artikel antrenmanı", desc: "Rastgele 20 isim: der, die ya da das?", make: () => shuffle(articleItems()).slice(0, 20) },
    karisik: { title: "Karışık tekrar testi", desc: "Hazır olan bütün derslerden 15 rastgele soru.", make: () => shuffle(allExercises()).slice(0, 15) },
    dinleme: { title: "Dinleme antrenmanı", desc: "10 cümleyi dinle ve yaz. Kulağını Almanca'ya alıştır.", make: () => shuffle(listenItems()).slice(0, 10) }
  };

  function viewTests(main) {
    main.innerHTML = `
      <div class="page-head"><h1>Testler</h1><p>Her dersin kendi testi var. Antrenmanlar ise hazır olan bütün derslerden soru seçer.</p></div>
      <div class="split">
        <section>
          <h2 class="section-title">Ders testleri</h2>
          <ul class="list">${readyUnits().map((u) => {
            const st = lessonState(u.id);
            const end = st.best != null ? (isDone(u.id) ? "✓ %" : "%") + st.best : LESSONS[u.id].exercises.length + " soru";
            return listRow(`#/ders/${u.id}/test`, u.num + ". " + u.tr, u.level + " · " + u.de, end, isDone(u.id) ? "ok" : "");
          }).join("")}</ul>
        </section>
        <section>
          <h2 class="section-title">Antrenmanlar</h2>
          <ul class="list">${Object.entries(SPECIAL).map(([k, t]) => listRow("#/test/" + k, t.title, t.desc, "")).join("")}</ul>
          <h2 class="section-title section">Son sonuçlar</h2>
          ${S.tests.length
            ? `<ul class="list">${S.tests.slice(0, 8).map((t) => `<li><div class="list-row"><span class="main-text"><span class="title" style="font-weight:500">${esc(t.name)}</span><span class="sub">${fmtDate(t.date)}</span></span><span class="end ${t.pct >= 70 ? "ok" : ""}">%${t.pct}</span></div></li>`).join("")}</ul>`
            : `<p class="muted">Henüz test çözmedin. Sonuçların burada listelenecek.</p>`}
        </section>
      </div>`;
  }
  function viewSpecialTest(main, key) {
    const t = SPECIAL[key];
    if (!t) return router404(main);
    withPacks(readyLevels(), () => runQuiz(main, {
      title: t.title, items: t.make(), backHref: "#/testler", backLabel: "Testler",
      nextHref: "#/testler", nextLabel: "Testlere dön",
      onFinish(pct) { S.tests.unshift({ name: t.title, pct, date: new Date().toISOString() }); S.tests = S.tests.slice(0, 50); save(); }
    }));
  }

  /* ───────────── Kelime kartları (Leitner sistemi) ───────────── */
  const INTERVALS = [0, 1, 3, 7, 16, 35]; // kutu → gün
  function viewCards(main) {
    const deck = cardDeck();
    if (!deck.length) {
      main.innerHTML = `<div class="narrow"><div class="page-head"><h1>Kelime kartları</h1></div>
        <div class="empty"><h2>Henüz kartın yok</h2><p>Bir dersi açtığında o dersin kelimeleri buraya kendiliğinden eklenir.</p><a class="btn btn-primary" href="#/ders/${readyUnits()[0].id}">İlk derse git</a></div></div>`;
      return;
    }
    let queue = shuffle(dueCards());
    let dir = S.settings.cardDir || "de"; // de: Almanca → Türkçe, tr: Türkçe → Almanca
    let reviewed = 0;

    function draw() {
      const box = [1, 2, 3, 4, 5].map((b) => deck.filter((v) => (S.cards[v.de]?.box || 1) === b).length);
      const head = `<div class="page-head"><h1>Kelime kartları</h1><p>Bildiğin kartlar daha seyrek, bilmediklerin daha sık karşına çıkar. Kartı çevirmek için üstüne dokun.</p></div>
        <div class="row" style="margin-bottom:16px">
          <div class="seg" role="group" aria-label="Kart yönü">
            <button type="button" data-dir="de" aria-pressed="${dir === "de"}">Almanca → Türkçe</button>
            <button type="button" data-dir="tr" aria-pressed="${dir === "tr"}">Türkçe → Almanca</button>
          </div><span class="spacer"></span><span class="muted" style="font-size:14px">${deck.length} kart · ${queue.length} tekrar bekliyor</span>
        </div>`;
      if (!queue.length) {
        main.innerHTML = `<div class="narrow">${head}<div class="empty"><h2>${reviewed ? "Bugünlük bu kadar!" : "Şu an tekrar edilecek kart yok"}</h2>
          <p>${reviewed ? reviewed + " kart tekrar ettin. " : ""}Sonraki kartlar zamanı gelince burada olacak.</p>
          <div class="row"><button type="button" class="btn" id="extra">Yine de tekrar et</button><a class="btn btn-primary" href="#/dersler">Yeni ders aç</a></div></div>
          <div class="section"><h2 class="section-title">Kutulara göre dağılım</h2><div class="box-grid">${box.map((n, k) => `<div><b>${n}</b><span>Kutu ${k + 1}</span></div>`).join("")}</div><p class="muted" style="font-size:var(--t-sm);margin-top:var(--s3)">Kutu 1: her gün · Kutu 5: ayda bir. Bildiğin kart bir sonraki kutuya geçer.</p></div></div>`;
        $("#extra").onclick = () => { queue = shuffle(deck).slice(0, 20); draw(); };
        bindDir();
        return;
      }
      const v = queue[0];
      const front = dir === "de" ? `<span class="big" lang="de">${colorNoun(v.de)}</span>` : `<span class="big">${esc(v.tr)}</span>`;
      const back = dir === "de" ? esc(v.tr) : `<span lang="de">${colorNoun(v.de)}</span>`;
      main.innerHTML = `<div class="narrow">${head}
        <div><button type="button" class="flash-card" id="flip" aria-label="Kartı çevir">
          ${front}
          <span class="back" id="back" hidden>${back}${v.pl ? `<br><small>Çoğul: ${esc(v.pl)}</small>` : ""}</span>
          <small id="tap">Cevabı görmek için dokun (boşluk tuşu)</small>
        </button></div>
        <div class="row" style="justify-content:center;margin-bottom:16px">${speakBtn(v.pl ? v.de + ". " + v.pl : v.de)}</div>
        <div class="flash-actions" id="rate" hidden>
          <button type="button" class="btn" data-r="0">Bilemedim<small>yarın tekrar</small></button>
          <button type="button" class="btn" data-r="1">Zorlandım<small>aynı kutu</small></button>
          <button type="button" class="btn btn-primary" data-r="2">Bildim<small>sonraki kutu</small></button>
        </div></div>`;
      if (dir === "de") SPEECH.speak(v.de);
      $("#flip").onclick = () => {
        $("#back").hidden = false; $("#tap").hidden = true; $("#rate").hidden = false;
        if (dir === "tr") SPEECH.speak(v.de);
      };
      $$("#rate [data-r]").forEach((b) => b.onclick = () => {
        const r = Number(b.dataset.r);
        const c = S.cards[v.de] || { box: 1 };
        c.box = r === 0 ? 1 : r === 1 ? c.box : Math.min(5, c.box + 1);
        c.due = addDays(today(), r === 0 ? 1 : INTERVALS[c.box]);
        S.cards[v.de] = c; save(); markActive();
        queue.shift(); reviewed++;
        draw();
      });
      bindDir();
    }
    function bindDir() {
      $$("[data-dir]").forEach((b) => b.onclick = () => { dir = b.dataset.dir; S.settings.cardDir = dir; save(); draw(); });
    }
    const onKey = (e) => {
      if (e.target.matches("input, textarea")) return;
      const rate = $("#rate");
      if (e.key === " " && $("#flip") && rate && rate.hidden) { e.preventDefault(); $("#flip").click(); }
      else if (rate && !rate.hidden && ["1", "2", "3"].includes(e.key)) $(`#rate [data-r="${Number(e.key) - 1}"]`).click();
    };
    document.addEventListener("keydown", onKey);
    cleanup = () => document.removeEventListener("keydown", onKey);
    withPacks(deck.map((v) => unitById(v.lesson).level), draw);
  }

  /* ───────────── Ayarlar ───────────── */
  function applyTheme() {
    const t = S.settings.theme;
    if (t === "system") delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = t;
  }
  function sanitizeImport(d) {
    const s = blankState();
    const num = (x) => (Number.isFinite(Number(x)) ? Math.max(0, Math.min(100, Math.round(Number(x)))) : 0);
    const isDate = (x) => typeof x === "string" && /^\d{4}-\d{2}-\d{2}/.test(x);
    Object.entries(d.lessons || {}).forEach(([id, v]) => {
      if (!unitById(id) || !v || typeof v !== "object") return;
      s.lessons[id] = { opened: !!v.opened, last: isDate(v.last) ? v.last.slice(0, 10) : today() };
      if (v.best != null) s.lessons[id].best = num(v.best);
    });
    Object.entries(d.cards || {}).forEach(([k, v]) => {
      if (v && typeof v === "object") s.cards[String(k)] = { box: Math.min(5, Math.max(1, Math.round(Number(v.box) || 1))), due: isDate(v.due) ? v.due.slice(0, 10) : today() };
    });
    (Array.isArray(d.tests) ? d.tests : []).slice(0, 50).forEach((t) => {
      if (t && isDate(t.date)) s.tests.push({ name: String(t.name || ""), pct: num(t.pct), date: t.date });
    });
    s.days = (Array.isArray(d.days) ? d.days : []).filter(isDate).map((x) => x.slice(0, 10)).slice(-400);
    const st = d.settings || {};
    if (["system", "light", "dark"].includes(st.theme)) s.settings.theme = st.theme;
    if ([0.7, 0.9, 1].includes(Number(st.rate))) s.settings.rate = Number(st.rate);
    if (["de", "tr"].includes(st.cardDir)) s.settings.cardDir = st.cardDir;
    if (typeof st.voice === "string" && st.voice.length < 300) s.settings.voice = st.voice;
    return s;
  }
  function viewSettings(main) {
    if (!viewSettings.packed) { viewSettings.packed = true; SPEECH.loadPack(LEVELS[0].id).then(() => { if (location.hash === "#/ayarlar") viewSettings(main); }); }
    const th = S.settings.theme;
    main.innerHTML = `<div class="narrow">
      <div class="page-head"><h1>Ayarlar</h1><p>İlerlemen bu cihazdaki tarayıcıda saklanır. Başka bir cihaza geçmek için dışa aktar / içe aktar kullan.</p></div>
      <div class="settings">
        <div class="setting"><div class="label"><b>Tema</b><small>Açık, koyu ya da cihaz ayarı</small></div>
          <div class="seg" role="group" aria-label="Tema">${[["system", "Sistem"], ["light", "Açık"], ["dark", "Koyu"]].map(([k, l]) => `<button type="button" data-theme-set="${k}" aria-pressed="${th === k}">${l}</button>`).join("")}</div></div>
        <div class="setting"><div class="label"><b>Ses</b><small>${SPEECH.hasRecordings() ? "Doğal ses kayıtları kullanılıyor. Kaydı olmayan metinlerde tarayıcının sesi devreye girer." : "Tarayıcının Almanca sesi kullanılıyor."}</small></div>
          ${speakBtn("Guten Tag! Wie geht es Ihnen?")}</div>
        <div class="setting"><div class="label"><b>Okuma hızı</b><small>Kayıtlar ve tarayıcı sesi için</small></div>
          <div class="seg" role="group" aria-label="Okuma hızı">${[[0.7, "Yavaş"], [0.9, "Normal"], [1, "Hızlı"]].map(([k, l]) => `<button type="button" data-rate="${k}" aria-pressed="${Number(S.settings.rate) === k}">${l}</button>`).join("")}</div></div>
        <div class="setting"><div class="label"><label for="voiceSel"><b>Tarayıcı sesi</b></label><small>${SPEECH.tts ? (SPEECH.voices.length ? SPEECH.voices.length + " Almanca ses bulundu." : "Bu cihazda Almanca ses bulunamadı.") : "Bu tarayıcı sesli okumayı desteklemiyor."}</small></div>
          ${SPEECH.voices.length ? `<select id="voiceSel" class="input select">
            <option value="">Otomatik (en iyisi seçilir)</option>
            ${SPEECH.voices.slice().sort((a, b) => voiceScore(b) - voiceScore(a)).map((v) => `<option value="${esc(v.voiceURI)}" ${S.settings.voice === v.voiceURI ? "selected" : ""}>${esc(v.name)}${BAD_VOICE.test(v.name) ? " (robotik)" : ""}</option>`).join("")}
          </select>
          <button type="button" class="btn" id="voiceTest">Tarayıcı sesini dene</button>` : ""}</div>
        <details class="help">
          <summary>Ses gelmiyor ya da kötü geliyor mu?</summary>
          <ul>
            <li><b>iPad / iPhone:</b> Yan taraftaki sessiz anahtarını kapat ve ses düzeyini aç.</li>
            <li><b>Daha iyi tarayıcı sesi (iPad / iPhone):</b> Ayarlar → Erişilebilirlik → Seslendirilen İçerik → Sesler → Almanca. Adında "Geliştirilmiş" ya da "Premium" geçen bir sesi (ör. Anna) indir, sonra yukarıdan seç.</li>
            <li><b>Bilgisayar:</b> En doğal tarayıcı sesleri Microsoft Edge'de ("Natural" adlı sesler) ve Chrome'da ("Google Deutsch") bulunur.</li>
          </ul>
        </details>
        <div class="setting"><div class="label"><b>İlerlemeyi dışa aktar</b><small>Yedek dosyası indir</small></div><button type="button" class="btn" id="export">Dosyayı indir</button></div>
        <div class="setting"><div class="label"><b>İlerlemeyi içe aktar</b><small>Daha önce indirdiğin dosyayı yükle</small></div>
          <label class="btn" for="importFile">Dosya seç</label><input id="importFile" type="file" accept="application/json,.json" hidden></div>
        <div class="setting"><div class="label"><b>İlerlemeyi sıfırla</b><small>Bütün sonuçlar ve kartlar silinir</small></div><button type="button" class="btn btn-danger" id="reset">İlerlemeyi sıfırla</button></div>
      </div>
      <p class="muted" style="font-size:14px;margin-top:20px">Sesli okuma için tarayıcının Almanca sesi kullanılır. Ses gelmiyorsa telefonunda/bilgisayarında Almanca konuşma sesi yüklü olduğundan emin ol. En iyi sonuç Chrome ve Safari'de alınır.</p>
    </div>`;
    $$("[data-theme-set]").forEach((b) => b.onclick = () => { S.settings.theme = b.dataset.themeSet; save(); applyTheme(); viewSettings(main); });
    $$("[data-rate]").forEach((b) => b.onclick = () => { S.settings.rate = Number(b.dataset.rate); save(); viewSettings(main); SPEECH.speak("Guten Tag!"); });
    const vs = $("#voiceSel");
    if (vs) {
      vs.onchange = () => { S.settings.voice = vs.value || undefined; save(); SPEECH.pickVoice(); SPEECH.speakTTS("Guten Tag! Wie geht es Ihnen?"); };
      $("#voiceTest").onclick = () => SPEECH.speakTTS("Guten Tag! Wie geht es Ihnen?");
    }
    $("#export").onclick = () => {
      const blob = new Blob([JSON.stringify(S, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "almanca-ilerleme-" + today() + ".json";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      toast("Yedek dosyası indirildi.");
    };
    $("#importFile").onchange = (e) => {
      const f = e.target.files[0];
      if (!f) return;
      f.text().then((txt) => {
        const data = JSON.parse(txt);
        if (!data || data.v !== 1 || typeof data.lessons !== "object") throw new Error("format");
        S = sanitizeImport(data); save(); applyTheme();
        toast("İlerleme yüklendi.");
        viewSettings(main);
      }).catch(() => toast("Bu dosya okunamadı. Bu siteden indirilen bir yedek dosyası seç."));
    };
    $("#reset").onclick = () => {
      if (confirm("Bütün ilerlemen (ders sonuçları, kartlar, seri) silinecek. Emin misin?")) {
        const settings = S.settings; S = blankState(); S.settings = settings; save();
        toast("İlerleme sıfırlandı.");
      }
    };
  }

  /* Sitede seslendirilebilen bütün metinler, seviyeye göre. Ses dosyalarını üretmek için kullanılır. */
  window.__speechTexts = function () {
    const out = {};
    const add = (lv, t) => { const k = audioKey(t); if (k) (out[lv] = out[lv] || new Set()).add(k); };
    readyUnits().forEach((u) => {
      const L = LESSONS[u.id];
      L.sections.forEach((sec) => {
        if (sec.type === "vocab") sec.items.forEach((v) => { add(u.level, v.de); if (v.pl) add(u.level, v.de + ". " + v.pl); });
        if (sec.type === "examples") sec.items.forEach((x) => add(u.level, x.de));
      });
      L.exercises.forEach((e) => {
        if (e.t === "listen") add(u.level, e.de);
        if (e.t === "art") add(u.level, e.a + " " + e.n);
        if (e.t === "order") add(u.level, e.a[0] + ((e.tr || "").trim().endsWith("?") ? "?" : "."));
      });
    });
    // Artikel antrenmanı, kelimelerden de soru üretir
    allVocab().forEach((v) => { const sp = splitArticle(v.de); if (sp) add(unitById(v.lesson).level, sp.art + " " + sp.noun); });
    ["Guten Tag! Wie geht es Ihnen?", "Guten Tag!"].forEach((t) => add(LEVELS[0].id, t));
    const res = {};
    for (const k in out) res[k] = [...out[k]];
    return res;
  };

  /* ───────────── Yan menü (telefon ve tablet) ───────────── */
  const MENU = {
    mq: window.matchMedia("(max-width: 900px)"),
    open: false,
    init() {
      this.nav = $("#menu"); this.btn = $("#menuBtn"); this.scrim = $("#scrim");
      this.btn.onclick = () => this.set(!this.open);
      $("#menuClose").onclick = () => this.set(false);
      this.scrim.onclick = () => this.set(false);
      document.addEventListener("keydown", (e) => {
        if (!this.open) return;
        if (e.key === "Escape") { e.preventDefault(); this.set(false); return; }
        if (e.key === "Tab") { // odak menünün içinde kalsın
          const f = $$("a, button", this.nav);
          const first = f[0], last = f[f.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      });
      const onMq = () => { if (!this.mq.matches) this.set(false, true); this.sync(); };
      this.mq.addEventListener ? this.mq.addEventListener("change", onMq) : this.mq.addListener(onMq);
      this.sync();
    },
    sync() {
      const hidden = this.mq.matches && !this.open;
      this.nav.inert = hidden;
      hidden ? this.nav.setAttribute("aria-hidden", "true") : this.nav.removeAttribute("aria-hidden");
    },
    set(open, silent) {
      if (open === this.open) return;
      this.open = open;
      document.body.classList.toggle("menu-open", open);
      this.btn.setAttribute("aria-expanded", String(open));
      this.btn.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
      this.scrim.hidden = !open;
      this.sync();
      if (silent) return;
      if (open) (this.nav.querySelector("a.active") || this.nav.querySelector("a")).focus();
      else this.btn.focus({ preventScroll: true });
    }
  };

  /* ───────────── Başlat ───────────── */
  document.addEventListener("click", (e) => {
    const say = e.target.closest("[data-say]");
    if (say) { e.preventDefault(); SPEECH.speak(say.dataset.say, false, say); return; }
    const slow = e.target.closest("[data-slow]");
    if (slow) { e.preventDefault(); SPEECH.speak(slow.dataset.slow, true, slow); }
  });
  SPEECH.init();
  MENU.init();
  applyTheme();
  window.addEventListener("hashchange", router);
  router();
})();
