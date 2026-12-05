// ==========================================================
// MAIN INTERACTION & SUBTLE TOUCH-CANVAS ENGINE
// ==========================================================
(() => {
  const cfg = window.LETTER_CONFIG;
  const sound = new window.SoundEngine(cfg.audioSrc);

  // State
  let currentScene = 0;
  const sceneIds = [
    "scene-envelope",
    "scene-letter",
    "scene-polaroids",
    "scene-promises",
    "scene-forgive"
  ];
  const flippedPolaroids = new Set();
  const heldPromises = new Set();
  let stillMadStep = 0;
  let firefliesActive = false;

  // DOM refs
  const progressFill = document.getElementById("progressFill");
  const stepCounter = document.getElementById("stepCounter");
  const audioPill = document.getElementById("audioPill");
  const audioPillText = document.getElementById("audioPillText");

  // ==========================================================
  // 1. HYDRATE CONTENT FROM config.js
  // ==========================================================
  function hydrateContent() {
    document.title = `Untuk ${cfg.untuk} — Dari ${cfg.dari}`;
    audioPillText.textContent = cfg.audioLabel;

    // Scene 1
    document.getElementById("coverEyebrow").textContent = cfg.eyebrowCover;
    document.getElementById("coverTitle").textContent = cfg.coverTitle;
    document.getElementById("coverSub").textContent = cfg.coverSub;
    document.getElementById("envelopeTo").textContent = `untuk ${cfg.untuk}`;
    document.getElementById("peekText").textContent = `hai ${cfg.untuk}, maaf ya...`;
    document.getElementById("sealHint").textContent = cfg.sealHint;
    document.getElementById("soundHintText").textContent = cfg.soundHint;

    // Scene 2
    document.getElementById("letterTo").textContent = `Untuk ${cfg.untuk},`;
    document.getElementById("letterDate").textContent = cfg.letterDateLabel;
    document.getElementById("letterHeading").textContent = cfg.letterTitle;
    document.getElementById("letterFootnote").textContent = cfg.letterFootnote;

    const letterBody = document.getElementById("letterBody");
    letterBody.innerHTML = "";
    cfg.letterParagraphs.forEach((text, idx) => {
      const p = document.createElement("p");
      p.className = "letter-para";
      p.textContent = text;
      p.setAttribute("data-sound-handled", "true");
      p.addEventListener("click", (e) => {
        spawnTapEffect(e.clientX, e.clientY, true);
        sound.playParagraphWhisper(idx);
        document.querySelectorAll(".letter-para").forEach((el) => el.classList.remove("is-focused"));
        p.classList.add("is-focused");
      });
      letterBody.appendChild(p);
    });

    // Scene 3: Polaroids
    document.getElementById("polaroidTitle").textContent = cfg.polaroidTitle;
    document.getElementById("polaroidSub").textContent = cfg.polaroidSub;
    const polaroidStack = document.getElementById("polaroidStack");
    polaroidStack.innerHTML = "";

    cfg.polaroids.forEach((item) => {
      const wrap = document.createElement("div");
      wrap.className = "polaroid-wrap";

      wrap.innerHTML = `
        <div class="washi-tape" aria-hidden="true"></div>
        <button class="polaroid-card" type="button" data-id="${item.id}" data-sound-handled="true" aria-label="Balik foto: ${item.caption}">
          <div class="polaroid-face polaroid-front">
            <div class="polaroid-photo-frame">
              <img src="${item.src}" alt="${item.backTitle}" loading="eager" />
            </div>
            <div class="polaroid-front-footer">
              <div class="polaroid-caption">${item.caption}</div>
              <div class="polaroid-tap-cue">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
                <span>sentuh untuk baca di baliknya</span>
              </div>
            </div>
          </div>
          <div class="polaroid-face polaroid-back">
            <div>
              <div class="polaroid-stamp">${item.stamp}</div>
              <div class="polaroid-back-title">${item.backTitle}</div>
              <p class="polaroid-back-text">${item.backText}</p>
            </div>
            <div class="polaroid-back-hint">sentuh lagi untuk balik</div>
          </div>
        </button>
      `;

      const cardBtn = wrap.querySelector(".polaroid-card");
      cardBtn.addEventListener("click", (e) => {
        const isNowFlipped = !cardBtn.classList.contains("is-flipped");
        cardBtn.classList.toggle("is-flipped", isNowFlipped);
        sound.playPolaroidFlip(isNowFlipped);
        spawnTapEffect(e.clientX, e.clientY, true);

        if (isNowFlipped) {
          flippedPolaroids.add(item.id);
          updatePolaroidStatus();
        }
      });

      polaroidStack.appendChild(wrap);
    });
    updatePolaroidStatus();

    // Scene 4: Promises
    document.getElementById("promisesTitle").textContent = cfg.promisesTitle;
    document.getElementById("promisesSub").textContent = cfg.promisesSub;
    document.getElementById("promisesFooterNote").textContent = cfg.promisesCompleteNote;

    const promisesList = document.getElementById("promisesList");
    promisesList.innerHTML = "";
    cfg.promises.forEach((prom, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "promise-item";
      btn.setAttribute("data-sound-handled", "true");
      btn.innerHTML = `
        <span class="promise-check" aria-hidden="true">
          <svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>
        </span>
        <span class="promise-content">
          <div class="promise-title">${prom.title}</div>
          <div class="promise-desc">${prom.desc}</div>
        </span>
        <span class="promise-tag">dipegang</span>
      `;

      btn.addEventListener("click", (e) => {
        const wasHeld = btn.classList.contains("is-held");
        btn.classList.toggle("is-held");
        if (!wasHeld) {
          heldPromises.add(idx);
        } else {
          heldPromises.delete(idx);
        }
        const allDone = heldPromises.size === cfg.promises.length && !wasHeld;
        sound.playPromiseNote(idx, allDone);
        spawnTapEffect(e.clientX, e.clientY, true);

        const footerNote = document.getElementById("promisesFooterNote");
        footerNote.classList.toggle("is-visible", heldPromises.size === cfg.promises.length);
      });
      promisesList.appendChild(btn);
    });

    // Scene 5: Closing
    document.getElementById("duetImg1").src = cfg.polaroids[0].src;
    document.getElementById("duetImg2").src = cfg.polaroids[1].src;
    document.getElementById("forgiveTitle").textContent = cfg.forgiveTitle;
    document.getElementById("forgiveBody").textContent = cfg.forgiveBody;
    document.getElementById("btnForgive").textContent = cfg.btnForgiveText;
    document.getElementById("btnStillMad").textContent = cfg.stillMadStages[0].btnLabel;

    // Finale card
    document.getElementById("finaleEyebrow").textContent = cfg.finaleEyebrow;
    document.getElementById("finaleTitle").textContent = cfg.finaleTitle;
    document.getElementById("finaleBody").textContent = cfg.finaleBody;
    document.getElementById("finaleSignPrefix").textContent = cfg.finaleSignPrefix;
    document.getElementById("finaleSignName").textContent = cfg.dari;

    const waBtn = document.getElementById("btnWhatsapp");
    if (cfg.whatsappNumber && cfg.whatsappNumber.trim().length > 5) {
      const cleanNum = cfg.whatsappNumber.replace(/[^\d]/g, "");
      waBtn.href = `https://wa.me/${cleanNum}?text=${encodeURIComponent(cfg.whatsappMessage)}`;
      waBtn.style.display = "inline-flex";
    } else {
      waBtn.style.display = "none";
    }
  }

  function updatePolaroidStatus() {
    const el = document.getElementById("polaroidStatus");
    const count = flippedPolaroids.size;
    if (count === 0) {
      el.textContent = "belum ada foto yang dibalik";
    } else if (count < cfg.polaroids.length) {
      el.textContent = `${count} dari ${cfg.polaroids.length} catatan kecil dibuka`;
    } else {
      el.textContent = "semua catatan kecil sudah dibaca";
    }
  }

  // ==========================================================
  // 2. SCENE NAVIGATION
  // ==========================================================
  function goToScene(index) {
    if (index < 0 || index >= sceneIds.length) return;
    const prevEl = document.getElementById(sceneIds[currentScene]);
    const nextEl = document.getElementById(sceneIds[index]);

    if (prevEl && prevEl !== nextEl) {
      prevEl.classList.remove("is-active");
      setTimeout(() => {
        prevEl.classList.remove("is-mounted");
      }, 320);
    }

    currentScene = index;
    const pct = ((currentScene + 1) / sceneIds.length) * 100;
    progressFill.style.width = `${pct}%`;
    stepCounter.textContent = `0${currentScene + 1} / 0${sceneIds.length}`;

    setTimeout(() => {
      nextEl.classList.add("is-mounted");
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          nextEl.classList.add("is-active");
        });
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, prevEl === nextEl ? 0 : 280);
  }

  // ==========================================================
  // 3. INTERACTIVE BINDINGS
  // ==========================================================
  // Envelope Wax Seal
  const envelopeEl = document.getElementById("envelopeEl");
  const openSealBtn = document.getElementById("openSealBtn");
  let isOpening = false;

  openSealBtn.addEventListener("click", (e) => {
    if (isOpening) return;
    isOpening = true;

    spawnTapEffect(e.clientX, e.clientY, true);
    sound.startMusic();
    sound.playEnvelopeOpen();
    audioPill.classList.add("is-playing");

    envelopeEl.classList.add("is-opening");
    setTimeout(() => {
      goToScene(1);
    }, 920);
  });

  // Audio Mute Toggle
  audioPill.addEventListener("click", (e) => {
    e.stopPropagation();
    const isNowPlaying = sound.toggleMute();
    audioPill.classList.toggle("is-playing", isNowPlaying && sound.isStarted);
    audioPillText.textContent = isNowPlaying ? cfg.audioLabel : "suara dimatikan";
  });

  // Navigation Buttons
  document.querySelectorAll("[data-go]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const target = Number(btn.getAttribute("data-go"));
      const isNext = target > currentScene;
      sound.playNavSoft(isNext);
      spawnTapEffect(e.clientX, e.clientY, true);
      goToScene(target);
    });
  });

  // Scene 5: Forgive / Still Mad Choices
  const btnForgive = document.getElementById("btnForgive");
  const btnStillMad = document.getElementById("btnStillMad");
  const empatheticReply = document.getElementById("empatheticReply");
  const forgiveCard = document.getElementById("forgiveCard");
  const finaleCard = document.getElementById("finaleCard");

  function showFinale(fromTraktir = false) {
    sound.playForgiveBloom();
    if (fromTraktir) {
      document.getElementById("finaleBody").textContent = cfg.finaleBodyTraktir;
    } else {
      document.getElementById("finaleBody").textContent = cfg.finaleBody;
    }
    forgiveCard.style.display = "none";
    finaleCard.classList.add("is-shown");
    firefliesActive = true;
    seedFireflies();
  }

  btnForgive.addEventListener("click", (e) => {
    spawnTapEffect(e.clientX, e.clientY, true);
    showFinale(false);
  });

  btnStillMad.addEventListener("click", (e) => {
    spawnTapEffect(e.clientX, e.clientY, true);
    const stages = cfg.stillMadStages;

    if (stillMadStep < stages.length - 1) {
      sound.playStillMad();
      empatheticReply.textContent = stages[stillMadStep].reply;
      empatheticReply.classList.remove("is-shown");
      void empatheticReply.offsetWidth; // trigger subtle fade
      empatheticReply.classList.add("is-shown");

      stillMadStep++;
      btnStillMad.textContent = stages[stillMadStep].btnLabel;
    } else {
      // Final adorable stage -> resolves warmly!
      showFinale(true);
    }
  });

  // Replay from beginning
  document.getElementById("btnReplay").addEventListener("click", (e) => {
    sound.playNavSoft(false);
    spawnTapEffect(e.clientX, e.clientY, true);

    // Reset state softly
    isOpening = false;
    stillMadStep = 0;
    firefliesActive = false;
    fireflies.length = 0;
    envelopeEl.classList.remove("is-opening");
    forgiveCard.style.display = "block";
    finaleCard.classList.remove("is-shown");
    empatheticReply.classList.remove("is-shown");
    btnStillMad.textContent = cfg.stillMadStages[0].btnLabel;
    goToScene(0);
  });

  // ==========================================================
  // 4. RESTRAINED PER-TAP ANIMATION CANVAS (Ripples + Dust + Fireflies)
  // ==========================================================
  const canvas = document.getElementById("touchCanvas");
  const ctx2d = canvas.getContext("2d");
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let cw = window.innerWidth;
  let ch = window.innerHeight;

  function resizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    cw = window.innerWidth;
    ch = window.innerHeight;
    canvas.width = Math.floor(cw * dpr);
    canvas.height = Math.floor(ch * dpr);
    ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  const ripples = [];
  const motes = [];
  const fireflies = [];

  function spawnTapEffect(x, y, isAccent = false) {
    if (!Number.isFinite(x) || !Number.isFinite(y) || (x === 0 && y === 0)) {
      x = cw / 2;
      y = ch / 2;
    }
    // Single restrained hairline ring
    ripples.push({
      x,
      y,
      r: 4,
      maxR: isAccent ? 44 : 34,
      alpha: isAccent ? 0.55 : 0.38,
      color: isAccent ? "207, 169, 118" : "243, 236, 226"
    });

    // 3 tiny soft warm floating dust motes (never excessive)
    const count = isAccent ? 4 : 3;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.9;
      const speed = 0.28 + Math.random() * 0.42;
      motes.push({
        x: x + Math.cos(angle) * 5,
        y: y + Math.sin(angle) * 5,
        vx: Math.cos(angle) * speed * 0.55,
        vy: -0.35 - Math.random() * 0.45,
        size: 1.3 + Math.random() * 1.4,
        alpha: 0.72,
        life: 0,
        maxLife: 46 + Math.random() * 24,
        color: i % 2 === 0 ? "207, 169, 118" : "246, 238, 226"
      });
    }
  }

  function seedFireflies() {
    fireflies.length = 0;
    for (let i = 0; i < 14; i++) {
      fireflies.push({
        x: Math.random() * cw,
        y: ch * (0.2 + Math.random() * 0.8),
        r: 1.2 + Math.random() * 1.6,
        vy: -0.18 - Math.random() * 0.25,
        phase: Math.random() * Math.PI * 2,
        swaySpeed: 0.012 + Math.random() * 0.015
      });
    }
  }

  // Global tap listener for delicate animations + ambient note on background taps
  document.addEventListener("pointerdown", (e) => {
    const handled = e.target.closest("[data-sound-handled], button, a");
    if (!handled) {
      spawnTapEffect(e.clientX, e.clientY, false);
      if (sound.isStarted) {
        sound.playTapDrop(e.clientX / Math.max(1, cw));
      }
    }
  });

  function renderLoop() {
    ctx2d.clearRect(0, 0, cw, ch);

    // Draw expanding ripples
    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      rp.r += (rp.maxR - rp.r) * 0.11;
      rp.alpha *= 0.915;

      ctx2d.beginPath();
      ctx2d.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx2d.strokeStyle = `rgba(${rp.color}, ${rp.alpha.toFixed(3)})`;
      ctx2d.lineWidth = 1;
      ctx2d.stroke();

      if (rp.alpha < 0.015) ripples.splice(i, 1);
    }

    // Draw subtle tap dust motes
    for (let i = motes.length - 1; i >= 0; i--) {
      const m = motes[i];
      m.life++;
      m.x += m.vx;
      m.y += m.vy;
      m.vy *= 0.985;
      const t = m.life / m.maxLife;
      const a = m.alpha * (1 - t);

      ctx2d.beginPath();
      ctx2d.arc(m.x, m.y, m.size, 0, Math.PI * 2);
      ctx2d.fillStyle = `rgba(${m.color}, ${Math.max(0, a).toFixed(3)})`;
      ctx2d.fill();

      if (m.life >= m.maxLife) motes.splice(i, 1);
    }

    // Draw sparse serene fireflies in finale
    if (firefliesActive) {
      for (const ff of fireflies) {
        ff.phase += ff.swaySpeed;
        ff.y += ff.vy;
        ff.x += Math.sin(ff.phase) * 0.28;
        if (ff.y < -12) {
          ff.y = ch + 10;
          ff.x = Math.random() * cw;
        }
        const glow = 0.22 + 0.32 * (0.5 + 0.5 * Math.sin(ff.phase * 1.4));
        ctx2d.beginPath();
        ctx2d.arc(ff.x, ff.y, ff.r, 0, Math.PI * 2);
        ctx2d.fillStyle = `rgba(218, 184, 134, ${glow.toFixed(3)})`;
        ctx2d.fill();
      }
    }

    requestAnimationFrame(renderLoop);
  }

  // Boot
  hydrateContent();
  goToScene(0);
  renderLoop();
})();
