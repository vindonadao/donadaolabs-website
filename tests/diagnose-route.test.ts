import { NextRequest } from 'next/server';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { POST } from '@/app/api/diagnose/route';

// Só os serviços de fora são trocados. Sem credencial do Upstash, a rota usa
// os limites em memória que já existem nela.
const DIAG = {
  rota: 'ops', alternativa: 'crm', setor: 'açougue', base: 'comercio', sinais: [],
  diagnostico: 'O fiado está no caderno.', modulos: [], pergunta: null, aviso_caixa: false,
};
const CONTATO = { nome: 'João', whatsapp: '(13) 99999-0000', email: 'joao@email.com' };

interface Email { subject: string; text: string; reply_to?: string }
let emails: Email[];
let resendStatus: number;
let n = 0;

beforeEach(() => {
  emails = [];
  resendStatus = 200;
  (globalThis as { __dl_mem?: Map<string, unknown> }).__dl_mem?.clear();
  vi.stubEnv('ANTHROPIC_API_KEY', 'chave-de-teste');
  vi.stubEnv('RESEND_API_KEY', 'chave-de-teste');
  for (const k of ['UPSTASH_REDIS_URL', 'UPSTASH_REDIS_REST_URL', 'ZAPI_INSTANCE_ID']) vi.stubEnv(k, '');
  vi.spyOn(console, 'error').mockImplementation(() => {});
  vi.spyOn(console, 'warn').mockImplementation(() => {});
  vi.stubGlobal('fetch', async (url: string, init: RequestInit) => {
    if (url.includes('anthropic')) {
      return Response.json({ stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify(DIAG) }] });
    }
    if (url.includes('resend')) {
      if (resendStatus === 200) emails.push(JSON.parse(String(init.body)) as Email);
      return new Response('{}', { status: resendStatus });
    }
    throw new Error(`chamada inesperada: ${url}`);
  });
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  vi.useRealTimers();
});

const ipNovo = (): string => `10.0.0.${++n}`;
async function post(body: object, ip: string): Promise<{ status: number; data: Record<string, unknown> }> {
  const r = await POST(
    new NextRequest('http://localhost/api/diagnose', {
      method: 'POST', headers: { 'x-forwarded-for': ip }, body: JSON.stringify(body),
    }),
  );
  return { status: r.status, data: (await r.json()) as Record<string, unknown> };
}
const lead = (clientId: string, extra: object = {}): object => ({
  action: 'register-lead', clientId, lang: 'pt', contato: CONTATO, question: 'controlo fiado no caderno',
  diagnostico: DIAG, ...extra,
});

test('lead manda um email com contato, pergunta e diagnóstico', async () => {
  expect((await post(lead('a'), ipNovo())).status).toBe(200);
  expect(emails).toHaveLength(1);
  expect(emails[0].subject).toBe('Novo lead · João · açougue · Ops');
  expect(emails[0].reply_to).toBe('joao@email.com');
  expect(emails[0].text).toContain('controlo fiado no caderno');
});

test('não confirma quando o Resend recusa', async () => {
  resendStatus = 500;
  const r = await post(lead('a'), ipNovo());
  expect(r.status).toBe(502);
  expect(r.data.code).toBe('SEND_FAILED');
});

test('não confirma quando o email não está configurado', async () => {
  vi.stubEnv('RESEND_API_KEY', '');
  expect((await post(lead('a'), ipNovo())).status).toBe(502);
});

test('recusa WhatsApp inválido sem mandar email', async () => {
  const r = await post(lead('a', { contato: { ...CONTATO, whatsapp: '123' } }), ipNovo());
  expect(r.status).toBe(400);
  expect(emails).toHaveLength(0);
});

test('barra o 11º lead do mesmo IP em 24h', async () => {
  const ip = ipNovo();
  for (let i = 0; i < 10; i++) expect((await post(lead(`c${i}`), ip)).status).toBe(200);
  const r = await post(lead('c10'), ip);
  expect(r.status).toBe(429);
  expect(r.data.code).toBe('LEAD_LIMIT');
  expect(emails).toHaveLength(10);
});

test('contato de uma pessoa não aparece no aviso de outra na mesma rede', async () => {
  const ip = ipNovo();
  await post(lead('joao'), ip);
  await post({ question: 'tenho uma padaria', clientId: 'maria', lang: 'pt' }, ip);
  expect(emails[1].reply_to).toBeUndefined();
  expect(emails[1].text).not.toContain('joao@email.com');
});

test('segunda pergunta pede contato e libera depois do lead', async () => {
  vi.useFakeTimers({ toFake: ['Date'] });
  const ip = ipNovo();
  const pergunta = { question: 'tenho uma padaria', clientId: 'maria', lang: 'pt' };
  expect((await post(pergunta, ip)).status).toBe(200);
  vi.advanceTimersByTime(11_000);
  const barrado = await post(pergunta, ip);
  expect(barrado.status).toBe(403);
  expect(barrado.data.code).toBe('NEED_CONTACT');
  await post(lead('maria'), ip);
  vi.advanceTimersByTime(11_000);
  expect((await post({ ...pergunta, contato: CONTATO }, ip)).status).toBe(200);
  const ultimo = emails.at(-1)!;
  expect(ultimo.text).toContain('João');
  expect(ultimo.reply_to).toBe('joao@email.com');
});

test('lead que falhou no envio não libera nova pergunta', async () => {
  vi.useFakeTimers({ toFake: ['Date'] });
  const ip = ipNovo();
  const pergunta = { question: 'tenho uma padaria', clientId: 'maria', lang: 'pt' };
  await post(pergunta, ip);
  resendStatus = 500;
  await post(lead('maria'), ip);
  vi.advanceTimersByTime(11_000);
  expect((await post(pergunta, ip)).status).toBe(403);
});

test('quem já deixou contato não é barrado se o Redis perder os dados', async () => {
  vi.useFakeTimers({ toFake: ['Date'] });
  const ip = ipNovo();
  const pergunta = { question: 'tenho uma padaria', clientId: 'maria', lang: 'pt' };
  await post(pergunta, ip);
  vi.advanceTimersByTime(11_000);
  expect((await post({ ...pergunta, contato: CONTATO }, ip)).status).toBe(200);
});

test('resposta à pergunta do agente chega inteira no aviso', async () => {
  const question = `${'a'.repeat(1000)}\n\nResposta: vendo pão`;
  await post(lead('a', { question }), ipNovo());
  expect(emails[0].text).toContain('Resposta: vendo pão');
});
