# Minimalismo centrado em tarefas

Base para transformar referências de interface em jornadas e especificações de telas com IA.

**Prioridade após a avaliação da v0.2:** reduzir o tempo até a primeira tela revisável e demonstrar decisões específicas do negócio. O retorno recebido e os critérios para a próxima entrega estão na [revisão de direção](revisao-de-direcao.md).

**Evolução v0.2:** [laboratório dos dois negócios](index.html), [implementação e testes](melhorias-v2.md), contratos estruturados e painel de rastreabilidade. Para usar: `npm ci`, `npm run dev` e abrir `http://127.0.0.1:4174/`.

**Telas disponíveis:** [marcenaria](pilotos/marcenaria/prototipo/README.md), [supermercado](pilotos/supermercado/prototipo/README.md) e [capturas históricas da marcenaria v1](pilotos/marcenaria/evidencias/index.html). As capturas e os resultados da versão atual ficam em [evidências por execução](evidencias/README.md).

O resultado esperado é uma interface que ajude o usuário a concluir sua tarefa, com informações, controles e feedback suficientes. Quantidade de espaços em branco ou de componentes não demonstra, por si só, simplicidade.

## Diferencial

**Tornar o minimalismo centrado em tarefas um método explícito e verificável.**

Cada tela identifica quem a usa, a tarefa a concluir e a função de seus elementos. A entrega inclui justificativas, critérios observáveis e um registro do que foi verificado, do que precisa de ajuste e do que ainda depende de teste.

**Pessoa → tarefa → tela → elemento → justificativa → fonte → critério → evidência.**

