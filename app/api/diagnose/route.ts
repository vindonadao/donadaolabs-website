/**
 * /api/diagnose — agente de diagnóstico (rev-2.23)
 *
 * O QUE FAZ:
 *   - Recebe POST { action, question, email, clientId, lang }
 *   - Cap diário global de 100 diagnósticos (configurável)
 *   - Rate-limit de 10s por IP
 *   - Email gate: 1 diagnóstico grátis por navegador e 3 por IP em 24h;
 *     depois disso, sem email → 403 NEED_EMAIL
 *   - Chama Anthropic Claude Haiku 4.5 com saída estruturada (JSON schema)
 *   - Confere o JSON no servidor; se não servir, devolve o diagnóstico
 *     genérico (rota "sob_medida") em vez de quebrar a tela
 *   - Notifica o founder por Telegram (e WhatsApp via Z-API, se configurado)
 *
 * VARS DE AMBIENTE (ver .env.example):
 *   ANTHROPIC_API_KEY      chave do console.anthropic.com
 *   UPSTASH_REDIS_URL      REST URL do banco upstash.com
 *   UPSTASH_REDIS_TOKEN    REST token do mesmo banco
 *   TELEGRAM_BOT_TOKEN     token do bot criado no @BotFather
 *   TELEGRAM_CHAT_ID       seu chat ID (descobre via @userinfobot)
 *   RESEND_API_KEY         chave do resend.com (só pra notificar leads por email)
 *   NOTIFICATION_EMAIL     destinatário dos emails de lead (default: donadaolabs@gmail.com)
 *   ZAPI_INSTANCE_ID       ID da instância z-api.io        (opcional)
 *   ZAPI_TOKEN             token da instância z-api.io     (opcional)
 *   ZAPI_CLIENT_TOKEN      account token do z-api          (opcional)
 *   FOUNDER_WHATSAPP       seu número, formato 55DDDNUMERO (opcional)
 *
 * Canais de notificação são opcionais e independentes — preencha os env
 * vars do(s) canal(is) que quiser usar. Se nenhum estiver configurado, a
 * função apenas loga no console do servidor.
 */

import { NextResponse, type NextRequest } from 'next/server';
import { fallbackDiagnostico, parseDiagnostico, type Diagnostico } from '@/lib/diagnostico';
import { DIAGNOSTICO_JSON_SCHEMA, buildSystemPrompt } from '@/lib/diagnostico-prompt';

const DAILY_CAP = 100;
const RATE_LIMIT_SECONDS = 10;
const MODEL = 'claude-haiku-4-5';
// O JSON com as cinco partes do Ops passa fácil de 500 tokens; 1200 dá folga
// sem deixar o modelo se alongar (os tamanhos de cada campo vão no prompt).
const MAX_TOKENS = 1200;
const ASKED_TTL_SECONDS = 60 * 60 * 24 * 30; // 30 dias
const IP_FREE_LIMIT = 3; // diagnósticos grátis por IP antes do email gate (folga p/ CGNAT)
const IP_WINDOW_SECONDS = 60 * 60 * 24; // janela de 24h do contador por IP

export const runtime = 'nodejs';

type DiagnoseLang = 'pt' | 'en';

interface DiagnoseBody {
  action?: 'diagnose' | 'register-email';
  question?: string;
  email?: string | null;
  clientId?: string;
  /** Idioma da resposta do Claude. Default 'pt'. Notificações pro founder seguem em PT. */
  lang?: DiagnoseLang;
}

function normalizeLang(value: unknown): DiagnoseLang {
  return value === 'en' ? 'en' : 'pt';
}

interface ErrorPayload {
  code?: 'NEED_EMAIL' | 'DAILY_CAP' | 'RATE_LIMIT';
  /** Só no NEED_EMAIL: 'client' = este navegador já rodou · 'ip' = a rede (IP) estourou a cota. */
  reason?: 'client' | 'ip';
  message: string;
}

export async function POST(req: NextRequest): Promise<Response> {
  let body: DiagnoseBody;
  try {
    body = (await req.json()) as DiagnoseBody;
  } catch {
    return json({ message: 'invalid json' }, 400);
  }
  // Rede de segurança: nenhuma exceção inesperada chega ao visitante como erro.
  // Ele recebe o diagnóstico genérico, com os botões de contato funcionando.
  try {
    return await handle(req, body);
  } catch (e) {
    console.error('[diagnose] EXCEÇÃO NÃO TRATADA:', (e as Error).stack ?? e);
    return json(
      {
        ok: true,
        diagnostico: fallbackDiagnostico(normalizeLang(body.lang)),
        fallback: true,
        capRemaining: 0,
      },
      200,
    );
  }
}

