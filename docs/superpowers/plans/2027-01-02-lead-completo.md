# Lead completo — plano de implementação

**Goal:** um email com contato, pergunta e diagnóstico de cada lead.
**Architecture:** `lib/lead.ts` confere o contato e monta o aviso (puro); a rota envia e limita; `components/lead-form.tsx` coleta.
**Tech Stack:** Next 16, React 19, TypeScript, Vitest (dev).
**Spec:** `docs/superpowers/specs/2027-01-02-lead-completo-design.md`

## Review Focus
- Número digitado com máscara, zero na frente ou DDI → vira o mesmo link.
- Resend fora ou sem chave → visitante não vê "recebi".
- Duas pessoas na mesma rede → contato de uma nunca aparece no aviso da outra.
- Quebra de linha no nome → não quebra o assunto do email.
- Voltar da página do Ops → formulário continua lá.

## Tarefa 1 — `lib/lead.ts`
- [x] Testes em `tests/lead.test.ts`, ver falhar
- [x] `normalizarWhatsapp(v: unknown, lang: Locale): string | null`
- [x] `parseContato(raw: unknown, lang: Locale): Contato | null`
- [x] `lib/lead-aviso.ts`: `montarAvisoLead({ contato, question, diagnostico }): { subject; text }`

## Tarefa 2 — `app/api/diagnose/route.ts`
- [x] Testes em `tests/diagnose-route.test.ts`, ver falhar
- [x] Ação `register-lead` no lugar de `register-email`; 502 `SEND_FAILED`, 429 `LEAD_LIMIT`
- [x] Gate `NEED_CONTACT` só por navegador; contato vem do navegador, fim do email por IP

## Tarefa 3 — Tela e textos
- [x] `components/lead-form.tsx`, `components/live-agent.tsx`, `lib/i18n/*`, privacidade
- [x] Conferir no navegador em 375px e 1280px: sucesso, falha e volta do Ops
- [x] lint, typecheck, testes, build, CHANGELOG, README-DEPLOY
