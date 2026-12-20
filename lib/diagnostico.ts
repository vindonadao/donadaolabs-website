/**
 * Contrato do Agente Diagnóstico (rev-2.23).
 *
 * O modelo devolve um JSON com rota, setor e módulos; o front escolhe o cartão
 * a partir de `rota`. Este arquivo é compartilhado entre servidor e cliente:
 * só tipos, constantes e a conferência do JSON. O prompt e o JSON schema que
 * vão pra API ficam em `lib/diagnostico-prompt.ts` (só servidor).
 *
 * A conferência é feita à mão de propósito (sem Zod): o formato é um só,
 * pequeno e fixo, e o site não carrega dependência além de Next e React.
 * Mudou um campo aqui? Mude também o schema em `diagnostico-prompt.ts`.
 */

import type { Locale } from '@/lib/i18n/config';

export const ROTAS = [
  'ops',
  'site',
  'crm',
  'erp',
  'kanban',
  'automacao',
  'sob_medida',
] as const;
export type Rota = (typeof ROTAS)[number];

/** As cinco partes do Ops, na ordem em que aparecem na tabela. */
export const NUCLEOS = ['cadastro', 'pedido', 'execucao', 'dinheiro', 'retorno'] as const;
export type Nucleo = (typeof NUCLEOS)[number];

/**
 * Os quatro conjuntos de exemplo da página do Ops. `setor` é texto livre
 * ("açougue", "síndico"); `base` diz qual dos quatro serve de modelo pra ele.
 */
export const BASES = ['oficina', 'barbearia', 'comercio', 'servico'] as const;
export type Base = (typeof BASES)[number];

export interface Modulo {
  nucleo: Nucleo;
  /** Como a parte se chama no negócio do visitante: "Fila da cadeira". */
  nome: string;
  descricao: string;
}

export interface Diagnostico {
  rota: Rota;
  /** Segunda melhor opção, sempre diferente de `rota`. */
  alternativa: Rota;
  /** Texto livre, minúsculas. Pode vir vazio quando a entrada foi vaga. */
  setor: string;
  base: Base;
  /** Trechos do que o visitante disse e que levaram à rota. */
  sinais: string[];
  diagnostico: string;
  /** As cinco partes traduzidas (sempre as cinco, em ordem), ou lista vazia. */
  modulos: Modulo[];
  /** Só quando a entrada foi vaga. */
  pergunta: string | null;
  /** O visitante pediu frente de caixa (cupom fiscal, NFC-e, balança, leitor). */
  aviso_caixa: boolean;
}

export const LIMITES = {
  setor: 40,
  sinal: 80,
  sinais: 4,
  diagnostico: 600,
  moduloNome: 40,
  moduloDescricao: 120,
  pergunta: 140,
} as const;

function isRota(v: unknown): v is Rota {
  return typeof v === 'string' && (ROTAS as readonly string[]).includes(v);
}

function isNucleo(v: unknown): v is Nucleo {
  return typeof v === 'string' && (NUCLEOS as readonly string[]).includes(v);
}

function isBase(v: unknown): v is Base {
  return typeof v === 'string' && (BASES as readonly string[]).includes(v);
}

function texto(v: unknown): string {
  return typeof v === 'string' ? v.replace(/\s+/g, ' ').trim() : '';
}

/**
 * Corta no limite sem deixar frase pela metade quando dá: procura o último
 * ponto final dentro do limite; se não houver um razoável, corta na palavra.
 * Um texto que passou um pouco do tamanho não merece virar diagnóstico genérico.
 */
function cortar(s: string, max: number): string {
  if (s.length <= max) return s;
  const fatia = s.slice(0, max);
  const fimDeFrase = Math.max(
    fatia.lastIndexOf('. '),
    fatia.lastIndexOf('! '),
    fatia.lastIndexOf('? '),
  );
  if (fimDeFrase >= max * 0.5) return fatia.slice(0, fimDeFrase + 1);
  const espaco = fatia.lastIndexOf(' ');
  return `${fatia.slice(0, espaco > 0 ? espaco : max).replace(/[\s,;:]+$/, '')}…`;
}

/**
 * Normaliza o nome do setor: minúsculas, só letras, números, espaço e hífen.
 * O valor vai parar na URL da página do Ops e na mensagem do WhatsApp, então
 * não pode carregar pontuação nem símbolo. Usado também pra ler `?setor=`.
 */
