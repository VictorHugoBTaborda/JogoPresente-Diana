/**
 * ============================================================================
 * MOTOR DO JOGO INVESTIGATIVO — VERSÃO COMPLETA PARA DIANA
 * Aba lateral retrátil para Post-its de cada prova + Menu + Lupa + Luz UV
 * ============================================================================
 */

const STORAGE_KEY = "dossie_diana_save_v11";

let appState = {
  screen: "intro",
  activeCaseId: null,
  deskTool: "inspect",     // 'inspect' | 'magnifier' | 'uv' | 'thread'
  pendingThreadDocId: null,
  secretUnlocked: false,
  musicTheme: "misterio",  // 'misterio' | 'chuva' | 'tensao'
  sfxEnabled: true,
  postitDrawerOpen: false,
  casesProgress: {}
};

let docCardsVisuals = [];
let hoveredDocId = null;
let p5Instance = null;
let cooldownInterval = null;
let typedBuffer = "";

// ============================================================================
// DEFINIÇÃO DOS TROFÉUS / CONQUISTAS
// ============================================================================

const TROPHIES_CATALOG = [
  {
    id: "first-clue",
    icon: "🔎",
    title: "Primeira Pista",
    desc: "Examinou seu primeiro documento ou registrou uma evidência.",
    check: (state) => {
      const progresses = Object.values(state.casesProgress);
      return progresses.some((p) => p.examinedDocs.length > 0 || p.savedClues.length > 0);
    }
  },
  {
    id: "uv-eye",
    icon: "🔦",
    title: "Olho Clínico (Lupa / UV)",
    desc: "Descobriu um vestígio oculto e adicionou um post-it na aba lateral.",
    check: (state) => {
      const progresses = Object.values(state.casesProgress);
      return progresses.some((p) => p.discoveredSecrets.length > 0);
    }
  },
  {
    id: "thread-master",
    icon: "🧵",
    title: "Mestre das Conexões",
    desc: "Ligou documentos na mesa usando alfinetes e fios vermelhos.",
    check: (state) => {
      const progresses = Object.values(state.casesProgress);
      return progresses.some((p) => p.customThreads.length > 0);
    }
  },
  {
    id: "first-case",
    icon: "🗂️",
    title: "Caso Encerrado",
    desc: "Solucionou completamente seu primeiro dossiê investigativo.",
    check: (state) => {
      const progresses = Object.values(state.casesProgress);
      return progresses.some((p) => p.solved);
    }
  },
  {
    id: "all-cases",
    icon: "👑",
    title: "Detetive Honorária",
    desc: "Solucionou todos os 3 casos da coleção (Fácil, Médio e Difícil).",
    check: (state) => {
      return GAME_COLLECTION.cases.every((c) => state.casesProgress[c.id]?.solved);
    }
  },
  {
    id: "secret-letter",
    icon: "💌",
    title: "Segredinho Encontrado",
    desc: "Descobriu a carta confidencial escondida no menu inicial.",
    check: (state) => Boolean(state.secretUnlocked)
  }
];

// ============================================================================
// SISTEMA DE ÁUDIO (3 TRILHAS SONORAS + EFEITOS CONFIGURÁVEIS)
// ============================================================================

const THEME_NAMES = {
  misterio: "Mistério Noturno",
  chuva: "Chuva no Escritório",
  tensao: "Tensão Forense"
};

const SoundEngine = {
  ctx: null,
  isPlaying: false,
  loopTimer: null,
  rainNode: null,
  stepIndex: 0,

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  },

  toggleMusic() {
    this.init();
    if (this.isPlaying) {
      this.stopMusic();
    } else {
      this.startMusic();
    }
    updateAudioUI();
  },

  setTheme(themeKey) {
    appState.musicTheme = themeKey;
    saveData();
    updateAudioUI();
    if (this.isPlaying) {
      this.stopMusic();
      this.startMusic();
    }
  },

  toggleSfx() {
    appState.sfxEnabled = !appState.sfxEnabled;
    saveData();
    updateAudioUI();
    if (appState.sfxEnabled) {
      this.playPaperSound(true);
    }
  },

  startMusic() {
    this.init();
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.stepIndex = 0;

    if (appState.musicTheme === "chuva") {
      this.startRainAmbience();
    }

    const playStep = () => {
      if (!this.isPlaying || !this.ctx) return;
      const now = this.ctx.currentTime;

      if (appState.musicTheme === "misterio") {
        const chords = [
          [146.83, 174.61, 220.00],
          [130.81, 164.81, 196.00],
          [116.54, 146.83, 174.61],
          [110.00, 138.59, 164.81]
        ];
        const chord = chords[this.stepIndex % chords.length];
        chord.forEach((freq, i) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = i === 0 ? "triangle" : "sine";
          osc.frequency.setValueAtTime(freq, now);

          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.exponentialRampToValueAtTime(0.02, now + 0.8);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.4);

          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now);
          osc.stop(now + 3.5);
        });
      } else if (appState.musicTheme === "chuva") {
        const notes = [293.66, 349.23, 329.63, 261.63, 220.00, 261.63];
        const freq = notes[this.stepIndex % notes.length];
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.025, now + 0.25);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.1);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 3.2);
      } else if (appState.musicTheme === "tensao") {
        const bassNotes = [98.00, 98.00, 103.83, 92.50];
        const freq = bassNotes[this.stepIndex % bassNotes.length];
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.035, now + 0.15);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.6);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 1.7);
      }

      this.stepIndex++;
    };

    const intervalMs = appState.musicTheme === "tensao" ? 1800 : 3500;
    playStep();
    this.loopTimer = setInterval(playStep, intervalMs);
    updateAudioUI();
  },

  startRainAmbience() {
    if (!this.ctx || this.rainNode) return;
    const bufferSize = this.ctx.sampleRate * 3;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(520, this.ctx.currentTime);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.018, this.ctx.currentTime);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    noise.start();
    this.rainNode = noise;
  },

  stopRainAmbience() {
    if (this.rainNode) {
      try {
        this.rainNode.stop();
        this.rainNode.disconnect();
      } catch (e) {}
      this.rainNode = null;
    }
  },

  stopMusic() {
    this.isPlaying = false;
    if (this.loopTimer) {
      clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
    this.stopRainAmbience();
    updateAudioUI();
  },

  playPaperSound(force = false) {
    if (!force && !appState.sfxEnabled) return;
    this.init();
    const now = this.ctx.currentTime;
    const bufferSize = this.ctx.sampleRate * 0.13;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.4));
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1150, now);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.075, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    noise.start(now);
  },

  playSuccessChime(force = false) {
    if (!force && !appState.sfxEnabled) return;
    this.init();
    const notes = [440, 554.37, 659.25, 880];
    notes.forEach((freq, idx) => {
      const now = this.ctx.currentTime + idx * 0.08;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.045, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.36);
    });
  },

  playErrorThud() {
    if (!appState.sfxEnabled) return;
    this.init();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(135, now);
    osc.frequency.exponentialRampToValueAtTime(72, now + 0.22);

    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.25);
  }
};

