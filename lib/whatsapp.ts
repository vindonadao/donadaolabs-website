/**
 * WhatsApp de contato: o número português do Vinicius, só dígitos, com DDI.
 * O celular de Santos (+55 13) é só para ligação e não tem WhatsApp.
 *
 * Fica no código, e não em variável de ambiente, porque é público (aparece em
 * todo link) e assim prévia e produção nunca usam números diferentes.
 */
const NUMBER = '351913248684';

/** Link `wa.me` com a mensagem pronta. */
export function whatsappUrl(message: string): string {
  return `https://wa.me/${NUMBER}?text=${encodeURIComponent(message)}`;
}
