# Changelog

All notable changes to the Donadão Labs landing page will be documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project uses revision-based versioning (`rev-X.Y`).

## [Unreleased]

---

## [rev-2.25.0] — 2027-01-02

### Added

- **Lead completo num email só** (pedido do Vinicius, 02/01/2027). Depois do diagnóstico, o agente pede nome e WhatsApp (obrigatórios) e email (opcional). O aviso traz link `wa.me`, a pergunta e o diagnóstico que a pessoa viu. O contato é feito à mão: nada é enviado ao visitante.
- Testes automáticos com Vitest (`npm test`), só em desenvolvimento.

### Changed

- **WhatsApp do site passa a ser +351 913 248 684.** O número anterior, de Santos, não tem WhatsApp. O número sai da variável `NEXT_PUBLIC_WHATSAPP_NUMBER` e fica em `lib/whatsapp.ts`.
- **Uma ação só depois do diagnóstico:** o formulário. Saem do cartão os botões de agendar e de WhatsApp e a linha "Também pode fazer sentido". O WhatsApp vira um link discreto e a pergunta do agente é respondida no próprio formulário.
- A promessa de "plano completo por email" sai. Entra "Eu leio e te chamo em até 24h".
- Quem volta da página do Ops reencontra o formulário. Antes ele sumia.
- Evento do GA4 `lead_enviado`; em `agent_run`, `has_email` vira `has_contact`.
- Política de privacidade (PT e EN): cita nome e WhatsApp, e deixa de citar o Telegram, fora de uso desde a rev-2.24.0.

### Fixed

- **Contato de uma pessoa aparecia no aviso de outra** quando as duas usavam a mesma rede, porque o email ficava guardado por IP.
- A tela dizia "Enviado!" mesmo quando o envio falhava. Agora mostra a falha e oferece o WhatsApp.
- Contato deixa de ser gravado no Redis, como a política de privacidade já prometia.
- Limite de 10 contatos por IP em 24h. Antes não havia limite.

---

## [rev-2.24.4] — 2026-12-31

### Changed

- **Foto nova do fundador** na seção "Pessoa por trás do código" (polo azul, fundo de madeira), enviada pelo Vinicius. Só redimensionada para 1086×1448, a mesma proporção da anterior, sem retoque. O arquivo passa a se chamar `public/founder-3.jpg`: nome novo para a foto antiga não ficar presa no cache do otimizador de imagens. A anterior segue arquivada em `public/_founder-revisions/founder-rev2.jpg`.

---

## [rev-2.24.3] — 2026-12-31

### Changed

- **Cali Garage vira dois cards, no molde da Diskat** (pedido do Vinicius): o card "Cali Garage" volta a ser só o site e o clique abre caligarage.com.br; entra o card "Cali Garage Ops", interno, que abre a página do Donadão Ops no setor oficina. Como o cliente não tem arte própria pro sistema, o card usa o logo do site com um selo "ops" ao lado, desenhado pela nossa vitrine. Antes era um card só ("Site + Ops") em que o clique levava pro Ops e o site ficava num link pequeno e apagado, fácil de não ver.
- **Card do Diskat Ops passa a abrir a página do Donadão Ops** no setor comércio. Não é demo nem tela do cliente: é a página que mostra como o Ops funciona num negócio daquele tipo. Os dois cards de Ops ganham a chamada "Ver como o Ops funciona".
- Cases renumerados de 01 a 07. A contagem de produtos no ar não muda (o Cali Garage Ops já estava nela).

---

## [rev-2.24.2] — 2026-12-22

### Changed

- **Card da Cali Garage vira "Site + Ops"** (PT e EN), autorizado pelo Vinicius: o card não mostra nada interno do cliente. O clique principal leva pra página do Ops já no setor oficina; "ver o site" segue levando pra caligarage.com.br. Depoimento, métricas e valor pago continuam fora do site.

- **Agente responde no idioma da página, não no da mensagem** (pedido do Vinicius). Antes, quem escrevia em português na página em inglês recebia um cartão misturado: rótulos em inglês, texto do agente em português. Agora diagnóstico, setor, módulos e pergunta saem sempre no idioma da página; só os sinais, que são citações do visitante, ficam como ele escreveu. Testado em 12 combinações de página e mensagem, 12 certas.
- **Changelog público da home** ganha duas linhas: página do Donadão Ops no ar (rev-2.23.0) e agente que segue respondendo quando um serviço de fora falha (rev-2.23.1).

### Removed

- `TELEGRAM_BOT_TOKEN` e `TELEGRAM_CHAT_ID` saem da Vercel. Estavam sem uso desde a rev-2.24.0.

### Decisões registradas no código (`lib/ops.config.ts`)

- **Ops sem preço publicado.** O valor depende do tipo de cliente, então os cartões seguem com "Sob consulta" de forma definitiva.
- **Sem demo pública do Ops.** O botão "Ver demo" segue oculto, pra ninguém copiar o produto pela demo. A demonstração é gerada por cliente, depois da conversa.

---

## [rev-2.24.1] — 2026-12-22

### Fixed

- **Banco de limites do agente recriado no Upstash.** O antigo (`donadaolabs-prod`, São Paulo) foi apagado pelo próprio Upstash: o plano Free apaga depois de 14 dias sem uso. Novo banco `donadaolabs-agente` na Virgínia (us-east-1), ao lado da função do agente (iad1). `UPSTASH_REDIS_URL` e `UPSTASH_REDIS_TOKEN` trocadas na Vercel nos três ambientes, redeploy feito e validado no ar: contadores gravados e segunda pergunta barrada com 429.

### Added

- **Keep-alive semanal do Upstash** em `.github/workflows/keep-alive.yml` (toda segunda, 09:00 UTC; cadência pedida pelo Vinicius). Grava `dl:keepalive` e lê de volta; se não gravar, o job fica vermelho. Como o repositório é público, o primeiro passo religa o agendamento, que o GitHub desliga depois de 60 dias sem commit. Secrets do repositório: `UPSTASH_REDIS_URL` e `UPSTASH_REDIS_TOKEN`.

---

## [rev-2.24.0] — 2026-12-21

### Changed

- **Aviso do agente sai do Telegram e vai por email** para `contato@donadaolabs.com`, via Resend (pedido do Vinicius). Vale pra diagnóstico e pra lead capturado. Antes o email era só pra lead, pra não encher a caixa; agora cada diagnóstico vira um email, até o teto diário de 100.
- Assunto do email: `Novo diagnóstico · <rota> · <setor>` ou `Novo lead capturado · <email>`. Quando o visitante deixou email, ele vai no Reply-To.
- Envio com limite de 6 segundos. Falha de email vai pro log e não derruba o agente.
- `NOTIFICATION_EMAIL` na Vercel (Production) passa a ser `contato@donadaolabs.com`; o padrão do código também.

### Removed

- `notifyTelegram` e as variáveis `TELEGRAM_BOT_TOKEN` e `TELEGRAM_CHAT_ID` do código e do `.env.example`. Na Vercel as duas seguem cadastradas, sem uso.

---

## [rev-2.23.1] — 2026-12-20

O agente não pode falhar: é a alma do site (Vinicius, 20/12/2026).

### Fixed

- **Agente fora do ar em produção (erro 500 pra todo visitante).** O banco do Upstash (`prepared-terrier-122856.upstash.io`) não existe mais: o endereço não resolve no DNS. A função `redis` de `app/api/diagnose/route.ts` explodia em qualquer falha, então toda chamada morria antes de chegar no modelo. Achado no teste pós-deploy da rev-2.23.0; o trecho não tinha sido alterado naquela leva, então o defeito já existia no ar antes dela. Não dá pra dizer desde quando: o plano Hobby só guarda 30 minutos de log.

### Changed

- **Banco de limites nunca derruba o agente.** Qualquer falha do Upstash (rede, resposta que não é JSON, token recusado) cai pros limites em memória e registra `[upstash] FORA` no log. Sai a regra antiga de "explodir e investigar". Chamada ao Upstash com limite de 3 segundos.
- **Provedor de IA fora não vira erro.** A chamada ao modelo tem limite de 20 segundos e uma segunda tentativa. Se as duas falharem, o visitante recebe o diagnóstico genérico com os botões de contato (resposta 200, `fallback: true`), sem gastar o grátis dele nem contar no IP e no teto diário. O aviso que vai pro founder sai marcado "PROVEDOR DE IA FORA". Sai o erro 502.
- **Rede de segurança na rota:** exceção inesperada em qualquer ponto também devolve o diagnóstico genérico, e fica no log como `EXCEÇÃO NÃO TRATADA`.

### Pendente

- **Recriar o banco no Upstash** e atualizar `UPSTASH_REDIS_URL` e `UPSTASH_REDIS_TOKEN` na Vercel e no `.env.local`. Até lá os limites vivem na memória de cada instância: o teto diário de 100, o "1 grátis por navegador" e o "3 por rede" se perdem em cold start.

---

## [rev-2.23.0] — 2026-12-20

Donadão Ops entra no site como produto e o Agente Diagnóstico passa a classificar o visitante em rotas. Preços ainda "Sob consulta". Story em `docs/stories/1.3.donadao-ops.story.md`.

### Added

- **Página `/pt/ops` e `/en/ops`** (`app/[lang]/ops/page.tsx`): hero, as três perguntas, seletor "Qual é o seu negócio?" com a tabela das cinco partes, antes e depois, exemplo, inclusos e adicionais, duas edições, FAQ próprio (com JSON-LD) e CTA. `?setor=` abre o exemplo certo; valor fora das quatro opções vira a quinta, saneado (`limparSetor`), com o conteúdo de `?base=` ou de comércio de bairro. Canonical sem o parâmetro, entrada no sitemap.
- **`lib/ops.config.ts`**: preços por edição e por moeda (`null` mostra "Sob consulta"), âncora de preço, URL da demo, depoimento e métricas do case (vazios, blocos ocultos).
- **Agente com saída estruturada** (`lib/diagnostico.ts`, `lib/diagnostico-prompt.ts`): o modelo devolve JSON com `rota`, `alternativa`, `setor`, `base`, `sinais`, `diagnostico`, `modulos`, `pergunta` e `aviso_caixa`. Conferência à mão no servidor, sem dependência nova; JSON que não serve cai no diagnóstico genérico e não gasta o grátis do visitante.
- **Cartão de resultado** (`components/agent-result.tsx`): um por rota. O de Ops mostra a tabela "Em todo negócio / No seu" e leva pra página do Ops; os demais seguem levando pro agendamento. O resultado fica guardado no navegador.
- **Botões de WhatsApp** com mensagem pronta (`components/whatsapp-link.tsx`, `lib/whatsapp.ts`) no cartão do agente, na página do Ops, no CTA final e no rodapé. Só aparecem com `NEXT_PUBLIC_WHATSAPP_NUMBER` definido.
- **Faixa "Donadão Ops" na home**, acima de "O que entregamos", e **"Ops" como primeiro item do menu**.
- Eventos no GA4: `diagnostico_rota`, `whatsapp_click`, `ops_setor_selecionado`, `ops_demo_click`.

### Changed

- **Card de case com dois links** (`opsSetor` em `lib/constants.ts`): o código aceita um case que leva pra `/ops?setor=...` com link secundário pro site. **Nenhum case usa ainda**: o da Cali Garage segue como site institucional, porque o cliente não autorizou e o critério escrito em `PRODUCTS_LIVE_COUNT` diz que o Cali Garage Ops conta sem virar case.
- **FAQ "Vocês mantêm o sistema depois?"**: sai "retainer leve", entra garantia de 30 dias, manutenção como ajuste pontual e mensalidade como pagar pra usar o sistema. O FAQ do Ops e o texto de pagamento citam os mesmos 30 dias.
- **Exemplos do agente no hero**: entram o da barbearia e o do síndico, que caem na rota Ops.
- **Menu**: os links aparecem a partir de 1024px e a pílula de status a partir de 1280px (com sete itens o menu quebrava em telas médias). A troca de idioma mantém a página atual.
- `Faq` virou componente genérico (`title` + `items`), usado na home e na página do Ops.

### Fixed

- **Âncoras do menu fora da home**: em `/privacidade` os links `#secao` não levavam a lugar nenhum. Agora apontam pra home (`/pt#secao`).
- **Erro 502 do agente** não devolve mais ao visitante a mensagem crua do provedor.

### Decisões do Vinicius (19 e 20/12/2026)

- Conferência do JSON à mão, sem Zod.
- Âncora de preço pela faixa do cardápio: R$ 17.900 a R$ 34.900 (em euro, a partir de € 9.900).
- "Digitação por IA" e "instalar como aplicativo" são adicionais, não inclusos.
- A Cali Garage não autorizou publicar dados: a seção de case virou exemplo ilustrativo, sem números nem nome de cliente.
- WhatsApp dos botões do site: +55 13 99721-7344.
- O prompt do agente apresenta a Donadão Labs como "laboratório de software brasileiro".
- Garantia de 30 dias. Manutenção é alteração pontual fora da garantia ou pequena atualização pedida; mensalidade é pagar pra usar o sistema e depende do sistema.

---

## [rev-2.22.1] — 2026-12-02

Virada do mês.

### Changed

- **Pílula de status: `3 slots nov/26` → `3 slots dez/26`** (`dec/26` no EN) em `lib/constants.ts`, `lib/i18n/pt.ts` e `lib/i18n/en.ts`. A métrica "Próximo slot" segue **03**, alinhada com a pílula.
- **Changelog público:** entra Starck `2026-11-28` `rev-0.69` (terceira leva de artes nas galerias das marcas, data e tag conferidas no repo) e sai Cali Garage Ops `2026-09-18`, a mais antiga, mantendo **7 linhas** nos três arrays casados.
- Contagem sem mudança: **16 no ar** (Evogest segue na conta: a entrega está no ar, quem encerrou a operação foi o cliente) e **03 em construção**. Bio do founder intacta.

## [rev-2.22.0] — 2026-11-20

Upgrade de framework por segurança (Next 16, React 19), revisão de copy e de design pra tirar a cara de "dashboard feito por IA", e três bugs que já estavam em produção: o 404 da marca que nunca aparecia, o agente espremido no celular e o 404 sem fundo no botão. O repositório saiu de `~/Desktop` (iCloud) para `~/projetos/donadaolabs-website`: build de 20 min para 6 s.

### Security

- **Next.js 14.2.35 → 16.4.6, React 18 → 19.3.** O `npm audit` acusava 1 falha crítica e 3 altas que só têm correção no Next 16, entre elas XSS em App Router com CSP por nonce (GHSA-ffhc-5mcf-pf4q), que é exatamente o desenho deste site. Depois do upgrade e de um `npm audit fix` nas transitivas: **0 vulnerabilidades**.

### Changed

- **`middleware.ts` → `proxy.ts`** (nome novo do Next 16, função exportada como `proxy`, roda em Node.js). Lógica idêntica: nonce por request, CSP em enforce, rewrite da raiz pra `/pt`, redirect 307 das demais rotas sem locale. O comentário que ainda falava em "Report-Only" foi corrigido: a CSP é enforce desde a rev-2.9.0.
- **`params` e `headers()` assíncronos** (Next 15+) em `app/[lang]/layout.tsx`, `page.tsx`, `privacidade/page.tsx` e `brand/page.tsx`.
- **ESLint 8 → 9 em flat config** (`eslint.config.mjs`, mesmas regras `core-web-vitals` + `typescript`). O `next lint` saiu no Next 16; o script `lint` agora roda `eslint .`. `.eslintrc.json` removido.
- **Regra nova `react-hooks/set-state-in-effect`** (vem com o eslint-config-next 16) desligada só em duas linhas, com o motivo no código: `consent-banner.tsx` e `live-agent.tsx` leem o `localStorage` depois de montar de propósito, porque no SSR ele não existe e ler no `useState` quebraria a hidratação. Reescrever com `useSyncExternalStore` mexeria no fluxo de consentimento da LGPD sem ganho visível.
- **TypeScript fixado em `~6.0`**: o 7.x já saiu, mas o `typescript-eslint` só aceita até `<6.1`. Tailwind segue no 3.4 (a migração pro 4 muda o modelo de configuração e fica pra outra rodada).
- **Copy sem travessão** em `lib/i18n/pt.ts` e `en.ts` (59 linhas): vírgula, ponto ou dois-pontos no lugar; intervalos viram "2 a 6 semanas"/"2 to 6 weeks" na prosa e hífen nos rótulos (`Dia 0-3`, `2025-2026`).
- **"ships" não se conjuga**: o rótulo `shipado` do changelog público vira `no ar`; "foi shipada para outro lugar" e "não shipou" saem do 404 PT.
- **"Como trabalhamos"**: sai o "e poucos entregam isso" (elogio sem dado). PT: "Muita coisa em IA ainda para no slide ou na demo bonita. Aqui o software vai pro ar e fatura."
- **Menos cara de "dashboard feito por IA"** (decisões do Vinicius em 2026-11-20, a partir da lista dos 20 sinais):
  - Seções sem o número em caixinha roxa (`01`…`07`); `SectionHeader` perdeu o `idx` e o `eyebrow` virou opcional. Fundador e FAQ ficam sem rótulo, porque "Quem opera" e "FAQ" só repetiam o título.
  - "Ao vivo" fica só na pílula do menu (que tem informação real de slots): sai do selo do hero (`IA Software Lab · 2026`), do rótulo do agente e da foto do fundador (selo removido). Saem as bolinhas pulsando dos cases, do agente e da foto.
  - Cards de serviço sem a faixa de 2px no topo (verde na frente, roxa no verso).
  - Botões sem glow (`shadow-glow`/`glow-strong` em menu, CTA, banner de consentimento, brand e 404); tokens removidos do Tailwind.
