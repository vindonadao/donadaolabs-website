/**
 * Texto do aviso de lead que chega no email do founder. SÓ SERVIDOR: usa o
 * dicionário em português inteiro, que não precisa ir pro navegador.
 */

import type { Diagnostico } from '@/lib/diagnostico';
import { getDictionary } from '@/lib/i18n';
import type { Contato } from '@/lib/lead';

interface AvisoLead {
  contato: Contato;
  question: string;
  /** `null` quando o visitante deixou o contato sem conseguir rodar o agente. */
  diagnostico: Diagnostico | null;
}

/** Linhas do contato, iguais no aviso de lead e no de novo diagnóstico. */
export function linhasContato(c: Contato): string {
  return (
    `Nome: ${c.nome}\n` +
    `WhatsApp: https://wa.me/${c.whatsapp}\n` +
    `Email: ${c.email ?? '(não deixou)'}`
  );
}

export function montarAvisoLead({ contato, question, diagnostico: d }: AvisoLead): {
  subject: string;
  text: string;
} {
  const rotas = getDictionary('pt').agent.result.routeNames;
  const subject = ['Novo lead', contato.nome, d?.setor, d && rotas[d.rota]]
    .filter(Boolean)
    .join(' · ');
  const resultado = d
    ? `Rota: ${rotas[d.rota]} (alternativa: ${rotas[d.alternativa]})\n` +
      `Setor: ${d.setor || '(não disse)'}\n` +
      (d.aviso_caixa ? 'Pediu frente de caixa.\n' : '') +
      `\n${d.diagnostico}`
    : 'Não rodou o diagnóstico antes de deixar o contato.';

  return {
    subject,
    text:
      `${linhasContato(contato)}\n\n` +
      `O QUE ESCREVEU\n${question || '(não escreveu)'}\n\n` +
      `DIAGNÓSTICO QUE VIU\n${resultado}`,
  };
}
