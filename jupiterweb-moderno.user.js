// ==UserScript==
// @name         JupiterWeb Moderno
// @namespace    https://github.com/castle-rcb/jupiterweb-moderno
// @version      0.1.0
// @description  Interface mais simples e responsiva para o JupiterWeb da USP. Roda so no seu navegador: nao coleta nem envia nada.
// @match        https://uspdigital.usp.br/jupiterweb/*
// @run-at       document-end
// @license      MIT
// @grant        none
// @downloadURL  https://raw.githubusercontent.com/castle-rcb/jupiterweb-moderno/main/jupiterweb-moderno.user.js
// @updateURL    https://raw.githubusercontent.com/castle-rcb/jupiterweb-moderno/main/jupiterweb-moderno.user.js
// ==/UserScript==

(() => {
  'use strict';
  if (window.top !== window || document.getElementById('jm-css')) return;

  // O Jupiter nao declara viewport, entao o celular renderiza em 980px e encolhe tudo.
  const vp = document.createElement('meta');
  vp.name = 'viewport';
  vp.content = 'width=device-width, initial-scale=1';
  document.head.appendChild(vp);

  const css = document.createElement('style');
  css.id = 'jm-css';
  css.textContent = `
    :root { --jm-azul: #0b7285; --jm-borda: #cfd4dc; --jm-fundo: #f4f6f8; --jm-alerta: #b42318; }
    body { margin: 0; background: var(--jm-fundo); color: #1b1f24;
      font: 15px/1.45 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }
    body font, body td, body label, body a, body li, body b { font-family: inherit !important; }
    #layout_conteudo font[size], #layout_conteudo td, #layout_conteudo label { font-size: 15px !important; }
    #layout_menu { width: 200px; padding: 12px 0 0 8px; box-sizing: border-box; }
    #layout_menu a, #layout_menu li { font-size: 14px !important; line-height: 1.35; }
    #layout_menu li { padding: 4px 0; }
    #layout_conteudo { padding: 16px 20px 96px 220px; }
    #layout_conteudo input[type=text], #layout_conteudo input[type=password],
    #layout_conteudo input[type=number], #layout_conteudo select {
      font-size: 16px; padding: 8px 10px; border: 1px solid var(--jm-borda); border-radius: 8px;
      background: #fff; max-width: 100%; box-sizing: border-box; }
    #layout_conteudo input[type=submit], #layout_conteudo button, .jm-btn {
      font: inherit; font-weight: 600; padding: 10px 18px; border: 0; border-radius: 8px;
      background: var(--jm-azul); color: #fff; cursor: pointer; min-height: 44px; }
    #layout_conteudo input[type=radio], #layout_conteudo input[type=checkbox] {
      width: 18px; height: 18px; vertical-align: middle; accent-color: var(--jm-azul); }
    :focus-visible { outline: 3px solid #f59f00; outline-offset: 2px; }
    #jm-menu-btn { display: none; }

    /* login */
    .jm-login { max-width: 360px; margin: 24px auto; padding: 24px; background: #fff;
      border: 1px solid var(--jm-borda); border-radius: 14px; }
    .jm-login h1 { margin: 0 0 16px; font-size: 22px; }
    .jm-login label { display: block; margin: 14px 0 4px; font-weight: 600; }
    .jm-login input[type=text], .jm-login input[type=password] { width: 100%; }
    .jm-login input[type=submit] { width: 100%; margin-top: 18px; }
    .jm-dica { margin: 4px 0 0; font-size: 13px; color: #57606a; }
    .jm-dica.jm-erro { color: var(--jm-alerta); font-weight: 600; }
    .jm-links { margin: 16px 0 0; text-align: center; font-size: 14px; }

    /* questionario de atualizacao cadastral */
    tr[id^="perfilpessoa-questionario-questao_"] > td { padding: 10px 8px; }
    tr.jm-falta > td:first-child { box-shadow: inset 4px 0 0 var(--jm-alerta); }
    div[id^="perfilpessoa-questionario-alternativa_"] { padding: 5px 0; }
    div[id^="perfilpessoa-questionario-alternativa_"] label { padding-left: 6px; cursor: pointer; }
    #jm-barra { position: fixed; left: 0; right: 0; bottom: 0; z-index: 9999; display: flex; gap: 12px;
      align-items: center; justify-content: center; padding: 10px 16px; background: #fff;
      border-top: 1px solid var(--jm-borda); box-shadow: 0 -2px 12px rgba(0,0,0,.08); }
    #jm-barra[hidden] { display: none; }

    /* matricula: disciplinas em cartoes no lugar do dropdown */
    .jm-oculto { position: absolute !important; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
    #jm-lista { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 8px; margin: 10px 0; }
    #layout_conteudo button.jm-disc { background: #fff; color: inherit; font-weight: 400; text-align: left;
      padding: 10px 12px; border: 1px solid var(--jm-borda); line-height: 1.35; }
    #layout_conteudo button.jm-disc[aria-pressed=true] { border-color: var(--jm-azul); box-shadow: 0 0 0 2px var(--jm-azul); }
    .jm-disc b { display: block; }
    .jm-disc small { display: block; margin-top: 4px; font-size: 13px; color: #57606a; }
    .jm-disc small.jm-cheia { color: var(--jm-alerta); font-weight: 600; }
    .ui-jqgrid { max-width: 100%; overflow-x: auto; }
    /* a grade corta o nome da disciplina e o paginador nao aguenta os campos grandes do tema */
    #layout_conteudo .ui-jqgrid tr.jqgrow td { white-space: normal; height: auto; padding: 6px 4px; }
    #layout_conteudo .ui-jqgrid .ui-pg-table input, #layout_conteudo .ui-jqgrid .ui-pg-table select,
    #layout_conteudo .ui-jqgrid .ui-pg-table td { font-size: 12px !important; padding: 1px 2px; border-radius: 3px; }

    @media (max-width: 760px) {
      #layout_cabecalho td[width="180"] { width: auto; }
      #layout_cabecalho img { max-width: 40vw; height: auto; }
      #jm-menu-btn { display: block; margin: 8px 12px; }
      #layout_menu { display: none; float: none; width: auto; padding: 0 12px; }
      body.jm-menu-aberto #layout_menu { display: block; }
      /* os submenus sao flyouts de hover; no toque viram arvore aberta */
      #layout_menu ul ul { position: static !important; display: block !important;
        visibility: visible !important; width: auto !important; padding-left: 16px; }
      #layout_conteudo { padding: 12px 12px 96px; }
      tr[id^="perfilpessoa-questionario-questao_"] > td {
        display: block; width: auto !important; text-align: left !important; }
    }
  `;
  document.head.appendChild(css);

  const menu = document.getElementById('layout_menu');
  if (menu) {
    const b = document.createElement('button');
    b.id = 'jm-menu-btn';
    b.className = 'jm-btn';
    b.type = 'button';
    b.textContent = 'Menu';
    b.setAttribute('aria-expanded', 'false');
    b.onclick = () => b.setAttribute('aria-expanded', document.body.classList.toggle('jm-menu-aberto'));
    menu.before(b);
  }

  // ---- Login: o campo "Usuario" e o numero USP e apaga letras em silencio, sem avisar.
  const f = document.forms.form1;
  if (f && f.codpes && f.senusu) {
    const card = document.createElement('div');
    card.className = 'jm-login';
    card.innerHTML = `
      <h1>Entrar no JúpiterWeb</h1>
      <label for="jm-codpes">Número USP</label><span data-slot="codpes"></span>
      <p class="jm-dica" id="jm-dica">Só os dígitos do seu número USP (está no cartão USP). Não é o email.</p>
      <label for="jm-senha">Senha única USP</label><span data-slot="senusu"></span>
      <p class="jm-dica">A mesma senha do email @usp.br e dos outros sistemas USP.</p>
      <span data-slot="Submit"></span>
      <p class="jm-links"><a href="esqueciSenha">Esqueci a senha</a> · <a href="primeiroAcesso">Primeiro acesso</a></p>`;
    // Reaproveita os inputs originais (com os handlers do proprio Jupiter) em vez de recriar.
    const campos = [...f.elements];
    for (const el of campos) {
      const slot = card.querySelector(`[data-slot="${el.name}"]`);
      slot ? slot.replaceWith(el) : card.appendChild(el); // hidden (url) vai junto
    }
    f.replaceChildren(card);
    Object.assign(f.codpes, { id: 'jm-codpes', inputMode: 'numeric', autocomplete: 'username', placeholder: 'ex.: 1234567' });
    f.codpes.removeAttribute('size');
    f.codpes.setAttribute('aria-describedby', 'jm-dica');
    Object.assign(f.senusu, { id: 'jm-senha', autocomplete: 'current-password' });
    f.senusu.removeAttribute('size');
    const dica = card.querySelector('#jm-dica');
    f.codpes.addEventListener('beforeinput', (e) => {
      const txt = e.data ?? e.dataTransfer?.getData('text') ?? '';
      if (/\D/.test(txt)) {
        dica.textContent = 'Aqui vai o número USP, não o email. Letras e @ são ignorados.';
        dica.classList.add('jm-erro');
        dica.setAttribute('role', 'alert');
      }
    });
    f.codpes.focus();
  }

  // ---- Matricula (graduacaoMatricula). As listas chegam por AJAX, entao reage a mudanca das <option>.
  const aoMudarOpcoes = (sel, fn) => { new MutationObserver(fn).observe(sel, { childList: true }); fn(); };
  const escolher = (sel, valor) => { sel.value = valor; sel.dispatchEvent(new Event('change', { bubbles: true })); };

  // "Programa" vem vazio mesmo quando so existe um: seleciona sozinho.
  const pgm = document.getElementById('codpgm');
  if (pgm) aoMudarOpcoes(pgm, () => {
    const reais = [...pgm.options].filter((o) => o.value);
    if (reais.length === 1 && !pgm.value) escolher(pgm, reais[0].value);
  });

  // Troca o dropdown "Disciplinas Disponiveis" por cartoes com turma, periodo ideal, creditos e vagas.
  // Clicar no cartao so seleciona (previa do horario na grade, como no original). Quem grava continua
  // sendo o botao "Adicionar disciplina selecionada na grade" do proprio Jupiter.
  const disc = document.getElementById('disciplina');
  if (disc && document.getElementById('adicionarDisciplina')) {
    const lista = document.createElement('div');
    lista.id = 'jm-lista';
    (disc.closest('p') || disc).after(lista);
    // O botao de adicionar fica abaixo de todos os cartoes; a barra fixa traz a acao para perto.
    const adicionar = document.getElementById('adicionarDisciplina');
    const barra = document.createElement('div');
    barra.id = 'jm-barra';
    barra.setAttribute('role', 'status');
    const rotulo = document.createElement('span');
    const acao = document.createElement('button');
    acao.type = 'button';
    acao.className = 'jm-btn';
    acao.textContent = 'Adicionar à grade';
    acao.onclick = () => adicionar.click();
    barra.append(rotulo, acao);
    document.body.appendChild(barra);
    const atualizarBarra = () => {
      // some com a barra em outras abas (lista invisivel) ou sem disciplina selecionada
      barra.hidden = !disc.value || !lista.offsetParent;
      rotulo.textContent = disc.value ? `${disc.value.split('|')[0]} selecionada (prévia na grade)` : '';
    };
    const render = () => {
      atualizarBarra();
      // disciplinasPossiveis e global da pagina; exige rodar no contexto da pagina (@grant none).
      const dados = new Map((window.disciplinasPossiveis || []).map((d) => [`${d.coddis}|${d.verdis}|${d.codtur}`, d]));
      const ops = [...disc.options].filter((o) => o.value);
      disc.classList.toggle('jm-oculto', ops.length > 0);
      lista.replaceChildren(...ops.map((o) => {
        const d = dados.get(o.value) || {};
        const [cod, , tur] = o.value.split('|');
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'jm-disc';
        b.setAttribute('aria-pressed', disc.value === o.value);
        const nome = document.createElement('b');
        nome.textContent = d.nomdis ? `${cod} ${d.nomdis}` : o.text;
        const info = document.createElement('small');
        info.textContent = [`Turma ${tur}`, d.numsemidl && `Período ideal ${d.numsemidl}`, d.creaul && `${d.creaul} créditos-aula`]
          .filter(Boolean).join(' · ');
        b.append(nome, info);
        if (d.numvagtur) {
          const vagas = document.createElement('small');
          vagas.textContent = `Inscritos: ${d.numins} de ${d.numvagtur} vagas`;
          vagas.classList.toggle('jm-cheia', Number(d.numins) >= Number(d.numvagtur)); // vem como string
          b.append(vagas);
        }
        b.onclick = () => { escolher(disc, o.value); render(); };
        return b;
      }));
    };
    aoMudarOpcoes(disc, render);
    document.addEventListener('click', () => setTimeout(atualizarBarra)); // troca de aba esconde a barra
  }

  // ---- Questionario obrigatorio que bloqueia todas as telas restritas ate ser enviado:
  // mostra quantas obrigatorias faltam e leva ate a proxima.
  const respondida = (tr) =>
    !!tr.querySelector('input:checked') ||
    [...tr.querySelectorAll('select, input[type=number], input[type=text], textarea')].some((e) => e.value);
  const faltantes = () => {
    const out = [];
    const lgpd = document.getElementById('perfilpessoa-aceiteLgpd');
    if (lgpd && !lgpd.checked) out.push(lgpd);
    for (const tr of document.querySelectorAll('tr[id^="perfilpessoa-questionario-questao_"]')) {
      // shortcut: obrigatoria = tem "*" no enunciado; condicional oculta = display none inline.
      // Se o Jupiter mudar essa marcacao, a contagem erra (o envio em si continua validado pelo site).
      const falta = tr.style.display !== 'none' && tr.cells[0]?.textContent.includes('*') && !respondida(tr);
      tr.classList.toggle('jm-falta', falta);
      if (falta) out.push(tr);
    }
    return out;
  };
  const enviar = document.getElementById('perfilpessoa-gravarButton');
  if (enviar) {
    const barra = document.createElement('div');
    barra.id = 'jm-barra';
    barra.setAttribute('role', 'status');
    const txt = document.createElement('span');
    const ir = document.createElement('button');
    ir.type = 'button';
    ir.className = 'jm-btn';
    barra.append(txt, ir);
    document.body.appendChild(barra);
    ir.onclick = () => {
      const alvo = faltantes()[0] || enviar;
      const painel = alvo.closest('.ui-accordion-content');
      if (painel && !painel.offsetParent) painel.previousElementSibling?.click(); // abre a secao fechada
      alvo.scrollIntoView({ behavior: 'smooth', block: 'center' });
      (alvo.matches('input,button') ? alvo : alvo.querySelector('input,select'))?.focus({ preventScroll: true });
    };
    const tick = () => {
      const n = faltantes().length;
      txt.textContent = n ? `Faltam ${n} ${n === 1 ? 'resposta obrigatória' : 'respostas obrigatórias'}` : 'Tudo respondido';
      ir.textContent = n ? 'Ir para a próxima' : 'Ir para Enviar';
    };
    document.addEventListener('change', tick);
    setInterval(tick, 1500); // as perguntas chegam por AJAX (DWR) depois do load
    tick();
  }
})();