- **Changelog público mostra a tag real** de cada entrega (`rev-0.68`, `rev-4.5`…), novo campo `rev` em `ChangelogEntry`. Antes era um hash inventado a partir da posição (`#a4f{i}b2c`).
- **FAQ "Quanto custa?"** com preço de entrada do catálogo: PT "Site a partir de R$ 3.490 e sistema sob medida a partir de R$ 7.990"; EN "Websites start at €990 and custom systems at €7,490". Antes dizia "entre 5 e 6 dígitos", acima do que é praticado.
- **Card "Infra & deploy"** sem "Backups diários" (não vale pra todos os projetos de cliente hoje).
- **Case Diskat Ops**: métrica "12h/semana economizadas" (sem medição) vira "Pedidos, clientes e catálogo num lugar só"; a descrição deixa de citar "estoque" (o sistema não tem) e passa a descrever o que existe no repo: pedidos em kanban, clientes e catálogo. "Uma ERP cara" corrigido para "um ERP caro".
- **Stack dos cases Diskat pelo repo**: loja `Next.js, Stripe, Postgres` → `React, Vite, Supabase, Tailwind`; Ops `React, Node, Postgres, Redis` → `React, Supabase, Vercel` (hospedagem conferida pelo header `server: Vercel`).

### Removed

- **Sparkline dos cases**: os 6 cards mostravam a mesma curva fixa no código (`CASE_SPARK`). `components/sparkline.tsx` removido.
- **`components/throughput-chart.tsx` e `THROUGHPUT`**: gráfico "AGENT THROUGHPUT · 7D" com número inventado (474 conv/sem, ↑18.4%) que não era renderizado em lugar nenhum. Junto sai o campo `spark` de `Metric`.

### Fixed

- **404 com botão sem fundo**: `app/[lang]/not-found.tsx` usava `bg-gradient-purple`, classe que não existe no Tailwind do projeto, então o botão principal ficava sem fundo. O brilho de fundo era roxo, e a v2 reserva o roxo (secundário) para hover de case e badge. Agora o 404 usa o verde primário e o mesmo estilo de botão do CTA.
- **O 404 da marca nunca aparecia.** Endereço inexistente (`/pt/qualquer-coisa`) caía no 404 padrão do Next, sem marca, estático e com todos os scripts barrados pela CSP por falta de nonce (9 violações no console, já em produção). Novo pega-tudo `app/[lang]/[...rest]/page.tsx` chama `notFound()`, e o 404 da marca passa a renderizar dentro do layout de `[lang]`, com nonce. Status segue 404; zero violações de CSP.
- **404 no idioma da URL**: o proxy passa o locale em `x-locale` (o not-found não recebe `params`), então `/en/...` mostra o 404 em inglês, com links pra `/en`.
- **Agente espremido no celular**: o campo de diagnóstico tinha **93px** de largura num iPhone 12, porque o botão "RODAR DIAGNÓSTICO →" não quebra linha e dividia a mesma linha. Abaixo de 640px, campo e botão agora empilham (296px de campo); no desktop nada muda. Mesmo ajuste no formulário de e-mail.
- **404 ignorava o dicionário**: o texto estava fixo em inglês (apesar do comentário dizer PT) e o `notFound` de `pt.ts`/`en.ts` ficava sem uso. Agora lê o dicionário do idioma padrão.

---

## [rev-2.21.0] — 2026-11-20

Virada do mês e fatos em dia. Tag no commit `7320d6b`, ainda em Next 14: é o ponto de retorno só com o conteúdo, antes do upgrade.

### Changed

- **Pílula de status: `4 slots out/26` → `3 slots nov/26`** (`nov/26` também no EN) em `lib/constants.ts`, `lib/i18n/pt.ts` e `lib/i18n/en.ts`, e **métrica "Próximo slot" 04 → 03**, alinhada com a pílula.
- **"Em construção" 04 → 03** (`lib/constants.ts` METRICS), número informado pelo Vinicius em 2026-11-17. A bio do founder acompanha nos três lugares (`quatro` → `três`, `four` → `three`). `PRODUCTS_LIVE_COUNT` segue **16**.
- **Changelog público reabastecido** (estava parado em 05/09), mantendo **7 linhas** e os três arrays casados por índice. Entram, com datas conferidas nas tags dos repos: Starck rev-0.68 (`2026-11-10`), OPS rev-4.5/4.6 (`2026-11-10`), PregApp rev-0.34 (`2026-10-15`), PregApp rev-0.31 a 0.33 (`2026-10-12`), Cali Garage rev-0.13 (`2026-10-02`), OPS rev-4.4 (`2026-09-23`) e Cali Garage Ops rev-1.0 (`2026-09-18`). Saem as sete anteriores (Cali Garage Ops 05/09 a Produtos próprios 12/07).

---

## [rev-2.20.3] — 2026-10-02

Virada do mês na disponibilidade.

### Changed

- **Pílula de status: `3 slots set/26` → `4 slots out/26`** (`oct/26` no EN) em `lib/constants.ts`, `lib/i18n/pt.ts` e `lib/i18n/en.ts`.
- **Métrica "Próximo slot": 03 → 04** (`lib/constants.ts`), alinhada com a pílula.

### Notas

- `PRODUCTS_LIVE_COUNT` segue **16** e "Em construção" segue **04**.

---

## [rev-2.20.2] — 2026-09-10

Corrige o efeito colateral da rev-2.20.0/2.20.1: tirar o Gabriel Nabi da vitrine não deveria ter tirado a entrega da contagem. **Contagem e vitrine são coisas diferentes** — a contagem mede software entregue e rodando, a vitrine é escolha de posicionamento.

### Changed

- **`PRODUCTS_LIVE_COUNT`: 15 → 16** (`lib/constants.ts`, `lib/i18n/pt.ts`, `lib/i18n/en.ts`). O Gabriel Nabi volta à composição (10 de cliente + 6 produtos próprios); a bio do founder acompanha nos dois idiomas (`quinze` → `dezesseis`, `fifteen` → `sixteen`).
- **O critério ficou escrito em caixa alta no comentário de `PRODUCTS_LIVE_COUNT`**, para não se perder de novo: contar não é exibir. Gabriel Nabi conta sem ter case; Evogest, Prazer Ardente e Cali Garage Ops também contam sem virar case nem logo.

### Notas

- **O projeto continua fora do portfólio**, como na rev-2.20.1: sem case, sem logo, sem asset, sem link.

---

## [rev-2.20.1] — 2026-09-10

O case do Gabriel Nabi sai do portfólio. A rev-2.20.0 tinha tirado só o link, mantendo a citação; o Vinicius decidiu remover de vez. Mesmo motivo: o cliente assumiu o site, quebrou partes dele e removeu a assinatura da Donadão Labs, então a página não representa mais nosso trabalho.

### Removed

- **Case do Gabriel Nabi** (`lib/constants.ts` `CASES`, `lib/i18n/pt.ts` e `lib/i18n/en.ts` `cases.items`). Os dois arrays continuam casados por índice: seis cases, seis textos em cada idioma.
- **Cases renumerados de `01` a `06`** para não deixar buraco na sequência: Diskat Presentes, Diskat Ops (interno), Cali Garage, A Vegana, Quituteria da Fafá, Starck Representações.
- **Logo do Gabriel Nabi** de `CLIENT_LOGOS` e o arquivo `public/clients/gabriel-nabi.png`. Não fazia sentido continuar servindo a marca do cliente no nosso domínio.
- **`cases.noLinkAria`** (`lib/i18n/types.ts`, `pt.ts`, `en.ts`) e o ramo correspondente em `components/cases.tsx`, revertidos. Foram criados na rev-2.20.0 para o card sem link; sem esse card, viravam código sem consumidor. O ramo `href === null` volta a ser exclusivo do case interno, como era antes.

### Notas

- **`PRODUCTS_LIVE_COUNT` não muda**: segue **15**, porque o Gabriel Nabi já tinha saído da conta na rev-2.20.0.
- O critério fica registrado no comentário de `PRODUCTS_LIVE_COUNT`: software fora do nosso controle não conta como nosso no ar, e site que não representa nosso trabalho não fica na vitrine.

---

## [rev-2.20.0] — 2026-09-10

O case do Gabriel Nabi deixa de linkar e sai da contagem de produtos no ar. Decisão do Vinicius, com motivo: o cliente passou a editar o site por conta própria, quebrou partes dele e removeu a assinatura da Donadão Labs. O trabalho continua citado, mas o site não recebe mais tráfego nosso nem entra na conta do que está sob nossa responsabilidade.

### Changed

- **Case 01 vira card sem link** (`lib/constants.ts`): `href` passa de `https://gabrielnabi.com.br` para `null`. O card segue na vitrine com logo, stack e descrição, só não é mais clicável.
- **Logo do Gabriel Nabi perde o `url`** em `CLIENT_LOGOS` (`lib/constants.ts`). Nota: **`CLIENT_LOGOS` está órfão** hoje, nenhum componente o consome, então a mudança é de coerência do dado, não visual.
- **`PRODUCTS_LIVE_COUNT`: 16 → 15** (`lib/constants.ts`, `lib/i18n/pt.ts`, `lib/i18n/en.ts`). Composição: 9 de cliente + 6 produtos próprios. Bio do founder alinhada nos dois idiomas (`dezesseis` → `quinze`, `sixteen` → `fifteen`). O critério registrado no comentário: software que não está mais sob nosso controle não conta como nosso no ar.

### Added

- **`cases.noLinkAria`** (`lib/i18n/types.ts`, `pt.ts`, `en.ts`) e o ramo correspondente em `components/cases.tsx`. Um case com `href: null` que **não** é interno passa a anunciar "case de cliente, sem link público", e não mais "sistema interno, sem link público", que era falso. O hover roxo continua reservado ao card interno; o case de cliente sem link usa borda neutra. Vale para qualquer case futuro que a gente decida não linkar, não só este.

---

## [rev-2.19.3] — 2026-09-09

Conserta um link quebrado no ar e põe a contagem de produtos em dia. Os clientes que ganharam domínio próprio deixam de ser apontados pelo subdomínio da agência, e três softwares que já rodam entram na métrica.

### Fixed

- **Cali Garage aponta para `caligarage.com.br`** (`lib/constants.ts`, logo do trust wall e case 04). O antigo `caligarage.donadaolabs.com` responde **404** em produção desde que o site do cliente migrou para a conta Vercel dele com domínio próprio. O link estava quebrado para o visitante.
- **Gabriel Nabi aponta para `gabrielnabi.com.br`** (`lib/constants.ts`, logo do trust wall e case 01). O `gabrielnabi.donadaolabs.com` ainda responde, mas com `308` para o domínio próprio. Apontar direto tira o salto e evita expor subdomínio da agência em site de cliente.

Conferido no mesmo dia, todos os links externos do site respondem: `caligarage.com.br` 200, `gabrielnabi.com.br` 308 para www, `diskatpresentes.com.br` 307 para www, `avegana.com.br`, `quituteriadafafa.com.br`, `starckrepresentacoes.com.br`, `pregapp.com.br`, `zona75.com`, `naipe.donadaolabs.com` e `pixelfc.donadaolabs.com` todos 200.

### Changed

- **`PRODUCTS_LIVE_COUNT`: 13 → 16** (`lib/constants.ts`, `lib/i18n/pt.ts`, `lib/i18n/en.ts`). Entram na contagem três softwares de cliente que já rodam e não estavam somados: **Evogest** (`evogest.pt`), **Prazer Ardente** (`prazerardente.com`) e **Cali Garage Ops** (`ops.caligarage.com.br`, interno do mesmo cliente do case 04). Composição nova: 10 de cliente + 6 produtos próprios. Os três **entram só no número**: não viram case nem logo na parede, por decisão do Vinicius. Bio do founder atualizada junto nos dois idiomas (`treze` → `dezesseis`, `thirteen` → `sixteen`), que é onde ela de fato renderiza.
- **"Em construção" segue em `04`** (`METRICS`, sem alteração de código). Evogest e Prazer Ardente saíram para "no ar" e outros dois entraram no lugar, entre eles a landing de encomendas de Portimão, que serve pela URL da Vercel mas ainda não tem domínio próprio nem o conteúdo real da cliente. Os projetos em criação continuam sem ser nomeados no site.
- **Pílula de status: `3 slots ago/26` → `3 slots set/26`** (`lib/constants.ts`, `lib/i18n/pt.ts`, `lib/i18n/en.ts`; EN usa `sep/26`). Estava anunciando um mês já vencido havia mais de uma semana. O número de slots (3) não mudou, só o mês.

### Added

- **Duas entradas no changelog público** (`lib/constants.ts`, `lib/i18n/pt.ts`, `lib/i18n/en.ts`), com datas conferidas no `git log` dos repositórios, não estimadas:
  - `2026-09-05` · **Cali Garage Ops** (tag `shipped`): gestão da oficina no ar para o cliente (rev-0.49 registrada em produção nessa data, repo `cali-garage-ops`).
  - `2026-08-13` · **Evogest** (tag `shipped`): site da gestora de condomínios entregue e no ar (commit que fecha a rev-1.0, repo `evogest`).
- Os três arrays seguem casados por índice. A lista voltou a ser cortada em **7 linhas**, como na rev-2.17.0: saíram as duas mais antigas (Starck 10/07 e "Cases · A Vegana e Quituteria" 11/07). O Starck continua visível como case próprio, então não some do site.
- **Prazer Ardente ficou de fora do changelog público**, embora conte na métrica: é marca adulta e a vitrine é decisão de posicionamento, não de contagem.

---

## [rev-2.19.2] — 2026-08-23

Fecha as duas duplicatas de host que sobraram e ajusta uma palavra da vitrine. Investigação disparada por um aviso do Search Console ("Novo motivo que impede a indexação: Página alternativa com tag canônica adequada").

### O aviso do Search Console não era um erro

`Página alternativa com tag canônica adequada` é status **informativo**: o Google rastreou uma URL, viu que ela declara `canonical` para outra, respeitou e indexou a canônica. É o comportamento desejado.

Ele apareceu agora por causa da **rev-2.18.0**: até então `https://donadaolabs.com/` respondia `307 → /pt` e caía na categoria "Página com redirecionamento". Desde que a raiz passou a responder **200** servindo o HTML de `/pt` (com `canonical` para `https://donadaolabs.com/pt`), a mesma página mudou de categoria no relatório. Nada a corrigir aí.

Auditoria feita em produção no mesmo dia, sem achados contra: `robots.txt` (200, `Allow: /`, sitemap declarado), `sitemap.xml` (200, 6 URLs com hreflang correto), `/pt`, `/en`, `/pt/brand`, `/en/brand` e `/pt/privacidade` todas com `index, follow` e `canonical` próprio, `hreflang` + `x-default` consistentes. Nenhuma página do sitemap está sendo suprimida.

### Fixed

