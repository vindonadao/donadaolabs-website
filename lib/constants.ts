/**
 * Donadão Labs — Site constants (rev-2.0 · dataviz)
 * Source of truth for all copy, numbers, links and editable site data.
 * Edit values here, no need to touch component files.
 */

export const SITE = {
  name: 'Donadão Labs',
  tagline: 'AI software that actually ships.',
  taglineEm: 'actually ships.',
  description:
    'Lab AI-first que constrói software e AI agents para negócios que precisam crescer. Do diagnóstico ao deploy, com infraestrutura que escala.',
  url: 'https://donadaolabs.com',
  email: 'contato@donadaolabs.com',
} as const;

export const LINKS = {
  cal: 'https://cal.com/donadaolabs/diagnostico',
  linkedin: 'https://www.linkedin.com/in/vindonadao/',
  github: 'https://github.com/vindonadao',
  instagram: 'https://instagram.com/donadaolabs',
} as const;

export const NAV_LINKS = [
  { label: 'Abordagem', href: '#abordagem' },
  { label: 'Cases', href: '#cases' },
  { label: 'Founder', href: '#founder' },
  { label: 'Changelog', href: '#changelog' },
  { label: 'FAQ', href: '#faq' },
] as const;

// Status pill shown at top-right of the nav. Update when slots change.
export const HEADER = {
  status: 'live · operando · 3 slots dez/26',
} as const;

export interface Metric {
  label: string;
  value: string;
  sub: string;
  /** Quando presente, o MetricCard é renderizado como <a> clicável (target external auto-detectado) */
  href?: string;
}

/**
 * Métricas declarativas exibidas na faixa Metrics.
 * "Produtos no ar" usa PRODUCTS_LIVE_COUNT (abaixo) — contagem manual do software
 * realmente rodando, que NÃO cabe em CASES.length (inclui produtos próprios e
 * sistemas internos que não são cases de cliente).
 */
export const METRICS: readonly Metric[] = [
  { label: 'Em construção', value: '03', sub: 'no laboratório' },
  { label: 'Próximo slot',  value: '03', sub: 'vagas abertas · agendar →', href: 'https://cal.com/donadaolabs/diagnostico' },
  { label: 'Zero quedas',   value: '0',  sub: 'incidentes em 2026' },
] as const;

/**
 * "Produtos no ar" — total de software real rodando, contado à mão.
 * Composição (2026-09-10) = 16:
 *  - 10 de cliente: Gabriel Nabi, Diskat Presentes, Diskat Ops (interno),
 *    Cali Garage, A Vegana, Quituteria da Fafá, Starck Representações,
 *    Evogest, Prazer Ardente, Cali Garage Ops (interno do mesmo cliente)
 *  - 6 produtos próprios: PregApp, ZONA75, Naipe, Pixel FC, Donadão Labs OPS
 *    (interno), Agenharia (painel interno)
 * CONTAGEM E VITRINE SÃO COISAS DIFERENTES. A contagem mede entrega feita e
 * rodando; a vitrine é escolha de posicionamento. Por isso o Gabriel Nabi
 * conta aqui mas NÃO tem case (o cliente assumiu o site, quebrou partes dele
 * e tirou a assinatura da Donadão Labs — rev-2.20.1), e Evogest, Prazer
 * Ardente contam sem virar case nem logo. O Cali Garage Ops tem card
 * próprio desde 31/12/2026, no mesmo molde do Diskat Ops (pedido do Vinicius):
 * interno, sem mostrar nada do cliente, e o clique abre a página do Donadão
 * Ops no setor oficina.
 * O próprio donadaolabs.com NÃO se conta.
 * Ao ligar/desligar algo do ar, ajuste este número e a bio do founder juntos
 * (a bio vive em lib/i18n/pt.ts e en.ts, não aqui).
 * "Em construção" (3 desde 2026-11-17, informado pelo Vinicius) vive em METRICS acima — os projetos em criação NÃO são
 * nomeados no site (decisão do Vinicius). Segue em 4 em 2026-09-09: Evogest e
 * Prazer Ardente saíram para "no ar", e outros dois entraram no lugar, entre
 * eles a landing de encomendas de Portimão (serve pela URL da Vercel, mas
 * ainda sem domínio próprio e sem o conteúdo real da cliente). O RAG
 * documental saiu da conta ao ser concluído: repositório público com demo
 * gravada, sem endpoint em produção, então não entra em "no ar" nem em
 * "em construção".
 */
