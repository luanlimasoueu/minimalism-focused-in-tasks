# Evidências da evolução v0.2

Execução local de referência: `2026-12-26T15-43-19-963Z-ef980540` em 2026-12-26T15:44:02.566Z. [Manifesto completo](execucoes/2026-12-26T15-43-19-963Z-ef980540/manifest.json).

`npm test` terminou com sucesso: 3 contratos/cenários válidos, 13 testes unitários e 22 testes de navegador (11 por projeto desktop/mobile). O verificador confirmou evidência atual para 11 critérios técnicos e a mudança de bairro. Foram preservadas 28 capturas nesta execução.

As verificações incluem tarefas, validação, erros recuperáveis, navegação por teclado, inspeção de elementos, troca de tema, reflow e inspeções automatizadas de acessibilidade com Axe. Não constituem certificação de acessibilidade, comparação independente ou pesquisa com usuários. Mobile é emulação Chromium; não houve teste em dispositivo físico.

[Abrir galeria das capturas](index.html) · [Implementação e limites](../melhorias-v2.md) · [Índice consultado pelo painel](indice.json)

## Capturas por cenário

| Projeto | Cenário | Capturas |
| --- | --- | --- |
| desktop | elemento liga pessoa, tarefa, fonte, critério e evidência; modal devolve foco | [Tela 1](execucoes/2026-12-26T15-43-19-963Z-ef980540/0-0.png) |
| desktop | pedido sem foto, edição e retorno após concluir | [Tela 1](execucoes/2026-12-26T15-43-19-963Z-ef980540/3-0.png), [Tela 2](execucoes/2026-12-26T15-43-19-963Z-ef980540/3-1.png), [Tela 3](execucoes/2026-12-26T15-43-19-963Z-ef980540/3-2.png), [Tela 4](execucoes/2026-12-26T15-43-19-963Z-ef980540/3-3.png), [Tela 5](execucoes/2026-12-26T15-43-19-963Z-ef980540/3-4.png) |
| desktop | falhas recuperáveis e opção de continuar sem foto | [Tela 1](execucoes/2026-12-26T15-43-19-963Z-ef980540/5-0.png), [Tela 2](execucoes/2026-12-26T15-43-19-963Z-ef980540/5-1.png) |
| desktop | busca, disponibilidade, estoque e total em centavos | [Tela 1](execucoes/2026-12-26T15-43-19-963Z-ef980540/8-0.png), [Tela 2](execucoes/2026-12-26T15-43-19-963Z-ef980540/8-1.png) |
| desktop | retirada, revisão, falha e conclusão sem pagamento | [Tela 1](execucoes/2026-12-26T15-43-19-963Z-ef980540/9-0.png), [Tela 2](execucoes/2026-12-26T15-43-19-963Z-ef980540/9-1.png), [Tela 3](execucoes/2026-12-26T15-43-19-963Z-ef980540/9-2.png), [Tela 4](execucoes/2026-12-26T15-43-19-963Z-ef980540/9-3.png) |
| mobile | elemento liga pessoa, tarefa, fonte, critério e evidência; modal devolve foco | [Tela 1](execucoes/2026-12-26T15-43-19-963Z-ef980540/11-0.png) |
| mobile | pedido sem foto, edição e retorno após concluir | [Tela 1](execucoes/2026-12-26T15-43-19-963Z-ef980540/14-0.png), [Tela 2](execucoes/2026-12-26T15-43-19-963Z-ef980540/14-1.png), [Tela 3](execucoes/2026-12-26T15-43-19-963Z-ef980540/14-2.png), [Tela 4](execucoes/2026-12-26T15-43-19-963Z-ef980540/14-3.png), [Tela 5](execucoes/2026-12-26T15-43-19-963Z-ef980540/14-4.png) |
| mobile | falhas recuperáveis e opção de continuar sem foto | [Tela 1](execucoes/2026-12-26T15-43-19-963Z-ef980540/16-0.png), [Tela 2](execucoes/2026-12-26T15-43-19-963Z-ef980540/16-1.png) |
| mobile | busca, disponibilidade, estoque e total em centavos | [Tela 1](execucoes/2026-12-26T15-43-19-963Z-ef980540/19-0.png), [Tela 2](execucoes/2026-12-26T15-43-19-963Z-ef980540/19-1.png) |
| mobile | retirada, revisão, falha e conclusão sem pagamento | [Tela 1](execucoes/2026-12-26T15-43-19-963Z-ef980540/20-0.png), [Tela 2](execucoes/2026-12-26T15-43-19-963Z-ef980540/20-1.png), [Tela 3](execucoes/2026-12-26T15-43-19-963Z-ef980540/20-2.png), [Tela 4](execucoes/2026-12-26T15-43-19-963Z-ef980540/20-3.png) |

## Histórico e validade

As execuções anteriores foram preservadas, inclusive as que falharam durante o desenvolvimento. Alguns primeiros manifestos não contêm capturas de sucesso por uma falha corrigida no exportador; a execução de referência acima preserva os anexos em memória e em arquivo. As 12 telas da primeira versão continuam no diretório do piloto de marcenaria.

A validade é determinada pela revisão do contrato e pelo hash dos arquivos de runtime registrados no manifesto. O commit informado é o commit base disponível no momento do teste; mudanças locais são identificadas pelos hashes. Alterar um arquivo relevante torna a evidência anterior desatualizada.

Para repetir: siga [as instruções de teste](../melhorias-v2.md#repetir-testes). Cada execução cria um diretório próprio e atualiza o índice. A galeria desta página é o retrato da execução de referência, não acompanha automaticamente execuções futuras.

## O que permanece pendente

- Comparação independente A/B/C e medidas de esforço, qualidade e retrabalho.
- Sessões com pessoas representativas e critérios manuais de compreensão.
- Revisão humana de acessibilidade, leitor de tela e dispositivos físicos.
- Integração com um gerador de IA, backend, PWA e aplicativo nativo.