- **`www.donadaolabs.com` para de servir o site** (`next.config.mjs`) — o domínio está apontado pro projeto na Vercel **sem redirect**, então respondia `200` e entregava o site inteiro; só o `canonical` absoluto segurava a duplicata. Agora responde **308 pro apex**, preservando caminho e query. O redirect usa `has: [{ type: 'host' }]` e vive no `next.config`, não no middleware, porque redirect de config roda **antes** do middleware e cobre inclusive as rotas que o `matcher` ignora (`/brand/*`, `/clients/*`, `/api`).
- **Hosts `*.vercel.app` respondem `X-Robots-Tag: noindex, nofollow`** (`next.config.mjs`) — `donadaolabs-website.vercel.app` servia o site completo com `index, follow` no HTML. O `canonical` absoluto apontava pro domínio oficial e provavelmente evitava a indexação, mas o certo é não convidar o rastreamento. Cobre também as URLs de preview.

### Changed

- **`cases.title` PT: `Entregas rodando. Sem firula.` → `Entregas rodando. Sem rodeios.`** (`lib/i18n/pt.ts`). O EN (`Delivered and running. No mockups.`) não muda.
- **Prompt do agente de diagnóstico** (`app/api/diagnose/route.ts`): `tom direto, sem firula` → `tom direto, sem rodeios`, pela mesma razão. Instrução interna, não aparece pro visitante.

---

## [rev-2.19.1] — 2026-08-15

### Fixed

- **Stripe volta ao stack** (`lib/constants.ts`) — a rev-2.19.0 tirou o chip porque o grep não achou Stripe em nenhum repositório de `~/projetos`. O Vinicius confirmou que usa em cobrança de cliente, e a palavra dele sobre o próprio negócio vale mais que o levantamento local. **Python e Supabase continuam** — não eram alternativa ao Stripe, são camadas diferentes.
- **Fica registrado o que o levantamento achou de fato**, porque continua valendo como pergunta em aberto: os cases **Gabriel Nabi** e **Diskat Presentes** declaram `Stripe` no campo `stack`, mas os repositórios mostram **PIX** (`Pacotes.tsx`: "Pagamento via PIX · Sinal de 20%") e **pedido por WhatsApp** (`ProductModal.tsx`), e ambos rodam React + Vite + Supabase, não `React/Node` nem `Next.js`. Não foi alterado nada nos cases — é fato de cliente, decisão do Vinicius.

---

## [rev-2.19.0] — 2026-08-15

O gtag sai do caminho crítico e o stack da vitrine passa a ter lastro. Continuação da rev-2.18.0: matado o redirect, sobrou uma instabilidade de LCP que valia investigar.

### Changed

- **gtag.js passa de `afterInteractive` para `lazyOnload`** (`components/google-analytics.tsx`) — o script do GA tem **~166KB e era o maior download da página inteira**, maior que o bundle do app (54KB) e as duas fontes (48KB + 44KB) somadas. Em rede móvel ele disputava banda com exatamente o que pinta a tela. Agora carrega depois do `window load`.
- **O bootstrap do Consent Mode continua em `afterInteractive`, de propósito** — são poucos bytes inline e ele precisa rodar *antes* do gtag.js chegar, para que o `consent default: denied` já esteja na fila do `dataLayer` quando o script pesado subir. É o que mantém a conformidade LGPD com carregamento adiado.
- **Stack em produção: entram Python e Supabase, sai Stripe** (`lib/constants.ts`) — a lista é vitrine e cada chip precisa de lastro. Conferido no dia: **Supabase em 16 repositórios** e não estava lá; **Python** no Fonte (FastAPI + LangChain); **Stripe em zero projetos**, nenhum gateway de pagamento em uso até aqui. Mantidos com lastro verificado: Anthropic (3 repos), OpenAI (embeddings do Fonte), Cloudflare (DNS do PregApp e do ZONA75).

### Medição — o gtag era a causa da instabilidade

Lighthouse mobile, throttling simulado, mesma máquina, comparando a página normal com a página medida bloqueando `googletagmanager.com` e `google-analytics.com`:

| | performance | FCP | LCP | variação do LCP entre runs |
|---|---|---|---|---|
| com GA (6 runs) | 81 | 2,91s | 4,05s | 2.428ms a 4.789ms |
| sem GA (4 runs) | **90** | **1,74s** | **3,39s** | **3.376ms a 3.402ms** |

Sem o gtag a série vira determinística: **26ms de variação de LCP entre quatro runs**, contra 2,4 segundos com ele. Isso explica por que a mesma URL dava ora 97, ora 76 — e por que nenhuma das duas leituras estava errada, só instável.

**O mecanismo não é CPU, é banda.** O TBT nunca passou de 23ms e o audit de terceiros reportou **0ms de blocking e 0ms de main thread** em todas as medições. Com a thread livre, o que restava era a rede: 166KB no caminho crítico atrasavam fontes e JS do app, e por isso o **FCP** variava junto com o LCP em vez de ficar estável.

---

## [rev-2.18.0] — 2026-08-15

A raiz do site deixa de redirecionar. Motivo: uma peça de marketing alegava "LCP 1,5s, Lighthouse 98+ medido em donadaolabs.com" e a conferência antes de publicar não bateu — o que levou a medir o site a sério.

### Changed

- **`/` serve o idioma padrão por rewrite, não por redirect** (`middleware.ts`) — o `NextResponse.redirect` para `/pt` custava um round-trip inteiro antes do primeiro byte. O próprio Lighthouse cobrava **936ms a 1021ms** no audit "Avoid multiple page redirects" (perfil móvel, throttling simulado), e é o mesmo hop que já tinha atrapalhado o GA. Agora a raiz responde **200 direto**: a URL continua `/`, o HTML é o de `/pt`, e o `canonical` do layout segue apontando para `https://donadaolabs.com/pt` porque deriva de `params.lang`. **Nada muda de indexação** — `/pt` e `/en` continuam sendo as URLs do sitemap.
- **Demais rotas sem locale seguem redirecionando** (ex.: `/privacidade` → `/pt/privacidade`, 307). A mudança é cirúrgica na raiz, que é a URL que as pessoas digitam e que a marca divulga.

### Verificado antes do deploy

- `/` → 200, zero redirects, conteúdo PT, `<html lang="pt-BR">`, canonical `https://donadaolabs.com/pt`.
- **Nonce da CSP bate** entre header e HTML na mesma requisição, tanto em `/` quanto em `/pt` (a CSP é enforce; se divergisse, todo script seria bloqueado). Browser real (iPhone 12 emulado): h1 visível, changelog com as 7 linhas, zero violação de CSP própria. As duas violações que aparecem em localhost são os scripts `_vercel/insights` e `_vercel/speed-insights`, que só existem servidos pela Vercel — aparecem idênticas em `/pt`, que não foi tocada.

### Notas de medição (sem mudança de código)

- **A alegação da peça não se sustenta**: em 12 medições Lighthouse mobile, nenhuma chegou a 98+ nem perto de LCP 1,5s (melhor LCP observado: 2,43s). A peça foi segurada, corretamente.
- **Medição local não é confiável neste laptop**: a mesma URL variou de 72 a 97 de performance e de 2,45s a 5,03s de LCP entre runs consecutivos, com degradação progressiva típica de contenção de CPU. Um run isolado não prova número nenhum, em qualquer direção.
- **Estável em todas as medições**: TBT entre 45ms e 110ms e CLS zero. Não é excesso de JavaScript nem layout instável.
- **O número que conta para ranqueamento é o de campo (CrUX), não o de laboratório.** Não deu para puxar por aqui: a quota da API pública do PageSpeed está esgotada e o Web Analytics não está habilitado no projeto Vercel. A fonte de verdade é o relatório Core Web Vitals do Search Console, onde donadaolabs.com já está verificado por DNS.

---

## [rev-2.17.0] — 2026-08-15

Changelog público reabastecido (última entrada era de 18/07) e contagem de produtos no ar corrigida: a Agenharia entrou no ar em 19/07 e não estava na conta.

### Added

- **Três entradas novas no changelog público** (`lib/constants.ts`, `lib/i18n/pt.ts`, `lib/i18n/en.ts`) — datas conferidas nos repositórios, não estimadas:
  - `2026-08-05` · **Fonte** (tag `agent`) — RAG documental com citação de fonte, repositório público (`vindonadao/fonte-rag`, rev-1.2). Entrada honesta: fala em código aberto, não em "no ar", porque não existe endpoint em produção, só demo gravada.
  - `2026-07-28` · **VODGOS** (tag `shipped`) — site institucional + área do conselho no ar (rev-0.12 do repo `vodgos`).
  - `2026-07-19` · **Agenharia** (tag `shipped`) — painel interno da operação por agentes no ar (rev-0.5 do repo `agenharia`).
- Os três arrays seguem casados por índice (`CHANGELOG[i]` fornece data e tag, `dict.changelog.entries[i]` fornece o texto — ver `components/changelog.tsx`).

### Changed

- **`PRODUCTS_LIVE_COUNT` 12 → 13** (`lib/constants.ts`) — a **Agenharia** (painel interno) entrou na conta. Composição: 7 cases de cliente + 6 produtos próprios. O próprio `donadaolabs.com` não se conta.
- **Bio do founder: "doze" → "treze" produtos no ar** (`lib/constants.ts`, `lib/i18n/pt.ts`, `lib/i18n/en.ts`) — os três lugares alinhados na mesma passada, como manda a nota no topo de `PRODUCTS_LIVE_COUNT`.
- **Changelog público cortado de volta para 7 linhas** — saíram as três entradas mais antigas (PregApp 08/07, Donadão Labs OPS 24/06, ORIGEM 17/06). O PregApp continua visível na seção Produtos próprios, então não some do site. Mantém a promessa do subtítulo ("o que rodou nas últimas semanas") verdadeira.
- **Pílula de status: "2 slots jul/26" → "3 slots ago/26"** (`lib/constants.ts`, `lib/i18n/pt.ts`, `lib/i18n/en.ts`) — estava vencida havia duas semanas, anunciando um mês que já passou. EN usa "aug/26".
- **Métrica "Próximo slot" 02 → 03** (`lib/constants.ts`) — alinhada à pílula na mesma passada. Os dois números falam da mesma coisa em lugares diferentes da página, então divergir aqui é a mesma classe de bug da rev-2.16.1.

### Notas (sem mudança de código)

- **"Em construção" segue em 04** — a composição mudou (3 do mesmo cliente em Portimão + 1 portal editorial próprio), o número não. O RAG documental saiu da conta ao ser concluído: não entra em "no ar" nem em "em construção".
- **Pílula de status vencida**: `statusPill` ainda diz "2 slots jul/26" (`lib/i18n/pt.ts`, `en.ts`, `lib/constants.ts:34`) e estamos em agosto. Fora do escopo desta rev, precisa da decisão comercial de quantos slots abrir.

---

## [rev-2.16.1] — 2026-07-27

Correção de divergência de números institucionais entre a faixa de métricas, a bio do founder e o Post 19 (marco de julho no LinkedIn). Alinhamento factual: 12 no ar, 4 em construção.

### Fixed

- **Métrica "Em construção" 02 → 04** (`lib/constants.ts`) — reflete os 4 projetos em desenvolvimento (jul/2026), um deles ferramenta interna com RAG + LangChain. O site mostrava 2.
- **Bio do founder alinhada** (`lib/constants.ts`, `lib/i18n/en.ts`) — dizia "quatro produtos no ar, três em construção" (PT) e "over ten products live" (EN); agora "doze no ar, quatro em construção" / "twelve products live, four in progress", batendo com `PRODUCTS_LIVE_COUNT = 12` e a métrica.
- **Travessões removidos das bios** (PT e EN) — pontuação simples, sem em dash no meio da frase (regra de copy).

---

## [rev-2.16.0] — 2026-07-18

Auditoria externa (Fable) → correções cirúrgicas. Falsos positivos verificados e
descartados: banner de consentimento (existe, `consent-banner.tsx`), GrowthBook
(não existe no código), GA "dbg=1 duplicado" (extensão do navegador do auditor).

### Changed

- **Agente: mitigação de CGNAT no email gate** (`app/api/diagnose/route.ts`) — o gate por IP era booleano (`dl:ip:${ip}:asked`, 1 e pronto, TTL 30 dias), o que quebrava redes compartilhadas: em CGNAT de operadora (Vivo/Claro/TIM) e escritórios, centenas de pessoas dividem o mesmo IP público, então o 1º visitante "queimava" o IP e todo o resto caía no gate na primeira visita — vendo um agente que parecia encenação. Agora é contador `dl:ip:${ip}:count` com folga **3/IP em janela de 24h** (fixa na 1ª contagem). O gate por navegador (clientId) segue **1 grátis por navegador**. Controle de custo de LLM preservado.
- **Agente: estado explícito do limite** (`route.ts`, `components/live-agent.tsx`, `lib/i18n/*`) — o 403 `NEED_EMAIL` agora carrega `reason` (`'client'` = este navegador já rodou · `'ip'` = a rede estourou a cota). A UI mostra mensagem honesta de acordo (novo `agent.blockedNetworkMessage`) e o header deixa de dizer "processando ao vivo" no estado de gate (novo `agent.labelGated` + bolinha sem pulso). Elimina a experiência de "agente falso" apontada na auditoria.
- **Agente: prompt refinado** (`route.ts`, pt+en) — PRAZO marca "(escopo base)" (não ancora negociação); PRÓXIMO PASSO empurra pro agendamento/e-mail em vez de fazer pergunta que o widget não aceita; STACK enviesada pra stack de produção (Next.js/TypeScript/Postgres-Supabase/Vercel) em vez de sugerir SaaS de terceiros que a casa já cobre. Validado ao vivo.

### Fixed

- **Métrica "00" no primeiro paint** (`components/metrics.tsx`) — o `useCountUp` começava em 0, então o HTML do servidor (e o crawler do Google, e conexões lentas) mostrava "PRODUTOS NO AR 00". O componente virou server component e renderiza o número real direto no SSR (verificado: `>12<`, `>02<` no HTML cru). Sem count-up a partir do zero.

### Notas (sem mudança de código)

- **`style-src 'unsafe-inline'`**: real, mas tirar exige nonce em todo estilo inline do Next — trabalhoso e arriscado, ROI baixo. Mantido conscientemente.
- **GA 503** (`region1.google-analytics.com`): não é bloqueio de CSP (`region1` está no `connect-src`). Transitório/lado-Google — verificar no GA4 Realtime.

---

## [rev-2.15.2] — 2026-07-18

### Fixed

- **Meta-título com tagline errada** (`lib/i18n/pt.ts`) — `meta.titleTagline` estava "Software de IA que ships pra valer." (variante antiga/inexistente), que aparecia no `<title>` da aba e no título de OG/preview de link. Corrigido para a frase de branding oficial **"Software de IA que realmente ships\*"** (com asterisco), casando com o hero visível. EN já estava correto ("AI software that actually ships.").

---

## [rev-2.15.1] — 2026-07-18

### Fixed

- **Logo do Starck no card estava lavado/branco** (`lib/constants.ts`, `public/clients/starck-2.png`) — a primeira recolorização jogava TODO o marinho `#2C4774` para offwhite, apagando a identidade da marca (o padrão dos outros cards é a cor real da marca, ex.: A Vegana em verde). Corrigido para a variante fiel: a **onda mantém o navy+ciano originais**, e só o wordmark "STARCK" é clareado para ciano `#98D6EB` (o suficiente para ler no `bg-ink`). Asset versionado (`starck.png` → `starck-2.png`) para bustar o cache do otimizador de imagem da Vercel.

---

## [rev-2.15.0] — 2026-07-18

### Added

- **Starck Representações entra na vitrine como 7º case** (`lib/constants.ts`, `lib/i18n/{pt,en}.ts`, `public/clients/starck.png`) — novo item `num: '07'` em `CASES` (`client: 'Starck Representações'`, `href: 'https://starckrepresentacoes.com.br'`, stack `Next.js · Supabase · Resend · Vercel`). Card público (selo `● no ar`), kind "Catálogo B2B · Representação comercial", métrica "Orçamento direto no WhatsApp". O changelog público já registrava a entrega ("plataforma B2B de catálogo entregue", 2026-07-10) — agora o case existe de fato. Logo recolorido do lockup lateral do cliente (marinho `#2C4774` → offwhite `#f0f0f5`, mantendo a onda ciano e o alpha) para ler no card escuro (`bg-ink`), via [[feedback_logo_recolor_pipeline]].

### Changed