export function limparSetor(v: unknown): string {
  return texto(v)
    .toLowerCase()
    .replace(/[^\p{L}\p{N} -]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, LIMITES.setor)
    .trim();
}

/**
 * Confere o JSON que veio do modelo (ou do localStorage) e devolve um
 * Diagnostico confiável, ou `null` quando não dá pra aproveitar.
 *
 * Conserta o que é detalhe (texto longo, alternativa repetida, base ausente) e
 * recusa o que quebraria o cartão (rota desconhecida, diagnóstico vazio).
 */
export function parseDiagnostico(raw: unknown): Diagnostico | null {
  if (typeof raw !== 'object' || raw === null) return null;
  const o = raw as Record<string, unknown>;

  if (!isRota(o.rota)) return null;
  const rota = o.rota;

  const diagnostico = cortar(texto(o.diagnostico), LIMITES.diagnostico);
  if (!diagnostico) return null;

  const alternativa: Rota =
    isRota(o.alternativa) && o.alternativa !== rota
      ? o.alternativa
      : rota === 'ops'
        ? 'sob_medida'
        : 'ops';

  const sinais = (Array.isArray(o.sinais) ? o.sinais : [])
    .map((s) => cortar(texto(s), LIMITES.sinal))
    .filter(Boolean)
    .slice(0, LIMITES.sinais);

  let modulos: Modulo[] = [];
  if (rota === 'ops') {
    const porNucleo = new Map<Nucleo, Modulo>();
    for (const m of Array.isArray(o.modulos) ? o.modulos : []) {
      if (typeof m !== 'object' || m === null) continue;
      const mo = m as Record<string, unknown>;
      const nome = cortar(texto(mo.nome), LIMITES.moduloNome);
      if (!isNucleo(mo.nucleo) || !nome || porNucleo.has(mo.nucleo)) continue;
      porNucleo.set(mo.nucleo, {
        nucleo: mo.nucleo,
        nome,
        descricao: cortar(texto(mo.descricao), LIMITES.moduloDescricao),
      });
    }
    // A tabela do cartão só faz sentido com as cinco partes. Faltando alguma,
    // o diagnóstico continua valendo: o cartão de Ops sai sem a tabela.
    if (porNucleo.size === NUCLEOS.length) {
      modulos = NUCLEOS.map((n) => porNucleo.get(n) as Modulo);
    }
  }

  // A pergunta só existe pra destravar entrada vaga, que sempre cai em
  // "sob_medida". Em rota classificada ela só disputaria atenção com o CTA.
  const pergunta = rota === 'sob_medida' ? cortar(texto(o.pergunta), LIMITES.pergunta) : '';

  return {
    rota,
    alternativa,
    setor: limparSetor(o.setor),
    base: isBase(o.base) ? o.base : 'comercio',
    sinais,
    diagnostico,
    modulos,
    pergunta: pergunta || null,
    aviso_caixa: o.aviso_caixa === true,
  };
}

/**
 * Diagnóstico genérico pra quando o modelo devolve algo que não dá pra usar.
 * A tela nunca quebra: cai em "sob_medida" com uma pergunta que destrava.
 */
export function fallbackDiagnostico(lang: Locale): Diagnostico {
  const en = lang === 'en';
  return {
    rota: 'sob_medida',
    alternativa: 'ops',
    setor: '',
    base: 'comercio',
    sinais: [],
    diagnostico: en
      ? 'I could not put together a diagnosis for your case this time. Tell me what your business does and which part of the day takes the most work, and I will look at it with you.'
      : 'Não consegui montar o diagnóstico do seu caso desta vez. Me conta o que o seu negócio faz e qual parte do dia dá mais trabalho, que eu olho com você.',
    modulos: [],
    pergunta: en
      ? 'What does your business do, and which part of the day takes the most work?'
      : 'O que o seu negócio faz e qual parte do dia dá mais trabalho?',
    aviso_caixa: false,
  };
}

/**
 * Link da página do Ops já com o setor do visitante. `base` só entra na URL
 * quando o setor é texto livre (ex.: "açougue"), pra página saber qual dos
 * quatro conjuntos de exemplo usar.
 */
export function opsHref(lang: Locale, setor: string, base: Base): string {
  const s = limparSetor(setor);
  if (!s) return `/${lang}/ops?setor=${base}`;
  const params = new URLSearchParams({ setor: s });
  if (s !== base) params.set('base', base);
  return `/${lang}/ops?${params.toString()}`;
}
