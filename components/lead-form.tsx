'use client';

import { useState } from 'react';
import { WhatsappLink } from '@/components/whatsapp-link';
import { AGENT } from '@/lib/constants';
import type { Diagnostico } from '@/lib/diagnostico';
import { event as gaEvent } from '@/lib/gtag';
import type { Dictionary, Locale } from '@/lib/i18n';
import {
  NOME_MAX,
  RESPOSTA_MAX,
  contatoParaGuardar,
  juntarResposta,
  normalizarWhatsapp,
  parseContato,
  type Contato,
} from '@/lib/lead';

interface LeadFormProps {
  dict: Dictionary;
  lang: Locale;
  /** Motivo do bloqueio, quando o formulário aparece no lugar de uma resposta. */
  blockMsg: string;
  question: string;
  diagnostico: Diagnostico | null;
  getClientId: () => string;
  onSent: (contato: Contato) => void;
}

const INPUT =
  'w-full min-w-0 rounded-[8px] border border-white/[0.08] bg-ink px-3.5 py-2.5 text-base text-offwhite outline-none focus:border-accent sm:text-sm';
const LABEL = 'flex min-w-0 flex-col gap-1.5 text-[12px] text-offwhite/55';

/**
 * Formulário de contato do Agente Diagnóstico. Só confirma quando o servidor
 * responde que o aviso foi aceito; se falhar, diz que falhou e oferece o
 * WhatsApp com os dados já escritos, pro contato não se perder.
 */
export function LeadForm({
  dict,
  lang,
  blockMsg,
  question,
  diagnostico,
  getClientId,
  onSent,
}: LeadFormProps): React.ReactElement {
  const t = dict.agent.leadForm;
  const pergunta = diagnostico?.pergunta ?? null;
  const [contato, setContato] = useState({ nome: '', whatsapp: '', email: '' });
  const [resposta, setResposta] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [failed, setFailed] = useState(false);

  const r = dict.agent.result;
  const waMessage = !diagnostico
    ? t.waNoResult
    : diagnostico.rota === 'ops'
      ? diagnostico.setor
        ? r.waOps.replace('{setor}', () => diagnostico.setor)
        : r.waOpsNoSector
      : r.waOther.replace('{rota}', r.routeNames[diagnostico.rota]);

  const set =
    (campo: keyof typeof contato) =>
    (e: React.ChangeEvent<HTMLInputElement>): void =>
      setContato((c) => ({ ...c, [campo]: e.target.value }));

  const submit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    if (sending) return;
    setFailed(false);
    const conferido = parseContato(contato, lang);
    if (!conferido) {
      setError(normalizarWhatsapp(contato.whatsapp, lang) ? t.errorFields : t.errorWhatsapp);
      return;
    }
    setError('');
    setSending(true);
    try {
      const res = await fetch(AGENT.apiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'register-lead',
          clientId: getClientId(),
          lang,
          contato,
          question: juntarResposta(question, pergunta, resposta),
          diagnostico,
        }),
      });
      if (!res.ok) throw new Error(`lead ${res.status}`);
      gaEvent('lead_enviado', { lang, rota: diagnostico?.rota ?? '' });
      onSent(contatoParaGuardar(conferido));
    } catch {
      setError(t.errorSend);
      setFailed(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <div data-lead-form className="mt-1 rounded-[10px] border border-accent bg-gradient-to-b from-white/[0.04] to-transparent p-[16px_18px]">
      <div className="mb-2 font-mono text-[10px] uppercase tracking-widest text-accent">
        ◆ {t.eyebrow}
      </div>
      <div className="mb-1 text-[15px] font-medium text-offwhite">{t.title}</div>
      <div className="mb-3.5 text-[13px] leading-relaxed text-offwhite/55">{blockMsg || t.sub}</div>

      <form onSubmit={submit} className="grid gap-3 sm:grid-cols-2">
        {pergunta && (
          <label className={`${LABEL} sm:col-span-2`}>
            <span className="text-[14px] leading-snug text-offwhite">{pergunta}</span>
            <input
              type="text"
              maxLength={RESPOSTA_MAX}
              placeholder={t.answerPlaceholder}
              value={resposta}
              onChange={(e) => setResposta(e.target.value)}
              className={INPUT}
            />
          </label>
        )}
        <label className={LABEL}>
          {t.nameLabel}
          <input
            type="text"
            required
            maxLength={NOME_MAX}
            autoComplete="name"
            value={contato.nome}
            onChange={set('nome')}
            className={INPUT}
          />
        </label>
        <label className={LABEL}>
          {t.whatsappLabel}
          <input
            type="tel"
            required
            maxLength={32}
            autoComplete="tel"
            placeholder={t.whatsappPlaceholder}
            value={contato.whatsapp}
            onChange={set('whatsapp')}
            className={INPUT}
          />
        </label>
        <label className={`${LABEL} sm:col-span-2`}>
          {t.emailLabel}
          <input
            type="email"
            maxLength={120}
            autoComplete="email"
            placeholder={t.emailPlaceholder}
            value={contato.email}
            onChange={set('email')}
            className={INPUT}
          />
        </label>
        {error && (
          <div role="alert" className="text-[13px] leading-relaxed text-[#FFB85C] sm:col-span-2">
            {error}{' '}
            {failed && (
              <WhatsappLink
                message={t.waFallback
                  .replace('{nome}', () => contato.nome.trim())
                  .replace('{pergunta}', () => question)}
                origem="agent_lead_failed"
                rota={diagnostico?.rota}
                setor={diagnostico?.setor}
                className="underline underline-offset-2"
              >
                {dict.agent.result.ctaWhatsapp} →
              </WhatsappLink>
            )}
          </div>
        )}
        <button
          type="submit"
          disabled={sending}
          className="rounded-[8px] bg-accent px-[18px] py-3 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-black disabled:opacity-50 sm:col-span-2"
        >
          {sending ? t.ctaLoading : t.cta} →
        </button>
      </form>

      <div className="mt-2.5 font-mono text-[10px] leading-relaxed text-offwhite/55">
        {dict.agent.privacy}
      </div>
      {!failed && (
        <div className="mt-3.5 text-[13px] text-offwhite/55">
          {t.altQuestion}{' '}
          <WhatsappLink
            message={waMessage}
            origem="agent_lead_form"
            rota={diagnostico?.rota}
            setor={diagnostico?.setor}
            className="text-offwhite underline underline-offset-2 hover:text-accent"
          >
            {t.altButton}
          </WhatsappLink>
        </div>
      )}
    </div>
  );
}
