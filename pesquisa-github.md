# Pesquisa de projetos de UI/UX com IA no GitHub

Data de consulta: 26/12/2026.

Esta é a pesquisa inicial. A ampliação está em [seleção de 20 projetos](top-20-projetos.md), com novos achados e revisão do posicionamento do diferencial.

## Resultado

Foram examinados **12 repositórios distintos**. Há projetos que já começam pela tarefa e pelo público, tratam referências e identidade visual, reduzem ruído e texto e exigem revisão. Portanto, tornar o minimalismo centrado em tarefas explícito e verificável tem precedentes próximos e não deve ser apresentado como uma ideia exclusiva.

Os mais próximos em instruções de design são **Junaid-PK/frontend-design-skill**, **pbakaus/impeccable** e o agente de UX de **BMAD-METHOD**. **UI UX Pro Max** se destaca na recomendação por segmento; **stitch2**, nas verificações de interfaces renderizadas. Essa classificação é uma avaliação de aderência ao nosso objetivo, baseada nos arquivos consultados.

Ainda faz sentido construir o projeto como uma composição desses recursos com rastreabilidade por tarefa. Para demonstrar diferenciação, será necessário implementar e comparar os resultados.

## Escopo e método

A pesquisa começou por buscas na web e prosseguiu pela leitura dos READMEs dos 12 projetos via conector GitHub. Também foram consultados arquivos de instruções, referências, formatos de relatório, diretórios e scripts dos projetos pertinentes. Os links abaixo indicam as evidências específicas.

Foram avaliados:

- Contexto de negócio, público e tarefa como entrada.
- Referências visuais e direção de estilo.
- Jornadas, estados e seleção de componentes.
- Minimalismo, revelação progressiva e tratamento de texto.
- Pesquisa ou base de conhecimento utilizada.
- Critérios de revisão e evidências de verificação.
- Adaptação a web e mobile e dependências de serviços.

**Limites:** análise documental e inspeção estática de arquivos selecionados. Não houve instalação, execução, teste comparativo de geração nem teste com usuários. Uma instrução para verificar não prova que a verificação ocorreu. “Não confirmado” significa ausência de confirmação nos materiais examinados. Arquivos em `main` podem mudar depois desta consulta; esta pesquisa não é um snapshot fixado por commit. Projetos relacionados e derivados são identificados, sem tratá-los como tecnologias independentes.

## Comparação dos 12 projetos

