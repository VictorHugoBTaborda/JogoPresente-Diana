/**
 * ============================================================================
 * MOTOR DO JOGO INVESTIGATIVO (p5.js + Gerenciamento de Estado + UI)
 * ============================================================================
 */

const STORAGE_KEY = "dossie_investigativo_save_v1";

// Estado explícito do jogo
let gameState = {
  screen: "intro",          // 'intro' | 'board' | 'finale'
  currentStage: 1,          // Etapa atual (1 até CASE_DATA.stages.length)
  unlockedStages: [1],      // Envelopes desbloqueados
  completedStages: [],      // Envelopes concluídos
  examinedDocs: [],         // IDs dos documentos já abertos
  savedClues: [],           // IDs dos documentos fixados no Quadro de Pistas
  selectedDocId: null,      // Documento aberto no modal atual
  hintVisible: false        // Se a dica da etapa atual está visível
};

// Variáveis auxiliares do Canvas p5.js
let docCardsVisuals = [];
let hoveredDocId = null;
let p5Instance = null;

// ============================================================================
// INICIALIZAÇÃO E PERSISTÊNCIA (localStorage)
// ============================================================================

document.addEventListener("DOMContentLoaded", () => {
  applyPersonalization();
  checkSavedProgress();
  bindUIEvents();
});

function applyPersonalization() {
  document.title = CASE_DATA.caseTitle;
  document.getElementById("intro-case-code").textContent = CASE_DATA.caseCode;
  document.getElementById("intro-title").textContent = CASE_DATA.caseTitle;
  document.getElementById("intro-friend-name").textContent = CASE_DATA.friendName;
  document.getElementById("intro-dedication-text").textContent = CASE_DATA.dedicationText;

  document.getElementById("board-case-title").textContent = CASE_DATA.caseTitle;
  document.getElementById("summary-title").textContent = CASE_DATA.initialSummaryTitle;
  document.getElementById("summary-body").textContent = CASE_DATA.initialSummaryText;

  document.getElementById("finale-friend-name").textContent = CASE_DATA.friendName;
  document.getElementById("finale-personal-message").textContent = CASE_DATA.finaleMessage;
}

function checkSavedProgress() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.currentStage) {
        document.getElementById("btn-continue").classList.remove("hidden");
      }
    } catch (e) {
      console.warn("Save corrompido ignorado.");
    }
  }
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
}

function loadProgress() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    gameState = JSON.parse(raw);
  }
}

function resetProgress() {
  if (!confirm("Deseja realmente apagar seu progresso e reiniciar o caso?")) return;
  localStorage.removeItem(STORAGE_KEY);
  gameState = {
    screen: "intro",
    currentStage: 1,
    unlockedStages: [1],
    completedStages: [],
    examinedDocs: [],
    savedClues: [],
    selectedDocId: null,
    hintVisible: false
  };
  switchScreen("intro");
  document.getElementById("btn-continue").classList.add("hidden");
}

// ============================================================================
// NAVEGAÇÃO ENTRE TELAS E RENDERIZAÇÃO DE INTERFACE
// ============================================================================

function switchScreen(screenName) {
  gameState.screen = screenName;
  document.getElementById("screen-intro").classList.add("hidden");
  document.getElementById("screen-board").classList.add("hidden");
  document.getElementById("screen-finale").classList.add("hidden");

  if (screenName === "intro") {
    document.getElementById("screen-intro").classList.remove("hidden");
  } else if (screenName === "board") {
    document.getElementById("screen-board").classList.remove("hidden");
    initP5IfNeeded();
    renderBoardUI();
  } else if (screenName === "finale") {
    document.getElementById("screen-finale").classList.remove("hidden");
    renderFinaleUI();
  }
  saveProgress();
}

function renderBoardUI() {
  renderEnvelopesBar();
  renderCurrentStagePanel();
  updateClueCounter();
  rebuildCanvasDocuments();
}

