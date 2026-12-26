# Plano de validação da ideia

Status: protocolo proposto; nenhuma execução ou sessão com usuários realizada.

## Perguntas do teste

1. O workflow transforma um briefing em uma jornada e telas que permitem concluir tarefas e recuperar falhas?
2. A rastreabilidade ajuda alguém a conferir uma decisão e realizar uma alteração sem perder requisitos?
3. O resultado e o esforço justificam usar o método em comparação com uma alternativa pertinente?

Avaliar separadamente qualidade da interface, utilidade da documentação e esforço total. Uma tela bonita ou uma cadeia documental completa não responde às três perguntas.

## Primeiro piloto

Usar [o briefing fictício de marcenaria](pilotos/marcenaria/brief.md) como caso controlado para testar a mecânica. As regras desse briefing são condições de experimento, não pesquisa de mercado nem decisões confirmadas de uma empresa real.

Escopo inicial: web desktop e web mobile, um pedido de orçamento e os estados necessários. PWA e aplicativo nativo ficam para testes posteriores se houver tarefa que justifique essas entregas.

O caso fictício permite avançar agora. Para validar valor em um negócio, repetir com briefing, conteúdo e necessidades reais, sem tratar hipóteses do exemplo como evidências de usuários.

## Condições de comparação

| Condição | O que recebe | O que testa |
| --- | --- | --- |
| A — Briefing comum | Briefing, conteúdo, referências e regras do caso; pedido de UX simples e adequado às tarefas | Referência de geração competente com instrução comum |
| B — Nosso workflow | O mesmo pacote, mais nosso workflow, modelo de tela e protocolo de rastreabilidade | Contribuição do pacote de método e seus custos |
| C — Alternativa existente | O mesmo pacote com uma alternativa selecionada, por exemplo Design Agent Skills, e dependências equivalentes quando viável | Se a contribuição também aparece em um método de mercado |

A e B podem iniciar o teste. C é necessária antes de afirmar vantagem sobre ferramentas ou métodos existentes. A escolha definitiva da alternativa deve considerar o resultado desejado e sua disponibilidade. Uma integração indisponível deve ser registrada como não executada, sem inventar comparação.

Em A, não retirar requisitos, impedir boas práticas ou fornecer um prompt deliberadamente ruim. Em B, não fornecer respostas dos cenários de teste ou informações comerciais extras. O briefing comum já informa as tarefas e os estados necessários; apenas a forma de trabalho muda.

## Preparação reproduzível

1. Fixar uma revisão do briefing, das referências e dos critérios comuns antes das gerações. Guardar cópia local ou hash dos arquivos usados e, para ferramentas externas, versão/commit e arquivos de instruções efetivamente carregados.
2. Usar o mesmo modelo, configuração, formato de saída, ferramentas disponíveis e orçamento de trabalho nas condições comparáveis. Registrar diferenças inevitáveis. Se ferramenta ou modelo mudar, atribuir o resultado à configuração inteira, sem isolar o efeito do método.
3. Usar sessões independentes, sem compartilhar o resultado de uma condição com outra. Guardar prompts, respostas, arquivos e intervenções do operador.
4. Definir previamente limite de tempo/custo, revisões permitidas, critérios essenciais e prioridade das medidas. Contabilizar também pesquisa, documentação, revisão e correções. Limite encerrado gera resultado parcial, não exclusão do caso.
5. Manter o mesmo pacote inicial de fontes. Se pesquisa livre estiver habilitada, dar a mesma capacidade e limite às condições e registrar as páginas consultadas. Sua contribuição passa a fazer parte da condição avaliada.
6. Inspecionar os artefatos na mesma faixa de viewports e métodos de entrada. Aplicar as mesmas regras comerciais e critérios às versões, com rótulos neutros quando possível.

Uma execução por condição serve para encontrar falhas do protocolo. Como proposta prática, fazer três execuções independentes por condição na etapa seguinte, sob o mesmo procedimento, e registrar todas. Esse número é um orçamento de exploração, não cálculo estatístico ou garantia de representatividade. Não escolher apenas a melhor saída de cada condição.

