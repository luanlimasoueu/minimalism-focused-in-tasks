# Fontes gratuitas para pesquisa de UI/UX

Catálogo para a IA consultar conforme o problema do projeto. Verificação das páginas públicas: 26/12/2026. O acesso pode mudar; confirme no momento da pesquisa.

“Gratuito” aqui significa que as páginas indicadas oferecem conteúdo público para consulta. Cursos, ferramentas, templates, downloads ou outros serviços do mesmo site podem ser pagos. Este catálogo não instala integrações nem concede à IA acesso automático à internet.

## Jornadas, tarefas e usabilidade

| Fonte | Endereço | Quando consultar | Cuidados de aplicação |
| --- | --- | --- | --- |
| GOV.UK Design System — Patterns | https://design-system.service.gov.uk/patterns/ | Formulários, coleta de informações e etapas de serviços orientadas a tarefas | Adaptar linguagem e regras ao negócio; não assumir que o contexto de serviço público é igual ao comercial |
| Nielsen Norman Group — heurísticas | https://www.nngroup.com/articles/ten-usability-heuristics/ | Revisar feedback, consistência, prevenção de erros, reconhecimento e minimalismo | Heurísticas orientam a revisão; não comprovam usabilidade no contexto do produto. O artigo é público, outros produtos podem ser pagos |
| Laws of UX | https://lawsofux.com/ | Consultar conceitos de carga cognitiva, agrupamento, familiaridade e escolhas | Usar como orientação e hipótese; não converter conceitos em limites universais de elementos ou cliques |

## Componentes e convenções de plataforma

| Fonte | Endereço | Quando consultar | Cuidados de aplicação |
| --- | --- | --- | --- |
| GOV.UK — Components | https://design-system.service.gov.uk/components/ | Rótulos, campos, mensagens e controles para execução de tarefas | Reaproveitar princípios sem importar automaticamente a identidade visual |
| Carbon Design System | https://www.carbondesignsystem.com/building-blocks/core/components/overview/components | Componentes para tabelas, formulários, busca, feedback e interfaces de gestão | Selecionar apenas os componentes úteis à tarefa e manter coerência com o sistema do projeto |
| Apple Human Interface Guidelines | https://developer.apple.com/design/human-interface-guidelines/ | Comportamentos e convenções para aplicativos nas plataformas Apple | Distinguir orientação nativa de comportamento da web; a documentação é pública, outros serviços Apple podem exigir adesão |
| Radix Primitives | https://www.radix-ui.com/primitives/docs/overview/introduction | Interação e implementação de componentes web, especialmente na stack compatível | Conferir comportamento e integração reais; usar uma biblioteca não garante acessibilidade da tela completa |
| shadcn/ui | https://ui.shadcn.com/docs/components | Consultar exemplos e componentes quando a stack e o sistema visual forem compatíveis | Adaptar ao objetivo e aos tokens; a disponibilidade de um componente não justifica incluí-lo |

## Acessibilidade e PWA

| Fonte | Endereço | Quando consultar | Cuidados de aplicação |
| --- | --- | --- | --- |
| W3C WAI — ARIA Authoring Practices Guide | https://www.w3.org/WAI/ARIA/apg/ | Semântica, foco e teclado de widgets web | Preferir HTML nativo adequado quando possível. Exemplos e padrões exigem verificação na implementação; APG não substitui os critérios WCAG |
| web.dev — Learn PWA | https://web.dev/learn/pwa/ | Instalação, comportamento de aplicativo web e recursos offline | Verificar suporte atual por navegador e plataforma antes de prometer capacidades |

## Referências visuais por estilo e segmento

| Fonte | Endereço | Quando consultar | Cuidados de aplicação |
| --- | --- | --- | --- |
| Lapa Ninja | https://www.lapa.ninja/ | Explorar sites por indústria, estilo, cor e tipo de negócio | Foco em páginas de apresentação; não deduzir uma jornada operacional completa a partir delas |
| Awwwards — Websites | https://www.awwwards.com/websites/ | Pesquisar direção visual, composição e exemplos por categoria | Galeria pública com outros serviços pagos. Premiação e aparência não comprovam adequação à tarefa, desempenho ou acessibilidade |

## Protocolo de pesquisa para a IA

1. Defina a pergunta antes de pesquisar: por exemplo, “como permitir anexar fotos de referência durante um pedido de orçamento?”.
2. Escolha fontes pela pergunta. Para fluxo e decisão, comece por padrões e usabilidade; para aparência, use galerias; para comportamento técnico, consulte a documentação da plataforma ou biblioteca adotada.
3. Pesquise por tarefa, contexto, ramo e canal. Exemplos: `site:design-system.service.gov.uk/patterns/ upload`, `site:www.lapa.ninja furniture minimal` ou `site:web.dev/learn/pwa offline`.
4. Abra a página específica. Resultado de busca ou conhecimento prévio não substitui inspeção. Para conclusões visuais, inspecione a imagem ou a interface; texto extraído sozinho pode ser insuficiente.
5. Registre URL, título, data de acesso, observação, decisão apoiada e limitações. Diferencie recomendação da fonte e adaptação proposta pela IA.
6. Confira versão e suporte quando a decisão depender de biblioteca, navegador ou plataforma. Se houver conflito, priorize documentação oficial pertinente e contexto do usuário; registre o que precisa ser validado.
7. Aplique o filtro: como essa escolha ajuda a entender, decidir, agir ou recuperar um problema? Descarte ou adapte padrões sem função clara no fluxo.
8. Encerre a pesquisa quando houver apoio suficiente para as decisões relevantes. Não é necessário consultar todo o catálogo em cada projeto.

Não contorne login, paywall ou restrições de acesso. Se a página estiver indisponível, registre a limitação e procure outra fonte pública. Consulta gratuita não implica autorização para copiar código, imagens ou assets: confira a licença antes de reutilizar materiais.

## Registro mínimo por consulta

| ID | Pergunta | Página e título | Data de acesso | Observação da fonte | Aplicação proposta | Limitação ou hipótese |
| --- | --- | --- | --- | --- | --- | --- |
| PESQ-001 | Preencher | URL específica | AAAA-MM-DD | Preencher | SCR-000 / componente / decisão | Preencher |

Vincule os IDs de pesquisa às evidências das specs. Sugestões inspiradas em sites continuam sendo propostas até serem avaliadas no contexto do produto.
