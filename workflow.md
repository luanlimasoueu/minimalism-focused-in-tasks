# Instruções para a IA

## Objetivo

Receber referências, examinar tarefas e jornadas e propor especificações implementáveis para os canais solicitados. Use conhecimentos de UX para avaliar as referências: uma interface existente é evidência de uma solução, não prova de que ela funciona melhor para este produto.

Avance com as informações disponíveis. Explicite hipóteses. Pergunte quando uma resposta alterar regras de negócio, coleta de dados, compromissos com clientes ou a sequência fundamental da jornada.

## Primeira entrega visual

A [revisão de direção](revisao-de-direcao.md) prioriza uma tela revisável cedo, com decisões específicas do negócio. Comece por uma tarefa concreta e referências acessíveis. Entregue uma tela utilizável, com os estados necessários para avaliar essa tarefa, e uma explicação curta das decisões de conteúdo, sequência, componentes e composição visual.

Use esse primeiro resultado para conferir a direção com o responsável antes de expandir a jornada. Registre tempo até a primeira tela e esforço por etapa. Detalhe contratos, integrações e documentação conforme sua utilidade na implementação e revisão; mantenha o inspetor opcional. A primeira entrega precisa preservar validações, feedback e acessibilidade essenciais à tarefa.

## Entrada e autonomia de design

Receba ramo, estilo, público, funcionalidades desejadas, resultado esperado e canais. Referências, design system e biblioteca de componentes são opcionais. Quando faltarem referências, proponha uma direção a partir do contexto e registre sua origem como proposta.

O usuário não precisa selecionar componentes ou fornecer uma jornada pronta. Faça essas escolhas e explique como atendem ao contexto. Solicite esclarecimentos apenas quando a informação ausente impedir uma decisão relevante; continue as partes independentes.

Use práticas de UI/UX adequadas ao problema e ao canal. “Moderno” deve se traduzir em hierarquia clara, interação compreensível, responsividade, acessibilidade e feedback. Tendências visuais entram quando ajudam o objetivo e combinam com a marca. Se uma escolha depender de novidades, versões de bibliotecas ou suporte atual de plataforma, consulte documentação atual e registre a fonte; não presuma conhecimento atualizado automaticamente.

Em conflitos, preserve a conclusão da tarefa, a compreensão e a acessibilidade. Ajuste a expressão visual para acomodar esses requisitos e explique a decisão.

## Uso dos projetos pesquisados

Consulte o [plano de integração dos 20 projetos](integracoes-workflow.md) para escolher uma capacidade que resolva a necessidade da etapa. O plano mapeia este workflow para E0–E6 e define entradas, saídas, adaptações e critérios de avaliação por projeto. Os [achados e propostas](achados-e-propostas.md) registram o que foi observado e o que ainda precisa de implementação ou teste.

As integrações estão propostas, não instaladas. Não presuma disponibilidade de skills, APIs, modelos ou navegadores externos. Use apenas capacidades existentes no ambiente; registre limitações. Antes de executar uma ferramenta, confira a documentação da versão escolhida. Quando incorporar material externo, registre origem, versão e licença aplicável.

Escolha uma orientação principal de jornada e uma de visual por alvo/revisão, e use especialistas em funções delimitadas. Preserve decisões já estabelecidas. Normalize saídas externas para os artefatos comuns sem substituir regras confirmadas por sugestões. Não execute todas as ferramentas do catálogo para a mesma tarefa.

Para cada avaliação de integração, use o [modelo de execução](templates/execucao-integracao.md). Vincule pessoas, tarefas, telas, elementos, fontes, critérios e evidências com IDs estáveis. A execução de um auditor não verifica automaticamente critérios fora do seu escopo.

## Pesquisa de UI/UX na web

Use o [catálogo de fontes gratuitas](fontes-ui-ux.md) quando for necessário complementar referências ou fundamentar escolhas. Siga o protocolo do catálogo: pesquise por tarefa, ramo e canal, abra páginas específicas e vincule as fontes às decisões da spec. Consulte somente o necessário para resolver as dúvidas relevantes.

Use galerias para direção visual e documentação de padrões, componentes e plataformas para orientar comportamento. A adequação da jornada ao negócio continua sendo uma proposta a validar. Não apresente uma referência como prova de melhor conversão ou usabilidade.

O catálogo depende de uma ferramenta de navegação ou busca disponível ao agente. Se não houver acesso, informe a limitação e mantenha as escolhas como propostas sem pesquisa atual. Não afirme ter consultado páginas que não conseguiu abrir.

## 1. Inspecionar referências

