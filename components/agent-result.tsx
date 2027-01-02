'use client';

import Link from 'next/link';
import { opsHref, type Diagnostico } from '@/lib/diagnostico';
import type { Dictionary, Locale } from '@/lib/i18n';

interface AgentResultProps {
  d: Diagnostico;
  dict: Dictionary;
  lang: Locale;
}

/**
 * Cartão de resultado do Agente Diagnóstico. Só mostra o diagnóstico: a ação
 * seguinte é uma só e fica no formulário de contato, logo abaixo. Na rota "ops"
 * entra a tabela das cinco partes e um link discreto pra página do Ops.
 */
export function AgentResult({ d, dict, lang }: AgentResultProps): React.ReactElement {
  const t = dict.agent.result;
  const isOps = d.rota === 'ops';
  const routeName = t.routeNames[d.rota];

  return (
    <div className="flex flex-col gap-4 font-sans">
      <div className="font-mono text-[10px] uppercase tracking-widest text-accent">
        ◆ {routeName}
      </div>

      <p className="m-0 text-[15px] leading-relaxed text-offwhite">{d.diagnostico}</p>

      {d.sinais.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-mono text-[10px] uppercase tracking-widest text-offwhite/55">
            {t.youSaid}:
          </span>
          {d.sinais.map((s, i) => (
            <span
              key={i}
              className="rounded-full border border-white/[0.08] px-2 py-0.5 font-mono text-[11px] text-offwhite/55"
            >
              {s}
            </span>
          ))}
        </div>
      )}

      {isOps && d.modulos.length > 0 && (
        <table className="w-full border-collapse text-left text-[13px]">
          <thead>
            <tr className="font-mono text-[10px] uppercase tracking-widest text-offwhite/55">
              <th scope="col" className="w-[34%] border-b border-white/[0.08] py-2 pr-3 font-normal">
                {t.tableEvery}
              </th>
              <th scope="col" className="border-b border-white/[0.08] py-2 font-normal text-accent">
                {t.tableYours}
              </th>
            </tr>
          </thead>
          <tbody>
            {d.modulos.map((m) => (
              <tr key={m.nucleo} className="align-top">
                <th
                  scope="row"
                  className="border-b border-dashed border-white/[0.08] py-2.5 pr-3 font-normal text-offwhite/55"
                >
                  {t.nucleos[m.nucleo]}
                </th>
                <td className="border-b border-dashed border-white/[0.08] py-2.5">
                  <div className="font-medium text-offwhite">{m.nome}</div>
                  {m.descricao && (
                    <div className="mt-0.5 text-[12px] leading-snug text-offwhite/55">
                      {m.descricao}
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {d.aviso_caixa && <p className="m-0 text-[12px] text-offwhite/55">{t.cashNote}</p>}

      {isOps && (
        <Link
          href={opsHref(lang, d.setor, d.base)}
          className="w-fit font-mono text-xs text-accent underline-offset-2 hover:underline"
        >
          {t.ctaOps} →
        </Link>
      )}
    </div>
  );
}
