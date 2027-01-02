/**
 * Dictionary contract — toda string traduzível tem que existir nos dois locales.
 * O type aqui é a fonte da verdade: PT e EN são `Dictionary` literais.
 */

import type { Base, Nucleo, Rota } from '@/lib/diagnostico';

export interface Dictionary {
  meta: {
    /** Tagline curto exibido no `<title>` da aba. Sai depois do nome do site. */
    titleTagline: string;
    description: string;
    notFoundTitle: string;
    notFoundDescription: string;
  };
  nav: {
    links: { label: string; href: string }[];
    statusPill: string;
    ctaButton: string;
    /** Rótulo curto do CTA para telas estreitas (evita o botão quebrar em 2 linhas no mobile). */
    ctaButtonShort: string;
    langSwitchLabel: string;
  };
  hero: {
    badge: string;
    headline: string;
    headlineEm: string;
    /** Conector entre headline e ship — em PT é "that", em EN também "that". Permite tradução total. */
    headlineConnector: string;
    sub: string;
    /** Link estático de agendamento (fallback SSR caso o JS do agente falhe). */
    scheduleCta: string;
  };
  metrics: {
    productsLive: { label: string; sub: string };
    /** Override para os 3 cards manuais (em construção, próximo slot, zero quedas). */
    cards: { label: string; sub: string }[];
  };
  stack: {
    label: string;
  };
  services: {
    eyebrow: string;
    title: string;
    sub: string;
    items: {
      accessibleTitle: string;
      accessibleBody: string;
      technicalTitle: string;
      technicalBody: string;
      techLabel: string;
      bullets: string[];
    }[];
    flipFront: string;
    flipBack: string;
    technicalPrefix: string;
  };
  approach: {
    eyebrow: string;
    title: string;
    sub: string;
    items: {
      day: string;
      label: string;
      title: string;
      /** Quando presente, essa palavra DEVE existir em `title` e será envolta em `<Ship variant="short">`. */
      titleShipWord?: string;
      body: string;
    }[];
  };
  cases: {
    eyebrow: string;
    title: string;
    sub: string;
    /** Selo de status nos cards (◆ interno / ● live). */
    internalLabel: string;
    liveLabel: string;
    internalSuffix: string;
    publicSuffix: string;
    /** Aria-label do card interno: `${case.title} — ${labels.internalAria}` */
    internalAria: string;
    /**
     * Traduzíveis por case, indexados por posição (mesma ordem que `CASES` em
     * `lib/constants.ts`). Campos neutros (num, client, href, internal, stack,
     * logo) permanecem em constants.
     */
    items: {
      kind: string;
      title: string;
      desc: string;
      metric: string;
    }[];
    /** Rótulo do link secundário de um card que aponta pra página do Ops. */
    opsLink: string;
  };
  products: {
    eyebrow: string;
    title: string;
    sub: string;
    /** Selos de status dos produtos (◆). */
    liveLabel: string;
    buildingLabel: string;
    /** Faixa playground (jogos). */
    playgroundEyebrow: string;
    playgroundSub: string;
    /** CTA no rodapé do card de jogo (ex.: "jogar"). */
    playCta: string;
    /**
     * Traduzíveis por produto, indexados por posição (mesma ordem de `PRODUCTS`
     * em `lib/constants.ts`). Campos neutros (slug, name, tier, url, status,
     * stack) permanecem em constants. `tag`/`title` só existem no tier product.
     */
    items: { tag?: string; title?: string; body: string; tagline?: string }[];
  };
  manifesto: {
    eyebrow: string;
    quote: string;
    quoteEm: string;
    attribution: string;
  };
  changelog: {
    eyebrow: string;
    title: string;
    sub: string;
    /** Label exibido na pill colorida. Em PT, `shipped` vira "no ar": a regra de marca não conjuga "ships". */
    tagLabels: {
      shipped: string;
      agent: string;
      infra: string;
      rfc: string;
      hotfix: string;
    };
    /** Textos traduzíveis indexados por posição (mesma ordem de `CHANGELOG` em constants). */
    entries: { text: string }[];
  };
  founder: {
    title: string;
    sub: string;
    /** Cargo/role exibido abaixo do nome (verde, font-mono). */
    role: string;
    bio1: string;
    bio2: string;
  };
  faq: {
    title: string;
    items: { q: string; a: string }[];
  };
  cta: {
    headline: string;
    headlineEm: string;
    sub: string;
    button: string;
    orPrefix: string;
    /** Botão de WhatsApp ao lado do agendamento. */
    whatsapp: string;
  };
  agent: {
    /** Header pill com bolinha pulsante verde. */
    label: string;
    /** Header pill quando o agente está no estado de gate (não "processando"). */
    labelGated: string;
    placeholder: string;
    placeholderDisabled: string;
    /** aria-label do input principal do agente (input sem `<label>` visível). */
    inputAria: string;
    btnLabel: string;
    btnLoading: string;
    analyzing: string;
    examples: string[];
    /** Template do aria-label dos chips de exemplo (use `{example}` como placeholder). */
    exampleAriaTemplate: string;
    leadForm: {
      eyebrow: string;
      title: string;
      sub: string;
      nameLabel: string;
      whatsappLabel: string;
      whatsappPlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      cta: string;
      ctaLoading: string;
      success: string;
      errorWhatsapp: string;
      errorFields: string;
      errorSend: string;
      /** WhatsApp quando o envio falha (`{nome}`, `{pergunta}`). */
      waFallback: string;
      altQuestion: string;
      altButton: string;
    };
    blockedMessage: string;
    /** Estado de limite atingido pela REDE (IP compartilhado/CGNAT), não pelo visitante. */
    blockedNetworkMessage: string;
    dailyCap: {
      eyebrow: string;
      message: string;
      button: string;
    };
    rateLimit: {
      eyebrow: string;
      message: string;
      altQuestion: string;
      altButton: string;
    };
    errorOffline: string;
    privacy: string;
    /** Cartão de resultado do diagnóstico (rota, sinais, módulos, CTAs). */
    result: {
      /** Rótulo das etiquetas com o que o visitante escreveu. */
      youSaid: string;
      /** Nome de exibição de cada rota. */
      routeNames: Record<Rota, string>;
      /** Prefixo da linha da rota alternativa. */
      alsoFits: string;
      /** Cabeçalhos da tabela do cartão de Ops. */
      tableEvery: string;
      tableYours: string;
      /** Nome das cinco partes do Ops, coluna "em todo negócio". */
      nucleos: Record<Nucleo, string>;
      ctaOps: string;
      ctaSchedule: string;
      ctaWhatsapp: string;
      answerWhatsapp: string;
      /** Linha discreta quando o visitante pediu frente de caixa. */
      cashNote: string;
      /** Mensagens prontas do WhatsApp. Placeholders: {setor}, {rota}, {pergunta}. */
      waOps: string;
      waOpsNoSector: string;
      waOther: string;
      waQuestion: string;
    };
  };
  ship: {
    ariaLabel: string;
    eyebrow: string;
    bold: string;
    rest: string;
    /** Versão resumida usada em contextos secundários (cards, pillars, callouts). */
    short: {
      eyebrow: string;
      bold: string;
      rest: string;
    };
  };
  footer: {
    rights: string;
    /** Label do link para a Política de Privacidade. */
    privacy: string;
    /** Rótulo do grupo de links para os jogos próprios (Lab). */
    games: string;
    whatsapp: string;
  };
  /** Mensagem pronta do WhatsApp nos botões gerais do site (CTA final, rodapé). */
  whatsappMessage: string;
  /** Faixa do produto na home, acima de "O que entregamos". */
  opsStrip: {
    eyebrow: string;
    title: string;
    body: string;
    link: string;
  };
  /** Página do Donadão Ops (`/[lang]/ops`). */
  ops: {
    meta: { title: string; description: string };
    hero: {
      eyebrow: string;
      title: string;
      sub: string;
      ctaWhatsapp: string;
      ctaDemo: string;
    };
    questions: { q: string; a: string }[];
    selector: {
      title: string;
      /** Cabeçalho da coluna fixa da tabela. */
      tableEvery: string;
      hint: string;
      hintLink: string;
      /** Conteúdo por setor: o nome da opção e as cinco partes traduzidas. */
      sectors: Record<Base, { label: string; rows: Record<Nucleo, string> }>;
    };
    beforeAfter: {
      title: string;
      beforeLabel: string;
      afterLabel: string;
      before: string[];
      after: string[];
    };
    /** Exemplo ilustrativo (sem dado de cliente). */
    example: {
      eyebrow: string;
      title: string;
      body: string;
      note: string;
    };
    included: {
      title: string;
      items: string[];
      addonsTitle: string;
      addons: string[];
    };
    editions: {
      title: string;
      essencial: { name: string; body: string; forWhom: string };
      completo: { name: string; body: string; forWhom: string; badge: string };
      from: string;
      onRequest: string;
      payment: string;
      /** Âncora com faixa: placeholders {min} e {max}. */
      anchorRange: string;
      /** Âncora só com piso: placeholder {min}. */
      anchorFrom: string;
    };
    faq: { title: string; items: { q: string; a: string }[] };
    cta: { text: string; whatsapp: string; schedule: string };
    /** Mensagem pronta do WhatsApp nos botões da página. Placeholder: {setor}. */
    waMessage: string;
  };
  notFound: {
    badge: string;
    title: string;
    titleEm: string;
    body: string;
    ctaHome: string;
    ctaCases: string;
  };
  consent: {
    message: string;
    accept: string;
    reject: string;
  };
  /** Página /[lang]/brand — wrapper do brand book (textos da UI, não do PDF). */
  brand: {
    topPill: string;
    revLine: string;
    title: string;
    description: string;
    downloadBtn: string;
    viewBtn: string;
    previewTitle: string;
    previewFallback: string;
    previewFallbackLink: string;
    /** Label do toggle de idioma (idioma OPOSTO ao atual). */
    langSwitch: string;
    cards: {
      archetypeLabel: string;
      archetypeValue: string;
      sloganLabel: string;
      layersLabel: string;
      layersValue: string;
    };
  };
  /** Página /[lang]/privacidade — Política de Privacidade (LGPD). */
  privacy: {
    title: string;
    /** Linha de identificação do controlador. */
    controller: string;
    updated: string;
    sections: {
      title: string;
      body: string;
    }[];
    /** Nota de revisão jurídica (não exibida como seção formal). */
    legalNote: string;
  };
}