async function handle(req: NextRequest, body: DiagnoseBody): Promise<Response> {

  const action = body.action ?? 'diagnose';
  const { question, email, clientId } = body;

  if (!clientId || typeof clientId !== 'string' || clientId.length > 80) {
    return json({ message: 'clientId required' }, 400);
  }

  const ip =
    (req.headers.get('x-forwarded-for') ?? req.headers.get('x-real-ip') ?? '')
      .split(',')[0]
      .trim() || '0.0.0.0';
  const ua = (req.headers.get('user-agent') ?? '').slice(0, 200);

  // ─── register-email ────────────────────────────────────────────────────────
  if (action === 'register-email') {
    if (!isEmail(email)) return json({ message: 'invalid email' }, 400);
    // Grava o email nos dois gates (clientId E ip) pra desbloquear ambos.
    await Promise.all([
      redis('SET', [`dl:cid:${clientId}:email`, email!, 'EX', String(ASKED_TTL_SECONDS)]),
      redis('SET', [`dl:ip:${ip}:email`, email!, 'EX', String(ASKED_TTL_SECONDS)]),
    ]);
    const leadMessage =
      `📩 EMAIL CAPTURADO\n` +
      `cid: ${clientId.slice(0, 8)}\n` +
      `email: ${email}\n` +
      `IP: ${ip}\n` +
      `UA: ${ua.slice(0, 60)}\n` +
      `(visitante já tinha rodado um diagnóstico)`;
    // Lead capturado dispara DOIS canais em paralelo:
    //   1. Telegram → push instantâneo no celular do founder
    //   2. Email pra donadaolabs@gmail.com → Reply-To do visitante,
    //      pra o founder responder no Gmail e a resposta ir pro lead
    await Promise.allSettled([
      notify(leadMessage),
      notifyEmail(leadMessage, email!).catch((e) =>
        console.error('[email]', (e as Error).message),
      ),
    ]);
    return json({ ok: true }, 200);
  }

  // ─── diagnose ──────────────────────────────────────────────────────────────
  if (!question || typeof question !== 'string' || question.length < 4 || question.length > 1000) {
    return json({ message: 'question must be 4–1000 chars' }, 400);
  }

  // 1) cap diário global
  const today = new Date().toISOString().slice(0, 10);
  const capKey = `dl:cap:${today}`;
  const used = parseInt(((await redis('GET', [capKey])) as string | null) ?? '0', 10);
  if (used >= DAILY_CAP) {
    return json({ code: 'DAILY_CAP', message: 'daily limit reached' }, 429);
  }

  // 2) rate-limit por IP
  const rlKey = `dl:rl:${ip}`;
  if (await redis('GET', [rlKey])) {
    return json({ code: 'RATE_LIMIT', message: 'too fast' }, 429);
  }
  await redis('SET', [rlKey, '1', 'EX', String(RATE_LIMIT_SECONDS)]);

  // 3) email gate — dupla camada: clientId (navegador) + IP (rede).
  //   - clientId: 1 diagnóstico grátis por navegador (localStorage).
  //   - IP: até IP_FREE_LIMIT grátis por 24h. Antes o IP era booleano (1 e
  //     pronto), o que quebrava CGNAT: operadoras (Vivo/Claro/TIM) e escritórios
  //     colocam centenas de pessoas atrás do MESMO IP público — o primeiro
  //     visitante "queimava" o IP e todo o resto caía no gate na 1ª visita.
  //     Contador com folga (3/24h) preserva o controle de custo sem punir a rede.
  // `reason` distingue os dois casos p/ a UI mostrar a mensagem honesta certa.
  const askedKey = `dl:cid:${clientId}:asked`;
  const emailKey = `dl:cid:${clientId}:email`;
  const ipCountKey = `dl:ip:${ip}:count`;
  const ipEmailKey = `dl:ip:${ip}:email`;
  const [askedBefore, storedEmail, ipCountRaw, ipStoredEmail] = await Promise.all([
    redis('GET', [askedKey]) as Promise<string | null>,
    redis('GET', [emailKey]) as Promise<string | null>,
    redis('GET', [ipCountKey]) as Promise<string | null>,
    redis('GET', [ipEmailKey]) as Promise<string | null>,
  ]);
  const effectiveEmail =
    (isEmail(email) ? email! : null) ?? storedEmail ?? ipStoredEmail ?? null;
  const ipCount = parseInt(ipCountRaw ?? '0', 10);
  if (!effectiveEmail) {
    if (askedBefore) {
      return json(
        { code: 'NEED_EMAIL', reason: 'client', message: 'email required to continue' },
        403,
      );
    }
    if (ipCount >= IP_FREE_LIMIT) {
      return json(
        { code: 'NEED_EMAIL', reason: 'ip', message: 'network free quota reached' },
        403,
      );
    }
  }

  // 4) Anthropic
  const lang = normalizeLang(body.lang);
  // Se o provedor falhar, tenta mais uma vez. Se falhar de novo, o visitante
  // recebe o diagnóstico genérico com os botões de contato, nunca uma tela de
  // erro. O detalhe do provedor fica no log do servidor, não vai pro visitante.
  let raw: unknown = null;
  let providerDown = false;
  try {
    raw = await callAnthropic(question, lang);
  } catch (e1) {
    console.error('[anthropic] 1ª tentativa:', (e1 as Error).message);
    try {
      raw = await callAnthropic(question, lang);
    } catch (e2) {
      console.error('[anthropic] FORA, devolvendo diagnóstico genérico:', (e2 as Error).message);
      providerDown = true;
    }
  }

  // Conferência no servidor. JSON que não serve vira o diagnóstico genérico
  // (rota "sob_medida") e fica registrado: a tela nunca quebra.
  const parsed = parseDiagnostico(raw);
  const isFallback = parsed === null;
  if (isFallback && !providerDown) {
    console.error('[diagnose] saída inválida do modelo:', JSON.stringify(raw).slice(0, 600));
  }
  const diagnostico: Diagnostico = parsed ?? fallbackDiagnostico(lang);

  // 5) persiste estado nos DOIS gates + incrementa cap.
  // clientId: marca "já rodou" (1 grátis por navegador).
  // IP: incrementa o contador; na 1ª contagem fixa a janela de 24h (window fixo,
  // reseta diariamente — não fica deslizando e prendendo IP de rede movimentada).
  // No fallback o visitante não recebeu o diagnóstico dele, então o grátis do
  // navegador não é gasto. O contador por IP e o cap diário contam do mesmo
  // jeito, porque a chamada ao modelo foi feita e paga.
  if (!isFallback) {
    await redis('SET', [askedKey, '1', 'EX', String(ASKED_TTL_SECONDS)]);
  }
  // Com o provedor fora nada foi gasto: não conta no IP nem no teto diário.
  if (!providerDown) {
    const ipBumped = (await redis('INCR', [ipCountKey])) as number;
    if (ipBumped === 1) await redis('EXPIRE', [ipCountKey, String(IP_WINDOW_SECONDS)]);
  }
  if (effectiveEmail) {
    const promises: Array<Promise<unknown>> = [];
    if (!storedEmail) {
      promises.push(redis('SET', [emailKey, effectiveEmail, 'EX', String(ASKED_TTL_SECONDS)]));
    }
    if (!ipStoredEmail) {
      promises.push(redis('SET', [ipEmailKey, effectiveEmail, 'EX', String(ASKED_TTL_SECONDS)]));
    }
    if (promises.length > 0) await Promise.all(promises);
  }
  if (!providerDown) {
    await redis('INCR', [capKey]);
    await redis('EXPIRE', [capKey, String(60 * 60 * 26)]);
  }

  // 6) notifica founder em todos os canais configurados.
  // Awaited (não fire-and-forget) — em Vercel serverless o processo morre
  // assim que a resposta sai, descartando promises pendentes.
  await notify(
    `🔥 NOVO DIAGNÓSTICO\n` +
      `cid: ${clientId.slice(0, 8)}\n` +
      `email: ${effectiveEmail ?? '(não fornecido — gate ativa na 2ª pergunta)'}\n` +
      `IP: ${ip}\n` +
      `UA: ${ua.slice(0, 60)}\n` +
      `cap: ${used + 1}/${DAILY_CAP}\n\n` +
      `rota: ${diagnostico.rota} (alt: ${diagnostico.alternativa})${providerDown ? ' · ⚠️ PROVEDOR DE IA FORA, visitante recebeu o genérico' : isFallback ? ' · FALLBACK' : ''}\n` +
      `setor: ${diagnostico.setor || '(não disse)'} · base: ${diagnostico.base}` +
      `${diagnostico.aviso_caixa ? ' · pediu frente de caixa' : ''}\n\n` +
      `PERGUNTA:\n${question.slice(0, 400)}\n\n` +
      `RESPOSTA:\n${diagnostico.diagnostico.slice(0, 700)}`,
  );

  return json(
    { ok: true, diagnostico, fallback: isFallback, capRemaining: DAILY_CAP - used - 1 },
    200,
  );
}

