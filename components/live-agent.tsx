'use client';

import { useEffect, useRef, useState } from 'react';
import { AgentResult } from '@/components/agent-result';
import { TrackedCalLink } from '@/components/tracked-cal-link';
import { AGENT, LINKS } from '@/lib/constants';
import { parseDiagnostico, type Diagnostico } from '@/lib/diagnostico';
import { event as gaEvent } from '@/lib/gtag';
import type { Dictionary, Locale } from '@/lib/i18n';

type BlockKind = '' | 'cap' | 'rate';

interface AgentState {
  askedOnce: boolean;
  email: string;
}

interface CallPayload {
  question: string;
  email: string | null;
  clientId: string;
  lang: Locale;
}

interface CallResult {
  diagnostico?: unknown;
  /** `true` quando o servidor caiu no diagnóstico genérico (o grátis não foi gasto). */
  fallback?: boolean;
}

interface CallError extends Error {
  code?: 'NEED_EMAIL' | 'DAILY_CAP' | 'RATE_LIMIT';
  /** No NEED_EMAIL: 'client' = este navegador já rodou · 'ip' = a rede estourou a cota. */
  reason?: 'client' | 'ip';
  fallback?: boolean;
}

interface LiveAgentProps {
  dict: Dictionary;
  lang: Locale;
}

// Stable clientId per browser. The backend keys rate-limit and "asked-once"
// state off this UUID so the same visitor can't drive-by spam by closing
// the tab.
function getClientId(): string {
  try {
    const KEY = 'dl_cid';
    let id = localStorage.getItem(KEY);
    if (!id) {
      id =
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : `cid-${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`;
      localStorage.setItem(KEY, id);
    }
    return id;
  } catch {
    return 'cid-anon';
  }
}

function loadState(): AgentState {
  try {
    const raw = localStorage.getItem('dl_agent_state');
    return raw ? (JSON.parse(raw) as AgentState) : { askedOnce: false, email: '' };
  } catch {
    return { askedOnce: false, email: '' };
  }
}

function saveState(s: AgentState): void {
  try {
    localStorage.setItem('dl_agent_state', JSON.stringify(s));
  } catch {
    /* localStorage unavailable */
  }
}

// O resultado fica guardado no navegador: o cartão de Ops leva o visitante pra
// outra página, e ele só tem um diagnóstico grátis. Sem isso, ao voltar o
// cartão teria sumido e ele não poderia rodar de novo.
const RESULT_KEY = 'dl_agent_result';

function loadResult(): Diagnostico | null {
  try {
    const raw = localStorage.getItem(RESULT_KEY);
    return raw ? parseDiagnostico(JSON.parse(raw)) : null;
  } catch {
    return null;
  }
}

function saveResult(d: Diagnostico): void {
  try {
    localStorage.setItem(RESULT_KEY, JSON.stringify(d));
  } catch {
    /* localStorage unavailable */
  }
}

async function callAgent(payload: CallPayload): Promise<CallResult> {
  const res = await fetch(AGENT.apiEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const ct = res.headers.get('content-type') || '';
  if (!ct.includes('application/json')) {
    throw Object.assign(new Error('not-deployed'), { fallback: true } satisfies Partial<CallError>);
  }
  const data = (await res.json()) as CallResult & {
    message?: string;
    code?: CallError['code'];
    reason?: CallError['reason'];
  };
  if (!res.ok) {
    throw Object.assign(new Error(data.message ?? 'Erro'), {
      code: data.code,
      reason: data.reason,
    });
  }
  return data;
}

async function registerEmail(payload: { email: string; clientId: string }): Promise<void> {
  try {
    await fetch(AGENT.apiEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'register-email', ...payload }),
    });
  } catch {
    /* preview without backend */
  }
}

