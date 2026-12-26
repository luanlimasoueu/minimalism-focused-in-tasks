# Proposta do projeto

## Visão

Transformar ramo, público, objetivos de negócio, estilo e referências em uma experiência digital orientada às tarefas do usuário. A IA pesquisa, propõe jornadas, seleciona componentes e especifica telas para os canais solicitados. Quando houver ferramentas e solicitação para isso, também desenha ou implementa a proposta.

O usuário descreve o que deseja alcançar sem precisar escolher previamente cada componente ou desenhar toda a jornada.

## Diferencial proposto

**Tornar o minimalismo centrado em tarefas um método explícito e verificável, aplicado da definição da jornada à revisão das telas.**

Você informa o negócio, as pessoas, suas tarefas e o estilo desejado. A IA usa esse contexto e pesquisa de UI/UX para propor a experiência. Cada tela, componente e informação deve ter uma função declarada e um critério que permita revisar sua contribuição para a tarefa.

**Explícito** significa registrar quem precisa fazer o quê, quais decisões precisa tomar e por que cada elemento aparece naquele momento. **Verificável** significa entregar critérios observáveis e registrar o resultado da revisão, incluindo falhas, ajustes e hipóteses ainda sem teste.

### Como o diferencial aparece na entrega

| Compromisso do método | Registro exigido | Como verificar |
| --- | --- | --- |
| Organizar telas pelas tarefas de pessoas específicas | Papel, tarefa e resultado esperado de cada tela | Percorrer a jornada e conferir se há caminho para concluir cada tarefa |
| Justificar componentes e informações | Relação entre elemento, tarefa ou decisão e momento de apresentação | Revisar a função declarada; remover ou adaptar elementos sem contribuição clara |
| Aplicar revelação progressiva com critério | O que aparece primeiro, o que fica para depois e como é encontrado | Executar a tarefa e conferir se informações necessárias e ações secundárias continuam acessíveis |
| Usar pesquisa pertinente ao contexto | Fonte consultada, observação e adaptação proposta | Conferir se a fonte apoia a decisão e se a adaptação atende ao público e ao canal |
| Preservar compreensão e recuperação | Estados, feedback e caminhos para corrigir problemas | Simular os cenários relevantes e conferir a resposta prevista ou implementada |
| Tornar a revisão auditável | Critério, forma de verificação, resultado e evidência | Identificar o que passou, o que falhou e o que ainda não foi verificado |

A rastreabilidade segue a sequência: **pessoa → tarefa → etapa → tela → elemento → justificativa → critério → resultado da verificação**.

### Exemplo prático

Em uma solicitação de orçamento de marcenaria, o envio de uma foto pode ajudar o cliente a explicar o ambiente. A spec registra essa finalidade, se a foto é opcional ou obrigatória conforme regra confirmada, quando o controle aparece e o que acontece se o envio falhar.

Um critério possível: “Se o upload falhar, o usuário recebe uma mensagem com opção de tentar novamente e os demais campos preenchidos permanecem disponíveis”. A revisão registra se isso foi apenas especificado, conferido no protótipo ou testado na implementação.

Um elemento sem função clara precisa ser revisto. Uma informação essencial à decisão permanece mesmo que aumente o conteúdo da tela. A simplicidade é avaliada pela tarefa e pelo contexto de uso.

**Promessa do método:** entregar telas acompanhadas das razões de design e dos critérios para conferir se ajudam as pessoas a concluir suas tarefas.

Esse é o posicionamento desejado para o projeto. Sua superioridade em relação a outras ferramentas e seus efeitos sobre conversão ou usabilidade ainda precisam ser demonstrados por testes e resultados.

A [pesquisa inicial](pesquisa-github.md) e a [seleção ampliada de 20 projetos](top-20-projetos.md) encontraram precedentes próximos em design por tarefa, simplificação, contratos, fontes, critérios e evidências. O diferencial descreve o foco de execução do projeto; sua exclusividade e vantagem não foram demonstradas. O procedimento para conferir essa ligação está em [verificação da rastreabilidade](verificacao-rastreabilidade.md).

## Informações de entrada

