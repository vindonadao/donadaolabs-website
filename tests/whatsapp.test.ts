import { expect, test } from 'vitest';
import { whatsappUrl } from '@/lib/whatsapp';

test('botões do site abrem o número que tem WhatsApp', () => {
  expect(whatsappUrl('Oi, Vinicius')).toBe('https://wa.me/351913248684?text=Oi%2C%20Vinicius');
});