- **Métrica "Produtos no ar" deixa de derivar de `CASES.length`** (`lib/constants.ts`, `components/metrics.tsx`) — nova constante `PRODUCTS_LIVE_COUNT = 12`, contagem manual do software realmente rodando: **7 cases de cliente** (Gabriel Nabi, Diskat Presentes, Diskat Ops interno, Cali Garage, A Vegana, Quituteria, Starck) + **5 produtos próprios** (PregApp, ZONA75, Naipe, Pixel FC, Donadão Labs OPS interno). Antes o número mostrava 06 (só os cases), subcontando os produtos próprios que já têm seção própria no site.
- **Métrica "Em construção" 03 → 02** (`lib/constants.ts`) — passa a refletir os 2 projetos em criação. Os projetos em desenvolvimento não são nomeados no site.
- **Jogo renomeado "Faltas Mágicas" → "Pixel FC"** (`lib/constants.ts`, `lib/i18n/{pt,en}.ts`) — `name` neutro (footer), `title` da vitrine e entradas do changelog público passam a exibir só "Pixel FC". Domínio segue `pixelfc.donadaolabs.com`.
- **Título da seção de cases sem número fixo** (`lib/i18n/{pt,en}.ts`) — "Seis produtos rodando." → "Entregas rodando." / "Six products running." → "Delivered and running." — para não driftar a cada case novo nem conflitar com a métrica (12) vs. o grid (7 cards).
- **Bio do fundador alinhada à contagem** (`lib/i18n/{pt,en}.ts`) — "seis produtos no ar" → "mais de dez produtos no ar" / "over ten products live".

---

## [rev-2.14.0] — 2026-07-18

### Added

- **Jogo Pixel FC-Faltas Mágicas na vitrine e no footer** (`lib/constants.ts`, `lib/i18n/{pt,en}.ts`, `public/products/pixelfc.png`) — novo item `pixelfc` em `PRODUCTS` (`tier: playground`, `https://pixelfc.donadaolabs.com`, stack `HTML · Canvas · Supabase`, `status: live`). Entra como 4º card da seção **Produtos próprios**, logo abaixo do Naipe, no mesmo padrão dos jogos: moldura de janela com o domínio, screenshot de gameplay 16:9 (capturado do jogo rodando), selo `◆ NO AR` e chips de stack. O título do card é **"Pixel FC-Faltas Mágicas"** (via `item.title`), enquanto o `name` neutro segue **"Faltas Mágicas"** — usado no footer, onde o jogo passa a ser mais um backlink site-wide de SEO (`PLAYGROUND_PRODUCTS`) ao lado de ZONA75 e Naipe. Entrada correspondente no changelog público (seção Atualizações).

---

## [rev-2.13.3] — 2026-07-14

### Changed

- **Card do PregApp com lockup de marca** (`components/products.tsx`, `lib/i18n/{types,pt,en}.ts`) — o preview do PregApp deixa de ser o screenshot da landing (que cortava o texto e ficava ruim) e passa a mostrar, dentro da mesma moldura de janela, uma composição de marca: **logo falcão-P + "PregApp" + a tagline "Este edital vale a pena?"** (serif itálico, com glow verde sutil). Os jogos (ZONA75, Naipe) seguem com screenshot — o preview agora é condicional por `tier`. Novo campo opcional `tagline` nos items de produto.

---

## [rev-2.13.2] — 2026-07-14

### Fixed

- **Link do LinkedIn quebrado** (`lib/constants.ts`) — `LINKS.linkedin` apontava para o slug errado (`/in/viniciusdonadao`), que abria uma página inexistente. Corrigido para `https://www.linkedin.com/in/vindonadao/`. Propaga pro link no rodapé do Fundador e pro JSON-LD (`sameAs`, `founder.url`).

### Changed

- **Preview dos cards de produtos em "janela de navegador"** (`components/products.tsx`) — o thumbnail deixa de ser o screenshot achatado ocupando o retângulo inteiro e passa a mostrar o print **dentro de uma moldura de janela** (barra com 3 pontos + domínio na URL), com respiro e fundo de grid — um "retângulo dentro do retângulo" que dá o efeito de o site/jogo rodando numa tela. O domínio sai da linha de meta (agora só o status ◆) e vai pra barra da janela.

---

## [rev-2.13.1] — 2026-07-14

### Changed

- **Cards de produtos próprios uniformizados** (`components/products.tsx`) — PregApp, ZONA75 e Naipe passam a usar o **mesmo card/tamanho dos cards de Cases**: thumbnail fixo de 180px (com a fotografia do produto/jogo), status, domínio, título, descrição e stack, num grid `md:grid-cols-2`. Sai o card-destaque full-width do PregApp e a faixa de texto do playground; entra um card único e consistente para os três.

### Added

- **Screenshot do PregApp** (`public/products/pregapp-shot.png`) — captura da landing (`pregapp.com.br`) usada como thumbnail do card, no lugar do lockup de logo.
- **Stack dos jogos** (`lib/constants.ts`) — ZONA75 (`Next.js`, `Supabase`) e Naipe (`HTML`, `Supabase`) ganham `stack`, pareando os cards com o do PregApp.

---

## [rev-2.13.0] — 2026-07-14

Reposiciona e destaca a seção de **produtos próprios**: deixa de ficar escondida entre Founder e FAQ e passa a vir **logo após os projetos de cliente** (Cases), com **fotografia dos jogos** e ênfase de que o Lab não vive só de projeto de cliente.

### Changed

- **Ordem das seções** (`app/[lang]/page.tsx`) — `Products` movido para logo após `Cases`. Renumeração: Products `06 → 04`, Changelog `04 → 05`, Founder `05 → 06` (FAQ segue `07`). Âncoras (`#produtos`, `#changelog`, `#founder`) inalteradas.
- **Ênfase da copy** (`lib/i18n/{pt,en}.ts`) — título passa a "Não é só projeto de cliente." e o sub reforça que criamos/operamos/vendemos as próprias ideias. PregApp descrito como **controle de pregões/licitações no portal PNCP** (antes "busca no PNCP").
- **Playground com fotografia** (`components/products.tsx`) — os jogos (ZONA75, Naipe) saem da faixa de texto e viram **cards com screenshot do jogo** (16:9): arena das esferas do ZONA75 e tabuleiro do Naipe. Novo `GameCard`; PregApp mantém o card-destaque roxo.

### Added

- **Campo `shot`** em `Product` (`lib/constants.ts`) — screenshot 16:9 do produto/jogo. `public/products/{zona75,naipe}.png` (capturados dos jogos no ar, ~200–450 KB).
- **`products.playCta`** (`lib/i18n/{types,pt,en}.ts`) — CTA "jogar" / "play" no rodapé do card de jogo.

---

## [rev-2.12.3] — 2026-07-14

### Changed

- **Preview/OG da home** (`app/[lang]/layout.tsx`, `public/brand/og-home.png`) — o card de compartilhamento da home (WhatsApp/LinkedIn/X) passa a mostrar um render do **hero do site** (headline "Software de IA que realmente ships*" + agente diagnóstico ao vivo) no lugar da capa do brand book. A capa do brand book (`og.png`) segue **exclusiva da página `/brand`** (`app/[lang]/brand/page.tsx` inalterado). `og-home.png`: 1200×630, ~222 KB.

---

## [rev-2.12.2] — 2026-07-14

### Changed

- **Changelog público enxugado** (`lib/constants.ts`, `lib/i18n/{pt,en}.ts`) — a seção `04 · Changelog` passa de 18 entradas verbosas para **6 entradas de uma linha**, reduzindo a altura da seção no site e deixando-a escaneável. Curadoria: as 6 mais recentes trariam **Starck** duas vezes (entregue em 10/07 + "em construção" em 19/06); a duplicata deu lugar à **ORIGEM** (17/06), mantendo variedade e ordem cronológica.

### Removed

- **Selo de versão no rodapé** (`components/footer.tsx`, `lib/i18n/{types,pt,en}.ts`) — removido o item `versão · 2026.05.13 · no ar` do footer (render + tipo `footer.build` + traduções PT/EN). Data fixa desatualizada, sem valor pro visitante.

---

## [rev-2.12.1] — 2026-07-13

### Changed

- **Logo real do PregApp no card** (`components/products.tsx`, `lib/constants.ts`) — o card do PregApp na seção Produtos passa a usar o símbolo da marca (falcão-P, `/products/pregapp.png`, copiado do repo do produto) no lugar do `CaseMark` genérico. `Product` ganhou o campo opcional `logo`; sem ele, o card mantém o `CaseMark` como fallback.

---

## [rev-2.12.0] — 2026-07-12

Nova seção **`06 · Produtos próprios`** entre Founder e FAQ (FAQ passa a `07`), materializando o layer Products do brand book: **PregApp** (produto próprio, card cheio) e **ZONA75 + Naipe** (faixa playground) saem do rodapé e ganham vitrine própria — em **roxo**, sem competir com os cases de cliente.

### Added

- **Seção Produtos próprios** (`components/products.tsx`, `id="produtos"`) — duas trilhas: card cheio roxo pro PregApp (peso de case) e faixa compacta `◆ playground` pros jogos. Renderiza em `/pt` e `/en` a partir do mesmo array. Cor do layer Products (`#7B6BFF`); nunca mistura verde e roxo no mesmo elemento.
- **`PRODUCTS`** como fonte única (`lib/constants.ts`) — campos neutros (`slug`, `name`, `tier`, `url`, `status`, `stack`); textos traduzíveis em `dict.products.items` casados por índice (`lib/i18n/{types,pt,en}.ts`). ORIGEM entra ao lançar (`tier: 'product'`, `status: 'building'`) sem refactor.
- **Tracking GA4** (`components/tracked-product-link.tsx`) — `select_content` com `content_type: own_product | playground` e `item_id: slug` no clique de cada produto (critério de reversão da seção).
- **JSON-LD `ItemList`** dos produtos próprios na home (`app/[lang]/page.tsx`).

### Changed

- **Footer** deriva os jogos de `PRODUCTS` (`tier === 'playground'`) — `LAB_GAMES` aposentado, backlinks de SEO agora saem de uma fonte só.
- **FAQ** renumerado de `06` para `07` (âncora `#faq` inalterada).

---

## [rev-2.11.1] — 2026-07-12

Correções de **responsividade no mobile** na dobra de apresentação: o balão de definição do `*ship` deixava de caber na tela e o botão do nav quebrava em duas linhas.

### Fixed

- **Tooltip do `*ship` cortado no mobile** (`components/ship.tsx`) — o balão era ancorado com `left-0` e largura fixa de `340px`, então vazava a borda direita da viewport e cortava o texto (medido: hero 51px, card 133px, CTA final 193px cortados a 390px). Reescrito para `position: fixed` com posição **medida e travada dentro da viewport** (centraliza sob a palavra, com margem mínima das bordas, recalculando em `scroll`/`resize`). Como agora é `fixed`, o balão também escapa do `overflow-hidden` das seções. Comportamento no desktop inalterado.
- **Botão do nav quebrando em 2 linhas no mobile** (`components/nav.tsx`, `lib/i18n/{types,pt,en}.ts`) — "Agendar diagnóstico →" quebrava em duas linhas e colava no logo em toda largura mobile. Novo rótulo curto (`nav.ctaButtonShort`: `Agendar →` / `Book →`) exibido em telas estreitas via `md:hidden`, mantendo o texto completo no desktop; botão com `whitespace-nowrap`.

---

## [rev-2.11.0] — 2026-07-11

Ampliação da **seção de Projetos (cases)** de 4 → 6, com **A Vegana** e **Quituteria da Fafá** (logos reais extraídos dos repositórios de marca), **+4 entradas** no changelog público e atualização da **bio do fundador**.

### Added

- **Dois novos cases com logo real** — `A Vegana` (`avegana.com.br`, blog editorial + newsletter Brevo) e `Quituteria da Fafá` (`quituteriadafafa.com.br`, e-commerce com fechamento de pedido no WhatsApp) entram em `CASES` (`lib/constants.ts`), com textos PT/EN casados por índice em `lib/i18n/{pt,en}.ts`. Logos no padrão dos demais (PNG transparente, cor da marca sobre card escuro) em `public/clients/a-vegana.png` e `public/clients/quituteria-da-fafa.png` — extraídos de `~/projetos/avegana` (SVG oficial, fundo creme removido via `-transparent`) e do logo original do cliente da Quituteria (wordmark recortado dos azulejos, branco removido, azul clareado para `#6E9AD6` para contraste no card `#070709`).

### Changed

- **Contagem de produtos** — título da seção `Quatro → Seis produtos rodando` (PT) / `Four → Six products running` (EN); a métrica "Produtos no ar" deriva de `CASES.length` e passou de `04 → 06` automaticamente.
- **Bio do fundador** (`founder.bio2`, PT/EN) — de "quatro produtos no ar, três em construção" para "seis produtos no ar".

### Changelog público (home)

- **+4 entradas** (PT/EN casadas por índice, `lib/constants.ts` + `lib/i18n/{pt,en}.ts`, mais recentes no topo): `Donadão Labs OPS` no ar / feature-complete (corrige o status que ainda constava "em construção"), `PregApp` pronto (`pregapp.com.br`), `Starck Representações` concluído (novo cliente) e a própria ampliação dos cases com A Vegana + Quituteria.

---

## [rev-2.10.1] — 2026-06-30

Troca da **foto do fundador** (seção `05 / Fundador`) pela revisão 2.

### Changed

- **`public/founder.jpg` atualizada para a rev2** — nova foto do fundador (blazer preto / camisa branca, ambiente de trabalho), com tratamento fino leve (contraste suave, saturação +3%, nitidez sutil via `unsharp`), sem retoque artificial. Mantida a proporção 1086×1448 (idêntica à anterior), compatível com o quadro `240×280 object-cover` em `components/founder.tsx`. Revisões arquivadas em `public/_founder-revisions/` (`founder-rev1.jpg` = versão anterior, `founder-rev2.jpg` = atual).

---

## [rev-2.10.0] — 2026-06-21

Atualização do **changelog público (home)**: +4 entradas reais posteriores a 12/06 (Starck Representações, ORIGEM, Diskat OPS, backlinks dos jogos no footer), todas com versão PT/EN casada por índice. Inclui o alinhamento prévio da política de privacidade aos subprocessadores reais.

### Changed

- **Política de privacidade alinhada aos subprocessadores reais** — revisão de conformidade (LGPD/RGPD) que aproximou o texto da coleta efetiva do site, em `lib/i18n/{pt,en}.ts` (bloco `privacy.sections`). Passou a declarar **todos os subprocessadores ativos** (antes só Google): **Vercel** (hospedagem + métricas de uso agregadas, sem cookies), **Anthropic** (provedor de IA que processa as perguntas do agente de diagnóstico), **Resend** (envio dos e-mails de notificação de lead) e **Telegram** (notificação interna). Também: declara coleta de **user-agent** (antes só IP); corrige a seção de **retenção** (perguntas/contatos não vão pra banco próprio — ficam na caixa do Google Workspace + Telegram, 24m); e **nomeia o Encarregado/DPO** (Vinicius Donadão). WhatsApp/Z-API e Upstash Redis não foram declarados por não estarem ativos em produção.

### Changelog público (home)

- **+4 entradas novas** no array curado (`lib/constants.ts` + textos i18n em `lib/i18n/{pt,en}.ts`), todas posteriores a 12/06 e em ordem decrescente no topo: **Starck Representações** (novo cliente · sistema de catálogo B2B, em construção · `rfc` · 2026-06-19), **ORIGEM** (novo produto próprio · app mobile de quiz em construção · `rfc` · 2026-06-17), **Diskat OPS** (atualização no painel interno do cliente · `shipped` · 2026-06-15) e **backlinks dos jogos próprios no footer** (Naipe/ZONA75 · SEO site-wide · `infra` · 2026-06-13). Alinhamento por índice mantido entre datas/tags (`constants.ts`) e textos (i18n) — os três arrays têm a mesma contagem/ordem.
- **4 entradas novas** no array curado (`lib/constants.ts` + textos i18n em `lib/i18n/{pt,en}.ts`): Quituteria da Fafá (domínio próprio), PregApp (demo), ZONA75 e Naipe. Correção do alinhamento por índice entre datas/tags (`constants.ts`) e textos (i18n) — os três arrays precisam ter a mesma contagem/ordem.