export function LiveAgent({ dict, lang }: LiveAgentProps): React.ReactElement {
  const t = dict.agent;
  const [input, setInput] = useState('');
  const [result, setResult] = useState<Diagnostico | null>(null);
  const [errorText, setErrorText] = useState('');
  const [loading, setLoading] = useState(false);
  const [blockMsg, setBlockMsg] = useState('');
  const [blockKind, setBlockKind] = useState<BlockKind>('');
  const [needEmail, setNeedEmail] = useState(false);
  const [persisted, setPersisted] = useState<AgentState>({ askedOnce: false, email: '' });
  const [email, setEmail] = useState('');
  const [emailLoading, setEmailLoading] = useState(false);
  const [emailSuccess, setEmailSuccess] = useState(false);
  const clientId = useRef('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    clientId.current = getClientId();
    const s = loadState();
    // Leitura pós-montagem de propósito: o estado vem do localStorage, que não
    // existe no SSR. Ler no useState quebraria a hidratação. Roda uma vez.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPersisted(s);
    setResult(loadResult());
    if (s.email) {
      setEmail(s.email);
      setEmailSuccess(true);
    }
  }, []);

  const run = async (q: string): Promise<void> => {
    if (!q || loading) return;
    if (persisted.askedOnce && !persisted.email) {
      setNeedEmail(true);
      setBlockMsg(t.blockedMessage);
      setBlockKind('');
      return;
    }
    setLoading(true);
    setResult(null);
    setErrorText('');
    setBlockMsg('');
    setBlockKind('');
    gaEvent('diagnostic_start', { lang });
    try {
      const data = await callAgent({
        question: q,
        email: persisted.email || null,
        clientId: clientId.current,
        lang,
      });
      const d = parseDiagnostico(data.diagnostico);
      if (!d) throw new Error('invalid-diagnostico');
      setResult(d);
      gaEvent('agent_run', { lang, has_email: Boolean(persisted.email) });
      gaEvent('diagnostico_rota', { rota: d.rota, alternativa: d.alternativa, setor: d.setor });
      // No diagnóstico genérico o servidor não gasta o grátis do navegador:
      // o visitante pode reescrever e rodar de novo, e nada é guardado.
      if (data.fallback) return;
      saveResult(d);
      const next: AgentState = { ...persisted, askedOnce: true };
      setPersisted(next);
      saveState(next);
      if (!next.email) setNeedEmail(true);
    } catch (e) {
      const err = e as CallError;
      if (err.code === 'NEED_EMAIL') {
        setNeedEmail(true);
        // 'ip' = a rede (IP compartilhado/CGNAT) estourou a cota, não este visitante
        // — mensagem honesta pra não parecer que o agente é encenação.
        setBlockMsg(err.reason === 'ip' ? t.blockedNetworkMessage : t.blockedMessage);
        setBlockKind('');
      } else if (err.code === 'DAILY_CAP') {
        setBlockMsg(t.dailyCap.message);
        setBlockKind('cap');
      } else if (err.code === 'RATE_LIMIT') {
        setBlockMsg(t.rateLimit.message);
        setBlockKind('rate');
      } else {
        setErrorText(t.errorOffline);
      }
    } finally {
      setLoading(false);
    }
  };

  const submitEmail = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    const v = email.trim();
    if (!v.includes('@') || v.length < 5) return;
    setEmailLoading(true);
    await registerEmail({ email: v, clientId: clientId.current });
    const next: AgentState = { askedOnce: true, email: v };
    setPersisted(next);
    saveState(next);
    setEmailSuccess(true);
    setNeedEmail(false);
    setBlockMsg('');
    setEmailLoading(false);
  };

  const inputDisabled = persisted.askedOnce && !persisted.email && needEmail;
  // Estado de gate: email pedido, nenhum diagnóstico na tela e nada rodando.
  // Aqui o rótulo vira o label honesto de limite ("diagnóstico grátis usado").
  const output = result !== null || errorText !== '';
  const gated = needEmail && !output && !loading;

  return (
    <div className="relative overflow-hidden rounded-brand-lg border border-white/[0.08] bg-charcoal p-[20px_22px] text-offwhite">
      {/* Header label */}
      <div className="mb-3.5 font-mono text-[11px] uppercase tracking-[0.08em] text-accent">
        {gated ? t.labelGated : t.label}
      </div>

      {/* Prompt input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void run(input);
        }}
        className="mb-3 flex flex-col gap-2 sm:flex-row"
      >
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={inputDisabled ? t.placeholderDisabled : t.placeholder}
          aria-label={t.inputAria}
          disabled={inputDisabled}
          className="min-w-0 flex-1 rounded-[8px] border border-white/[0.08] bg-ink px-3.5 py-3 text-[15px] text-offwhite outline-none disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={loading || !input.trim() || inputDisabled}
          className="whitespace-nowrap rounded-[8px] bg-accent px-[18px] py-3 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-black disabled:cursor-not-allowed disabled:opacity-50 sm:py-0"
        >
          {loading ? t.btnLoading : t.btnLabel} →
        </button>
      </form>

      {/* Example prompts (only before first ask) */}
      {!persisted.askedOnce && (
        <div className={`flex flex-wrap gap-1.5 ${output || loading ? 'mb-4' : ''}`}>
          {t.examples.map((ex, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                setInput(ex);
                inputRef.current?.focus();
              }}
              aria-label={t.exampleAriaTemplate.replace('{example}', ex)}
              className="rounded-full border border-dashed border-white/[0.08] px-2.5 py-1.5 font-mono text-[11px] text-offwhite/55 transition-all duration-200 hover:border-solid hover:border-accent hover:text-accent"
            >
              ↳ {ex}
            </button>
          ))}
        </div>
      )}

      {/* Output panel */}
      {(loading || output) && (
        <div
          aria-live="polite"
          className="mb-3 min-h-[90px] rounded-[8px] border border-white/[0.08] bg-ink p-[14px_16px] font-mono text-[13px] leading-relaxed text-offwhite"
        >
          {loading && !output && (
            <span className="text-offwhite/55">
              {t.analyzing}
              <span className="dl-dots">…</span>
            </span>
          )}
          {result && <AgentResult d={result} dict={dict} lang={lang} />}
          {!result && errorText && <span className="text-offwhite/55">{errorText}</span>}
        </div>
      )}

      {/* Hard blocks (cap diário / rate limit) */}
      {blockMsg && !needEmail && (
        <div
          className={`mt-1 rounded-[10px] border p-[16px_18px] ${
            blockKind === 'cap'
              ? 'border-accent bg-gradient-to-b from-white/[0.04] to-transparent'
              : 'border-[#FFB85C]/35 bg-[#FFB85C]/5'
          }`}
        >
          <div
            className={`mb-2 font-mono text-[10px] uppercase tracking-widest ${
              blockKind === 'cap' ? 'text-accent' : 'text-[#FFB85C]'
            }`}
          >
            ◆ {blockKind === 'cap' ? t.dailyCap.eyebrow : t.rateLimit.eyebrow}
          </div>
          <div className="mb-4 text-sm leading-relaxed text-offwhite">{blockMsg}</div>

          {blockKind === 'cap' ? (
            <TrackedCalLink
              href={LINKS.cal}
              location="agent_daily_cap"
              className="inline-block rounded-[8px] bg-accent px-[18px] py-[11px] font-mono text-xs font-semibold uppercase tracking-[0.06em] text-black"
            >
              {t.dailyCap.button}
            </TrackedCalLink>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[#FFB85C]/25 pt-3.5">
              <span className="text-[13px] text-offwhite/55">{t.rateLimit.altQuestion}</span>
              <TrackedCalLink
                href={LINKS.cal}
                location="agent_rate_limit"
                className="rounded-[6px] border border-[#FFB85C] px-3 py-1.5 font-mono text-xs text-[#FFB85C]"
              >
                {t.rateLimit.altButton}
              </TrackedCalLink>
            </div>
          )}
        </div>
      )}

      {/* Email gate */}
      {needEmail && !emailSuccess && (
        <div className="mt-1 rounded-[10px] border border-accent bg-gradient-to-b from-white/[0.04] to-transparent p-[16px_18px]">
          <div className="mb-2 font-mono text-[10px] uppercase tracking-widest text-accent">
            ◆ {persisted.askedOnce && blockMsg ? t.emailGate.eyebrowContinue : t.emailGate.eyebrowPlan}
          </div>
          <div className="mb-1 text-[15px] font-medium text-offwhite">{t.emailGate.title}</div>
          <div className="mb-3.5 text-[13px] leading-relaxed text-offwhite/55">
            {blockMsg || t.emailGate.sub}
          </div>
          <form onSubmit={submitEmail} className="flex flex-col gap-2 sm:flex-row">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.emailInputPlaceholder}
              autoComplete="email"
              className="min-w-0 flex-1 rounded-[8px] border border-white/[0.08] bg-ink px-3.5 py-2.5 text-sm text-offwhite outline-none"
            />
            <button
              type="submit"
              disabled={emailLoading || !email.includes('@')}
              className="rounded-[8px] bg-accent px-[18px] py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-black disabled:opacity-50 sm:py-0"
            >
              {emailLoading ? t.emailGate.ctaLoading : t.emailGate.cta} →
            </button>
          </form>
          <div className="mt-2.5 font-mono text-[10px] leading-relaxed text-offwhite/55">
            {t.privacy}
          </div>
          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-white/[0.08] pt-3.5">
            <span className="text-[13px] text-offwhite/55">{t.emailGate.altQuestion}</span>
            <TrackedCalLink
              href={LINKS.cal}
              location="agent_email_gate"
              className="rounded-[6px] border border-accent px-3 py-1.5 font-mono text-xs text-accent"
            >
              {t.emailGate.altButton}
            </TrackedCalLink>
          </div>
        </div>
      )}

      {/* Email success confirmation */}
      {emailSuccess && persisted.email && (
        <div className="flex items-center gap-2 pt-2.5 font-mono text-xs text-accent">
          <span>✓</span> {t.emailGate.success}
        </div>
      )}
    </div>
  );
}
