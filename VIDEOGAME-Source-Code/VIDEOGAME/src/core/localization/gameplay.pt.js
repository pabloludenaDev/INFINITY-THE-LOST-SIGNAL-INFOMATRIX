export default {
  ui: {
    prologueTitle: "Prólogo · A promessa",
    epilogueTitle: "Epílogo · A jornada continua",
    moveGuide: "Mova-se com WASD ou as setas. Aproxime-se de um objeto e pressione E para investigá-lo.",
    touchGuide: "Use as setas na tela para se mover. Aproxime-se de um objeto antes de interagir.",
    interactPrompt: "Pressione E ou toque em Interagir para investigar",
    noNearby: "Explore o local e aproxime-se de um ponto iluminado.",
    begin: "Entrar na missão",
    next: "Continuar",
    hint: "Dica",
    journal: "Arquivo",
    close: "Fechar",
    back: "Menu",
    confirm: "Verificar configuração",
    reset: "Reiniciar etapas",
    step: "Etapa",
    of: "de",
    correct: "Muito bem. As evidências apoiam essa decisão.",
    incorrect: "Essa etapa não combina com as evidências. Revise as pistas e tente novamente.",
    componentSelected: "Componente selecionado. Agora coloque-o na etapa correspondente.",
    selectComponent: "Primeiro, escolha um componente no conjunto de peças.",
    notReady: "Ainda há objetivos pendentes. Explore e interaja com os pontos marcados.",
    missionComplete: "Missão concluída",
    objectivesComplete: "objetivos concluídos",
    evidenceAdded: "Evidência adicionada ao arquivo.",
    evidenceTitle: "Evidências reunidas",
    noEvidence: "Você ainda não reuniu evidências.",
    legacyEvidence: "Evidência antiga · somente leitura",
    achievements: "Conquistas",
    noAchievements: "As conquistas aparecerão aqui quando você atingir marcos.",
    hintCount: "Dicas usadas",
    pause: "Pausa",
    resume: "Retomar",
    settings: "Configurações",
    mainMenu: "Menu principal",
    chooseMission: "Escolha uma missão",
    locked: "Conclua a missão anterior para desbloquear esta.",
    saved: "Progresso salvo automaticamente.",
    scientificNote: "Nota científica"
  },
  prologue: {
    pages: [
      {
        title: "A promessa",
        body: "Desde criança, Carlos Tutiven olhava para o céu e sonhava em chegar a Marte. Anos depois, esse sonho o levou a um laboratório cheio de mapas, cálculos e perguntas."
      },
      {
        title: "Dois exploradores",
        body: "Junto com seu amigo e colega John Reynolds, Carlos começou a projetar uma nave experimental. John sempre lembrava que uma grande aventura também precisa de um plano para voltar."
      },
      {
        title: "Um sinal a encontrar",
        body: "Um primeiro protótipo, uma perda inesperada e um sinal distante mudariam o rumo da missão. Tudo começa no laboratório: onde uma pergunta se transforma em trabalho."
      }
    ]
  },
  missions: {
    "the-dream": {
      title: "O sonho",
      location: "Laboratório de Carlos",
      intro: "Carlos e John preparam sua primeira expedição. Antes de construir uma nave, precisam planejar uma rota corrigível e projetar uma cápsula que sobreviva por conta própria.",
      objective: "Investigue o laboratório, trace uma trajetória com pontos de correção e verifique os sistemas independentes da cápsula.",
      hints: [
        "Uma nave em movimento não precisa empurrar o ar. Os propulsores mudam sua velocidade quando necessário.",
        "Uma rota segura passa por pontos de navegação; use uma correção para se aproximar de Marte.",
        "Uma cápsula independente precisa de energia, suporte à vida, comunicação e navegação."
      ],
      outro: "O plano está pronto. John sorri ao lado do protótipo: “Segurança não é o oposto de aventura; é o que nos permite continuar.”"
    },
    "infinity-i-gen": {
      title: "INFINITY I GEN",
      location: "Centro de montagem",
      intro: "A INFINITY I GEN será uma nave experimental de propulsão química. A equipe prepara um modelo conceitual: cada peça deve se conectar na ordem certa.",
      objective: "Examine os componentes e organize o fluxo do motor químico sem confundir o esquema com um teste de voo real.",
      hints: [
        "O combustível e o oxidante são armazenados separadamente até chegarem à câmara.",
        "A reação acontece na câmara de combustão.",
        "O bocal acelera os gases para trás; a mudança de momento produz empuxo para a frente."
      ],
      outro: "A sequência do motor está completa. É uma explicação esquemática da propulsão química, não uma simulação de um motor real."
    },
    "the-accident": {
      title: "O acidente",
      location: "Voo de teste",
      intro: "Uma vibração sacode a nave. A pressão sobe e os alarmes acendem. A voz de John chega entre a estática: “Carlos, ative o protocolo. Agora!”",
      objective: "Siga o protocolo de emergência para proteger a tripulação e separar a cápsula autônoma.",
      hints: [
        "Em uma emergência, as pessoas e o suporte à vida vêm primeiro.",
        "Isole o módulo danificado antes de iniciar a separação.",
        "Após a separação, a cápsula precisa de um sinalizador autônomo. John não responde; seu destino não foi confirmado."
      ],
      outro: "A cápsula se separa e seu sinalizador transmite um pulso. John não responde. Carlos não sabe o que aconteceu, mas mantém a esperança."
    },
    "a-new-hope": {
      title: "Uma nova esperança",
      location: "Laboratório de pesquisa",
      intro: "O silêncio de John pesa sobre Carlos. Entre as anotações do amigo, ele encontra ideias para uma nova nave e uma ferramenta que compara hipóteses.",
      objective: "Avalie as recomendações com pensamento crítico e diferencie uma hipótese promissora de uma tecnologia comprovada.",
      hints: [
        "Uma recomendação de software não pode substituir a segurança da tripulação.",
        "Compare os resultados com as anotações e deixe claro quais dados estão faltando.",
        "AGI continua hipotética. A fusão alimenta as estrelas, mas seu uso na propulsão espacial ainda é experimental."
      ],
      outro: "Carlos escolhe estudar a fusão com cautela. A ferramenta ajuda a explorar ideias; não é uma AGI real nem uma autoridade científica."
    },
    eureka: {
      title: "Eureka!",
      location: "Centro de engenharia INFINITY II GEN",
      intro: "A equipe estuda um conceito experimental para a INFINITY II GEN. O console representa relações entre sistemas; não prova que exista um motor de fusão pronto para voar.",
      objective: "Ajuste o modelo para equilibrar confinamento, refrigeração, proteção e transferência de energia.",
      hints: [
        "O plasma contém partículas carregadas; campos magnéticos podem confiná-las em alguns projetos experimentais.",
        "Um modelo estável também precisa gerenciar calor e radiação.",
        "Transfira energia ao propelente de forma controlada e mantenha o plasma isolado."
      ],
      outro: "Eureka! O modelo alcança um equilíbrio. A propulsão espacial por fusão continua experimental, não é uma tecnologia operacional."
    },
    "unexpected-signal": {
      title: "O sinal inesperado",
      location: "Controle da missão",
      intro: "Após anos sem notícias, uma estação detecta um pulso repetido perto de Marte. O identificador coincide com o sinalizador de emergência da cápsula.",
      objective: "Triangule uma área provável considerando a incerteza e prepare uma busca responsável.",
      hints: [
        "Compare observações de várias estações; o sinal mais forte, sozinho, não define uma posição.",
        "As direções se cruzam em uma região. A medição não fornece um ponto perfeito.",
        "Antes da partida, verifique coordenadas, comunicações e suporte à vida."
      ],
      outro: "O sinal é uma pista, não uma prova de sobrevivência. Carlos prepara a INFINITY II GEN para procurar a cápsula em Marte."
    },
    "beyond-the-planets": {
      title: "Além dos planetas",
      location: "Marte · zona de pouso",
      intro: "A INFINITY II GEN pousa na poeira vermelha. O vento toca o capacete de Carlos e o sinalizador soa novamente. A cápsula pode estar além da crista.",
      objective: "Verifique o equipamento, siga as pistas físicas e os sinais de rádio e aproxime-se da cápsula com cuidado.",
      hints: [
        "Verifique o traje pressurizado, o rádio e a energia do rover antes de sair.",
        "As pegadas seguem em direção à crista; compare a intensidade do sinalizador em cada parada.",
        "Chame primeiro, verifique a escotilha e a pressão, e então abra com cuidado."
      ],
      outro: "A escotilha se abre. John, exausto mas vivo, olha para Carlos: “Eu sabia que você voltaria”. Os amigos se abraçam sob o céu de Marte."
    }
  },
  hotspots: {
    "the-dream": {
      notebook: { title: "Caderno de Carlos", detail: "Na margem, Carlos escreveu: “Uma meta enorme começa com uma boa pergunta”." },
      trajectory: { title: "Mesa de navegação", detail: "As órbitas se movem sobre a mesa. Cada correção muda o ponto de chegada." },
      capsule: { title: "Cápsula de emergência", detail: "John insiste que a cápsula continue funcionando mesmo se a nave principal falhar." }
    },
    "infinity-i-gen": {
      fuel: { title: "Tanque de hidrogênio", detail: "O combustível é armazenado separado do oxidante e segue para a câmara." },
      oxidizer: { title: "Linha de oxigênio", detail: "O oxigênio líquido é o oxidante deste modelo; não é misturado ao ar da cabine." },
      assembly: { title: "Bancada de montagem", detail: "Organize o caminho dos reagentes armazenados até os gases de escape." },
      nozzle: { title: "Bocal de teste", detail: "Os gases saem para trás; a conservação do momento dá empuxo para a frente à nave." }
    },
    "the-accident": {
      telemetry: { title: "Telemetria instável", detail: "A pressão aumenta e a vibração piora. O protocolo prioriza a tripulação." },
      protocol: { title: "Painel de emergência", detail: "A cápsula mantém energia, suporte à vida, rádio e navegação independentes." },
      radio: { title: "Rádio de John", detail: "Só há estática. A última transmissão de John termina antes de confirmar sua localização." }
    },
    "a-new-hope": {
      notes: { title: "Anotações de John", detail: "“Um modelo útil também deve mostrar quais dados estão faltando”, escreveu John." },
      research: { title: "Interface de pesquisa", detail: "Compare as recomendações do modelo com as evidências e os requisitos de segurança da tripulação." },
      simulation: { title: "Simulação conceitual", detail: "A simulação ajuda a explorar possibilidades, mas precisa de revisão humana e experimentos." }
    },
    eureka: {
      coils: { title: "Bobinas magnéticas", detail: "O diagrama representa o confinamento de partículas carregadas em um modelo experimental." },
      reactor: { title: "Console do reator", detail: "Ajuste cada sistema e veja como eles se equilibram neste modelo simplificado." },
      cooling: { title: "Circuito de refrigeração", detail: "A remoção de calor e a proteção contra radiação são desafios complexos de engenharia." }
    },
    "unexpected-signal": {
      antenna: { title: "Antena orbital", detail: "A estação registra pulsos fracos que coincidem com o identificador de emergência." },
      observatory: { title: "Mapa de observações", detail: "Cruze as leituras das estações. A incerteza define uma área de busca." },
      "flight-plan": { title: "Plano de busca", detail: "Uma pista não garante sobreviventes. Prepare a missão e verifique seus sistemas." }
    },
    "beyond-the-planets": {
      "suit-check": { title: "Verificação do equipamento", detail: "Marte tem uma atmosfera muito tênue. Carlos verifica o traje, o rádio e a energia do rover." },
      tracks: { title: "Pegadas na poeira", detail: "Marcas atravessam a poeira e seguem em direção à crista." },
      beacon: { title: "Sinalizador da cápsula", detail: "O pulso fica mais forte conforme Carlos segue as pegadas." },
      "capsule-hatch": { title: "Escotilha da cápsula", detail: "A escotilha parece intacta. Carlos precisa se comunicar e verificar a segurança antes de abri-la." }
    }
  },
  puzzles: {
    trajectory: {
      title: "Trace uma trajetória",
      description: "Conecte os pontos de navegação na ordem. No espaço, os propulsores corrigem o rumo; uma nave não precisa de ar para se mover.",
      success: "Trajetória definida. Correções planejadas permitem ajustar o rumo.",
      items: {
        earth: "Partida da Terra",
        orbit: "Órbita de estacionamento",
        transfer: "Ponto de correção",
        mars: "Aproximação de Marte"
      }
    },
    capsule: {
      title: "Sistemas independentes",
      description: "Organize os sistemas que precisam continuar funcionando se a nave principal parar de responder.",
      success: "Sistemas independentes verificados. A cápsula pode operar separada da nave principal.",
      items: {
        power: "Energia independente",
        "life-support": "Suporte à vida",
        radio: "Rádio de emergência",
        navigation: "Navegação autônoma"
      }
    },
    assembly: {
      title: "Fluxo do motor químico",
      description: "Organize o caminho conceitual dos reagentes armazenados até o escape. Isto não é uma simulação real de engenharia.",
      success: "Sequência correta. O bocal acelera os gases e produz empuxo no sentido oposto.",
      bank: "Conjunto de peças · escolha uma peça e coloque-a no fluxo",
      slots: ["Alimentação de combustível", "Alimentação de oxidante", "Câmara de combustão", "Bocal de escape"],
      items: {
        fuel: "Combustível: hidrogênio líquido",
        oxidizer: "Oxidante: oxigênio líquido",
        chamber: "Câmara de combustão",
        nozzle: "Bocal e gases de escape"
      }
    },
    protocol: {
      title: "Protocolo de emergência",
      description: "Responda aos alarmes: proteja as pessoas primeiro e preserve uma cápsula autônoma.",
      success: "Separação confirmada. O sinalizador transmite; John não responde e seu destino permanece desconhecido.",
      items: {
        "life-support": "Estabilizar o suporte à vida",
        isolate: "Isolar o módulo danificado",
        separate: "Separar a cápsula",
        beacon: "Ativar o sinalizador autônomo"
      }
    },
    research: {
      title: "Revisão científica",
      description: "Avalie a recomendação da ferramenta e as anotações de John. AGI é hipotética; a fusão espacial continua experimental.",
      success: "A hipótese foi escolhida com cautela. A simulação é uma ferramenta, não uma autoridade.",
      items: {
        "reject-unsafe": "Rejeitar o projeto que remove a cápsula de segurança",
        "review-evidence": "Comparar a hipótese com as anotações e os dados disponíveis",
        "select-fusion": "Investigar a fusão como conceito experimental"
      }
    },
    reactor: {
      title: "Equilibre o modelo",
      description: "Ajuste os controles. O modelo-alvo usa confinamento médio, refrigeração e proteção ativos e transferência moderada ao propelente.",
      success: "O modelo alcança um equilíbrio conceitual. Não representa um motor de fusão operacional.",
      parameters: {
        confinement: "Confinamento",
        cooling: "Refrigeração",
        shielding: "Proteção",
        propellant: "Transferência ao propelente"
      },
      values: ["Mínimo", "Baixo", "Médio", "Alto", "Máximo"],
      verify: "Avaliar modelo"
    },
    triangulation: {
      title: "Triangulação com incerteza",
      description: "Três estações medem rumos diferentes. Selecione uma célula na região onde as leituras convergem; não há uma coordenada perfeita.",
      success: "As leituras convergem em uma área provável. A incerteza da medição foi registrada.",
      cells: ["A", "B", "C", "D", "E"]
    },
    "flight-plan": {
      title: "Prepare a busca",
      description: "Verifique os itens essenciais da missão antes de seguir para Marte.",
      success: "Busca preparada: coordenadas, comunicações e suporte à vida verificados.",
      items: {
        "verify-coordinates": "Confirmar coordenadas prováveis",
        "check-communications": "Verificar comunicações de longo alcance",
        "check-life-support": "Revisar suporte à vida e equipamento de resgate"
      }
    },
    "suit-check": {
      title: "Prepare-se para a travessia",
      description: "Prepare Carlos para pressão muito baixa, poeira e temperaturas extremas.",
      success: "Traje, rádio e rover verificados. Carlos pode iniciar a travessia.",
      items: {
        "pressure-suit": "Traje pressurizado",
        radio: "Rádio e sinalizador",
        "rover-power": "Energia do rover"
      }
    },
    hatch: {
      title: "Protocolo de resgate",
      description: "A cápsula está diante de Carlos. Comunique-se, verifique o ambiente e abra somente quando for seguro.",
      success: "A escotilha se abre. John, exausto mas vivo, reconhece Carlos. Os amigos se reencontram em Marte.",
      items: {
        "call-john": "Chamar John pelo rádio",
        "check-pressure": "Verificar a vedação e a pressão",
        "open-hatch": "Abrir a escotilha com cuidado"
      }
    }
  },
  achievements: {
    first: { title: "Um pequeno passo", description: "Conclua sua primeira missão." },
    engineer: { title: "Engenhosidade de engenharia", description: "Conclua a INFINITY I GEN." },
    safety: { title: "Segurança em primeiro lugar", description: "Conclua o protocolo de emergência." },
    curious: { title: "Olhos atentos", description: "Encontre uma anotação de pesquisa." },
    explorer: { title: "Até Marte", description: "Conclua a busca em Marte." },
    perfect: { title: "Precisão", description: "Conclua uma missão sem erros nem dicas." },
    story: { title: "Além", description: "Conclua as sete missões." }
  },
  epilogue: {
    pages: [
      {
        title: "A jornada continua",
        body: "Com John a salvo, Carlos olha para o horizonte vermelho de Marte. A missão não apagou o passado; transformou esperança, cuidado e amizade em parte do que vem a seguir."
      },
      {
        title: "Além dos planetas",
        body: "Os amigos olham novamente para as estrelas. Ainda há muito a descobrir, e agora sabem que a maior aventura é aquela que podem continuar juntos."
      }
    ]
  }
};