export const PRODUCTS_LIVE_COUNT = 16;

export interface ClientLogo {
  name: string;
  src: string;
  alt: string;
  url?: string;
  maxWidth?: string;
}

export const CLIENT_LOGOS: readonly ClientLogo[] = [
  {
    name: 'Diskat Presentes',
    src: '/clients/diskat-presentes.png',
    alt: 'Diskat Presentes Criativos',
    url: 'https://diskatpresentes.com.br',
  },
  {
    name: 'Diskat Ops',
    src: '/clients/diskat-ops.png',
    alt: 'Diskat Ops — Relíquia Nerd · Controle Interno',
    maxWidth: '320px',
  },
  {
    name: 'Cali Garage',
    src: '/clients/cali-garage.png',
    alt: 'Cali Garage — Reparos Automotivos',
    url: 'https://caligarage.com.br',
  },
] as const;

export interface Service {
  id: string;
  num: string;
  techLabel: string;
  accessibleTitle: string;
  accessibleBody: string;
  technicalTitle: string;
  technicalBody: string;
  bullets: readonly string[];
}

export const SERVICES: readonly Service[] = [
  {
    id: 'build',
    num: '01',
    techLabel: 'Apps from scratch · Legacy rescue',
    accessibleTitle: 'Software sob medida',
    accessibleBody:
      'Aquele site, sistema ou app que seu negócio precisa, feito do zero pra você — ou consertando algo que parou de funcionar.',
    technicalTitle: 'Apps from scratch',
    technicalBody:
      'Construa apps from scratch ou faça legacy rescue de sistemas que pararam de escalar. Full-stack pragmático, sem stack frankenstein.',
    bullets: ['Full-stack pragmático', 'Sem stack frankenstein', 'Deploy em 2–6 semanas'],
  },
  {
    id: 'systems',
    num: '02',
    techLabel: 'CRM · SaaS interno',
    accessibleTitle: 'Sistemas de gestão',
    accessibleBody:
      'Um painel pra acompanhar vendas, estoque, equipe e clientes em um lugar só — sem mil planilhas espalhadas.',
    technicalTitle: 'CRM & SaaS',
    technicalBody:
      'CRM, painel interno e SaaS multi-tenant. Queries em ms, dashboards reais, observabilidade quando importa.',
    bullets: ['Multi-tenant', 'Queries em ms', 'Dashboards reais'],
  },
  {
    id: 'automate',
    num: '03',
    techLabel: 'AI agents · WhatsApp · E-mail',
    accessibleTitle: 'Automação com AI',
    accessibleBody:
      'Um “robô” que atende seu cliente no WhatsApp, faz follow-up e qualifica lead — 24h por dia, sem você precisar estar lá.',
    technicalTitle: 'AI agents',
    technicalBody:
      'AI agents em cima do software existente. Guardrails, observabilidade e custo controlado por conversa.',
    bullets: ['Guardrails e logs', 'Observabilidade', 'Custo controlado'],
  },
  {
    id: 'infra',
    num: '04',
    techLabel: 'Bundled · Não vendido separado',
    accessibleTitle: 'Infra & deploy',
    accessibleBody:
      'Aquela parte chata por trás: domínio, servidor, atualizações de segurança. A gente cuida. Você só vê rodando.',
    technicalTitle: 'Full setup',
    technicalBody:
      'Domínio, DNS, CI/CD, SSL e monitoramento bundled em todo projeto. SLA com resposta < 4h úteis.',
    bullets: ['SLA monitorado', 'Backups diários', 'Resposta < 4h úteis'],
  },
] as const;

export interface Pillar {
  num: string;
  day: string;
  label: string;
  title: string;
  body: string;
}

export const PILLARS: readonly Pillar[] = [
  {
    num: '01',
    day: 'Dia 0–3',
    label: 'Diagnose',
    title: 'Entender o problema comercial',
    body: 'Antes de uma linha de código: onde sua receita escapa, que processo você roda no braço e o que tecnologia pode mover de fato.',
  },
  {
    num: '02',
    day: 'Dia 3–21',
    label: 'Build',
    title: 'Software que ships',
    body: 'Engenharia full-stack pragmática. Sem stack frankenstein, sem promessas. O que sobe em produção, escala.',
  },
  {
    num: '03',
    day: 'Dia 21+',
    label: 'Automate',
    title: 'Camada de AI agents',
    body: 'Em cima do software, agents que automatizam operação: atendimento, follow-up, gestão. AI que tira trabalho chato da sua mesa.',
  },
] as const;

