# Implementação e validação da evolução v0.2

## Escopo

Transformar parte do método em comportamento consultável e verificável. Os protótipos usam contratos estruturados de negócio, temas separados e um painel de rastreabilidade. Continuam sendo demonstradores locais, sem geração automática por IA, operação comercial ou participantes reais.

## O que foi implementado

| Entrega | Arquivos principais | Como verificar |
| --- | --- | --- |
| Contratos de pessoas, tarefas, telas, fontes, elementos e critérios | `contratos/marcenaria.json`, `contratos/supermercado.json`, `lib/contracts.js` | `npm run validate`; testes introduzem referências quebradas e IDs duplicados |
| Rastreabilidade consultável nas telas | `lib/inspector.js`, `lib/inspector.css` | Abrir um piloto com `?metodo=1`; inspecionar um elemento ou escolhê-lo pelo painel |
| Identidade visual separada do negócio | `config/themes.js` | Trocar Natural/Azul; tarefa, dados, IDs e regras permanecem |
| Segundo ramo com jornada própria | `config/products.json`, `pilotos/supermercado/prototipo/` | Buscar produtos, montar carrinho e escolher retirada; não reutiliza a jornada de orçamento |
| Mudança controlada de bairro | `withScenario` em `lib/contracts.js` e parâmetro `mudanca=bairro` | Campo passa a obrigatório na marcenaria, aparece no resumo e permanece após retorno/falha |
| Melhor tratamento do formulário | Validação compartilhada e módulos do protótipo | Telefone com DDD; JPEG/PNG até 5 MB; decodificação de imagem; histórico após conclusão |
| Testes reproduzíveis | `package.json`, lockfile, `playwright.config.js`, `tests/` | `npm ci`, instalar navegador e executar `npm test` |
| Evidências por execução | `scripts/evidence-reporter.mjs`, `evidencias/execucoes/`, `evidencias/indice.json` | Cada execução tem ID próprio, resultados e capturas; índices apontam para a execução correspondente |
| Detecção de evidência desatualizada | `lib/evidence.js`, `scripts/project-state.mjs` | Comparar revisão do contrato e hash dos arquivos relevantes antes de apresentar evidência como atual |
| Workflow de CI | `.github/workflows/tests.yml` | Após publicação, GitHub Actions executa validação, testes e arquiva evidências; o estado remoto precisa ser conferido após o envio |
| Registro da comparação | `experimentos/comparacao.json`, `npm run compare` | Condições A/B/C permanecem explicitamente sem execuções comparáveis |

Os renderizadores dos dois negócios são específicos e compartilham utilitários, temas e inspeção. Os contratos orientam regras e rastreabilidade; ainda não existe um renderizador universal ou agente que transforme qualquer briefing em uma aplicação.

## Usar localmente

Na raiz do projeto, com Node 22 ou superior:

```sh
npm ci
npm run dev
```

Abrir http://127.0.0.1:4174/ . O laboratório oferece marcenaria, supermercado, modos de cliente e de inspeção e cenário de mudança de bairro. A barra do método só aparece com `metodo=1` e fica fora da experiência normal do cliente.

## Repetir testes

```sh
npx playwright install chromium
npm test
```

No macOS, para usar o Chrome instalado em vez do navegador gerenciado:

```sh
CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" npm test
```

`npm run validate` verifica as ligações dos contratos; `npm run test:unit` cobre regras e estados puros; `npm run test:e2e` exerce os protótipos no navegador em projetos desktop/mobile. A emulação mobile não equivale a dispositivo físico. Axe é uma inspeção automatizada com escopo definido, não certificação completa de acessibilidade.

## Como interpretar as evidências

Cada manifesto registra versão do Node, projeto de navegador, commit base disponível, hash e lista de arquivos usados, testes, resultados e capturas. O hash representa os arquivos atuais, inclusive alterações locais ainda não commitadas; não é substituído pelo commit base.

O painel compara os arquivos relevantes com a execução registrada. Uma revisão diferente ou alteração de conteúdo torna a evidência desatualizada. Se os arquivos não puderem ser conferidos, o painel não os apresenta como atuais. Ausência de execução fica como “não verificado”.

O critério manual de compreensão com pessoas não é marcado como atendido por um teste automatizado. Evidência de execução técnica e evidência de uso real são tipos diferentes.

Os resultados de execuções anteriores ficam em diretórios próprios, mesmo quando falham. `artifacts/` contém dados temporários de execução e diagnóstico; `evidencias/execucoes/` preserva o manifesto e as capturas selecionadas. O índice de consulta aponta para a última execução registrada, inclusive se ela contiver falhas.

## Limites e próximos passos

- Resultados efetivos da suíte devem ser lidos no manifesto, sem inferir aprovação apenas pela existência dos scripts.
- Ainda faltam avaliação com leitor de tela, dispositivos físicos, revisão humana de acessibilidade e testes com pessoas representativas.
- A comparação independente A/B/C exige execuções separadas, modelo, contexto, critérios e orçamento definidos; não foi substituída pela criação de dois ramos.
- As regras e os públicos dos dois casos são fictícios/provisórios. Não há prova de melhora de conversão ou vantagem de mercado.
- O protocolo de estudo e os modelos existentes continuam sendo usados para coletar observações reais quando houver participantes.

O objetivo desta entrega é tornar o método demonstrável e testável, com limites registrados. Seu diferencial continua sendo uma hipótese de execução e valor a comparar.

## Verificação inicial em Linux

A [primeira execução de CI](https://github.com/luanlimasoueu/minimalism-focused-in-tasks/actions/runs/51970223326) passou nos 13 testes unitários e em 21 dos 22 testes de navegador. A falha restante era uma leitura prematura do DOM no teste de troca de tema: o catálogo ainda estava carregando e a lista de elementos era registrada vazia. O teste passou a aguardar a identificação da tela e seu primeiro elemento visível antes de capturar o estado. Não foi adicionada retentativa automática para ocultar a falha. Consulte as execuções seguintes no GitHub Actions para o resultado após essa correção.