function updateAudioUI() {
  const btnFloat = document.getElementById("btn-audio-toggle");
  const btnModalMusic = document.getElementById("btn-modal-music-toggle");
  const btnModalSfx = document.getElementById("btn-modal-sfx-toggle");
  const themeSelect = document.getElementById("music-theme-select");
  const menuMusicLabel = document.getElementById("menu-music-label");

  if (SoundEngine.isPlaying) {
    btnFloat.textContent = "🔊 Música: ON";
    btnFloat.classList.add("playing");
    if (btnModalMusic) btnModalMusic.textContent = "🔊 Música: ON (Desligar)";
  } else {
    btnFloat.textContent = "🔇 Música: OFF";
    btnFloat.classList.remove("playing");
    if (btnModalMusic) btnModalMusic.textContent = "🔇 Música: OFF (Ligar)";
  }

  if (btnModalSfx) {
    btnModalSfx.textContent = appState.sfxEnabled ? "🔊 Efeitos: ON" : "🔇 Efeitos: OFF";
  }

  if (themeSelect) {
    themeSelect.value = appState.musicTheme;
  }

  if (menuMusicLabel) {
    menuMusicLabel.textContent = `Tema: ${THEME_NAMES[appState.musicTheme] || "Mistério Noturno"}`;
  }
}

// ============================================================================
// INICIALIZAÇÃO, PERSISTÊNCIA E EASTER EGG
// ============================================================================

document.addEventListener("DOMContentLoaded", () => {
  loadSavedData();
  applyCoverPersonalization();
  bindUIEvents();
  setupEasterEggListeners();
  updateAudioUI();
  updateTrophyCounterUI();
});

function loadSavedData() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.casesProgress) appState.casesProgress = parsed.casesProgress;
      if (parsed && parsed.secretUnlocked) appState.secretUnlocked = true;
      if (parsed && parsed.musicTheme) appState.musicTheme = parsed.musicTheme;
      if (typeof parsed.sfxEnabled === "boolean") appState.sfxEnabled = parsed.sfxEnabled;
    } catch (e) {
      console.warn("Save anterior ignorado.");
    }
  }
}

function saveData() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      casesProgress: appState.casesProgress,
      secretUnlocked: appState.secretUnlocked,
      musicTheme: appState.musicTheme,
      sfxEnabled: appState.sfxEnabled
    })
  );
  updateTrophyCounterUI();
}

function updateTrophyCounterUI() {
  const unlockedCount = TROPHIES_CATALOG.filter((t) => t.check(appState)).length;
  const el = document.getElementById("menu-trophy-counter");
  if (el) {
    el.textContent = `${unlockedCount} de ${TROPHIES_CATALOG.length} conquistas`;
  }
}

function renderTrophiesModal() {
  const grid = document.getElementById("trophies-grid");
  grid.innerHTML = "";

  TROPHIES_CATALOG.forEach((trophy) => {
    const isUnlocked = trophy.check(appState);
    const card = document.createElement("div");
    card.className = `trophy-card ${isUnlocked ? "unlocked" : ""}`;
    card.innerHTML = `
      <div class="trophy-icon">${isUnlocked ? trophy.icon : "🔒"}</div>
      <div>
        <strong>${trophy.title}</strong>
        <p>${trophy.desc}</p>
      </div>
    `;
    grid.appendChild(card);
  });

  document.getElementById("modal-trophies").classList.remove("hidden");
}

function setupEasterEggListeners() {
  const stamps = document.querySelectorAll("#screen-intro .stamp-confidential, #secret-stamp-trigger");
  stamps.forEach((stamp) => {
    stamp.style.cursor = "pointer";
    stamp.setAttribute("role", "button");
    stamp.setAttribute("tabindex", "0");

    stamp.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      triggerSecretEasterEgg();
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
    if (e.key && e.key.length === 1) {
      typedBuffer = (typedBuffer + e.key.toUpperCase()).slice(-10);
      if (typedBuffer.endsWith("DIANA")) {
        typedBuffer = "";
        triggerSecretEasterEgg();
      }
    }
  });
}

function triggerSecretEasterEgg() {
  appState.secretUnlocked = true;
  saveData();
  SoundEngine.playSuccessChime();

  const btnHubSecret = document.getElementById("btn-open-secret-envelope");
  if (btnHubSecret) btnHubSecret.classList.remove("hidden");

  openSecretEggModal();
}

function openSecretEggModal() {
  document.getElementById("secret-egg-title").textContent =
    GAME_COLLECTION.secretLetterTitle || "Arquivo Ultrassecreto #00 — Para Diana";
  document.getElementById("secret-egg-body").textContent =
    GAME_COLLECTION.secretLetterContent ||
    "OIII DIANA, VOCÊ ACHOU MEU SEGREDINHO KKK!";
  document.getElementById("modal-secret-egg").classList.remove("hidden");
}

function getActiveCaseData() {
  return GAME_COLLECTION.cases.find((c) => c.id === appState.activeCaseId);
}

function getActiveCaseState() {
  const caseId = appState.activeCaseId;
  if (!appState.casesProgress[caseId]) {
    appState.casesProgress[caseId] = {
      currentStage: 1,
      unlockedStages: [1],
      completedStages: [],
      examinedDocs: [],
      discoveredSecrets: [],
      highlightedDocs: [],
      savedClues: [],
      customThreads: [],
      credibility: 3,
      cooldownUntil: 0,
      selectedDocId: null,
      hintVisible: false,
      solved: false
    };
  }
  return appState.casesProgress[caseId];
}

function applyCoverPersonalization() {
  document.title = `${GAME_COLLECTION.mainTitle} — ${GAME_COLLECTION.friendName}`;
  document.getElementById("intro-series-code").textContent = GAME_COLLECTION.seriesCode;
  document.getElementById("intro-main-title").textContent = GAME_COLLECTION.mainTitle;
  document.getElementById("intro-friend-name").textContent = GAME_COLLECTION.friendName;
  document.getElementById("intro-dedication-text").textContent = GAME_COLLECTION.dedicationText;
  document.getElementById("finale-friend-name").textContent = GAME_COLLECTION.friendName;
}

// ============================================================================
// ABA LATERAL RETRÁTIL DE POST-ITS
// ============================================================================

function togglePostitDrawer(forceState) {
  if (typeof forceState === "boolean") {
    appState.postitDrawerOpen = forceState;
  } else {
    appState.postitDrawerOpen = !appState.postitDrawerOpen;
  }
  const drawer = document.getElementById("postit-side-drawer");
  if (drawer) {
    drawer.classList.toggle("collapsed", !appState.postitDrawerOpen);
  }
}

function renderPostitDrawer(pulseNew = false) {
  const caseData = getActiveCaseData();
  const state = getActiveCaseState();
  const listEl = document.getElementById("postit-drawer-list");
  const countHeader = document.getElementById("postit-count");
  const countTab = document.getElementById("postit-tab-count");
  const tabBtn = document.getElementById("postit-drawer-tab");

  if (!caseData || !state || !listEl) return;

  const discoveredDocs = caseData.documents.filter(
    (doc) => state.discoveredSecrets.includes(doc.id) && doc.secretClue
  );

  if (countHeader) countHeader.textContent = discoveredDocs.length;
  if (countTab) countTab.textContent = discoveredDocs.length;

  if (pulseNew && tabBtn) {
    tabBtn.classList.remove("pulse-new");
    void tabBtn.offsetWidth;
    tabBtn.classList.add("pulse-new");
  }

  if (discoveredDocs.length === 0) {
    listEl.innerHTML = `
      <div class="postit-empty-state">
        Nenhum post-it ainda.<br><br>
        Use a <strong>🔍 Lupa</strong> ou a <strong>🔦 Luz Negra (UV)</strong> sobre os papéis da mesa para revelar pistas ocultas!
      </div>
    `;
    return;
  }

  listEl.innerHTML = "";
  discoveredDocs.forEach((doc) => {
    const note = document.createElement("div");
    note.className = "sticky-note-item";
    note.innerHTML = `
      <div class="sticky-note-pin"></div>
      <div class="sticky-note-meta">
        <span>PROVA ${doc.id}</span>
        <span>${doc.type}</span>
      </div>
      <div class="sticky-note-title">${doc.title}</div>
      <div class="sticky-note-text">${doc.secretClue}</div>
      <button type="button" class="sticky-note-action">📄 Abrir documento</button>
    `;

    note.querySelector(".sticky-note-action").addEventListener("click", () => {
      openDocumentModal(doc.id);
    });

    listEl.appendChild(note);
  });
}

