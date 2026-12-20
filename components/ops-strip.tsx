import Link from 'next/link';
import type { Dictionary, Locale } from '@/lib/i18n';

interface OpsStripProps {
  dict: Dictionary;
  lang: Locale;
}

/** Faixa do produto na home, logo acima de "O que entregamos". */
export function OpsStrip({ dict, lang }: OpsStripProps): React.ReactElement {
  const t = dict.opsStrip;
  return (
    <section className="border-b border-white/[0.08] px-6 py-10 md:px-10">
      <Link
        href={`/${lang}/ops`}
        className="group flex flex-col gap-5 rounded-brand-lg border border-white/[0.08] bg-charcoal p-6 text-offwhite no-underline transition-colors duration-200 hover:border-accent md:flex-row md:items-center md:justify-between md:gap-10 md:p-8"
      >
        <div>
          <div className="mb-3 font-mono text-[11px] uppercase tracking-widest text-accent">
            {t.eyebrow}
          </div>
          <h2 className="m-0 font-display text-[clamp(1.75rem,4vw,2.5rem)] font-semibold leading-[1.05] tracking-brand-tight">
            {t.title}
          </h2>
          <p className="mt-3 max-w-[640px] text-[16px] leading-relaxed text-offwhite/55">{t.body}</p>
        </div>
        <span className="whitespace-nowrap font-mono text-xs font-semibold uppercase tracking-[0.06em] text-accent">
          {t.link} →
        </span>
      </Link>
    </section>
  );
}
