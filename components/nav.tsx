import Link from 'next/link';
import { LanguageSwitch } from '@/components/language-switch';
import { LogoMark } from '@/components/logo-mark';
import { TrackedCalLink } from '@/components/tracked-cal-link';
import { LINKS, SITE } from '@/lib/constants';
import type { Dictionary, Locale } from '@/lib/i18n';

interface NavProps {
  dict: Dictionary;
  lang: Locale;
  /** `true` só na home: lá as âncoras (#secao) rolam a página sem navegar. */
  onHome?: boolean;
  /** Caminho da página atual sem o idioma (ex.: "/ops"), pra troca de idioma manter a página. */
  path?: string;
}

export function Nav({ dict, lang, onHome = false, path = '' }: NavProps): React.ReactElement {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-ink/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-6 py-3.5 md:px-10">
        <div className="flex items-center gap-7">
          <Link href={`/${lang}`} className="flex items-center gap-2.5" aria-label={SITE.name}>
            <LogoMark />
            <span className="font-display text-base font-semibold tracking-brand-normal">
              donadão<span className="text-accent">/</span>labs
            </span>
          </Link>
          {/* Sete links só cabem a partir de 1024px; abaixo disso ficam logo, idioma e CTA. */}
          <div className="hidden items-center gap-5 lg:flex">
            {dict.nav.links.map((link) => (
              <a
                key={link.href}
                // Na home, âncoras (#secao) ficam como estão e só rolam a página.
                // Fora dela apontam pra home (/pt#secao), senão não levam a lugar
                // nenhum. Rotas internas ganham o prefixo de locale.
                href={link.href.startsWith('#') && onHome ? link.href : `/${lang}${link.href}`}
                className="group relative text-[13px] text-offwhite/55 transition-colors hover:text-offwhite"
              >
                {link.label}
                <span
                  aria-hidden
                  className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-200 group-hover:w-full"
                />
              </a>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 md:gap-4">
          <div className="hidden items-center gap-2 whitespace-nowrap rounded-full border border-white/[0.08] px-2.5 py-1 font-mono text-[11px] text-offwhite/55 xl:flex">
            <span
              className="h-1.5 w-1.5 animate-dl-pulse rounded-full bg-accent"
              style={{ boxShadow: '0 0 8px #00F57A' }}
            />
            {dict.nav.statusPill}
          </div>
          <LanguageSwitch lang={lang} label={dict.nav.langSwitchLabel} path={path} />
          <TrackedCalLink
            href={LINKS.cal}
            location="nav"
            className="whitespace-nowrap rounded-[6px] bg-gradient-green px-3.5 py-2 text-[13px] font-semibold text-black transition-all duration-200 hover:-translate-y-0.5"
          >
            {/* Mobile usa rótulo curto p/ não quebrar em 2 linhas nem colar no logo. */}
            <span className="md:hidden">{dict.nav.ctaButtonShort}</span>
            <span className="hidden md:inline">{dict.nav.ctaButton}</span>
          </TrackedCalLink>
        </div>
      </div>
    </nav>
  );
}
