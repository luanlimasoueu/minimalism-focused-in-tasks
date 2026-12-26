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

Para repetir o teste de navegador, instalar `playwright-core` em um ambiente de desenvolvimento e disponibilizar o Chrome. O script inicia e encerra um servidor próprio e usa um perfil de navegador separado.

```sh
PLAYWRIGHT_MODULE_PATH=/caminho/para/playwright-core/index.mjs \
CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
node pilotos/marcenaria/prototipo/tests/browser.mjs
```

Sem `PLAYWRIGHT_MODULE_PATH`, o script tenta importar `playwright-core` do ambiente Node disponível. O caminho padrão de Chrome é macOS e pode ser substituído. O teste regenera capturas e `resultado-tecnico.json` em `../evidencias/`. A versão da biblioteca utilizada na primeira execução consta no [relatório](../relatorio-prototipo.md).

O teste técnico não substitui a comparação A/B/C, a verificação completa de acessibilidade nem a observação com usuários.
