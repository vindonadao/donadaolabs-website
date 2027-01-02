# Lead completo no Agente Diagnóstico — desenho

**Aprovado pelo Vinicius em 02/01/2027.** Mudança pequena.

## Por quê
O agente já roteia para o Ops, mas o contato chega sem nome, sem WhatsApp e separado do
diagnóstico. O Vinicius precisa receber tudo num email e chamar o visitante à mão.

## O que muda
1. Diagnóstico continua livre, como hoje. Abaixo do resultado: "Quer que eu olhe o seu caso?",
   com nome e WhatsApp (obrigatórios) e email (opcional).
2. O aviso de lead traz nome, WhatsApp com link `wa.me`, email, a pergunta e o diagnóstico.
3. A tela só confirma se o Resend aceitar o email. Falhou: mostra o erro e oferece o WhatsApp.
4. Promessa: "Eu leio e te chamo em até 24h". Nada é enviado ao visitante.
5. Contato vale só para o navegador que preencheu, nunca para o IP. Limite: 10 envios por IP em 24h.
6. Textos de privacidade citam nome e WhatsApp, em PT e EN.

## Não entra
Resposta automática ao visitante, CRM, gravação de lead em banco, mudança no prompt ou nas rotas.

## Restrições
- Nenhum dado de contato vai para o Redis: fica no navegador do visitante e no email do Vinicius.
- Sem dependência nova em produção. Vitest entra só em desenvolvimento.

## Abordagens
- **Pedir depois do diagnóstico (escolhida):** não cria barreira para quem só quer testar.
- Pedir antes: mais contatos, mais desistência.
- Gravar no Donadão Ops: melhor com volume, obra demais agora.

## Decisões de construção
- A pergunta e o diagnóstico vêm do navegador no envio do lead e são conferidos por `parseDiagnostico`.
- Página PT: número sem DDI é brasileiro. Página EN: exige DDI com `+`.
