/**
 * ============================================================================
 * COLEÇÃO DE CASOS E PERSONALIZAÇÃO
 * Edite o nome da sua amiga e as dedicatórias abaixo!
 * ============================================================================
 */

const GAME_COLLECTION = {
  // PERSONALIZAÇÃO DA PRESENTEADA
  friendName: "Camila", // <-- Substitua pelo nome da sua amiga
  seriesCode: "COLEÇÃO EXCLUSIVA • 3 EXPEDIENTES",
  mainTitle: "Dossiê: Arquivos Confidenciais",
  dedicationText:
    "Este arquivo interativo foi montado especialmente para você. Dentro dele existem três casos fechados — do mais direto ao mais complexo. Ative o som, abra as pastas e descubra o que realmente aconteceu.",

  // OS 3 CASOS JOGÁVEIS
  cases: [
    // ========================================================================
    // CASO 1: FÁCIL (2 Etapas)
    // ========================================================================
    {
      id: "caso-facil",
      difficulty: "Fácil",
      difficultyClass: "diff-facil",
      estimatedTime: "5 min",
      caseCode: "EXPEDIENTE #01-F",
      title: "O Sumiço da Receita Premiada",
      shortDescription:
        "Durante o festival gastronômico da cidade, o caderno com a receita secreta da Confeitaria Aurora sumiu minutos antes da avaliação final.",
      finaleMessage:
        "Primeiro caso resolvido sem suar! Esse foi só o aquecimento — os próximos envelopes guardam mistérios bem mais traiçoeiros.",
      initialSummaryTitle: "Ocorrência: O Caderno da Confeitaria Aurora",
      initialSummaryText:
        "Local: Cozinha dos Fundos — Confeitaria Aurora.\n" +
        "Data: Domingo, às 15h20.\n\n" +
        "O chef Lucas deixou seu caderno azul com a receita da torta de avelã sobre a bancada às 15h00. Às 15h20, o caderno havia desaparecido.\n\n" +
        "Apenas três pessoas entraram no corredor dos fundos nesse intervalo: Marina (ajudante), Pedro (entregador) e Clara (jurada do concurso). Descubra quem pegou o caderno e por quê.",

      stages: [
        {
          id: 1,
          envelopeLabel: "Envelope 01: O Corredor",
          title: "Etapa 1 — Quem entrou na cozinha?",
          objective: "Compare o horário em que o caderno foi visto pela última vez com o registro da câmera e o recibo de entrega.",
          question: "Qual dos três suspeitos estava na cozinha dos fundos entre 15h05 e 15h18?",
          options: [
            { id: "a", text: "Pedro (entregador), pois assinou a entrega das frutas às 15h10." },
            { id: "b", text: "Marina (ajudante), que voltou ao armário às 15h12." },
            { id: "c", text: "Clara (jurada), que entrou para lavar as mãos às 15h15." }
          ],
          allowTextInput: false,
          correctOptionId: "b",
          hint: "Leia o bilhete do entregador (DOC-02) e o registro do corredor (DOC-01).",
          successFeedback: "Isso mesmo! Pedro deixou a caixa na porta externa e Clara ficou no salão. Apenas Marina entrou na cozinha às 15h12."
        },
        {
          id: 2,
          envelopeLabel: "Envelope 02: O Motivo",
          title: "Etapa 2 — Por que o caderno sumiu?",
          objective: "Examine a mensagem enviada no celular de Marina e a etiqueta de ingredientes para entender o que aconteceu.",
          question: "Por que Marina escondeu o caderno do chef Lucas?",
          options: [
            { id: "a", text: "Para vender a receita ao restaurante concorrente na esquina." },
            { id: "b", text: "Porque derrubou café na página da receita e ficou com medo de contar." },
            { id: "c", text: "Porque descobriu que um ingrediente estava vencido e quis refazer a torta às pressas." }
          ],
          allowTextInput: false,
          correctOptionId: "c",
          hint: "Veja a nota fiscal da mercearia (DOC-04) e o rascunho no bolso do avental (DOC-03).",
          successFeedback: "Perfeito! Marina percebeu que o pote de extrato de baunilha estava vencido e pegou o caderno para conferir a medida exata antes de correr ao mercado."
        }
      ],

      documents: [
        {
          id: "DOC-01",
          stage: 1,
          type: "REGISTRO DE PORTA",
          title: "Sensor do Corredor Interno",
          visualStyle: "report",
          xRatio: 0.25,
          yRatio: 0.34,
          angle: -0.06,
          clueSummary: "O sensor da cozinha registrou apenas a passagem de Marina às 15h12.",
          previewSketch: "15h00: Chef sai | 15h12: Crachá Marina entra | 15h16: Crachá Marina sai.",
          content:
            "REGISTRO DA PORTA VAI-E-VEM (COZINHA)\n" +
            "15h00 — Saída: Chef Lucas\n" +
            "15h12 — Entrada: Marina (Ajudante)\n" +
            "15h16 — Saída: Marina (Ajudante)\n\n" +
            "Nenhuma outra pessoa cruzou a porta interna até 15h20."
        },
        {
          id: "DOC-02",
          stage: 1,
          type: "COMPROVANTE",
          title: "Canhoto de Entrega",
          visualStyle: "receipt",
          xRatio: 0.68,
          yRatio: 0.32,
          angle: 0.07,
          clueSummary: "Pedro entregou os morangos na portaria externa às 15h10 sem entrar na cozinha.",
          previewSketch: "Entrega Hortifruti — 15h10 — Recebido na calçada.",
          content:
            "HORTIFRUTI BOM PREÇO — RECIBO\n" +
            "Hora da entrega: 15h10\n" +
            "Observação do entregador Pedro: 'Deixei as caixas no balcão externo pois a porta da cozinha estava encostada.'"
        },
        {
          id: "DOC-03",
          stage: 2,
          type: "BILHETE",
          title: "Anotação no Avental",
          visualStyle: "note",
          xRatio: 0.30,
          yRatio: 0.68,
          angle: 0.05,
          clueSummary: "Marina anotou: 'Baunilha vencida! Conferir quantas gotas vão na massa.'",
          previewSketch: "Bilhete rápido: '15ml baunilha — correr no mercado antes das 15h30!'",
          content:
            "PAPEL DOBRADO NO BOLSO DE MARINA\n\n" +
            "'O frasco de baunilha venceu ontem! Se os jurados provarem, vão notar o gosto amargo. Peguei o caderno do Lucas para ver a medida exata e vou comprar um frasco novo agora.'"
        },
        {
          id: "DOC-04",
          stage: 2,
          type: "CUPOM FISCAL",
          title: "Compra no Empório Central",
          visualStyle: "receipt",
          xRatio: 0.72,
          yRatio: 0.66,
          angle: -0.08,
          clueSummary: "Marina comprou extrato de baunilha às 15h18 no mercado ao lado.",
          previewSketch: "EMPÓRIO CENTRAL — 15h18 — 1x Extrato Baunilha Pura.",
          content:
            "EMPÓRIO CENTRAL — CUPOM\n" +
            "Data: Domingo, 15h18\n" +
            "Item: 01x Extrato de Baunilha Natural\n" +
            "O caderno azul foi encontrado dentro da sacola de compras de Marina, intacto."
        }
      ],

      finaleStory:
        "Às 15h12, enquanto organizava a bancada, a ajudante Marina percebeu que o extrato de baunilha usado na cobertura estava vencido.\n\n" +
        "Para não estragar a apresentação da Confeitaria Aurora no festival, ela pegou o caderno azul do chef Lucas para confirmar a quantidade exata do ingrediente e correu até o Empório Central às 15h18, devolvendo o caderno logo em seguida.",
      finaleRecapPoints: [
        "DOC-01 e DOC-02: Mostraram que apenas Marina entrou na cozinha entre 15h00 e 15h20.",
        "DOC-03 e DOC-04: Comprovaram que ela levou o caderno apenas para conferir a medida da baunilha e salvar a receita."
      ]
    },

    // ========================================================================
    // CASO 2: MÉDIO (3 Etapas)
    // ========================================================================
    {
      id: "caso-medio",
      difficulty: "Médio",
      difficultyClass: "diff-medio",
      estimatedTime: "10 min",
      caseCode: "EXPEDIENTE #02-M",
      title: "O Mistério do Leilão da Meia-Noite",
      shortDescription:
        "Um raro Cronógrafo de 1894 desaparece de uma vitrine trancada sem sinais de arrombamento minutos antes do leilão beneficente.",
      finaleMessage:
        "Você desvendou cada contradição de horário com precisão! Agora só falta o arquivo mais desafiador da pasta.",
      initialSummaryTitle: "Ocorrência: Desaparecimento do Cronógrafo Imperial",
      initialSummaryText:
        "Local: Galeria Antiquária Valença — Sala B.\n" +
        "Data: Sexta-feira, 14 de novembro, às 23h40.\n\n" +
        "Durante o coquetel que antecedia o leilão beneficente, o 'Cronógrafo Imperial de 1894' sumiu de sua vitrine blindada sem sinais de arrombamento.\n\n" +
        "Três pessoas circularam pela ala reservada: o curador Arthur Valença, a restauradora Beatriz Lima e o colecionador Henrique Prado.",

      stages: [
        {
          id: 1,
          envelopeLabel: "Envelope 01: A Vitrine",
          title: "Etapa 1 — O Acesso sem Arrombamento",
          objective: "Examine o laudo da vitrine e o livro da portaria para descobrir como o relógio foi retirado.",
          question: "Como o responsável conseguiu abrir a vitrine blindada?",
          options: [
            { id: "a", text: "Forçou a dobradiça traseira durante a queda de luz às 22h15." },
            { id: "b", text: "Usou a chave reserva retirada da recepção às 22h10." },
            { id: "c", text: "A vitrine ficou destrancada após a limpeza das 20h00." }
          ],
          allowTextInput: false,
          correctOptionId: "b",
          hint: "Compare o Laudo da Vitrine (DOC-01) com o Livro de Chaves (DOC-02).",
          successFeedback: "Exato! A fechadura foi aberta com chave original às 22h14, quatro minutos depois de a chave reserva sumir da recepção."
        },
        {
          id: 2,
          envelopeLabel: "Envelope 02: Os Álibis",
          title: "Etapa 2 — Contradição nos Horários",
          objective: "Compare os depoimentos com o cupom fiscal e o controle eletrônico do subsolo.",
          question: "Quem mentiu sobre onde estava entre 22h08 e 22h21?",
          options: [
            { id: "a", text: "Arthur Valença, pois o recibo do café desmente seu depoimento." },
            { id: "b", text: "Beatriz Lima, pois a catraca do laboratório mostra que ela saiu às 22h08." },
            { id: "c", text: "Henrique Prado, pois estava no telefone no corredor B." }
          ],
          allowTextInput: false,
          correctOptionId: "b",
          hint: "Cruze o depoimento de Beatriz (DOC-04) com o log da catraca (DOC-06).",
          successFeedback: "Muito bem! Beatriz afirmou não ter saído do laboratório, mas seu crachá registrou saída às 22h08 — tempo exato para pegar a chave às 22h10."
        },
        {
          id: 3,
          envelopeLabel: "Envelope 03: A Verdade",
          title: "Etapa 3 — A Motivação Oculta",
          objective: "Analise a ficha de lupa e o rascunho encontrado na lixeira do subsolo.",
          question: "Por que Beatriz retirou o Cronógrafo da vitrine antes do leilão?",
          options: [
            { id: "a", text: "Para vendê-lo por fora ao colecionador Henrique Prado." },
            { id: "b", text: "Porque descobriu que o relógio exposto era uma réplica moderna e queria evitar um escândalo." },
            { id: "c", text: "Para cobrar salários atrasados do curador Arthur." }
          ],
          allowTextInput: true,
          acceptedKeywords: ["replica", "réplica", "falso", "falsificação", "escândalo"],
          correctOptionId: "b",
          hint: "Leia a Nota Técnica de Lupa (DOC-07) e o rascunho do subsolo (DOC-08).",
          successFeedback: "Caso encerrado! Beatriz descobriu uma gravação a laser moderna no relógio e o escondeu no cofre para impedir que a galeria leiloasse uma falsificação."
        }
      ],

      documents: [
        {
          id: "DOC-01",
          stage: 1,
          type: "LAUDO TÉCNICO",
          title: "Inspeção da Vitrine B",
          visualStyle: "report",
          xRatio: 0.22,
          yRatio: 0.30,
          angle: -0.08,
          clueSummary: "Vitrine aberta com chave original às 22h14; sem danos.",
          previewSketch: "Fechadura intacta | Sensor aberto às 22h14.",
          content:
            "PERÍCIA INTERNA — GALERIA VALENÇA\n" +
            "1. Vidro e dobradiças intactos.\n" +
            "2. O cilindro não apresenta marcas de força.\n" +
            "3. A trava eletrônica registrou abertura por chave às 22h14."
        },
        {
          id: "DOC-02",
          stage: 1,
          type: "PORTARIA",
          title: "Livro de Chaves da Recepção",
          visualStyle: "report",
          xRatio: 0.52,
          yRatio: 0.26,
          angle: 0.05,
          clueSummary: "Chave reserva retirada às 22h10 sem assinatura.",
          previewSketch: "22h10 — Chave Reserva Vitrine B — Retirada sem nome.",
          content:
            "CONTROLE DE CHAVES — 14/11\n" +
            "19h30 | Chave Principal | Arthur Valença (Devolvida 20h05)\n" +
            "22h10 | Chave Reserva Vitrine B | [Rubrica ilegível] (NÃO DEVOLVIDA)\n\n" +
            "Nota do porteiro: 'Saí por 3 minutos às 22h09 para receber gelo na porta lateral.'"
        },
        {
          id: "DOC-03",
          stage: 1,
          type: "BILHETE",
          title: "Aviso da Manutenção",
          visualStyle: "note",
          xRatio: 0.78,
          yRatio: 0.34,
          angle: 0.12,
          clueSummary: "Queda rápida de luz no corredor B às 22h15.",
          previewSketch: "Disjuntor do corredor B caiu às 22h15 por 40s.",
          content:
            "MANUTENÇÃO\nÀs 22h15 houve queda de energia apenas nas luzes do corredor B por 40 segundos."
        },
        {
          id: "DOC-04",
          stage: 2,
          type: "DEPOIMENTO",
          title: "Declaração de Beatriz Lima",
          visualStyle: "report",
          xRatio: 0.25,
          yRatio: 0.65,
          angle: 0.06,
          clueSummary: "Beatriz jura que não saiu do laboratório entre 22h00 e 22h45.",
          previewSketch: "Depoimento: Beatriz Lima (Restauradora)",
          content:
            "DEPOIMENTO DE BEATRIZ LIMA\n" +
            "'Passei a noite toda no laboratório do subsolo. Entre 22h00 e 22h45 não subi ao andar da exposição em nenhum momento.'"
        },
        {
          id: "DOC-05",
          stage: 2,
          type: "RECIBO FISCAL",
          title: "Comprovante Café Esquina",
          visualStyle: "receipt",
          xRatio: 0.52,
          yRatio: 0.68,
          angle: -0.07,
          clueSummary: "Arthur Valença estava comprando café fora do prédio às 22h12.",
          previewSketch: "CAFÉ ESQUINA — 22:12 — Cartão A. Valença.",
          content:
            "CAFÉ ESQUINA LTDA\nData: 14/11 — 22:12:44\n2x Espresso Duplo — Pago por ARTHUR VALENÇA."
        },
        {
          id: "DOC-06",
          stage: 2,
          type: "CONTROLE DE ACESSO",
          title: "Catraca do Laboratório",
          visualStyle: "card",
          xRatio: 0.78,
          yRatio: 0.64,
          angle: -0.04,
          clueSummary: "Crachá de Beatriz saiu do laboratório às 22h08 e voltou às 22h21.",
          previewSketch: "LOG SUBSOLO: 22:08 SAÍDA (B.LIMA) | 22:21 ENTRADA (B.LIMA)",
          content:
            "SISTEMA DE ACESSO — SUBSOLO\n" +
            "21h40 | ENTRADA | Crachá #07 - Beatriz Lima\n" +
            "22h08 | SAÍDA   | Crachá #07 - Beatriz Lima\n" +
            "22h21 | ENTRADA | Crachá #07 - Beatriz Lima"
        },
        {
          id: "DOC-07",
          stage: 3,
          type: "FICHA DE ANÁLISE",
          title: "Nota Técnica de Lupa",
          visualStyle: "photo",
          xRatio: 0.36,
          yRatio: 0.46,
          angle: -0.11,
          clueSummary: "Gravação a laser moderna no interior do relógio prova que é réplica.",
          previewSketch: "MACROFOTO: Gravação a laser moderna na engrenagem.",
          content:
            "EXAME MICROSCÓPICO — 21h55\n" +
            "Ao revisar as fotos do Cronógrafo Imperial antes de emitir o certificado, notei uma gravação feita a laser moderno na tampa interna. A peça é uma réplica!"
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
          clueSummary: "Beatriz escreveu que precisava tirar a peça falsa antes do leilão.",
          previewSketch: "Rascunho: 'Se o leilão começar com uma falsificação...'",
          content:
            "RASCUNHO MANUSCRITO\n" +
            "'Se o leilão começar à meia-noite com uma falsificação na vitrine, o nome da galeria estará arruinado. Vou retirar o relógio e trancá-lo no cofre do subsolo até amanhã.'"
        }
      ],

      finaleStory:
        "Às 21h55, a restauradora Beatriz Lima descobriu que o Cronógrafo Imperial tinha gravações a laser modernas — era uma réplica.\n\n" +
        "Para evitar um escândalo no leilão da meia-noite, ela saiu do laboratório às 22h08, pegou a chave reserva na recepção às 22h10, abriu a vitrine às 22h14 e guardou a peça no cofre do subsolo.",
      finaleRecapPoints: [
        "DOC-01 e DOC-02: Chave reserva usada às 22h14 sem arrombamento.",
        "DOC-05: Inocentou o curador Arthur Valença (estava no café às 22h12).",
        "DOC-04 e DOC-06: Desmentiram o álibi de Beatriz entre 22h08 e 22h21.",
        "DOC-07 e DOC-08: Revelaram que ela escondeu o relógio para evitar o leilão de uma réplica."
      ]
    },

    // ========================================================================
    // CASO 3: DIFÍCIL (3 Etapas com pistas falsas e cruzamento complexo)
    // ========================================================================
    {
      id: "caso-dificil",
      difficulty: "Difícil",
      difficultyClass: "diff-dificil",
      estimatedTime: "15–20 min",
      caseCode: "EXPEDIENTE #03-D",
      title: "O Enigma do Expresso Noturno",
      shortDescription:
        "Uma maleta diplomática lacrada é trocada por uma idêntica cheia de livros antigos dentro de um trem noturno entre Curitiba e Morretes.",
      finaleMessage:
        "Simplesmente brilhante! Você filtrou pistas falsas, cruzou horários de vagões e desvendou o caso mais difícil do dossiê.",
      initialSummaryTitle: "Ocorrência: Troca da Maleta no Trem Serra Verde",
      initialSummaryText:
        "Local: Trem Noturno Especial — Vagão Executivo 02.\n" +
        "Data: Sábado, 22 de novembro.\n\n" +
        "O arquivista Dr. Otávio Mendes transportava documentos históricos raros em uma maleta de couro marrom com iniciais 'O.M.' no bagageiro acima de sua poltrona (Assento 14).\n\n" +
        "Ao chegar ao destino às 23h30, a maleta ainda estava lá com o cadeado fechado, mas continha apenas enciclopédias antigas. Quatro passageiros estavam no vagão: Sofia (jornalista, Assento 12), Rafael (fotógrafo, Assento 16), Helena (botânica, Assento 04) e o comissário Jorge.\n\n" +
        "Atenção: nem todas as pistas neste arquivo levam ao culpado.",

      stages: [
        {
          id: 1,
          envelopeLabel: "Envelope 01: O Vagão",
          title: "Etapa 1 — A Janela de Oportunidade",
          objective: "Determine em qual momento exato o Dr. Otávio deixou a maleta sem vigilância e quem circulou pelo corredor.",
          question: "Em qual intervalo de tempo a troca das maletas pôde ser realizada?",
          options: [
            { id: "a", text: "Entre 21h10 e 21h25, quando o trem parou na estação intermediária de Marumbi." },
            { id: "b", text: "Entre 21h42 e 21h54, enquanto Dr. Otávio foi ao vagão-restaurante." },
            { id: "c", text: "Às 22h30, durante a verificação de bilhetes no túnel." }
          ],
          allowTextInput: false,
          correctOptionId: "b",
          hint: "Compare a comanda do vagão-restaurante (DOC-02) com o relato do comissário (DOC-01). Ignore o bilhete da estação Marumbi se o horário não bater.",
          successFeedback: "Certeiro! A comanda mostra que Dr. Otávio pediu chá no vagão-restaurante às 21h44 e voltou às 21h54 — exatamente os 12 minutos em que o bagageiro ficou sozinho."
        },
        {
          id: 2,
          envelopeLabel: "Envelope 02: Os Suspeitos",
          title: "Etapa 2 — Eliminando Pistas Falsas",
          objective: "Analise os registros de Wi-Fi, o recibo da bagagem e os depoimentos para descobrir quem realmente esteve perto do Assento 14.",
          question: "Qual passageiro teve acesso ao bagageiro do Assento 14 entre 21h42 e 21h54?",
          options: [
            { id: "a", text: "Sofia (Assento 12), pois saiu do assento para atender uma ligação." },
            { id: "b", text: "Rafael (Assento 16), pois seu álibi do vagão-bar é falso." },
            { id: "c", text: "Helena (Assento 04), que carregava uma maleta idêntica despachada no embarque." }
          ],
          allowTextInput: false,
          correctOptionId: "c",
          hint: "Verifique o comprovante de excesso de bagagem (DOC-05) e o registro de conexão do roteador do vagão (DOC-06). Veja onde cada pessoa estava conectada às 21h48!",
          successFeedback: "Excelente dedução! Sofia estava conectada ao Wi-Fi do vagão panorâmico (na frente do trem) das 21h35 às 22h05, e Rafael estava mesmo no bar. Já Helena embarcou com duas malas pesadas e permaneceu no Vagão 02."
        },
        {
          id: 3,
          envelopeLabel: "Envelope 03: O Cúmplice",
          title: "Etapa 3 — A Peça Final do Quebra-Cabeça",
          objective: "Examine o telegrama cifrado e a etiqueta da enciclopédia para descobrir como Helena sabia qual cadeado abrir e para quem trabalhava.",
          question: "Como a maleta trocada tinha exatamente o mesmo cadeado e as iniciais 'O.M.'?",
          options: [
            { id: "a", text: "Helena comprou a maleta na mesma loja minutos antes do trem partir." },
            { id: "b", text: "O próprio comissário Jorge fabricou a réplica durante a viagem." },
            { id: "c", text: "A troca foi planejada com antecedência usando o código do cadeado anotado na agenda perdida de Otávio." }
          ],
          allowTextInput: false,
          correctOptionId: "c",
          hint: "Leia a etiqueta da enciclopédia (DOC-07) e o bilhete encontrado no bolso da poltrona 04 (DOC-08).",
          successFeedback: "Magistral! Os números '4-1-9' rabiscados no bilhete eram a combinação do cadeado de Otávio, anotada quando ele esqueceu sua agenda no museu dias antes."
        }
      ],

      documents: [
        {
          id: "DOC-01",
          stage: 1,
          type: "RELATÓRIO DE BORDO",
          title: "Depoimento do Comissário Jorge",
          visualStyle: "report",
          xRatio: 0.20,
          yRatio: 0.25,
          angle: -0.07,
          clueSummary: "Dr. Otávio só deixou sua poltrona uma vez durante toda a viagem.",
          previewSketch: "Vagão Executivo 02 — Assento 14 (Dr. Otávio).",
          content:
            "RELATÓRIO DO COMISSÁRIO JORGE\n" +
            "'Na parada em Marumbi (21h10), ninguém embarcou ou desembarcou do Vagão 02, e Dr. Otávio permaneceu dormindo em sua poltrona.\n" +
            "Ele só levantou mais tarde para ir tomar um chá no vagão-restaurante.'"
        },
        {
          id: "DOC-02",
          stage: 1,
          type: "COMANDA",
          title: "Ticket do Vagão-Restaurante",
          visualStyle: "receipt",
          xRatio: 0.50,
          yRatio: 0.24,
          angle: 0.04,
          clueSummary: "Dr. Otávio esteve no restaurante entre 21h42 e 21h54.",
          previewSketch: "Mesa 03 — Entrada 21h42 | Fechamento 21h54 — 1x Chá de Camomila.",
          content:
            "SERVIÇO DE BORDO — VAGÃO RESTAURANTE\n" +
            "Abertura da mesa: 21h42\n" +
            "Pedido: 01x Chá de Camomila + Biscoitos\n" +
            "Pagamento em dinheiro: 21h54 (Assento 14 - Vagão 02)."
        },
        {
          id: "DOC-03",
          stage: 1,
          type: "PISTA FALSA / BILHETE",
          title: "Recibo da Estação Marumbi",
          visualStyle: "note",
          xRatio: 0.80,
          yRatio: 0.28,
          angle: 0.11,
          clueSummary: "Um cartão postal carimbado em Marumbi às 21h15 (apenas distração).",
          previewSketch: "Postal turístico de Marumbi — 21h15.",
          content:
            "CARTÃO POSTAL ENCONTRADO NO LIXO\n" +
            "Carimbo da Estação Marumbi, 21h15. Pertencia a um turista do Vagão 05."
        },
        {
          id: "DOC-04",
          stage: 2,
          type: "DEPOIMENTO",
          title: "Relato de Sofia (Assento 12)",
          visualStyle: "report",
          xRatio: 0.20,
          yRatio: 0.62,
          angle: 0.06,
          clueSummary: "Sofia admite ter saído do assento, mas afirma ter ido para o vagão da frente.",
          previewSketch: "Depoimento: Sofia Almeida (Jornalista).",
          content:
            "DEPOIMENTO DE SOFIA ALMEIDA\n" +
            "'Saí do Assento 12 por volta das 21h35 porque o sinal de internet estava ruim. Fui até o Vagão Panorâmico (na frente do trem) enviar uma matéria e só voltei depois das 22h00.'"
        },
        {
          id: "DOC-05",
          stage: 2,
          type: "TICKET DE BAGAGEM",
          title: "Comprovante de Embarque — Assento 04",
          visualStyle: "receipt",
          xRatio: 0.50,
          yRatio: 0.66,
          angle: -0.06,
          clueSummary: "Helena embarcou com uma maleta rígida extra pesando 6,5 kg.",
          previewSketch: "Bagagem de mão extra: 6,5 kg — Passageira Helena (Poltrona 04).",
          content:
            "CONTROLE DE EMBARQUE — CURITIBA\n" +
            "Passageira: Helena Vasconcelos (Vagão 02, Poltrona 04)\n" +
            "Volume de mão declarado: 01 mochila + 01 maleta de couro pesada (6,5 kg — compatível com livros)."
        },
        {
          id: "DOC-06",
          stage: 2,
          type: "LOG TÉCNICO",
          title: "Roteador Wi-Fi dos Vagões",
          visualStyle: "card",
          xRatio: 0.80,
          yRatio: 0.62,
          angle: -0.04,
          clueSummary: "Confirma que o notebook de Sofia estava no Vagão Panorâmico às 21h48.",
          previewSketch: "ROUTER-PANORAMICO: Dispositivo 'Sofia-Mac' ativo 21h36–22h03.",
          content:
            "REGISTRO DE REDE INTERNA DO TREM\n" +
            "Antena Vagão Panorâmico (Frente): 'Sofia-Mac' conectado de 21h36 às 22h03.\n" +
            "Antena Vagão Restaurante (Fundos): 'Rafael-Phone' conectado de 21h30 às 21h58."
        },
        {
          id: "DOC-07",
          stage: 3,
          type: "OBJETO ENCONTRADO",
          title: "Etiqueta dentro da Enciclopédia",
          visualStyle: "photo",
          xRatio: 0.35,
          yRatio: 0.44,
          angle: -0.10,
          clueSummary: "Os livros colocados na maleta falsa pertenciam ao acervo particular de Helena.",
          previewSketch: "Ex-Libris carimbado na contracapa: 'Biblioteca H. Vasconcelos'.",
          content:
            "EXAME DAS ENCICLOPÉDIAS DA MALETA TROCADA\n" +
            "Na página 3 do Volume II há um carimbo apagado: 'Pertence a H. Vasconcelos — Acervo Botânico'."
        },
        {
          id: "DOC-08",
          stage: 3,
          type: "ANOTAÇÃO",
          title: "Papel na Poltrona 04",
          visualStyle: "note",
          xRatio: 0.66,
          yRatio: 0.45,
          angle: 0.08,
          clueSummary: "Anotação com a combinação '4-1-9' e menção à agenda esquecida de Otávio.",
          previewSketch: "Bilhete: 'Combinação da agenda do museu: 4-1-9. Trocar assim que ele for ao restaurante.'",
          content:
            "BILHETE AMASSADO NO ASSENTO 04\n\n" +
            "'Monograma O.M. gravado conforme foto da agenda que Otávio esqueceu no arquivo semana passada. Código do cadeado: 4-1-9. Fazer a troca assim que ele for ao restaurante.'"
        }
      ],

      finaleStory:
        "Dias antes da viagem, o Dr. Otávio esqueceu sua agenda no arquivo histórico onde Helena Vasconcelos pesquisava. Ela fotografou os detalhes da maleta e anotou a combinação do cadeado (4-1-9).\n\n" +
        "Helena mandou gravar as iniciais 'O.M.' em uma maleta idêntica, preencheu-a com 6,5 kg de enciclopédias de seu próprio acervo e embarcou na Poltrona 04.\n\n" +
        "Quando Dr. Otávio foi ao vagão-restaurante entre 21h42 e 21h54 (enquanto Sofia estava no vagão panorâmico e Rafael no bar), Helena aproveitou os 12 minutos para trocar as maletas no bagageiro sem despertar suspeitas.",
      finaleRecapPoints: [
        "DOC-01 e DOC-02: Definiram a janela exata do crime (21h42 às 21h54).",
        "DOC-04 e DOC-06: Provaram pelo roteador Wi-Fi que Sofia e Rafael estavam em outros vagões.",
        "DOC-05 e DOC-07: Ligaram os 6,5 kg de livros da maleta falsa ao acervo de Helena.",
        "DOC-08: Explicou como ela replicou as iniciais e a senha 4-1-9 da agenda perdida."
      ]
    }
  ]
};