O negócio e o estilo dão contexto e identidade. A pesquisa de UI/UX fundamenta as escolhas. A contribuição para a tarefa orienta a revisão. Veja [os compromissos e exemplos do diferencial](proposta.md#diferencial-proposto).

## Documentação

| Documento | Conteúdo |
| --- | --- |
| [Revisão de direção](revisao-de-direcao.md) | Avaliação sobre demora e telas convencionais, prioridades e critérios da próxima entrega |
| [Proposta do projeto](proposta.md) | Visão, diferencial, entradas, responsabilidades, fluxo, entregáveis e critérios de avaliação |
| [Instruções para a IA](workflow.md) | Procedimento de análise, pesquisa, seleção de componentes e especificação |
| [Fontes gratuitas de UI/UX](fontes-ui-ux.md) | Sites para consulta e protocolo de pesquisa com rastreabilidade |
| [Modelo de tela](templates/tela.md) | Estrutura para documentar cada tela e seus estados |
| [Pesquisa de 12 projetos no GitHub](pesquisa-github.md) | Evidências, sobreposições com o método, limitações e oportunidades de implementação |
| [Licenças dos projetos](licencas.md) | Licenças verificadas, permissões, condições de reutilização e alcance por projeto |
| [Seleção de 20 projetos](top-20-projetos.md) | Prioridade de estudo, novos achados, licenças e sobreposições com o diferencial |
| [Verificação da rastreabilidade](verificacao-rastreabilidade.md) | Como conferir pessoa, tarefa, tela, elemento, fonte, critérios e evidências |
| [Achados e propostas](achados-e-propostas.md) | Consolidação dos precedentes, decisões, hipóteses e questões abertas |
| [Integrações no workflow](integracoes-workflow.md) | Aplicação dos 20 projetos por etapa, entradas, saídas, dependências e fases de implementação |
| [Modelo de execução de integração](templates/execucao-integracao.md) | Registro de ferramentas, versões, artefatos, achados e evidências de cada avaliação |
| [Plano de validação](plano-de-validacao.md) | Comparação de condições, testes de tarefas, rastreabilidade, alteração controlada e decisão |
| [Briefing fictício do piloto](pilotos/marcenaria/brief.md) | Caso de marcenaria com regras, cenários e seis critérios essenciais |
| [Modelo de relatório de piloto](templates/relatorio-piloto.md) | Registro de execuções, evidências, sessões, esforço e resultados |

## Como usar

1. Forneça imagens, vídeos ou arquivos acessíveis à IA. Nomes de arquivos não substituem inspeção visual. Para links, a IA precisa conseguir abrir o conteúdo.
2. Preencha o contexto abaixo. Se algo ainda for desconhecido, registre como pendência.
3. Use [as instruções de análise](workflow.md) junto com as referências.
4. Solicite um mapa da jornada e uma spec por tela usando [o modelo](templates/tela.md).
5. Revise decisões de negócio pendentes antes de implementar os fluxos afetados.

Para complementar as referências, use o [catálogo de fontes gratuitas de UI/UX](fontes-ui-ux.md). Ele reúne orientações de usabilidade, padrões, componentes, acessibilidade, PWA e galerias visuais, com regras de pesquisa para a IA.

```text
Produto e segmento:
Estilo desejado (ex.: acolhedor, sóbrio, editorial):
Público e papéis:
Tarefa principal do cliente:
O que o produto precisa permitir fazer:
Resultado esperado para o negócio:
Canais: web desktop / web mobile / PWA / aplicativo nativo
Referências e o que interessa em cada uma:
Marca, tokens e componentes existentes:
Regras e integrações já confirmadas:
Restrições conhecidas:
```

Você pode começar apenas com referências e uma descrição do negócio. A IA deve analisar o que estiver disponível, propor hipóteses e perguntar somente o que impedir uma decisão relevante.

## O que você define e o que a IA propõe

Você define o ramo, o estilo, o público e o resultado desejado. Não precisa escolher previamente componentes ou desenhar a jornada inteira. As referências ajudam a comunicar preferências, mas são opcionais quando houver contexto suficiente.

A IA propõe a jornada, as telas necessárias, os componentes, a hierarquia, os textos, os estados e as adaptações por canal. Depois, pode usar as specs para desenhar ou implementar as telas, conforme as ferramentas disponíveis e a entrega solicitada.

O minimalismo centrado em tarefas permanece como critério em todos os estilos: cada elemento deve apoiar uma ação, uma decisão, a compreensão ou a recuperação de um problema. A aparência pode mudar entre negócios; esse critério permanece.

Exemplo de pedido:

> Crie a experiência de uma marcenaria de móveis sob medida. Quero um estilo acolhedor, com tons naturais e tipografia legível. O cliente precisa conhecer projetos e solicitar orçamento com referências do ambiente. Proponha a jornada e os componentes para web desktop e mobile, avaliando se PWA agrega valor. Use minimalismo centrado em tarefas. Explique as escolhas e desenhe as telas com os recursos disponíveis. Trate regras comerciais desconhecidas como pendências.

## Entregáveis

- Inventário das referências com observações rastreáveis.
- Jornada por papel, com caminhos de sucesso, desvios e recuperação.
- Padrões selecionados e justificativas ligadas às tarefas.
- Inventário de componentes com variantes, estados e telas de uso.
- Specs por tela com conteúdo, ações, estados e adaptações por canal.
- Desenhos ou implementação das telas, quando solicitados e suportados pelas ferramentas disponíveis.
- Lista de decisões pendentes e critérios de aceite.

O fluxo compartilha princípios, tokens e componentes quando fizer sentido. A jornada depende do negócio: compra recorrente em supermercado e solicitação de projeto de marcenaria exigem sequências e informações diferentes.

## Situação atual

Este repositório contém documentação do método, dois protótipos web navegáveis de negócios fictícios, contratos estruturados, painel de rastreabilidade, temas independentes e testes reproduzíveis. Veja o [relatório da evolução v0.2](melhorias-v2.md) e as [evidências](evidencias/README.md). Ainda não há plataforma de geração, integração com modelos ou comparação A/B/C executada. As telas e o arquivo `telas-dos-videos.zip` mencionados no histórico não estão presentes no diretório e não foram analisados.