export type CaseShape = 'aperture' | 'layers' | 'grid' | 'hex';
export type CaseStyle = 'serif' | 'sans-bold' | 'sans-condensed' | 'mono';

export interface Case {
  num: string;
  client: string;
  kind: string;
  meta: string;
  title: string;
  desc: string;
  metric: string;
  /** URL pública do case, ou `null` quando é sistema interno (sem demo pública) */
  href: string | null;
  /** Quando `true`, renderiza com selo "◆ interno" (roxo) e sem affordance de clique */
  internal?: boolean;
  /**
   * Para card de Ops (interno, sem link público do sistema do cliente): quando
   * presente, o clique no card abre a página do Donadão Ops já nesse setor
   * (`/[lang]/ops?setor=...`), que mostra como o produto funciona num negócio
   * daquele tipo. Não é demo nem tela do cliente.
   */
  opsSetor?: 'oficina' | 'barbearia' | 'comercio' | 'servico';
  stack: readonly string[];
  logo: {
    image: string | null;
    /**
     * Selo escrito ao lado do logo (ex.: "ops"). Serve pra diferenciar, na
     * nossa vitrine, o sistema interno de um cliente que não tem arte própria
     * pra ele: usa o logo do cliente e acrescenta o selo. Não é marca do cliente.
     */
    tag?: string;
    shape: CaseShape;
    display: string;
    style: CaseStyle;
  };
}