function renderEnvelopesBar() {
  const bar = document.getElementById("envelopes-bar");
  bar.innerHTML = "";

  CASE_DATA.stages.forEach((stage) => {
    const isUnlocked = gameState.unlockedStages.includes(stage.id);
    const isCompleted = gameState.completedStages.includes(stage.id);
    const isCurrent = gameState.currentStage === stage.id;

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
        gameState.currentStage = stage.id;
        gameState.hintVisible = false;
        renderBoardUI();
      });
    }

    bar.appendChild(btn);
  });
}

function renderCurrentStagePanel() {
  const stage = CASE_DATA.stages.find((s) => s.id === gameState.currentStage);
  if (!stage) return;

  const isCompleted = gameState.completedStages.includes(stage.id);

  document.getElementById("step-label").textContent =
    `ETAPA ${stage.id} DE ${CASE_DATA.stages.length}`;
  document.getElementById("step-title").textContent = stage.title;
  document.getElementById("step-objective").textContent = stage.objective;
  document.getElementById("question-text").textContent = stage.question;

  // Renderizar alternativas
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

  // Campo de texto opcional
  const textContainer = document.getElementById("text-answer-container");
  const textInput = document.getElementById("text-answer-input");
  textInput.value = "";
  if (stage.allowTextInput) {
    textContainer.classList.remove("hidden");
  } else {
    textContainer.classList.add("hidden");
  }

  // Feedback e Dicas
  const feedbackBox = document.getElementById("feedback-box");
  const hintBox = document.getElementById("hint-box");
  hintBox.textContent = `💡 Dica: ${stage.hint}`;
  hintBox.classList.toggle("hidden", !gameState.hintVisible);

  if (isCompleted) {
    feedbackBox.className = "feedback-box success";
    feedbackBox.textContent = stage.successFeedback;
    feedbackBox.classList.remove("hidden");
  } else {
    feedbackBox.classList.add("hidden");
  }
}

function handleAnswerSubmit() {
  const stage = CASE_DATA.stages.find((s) => s.id === gameState.currentStage);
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
    feedbackBox.className = "feedback-box error";
    feedbackBox.textContent = "Selecione uma alternativa antes de confirmar sua dedução.";
    feedbackBox.classList.remove("hidden");
    return;
  }

  if (!isCorrect) {
    feedbackBox.className = "feedback-box error";
    feedbackBox.textContent =
      "Essa hipótese não explica todas as evidências disponíveis. Revise os documentos na mesa com atenção e tente novamente.";
    feedbackBox.classList.remove("hidden");
    return;
  }

  // Resposta correta!
  if (!gameState.completedStages.includes(stage.id)) {
    gameState.completedStages.push(stage.id);
  }

  feedbackBox.className = "feedback-box success";
  feedbackBox.textContent = stage.successFeedback;
  feedbackBox.classList.remove("hidden");

  const nextStageId = stage.id + 1;
  const hasNextStage = CASE_DATA.stages.some((s) => s.id === nextStageId);

  if (hasNextStage) {
    if (!gameState.unlockedStages.includes(nextStageId)) {
      gameState.unlockedStages.push(nextStageId);
    }
    saveProgress();
    renderEnvelopesBar();

    // Avança automaticamente para o novo envelope após breve leitura
    setTimeout(() => {
      gameState.currentStage = nextStageId;
      gameState.hintVisible = false;
      renderBoardUI();
    }, 1800);
  } else {
    // Última etapa concluída -> Revelação Final
    saveProgress();
    renderEnvelopesBar();
    setTimeout(() => {
      switchScreen("finale");
    }, 2000);
  }
}

// ============================================================================
// MODAIS: DOCUMENTOS E QUADRO DE PISTAS
// ============================================================================

