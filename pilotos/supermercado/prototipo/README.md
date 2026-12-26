# Mercado do Bairro — piloto de supermercado

Demonstrador web do [briefing fictício](../brief.md), com jornada própria: catálogo → carrinho → contato e retirada → revisão → confirmação simulada.

Na raiz, execute `npm ci` e `npm run dev`. Abra http://127.0.0.1:4174/pilotos/supermercado/prototipo/ . Para consultar a cadeia pessoa/tarefa/elemento/fonte/critério/evidência e trocar temas, acrescente `?metodo=1`.

A busca ignora acentos. Quantidades respeitam o estoque fictício e preços usam centavos inteiros. O produto sem estoque fica indisponível. O contato pede nome, telefone com DDD e um dos dois horários de retirada. `?falhaEnvio=1` provoca falha recuperável na primeira confirmação.

Os dados ficam em memória na aba; recarregar reinicia. Não há pagamento, reserva de estoque, envio de mensagens, backend, instalação PWA ou funcionamento offline implementado.

Para verificar: `npx playwright install chromium` e `npm test`, na raiz. A suíte cobre ambos os negócios. Veja [implementação e limites](../../../melhorias-v2.md) e [evidências](../../../evidencias/README.md). Emulação mobile não substitui teste em aparelho físico.