// ============================================================================
// NAVEGAÇÃO ENTRE TELAS
// ============================================================================

function switchScreen(screenName) {
  appState.screen = screenName;
  document.getElementById("screen-intro").classList.add("hidden");
  document.getElementById("screen-cases").classList.add("hidden");
  document.getElementById("screen-board").classList.add("hidden");
  document.getElementById("screen-finale").classList.add("hidden");

  if (screenName === "intro") {
    document.getElementById("screen-intro").classList.remove("hidden");
    updateTrophyCounterUI();
  } else if (screenName === "cases") {
    document.getElementById("screen-cases").classList.remove("hidden");
    renderCasesHub();
  } else if (screenName === "board") {
    document.getElementById("screen-board").classList.remove("hidden");
    initP5IfNeeded();
    renderBoardUI();
  } else if (screenName === "finale") {
    document.getElementById("screen-finale").classList.remove("hidden");
    renderFinaleUI();
  }
}

// ============================================================================
// TELA 2: CENTRAL DE SELEÇÃO DOS 3 CASOS
// ============================================================================

function renderCasesHub() {
  const grid = document.getElementById("cases-grid");
  grid.innerHTML = "";

  const btnHubSecret = document.getElementById("btn-open-secret-envelope");
  if (btnHubSecret) {
    btnHubSecret.classList.toggle("hidden", !appState.secretUnlocked);
  }

  let totalSolvedCount = 0;

  GAME_COLLECTION.cases.forEach((caseItem, index) => {
    const progress = appState.casesProgress[caseItem.id];
    const totalStages = caseItem.stages.length;
    const completedCount = progress ? progress.completedStages.length : 0;
    const isSolved = progress && progress.solved;
    if (isSolved) totalSolvedCount++;

    const pct = Math.round((completedCount / totalStages) * 100);

    let statusText = "Não iniciado";
    let buttonLabel = "Abrir Pasta do Caso";
    if (isSolved) {
      statusText = "✅ Caso Solucionado";
      buttonLabel = "Rever Caso / Conclusão";
    } else if (completedCount > 0 || (progress && progress.examinedDocs.length > 0)) {
      statusText = `Em andamento (${completedCount}/${totalStages} etapas)`;
      buttonLabel = "Continuar Investigação";
    }

    const card = document.createElement("article");
    card.className = `case-folder-card ${isSolved ? "solved-folder" : ""}`;
    card.setAttribute("data-tab-label", `PASTA 0${index + 1} // ${caseItem.difficulty.toUpperCase()}`);
    card.innerHTML = `
      <div>
        <span class="difficulty-pill ${caseItem.difficultyClass}">
          Nível ${caseItem.difficulty} • ~${caseItem.estimatedTime}
        </span>
        <p class="case-code">${caseItem.caseCode}</p>
        <h3>${caseItem.title}</h3>
        <p class="case-folder-desc">${caseItem.shortDescription}</p>
      </div>
      <div>
        <div class="case-folder-meta">
          <div><strong>Envelopes:</strong> ${totalStages} etapas (${caseItem.documents.length} evidências)</div>
          <div><strong>Status:</strong> ${statusText}</div>
          <div class="folder-progress-bar">
            <div class="folder-progress-fill" style="width: ${pct}%;"></div>
          </div>
        </div>
        <button class="btn-primary" style="width: 100%;">${buttonLabel}</button>
      </div>
    `;

    card.querySelector("button").addEventListener("click", () => {
      SoundEngine.playPaperSound();
      openCase(caseItem.id);
    });

    grid.appendChild(card);
  });

  document.getElementById("hub-overall-progress").textContent =
    `${totalSolvedCount} de ${GAME_COLLECTION.cases.length} Casos Solucionados`;
}

function openCase(caseId) {
  appState.activeCaseId = caseId;
  appState.pendingThreadDocId = null;
  togglePostitDrawer(false);
  setDeskTool("inspect");

  const caseData = getActiveCaseData();
  const state = getActiveCaseState();

  document.getElementById("board-case-title").textContent = caseData.title;
  document.getElementById("board-difficulty-badge").textContent = `NÍVEL ${caseData.difficulty.toUpperCase()}`;
  document.getElementById("summary-title").textContent = caseData.initialSummaryTitle;
  document.getElementById("summary-body").textContent = caseData.initialSummaryText;
  document.getElementById("finale-personal-message").textContent = caseData.finaleMessage;

  switchScreen("board");

  if (state.examinedDocs.length === 0 && state.completedStages.length === 0) {
    document.getElementById("modal-summary").classList.remove("hidden");
  }
}

// ============================================================================
// FERRAMENTAS DA MESA
// ============================================================================

function setDeskTool(toolName) {
  appState.deskTool = toolName;
  appState.pendingThreadDocId = null;

  document.getElementById("btn-tool-inspect").classList.toggle("active", toolName === "inspect");
  document.getElementById("btn-tool-magnifier").classList.toggle("active", toolName === "magnifier");
  document.getElementById("btn-tool-uv").classList.toggle("active", toolName === "uv");
  document.getElementById("btn-tool-thread").classList.toggle("active", toolName === "thread");

  const hintEl = document.getElementById("canvas-mode-hint");
  if (toolName === "inspect") {
    hintEl.textContent = "💡 Modo Examinar: clique em qualquer documento para ler e usar o marca-texto.";
  } else if (toolName === "magnifier") {
    hintEl.textContent = "🔍 Lupa Forense ativa: passe sobre os documentos para salvar post-its na aba lateral direita!";
  } else if (toolName === "uv") {
    hintEl.textContent = "🔦 Luz Negra (UV) ativa: ilumine os documentos para revelar pistas e salvar na aba de post-its!";
  } else if (toolName === "thread") {
    hintEl.textContent = "🧵 Modo Conexão: clique no primeiro documento e depois no segundo para prender um fio vermelho.";
  }
}

// ============================================================================
// TELA 3: RENDERIZAÇÃO DA MESA E PAINEL ANTI-CHUTE
// ============================================================================

function renderBoardUI() {
  renderEnvelopesBar();
  renderCurrentStagePanel();
  updateClueCounter();
  renderPostitDrawer(false);
  rebuildCanvasDocuments();
  checkCooldownTimer();
}

