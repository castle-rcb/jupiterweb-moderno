# JupiterWeb Moderno

Uma "casca nova" para o [JupiterWeb](https://uspdigital.usp.br/jupiterweb/) da USP: mais simples, legível e utilizável no celular.

Você continua entrando no site oficial da USP, com seu número USP e sua senha única. A diferença é que a tela aparece reorganizada.

Projeto independente, feito por alunos, sem vínculo com a USP ou a STI.

## É seguro?

- Roda só no seu navegador, em cima do site oficial.
- Não coleta, não guarda e não envia nada: nem senha, nem notas, nem dados pessoais.
- Não pede nenhuma permissão além de funcionar nas páginas do JupiterWeb.
- Só muda a aparência. Adicionar disciplina, remover e salvar matrícula continuam sendo os botões do próprio Júpiter.
- O código é aberto e pequeno: um arquivo só, [jupiterweb-moderno.user.js](jupiterweb-moderno.user.js).

Se algo parecer errado, desative e o Júpiter volta a ser exatamente como era.

## O que muda

- **Todas as telas**: letras e campos maiores, layout que se adapta ao celular, menu em árvore.
- **Login**: "Número USP" no lugar de "Usuário", com aviso quando você digita o email (o site original apaga as letras sem avisar).
- **Questionário de atualização cadastral**: barra mostrando quantas respostas obrigatórias faltam e botão para ir até a próxima.
- **Matrícula**:
  - o campo "Programa" já vem selecionado quando só existe um;
  - disciplinas em cartões com turma, período ideal, créditos e inscritos por vaga, no lugar da lista suspensa;
  - clicar num cartão mostra a prévia do horário na grade (conflito aparece em vermelho);
  - botão "Adicionar à grade" sempre à vista;
  - grade horária mostrando o código inteiro da disciplina.

## Como instalar

Escolha um caminho. Em qualquer um deles, depois de instalar é só abrir o JupiterWeb normalmente.

### Opção 1: extensão (mais fácil, computador)

Ainda não está na Chrome Web Store nem no Firefox Add-ons. Quando estiver, será um clique. Por enquanto, a instalação manual no Chrome ou Edge é:

1. Baixe este repositório (botão verde "Code", depois "Download ZIP") e descompacte.
2. Abra `chrome://extensions` (ou `edge://extensions`).
3. Ligue o "Modo do desenvolvedor", no canto superior direito.
4. Clique em "Carregar sem compactação" e escolha a pasta descompactada.

### Opção 2: userscript (computador e celular)

Um userscript é um pequeno programa que muda a aparência de um site específico. Para usar, você instala primeiro um "gerenciador" (um aplicativo gratuito que roda esses programas) e depois o script.

**No computador (Chrome, Edge ou Firefox)**

1. Instale o Tampermonkey pela loja de extensões do seu navegador.
2. Abra o arquivo [jupiterweb-moderno.user.js](jupiterweb-moderno.user.js) e clique em "Raw".
3. O Tampermonkey abre uma tela perguntando se quer instalar. Clique em "Instalar".

No Chrome, o Tampermonkey pede que você ligue "Permitir scripts de usuário" nos detalhes da extensão. Ele mesmo mostra o aviso com o passo a passo.

**No Android**

1. Instale o navegador Firefox.
2. No Firefox, abra o menu, vá em "Extensões" e instale o Tampermonkey.
3. Siga os passos 2 e 3 acima.

**No iPhone ou iPad**

1. Instale o app gratuito "Userscripts" pela App Store.
2. Em Ajustes, Safari, Extensões, ative o Userscripts e permita em `uspdigital.usp.br`.
3. No Safari, abra o arquivo do script em "Raw" e, pelo ícone do Userscripts na barra, toque em instalar.

### O que não funciona

O Chrome do celular (Android e iPhone) não aceita extensões nem userscripts. No Android use o Firefox; no iPhone use o Safari.

## Como desinstalar

- Extensão: em `chrome://extensions`, clique em "Remover".
- Userscript: abra o Tampermonkey (ou o Userscripts) e apague "JupiterWeb Moderno".

## Limites conhecidos

- Depende do HTML atual do Júpiter. Se a USP mudar a página, partes do script param de fazer efeito e a tela original continua funcionando.
- Telas trabalhadas até agora: login, questionário cadastral e matrícula (aba Montar Grade). O resto recebe só o tema base.
- Ainda não testado: tela de login com o script instalado, matrícula no celular, abas de optativas e de finalização.

## Para quem desenvolve

- Um arquivo só, sem dependências e sem build. O mesmo arquivo serve de userscript e de content script da extensão (`manifest.json`, Manifest V3).
- Precisa rodar no contexto da página (`@grant none` no userscript, `"world": "MAIN"` na extensão), porque lê dados que o Júpiter já carregou em variáveis globais.
- Checar sintaxe: `node --check jupiterweb-moderno.user.js`
- Validar a extensão: `npx web-ext lint --ignore-files "dist/**" README.md`
- Gerar o pacote para as lojas:

```bash
mkdir -p dist && zip -r dist/jupiterweb-moderno.zip manifest.json jupiterweb-moderno.user.js icons/icon-48.png icons/icon-128.png
```

Ao mudar a versão, atualize `@version` no script e `version` no `manifest.json`.

## Licença

[MIT](LICENSE).
