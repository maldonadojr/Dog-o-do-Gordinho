# Dogão do Gordinho - Pedidos

- `index.html`: página do cliente. Ele escolhe entre "Estou na loja" e "Quero receber em casa", monta o pedido e envia pelo WhatsApp da loja. Site: https://www.dogaodogordinho.com.br
- `loja/index.html`: app do atendente, com código de acesso. Cardápio, observações, balcão/entrega, formas de pagamento, fichas para impressora térmica 80 mm e fechamento do caixa. Site: https://www.dogaodogordinho.com.br/loja

O cardápio da página do cliente fica em `CATS0` e `ACR0`, no próprio `index.html`. Mudanças de preço e "Esgotado" feitas no app da loja não passam para ela sozinhas.
