/**
 * Donadão Ops — números e chaves do produto. Tudo que é valor fica aqui, fora
 * do JSX e fora dos textos traduzidos.
 *
 * PREÇOS: `null` → a página mostra "Sob consulta".
 * DECISÃO DO VINICIUS (22/12/2026): o Ops não tem preço publicado, porque o
 * valor depende do tipo de cliente. Manter `null`. Se um dia entrar preço:
 * dois mercados, dois valores. PT usa real, EN usa euro, e o euro é preço
 * próprio, nunca conversão do real.
 */

import type { Base } from '@/lib/diagnostico';
import type { Locale } from '@/lib/i18n/config';

export type OpsCurrency = 'brl' | 'eur';
export type OpsEdition = 'essencial' | 'completo';

export const OPS_CURRENCY: Record<Locale, OpsCurrency> = { pt: 'brl', en: 'eur' };

export const OPS_PRICES: Record<OpsEdition, Record<OpsCurrency, number | null>> = {
  essencial: { brl: null, eur: null },
  completo: { brl: null, eur: null },
};

/**
 * Âncora: quanto custa um sistema de gestão feito do zero. Vem do cardápio de
 * preços da casa (item "Sistema / SaaS sob medida"): no Brasil, a partir de
 * R$ 17.900 com teto de R$ 34.900; em euro, a partir de € 9.900, sem teto
 * definido (`max: null` → a frase sai só com o piso).
 * Revisar junto com o cardápio, todo ano.
 */
export const OPS_ANCHOR: Record<OpsCurrency, { min: number; max: number | null }> = {
  brl: { min: 17900, max: 34900 },
  eur: { min: 9900, max: null },
};

/**
 * Instância de demonstração. Vazio = o botão "Ver demo" não aparece.
 * DECISÃO DO VINICIUS (22/12/2026): não existe demo pública, para ninguém
 * copiar o produto por ela. A demonstração é gerada por cliente, depois da
 * conversa. Manter esta variável vazia.
 */
export const OPS_DEMO_URL = (process.env.NEXT_PUBLIC_OPS_DEMO_URL ?? '').trim();

/** Ordem das quatro opções fixas do seletor. A primeira é a que abre por padrão. */
export const OPS_SECTORS: readonly Base[] = ['oficina', 'barbearia', 'comercio', 'servico'];

/**
 * Depoimento e métricas do case. Ficam vazios até haver dado real COM
 * autorização por escrito do cliente; enquanto vazios, os blocos não aparecem.
 * Nunca preencher com citação ou número inventado.
 */
export interface OpsTestimonial {
  quote: string;
  author: string;
  role: string;
}
export const OPS_TESTIMONIAL: OpsTestimonial | null = null;
export const OPS_CASE_METRICS: readonly { value: string; label: string }[] = [];

export function formatOpsPrice(value: number, currency: OpsCurrency): string {
  return currency === 'brl'
    ? `R$ ${value.toLocaleString('pt-BR')}`
    : `€${value.toLocaleString('en-US')}`;
}
