# Como verificar a rastreabilidade por tarefa

## Objetivo e alcance

Verificar a ligação **pessoa → tarefa → tela → elemento → justificativa → fonte → critério → evidência**. A presença dessa sequência num documento demonstra organização e cobertura declarada. Para sustentar conclusões sobre a experiência, é necessário conferir as fontes, executar os cenários e observar o uso pertinente.

Essa abordagem é o foco escolhido para o projeto. A [pesquisa de 20 projetos](top-20-projetos.md) encontrou precedentes próximos; a sequência não é uma exclusividade demonstrada.

## Registro por ligação

| Campo | O que precisa conter |
| --- | --- |
| Pessoa | Papel ou segmento, contexto e necessidades; indicar pesquisa disponível ou hipótese provisória |
| Tarefa | Objetivo concreto e condição de conclusão; uma mesma pessoa pode ter várias tarefas |
| Tela | ID, etapa e estados nos quais a tarefa é atendida; uma tarefa pode atravessar telas |
| Elemento | ID do conteúdo ou controle e condição de visibilidade; pode apoiar mais de uma tarefa |
| Justificativa | Como ajuda a compreender, decidir, agir ou recuperar e por que aparece nesse momento |
| Fonte | Regra confirmada, pesquisa com usuários, referência observada ou documentação técnica; apontar trecho e versão quando disponíveis |
| Critério | Resultado observável, condições iniciais e ação/cenário de verificação |
| Evidência | Artefato ou observação acessível, data, revisão verificada, condições, resultado e limitações |

Uma decisão sem fonte disponível deve permanecer identificada como hipótese a validar. Não selecionar uma citação apenas para justificar uma escolha já feita. Uma fonte sobre aparência não comprova uma regra comercial nem preferência dos usuários.

## Exemplo ilustrativo

Este exemplo não representa regras comerciais confirmadas nem um teste executado.

| Campo | Exemplo |
| --- | --- |
| Pessoa | PES-01 — cliente residencial solicitando móvel sob medida; segmento provisório |
| Tarefa | TAR-01 — enviar contexto suficiente para iniciar atendimento |
| Tela | SCR-03 — solicitação de orçamento, estado de falha no upload |
| Elemento | ELM-07 — controle para anexar foto e mensagem de erro associada |
| Justificativa | A foto pode ajudar a explicar o ambiente; a falha deve permitir recuperação sem perder o formulário |
| Fonte | Utilidade da foto: hipótese sem pesquisa. Comportamento de recuperação: proposta a confirmar na spec. Orientação geral: [heurísticas de usabilidade](https://www.nngroup.com/articles/ten-usability-heuristics/), prevenção e recuperação de erros |
| Critério | Dado um formulário preenchido e uma falha no upload, ao tentar anexar a foto, aparece uma mensagem com ação para tentar novamente e os demais campos continuam preenchidos |
| Evidência | Não verificado. Coletar resultado da execução na revisão e canais previstos, com captura ou log pertinente |

Uma imagem pode evidenciar a mensagem visível; para demonstrar preservação do conteúdo e retentativa, a evidência precisa cobrir a sequência de interação. Um teste técnico desse critério ainda não demonstra que solicitar a foto melhora o atendimento.

## Procedimento de revisão

1. **Conferir cobertura.** Para cada tarefa em escopo, localizar telas, estados, elementos e critérios. Para cada elemento, localizar sua função. Manter explicitamente pendentes as ligações que faltam; não inventar motivos.
2. **Conferir as fontes.** Abrir os materiais e verificar se apoiam a decisão. Separar comportamento observado, regra confirmada e proposta. Registrar contradições e versões.
3. **Revisar necessidade e texto.** Examinar se remover, agrupar ou adiar um elemento preserva a tarefa. Manter informações essenciais. Comparar alternativas quando houver dúvida e verificar se as opções secundárias continuam localizáveis.
4. **Conferir a implementação.** Percorrer critérios nos canais, estados e métodos de entrada pertinentes. Registrar versão, condições, resultado e evidência. Um arquivo de spec não prova a implementação.
5. **Avaliar com usuários quando a conclusão exigir.** Observar pessoas representativas realizando tarefas com critérios de sucesso definidos. Registrar conclusão, erros, necessidade de ajuda e compreensão conforme a pergunta da avaliação.
6. **Revisar após mudanças.** Quando tarefa, regra, tela, componente ou texto mudar, identificar ligações afetadas. Evidências de uma versão anterior não são automaticamente válidas para o resultado alterado.

## Resultado por critério

| Critério | Revisão e condições | Resultado | Evidência | Limitação ou próximo passo |
| --- | --- | --- | --- | --- |
| ACE-001 — preencher | Preencher versão, canal, estado e método | Não verificado | Sem evidência coletada | Preencher |

Usar resultados **atende**, **precisa de ajuste**, **não verificado** ou **não se aplica com justificativa**. Informar o tipo de evidência: inspeção documental, protótipo, implementação ou teste com usuários. Uma simulação de persona por IA deve ser identificada como análise, não como observação de um participante real.

## Como comparar o diferencial

Escolher alternativas pertinentes da pesquisa e usar os mesmos briefings, conteúdo e tarefas, com versões, modelos e condições registrados. Comparar cobertura e fidelidade da rastreabilidade e, separadamente, resultados de uso.

Medidas possíveis: tarefas sem critério, decisões sem fonte ou hipótese declarada, critérios sem evidência, divergências entre spec e implementação, tempo para localizar e corrigir uma decisão, conclusão das tarefas e erros observados. Proporções precisam informar numerador, denominador e escopo; uma alta cobertura documental não equivale a boa usabilidade.

Se nosso processo produzir vínculos mais completos, facilitar alterações ou melhorar os resultados das tarefas sob condições comparáveis, isso poderá sustentar uma alegação específica de vantagem. Até lá, o diferencial é uma proposta de execução a validar.