export async function OPTIONS(): Promise<Response> {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}

// ─── Helpers ──────────────────────────────────────────────────────────────

function json(payload: Record<string, unknown> | ErrorPayload, status = 200): Response {
  return NextResponse.json(payload, {
    status,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}

function isEmail(s: unknown): s is string {
  return typeof s === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) && s.length <= 120;
}

interface AnthropicResponse {
  content?: ReadonlyArray<{ type: string; text?: string }>;
  stop_reason?: string;
  error?: { message: string };
}

/**
 * Chama o modelo e devolve o JSON já interpretado (ainda sem conferir: quem
 * confere é `parseDiagnostico`). Devolve `null` quando a resposta não é um
 * JSON aproveitável (cortada por max_tokens, recusa, texto fora do formato);
 * o chamador trata `null` como saída inválida e cai no diagnóstico genérico.
 * Só lança erro quando a API em si falha (rede, chave, 4xx/5xx).
 */
async function callAnthropic(question: string, lang: DiagnoseLang): Promise<unknown> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) throw new Error('ANTHROPIC_API_KEY missing');

  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: MAX_TOKENS,
      // Instrução no `system`, mensagem do visitante sozinha no turno `user`.
      system: buildSystemPrompt(lang),
      messages: [{ role: 'user', content: question }],
      output_config: {
        format: { type: 'json_schema', schema: DIAGNOSTICO_JSON_SCHEMA },
      },
    }),
    signal: AbortSignal.timeout(20000),
  });

  const data = (await r.json()) as AnthropicResponse;
  if (!r.ok) throw new Error(data.error?.message ?? 'Anthropic error');

  if (data.stop_reason !== 'end_turn') {
    console.error('[anthropic] stop_reason inesperado:', data.stop_reason);
    return null;
  }
  const text = data.content?.find((b) => b.type === 'text')?.text ?? '';
  try {
    return JSON.parse(text) as unknown;
  } catch {
    console.error('[anthropic] resposta não é JSON:', text.slice(0, 300));
    return null;
  }
}

