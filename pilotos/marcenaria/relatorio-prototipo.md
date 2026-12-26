# PIL-MAR-01 — Protótipo exploratório v1

Data: 26/12/2026. Entrega: cinco telas navegáveis com adaptação desktop/mobile, falhas simuladas e 12 capturas. [Abrir galeria](evidencias/index.html). [Instruções do protótipo](prototipo/README.md).

## Escopo efetivamente realizado

Implementação própria em HTML, CSS e JavaScript, orientada pelo briefing e pelas instruções documentadas do workflow. Não foram instalados ou executados os projetos da seleção de 20. A ilustração da cozinha foi criada como SVG e está identificada como estudo ilustrativo.

Esta execução produziu um demonstrador do método, sem sessões independentes A/B/C, orçamento experimental congelado ou comparação com outra ferramenta. O rótulo B no resultado automatizado identifica a intenção de demonstrar nosso fluxo; não constitui uma execução controlada da condição B do protocolo.

Nenhum dado é enviado ou persistido fora da memória da aba. Anexos usam arquivos locais e URL de objeto. Falhas de anexo e registro são fixtures temporizadas, acionadas pelo laboratório ou parâmetros da URL, não falhas reais de servidor.

## Telas e decisões

| Tela | Tarefa apoiada | Elementos principais e justificativa | Regra/fonte do caso |
| --- | --- | --- | --- |
| Início | Entender a oferta e iniciar o pedido | Uma ação dominante e explicação do processo sob demanda; ilustração identificada | Contexto e conteúdo do briefing |
| Projeto | Explicar o móvel | Ambiente, descrição e referência opcional por expansão; medidas não são exigidas | REG-MAR-01 a REG-MAR-04 |
| Contato | Informar como conversar sobre a ideia | Nome e telefone, com aviso sobre dados fictícios e memória da aba | REG-MAR-01 e REG-MAR-08 |
| Revisão | Conferir, corrigir e concluir | Resumo com caminhos de edição, resultado esperado, processamento e erro recuperável | REG-MAR-05 a REG-MAR-07 |
| Confirmação | Entender o resultado e o próximo passo | Registro explicitamente simulado e resumo do pedido | REG-MAR-06 |

As necessidades do segmento são provisórias. As regras são condições do exercício, não evidências de adequação a uma operação real.

## Verificação técnica

Ambiente: Chrome headless, versão registrada em [resultado-tecnico.json](evidencias/resultado-tecnico.json), com `playwright-core` 1.66.1 instalado temporariamente para testes. Scripts: [testes de validação](prototipo/tests/unit.test.mjs) e [teste de navegador](prototipo/tests/browser.mjs). Três testes unitários passaram. O teste de navegador final passou sem erros JavaScript de página observados.

| Critério | Resultado nesta execução | Evidência e alcance |
| --- | --- | --- |
| ACE-MAR-01 | Atende no cenário automatizado | Caminho sem foto até confirmação; [captura de confirmação](evidencias/05-confirmacao-desktop.png) e script |
| ACE-MAR-02 | Atende nos cenários automatizados | Falha no anexo, preservação da descrição, retentativa e continuação sem foto; [captura da falha](evidencias/06-falha-upload-desktop.png) |
| ACE-MAR-03 | Atende no cenário automatizado | Voltar, editar descrição, preservar contato e conferir texto atualizado no resumo; ver script |
| ACE-MAR-04 | Atende nos cenários automatizados | Erros de campos obrigatórios e arquivo HTML recusado; dados preenchidos preservados |
| ACE-MAR-05 | Atende nos cenários automatizados | Botão desabilitado durante processamento; falha com telefone preservado e retentativa bem-sucedida; [captura da falha](evidencias/07-falha-registro-desktop.png) |
| ACE-MAR-06 | Parcial; verificação completa pendente | Caminho automatizado e ausência de overflow horizontal em 1440, 390 e 360 px. Capturas desktop/mobile inspecionadas. Percurso completo só por teclado, leitor de tela e toque em dispositivo físico não foram validados |

Uma captura mostra o estado renderizado; a sequência de interação e as asserções estão no script e no resultado JSON. Reexecutar o script regenera as imagens: estes arquivos não são um arquivo histórico imutável de execuções distintas.

## Capturas

Há cinco telas desktop, cinco mobile e dois estados de erro desktop na [galeria](evidencias/index.html). Os estados de carregamento e erros de validação foram exercitados, mas não têm captura dedicada na galeria.

## Pendências

- Revisão completa de teclado, leitores de tela, contraste e demais requisitos de acessibilidade.
- Avaliação em dispositivos e navegadores adicionais; testes de conteúdo extremo e arquivos de imagem corrompidos.
- Relacionamento completo por IDs e revisão da rastreabilidade por uma pessoa independente.
- Mudança controlada MUD-MAR-01, condições A/C e repetições com critérios congelados.
- Observação de pessoas representativas e validação das necessidades do negócio.

O protótipo demonstra a execução do fluxo, sem comprovar ainda o diferencial, vantagem sobre alternativas ou melhora de conversão.