function renderEnvelopesBar() {
  const bar = document.getElementById("envelopes-bar");
  bar.innerHTML = "";
  const caseData = getActiveCaseData();
  const state = getActiveCaseState();

  caseData.stages.forEach((stage) => {
    const isUnlocked = state.unlockedStages.includes(stage.id);
    const isCompleted = state.completedStages.includes(stage.id);
    const isCurrent = state.currentStage === stage.id;

    const btn = document.createElement("button");
    btn.className = "envelope-tab";

    let statusIcon = "🔒";
    if (isCompleted) {
      btn.classList.add("completed");
      statusIcon = "✅";
    } else if (isCurrent) {
      btn.classList.add("active");
      statusIcon = "📂";
    } else if (isUnlocked) {
      btn.classList.add("active");
      statusIcon = "✉️";
    } else {
      btn.classList.add("locked");
    }

    btn.innerHTML = `<span>${statusIcon}</span> <span>${stage.envelopeLabel}</span>`;
    btn.disabled = !isUnlocked;

    if (isUnlocked) {
      btn.addEventListener("click", () => {
        SoundEngine.playPaperSound();
        state.currentStage = stage.id;
        state.hintVisible = false;
        renderBoardUI();
      });
    }

    bar.appendChild(btn);
  });
}

function updateCredibilityDisplay() {
  const state = getActiveCaseState();
  const medals = "🎖️".repeat(Math.max(0, state.credibility)) + "✖️".repeat(Math.max(0, 3 - state.credibility));
  document.getElementById("credibility-meter").textContent = `Credibilidade: ${medals}`;
}

function renderCurrentStagePanel() {
  const caseData = getActiveCaseData();
  const state = getActiveCaseState();
  const stage = caseData.stages.find((s) => s.id === state.currentStage);
  if (!stage) return;

  const isCompleted = state.completedStages.includes(stage.id);

  document.getElementById("step-label").textContent =
    `ETAPA ${stage.id} DE ${caseData.stages.length}`;
  updateCredibilityDisplay();

  document.getElementById("step-title").textContent = stage.title;
  document.getElementById("step-objective").textContent = stage.objective;
  document.getElementById("question-text").textContent = `1. ${stage.question}`;

  const optionsContainer = document.getElementById("options-container");
  optionsContainer.innerHTML = "";

  stage.options.forEach((opt) => {
    const label = document.createElement("label");
    label.className = "option-item";

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "stage-option";
    radio.value = opt.id;
    if (isCompleted && opt.id === stage.correctOptionId) {
      radio.checked = true;
    }

    const span = document.createElement("span");
    span.textContent = opt.text;

    label.appendChild(radio);
    label.appendChild(span);
    optionsContainer.appendChild(label);
  });

  const proofSelect = document.getElementById("proof-doc-select");
  proofSelect.innerHTML = '<option value="">-- Selecione qual documento prova sua resposta --</option>';
  const availableDocs = getAvailableDocuments();
  availableDocs.forEach((doc) => {
    const opt = document.createElement("option");
    opt.value = doc.id;
    opt.textContent = `${doc.id} — ${doc.title}`;
    if (isCompleted && doc.id === stage.proofDocId) {
      opt.selected = true;
    }
    proofSelect.appendChild(opt);
  });

  const textContainer = document.getElementById("text-answer-container");
  const textInput = document.getElementById("text-answer-input");
  textInput.value = "";
  textContainer.classList.toggle("hidden", !stage.allowTextInput);

  const feedbackBox = document.getElementById("feedback-box");
  const hintBox = document.getElementById("hint-box");
  hintBox.textContent = `💡 Dica: ${stage.hint}`;
  hintBox.classList.toggle("hidden", !state.hintVisible);

  if (isCompleted) {
    feedbackBox.className = "feedback-box success";
    feedbackBox.textContent = stage.successFeedback;
    feedbackBox.classList.remove("hidden");
  } else {
    feedbackBox.classList.add("hidden");
  }
}

function checkCooldownTimer() {
  const state = getActiveCaseState();
  const banner = document.getElementById("cooldown-banner");
  const submitBtn = document.getElementById("btn-submit-answer");

  if (cooldownInterval) clearInterval(cooldownInterval);

  const updateTick = () => {
    const remaining = Math.ceil((state.cooldownUntil - Date.now()) / 1000);
    if (remaining > 0) {
      banner.classList.remove("hidden");
      banner.textContent = `⏳ Credibilidade esgotada! Releia os documentos na mesa (${remaining}s para nova tentativa).`;
      submitBtn.disabled = true;
      submitBtn.style.opacity = "0.5";
    } else {
      banner.classList.add("hidden");
      submitBtn.disabled = false;
      submitBtn.style.opacity = "1";
      if (state.credibility <= 0) {
        state.credibility = 3;
        updateCredibilityDisplay();
        saveData();
      }
      clearInterval(cooldownInterval);
    }
  };

  if (state.cooldownUntil > Date.now()) {
    updateTick();
    cooldownInterval = setInterval(updateTick, 500);
  } else {
    banner.classList.add("hidden");
    submitBtn.disabled = false;
    submitBtn.style.opacity = "1";
  }
}

function handleAnswerSubmit() {
  const caseData = getActiveCaseData();
  const state = getActiveCaseState();
  if (state.cooldownUntil > Date.now()) return;

  const stage = caseData.stages.find((s) => s.id === state.currentStage);
  if (!stage) return;

  const selectedRadio = document.querySelector('input[name="stage-option"]:checked');
  const typedText = document.getElementById("text-answer-input").value.trim().toLowerCase();
  const selectedProof = document.getElementById("proof-doc-select").value;
  const expectedProof = stage.proofDocId;

  const feedbackBox = document.getElementById("feedback-box");

  if (!selectedRadio && (!stage.allowTextInput || typedText.length === 0)) {
    SoundEngine.playErrorThud();
    feedbackBox.className = "feedback-box error";
    feedbackBox.textContent = "Escolha uma alternativa antes de apresentar sua dedução.";
    feedbackBox.classList.remove("hidden");
    return;
  }

  if (!selectedProof) {
    SoundEngine.playErrorThud();
    feedbackBox.className = "feedback-box error";
    feedbackBox.textContent = "Anexe qual documento na mesa comprova sua resposta.";
    feedbackBox.classList.remove("hidden");
    return;
  }

  let optionCorrect = false;
  if (selectedRadio && selectedRadio.value === stage.correctOptionId) {
    optionCorrect = true;
  } else if (stage.allowTextInput && typedText.length > 2 && Array.isArray(stage.acceptedKeywords)) {
    optionCorrect = stage.acceptedKeywords.some((kw) => typedText.includes(kw.toLowerCase()));
  }

  const proofCorrect = !expectedProof || selectedProof === expectedProof;

  if (optionCorrect && !proofCorrect) {
    SoundEngine.playErrorThud();
    state.credibility = Math.max(0, state.credibility - 1);
    updateCredibilityDisplay();
    feedbackBox.className = "feedback-box error";
    feedbackBox.textContent =
      `A conclusão faz sentido, mas o documento ${selectedProof} não é a prova principal disso. Verifique outro papel na mesa!`;
    feedbackBox.classList.remove("hidden");
    handlePenaltyIfNeeded(state);
    saveData();
    return;
  }

  if (!optionCorrect) {
    SoundEngine.playErrorThud();
    state.credibility = Math.max(0, state.credibility - 1);
    updateCredibilityDisplay();
    feedbackBox.className = "feedback-box error";
    feedbackBox.textContent =
      "Essa hipótese não se sustenta diante das evidências. Abra os depoimentos, use o marca-texto e compare os horários antes de tentar novamente.";
    feedbackBox.classList.remove("hidden");
    handlePenaltyIfNeeded(state);
    saveData();
    return;
  }

  SoundEngine.playSuccessChime();
  state.credibility = 3;
  if (!state.completedStages.includes(stage.id)) {
    state.completedStages.push(stage.id);
  }

  feedbackBox.className = "feedback-box success";
  feedbackBox.textContent = stage.successFeedback;
  feedbackBox.classList.remove("hidden");

  const nextStageId = stage.id + 1;
  const hasNextStage = caseData.stages.some((s) => s.id === nextStageId);

  if (hasNextStage) {
    if (!state.unlockedStages.includes(nextStageId)) {
      state.unlockedStages.push(nextStageId);
    }
    saveData();
    renderEnvelopesBar();

    setTimeout(() => {
      state.currentStage = nextStageId;
      state.hintVisible = false;
      renderBoardUI();
    }, 1800);
  } else {
    state.solved = true;
    saveData();
    renderEnvelopesBar();
    setTimeout(() => {
      switchScreen("finale");
    }, 2000);
  }
}

