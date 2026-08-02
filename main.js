// main.js
// Engine inti: navigasi bab, interaksi, ambient audio (Web Audio API),
// dan penyimpanan progres di localStorage.

(function () {
  "use strict";

  const STORAGE_KEY = "tempat-kecil-progress";

  /* -----------------------------------------------------------------
     AMBIENT AUDIO (dibuat lewat oscillator, tanpa file audio eksternal)
     Kalau nanti ada file audio asli, tinggal ganti fungsi play() di
     bawah dengan <audio> element.
  ----------------------------------------------------------------- */
  const Ambient = (() => {
    let ctx = null;
    let gainNode = null;
    let oscillators = [];
    let enabled = false;

    function ensureContext() {
      if (!ctx) {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        gainNode = ctx.createGain();
        gainNode.gain.value = 0;
        gainNode.connect(ctx.destination);
      }
      if (ctx.state === "suspended") ctx.resume();
    }

    function stopAll() {
      oscillators.forEach((o) => {
        try { o.stop(); } catch (e) {}
      });
      oscillators = [];
    }

    // Pad lembut: beberapa nada tipis yang naik-turun pelan.
    function playPad(freqs) {
      ensureContext();
      stopAll();
      const now = ctx.currentTime;
      freqs.forEach((f, i) => {
        const osc = ctx.createOscillator();
        const oGain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = f;
        oGain.gain.value = 0.0;
        osc.connect(oGain);
        oGain.connect(gainNode);
        osc.start();
        // LFO halus per oscillator biar tidak statis
        oGain.gain.setValueAtTime(0, now);
        oGain.gain.linearRampToValueAtTime(0.05, now + 3 + i);
        oscillators.push(osc);
      });
      gainNode.gain.cancelScheduledValues(now);
      gainNode.gain.setValueAtTime(gainNode.gain.value, now);
      gainNode.gain.linearRampToValueAtTime(enabled ? 0.5 : 0, now + 2);
    }

    return {
      toggle() {
        enabled = !enabled;
        ensureContext();
        const now = ctx.currentTime;
        gainNode.gain.cancelScheduledValues(now);
        gainNode.gain.setValueAtTime(gainNode.gain.value, now);
        gainNode.gain.linearRampToValueAtTime(enabled ? 0.5 : 0, now + 1.5);
        return enabled;
      },
      scene(name) {
        // Set nada dasar berbeda per suasana bab.
        const scenes = {
          opening: [130.8, 164.8, 196.0],      // piano lembut, C-E-G
          gerbang: [98.0, 146.8, 220.0],
          ruang: [110.0, 164.8, 220.0],
          taman: [196.0, 246.9, 329.6],
        };
        playPad(scenes[name] || scenes.opening);
      },
    };
  })();

  /* -----------------------------------------------------------------
     PROGRES
  ----------------------------------------------------------------- */
  function saveProgress(chapterId) {
    try {
      localStorage.setItem(STORAGE_KEY, chapterId);
    } catch (e) {
      /* localStorage bisa gagal di beberapa browser private mode, aman diabaikan */
    }
  }

  function loadProgress() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  /* -----------------------------------------------------------------
     NAVIGASI ANTAR BAB
  ----------------------------------------------------------------- */
  function goToChapter(id) {
    document.querySelectorAll(".chapter").forEach((el) => {
      el.classList.remove("active", "fade-in");
    });
    const target = document.getElementById(id);
    if (!target) return;
    target.classList.add("active");
    // trigger reflow biar animasi fade-in kepicu ulang
    void target.offsetWidth;
    target.classList.add("fade-in");
    saveProgress(id);
    target.focus({ preventScroll: true });
  }

  /* -----------------------------------------------------------------
     EASTER EGG TOAST (pesan kecil di bawah layar)
  ----------------------------------------------------------------- */
  function showEggToast(text, duration) {
    const toast = document.getElementById("egg-toast");
    toast.textContent = text;
    toast.classList.add("show");
    clearTimeout(showEggToast._t);
    showEggToast._t = setTimeout(() => {
      toast.classList.remove("show");
    }, duration || 6000);
  }

  /* -----------------------------------------------------------------
     GENERATE ELEMEN DEKORATIF (bintang, debu)
  ----------------------------------------------------------------- */
  function generateStars(container, count) {
    for (let i = 0; i < count; i++) {
      const s = document.createElement("span");
      s.style.left = Math.random() * 100 + "%";
      s.style.top = Math.random() * 70 + "%";
      s.style.animationDelay = Math.random() * 3 + "s";
      container.appendChild(s);
    }
  }

  function generateDust(container, count) {
    for (let i = 0; i < count; i++) {
      const s = document.createElement("span");
      s.style.left = Math.random() * 100 + "%";
      s.style.bottom = "0";
      s.style.animationDelay = Math.random() * 6 + "s";
      s.style.animationDuration = 5 + Math.random() * 4 + "s";
      container.appendChild(s);
    }
  }

  /* -----------------------------------------------------------------
     BAB 0 — LOADING
  ----------------------------------------------------------------- */
  function initBab0() {
    const dustEl = document.querySelector("#bab-0 .dust");
    generateDust(dustEl, 25);

    const fill = document.querySelector("#bab-0 .progress-fill");
    requestAnimationFrame(() => { fill.style.width = "100%"; });

    Ambient.scene("opening");

    setTimeout(() => goToChapter("bab-1"), 3200);
  }

  /* -----------------------------------------------------------------
     BAB 1 — GERBANG
  ----------------------------------------------------------------- */
  function initBab1() {
    const starsEl = document.querySelector("#bab-1 .stars");
    generateStars(starsEl, 40);

    // Easter egg: satu bintang tersembunyi memicu meteor + pesan kecil.
    const eggStar = document.createElement("button");
    eggStar.className = "meteor-star";
    eggStar.setAttribute("aria-label", "Bintang");
    eggStar.style.left = (15 + Math.random() * 70) + "%";
    eggStar.style.top = (10 + Math.random() * 40) + "%";
    eggStar.addEventListener("click", (e) => {
      e.stopPropagation();
      const meteor = document.createElement("div");
      meteor.className = "meteor";
      meteor.style.left = eggStar.style.left;
      meteor.style.top = eggStar.style.top;
      starsEl.appendChild(meteor);
      setTimeout(() => meteor.remove(), 1000);
      showEggToast(CONTENT.easterEggs.meteor);
      eggStar.disabled = true;
    });
    starsEl.appendChild(eggStar);

    const doorWrap = document.querySelector("#bab-1 .door-wrap");
    doorWrap.addEventListener("click", () => {
      if (doorWrap.classList.contains("open")) return;
      doorWrap.classList.add("open");
      Ambient.scene("gerbang");
      setTimeout(() => goToChapter("bab-2"), 1500);
    });
    doorWrap.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        doorWrap.click();
      }
    });
  }

  /* -----------------------------------------------------------------
     BAB 2 — RUANG MASUK
  ----------------------------------------------------------------- */
  function initBab2() {
    Ambient.scene("ruang");
    const msgEl = document.querySelector("#bab-2 .room-message");
    const continueBtn = document.querySelector("#bab-2 .continue-btn");
    const objects = document.querySelectorAll("#bab-2 .room-object");
    const kucingObj = document.querySelector('#bab-2 .room-object[data-object="kucing"]');
    const visited = new Set();

    // Easter egg: kalau tidak ada aksi selama 1 menit, kucing bergerak sendiri.
    let idleTimer = null;
    let idleTriggered = false;
    function resetIdleTimer() {
      clearTimeout(idleTimer);
      if (idleTriggered) return;
      idleTimer = setTimeout(() => {
        idleTriggered = true;
        kucingObj.classList.add("idle-move");
        showEggToast(CONTENT.easterEggs.kucingDiam);
      }, 60000);
    }
    document.getElementById("bab-2").addEventListener("mousemove", resetIdleTimer, { passive: true });
    document.getElementById("bab-2").addEventListener("touchstart", resetIdleTimer, { passive: true });
    resetIdleTimer();

    objects.forEach((obj) => {
      obj.addEventListener("click", () => {
        const key = obj.dataset.object;
        const text = CONTENT.bab2[key];
        msgEl.textContent = text;
        msgEl.classList.add("show");
        visited.add(key);

        if (key === "lilin") {
          document.getElementById("bab-2").style.background =
            "radial-gradient(circle at 30% 40%, #55402a, var(--void) 75%)";
        }

        if (visited.size >= 2 && !continueBtn.classList.contains("show")) {
          continueBtn.classList.add("show");
        }
      });
    });

    continueBtn.addEventListener("click", () => goToChapter("bab-3"));
  }

  /* -----------------------------------------------------------------
     BAB 3 — BUKU (transisi ke prolog)
  ----------------------------------------------------------------- */
  function initBab3() {
    const bab3 = document.getElementById("bab-3");
    bab3.addEventListener("click", () => {
      if (bab3.classList.contains("opening")) return;
      bab3.classList.add("opening");
      setTimeout(() => goToChapter("bab-4"), 1500);
    });
  }

  /* -----------------------------------------------------------------
     BAB 4 — PROLOG
  ----------------------------------------------------------------- */
  function initBab4() {
    const wrap = document.querySelector("#bab-4 .prolog-wrap");
    const h2 = wrap.querySelector("h2");
    h2.textContent = CONTENT.bab4.title;

    const container = document.createElement("div");
    CONTENT.bab4.paragraphs.forEach((text, i) => {
      const p = document.createElement("p");
      p.textContent = text;
      p.style.animationDelay = (0.3 + i * 1.1) + "s";
      container.appendChild(p);
    });
    wrap.insertBefore(container, wrap.querySelector(".next-chapter-btn"));

    const btn = wrap.querySelector(".next-chapter-btn");
    btn.style.animationDelay = (0.3 + CONTENT.bab4.paragraphs.length * 1.1 + 0.5) + "s";
    btn.addEventListener("click", () => goToChapter("bab-5"));
  }

  /* -----------------------------------------------------------------
     BAB 5 — TARIK NAPAS
  ----------------------------------------------------------------- */
  function initBab5() {
    const startBtn = document.querySelector("#bab-5 .breathe-start-btn");
    const circle = document.querySelector("#bab-5 .breathe-circle");
    const label = document.querySelector("#bab-5 .breathe-label");
    const afterText = document.querySelector("#bab-5 .breathe-after-text");
    const afterBtn = document.querySelector("#bab-5 .breathe-after");
    const labels = CONTENT.bab5.phaseLabels;

    const phases = [
      { cls: "in", label: labels.in, dur: 4000 },
      { cls: "hold", label: labels.hold, dur: 3000 },
      { cls: "out", label: labels.out, dur: 5000 }
    ];

    let round = 0;
    const maxRounds = 2;

    function runPhase(i) {
      if (i >= phases.length) {
        round++;
        if (round < maxRounds) return runPhase(0);
        label.textContent = "";
        afterText.textContent = CONTENT.bab5.after;
        afterText.classList.add("show");
        afterBtn.style.display = "inline-block";
        return;
      }
      const phase = phases[i];
      circle.className = "breathe-circle " + phase.cls;
      label.textContent = phase.label;
      setTimeout(() => runPhase(i + 1), phase.dur);
    }

    startBtn.addEventListener("click", () => {
      startBtn.style.display = "none";
      runPhase(0);
    });

    afterBtn.addEventListener("click", () => goToChapter("bab-6"));
  }

  /* -----------------------------------------------------------------
     BAB 6 — LANGIT SENJA
  ----------------------------------------------------------------- */
  function initBab6() {
    const wrap = document.querySelector("#bab-6 .sunset-wrap");
    const btn = wrap.querySelector(".next-chapter-btn");
    CONTENT.bab6.paragraphs.forEach((text, i) => {
      const p = document.createElement("p");
      p.textContent = text;
      p.style.animationDelay = (0.3 + i * 1.1) + "s";
      wrap.insertBefore(p, btn.parentElement);
    });
    btn.addEventListener("click", () => goToChapter("bab-7"));
  }

  /* -----------------------------------------------------------------
     BAB 7 — TAMAN
  ----------------------------------------------------------------- */
  function initBab7() {
    Ambient.scene("taman");
    const grid = document.querySelector("#bab-7 .garden-grid");
    const msg = document.querySelector("#bab-7 .garden-message");
    const continueBtn = document.querySelector("#bab-7 .continue-btn");
    let picked = 0;

    CONTENT.bab7.kalimat.forEach((text, i) => {
      const b = document.createElement("button");
      b.className = "flower-btn";
      b.setAttribute("aria-label", "Bunga " + (i + 1));
      b.addEventListener("click", () => {
        if (b.classList.contains("picked")) return;
        b.classList.add("picked");
        msg.textContent = text;
        msg.classList.add("show");
        picked++;
        if (picked >= 5) continueBtn.classList.add("show");
        if (picked >= CONTENT.bab7.kalimat.length) {
          document.getElementById("bab-7").classList.add("garden-full");
          showEggToast(CONTENT.easterEggs.tamanPenuh);
        }
      });
      grid.appendChild(b);
    });

    continueBtn.addEventListener("click", () => goToChapter("bab-8"));
  }

  /* -----------------------------------------------------------------
     BAB 8 — POHON HARAPAN
  ----------------------------------------------------------------- */
  function initBab8() {
    const grid = document.querySelector("#bab-8 .leaves-grid");
    const msg = document.querySelector("#bab-8 .garden-message");
    const continueBtn = document.querySelector("#bab-8 .continue-btn");
    let picked = 0;

    CONTENT.bab8.surat.forEach((text, i) => {
      const b = document.createElement("button");
      b.className = "leaf-btn";
      b.setAttribute("aria-label", "Daun " + (i + 1));
      b.addEventListener("click", () => {
        if (b.classList.contains("picked")) return;
        b.classList.add("picked");
        msg.textContent = text;
        msg.classList.add("show");
        picked++;
        if (picked >= 5) continueBtn.classList.add("show");
      });
      grid.appendChild(b);
    });

    continueBtn.addEventListener("click", () => goToChapter("bab-9"));
  }

  /* -----------------------------------------------------------------
     BAB 9 — KUNANG-KUNANG
  ----------------------------------------------------------------- */
  function initBab9() {
    const container = document.getElementById("bab-9");
    const counterEl = container.querySelector(".firefly-counter");
    const afterEl = container.querySelector(".firefly-after");
    const continueBtn = container.querySelector(".continue-btn");
    const bonusBtn = container.querySelector(".bonus-letter-btn");
    const bonusText = container.querySelector(".bonus-letter-text");
    let caught = 0;
    const total = 10;

    for (let i = 0; i < total; i++) {
      const f = document.createElement("button");
      f.className = "firefly";
      f.setAttribute("aria-label", "Kunang-kunang");
      f.style.left = 10 + Math.random() * 80 + "%";
      f.style.top = 15 + Math.random() * 60 + "%";
      f.style.animationDelay = Math.random() * 2 + "s";
      f.addEventListener("click", () => {
        if (f.classList.contains("caught")) return;
        f.classList.add("caught");
        caught++;
        counterEl.textContent = caught + " / " + total + " tertangkap";
        if (caught >= total) {
          afterEl.textContent = CONTENT.bab9.after;
          afterEl.classList.add("show");
          continueBtn.classList.add("show");
          // Easter egg: surat tambahan yang cuma muncul di sini.
          bonusBtn.classList.add("show");
        }
      });
      container.appendChild(f);
    }

    bonusBtn.addEventListener("click", () => {
      bonusText.textContent = CONTENT.easterEggs.suratTambahan;
      bonusText.classList.add("show");
      bonusBtn.disabled = true;
    });

    continueBtn.addEventListener("click", () => goToChapter("bab-10"));
  }

  /* -----------------------------------------------------------------
     BAB 10 — ALBUM
  ----------------------------------------------------------------- */
  function initBab10() {
    const grid = document.querySelector("#bab-10 .shelf-grid");
    const msg = document.querySelector("#bab-10 .garden-message");
    const continueBtn = document.querySelector("#bab-10 .continue-btn");
    const palette = ["#4a3a2a", "#372a45", "#5c7a52", "#8a3a2a", "#2a4a5c"];
    let picked = 0;

    CONTENT.bab10.kutipan.forEach((text, i) => {
      const b = document.createElement("button");
      b.className = "book-btn";
      b.style.background = palette[i % palette.length];
      b.setAttribute("aria-label", "Buku " + (i + 1));
      b.addEventListener("click", () => {
        if (b.classList.contains("picked")) return;
        b.classList.add("picked");
        msg.textContent = text;
        msg.classList.add("show");
        picked++;
        if (picked >= 5) continueBtn.classList.add("show");
      });
      grid.appendChild(b);
    });

    continueBtn.addEventListener("click", () => goToChapter("bab-11"));
  }

  /* -----------------------------------------------------------------
     BAB 11 — STICKY NOTES
  ----------------------------------------------------------------- */
  function initBab11() {
    const grid = document.querySelector("#bab-11 .sticky-grid");
    const msg = document.querySelector("#bab-11 .garden-message");
    const continueBtn = document.querySelector("#bab-11 .continue-btn");
    let picked = 0;

    CONTENT.bab11.notes.forEach((text, i) => {
      const b = document.createElement("button");
      b.className = "sticky-btn";
      b.setAttribute("aria-label", "Catatan " + (i + 1));
      b.addEventListener("click", () => {
        if (b.classList.contains("picked")) return;
        b.classList.add("picked");
        msg.textContent = text;
        msg.classList.add("show");
        picked++;
        if (picked >= 5) continueBtn.classList.add("show");
      });
      grid.appendChild(b);
    });

    continueBtn.addEventListener("click", () => goToChapter("bab-12"));
  }

  /* -----------------------------------------------------------------
     BAB 12
  ----------------------------------------------------------------- */
  function initBab12() {
    const wrap = document.querySelector("#bab-12 .prolog-wrap");
    const container = wrap.querySelector("div");
    const btn = wrap.querySelector(".next-chapter-btn");
    CONTENT.bab12.paragraphs.forEach((text, i) => {
      const p = document.createElement("p");
      p.textContent = text;
      p.style.animationDelay = (0.3 + i * 1.1) + "s";
      container.appendChild(p);
    });
    btn.style.animationDelay = (0.3 + CONTENT.bab12.paragraphs.length * 1.1 + 0.5) + "s";
    btn.addEventListener("click", () => goToChapter("bab-13"));
  }

  /* -----------------------------------------------------------------
     BAB 13 — HUTAN MALAM
  ----------------------------------------------------------------- */
  function initBab13() {
    const wrap = document.querySelector("#bab-13 .prolog-wrap");
    CONTENT.bab13.paragraphs.forEach((text, i) => {
      const p = document.createElement("p");
      p.textContent = text;
      p.style.animationDelay = (0.3 + i * 1.1) + "s";
      p.style.textAlign = "center";
      wrap.appendChild(p);
    });

    const row = document.querySelector("#bab-13 .lampion-row");
    for (let i = 0; i < 5; i++) {
      const l = document.createElement("button");
      l.className = "lampion";
      l.setAttribute("aria-label", "Lampion");
      l.addEventListener("click", () => l.classList.toggle("lit"));
      row.appendChild(l);
    }

    document.querySelector("#bab-13 .continue-btn")
      .addEventListener("click", () => goToChapter("bab-14"));
  }

  /* -----------------------------------------------------------------
     BAB 14 — LANGIT (KONSTELASI)
  ----------------------------------------------------------------- */
  function initBab14() {
    const container = document.getElementById("bab-14");
    const resultEl = container.querySelector(".constellation-result");
    const continueBtn = container.querySelector(".continue-btn");
    const positions = [
      [20, 30], [35, 20], [50, 35], [65, 22], [80, 32], [50, 50]
    ];
    let lit = 0;

    positions.forEach(([x, y]) => {
      const s = document.createElement("button");
      s.className = "constellation-star";
      s.setAttribute("aria-label", "Bintang");
      s.style.left = x + "%";
      s.style.top = y + "%";
      s.addEventListener("click", () => {
        if (s.classList.contains("lit")) return;
        s.classList.add("lit");
        lit++;
        if (lit >= positions.length) {
          resultEl.textContent = CONTENT.bab14.result;
          resultEl.classList.add("show");
          continueBtn.classList.add("show");
        }
      });
      container.appendChild(s);
    });

    continueBtn.addEventListener("click", () => goToChapter("bab-15"));
  }

  /* -----------------------------------------------------------------
     BAB 15
  ----------------------------------------------------------------- */
  function initBab15() {
    const wrap = document.querySelector("#bab-15 .prolog-wrap");
    const container = wrap.querySelector("div");
    const btn = wrap.querySelector(".next-chapter-btn");
    CONTENT.bab15.paragraphs.forEach((text, i) => {
      const p = document.createElement("p");
      p.textContent = text;
      p.style.animationDelay = (0.3 + i * 1.1) + "s";
      container.appendChild(p);
    });
    btn.style.animationDelay = (0.3 + CONTENT.bab15.paragraphs.length * 1.1 + 0.5) + "s";
    btn.addEventListener("click", () => goToChapter("bab-16"));
  }

  /* -----------------------------------------------------------------
     BAB 16 — PIANO
  ----------------------------------------------------------------- */
  function initBab16() {
    const grid = document.querySelector("#bab-16 .room-objects");
    const msg = document.querySelector("#bab-16 .garden-message");
    const continueBtn = document.querySelector("#bab-16 .continue-btn");
    const notesFreq = [261, 293, 329, 349, 392, 440, 493, 523];
    let played = 0;

    CONTENT.bab16.notes.forEach((text, i) => {
      const b = document.createElement("button");
      b.className = "room-object";
      b.innerHTML = '<span style="font-size:1.2rem;">♪</span>';
      b.setAttribute("aria-label", "Tuts " + (i + 1));
      b.addEventListener("click", () => {
        msg.textContent = text;
        msg.classList.add("show");
        played++;
        if (played >= 5) continueBtn.classList.add("show");
      });
      grid.appendChild(b);
    });

    continueBtn.addEventListener("click", () => goToChapter("bab-17"));
  }

  /* -----------------------------------------------------------------
     BAB 17 — SURAT
  ----------------------------------------------------------------- */
  function initBab17() {
    const envelope = document.querySelector("#bab-17 .envelope");
    const hint = document.querySelector("#bab-17 .book-hint");
    const letterBody = document.querySelector("#bab-17 .letter-body");
    const salamEl = document.querySelector("#bab-17 .salam");
    const paraWrap = document.querySelector("#bab-17 .letter-paragraphs");
    const penutupEl = document.querySelector("#bab-17 .penutup");
    const nextBtn = document.querySelector("#bab-17 .next-chapter-btn");

    salamEl.textContent = CONTENT.bab17.salam;
    CONTENT.bab17.paragraphs.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      paraWrap.appendChild(p);
    });
    penutupEl.textContent = CONTENT.bab17.penutup + " " + CONTENT.namaPengirim;

    envelope.addEventListener("click", () => {
      envelope.style.display = "none";
      hint.style.display = "none";
      letterBody.classList.add("show");
    });

    nextBtn.addEventListener("click", () => goToChapter("bab-18"));
  }

  /* -----------------------------------------------------------------
     BAB 18
  ----------------------------------------------------------------- */
  function initBab18() {
    const wrap = document.querySelector("#bab-18 .gate-lines");
    CONTENT.bab18.lines.forEach((text, i) => {
      const p = document.createElement("p");
      p.textContent = text;
      p.style.animationDelay = (0.3 + i * 1.1) + "s";
      wrap.appendChild(p);
    });
    document.querySelector("#bab-18 .continue-btn")
      .addEventListener("click", () => goToChapter("bab-19"));
  }

  /* -----------------------------------------------------------------
     BAB 19
  ----------------------------------------------------------------- */
  function initBab19() {
    const wrap = document.querySelector("#bab-19 .prolog-wrap");
    const container = wrap.querySelector("div");
    const btn = wrap.querySelector(".next-chapter-btn");
    CONTENT.bab19.paragraphs.forEach((text, i) => {
      const p = document.createElement("p");
      p.textContent = text;
      p.style.animationDelay = (0.3 + i * 1.1) + "s";
      container.appendChild(p);
    });
    btn.style.animationDelay = (0.3 + CONTENT.bab19.paragraphs.length * 1.1 + 0.5) + "s";
    btn.addEventListener("click", () => goToChapter("bab-20"));
  }

  /* -----------------------------------------------------------------
     BAB 20 — PERTANYAAN
  ----------------------------------------------------------------- */
  function initBab20() {
    document.querySelector("#bab-20 .question-text").textContent = CONTENT.bab20.question;
    const optionsWrap = document.querySelector("#bab-20 .question-options");
    const responseEl = document.querySelector("#bab-20 .question-response");
    const continueBtn = document.querySelector("#bab-20 .continue-btn");

    const yesBtn = document.createElement("button");
    yesBtn.textContent = CONTENT.bab20.optionYes;
    const waitBtn = document.createElement("button");
    waitBtn.textContent = CONTENT.bab20.optionWait;
    optionsWrap.appendChild(yesBtn);
    optionsWrap.appendChild(waitBtn);

    function answer(text) {
      responseEl.textContent = text;
      responseEl.classList.add("show");
      continueBtn.classList.add("show");
      yesBtn.disabled = true;
      waitBtn.disabled = true;
    }

    yesBtn.addEventListener("click", () => answer(CONTENT.bab20.responseYes));
    waitBtn.addEventListener("click", () => answer(CONTENT.bab20.responseWait));
    continueBtn.addEventListener("click", () => goToChapter("bab-21"));
  }

  /* -----------------------------------------------------------------
     BAB 21 — PENUTUP
  ----------------------------------------------------------------- */
  function initBab21() {
    document.querySelector("#bab-21 .closing-text").textContent = CONTENT.bab21.text;
    document.querySelector("#bab-21 .continue-btn")
      .addEventListener("click", () => goToChapter("bab-22"));
  }

  /* -----------------------------------------------------------------
     BAB 22 — CREDITS
  ----------------------------------------------------------------- */
  function initBab22() {
    document.querySelector("#bab-22 .credits-line").textContent = CONTENT.bab22.lines[0];
    document.querySelector("#bab-22 .credits-sub").textContent = CONTENT.bab22.lines[1];
  }

  /* -----------------------------------------------------------------
     TOMBOL MUSIK (global, pojok layar)
  ----------------------------------------------------------------- */
  function initMusicToggle() {
    const btn = document.getElementById("music-toggle");
    btn.addEventListener("click", () => {
      const on = Ambient.toggle();
      btn.textContent = on ? "♪ musik on" : "♪ musik off";
      btn.setAttribute("aria-pressed", String(on));
    });
  }

  /* -----------------------------------------------------------------
     INIT
  ----------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    initMusicToggle();
    initBab0();
    initBab1();
    initBab2();
    initBab3();
    initBab4();
    initBab5();
    initBab6();
    initBab7();
    initBab8();
    initBab9();
    initBab10();
    initBab11();
    initBab12();
    initBab13();
    initBab14();
    initBab15();
    initBab16();
    initBab17();
    initBab18();
    initBab19();
    initBab20();
    initBab21();
    initBab22();
  });
})();