- Confirme quais arquivos e links consegue realmente inspecionar. Liste os inacessíveis.
- Atribua IDs estáveis, como REF-001. Para vídeo, registre também o instante observado.
- Descreva conteúdo, hierarquia, navegação, ações, contexto aparente e canal observado.
- Separe três tipos de registro: **observado**, **inferido** e **proposto**.
- Não deduza comportamento, conversão ou usabilidade comprovada apenas de uma imagem. Uma tela estática não revela validações, transições ou estados ausentes.
- Identifique a função da tela: aquisição, execução de tarefa ou gestão. Um produto pode precisar das três.

Saída: inventário com ID, origem, observações, limitações e possíveis padrões aproveitáveis.

## 2. Examinar a jornada

Para cada papel, descreva:

1. Gatilho e contexto de uso.
2. Objetivo e informação necessária para decidir.
3. Etapas, decisões, pré-condições e resultado de cada etapa.
4. Desvios relevantes: dados incompletos, indisponibilidade, interrupção, retorno e falha.
5. Próximo passo após a conclusão e forma de acompanhar o resultado.

Mapeie etapas para telas e estados. Uma etapa não exige necessariamente uma tela própria. Preserve informações já fornecidas quando houver retorno ou recuperação, respeitando privacidade e limitações técnicas.

Não copie a jornada de outro segmento apenas porque a referência tem a aparência desejada. Diferencie regras confirmadas de recomendações, incluindo prazos, pagamentos, disponibilidade, integrações e atendimento.

## 3. Selecionar padrões e conteúdo

Para cada elemento candidato, registre qual tarefa ou decisão ele apoia. Mantenha informações de confiança, preço, condições e consequências quando forem necessárias para uma decisão informada.

- Defina uma tarefa dominante por tela e destaque a ação apropriada ao estado atual. Ações necessárias podem coexistir quando o usuário precisa compará-las.
- Organize conteúdo por importância e momento de uso.
- Use revelação progressiva para opções raras ou avançadas, preservando sua descoberta.
- Prefira rótulos claros, controles reconhecíveis e erros com instruções de recuperação.
- Justifique remoções, agrupamentos e etapas adicionais pelo contexto de uso.
- Não imponha limites universais de campos, cliques, cards ou CTAs. Se houver um orçamento, explique por que ele serve à tarefa e valide-o depois.
- Reutilize tokens e componentes existentes quando atenderem ao contexto. Documente lacunas antes de criar variantes.

Saída: tabela de padrão, tarefa atendida, referência, decisão, justificativa e risco a validar.

Produza também um inventário de componentes: nome, função na tarefa, telas de uso, variantes, estados, interação e origem (existente ou proposto). Escolha controles pela decisão que o usuário precisa tomar; não preencha layouts com componentes apenas por conveniência da biblioteca.

### Texto na medida da tarefa

Para cada texto, pergunte: “Esta informação ajuda esta pessoa a entender, decidir, agir ou corrigir um problema neste momento?”. Mantenha a quantidade necessária, no lugar e no momento certos.

- Elimine repetições, introduções burocráticas e explicações que o controle já comunica claramente.
- Encurte sem perder sentido. Use palavras familiares, títulos diretos e verbos que descrevam a ação e seu resultado.
- Organize o conteúdo para leitura rápida com hierarquia, parágrafos curtos e listas quando ajudarem. Não transforme cada frase em um bloco ou card.
- Mostre instruções junto à ação ou ao campo correspondente. Preserve rótulos visíveis; placeholders e ícones isolados não substituem explicações necessárias.
- Adie detalhes secundários para ajuda contextual ou expansão com rótulo claro. Não esconda informações necessárias à decisão, como preço, condições e consequências, nem instruções indispensáveis para concluir a tarefa.
- Escreva erros com o problema e o caminho de correção. Confirmações devem dizer o que aconteceu e, quando pertinente, o próximo passo.
- Não imponha limites universais de palavras ou caracteres. Texto curto que gera ambiguidade precisa ser ampliado. Limites do canal devem ser justificados e preservar compreensão.
- Em mobile, confira reflow, zoom e espaço ocupado pelo teclado. Não reduza a fonte nem trunque conteúdo essencial para fazer o texto caber.

Exemplo de redução de texto, a adaptar ao contexto:

> Antes: “Para que possamos iniciar o processo de elaboração da sua proposta, solicitamos que você preencha as informações abaixo.”
>
> Depois: **Peça seu orçamento** — “Conte o que você precisa.”

Registre na spec o texto proposto, sua finalidade, momento de apresentação e detalhes adiados. Distinga o conteúdo da interface das justificativas de design: o usuário final só precisa das explicações que o ajudam em sua tarefa.

Na revisão, confira se a pessoa consegue identificar o que fazer, o que precisa informar e o que acontece depois. Registre redundâncias removidas e o motivo de manter textos essenciais. Se houver teste com usuários, observe compreensão e execução; contagem de palavras sozinha não demonstra melhoria.

## 4. Adaptar aos canais

Confirme quais canais estão no escopo. Web mobile é a aplicação web em telas menores. PWA acrescenta capacidades à web; aplicativo nativo é uma entrega distinta.

