# Revisão de direção: tempo de entrega e adequação ao negócio

Registro de 26/12/2026, após a entrega dos demonstradores v0.2.

## Avaliação recebida

O responsável pelo projeto avaliou que o processamento demorou muito para entregar telas consideradas padrão. Esse retorno indica uma diferença entre o esforço investido e o valor percebido na entrega visual.

É uma avaliação qualitativa desta entrega. Não foram medidos tempo de processamento por etapa, custo de modelos ou desempenho comparativo. Os testes técnicos aprovados continuam válidos para seu escopo; não demonstram que as telas atendem às expectativas de design.

## Diagnóstico

A implementação priorizou contratos, painel de inspeção, rastreabilidade e testes. Os dois negócios receberam jornadas próprias, mas a apresentação visual foi considerada convencional. A infraestrutura tornou parte do método verificável; a transformação esperada de referências e contexto em decisões de interface ainda foi pouco demonstrada.

O resultado principal desejado é: **receber referências, negócio, público e tarefa e produzir rapidamente uma experiência adequada a esse contexto, com decisões de jornada, conteúdo e componentes justificadas.** A geração automática por IA ainda não está implementada. Os pilotos atuais foram construídos manualmente com assistência do agente.

Inspeção de elementos, contratos e documentação têm precedentes nos [projetos pesquisados](top-20-projetos.md). O painel deve apoiar a revisão; sua existência não comprova exclusividade, qualidade da experiência ou vantagem de mercado.

## Prioridades para a próxima entrega

1. Escolher uma tarefa concreta, com conteúdo e referências acessíveis. Identificar regras confirmadas e hipóteses.
2. Produzir uma primeira tela utilizável e seu estado de conclusão ou recuperação necessário para avaliar a tarefa.
3. Explicar brevemente as decisões que mudaram por causa do público, do negócio e das referências: o que entrou, saiu, foi agrupado ou adiado e por quê.
4. Conferir a direção visual e funcional com o responsável pelo projeto antes de expandir a jornada. Uma interface específica pode usar componentes conhecidos; novidade estética não é requisito por si só.
5. Ampliar telas, integrações e documentação conforme as necessidades encontradas. Manter a inspeção como recurso opcional, fora do fluxo normal do cliente.

O registro inicial pode ser compacto: tarefa, referências utilizadas, decisões relevantes, hipóteses e pendências. O detalhamento cresce quando ajuda a implementar, revisar ou manter a experiência.

## Critérios para revisar a próxima entrega

| Critério | Como conferir | Evidência a registrar |
| --- | --- | --- |
| Adequação ao negócio | Explicar quais regras ou necessidades motivaram campos, conteúdo, sequência e ações | Briefing, decisões e tela correspondente |
| Uso das referências | Identificar o que foi observado, aproveitado, adaptado ou descartado | Referência acessível e registro curto da decisão |
| Foco na tarefa | Percorrer o caminho principal e uma recuperação relevante | Captura ou gravação e resultado do percurso |
| Clareza do conteúdo | Identificar ação, informações necessárias e próximo passo; retirar redundâncias sem perder sentido | Revisão de conteúdo; compreensão com pessoas permanece pendente até observação |
| Identidade visual | Conferir hierarquia, composição, tipografia e imagens em relação à direção escolhida | Capturas desktop/mobile e avaliação do responsável |
| Rapidez da primeira entrega | Medir o intervalo entre receber as entradas disponíveis e disponibilizar a primeira tela revisável | Horários de início e entrega, escopo e interrupções |
| Esforço de correção | Registrar alterações após a primeira revisão e sua causa | Revisões, tempo gasto e decisões corrigidas |

Trocar cores e nome da marca é insuficiente para demonstrar adaptação da experiência. A revisão deve conseguir localizar decisões específicas nas telas. A avaliação do responsável sobre o visual e os testes técnicos são registros distintos; conclusões sobre usabilidade exigem observação com pessoas representativas.

## Medir o custo do processo

Na próxima execução, registrar separadamente:

- Tempo até a primeira tela revisável e tempo total até a entrega acordada.
- Tempo em análise, geração/implementação, revisão visual, documentação e testes.
- Esperas de ferramentas, dependências das entradas e interrupções conhecidas.
- Modelo e ferramenta utilizados; consumo ou custo somente quando disponíveis.
- Correções motivadas por decisões inadequadas ao negócio, por aparência e por defeitos técnicos.

Ainda não há linha de base para prometer um prazo ou uma redução percentual. Comparações futuras devem usar tarefa, entradas e escopo equivalentes, conforme o [plano de validação](plano-de-validacao.md).

## Situação desta revisão

Esta revisão documenta uma mudança de prioridade. Não redesenha as telas existentes, não integra um gerador e não estabelece resultados de testes com pessoas. A implementação e seus limites permanecem no [relatório v0.2](melhorias-v2.md); os resultados técnicos estão em [evidências](evidencias/README.md).