### Fixed

- **Favicon não atualizava no Chrome** — `app/[lang]/layout.tsx` ganhou `?v=2` nas URLs do favicon (`icons.icon`/`icons.shortcut`) para furar o cache agressivo do Chrome. (Já incluído na rev-2.9.0; mantido aqui como referência.)

### Resolvido (config de painel)

- **GA4 — `generate_lead` marcado como evento-chave** no painel (Exibição de dados → Eventos). A conversão passa a contar a partir da marcação (não-retroativo); falta apenas importá-la como meta no Google Ads quando a campanha for criada.
- **Env de Preview na Vercel — concluída.** `NOTIFICATION_EMAIL` e `RESEND_API_KEY` já estavam em *All Environments*; `NOTIFICATION_FROM` passou a cobrir Production + Preview (Development segue com entrada própria — remetente sandbox do Resend). Redeploy de produção `READY`. A env de Preview entra automaticamente no próximo deploy de preview.

### Pendente (acompanhamento)

- **Política de privacidade — aval jurídico:** a revisão de conformidade técnica está feita (texto fiel à coleta real), mas **falta validação final de um advogado** antes de campanha paga — sobretudo identificação do controlador (hoje sem CNPJ) e enquadramento das bases legais.

---

## [rev-2.9.0] — 2026-06-13

Endurecimento de segurança e conformidade pré-tráfego pago: **CSP estrita com nonce** promovida a enforce, **política de privacidade reforçada** (LGPD/RGPD) e **notificação de lead migrada** pro Google Workspace. Inclui o fix do favicon que não atualizava no Chrome.

### Added

- **CSP estrita com nonce (Report-Only)** — `middleware.ts` gera um nonce por request, injeta em `x-nonce` (request) + `Content-Security-Policy` (request, p/ o Next 14 propagar o nonce aos próprios `<script>`) e devolve a policy estrita (`script-src 'self' 'nonce-…' 'strict-dynamic' https:`, sem `'unsafe-inline'` em script) como `Content-Security-Policy-Report-Only` na response. Layout (`app/[lang]/layout.tsx`) lê o nonce via `headers()` e propaga aos scripts JSON-LD e ao `<GoogleAnalytics>`; o componente GA repassa aos `<Script>` (gtag + bootstrap). Validado local (Chrome headless): **zero violação de CSP de recurso próprio** — GA e Vercel Analytics OK sob `strict-dynamic`.

- **CSP estrita promovida a ENFORCE** (TAREFA 4) — após Report-Only validado limpo em produção (Chrome headless: zero violação em `/pt`, `/en`, `/privacidade`; nonce HTML↔header casando), o middleware passou `Content-Security-Policy-Report-Only` → `Content-Security-Policy` e a CSP loose (Report-Only, `unsafe-inline`) foi removida do `next.config.mjs`. Validado em produção sob enforce: nada bloqueado, GA carrega, demais headers de segurança mantidos. Rollback: `RESPONSE_CSP_HEADER` volta a Report-Only no middleware.

### Changed

- `app/[lang]/layout.tsx` passa a usar `export const dynamic = 'force-dynamic'` — pré-requisito da CSP com nonce (o nonce do HTML precisa casar com o do header, gerado por request). Custo: `/pt` e `/en` renderizam por request (sem cache estático). Demais security headers (HSTS, X-Frame-Options, etc.) preservados no `next.config.mjs`.

- **Política de privacidade reforçada (P0+P1, pré-tráfego pago)** — `lib/i18n/{pt,en}.ts`: novas seções **Base legal** (consentimento, Art. 7º I LGPD / 6(1)(a) RGPD), **Cookies/consentimento/anúncios** (declara ad_storage/ad_user_data/ad_personalization + remarketing Google Ads), **Transferência internacional** (Google EUA · SCC + EU-US DPF), **Retenção** concreta (GA4 14m · contatos 24m), **Direitos** (LGPD + RGPD + ANPD/CNPD) e DPO via contato@donadaolabs.com.

- **Notificação de lead migrada pra caixa do Workspace** — com o domínio `donadaolabs.com` agora no Google Workspace, os e-mails de lead capturado (rota `app/api/diagnose/route.ts`, fluxo `register-email`) passam a usar `contato@donadaolabs.com` tanto como remetente (`NOTIFICATION_FROM`) quanto como destino (`NOTIFICATION_EMAIL`), substituindo o esquema antigo `lead@donadaolabs.com` → `donadaolabs@gmail.com`. Envs atualizadas na Vercel (Production + Development; Preview pendente de ajuste manual via painel). Sem mudança de código — a rota já era env-driven. `.env.example` atualizado. O canal Telegram/push de lead segue inalterado e independente.

### Fixed

- **Favicon não atualizava no Chrome** — o `favicon.svg` já era o logo correto (idêntico ao `logo-mark.svg`), mas o Chrome cacheia favicon por URL de forma agressiva e seguia exibindo a versão antiga rasterizada. As URLs em `app/[lang]/layout.tsx` (`icons.icon` e `icons.shortcut`) ganharam o sufixo `?v=2` (`/brand/favicon.svg?v=2`), forçando o re-fetch em todos os browsers.

### Pendente (acompanhamento pós-release)

- **GA4** (TAREFA 5): marcar `generate_lead` como evento-chave no painel (a tabela de Eventos popula em ~24h).
- Revisão jurídica final da política de privacidade (texto reforçado, mas convém validação de advogado antes de campanha).
- Env de Preview na Vercel: ajustar `NOTIFICATION_FROM`/`NOTIFICATION_EMAIL` manualmente via painel (Production + Development já feitos).

---

## [rev-2.8.0] — 2026-06-03

A página do brand book passa a respeitar o idioma selecionado no site. Antes, `/brand` era uma rota raiz estática fora do segmento `[lang]`, com texto hardcoded em português e `lang="pt-BR"` fixo — então selecionar EN não tinha efeito. Agora a página é localizada em `/[lang]/brand` (PT/EN), com toggle de idioma próprio. O PDF e os assets em `/brand/*` não mudam; a URL curta `/brand` redireciona para o idioma padrão.

### Added
- **`app/[lang]/brand/page.tsx`** — página do brand book localizada (PT/EN), com `generateStaticParams` + `generateMetadata` (canonical/OG por locale) e toggle de idioma no topbar.
- **Bloco `brand`** em `lib/i18n/{types,pt,en}.ts` — todos os textos da UI da página (hero, botões, preview, cards).
- **Redirect `/brand` → `/pt/brand`** em `next.config.mjs` (espelha `/` → `/pt`). Assets `/brand/*.*` não são afetados (match exato).
- Rotas `/pt/brand` e `/en/brand` no `app/sitemap.ts`.

### Changed
- **`components/nav.tsx`** — links de rota no nav agora recebem o prefixo de locale (`/{lang}/brand`); âncoras (`#secao`) seguem inalteradas.

### Removed
- **`app/brand/page.tsx`** e **`app/brand/layout.tsx`** — substituídos pela versão localizada. `app/brand/README.md` e os assets em `public/brand/` permanecem.

---

## [rev-2.7.0] — 2026-06-03

Implementação da **Auditoria 2.0** (segurança, LGPD, SEO técnico, conversão e acessibilidade). Parte da auditoria já estava no ar desde a `rev-2.5.0` (Consent Mode v2 default + banner LGPD) — esta release fecha os gaps restantes. CSP entra em **Report-Only** (observação por ~1 semana antes de virar enforce).

### Added
- **CSP `Content-Security-Policy-Report-Only`** em `next.config.mjs` — política adaptada ao stack real (GA4, Vercel Analytics/Speed Insights, iframe do brand book, form do agente). Não bloqueia nada ainda; só registra violações.
- **Página `/[lang]/privacidade`** (`app/[lang]/privacidade/page.tsx`) — Política de Privacidade bilíngue (PT/EN) com design system, `generateStaticParams` + `generateMetadata` + `hreflang`. Conteúdo i18n em `lib/i18n/{pt,en}.ts` (`privacy`).
- **Link "Política de Privacidade"** no rodapé (`components/footer.tsx`), apontando para `/{lang}/privacidade`.
- **JSON-LD `WebSite`** (global, em `app/[lang]/layout.tsx`) e **`FAQPage`** (na home, gerado a partir das respostas reais visíveis em `dict.faq.items`). O `Organization` já existia.
- **Componente `TrackedCalLink`** (`components/tracked-cal-link.tsx`) — link de agendamento que dispara o evento de conversão `generate_lead` no GA4 (`cta_location`).
- **Link estático de agendamento no herói** (SSR) como fallback de conversão caso o JS do agente falhe (`hero.scheduleCta`).
- **Evento `diagnostic_start`** no agente ao rodar um diagnóstico.
- Rotas `/pt/privacidade` e `/en/privacidade` no `app/sitemap.ts` (prioridade 0.2).

### Changed
- CTAs cal.com do nav, CTA final e blocos do agente (cap diário, rate limit, email gate) agora usam `TrackedCalLink` — rastreiam conversão e ganham `rel="noopener noreferrer"`.

### Fixed
- **a11y:** input principal do agente ganha `aria-label` (`agent.inputAria`) — não tinha `<label>` visível.
- **Segurança de links:** `rel="noreferrer"` → `rel="noopener noreferrer"` nos links externos de `cases.tsx`, `metrics.tsx` e `live-agent.tsx`.

### Note
- A CSP está em **Report-Only**. Após ~1 semana sem violações legítimas no console, trocar a chave para `Content-Security-Policy` (enforce) em `next.config.mjs`.
- A página de privacidade é informativa — revisar base legal, retenção e indicação de DPO antes de tratar como parecer jurídico (nota já visível na própria página).

---

## [rev-2.6.2] — 2026-06-03

Changelog público (seção `#changelog` da home) refrescado pra refletir o movimento recente do estúdio. As 5 entries antigas (até 24/05) dão lugar aos marcos das últimas duas semanas, com rotação natural — as mais velhas (site bilíngue, Quituteria da Fafá, Diskat, agente WhatsApp) saem da vitrine pública. Label `shipped` mantida (vem de "realmente *ships*", carro-chefe do branding). Datas editoriais/aproximadas.

### Changed
- **`lib/constants.ts`** (`CHANGELOG`) — 5 entries substituídas (`date` + `tag`): OPS (`rfc`), A Vegana (`shipped`), Brand book v2 (`shipped`), Gabriel Nabi (`shipped`), GA4/LGPD (`infra`).
- **`lib/i18n/pt.ts`** (`changelog.entries`) — textos PT alinhados às novas entries.
- **`lib/i18n/en.ts`** (`changelog.entries`) — textos EN alinhados às novas entries.

---

## [rev-2.6.1] — 2026-05-30

O preview de compartilhamento da home (`/pt`, `/en`) passa a usar a imagem oficial do brand book v2 (`/brand/og.png`, verde) em vez do card gerado dinamicamente por `/api/og` (visual antigo roxo). Alinha o OG da home ao da rota `/brand`, que já usava a peça nova. Remove a rota dinâmica e as fontes que só ela consumia.

### Changed
- **`app/[lang]/layout.tsx`** — `openGraph.images` e `twitter.images` agora apontam para `/brand/og.png` (1200×630) em vez de `/api/og`.

### Removed
- **`app/api/og/route.tsx`** — rota de OG dinâmico aposentada (substituída pela imagem estática).
- **`public/fonts/InterTight-600.ttf`**, **`public/fonts/InterTight-800.ttf`** — fontes consumidas exclusivamente pela rota `/api/og` removida.
- **`public/brand/monogram-dd-accent.svg`** — asset sem referências no código.

### Note
- Os scrapers (LinkedIn, WhatsApp, Meta) mantêm cache do preview por URL. Após o deploy, forçar re-scrape via LinkedIn Post Inspector / Meta Sharing Debugger.

---

## [rev-2.6.0] — 2026-05-29

Nova rota pública `/brand` publica o brand book v2 (`rev-0.2`) como página dedicada — header + preview em `<iframe>` + download direto. O PDF fica acessível por uma URL estável (`/brand/latest.pdf`) que aponta sempre para a revisão canônica atual, então ao subir uma `rev-0.3` basta trocar o destino no rewrite. OG card próprio (`article`, 1200×630) pra compartilhamento. Link **Brand** entra no nav PT/EN.

### Added
- **`app/brand/page.tsx`** — página da rota `/brand`: apresentação do brand book v2, preview embed do PDF e download.
- **`app/brand/layout.tsx`** — metadata da rota: `og:type` `article`, OG card dedicado (`/brand/og.png`, 1200×630), título/descrição próprios.
- **`public/brand/brand-book-rev-0.2.pdf`** — brand book v2 (`rev-0.2`), 1.3 MB. Versão canônica atual servida em `/brand/latest.pdf`.
- **`public/brand/og.png`** — OG card da rota `/brand` (1200×630).
- **Rewrite `/brand/latest.pdf` → `/brand/brand-book-rev-0.2.pdf`** em `next.config.mjs` — URL pública estável e independente da revisão. Próxima rev só troca o destino.
- **Link `Brand` no nav** (PT e EN) — aponta para `/brand`.

### Changed
- **`X-Frame-Options`** `DENY` → `SAMEORIGIN` em `next.config.mjs` — permite o preview do brand book em `<iframe>` na própria origem. Embeds de terceiros continuam bloqueados (proteção contra clickjacking mantida).

---

## [rev-2.5.1] — 2026-05-24

Hero PT (`actually` → `realmente`) + Changelog público refrescado com trabalhos dos últimos dias (novo cliente + auditorias + i18n + analytics).

### Changed
- **`hero.headlineEm`** PT: `actually ships` → `realmente ships`. Toda a expressão segue dentro do `<Ship>` (gradient italic + tooltip). Padrão simétrico com EN `actually ships`.
- **`hero.headlineConnector`** PT: mantém `que` (simétrico com EN `that`).
- **Changelog público (5 entries)** — atualizado pra refletir movimento recente do estúdio:
  1. `2026-05-24` infra · GA4 + Consent Mode v2 + banner LGPD (donadaolabs.com)
  2. `2026-05-23` shipped · Site bilíngue PT/EN com SEO duplo + Live Agent em 2 idiomas
  3. `2026-05-22` shipped · **Quituteria da Fafá** (novo cliente · MVP e-commerce + checkout WhatsApp)
  4. `2026-05-21` infra · **Diskat Presentes** (auditoria Cowork · RLS + LGPD + GA4)
  5. `2026-05-02` agent · Agente WhatsApp em produção (38s/lead) — mantida da rev anterior, vende o produto principal
- **Removidas:** Redesign UI rev-2.1.0 (2026-05-19), email setup (2026-05-19), Diskat Ops forecasting (2026-05-09), Cloudflare Tunnel (2026-04-24). 4 entries antigas saem pra dar espaço pras novas, mantendo padrão de 5 totais (rev-2.2.1).
- **EN dictionary** também recebeu as 5 entries traduzidas — simétrico com PT.

### Notes
- **Datas estimadas** pra entries 3 e 4 (Quituteria + Diskat audit) — user pode ajustar via PR direto em `lib/constants.ts` se necessário.
- **Changelog vira vitrine** do estúdio, não só do donadaolabs.com. Mostra clientes reais sendo movimentados, não só features internas.

---

## [rev-2.5.0] — 2026-05-24

GA4 + Consent Mode v2 + banner LGPD — wiring de analytics pronto pra tráfego pago (Google Ads/LinkedIn/Meta). Sem `NEXT_PUBLIC_GA_MEASUREMENT_ID` o código fica inerte (zero impact até ligar).

### Added
- **`lib/gtag.ts`** — wrapper tipado pro `window.gtag`. Funções: `pageview(url)`, `event(name, params)`, `setConsent(granted)`. Guard `isGAEnabled()` baseado em `NEXT_PUBLIC_GA_MEASUREMENT_ID`.
- **`components/google-analytics.tsx`** ([components/google-analytics.tsx](components/google-analytics.tsx)) — injeta gtag.js + bootstrap Consent Mode v2 (default `denied` em todos os 4 storage types: ad_storage, ad_user_data, ad_personalization, analytics_storage). Pageview tracker via `usePathname` + `useSearchParams` (App Router não tem `router.events`).
- **`components/consent-banner.tsx`** — banner LGPD bottom-left, dismissible, persiste decisão em `localStorage['dl_consent_v1']`. Não renderiza se GA não configurado. Estados: `null` → mostra banner; `'granted'` → atualiza consent no mount; `'denied'` → mantém default denied.
- **`Dictionary['consent']`** ([lib/i18n/types.ts](lib/i18n/types.ts)) — `{ message, accept, reject }` traduzidos. PT: "Usamos cookies pra entender o uso do site e melhorar a experiência. Conforme LGPD." EN: "We use cookies to understand site usage and improve experience. Per LGPD/GDPR."
- **Evento custom `agent_run`** — disparado em [components/live-agent.tsx](components/live-agent.tsx) após resposta do Claude voltar com sucesso. Params: `{ lang: 'pt' | 'en', has_email: boolean }`. Permite filtrar quem rodou diagnóstico (mid-funnel) — futura conversão pra Google Ads.