| # | Projeto | Aderência principal | Limite para a nossa proposta |
| --- | --- | --- | --- |
| 1 | [Frontend Design Skill](https://github.com/Junaid-PK/frontend-design-skill) | Tarefa, componentes, texto, estados e auditoria | Não confirmado registro completo de fontes e evidências por tarefa |
| 2 | [Impeccable](https://github.com/pbakaus/impeccable) | Contexto de produto, simplificação, escrita e revisão | Detector técnico não comprova conclusão da tarefa |
| 3 | [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Segmento, estilo e sistema visual por consulta estruturada | Recomendações do catálogo precisam de avaliação contextual |
| 4 | [BMad Method](https://github.com/bmad-code-org/BMAD-METHOD) | Descoberta, contratos de UX, referências e auditoria | Método amplo; minimalismo depende das regras aplicadas |
| 5 | [stitch2](https://github.com/ifokeev/stitch2) | Canvas, versões, componentes e checagens renderizadas | Conformidade visual não confirma adequação da jornada |
| 6 | [Stitch Design Skills](https://github.com/google-labs-code/stitch-skills) | Referência ou texto para telas com design system | Depende do Stitch; requer critérios adicionais por tarefa |
| 7 | [UI Audit Skill](https://github.com/scottkw/ui-audit-skill) | Diagnóstico, redesign e nova verificação documentada | Parte de interface existente e combina outras skills |
| 8 | [Frontend Design Audit](https://github.com/mistyhx/frontend-design-audit) | Auditoria heurística com severidade e correções | Foco em avaliar interfaces existentes |
| 9 | [Microsoft Skills](https://github.com/microsoft/skills) | Revisão ligada à tarefa e ao design system | Algumas regras quantitativas precisam de adaptação |
| 10 | [Vercel Agent Skills](https://github.com/vercel-labs/agent-skills) | Regras de interface e achados por arquivo e linha | Não define a jornada do negócio |
| 11 | [Anthropic Skills](https://github.com/anthropics/skills) | Direção visual pelo contexto, escrita e autocrítica | Foco maior em design e execução do frontend |
| 12 | [UX Pilot MCP](https://github.com/uxpilot-ai/uxpilot-mcp) | Integração de geração, fluxos, design systems e revisão | Repositório documenta serviço hospedado; servidor não está aberto ali |

## Evidências e análise por projeto

### 1. Junaid-PK/frontend-design-skill

**Inspecionado:** README e [frontend-design/SKILL.md](https://github.com/Junaid-PK/frontend-design-skill/blob/main/frontend-design/SKILL.md).

Começa perguntando quem usa a tela, o que precisa realizar, a ação principal, o conhecimento necessário e o que pode ser removido. Escolhe componentes pela informação e tarefa, trata textos como orientação, prevê estados e exige contrato de design, inspeção desktop/mobile e auditoria final.

**Proximidade:** muito alta com o núcleo conceitual. **Limite:** nos arquivos examinados, não confirmei pesquisa web atual com registro de fontes nem uma cadeia completa de critérios e evidências por tarefa. **Aproveitamento:** estrutura de análise e revisão; adaptar prescrições visuais ao contexto.

### 2. pbakaus/impeccable

**Inspecionado:** README, arquivo principal da skill e referências [shape](https://github.com/pbakaus/impeccable/blob/main/skill/reference/shape.md), [distill](https://github.com/pbakaus/impeccable/blob/main/skill/reference/distill.md), [clarify](https://github.com/pbakaus/impeccable/blob/main/skill/reference/clarify.md) e [critique-rubric](https://github.com/pbakaus/impeccable/blob/main/skill/reference/critique-rubric.md).

Combina público e tarefa, contexto de produto, remoção de complexidade, escrita clara e revisão por heurísticas. O README descreve detector determinístico e integração com CI. Há orientação nativa, com limitações das ferramentas web.

**Proximidade:** muito alta; simplificação explícita e revisão já existem. **Limite:** nem detector nem personas simuladas demonstram usabilidade real. Algumas regras de simplificação são prescritivas. **Aproveitamento:** separar descoberta, simplificação, escrita e auditoria; avaliar criticamente limites fixos.

### 3. nextlevelbuilder/ui-ux-pro-max-skill

**Inspecionado:** README, [ui-reasoning.csv](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/src/ui-ux-pro-max/data/ui-reasoning.csv), [search.py](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/src/ui-ux-pro-max/scripts/search.py) e partes de [design_system.py](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/src/ui-ux-pro-max/scripts/design_system.py).

Usa busca em dados estruturados e regras por categoria para recomendar padrões, estilo, cores e tipografia. Persiste sistema global e variações por página. Há suporte a diferentes stacks.

**Proximidade:** alta para ramo e estilo. **Limite:** o catálogo contém prescrições amplas de aparência e movimento por segmento. Isso exige revisão conforme tarefa e público; busca local não equivale a pesquisa web atual. **Aproveitamento:** recomendação estruturada como apoio, com justificativa e possibilidade de rejeitar o resultado.

### 4. bmad-code-org/BMAD-METHOD

**Inspecionado:** README, [agente de UX](https://github.com/bmad-code-org/BMAD-METHOD/blob/main/skills/method/bmad-agent-ux-designer/SKILL.md), diretório de referências e [especificação de DESIGN.md](https://github.com/bmad-code-org/BMAD-METHOD/blob/main/skills/method/bmad-agent-ux-designer/references/design-md-spec.md).

O agente conduz descoberta e direção visual, examina screenshots e organiza contratos `DESIGN.md`, `EXPERIENCE.md` e `BRAND.md`. Prevê fluxos, estados, auditoria e passagem de contexto a ferramentas externas.

**Proximidade:** alta com o processo completo. **Limite:** esta inspeção não percorreu todos os templates e não confirmou um registro por elemento idêntico ao nosso. **Aproveitamento:** separar contratos de aparência e experiência e preservar decisões entre etapas. O método é mais amplo que o escopo deste projeto.

### 5. ifokeev/stitch2

**Inspecionado:** README, package.json, diretório de skills, [skill principal](https://github.com/ifokeev/stitch2/blob/main/skills/stitch2/SKILL.md) e [stitch2-copy/SKILL.md](https://github.com/ifokeev/stitch2/blob/main/skills/stitch2-copy/SKILL.md).

Descreve canvas e versões sobre `DESIGN.md`, checagens com Playwright e comparação de componentes. O fluxo exige inventário, hierarquia pela tarefa, estados e revisão renderizada. A skill de texto define público, resultado, vocabulário e revisão das strings.

**Proximidade:** alta para revisão visual verificável e texto. **Limite:** não comprovada a execução das checagens; layout correto não demonstra jornada adequada. **Aproveitamento:** associar evidências renderizadas e consistência às specs por tarefa.

### 6. google-labs-code/stitch-skills

**Inspecionado:** README, estrutura de plugins e [generate-design/SKILL.md](https://github.com/google-labs-code/stitch-skills/blob/main/plugins/stitch-design/skills/generate-design/SKILL.md).

Define geração a partir de texto e imagens, edições e variantes. Separa tema e tokens da estrutura e intenção da página. Prevê contexto de design system e geração para web/mobile.

**Proximidade:** alta na passagem de referência e intenção para telas. **Limite:** requer Stitch MCP e não confirmei um contrato obrigatório de minimalismo verificável por tarefa. **Aproveitamento:** camada de execução da spec. A estrutura sugerida de header, hero e footer precisa ser adaptada para telas operacionais.

### 7. scottkw/ui-audit-skill

**Inspecionado:** README e [skills/ui-audit/SKILL.md](https://github.com/scottkw/ui-audit-skill/blob/main/skills/ui-audit/SKILL.md).

Orquestra diagnóstico, redesign e verificação. Relatórios registram regra, arquivo, linha, severidade e comparação antes/depois, com regressões e resultado. Combina UI UX Pro Max e frontend-design; o README descreve CLI Go com uso de API.

**Proximidade:** alta com revisão persistente e verificável. **Limite:** não é tecnologia independente das skills que coordena nem uma descoberta completa de negócio. O resultado PASS é uma conclusão da auditoria prevista, não teste com usuários. **Aproveitamento:** relatórios de regressão e histórico de revisão, preservando evidências reais.

### 8. mistyhx/frontend-design-audit

**Inspecionado:** README e [.claude/skills/frontend-design-audit/SKILL.md](https://github.com/mistyhx/frontend-design-audit/blob/main/.claude/skills/frontend-design-audit/SKILL.md).

Analisa código ou URL usando 15 princípios, incluindo minimalismo, estados, controle, consistência e recuperação. Registra problemas, severidade, impacto e correções, com revisão posterior. A própria skill limita conclusões sobre comportamento dinâmico quando só há HTML/CSS servido.

**Proximidade:** alta para auditoria contextual. **Limite:** orienta buscar mais problemas quando há poucos achados; isso pode incentivar conclusões sem evidência se aplicado mecanicamente. **Aproveitamento:** manter vínculo entre achado e princípio, sem estabelecer quantidade mínima de problemas.

### 9. microsoft/skills — frontend-design-review

**Inspecionado:** README, [SKILL.md](https://github.com/microsoft/skills/blob/main/.github/skills/frontend-design-review/SKILL.md) e [review-output-format.md](https://github.com/microsoft/skills/blob/main/.github/skills/frontend-design-review/references/review-output-format.md).

A revisão começa pela tarefa e pelos padrões do sistema. Combina criação e avaliação com pilares de qualidade e saída Pass/Needs Work/Blocked. Inclui componentes, tokens, variantes e estados.

**Proximidade:** alta para revisão explícita ligada à tarefa. **Limite:** inclui metas gerais de número de interações e ações primárias; não são critérios universais adequados a todo domínio. **Aproveitamento:** formato de relatório com contexto e tarefa, substituindo tetos rígidos por critérios justificados. Reconhece influência do frontend-design da Anthropic.

### 10. vercel-labs/agent-skills — web-design-guidelines

**Inspecionado:** README, [SKILL.md](https://github.com/vercel-labs/agent-skills/blob/main/skills/web-design-guidelines/SKILL.md) e [regras incluídas](https://github.com/vercel-labs/agent-skills/blob/main/skills/web-design-guidelines/references/command.md).

Revisa acessibilidade, formulários, foco, conteúdo, navegação, toque, layout e outros aspectos da interface. As regras são um snapshot incluído na skill, com origem e hash; achados apontam arquivo e linha.

**Proximidade:** parcial, útil à implementação. **Limite:** não descobre a jornada nem comprova valor de cada elemento. Não pesquisa regras atuais na web a cada revisão. **Aproveitamento:** verificações técnicas rastreáveis e controle de versão das regras.

### 11. anthropics/skills — frontend-design

**Inspecionado:** README e [skills/frontend-design/SKILL.md](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md).

Relaciona escolhas visuais ao assunto, setor, público e tarefa. Pede plano de tokens, avaliação contra o briefing, implementação e autocrítica. Também trata escrita clara, vocabulário consistente, erros e remoção de decoração sem propósito.

**Proximidade:** alta na transformação de contexto em direção visual, com parte do nosso cuidado com texto. **Limite:** não confirmei rastreabilidade por tarefa com evidências em formato estruturado. **Aproveitamento:** plano compacto antes da implementação e revisão de conteúdo. Parte dos outros projetos reconhece influência desta skill.

### 12. uxpilot-ai/uxpilot-mcp

**Inspecionado:** [README e tabela de ferramentas](https://github.com/uxpilot-ai/uxpilot-mcp/blob/main/README.md).

Documenta integração para criar telas e fluxos, importar design system, revisar por UX e persona, versionar e produzir protótipos. O README declara explicitamente que o servidor é hospedado pelo UX Pilot e seu código não está neste repositório. Há conta, limites e créditos conforme operação/plano.

**Proximidade:** alta como integração de geração e revisão. **Limite:** documentação pública não significa motor aberto, execução local ou uso ilimitado gratuito. **Aproveitamento:** possível executor externo das specs; seria necessário testar a ferramenta e a cobertura real das revisões.

## Implicações para o diferencial

Há sobreposição concreta com nosso método, incluindo análise da tarefa, remoção de elementos, redução de texto, avaliação de estados e relatórios. A oportunidade é entregar uma composição consistente e provar seu resultado em um contexto definido.

Uma direção a implementar e comparar é manter o vínculo **pessoa → tarefa → etapa → tela → elemento → justificativa → fonte → critério → evidência**. Esse vínculo pode ajudar a revisar mudanças de estilo ou de segmento sem perder o objetivo de cada tela. A pesquisa não demonstrou exclusividade dessa combinação.

Pontos de execução a testar:

- Coerência do registro entre jornada, spec e tela implementada.
- Adequação das recomendações de segmento às tarefas e pessoas reais.
- Pesquisa atual com fontes pertinentes e versões identificadas.
- Qualidade dos textos e descoberta das opções secundárias.
- Distinção entre resultado especificado, inspeção técnica e teste com usuários.
- Cobertura dos canais e dos estados relevantes, incluindo PWA quando aplicável.

## Próximo teste comparativo sugerido

Usar o mesmo briefing de marcenaria, público, conteúdo, referências e canais no nosso método e em alternativas selecionadas. Fixar versões, ferramentas, modelos e condições de execução para permitir comparação.

Avaliar conclusão das tarefas, entendimento da próxima ação, campos solicitados sem finalidade clara, redundância de texto, recuperação de erros e cobertura dos estados. Contar componentes ou palavras pode apoiar inspeção, mas não define qualidade por si só.

Registrar resultados técnicos e observações com usuários separadamente. Somente após esse teste haverá base para afirmar vantagem sobre as alternativas.

## Recomendações de aproveitamento

A conferência das licenças, seus alcances e as fontes estão em [Licenças dos projetos pesquisados](licencas.md).

| Necessidade | Projetos a estudar primeiro |
| --- | --- |
| Núcleo de design por tarefa | Frontend Design Skill e Impeccable |
| Descoberta e contratos de UX | BMad Method |
| Recomendação por segmento | UI UX Pro Max |
| Checagens renderizadas e consistência | stitch2 |
| Relatórios e regressão | UI Audit Skill, Microsoft Skills e Frontend Design Audit |
| Geração integrada de telas | Stitch Design Skills ou UX Pilot MCP |
| Regras técnicas e direção visual | Vercel Agent Skills e Anthropic Skills |

Não é necessário instalar todos. Há sobreposição, dependências e prescrições conflitantes. Qualquer adoção deve selecionar recursos, conferir licença e versão e testar a contribuição ao método.
