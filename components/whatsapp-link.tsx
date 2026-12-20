'use client';

import { event as gaEvent } from '@/lib/gtag';
import { whatsappUrl } from '@/lib/whatsapp';

interface WhatsappLinkProps {
  /** Mensagem que já vai escrita na conversa. */
  message: string;
  /** De onde o clique partiu (`origem` no GA4): agent_result, ops_hero, footer... */
  origem: string;
  /** Rota e setor do diagnóstico, quando o clique vem do cartão do agente. */
  rota?: string;
  setor?: string;
  className?: string;
  children: React.ReactNode;
}

/**
 * Link para o WhatsApp com mensagem pronta. Dispara `whatsapp_click` no GA4.
 * Não renderiza nada enquanto NEXT_PUBLIC_WHATSAPP_NUMBER não estiver definido.
 */
export function WhatsappLink({
  message,
  origem,
  rota,
  setor,
  className,
  children,
}: WhatsappLinkProps): React.ReactElement | null {
  const href = whatsappUrl(message);
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => gaEvent('whatsapp_click', { origem, rota: rota ?? '', setor: setor ?? '' })}
    >
      {children}
    </a>
  );
}
