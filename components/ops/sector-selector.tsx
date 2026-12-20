'use client';

import { useState } from 'react';
import { NUCLEOS, type Base } from '@/lib/diagnostico';
import { event as gaEvent } from '@/lib/gtag';
import type { Dictionary } from '@/lib/i18n';
import { OPS_SECTORS } from '@/lib/ops.config';

interface SectorSelectorProps {
  /** Só as fatias do dicionário que o seletor usa: o que entra aqui vai pro HTML. */
  t: Dictionary['ops']['selector'];
  nucleos: Dictionary['agent']['result']['nucleos'];
  /** Opção que abre selecionada: uma das quatro fixas, ou 'custom'. */
  initial: Base | 'custom';
  /** Setor em texto livre vindo de `?setor=` (ex.: "açougue"), já saneado. */
  custom: { label: string; base: Base } | null;
}

type Option = { key: Base | 'custom'; label: string; base: Base };

/**
 * "Qual é o seu negócio?" + tabela das cinco partes. No desktop mostra todas
 * as colunas, com a escolhida em destaque e as outras esmaecidas; no celular,
 * só a coluna fixa e a escolhida.
 */
export function SectorSelector({
  t,
  nucleos,
  initial,
  custom,
}: SectorSelectorProps): React.ReactElement {

  const options: Option[] = OPS_SECTORS.map((b) => ({ key: b, label: t.sectors[b].label, base: b }));
  if (custom) options.push({ key: 'custom', label: custom.label, base: custom.base });

  const [selected, setSelected] = useState<Base | 'custom'>(initial);

  return (
    <div>
      <div role="group" aria-label={t.title} className="flex flex-wrap gap-2">
        {options.map((o) => {
          const active = o.key === selected;
          return (
            <button
              key={o.key}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setSelected(o.key);
                gaEvent('ops_setor_selecionado', { setor: o.key === 'custom' ? o.label : o.key });
              }}
              className={`rounded-full border px-3.5 py-2 text-[14px] transition-colors duration-200 ${
                active
                  ? 'border-accent bg-accent text-black'
                  : 'border-white/[0.08] text-offwhite/55 hover:border-accent/60 hover:text-offwhite'
              }`}
            >
              {o.label}
            </button>
          );
        })}
      </div>

      <div className="mt-6 overflow-hidden rounded-brand-lg border border-white/[0.08] bg-charcoal">
        <table className="w-full border-collapse text-left text-[14px]">
          <thead>
            <tr className="font-mono text-[10px] uppercase tracking-widest">
              <th scope="col" className="border-b border-white/[0.08] px-4 py-3.5 font-normal text-offwhite/55">
                {t.tableEvery}
              </th>
              {options.map((o) => {
                const active = o.key === selected;
                return (
                  <th
                    key={o.key}
                    scope="col"
                    className={`border-b border-white/[0.08] px-4 py-3.5 font-normal ${
                      active ? 'text-accent' : 'hidden text-offwhite/30 md:table-cell'
                    }`}
                  >
                    {o.label}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {NUCLEOS.map((n, i) => (
              <tr key={n}>
                <th
                  scope="row"
                  className={`px-4 py-3.5 font-normal text-offwhite/55 ${
                    i < NUCLEOS.length - 1 ? 'border-b border-dashed border-white/[0.08]' : ''
                  }`}
                >
                  {nucleos[n]}
                </th>
                {options.map((o) => {
                  const active = o.key === selected;
                  return (
                    <td
                      key={o.key}
                      className={`px-4 py-3.5 ${
                        i < NUCLEOS.length - 1 ? 'border-b border-dashed border-white/[0.08]' : ''
                      } ${
                        active
                          ? 'bg-accent/[0.06] font-medium text-offwhite'
                          : 'hidden text-offwhite/30 md:table-cell'
                      }`}
                    >
                      {t.sectors[o.base].rows[n]}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