### Changed
- **`app/[lang]/layout.tsx`** — `<GoogleAnalytics />` + `<ConsentBanner dict={...} />` adicionados ao `<body>` (depois dos `children`, antes do Vercel Analytics). Mantém Vercel Analytics + Speed Insights operando em paralelo.

### Configuration (action needed)
1. **Criar propriedade GA4** em [analytics.google.com](https://analytics.google.com) na conta `donadaolabs@gmail.com`.
2. **Pegar Measurement ID** (formato `G-XXXXXXXXXX`) em Admin → Data Streams → Web.
3. **Adicionar `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX`** em:
   - `.env.local` (dev)
   - Vercel env vars (Production + Preview + Development)
4. Redeploy. Sem o env var, `<GoogleAnalytics />` retorna `null` e `<ConsentBanner />` não mostra banner — zero impacto.

### Notes
- **Privacy stance:** Consent Mode v2 default denied = LGPD compliance. Visitantes que **recusam** ainda contribuem pra agregados via "consent pings" cookieless (modelagem GA4), mas sem identificação individual ou remarketing.
- **Não conflita com Vercel Analytics** — os dois rodam lado a lado. Vercel = pageviews privacy-first; GA4 = funnel + atribuição + Ads integration.
- **Tráfego pago next steps**: depois do baseline de 2-4 semanas, ligar Google Ads + criar conversion event `agent_run` no GA4 (Admin → Events → Mark as conversion). Eventos adicionais recomendados pra expansão futura: `click_cta_cal` (botões de cal.com), `agent_email_captured` (email gate), `switch_language` (toggle PT/EN).

---

## [rev-2.4.7] — 2026-05-23

Live Agent (diagnóstico via Claude) ganha tradução EN **completa** — UI inteira + system prompt do Claude. Antes vazava 100% em PT na aba EN (UI e resposta).

### Added
- **`Dictionary['agent']`** ([lib/i18n/types.ts](lib/i18n/types.ts)) — ~25 strings UI consolidadas: `label`, `placeholder`, `placeholderDisabled`, `btnLabel`, `btnLoading`, `analyzing`, `examples[]`, `exampleAriaTemplate`, `emailInputPlaceholder`, `emailGate.{eyebrowPlan, eyebrowContinue, title, sub, cta, ctaLoading, success, altQuestion, altButton}`, `blockedMessage`, `dailyCap.{eyebrow, message, button}`, `rateLimit.{eyebrow, message, altQuestion, altButton}`, `errorOffline`, `privacy`.
- **EN agent strings** — examples em inglês ("i have a shopify e-commerce…"), email gate ("Want the full plan + roadmap…"), errors ("ERROR: agent offline…"), LGPD privacy nota traduzida.
- **`exampleAriaTemplate`** — template com placeholder `{example}` (replaced inline). Antes era string interpolada hardcoded em PT no componente.

### Changed
- **`components/live-agent.tsx`** — recebe `dict: Dictionary` como prop, consome `dict.agent.*` em vez de `AGENT.*` (constants) e strings hardcoded. ~15 strings que estavam dentro do JSX viraram dict-driven.
- **`components/hero.tsx`** — passa `dict={dict}` pra `<LiveAgent />`.
- **PT `agent.label`**: `agent diagnóstico` → `agente diagnóstico`.
- **PT `agent.errorOffline`** / `dailyCap.message`: `agent offline/já rodou` → `agente offline/já rodou`.

### Added (API)
- **`/api/diagnose` aceita `lang: 'pt' | 'en'`** no payload ([app/api/diagnose/route.ts](app/api/diagnose/route.ts)). Default `pt` (mantém compat).
- **`buildPrompt(question, lang)`** — split do system prompt do Claude em duas variantes:
  - PT: `Você é o agente de diagnóstico do Donadão Labs (lab brasileiro de software IA-first)... DIAGNÓSTICO / SOLUÇÃO / STACK SUGERIDA / PRAZO / PRÓXIMO PASSO`
  - EN: `You are the diagnosis agent for Donadão Labs... DIAGNOSIS / SOLUTION / SUGGESTED STACK / TIMELINE / NEXT STEP`
- **`normalizeLang(value)`** — sanitiza input do client. Qualquer valor != 'en' vira 'pt'. Defensive contra payload manipulado.

### Changed (API/component)
- **`components/live-agent.tsx`** — `CallPayload` ganha `lang: Locale`. Passado no POST `/api/diagnose`. UI inteira agora dict-driven (~25 strings UI consolidadas em `dict.agent.*`).
- **`components/hero.tsx`** — recebe `lang: Locale` como prop, propaga pra `<LiveAgent lang={lang} dict={dict} />`.
- **`app/[lang]/page.tsx`** — passa `lang={params.lang}` pro `<Hero />` (antes só Nav recebia).

### Notes
- **Output parser do AgentOutput** (regex `^([A-ZÀ-Ú\s]+):\s*(.+)$`) funciona em ambos idiomas — labels PT (`DIAGNÓSTICO`, `SOLUÇÃO`) com acentos via `À-Ú` range, e EN (`DIAGNOSIS`, `SOLUTION`) ASCII puro.
- **Notificações pro founder** (Telegram + WhatsApp + Email) seguem em PT — quem recebe é o founder brasileiro, idioma da resposta do Claude não importa pra esse canal.
- **`AGENT.apiEndpoint`** em `lib/constants.ts` permanece — config técnica idioma-neutra.

---

## [rev-2.4.6] — 2026-05-23

Cases header + header/footer status — última leva de termos em inglês visíveis no PT (Cases, mockup, live, build).

### Changed
- **`cases.eyebrow`** PT: `Cases · 2025–2026` → `Projetos · 2025–2026`. Alinha com o nav PT (`Projetos`) — categoria fica consistente em todo o site.
- **`cases.title`** PT: `Quatro produtos rodando. Sem mockup.` → `Quatro produtos rodando. Sem firula.`. Brand voice direto/brasileiro, casa com `Sem teatro` (approach) e `Sem maquiagem` (changelog) e o "sem promessa furada" do Hero.
- **`cases.liveLabel`** PT: `live` → `no ar`. Selo nos cards (verde, ● bolinha pulsante).
- **`nav.statusPill`** PT: `live · operando · 2 slots jul/26` → `no ar · operando · 2 slots jul/26`. Pill verde no canto direito do header.
- **`footer.build`** PT: `build · 2026.05.13 · live` → `versão · 2026.05.13 · no ar`.

### Notes
- **Padrão "live" em PT:** `no ar` em contextos técnicos (header, footer, cases). `ao vivo` mantido só no `founder.badge` (mais humano/emocional, casa com "founder · live streaming").
- **EN intocado** — `live`, `build`, `Cases`, `mockup` continuam naturais em inglês.

---

## [rev-2.4.5] — 2026-05-23

Changelog tags & entries traduzidas, Founder role no dict, e fix de spacing no CTA pro `*` do Ship não cruzar o subtítulo.

### Added
- **`Dictionary['changelog'].tagLabels`** ([lib/i18n/types.ts](lib/i18n/types.ts)) — record `{ shipped, agent, infra, rfc, hotfix }` traduzido por idioma. PT mantém wordplay de marca: `shipped → shipado` (vs. literal "entregue"). Outras tags ficam universais.
- **`Dictionary['changelog'].entries[]`** — array indexado por posição (mesma ordem de `CHANGELOG` em constants) com `text` traduzível. Permite EN ter Changelog 100% inglês sem duplicar `date`/`tag` em constants.
- **`Dictionary['founder'].role`** — cargo do founder ("Cientista da Computação · Fundador" / "Computer Scientist · Founder"). Antes vinha de `FOUNDER.role` em constants (compartilhado, sempre em EN).
- **EN Changelog completo** — 5 entries traduzidas pra inglês. Antes ficavam em PT mesmo na aba EN (vazamento de escopo da rev-2.4.0).

### Changed
- **`founder.badge`** PT: `founder · ao vivo` → `fundador · ao vivo`. EN mantém `founder · live`.
- **`changelog.entries[2]`** PT: "novo módulo de previsão de estoque com forecasting semanal" → "novo módulo de previsão semanal de estoque" (remove anglicismo + redundância).
- **`changelog.entries[3]`** PT: "Agent de qualificação" → "Agente de qualificação".
- **`components/changelog.tsx`** — `c.tag` agora roteia por `dict.changelog.tagLabels[c.tag]`. `c.text` substituído por `dict.changelog.entries[i].text`.
- **`components/founder.tsx`** — exibe `dict.founder.role` em vez de `FOUNDER.role` (constants).
- **`components/cta.tsx`** — sub `mt-5.5` → `mt-10`. Aumenta gap entre h2 (com `*` superscript do Ship) e parágrafo, evitando a dotted-underline do "ship?" colidir com a 1ª linha do subtítulo em viewports wide. Universal — funciona em PT ("Pronto para ship?*") e EN ("Ready to ship?*").

---

## [rev-2.4.4] — 2026-05-23

Back dos service cards PT — última leva de termos em inglês que ainda vazavam quando o usuário virava o card pra ver o lado técnico.

### Changed
- **`services.items[0]`** (Apps): `Apps from scratch` → `Apps do zero`, `Legacy rescue` → `Resgate de legado`, body atualizado, bullet `Deploy em 2–6 semanas` → `Entrega em 2–6 semanas`.
- **`services.items[1]`** (CRM/SaaS): body `Queries em ms, dashboards reais` → `Consultas em ms, painéis reais`. Bullets idem.
- **`services.items[3]`** (Infra): `Full setup` → `Setup completo`, `Bundled` (techLabel) → `Incluso`, body `monitoramento bundled` → `monitoramento inclusos`.

### Notes
- **Mantidos em inglês intencionalmente** (jargão tech adotado em PT BR): `Full-stack`, `stack frankenstein`, `Multi-tenant`, `SaaS`, `CRM`, `DNS`, `CI/CD`, `SSL`, `SLA`, `Backups`. Trocar esses faria o copy soar acadêmico/distante do mercado.
- **`services.items[2]`** (IA agents) já estava 100% PT desde rev-2.4.3.

---

## [rev-2.4.3] — 2026-05-23

PT vira PT pra valer — substitui todas as ocorrências visíveis de **AI** por **IA** e adiciona tooltip "ship*" também no pillar 02 (Build).

### Added
- **`Dictionary['ship'].short`** ([lib/i18n/types.ts](lib/i18n/types.ts)) — variante resumida do tooltip pra contextos secundários (pillars, cards, callouts). Componente `Ship` ganha prop `variant?: 'full' | 'short'` (default `full`).
- **`Dictionary['approach'].items[].titleShipWord?`** — quando presente, a palavra dentro de `title` vira `<Ship variant="short">{word}</Ship>` (com gradient italic). Habilitado no pillar 02 (`titleShipWord: 'ships'` em PT e EN).
- **`Dictionary['meta'].titleTagline`** — tagline curto exibido em `<title>`. Antes vinha de `SITE.tagline` (compartilhado). Agora idioma-aware: PT = "Software de IA que ships pra valer.", EN = "AI software that actually ships."
- **`components/approach.tsx::renderPillarTitle()`** — splita o title na `titleShipWord` e injeta `<Ship variant="short">`. Fallback pra texto puro se a palavra não existir no title.

### Changed
- **`lib/i18n/pt.ts`** — todas as ocorrências visíveis de **AI** → **IA**:
  - `hero.badge`: "AI Software Lab" → "IA Software Lab"
  - `hero.headline`: "AI software" → "Software de IA"
  - `hero.headlineConnector`: "that" → "que" (gramática casa com "Software de IA que ships")
  - `meta.description`: "Lab AI-first … AI agents" → "Lab IA-first … agentes de IA"
  - `services.items[2]` (AI agents card): "Automação com AI" → "Automação com IA", "AI agents" → "Agentes de IA", techBody/techLabel idem
  - `approach.items[2].title`: "Camada de AI agents" → **"Camada de agentes de IA"**
  - `approach.items[2].body`: "agents que automatizam … AI que tira trabalho" → "agentes que automatizam … IA que tira trabalho"
  - `approach.sub`: "Quase tudo em AI hoje" → "Quase tudo em IA hoje"
  - `founder.bio1`, `founder.bio2`: "AI agents" → "agentes de IA"
  - `faq.items[1].a`: "AI agent layer" → "Camada de agentes de IA"
- **`app/[lang]/layout.tsx`** — `<title>` agora usa `dict.meta.titleTagline` em vez de `SITE.tagline`. Pro Google e pra aba do browser, cada idioma vira seu próprio tagline.

### Notes
- **Pillar 02 "Software que ships"** — agora exibe `ships*` com tooltip (gradient italic, hover/click revela definição resumida). Mesmo tratamento usado no Hero e no CTA, mas com versão curta da explicação.
- **Tooltip resumido vs completo**: full = "Software no ar, funcionando, gerando venda. Não é demo, não é promessa, não é projeto que trava no meio." / short = "Software no ar, gerando venda."
- **Mantidos em inglês intencionalmente** (termos de SEO universais, fora do copy visível):
  - `metadata.keywords` em `app/[lang]/layout.tsx` (AI software, AI agents, AI development)
  - `JSON-LD knowsAbout` (AI software, AI agents) — schema.org pro Google entender o nicho
  - **EN dictionary** segue como tá — "AI software / AI agents" são naturalmente em inglês

---

## [rev-2.4.2] — 2026-05-23

Nav PT despinglesa — `Cases / Founder / Changelog / FAQ` viram `Projetos / Fundador / Atualizações / Dúvidas`. Visualmente, o nav PT vinha misturando português e jargão técnico em inglês.

### Changed
- **`lib/i18n/pt.ts`** — labels do nav PT traduzidos. Âncoras (`#cases`, `#founder`, etc) **não mudam** porque os IDs dos sections continuam neutros (mantém PT e EN apontando pros mesmos anchors).

### Notes
- Nav EN segue como estava (`Approach · Cases · Founder · Changelog · FAQ`) — palavras já em inglês, sem mudança.

---

## [rev-2.4.1] — 2026-05-23

Cards de Cases ganham tradução EN. Visualmente ficava estranho ter os 4 cards em PT no meio da home internacional.

### Added
- **`Dictionary['cases'].items[]`** ([lib/i18n/types.ts](lib/i18n/types.ts)) — array indexado por posição com `kind`, `title`, `desc`, `metric` traduzíveis. Campos neutros (num, client, href, internal, stack, logo) permanecem em [lib/constants.ts](lib/constants.ts).
- **`Dictionary['cases'].internalAria`** — aria-label específico do card interno ("sistema interno, sem link público" / "internal system, no public link"). Antes vinha hardcoded em PT no JSX.
- **Tradução EN dos 4 cases**: Gabriel Nabi (Pet Photography), Diskat Presentes (3D printing e-commerce), Diskat Ops (internal operations dashboard), Cali Garage (auto repair landing).

### Changed
- **`components/cases.tsx`** — função `localizeCase(c, item)` funde `CASES[i]` (constants) com `dict.cases.items[i]` (i18n). Mantém ordem e a chave `meta` (legado).

---

## [rev-2.4.0] — 2026-05-23

Suporte bilíngue PT/EN com rotas dedicadas (`/pt`, `/en`) para atrair interessados internacionais — investidor, cliente gringo, recruiter — sem perder SEO em PT.

### Added
- **`lib/i18n/`** — nova estrutura de dicionários tipados. `config.ts` (locales + defaults), `types.ts` (contrato `Dictionary`), `pt.ts`, `en.ts`, `index.ts` (loader `getDictionary(lang)`). PT segue como `DEFAULT_LOCALE`.
- **`app/[lang]/`** — segmento dinâmico vira o ROOT layout do App Router. `[lang]/layout.tsx` define `<html lang>` dinâmico (`pt-BR`/`en-US`), metadata com `alternates.languages` + `openGraph.locale`/`alternateLocale` por idioma. `[lang]/page.tsx` consome o dict server-side e propaga via props.
- **`middleware.ts`** — redireciona `/` → `/pt` (307). Detecta locale no path, bypass de `/api/*`, `/brand/*`, `/clients/*`, `/sitemap.xml`, `/robots.txt` e static assets.
- **`components/language-switch.tsx`** — toggle no nav (server-side `<Link>`, sem JS). Em `/pt` mostra "EN", em `/en` mostra "PT". Escondido em mobile (`md:inline-flex`) — voltará via menu mobile em rev-2.4.1 se necessário.
- **Tradução EN** — todo copy estático: Hero, Metrics labels/subs, Stack label, Services (4 itens × accessible/technical/bullets), Approach (3 pillars), Cases section header + labels live/internal, Manifesto, Changelog header, Founder eyebrow/title/sub/bio1/bio2/badge, FAQ (5 entradas Q&A), CTA, Ship tooltip, Footer, Nav status pill + CTA, 404. Hero `actually ships` permanece intencionalmente em inglês nos dois idiomas (wordplay de marca).
- **`app/sitemap.ts`** — agora inclui `/pt` (priority 1) e `/en` (priority 0.9), cada um com `alternates.languages` (`pt-BR`, `en-US`, `x-default=pt`) para `<xhtml:link rel="alternate" hreflang="…">` no XML.

### Changed
- **Todos os componentes consumidores de copy** — passaram a receber `dict: Dictionary` como prop server-side. Componentes afetados: `nav`, `hero`, `metrics`, `stack`, `services`, `service-card`, `approach`, `cases`, `manifesto`, `changelog`, `founder`, `faq`, `cta`, `ship`, `footer`. ServiceCard refatorado para receber `item` + `num` (string formatada) + `labels` (3 strings UI), removendo dependência de `Service.id` que não existia no dict.
- **`app/[lang]/not-found.tsx`** — substitui `app/not-found.tsx`. Copy traduzido para EN como default (visitor perdido pode estar em qualquer idioma; o 404 vive dentro do segment).
- **Constants que SOBRARAM em `lib/constants.ts`** (idioma-neutros): `SITE`, `LINKS`, `HEADER`, `THROUGHPUT` (chart), `METRICS` (valores + hrefs; labels/subs vêm do dict), `CLIENT_LOGOS`, `CASES` (mantido em PT por escolha de escopo — Cases não traduzidos nesta rev), `STACK_CHIPS`, `CHANGELOG`, `FOUNDER` (name/role/photo — bio veio pro dict), `AGENT` (Live Agent fica em PT inteiramente nesta rev).

### Notes
- **Escopo intencional do EN**: copy estático (Hero, Services, FAQ, Manifesto, CTA, etc). Cases (cards), Changelog (entradas históricas), Live Agent (UI + API `/api/diagnose`) ficam em PT — agendado para rev-2.5.x se necessário.
- **SEO duplo**: Google indexa `/pt` e `/en` separadamente via hreflang. OG card e meta description diferem por idioma. Link direto pra LinkedIn: `donadaolabs.com/en`.
- **`<html lang>` dinâmico**: o App Router exige que `<html>` esteja num root layout único. A solução foi mover `app/layout.tsx` → `app/[lang]/layout.tsx` (esse vira ROOT) e usar middleware pra redirecionar `/`. Não há mais `app/layout.tsx` na raiz.
- **Live Agent permanece em PT**: o `/api/diagnose` recebe pergunta em qualquer idioma e o Claude responde em PT. Ajuste por idioma exigiria parâmetro `lang` na API + system prompt bilíngue (fora do escopo desta rev).

---

## [rev-2.3.2] — 2026-05-23

Refresh editorial da faixa Metrics — remove valores aspiracionais/que vencem no calendário e amarra "Produtos no ar" à fonte de verdade (CASES).

### Added
- **`Metric.href?: string`** ([lib/constants.ts](lib/constants.ts)) — quando presente, o `MetricCard` é renderizado como `<a>` clicável com hover sutil (bg-white/2%). External link detectado automaticamente (target=_blank + rel=noreferrer).

### Changed
- **`Produtos no ar`** — não vive mais em `METRICS`. Agora é derivado dinamicamente de `CASES.length` em [components/metrics.tsx](components/metrics.tsx). Nunca drifta quando você adiciona/remove case. Eliminate o risco de "site diz 04 mas tem 5 cases listados".
- **`Em construção`** — sub `'paralelos · Q2/26'` → `'no laboratório'`. Tira a âncora trimestral (que vencia em julho) e casa com a brand "Donadão Labs".
- **`Próximo slot`** — value `'JUL'` → `'02'`, sub `'2 vagas · 2026'` → `'vagas abertas · agendar →'`. Card vira **clicável** para `https://cal.com/donadaolabs/diagnostico`. Atemporal (não vence no calendário) e vira micro-CTA.
- **`Uptime do portfólio · 99.9%`** → **`Zero quedas · 0 incidentes em 2026`**. Métrica era aspiracional (sem monitor real). Substituído por número verificável e fácil de defender. Se algo cair, troca pra `1` e atualiza o ano.

### Notes
- Total de cards mantido em 4. Layout grid 2x2 (mobile) / 4-col (desktop) inalterado.
- Animação count-up preservada quando `value` começa com número (`'04'`, `'03'`, `'02'`, `'0'` todos animam).

---

## [rev-2.3.1] — 2026-05-23

### Fixed
- **`components/live-agent.tsx`** — Click nos chips de exemplo (`↳ tenho um e-commerce…` etc) disparava o agent imediatamente via `void run(ex)` no `onClick`. Resultado: clique acidental queimava a cota do IP/clientId sem o visitante ter chance de revisar ou editar o texto. Fix: removida a chamada `run(ex)`; agora o click apenas `setInput(ex)` + foca o input via `inputRef.current?.focus()`. Visitante precisa clicar explicitamente em **RODAR DIAGNÓSTICO** para enviar.
- Adicionado `aria-label` descritivo nos chips deixando claro pra screen-readers que clicar apenas preenche, não envia.

---

## [rev-2.3.0] — 2026-05-21

Implementação do **Path A do audit do Diskat Ops** — resolve o card de case
que tinha `href="#"` (âncora vazia, affordance de clique falsa). Cases agora
suportam duas categorias visuais: público (verde, clicável) e interno (roxo,
sem link). A hierarquia roxo/verde estabelecida na rev-2.1.0 ganha um novo
sinal: **roxo = restrito/interno**, além do papel anterior de "capítulo do site".

### Added
- **`lib/constants.ts` — interface `Case`**: novo campo opcional `internal?: boolean` + tipo de `href` ampliado pra `string | null` (permite expressar "sistema interno, sem demo pública" no schema).

### Changed
- **`components/cases.tsx`**: `CaseCard` agora ramifica em duas variantes:
  - **Público (`internal !== true`)**: `<a href={c.href}>` com hover lift, selo `● live` verde no canto superior direito, kind label `${client}.app`, pill do número e métrica em verde. Inalterado em relação à rev-2.2.x.
  - **Interno (`internal === true`)**: `<article>` sem `href`, sem cursor pointer, sem hover lift. Selo `◆ interno` em roxo, kind label `${client} · interno` (sem `.app` que sugeria subdomínio público), pill do número e métrica em roxo. Borda do thumbnail vira roxa sutil no hover.
- **Diskat Ops entry**: `href: '#'` → `href: null` + `internal: true`. `desc` reescrito conforme audit: "Sistema interno do cliente — sem demo pública, mas o resultado fala. Painel enxuto pra acompanhar vendas, estoque e performance, sem cair no excesso de uma ERP cara."

### Notes
- **Path B do audit** (página de case completa em `app/cases/diskat-ops/page.tsx` com header, contexto, solução, screenshots anonimizadas, resultado e CTA) fica como rev separada — requer screenshots reais do cliente (com dados anonimizados, princípio LGPD) que ainda não foram fornecidas.
- A11y: `aria-label` no `<article>` interno explicita "sistema interno, sem link público" pra screen readers.

---

## [rev-2.2.1] — 2026-05-20

Atualização das entries do `Changelog` público (componente do site) — mantém honrada a promessa "lab vivo" agora que o subtítulo foi neutralizado na rev-2.2.0. Data mais recente passa a ser de ontem (2026-05-19), não mais 10 dias atrás.

### Changed
- **`lib/constants.ts` — array `CHANGELOG`**: substituídas as 2 entries mais antigas (`2026-04-15 shipped: Gabriel Nabi · agenda integrada com Stripe` e `2026-04-03 rfc: RFC interno · padronização de observabilidade pra agents em produção`) por 2 novas baseadas em fatos reais dessa semana:
  - `2026-05-19 shipped: Redesign UI · service cards com flip 3D + hierarquia visual roxo/verde estabelecida.`
  - `2026-05-19 infra: Email do estúdio migrado pro domínio próprio — lead@donadaolabs.com via Resend + catch-all.`

### Fixed
- **`components/live-agent.tsx`** — LiveAgent vazava da viewport em mobile. 3 causas:
  - `AgentOutput` usava `grid-cols-[130px_1fr]` com label fixa de 130px e value `1fr` sem `min-width: 0`, forçando a coluna a crescer com textos longos (diagnostico do Anthropic) e empurrando o container além da viewport em devices <400px. Fix: mobile empilha (`grid-cols-1`), desktop usa `sm:grid-cols-[110px_minmax(0,1fr)]` (o `minmax(0,...)` força min-width zero), values ganham `min-w-0 break-words`.
  - Inputs `flex-1` em forms (prompt input + email gate) sem `min-w-0` — flex padrão é `min-width: auto`, então um button de texto longo ao lado forçava o input a empurrar o container. Fix: adicionado `min-w-0` em ambos os inputs.
  - Container raiz sem `overflow-hidden` defensivo. Fix: adicionado pra cortar qualquer overflow residual ao border-radius.

### Notes
- Total de entries do `Changelog` público mantido em 5 (limite visual da seção `Changelog` no site).
- Tags usadas: `shipped` (2x), `infra` (2x), `agent` (1x) — distribuição balanceada do tipo de atividade do lab.

---

## [rev-2.2.0] — 2026-05-19

UI cleanup P2 — corte de redundância textual e refinamento do tom em pontos-chave. Página passa de 12 para 11 seções no flow principal.

### Removed
- **`components/plain-portuguese.tsx`** — seção entre Hero e Metrics que dizia "A gente faz o site, o sistema ou a automação que seu negócio precisa. Você fala o problema..." Era duplicação quase ipsis litteris do `HERO.sub`. Deletado o componente, o import em [app/page.tsx](app/page.tsx) e a constant `PLAIN_PORTUGUESE` em [lib/constants.ts](lib/constants.ts).
- Removida a transição visual (gradient `from-charcoal to-ink`) que existia entre Hero e Metrics via PlainPortuguese — agora Metrics começa direto após Hero com seu próprio `bg-charcoal`.

### Changed
- **`components/changelog.tsx`** — subtítulo "Lab vivo · atualizado toda semana." → **"Registro público das releases. Sem maquiagem."** A versão antiga prometia cadência semanal que não está sendo cumprida (última entry em 2026-05-09, hoje 2026-05-19). A nova é neutra, honesta, e alinhada ao tom "sem promessa furada" do resto do site.
- **`components/approach.tsx`** — sub da seção "Três passos. Sem teatro." reescrito: "A maioria das soluções AI hoje é demo de tech ou apresentação bonita. Aqui você compra entrega que sobe em produção e gera receita." → **"Quase tudo em AI hoje para no slide ou no demo bonito. Aqui o software vai pro ar e fatura — e poucos entregam isso."** Substituições principais: "demo de tech ou apresentação bonita" (sinônimos quase redundantes) → "slide ou demo bonito" (mais ritmo, contraste mais nítido); "código sobe em produção" (jargão técnico) → "software vai pro ar" (linguagem que cliente leigo entende, ressonância com "site no ar"); adicionado o sinal de raridade "e poucos entregam isso" que reforça o contraste implícito.

### Notes
- Nova ordem de seções: `Hero → Metrics → Stack → Services → Approach → Cases → Manifesto → Changelog → Founder → Faq → Cta`.
- Primeira dobra agora vai direto do Hero pra Metrics — sem texto-ponte duplicando a mensagem.

---

## [rev-2.1.1] — 2026-05-19

UI cleanup P1 — Metrics minimalista e correção do "buraco preto" do Hero em viewports wide.

### Changed
- **`components/metrics.tsx`** — sparklines removidas, número de `48px → 36px`, sub-text agora baseline-aligned na mesma linha do número. Removido o prefixo `01 ·  02 ·` do label (numeração duplicada). Padding `p-7 → px-6 py-5`. Count-up animation preservada. Vira uma "stat strip" mais minimalista, sem competir visualmente com Hero e Services.
- **`components/hero.tsx`** — container externo `max-w-[1280px] → max-w-[960px]` com `mx-auto`. Em viewports `> 1400px` o conteúdo ficava encostado à esquerda (efeito "buraco preto" no lado direito após a remoção do ThroughputChart no rev-2.1.0). Agora o bloco fica centralizado com margens iguais em ambos os lados; LiveAgent acompanha o mesmo container.

### Notes
- Hero sub-text testado mais curto durante o desenvolvimento e revertido — versão longa lê melhor que punch line de 1 linha (decisão do founder).
- Bullets dos services já estavam limitados a 3 nos constants — esse item do P1 já estava atendido pelo rev-2.1.0.

---

## [rev-2.1.0] — 2026-05-19

UI cleanup P0 — primeira dobra com foco único, service cards com flip 3D drill-down, e nova hierarquia visual roxo/verde que separa títulos de seção (capítulos do site) de passos de implementação.

### Added
- **`components/service-card.tsx`** — client component novo, encapsula um service com **flip 3D** (CSS `perspective: 1200px` + `transform-style: preserve-3d` + `backface-visibility: hidden`). Click na frente vira pro back (técnico), click no back volta. Transição 700ms com `cubic-bezier(0.4, 0, 0.2, 1)`; respeita `prefers-reduced-motion` (cai pra 200ms). Botões reais nos dois lados (acessibilidade via teclado + screen reader, `aria-expanded`).
- **Cor `purple`** no Tailwind (`#7B6BFF` DEFAULT, `#6E5BFF` deep) — extraída do "olho" central do logo, agora disponível como `text-purple`, `border-purple`, `bg-purple` etc.
- **Shadow `card-hover-purple`** no Tailwind (`0 0 0 1px #7B6BFF, 0 16px 48px rgba(123, 107, 255, 0.22)`) — variação roxa do `card-hover` existente, pra hover dos service cards.

### Changed
- **`components/hero.tsx`** — removido `ThroughputChart` (estava competindo com a headline pela atenção na primeira dobra). Layout migrou de grid 2-col (`lg:grid-cols-[1.5fr_1fr]`) para single-column `max-w-[820px]`. LiveAgent permanece embaixo full-width. Foco único agora: a promessa + entrada do agente.
- **`components/services.tsx`** — grid passou de `md:grid-cols-2` para `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`. Markup do card extraído pro novo `service-card.tsx`. Padding original (`p-7` por card) e bloco técnico inline foram embora — vivem agora no back do card.
- **`components/section-header.tsx`** — pill do idx (01-06) trocou `bg-accent` (verde) → `bg-purple`. Sinaliza visualmente "isto é uma seção do site" e diferencia dos números de PILLARS (verde, dentro de `Approach`) que sinalizam "isto é um passo da implementação".

### Removed (do front dos cards)
- `techLabel` ("Apps from scratch · Legacy rescue", "CRM · SaaS interno", etc) — era jargão técnico no canto superior direito. Agora só aparece no back.
- Bloco `// téc.` hachurado inline. Agora vive no back e só é revelado ao clicar.

### Visual hierarchy
- 🟣 **Roxo `#7B6BFF`**: títulos de seção (SectionHeader 01-06), seleção/hover dos service cards, "olho" do logo
- 🟢 **Verde `#00F57A`**: passos de implementação (PILLARS), estado default de cards e bullets, accent geral
- Hover em service card vira tudo roxo (pill, ticks ✓, stripe top, borda, sombra)

### Notes
- Cards desktop ficaram `aspect-square` (4 cards de 280×280px em viewport lg). Em mobile a altura volta a auto (`sm:aspect-square` apenas em ≥640px).
- Build do preview: `Ready` em 39s, sem regressão de Lighthouse perceptível.

---

## [rev-2.0.1] — 2026-05-14

Logo identity refresh — replaced the rev-2.0 placeholder (3 ascending green bars) with a founder-approved hexagonal circuit-board mark featuring DL letterforms embedded as PCB traces, central purple "processor" eye, and corner I/O terminals. Phosphor-green palette preserved, purple accents tie back to rev-1.x heritage.

### Added
- `public/brand/logo-mark.png` + 4 sized variants (128/64/32/512px) — PNG backups for og:image, Slack/email previews, and any context where SVG filters don't render.

### Changed
- **`public/brand/logo-mark.svg`** — vector mark recomposed from an AI-generated reference image. Generated by separating green and purple channels of the founder's reference PNG (Python/Pillow with hue masks), vectorizing each channel via potrace, and merging back into a single SVG with the original `transform="translate(0,672) scale(0.1,-0.1)"` coordinate space. Sharp vector (no SVG filter) — clean at any size from 16px favicon to 320px hero.
- **`public/brand/favicon.svg`** — same vector content as `logo-mark.svg`, kept under the favicon filename so `app/layout.tsx` icons metadata doesn't need to change.
- **`components/logo-mark.tsx`** — switched from inline SVG component to `<img src="/brand/logo-mark.svg">`. Native `<img>` is used (not `next/image`) because Next.js image optimization rasterizes SVGs and would destroy potential filter effects.
- **Mark size bumped** — `LogoMark` default 28 → 50px, footer instance 18 → 32px. The new mark is detail-rich and was reading too small at the rev-2.0 default sizes.

### Fixed
- Earlier iteration shipped `logo-mark.svg` with a `feGaussianBlur` glow filter for CRT phosphor effect. The blur was relative to viewBox, so at 28-50px display sizes the filter dominated the rendered output and the mark looked smudged. Filter removed for production; the sharp vector renders crisply everywhere. (A future hero-scale context could re-introduce glow via CSS `drop-shadow` as an opt-in.)

---

## [rev-2.0] — 2026-05-14

Major redesign — "Dataviz" direction from Claude Design handoff bundle. Palette pivot purple → green phosphor, live AI agent in hero, six new sections (PlainPortuguese, Metrics, Throughput chart, Changelog, FAQ, Process), editorial founder photo, and a real backend for the diagnose agent (Anthropic Haiku + Upstash rate-limit + Telegram push + Resend email + Z-API WhatsApp).

### Added
- **Live AI agent in hero** (`components/live-agent.tsx`) — POST to `/api/diagnose`, structured response (DIAGNÓSTICO / SOLUÇÃO / STACK / PRAZO / PRÓXIMO PASSO), localStorage clientId persistence, email-gate after first ask, hard blocks for daily cap and rate-limit, graceful "agent offline" fallback when backend isn't deployed.
- **`/api/diagnose` route** (`app/api/diagnose/route.ts`) — Next.js App Router serverless function: cap diário 100/dia, rate-limit 10s/IP, email-gate per clientId, Anthropic Haiku 4.5 call, WhatsApp notification via Z-API, fallback in-memory store when Upstash creds are missing.
- **`.env.example`** with the 6 vars needed for the agent backend (Anthropic, Upstash REST, Z-API instance/token/client-token, founder WhatsApp number).
- **Hero throughput chart** (`components/throughput-chart.tsx`) — 7-day animated bar chart with grid background, live pulse, headline number + delta.
- **PlainPortuguese section** (`components/plain-portuguese.tsx`) — bridge block between technical headline and non-technical audience.
- **Metrics row** (`components/metrics.tsx`) — 4 cards with count-up animation + sparklines (Produtos no ar · Em construção · Próximo slot · Uptime).
- **Changelog section** (`components/changelog.tsx`) — public 5-entry timeline (`shipped` / `agent` / `infra` / `rfc` / `hotfix` tags).
- **FAQ accordion** (`components/faq.tsx`) — 5 entries, first one open by default.
- **Ship tooltip** (`components/ship.tsx`) — dotted underline + asterisk on the word "ship*" in hero and final CTA, popover explains the english term in plain portuguese.
- **Editorial founder photo** at `public/founder.jpg` (replaces "VD" monogram square in the founder section); new `● founder · ao vivo` pulse badge on the 240×280 frame.
- **Logo mark** (`components/logo-mark.tsx`, `public/brand/logo-mark.svg`) — 3 ascending bars (metáfora de "ships") in green gradient, used in nav and footer.
- **Shared primitives**: `components/sparkline.tsx`, `components/case-mark.tsx`, `components/section-header.tsx`.
- **Status pill in nav** — `live · operando · 2 slots jul/26` with pulsing accent dot.

### Changed
- **Palette pivot** — accent moved from electric purple (`#6e5bff`/`#4b3dd9`) to green phosphor (`#00F57A`/`#056B30`). Background bumped from `#0e0e10` → `#070709` (ink). All gradients, shadows, glows and CSS tokens migrated.
- **`tailwind.config.ts`** — new color scale (ink, charcoal, surface, accent.{DEFAULT,bright,deep,darker}), removed purple gradients, added `gradient-green`, `gradient-green-text`, `gradient-mesh`, `bg-grid-faint`, new shadows (`glow-cursor` for the headline cursor), and 3 keyframes (`dl-pulse`, `dl-blink`, `dl-tick`).
- **`globals.css`** — CSS custom properties rewritten as `--ddl-accent`/`--ddl-accent-deep` (green), surface/border tokens follow the dataviz theme, plus utilities `.dl-cursor` (blinking cursor with glow), `.dl-dots`, `.text-pretty`, `.bg-grid-faint`.
- **Hero** — two-column layout (headline left, sticky throughput chart right). Headline keeps "AI software that *actually ships*" but the gradient italic span now uses green and ends with a blinking cursor with halo. Subhead reads as plain-portuguese, no jargon.
- **Services cards** — dual-track layout: human copy (large) + `// téc.` dashed block (smaller, muted) + 3 check-bullets. Replaces the toggle-card pattern from rev-1.x (`components/service-card.tsx` removed).
- **Approach → Process** — kept 3 cards but added `Dia 0–3 / 3–21 / 21+` time badges and gradient-green numeric tile.
- **Cases** — full redesign: each card has a 180px thumbnail with grid background, `client.app` kind label, pulsing `● live` indicator, centered logo lockup (real PNG with `brightness-0 invert` filter), metric + 8-point sparkline footer, and a stack pills row below.
- **Manifesto** — gained attribution line (`— Vinicius Donadão · Founder`) and a `◆ princípio` mono eyebrow; green radial glow replaces purple.
- **Stack** — switched from centered chip cloud to left-aligned "Stack em produção" label + pills row.
- **Founder** — `Computer Scientist · Founder` role (dropped `· Industrial Systems` qualifier — the industrial automation note now lives in the bio); photo replaces the "VD" monogram tile; bio mentions "três em construção" alongside "quatro produtos no ar".
- **CTA** — "Pronto para ship?" gains the same Ship tooltip as the hero.
- **Nav** — green `/` separator in wordmark (`donadão/labs`), new logo mark, hidden status pill on mobile (visible md+), green gradient CTA button.
- **Footer** — collapsed from 4-column grid to a single-line build banner (`© 2026 donadão/labs · donadaolabs.com` · `build · 2026.05.13 · live`) — links live in the sectioned page itself.
- **`app/page.tsx`** — section order redone to match the dataviz mockup: Hero → PlainPortuguese → Metrics → Stack → Services → Approach → Cases → Manifesto → Changelog → Founder → FAQ → CTA → Footer.
- **`lib/constants.ts`** — extended with `HEADER`, `THROUGHPUT`, `METRICS`, `CHANGELOG`, `FAQ`, `PLAIN_PORTUGUESE`, `SHIP_TOOLTIP`, `AGENT`; `Case` interface expanded with `kind`, `metric`, `href`, `logo` (shape/display/style). New nav links for `#changelog` and `#faq`.
- **`app/layout.tsx`** — body bg now `bg-ink`; Organization JSON-LD logo path updated to `/brand/logo-mark.svg`.
- **Founder bio** — `· Industrial Systems` removed from role per dataviz design; "background em automação industrial crítica" already captured in bio1.

### Fixed
- **Favicon** — old purple-D-on-purple-square SVG replaced with the same 3-bar mark on `#070709` so the favicon matches the live brand.

---

## [rev-1.3] — 2026-05-10

Polish & truth pass: factual case corrections, clickable client logos with Vercel subdomains, accessibility audit (Lighthouse 100 on a11y).

### Added
- Clickable client logos in trust wall: Gabriel Nabi, Diskat Presentes, Cali Garage open in new tab. Diskat Ops (internal CRM) intentionally not linked.
- `ClientLogo` interface gained optional `url?: string` field for per-client links.
- Vercel subdomains wired: `gabrielnabi.donadaolabs.com` → Gabriel Nabi project; `caligarage.donadaolabs.com` → Cali Garage project. Diskat Presentes uses external domain `diskatpresentes.com.br`.

### Changed

### Fixed
- Case 01 (Gabriel Nabi) and Case 02 (Diskat Presentes) reframed in HERO/Cases section: Case 01 is a full photographer landing page with payment integration (not "payment platform"); Case 02 sells products manufactured by 3D printing (not "3D visualization e-commerce"). Three.js removed from Case 02 stack pills.
- Accessibility (Lighthouse mobile 94 → ~100): color-contrast on `text-stone-500` mono labels (3.66:1 below AA 4.5) bumped to `text-stone-400`; footer column labels switched from `<h4>` to `<p>` to fix heading-order skip (h2 → h4); removed conflicting `aria-label` on ServiceCard buttons so accessible name matches visible content.

---

## [rev-1.2] — 2026-05-10

Observability, SEO & polish: analytics wired, sitemap + robots + JSON-LD, custom 404, HSTS preload submitted.

### Added
- Vercel Web Analytics + Speed Insights (free tier, page views + Core Web Vitals tracking)
- `app/robots.ts` — Next.js native robots.txt route (allow all, disallow /api/)
- `app/sitemap.ts` — Next.js native sitemap.xml route (single URL, priority 1)
- Schema.org Organization JSON-LD markup in `<head>` (founder, sameAs, knowsAbout)
- Custom 404 page (`app/not-found.tsx`) — brand-aligned with mesh + glow + CTA back to home
- HSTS preload submission to hstspreload.org (status: pending, 6-12 weeks until baked into Chromium)

### Changed
- `donadaolabs.md` (parent context dir) updated with Case 04 Cali Garage, accessible hero copy, manifesto attribution note (founder ref outside repo)

---

## [rev-1.1] — 2026-05-10

Quality, accessibility and authenticity pass: real client logos, dual-state services for non-tech audiences, dynamic OG image, security headers, mobile fix.

### Added
- HSTS header (`Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`) to force HTTPS in browsers that have visited at least once
- Security headers: `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- Immutable cache headers for `/brand/*` and `/clients/*` static assets (`max-age=31536000`)
- `next.config.mjs`: `poweredByHeader: false`, `compress: true`, `reactStrictMode: true`
- Dynamic Open Graph image route at `/api/og` (next/og, edge runtime, 1200×630 PNG)
- Inter Tight static TTFs (600 + 800) in `public/fonts/`, extracted from Google Fonts variable font
- Twitter Card metadata wired with `summary_large_image` referencing `/api/og`
- Dual-state Services cards: accessible PT default (visible to all) + technical detail revealed on hover (desktop) or tap (mobile). Hover-capability detection via `matchMedia` prevents iOS hover-sticky bug.
- New `components/service-card.tsx` client component with cross-fade transition between accessible and technical copy.
- Real client logos in trust wall: Gabriel Nabi, Diskat Presentes, Diskat Ops, Cali Garage (PNG with transparent background, processed via rembg + Python thresholding to integrate with dark theme)
- Optional `maxWidth` field in `ClientLogo` interface for per-logo width tuning (Diskat Ops 320px due to 5.71:1 aspect ratio)

### Changed
- Removed "Donadão Labs Manifesto" attribution from the manifesto section (visual front-end only — file/constant names retained for code clarity)
- Hero subline rewritten in accessible PT (target: non-technical audiences). Tagline `AI software that actually ships.` retained as brand signature.
- Services section title (`Tudo o que seu negócio precisa. Em um único lugar.`) and subline rewritten to remove jargon.
- `Service` interface refactored to carry both accessible and technical title/body pairs.
- Trust wall layout reworked: 4-column grid on desktop with per-cell width sizing and extra padding around the center pair (Diskat Ops) for visual balance across logos with very different aspect ratios.
- Replaced 4 typographic SVG placeholders with real client PNG logos.

### Fixed
- Mobile horizontal overflow caused by CTA section glow leaking beyond viewport (`<section id="contact">` was missing `overflow-hidden`). Defensive `overflow-x: hidden` also applied to `html`.

---

## [rev-1.0] — 2026-05-08

First public release of donadaolabs.com.

### Added
- Next.js 14 (App Router) scaffold with TypeScript and Tailwind
- Brand integration: Donadão Labs tokens (dark-first, electric purple accent)
- Inter Tight + Inter + JetBrains Mono via `next/font/google`
- Single-page landing with 9 sections:
  - Nav (sticky, backdrop-blur)
  - Hero (`AI software that actually ships.` + 4-client trust wall)
  - Services (Build · Systems · Automate · Infra)
  - Approach (Diagnose · Build · Automate)
  - Cases (Gabriel Nabi · Diskat Presentes · Diskat Ops · Cali Garage)
  - Manifesto (`Software não é arte. É infraestrutura de receita.`)
  - Founder (Vinicius Donadão bio + LinkedIn / GitHub / Instagram)
  - Stack pills (Next.js · TypeScript · Postgres · Stripe · OpenAI · Anthropic · Vercel · Cloudflare)
  - CTA (`Pronto para ship?` → cal.com/donadaolabs/diagnostico)
  - Footer
- SEO + Open Graph metadata
- 4 client logo placeholders (SVG, to be replaced by real logos in next revision)
- Vercel production deploy with auto-deploy on push to `main`
- Custom domain `donadaolabs.com` + `www` with HTTPS (Let's Encrypt via Vercel)

### Tech notes
- Build: 13.4 kB page, 101 kB First Load JS, 4 static pages
- Quality gates: `npm run lint`, `npm run typecheck`, `npm run build` all passing
- Repo: https://github.com/vindonadao/donadaolabs-website (public)

### Story
- `docs/stories/1.1.landing-v1.story.md` (Done)

[Unreleased]: https://github.com/vindonadao/donadaolabs-website/compare/rev-2.3.2...HEAD
[rev-2.3.2]: https://github.com/vindonadao/donadaolabs-website/releases/tag/rev-2.3.2
[rev-2.3.1]: https://github.com/vindonadao/donadaolabs-website/releases/tag/rev-2.3.1
[rev-2.3.0]: https://github.com/vindonadao/donadaolabs-website/releases/tag/rev-2.3.0
[rev-2.2.1]: https://github.com/vindonadao/donadaolabs-website/releases/tag/rev-2.2.1
[rev-2.2.0]: https://github.com/vindonadao/donadaolabs-website/releases/tag/rev-2.2.0
[rev-2.1.1]: https://github.com/vindonadao/donadaolabs-website/releases/tag/rev-2.1.1
[rev-2.1.0]: https://github.com/vindonadao/donadaolabs-website/releases/tag/rev-2.1.0
[rev-2.0.1]: https://github.com/vindonadao/donadaolabs-website/releases/tag/rev-2.0.1
[rev-2.0]: https://github.com/vindonadao/donadaolabs-website/releases/tag/rev-2.0
[rev-1.3]: https://github.com/vindonadao/donadaolabs-website/releases/tag/rev-1.3
[rev-1.2]: https://github.com/vindonadao/donadaolabs-website/releases/tag/rev-1.2
[rev-1.1]: https://github.com/vindonadao/donadaolabs-website/releases/tag/rev-1.1
[rev-1.0]: https://github.com/vindonadao/donadaolabs-website/releases/tag/rev-1.0
