# JupiterWeb Moderno

Camada de interface para o [JupiterWeb](https://uspdigital.usp.br/jupiterweb/) da USP: mais simples, legível e utilizável no celular.

É um userscript. Roda só no seu navegador, em cima do site oficial. Você continua logando no site da USP; o script não coleta, não guarda e não envia nada.

Projeto independente, sem vínculo com a USP ou a STI.

## O que muda

- **Tudo**: tipografia e campos maiores, layout responsivo, menu em árvore no celular.
- **Login**: "Número USP" no lugar de "Usuário", com aviso quando você digita email (o site original apaga as letras sem avisar).
- **Questionário de atualização cadastral**: barra com quantas respostas obrigatórias faltam e botão para ir até a próxima.
- **Matrícula**: disciplinas em cartões com turma, período ideal, créditos e inscritos por vaga, no lugar do dropdown. Programa único já vem selecionado.

O script só reorganiza a tela. Adicionar disciplina, remover e salvar matrícula continuam sendo os botões do próprio Júpiter.

## Instalar

1. Instale um gerenciador de userscripts:
   - Desktop (Chrome, Edge, Firefox): Tampermonkey ou Violentmonkey.
   - Android: Firefox + Tampermonkey ou Violentmonkey.
   - iPhone/iPad: Safari + app Userscripts.
2. Abra `jupiterweb-moderno.user.js` neste repositório, clique em "Raw" e confirme a instalação.

O Chrome do celular não aceita extensões nem userscripts.

## Limites conhecidos

- Precisa rodar no contexto da página (`@grant none`), porque lê dados que o Júpiter já carregou.
- Depende do HTML atual do Júpiter. Se a USP mudar a página, partes do script param de fazer efeito e a tela original continua funcionando.
- Telas cobertas até agora: login, questionário cadastral e matrícula (aba Montar Grade). O resto recebe só o tema base.
