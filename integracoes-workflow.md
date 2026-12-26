# Como aproveitar os 20 projetos no workflow

Status: plano de integração, sem projetos externos instalados ou executados. Base: [seleção pesquisada](top-20-projetos.md) e [licenças consultadas](licencas.md), em 26/12/2026.

## Decisão de arquitetura proposta

Manter nosso workflow e seus artefatos como contrato comum. Usar projetos externos em funções delimitadas: descoberta, jornada, referência, recomendação visual, geração, contrato ou revisão. Cada saída externa deve ser conferida e traduzida para esse contrato.

O ranking de estudo não determina a composição de execução. A primeira composição proposta é:

- **Frontend Design Skill:** orientar a composição por tarefa.
- **Intent:** detalhar jornadas e recuperação quando o fluxo exigir.
- **Design Agent Skills:** orientar critérios, fontes e verificação dos contratos.
- **Impeccable:** revisar simplificação e textos depois de uma primeira proposta.
- **stitch2:** candidato a verificar e comparar renders quando houver telas HTML compatíveis.
- **UX Design Skills — João Monteiro:** preparar avaliação com usuários quando for necessária.

UI UX Pro Max e Design System Extractor entram conforme a necessidade de recomendação por ramo ou medição de uma referência. Os demais projetos permanecem alternativas ou complementos com função definida abaixo.

Esta composição ainda precisa de um piloto. Não há interoperabilidade automática comprovada entre essas ferramentas. No piloto, a passagem pode ser manual, por arquivos revisados.

## Etapas e artefatos comuns

Os caminhos abaixo são uma estrutura proposta por projeto executado; essas pastas ainda não foram criadas. A documentação de pesquisa do nosso repositório permanece separada.

| Etapa | Correspondência no workflow | Entrada | Saída proposta | Condição para avançar |
| --- | --- | --- | --- | --- |
| E0 — Contexto | Entrada e autonomia | Ramo, público, tarefas, estilo, canais e regras conhecidas | `brief.md` | Intenção identificada; hipóteses e pendências relevantes explícitas |
| E1 — Referências e pesquisa | Pesquisa + etapa 1 | Brief, arquivos, links e catálogo de fontes | `fontes.md`, `referencias.md` | Materiais realmente examinados identificados e decisões apoiadas pelas fontes pertinentes |
| E2 — Jornada | Etapa 2 | Pessoas, tarefas, regras e evidências disponíveis | `jornadas.md` | Caminhos de conclusão e recuperação relevantes mapeados |
| E3 — Componentes e texto | Etapa 3 | Jornada, referências e sistema existente | `componentes.md`, `textos.md`, `DESIGN.md` | Elementos têm função e textos concretos; propostas visuais são coerentes com o briefing |
| E4 — Canais | Etapa 4 | Jornada e canais solicitados | `canais.md` | Adaptações e limitações especificadas, incluindo PWA apenas quando pertinente |
| E5 — Contratos e telas | Etapa 5 | Decisões, tokens, componentes e estados | `telas/SCR-*.md`, `rastreabilidade.md`, artefatos visuais ou código quando solicitados | Critérios observáveis e cobertura efetiva declarados |
| E6 — Revisão e avaliação | Etapa 6 | Specs, renders ou implementação identificada | `verificacao.md`, evidências e `execucoes/EXEC-*.md` | Resultados e condições não verificadas registrados; falhas relevantes encaminhadas |

São condições de qualidade do trabalho, sem criar novos pedidos de aprovação. Decisões já fornecidas pelo usuário permanecem válidas. Uma pendência só impede a parte que depende dela.

## Mapa dos 20 projetos

Cada linha é uma proposta nossa de aplicação. As capacidades observadas e suas fontes estão na [pesquisa ampliada](top-20-projetos.md) e na [pesquisa inicial](pesquisa-github.md).

