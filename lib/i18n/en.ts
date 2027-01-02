import type { Dictionary } from './types';

export const en: Dictionary = {
  meta: {
    titleTagline: 'AI software that actually ships.',
    description:
      'AI-first lab building software and AI agents for businesses that need to grow. From diagnosis to deploy, with infrastructure that scales.',
    notFoundTitle: 'Page not found · Donadão Labs',
    notFoundDescription:
      'The page you were looking for does not exist, or it shipped somewhere else.',
  },
  nav: {
    links: [
      { label: 'Ops', href: '/ops' },
      { label: 'Approach', href: '#abordagem' },
      { label: 'Cases', href: '#cases' },
      { label: 'Founder', href: '#founder' },
      { label: 'Changelog', href: '#changelog' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Brand', href: '/brand' },
    ],
    statusPill: 'live · operating · 3 slots dec/26',
    ctaButton: 'Book a diagnosis →',
    ctaButtonShort: 'Book →',
    langSwitchLabel: 'PT',
  },
  hero: {
    badge: 'AI Software Lab · 2026',
    headline: 'AI software',
    headlineEm: 'actually ships',
    headlineConnector: 'that',
    sub: 'We build sites, systems and automations to grow your business. You bring the problem, we ship it running, no empty promises.',
    scheduleCta: 'Or book the diagnostic directly',
  },
  metrics: {
    productsLive: { label: 'Products live', sub: 'in production' },
    cards: [
      { label: 'In progress', sub: 'in the lab' },
      { label: 'Next slot', sub: 'open spots · book now →' },
      { label: 'Zero downtime', sub: 'incidents in 2026' },
    ],
  },
  stack: {
    label: 'Production stack',
  },
  services: {
    eyebrow: 'What we deliver',
    title: 'Everything your business needs in one place.',
    sub: 'From a simple site to a full system, with automation, all live. You don’t need to hire anyone else.',
    items: [
      {
        accessibleTitle: 'Custom software',
        accessibleBody:
          'That site, system or app your business needs, built from scratch for you, or fixing something that stopped working.',
        technicalTitle: 'Apps from scratch',
        technicalBody:
          'Build apps from scratch or legacy-rescue systems that stopped scaling. Pragmatic full-stack, no Frankenstein stack.',
        techLabel: 'Apps from scratch · Legacy rescue',
        bullets: ['Pragmatic full-stack', 'No Frankenstein stack', 'Deploy in 2 to 6 weeks'],
      },
      {
        accessibleTitle: 'Management systems',
        accessibleBody:
          'A dashboard to track sales, inventory, team and clients in one place, no more scattered spreadsheets.',
        technicalTitle: 'CRM & SaaS',
        technicalBody:
          'CRM, internal dashboard and multi-tenant SaaS. Queries in ms, real dashboards, observability when it matters.',
        techLabel: 'CRM · Internal SaaS',
        bullets: ['Multi-tenant', 'Queries in ms', 'Real dashboards'],
      },
      {
        accessibleTitle: 'AI automation',
        accessibleBody:
          'A “bot” that talks to your client on WhatsApp, follows up and qualifies leads 24/7, without you having to be there.',
        technicalTitle: 'AI agents',
        technicalBody:
          'AI agents on top of existing software. Guardrails, observability and cost controlled per conversation.',
        techLabel: 'AI agents · WhatsApp · Email',
        bullets: ['Guardrails and logs', 'Observability', 'Cost controlled'],
      },
      {
        accessibleTitle: 'Infra & deploy',
        accessibleBody:
          'The boring part: domain, server, security updates. We handle it. You just see it running.',
        technicalTitle: 'Full setup',
        technicalBody:
          'Domain, DNS, CI/CD, SSL and monitoring bundled into every project. SLA with response < 4 business hours.',
        techLabel: 'Bundled · Not sold separately',
        bullets: ['Monitored SLA', 'Response < 4h business'],
      },
    ],
    flipFront: 'see technical',
    flipBack: 'back',
    technicalPrefix: 'tech.',
  },
  approach: {
    eyebrow: 'How we work',
    title: 'Three steps. No theatre.',
    sub: 'A lot of AI work still stops at the slide or the pretty demo. Here software goes live and earns.',
    items: [
      {
        day: 'Day 0-3',
        label: 'Diagnose',
        title: 'Understand the business problem',
        body: 'Before a line of code: where your revenue leaks, what process you run manually and what tech can actually move.',
      },
      {
        day: 'Day 3-21',
        label: 'Build',
        title: 'Software that ships',
        titleShipWord: 'ships',
        body: 'Pragmatic full-stack engineering. No Frankenstein stack, no promises. What goes live scales.',
      },
      {
        day: 'Day 21+',
        label: 'Automate',
        title: 'AI agent layer',
        body: 'On top of software, agents that automate ops: support, follow-up, management. AI that takes boring work off your desk.',
      },
    ],
  },
  cases: {
    eyebrow: 'Cases · 2025-2026',
    title: 'Delivered and running. No mockups.',
    sub: 'Real software, live, generating sales.',
    internalLabel: 'internal',
    liveLabel: 'live',
    internalSuffix: '· internal',
    publicSuffix: '.app',
    internalAria: 'internal system, no public link',
    items: [
      {
        kind: 'E-commerce · 3D Printing',
        title: '3D-printing e-commerce',
        desc: 'Full store with optimized checkout and management dashboard for selling 3D-printed products. Premium UX in a commoditized category.',
        metric: 'Checkout < 90s',
      },
      {
        kind: 'Internal CRM · SaaS',
        title: 'Internal operations dashboard',
        desc: 'Client’s internal system, no public demo. Lean dashboard with orders on a kanban board, the client list and the product catalog, without the bloat of a heavy ERP.',
        metric: 'Orders, clients and catalog in one place',
      },
      {
        kind: 'Landing page · Auto repair',
        title: 'Institutional site for an auto shop',
        desc: 'Landing page presenting services, capturing leads and opening a direct channel with the client. A real site for a business that lives offline.',
        metric: '↑ web quotes',
      },
      {
        kind: 'Internal system · Auto repair',
        title: 'Ops running the auto shop',
        desc: 'Client’s internal system, no public demo. Donadão Ops running the shop’s day-to-day, with work orders, clients and vehicles in the same place.',
        metric: 'Work orders, clients and vehicles in one place',
      },
      {
        kind: 'Editorial blog · Vegan',
        title: 'Editorial blog with its own newsletter',
        desc: 'Vegan content blog in MDX, with categories, recipes with structured SEO and an owned newsletter. Live on its own domain, publishing weekly.',
        metric: '28 posts live',
      },
      {
        kind: 'E-commerce · WhatsApp checkout',
        title: 'Homemade-goods shop with WhatsApp checkout',
        desc: 'Catalog of homemade sweets and savories with cart and order closing straight on WhatsApp. Live on its own domain.',
        metric: 'Order straight on WhatsApp',
      },
      {
        kind: 'B2B catalog · Sales representation',
        title: 'B2B catalog with WhatsApp quoting',
        desc: 'Institutional site + B2B catalog of packaging and disposables, with quote building that closes straight on WhatsApp. Showcase of the represented brands and two-sided capture: buyer and manufacturer.',
        metric: 'Quote straight on WhatsApp',
      },
    ],
    opsLink: 'See how Ops works',
  },
  products: {
    eyebrow: '◆ own products',
    title: "It's not just client work.",
    sub: 'We also build, run and sell our own ideas, from a revenue-generating SaaS to a game with an online ranking. Same stack, same rigor we ship to you.',
    liveLabel: 'live',
    buildingLabel: 'in progress',
    playgroundEyebrow: 'playground',
    playgroundSub:
      'Engineering we test in public: online ranking, realtime, zero downtime. Jump in and play: the proof of concept is playable.',
    playCta: 'play',
    items: [
      {
        tag: 'SaaS · Public procurement',
        title: 'Public-tender tracking on PNCP',
        tagline: 'Is this tender worth it?',
        body: "Our own software to track public tenders on Brazil's PNCP portal: search, filters and deadline alerts by email. Built, run and sold by us, from database to billing.",
      },
      { body: 'A JezzBall remake: capture 75% of the arena and climb the ranking.' },
      { body: 'Spider, Klondike and FreeCell in one place, with a global ranking.' },
      {
        title: 'Pixel FC',
        body: 'Pixel-art free kicks: bend it past the wall, beat the keeper and climb the ranking.',
      },
    ],
  },
  manifesto: {
    eyebrow: '◆ principle',
    quote: 'Software is not art.',
    quoteEm: 'It’s revenue infrastructure.',
    attribution: 'Vinicius Donadão · Founder',
  },
  changelog: {
    eyebrow: 'Public changelog',
    title: 'What shipped in the last weeks.',
    sub: 'Public release log. No makeup.',
    tagLabels: {
      shipped: 'shipped',
      agent: 'agent',
      infra: 'infra',
      rfc: 'rfc',
      hotfix: 'hotfix',
    },
    entries: [
      { text: 'Site · the diagnosis agent keeps answering when an outside service fails.' },
      { text: 'Site · the Donadão Ops page is live, with the agent pointing each business to the right path.' },
      { text: 'Starck · a third batch of new artwork in the brand galleries.' },
      { text: 'Starck · new artwork across the represented brands catalog.' },
      { text: 'OPS · the internal panel now responds to clicks instantly.' },
      { text: 'PregApp · Next.js upgraded with the latest security fixes.' },
      { text: 'PregApp · sturdier PNCP ingestion and bid outcomes on the board.' },
      { text: 'Cali Garage · real workshop photos on the site.' },
      { text: 'OPS · the internal panel now fits on a phone.' },
    ],
  },
  founder: {
    title: 'The person behind the code.',
    sub: 'No middleman agency. You talk directly with who builds it.',
    role: 'Computer Scientist · Founder',
    bio1: 'Computer scientist with a background in critical industrial automation. I build software and AI agents that solve the right problem: generating revenue.',
    bio2: 'Donadão Labs is the operation I run: sixteen products live, three in progress, and current focus on AI agents for businesses already earning, but still operating on WhatsApp.',
  },
  faq: {
    title: 'Questions that always come up.',
    items: [
      {
        q: 'Do I need to know exactly what I want?',
        a: 'No. The 30-minute diagnosis is for that. You arrive with the problem, leave with a plan: scope, timeline and what makes sense to build first.',
      },
      {
        q: 'How long does it take?',
        a: 'Simple landing: 2 to 3 weeks. E-commerce or internal dashboard: 4 to 6 weeks. AI agent layer: depends on volume, but typically 2 to 4 weeks on top of something already live.',
      },
      {
        q: 'Do you maintain the system afterwards?',
        a: 'Yes. Maintenance means a one-off fix or a small update you ask for. The warranty runs for 30 days after delivery, and in that period it costs nothing. After that, it is billed separately, only when you ask. A monthly fee is something else: it is paying to use the system. Some systems have one, others do not, and the proposal says which applies to you.',
      },
      {
        q: 'What if I want to touch the code myself?',
        a: 'It’s all yours. Repo, infra, provider accounts, everything delivered in your name. No lock-in, no hidden proprietary CMS.',
      },
      {
        q: 'How much does it cost?',
        a: 'Depends on scope. Websites start at €990 and custom systems at €7,490. The diagnosis already gives you the range for your case, no obligation to proceed.',
      },
    ],
  },
  cta: {
    headline: 'Ready to',
    headlineEm: 'ship?',
    sub: 'Tell us what needs to run. In 30 minutes you get diagnosis + a real implementation plan.',
    button: 'Book a diagnosis',
    orPrefix: 'or',
    whatsapp: 'Message on WhatsApp',
  },
  agent: {
    label: '◆ diagnosis agent',
    labelGated: '◆ diagnosis agent · free run used',
    placeholder: 'describe your business problem in 1 sentence',
    placeholderDisabled: 'leave your contact below to continue',
    inputAria: 'Describe your business problem in one sentence',
    btnLabel: 'run diagnosis',
    btnLoading: 'running…',
    analyzing: 'analyzing',
    examples: [
      'i run a barbershop with 3 chairs and track everything in a notebook',
      'i manage two buildings and repair requests come in over WhatsApp',
      'i have a shopify e-commerce and want to automate post-purchase',
      'i want a landing page that captures leads straight into CRM',
    ],
    exampleAriaTemplate:
      'Fill input with example: {example}. You still need to click run diagnosis to submit.',
    leadForm: {
      eyebrow: 'next step',
      title: 'Want me to look at your case?',
      sub: 'Leave your name and WhatsApp. I’ll read what you wrote and message you within 24h.',
      nameLabel: 'Name',
      whatsappLabel: 'WhatsApp with country code',
      whatsappPlaceholder: '+1 212 555 0123',
      emailLabel: 'Email (optional)',
      emailPlaceholder: 'you@email.com',
      cta: 'Message me',
      ctaLoading: 'sending…',
      success: '✓ Got it. I’ll read it and message you within 24h.',
      errorWhatsapp: 'Check the WhatsApp number: start with + and your country code.',
      errorFields: 'Check your name and email.',
      errorSend: 'I couldn’t send your contact. Try again or message me directly.',
      waFallback: 'Hi Vinicius. This is {nome}. I ran the diagnosis on the site: "{pergunta}"',
      altQuestion: 'Rather book a time now?',
      altButton: 'Book a diagnosis →',
    },
    blockedMessage:
      'To run it again, leave your name and WhatsApp and I’ll message you within 24h. If you’d rather pick a time, book it below.',
    blockedNetworkMessage:
      'The free diagnoses for this network were already used today. On shared networks (mobile carrier, office), many people share the same IP. Leave your name and WhatsApp to unlock yours, and I’ll message you within 24h.',
    dailyCap: {
      eyebrow: 'daily cap reached',
      message:
        'The agent already ran 100 diagnoses today (daily cap to guarantee answer quality). You came close to the limit, so let’s talk directly. Book a 30min call with me, no commitment.',
      button: 'Book a human diagnosis →',
    },
    rateLimit: {
      eyebrow: 'hold on a sec',
      message:
        'Easy, only 1 question every 10 seconds per visitor. Try again in a moment.',
      altQuestion: 'Or prefer to talk directly?',
      altButton: 'Book a diagnosis →',
    },
    errorOffline:
      'ERROR: agent offline. Try again in a few seconds or book directly on cal.com.',
    privacy:
      'By using the agent, you agree that your question, IP and the contact details you provide (name, WhatsApp and email) are used for contact and service improvement. Per LGPD.',
    result: {
      youSaid: 'you said',
      routeNames: {
        ops: 'Ops',
        site: 'Website',
        crm: 'CRM',
        erp: 'Custom ERP',
        kanban: 'Kanban',
        automacao: 'AI automation',
        sob_medida: 'Custom project',
      },
      alsoFits: 'This could also fit:',
      tableEvery: 'In every business',
      tableYours: 'In yours',
      nucleos: {
        cadastro: 'Records',
        pedido: 'Order',
        execucao: 'Work',
        dinheiro: 'Money',
        retorno: 'Follow-up',
      },
      ctaOps: 'See how it fits your business',
      ctaSchedule: 'Book a diagnosis',
      ctaWhatsapp: 'Message on WhatsApp',
      answerWhatsapp: 'Answer on WhatsApp',
      cashNote: 'Ops works alongside your point of sale, not in place of it.',
      waOps: 'Hi Vinicius. I ran the diagnosis on the site. My business is {setor} and I want to see Ops.',
      waOpsNoSector: 'Hi Vinicius. I ran the diagnosis on the site and I want to see Ops.',
      waOther:
        'Hi Vinicius. I ran the diagnosis on the site and the result was {rota}. Can we talk?',
      waQuestion: 'Hi Vinicius. I ran the diagnosis on the site and it asked me: "{pergunta}"',
    },
  },
  ship: {
    ariaLabel: 'What does ship mean? Click to read the definition.',
    eyebrow: '* ship · /ʃɪp/ · verb',
    bold: 'To actually deliver.',
    rest: 'Software live, working, generating sales. Not a demo, not a promise, not a project stuck in the middle.',
    short: {
      eyebrow: '* ship · /ʃɪp/',
      bold: 'To actually deliver.',
      rest: 'Software live, generating sales.',
    },
  },
  footer: {
    rights: '© 2026 donadão/labs · donadaolabs.com',
    privacy: 'Privacy Policy',
    games: 'Games',
    whatsapp: 'WhatsApp',
  },
  whatsappMessage: 'Hi Vinicius. I came from the Donadão Labs site and I want to talk about a project.',
  opsStrip: {
    eyebrow: 'Product',
    title: 'Donadão Ops',
    body: 'Orders, work, money and follow-up in one system. For auto shops, barbershops, neighborhood stores and anyone else running the day on spreadsheets.',
    link: 'Meet Ops',
  },
  ops: {
    meta: {
      title: 'Donadão Ops',
      description:
        'For businesses running the day on spreadsheets, notebooks and WhatsApp. Orders, work, money and follow-up in one system, adapted to your business.',
    },
    hero: {
      eyebrow: 'Donadão Ops',
      title: 'The system for your business, the way you already work.',
      sub: 'For anyone running the day on spreadsheets, notebooks and WhatsApp. Ops puts it all in one place and answers three questions that today depend on your memory.',
      ctaWhatsapp: 'Message on WhatsApp',
      ctaDemo: 'See the demo',
    },
    questions: [
      {
        q: 'What is in progress right now?',
        a: 'Every order with an owner, a stage and a deadline, on one screen.',
      },
      {
        q: 'How much was really left this month?',
        a: 'After costs, card machine fees and fixed bills.',
      },
      {
        q: 'Who should I be calling back?',
        a: 'Follow-ups coming due, quotes gone quiet, unpaid tabs.',
      },
    ],
    selector: {
      title: 'What is your business?',
      tableEvery: 'In every business',
      hint: 'Did not find yours? Describe your business in the diagnosis and see how Ops looks for you.',
      hintLink: 'Go to the diagnosis',
      sectors: {
        oficina: {
          label: 'Auto shop',
          rows: {
            cadastro: 'Customer and plate',
            pedido: 'Quote',
            execucao: 'Work order in the yard',
            dinheiro: 'Card machine and tabs',
            retorno: 'Service coming due',
          },
        },
        barbearia: {
          label: 'Barbershop and salon',
          rows: {
            cadastro: 'Customer and preference',
            pedido: 'Appointment',
            execucao: 'Chair queue',
            dinheiro: 'Commission per professional',
            retorno: 'Customer gone for 30 days',
          },
        },
        comercio: {
          label: 'Neighborhood store',
          rows: {
            cadastro: 'Customer and supplier',
            pedido: 'Order',
            execucao: 'Picking and delivery',
            dinheiro: 'Tabs and bills to pay',
            retorno: 'Recurring order',
          },
        },
        servico: {
          label: 'Service provider',
          rows: {
            cadastro: 'Customer and address',
            pedido: 'Service request',
            execucao: 'Work order',
            dinheiro: 'Payments and bills',
            retorno: 'Periodic maintenance',
          },
        },
      },
    },
    beforeAfter: {
      title: 'Before and after.',
      beforeLabel: 'Before',
      afterLabel: 'After',
      before: [
        'A separate spreadsheet for each month',
        'Notes on paper at the counter',
        'The schedule kept in your head',
        'Costs nobody writes down',
        'Month end without knowing the margin',
      ],
      after: [
        'An order becomes work without retyping',
        'The customer approves through a WhatsApp link',
        'Payments add up on their own, card fees included',
        'The week’s schedule on one screen',
        'The follow-up reminder comes out ready',
      ],
    },
    example: {
      eyebrow: 'Example',
      title: 'How it looks in an auto shop.',
      body: 'Picture an auto shop that already has a site and WhatsApp bringing in work. What is missing is the rest: quotes, parts, labor and payments live in monthly spreadsheets and in the owner’s head. With Ops, customers and vehicles come in from the old spreadsheet, and the printed sheet looks the same as before. The shop’s customer does not even notice the switch.',
      note: 'Illustrative example, with no client data.',
    },
    included: {
      title: 'What is included.',
      items: [
        'Records for customers, items and suppliers',
        'Import of your current spreadsheet, with a review queue',
        'Order or quote with a PDF in your own layout',
        'Customer approval by link, with date and time',
        'Work board by stage',
        'Payments by method, with fees, and tab tracking',
        'Monthly bills and net profit',
        'Owner reports: revenue, margin, conversion, average ticket',
        'Schedule for drop-off, delivery and follow-up',
        'Follow-up reminders with a ready WhatsApp message',
        'Two access levels: the owner sees everything, staff do not see cost or margin',
        'Setup, launch and training with your team',
      ],
      addonsTitle: 'Add-ons, quoted separately',
      addons: [
        'Automatic WhatsApp sending',
        'Online booking by your own customers',
        'Electronic invoicing',
        'Typing in old history',
        'AI entry: you write freely and it becomes order items',
        'Install as an app, on phone and computer',
      ],
    },
    editions: {
      title: 'Two editions.',
      essencial: {
        name: 'Essential',
        body: 'Records, orders, work, schedule and follow-up.',
        forWhom: 'For those who want to get off paper first.',
      },
      completo: {
        name: 'Complete',
        body: 'Everything in Essential, plus finances and owner reports.',
        forWhom: 'For those who want to know what is left each month.',
        badge: 'most chosen',
      },
      from: 'From',
      onRequest: 'On request',
      payment:
        'A down payment plus monthly installments. The system goes live on the agreed date, without waiting for the last payment. No mandatory monthly fee: once the 30-day warranty is over, adjustments and new features are billed by the hour, only when you ask.',
      anchorRange:
        'A system like this built from scratch usually costs between {min} and {max}. Ops starts from a ready base and adapts it to your business.',
      anchorFrom:
        'A system like this built from scratch usually starts at {min}. Ops starts from a ready base and adapts it to your business.',
    },
    faq: {
      title: 'Questions about Ops.',
      items: [
        {
          q: 'Do I need to change the way I work?',
          a: 'No. The screens follow the order you already use, and the printed sheet comes out in your own layout.',
        },
        {
          q: 'What about the data I already have in a spreadsheet?',
          a: 'It goes into the system during setup. Anything duplicated or incomplete lands in a queue for you to review.',
        },
        {
          q: 'Is there a monthly fee?',
          a: 'There is no mandatory monthly fee. You pay for the system and it is yours. The warranty runs for 30 days after delivery, and in that period adjustments cost nothing. After that, maintenance and improvements are billed by the hour, with an estimate approved beforehand.',
        },
        {
          q: 'Does it replace my point of sale or issue receipts?',
          a: 'No. Ops works alongside the point of sale you already have. It handles orders, work, tabs, bills and margin. Electronic invoicing can be added as an extra.',
        },
        {
          q: 'Does it work on a phone?',
          a: 'It works in the browser, on phone and computer. Installing it as an app can be added as an extra.',
        },
        {
          q: 'Where is my data kept?',
          a: 'In accounts under your name. If you ever want to leave, you take everything with you.',
        },
        {
          q: 'My business is not on the list. Does it fit?',
          a: 'If you serve, deliver and charge, probably yes. Describe it in the diagnosis or message on WhatsApp.',
        },
        {
          q: 'How long does it take?',
          a: '5 to 6 weeks, with a demo at each stage.',
        },
      ],
    },
    cta: {
      text: 'Tell me what your day looks like. In 15 minutes I will show you how Ops fits your business.',
      whatsapp: 'Message on WhatsApp',
      schedule: 'Book a call',
    },
    waMessage: 'Hi Vinicius. I saw Donadão Ops on the site. My business is {setor} and I want to see how it would look.',
  },
  notFound: {
    badge: '404 · Not found',
    title: 'This page',
    titleEm: 'didn’t ship.',
    body: 'The address you were looking for doesn’t exist or it was moved. No drama, head back home and keep going.',
    ctaHome: 'Back to home',
    ctaCases: 'See the cases',
  },
  consent: {
    message:
      'We use cookies to understand site usage and improve experience. Per LGPD/GDPR.',
    accept: 'Accept',
    reject: 'Decline',
  },
  privacy: {
    title: 'Privacy Policy',
    controller: 'Controller: Donadão Labs · contato@donadaolabs.com',
    updated: 'Last updated: January 2027',
    sections: [
      {
        title: 'Data we collect',
        body: 'We collect navigation data via Google Analytics 4 (GA4), only after your consent, and aggregated usage and performance metrics via Vercel (no cookies, without identifying you personally). If you use the diagnostic agent, we process the question you send, your IP address, your browser identifier (user-agent) and, when you provide them, your name, WhatsApp and email, to generate the answer, follow up and improve the service. When we run campaigns, we may use advertising cookies (Google Ads) to measure conversions and for remarketing, also only with your consent. We do not collect sensitive personal data.',
      },
      {
        title: 'Legal basis (LGPD / GDPR)',
        body: 'We process your data based on CONSENT (Art. 7, I of the LGPD · Art. 6(1)(a) of the GDPR): analytics (GA4), advertising/remarketing cookies and use of the diagnostic agent only happen after you accept. Contact data sent to the agent may also be processed to take steps at your request prior to entering into a contract. You can revoke consent at any time.',
      },
      {
        title: 'Cookies, consent and advertising',
        body: 'We use Consent Mode v2: by default, analytics (analytics_storage) and advertising (ad_storage, ad_user_data, ad_personalization) are DISABLED (denied). Nothing is stored until you accept the banner. Advertising cookies (Google Ads) are only activated after acceptance and are used to measure conversions and for remarketing. Vercel metrics are aggregated and use no cookies. You can decline or revoke at any time by clearing the site data in your browser.',
      },
      {
        title: 'Sharing and international transfer',
        body: 'We do not sell your data. To run the site, we rely on providers that may process data on servers outside Brazil/the EU (e.g. the United States): Google (GA4 and Google Ads), Vercel (hosting and usage metrics), Anthropic (the artificial intelligence provider that processes the questions sent to the diagnostic agent to generate the answer) and Resend (sending the new-contact notification emails). These transfers occur under recognised safeguards (Standard Contractual Clauses and the EU-US Data Privacy Framework). We do not share your data with third parties beyond the providers necessary to run the service.',
      },
      {
        title: 'Retention',
        body: 'GA4 analytics data follows the retention period configured on the property (currently 14 months). The questions and contact data sent to the agent are not stored in a database of our own: they reach us through the new-contact notifications (email in our Google Workspace inbox), where they are retained for up to 24 months after the last contact, unless you request deletion sooner. After these periods, data is anonymised or deleted.',
      },
      {
        title: 'Your rights',
        body: 'You can access, correct, port and delete your data, as well as revoke consent. Visitors in the European Union have the equivalent GDPR rights, including objection and restriction of processing. To exercise them, write to the Data Protection Officer (DPO), Vinicius Donadão, at contato@donadaolabs.com. We reply within the legal timeframe. You may also lodge a complaint with the competent authority: ANPD (Brazil) or CNPD (Portugal).',
      },
    ],
    legalNote:
      'Informational document, compliant with the LGPD and GDPR. It will be reviewed as the operation evolves; for questions about data processing, contact the DPO at contato@donadaolabs.com.',
  },
  brand: {
    topPill: '001 · Brand Book',
    revLine: 'REV-0.2 · 2026-05-29',
    title: 'Brand Book.',
    description:
      'Foundation, verbal system, visual identity, channels and activation of Donadão Labs in a single piece. 24 pages.',
    downloadBtn: 'Download PDF',
    viewBtn: 'View in browser',
    previewTitle: 'Donadão Labs Brand Book · preview (rev-0.2)',
    previewFallback: "Preview didn't load?",
    previewFallbackLink: 'Download the PDF (1.3 MB · 24 pages)',
    langSwitch: 'PT',
    cards: {
      archetypeLabel: 'Archetype',
      archetypeValue: 'Pragmatic Builder',
      sloganLabel: 'Bilingual tagline',
      layersLabel: '3 Layers',
      layersValue: 'Person · Lab · Products',
    },
  },
};