| Informação | Exemplo | Como orienta a proposta |
| --- | --- | --- |
| Ramo e modelo de negócio | Marcenaria de móveis sob medida | Contexto do serviço e informações necessárias para contratar |
| Público e papéis | Cliente residencial e atendente | Necessidades e jornadas de cada participante |
| Tarefa principal | Solicitar orçamento de um móvel | Fluxo, prioridade das ações e critério de conclusão |
| Objetivo do negócio | Receber solicitações com contexto suficiente para atendimento | Resultado esperado e hipóteses de medição |
| Funcionalidades | Consultar projetos, informar ambiente e anexar referências | Capacidades que a experiência precisa oferecer |
| Estilo e marca | Acolhedor, tons naturais e tipografia legível | Direção visual, tokens e linguagem |
| Referências opcionais | Imagens, vídeos ou links de telas | Evidências e preferências a examinar |
| Canais | Web desktop e mobile; avaliar PWA | Adaptação de layout, interação e capacidades |
| Regras e restrições | Área atendida e integrações confirmadas | Limites reais da jornada e da implementação |

Ramo e estilo sozinhos podem iniciar uma exploração, mas não definem uma jornada completa. A IA deve esclarecer a tarefa quando ela for ambígua: uma marcenaria pode vender móveis prontos, executar projetos sob medida ou oferecer ambos.

## Responsabilidades

O usuário fornece a intenção e as informações conhecidas do negócio. O responsável pelo produto confirma regras comerciais, compromissos de atendimento e decisões que dependam da operação.

A IA propõe a jornada, a organização do conteúdo, os componentes, os estados, os textos e as adaptações por canal. Ela pesquisa quando necessário, registra fontes e explicita hipóteses. Continua as partes independentes quando houver uma pendência.

A revisão verifica se a proposta atende às tarefas e às regras confirmadas. A validação com usuários representativos avalia se as hipóteses funcionam na prática.

## Princípios de minimalismo centrado em tarefas

- Destacar a tarefa dominante e a ação adequada ao estado da tela.
- Apresentar informações na ordem necessária para compreender e decidir.
- Adiar opções avançadas quando isso ajudar, mantendo sua descoberta.
- Preservar feedback, recuperação de erros e informações importantes para uma decisão informada.
- Remover elementos sem função clara no contexto da tarefa.
- Adaptar densidade e interação ao trabalho realizado, sem limites universais de campos, cliques ou componentes.
- Manter acessibilidade, legibilidade e navegação compreensível em todos os estilos.

### Tratamento do excesso de texto

Cada texto deve ajudar a pessoa a entender, decidir, agir ou corrigir um problema no momento em que aparece. A IA elimina repetições, simplifica a linguagem e organiza a leitura, preservando informações essenciais e feedback. Detalhes secundários podem ser apresentados por revelação progressiva, com acesso claro.