// Fan-out: dispara pra todos os canais configurados em paralelo.
// Cada canal individual checa suas próprias env vars e skipa se não houver.
//
// Awaited (não fire-and-forget): em Vercel/serverless, qualquer trabalho
// pendente depois do `return` é descartado quando a função termina. Isso
// fazia o Telegram nunca chegar em produção. Adicionar ~500ms na resposta
// é trade-off aceitável pra garantir que cada lead/diagnóstico notifique.
async function notify(text: string): Promise<void> {
  await Promise.allSettled([
    notifyTelegram(text).catch((e) => console.error('[telegram]', (e as Error).message)),
    notifyWhatsApp(text).catch((e) => console.error('[whatsapp]', (e as Error).message)),
  ]);
}

// Email notification via Resend (resend.com). Reply-To é setado pro email do
// visitante — assim ao apertar "Reply" no Gmail, a resposta vai direto pra
// ele. Usado apenas no fluxo de captura de lead (register-email), não nos
// diagnósticos (pra não inundar a caixa).
async function notifyEmail(text: string, visitorEmail: string): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (isPlaceholder(apiKey)) {
    return; // canal não configurado — segue em frente em silêncio
  }

  const to = process.env.NOTIFICATION_EMAIL ?? 'donadaolabs@gmail.com';
  const from = process.env.NOTIFICATION_FROM ?? 'Donadão Labs Agent <onboarding@resend.dev>';

  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: visitorEmail,
      subject: `📩 Novo lead capturado · ${visitorEmail}`,
      text,
    }),
  });

  if (!r.ok) {
    const t = await r.text();
    throw new Error(`resend ${r.status}: ${t.slice(0, 200)}`);
  }
}

async function notifyTelegram(text: string): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (isPlaceholder(token) || isPlaceholder(chatId)) {
    return; // canal não configurado — segue em frente em silêncio
  }

  const url = `https://api.telegram.org/bot${token}/sendMessage`;
  const r = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      disable_web_page_preview: true,
    }),
  });

  if (!r.ok) {
    const t = await r.text();
    throw new Error(`telegram ${r.status}: ${t.slice(0, 200)}`);
  }
}