function handlePenaltyIfNeeded(state) {
  if (state.credibility <= 0) {
    state.cooldownUntil = Date.now() + 15000;
    checkCooldownTimer();
  }
}

function resetCurrentCase() {
  if (!confirm("Deseja reiniciar este caso do zero?")) return;
  const caseId = appState.activeCaseId;
  delete appState.casesProgress[caseId];
  saveData();
  openCase(caseId);
}

// ============================================================================
// MODAIS DE DOCUMENTOS, MARCA-TEXTO E QUADRO DE PISTAS
// ============================================================================

function formatTextWithHighlights(rawText, keywords, shouldHighlight) {
  let safeHtml = rawText
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  if (!shouldHighlight || !Array.isArray(keywords) || keywords.length === 0) {
    return safeHtml;
  }

  const sorted = [...keywords].sort((a, b) => b.length - a.length);
  sorted.forEach((kw) => {
    const escapedKw = kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`(${escapedKw})`, "gi");
    safeHtml = safeHtml.replace(regex, '<mark class="clue-highlight">$1</mark>');
  });

  return safeHtml;
}

function renderDocumentBodyText(doc) {
  const state = getActiveCaseState();
  const isHighlighted = state.highlightedDocs && state.highlightedDocs.includes(doc.id);
  const bodyEl = document.getElementById("doc-body");
  bodyEl.innerHTML = formatTextWithHighlights(doc.content, doc.keywords, isHighlighted);

  const btnHighlight = document.getElementById("btn-highlight-keywords");
  const hintHighlight = document.getElementById("highlight-status-hint");

  if (isHighlighted) {
    btnHighlight.classList.add("active");
    btnHighlight.textContent = "🖍️ Remover Grifo";
    hintHighlight.textContent = "Trechos-chave destacados em amarelo!";
  } else {
    btnHighlight.classList.remove("active");
    btnHighlight.textContent = "🖍️ Grifar Palavras-Chave";
    hintHighlight.textContent = "Destaca horários, nomes e trechos suspeitos";
  }
}

function toggleHighlightCurrentDoc() {
  const caseData = getActiveCaseData();
  const state = getActiveCaseState();
  const doc = caseData.documents.find((d) => d.id === state.selectedDocId);
  if (!doc) return;

  if (!state.highlightedDocs) state.highlightedDocs = [];
  const idx = state.highlightedDocs.indexOf(doc.id);
  if (idx >= 0) {
    state.highlightedDocs.splice(idx, 1);
  } else {
    state.highlightedDocs.push(doc.id);
  }

  SoundEngine.playPaperSound();
  saveData();
  renderDocumentBodyText(doc);
}

function openDocumentModal(docId) {
  const caseData = getActiveCaseData();
  const state = getActiveCaseState();
  const doc = caseData.documents.find((d) => d.id === docId);
  if (!doc) return;

  SoundEngine.playPaperSound();
  state.selectedDocId = doc.id;
  if (!state.examinedDocs.includes(doc.id)) {
    state.examinedDocs.push(doc.id);
    saveData();
  }

  document.getElementById("doc-type-badge").textContent = doc.type;
  document.getElementById("doc-id-code").textContent = doc.id;
  document.getElementById("doc-title").textContent = doc.title;

  renderDocumentBodyText(doc);

  const previewEl = document.getElementById("doc-visual-preview");
  if (doc.previewSketch) {
    previewEl.textContent = `📋 Resumo rápido: ${doc.previewSketch}`;
    previewEl.classList.remove("hidden");
  } else {
    previewEl.classList.add("hidden");
  }

  const secretEl = document.getElementById("doc-secret-note");
  const secretLockedEl = document.getElementById("doc-secret-locked");

  if (doc.secretClue) {
    if (state.discoveredSecrets.includes(doc.id)) {
      secretEl.innerHTML = `🟨 POST-IT SALVO NA ABA LATERAL:<br>${doc.secretClue}`;
      secretEl.classList.remove("hidden");
      secretLockedEl.classList.add("hidden");
    } else {
      secretEl.classList.add("hidden");
      secretLockedEl.classList.remove("hidden");
    }
  } else {
    secretEl.classList.add("hidden");
    secretLockedEl.classList.add("hidden");
  }

  updateToggleClueButton();
  document.getElementById("modal-document").classList.remove("hidden");
}

function updateToggleClueButton() {
  const state = getActiveCaseState();
  const btn = document.getElementById("btn-toggle-clue");
  const isSaved = state.savedClues.includes(state.selectedDocId);

  if (isSaved) {
    btn.textContent = "✓ Registrada no Quadro de Pistas (Remover)";
    btn.classList.remove("btn-primary");
    btn.classList.add("btn-secondary");
  } else {
    btn.textContent = "📌 Registrar no Quadro de Pistas";
    btn.classList.remove("btn-secondary");
    btn.classList.add("btn-primary");
  }
}

function toggleCurrentDocClue() {
  const state = getActiveCaseState();
  const id = state.selectedDocId;
  if (!id) return;

  SoundEngine.playPaperSound();
  const idx = state.savedClues.indexOf(id);
  if (idx >= 0) {
    state.savedClues.splice(idx, 1);
  } else {
    state.savedClues.push(id);
  }

  saveData();
  updateToggleClueButton();
  updateClueCounter();
}

function updateClueCounter() {
  const state = getActiveCaseState();
  const totalItems = new Set([...state.savedClues, ...state.discoveredSecrets]).size;
  document.getElementById("clue-count").textContent = totalItems;
}

function openCluesBoardModal() {
  const caseData = getActiveCaseData();
  const state = getActiveCaseState();
  const listEl = document.getElementById("clues-list");
  listEl.innerHTML = "";

  const allClueDocIds = Array.from(new Set([...state.savedClues, ...state.discoveredSecrets]));

  if (allClueDocIds.length === 0) {
    listEl.innerHTML =
      "<p>Nenhuma pista registrada neste caso ainda. Abra os documentos na mesa ou passe a <strong>Lupa</strong> / <strong>Luz Negra</strong> sobre eles!</p>";
  } else {
    allClueDocIds.forEach((docId) => {
      const doc = caseData.documents.find((d) => d.id === docId);
      if (!doc) return;

      const hasSecret = state.discoveredSecrets.includes(doc.id) && doc.secretClue;
      const secretHtml = hasSecret
        ? `<div class="clue-card-secret">🟨 <strong>Post-it Forense:</strong> ${doc.secretClue}</div>`
        : "";

      const card = document.createElement("div");
      card.className = "clue-card";
      card.innerHTML = `
        <div class="clue-card-header">
          <span><strong>${doc.id}</strong> — ${doc.title}</span>
          <span>${doc.type}</span>
        </div>
        <p>${doc.clueSummary}</p>
        ${secretHtml}
      `;
      listEl.appendChild(card);
    });
  }

  document.getElementById("modal-clues").classList.remove("hidden");
}