## Etapa 1 — Conferir o fluxo e a saída

Produzir o mesmo tipo de entrega: protótipo web executável, além dos documentos solicitados na condição. A quantidade de telas é uma decisão de design; avaliar a tarefa, não a igualdade de layouts.

Percorrer os critérios ACE-MAR-01 a ACE-MAR-06 definidos no briefing. Usar dados fictícios e simular falhas. Registrar o que foi apenas especificado e o que realmente funcionou.

Erros de critérios essenciais não devem ser compensados por notas de estética. Manter resultados individuais e severidade por impacto na tarefa; não condensar tudo em uma nota sem explicar os pesos.

## Etapa 2 — Conferir a utilidade da rastreabilidade

Entregar o pacote produzido a alguém que não participou de sua criação. Se não houver revisor independente, registrar que foi uma autoavaliação.

Pedir ao revisor que localize, por exemplo:

- Por que existe o campo de foto e se ele é obrigatório.
- Qual regra define o que acontece quando o upload falha.
- Qual critério cobre o retorno à etapa anterior.
- Qual evidência corresponde à revisão atual e o que continua sem verificação.

Medir tempo para encontrar uma resposta correta e verificar sua fonte. Usar a revisão congelada do briefing como referência de correção. Resposta rápida com justificativa inventada é falha.

Depois da primeira entrega, aplicar a mesma alteração controlada a cada condição: **adicionar “bairro” como campo obrigatório e mantê-lo ao voltar de etapa ou após falha de upload**. Medir a identificação de telas, textos e critérios afetados; o tempo total de atualização; os critérios que regrediram; e as evidências que ficaram desatualizadas. Guardar o antes e o depois.

Ausência de documentação em uma condição é resultado observável, mas não prova, sozinha, pior experiência ou menor produtividade. Conferir o esforço total e a qualidade da alteração.

## Etapa 3 — Observar pessoas usando o protótipo

Depois de eliminar falhas técnicas que impediriam a sessão, recrutar pessoas compatíveis com o público do caso. Uma proposta inicial é observar cinco pessoas para descobrir problemas qualitativos. Essa quantidade é um ponto de partida operacional, não demonstração estatística de superioridade. Registrar quem participou, contexto e limitações sem expor dados pessoais desnecessários.

Usar os cenários do briefing sem nomear botões ou indicar o caminho. Pedir que a pessoa explique o que entendeu e registrar ações, erros, pedidos de ajuda e conclusão. A IA pode preparar e sintetizar o estudo; não pode fabricar participantes ou observações.

Se a mesma pessoa experimentar mais de uma versão, alternar a ordem entre participantes e usar cenários equivalentes, registrando aprendizado e familiaridade. Se isso não for viável, separar os grupos e registrar diferenças. Não chamar essa exploração de experimento controlado conclusivo.

O moderador não deve ensinar a solução durante a tarefa. Registrar cada intervenção e distinguir sucesso sem ajuda, com ajuda, parcial e não concluído. Definir como o tempo será medido: se houver think-aloud, anotar que verbalização também interfere na duração.

## Medidas e registro

| Dimensão | Medida | Forma de registrar |
| --- | --- | --- |
| Comportamento | Critérios técnicos essenciais atendidos | Resultado por ACE, versão, canal, cenário e evidência; não testado fica separado |
| Tarefa | Conclusão e ajuda necessária | Contagem por tarefa e condição; informar denominador e interrupções |
| Recuperação | Retentativa e preservação de dados | Sequência observada, resultado e campos afetados |
| Compreensão | Entendimento da ação e do próximo passo | Resposta literal ou resumo fiel, pergunta aplicada e avaliação pelo conteúdo esperado |
| Texto | Dúvidas ou erros associados a rótulos e instruções | Trecho, comportamento e contexto; quantidade de palavras é só dado auxiliar |
| Rastreabilidade | Respostas corretas e tempo de localização | Pergunta, fonte localizada, tempo, correção e lacunas |
| Manutenção | Esforço e regressões após a mudança | Tempo completo, arquivos/decisões afetados, critérios conferidos e evidência invalidada |
| Custo de produção | Tempo, chamadas e custo quando disponíveis | Geração, documentação, intervenções e correções; usar “não medido” quando necessário |