export const CASES: readonly Case[] = [
  {
    num: '01',
    client: 'Diskat Presentes',
    kind: 'E-commerce · Impressão 3D',
    meta: 'E-commerce · Impressão 3D',
    title: 'E-commerce de impressão 3D',
    desc: 'Loja completa com checkout otimizado e painel de gestão para venda de produtos impressos em 3D. UX premium em categoria commoditizada.',
    metric: 'Checkout < 90s',
    href: 'https://diskatpresentes.com.br',
    stack: ['React', 'Vite', 'Supabase', 'Tailwind'],
    logo: {
      image: '/clients/diskat-presentes.png',
      shape: 'layers',
      display: 'DISKAT presentes',
      style: 'sans-bold',
    },
  },
  {
    num: '02',
    client: 'Diskat Ops',
    kind: 'CRM interno · SaaS',
    meta: 'CRM interno · SaaS',
    title: 'Painel de operação interna',
    desc: 'Sistema interno do cliente, sem demo pública. Painel enxuto com os pedidos em kanban, os clientes e o catálogo de produtos, sem cair no excesso de um ERP caro.',
    metric: 'Pedidos, clientes e catálogo num lugar só',
    href: null,
    internal: true,
    opsSetor: 'comercio',
    stack: ['React', 'Supabase', 'Vercel'],
    logo: {
      image: '/clients/diskat-ops.png',
      shape: 'grid',
      display: 'diskat/ops',
      style: 'mono',
    },
  },
  {
    num: '03',
    client: 'Cali Garage',
    kind: 'Landing page · Manutenção veicular',
    meta: 'Landing page · Manutenção veicular',
    title: 'Site institucional para oficina',
    desc: 'Landing de apresentação dos serviços, captação de contato e canal direto com o cliente. Site real para um negócio que vive offline.',
    metric: '↑ orçamentos via web',
    href: 'https://caligarage.com.br',
    stack: ['Next.js', 'TypeScript', 'Tailwind', 'Vercel'],
    logo: {
      image: '/clients/cali-garage.png',
      shape: 'hex',
      display: 'CALI GARAGE',
      style: 'sans-condensed',
    },
  },
  {
    num: '04',
    client: 'Cali Garage Ops',
    kind: 'Sistema interno · Oficina',
    meta: 'Sistema interno · Oficina',
    title: 'Ops de gestão da oficina',
    desc: 'Sistema interno do cliente, sem demo pública. O Donadão Ops na gestão do dia a dia da oficina, com as ordens de serviço, os clientes e os veículos no mesmo lugar.',
    metric: 'Ordens de serviço, clientes e veículos num lugar só',
    href: null,
    internal: true,
    opsSetor: 'oficina',
    stack: ['Next.js', 'Supabase', 'Tailwind', 'Vercel'],
    logo: {
      image: '/clients/cali-garage.png',
      tag: 'ops',
      shape: 'grid',
      display: 'cali garage/ops',
      style: 'mono',
    },
  },
  {
    num: '05',
    client: 'A Vegana',
    kind: 'Blog editorial · Vegano',
    meta: 'Blog editorial · Vegano',
    title: 'Blog editorial com newsletter própria',
    desc: 'Blog de conteúdo vegano em MDX, com categorias, receitas com SEO estruturado e newsletter própria. Domínio no ar, publicando toda semana.',
    metric: '28 posts no ar',
    href: 'https://avegana.com.br',
    stack: ['Next.js', 'MDX', 'Brevo', 'Vercel'],
    logo: {
      image: '/clients/a-vegana.png',
      shape: 'aperture',
      display: 'a vegana',
      style: 'serif',
    },
  },
  {
    num: '06',
    client: 'Quituteria da Fafá',
    kind: 'E-commerce · Checkout WhatsApp',
    meta: 'E-commerce · Checkout WhatsApp',
    title: 'Loja de quitutes com pedido no WhatsApp',
    desc: 'Catálogo de doces e salgados caseiros com carrinho e fechamento de pedido direto no WhatsApp. Domínio próprio no ar.',
    metric: 'Pedido direto no WhatsApp',
    href: 'https://quituteriadafafa.com.br',
    stack: ['Next.js', 'TypeScript', 'Vercel'],
    logo: {
      image: '/clients/quituteria-da-fafa.png',
      shape: 'layers',
      display: 'quituteria',
      style: 'sans-bold',
    },
  },
  {
    num: '07',
    client: 'Starck Representações',
    kind: 'Catálogo B2B · Representação comercial',
    meta: 'Catálogo B2B · Representação comercial',
    title: 'Catálogo B2B com orçamento no WhatsApp',
    desc: 'Site institucional + catálogo B2B de embalagens e descartáveis, com montagem de orçamento que fecha direto no WhatsApp. Vitrine das representadas e captação dos dois lados: comprador e fabricante.',
    metric: 'Orçamento direto no WhatsApp',
    href: 'https://starckrepresentacoes.com.br',
    stack: ['Next.js', 'Supabase', 'Resend', 'Vercel'],
    logo: {
      image: '/clients/starck-2.png',
      shape: 'hex',
      display: 'STARCK',
      style: 'sans-condensed',
    },
  },
] as const;

/**
 * Produtos próprios do Lab (fonte única).
 *
 * Duas trilhas:
 *  - `product`    → produto próprio com peso de case (ex.: PregApp). Card cheio, roxo.
 *  - `playground` → demos de engenharia usáveis (jogos). Faixa compacta, badge ◆.
 *
 * Campos NEUTROS (slug, name, tier, url, status, stack) vivem aqui; os textos
 * traduzíveis (tag, title, body) ficam em `dict.products.items`, casados por
 * índice — mesmo padrão de CASES/CHANGELOG. ORIGEM entra aqui ao lançar
 * (`tier: 'product'`, `status: 'building'`) sem refactor.
 *
 * O footer deriva os jogos daqui (`tier === 'playground'`) — os backlinks
 * site-wide para os domínios próprios (SEO) continuam saindo de uma fonte só.
 */
export type ProductTier = 'product' | 'playground';

export interface Product {
  slug: string;
  /** Nome próprio — não traduz. */
  name: string;
  tier: ProductTier;
  url: string;
  status: 'live' | 'building';
  stack?: readonly string[];
  /** Símbolo da marca (PNG transparente) exibido no lockup do card, quando houver. */
  logo?: string;
  /** Screenshot do produto/jogo (16:9) exibido no topo do card — a "fotografia". */
  shot?: string;
}