function renderFinaleUI() {
  const caseData = getActiveCaseData();
  document.getElementById("finale-title").textContent = `Solução: ${caseData.title}`;
  document.getElementById("finale-story").textContent = caseData.finaleStory;

  const recapList = document.getElementById("finale-clues-recap");
  recapList.innerHTML = "";
  caseData.finaleRecapPoints.forEach((point) => {
    const li = document.createElement("li");
    li.textContent = point;
    recapList.appendChild(li);
  });
}

// ============================================================================
// EVENTOS DE BOTÕES HTML
// ============================================================================

function bindUIEvents() {
  document.getElementById("btn-audio-toggle").addEventListener("click", () => {
    SoundEngine.toggleMusic();
  });

  document.getElementById("btn-enter-hub").addEventListener("click", () => {
    SoundEngine.startMusic();
    SoundEngine.playPaperSound();
    switchScreen("cases");
  });

  // Aba lateral de Post-its
  document.getElementById("postit-drawer-tab").addEventListener("click", () => {
    SoundEngine.playPaperSound();
    togglePostitDrawer();
  });
  document.getElementById("btn-toggle-postit-drawer").addEventListener("click", () => {
    SoundEngine.playPaperSound();
    togglePostitDrawer();
  });
  document.getElementById("btn-close-postit-drawer").addEventListener("click", () => {
    togglePostitDrawer(false);
  });

  // Modais do Menu
  document.getElementById("btn-open-trophies").addEventListener("click", () => {
    SoundEngine.playPaperSound();
    renderTrophiesModal();
  });
  document.getElementById("close-trophies-modal").addEventListener("click", () => {
    document.getElementById("modal-trophies").classList.add("hidden");
  });
  document.getElementById("btn-close-trophies").addEventListener("click", () => {
    document.getElementById("modal-trophies").classList.add("hidden");
  });

  document.getElementById("btn-open-manual").addEventListener("click", () => {
    SoundEngine.playPaperSound();
    document.getElementById("modal-manual").classList.remove("hidden");
  });
  document.getElementById("close-manual-modal").addEventListener("click", () => {
    document.getElementById("modal-manual").classList.add("hidden");
  });
  document.getElementById("btn-close-manual").addEventListener("click", () => {
    document.getElementById("modal-manual").classList.add("hidden");
  });

  document.getElementById("btn-open-audio-settings").addEventListener("click", () => {
    SoundEngine.playPaperSound();
    updateAudioUI();
    document.getElementById("modal-audio").classList.remove("hidden");
  });
  document.getElementById("close-audio-modal").addEventListener("click", () => {
    document.getElementById("modal-audio").classList.add("hidden");
  });
  document.getElementById("btn-close-audio").addEventListener("click", () => {
    document.getElementById("modal-audio").classList.add("hidden");
  });

  document.getElementById("btn-modal-music-toggle").addEventListener("click", () => {
    SoundEngine.toggleMusic();
  });
  document.getElementById("music-theme-select").addEventListener("change", (e) => {
    SoundEngine.setTheme(e.target.value);
  });
  document.getElementById("btn-modal-sfx-toggle").addEventListener("click", () => {
    SoundEngine.toggleSfx();
  });
  document.getElementById("btn-test-paper").addEventListener("click", () => {
    SoundEngine.playPaperSound(true);
  });
  document.getElementById("btn-test-chime").addEventListener("click", () => {
    SoundEngine.playSuccessChime(true);
  });

  document.getElementById("btn-back-title").addEventListener("click", () => switchScreen("intro"));
  document.getElementById("btn-back-cases").addEventListener("click", () => switchScreen("cases"));
  document.getElementById("btn-finale-all-cases").addEventListener("click", () => switchScreen("cases"));

  const btnOpenSecret = document.getElementById("btn-open-secret-envelope");
  if (btnOpenSecret) {
    btnOpenSecret.addEventListener("click", () => {
      SoundEngine.playPaperSound();
      openSecretEggModal();
    });
  }

  document.getElementById("close-secret-egg-modal").addEventListener("click", () => {
    document.getElementById("modal-secret-egg").classList.add("hidden");
  });
  document.getElementById("btn-close-secret-egg").addEventListener("click", () => {
    document.getElementById("modal-secret-egg").classList.add("hidden");
  });

  document.getElementById("btn-tool-inspect").addEventListener("click", () => setDeskTool("inspect"));
  document.getElementById("btn-tool-magnifier").addEventListener("click", () => setDeskTool("magnifier"));
  document.getElementById("btn-tool-uv").addEventListener("click", () => setDeskTool("uv"));
  document.getElementById("btn-tool-thread").addEventListener("click", () => setDeskTool("thread"));
  document.getElementById("btn-clear-threads").addEventListener("click", () => {
    const state = getActiveCaseState();
    state.customThreads = [];
    appState.pendingThreadDocId = null;
    saveData();
  });

  document.getElementById("btn-summary").addEventListener("click", () => {
    SoundEngine.playPaperSound();
    document.getElementById("modal-summary").classList.remove("hidden");
  });

  document.getElementById("close-summary-modal").addEventListener("click", () => {
    document.getElementById("modal-summary").classList.add("hidden");
  });
  document.getElementById("btn-close-summary").addEventListener("click", () => {
    document.getElementById("modal-summary").classList.add("hidden");
  });

  document.getElementById("btn-clues").addEventListener("click", () => {
    SoundEngine.playPaperSound();
    openCluesBoardModal();
  });
  document.getElementById("close-clues-modal").addEventListener("click", () => {
    document.getElementById("modal-clues").classList.add("hidden");
  });

  document.getElementById("close-doc-modal").addEventListener("click", () => {
    document.getElementById("modal-document").classList.add("hidden");
  });
  document.getElementById("btn-close-doc-footer").addEventListener("click", () => {
    document.getElementById("modal-document").classList.add("hidden");
  });

  document.getElementById("btn-highlight-keywords").addEventListener("click", toggleHighlightCurrentDoc);
  document.getElementById("btn-toggle-clue").addEventListener("click", toggleCurrentDocClue);
  document.getElementById("btn-submit-answer").addEventListener("click", handleAnswerSubmit);

  document.getElementById("btn-hint").addEventListener("click", () => {
    const state = getActiveCaseState();
    state.hintVisible = !state.hintVisible;
    document.getElementById("hint-box").classList.toggle("hidden", !state.hintVisible);
  });

  document.getElementById("btn-reset").addEventListener("click", resetCurrentCase);
  document.getElementById("btn-restart-all").addEventListener("click", resetCurrentCase);
  document.getElementById("btn-review-board").addEventListener("click", () => switchScreen("board"));
}

// ============================================================================
// CANVAS INTERATIVO COM p5.js (FIOS + LUPA + LUZ NEGRA UV)
// ============================================================================

function getAvailableDocuments() {
  const caseData = getActiveCaseData();
  const state = getActiveCaseState();
  if (!caseData || !state) return [];
  return caseData.documents.filter((doc) =>
    state.unlockedStages.includes(doc.stage)
  );
}

function rebuildCanvasDocuments() {
  if (!p5Instance) return;
  const docs = getAvailableDocuments();
  const w = p5Instance.width;
  const h = p5Instance.height;

  const cardW = Math.max(135, Math.min(188, w * 0.22));
  const cardH = cardW * 0.75;

  docCardsVisuals = docs.map((doc) => ({
    ...doc,
    px: doc.xRatio * w,
    py: doc.yRatio * h,
    w: cardW,
    h: cardH
  }));
}

