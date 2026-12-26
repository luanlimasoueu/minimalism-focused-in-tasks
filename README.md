[English](#english) · [Português](#portugues)

<a id="english"></a>

# Task-centered minimalism

A foundation for turning interface references into user journeys and screen specifications with AI.

**Priority following the v0.2 review:** shorten the time to the first reviewable screen and demonstrate decisions specific to the business. Feedback and criteria for the next delivery are recorded in the [direction review](revisao-de-direcao.md).

**v0.2 implementation:** a [lab for two businesses](index.html), [implementation and tests](melhorias-v2.md), structured contracts, and a traceability panel. To run: `npm ci`, `npm run dev`, then open `http://127.0.0.1:4174/`.

**Available screens:** [custom furniture workshop](pilotos/marcenaria/prototipo/README.md), [grocery store](pilotos/supermercado/prototipo/README.md), and [historical v1 workshop screenshots](pilotos/marcenaria/evidencias/index.html). Current screenshots and results are stored in [evidence by test run](evidencias/README.md).

The intended result is an interface that helps people complete their task with enough information, controls, and feedback. The amount of whitespace or the number of components does not, by itself, demonstrate simplicity.

## Proposed differentiator

**Make task-centered minimalism an explicit, verifiable method.**

Each screen identifies who uses it, the task to complete, and the purpose of its elements. Deliverables include rationales, observable criteria, and a record of what was checked, what needs adjustment, and what still requires testing.

**Person → task → screen → element → rationale → source → criterion → evidence.**

Business context and style provide identity and direction. UI/UX research informs the choices. Each element's contribution to the task guides the review. See the [commitments and examples behind the proposed differentiator](proposta.md#diferencial-proposto).

## Documentation

The supporting documents linked below are currently in Portuguese.

| Document | Contents |
| --- | --- |
| [Direction review](revisao-de-direcao.md) | Feedback about delivery time and conventional screens, priorities, and criteria for the next delivery |
| [Project proposal](proposta.md) | Vision, proposed differentiator, inputs, responsibilities, workflow, deliverables, and evaluation criteria |
| [Instructions for AI](workflow.md) | Analysis, research, component selection, and specification procedure |
| [Free UI/UX sources](fontes-ui-ux.md) | Reference sites and a research protocol with traceability |
| [Screen template](templates/tela.md) | Structure for documenting each screen and its states |
| [Research on 12 GitHub projects](pesquisa-github.md) | Evidence, overlaps with the method, limitations, and implementation opportunities |
| [Project licenses](licencas.md) | Verified licenses, permissions, reuse conditions, and scope for each project |
| [Selection of 20 projects](top-20-projetos.md) | Study priorities, findings, licenses, and overlaps with the proposed differentiator |
| [Traceability verification](verificacao-rastreabilidade.md) | How to check people, tasks, screens, elements, sources, criteria, and evidence |
| [Findings and proposals](achados-e-propostas.md) | Precedents, decisions, hypotheses, and open questions |
| [Workflow integrations](integracoes-workflow.md) | How the 20 projects could fit each stage, with inputs, outputs, dependencies, and implementation phases |
| [Integration evaluation template](templates/execucao-integracao.md) | Tools, versions, artifacts, findings, and evidence for each evaluation |
| [Validation plan](plano-de-validacao.md) | Comparison conditions, task testing, traceability, controlled changes, and decision criteria |
| [Fictional pilot brief](pilotos/marcenaria/brief.md) | Custom furniture workshop case with rules, scenarios, and six essential criteria |
| [Pilot report template](templates/relatorio-piloto.md) | Runs, evidence, sessions, effort, and results |

## How to use

1. Provide images, videos, or files the AI can access. File names do not replace visual inspection. For links, the AI must be able to open the content.
2. Fill in the context below. Record unknown information as pending.
3. Use the [analysis instructions](workflow.md) alongside the references.
4. Request a journey map and a specification for each screen using the [template](templates/tela.md).
5. Review pending business decisions before implementing the affected flows.

To supplement your references, use the [free UI/UX source catalog](fontes-ui-ux.md). It covers usability guidance, patterns, components, accessibility, PWAs, and visual galleries, with research rules for the AI.

```text
Product and industry:
Desired style (e.g., warm, restrained, editorial):
Audience and roles:
Customer's main task:
What the product must let people do:
Expected business outcome:
Channels: desktop web / mobile web / PWA / native app
References and what matters in each:
Existing brand, tokens, and components:
Confirmed rules and integrations:
Known constraints:
```

You can start with references and a business description. The AI should analyze the available information, propose hypotheses, and ask only about missing information that prevents a meaningful decision.

## What you define and what the AI proposes

You define the industry, style, audience, and desired outcome. You do not need to select components or map the entire journey beforehand. References help communicate preferences but are optional when enough context is available.

The AI proposes the journey, required screens, components, hierarchy, copy, states, and channel adaptations. It can then use the specifications to design or implement the screens, depending on the available tools and requested deliverable.

Task-centered minimalism remains a criterion across styles: every element should support action, decision-making, understanding, or recovery from a problem. Appearance can vary between businesses; this criterion remains.

Example request:

> Create the experience for a custom furniture workshop. I want a warm style with natural tones and readable typography. Customers need to explore projects and request a quote using references for their space. Propose the journey and components for desktop and mobile web, assessing whether a PWA adds value. Apply task-centered minimalism. Explain the choices and design the screens with the available tools. Record unknown business rules as pending decisions.

## Deliverables

- Reference inventory with traceable observations.
- Journeys by role, including success paths, alternatives, and recovery.
- Selected patterns and rationales tied to tasks.
- Component inventory with variants, states, and screens where each is used.
- Screen specifications covering content, actions, states, and channel adaptations.
- Screen designs or implementations, when requested and supported by the available tools.
- Pending decisions and acceptance criteria.

The workflow shares principles, tokens, and components where appropriate. Journeys depend on the business: recurring grocery shopping and requesting a custom furniture project require different sequences and information.

## Current status

This repository contains method documentation, two navigable web prototypes for fictional businesses, structured contracts, a traceability panel, independent themes, and reproducible tests. See the [v0.2 implementation report](melhorias-v2.md) and [evidence](evidencias/README.md). There is no generation platform, model integration, or completed A/B/C comparison yet. The screens and `telas-dos-videos.zip` mentioned in the conversation are not present in this directory and have not been analyzed.

---

<a id="portugues"></a>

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