function openDocumentModal(docId) {
  const doc = CASE_DATA.documents.find((d) => d.id === docId);
  if (!doc) return;

  gameState.selectedDocId = doc.id;
  if (!gameState.examinedDocs.includes(doc.id)) {
    gameState.examinedDocs.push(doc.id);
    saveProgress();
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
  const btn = document.getElementById("btn-toggle-clue");
  const isSaved = gameState.savedClues.includes(gameState.selectedDocId);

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
  const id = gameState.selectedDocId;
  if (!id) return;

  const idx = gameState.savedClues.indexOf(id);
  if (idx >= 0) {
    gameState.savedClues.splice(idx, 1);
  } else {
    gameState.savedClues.push(id);
  }

  saveProgress();
  updateToggleClueButton();
  updateClueCounter();
}

function updateClueCounter() {
  document.getElementById("clue-count").textContent = gameState.savedClues.length;
}

function openCluesBoardModal() {
  const listEl = document.getElementById("clues-list");
  listEl.innerHTML = "";

  if (gameState.savedClues.length === 0) {
    listEl.innerHTML =
      "<p>Nenhuma pista registrada ainda. Abra os documentos na mesa e clique em <strong>Registrar no Quadro de Pistas</strong> para organizar suas anotações.</p>";
  } else {
    gameState.savedClues.forEach((docId) => {
      const doc = CASE_DATA.documents.find((d) => d.id === docId);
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
  document.getElementById("finale-story").textContent = CASE_DATA.finaleStory;

  const recapList = document.getElementById("finale-clues-recap");
  recapList.innerHTML = "";
  CASE_DATA.finaleRecapPoints.forEach((point) => {
    const li = document.createElement("li");
    li.textContent = point;
    recapList.appendChild(li);
  });
}

// ============================================================================
// EVENTOS DE BOTÕES HTML
// ============================================================================

function bindUIEvents() {
  document.getElementById("btn-start").addEventListener("click", () => {
    gameState = {
      screen: "board",
      currentStage: 1,
      unlockedStages: [1],
      completedStages: [],
      examinedDocs: [],
      savedClues: [],
      selectedDocId: null,
      hintVisible: false
    };
    switchScreen("board");
    document.getElementById("modal-summary").classList.remove("hidden");
  });

  document.getElementById("btn-continue").addEventListener("click", () => {
    loadProgress();
    switchScreen(gameState.screen === "finale" ? "finale" : "board");
  });

  document.getElementById("btn-summary").addEventListener("click", () => {
    document.getElementById("modal-summary").classList.remove("hidden");
  });

  document.getElementById("close-summary-modal").addEventListener("click", () => {
    document.getElementById("modal-summary").classList.add("hidden");
  });
  document.getElementById("btn-close-summary").addEventListener("click", () => {
    document.getElementById("modal-summary").classList.add("hidden");
  });

  document.getElementById("btn-clues").addEventListener("click", openCluesBoardModal);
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
    gameState.hintVisible = !gameState.hintVisible;
    document.getElementById("hint-box").classList.toggle("hidden", !gameState.hintVisible);
  });

  document.getElementById("btn-reset").addEventListener("click", resetProgress);
  document.getElementById("btn-restart-all").addEventListener("click", resetProgress);
  document.getElementById("btn-review-board").addEventListener("click", () => {
    switchScreen("board");
  });
}

// ============================================================================
// CANVAS INTERATIVO COM p5.js (MESA DE INVESTIGAÇÃO)
// ============================================================================

function getAvailableDocuments() {
  // Mostra documentos de todas as etapas já desbloqueadas
  return CASE_DATA.documents.filter((doc) =>
    gameState.unlockedStages.includes(doc.stage)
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
      drawDeskSurface(p);
      drawEvidenceThreads(p);
      updateHoverState(p);
      drawDocumentCards(p);
    };

    p.mousePressed = () => {
      // Ignora cliques se algum modal estiver aberto
      if (!document.getElementById("modal-document").classList.contains("hidden")) return;
      if (!document.getElementById("modal-clues").classList.contains("hidden")) return;
      if (!document.getElementById("modal-summary").classList.contains("hidden")) return;

      const clicked = getDocAtPosition(p.mouseX, p.mouseY);
      if (clicked) {
        openDocumentModal(clicked.id);
      }
    };

    p.touchStarted = () => {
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
  // Fundo de feltro verde-escuro com textura sutil de arquivo
  p.background(31, 47, 38);

  // Moldura interna da pasta aberta sobre a mesa
  p.noStroke();
  p.fill(26, 39, 31);
  p.rect(14, 14, p.width - 28, p.height - 28, 8);

  // Aba da pasta no canto superior esquerdo
  p.fill(198, 181, 145);
  p.rect(24, 10, 190, 26, 6, 6, 0, 0);
  p.fill(44, 34, 30);
  p.textSize(11);
  p.textAlign(p.LEFT, p.CENTER);
  p.text(`PASTA: ${CASE_DATA.caseCode}`, 34, 23);

  // Grade sutil de mesa de perícia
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
  // Fios vermelhos conectando pistas já salvas pelo jogador no Quadro de Pistas
  const pinnedCards = docCardsVisuals.filter((c) =>
    gameState.savedClues.includes(c.id)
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
  // Percorre de trás para frente (topo da pilha primeiro)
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
  docCardsVisuals.forEach((card) => {
    const isHovered = hoveredDocId === card.id;
    const isExamined = gameState.examinedDocs.includes(card.id);
    const isPinned = gameState.savedClues.includes(card.id);

    p.push();
    p.translate(card.px, card.py);
    p.rotate(isHovered ? 0 : card.angle);
    if (isHovered) p.scale(1.04);

    // Sombra do papel
    p.noStroke();
    p.fill(0, 0, 0, isHovered ? 95 : 65);
    p.rect(-card.w / 2 + 4, -card.h / 2 + 5, card.w, card.h, 3);

    // Cor do papel por estilo de evidência
    if (card.visualStyle === "note") {
      p.fill(247, 236, 181); // Post-it / bilhete amarelado
    } else if (card.visualStyle === "photo") {
      p.fill(235, 232, 224); // Fotografia
    } else {
      p.fill(244, 239, 225); // Papel creme padrão
    }

    p.stroke(isHovered ? "#9e2a2b" : "#b8ad94");
    p.strokeWeight(isHovered ? 2.5 : 1);
    p.rect(-card.w / 2, -card.h / 2, card.w, card.h, 3);

    // Faixa superior do tipo de documento
    p.noStroke();
    p.fill(44, 34, 30);
    p.rect(-card.w / 2, -card.h / 2, card.w, 20, 3, 3, 0, 0);

    p.fill(244, 239, 225);
    p.textSize(9.5);
    p.textAlign(p.LEFT, p.CENTER);
    p.text(`${card.id} • ${card.type}`, -card.w / 2 + 7, -card.h / 2 + 10);

    // Título do documento
    p.fill(44, 34, 30);
    p.textSize(11.5);
    p.textAlign(p.LEFT, p.TOP);
    p.text(card.title, -card.w / 2 + 8, -card.h / 2 + 27, card.w - 16, 36);

    // Linhas simulando texto datilografado
    p.stroke(160, 150, 130);
    p.strokeWeight(1.2);
    for (let lineY = 12; lineY <= 30; lineY += 8) {
      p.line(-card.w / 2 + 8, lineY, card.w / 2 - 14, lineY);
    }

    // Status no rodapé do card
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

    // Alfinete vermelho se estiver no Quadro de Pistas
    if (isPinned) {
      p.fill(158, 42, 43);
      p.circle(0, -card.h / 2 + 2, 11);
      p.fill(255, 180, 180);
      p.circle(-2, -card.h / 2, 3);
    }

    p.pop();
  });
}
