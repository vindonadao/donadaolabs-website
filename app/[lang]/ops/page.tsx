import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Faq } from '@/components/faq';
import { Footer } from '@/components/footer';
import { Nav } from '@/components/nav';
import { DemoLink } from '@/components/ops/demo-link';
import { SectorSelector } from '@/components/ops/sector-selector';
import { SectionHeader } from '@/components/section-header';
import { TrackedCalLink } from '@/components/tracked-cal-link';
import { WhatsappLink } from '@/components/whatsapp-link';
import { LINKS } from '@/lib/constants';
import { BASES, limparSetor, type Base } from '@/lib/diagnostico';
import { getDictionary, isLocale, type Dictionary } from '@/lib/i18n';
import {
  OPS_ANCHOR,
  OPS_CASE_METRICS,
  OPS_CURRENCY,
  OPS_PRICES,
  OPS_SECTORS,
  OPS_TESTIMONIAL,
  formatOpsPrice,
  type OpsEdition,
} from '@/lib/ops.config';

interface OpsPageProps {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{ setor?: string | string[]; base?: string | string[] }>;
}

export async function generateMetadata({ params }: OpsPageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang).ops.meta;
  return {
    title: t.title,
    description: t.description,
    // O canonical não leva `?setor=`: é a mesma página com outro exemplo aberto.
    alternates: {
      canonical: `/${lang}/ops`,
      languages: { 'pt-BR': '/pt/ops', 'en-US': '/en/ops', 'x-default': '/pt/ops' },
    },
    openGraph: { title: t.title, description: t.description, url: `/${lang}/ops` },
  };
}

function first(v: string | string[] | undefined): string {
  return Array.isArray(v) ? (v[0] ?? '') : (v ?? '');
}

function isBase(v: string): v is Base {
  return (BASES as readonly string[]).includes(v);
}

/**
 * Lê `?setor=` (e `?base=`, que o agente manda junto quando o setor é texto
 * livre). Uma das quatro opções fixas abre selecionada; qualquer outro valor
 * vira a quinta opção, com o conteúdo de `base` ou, sem ela, de comércio de
 * bairro. O texto passa por `limparSetor` antes de aparecer na página: só
 * letras, números, espaço e hífen, no máximo 40 caracteres.
 */
function resolveSector(
  setorParam: string,
  baseParam: string,
  dict: Dictionary,
): { initial: Base | 'custom'; custom: { label: string; base: Base } | null; label: string } {
  const sectors = dict.ops.selector.sectors;
  const setor = limparSetor(setorParam);
  const padrao = OPS_SECTORS[0];
  if (!setor) return { initial: padrao, custom: null, label: sectors[padrao].label };

  const fixa = OPS_SECTORS.find((b) => b === setor || sectors[b].label.toLowerCase() === setor);
  if (fixa) return { initial: fixa, custom: null, label: sectors[fixa].label };

  const base: Base = isBase(baseParam) ? baseParam : 'comercio';
  return { initial: 'custom', custom: { label: setor, base }, label: setor };
}

const BTN_PRIMARY =
  'inline-block rounded-[8px] bg-gradient-green px-6 py-3.5 text-[15px] font-semibold text-black transition-all duration-200 hover:-translate-y-0.5';
const BTN_SECONDARY =
  'inline-block rounded-[8px] border border-accent px-6 py-3.5 text-[15px] font-semibold text-accent transition-all duration-200 hover:-translate-y-0.5';

