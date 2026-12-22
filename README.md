# Dogão do Gordinho - Pedidos

- `index.html`: página do cliente. Ele escolhe entre "Estou na loja" e "Quero receber em casa", monta o pedido e envia. O pedido cai no app da loja; sem banco, sem internet ou com o app da loja fechado, vai pelo WhatsApp. Site: https://www.dogaodogordinho.com.br
- `loja/index.html`: app da equipe, com nome e senha. Cardápio, observações, balcão/entrega, formas de pagamento, fichas para impressora térmica 80 mm e fechamento do caixa. Site: https://www.dogaodogordinho.com.br/loja

## Banco (Firebase)

- `firebase-config.js`: liga os dois sites ao projeto. Os valores são públicos.
- `firestore.rules`: quem pode ler e gravar. Mudou aqui, publique também em Firebase > Firestore > Regras.
- `loja/firebase.js`: SDK do Firebase 13.5.1 empacotado com esbuild (app, auth e firestore).

| Caminho | O que guarda | Quem lê |
| --- | --- | --- |
| `site/cardapio` | cardápio e esgotados, publicado pelo app do administrador | todos |
| `site/aberto` | sinal de que o app da loja está aberto | todos |
| `online/{id}` | pedido do site ainda não aceito | equipe |
| `acomp/{id}` | número do pedido, para o cliente | quem tem o código |
| `pedidos/{id}` | pedidos do dia, guardados por 90 dias | equipe |
| `loja/*` | clientes, bairros, senha do caixa e numeração | equipe |
| `equipe/{uid}` | `papel`: `admin` ou `atendente`, criado pelo console | a própria pessoa |

Cada pessoa entra pelo nome. No Firebase, o nome vira um e-mail interno: `maldonado` é `maldonado@dogaodogordinho.com.br`, sem acento e com ponto no lugar do espaço. Quem foi cadastrado com um Gmail entra com a parte antes do `@`.

Para imprimir sem abrir a janela de impressão, abra o app no Chrome do computador da impressora com `--kiosk-printing` e ligue "Imprimir os pedidos sozinho neste aparelho". Vale para os pedidos do site, do balcão e dos outros aparelhos (campo `imprimir` do pedido).

`CATS0` e `ACR0` no `index.html` são o cardápio de reserva, usado quando o banco não responde.

## Botão "Atualizar o app"

`versao.js` confere a cada 5 minutos, e quando a tela volta a ser aberta, se a página publicada mudou. Se mudou, mostra o botão "Atualizar o app" no meio da tela (quem toca em "Depois" fica com uma faixa no alto), no app da loja e na página do cliente. Não é preciso trocar número de versão. O pedido em andamento é guardado. Só conta mudança no HTML da página: se mudar apenas outro arquivo (como `loja/firebase.js`), mude também algo no HTML.
