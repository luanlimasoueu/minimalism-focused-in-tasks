# Seleção de 20 projetos para o método

Consulta: 26/12/2026. Esta seleção amplia a [pesquisa inicial de 12 projetos](pesquisa-github.md).

## Critérios e limites

“Melhores” significa prioridade de estudo para este projeto: aderência às tarefas, jornadas e contexto de negócio; uso de referências e componentes; qualidade das orientações de texto; revisão com critérios e evidências; possibilidade de reutilização com licença livre. A ordem é uma avaliação editorial de utilidade, não um benchmark de qualidade das telas geradas.

A seleção contém 20 repositórios distintos com arquivo de licença consultado para o material indicado: 15 MIT, quatro Apache-2.0 e um CC0-1.0. No caso da Anthropic, a confirmação é específica da skill frontend-design. Licenças de terceiros e condições de execução continuam separadas.

Foram examinados READMEs, licenças e arquivos selecionados de instruções ou implementação. Nenhum projeto foi instalado, executado ou incorporado ao nosso código. Resultados, qualidade e custos não foram medidos. As fontes apontam para branches que podem mudar; é necessário fixar commits para um teste reproduzível.

## Ranking de prioridade

| Posição | Projeto | Uso principal no nosso objetivo | Licença do material examinado |
| --- | --- | --- | --- |
| 1 | [Impeccable](https://github.com/pbakaus/impeccable) | Contexto de produto, simplificação, texto, crítica e auditoria | Apache-2.0 |
| 2 | [Frontend Design Skill](https://github.com/Junaid-PK/frontend-design-skill) | Tarefa como ponto de partida; componentes e estados justificados | Apache-2.0 |
| 3 | [Design Agent Skills](https://github.com/vdigitaldesign/design-agent-skills) | Fontes, decisões, contratos, aceite e verificação da implementação | MIT |
| 4 | [Intent](https://github.com/ghaida/intent) | Estratégia, jornadas, escrita, avaliação, adaptação e medição | CC0-1.0 |
| 5 | [BMad Method](https://github.com/bmad-code-org/BMAD-METHOD) | Descoberta e contratos de experiência, marca e design | MIT |
| 6 | [Design Skills — cuellarfr](https://github.com/cuellarfr/design-skills) | Pesquisa, JTBD, jornadas, escrita e crítica | MIT |
| 7 | [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Recomendações de padrões e estilo por segmento | MIT |
| 8 | [stitch2](https://github.com/ifokeev/stitch2) | Canvas, estados, consistência e verificações renderizadas | MIT |
| 9 | [UX Design Skills — João Monteiro](https://github.com/JoaoMonteiro100/ux-design-skills) | Personas fundamentadas e preparação de testes com usuários | MIT |
| 10 | [Taste Skill](https://github.com/Leonxlnx/taste-skill) | Direção visual pelo briefing, escrita e revisão no navegador | MIT |
| 11 | [Tasteful UI](https://github.com/DonkeyKing01/tasteful-ui-skill) | Tarefa, conteúdo real, comparação de alternativas e interação | MIT |
| 12 | [Stitch Design Skills](https://github.com/google-labs-code/stitch-skills) | Execução de telas por texto e imagem com design system | Apache-2.0 |
| 13 | [Design System Extractor](https://github.com/KunalKumarkkr01/design-system-extractor) | Medição de estilos e componentes de referências em navegador | MIT |
| 14 | [OpenStitch](https://github.com/heldernoid/openstitch) | Aplicação local para gerar e verificar protótipos interativos | MIT |
| 15 | [OpenUI — scalewithalap](https://github.com/scalewithalap/openui) | Canvas, referências, tokens, temas e geração de telas | MIT |
| 16 | [Microsoft Skills](https://github.com/microsoft/skills) | Revisão de tarefa, design system e qualidade da interface | MIT na raiz |
| 17 | [Frontend Design Audit](https://github.com/mistyhx/frontend-design-audit) | Auditoria heurística, severidade e correções | MIT |
| 18 | [UI Audit Skill](https://github.com/scottkw/ui-audit-skill) | Relatórios de diagnóstico, redesign e regressão | MIT |
| 19 | [Anthropic frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) | Contexto, direção visual, escrita e autocrítica | Apache-2.0 para essa skill |
| 20 | [Prompt to UI](https://github.com/sanyambassi/prompt-to-ui) | Aplicação local com telas, referências, versões e protótipos | MIT |

As posições inferiores podem ser mais úteis para uma parte específica, como construir a aplicação de geração. A ordem prioriza nosso método, não tamanho do repositório ou popularidade.

## Novos achados: evidências e limites

### Design Agent Skills

O README separa observado, proposto, aprovado, implementado e verificado. A skill [write-design-contract](https://github.com/vdigitaldesign/design-agent-skills/blob/main/packages/codex/skills/write-design-contract/SKILL.md) liga requisitos às fontes e escreve procedimentos de aceite. A skill [verify-design-implementation](https://github.com/vdigitaldesign/design-agent-skills/blob/main/packages/codex/skills/verify-design-implementation/SKILL.md) pede evidências observáveis por caminho, estado, viewport e método de entrada, e registra lacunas e condições não testadas.

É uma sobreposição forte com a rastreabilidade proposta. A documentação também relata limitações de evidência em parte do fluxo para Claude Code. A análise não confirma sua eficácia em execução. [Licença MIT](https://github.com/vdigitaldesign/design-agent-skills/blob/main/LICENSE).

### Intent

O [README](https://github.com/ghaida/intent/blob/main/README.md) reúne estratégia, pesquisa, fluxos, wireframes, texto, acessibilidade, resiliência e medição. A skill [journey](https://github.com/ghaida/intent/blob/main/skills/journey/SKILL.md) organiza tarefas, decisões, continuidade entre canais e recuperação, vinculando a proposta a pesquisa disponível e decisões registradas.

É uma sobreposição forte com a organização do processo. Não foi comprovado, nesta inspeção, um formato único que obrigue a cadeia inteira por elemento. As recomendações dependem dos dados fornecidos. [CC0-1.0](https://github.com/ghaida/intent/blob/main/LICENSE).

### Design Skills — cuellarfr

O [README](https://github.com/cuellarfr/design-skills/blob/main/README.md) cobre pesquisa, crítica, acessibilidade, jornadas, sistemas, estratégia, interação e escrita. A skill [journey-mapping](https://github.com/cuellarfr/design-skills/blob/main/skills/journey-mapping/SKILL.md) diferencia evidências de suposições e traz estruturas e templates de mapas.

É uma biblioteca de método, não comprovação de comportamento de um gerador. Metas ou quantidades sugeridas nas instruções precisam ser adequadas à pesquisa e ao domínio. [Licença MIT](https://github.com/cuellarfr/design-skills/blob/main/LICENSE).

### UX Design Skills — João Monteiro

Foram consultados README, [persona-builder](https://github.com/JoaoMonteiro100/ux-design-skills/blob/main/skills/persona-builder/SKILL.md) e [ux-usability-study](https://github.com/JoaoMonteiro100/ux-design-skills/blob/main/skills/ux-usability-study/SKILL.md). As personas devem ser baseadas em dados ou marcadas como provisórias. O estudo define perguntas, tarefas, métricas, observações e achados ligados aos participantes.

Ajuda a separar revisão por IA de evidência obtida com pessoas reais. Os testes de skills alegados no README não foram reproduzidos. [Licença MIT](https://github.com/JoaoMonteiro100/ux-design-skills/blob/main/LICENSE).

### Taste Skill

Foram consultados README, [skill principal](https://github.com/Leonxlnx/taste-skill/blob/main/skills/taste-skill/SKILL.md) e [taste-copywriting](https://github.com/Leonxlnx/taste-skill/blob/main/skills/taste-copywriting/SKILL.md). Há direção visual conforme briefing, tratamento específico de dashboards, revisão no navegador e instruções para preservar fatos e clareza.

É útil à execução visual e ao texto. A geração de referências e os checks não foram executados; o cumprimento da jornada precisa ser verificado separadamente. [Licença MIT](https://github.com/Leonxlnx/taste-skill/blob/main/LICENSE).

### Tasteful UI

Foram consultados README e [tasteful-ui/SKILL.md](https://github.com/DonkeyKing01/tasteful-ui-skill/blob/master/tasteful-ui/SKILL.md). A orientação começa pela tarefa e pelo que já funciona, compara conteúdo e estados equivalentes, percorre a ação principal e exige registrar o que melhorou e o que ficou mais difícil.

É uma referência compacta de revisão contextual. Exemplos selecionados pelo autor não estabelecem superioridade geral. Sua branch padrão consultada é `master`. [Licença MIT](https://github.com/DonkeyKing01/tasteful-ui-skill/blob/master/LICENSE).

### Design System Extractor

Foram consultados README e [skill](https://github.com/KunalKumarkkr01/design-system-extractor/blob/main/skills/design-system-extractor/SKILL.md). Usa Chrome DevTools MCP para ler estilos computados e variáveis, capturar screenshots e documentar componentes, estados e responsividade.

Pode reduzir suposições sobre aparência das referências. Não descobre as regras de negócio ou comprova a adequação de sua jornada. Requer navegador e MCP; a licença da ferramenta não concede direitos sobre materiais extraídos de outros sites. [Licença MIT](https://github.com/KunalKumarkkr01/design-system-extractor/blob/main/LICENSE).

### OpenStitch

Foram consultados README, estrutura do backend e [eyes.py](https://github.com/heldernoid/openstitch/blob/main/backend/src/agent/eyes.py). O código contém uso de navegador para capturas e execução de interações; o README descreve geração de direções, telas, revisão e exportação de protótipos.

É candidato à camada de aplicação. O próprio README limita a entrega a protótipos, com dados transitórios na página e uso individual. Nenhum resultado ou suporte de modelo foi testado nesta pesquisa. [Licença MIT](https://github.com/heldernoid/openstitch/blob/main/LICENSE).

### OpenUI — scalewithalap

Foram consultados README, diretórios de geração e [rota de workflow](https://github.com/scalewithalap/openui/blob/main/app/api/generate/workflow/route.ts). Há referências por imagem, tokens, temas e código de geração de páginas complementares via modelo.

É candidato à aplicação e ao gerenciamento visual das telas. Recursos declarados de contraste ou acessibilidade não comprovam acessibilidade da saída. Armazenamento local não significa inferência local quando um provedor externo é utilizado. [Licença MIT](https://github.com/scalewithalap/openui/blob/main/LICENSE).

### Prompt to UI

Foram consultados README, diretório de prompts e [design-quality-guide.ts](https://github.com/sanyambassi/prompt-to-ui/blob/main/src/lib/prompts/design-quality-guide.ts). Documenta aplicação local, telas conectadas, versões e exportação. O prompt orienta tokens e geração de uma tela de design system antes das telas do produto.

É uma referência de implementação do gerador. Suas prescrições estéticas podem conflitar com o estilo ou tarefa pretendidos. Exige integração com modelos; alegações de qualidade não foram testadas. [Licença MIT](https://github.com/sanyambassi/prompt-to-ui/blob/main/LICENSE).

As evidências detalhadas dos outros dez selecionados estão na [pesquisa inicial](pesquisa-github.md) e suas licenças, no [registro de licenças](licencas.md).

## Projetos anteriores fora da seleção de licenças confirmadas

**Vercel Agent Skills:** permanece como referência útil; a conferência anterior encontrou MIT declarada no README, sem arquivo de licença nas pastas examinadas. **UX Pilot MCP:** permanece como integração de serviço hospedado, com licença livre não confirmada para o repositório. Isso não é um julgamento de qualidade funcional.

## O que a pesquisa muda no diferencial

Design por tarefa, simplificação, escrita e auditoria já estão presentes em vários projetos. Os novos achados também cobrem contratos, rastreabilidade de fontes, critérios de aceite, evidências e estados não testados. A cadeia proposta tem precedentes substanciais.

Podemos manter **minimalismo centrado em tarefas explícito e verificável** como foco do produto. Não há base nesta pesquisa para apresentá-lo como exclusividade ou vantagem demonstrada. O trabalho necessário é implementar a ligação completa, mantê-la durante mudanças e comparar sua utilidade com alternativas.

Uma combinação inicial a avaliar é: análise e simplificação com Impeccable ou Frontend Design Skill; contratos com Design Agent Skills; jornada com Intent; referências visuais por medição; inspeção renderizada com stitch2; validação com usuários preparada por UX Design Skills. Isso é uma hipótese de composição, não uma integração já pronta.

## Verificação da cadeia proposta

O procedimento e um exemplo de registro estão em [verificacao-rastreabilidade.md](verificacao-rastreabilidade.md). A verificação precisa distinguir a existência do vínculo documental, sua fidelidade à implementação e a utilidade observada com usuários.

## Aplicação dos achados

O [plano de integração](integracoes-workflow.md) descreve como cada um dos 20 projetos pode contribuir no nosso workflow, com entradas, saídas, adaptações e condições de avaliação. A [consolidação de achados e propostas](achados-e-propostas.md) separa precedentes observados, decisões de direção e hipóteses de implementação.