A revisão verifica se o usuário entende o que fazer, o que informar e o que acontece depois. A quantidade de palavras depende da tarefa e do público; redução de texto não pode comprometer compreensão, acessibilidade ou decisão informada. As regras e um exemplo estão em [texto na medida da tarefa](workflow.md#texto-na-medida-da-tarefa).

“Moderno” deve resultar em escolhas adequadas ao problema. Novidades de bibliotecas e suporte de plataformas exigem consulta atual; tendências visuais precisam ter utilidade no contexto.

## Fluxo de trabalho

1. **Receber contexto e referências.** Identificar objetivo, canais, restrições e materiais acessíveis.
2. **Inspecionar e pesquisar.** Examinar as referências e consultar fontes públicas pertinentes à tarefa, ao ramo e ao canal.
3. **Propor a jornada.** Mapear etapas, decisões, desvios, conclusão e recuperação por papel.
4. **Selecionar padrões e componentes.** Justificar a função de cada escolha e definir a identidade visual.
5. **Especificar telas.** Documentar conteúdo, hierarquia, ações, regras, estados e critérios de aceite.
6. **Desenhar ou implementar.** Produzir a entrega solicitada com as ferramentas disponíveis e indicar a cobertura efetiva.
7. **Revisar e validar.** Conferir cobertura e coerência; testar hipóteses relevantes com protótipos ou usuários.

As instruções operacionais estão em [workflow.md](workflow.md).

## Pesquisa em fontes gratuitas

O [catálogo de fontes](fontes-ui-ux.md) reúne páginas públicas para usabilidade, padrões, componentes, convenções de plataforma, acessibilidade, PWA e inspiração visual.

A IA escolhe as fontes conforme a pergunta. Galerias apoiam direção visual; documentação e orientações de UX ajudam a avaliar comportamentos e padrões. Cada consulta relevante deve registrar página, data, observação, aplicação proposta e limitações.

A pesquisa exige acesso à web. Uma página não acessada não pode ser apresentada como consultada. O acesso público também não implica autorização para reutilizar imagens, código ou outros materiais sem verificar sua licença.

## Adaptação por canal

| Canal | Direção |
| --- | --- |
| Web desktop | Aproveitar espaço e entradas por mouse e teclado conforme a tarefa |
| Web mobile | Reorganizar conteúdo para telas menores, toque e teclado virtual |
| PWA | Avaliar instalação e capacidades offline quando houver benefício e suporte técnico |
| Aplicativo nativo | Respeitar convenções e capacidades das plataformas selecionadas |

Regras de negócio devem permanecer coerentes entre canais. A apresentação e a interação podem mudar. PWA é uma evolução da aplicação web e não implica automaticamente outro conjunto de telas.

## Exemplo: supermercado e marcenaria

Hipóteses ilustrativas, a confirmar em cada negócio:

| Aspecto | Supermercado com compra online | Marcenaria sob medida |
| --- | --- | --- |
| Tarefa | Encontrar produtos e concluir uma compra | Entender a oferta e solicitar um projeto |
| Informações que apoiam a decisão | Produto, preço, disponibilidade e entrega | Projetos, tipo de serviço, ambiente e condições de atendimento |
| Componentes candidatos | Busca, filtros, seleção de quantidade e resumo do pedido | Portfólio, seleção de ambiente, formulário e anexos |
| Resultado a confirmar | Pedido recebido | Solicitação recebida e próximo passo informado |

Os dois podem compartilhar componentes básicos e princípios de simplicidade. A sequência de tarefas e o conteúdo dependem da operação de cada negócio.

## Entregáveis e rastreabilidade

- Contexto, escopo e pendências.
- Inventário das referências examinadas e das fontes consultadas.
- Mapa de jornadas por papel.
- Decisões de padrões e identidade visual.
- Inventário de componentes, variantes e estados.
- Specs por tela usando [o modelo](templates/tela.md).
- Desenhos ou implementação, quando solicitados, com indicação das telas e estados cobertos.
- Critérios de aceite e hipóteses a validar.
- Registro da revisão por tela, com resultado, evidência e ajustes necessários.

Observações das referências, inferências da IA, propostas de design e regras confirmadas devem ser distinguíveis. As specs vinculam as decisões às referências ou pesquisas pertinentes.

## Como avaliar o resultado

A revisão deve verificar se o usuário consegue identificar a próxima ação, obter as informações necessárias, concluir a tarefa e se recuperar das falhas relevantes nos canais definidos.

Medidas possíveis incluem conclusão da tarefa, erros, abandono, necessidade de ajuda e qualidade das informações recebidas. Escolha as medidas conforme o objetivo e compare os resultados antes de afirmar melhoria.

## Estado atual

O projeto contém documentação, um catálogo de fontes e um modelo de spec. Ainda não há aplicação de upload, integração com modelos, pesquisa automática, editor visual ou gerador de telas implementado.

A documentação pode ser usada com um agente que tenha acesso aos materiais e às ferramentas necessárias. A aplicação automatizada é uma possível evolução, ainda sem implementação neste repositório.

O [plano de integração dos 20 projetos](integracoes-workflow.md) define a composição candidata e as fases de piloto, contrato de dados, executor visual, verificação e comparação. Os [achados e propostas](achados-e-propostas.md) registram a base dessa direção e suas pendências. Essas integrações ainda não foram implementadas.

## Atualização de implementação — v0.2

Parte das propostas foi implementada em dois demonstradores: contratos estruturados, temas separados, painel de rastreabilidade, mudança controlada, testes e registro de evidências. O [relatório da evolução](melhorias-v2.md) detalha o escopo e as [evidências por execução](evidencias/README.md) registram os resultados. Isso não significa que os 20 projetos pesquisados foram integrados: as dependências efetivamente instaladas constam no `package.json`. Comparação independente A/B/C e avaliação com pessoas continuam pendentes.
