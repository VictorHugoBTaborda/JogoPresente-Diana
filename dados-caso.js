/**
 * ============================================================================
 * COLEÇÃO DE CASOS DE DESAPARECIMENTO — PRESENTE PARA DIANA
 * Com Carta Secreta (Easter Egg), Resumos Equilibrados, Grifos e Lupa/UV
 * ============================================================================
 */

const GAME_COLLECTION = {
  friendName: "Diana",
  seriesCode: "ARQUIVO DE DESAPARECIMENTOS • EDIÇÃO ESPECIAL",
  mainTitle: "Dossiê: Rastros no Silêncio",
  dedicationText:
    "Diana, preparei estes três dossiês especialmente para você. Cada pasta guarda um desaparecimento cheio de depoimentos detalhados, horários cruzados e vestígios ocultos. Use a Lupa Forense, a Luz Negra, grife os trechos importantes e prove cada dedução!",

  secretLetterTitle: "ARQUIVO ULTRASECRETO #00 — PARA DIANA",
  secretLetterContent:
    "OIII DIANA, VOCÊ ACHOU MEU SEGREDINHO KKK, ESPERO QUE GOSTE MUITO DESSE JOGUINHO AI QUE EU FIZ PARA VC!\n\n" +
    "Eu fiz ele como um presente por que eu lembrei que você gosta deste tipo de jogo de investigação, então eu fico muito contente vendo você jogando.\n\n" +
    "Sei que é simples, mas é de coração para você, e também saiba que vc é muito importante para mim.",

  cases: [
    // ========================================================================
    // CASO 1: FÁCIL (3 Etapas, 7 Documentos)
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
        "Excelente começo, Diana! Você usou a lupa, grifou os horários certos e descobriu para onde o Dr. Henrique correu. Agora os próximos casos exigem ainda mais atenção!",
      initialSummaryTitle: "Ocorrência: Desaparecimento do Dr. Henrique Bastos",
      initialSummaryText:
        "LOCAL: Observatório Astronômico Pico Alto (Serra do Mar) | DATA: Quinta-feira, 02h15.\n\n" +
        "Às 23h00, o renomado astrônomo Dr. Henrique Bastos subiu sozinho para a cúpula superior da torre para monitorar a passagem de um cometa raro. Antes de fechar a porta, avisou à equipe que estava prestes a confirmar um cálculo importante e pediu silêncio total.\n\n" +
        "Quando sua assistente Clara subiu às 02h15 levando café, encontrou a porta blindada trancada por dentro pelo ferrolho manual. Ao abrirem com a chave de emergência do vigia, o telescópio e o computador continuavam ligados, mas o Dr. Henrique havia sumido sem deixar rastro na portaria.\n\n" +
        "ENVOLVIDOS NO PLANTÃO:\n" +
        "• Clara Vasques (Assistente de Pesquisa) — acompanhou o preparo inicial até 23h00.\n" +
        "• Seu Antenor (Vigia Noturno) — fazia rondas entre o portão principal e os fundos da torre.\n" +
        "• Bruno (Técnico de Rádio e Sistemas) — operava os servidores e câmeras na sala de controle.",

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
          hint: "Examine a planta arquitetônica (DOC-01) com a Lupa Forense ou Luz Negra e confira o livro de ronda (DOC-02).",
          successFeedback: "Exato! A planta mostra a escotilha do duto vertical até o porão, e a perícia revelou marcas de sola na escada interna."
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
          secretClue: "Manchas de graxa fresca e marca de bota nº 41 nos degraus internos do duto!",
          keywords: ["ferrolho manual", "escotilha metálica", "escada de manutenção", "porão"],
          content:
            "MEMORIAL DESCRITIVO — OBSERVATÓRIO PICO ALTO\n\n" +
            "1. A porta principal da cúpula superior é blindada contra vento e possui apenas ferrolho manual pelo lado de dentro, sem fechadura externa.\n" +
            "2. Ao lado do painel de controle do telescópio existe uma escotilha metálica discreta que dá acesso direto à escada de manutenção interna até o porão.\n" +
            "3. A porta de serviço do porão abre livremente por dentro e trava automaticamente por mola assim que é fechada."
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
          secretClue: "As pegadas são fundas — indicam alguém carregando uma maleta pesada.",
          keywords: ["01h10", "pegadas frescas", "porta do porão", "trilha da rodoviária"],
          content:
            "LIVRO DE OCORRÊNCIAS DA VIGILÂNCIA — TURNO DA MADRUGADA\n" +
            "Responsável: Antenor Silva\n\n" +
            "00h30 — Verifiquei o portão principal e a guarita. Tudo trancado, nenhum carro entrou ou saiu.\n" +
            "01h10 — Ao fazer a ronda pela trilha dos fundos da torre, notei que a porta do porão estava encostada e havia pegadas frescas na terra úmida seguindo em direção à trilha da rodoviária. Achei que fosse algum animal e apenas encostei a tranca."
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
          secretClue: "O teclado do computador da cúpula teve a última tecla pressionada às 00h48.",
          keywords: ["23h00", "02h15", "trancada por dentro", "casaco de frio"],
          content:
            "DEPOIMENTO DE CLARA VASQUES (Assistente de Pesquisa)\n\n" +
            "'Acompanhei o Dr. Henrique até a cúpula às 23h00 para calibrar as lentes. Ele parecia muito agitado com alguns cálculos recentes e pediu para ficar sozinho durante a madrugada.\n" +
            "Quando subi às 02h15 levando uma garrafa de café quente, bati várias vezes e ninguém respondeu. Chamei o Seu Antenor para abrir a porta que estava trancada por dentro. O telescópio ainda girava, mas o casaco de frio e a mochila do doutor tinham sumido.'"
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
          secretClue: "Assinado às 00h55 com a caneta tinteiro do Dr. Henrique.",
          keywords: ["descoberta da minha vida", "câmera do pátio", "10 minutos", "01h05"],
          content:
            "BILHETE DEIXADO SOBRE O TRANSMISSOR DE RÁDIO\n\n" +
            "'Bruno, acabei de fazer a descoberta da minha vida e não posso perder um segundo sequer. Preciso sair agora sem que o diretor do instituto saiba ainda.\n" +
            "Por favor, segure a câmera do pátio por 10 minutos a partir das 01h05 para eu passar pelos fundos. Amanhã à noite te explico tudo. — H.B.'"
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
          secretClue: "Nenhuma queda de energia ocorreu; foi comando manual no terminal.",
          keywords: ["bruno.tec", "01h05:10", "CAM-03", "pausada manualmente"],
          content:
            "AUDITORIA AUTOMÁTICA DO SERVIDOR DE VÍDEO\n\n" +
            "01h04:58 — Login realizado no terminal da sala de rádio (Usuário: bruno.tec).\n" +
            "01h05:10 — Câmera CAM-03 (Corredor Externo / Saída do Porão) pausada manualmente em modo de teste.\n" +
            "01h15:00 — Gravação da CAM-03 retomada normalmente."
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
          keywords: ["00h42", "Órbita confirmada", "Praia Norte", "Ilha do Mel"],
          content:
            "CADERNO DE OBSERVAÇÃO DO DR. HENRIQUE (PÁGINA FINAL)\n\n" +
            "'00h42 — Órbita confirmada! O fragmento metálico de alta densidade resistiu à entrada atmosférica e vai tocar o solo na faixa de areia da Praia Norte, na Ilha do Mel.\n" +
            "Se eu esperar o relatório oficial amanhã, caçadores de relíquias vão invadir a ilha antes da nossa equipe científica. Estou pegando meu detector portátil e indo para lá agora mesmo!'"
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
          secretClue: "Passagem emitida para a travessia das 02h30 rumo à Ilha do Mel.",
          keywords: ["01h25", "maleta de metal", "terminal de embarque", "Ilha do Mel"],
          content:
            "COOPERATIVA DE TÁXI SERRA — REGISTRO DE CORRIDA\n" +
            "Horário de embarque: 01h25 (Ponto da Rodoviária)\n\n" +
            "Depoimento do motorista: 'Levei um senhor muito apressado usando casaco escuro e carregando uma maleta de metal até o terminal de embarque das barcas para a Ilha do Mel. Ele pagou em dinheiro e correu para o guichê.'"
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
    // CASO 2: MÉDIO (3 Etapas, 8 Documentos)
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
        "LOCAL: Teatro Municipal — Camarim Principal 01 | DATA: Sábado, 21h15.\n\n" +
        "Com todos os ingressos esgotados, a pianista Helena Noronha encerrou o primeiro ato sob aplausos de pé e entrou no Camarim 01 às 21h00 para descansar durante os 20 minutos de intervalo. Antes de fechar a porta, dispensou seguranças no corredor.\n\n" +
        "Às 21h20, quando o diretor de palco bateu para anunciar o retorno ao piano, não houve resposta. O camarim estava vazio: seu vestido azul de gala, sua bolsa e seu celular continuavam sobre a penteadeira, e as câmeras da portaria não registraram sua saída.\n\n" +
        "ENVOLVIDOS NOS BASTIDORES:\n" +
        "• Marcos Antunes (Empresário) — organizador da turnê e responsável pelos contratos.\n" +
        "• Júlia Mendes (Maquiadora) — amiga próxima de Helena e responsável por seu camarim.\n" +
        "• Equipe Cenário Norte — carregadores contratados para transportar os instrumentos na doca dos fundos.",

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
          objective: "Analise os depoimentos do empresário Marcos, da maquiadora Júlia e do almoxarifado.",
          question: "Quem pegou o uniforme no almoxarifado e avisou Helena sobre o horário da van?",
          options: [
            { id: "a", text: "Marcos (empresário), para cancelar o concerto e acionar o seguro." },
            { id: "b", text: "Júlia (maquiadora), que retirou o macacão às 20h55 e deixou atrás do biombo." },
            { id: "c", text: "O diretor de palco, que desligou as luzes do corredor." }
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
          secretClue: "Havia grampos de cabelo e um lenço de demaquilante caídos atrás do biombo.",
          keywords: ["21h25", "Vestido azul", "macacão cinza", "boné da equipe técnica", "sumiram"],
          content:
            "RELATÓRIO DE INSPEÇÃO — CAMARIM PRINCIPAL 01 (21h25)\n\n" +
            "• O vestido azul de gala usado no primeiro ato estava pendurado cuidadosamente no cabide.\n" +
            "• A bolsa pessoal, documentos, carteira e celular continuavam sobre a penteadeira.\n" +
            "• Depoimento da camareira: 'Quando entrei às 20h55 para organizar as toalhas, havia um macacão cinza e um boné da equipe técnica dobrados atrás do biombo, mas agora sumiram.'"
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
          secretClue: "A sexta pessoa era mais baixa e usava sapatilhas pretas em vez de botas!",
          keywords: ["19h00", "5 integrantes", "21h08", "6 pessoas", "boné abaixado"],
          content:
            "LIVRO DE CONTROLE — DOCA DE CARGA E DESCARGA\n\n" +
            "19h00 — Entrada: Equipe Cenário Norte (5 integrantes identificados com crachá).\n" +
            "21h08 — Saída: 6 pessoas vestindo macacão cinza e boné abaixado empurrando baús vazios de instrumentos para a van estacionada na rua lateral."
        },
        {
          id: "DOC-03",
          stage: 1,
          type: "NOTA DE IMPRENSA",
          title: "Depoimento do Empresário Marcos",
          visualStyle: "note",
          xRatio: 0.80,
          yRatio: 0.32,
          angle: 0.10,
          clueSummary: "Marcos estava dando entrevista ao vivo no saguão às 21h10.",
          previewSketch: "Entrevista no saguão principal durante todo o intervalo.",
          secretClue: "Gravação da emissora confirma presença contínua de Marcos no saguão.",
          keywords: ["21h02", "21h18", "entrevista ao vivo", "saguão principal"],
          content:
            "DEPOIMENTO DE MARCOS ANTUNES (Empresário)\n\n" +
            "'Eu jamais permitiria que Helena abandonasse um concerto com ingressos esgotados! Durante todo o intervalo, das 21h02 às 21h18, eu estava no saguão principal dando entrevista ao vivo para a televisão sobre a nossa turnê europeia.'"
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
          secretClue: "Júlia hesitou ao responder onde esteve entre 20h50 e 21h00.",
          keywords: ["Júlia Mendes", "20h15", "camarim coletivo", "não voltei mais"],
          content:
            "DEPOIMENTO DE JÚLIA MENDES (Maquiadora)\n\n" +
            "'Terminei de preparar o cabelo e a maquiagem da Helena antes do primeiro ato, por volta das 20h15. Assim que o concerto começou, subi para o camarim coletivo no segundo andar para ajudar os violinistas e não voltei mais ao Camarim 01 durante a noite.'"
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
          secretClue: "Assinatura conferida com o crachá funcional de Júlia Mendes.",
          keywords: ["20h55", "Macacão Cinza", "Tam. P", "Júlia Mendes"],
          content:
            "CONTROLE DE EMPRÉSTIMO — ALMOXARIFADO DO TEATRO\n\n" +
            "Data: Sábado | Horário: 20h55\n" +
            "Material retirado: 01 Macacão Cinza da equipe técnica (Tam. P) + 01 Boné escuro\n" +
            "Justificativa anotada: 'Ajuste de figurino de última hora'\n" +
            "Assinatura do solicitante: Júlia Mendes."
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
          secretClue: "Mensagem apagada da caixa de entrada, recuperada no histórico.",
          keywords: ["20h58", "Júlia", "atrás do biombo", "21h08", "Boa viagem"],
          content:
            "REGISTRO DE MENSAGEM — CELULAR DE HELENA\n\n" +
            "Horário: 20h58 | Remetente: Júlia (Maquiadora)\n" +
            "Conteúdo: 'Deixei o macacão e o boné dobrados atrás do biombo do seu camarim. A equipe de cenário sai pela doca às 21h08. Vai dar tudo certo, boa viagem!'"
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
          secretClue: "Carimbo postal emitido no Porto de Paranaguá na manhã de sábado.",
          keywords: ["dez anos", "navio humanitário", "Porto de Paranaguá", "meia-noite", "Pier 03", "Gabriel"],
          content:
            "CARTA MANUSCRITA ENCONTRADA ENTRE AS FOLHAS DE CHOPIN\n\n" +
            "'Querida irmã, sei que dez anos sem notícias é tempo demais, mas nunca deixei de acompanhar suas apresentações pelos jornais. Estou trabalhando como médico voluntário em um navio humanitário que atracou hoje no Porto de Paranaguá e zarpa à meia-noite.\n" +
            "Se ainda quiser me perdoar e me dar um abraço antes da partida, estarei esperando no Pier 03 até as 23h45. — Com carinho, Gabriel.'"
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
          secretClue: "Bilhete comprado no cartão pessoal de Júlia Mendes.",
          keywords: ["21h30", "Rodoviária Central", "Porto de Paranaguá", "23h10"],
          content:
            "VIAÇÃO LITORAL EXPRESS — COMPROVANTE DE EMBARQUE\n\n" +
            "Horário de saída: 21h30 (Rodoviária Central, a 5 minutos do Teatro)\n" +
            "Destino: Terminal Portuário de Paranaguá\n" +
            "Chegada prevista: 23h10."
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
        "LOCAL: Ilha das Brumas — Pousada Farol Velho | DATA: Domingo, 03 de dezembro, 22h30.\n\n" +
        "Uma tempestade severa derrubou as torres de celular e suspendeu todas as travessias de balsa desde as 19h00, deixando a ilha isolada. Às 22h30, os hóspedes notaram que o historiador Dr. Renato Vasconcelos não estava em seu quarto — e o valioso Mapa Imperial de 1842 que ele restaurava também havia sumido.\n\n" +
        "ENVOLVIDOS NA POUSADA:\n" +
        "• Lívia Andrade (Dona da Pousada) — luta para evitar o fechamento da propriedade histórica.\n" +
        "• Nora (Restauradora de Documentos) — trabalhava com Dr. Renato na análise do mapa.\n" +
        "• Caio (Fotógrafo) — hospedado na pousada para fotografar tempestades costeiras.\n" +
        "• Ivo (Barqueiro) — vigia o cais principal ao norte da ilha.\n\n" +
        "⚠️ Cuidado: há uma pista falsa plantada no corredor para confundir sua investigação!",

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
          hint: "Cruze a tábua de marés (DOC-02) com o relatório da Enseada Sul (DOC-01). Use a lupa ou Luz Negra no bilhete do farol (DOC-03) para confirmar se é pista falsa!",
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
          hint: "Examine o bilhete final na mesa de restauração (DOC-10) com a Lupa Forense ou Luz Negra.",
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
          keywords: ["cais principal", "guarita", "Enseada Sul", "bote a remo desapareceu", "sulcos recentes"],
          content:
            "VERIFICAÇÃO COSTEIRA E DEPOIMENTO DO BARQUEIRO IVO (23h00)\n\n" +
            "1. No cais principal (face Norte, exposta ao vento aberto), todas as três lanchas a motor permanecem atracadas e o barqueiro Ivo não saiu da guarita desde as 18h30.\n" +
            "2. Na Enseada Sul (baía abrigada do vento), a porta da casa de barcos foi aberta com chave, o bote a remo desapareceu e há sulcos recentes na areia rumo ao canal."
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
          keywords: ["18h00", "21h15", "Maré Baixa", "Águas calmas no Canal Sul", "continente"],
          content:
            "MARINHA — BOLETIM HIDROGRÁFICO DO LITORAL\n\n" +
            "18h00 — Maré Alta (2.1m) — Ondas fortes e correntes perigosas no cais Norte.\n" +
            "21h15 — Maré Baixa (0.2m) — Águas calmas no Canal Sul por cerca de 30 minutos, permitindo travessia curta até a margem do continente."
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
          keywords: ["topo do farol", "22h", "trancada pelo lado de fora"],
          content:
            "BILHETE ENCONTRADO NO CORREDOR DO SEGUNDO ANDAR\n\n" +
            "'Encontre-me no topo do farol às 22h.'\n" +
            "Observação técnica: A porta de ferro do farol estava trancada pelo lado de fora e ninguém subiu a escada caracol."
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
          secretClue: "A chave reserva da Enseada Sul ficava pendurada no quadro da cozinha.",
          keywords: ["Lívia Andrade", "20h30", "21h40", "Nora", "21h00"],
          content:
            "DEPOIMENTO DE LÍVIA ANDRADE (Proprietária da Pousada)\n\n" +
            "'Com a tempestade derrubando a energia, acendi as velas do salão e fiquei servindo o jantar das 20h30 até as 21h40 junto com Caio e o barqueiro Ivo.\n" +
            "O Dr. Renato nem desceu para jantar, e a restauradora Nora disse às 21h00 que estava com dor de cabeça e pediu licença para ir ao quarto.'"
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
          keywords: ["IMG_409", "21h12", "varanda Norte", "Lívia servindo café"],
          content:
            "DEPOIMENTO E ANÁLISE DA CÂMERA DE CAIO (Fotógrafo)\n\n" +
            "'Passei a noite tentando registrar os relâmpagos sobre o mar.'\n" +
            "Metadados EXIF da foto IMG_409 confirmam que ela foi tirada às 21h12 na varanda Norte, mostrando o reflexo de Lívia servindo café no salão ao fundo."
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
          keywords: ["21h05", "pier sul", "21h40", "cartório central", "08h00"],
          content:
            "HISTÓRICO DO RÁDIO DE EMERGÊNCIA — DESPENSA DOS FUNDOS\n\n" +
            "21h05 — Transmissão enviada no Canal 16 para o posto costeiro do continente:\n" +
            "'Aqui é da Ilha das Brumas. Peçam para um carro esperar no pier sul do continente às 21h40. Precisamos chegar ao cartório central antes das 08h00 de segunda-feira.'"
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
          secretClue: "Assinado pelo departamento jurídico da Construtora Horizonte.",
          keywords: ["Lívia Andrade", "Mapa Imperial de 1842", "Construtora Horizonte", "segunda às 09h00"],
          content:
            "NOTIFICAÇÃO EXTRAJUDICIAL — REINTEGRAÇÃO DE POSSE\n\n" +
            "Destinatária: Lívia Andrade (Pousada Farol Velho)\n" +
            "Sem a apresentação oficial do Mapa Imperial de 1842 que comprova a doação hereditária das terras à família Andrade, a posse do imóvel será transferida à Construtora Horizonte nesta segunda-feira às 09h00."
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
          keywords: ["Não aceitarei um centavo", "omitir", "brasão sob o verniz", "família Andrade"],
          content:
            "RESPOSTA DE DR. RENATO À PROPOSTA DA CONSTRUTORA\n\n" +
            "'Não aceitarei um centavo para omitir ou atrasar a perícia deste documento. O brasão revelado sob o verniz prova sem sombra de dúvida que toda a ilha pertence à família Andrade.'"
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
          keywords: ["luz ultravioleta", "selo imperial intacto", "ancestrais de Lívia Andrade"],
          content:
            "EXAME DE RESTAURAÇÃO — NORA & DR. RENATO\n\n" +
            "Sob iluminação ultravioleta, o canto inferior direito do Mapa de 1842 revelou o selo imperial intacto e a assinatura de doação nomeando os ancestrais de Lívia Andrade como legítimos guardiões da ilha."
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
          keywords: ["atravessar o canal", "mapa original", "Cartório Central", "09h00 de segunda"],
          content:
            "BILHETE DE RENATO E NORA DEIXADO PARA LÍVIA\n\n" +
            "'Querida Lívia, sabemos que você jamais nos deixaria atravessar o canal nesta chuva. Por isso saímos sem avisar: estamos levando o mapa original direto ao Cartório Central do continente para registrar sua escritura antes das 09h00 de segunda-feira. Voltamos amanhã ao meio-dia com a pousada salva!'"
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