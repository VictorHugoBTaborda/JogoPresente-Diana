/**
 * ============================================================================
 * MOTOR DO JOGO INVESTIGATIVO (p5.js + Áudio Sintetizado + 3 Casos)
 * ============================================================================
 */

const STORAGE_KEY = "dossie_colecao_save_v2";

// Estado global da aplicação
let appState = {
  screen: "intro",         // 'intro' | 'cases' | 'board' | 'finale'
  activeCaseId: null,      // ID do caso selecionado ('caso-facil', 'caso-medio', 'caso-dificil')
  casesProgress: {}        // Progresso salvo individualmente por caso
};

let docCardsVisuals = [];
let hoveredDocId = null;
let p5Instance = null;

// ============================================================================
// SISTEMA DE ÁUDIO (MÚSICA DE MISTÉRIO + EFEITOS SONOROS SEM ARQUIVOS EXTERNOS)
// ============================================================================

const SoundEngine = {
  ctx: null,
  isPlaying: false,
  loopTimer: null,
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
    updateAudioButtonUI();
  },

  startMusic() {
    this.init();
    if (this.isPlaying) return;
    this.isPlaying = true;

    // Progressão de acordes menores suaves (estilo mistério/noir)
    const chords = [
      [146.83, 174.61, 220.00], // Dm
      [130.81, 164.81, 196.00], // C
      [116.54, 146.83, 174.61], // Bb
      [110.00, 138.59, 164.81]  // A
    ];

    const playAmbientStep = () => {
      if (!this.isPlaying || !this.ctx) return;
      const now = this.ctx.currentTime;
      const chord = chords[this.stepIndex % chords.length];

      chord.forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = i === 0 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.022, now + 0.8);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.4);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now);
        osc.stop(now + 3.5);
      });

      this.stepIndex++;
    };

    playAmbientStep();
    this.loopTimer = setInterval(playAmbientStep, 3600);
    updateAudioButtonUI();
  },

  stopMusic() {
    this.isPlaying = false;
    if (this.loopTimer) {
      clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
    updateAudioButtonUI();
  },

  // Efeito sonoro de papel virando ao abrir documento
  playPaperSound() {
    if (!this.isPlaying || !this.ctx) return;
    const now = this.ctx.currentTime;
    const bufferSize = this.ctx.sampleRate * 0.14;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.4));
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1100, now);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    noise.start(now);
  },

  // Efeito sonoro de confirmação / desbloqueio de envelope
  playSuccessChime() {
    if (!this.isPlaying || !this.ctx) return;
    const notes = [440, 554.37, 659.25];
    notes.forEach((freq, idx) => {
      const now = this.ctx.currentTime + idx * 0.09;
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

  // Efeito sonoro suave de erro
  playErrorThud() {
    if (!this.isPlaying || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(135, now);
    osc.frequency.exponentialRampToValueAtTime(75, now + 0.22);

    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.25);
  }
};

function updateAudioButtonUI() {
  const btn = document.getElementById("btn-audio-toggle");
  if (SoundEngine.isPlaying) {
    btn.textContent = "🔊 Música: ON";
    btn.classList.add("playing");
  } else {
    btn.textContent = "🔇 Música: OFF";
    btn.classList.remove("playing");
  }
}

// ============================================================================
// INICIALIZAÇÃO E PERSISTÊNCIA
// ============================================================================

document.addEventListener("DOMContentLoaded", () => {
  loadSavedData();
  applyCoverPersonalization();
  bindUIEvents();
});

function loadSavedData() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.casesProgress) {
        appState.casesProgress = parsed.casesProgress;
      }
    } catch (e) {
      console.warn("Progresso anterior ignorado.");
    }
  }
}

function saveData() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ casesProgress: appState.casesProgress })
  );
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
      savedClues: [],
      selectedDocId: null,
      hintVisible: false,
      solved: false
    };
  }
  return appState.casesProgress[caseId];
}

