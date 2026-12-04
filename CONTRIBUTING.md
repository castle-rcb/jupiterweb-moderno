# Como contribuir

Toda ajuda vale: contar onde você travou no Júpiter, avisar que algo quebrou, testar no seu curso ou mandar código.

## Sem programar

Abra uma [issue](https://github.com/castle-rcb/jupiterweb-moderno/issues) dizendo:

- qual tela (o caminho no menu, por exemplo "Matrícula > Fazer Matrícula");
- o que você tentou fazer e o que aconteceu;
- navegador e aparelho;
- se a casca estava instalada como extensão ou userscript.

**Antes de anexar um print, cubra nome, número USP, notas e qualquer dado pessoal, seu ou de outra pessoa.**

## Regras do projeto

Estas regras não têm exceção, porque o projeto roda dentro de uma sessão logada de um sistema acadêmico:

1. **Só aparência.** O script reorganiza e explica a tela. Ele nunca envia, salva, confirma ou remove nada por conta própria. Toda ação que grava no Júpiter precisa partir de um clique do usuário e passar pelo controle original da página.
2. **Nada sai do navegador.** Sem requisições para servidores de terceiros, sem analytics, sem fontes ou scripts externos.
3. **Nenhuma permissão nova.** A extensão só declara o endereço `https://uspdigital.usp.br/jupiterweb/*`.
4. **Sem dados pessoais no repositório.** Nem em código, nem em testes, nem em prints, nem em issues.
5. **A tela original tem que continuar funcionando.** Se um seletor não existir, o trecho correspondente não faz nada. Nunca esconda um controle sem oferecer o equivalente.
6. **Acessível.** Tudo navegável por teclado, foco visível, texto em vez de só cor, alvos de toque com pelo menos 44px.

## Para programar

O projeto é um arquivo só, [jupiterweb-moderno.user.js](jupiterweb-moderno.user.js), sem build e sem dependências. Ele serve ao mesmo tempo de userscript e de content script da extensão.

1. Instale o Tampermonkey e crie um script novo colando o conteúdo do arquivo.
2. Edite, salve e recarregue a página do Júpiter.
3. Para descobrir como uma tela funciona, leia o JavaScript que ela carrega. Os arquivos em `/jupiterweb/javascript/` são públicos e mostram quais botões só consultam e quais gravam.

Ao escrever:

- Um bloco por tela, começando por um `if` que confirma que os elementos existem.
- Reaproveite os elementos e handlers do Júpiter em vez de recriar formulários.
- As listas do Júpiter chegam por AJAX depois do carregamento: use `aoMudarOpcoes` ou um observador, não um tempo fixo.
- Use `textContent` para qualquer texto que venha da página. `innerHTML` só com texto fixo do próprio script.
- Classes e ids do projeto começam com `jm-`.
- Comentário só para explicar o porquê que o código não mostra.

Antes de abrir o pull request:

```bash
node --check jupiterweb-moderno.user.js
```

```bash
npx web-ext lint --ignore-files "dist/**" README.md
```

Diga no pull request em quais telas, navegadores e larguras você testou, e o que não conseguiu testar. Commits em [Conventional Commits](https://www.conventionalcommits.org/pt-br/) (`feat:`, `fix:`, `docs:`).
