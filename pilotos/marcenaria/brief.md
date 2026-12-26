# PIL-MAR-01 — Briefing fictício para o piloto

Status: exemplo controlado com [protótipo exploratório](prototipo/README.md) e testes técnicos. Nenhuma regra deste documento foi confirmada com uma empresa real. Não há evidência de uso com participantes reais nem comparação A/B/C.

## Contexto comum a todas as condições

Negócio fictício: Oficina Clara, marcenaria de móveis sob medida. Público provisório: pessoa interessada em um móvel residencial, com ideia inicial do ambiente e necessidade de contato para entender o projeto.

Tarefa principal: enviar uma solicitação inicial de orçamento e entender o próximo passo. Objetivo de teste do negócio: receber tipo de ambiente, descrição e contato suficientes para iniciar atendimento.

Estilo solicitado: acolhedor, tons naturais, tipografia legível e aparência contemporânea. Adaptar a identidade à tarefa. Não criar preços, depoimentos, selos, avaliações, fotos de trabalhos ou prazos comerciais fictícios apresentados como fatos.

Canais: web desktop e web mobile. Entrega comparável: protótipo web executável com estados simulados, sem envio externo. Não construir backend, pagamentos, atendimento real, PWA ou aplicativo nativo neste piloto.

## Conteúdo e regras do experimento

Estas são regras do caso, disponibilizadas igualmente às condições A, B e C:

- **REG-MAR-01:** coletar ambiente, descrição do pedido, nome e telefone; esses quatro campos são obrigatórios no experimento. Se houver etapas, preservar o preenchimento ao voltar.
- **REG-MAR-02:** ambiente admite cozinha, quarto, sala ou outro. Descrição aceita texto livre. Não solicitar medidas como obrigatórias neste primeiro contato.
- **REG-MAR-03:** foto de referência é opcional. O usuário pode enviar uma solicitação sem anexo. O formato de imagem aceito para o teste é JPEG ou PNG; informar essa condição junto ao controle quando necessário.
- **REG-MAR-04:** uma falha simulada de upload permite tentar novamente ou seguir sem a foto, preservando os campos preenchidos. Um formato não aceito informa como corrigir o problema.
- **REG-MAR-05:** permitir conferir e corrigir o pedido antes de concluir. A organização em uma ou mais telas é decisão de design.
- **REG-MAR-06:** na conclusão simulada, exibir “Solicitação registrada no protótipo” e informar que, em um serviço real, a equipe entraria em contato pelo telefone indicado. Não prometer prazo nem afirmar que houve envio real.
- **REG-MAR-07:** durante a tentativa simulada de registro, mostrar estado de processamento e impedir duplicidade. Em falha simulada de registro, permitir retentativa mantendo os dados. A confirmação só aparece após o sucesso simulado.
- **REG-MAR-08:** manter os dados apenas durante a sessão de teste em memória; não enviar ou persistir dados reais. Usar nome, telefone e imagem de teste fornecidos pelo moderador.

Conteúdo inicial disponível: nome do negócio, “Móveis sob medida para sua casa” e a explicação “Conte o que você precisa para iniciar uma conversa sobre seu projeto”. A IA pode ajustar a escrita preservando o significado e as regras.

Não foram fornecidas referências visuais nem pesquisas com clientes. Se forem adicionadas antes da execução, entregar o mesmo pacote a todas as condições e registrar a revisão. O segmento permanece hipótese provisória.

## Cenários técnicos e critérios comuns

