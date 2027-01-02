import type { Dictionary } from './types';

export const pt: Dictionary = {
  meta: {
    titleTagline: 'Software de IA que realmente ships*',
    description:
      'Lab IA-first que constrói software e agentes de IA para negócios que precisam crescer. Do diagnóstico ao deploy, com infraestrutura que escala.',
    notFoundTitle: 'Página não encontrada · Donadão Labs',
    notFoundDescription:
      'A página que você procurou não existe ou mudou de endereço.',
  },
  nav: {
    links: [
      { label: 'Ops', href: '/ops' },
      { label: 'Abordagem', href: '#abordagem' },
      { label: 'Projetos', href: '#cases' },
      { label: 'Fundador', href: '#founder' },
      { label: 'Atualizações', href: '#changelog' },
      { label: 'Dúvidas', href: '#faq' },
      { label: 'Brand', href: '/brand' },
    ],
    statusPill: 'no ar · operando · 3 slots dez/26',
    ctaButton: 'Agendar diagnóstico →',
    ctaButtonShort: 'Agendar →',
    langSwitchLabel: 'EN',
  },
  hero: {
    badge: 'IA Software Lab · 2026',
    headline: 'Software de IA',
    headlineEm: 'realmente ships',
    headlineConnector: 'que',
    sub: 'Construímos sites, sistemas e automações pro seu negócio crescer. Você fala o problema, a gente entrega rodando, sem promessa furada.',
    scheduleCta: 'Ou agende o diagnóstico direto',
  },
  metrics: {
    productsLive: { label: 'Produtos no ar', sub: 'em produção' },
    cards: [
      { label: 'Em construção', sub: 'no laboratório' },
      { label: 'Próximo slot', sub: 'vagas abertas · agendar →' },
      { label: 'Zero quedas', sub: 'incidentes em 2026' },
    ],
  },
  stack: {
    label: 'Stack em produção',
  },
  services: {
    eyebrow: 'O que entregamos',
    title: 'Tudo o que seu negócio precisa em um único lugar.',
    sub: 'Do site simples ao sistema completo, com automação e tudo no ar. Você não precisa contratar mais ninguém.',
    items: [
      {
        accessibleTitle: 'Software sob medida',
        accessibleBody:
          'Aquele site, sistema ou app que seu negócio precisa, feito do zero pra você, ou consertando algo que parou de funcionar.',
        technicalTitle: 'Apps do zero',
        technicalBody:
          'Construa apps do zero ou resgate sistemas legados que pararam de escalar. Full-stack pragmático, sem stack frankenstein.',
        techLabel: 'Apps do zero · Resgate de legado',
        bullets: ['Full-stack pragmático', 'Sem stack frankenstein', 'Entrega em 2 a 6 semanas'],
      },
      {
        accessibleTitle: 'Sistemas de gestão',
        accessibleBody:
          'Um painel pra acompanhar vendas, estoque, equipe e clientes em um lugar só, sem mil planilhas espalhadas.',
        technicalTitle: 'CRM & SaaS',
        technicalBody:
          'CRM, painel interno e SaaS multi-tenant. Consultas em ms, painéis reais, observabilidade quando importa.',
        techLabel: 'CRM · SaaS interno',
        bullets: ['Multi-tenant', 'Consultas em ms', 'Painéis reais'],
      },
      {
        accessibleTitle: 'Automação com IA',
        accessibleBody:
          'Um “robô” que atende seu cliente no WhatsApp, faz follow-up e qualifica lead 24h por dia, sem você precisar estar lá.',
        technicalTitle: 'Agentes de IA',
        technicalBody:
          'Agentes de IA em cima do software existente. Guardrails, observabilidade e custo controlado por conversa.',
        techLabel: 'Agentes de IA · WhatsApp · E-mail',
        bullets: ['Guardrails e logs', 'Observabilidade', 'Custo controlado'],
      },
      {
        accessibleTitle: 'Infra & deploy',
        accessibleBody:
          'Aquela parte chata por trás: domínio, servidor, atualizações de segurança. A gente cuida. Você só vê rodando.',
        technicalTitle: 'Setup completo',
        technicalBody:
          'Domínio, DNS, CI/CD, SSL e monitoramento inclusos em todo projeto. SLA com resposta < 4h úteis.',
        techLabel: 'Incluso · Não vendido separado',
        bullets: ['SLA monitorado', 'Resposta < 4h úteis'],
      },
    ],
    flipFront: 'ver técnico',
    flipBack: 'voltar',
    technicalPrefix: 'téc.',
  },
  approach: {
    eyebrow: 'Como trabalhamos',
    title: 'Três passos. Sem teatro.',
    sub: 'Muita coisa em IA ainda para no slide ou na demo bonita. Aqui o software vai pro ar e fatura.',
    items: [
      {
        day: 'Dia 0-3',
        label: 'Diagnose',
        title: 'Entender o problema comercial',
        body: 'Antes de uma linha de código: onde sua receita escapa, que processo você roda no braço e o que tecnologia pode mover de fato.',
      },
      {
        day: 'Dia 3-21',
        label: 'Build',
        title: 'Software que ships',
        titleShipWord: 'ships',
        body: 'Engenharia full-stack pragmática. Sem stack frankenstein, sem promessas. O que sobe em produção, escala.',
      },
      {
        day: 'Dia 21+',
        label: 'Automate',
        title: 'Camada de agentes de IA',
        body: 'Em cima do software, agentes que automatizam operação: atendimento, follow-up, gestão. IA que tira trabalho chato da sua mesa.',
      },
    ],
  },
  cases: {
    eyebrow: 'Projetos · 2025-2026',
    title: 'Entregas rodando. Sem rodeios.',
    sub: 'Software real, no ar, gerando venda.',
    internalLabel: 'interno',
    liveLabel: 'no ar',
    internalSuffix: '· interno',
    publicSuffix: '.app',
    internalAria: 'sistema interno, sem link público',
    items: [
      {
        kind: 'E-commerce · Impressão 3D',
        title: 'E-commerce de impressão 3D',
        desc: 'Loja completa com checkout otimizado e painel de gestão para venda de produtos impressos em 3D. UX premium em categoria commoditizada.',
        metric: 'Checkout < 90s',
      },
      {
        kind: 'CRM interno · SaaS',
        title: 'Painel de operação interna',
        desc: 'Sistema interno do cliente, sem demo pública. Painel enxuto com os pedidos em kanban, os clientes e o catálogo de produtos, sem cair no excesso de um ERP caro.',
        metric: 'Pedidos, clientes e catálogo num lugar só',
      },
      {
        kind: 'Landing page · Manutenção veicular',
        title: 'Site institucional para oficina',
        desc: 'Landing de apresentação dos serviços, captação de contato e canal direto com o cliente. Site real para um negócio que vive offline.',
        metric: '↑ orçamentos via web',
      },
      {
        kind: 'Sistema interno · Oficina',
        title: 'Ops de gestão da oficina',
        desc: 'Sistema interno do cliente, sem demo pública. O Donadão Ops na gestão do dia a dia da oficina, com as ordens de serviço, os clientes e os veículos no mesmo lugar.',
        metric: 'Ordens de serviço, clientes e veículos num lugar só',
      },
      {
        kind: 'Blog editorial · Vegano',
        title: 'Blog editorial com newsletter própria',
        desc: 'Blog de conteúdo vegano em MDX, com categorias, receitas com SEO estruturado e newsletter própria. Domínio no ar, publicando toda semana.',
        metric: '28 posts no ar',
      },
      {
        kind: 'E-commerce · Checkout WhatsApp',
        title: 'Loja de quitutes com pedido no WhatsApp',
        desc: 'Catálogo de doces e salgados caseiros com carrinho e fechamento de pedido direto no WhatsApp. Domínio próprio no ar.',
        metric: 'Pedido direto no WhatsApp',
      },
      {
        kind: 'Catálogo B2B · Representação comercial',
        title: 'Catálogo B2B com orçamento no WhatsApp',
        desc: 'Site institucional + catálogo B2B de embalagens e descartáveis, com montagem de orçamento que fecha direto no WhatsApp. Vitrine das representadas e captação dos dois lados: comprador e fabricante.',
        metric: 'Orçamento direto no WhatsApp',
      },
    ],
    opsLink: 'Ver como o Ops funciona',
  },
  products: {
    eyebrow: '◆ produtos próprios',
    title: 'Não é só projeto de cliente.',
    sub: 'A gente também cria, opera e vende as próprias ideias, do SaaS que fatura ao jogo com ranking. Mesma stack, mesmo rigor que entregamos pra você.',
    liveLabel: 'no ar',
    buildingLabel: 'em construção',
    playgroundEyebrow: 'playground',
    playgroundSub:
      'Engenharia que a gente testa em público: ranking online, tempo real, zero queda. Entra e joga: a prova de conceito é jogável.',
    playCta: 'jogar',
    items: [
      {
        tag: 'SaaS · Licitações públicas',
        title: 'Controle de pregões no PNCP',
        tagline: 'Este edital vale a pena?',
        body: 'Software próprio pra acompanhar pregões e licitações no portal do PNCP: busca, filtros e alerta de prazo por e-mail. Construído, operado e vendido por nós, do banco ao boleto.',
      },
      { body: 'Remake do JezzBall: capture 75% da arena e suba no ranking.' },
      { body: 'Spider, Klondike e FreeCell num só lugar, com ranking global.' },
      {
        title: 'Pixel FC',
        body: 'Faltas em pixel art: mire na curva certa, vença a barreira e o goleiro pra subir no ranking.',
      },
    ],
  },
  manifesto: {
    eyebrow: '◆ princípio',
    quote: 'Software não é arte.',
    quoteEm: 'É infraestrutura de receita.',
    attribution: 'Vinicius Donadão · Founder',
  },
  changelog: {
    eyebrow: 'Changelog público',
    title: 'O que rodou nas últimas semanas.',
    sub: 'Registro público das releases. Sem maquiagem.',
    tagLabels: {
      shipped: 'no ar',
      agent: 'agente',
      infra: 'infra',
      rfc: 'rfc',
      hotfix: 'hotfix',
    },
    entries: [
      { text: 'Site · o agente de diagnóstico segue respondendo quando um serviço de fora falha.' },
      { text: 'Site · página do Donadão Ops no ar, com o agente indicando o caminho pra cada negócio.' },
      { text: 'Starck · terceira leva de artes novas nas galerias das marcas.' },
      { text: 'Starck · artes novas no catálogo das marcas representadas.' },
      { text: 'OPS · o painel interno responde ao clique na hora.' },
      { text: 'PregApp · Next.js atualizado com as correções de segurança.' },
      { text: 'PregApp · captação do PNCP mais resistente e desfecho da licitação no painel.' },
      { text: 'Cali Garage · fotos reais da oficina no site.' },
      { text: 'OPS · o painel interno passa a caber no celular.' },
    ],
  },
  founder: {
    title: 'Pessoa por trás do código.',
    sub: 'Sem agência intermediária. Você fala direto com quem constrói.',
    role: 'Cientista da Computação · Fundador',
    bio1: 'Cientista da computação com background em automação industrial crítica. Construo software e agentes de IA que resolvem o problema certo, o de gerar receita.',
    bio2: 'Donadão Labs é a operação que rodo: dezesseis produtos no ar, três em construção e foco atual em agentes de IA para negócios que já faturam, mas ainda operam no WhatsApp.',
  },
  faq: {
    title: 'Perguntas que sempre aparecem.',
    items: [
      {
        q: 'Preciso saber exatamente o que quero?',
        a: 'Não. O diagnóstico de 30 minutos serve pra isso. Você chega com o problema, sai com um plano com escopo, prazo e o que faz sentido construir primeiro.',
      },
      {
        q: 'Quanto tempo demora?',
        a: 'Landing simples: 2 a 3 semanas. E-commerce ou painel interno: 4 a 6 semanas. Camada de agentes de IA: depende do volume, mas tipicamente 2 a 4 semanas em cima de algo já no ar.',
      },
      {
        q: 'Vocês mantêm o sistema depois?',
        a: 'Sim. Manutenção é um ajuste pontual ou uma pequena atualização que você pede. A garantia é de 30 dias depois da entrega, e nesse prazo não tem custo. Depois dele, é cobrada à parte, só quando você pedir. Mensalidade é outra coisa: é pagar para usar o sistema. Alguns sistemas têm, outros não, e a proposta diz qual é o seu caso.',
      },
      {
        q: 'E se eu quiser mexer eu mesmo no código?',
        a: 'Tudo seu. Repositório, infra, contas de provider, tudo entregue no seu nome. Sem lock-in, sem CMS proprietário escondido.',
      },
      {
        q: 'Quanto custa?',
        a: 'Depende do escopo. Site a partir de R$ 3.490 e sistema sob medida a partir de R$ 7.990. O diagnóstico já entrega a faixa do seu caso, sem compromisso de seguir.',
      },
    ],
  },
  cta: {
    headline: 'Pronto para',
    headlineEm: 'ship?',
    sub: 'Conta o que precisa rodar. Em 30 minutos sai diagnóstico + plano real de implementação.',
    button: 'Agendar diagnóstico',
    orPrefix: 'ou',
    whatsapp: 'Falar no WhatsApp',
  },
  agent: {
    label: '◆ agente diagnóstico',
    labelGated: '◆ agente diagnóstico · diagnóstico grátis usado',
    placeholder: 'descreva o problema do seu negócio em 1 frase',
    placeholderDisabled: 'deixe seu contato abaixo pra continuar',
    inputAria: 'Descreva o problema do seu negócio em uma frase',
    btnLabel: 'rodar diagnóstico',
    btnLoading: 'rodando…',
    analyzing: 'analisando',
    examples: [
      'tenho uma barbearia com 3 cadeiras e controlo tudo no caderno',
      'sou síndico e os chamados chegam pelo WhatsApp',
      'tenho um e-commerce no shopify e quero automatizar o pós-venda',
      'quero um site de apresentação que capte lead direto pra CRM',
    ],
    exampleAriaTemplate:
      'Preencher campo com exemplo: {example}. Você ainda precisa clicar em rodar diagnóstico para enviar.',
    leadForm: {
      eyebrow: 'próximo passo',
      title: 'Quer que eu olhe o seu caso?',
      sub: 'Deixa seu nome e WhatsApp. Eu leio o que você escreveu e te chamo em até 24h.',
      nameLabel: 'Nome',
      whatsappLabel: 'WhatsApp com DDD',
      whatsappPlaceholder: '(13) 99999-9999',
      emailLabel: 'Email (opcional)',
      emailPlaceholder: 'seu@email.com',
      cta: 'Quero que me chame',
      ctaLoading: 'enviando…',
      success: '✓ Recebi. Eu leio e te chamo em até 24h.',
      errorWhatsapp: 'Confere o WhatsApp: precisa do DDD. Se for de fora do Brasil, comece com + e o código do país.',
      errorFields: 'Confere o nome e o email.',
      errorSend: 'Não consegui enviar seu contato. Tenta de novo ou me chama direto.',
      waFallback: 'Oi, Vinicius. Aqui é {nome}. Fiz o diagnóstico no site: "{pergunta}"',
      altQuestion: 'Prefere já marcar um horário?',
      altButton: 'Agendar diagnóstico →',
    },
    blockedMessage:
      'Pra rodar de novo, deixa seu nome e WhatsApp e eu te chamo em até 24h. Se prefere marcar um horário, agenda ali embaixo.',
    blockedNetworkMessage:
      'Os diagnósticos grátis desta rede já foram usados hoje. Em rede compartilhada (operadora, escritório), várias pessoas dividem o mesmo IP. Deixa seu nome e WhatsApp pra liberar o seu, e eu te chamo em até 24h.',
    dailyCap: {
      eyebrow: 'cap diário atingido',
      message:
        'O agente já rodou 100 diagnósticos hoje (cap diário pra eu garantir qualidade nas respostas). Você chegou bem perto do limite, então vamos conversar direto. Agenda uma call de 30min comigo, sem compromisso.',
      button: 'Agendar diagnóstico humano →',
    },
    rateLimit: {
      eyebrow: 'aguarde um instante',
      message:
        'Calma, só 1 pergunta a cada 10 segundos por visitante. Tenta de novo em alguns instantes.',
      altQuestion: 'Ou prefere falar direto?',
      altButton: 'Agendar diagnóstico →',
    },
    errorOffline:
      'ERRO: agente offline. Tenta de novo em alguns segundos ou agenda direto no cal.com.',
    privacy:
      'Ao usar o agente, você concorda que sua pergunta, IP e os dados de contato que você informar (nome, WhatsApp e email) sejam usados para contato e melhoria do serviço. Conforme LGPD.',
    result: {
      youSaid: 'você disse',
      routeNames: {
        ops: 'Ops',
        site: 'Site',
        crm: 'CRM',
        erp: 'ERP sob medida',
        kanban: 'Kanban',
        automacao: 'Automação com IA',
        sob_medida: 'Projeto sob medida',
      },
      alsoFits: 'Também pode fazer sentido:',
      tableEvery: 'Em todo negócio',
      tableYours: 'No seu',
      nucleos: {
        cadastro: 'Cadastro',
        pedido: 'Pedido',
        execucao: 'Execução',
        dinheiro: 'Dinheiro',
        retorno: 'Retorno',
      },
      ctaOps: 'Ver como fica no seu negócio',
      ctaSchedule: 'Agendar diagnóstico',
      ctaWhatsapp: 'Falar no WhatsApp',
      answerWhatsapp: 'Responder no WhatsApp',
      cashNote: 'O Ops trabalha ao lado do seu caixa, não no lugar dele.',
      waOps: 'Oi, Vinicius. Fiz o diagnóstico no site. Meu negócio é {setor} e quero ver o Ops.',
      waOpsNoSector: 'Oi, Vinicius. Fiz o diagnóstico no site e quero ver o Ops.',
      waOther:
        'Oi, Vinicius. Fiz o diagnóstico no site e o resultado foi {rota}. Podemos conversar?',
      waQuestion: 'Oi, Vinicius. Fiz o diagnóstico no site e ele me perguntou: "{pergunta}"',
    },
  },
  ship: {
    ariaLabel: 'O que significa ship? Clique para ver a tradução.',
    eyebrow: '* ship · /ʃɪp/ · do inglês',
    bold: 'Entregar pra valer.',
    rest: 'Software no ar, funcionando, gerando venda. Não é demo, não é promessa, não é projeto que trava no meio.',
    short: {
      eyebrow: '* ship · /ʃɪp/',
      bold: 'Entregar pra valer.',
      rest: 'Software no ar, gerando venda.',
    },
  },
  footer: {
    rights: '© 2026 donadão/labs · donadaolabs.com',
    privacy: 'Política de Privacidade',
    games: 'Jogos',
    whatsapp: 'WhatsApp',
  },
  whatsappMessage: 'Oi, Vinicius. Vim pelo site da Donadão Labs e quero conversar sobre um projeto.',
  opsStrip: {
    eyebrow: 'Produto',
    title: 'Donadão Ops',
    body: 'Pedido, execução, dinheiro e retorno num sistema só. Para oficina, barbearia, comércio de bairro e quem mais toca o dia a dia em planilha.',
    link: 'Conhecer o Ops',
  },
  ops: {
    meta: {
      title: 'Donadão Ops',
      description:
        'Para quem toca o dia a dia em planilha, caderno e WhatsApp. Pedido, execução, dinheiro e retorno num sistema só, adaptado ao seu negócio.',
    },
    hero: {
      eyebrow: 'Donadão Ops',
      title: 'O sistema do seu negócio, do jeito que você já trabalha.',
      sub: 'Para quem toca o dia a dia em planilha, caderno e WhatsApp. O Ops junta tudo num lugar só e responde três perguntas que hoje dependem da sua memória.',
      ctaWhatsapp: 'Falar no WhatsApp',
      ctaDemo: 'Ver demo',
    },
    questions: [
      {
        q: 'O que está em andamento agora?',
        a: 'Cada pedido com dono, estágio e prazo, numa tela.',
      },
      {
        q: 'Quanto sobrou de verdade neste mês?',
        a: 'Depois de custo, taxa de maquininha e contas fixas.',
      },
      {
        q: 'Quem eu deveria chamar de volta?',
        a: 'Retorno vencendo, orçamento parado, fiado em aberto.',
      },
    ],
    selector: {
      title: 'Qual é o seu negócio?',
      tableEvery: 'Em todo negócio',
      hint: 'Não achou o seu? Descreva o negócio no diagnóstico e veja como o Ops fica para você.',
      hintLink: 'Ir para o diagnóstico',
      sectors: {
        oficina: {
          label: 'Oficina',
          rows: {
            cadastro: 'Cliente e placa',
            pedido: 'Orçamento',
            execucao: 'OS no pátio',
            dinheiro: 'Maquininha e fiado',
            retorno: 'Revisão vencendo',
          },
        },
        barbearia: {
          label: 'Barbearia e salão',
          rows: {
            cadastro: 'Cliente e preferência',
            pedido: 'Agendamento',
            execucao: 'Fila da cadeira',
            dinheiro: 'Comissão por profissional',
            retorno: 'Cliente sumido há 30 dias',
          },
        },
        comercio: {
          label: 'Comércio de bairro',
          rows: {
            cadastro: 'Cliente e fornecedor',
            pedido: 'Encomenda',
            execucao: 'Separação e entrega',
            dinheiro: 'Fiado e contas a pagar',
            retorno: 'Encomenda recorrente',
          },
        },
        servico: {
          label: 'Prestador de serviço',
          rows: {
            cadastro: 'Cliente e endereço',
            pedido: 'Chamado',
            execucao: 'Ordem de serviço',
            dinheiro: 'Recebimentos e contas',
            retorno: 'Manutenção periódica',
          },
        },
      },
    },
    beforeAfter: {
      title: 'Antes e depois.',
      beforeLabel: 'Antes',
      afterLabel: 'Depois',
      before: [
        'Planilha separada por mês',
        'Papel anotado no balcão',
        'Agenda na memória',
        'Custo que ninguém registra',
        'Fim de mês sem saber a margem',
      ],
      after: [
        'Um pedido vira execução sem redigitar',
        'Cliente aprova por link no WhatsApp',
        'Pagamento soma sozinho, com a taxa da maquininha',
        'Agenda da semana numa tela',
        'Lembrete de retorno sai pronto',
      ],
    },
    example: {
      eyebrow: 'Exemplo',
      title: 'Como fica numa oficina.',
      body: 'Pense numa oficina que já tem site e WhatsApp tocando. Falta o depois: orçamento, peça, serviço e pagamento vivem em planilhas por mês e na cabeça do dono. Com o Ops, os clientes e os veículos entram a partir da planilha antiga, e o papel impresso sai igual ao de antes. O cliente da oficina nem percebe a troca.',
      note: 'Exemplo ilustrativo, sem dados de cliente.',
    },
    included: {
      title: 'O que vem incluso.',
      items: [
        'Cadastros de clientes, itens e fornecedores',
        'Importação da sua planilha atual, com fila de revisão',
        'Pedido ou orçamento com PDF no seu modelo',
        'Aprovação do cliente por link, com data e hora',
        'Quadro de execução por estágio',
        'Recebimentos por forma de pagamento, com taxas, e controle de fiado',
        'Contas do mês e lucro líquido',
        'Relatórios do dono: faturamento, margem, conversão, ticket médio',
        'Agenda de entrada, entrega e retorno',
        'Lembretes de retorno com mensagem de WhatsApp pronta',
        'Dois níveis de acesso: dono vê tudo, atendente não vê custo nem margem',
        'Instalação, publicação e treinamento com a equipe',
      ],
      addonsTitle: 'Adicionais, orçados à parte',
      addons: [
        'Envio automático de WhatsApp',
        'Agendamento online pelo cliente final',
        'Nota fiscal eletrônica',
        'Digitação de histórico antigo',
        'Digitação por IA: você escreve corrido e vira itens do pedido',
        'Instalação como aplicativo, no celular e no computador',
      ],
    },
    editions: {
      title: 'Duas edições.',
      essencial: {
        name: 'Essencial',
        body: 'Cadastro, pedido, execução, agenda e retorno.',
        forWhom: 'Para quem quer sair do papel primeiro.',
      },
      completo: {
        name: 'Completo',
        body: 'Tudo do Essencial, com financeiro e relatórios do dono.',
        forWhom: 'Para quem quer saber quanto sobra no mês.',
        badge: 'mais escolhido',
      },
      from: 'A partir de',
      onRequest: 'Sob consulta',
      payment:
        'Entrada mais parcelas mensais no Pix. O sistema entra no ar no prazo combinado, sem esperar a quitação. Sem mensalidade obrigatória: passados os 30 dias de garantia, ajuste e evolução são por hora, só quando você pedir.',
      anchorRange:
        'Um sistema assim feito do zero costuma ficar entre {min} e {max}. O Ops parte de uma base pronta e adapta ao seu negócio.',
      anchorFrom:
        'Um sistema assim feito do zero costuma partir de {min}. O Ops parte de uma base pronta e adapta ao seu negócio.',
    },
    faq: {
      title: 'Perguntas sobre o Ops.',
      items: [
        {
          q: 'Preciso mudar meu jeito de trabalhar?',
          a: 'Não. As telas seguem a ordem que você já usa, e o papel impresso sai no seu modelo.',
        },
        {
          q: 'E os dados que eu já tenho na planilha?',
          a: 'Entram no sistema na instalação. O que vier duplicado ou incompleto cai numa fila para você revisar.',
        },
        {
          q: 'Tem mensalidade?',
          a: 'Não tem mensalidade obrigatória. Você paga o sistema e ele é seu. A garantia é de 30 dias depois da entrega, e nesse prazo ajuste não tem custo. Depois dele, manutenção e melhorias são por hora, com estimativa aprovada antes.',
        },
        {
          q: 'Substitui meu caixa ou emite cupom fiscal?',
          a: 'Não. O Ops trabalha ao lado do caixa que você já tem. Ele cuida de pedido, execução, fiado, contas e margem. Nota fiscal eletrônica pode entrar como adicional.',
        },
        {
          q: 'Funciona no celular?',
          a: 'Funciona no navegador, no celular e no computador. Instalar como aplicativo pode entrar como adicional.',
        },
        {
          q: 'Onde ficam meus dados?',
          a: 'Em contas no seu nome. Se um dia você quiser sair, leva tudo.',
        },
        {
          q: 'Meu negócio não está na lista. Serve?',
          a: 'Se você atende, executa e cobra, provavelmente sim. Descreva no diagnóstico ou chame no WhatsApp.',
        },
        {
          q: 'Quanto tempo leva?',
          a: 'De 5 a 6 semanas, com demonstração a cada etapa.',
        },
      ],
    },
    cta: {
      text: 'Me conta como é o seu dia. Em 15 minutos eu mostro como o Ops fica no seu negócio.',
      whatsapp: 'Falar no WhatsApp',
      schedule: 'Agendar',
    },
    waMessage: 'Oi, Vinicius. Vi o Donadão Ops no site. Meu negócio é {setor} e quero ver como fica.',
  },
  notFound: {
    badge: '404 · Não encontrado',
    title: 'Essa página',
    titleEm: 'não existe.',
    body: 'O endereço pode ter mudado. Sem drama, volta pra home e continua de lá.',
    ctaHome: 'Voltar pra home',
    ctaCases: 'Ver os cases',
  },
  consent: {
    message:
      'Usamos cookies pra entender o uso do site e melhorar a experiência. Conforme LGPD.',
    accept: 'Aceitar',
    reject: 'Recusar',
  },
  privacy: {
    title: 'Política de Privacidade',
    controller: 'Controlador: Donadão Labs · contato@donadaolabs.com',
    updated: 'Última atualização: janeiro de 2027',
    sections: [
      {
        title: 'Dados que coletamos',
        body: 'Coletamos dados de navegação via Google Analytics 4 (GA4), somente após o seu consentimento, e métricas agregadas de uso e desempenho via Vercel (sem cookies, sem identificar você pessoalmente). Se você usar o agente de diagnóstico, processamos a pergunta enviada, seu endereço IP, o identificador do seu navegador (user-agent) e, quando você informar, seu nome, WhatsApp e e-mail, para gerar a resposta, retornar contato e melhorar o serviço. Ao rodarmos campanhas, podemos usar cookies de publicidade (Google Ads) para medir conversões e remarketing, também apenas mediante consentimento. Não coletamos dados pessoais sensíveis.',
      },
      {
        title: 'Base legal (LGPD / RGPD)',
        body: 'Tratamos seus dados com base no CONSENTIMENTO (Art. 7º, I da LGPD · Art. 6(1)(a) do RGPD): análise (GA4), cookies de publicidade/remarketing e o uso do agente de diagnóstico só ocorrem após você aceitar. Os dados de contato enviados ao agente também podem ser tratados para execução de medidas pré-contratuais a seu pedido. Você pode revogar o consentimento a qualquer momento.',
      },
      {
        title: 'Cookies, consentimento e anúncios',
        body: 'Usamos Consent Mode v2: por padrão, análise (analytics_storage) e publicidade (ad_storage, ad_user_data, ad_personalization) ficam DESATIVADAS (denied). Nada é gravado até você aceitar no banner. Os cookies de publicidade (Google Ads) só são ativados após o aceite e servem para medir conversões e remarketing. As métricas da Vercel são agregadas e não usam cookies. Você pode recusar ou revogar a qualquer momento limpando os dados do site no navegador.',
      },
      {
        title: 'Compartilhamento e transferência internacional',
        body: 'Não vendemos seus dados. Para operar o site, contamos com provedores que podem tratar dados em servidores fora do Brasil/UE (ex.: Estados Unidos): Google (GA4 e Google Ads), Vercel (hospedagem e métricas de uso), Anthropic (o provedor de inteligência artificial que processa as perguntas enviadas ao agente de diagnóstico para gerar a resposta) e Resend (envio dos e-mails de notificação de novos contatos). Essas transferências ocorrem sob salvaguardas reconhecidas (Cláusulas Contratuais-Padrão e o EU-US Data Privacy Framework). Não compartilhamos seus dados com terceiros além dos provedores necessários à operação.',
      },
      {
        title: 'Retenção',
        body: 'Dados de análise no GA4 seguem o prazo de retenção configurado na propriedade (atualmente 14 meses). As perguntas e os dados de contato enviados ao agente não são gravados em banco de dados próprio: eles chegam até nós pelas notificações de novo contato (e-mail na nossa caixa do Google Workspace), onde ficam retidos por até 24 meses após o último contato, salvo se você pedir a exclusão antes. Após esses prazos, os dados são anonimizados ou eliminados.',
      },
      {
        title: 'Seus direitos',
        body: 'Você pode acessar, corrigir, portar e excluir seus dados, além de revogar o consentimento. Visitantes na União Europeia têm os direitos equivalentes do RGPD, incluindo oposição e limitação do tratamento. Para exercê-los, escreva para o Encarregado de Dados (DPO), Vinicius Donadão, em contato@donadaolabs.com. Respondemos no prazo legal. Você também pode reclamar à autoridade competente: ANPD (Brasil) ou CNPD (Portugal).',
      },
    ],
    legalNote:
      'Documento informativo, em conformidade com LGPD e RGPD. Será revisado conforme a operação evoluir; para dúvidas sobre tratamento de dados, fale com o Encarregado em contato@donadaolabs.com.',
  },
  brand: {
    topPill: '001 · Brand Book',
    revLine: 'REV-0.2 · 2026-05-29',
    title: 'Brand Book.',
    description:
      'Foundation, sistema verbal, identidade visual, canais e ativação da Donadão Labs em uma peça única. 24 páginas.',
    downloadBtn: 'Baixar PDF',
    viewBtn: 'Ver no navegador',
    previewTitle: 'Brand Book Donadão Labs · preview (rev-0.2)',
    previewFallback: 'Preview não carregou?',
    previewFallbackLink: 'Baixar o PDF (1.3 MB · 24 páginas)',
    langSwitch: 'EN',
    cards: {
      archetypeLabel: 'Arquétipo',
      archetypeValue: 'Pragmatic Builder',
      sloganLabel: 'Bordão bilíngue',
      layersLabel: '3 Layers',
      layersValue: 'Person · Lab · Products',
    },
  },
};
