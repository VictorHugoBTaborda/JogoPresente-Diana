/**
 * ============================================================================
 * COLEÇÃO DE CASOS DE DESAPARECIMENTO — PRESENTE PARA DIANA
 * 3 Casos Completos e Mais Longos (Fácil, Médio e Difícil)
 * ============================================================================
 */

const GAME_COLLECTION = {
  friendName: "Diana",
  seriesCode: "ARQUIVO DE DESAPARECIMENTOS • EDIÇÃO ESPECIAL",
  mainTitle: "Dossiê: Rastros no Silêncio",
  dedicationText:
    "Diana, preparei estes três dossiês especialmente para você. Cada pasta guarda um desaparecimento cheio de detalhes ocultos, horários cruzados e falsas pistas. Use a Lupa Forense, conecte as evidências e prove cada dedução!",

  cases: [
    // ========================================================================
    // CASO 1: FÁCIL (3 Etapas, 8 Documentos)
    // ========================================================================
    {
      id: "caso-facil",
      difficulty: "Fácil",
      difficultyClass: "diff-facil",
      estimatedTime: "10 min",
      caseCode: "EXPEDIENTE #01-F",
      title: "O Sumiço no Observatório da Serra",
      shortDescription:
        "O astrônomo Dr. Henrique Bastos desaparece de uma cúpula trancada por dentro durante uma chuva de meteoros, levando apenas um detector portátil.",
      finaleMessage:
        "Excelente começo, Diana! Você usou a lupa, ligou os rastros da torre e descobriu para onde o Dr. Henrique correu. Agora os próximos casos exigem ainda mais atenção!",
      initialSummaryTitle: "Ocorrência: Desaparecimento do Dr. Henrique Bastos",
      initialSummaryText:
        "Local: Observatório Astronômico Pico Alto.\n" +
        "Data: Quinta-feira, às 02h15.\n\n" +
        "O astrônomo Dr. Henrique Bastos subiu sozinho para a cúpula de observação às 23h00 para acompanhar um cometa. Quando sua assistente Clara subiu às 02h15 para levar café, a porta principal estava trancada por dentro, o computador ainda gravava, mas o Dr. Henrique havia sumido.\n\n" +
        "Estavam de plantão na base da torre: Clara (assistente), Seu Antenor (vigia) e Bruno (técnico de rádio). Descubra como ele saiu, quem o ajudou e para onde ele foi.",

      stages: [
        {
          id: 1,
          envelopeLabel: "Envelope 01: A Torre",
          title: "Etapa 1 — A Saída da Cúpula Trancada",
          objective: "Descubra como o Dr. Henrique saiu da sala se o ferrolho interno da porta principal estava passado.",
          question: "Qual caminho o Dr. Henrique usou para deixar a cúpula sem destrancar a porta?",
          options: [
            { id: "a", text: "Desceu pela escada interna do duto de manutenção até o porão." },
            { id: "b", text: "Pulou pela janela lateral usando uma corda de escalada." },
            { id: "c", text: "Nunca esteve na cúpula; deixou um áudio gravado tocando." }
          ],
          proofDocId: "DOC-01",
          allowTextInput: false,
          correctOptionId: "a",
          hint: "Examine a planta arquitetônica (DOC-01) com a Lupa Forense e confira o livro de ronda (DOC-02).",
          successFeedback: "Exato! A planta mostra a escotilha do duto vertical até o porão, e a Lupa Forense revelou marcas de sola na escada interna."
        },
        {
          id: 2,
          envelopeLabel: "Envelope 02: O Apoio",
          title: "Etapa 2 — Quem facilitou sua saída?",
          objective: "Verifique os registros da portaria e as ligações internas para saber quem encobriu a saída dele.",
          question: "Quem percebeu a saída do Dr. Henrique e apagou o registro da câmera externa?",
          options: [
            { id: "a", text: "Clara (assistente), que desligou o servidor às 01h00." },
            { id: "b", text: "Bruno (técnico de rádio), que pausou a gravação do pátio por 10 minutos." },
            { id: "c", text: "Seu Antenor (vigia), que deixou o portão principal aberto." }
          ],
          proofDocId: "DOC-05",
          allowTextInput: false,
          correctOptionId: "b",
          hint: "Confira o log do sistema de câmeras (DOC-05) e o bilhete deixado na sala de rádio (DOC-04).",
          successFeedback: "Isso mesmo! O login de Bruno pausou a câmera do pátio às 01h05 a pedido do próprio Dr. Henrique."
        },
        {
          id: 3,
          envelopeLabel: "Envelope 03: O Destino",
          title: "Etapa 3 — Para onde ele foi?",
          objective: "Analise os cálculos astronômicos e os comprovantes de transporte para descobrir o paradeiro final.",
          question: "Por que o Dr. Henrique desapareceu no meio da madrugada?",
          options: [
            { id: "a", text: "Fugiu para o exterior após vender dados confidenciais do observatório." },
            { id: "b", text: "Calculou a queda de um meteorito raro na Ilha do Mel e partiu para resgatá-lo antes de todos." },
            { id: "c", text: "Foi internado às pressas após passar mal na torre." }
          ],
          proofDocId: "DOC-06",
          allowTextInput: false,
          correctOptionId: "b",
          hint: "Leia a página final do caderno de cálculos (DOC-06) e o recibo da balsa (DOC-07).",
          successFeedback: "Caso encerrado! Ele calculou o ponto exato de queda do meteorito na Praia Norte da Ilha do Mel e pegou a balsa da madrugada."
        }
      ],

      documents: [
        {
          id: "DOC-01",
          stage: 1,
          type: "PLANTA TÉCNICA",
          title: "Esquema da Torre de Observação",
          visualStyle: "report",
          xRatio: 0.22,
          yRatio: 0.28,
          angle: -0.07,
          clueSummary: "A cúpula tem uma escotilha interna de manutenção que desce direto ao porão.",
          previewSketch: "Cúpula -> Duto Vertical -> Porão (Saída Externa).",
          secretClue: "Manchas de graxa e marca de bota nº 41 nos degraus do duto!",
          content:
            "ARQUITETURA DO OBSERVATÓRIO PICO ALTO\n" +
            "1. A porta principal da cúpula possui apenas ferrolho manual pelo lado de dentro.\n" +
            "2. Ao lado do painel elétrico existe uma escotilha metálica que dá acesso à escada de manutenção até o porão.\n" +
            "3. A porta do porão abre por dentro e trava automaticamente ao bater."
        },
        {
          id: "DOC-02",
          stage: 1,
          type: "LIVRO DE RONDA",
          title: "Relatório do Vigia Antenor",
          visualStyle: "report",
          xRatio: 0.54,
          yRatio: 0.26,
          angle: 0.05,
          clueSummary: "Pegadas de bota foram vistas saindo da porta do porão às 01h10 rumo à estrada.",
          previewSketch: "01h10 — Porta do porão encostada | Pegadas rumo ao sul.",
          secretClue: "As pegadas são profundas — indicam alguém carregando uma maleta pesada.",
          content:
            "LIVRO DE RONDA — MADRUGADA\n" +
            "00h30 — Portaria principal trancada. Nenhum veículo entrou.\n" +
            "01h10 — Ronda nos fundos: notei pegadas frescas saindo da porta do porão em direção à trilha da rodoviária."
        },
        {
          id: "DOC-03",
          stage: 1,
          type: "DEPOIMENTO",
          title: "Relato da Assistente Clara",
          visualStyle: "note",
          xRatio: 0.80,
          yRatio: 0.34,
          angle: 0.10,
          clueSummary: "Clara subiu às 02h15 e encontrou a xícara vazia e a porta trancada por dentro.",
          previewSketch: "Clara tentou abrir a porta às 02h15 sem sucesso.",
          secretClue: "O computador da cúpula teve a última tecla pressionada às 00h48.",
          content:
            "DEPOIMENTO DE CLARA VASQUES\n" +
            "'Deixei o Dr. Henrique na cúpula às 23h00. Ele pediu para não ser interrompido. Quando subi às 02h15, bati várias vezes e precisei chamar o vigia com a chave mestra.'"
        },
        {
          id: "DOC-04",
          stage: 2,
          type: "BILHETE",
          title: "Recado na Sala de Rádio",
          visualStyle: "note",
          xRatio: 0.25,
          yRatio: 0.65,
          angle: 0.06,
          clueSummary: "Bilhete de Henrique para Bruno pedindo sigilo por 24 horas.",
          previewSketch: "Bilhete: 'Bruno, cubra minha saída por 10 minutos. Explico amanhã!'",
          secretClue: "Assinado com as iniciais H.B. às 00h55.",
          content:
            "BILHETE DEIXADO SOBRE O TRANSMISSOR\n\n" +
            "'Bruno, acabei de fazer a descoberta da minha vida. Preciso sair sem que o diretor saiba ainda. Segure a câmera do pátio por 10 minutos a partir das 01h05. Volto amanhã à noite!'"
        },
        {
          id: "DOC-05",
          stage: 2,
          type: "LOG DE SISTEMA",
          title: "Registro das Câmeras Externas",
          visualStyle: "card",
          xRatio: 0.60,
          yRatio: 0.66,
          angle: -0.06,
          clueSummary: "O usuário 'bruno.tec' colocou a câmera do pátio em modo manutenção às 01h05.",
          previewSketch: "01h05–01h15: CAM-03 (Pátio Fundos) — Modo Manutenção (ID: bruno.tec).",
          secretClue: "Nenhuma falha elétrica ocorreu; foi comando manual no terminal.",
          content:
            "AUDITORIA DO SERVIDOR DE VÍDEO\n" +
            "01h04:58 — Login realizado no terminal da sala de rádio (Usuário: bruno.tec).\n" +
            "01h05:10 — CAM-03 (Saída do Porão) pausada manualmente.\n" +
            "01h15:00 — Gravação retomada."
        },
        {
          id: "DOC-06",
          stage: 3,
          type: "CADERNO DE CÁLCULOS",
          title: "Anotação de Trajetória Orbital",
          visualStyle: "report",
          xRatio: 0.34,
          yRatio: 0.45,
          angle: -0.09,
          clueSummary: "Coordenadas apontam queda de meteorito na Praia Norte — Ilha do Mel.",
          previewSketch: "Impacto confirmado: 25°30'S 48°19'W (Ilha do Mel).",
          secretClue: "Anotação na margem: 'Levar detector magnético e sacos térmicos'.",
          content:
            "CADERNO DE OBSERVAÇÃO (PÁGINA FINAL)\n\n" +
            "'00h42 — Órbita confirmada! O fragmento metálico resistiu à entrada atmosférica e vai cair na Praia Norte, na Ilha do Mel.\n" +
            "Se eu esperar o relatório oficial amanhã, caçadores de relíquias vão invadir a praia antes da equipe científica. Estou indo para lá agora!'"
        },
        {
          id: "DOC-07",
          stage: 3,
          type: "COMPROVANTE",
          title: "Recibo de Táxi e Balsa",
          visualStyle: "receipt",
          xRatio: 0.68,
          yRatio: 0.46,
          angle: 0.08,
          clueSummary: "Táxi das 01h25 levou um passageiro com detector de metais até o embarque da balsa.",
          previewSketch: "Corrida 01h25 — Destino: Terminal de Embarque Litoral.",
          secretClue: "Passagem emitida para travessia das 02h30 rumo à Ilha do Mel.",
          content:
            "COOPERATIVA DE TÁXI SERRA\n" +
            "Horário: 01h25\n" +
            "Relato do motorista: 'Levei um senhor apressado carregando uma maleta de metal até o terminal de embarque para a Ilha do Mel.'"
        }
      ],

      finaleStory:
        "Às 00h42, o Dr. Henrique Bastos calculou que um fragmento raro de meteorito cairia na Praia Norte da Ilha do Mel.\n\n" +
        "Para chegar antes de colecionadores clandestinos, ele trancou a cúpula por dentro, desceu pela escada interna do duto até o porão, pediu para o técnico Bruno pausar a câmera do pátio entre 01h05 e 01h15 e pegou um táxi às 01h25 rumo ao litoral.",
      finaleRecapPoints: [
        "DOC-01 e DOC-02: Mostraram que ele saiu da torre trancada usando o duto de manutenção até o porão.",
        "DOC-04 e DOC-05: Provaram que o técnico Bruno pausou a câmera externa para encobrir sua saída.",
        "DOC-06 e DOC-07: Revelaram as coordenadas do meteorito e sua viagem até a Ilha do Mel."
      ]
    },

    // ========================================================================
    // CASO 2: MÉDIO (3 Etapas, 9 Documentos)
    // ========================================================================
    {
      id: "caso-medio",
      difficulty: "Médio",
      difficultyClass: "diff-medio",
      estimatedTime: "15 min",
      caseCode: "EXPEDIENTE #02-M",
      title: "A Noite em que a Pianista Sumiu",
      shortDescription:
        "Durante o intervalo de um concerto lotado no Teatro Municipal, a pianista Helena Noronha desaparece do camarim deixando apenas seu vestido de gala.",
      finaleMessage:
        "Mandou bem demais, Diana! Você cruzou os registros da doca, o recibo do almoxarifado e a carta escondida na partitura. Falta só o caso Difícil!",
      initialSummaryTitle: "Ocorrência: Desaparecimento de Helena Noronha",
      initialSummaryText:
        "Local: Teatro Municipal — Camarim Principal 01.\n" +
        "Data: Sábado, às 21h15.\n\n" +
        "Após aplausos entusiásticos no primeiro ato, a pianista Helena Noronha entrou em seu camarim às 21h00 para descansar durante os 20 minutos de intervalo.\n\n" +
        "Às 21h20, quando o diretor de palco bateu à porta para o segundo ato, o camarim estava vazio. Seu vestido azul, sua bolsa e seu celular continuavam lá. Nenhuma câmera da portaria principal registrou sua saída.",

      stages: [
        {
          id: 1,
          envelopeLabel: "Envelope 01: O Camarim",
          title: "Etapa 1 — Como ela passou pelas câmeras?",
          objective: "Compare a lista da equipe técnica com o registro da doca de carga dos fundos.",
          question: "Como Helena conseguiu deixar o teatro sem ser reconhecida?",
          options: [
            { id: "a", text: "Saiu disfarçada com uniforme da equipe de cenário empurrando baús na doca." },
            { id: "b", text: "Pulou a janela do camarim para o beco lateral." },
            { id: "c", text: "Escondeu-se dentro do estojo de um contrabaixo." }
          ],
          proofDocId: "DOC-02",
          allowTextInput: false,
          correctOptionId: "a",
          hint: "Compare o inventário do camarim (DOC-01) com a contagem de entrada e saída na doca (DOC-02).",
          successFeedback: "Isso mesmo! Entraram 5 técnicos de cenário às 19h00, mas 6 pessoas de macacão e boné saíram às 21h08."
        },
        {
          id: 2,
          envelopeLabel: "Envelope 02: O Cúmplice",
          title: "Etapa 2 — Quem organizou o disfarce?",
          objective: "Analise os depoimentos do empresário Marcos, da maquiadora Júlia e do afinador Mateus.",
          question: "Quem pegou o uniforme no almoxarifado e avisou Helena sobre o horário da van?",
          options: [
            { id: "a", text: "Marcos (empresário), para cancelar o concerto e acionar o seguro." },
            { id: "b", text: "Júlia (maquiadora), que retirou o macacão às 20h55 e deixou atrás do biombo." },
            { id: "c", text: "Mateus (afinador), que dirigia a van de equipamentos." }
          ],
          proofDocId: "DOC-05",
          allowTextInput: false,
          correctOptionId: "b",
          hint: "Cruze o depoimento de Júlia (DOC-04) com o recibo do almoxarifado (DOC-05) e o SMS (DOC-06).",
          successFeedback: "Perfeito! Júlia mentiu dizendo que não voltou ao camarim, mas assinou a retirada do macacão às 20h55."
        },
        {
          id: 3,
          envelopeLabel: "Envelope 03: O Reencontro",
          title: "Etapa 3 — Por que ela abandonou o concerto?",
          objective: "Examine a carta oculta dentro da partitura e o canhoto de passagem encontrado na doca.",
          question: "Qual foi o verdadeiro motivo do desaparecimento repentino de Helena?",
          options: [
            { id: "a", text: "Fugir de dívidas acumuladas com a produtora da turnê." },
            { id: "b", text: "Reencontrar seu irmão desaparecido há 10 anos no Porto de Paranaguá antes de seu navio zarpar." },
            { id: "c", text: "Assinar contrato exclusivo com uma gravadora estrangeira." }
          ],
          proofDocId: "DOC-07",
          allowTextInput: false,
          correctOptionId: "b",
          hint: "Leia a carta escondida na partitura (DOC-07) e o canhoto da Viação Litoral (DOC-08).",
          successFeedback: "Caso solucionado! Seu irmão Gabriel avisou que seu navio humanitário partiria à meia-noite — Helena largou o palco para abraçá-lo."
        }
      ],

      documents: [
        {
          id: "DOC-01",
          stage: 1,
          type: "INVENTÁRIO",
          title: "Checklist do Camarim 01",
          visualStyle: "report",
          xRatio: 0.20,
          yRatio: 0.28,
          angle: -0.08,
          clueSummary: "Vestido azul e bolsa ficaram no camarim, mas sumiu um macacão da equipe técnica.",
          previewSketch: "No local: Vestido azul e celular | Ausente: 01 macacão cinza + boné.",
          secretClue: "Havia grampos de cabelo caídos atrás do biombo.",
          content:
            "INSPEÇÃO DO CAMARIM 01 — 21h25\n" +
            "• Vestido azul de apresentação pendurado no cabide.\n" +
            "• Bolsa pessoal com documentos e celular sobre a penteadeira.\n" +
            "• Nota da camareira: 'Havia um macacão cinza e um boné da equipe técnica aqui às 20h55, mas sumiram.'"
        },
        {
          id: "DOC-02",
          stage: 1,
          type: "PORTARIA DE CARGA",
          title: "Controle da Doca dos Fundos",
          visualStyle: "report",
          xRatio: 0.52,
          yRatio: 0.25,
          angle: 0.05,
          clueSummary: "Entraram 5 técnicos da equipe de cenário, mas 6 pessoas saíram de boné às 21h08.",
          previewSketch: "19h00: Entrada 5 técnicos | 21h08: Saída 6 pessoas com boné.",
          secretClue: "A sexta pessoa usava sapatilhas pretas em vez de botas de trabalho!",
          content:
            "REGISTRO DA DOCA DE CARGA\n" +
            "19h00 — Entrada: Equipe Cenário Norte (5 integrantes identificados).\n" +
            "21h08 — Saída: 6 pessoas usando macacão cinza e boné abaixado empurrando baús vazios para a van externa."
        },
        {
          id: "DOC-03",
          stage: 1,
          type: "NOTA DE IMPRENSA",
          title: "Álibi do Empresário Marcos",
          visualStyle: "note",
          xRatio: 0.80,
          yRatio: 0.32,
          angle: 0.10,
          clueSummary: "Marcos estava dando entrevista ao vivo no saguão às 21h10.",
          previewSketch: "Entrevista no saguão principal durante todo o intervalo.",
          secretClue: "Gravação da TV confirma presença de Marcos no saguão.",
          content:
            "REGISTRO DO SAGUÃO PRINCIPAL\n" +
            "Das 21h02 às 21h18, o empresário Marcos concedeu entrevista ao vivo para a imprensa cultural sobre a turnê de Helena."
        },
        {
          id: "DOC-04",
          stage: 2,
          type: "DEPOIMENTO",
          title: "Declaração da Maquiadora Júlia",
          visualStyle: "report",
          xRatio: 0.22,
          yRatio: 0.65,
          angle: 0.06,
          clueSummary: "Júlia afirma que não voltou ao Camarim 01 após as 20h15.",
          previewSketch: "Depoimento: Júlia Mendes (Maquiadora).",
          secretClue: "Júlia parecia nervosa e olhava o relógio repetidamente.",
          content:
            "DEPOIMENTO DE JÚLIA MENDES\n" +
            "'Retoquei a maquiagem da Helena antes do primeiro ato às 20h15. Depois disso subi para o camarim coletivo e não voltei mais ao Camarim 01.'"
        },
        {
          id: "DOC-05",
          stage: 2,
          type: "RECIBO INTERNO",
          title: "Retirada no Almoxarifado",
          visualStyle: "receipt",
          xRatio: 0.52,
          yRatio: 0.68,
          angle: -0.07,
          clueSummary: "Júlia retirou um macacão cinza tamanho P e um boné às 20h55.",
          previewSketch: "Almoxarifado — 20h55 — 01 Macacão Tam. P — Assinado: Júlia M.",
          secretClue: "Assinatura conferida com o crachá de Júlia Mendes.",
          content:
            "CONTROLE DO ALMOXARIFADO DO TEATRO\n" +
            "Hora: 20h55\n" +
            "Item retirado: 01 Macacão Cinza (Tam. P) + 01 Boné\n" +
            "Responsável pela assinatura: Júlia Mendes."
        },
        {
          id: "DOC-06",
          stage: 2,
          type: "MENSAGEM",
          title: "SMS no Celular de Helena",
          visualStyle: "card",
          xRatio: 0.80,
          yRatio: 0.64,
          angle: -0.04,
          clueSummary: "Mensagem de Júlia às 20h58 avisando que deixou o uniforme atrás do biombo.",
          previewSketch: "SMS 20h58 (Júlia): 'Deixei a roupa atrás do biombo. Boa viagem!'",
          secretClue: "Mensagem apagada da tela inicial, mas visível nas notificações.",
          content:
            "MENSAGEM RECEBIDA (20h58)\n" +
            "Remetente: Júlia (Maquiadora)\n" +
            "Texto: 'Deixei o macacão e o boné atrás do biombo do seu camarim. A equipe sai às 21h08. Boa viagem!'"
        },
        {
          id: "DOC-07",
          stage: 3,
          type: "CARTA ESCONDIDA",
          title: "Envelope dentro da Partitura",
          visualStyle: "note",
          xRatio: 0.35,
          yRatio: 0.45,
          angle: -0.10,
          clueSummary: "Carta de Gabriel, irmão de Helena, pedindo para vê-la no porto antes de embarcar.",
          previewSketch: "Carta manuscrita: 'Helena, sou eu, Gabriel. Meu navio zarpa à meia-noite...'",
          secretClue: "Carimbo postal do Porto de Paranaguá datado de hoje.",
          content:
            "CARTA ENCONTRADA ENTRE AS FOLHAS DE CHOPIN\n\n" +
            "'Querida irmã, sei que dez anos sem notícias é tempo demais. Estou trabalhando como médico em um navio humanitário que atracou hoje no Porto de Paranaguá e zarpa à meia-noite.\n" +
            "Se quiser me dar um abraço antes da partida, estarei no Pier 03 até as 23h45. — Gabriel.'"
        },
        {
          id: "DOC-08",
          stage: 3,
          type: "PASSAGEM",
          title: "Canhoto Encontrado na Doca",
          visualStyle: "receipt",
          xRatio: 0.67,
          yRatio: 0.46,
          angle: 0.08,
          clueSummary: "Passagem executiva para Paranaguá às 21h30.",
          previewSketch: "Viação Litoral — Saída 21h30 — Destino: Terminal Portuário.",
          secretClue: "Comprada no cartão corporativo de Júlia Mendes.",
          content:
            "VIAÇÃO LITORAL EXPRESS\n" +
            "Embarque: 21h30 (Rodoviária Central, a 5 min do teatro)\n" +
            "Destino: Porto de Paranaguá (Chegada prevista: 23h10)."
        }
      ],

      finaleStory:
        "Pouco antes do concerto, Helena recebeu uma carta de seu irmão Gabriel, desaparecido há 10 anos, avisando que seu navio partiria do Porto de Paranaguá à meia-noite.\n\n" +
        "Sabendo que seu empresário tentaria impedi-la de abandonar o show, Helena pediu ajuda à maquiadora Júlia, que pegou um macacão técnico às 20h55. No intervalo, Helena trocou de roupa e saiu misturada aos carregadores às 21h08 para pegar o ônibus das 21h30 rumo ao porto.",
      finaleRecapPoints: [
        "DOC-01 e DOC-02: Mostraram a saída de uma sexta pessoa usando sapatilhas junto com a equipe de cenário.",
        "DOC-04, DOC-05 e DOC-06: Provaram que Júlia pegou o uniforme e organizou a fuga.",
        "DOC-07 e DOC-08: Revelaram a carta do irmão Gabriel e a viagem até Paranaguá."
      ]
    },

    // ========================================================================
    // CASO 3: DIFÍCIL (4 Etapas, 10 Documentos + Pistas Falsas)
    // ========================================================================
    {
      id: "caso-dificil",
      difficulty: "Difícil",
      difficultyClass: "diff-dificil",
      estimatedTime: "22 min",
      caseCode: "EXPEDIENTE #03-D",
      title: "O Enigma da Ilha das Brumas",
      shortDescription:
        "Durante uma tempestade que isolou uma pousada histórica numa ilha, o historiador Dr. Renato desaparece junto com o mapa original da fundação da cidade.",
      finaleMessage:
        "Diana, você completou os três expedientes com maestria absoluta! Cruzou marés, sinais de rádio, falsas pistas e salvou a história da Ilha das Brumas. Parabéns, detetive!",
      initialSummaryTitle: "Ocorrência: Desaparecimento na Pousada Farol Velho",
      initialSummaryText:
        "Local: Ilha das Brumas — Pousada Farol Velho.\n" +
        "Data: Domingo, 03 de dezembro.\n\n" +
        "Uma tempestade cortou o sinal de celular e suspendeu todas as balsas às 19h00. Às 22h30, os hóspedes notaram que o historiador Dr. Renato Vasconcelos havia desaparecido de seu quarto no segundo andar.\n\n" +
        "Estavam na pousada: Ivo (barqueiro do cais principal), Lívia (dona da pousada), Caio (fotógrafo) e Nora (restauradora).\n\n" +
        "Atenção: há pistas falsas espalhadas para despistar sua investigação!",

      stages: [
        {
          id: 1,
          envelopeLabel: "Envelope 01: A Ilha Isolada",
          title: "Etapa 1 — Como ele deixou a ilha?",
          objective: "Determine como alguém saiu da ilha se o cais principal estava bloqueado e vigiado.",
          question: "Qual meio foi utilizado para sair da Ilha das Brumas durante a tempestade?",
          options: [
            { id: "a", text: "A lancha rápida do cais principal, enquanto o barqueiro Ivo dormia." },
            { id: "b", text: "O bote a remo da Enseada Sul, aproveitando a janela da maré baixa às 21h15." },
            { id: "c", text: "Ele nunca saiu da ilha; subiu ao topo do farol para esperar o amanhecer." }
          ],
          proofDocId: "DOC-02",
          allowTextInput: false,
          correctOptionId: "b",
          hint: "Cruze a tábua de marés (DOC-02) com o relatório da Enseada Sul (DOC-01). Use a lupa no bilhete do farol (DOC-03) para confirmar se é pista falsa!",
          successFeedback: "Brilhante! O farol estava lacrado por fora, mas na Enseada Sul a maré baixa às 21h15 acalmou o canal estreito de 400m até o continente."
        },
        {
          id: 2,
          envelopeLabel: "Envelope 02: Os Álibis",
          title: "Etapa 2 — Quem ajudou na travessia?",
          objective: "Compare os registros do rádio amador, as fotos digitais e o relato do jantar.",
          question: "Qual pessoa na pousada articulou a fuga e chamou transporte no continente?",
          options: [
            { id: "a", text: "Caio (fotógrafo), que saiu da sala de jantar para fotografar os raios." },
            { id: "b", text: "Nora (restauradora), que deixou o jantar às 21h00 e usou o rádio VHF da despensa." },
            { id: "c", text: "Lívia (dona da pousada), que possuía a chave da Enseada Sul." }
          ],
          proofDocId: "DOC-06",
          allowTextInput: false,
          correctOptionId: "b",
          hint: "Veja o registro do rádio VHF (DOC-06) e verifique a foto de Caio (DOC-05) que comprova o álibi de Lívia.",
          successFeedback: "Certeiro! A foto de Caio às 21h12 mostra Lívia no salão. Apenas Nora saiu às 21h00 e transmitiu pelo rádio às 21h05."
        },
        {
          id: 3,
          envelopeLabel: "Envelope 03: O Desvio",
          title: "Etapa 3 — Eliminando a Suspeita de Roubo",
          objective: "Analise a proposta comercial encontrada na mala e a carta judicial para entender o que estava em jogo.",
          question: "Por que havia uma proposta milionária de compra no quarto de Renato?",
          options: [
            { id: "a", text: "Renato aceitou vender o mapa para a Construtora Horizonte." },
            { id: "b", text: "Renato recusou a oferta da construtora, que ameaçava tomar a pousada de Lívia na segunda-feira." },
            { id: "c", text: "O documento pertencia ao fotógrafo Caio." }
          ],
          proofDocId: "DOC-08",
          allowTextInput: false,
          correctOptionId: "b",
          hint: "Leia a carta de recusa rasgada (DOC-08) e a notificação de despejo (DOC-07).",
          successFeedback: "Isso mesmo! A proposta de compra era uma tentativa de suborno que Renato recusou — por isso a construtora entrou com pedido de despejo contra Lívia."
        },
        {
          id: 4,
          envelopeLabel: "Envelope 04: A Verdade",
          title: "Etapa 4 — O Destino Final do Mapa",
          objective: "Leia o bilhete deixado na bancada de restauração para concluir o caso.",
          question: "Para onde Nora e Renato levaram o mapa original da fundação?",
          options: [
            { id: "a", text: "Para o museu marítimo da capital, para leilão público." },
            { id: "b", text: "Direto para o Cartório Central do continente, para autenticar a escritura de Lívia antes das 09h00." },
            { id: "c", text: "Para o banco local, para guardar em cofre particular." }
          ],
          proofDocId: "DOC-10",
          allowTextInput: false,
          correctOptionId: "b",
          hint: "Examine o bilhete final na mesa de restauração (DOC-10) com a Lupa Forense.",
          successFeedback: "Magistral, Diana! Eles arriscaram a travessia na maré baixa para registrar o brasão original do mapa no cartório antes do prazo de despejo!"
        }
      ],

      documents: [
        {
          id: "DOC-01",
          stage: 1,
          type: "RELATÓRIO DE CAMPO",
          title: "Inspeção da Enseada Sul",
          visualStyle: "report",
          xRatio: 0.18,
          yRatio: 0.25,
          angle: -0.07,
          clueSummary: "O bote a remo da Enseada Sul sumiu e há marcas de arrasto na areia molhada.",
          previewSketch: "Casa de Barcos Sul: Cadeado aberto | Bote nº 02 ausente.",
          secretClue: "Dois pares de pegadas embarcaram no bote: um masculino e um feminino.",
          content:
            "VERIFICAÇÃO COSTEIRA — 23h00\n" +
            "1. No cais principal (Norte), todas as lanchas estão atracadas e o barqueiro Ivo permaneceu na guarita desde as 18h30.\n" +
            "2. Na Enseada Sul (protegida do vento), o bote a remo desapareceu e há sulcos recentes na areia rumo ao canal."
        },
        {
          id: "DOC-02",
          stage: 1,
          type: "BOLETIM MARÍTIMO",
          title: "Tábua de Marés — 03/12",
          visualStyle: "card",
          xRatio: 0.50,
          yRatio: 0.24,
          angle: 0.04,
          clueSummary: "Às 21h15 ocorreu o pico de maré baixa, tornando o Canal Sul navegável a remo.",
          previewSketch: "21h15: Maré Baixa (0.2m) — Canal Sul calmo por 30 minutos.",
          secretClue: "Distância de travessia no Canal Sul na maré baixa: apenas 400 metros.",
          content:
            "MARINHA — PREVISÃO DE MARÉS\n" +
            "18h00 — Maré Alta (2.1m) — Ondas fortes no cais Norte.\n" +
            "21h15 — Maré Baixa (0.2m) — Águas calmas no Canal Sul até o continente."
        },
        {
          id: "DOC-03",
          stage: 1,
          type: "BILHETE SUSPEITO",
          title: "Anotação sobre o Farol",
          visualStyle: "note",
          xRatio: 0.82,
          yRatio: 0.27,
          angle: 0.11,
          clueSummary: "Bilhete mencionando o farol (pista falsa — a porta estava lacrada por fora).",
          previewSketch: "Papel: 'Subir ao topo do farol às 22h'.",
          secretClue: "PISTA FALSA: Teias de aranha intactas na fechadura externa do farol!",
          content:
            "BILHETE ENCONTRADO NO CORREDOR\n" +
            "'Encontre-me no topo do farol às 22h.'\n" +
            "Observação: A porta de ferro do farol estava trancada pelo lado de fora."
        },
        {
          id: "DOC-04",
          stage: 2,
          type: "DEPOIMENTO",
          title: "Relato de Lívia (Dona da Pousada)",
          visualStyle: "report",
          xRatio: 0.20,
          yRatio: 0.64,
          angle: 0.06,
          clueSummary: "Lívia serviu o jantar das 20h30 às 21h40; Nora saiu da mesa às 21h00.",
          previewSketch: "Jantar: Lívia, Caio e Ivo presentes | Nora saiu às 21h00.",
          secretClue: "A chave reserva da Enseada Sul ficava pendurada na cozinha.",
          content:
            "DEPOIMENTO DE LÍVIA ANDRADE\n" +
            "'Fiquei servindo o jantar das 20h30 até 21h40 junto com Caio e Ivo. Apenas Nora disse que estava com dor de cabeça e saiu às 21h00.'"
        },
        {
          id: "DOC-05",
          stage: 2,
          type: "METADADOS DE FOTO",
          title: "Câmera Digital de Caio",
          visualStyle: "photo",
          xRatio: 0.50,
          yRatio: 0.67,
          angle: -0.06,
          clueSummary: "Foto tirada às 21h12 na varanda norte mostra Lívia no salão ao fundo.",
          previewSketch: "EXIF IMG_409: 21h12 — Varanda Norte.",
          secretClue: "Confirma álibi duplo de Caio e Lívia às 21h12.",
          content:
            "ANÁLISE DA CÂMERA DE CAIO\n" +
            "Foto IMG_409 (21h12) registra os raios no mar e mostra Lívia servindo café no salão ao fundo."
        },
        {
          id: "DOC-06",
          stage: 2,
          type: "LOG DE RÁDIO",
          title: "Transceptor VHF da Despensa",
          visualStyle: "card",
          xRatio: 0.80,
          yRatio: 0.63,
          angle: -0.04,
          clueSummary: "Transmissão feita às 21h05 pedindo um carro no pier do continente às 21h40.",
          previewSketch: "RÁDIO Canal 16 — 21h05 — Voz feminina solicita carro no continente.",
          secretClue: "Frequência sintonizada por Nora (única com licença de rádio amador).",
          content:
            "HISTÓRICO DO RÁDIO DE EMERGÊNCIA\n" +
            "21h05 — Transmissão enviada para o posto costeiro do continente:\n" +
            "'Peçam para o carro esperar no pier sul às 21h40. Precisamos chegar ao cartório central antes das 08h00.'"
        },
        {
          id: "DOC-07",
          stage: 3,
          type: "NOTIFICAÇÃO JUDICIAL",
          title: "Ordem de Despejo da Pousada",
          visualStyle: "report",
          xRatio: 0.25,
          yRatio: 0.44,
          angle: -0.09,
          clueSummary: "Construtora tomaria a pousada na segunda-feira às 09h00 sem a escritura original.",
          previewSketch: "Prazo final: Segunda-feira às 09h00 — Reintegração de posse.",
          secretClue: "Assinado pelo advogado da Construtora Horizonte.",
          content:
            "NOTIFICAÇÃO EXTRAJUDICIAL\n" +
            "Destinatária: Lívia Andrade (Pousada Farol Velho)\n" +
            "Sem a apresentação do Mapa Imperial de 1842 que comprova a doação das terras à família Andrade, a posse passará à Construtora Horizonte na segunda às 09h00."
        },
        {
          id: "DOC-08",
          stage: 3,
          type: "CARTA RASGADA",
          title: "Rascunho na Lixeira de Renato",
          visualStyle: "note",
          xRatio: 0.52,
          yRatio: 0.45,
          angle: 0.05,
          clueSummary: "Renato recusou oferta de dinheiro da construtora para esconder o mapa.",
          previewSketch: "Rascunho: 'Recuso sua oferta. O mapa pertence à família de Lívia.'",
          secretClue: "Prova que Renato não fugiu para vender o mapa.",
          content:
            "RESPOSTA DE DR. RENATO À CONSTRUTORA\n" +
            "'Não aceitarei um centavo para omitir este documento. O brasão sob o verniz prova que a ilha pertence à família Andrade.'"
        },
        {
          id: "DOC-09",
          stage: 4,
          type: "LAUDO DE RESTAURO",
          title: "Ficha Técnica do Mapa de 1842",
          visualStyle: "photo",
          xRatio: 0.36,
          yRatio: 0.34,
          angle: -0.05,
          clueSummary: "Raios-X revelaram o selo real de doação das terras oculto sob verniz antigo.",
          previewSketch: "Imagem UV: Selo Imperial visível no canto inferior.",
          secretClue: "Autenticado por Nora e Renato às 20h15.",
          content:
            "EXAME DE RESTAURAÇÃO — NORA & RENATO\n" +
            "Sob luz ultravioleta, o canto inferior do mapa revelou o selo imperial intacto nomeando os ancestrais de Lívia Andrade."
        },
        {
          id: "DOC-10",
          stage: 4,
          type: "BILHETE FINAL",
          title: "Recado na Bancada do Subsolo",
          visualStyle: "note",
          xRatio: 0.72,
          yRatio: 0.44,
          angle: 0.08,
          clueSummary: "Nora e Renato partiram para o Cartório Central do continente antes das 09h00.",
          previewSketch: "Bilhete: 'Vamos levar o mapa ao Cartório Central antes das 09h00!'",
          secretClue: "Escrito às 21h08 logo antes de descerem à Enseada Sul.",
          content:
            "BILHETE DE RENATO E NORA PARA LÍVIA\n\n" +
            "'Lívia, você jamais nos deixaria atravessar o canal nesta chuva. Estamos levando o mapa original direto ao Cartório Central do continente para registrar sua escritura antes das 09h00 de segunda. Voltamos amanhã ao meio-dia!'"
        }
      ],

      finaleStory:
        "Ao restaurar o Mapa Imperial de 1842, o Dr. Renato e Nora descobriram sob luz ultravioleta o selo real que provava que a família de Lívia era a legítima dona da Ilha das Brumas — salvando a pousada de ser tomada pela Construtora Horizonte na manhã seguinte.\n\n" +
        "Como a tempestade suspendeu as balsas, Nora deixou o jantar às 21h00, chamou um carro pelo rádio VHF às 21h05, pegou a chave da Enseada Sul e atravessou o canal calmo com Renato na maré baixa das 21h15 rumo ao Cartório Central do continente.",
      finaleRecapPoints: [
        "DOC-01 e DOC-02: Mostraram a travessia pelo Canal Sul aproveitando a maré baixa das 21h15.",
        "DOC-04, DOC-05 e DOC-06: Provaram o álibi de Lívia e Caio e identificaram Nora no rádio VHF.",
        "DOC-07 e DOC-08: Mostraram que Renato recusou o suborno da construtora.",
        "DOC-09 e DOC-10: Confirmaram a autenticidade do mapa e a ida ao Cartório Central."
      ]
    }
  ]
};