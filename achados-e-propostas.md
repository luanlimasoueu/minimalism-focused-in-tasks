# Achados, decisões e propostas

Consolidação da pesquisa em 26/12/2026. As fontes estão na [pesquisa inicial](pesquisa-github.md) e na [seleção de 20 projetos](top-20-projetos.md). A avaliação foi documental e estática; nenhum resultado de execução ou teste com usuários foi obtido.

## O que foi encontrado

| ID | Achado | Evidência consultada | Consequência para o projeto |
| --- | --- | --- | --- |
| ACH-01 | Design por tarefa, simplificação e escrita clara já são orientações explícitas em projetos públicos | [Frontend Design Skill](https://github.com/Junaid-PK/frontend-design-skill/blob/main/frontend-design/SKILL.md); [Impeccable — distill](https://github.com/pbakaus/impeccable/blob/main/skill/reference/distill.md) e [clarify](https://github.com/pbakaus/impeccable/blob/main/skill/reference/clarify.md) | O princípio central tem precedentes e precisa ser aplicado e avaliado no nosso contexto |
| ACH-02 | Já existem contratos com fontes, critérios de aceite e verificação da implementação | [Design Agent Skills — contrato](https://github.com/vdigitaldesign/design-agent-skills/blob/main/packages/codex/skills/write-design-contract/SKILL.md) e [verificação](https://github.com/vdigitaldesign/design-agent-skills/blob/main/packages/codex/skills/verify-design-implementation/SKILL.md) | Não apresentar a cadeia de rastreabilidade como exclusividade |
| ACH-03 | Há métodos amplos para pesquisa, jornadas, estados e adaptações | [Intent](https://github.com/ghaida/intent); [BMad — UX](https://github.com/bmad-code-org/BMAD-METHOD/blob/main/skills/method/bmad-agent-ux-designer/SKILL.md); [Design Skills](https://github.com/cuellarfr/design-skills) | Usar disciplinas específicas, com contexto compartilhado, em vez de criar todo o método do zero |
| ACH-04 | Há recomendação de design por segmento apoiada em catálogo e regras estruturadas | [UI UX Pro Max — regras](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/src/ui-ux-pro-max/data/ui-reasoning.csv) e scripts examinados | A recomendação pode acelerar exploração, mas ramo não determina sozinho tarefa ou estilo |
| ACH-05 | Existem geração e revisão de telas com navegador, canvas, versões e checks | [stitch2](https://github.com/ifokeev/stitch2); [OpenStitch — eyes.py](https://github.com/heldernoid/openstitch/blob/main/backend/src/agent/eyes.py) | Há candidatos à execução visual; check técnico não comprova usabilidade da jornada |
| ACH-06 | Referências podem ser medidas em navegador e descritas em tokens e componentes | [Design System Extractor](https://github.com/KunalKumarkkr01/design-system-extractor/blob/main/skills/design-system-extractor/SKILL.md) | Separar fatos visuais observados das decisões do produto |
| ACH-07 | Há aplicações abertas para geração e edição de múltiplas telas | [OpenUI](https://github.com/scalewithalap/openui); [Prompt to UI](https://github.com/sanyambassi/prompt-to-ui); [OpenStitch](https://github.com/heldernoid/openstitch) | Uma aplicação própria pode reutilizar ideias ou componentes licenciados, após avaliação técnica |
| ACH-08 | Há materiais para personas fundamentadas e estudos com tarefas, métricas e evidências reais | [UX Design Skills — estudo](https://github.com/JoaoMonteiro100/ux-design-skills/blob/main/skills/ux-usability-study/SKILL.md) | Separar parecer de IA, inspeção técnica e observação de pessoas |
| ACH-09 | Algumas instruções externas impõem quantidades, estilos ou metas gerais que não servem a todo contexto | Exemplos examinados em Microsoft Skills, UI UX Pro Max, Impeccable e Frontend Design Audit, descritos na pesquisa | Adaptar regras ao objetivo e registrar discordâncias; não importar instruções integralmente sem revisão |
| ACH-10 | Licença livre do material não garante custo zero ou liberdade sobre serviço, modelo e assets | [Registro das licenças e escopos](licencas.md) | Controlar origem e versão por material; avaliar dependências no projeto selecionado |

## Decisões de documentação e direção

Estas decisões descrevem o método documentado neste repositório. Não representam adoção de ferramentas externas.

- **DEC-01 — Contexto orienta a experiência:** receber negócio, pessoas, tarefa, estilo e canais; hipóteses ficam identificadas.
- **DEC-02 — Minimalismo tem função:** cada elemento precisa apoiar compreensão, decisão, ação ou recuperação. Texto segue o mesmo critério, sem quantidade universal de palavras.
- **DEC-03 — Rastreabilidade tem evidência:** distinguir proposta, regra confirmada, implementação e verificação; ausência de observação permanece explícita.
- **DEC-04 — Diferencial é posicionamento a validar:** a pesquisa mostra sobreposição substancial; exclusividade e superioridade não foram demonstradas.
- **DEC-05 — Workflow comum:** artefatos externos devem ser associados às tarefas, fontes, critérios e revisões do nosso método.
- **DEC-06 — Uso seletivo:** os 20 projetos são um catálogo de candidatos com funções mapeadas. A composição depende da tarefa e do estágio do produto.

## Propostas para implementação

| ID | Proposta | Achados que a motivam | Resultado esperado a verificar | Estado |
| --- | --- | --- | --- | --- |
| PROP-01 | Executar piloto manual por arquivos com tarefa e conteúdo reais | ACH-01, ACH-02, ACH-03 | Completar o fluxo e identificar lacunas reais do contrato | Não executado |
| PROP-02 | Definir adaptadores com entrada, saída original, normalização e registro de execução | ACH-02, ACH-05, ACH-07 | Preservar significado e origem ao trocar ferramenta | Documentado; não implementado |
| PROP-03 | Estruturar a rastreabilidade depois do piloto | ACH-02 | Detectar ligações ausentes e evidências de revisões anteriores | Não implementado |
| PROP-04 | Separar direção visual, geração, revisão técnica e avaliação de uso | ACH-01, ACH-05, ACH-08, ACH-09 | Saber quais conclusões cada avaliação sustenta | Regra documentada; não avaliada em execução |
| PROP-05 | Usar extração medida e pesquisa atual conforme a pergunta | ACH-04, ACH-06 | Reduzir suposições e manter fontes pertinentes | Protocolo documentado; sem piloto |
| PROP-06 | Comparar um gerador por execução com o mesmo briefing e critérios | ACH-05, ACH-07 | Identificar contribuição e custo de cada alternativa | Não executado |
| PROP-07 | Validar compreensão e conclusão com pessoas representativas | ACH-08 | Obter evidências de uso em vez de inferir eficácia pelo visual | Não executado |

O [plano de integração](integracoes-workflow.md) detalha os 20 candidatos e a sequência F1–F5. O [modelo de execução](templates/execucao-integracao.md) registra o teste de cada candidato.

O [plano de validação](plano-de-validacao.md) operacionaliza PROP-01, PROP-06 e PROP-07. Há um [briefing fictício de marcenaria](pilotos/marcenaria/brief.md) e um [modelo de relatório](templates/relatorio-piloto.md) preparados. Isso não altera o estado de execução das propostas: gerações, comparação e sessões ainda não ocorreram.

## O que poderá sustentar um diferencial

O foco proposto é manter a ligação entre **pessoa, tarefa, tela, elemento, justificativa, fonte, critério e evidência** ao produzir e alterar a experiência.

Precisamos verificar se essa ligação reduz lacunas, permite localizar e corrigir decisões com menos esforço e preserva a tarefa ao mudar estilo ou ramo. Para alegar vantagem, comparar com alternativas pertinentes sob condições conhecidas e avaliar resultados de uso quando a alegação envolver usuários.

Nenhum desses resultados foi demonstrado até agora. O método de verificação está em [verificacao-rastreabilidade.md](verificacao-rastreabilidade.md).

## Questões ainda abertas

| Questão | O que já pode avançar | O que depende da resposta |
| --- | --- | --- |
| Qual negócio e tarefa serão usados no piloto? | Modelos e protocolo comum | Conteúdo real, regras, jornada e critérios específicos |
| Quais canais são necessários? | Separação entre web mobile, PWA e nativo | Escopo das telas, estados e checagens por plataforma |
| Qual formato de entrega visual será usado? | Specs e registros por tarefa | Escolha do executor e do verificador compatível |
| Quais ferramentas e modelos estarão disponíveis? | Comparação documental | Instalação, custo, suporte e teste dos adaptadores |
| Haverá pesquisa ou usuários disponíveis? | Personas e necessidades provisórias identificadas | Conclusões sobre necessidades observadas e eficácia em uso |

Nenhuma das questões exige interromper tarefas documentais independentes. Marcenaria e supermercado permanecem exemplos ilustrativos enquanto não houver um briefing específico confirmado.

## Atualização de implementação — v0.2

Parte das propostas foi implementada em dois demonstradores: contratos estruturados, temas separados, painel de rastreabilidade, mudança controlada, testes e registro de evidências. O [relatório da evolução](melhorias-v2.md) detalha o escopo e as [evidências por execução](evidencias/README.md) registram os resultados. Isso não significa que os 20 projetos pesquisados foram integrados: as dependências efetivamente instaladas constam no `package.json`. Comparação independente A/B/C e avaliação com pessoas continuam pendentes.

## Avaliação da entrega e nova prioridade

O responsável considerou o tempo de processamento alto para telas percebidas como padrão. A [revisão de direção](revisao-de-direcao.md) registra esse retorno, o diagnóstico e critérios para uma primeira entrega visual mais rápida e específica do negócio. O painel permanece como apoio opcional. Os testes aprovados não substituem essa avaliação da experiência, e não há medição que permita quantificar a demora ou alegar ganho de produtividade.
