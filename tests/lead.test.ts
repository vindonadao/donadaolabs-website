import { describe, expect, test } from 'vitest';
import { contatoParaGuardar, normalizarWhatsapp, parseContato } from '@/lib/lead';
import { montarAvisoLead } from '@/lib/lead-aviso';
import { parseDiagnostico } from '@/lib/diagnostico';

describe('normalizarWhatsapp', () => {
  test.each([
    ['(13) 99999-0000', '5513999990000'],
    ['013 99999-0000', '5513999990000'],
    ['13 3222-1100', '551332221100'],
    ['55 13 99999-0000', '5513999990000'],
    ['+55 (13) 99999-0000', '5513999990000'],
    ['(55) 99999-0000', '5555999990000'],
    ['+351 912 345 678', '351912345678'],
    ['00351 912 345 678', '351912345678'],
  ])('na página PT, %s vira %s', (entrada, saida) => {
    expect(normalizarWhatsapp(entrada, 'pt')).toBe(saida);
  });

  test.each(['99999-0000', '', 'não tenho', '+123', '13 89999-0000', '1'.repeat(40), null, 13999990000])(
    'na página PT, recusa %s',
    (entrada) => expect(normalizarWhatsapp(entrada, 'pt')).toBeNull(),
  );

  test('na página EN, exige o DDI em vez de supor Brasil', () => {
    expect(normalizarWhatsapp('212 555 0123', 'en')).toBeNull();
    expect(normalizarWhatsapp('+1 212 555 0123', 'en')).toBe('12125550123');
  });
});

describe('parseContato', () => {
  test('aceita sem email', () => {
    expect(parseContato({ nome: ' João  Silva ', whatsapp: '13999990000', email: '' }, 'pt')).toEqual({
      nome: 'João Silva',
      whatsapp: '5513999990000',
      email: null,
    });
  });
  test('recusa nome vazio', () => {
    expect(parseContato({ nome: ' ', whatsapp: '13999990000' }, 'pt')).toBeNull();
  });
  test('recusa email preenchido errado em vez de descartar calado', () => {
    expect(parseContato({ nome: 'João', whatsapp: '13999990000', email: 'joao@' }, 'pt')).toBeNull();
  });
  test('tira quebra de linha do nome, que vai no assunto do email', () => {
    expect(parseContato({ nome: 'João\r\nBcc: x@y.com', whatsapp: '13999990000' }, 'pt')?.nome).toBe(
      'João Bcc: x@y.com',
    );
  });
});

test('contato guardado na página PT continua valendo na página EN', () => {
  const guardado = contatoParaGuardar(
    parseContato({ nome: 'João', whatsapp: '(13) 99999-0000', email: '' }, 'pt')!,
  );
  expect(parseContato(guardado, 'en')).toEqual({ nome: 'João', whatsapp: '5513999990000', email: null });
});

describe('montarAvisoLead', () => {
  const contato = { nome: 'João', whatsapp: '5513999990000', email: 'joao@email.com' };
  const diagnostico = parseDiagnostico({
    rota: 'ops',
    alternativa: 'crm',
    setor: 'açougue',
    base: 'comercio',
    diagnostico: 'O fiado está no caderno.',
  });

  test('junta contato, pergunta e diagnóstico', () => {
    const { subject, text } = montarAvisoLead({
      contato,
      question: 'tenho um açougue e controlo fiado no caderno',
      diagnostico,
    });
    expect(subject).toBe('Novo lead · João · açougue · Ops');
    expect(text).toContain('https://wa.me/5513999990000');
    expect(text).toContain('joao@email.com');
    expect(text).toContain('tenho um açougue e controlo fiado no caderno');
    expect(text).toContain('Rota: Ops (alternativa: CRM)');
    expect(text).toContain('O fiado está no caderno.');
  });

  test('avisa quando o visitante não chegou a rodar o diagnóstico', () => {
    const { subject, text } = montarAvisoLead({
      contato: { ...contato, email: null },
      question: '',
      diagnostico: null,
    });
    expect(subject).toBe('Novo lead · João');
    expect(text).toContain('Não rodou o diagnóstico');
    expect(text).toContain('(não escreveu)');
    expect(text).toContain('(não deixou)');
  });
});