| Projeto | Etapas | Forma de aproveitamento proposta | Posição na composição |
| --- | --- | --- | --- |
| [Impeccable](https://github.com/pbakaus/impeccable) | E0, E3, E6 | `shape` para descoberta quando faltar contexto; `distill`, `clarify`, `critique` e `audit` como passes delimitados | Revisor inicial; descoberta opcional |
| [Frontend Design Skill](https://github.com/Junaid-PK/frontend-design-skill) | E0, E3, E5 | Aplicar análise da tarefa, composição, estados e auditoria final a uma tela ou fluxo | Orientação principal de composição no piloto |
| [Design Agent Skills](https://github.com/vdigitaldesign/design-agent-skills) | E0, E2, E5, E6 | Adaptar enquadramento, contrato e comparação da implementação com fontes e critérios | Referência principal de rastreabilidade |
| [Intent](https://github.com/ghaida/intent) | E0, E2, E3, E4, E6 | Selecionar disciplinas de jornada, escrita, adaptação e avaliação conforme o problema | Especialista de jornada no piloto |
| [BMad Method](https://github.com/bmad-code-org/BMAD-METHOD) | E0, E2, E3, E5 | Usar o agente de UX para produzir e transportar contratos de experiência e identidade | Alternativa para projetos de maior escopo |
| [Design Skills — cuellarfr](https://github.com/cuellarfr/design-skills) | E0–E3, E6 | Usar pesquisa, estratégia, mapeamento de jornadas e crítica em problemas que exijam investigação | Complemento de método |
| [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | E1, E3 | Consultar padrões e tokens candidatos por contexto e ramo | Recomendação opcional |
| [stitch2](https://github.com/ifokeev/stitch2) | E3, E5, E6 | Criar contrato visual compatível, renders, versões e relatórios de consistência e layout | Candidato a verificador visual |
| [UX Design Skills — João Monteiro](https://github.com/JoaoMonteiro100/ux-design-skills) | E0, E6 | Separar personas provisórias de pesquisa e preparar estudos com tarefas e métricas | Avaliação com usuários |
| [Taste Skill](https://github.com/Leonxlnx/taste-skill) | E3, E5, E6 | Usar briefing e referências para direção visual, escrita e revisão no navegador | Alternativa de direção e geração |
| [Tasteful UI](https://github.com/DonkeyKing01/tasteful-ui-skill) | E3, E5, E6 | Comparar a região em dúvida e testar a ação com conteúdo e estados equivalentes | Segunda avaliação visual delimitada |
| [Stitch Design Skills](https://github.com/google-labs-code/stitch-skills) | E1, E3, E5 | Preparar design system e enviar texto/imagem ao Stitch; trazer telas e variantes de volta | Executor externo opcional |
| [Design System Extractor](https://github.com/KunalKumarkkr01/design-system-extractor) | E1, E3 | Capturar estilos computados, componentes e screenshots de uma referência acessível | Extração opcional de referência |
| [OpenStitch](https://github.com/heldernoid/openstitch) | E3, E5, E6 | Prototipar a partir da spec, exportar telas e coletar observações de interação | Alternativa de aplicação de protótipos |
| [OpenUI — scalewithalap](https://github.com/scalewithalap/openui) | E3, E5 | Importar referências e sistema visual e gerar telas conectadas no canvas | Alternativa de aplicação e editor |
| [Microsoft Skills](https://github.com/microsoft/skills) | E3, E6 | Usar frontend-design-review em tarefa e componentes delimitados | Auditor alternativo |
| [Frontend Design Audit](https://github.com/mistyhx/frontend-design-audit) | E6 | Auditar código ou URL e normalizar achados por princípio, impacto e severidade | Auditor alternativo de UI existente |
| [UI Audit Skill](https://github.com/scottkw/ui-audit-skill) | E6 | Integrar os relatórios de diagnóstico, redesign e regressão ao registro comum | Alternativa de orquestração da auditoria |
| [Anthropic frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) | E0, E3, E5 | Elaborar direção pelo contexto, plano visual e autocrítica | Alternativa de orientação visual |
| [Prompt to UI](https://github.com/sanyambassi/prompt-to-ui) | E3, E5 | Gerar projeto de telas a partir das specs e aproveitar versões, links e exportação | Alternativa de aplicação de geração |

## Implementação proposta por projeto

### 1. Impeccable

**Entrada:** briefing e proposta de tela, com a tarefa, conteúdo factual e identidade existentes. **Aplicação:** usar descoberta somente quando necessária; depois, pedir passes separados de simplificação, texto ou auditoria sobre um alvo definido. **Saída comum:** decisões de manter/remover/adiar em `rastreabilidade.md` e achados em `verificacao.md`.

**Adaptação:** sugestões que alterem tokens ou comportamento tornam-se propostas identificadas. Não substituir o sistema existente nem aplicar tetos visuais sem justificativa. **Aceite da integração:** cada alteração tem vínculo com tarefa e critério; achados técnicos indicam se vieram de código ou render. Detector, hooks e comandos dependem de instalação e suporte a confirmar no piloto.

### 2. Frontend Design Skill

**Entrada:** tarefa e pessoa definidas, referências acessíveis e componentes existentes. **Aplicação:** orientar a primeira composição usando o job, informações necessárias e estados. **Saída comum:** inventário, textos e specs no nosso modelo.

**Adaptação:** preservar liberdade de estilo do briefing; cada regra visual prescritiva passa pelo contexto. **Aceite da integração:** a tela cobre a conclusão e a recuperação pertinentes e permite rastrear a função de seus elementos. A skill é instrução para um agente, não um gerador independente.

### 3. Design Agent Skills

**Entrada:** fontes e decisões com status identificado. **Aplicação:** usar os procedimentos de contrato e verificação para ligar comportamento, critérios e observações da implementação. **Saída comum:** `rastreabilidade.md`, specs e verificações com IDs estáveis.

**Adaptação:** traduzir os registros para nosso formato sem duplicar regras em contratos concorrentes. Respeitar decisões existentes e a autorização já dada pelo usuário. **Aceite da integração:** um critério pode ser percorrido até sua fonte e evidência; diferenças entre spec e build ficam explícitas. A documentação relata diferenças de suporte entre clientes; escolher e testar um cliente no piloto.

### 4. Intent

**Entrada:** pessoas, tarefas, contexto, dados disponíveis e hipóteses. **Aplicação:** selecionar jornada para E2; escrita, adaptação e avaliação apenas quando pertinentes. **Saída comum:** etapas, decisões, estados e ligações com telas em `jornadas.md` e specs.

**Adaptação:** não simular entrevistas como evidência. Tratar visualizações e integrações com design tools como opcionais conforme os recursos disponíveis. **Aceite da integração:** o cenário de sucesso e as interrupções relevantes têm próxima ação ou recuperação definida. Não é necessário executar todos os agentes do projeto externo.

### 5. BMad Method

**Entrada:** iniciativa de maior escopo, briefing e contratos existentes. **Aplicação:** usar a capacidade de UX para organizar experiência e identidade; avaliar sua orquestração completa apenas se houver necessidade além do design. **Saída comum:** projeções de experiência, marca e tokens, com links para nossas specs.

**Adaptação:** `EXPERIENCE.md` e `DESIGN.md` devem apontar para a mesma revisão das decisões; a jornada não pode ser redefinida em documentos independentes. **Aceite da integração:** outro agente consegue implementar a tarefa a partir do pacote sem resolver uma regra comercial inventada. A instalação tem runtime e configuração próprios a avaliar.

### 6. Design Skills — cuellarfr

**Entrada:** pergunta de pesquisa, dados disponíveis e lacunas. **Aplicação:** escolher pesquisa, estratégia/JTBD, jornada ou crítica, conforme a decisão que precisa ser tomada. **Saída comum:** hipóteses, mapa e achados ligados a fontes.

**Adaptação:** recomendações de número de entrevistas ou etapas não viram obrigações universais. **Aceite da integração:** o mapa distingue observações de suposições e cada oportunidade se relaciona com tarefa e decisão. A biblioteca fornece método, sem substituir a coleta real de dados.

### 7. UI UX Pro Max

**Entrada:** resumo do produto, ramo, tarefa, estilo, stack e restrições conhecidas. **Aplicação:** executar a consulta estruturada de design system quando instalado e guardar a recomendação original como artefato da execução. **Saída comum:** tokens e padrões candidatos acompanhados da decisão de aceitar, adaptar ou rejeitar.

**Adaptação:** o catálogo local não é pesquisa web atual. Preferências por efeitos ou estilos de uma indústria não se tornam regra de tarefa. **Aceite da integração:** recomendações adotadas são compatíveis com briefing, contraste e canal; conflitos ficam registrados. Scripts requerem ambiente Python e dados da versão selecionada.

### 8. stitch2

**Entrada:** telas HTML compatíveis, sistema visual e catálogo de componentes configurados. **Aplicação:** avaliar setup e mapeamento dos tokens; renderizar versões e executar os checks pertinentes. **Saída comum:** renders e relatórios externos vinculados aos critérios de nossas telas.

**Adaptação:** seus formatos de tokens, componentes e versões precisam de mapeamento explícito. Não assumir compatibilidade direta com React, Figma ou specs Markdown. **Aceite da integração:** uma falha visual controlada é detectada e sua correção é registrada na mesma revisão. Sem executar, não declarar o check aprovado. Requer Node, Chromium/Playwright e configuração conforme versão.

### 9. UX Design Skills — João Monteiro

**Entrada:** pesquisas existentes ou hipóteses identificadas, perguntas de avaliação, protótipo e público. **Aplicação:** preparar personas e kit de estudo com tarefas, sucesso, observação e síntese. **Saída comum:** plano de estudo e evidências por tarefa em `verificacao.md`.

**Adaptação:** a IA prepara e analisa materiais; participantes e observações reais não podem ser fabricados. **Aceite da integração:** cada achado distingue observação e interpretação e informa participantes/condições. Metas e métricas são definidas para a decisão em estudo, sem importar números universais.

### 10. Taste Skill

**Entrada:** briefing, referências, conteúdo e sistema aprovado para o escopo. **Aplicação:** usar como alternativa de direção e geração quando a composição visual precisar de exploração; aproveitar escrita e revisão de browser dentro desse caminho. **Saída comum:** direção escolhida, telas e registro dos checks realmente executados.

**Adaptação:** não executar simultaneamente com outro diretor visual sobre o mesmo alvo; preservar fontes, tokens e critérios do contrato. **Aceite da integração:** o resultado mantém identidade, conteúdo e comportamento e a ação principal é exercitada nos canais previstos. Dependências de browser, hooks e geração visual devem ser avaliadas antes da instalação.

### 11. Tasteful UI

**Entrada:** dúvida localizada de layout ou duas versões equivalentes, com a mesma tarefa, dados e estados. **Aplicação:** comparar a região em disputa e percorrer a interação relevante. **Saída comum:** decisão, ganho esperado, prejuízo possível e evidência inspecionada.

**Adaptação:** preferência estética não vira critério de conclusão da tarefa. **Aceite da integração:** a recomendação explica a consequência para uso e preserva o que já funcionava. É uma alternativa leve para segunda avaliação; não precisa substituir todo o workflow.

### 12. Stitch Design Skills

**Entrada:** descrição da tela, referências, sistema visual e canal. **Aplicação:** configurar Stitch MCP quando escolhido, criar ou referenciar o design system e gerar/editar telas; trazer os artefatos de volta. **Saída comum:** localização e versão da tela gerada e sua correspondência com `SCR-*`.

**Adaptação:** os tokens do projeto controlam identidade; a estrutura enviada deve refletir a tarefa, sem impor hero/footer a toda tela. **Aceite da integração:** exportação representa conteúdo, estados e canais solicitados; a saída passa por E6. A licença das skills não torna o serviço hospedado um componente local livre.

### 13. Design System Extractor

**Entrada:** referência acessível e escopo de observação. **Aplicação:** usar Chrome DevTools MCP para capturar estilos computados, telas, estados e breakpoints. **Saída comum:** extração original preservada como referência; padrões selecionados entram em `DESIGN.md` e `componentes.md` com origem.

**Adaptação:** estilos observados não são decisões aprovadas nem prova de usabilidade. Não deduzir backend ou regras comerciais de pixels. **Aceite da integração:** os tokens extraídos podem ser conferidos nas capturas/medidas e os estados não examinados são declarados. Requer Chrome e MCP; materiais de terceiros têm condições próprias.

### 14. OpenStitch

**Entrada:** pacote de tarefa, visual e estados, com campos ainda hipotéticos identificados. **Aplicação:** avaliar como ambiente local de protótipos; gerar variantes, exercitar controles e exportar. **Saída comum:** protótipo exportado, revisão e observações de interação.

**Adaptação:** manter regras comerciais fora das inferências livres do gerador e reconferir links e estados contra as specs. **Aceite da integração:** o protótipo permite percorrer o cenário e suas limitações estão claras. Conforme documentação, dados de uso no protótipo são transitórios; não tratar como aplicação de produção. Requer runtime e modelo configurados.

### 15. OpenUI — scalewithalap

**Entrada:** referências por imagem, tokens e tarefas/telas especificadas. **Aplicação:** avaliar canvas e gerenciamento de projetos e gerar páginas complementares. **Saída comum:** telas exportadas e sistema visual da revisão usada.

**Adaptação:** o adaptador deve preservar IDs das telas e relacionar mudanças de tokens com specs afetadas. **Aceite da integração:** gerar duas telas relacionadas preserva identidade e o estado relevante do fluxo, sem considerar checks de contraste prova de acessibilidade completa. Banco local e uso de modelos externos têm operações distintas; não assumir execução inteiramente offline.

### 16. Microsoft Skills — frontend-design-review

**Entrada:** tarefa, código, tokens e design de referência. **Aplicação:** revisão delimitada do design system, qualidade e experiência. **Saída comum:** achados com tarefa, impacto, prioridade e critério afetado.

**Adaptação:** remover tetos universais de interações e ações; avaliar o custo da tarefa real. **Aceite da integração:** cada achado tem localização e critério ou é identificado como recomendação. Não impor convenções estéticas do revisor sobre uma identidade já definida sem justificar a mudança.

### 17. Frontend Design Audit

**Entrada:** interface existente em código ou URL, com escopo e tarefas conhecidos. **Aplicação:** avaliar heurísticas e registrar problemas e pontos fortes; revisar correções quando realizadas. **Saída comum:** achados por princípio e impacto, com limites de observação.

**Adaptação:** não importar uma meta mínima de achados. HTML servido não revela todos os comportamentos dinâmicos. **Aceite da integração:** achados observados são distinguíveis de riscos inferidos e cada correção é conferida no nível apropriado. Usar como alternativa ao auditor principal, evitando duplicação de relatórios.

### 18. UI Audit Skill

**Entrada:** código existente e critérios de escopo. **Aplicação:** avaliar a orquestração diagnose/redesign/verify; importar seus relatórios e relacionar achados a nossas telas. **Saída comum:** diagnóstico, mudanças e regressões vinculados a critérios.

**Adaptação:** depende de outras skills e, conforme a forma de uso, de API; não duplicar as mesmas verificações em duas orquestrações. **Aceite da integração:** um achado original pode ser acompanhado até a reavaliação e uma regressão não é ocultada por uma nota geral. PASS externo não substitui os critérios que esse auditor não cobriu.

### 19. Anthropic frontend-design

**Entrada:** briefing, público, direção desejada, conteúdo e restrições. **Aplicação:** alternativa para elaborar plano visual e implementar ou criticar telas com contexto específico. **Saída comum:** proposta de tokens, composição e telas acompanhadas de autocrítica.

**Adaptação:** conter a autonomia visual pelo contrato; não inventar provas, preços ou resultados. **Aceite da integração:** estilo, conteúdo e comportamento atendem à spec; a autocrítica declara o que foi realmente inspecionado. Não usar junto com outro diretor visual no mesmo passo sem definir qual decisão cada um pode propor.

### 20. Prompt to UI

**Entrada:** specs e sistema visual existentes. **Aplicação:** avaliar a aplicação local como alternativa de geração, edição, versões e protótipo. **Saída comum:** telas e links exportados com vínculo à spec de origem.

**Adaptação:** seus prompts prescritivos de aparência e tela inicial de design system precisam ser compatibilizados com o pacote. **Aceite da integração:** a mesma revisão de tokens é usada nas telas e o fluxo exportado conserva os comportamentos especificados. Requer aplicação, banco e acesso a modelos; não é apenas uma skill de instrução.

## Contrato de execução dos adaptadores

Um adaptador é a passagem controlada entre nossos artefatos e uma ferramenta externa. Pode ser manual no primeiro piloto e automatizado posteriormente.

1. Selecionar projeto e função, registrar versão/commit e material licenciado usado.
2. Montar entrada apenas com o contexto, IDs, fontes e restrições pertinentes à tarefa.
3. Executar com as ferramentas disponíveis; registrar a entrada efetiva e os artefatos retornados sem credenciais.
4. Preservar a saída original e normalizar propostas, achados e evidências no formato comum.
5. Conferir cobertura, omissões e alterações de significado antes de atualizar specs.
6. Associar resultados a revisão, canal e estado; manter “não verificado” quando não houver execução ou observação suficiente.

Usar [o modelo de execução](templates/execucao-integracao.md). Não pressupor que todas as ferramentas tenham API, saída JSON ou formato idêntico de `DESIGN.md`. Confirmar o contrato da versão escolhida antes de escrever automação. Uma falha de dependência ou execução deve aparecer no registro; não pode produzir aprovação silenciosa.

## Regras de composição

- Um responsável pela proposta de jornada e um pela direção visual por alvo e revisão; especialistas podem sugerir mudanças identificadas.
- Regras confirmadas do produto, necessidades de acessibilidade e critérios da tarefa orientam a resolução de conflitos; sugestões estéticas não alteram fatos.
- Preservar a identidade solicitada e o sistema existente. Registrar incompatibilidades que precisem de decisão.
- Usar um contrato e IDs comuns. Documentos de ferramentas externas são fontes ou projeções desse contrato, com revisão identificada.
- Escolher um gerador no piloto: agente existente, Stitch, OpenStitch, OpenUI ou Prompt to UI. Comparar alternativas em execuções separadas com o mesmo briefing.
- Revisões independentes são úteis quando respondem a dúvidas diferentes; listas repetidas de checks não constituem evidências novas.
- Habilitar PWA, permissões, persistência e integrações somente conforme a tarefa e suporte verificado. Nenhum projeto pesquisado elimina a necessidade de especificar essas regras.

## Sequência de implementação proposta

| Fase | Trabalho concreto | Como conferir | Estado atual |
| --- | --- | --- | --- |
| F1 — Piloto por arquivos | Preencher um briefing real, fontes, jornada e specs usando nosso workflow; experimentar funções selecionadas por leitura/execução delimitada | Uma tarefa completa e uma recuperação relevante podem ser rastreadas; propostas e regras confirmadas estão distintas | A fazer |
| F2 — Contrato de dados | Converter os registros úteis do piloto em um formato estruturado, com IDs, revisões e estados de evidência | Detectar referência inexistente, critério sem ligação e evidência desatualizada em exemplos controlados | Proposto |
| F3 — Um executor visual | Escolher um gerador e implementar a passagem da spec e o retorno dos artefatos | Gerar/editar telas e detectar divergência entre a spec e a saída | Proposto |
| F4 — Verificação renderizada | Avaliar stitch2 ou verificações equivalentes para o formato escolhido, com mapeamento de critérios | Uma falha introduzida e sua correção aparecem nas evidências da revisão correta | Proposto |
| F5 — Comparação e usuários | Comparar com alternativas sob condições registradas e observar uso real conforme perguntas de pesquisa | Separar cobertura documental, conformidade técnica e resultados das tarefas | Proposto |

F2 depende do aprendizado de F1 para evitar um schema que apenas replique formulários extensos. F3 e F4 dependem do formato de saída escolhido. A escolha do ramo e da tarefa do primeiro piloto ainda precisa ser feita; marcenaria segue como exemplo ilustrativo, não como briefing de negócio confirmado.

O [plano de validação](plano-de-validacao.md) detalha o piloto, usando um caso fictício preparado para testar o procedimento. A execução com dados e usuários reais depende de um briefing de negócio próprio.

## Cobertura atual

Este documento define onde e como avaliar cada projeto. O mapeamento não instala dependências, não implementa adaptadores e não comprova funcionamento conjunto. Os achados e as hipóteses que motivam o plano estão em [achados-e-propostas.md](achados-e-propostas.md).

## Atualização de implementação — v0.2

Parte das propostas foi implementada em dois demonstradores: contratos estruturados, temas separados, painel de rastreabilidade, mudança controlada, testes e registro de evidências. O [relatório da evolução](melhorias-v2.md) detalha o escopo e as [evidências por execução](evidencias/README.md) registram os resultados. Isso não significa que os 20 projetos pesquisados foram integrados: as dependências efetivamente instaladas constam no `package.json`. Comparação independente A/B/C e avaliação com pessoas continuam pendentes.