async function notifyWhatsApp(text: string): Promise<void> {
  const instance = process.env.ZAPI_INSTANCE_ID;
  const token = process.env.ZAPI_TOKEN;
  const phone = process.env.FOUNDER_WHATSAPP;
  const clientToken = process.env.ZAPI_CLIENT_TOKEN;

  if (isPlaceholder(instance) || isPlaceholder(token) || isPlaceholder(phone)) {
    console.warn('[notifyWhatsApp] env vars missing or placeholder — skipping');
    return;
  }

  const url = `https://api.z-api.io/instances/${instance}/token/${token}/send-text`;
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (clientToken) headers['Client-Token'] = clientToken;

  const r = await fetch(url, {
    method: 'POST',
    headers,
    body: JSON.stringify({ phone, message: text }),
  });

  if (!r.ok) {
    const t = await r.text();
    throw new Error(`z-api ${r.status}: ${t.slice(0, 200)}`);
  }
}

// ─── Upstash Redis REST (sem SDK) ─────────────────────────────────────────
// Em produção, configure UPSTASH_REDIS_URL + UPSTASH_REDIS_TOKEN.
// Em dev sem credenciais, cai pro fallback in-memory (não persiste em cold start).

type RedisCommand = 'GET' | 'SET' | 'INCR' | 'EXPIRE';

function isPlaceholder(v: string | undefined): boolean {
  if (!v) return true;
  return v.endsWith('...') || v.includes('xxx') || v.includes('YOUR_');
}

async function redis(cmd: RedisCommand, args: string[] = []): Promise<unknown> {
  // Aceita os dois nomes: o que o Upstash exporta (UPSTASH_REDIS_REST_*) e o
  // nome mais curto que era a convenção antiga. Evita surpresa quando colando
  // o snippet do painel Upstash direto no .env.
  const url = process.env.UPSTASH_REDIS_REST_URL ?? process.env.UPSTASH_REDIS_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.UPSTASH_REDIS_TOKEN;
  if (isPlaceholder(url) || isPlaceholder(token)) return memoryStore(cmd, args);

  // O agente nunca cai por causa do banco de limites. Em 20/12/2026 o banco do
  // Upstash tinha sumido (DNS não resolvia) e toda chamada respondia 500 pro
  // visitante. Qualquer falha aqui (rede, resposta que não é JSON, token
  // recusado) cai pros limites em memória, que valem por instância e não
  // sobrevivem a cold start, e grita no log pra alguém consertar o banco.
  try {
    const path = args.map(encodeURIComponent).join('/');
    const r = await fetch(`${url}/${cmd}/${path}`, {
      headers: { Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(3000),
    });
    const data = (await r.json()) as { result?: unknown; error?: string };
    if (!r.ok || data.error) {
      throw new Error(`Upstash ${r.status}: ${data.error ?? r.statusText}`);
    }
    return data.result;
  } catch (e) {
    console.error('[upstash] FORA, limites em memória:', (e as Error).message);
    return memoryStore(cmd, args);
  }
}

interface MemEntry {
  value: string;
  expiresAt: number | null;
}

const _mem: Map<string, MemEntry> =
  (globalThis as { __dl_mem?: Map<string, MemEntry> }).__dl_mem ??
  ((globalThis as { __dl_mem?: Map<string, MemEntry> }).__dl_mem = new Map());

function memGet(key: string): string | null {
  const e = _mem.get(key);
  if (!e) return null;
  if (e.expiresAt !== null && Date.now() > e.expiresAt) {
    _mem.delete(key);
    return null;
  }
  return e.value;
}

function memoryStore(cmd: RedisCommand, args: string[]): string | number | null {
  if (cmd === 'GET') return memGet(args[0]);
  if (cmd === 'SET') {
    // SET key value [EX seconds]
    const exIdx = args.findIndex((a) => a === 'EX');
    const ttl = exIdx >= 0 ? parseInt(args[exIdx + 1] ?? '0', 10) : 0;
    _mem.set(args[0], {
      value: args[1],
      expiresAt: ttl > 0 ? Date.now() + ttl * 1000 : null,
    });
    return 'OK';
  }
  if (cmd === 'INCR') {
    const prev = parseInt(memGet(args[0]) ?? '0', 10);
    const v = prev + 1;
    const existing = _mem.get(args[0]);
    _mem.set(args[0], {
      value: v.toString(),
      expiresAt: existing?.expiresAt ?? null,
    });
    return v;
  }
  if (cmd === 'EXPIRE') {
    // EXPIRE key seconds
    const entry = _mem.get(args[0]);
    if (!entry) return 0;
    const ttl = parseInt(args[1] ?? '0', 10);
    entry.expiresAt = ttl > 0 ? Date.now() + ttl * 1000 : null;
    return 1;
  }
  return null;
}
