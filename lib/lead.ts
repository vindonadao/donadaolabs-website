/**
 * Contato que o visitante deixa no Agente Diagnóstico. Compartilhado entre
 * servidor e cliente: a tela confere antes de enviar e a rota confere de novo.
 * O texto do aviso que vai pro founder fica em `lib/lead-aviso.ts` (só servidor).
 */

import type { Locale } from '@/lib/i18n/config';

export interface Contato {
  nome: string;
  /** Só dígitos, com DDI: é o que entra no link `wa.me`. */
  whatsapp: string;
  email: string | null;
}

export const NOME_MAX = 80;

export function isEmail(v: unknown): v is string {
  return typeof v === 'string' && v.length <= 120 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

/** DDD + celular (9 dígitos, começa com 9) ou fixo (8 dígitos, começa de 2 a 5). */
const BR_LOCAL = /^[1-9][1-9](9\d{8}|[2-5]\d{7})$/;

/**
 * Devolve o número só com dígitos e DDI, ou `null` se não der pra chamar.
 * Na página em português, número sem DDI é brasileiro. Na página em inglês o
 * visitante pode estar em qualquer país, então o DDI com "+" é obrigatório.
 */
export function normalizarWhatsapp(v: unknown, lang: Locale): string | null {
  if (typeof v !== 'string' || v.length > 32) return null;
  const s = v.trim();
  const digitos = s.replace(/\D/g, '');
  const comDdi = s.startsWith('+') ? digitos : digitos.startsWith('00') ? digitos.slice(2) : null;

  if (comDdi !== null) {
    if (comDdi.startsWith('55')) return BR_LOCAL.test(comDdi.slice(2)) ? comDdi : null;
    return /^[1-9]\d{7,14}$/.test(comDdi) ? comDdi : null;
  }
  if (lang === 'en') return null;

  const local = digitos.replace(/^0/, '');
  if (BR_LOCAL.test(local)) return `55${local}`;
  if (local.startsWith('55') && BR_LOCAL.test(local.slice(2))) return local;
  return null;
}

/** Confere nome, WhatsApp e email. `null` quando falta algo ou algo está errado. */
export function parseContato(raw: unknown, lang: Locale): Contato | null {
  if (typeof raw !== 'object' || raw === null) return null;
  const o = raw as Record<string, unknown>;

  const nome =
    typeof o.nome === 'string' ? o.nome.replace(/\s+/g, ' ').trim().slice(0, NOME_MAX) : '';
  const whatsapp = normalizarWhatsapp(o.whatsapp, lang);
  if (!nome || !whatsapp) return null;

  const email = typeof o.email === 'string' ? o.email.trim() : '';
  if (email && !isEmail(email)) return null;

  return { nome, whatsapp, email: email || null };
}

/** Limite do que o visitante escreveu, já com a resposta à pergunta do agente. */
export const QUESTION_LEAD_MAX = 1500;
export const RESPOSTA_MAX = 300;

/**
 * Entrada vaga faz o agente devolver uma pergunta, respondida no formulário.
 * As duas vão pro aviso junto da mensagem original, que cede espaço se preciso.
 */
export function juntarResposta(question: string, pergunta: string | null, resposta: string): string {
  const r = resposta.trim().slice(0, RESPOSTA_MAX);
  if (!pergunta || !r) return question;
  const extra = `\n\nO agente perguntou: ${pergunta}\nResposta: ${r}`;
  return question.slice(0, QUESTION_LEAD_MAX - extra.length) + extra;
}

/**
 * Forma que fica no navegador. O "+" faz o número valer nas duas línguas:
 * sem ele, quem trocasse de PT pra EN seria barrado por falta de DDI.
 */
export function contatoParaGuardar(c: Contato): Contato {
  return { ...c, whatsapp: `+${c.whatsapp}` };
}
