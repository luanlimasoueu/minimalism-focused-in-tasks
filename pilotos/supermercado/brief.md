# PIL-SUP-01 — Caso fictício de supermercado

Público provisório: pessoa repondo alimentos de casa. Tarefa: encontrar itens, ajustar quantidades e concluir um pedido simulado para retirada. Não há pesquisa com participantes ou operação comercial real.

## Regras do experimento

- REG-SUP-01: usar o catálogo fictício em `config/products.json`; preços ilustrativos em centavos e estoque limitado. A busca não altera o carrinho.
- REG-SUP-02: permitir adicionar, ajustar e remover itens; quantidade nunca ultrapassa estoque. Total corresponde à soma dos preços multiplicados pelas quantidades.
- REG-SUP-03: nome, telefone com DDD no formato brasileiro e horário de retirada são obrigatórios. As janelas do exercício são 10h–12h e 14h–16h. Não coletar endereço ou pagamento.
- REG-SUP-04: revisar itens, total e contato antes da conclusão; falha de registro preserva tudo e permite retentativa. Não confirmar antes do sucesso nem duplicar durante processamento.
- REG-SUP-05: dados fictícios apenas em memória; nenhum pedido, pagamento, reserva ou envio real. A confirmação deve declarar a simulação.

## Estilo e canais

Web desktop e mobile. Identidade inicial azul; o laboratório permite usar a mesma paleta natural da marcenaria. Essa troca não pode alterar catálogo, regras, tarefas ou critérios.

## Critérios

Os critérios ACE-SUP-01 a ACE-SUP-06, os elementos e as fontes estão no contrato `contratos/supermercado.json`. O último critério exige pessoas reais e permanece não verificado até haver observação de participantes.

Não há PWA ou aplicativo nativo neste caso. As ilustrações de alimentos são desenhos decorativos; preços e estoques são fixtures e não representam um comércio real.