function applyCoverPersonalization() {
  document.title = GAME_COLLECTION.mainTitle;
  document.getElementById("intro-series-code").textContent = GAME_COLLECTION.seriesCode;
  document.getElementById("intro-main-title").textContent = GAME_COLLECTION.mainTitle;
  document.getElementById("intro-friend-name").textContent = GAME_COLLECTION.friendName;
  document.getElementById("intro-dedication-text").textContent = GAME_COLLECTION.dedicationText;
  document.getElementById("finale-friend-name").textContent = GAME_COLLECTION.friendName;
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

  GAME_COLLECTION.cases.forEach((caseItem) => {
    const progress = appState.casesProgress[caseItem.id];
    const totalStages = caseItem.stages.length;
    const completedCount = progress ? progress.completedStages.length : 0;
    const isSolved = progress && progress.solved;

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
    card.className = "case-folder-card";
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
          <div><strong>Envelopes:</strong> ${totalStages} etapas</div>
          <div><strong>Status:</strong> ${statusText}</div>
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
}

function openCase(caseId) {
  appState.activeCaseId = caseId;
  const caseData = getActiveCaseData();
  const state = getActiveCaseState();

  document.getElementById("board-case-title").textContent = caseData.title;
  document.getElementById("board-difficulty-badge").textContent = `NÍVEL ${caseData.difficulty.toUpperCase()}`;
  document.getElementById("summary-title").textContent = caseData.initialSummaryTitle;
  document.getElementById("summary-body").textContent = caseData.initialSummaryText;
  document.getElementById("finale-personal-message").textContent = caseData.finaleMessage;

  switchScreen("board");

  // Abre automaticamente o resumo inicial na primeira vez que entra no caso
  if (state.examinedDocs.length === 0 && state.completedStages.length === 0) {
    document.getElementById("modal-summary").classList.remove("hidden");
  }
}

// ============================================================================
// TELA 3: MESA DE INVESTIGAÇÃO E DEDUÇÃO
// ============================================================================

function renderBoardUI() {
  renderEnvelopesBar();
  renderCurrentStagePanel();
  updateClueCounter();
  rebuildCanvasDocuments();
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

function renderCurrentStagePanel() {
  const caseData = getActiveCaseData();
  const state = getActiveCaseState();
  const stage = caseData.stages.find((s) => s.id === state.currentStage);
  if (!stage) return;

  const isCompleted = state.completedStages.includes(stage.id);

  document.getElementById("step-label").textContent =
    `ETAPA ${stage.id} DE ${caseData.stages.length}`;
  document.getElementById("step-title").textContent = stage.title;
  document.getElementById("step-objective").textContent = stage.objective;
  document.getElementById("question-text").textContent = stage.question;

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

function handleAnswerSubmit() {
  const caseData = getActiveCaseData();
  const state = getActiveCaseState();
  const stage = caseData.stages.find((s) => s.id === state.currentStage);
  if (!stage) return;

  const selectedRadio = document.querySelector('input[name="stage-option"]:checked');
  const typedText = document.getElementById("text-answer-input").value.trim().toLowerCase();

  let isCorrect = false;
  if (selectedRadio && selectedRadio.value === stage.correctOptionId) {
    isCorrect = true;
  } else if (stage.allowTextInput && typedText.length > 2 && Array.isArray(stage.acceptedKeywords)) {
    isCorrect = stage.acceptedKeywords.some((kw) => typedText.includes(kw.toLowerCase()));
  }

  const feedbackBox = document.getElementById("feedback-box");

  if (!selectedRadio && (!stage.allowTextInput || typedText.length === 0)) {
    SoundEngine.playErrorThud();
    feedbackBox.className = "feedback-box error";
    feedbackBox.textContent = "Selecione uma alternativa antes de confirmar sua dedução.";
    feedbackBox.classList.remove("hidden");
    return;
  }

  if (!isCorrect) {
    SoundEngine.playErrorThud();
    feedbackBox.className = "feedback-box error";
    feedbackBox.textContent =
      "Essa hipótese não explica todas as evidências. Revise os documentos na mesa com atenção e tente novamente.";
    feedbackBox.classList.remove("hidden");
    return;
  }

  // Resposta correta!
  SoundEngine.playSuccessChime();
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
    }, 1700);
  } else {
    state.solved = true;
    saveData();
    renderEnvelopesBar();
    setTimeout(() => {
      switchScreen("finale");
    }, 1900);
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
// MODAIS DE DOCUMENTOS E QUADRO DE PISTAS
// ============================================================================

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
  document.getElementById("doc-body").textContent = doc.content;

  const previewEl = document.getElementById("doc-visual-preview");
  if (doc.previewSketch) {
    previewEl.textContent = `🔎 Destaque visual: ${doc.previewSketch}`;
    previewEl.classList.remove("hidden");
  } else {
    previewEl.classList.add("hidden");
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
  document.getElementById("clue-count").textContent = state.savedClues.length;
}

function openCluesBoardModal() {
  const caseData = getActiveCaseData();
  const state = getActiveCaseState();
  const listEl = document.getElementById("clues-list");
  listEl.innerHTML = "";

  if (state.savedClues.length === 0) {
    listEl.innerHTML =
      "<p>Nenhuma pista registrada neste caso ainda. Abra os documentos na mesa e clique em <strong>Registrar no Quadro de Pistas</strong>.</p>";
  } else {
    state.savedClues.forEach((docId) => {
      const doc = caseData.documents.find((d) => d.id === docId);
      if (!doc) return;

      const card = document.createElement("div");
      card.className = "clue-card";
      card.innerHTML = `
        <div class="clue-card-header">
          <span><strong>${doc.id}</strong> — ${doc.title}</span>
          <span>${doc.type}</span>
        </div>
        <p>${doc.clueSummary}</p>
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

  // Botão da Tela de Título: inicia a música ambiente e abre os 3 casos
  document.getElementById("btn-enter-hub").addEventListener("click", () => {
    SoundEngine.startMusic();
    SoundEngine.playPaperSound();
    switchScreen("cases");
  });

  document.getElementById("btn-back-title").addEventListener("click", () => {
    switchScreen("intro");
  });

  document.getElementById("btn-back-cases").addEventListener("click", () => {
    switchScreen("cases");
  });

  document.getElementById("btn-finale-all-cases").addEventListener("click", () => {
    switchScreen("cases");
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

  document.getElementById("btn-toggle-clue").addEventListener("click", toggleCurrentDocClue);
  document.getElementById("btn-submit-answer").addEventListener("click", handleAnswerSubmit);

  document.getElementById("btn-hint").addEventListener("click", () => {
    const state = getActiveCaseState();
    state.hintVisible = !state.hintVisible;
    document.getElementById("hint-box").classList.toggle("hidden", !state.hintVisible);
  });

  document.getElementById("btn-reset").addEventListener("click", resetCurrentCase);
  document.getElementById("btn-restart-all").addEventListener("click", resetCurrentCase);
  document.getElementById("btn-review-board").addEventListener("click", () => {
    switchScreen("board");
  });
}

// ============================================================================
// CANVAS INTERATIVO COM p5.js (MESA DE INVESTIGAÇÃO)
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

  const cardW = Math.max(135, Math.min(185, w * 0.22));
  const cardH = cardW * 0.72;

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
      const height = Math.max(430, Math.round(width * 0.65));
      const canvas = p.createCanvas(width, height);
      canvas.parent("p5-canvas-container");
      p.textFont("Courier Prime");
      rebuildCanvasDocuments();
    };

    p.windowResized = () => {
      const container = document.getElementById("p5-canvas-container");
      if (!container || container.clientWidth === 0) return;
      const width = container.clientWidth;
      const height = Math.max(430, Math.round(width * 0.65));
      p.resizeCanvas(width, height);
      rebuildCanvasDocuments();
    };

    p.draw = () => {
      if (appState.screen !== "board" || !appState.activeCaseId) return;
      drawDeskSurface(p);
      drawEvidenceThreads(p);
      updateHoverState(p);
      drawDocumentCards(p);
    };

    p.mousePressed = () => {
      if (appState.screen !== "board") return;
      if (!document.getElementById("modal-document").classList.contains("hidden")) return;
      if (!document.getElementById("modal-clues").classList.contains("hidden")) return;
      if (!document.getElementById("modal-summary").classList.contains("hidden")) return;

      const clicked = getDocAtPosition(p.mouseX, p.mouseY);
      if (clicked) {
        openDocumentModal(clicked.id);
      }
    };

    p.touchStarted = () => {
      if (appState.screen !== "board") return;
      if (p.touches.length > 0) {
        const t = p.touches[0];
        const clicked = getDocAtPosition(t.x, t.y);
        if (clicked) {
          openDocumentModal(clicked.id);
          return false;
        }
      }
    };
  };

  p5Instance = new p5(sketch);
}

function drawDeskSurface(p) {
  const caseData = getActiveCaseData();
  p.background(31, 47, 38);

  p.noStroke();
  p.fill(26, 39, 31);
  p.rect(14, 14, p.width - 28, p.height - 28, 8);

  // Aba da pasta com código do caso atual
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

function drawEvidenceThreads(p) {
  const state = getActiveCaseState();
  if (!state) return;
  const pinnedCards = docCardsVisuals.filter((c) =>
    state.savedClues.includes(c.id)
  );

  if (pinnedCards.length < 2) return;

  p.stroke(168, 46, 46, 190);
  p.strokeWeight(2);
  for (let i = 0; i < pinnedCards.length - 1; i++) {
    const a = pinnedCards[i];
    const b = pinnedCards[i + 1];
    p.line(a.px, a.py - a.h * 0.35, b.px, b.py - b.h * 0.35);
  }
}

function updateHoverState(p) {
  const hit = getDocAtPosition(p.mouseX, p.mouseY);
  hoveredDocId = hit ? hit.id : null;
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
    const isPinned = state && state.savedClues.includes(card.id);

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

    p.stroke(isHovered ? "#9e2a2b" : "#b8ad94");
    p.strokeWeight(isHovered ? 2.5 : 1);
    p.rect(-card.w / 2, -card.h / 2, card.w, card.h, 3);

    p.noStroke();
    p.fill(44, 34, 30);
    p.rect(-card.w / 2, -card.h / 2, card.w, 20, 3, 3, 0, 0);

    p.fill(244, 239, 225);
    p.textSize(9.5);
    p.textAlign(p.LEFT, p.CENTER);
    p.text(`${card.id} • ${card.type}`, -card.w / 2 + 7, -card.h / 2 + 10);

    p.fill(44, 34, 30);
    p.textSize(11.5);
    p.textAlign(p.LEFT, p.TOP);
    p.text(card.title, -card.w / 2 + 8, -card.h / 2 + 27, card.w - 16, 36);

    p.stroke(160, 150, 130);
    p.strokeWeight(1.2);
    for (let lineY = 12; lineY <= 30; lineY += 8) {
      p.line(-card.w / 2 + 8, lineY, card.w / 2 - 14, lineY);
    }

    p.noStroke();
    p.textSize(9);
    p.textAlign(p.RIGHT, p.BOTTOM);
    if (isExamined) {
      p.fill(36, 92, 54);
      p.text("✓ LIDO", card.w / 2 - 7, card.h / 2 - 5);
    } else {
      p.fill(158, 42, 43);
      p.text("● NOVO", card.w / 2 - 7, card.h / 2 - 5);
    }

    if (isPinned) {
      p.fill(158, 42, 43);
      p.circle(0, -card.h / 2 + 2, 11);
      p.fill(255, 180, 180);
      p.circle(-2, -card.h / 2, 3);
    }

    p.pop();
  });
}