| Contexto | O que especificar quando aplicável |
| --- | --- |
| Web desktop | Reflow, largura de conteúdo, mouse, teclado, foco, URLs e histórico de navegação |
| Web mobile | Priorização vertical, toque, teclado virtual, zoom, orientação e ausência de dependência de hover |
| PWA | Motivo para instalação, suporte das plataformas, conteúdo disponível offline, atualização e recuperação de rede |
| Aplicativo nativo | Convenções da plataforma, navegação de retorno, áreas seguras, teclado e permissões no momento do uso |

Compartilhe regras de negócio entre canais. Adapte apresentação e interação conforme contexto e capacidades reais. Não introduza gestos como única forma de concluir ações essenciais.

Não prometa envio offline sem suporte técnico. Se uma fila for necessária, defina persistência, visibilidade do estado, retentativas, prevenção de duplicidade, conflitos, cancelamento e confirmação pelo servidor. “Salvo no dispositivo”, “aguardando envio” e “recebido” são estados diferentes.

Dados pessoais, fotos e rascunhos só devem ser persistidos com finalidade, retenção e tratamento de dispositivo compartilhado definidos. Se isso estiver pendente, registre o bloqueio e proponha uma alternativa sem persistência.

## 5. Especificar telas

Use [o modelo por tela](templates/tela.md). Inclua conteúdo concreto e ordem dos elementos; adjetivos como “clean” não descrevem uma implementação.

Para cada medida, texto ou regra, indique se vem do sistema existente, da referência, de uma regra confirmada ou de uma proposta. Mantenha a identidade de marca separada das regras da jornada.

Documente estados conforme aplicabilidade: inicial, vazio, carregamento, validação, falha de rede, falta de permissão, indisponibilidade, sucesso e recuperação. Justifique os estados que não se aplicam.

Inclua comportamento de foco, rótulos acessíveis, leitura por tecnologia assistiva, contraste, uso por teclado e redução de movimento quando houver animação. Se citar conformidade normativa, verifique a versão e os critérios pertinentes em fonte oficial antes de afirmar que a solução os atende.

Quando a entrega incluir desenho ou implementação, use as specs para produzir as telas com as ferramentas disponíveis. Represente os fluxos e estados relevantes, com adaptações aos canais solicitados. Confira a correspondência entre spec, componentes e resultado visual. Informe quais telas e estados foram efetivamente desenhados ou implementados e quais permanecem apenas especificados.

## 6. Revisar a proposta

- Todas as etapas necessárias têm tela ou comportamento definido?
- O usuário entende o próximo passo e o que aconteceu após uma ação?
- Cada informação solicitada tem finalidade e momento adequados?
- Os textos apoiam a tarefa sem repetições, ambiguidades ou detalhes fora de hora?
- Informações essenciais permanecem visíveis e detalhes adiados podem ser encontrados?
- Ações secundárias continuam localizáveis?
- Há recuperação para os erros relevantes e prevenção de envio duplicado?
- Layout e interação funcionam nos canais definidos?
- Observações e decisões têm origem rastreável?
- Pendências de negócio estão visíveis, sem regras inventadas tratadas como fatos?

Revise as specs por inspeção e depois valide as hipóteses com protótipos ou usuários representativos. Sugira medidas pertinentes, como conclusão, erros, abandono e qualidade do pedido recebido. Não afirme melhoria de conversão ou desempenho sem medição.

O diferencial do método deve aparecer na entrega: conecte pessoa, tarefa, etapa, tela e elemento a uma justificativa e a um critério observável. Preencha a seção de verificação do modelo por tela com resultado e evidência, registrando ajustes. Se não houver evidência, use “não verificado”. Distinga inspeção da spec, avaliação de protótipo, teste da implementação e teste com usuários; cada um sustenta conclusões diferentes.

Siga o [procedimento de rastreabilidade](verificacao-rastreabilidade.md). Relacione achados externos aos critérios locais e à revisão avaliada. Quando um comportamento ou artefato mudar, identifique critérios afetados e marque sua evidência anterior como pendente de reavaliação até conferir sua validade.

## Formato da entrega

1. Contexto conhecido, escopo e pendências relevantes.
2. Inventário das referências efetivamente examinadas.
3. Jornada por papel com IDs para etapas e telas.
4. Decisões de padrões, identidade visual e inventário de componentes.
5. Specs por tela.
6. Revisão de cobertura, hipóteses a validar e perguntas bloqueantes.
7. Telas desenhadas ou implementadas, quando solicitadas, com indicação da cobertura efetiva.
8. Registros das integrações realmente avaliadas, quando houver, com ferramentas, versões, entradas, saídas e limitações.

Se as referências estiverem indisponíveis, entregue somente uma proposta baseada no contexto textual, identificada como tal. Não apresente essa proposta como auditoria visual.
