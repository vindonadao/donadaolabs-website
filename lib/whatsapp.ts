/**
 * WhatsApp de contato. O número vem de NEXT_PUBLIC_WHATSAPP_NUMBER (só
 * dígitos, com DDI). Sem número configurado, `whatsappUrl` devolve `null` e
 * os botões simplesmente não aparecem: nada de link quebrado no ar.
 */

const NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '').replace(/\D/g, '');

export function isWhatsappEnabled(): boolean {
  return NUMBER.length >= 10 && NUMBER.length <= 15;
}

/** Link `wa.me` com a mensagem pronta, ou `null` sem número configurado. */
export function whatsappUrl(message: string): string | null {
  if (!isWhatsappEnabled()) return null;
  return `https://wa.me/${NUMBER}?text=${encodeURIComponent(message)}`;
}
