# Telas navegáveis — Oficina Clara

Implementação exploratória do [briefing fictício](../brief.md), orientada pelo workflow. HTML, CSS e JavaScript sem dependências de runtime, fontes externas, backend ou chamadas a serviços. Não houve instalação das 20 ferramentas pesquisadas.

## Abrir

Na raiz do repositório:

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Abrir http://127.0.0.1:4173/pilotos/marcenaria/prototipo/ . O uso de servidor local permite carregar os módulos JavaScript. As [capturas das telas](../evidencias/index.html) podem ser abertas como arquivos locais.

## Fluxo

1. Início: apresentação ilustrativa e entrada no projeto.
2. Projeto: ambiente, descrição e imagem opcional por expansão.
3. Contato: nome e telefone de teste.
4. Revisão: conferir, editar e concluir.
5. Confirmação: resultado simulado e próximo passo.

O estado permanece apenas em memória nesta aba. Recarregar a página reinicia o pedido. O anexo usa uma URL de objeto local para prévia; não há upload remoto. A ilustração é um estudo vetorial, sem pretensão de retratar um projeto executado.

## Recuperação de erros

Abrir [laboratorio.html](laboratorio.html) para ativar falha na primeira tentativa de anexo e/ou registro. Os parâmetros `falhaUpload=1` e `falhaEnvio=1` permitem reproduzir os cenários. São fixtures do protótipo, não simulações completas de infraestrutura ou rede real.

As validações de campos e formato de imagem estão no próprio fluxo. Uma falha no anexo permite retentativa ou continuação sem imagem. Uma falha de registro preserva o resumo e permite tentar novamente.

## Verificação

```sh
node --test pilotos/marcenaria/prototipo/tests/unit.test.mjs
```

Na raiz, com Node 22 ou superior:

```sh
npm ci
npx playwright install chromium
npm test
```

No macOS também é possível usar o Chrome instalado:

```sh
CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" npm test
```

A suíte atual inicia e encerra um servidor próprio, usa perfis separados e testa os dois negócios em desktop e emulação mobile. O script legado `tests/browser.mjs` encaminha para essa suíte. As novas capturas e resultados ficam em [evidências por execução](../../../evidencias/README.md); as 12 capturas originais permanecem como histórico v1.

O parâmetro `?metodo=1` habilita o painel que relaciona elementos, tarefas, fontes e resultados técnicos. `?metodo=1&mudanca=bairro` exige bairro e demonstra uma alteração controlada de regra. Os temas Natural e Azul podem ser alternados sem alterar o pedido. Veja [a evolução v0.2](../../../melhorias-v2.md).

O teste técnico não substitui a comparação A/B/C, a verificação completa de acessibilidade nem a observação com usuários.