export const PRODUCTS: readonly Product[] = [
  {
    slug: 'pregapp',
    name: 'PregApp',
    tier: 'product',
    url: 'https://pregapp.com.br',
    status: 'live',
    stack: ['Next.js', 'Postgres', 'Supabase', 'Resend'],
    logo: '/products/pregapp.png',
    shot: '/products/pregapp-shot.png',
  },
  {
    slug: 'zona75',
    name: 'ZONA75',
    tier: 'playground',
    url: 'https://zona75.com',
    status: 'live',
    stack: ['Next.js', 'Supabase'],
    shot: '/products/zona75.png',
  },
  {
    slug: 'naipe',
    name: 'Naipe',
    tier: 'playground',
    url: 'https://naipe.donadaolabs.com',
    status: 'live',
    stack: ['HTML', 'Supabase'],
    shot: '/products/naipe.png',
  },
  {
    slug: 'pixelfc',
    name: 'Pixel FC',
    tier: 'playground',
    url: 'https://pixelfc.donadaolabs.com',
    status: 'live',
    stack: ['HTML', 'Canvas', 'Supabase'],
    shot: '/products/pixelfc.png',
  },
] as const;

/** Jogos do Lab, derivados de PRODUCTS — usados como backlinks no footer. */
export const PLAYGROUND_PRODUCTS: readonly Product[] = PRODUCTS.filter(
  (p) => p.tier === 'playground',
);

export interface StackChip {
  label: string;
}

/**
 * Stack em produção. Cada chip precisa ter lastro em trabalho real — é vitrine,
 * não lista de desejos. Conferido em 2026-08-15: Supabase em 16 repos, Python
 * no Fonte (FastAPI + LangChain) e nos pipelines da casa, Anthropic em 3,
 * OpenAI nos embeddings do Fonte, Cloudflare no DNS do PregApp e do ZONA75.
 * Stripe confirmado pelo Vinicius (cobrança de cliente; não aparece nos repos
 * de ~/projetos, que hoje resolvem pagamento por PIX e WhatsApp).
 */
export const STACK_CHIPS: readonly StackChip[] = [
  { label: 'Next.js' },
  { label: 'TypeScript' },
  { label: 'Python' },
  { label: 'Postgres' },
  { label: 'Supabase' },
  { label: 'Stripe' },
  { label: 'Anthropic' },
  { label: 'OpenAI' },
  { label: 'Vercel' },
  { label: 'Cloudflare' },
] as const;

export interface ChangelogEntry {
  date: string;
  tag: 'shipped' | 'agent' | 'infra' | 'rfc' | 'hotfix';
  /** Tag git real da entrega no repo do projeto (ex.: rev-0.68). Exibida na linha. */
  rev: string;
  text: string;
}

export const CHANGELOG: readonly ChangelogEntry[] = [
  { date: '2026-12-20', tag: 'agent',   rev: 'rev-2.23.1', text: 'Site · o agente de diagnóstico segue respondendo quando um serviço de fora falha.' },
  { date: '2026-12-20', tag: 'shipped', rev: 'rev-2.23.0', text: 'Site · página do Donadão Ops no ar, com o agente indicando o caminho pra cada negócio.' },
  { date: '2026-11-28', tag: 'shipped', rev: 'rev-0.69', text: 'Starck · terceira leva de artes novas nas galerias das marcas.' },
  { date: '2026-11-10', tag: 'shipped', rev: 'rev-0.68', text: 'Starck · artes novas no catálogo das marcas representadas.' },
  { date: '2026-11-10', tag: 'infra',   rev: 'rev-4.5',  text: 'OPS · o painel interno responde ao clique na hora.' },
  { date: '2026-10-15', tag: 'hotfix',  rev: 'rev-0.34', text: 'PregApp · Next.js atualizado com as correções de segurança.' },
  { date: '2026-10-12', tag: 'shipped', rev: 'rev-0.33', text: 'PregApp · captação do PNCP mais resistente e desfecho da licitação no painel.' },
  { date: '2026-10-02', tag: 'shipped', rev: 'rev-0.13', text: 'Cali Garage · fotos reais da oficina no site.' },
  { date: '2026-09-23', tag: 'shipped', rev: 'rev-4.4',  text: 'OPS · o painel interno passa a caber no celular.' },
] as const;

export interface FAQEntry {
  q: string;
  a: string;
}