Não usar taxa de conversão comercial do protótipo como se houvesse vendas reais. Não concluir menor carga cognitiva apenas pela remoção de elementos; avaliar compreensão e execução.

## Como decidir o próximo passo

Antes de iniciar, preencher no relatório os critérios essenciais e o benefício mínimo que justificaria o esforço para a equipe. Não escolher o limiar depois de ver os resultados. Esses limiares são decisões do piloto, não padrões de UX.

| Resultado observado | Decisão possível |
| --- | --- |
| Critério essencial falha | Corrigir o fluxo ou o método e repetir a verificação afetada; preservar o registro da falha |
| Telas atendem às tarefas, mas a documentação não ajuda a conferir ou alterar decisões | Simplificar registros e avaliar novamente sua utilidade |
| Rastreabilidade ajuda, mas a interface não melhora | Delimitar a proposta como apoio à especificação/manutenção, sem alegar melhora de usabilidade |
| Benefício observado com custo aceitável, sem regressões essenciais | Avançar para outro caso e comparar com alternativa existente |
| Não há benefício claro ou os resultados variam muito | Ampliar investigação ou reduzir escopo antes de automatizar |

Uma alegação futura deve nomear caso, condição comparada, medida e limite. Exemplo de estrutura, sem resultados reais: “No caso [caso], nas condições [condições], observamos [resultado] para [tarefa]; ainda falta avaliar [limite]”.

## Etapas posteriores

Separar os testes para atribuir melhor as mudanças:

- **Mudança de estilo:** manter negócio, conteúdo e tarefas; mudar só a direção visual e conferir comportamento e legibilidade.
- **Mudança de ramo:** fornecer outro briefing completo, como supermercado com compra online; conferir se o fluxo muda conforme as tarefas, evitando reaproveitar indevidamente a jornada de orçamento.
- **PWA ou nativo:** adicionar apenas quando o contexto exigir; definir critérios de instalação, rede, persistência ou plataforma pertinentes, sem presumir capacidades.
- **Projeto real:** observar usuários e operação reais antes de afirmar valor comercial ou generalização para o segmento.

## Documentação de execução

Usar [o modelo de relatório de piloto](templates/relatorio-piloto.md). Para ferramentas externas executadas, adicionar [registros EXEC-*](templates/execucao-integracao.md). Aplicar o [procedimento de rastreabilidade](verificacao-rastreabilidade.md).

Organização sugerida depois que as execuções existirem:

```text
pilotos/<caso>/
  brief.md
  criterios-congelados.md
  entradas/
  condicao-a/execucao-01/
  condicao-b/execucao-01/
  condicao-c/execucao-01/
  evidencias/
  relatorio.md
```

O briefing e os modelos estão preparados. Também existe um [protótipo exploratório com testes técnicos e capturas](pilotos/marcenaria/relatorio-prototipo.md). Isso não é uma execução comparativa A/B/C do protocolo: ainda faltam condições independentes, alteração controlada, revisão de rastreabilidade por outra pessoa e sessões com participantes.

## Atualização de implementação — v0.2

Parte das propostas foi implementada em dois demonstradores: contratos estruturados, temas separados, painel de rastreabilidade, mudança controlada, testes e registro de evidências. O [relatório da evolução](melhorias-v2.md) detalha o escopo e as [evidências por execução](evidencias/README.md) registram os resultados. Isso não significa que os 20 projetos pesquisados foram integrados: as dependências efetivamente instaladas constam no `package.json`. Comparação independente A/B/C e avaliação com pessoas continuam pendentes.