function initP5IfNeeded() {
  if (p5Instance) {
    rebuildCanvasDocuments();
    return;
  }

  const sketch = (p) => {
    p.setup = () => {
      const container = document.getElementById("p5-canvas-container");
      const width = container.clientWidth || 760;
      const height = Math.max(460, Math.round(width * 0.68));
      const canvas = p.createCanvas(width, height);
      canvas.parent("p5-canvas-container");
      p.textFont("Courier Prime");
      rebuildCanvasDocuments();
    };

    p.windowResized = () => {
      const container = document.getElementById("p5-canvas-container");
      if (!container || container.clientWidth === 0) return;
      const width = container.clientWidth;
      const height = Math.max(460, Math.round(width * 0.68));
      p.resizeCanvas(width, height);
      rebuildCanvasDocuments();
    };

    p.draw = () => {
      if (appState.screen !== "board" || !appState.activeCaseId) return;
      drawDeskSurface(p);
      updateHoverState(p);
      drawDocumentCards(p);
      drawPinsAndThreadsOnTop(p);

      if (appState.deskTool === "magnifier") {
        drawMagnifierLens(p);
      } else if (appState.deskTool === "uv") {
        drawUvBlacklightEffect(p);
      }
    };

    p.mousePressed = () => {
      if (appState.screen !== "board") return;
      if (!document.getElementById("modal-document").classList.contains("hidden")) return;
      if (!document.getElementById("modal-clues").classList.contains("hidden")) return;
      if (!document.getElementById("modal-summary").classList.contains("hidden")) return;

      const clicked = getDocAtPosition(p.mouseX, p.mouseY);
      if (!clicked) return;

      if (appState.deskTool === "inspect") {
        openDocumentModal(clicked.id);
      } else if (appState.deskTool === "thread") {
        handleManualThreadClick(clicked.id);
      } else if (appState.deskTool === "magnifier" || appState.deskTool === "uv") {
        revealSecretWithForensicTool(clicked);
        togglePostitDrawer(true);
      }
    };

    p.touchMoved = () => {
      if (appState.screen !== "board") return;
      if (p.touches.length > 0 && (appState.deskTool === "magnifier" || appState.deskTool === "uv")) {
        const t = p.touches[0];
        const hit = getDocAtPosition(t.x, t.y);
        if (hit) {
          hoveredDocId = hit.id;
          revealSecretWithForensicTool(hit);
        }
        return false;
      }
    };

    p.touchStarted = () => {
      if (appState.screen !== "board") return;
      if (p.touches.length > 0) {
        const t = p.touches[0];
        const clicked = getDocAtPosition(t.x, t.y);
        if (clicked) {
          if (appState.deskTool === "thread") {
            handleManualThreadClick(clicked.id);
          } else if (appState.deskTool === "magnifier" || appState.deskTool === "uv") {
            hoveredDocId = clicked.id;
            revealSecretWithForensicTool(clicked);
            togglePostitDrawer(true);
          } else {
            openDocumentModal(clicked.id);
          }
          return false;
        }
      }
    };
  };

  p5Instance = new p5(sketch);
}

function handleManualThreadClick(docId) {
  const state = getActiveCaseState();
  SoundEngine.playPaperSound();

  if (!appState.pendingThreadDocId) {
    appState.pendingThreadDocId = docId;
    document.getElementById("canvas-mode-hint").textContent =
      `🧵 Alfinete selecionado em ${docId}. Clique no segundo documento para prender o fio vermelho!`;
    return;
  }

  if (appState.pendingThreadDocId !== docId) {
    const alreadyExists = state.customThreads.some(
      ([a, b]) =>
        (a === appState.pendingThreadDocId && b === docId) ||
        (a === docId && b === appState.pendingThreadDocId)
    );
    if (!alreadyExists) {
      state.customThreads.push([appState.pendingThreadDocId, docId]);
      saveData();
    }
  }
  appState.pendingThreadDocId = null;
  document.getElementById("canvas-mode-hint").textContent =
    "🧵 Conexão presa nos alfinetes! Clique em outros dois papéis para continuar ligando.";
}

function revealSecretWithForensicTool(docCard) {
  const state = getActiveCaseState();
  if (!state.discoveredSecrets.includes(docCard.id) && docCard.secretClue) {
    state.discoveredSecrets.push(docCard.id);
    SoundEngine.playSuccessChime();
    updateClueCounter();
    renderPostitDrawer(true);
    saveData();
  }
}

function drawDeskSurface(p) {
  const caseData = getActiveCaseData();
  p.background(31, 47, 38);

  p.noStroke();
  p.fill(26, 39, 31);
  p.rect(14, 14, p.width - 28, p.height - 28, 8);

  p.fill(198, 181, 145);
  p.rect(24, 10, 210, 26, 6, 6, 0, 0);
  p.fill(44, 34, 30);
  p.textSize(11);
  p.textAlign(p.LEFT, p.CENTER);
  p.text(`PASTA: ${caseData ? caseData.caseCode : ""}`, 34, 23);

  p.stroke(255, 255, 255, 10);
  p.strokeWeight(1);
  for (let x = 30; x < p.width - 30; x += 40) {
    p.line(x, 40, x, p.height - 20);
  }
  for (let y = 40; y < p.height - 20; y += 40) {
    p.line(20, y, p.width - 20, y);
  }
}

function getPinCoords(card) {
  const isHovered = hoveredDocId === card.id;
  const angle = isHovered ? 0 : card.angle;
  const scale = isHovered ? 1.04 : 1.0;
  const localY = (-card.h / 2 + 3) * scale;
  return {
    x: card.px - Math.sin(angle) * localY,
    y: card.py + Math.cos(angle) * localY
  };
}

function drawPinsAndThreadsOnTop(p) {
  const state = getActiveCaseState();
  if (!state) return;

  const connectedDocIds = new Set();

  state.customThreads.forEach(([idA, idB]) => {
    const a = docCardsVisuals.find((c) => c.id === idA);
    const b = docCardsVisuals.find((c) => c.id === idB);
    if (a && b) {
      connectedDocIds.add(idA);
      connectedDocIds.add(idB);

      const pinA = getPinCoords(a);
      const pinB = getPinCoords(b);
      const midX = (pinA.x + pinB.x) / 2;
      const midY = (pinA.y + pinB.y) / 2 + 16;

      p.noFill();
      p.stroke(0, 0, 0, 75);
      p.strokeWeight(3);
      p.beginShape();
      p.vertex(pinA.x, pinA.y + 3);
      p.quadraticVertex(midX, midY + 3, pinB.x, pinB.y + 3);
      p.endShape();

      p.stroke(188, 36, 38, 235);
      p.strokeWeight(2.2);
      p.beginShape();
      p.vertex(pinA.x, pinA.y);
      p.quadraticVertex(midX, midY, pinB.x, pinB.y);
      p.endShape();
    }
  });

  if (appState.deskTool === "thread" && appState.pendingThreadDocId) {
    connectedDocIds.add(appState.pendingThreadDocId);
    const origin = docCardsVisuals.find((c) => c.id === appState.pendingThreadDocId);
    if (origin) {
      const pinO = getPinCoords(origin);
      p.stroke(230, 175, 55, 220);
      p.strokeWeight(2);
      p.line(pinO.x, pinO.y, p.mouseX, p.mouseY);
    }
  }

  docCardsVisuals.forEach((card) => {
    const isPinned =
      (state && state.savedClues.includes(card.id)) ||
      connectedDocIds.has(card.id);

    if (isPinned) {
      const pin = getPinCoords(card);
      p.noStroke();
      p.fill(0, 0, 0, 90);
      p.circle(pin.x + 2, pin.y + 2, 11);
      p.fill(175, 34, 36);
      p.circle(pin.x, pin.y, 11);
      p.fill(255, 210, 210);
      p.circle(pin.x - 2, pin.y - 2, 3.2);
    }
  });
}

