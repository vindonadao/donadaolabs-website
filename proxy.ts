import { NextResponse, type NextRequest } from 'next/server';
import { DEFAULT_LOCALE, LOCALES } from '@/lib/i18n/config';

const PUBLIC_FILE = /\.[^/]+$/;

/**
 * CSP estrita com nonce + 'strict-dynamic' (rev-2.9.0).
 *
 * 'strict-dynamic': um script confiável (com nonce) propaga confiança aos
 * scripts que ELE carregar — cobre o `gtag/js` baixado pelo bootstrap do GA
 * sem precisar listar domínio. `https:` é fallback p/ browsers sem suporte a
 * strict-dynamic (ignorado pelos que suportam).
 *
 * style-src ainda usa 'unsafe-inline' (estilos inline do Next/fonts).
 */
function buildCsp(nonce: string): string {
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic' https:`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: https://www.googletagmanager.com https://www.google-analytics.com",
    "font-src 'self' data:",
    "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://region1.google-analytics.com https://*.vercel-insights.com",
    "frame-src 'self'",
    "worker-src 'self' blob:",
    "frame-ancestors 'self'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
  ].join('; ');
}

// ENFORCE (rev-2.9.0, TAREFA 4) — promovido após Report-Only limpo em produção.
// O header da REQUEST permanece 'Content-Security-Policy' — é dele que o Next
// extrai o nonce p/ injetar nos próprios <script>; esse header é interno e nunca
// chega ao browser. Pra voltar a Report-Only (rollback), troque o valor abaixo
// p/ 'Content-Security-Policy-Report-Only'.
const RESPONSE_CSP_HEADER = 'Content-Security-Policy';

// Next 16: o antigo `middleware.ts` passou a se chamar `proxy.ts`, com a
// função exportada como `proxy`. Roda no runtime Node.js. Comportamento igual.
export function proxy(request: NextRequest): NextResponse | undefined {
  const { pathname } = request.nextUrl;

  // Rotas que não renderizam HTML com nossos scripts → sem nonce/CSP.
  if (
    pathname.startsWith('/api') ||
    pathname.startsWith('/_next') ||
    pathname.startsWith('/brand') ||
    pathname.startsWith('/clients') ||
    pathname === '/sitemap.xml' ||
    pathname === '/robots.txt' ||
    pathname === '/founder-3.jpg' ||
    PUBLIC_FILE.test(pathname)
  ) {
    return undefined;
  }

  const matchedLocale = LOCALES.find(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  const hasLocale = matchedLocale !== undefined;

  // A raiz é a URL que as pessoas digitam e que a marca divulga. Redirecionar
  // ela pro idioma padrão custava um round-trip inteiro antes do primeiro byte
  // (o Lighthouse cobrava ~1s no perfil móvel com rede lenta, e o GA já tinha
  // apanhado do mesmo hop). Agora a raiz SERVE o idioma padrão sem sair do
  // lugar: a URL continua "/", o HTML é o de /pt e o canonical do layout segue
  // apontando pra /pt, que é a URL do sitemap. Nada muda de indexação.
  const isBareRoot = pathname === '/';

  // Demais rotas sem locale (ex.: /privacidade) → redirect, como sempre foi.
  if (!hasLocale && !isBareRoot) {
    const url = request.nextUrl.clone();
    url.pathname = `/${DEFAULT_LOCALE}${pathname}`;
    return NextResponse.redirect(url);
  }

  // Página com locale (ou a raiz reescrita) → gera nonce por request.
  const nonce = btoa(crypto.randomUUID());
  const csp = buildCsp(nonce);

  // REQUEST: nonce em x-nonce (lido pelo layout) + CSP no nome de ENFORCE
  // ('Content-Security-Policy') — é assim que o Next acha o nonce e o aplica
  // aos próprios <script>. Header interno; não vai pro browser.
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-nonce', nonce);
  // Idioma da URL pro 404 (`app/[lang]/not-found.tsx` não recebe `params`).
  requestHeaders.set('x-locale', matchedLocale ?? DEFAULT_LOCALE);
  requestHeaders.set('Content-Security-Policy', csp);

  // RESPONSE: CSP em ENFORCE (RESPONSE_CSP_HEADER) → o browser bloqueia o que
  // não tiver o nonce desta request.
  const rootRewriteUrl = request.nextUrl.clone();
  rootRewriteUrl.pathname = `/${DEFAULT_LOCALE}`;

  const response = isBareRoot
    ? NextResponse.rewrite(rootRewriteUrl, { request: { headers: requestHeaders } })
    : NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set(RESPONSE_CSP_HEADER, csp);
  return response;
}

export const config = {
  matcher: ['/((?!_next|api|brand|clients|.*\\..*).*)'],
};
