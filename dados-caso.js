/**
 * ============================================================================
 * DADOS DO CASO E PERSONALIZAÇÃO
 * Edite os campos abaixo para adaptar o presente para sua amiga.
 * ============================================================================
 */

const CASE_DATA = {
  // 1. PERSONALIZAÇÃO DA PRESENTEADA
  friendName: "Camila", // <-- Substitua pelo nome da sua amiga
  caseCode: "ARQUIVO Nº 1928-SP",
  caseTitle: "Dossiê: O Mistério do Leilão da Meia-Noite",

  dedicationText:
    "Este caso foi preparado especialmente para você. Sabendo o quanto você gosta de observar detalhes que passam despercebidos pelos outros, reuni estas evidências na sua mesa. Leia cada pista com atenção: nem tudo é o que parece.",

  finaleMessage:
    "Você desvendou cada contradição com olho clínico! Obrigada por embarcar nesse pequeno mistério comigo. Que não nos faltem boas histórias e cafés para decifrar a vida.",

  // 2. RESUMO INICIAL (Aparece no botão "Resumo do Caso" e contextualiza o mistério)
  initialSummaryTitle: "Ocorrência: Desaparecimento do Cronógrafo Imperial",
  initialSummaryText:
    "Local: Galeria Antiquária Valença — Sala de Exposições B.\n" +
    "Data: Sexta-feira, 14 de novembro, às 23h40.\n\n" +
    "Durante o coquetel fechado que antecedia o leilão beneficente da Galeria Valença, o raro 'Cronógrafo Imperial de 1894' desapareceu de sua vitrine trancada.\n\n" +
    "Não houve sinais de arrombamento na fechadura da vitrine, e o alarme principal não disparou. Apenas três pessoas tinham acesso à ala reservada naquela noite: o curador Arthur Valença, a restauradora Beatriz Lima e o colecionador Henrique Prado.\n\n" +
    "Sua missão: examinar os documentos de cada envelope e descobrir como o relógio sumiu e quem está por trás disso.",

  // 3. ETAPAS (ENVELOPES) E PERGUNTAS DE DEDUÇÃO
  stages: [
    {
      id: 1,
      envelopeLabel: "Envelope 01: A Cena",
      title: "Etapa 1 — O Acesso à Vitrine",
      objective:
        "Examine o relatório da segurança, o bilhete encontrado próximo à vitrine e a planta da sala para descobrir como o relógio foi retirado sem arrombamento.",
      question:
        "Com base nos documentos iniciais, como o responsável teve acesso ao interior da vitrine?",
      options: [
        {
          id: "a",
          text: "Forçou a dobradiça traseira durante a queda de energia às 22h15."
        },
        {
          id: "b",
          text: "Usou a chave reserva que ficava guardada na gaveta da recepção."
        },
        {
          id: "c",
          text: "A vitrine nunca foi trancada após a limpeza das 20h00."
        }
      ],
      allowTextInput: false,
      correctOptionId: "b",
      hint: "Compare o horário registrado no Livro da Recepção (DOC-02) com o Relatório Técnico da Vitrine (DOC-01).",
      successFeedback:
        "Exato! O laudo técnico confirma que a fechadura foi aberta com chave original, e o livro da recepção mostra que a chave reserva foi retirada às 22h10 sem devolução."
    },
    {
      id: 2,
      envelopeLabel: "Envelope 02: Os Álibis",
      title: "Etapa 2 — Contradição nos Horários",
      objective:
        "Novos depoimentos e um comprovante fiscal foram liberados. Compare os horários alegados pelos três suspeitos.",
      question:
        "Qual suspeito apresentou uma contradição comprovada entre seu depoimento e os registros físicos?",
      options: [
        {
          id: "a",
          text: "Arthur Valença (Curador), pois o recibo do café prova que ele não estava no escritório."
        },
        {
          id: "b",
          text: "Beatriz Lima (Restauradora), pois o cartão de acesso do laboratório desmente seu álibi."
        },
        {
          id: "c",
          text: "Henrique Prado (Colecionador), pois sua ligação telefônica ocorreu antes do ocorrido."
        }
      ],
      allowTextInput: false,
      correctOptionId: "b",
      hint: "Leia o depoimento de Beatriz (DOC-04) e verifique o Registro Eletrônico da Porta do Laboratório (DOC-06).",
      successFeedback:
        "Muito bem! Beatriz afirmou estar no laboratório entre 22h00 e 22h45, mas o leitor magnético mostra que ela saiu do laboratório às 22h08 — dois minutos antes de a chave reserva sumir."
    },
    {
      id: 3,
      envelopeLabel: "Envelope 03: A Motivação",
      title: "Etapa 3 — O Verdadeiro Motivo",
      objective:
        "Abra o último envelope com a carta rasgada e o laudo de autenticidade para entender por que o relógio foi levado.",
      question:
        "Por que Beatriz retirou o Cronógrafo Imperial da vitrine antes do leilão?",
      options: [
        {
          id: "a",
          text: "Para vendê-lo clandestinamente a Henrique Prado por metade do lance mínimo."
        },
        {
          id: "b",
          text: "Porque descobriu que o relógio exposto era uma réplica recente e queria evitar um escândalo público no leilão."
        },
        {
          id: "c",
          text: "Para cobrar uma dívida trabalhista atrasada com o curador Arthur Valença."
        }
      ],
      allowTextInput: true,
      acceptedKeywords: ["replica", "réplica", "falso", "falsificacao", "falsificação", "escandalo", "escândalo"],
      correctOptionId: "b",
      hint: "Observe a anotação no verso da ficha de restauração (DOC-07) e o bilhete incompleto encontrado na lixeira (DOC-08).",
      successFeedback:
        "Caso solucionado! Beatriz percebeu na última hora que a peça enviada para o leilão era uma réplica e a escondeu para impedir que a galeria fosse acusada de fraude."
    }
  ],

  // 4. DOCUMENTOS E EVIDÊNCIAS (Desenhados na mesa pelo p5.js e abertos no modal)
  documents: [
    // --- DOCUMENTOS DA ETAPA 1 ---
    {
      id: "DOC-01",
      stage: 1,
      type: "LAUDO TÉCNICO",
      title: "Inspeção da Vitrine B",
      visualStyle: "report", // report | note | photo | receipt | card
      xRatio: 0.22,
      yRatio: 0.30,
      angle: -0.08,
      clueSummary: "A vitrine foi aberta com chave original às 22h14; não houve arrombamento.",
      previewSketch: "ESQUEMA DA VITRINE: Fechadura intacta | Sensor magnético aberto às 22h14.",
      content:
        "PERÍCIA INTERNA — GALERIA VALENÇA\n" +
        "Item avaliado: Vitrine Blindada nº 04 (Sala B)\n\n" +
        "1. O vidro temperado e as dobradiças traseiras estão intactos.\n" +
        "2. O cilindro da fechadura não apresenta arranhões de gazua ou força mecânica.\n" +
        "3. O registro interno da trava indica abertura regular por chave às 22h14.\n\n" +
        "Conclusão: Quem abriu a vitrine possuía uma chave compatível."
    },
    {
      id: "DOC-02",
      stage: 1,
      type: "REGISTRO DE PORTARIA",
      title: "Livro de Chaves da Recepção",
      visualStyle: "report",
      xRatio: 0.52,
      yRatio: 0.26,
      angle: 0.05,
      clueSummary: "A chave reserva da Sala B foi retirada às 22h10 sem assinatura legível.",
      previewSketch: "22h10 — Chave Reserva Vitrine B — Retirada: [rubrica borrada]",
      content:
        "CONTROLE DE CHAVES — SEXTA-FEIRA, 14/11\n\n" +
        "19h30 | Chave Principal Sala B | Retirada: Arthur Valença (Devolvida 20h05)\n" +
        "21h15 | Chave Copa/Depósito    | Retirada: Buffet Solar (Devolvida 21h50)\n" +
        "22h10 | Chave Reserva Vitrine B| Retirada: [Rubrica sem identificação] (NÃO DEVOLVIDA)\n\n" +
        "Nota do recepcionista: 'Saí por 3 minutos para atender o entregador de gelo na porta lateral às 22h09.'"
    },
    {
      id: "DOC-03",
      stage: 1,
      type: "BILHETE",
      title: "Recado no Balcão",
      visualStyle: "note",
      xRatio: 0.78,
      yRatio: 0.34,
      angle: 0.12,
      clueSummary: "Um apagão parcial ocorreu às 22h15, logo após a abertura da vitrine.",
      previewSketch: "Aviso da manutenção: disjuntor do corredor B caiu às 22h15.",
      content:
        "ANOTAÇÃO DA MANUTENÇÃO\n\n" +
        "Às 22h15 houve queda de energia apenas nas luminárias do corredor B.\n" +
        "O gerador restabeleceu a luz em 40 segundos. Os convidados permaneceram no salão principal."
    },

    // --- DOCUMENTOS DA ETAPA 2 ---
    {
      id: "DOC-04",
      stage: 2,
      type: "DEPOIMENTO",
      title: "Declaração de Beatriz Lima",
      visualStyle: "report",
      xRatio: 0.25,
      yRatio: 0.65,
      angle: 0.06,
      clueSummary: "Beatriz afirma que não saiu do laboratório entre 22h00 e 22h45.",
      previewSketch: "Depoimento assinado: Beatriz Lima (Restauradora-chefe)",
      content:
        "DEPOIMENTO DE BEATRIZ LIMA (Restauradora)\n\n" +
        "'Passei a noite toda no laboratório do subsolo preparando os certificados de conservação dos lotes seguintes.\n" +
        "Entre 22h00 e 22h45 eu não subi ao andar da exposição em nenhum momento. Só soube do sumiço do relógio quando o alarme manual foi acionado.'"
    },
    {
      id: "DOC-05",
      stage: 2,
      type: "RECIBO FISCAL",
      title: "Comprovante do Café Esquina",
      visualStyle: "receipt",
      xRatio: 0.52,
      yRatio: 0.68,
      angle: -0.07,
      clueSummary: "Arthur Valença comprou dois espressos na cafeteria externa às 22h12.",
      previewSketch: "CAFÉ ESQUINA — 14/11 22:12 — 2x Espresso — Pago via cartão A. Valença",
      content:
        "CAFÉ ESQUINA LTDA — CUPOM FISCAL\n" +
        "Data: 14/11 — Hora: 22:12:44\n" +
        "Itens: 2x Café Espresso Duplo\n" +
        "Pagamento: Cartão Crédito final 8841 (ARTHUR VALENÇA)\n\n" +
        "Confirma que o curador estava fora do prédio no momento da retirada da chave."
    },
    {
      id: "DOC-06",
      stage: 2,
      type: "REGISTRO ELETRÔNICO",
      title: "Catraca do Laboratório",
      visualStyle: "card",
      xRatio: 0.78,
      yRatio: 0.64,
      angle: -0.04,
      clueSummary: "O crachá de Beatriz registrou saída do laboratório às 22h08 e retorno às 22h21.",
      previewSketch: "LOG ACESSO SUBSOLO: 22:08 SAÍDA (ID: B.LIMA) | 22:21 ENTRADA (ID: B.LIMA)",
      content:
        "SISTEMA DE CONTROLE DE ACESSO — PORTA SUBSOLO (LABORATÓRIO)\n\n" +
        "21h40 | ENTRADA | Crachá #07 - Beatriz Lima\n" +
        "22h08 | SAÍDA   | Crachá #07 - Beatriz Lima\n" +
        "22h21 | ENTRADA | Crachá #07 - Beatriz Lima\n\n" +
        "Observação: O trajeto entre o laboratório e a recepção leva cerca de 2 minutos."
    },

    // --- DOCUMENTOS DA ETAPA 3 ---
    {
      id: "DOC-07",
      stage: 3,
      type: "FICHA DE ANÁLISE",
      title: "Nota Técnica de Lupa",
      visualStyle: "photo",
      xRatio: 0.36,
      yRatio: 0.46,
      angle: -0.11,
      clueSummary: "A numeração interna da caixa do relógio foi gravada a laser — técnica inexistente em 1894.",
      previewSketch: "MACROFOTOGRAFIA: Gravação a laser moderna no verso da engrenagem.",
      content:
        "ANOTAÇÃO DE BANCADA — EXAME MICROSCÓPICO\n" +
        "Data: 14/11 às 21h55\n\n" +
        "Ao revisar as fotos em alta resolução do Cronógrafo Imperial antes de imprimir o certificado, notei uma microgravação feita a laser moderno no interior da tampa.\n" +
        "O mecanismo não é de 1894. Alguém trocou a peça original antes mesmo de ela chegar à galeria!"
    },
    {
      id: "DOC-08",
      stage: 3,
      type: "RASCUNHO",
      title: "Bilhete na Lixeira do Subsolo",
      visualStyle: "note",
      xRatio: 0.65,
      yRatio: 0.47,
      angle: 0.09,
      clueSummary: "Beatriz escreveu um rascunho dizendo que precisava tirar o lote falso de exposição antes do martelo.",
      previewSketch: "Rascunho manuscrito: 'Arthur não vai acreditar a tempo... preciso tirar a peça da vitrine...'",
      content:
        "FOLHA DE RASCUNHO ENCONTRADA NO LABORATÓRIO\n\n" +
        "'Se o leilão começar à meia-noite com uma falsificação na vitrine principal, o nome da galeria estará arruinado para sempre.\n" +
        "Arthur está ocupado demais com os patrocinadores para ouvir agora. Vou retirar o relógio da vitrine e trancá-lo no cofre do subsolo até amanhã cedo.'"
    }
  ],

  // 5. TEXTO COMPLETO DA REVELAÇÃO FINAL
  finaleStory:
    "Às 21h55, ao preparar o certificado final de autenticidade no laboratório do subsolo, a restauradora Beatriz Lima descobriu, por meio de fotografias macroscópicas, que o Cronógrafo Imperial de 1894 possuía gravações a laser modernas — tratava-se de uma réplica.\n\n" +
    "Temendo que o leilão da meia-noite ocorresse com uma peça falsa e destruísse a reputação da Galeria Valença, Beatriz decidiu agir por conta própria. Às 22h08, ela saiu do laboratório (registrada pelo leitor eletrônico), aproveitou a ausência momentânea do recepcionista às 22h10 para pegar a chave reserva e abriu a vitrine sem danos às 22h14.\n\n" +
    "O relógio falso nunca saiu do prédio: Beatriz o guardou no cofre de restauração do subsolo para apresentá-lo discretamente ao curador Arthur Valença na manhã seguinte, evitando um escândalo público.",

  finaleRecapPoints: [
    "DOC-01 e DOC-02: Provaram que não houve arrombamento, mas sim o uso da chave reserva retirada às 22h10.",
    "DOC-05: Inocentou o curador Arthur Valença, que estava no Café Esquina às 22h12.",
    "DOC-04 e DOC-06: Revelaram a contradição de Beatriz, que saiu do laboratório exatamente entre 22h08 e 22h21.",
    "DOC-07 e DOC-08: Mostraram a motivação nobre mas impulsiva — proteger a galeria de leiloar uma réplica."
  ]
};