function updateHoverState(p) {
  const hit = getDocAtPosition(p.mouseX, p.mouseY);
  hoveredDocId = hit ? hit.id : null;

  if ((appState.deskTool === "magnifier" || appState.deskTool === "uv") && hit) {
    revealSecretWithForensicTool(hit);
  }

  p.cursor(hit ? p.HAND : p.ARROW);
}

function getDocAtPosition(mx, my) {
  for (let i = docCardsVisuals.length - 1; i >= 0; i--) {
    const c = docCardsVisuals[i];
    if (
      mx >= c.px - c.w / 2 &&
      mx <= c.px + c.w / 2 &&
      my >= c.py - c.h / 2 &&
      my <= c.py + c.h / 2
    ) {
      return c;
    }
  }
  return null;
}

function drawDocumentCards(p) {
  const state = getActiveCaseState();
  docCardsVisuals.forEach((card) => {
    const isHovered = hoveredDocId === card.id;
    const isExamined = state && state.examinedDocs.includes(card.id);
    const hasSecretFound = state && state.discoveredSecrets.includes(card.id);

    p.push();
    p.translate(card.px, card.py);
    p.rotate(isHovered ? 0 : card.angle);
    if (isHovered) p.scale(1.04);

    p.noStroke();
    p.fill(0, 0, 0, isHovered ? 95 : 65);
    p.rect(-card.w / 2 + 4, -card.h / 2 + 5, card.w, card.h, 3);

    if (card.visualStyle === "note") {
      p.fill(247, 236, 181);
    } else if (card.visualStyle === "photo") {
      p.fill(235, 232, 224);
    } else {
      p.fill(244, 239, 225);
    }

    if (hasSecretFound) {
      p.stroke("#d49b1e");
      p.strokeWeight(2.5);
    } else {
      p.stroke(isHovered ? "#9e2a2b" : "#b8ad94");
      p.strokeWeight(isHovered ? 2.5 : 1);
    }
    p.rect(-card.w / 2, -card.h / 2, card.w, card.h, 3);

    p.noStroke();
    p.fill(44, 34, 30);
    p.rect(-card.w / 2, -card.h / 2, card.w, 20, 3, 3, 0, 0);

    p.fill(244, 239, 225);
    p.textSize(9.5);
    p.textAlign(p.LEFT, p.CENTER);
    p.text(`${card.id} • ${card.type}`, -card.w / 2 + 7, -card.h / 2 + 10);

    p.fill(44, 34, 30);
    p.textSize(11);
    p.textAlign(p.LEFT, p.TOP);
    p.text(card.title, -card.w / 2 + 8, -card.h / 2 + 25, card.w - 16, 34);

    if (hasSecretFound) {
      p.noStroke();
      p.fill(255, 240, 145);
      p.rect(-card.w / 2 + 6, 4, card.w - 12, 22, 3);
      p.fill(110, 72, 5);
      p.textSize(8.2);
      p.textAlign(p.LEFT, p.CENTER);
      p.text("🟨 POST-IT SALVO!", -card.w / 2 + 10, 15);
    } else {
      p.stroke(160, 150, 130);
      p.strokeWeight(1.2);
      for (let lineY = 10; lineY <= 26; lineY += 8) {
        p.line(-card.w / 2 + 8, lineY, card.w / 2 - 14, lineY);
      }
    }

    p.noStroke();
    p.textSize(8.5);
    p.textAlign(p.RIGHT, p.BOTTOM);
    if (isExamined) {
      p.fill(36, 92, 54);
      p.text("✓ LIDO", card.w / 2 - 7, card.h / 2 - 5);
    } else {
      p.fill(158, 42, 43);
      p.text("● NOVO", card.w / 2 - 7, card.h / 2 - 5);
    }

    p.pop();
  });
}

function drawMagnifierLens(p) {
  if (p.mouseX < 0 || p.mouseX > p.width || p.mouseY < 0 || p.mouseY > p.height) return;

  p.push();
  p.noFill();
  p.stroke(227, 190, 107);
  p.strokeWeight(3);
  p.circle(p.mouseX, p.mouseY, 74);

  p.fill(255, 248, 210, 45);
  p.noStroke();
  p.circle(p.mouseX, p.mouseY, 70);

  const hoveredCard = docCardsVisuals.find((c) => c.id === hoveredDocId);
  if (hoveredCard && hoveredCard.secretClue) {
    const label = `🟨 POST-IT SALVO (${hoveredCard.id}): ${hoveredCard.secretClue}`;
    p.fill(28, 22, 18, 245);
    p.stroke(227, 190, 107);
    p.strokeWeight(1.5);
    const boxW = Math.min(p.width - 20, Math.max(240, p.textWidth(label) + 24));
    const boxX = Math.min(p.width - boxW - 10, Math.max(10, p.mouseX - boxW / 2));
    const boxY = Math.max(40, p.mouseY - 64);
    p.rect(boxX, boxY, boxW, 28, 4);

    p.noStroke();
    p.fill(255, 235, 165);
    p.textSize(10);
    p.textAlign(p.LEFT, p.CENTER);
    p.text(label, boxX + 10, boxY + 14);
  }
  p.pop();
}

function drawUvBlacklightEffect(p) {
  p.push();
  p.noStroke();
  p.fill(12, 8, 28, 125);
  p.rect(0, 0, p.width, p.height);

  if (p.mouseX >= 0 && p.mouseX <= p.width && p.mouseY >= 0 && p.mouseY <= p.height) {
    p.fill(138, 79, 255, 55);
    p.circle(p.mouseX, p.mouseY, 120);
    p.fill(185, 140, 255, 70);
    p.circle(p.mouseX, p.mouseY, 75);

    p.noFill();
    p.stroke(185, 130, 255, 220);
    p.strokeWeight(2.5);
    p.circle(p.mouseX, p.mouseY, 120);

    const hoveredCard = docCardsVisuals.find((c) => c.id === hoveredDocId);
    if (hoveredCard && hoveredCard.secretClue) {
      const uvText = `🟨 POST-IT UV (${hoveredCard.id}): ${hoveredCard.secretClue}`;
      p.fill(22, 10, 48, 245);
      p.stroke(170, 110, 255);
      p.strokeWeight(1.5);
      const boxW = Math.min(p.width - 20, Math.max(250, p.textWidth(uvText) + 24));
      const boxX = Math.min(p.width - boxW - 10, Math.max(10, p.mouseX - boxW / 2));
      const boxY = Math.max(40, p.mouseY - 76);
      p.rect(boxX, boxY, boxW, 28, 4);

      p.noStroke();
      p.fill(216, 180, 255);
      p.textSize(10);
      p.textAlign(p.LEFT, p.CENTER);
      p.text(uvText, boxX + 10, boxY + 14);
    }
  }
  p.pop();
}