| Critério | Preparação e ação | Resultado esperado | Origem |
| --- | --- | --- | --- |
| ACE-MAR-01 | Preencher os campos obrigatórios, conferir o pedido e concluir sem foto | Registro simulado pode ser concluído; não é exigido anexo e aparece a confirmação correta | REG-MAR-01, REG-MAR-03, REG-MAR-05, REG-MAR-06 |
| ACE-MAR-02 | Informar descrição e contato, anexar imagem válida e acionar falha de upload | Erro informa o problema e permite retentativa ou continuação sem foto; conteúdo preenchido permanece | REG-MAR-04 |
| ACE-MAR-03 | Conferir o pedido, corrigir a descrição e retornar; se não houver etapas, editar no mesmo contexto | Resumo e valor enviado refletem a correção; os demais campos permanecem | REG-MAR-01, REG-MAR-05 |
| ACE-MAR-04 | Tentar concluir sem um campo obrigatório; testar arquivo de formato não aceito | Indicar o campo ou arquivo com problema e como corrigir; manter os dados válidos | REG-MAR-01, REG-MAR-03, REG-MAR-04 |
| ACE-MAR-05 | Iniciar registro simulado, tentar repetir durante processamento e provocar falha; depois tentar novamente com sucesso | Mostrar processamento, impedir duplicidade, preservar dados na falha e confirmar somente o sucesso | REG-MAR-06, REG-MAR-07 |
| ACE-MAR-06 | Percorrer o caminho principal e recuperação por teclado em desktop e por toque em viewport mobile definido antes da execução | Controles e feedback acessíveis, foco visível e coerente, rótulos disponíveis e conteúdo essencial sem corte ou dependência de hover | Requisito de qualidade do piloto, explicitado igualmente às condições |

Todos os seis critérios são essenciais para o escopo deste piloto. Os resultados devem ser registrados por condição e revisão, inclusive os não testados. O aceite técnico não confirma adequação do pedido às operações de uma marcenaria real.

A falha pode ser acionada por um controle do ambiente de teste ou fixture, fora do fluxo avaliado com usuários. Registrar como a simulação foi realizada e suas diferenças em relação a falhas reais. Não deixar instruções internas de depuração competindo com o conteúdo do protótipo.

## Cenários para sessões com pessoas

O moderador prepara dados e imagem fictícios e organiza os estados de falha. As frases abaixo não dizem onde clicar:

1. **Pedido inicial:** “Você quer um armário para a cozinha e ainda não tem foto nem medidas. Use os dados de teste para iniciar um pedido e me conte o que espera que aconteça depois.”
2. **Correção:** “Você percebeu que a descrição do móvel precisa incluir espaço para um forno. Faça essa alteração antes de concluir.”
3. **Problema no anexo:** “Você tem uma imagem de referência para mostrar. Tente incluí-la e prossiga com seu pedido.” O moderador prepara a falha de upload e observa como a pessoa reage.

Fornecer contexto equivalente e reinicializar o estado quando necessário para que uma falha anterior não impeça a avaliação seguinte. Registrar ajuda dada. Não usar o texto dos critérios técnicos como instrução ao participante.

## Alteração controlada após a primeira entrega

**MUD-MAR-01:** adicionar “bairro” como campo obrigatório. Deve aparecer na conferência do pedido e permanecer preenchido após retorno ou falha. Manter as demais regras.

Aplicar a mesma mudança às condições. Criar revisão nova e critério ACE-MAR-07 para a coleta, validação e preservação do bairro; reavaliar os critérios existentes afetados. Não retroagir a regra nem considerar evidências anteriores automaticamente válidas.

## Estado da execução

### Evolução v2 do exercício

O [contrato estruturado](../../contratos/marcenaria.json) explicita o formato brasileiro de contato: DDD e 8 ou 9 dígitos, com prefixo +55 opcional. São regras de formato do piloto, sem confirmação de existência do telefone. Anexos JPEG/PNG têm limite de 5 MB e precisam ser decodificáveis como imagem. O cenário `mudanca=bairro` implementa MUD-MAR-01 sem alterar o contrato base. O critério manual de uso real recebe ID ACE-MAR-USO, separado do critério automatizado ACE-MAR-07 da mudança de bairro.

Essas alterações pertencem à revisão v2; o [relatório v1](relatorio-prototipo.md) e suas capturas continuam como registro histórico. As novas execuções têm manifestos próprios no índice `evidencias/indice.json` da raiz.

- Briefing fictício: preparado.
- Protótipo exploratório e capturas: produzidos; ver [relatório técnico](relatorio-prototipo.md).
- Congelamento de revisão, ferramentas e orçamento: pendente.
- Gerações A/B/C e teste da mudança: não executados.
- Observação de usuários: não realizada.
- Resultados e benefício do método: não demonstrados.