export default async function OpsPage({
  params,
  searchParams,
}: OpsPageProps): Promise<React.ReactElement> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const t = dict.ops;

  const sp = await searchParams;
  const sector = resolveSector(first(sp.setor), first(sp.base), dict);
  const waMessage = t.waMessage.replace('{setor}', sector.label.toLowerCase());

  const currency = OPS_CURRENCY[lang];
  const anchor = OPS_ANCHOR[currency];
  const anchorText =
    anchor.max === null
      ? t.editions.anchorFrom.replace('{min}', formatOpsPrice(anchor.min, currency))
      : t.editions.anchorRange
          .replace('{min}', formatOpsPrice(anchor.min, currency))
          .replace('{max}', formatOpsPrice(anchor.max, currency));

  const editions: { key: OpsEdition; name: string; body: string; forWhom: string; badge?: string }[] =
    [
      { key: 'essencial', ...t.editions.essencial },
      { key: 'completo', ...t.editions.completo },
    ];

  // Mesmo requisito da home: o texto do FAQPage tem que estar visível na página.
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: t.faq.items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Nav dict={dict} lang={lang} path="/ops" />
      <main>
        {/* Hero */}
        <section className="relative isolate overflow-hidden border-b border-white/[0.08] pb-16 pt-[120px] md:pb-20 md:pt-[140px]">
          <div
            className="pointer-events-none absolute inset-0 -z-10 opacity-60"
            style={{
              background:
                'radial-gradient(circle at 70% 20%, rgba(0, 245, 122, 0.14) 0%, transparent 40%)',
            }}
          />
          <div className="mx-auto w-full max-w-[960px] px-6 md:px-10">
            <div className="mb-6 font-mono text-[11px] uppercase tracking-widest text-accent">
              {t.hero.eyebrow}
            </div>
            <h1 className="m-0 text-pretty font-display text-[clamp(2.5rem,7vw,4.5rem)] font-semibold leading-[1] tracking-tightest">
              {t.hero.title}
            </h1>
            <p className="mt-7 max-w-[640px] text-[19px] leading-[1.5] text-offwhite/55">
              {t.hero.sub}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <WhatsappLink message={waMessage} origem="ops_hero" setor={sector.label} className={BTN_PRIMARY}>
                {t.hero.ctaWhatsapp} →
              </WhatsappLink>
              <DemoLink className={BTN_SECONDARY}>{t.hero.ctaDemo}</DemoLink>
            </div>
          </div>
        </section>

        {/* As três perguntas */}
        <section className="grid grid-cols-1 gap-4 px-6 py-10 md:grid-cols-3 md:px-10">
          {t.questions.map((item) => (
            <div
              key={item.q}
              className="rounded-brand-lg border border-white/[0.08] bg-charcoal p-6"
            >
              <h2 className="m-0 font-display text-[22px] font-semibold leading-[1.15] tracking-brand-tight">
                {item.q}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-offwhite/55">{item.a}</p>
            </div>
          ))}
        </section>

        {/* Seletor + tabela */}
        <section id="setor" className="border-t border-white/[0.08]">
          <SectionHeader title={t.selector.title} />
          <div className="px-6 pb-10 md:px-10">
            <SectorSelector
              t={t.selector}
              nucleos={dict.agent.result.nucleos}
              initial={sector.initial}
              custom={sector.custom}
            />
            <p className="mt-5 text-[15px] text-offwhite/55">
              {t.selector.hint}{' '}
              <Link
                href={`/${lang}#agente`}
                className="whitespace-nowrap text-accent underline-offset-2 hover:underline"
              >
                {t.selector.hintLink} →
              </Link>
            </p>
          </div>
        </section>

        {/* Antes e depois */}
        <section className="border-t border-white/[0.08]">
          <SectionHeader title={t.beforeAfter.title} />
          <div className="grid grid-cols-1 gap-4 px-6 pb-10 md:grid-cols-2 md:px-10">
            <div className="rounded-brand-lg border border-white/[0.08] bg-charcoal p-6">
              <div className="mb-4 font-mono text-[11px] uppercase tracking-widest text-offwhite/55">
                {t.beforeAfter.beforeLabel}
              </div>
              <ul className="m-0 flex list-none flex-col gap-3 p-0 text-[15px] text-offwhite/55">
                {t.beforeAfter.before.map((line) => (
                  <li key={line} className="flex gap-3">
                    <span aria-hidden className="font-mono text-offwhite/30">
                      ×
                    </span>
                    {line}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-brand-lg border border-accent/40 bg-charcoal p-6">
              <div className="mb-4 font-mono text-[11px] uppercase tracking-widest text-accent">
                {t.beforeAfter.afterLabel}
              </div>
              <ul className="m-0 flex list-none flex-col gap-3 p-0 text-[15px] text-offwhite">
                {t.beforeAfter.after.map((line) => (
                  <li key={line} className="flex gap-3">
                    <span aria-hidden className="font-mono text-accent">
                      ✓
                    </span>
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Exemplo ilustrativo. Depoimento e métricas só aparecem com dado real. */}
        <section className="border-t border-white/[0.08]">
          <SectionHeader eyebrow={t.example.eyebrow} title={t.example.title} />
          <div className="px-6 pb-10 md:px-10">
            <p className="m-0 max-w-[760px] text-[17px] leading-relaxed text-offwhite/80">
              {t.example.body}
            </p>
            {OPS_CASE_METRICS.length > 0 && (
              <dl className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {OPS_CASE_METRICS.map((m) => (
                  <div key={m.label} className="rounded-brand-lg border border-white/[0.08] bg-charcoal p-5">
                    <dt className="font-mono text-[11px] uppercase tracking-widest text-offwhite/55">
                      {m.label}
                    </dt>
                    <dd className="m-0 mt-2 font-display text-[32px] font-semibold tracking-brand-tight text-accent">
                      {m.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
            {OPS_TESTIMONIAL && (
              <figure className="m-0 mt-8 max-w-[760px] rounded-brand-lg border border-white/[0.08] bg-charcoal p-6">
                <blockquote className="m-0 text-[18px] leading-relaxed text-offwhite">
                  {OPS_TESTIMONIAL.quote}
                </blockquote>
                <figcaption className="mt-4 font-mono text-[12px] text-offwhite/55">
                  {OPS_TESTIMONIAL.author} · {OPS_TESTIMONIAL.role}
                </figcaption>
              </figure>
            )}
            <p className="mt-5 font-mono text-[11px] text-offwhite/40">{t.example.note}</p>
          </div>
        </section>

        {/* O que vem incluso */}
        <section className="border-t border-white/[0.08]">
          <SectionHeader title={t.included.title} />
          <div className="px-6 pb-10 md:px-10">
            <ul className="m-0 grid list-none grid-cols-1 gap-x-10 gap-y-3 p-0 text-[15px] text-offwhite md:grid-cols-2">
              {t.included.items.map((line) => (
                <li key={line} className="flex gap-3">
                  <span aria-hidden className="font-mono text-accent">
                    ✓
                  </span>
                  {line}
                </li>
              ))}
            </ul>
            <div className="mt-10 rounded-brand-lg border border-dashed border-white/[0.08] p-6">
              <div className="mb-4 font-mono text-[11px] uppercase tracking-widest text-offwhite/55">
                {t.included.addonsTitle}
              </div>
              <ul className="m-0 grid list-none grid-cols-1 gap-x-10 gap-y-3 p-0 text-[15px] text-offwhite/55 md:grid-cols-2">
                {t.included.addons.map((line) => (
                  <li key={line} className="flex gap-3">
                    <span aria-hidden className="font-mono text-offwhite/30">
                      +
                    </span>
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Duas edições */}
        <section className="border-t border-white/[0.08]">
          <SectionHeader title={t.editions.title} />
          <div className="px-6 pb-10 md:px-10">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {editions.map((e) => {
                const price = OPS_PRICES[e.key][currency];
                return (
                  <div
                    key={e.key}
                    className={`rounded-brand-lg border bg-charcoal p-6 ${
                      e.badge ? 'border-accent' : 'border-white/[0.08]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="m-0 font-display text-[26px] font-semibold tracking-brand-tight">
                        {e.name}
                      </h3>
                      {e.badge && (
                        <span className="rounded-full bg-accent px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-black">
                          {e.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-3 text-[15px] leading-relaxed text-offwhite">{e.body}</p>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-offwhite/55">{e.forWhom}</p>
                    <div className="mt-6 border-t border-dashed border-white/[0.08] pt-4 font-display text-[22px] font-semibold tracking-brand-tight text-accent">
                      {price === null
                        ? t.editions.onRequest
                        : `${t.editions.from} ${formatOpsPrice(price, currency)}`}
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="mt-6 max-w-[760px] text-[15px] leading-relaxed text-offwhite/80">
              {t.editions.payment}
            </p>
            <p className="mt-3 max-w-[760px] text-[13px] leading-relaxed text-offwhite/55">
              {anchorText}
            </p>
          </div>
        </section>

        <Faq title={t.faq.title} items={t.faq.items} />

        {/* CTA final */}
        <section
          className="relative isolate mt-6 overflow-hidden border-t border-white/[0.08] px-6 py-24 text-center md:px-10"
          style={{
            background:
              'radial-gradient(circle at 50% 100%, rgba(0, 245, 122, 0.14) 0%, transparent 60%)',
          }}
        >
          <p className="mx-auto m-0 max-w-[720px] text-pretty font-display text-[clamp(1.75rem,4.5vw,2.75rem)] font-semibold leading-[1.1] tracking-brand-tight">
            {t.cta.text}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <WhatsappLink message={waMessage} origem="ops_cta" setor={sector.label} className={BTN_PRIMARY}>
              {t.cta.whatsapp} →
            </WhatsappLink>
            <TrackedCalLink href={LINKS.cal} location="ops_cta" className={BTN_SECONDARY}>
              {t.cta.schedule}
            </TrackedCalLink>
          </div>
        </section>
      </main>
      <Footer dict={dict} lang={lang} />
    </>
  );
}