export const FAQ: readonly FAQEntry[] = [
  {
    q: 'Preciso saber exatamente o que quero?',
    a: 'Não. O diagnóstico de 30 minutos serve pra isso. Você chega com o problema, sai com um plano com escopo, prazo e o que faz sentido construir primeiro.',
  },
  {
    q: 'Quanto tempo demora?',
    a: 'Landing simples: 2–3 semanas. E-commerce ou painel interno: 4–6 semanas. AI agent layer: depende do volume, mas tipicamente 2–4 semanas em cima de algo já no ar.',
  },
  {
    q: 'Vocês mantêm o sistema depois?',
    a: 'Sim. Todo projeto entra em retainer leve pós-deploy: monitoramento, atualizações de segurança, bug fixes. Evolução de produto entra como sprint separado.',
  },
  {
    q: 'E se eu quiser mexer eu mesmo no código?',
    a: 'Tudo seu. Repositório, infra, contas de provider — tudo entregue no seu nome. Sem lock-in, sem CMS proprietário escondido.',
  },
  {
    q: 'Quanto custa?',
    a: 'Depende do escopo. Projetos costumam ficar entre 5 e 6 dígitos. O diagnóstico já entrega faixa de preço — sem compromisso de seguir.',
  },
] as const;

export const FOUNDER = {
  name: 'Vinicius Donadão',
  role: 'Computer Scientist · Founder',
  bio1: 'Cientista da computação com background em automação industrial crítica. Construo software e AI agents que resolvem o problema certo, o de gerar receita.',
  bio2: 'Donadão Labs é a operação que rodo: dezesseis produtos no ar, três em construção e foco atual em AI agents para negócios que já faturam, mas ainda operam no WhatsApp.',
  photo: '/founder-3.jpg',
} as const;

export const MANIFESTO = {
  quote: 'Software não é arte.',
  quoteEm: 'É infraestrutura de receita.',
  attribution: 'Vinicius Donadão · Founder',
} as const;

export const HERO = {
  badge: 'AI Software Lab · ao vivo · 2026',
  headline: 'AI software',
  headlineEm: 'actually ships',
  sub: 'Construímos sites, sistemas e automações pro seu negócio crescer. Você fala o problema, a gente entrega rodando — sem promessa furada.',
  ctaPrimary: 'Agendar diagnóstico',
  ctaSecondary: 'Ver os cases',
} as const;


export const SHIP_TOOLTIP = {
  eyebrow: '* ship · /ʃɪp/ · do inglês',
  bold: 'Entregar pra valer.',
  rest:
    'Software no ar, funcionando, gerando venda. Não é demo, não é promessa, não é projeto que trava no meio.',
} as const;

export const CTA_FINAL = {
  headline: 'Pronto para',
  headlineEm: 'ship?',
  sub: 'Conta o que precisa rodar. Em 30 minutos sai diagnóstico + plano real de implementação.',
  button: 'Agendar diagnóstico',
} as const;

export const AGENT = {
  apiEndpoint: '/api/diagnose',
  label: '◆ agent diagnóstico · processando ao vivo',
  placeholder: 'descreva o problema do seu negócio em 1 frase',
  btnLabel: 'rodar diagnóstico',
  examples: [
    'tenho um e-commerce no shopify e quero automatizar o pós-venda',
    'minha equipe perde 10h/semana copiando dado entre planilha e WhatsApp',
    'quero um site de apresentação que capte lead direto pra CRM',
  ],
  emailGate: {
    title: 'Quer o plano completo + roadmap por email?',
    sub: 'Deixo um plano detalhado de implementação na sua caixa. Sem spam, sem newsletter chata.',
    cta: 'Receber plano',
    success: '✓ Enviado! Te chamo no WhatsApp/email em até 24h.',
  },
  blockedMessage:
    'Pra continuar perguntando, deixe seu email — assim eu te chamo de volta. Se prefere falar comigo direto, agenda o diagnóstico ali embaixo. Os dois caminhos funcionam.',
  dailyCapMessage:
    'O agent já rodou 100 diagnósticos hoje (cap diário pra eu garantir qualidade nas respostas). Você chegou bem perto do limite — vamos conversar direto. Agenda uma call de 30min comigo, sem compromisso.',
  rateLimitMessage:
    'Calma — só 1 pergunta a cada 10 segundos por visitante. Tenta de novo em alguns instantes.',
  privacy:
    'Ao usar o agent, você concorda que sua pergunta, IP e email (se fornecido) sejam armazenados para contato e melhoria do serviço. Conforme LGPD.',
} as const;
