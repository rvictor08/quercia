/* ==========================================================================
   ADEGA DO FRANCO — Lógica da aplicação
   Baunilha pura. Sem dependências, sem build.
   ========================================================================== */
(function () {
  "use strict";

  const $  = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));

  const moeda = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  /* Armazenamento tolerante a falhas (modo anônimo, cookies bloqueados) */
  const guarda = {
    ler(chave) {
      try { return window.localStorage.getItem(chave); } catch (e) { return null; }
    },
    gravar(chave, valor) {
      try { window.localStorage.setItem(chave, valor); } catch (e) { /* segue o baile */ }
    }
  };

  /* ------------------------------------------------------------------
     1. PORTA DE IDADE
     ------------------------------------------------------------------ */
  function iniciarPortao() {
    const portao = $("#portao");
    if (!portao) return;

    if (guarda.ler("adf_idade") === "ok") {
      portao.hidden = true;
      document.body.classList.remove("travado");
      return;
    }

    document.body.classList.add("travado");

    $("#portao-sim").addEventListener("click", () => {
      guarda.gravar("adf_idade", "ok");
      portao.hidden = true;
      document.body.classList.remove("travado");
    });

    $("#portao-nao").addEventListener("click", () => {
      $("#portao-recusa").style.display = "block";
      $("#portao-acoes").style.display = "none";
    });
  }

  /* ------------------------------------------------------------------
     2. CABEÇALHO E MENU
     ------------------------------------------------------------------ */
  function iniciarTopo() {
    const topo = $("#topo");
    const alvo = 40;

    const aoRolar = () => topo.classList.toggle("rolado", window.scrollY > alvo);
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });

    const botao = $("#hamburguer");
    const nav = $("#nav-principal");

    botao.addEventListener("click", () => {
      const aberto = nav.classList.toggle("aberto");
      botao.setAttribute("aria-expanded", String(aberto));
    });

    $$(".topo__link", nav).forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("aberto");
        botao.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ------------------------------------------------------------------
     3. PARTÍCULAS DO HERO
     ------------------------------------------------------------------ */
  function iniciarParticulas() {
    const palco = $("#particulas");
    if (!palco) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const total = window.innerWidth < 700 ? 14 : 26;
    let html = "";
    for (let i = 0; i < total; i++) {
      const esq = Math.random() * 100;
      const dur = 13 + Math.random() * 16;
      const atraso = Math.random() * 20;
      const tam = 1.5 + Math.random() * 2.6;
      const desvio = (Math.random() * 130 - 65).toFixed(0);
      html += `<b style="left:${esq.toFixed(2)}%;width:${tam.toFixed(1)}px;height:${tam.toFixed(1)}px;` +
              `animation-duration:${dur.toFixed(1)}s;animation-delay:-${atraso.toFixed(1)}s;--desvio:${desvio}px"></b>`;
    }
    palco.innerHTML = html;
  }

  /* ------------------------------------------------------------------
     4. CATÁLOGO
     ------------------------------------------------------------------ */
  let filtroAtivo = "todos";

  function montarFiltros() {
    const caixa = $("#filtros");
    caixa.innerHTML = CATEGORIAS.map((c) =>
      `<button class="filtro" type="button" data-cat="${c.id}" aria-pressed="${c.id === "todos"}">${c.nome}</button>`
    ).join("");

    caixa.addEventListener("click", (ev) => {
      const botao = ev.target.closest(".filtro");
      if (!botao) return;
      filtroAtivo = botao.dataset.cat;
      $$(".filtro", caixa).forEach((b) => b.setAttribute("aria-pressed", String(b === botao)));
      montarGrade();
    });
  }

  function cardProduto(p) {
    const esgotado = p.estoque === false;
    const temLink = p.pagamento && p.pagamento.trim() !== "";

    let botoes;
    if (esgotado) {
      botoes = '<button class="btn" type="button" disabled style="opacity:.4;cursor:not-allowed">Esgotado</button>';
    } else {
      botoes = `<button class="btn" type="button" data-add="${p.id}">Adicionar</button>`;
      if (temLink) {
        botoes += `<a class="btn btn--solido" href="${p.pagamento}" target="_blank" rel="noopener">Comprar agora</a>`;
      }
    }

    return `
      <article class="placa revela">
        <div class="placa__figura">
          <img src="${p.imagem}" alt="${p.nome}" loading="lazy" width="300" height="480">
        </div>
        <p class="placa__cat">${p.rotulo}</p>
        <h3 class="placa__nome">${p.nome}</h3>
        <p class="placa__desc">${p.descricao}</p>
        <div class="placa__rodape">
          <p class="placa__preco">${moeda(p.preco)}</p>
          <p class="placa__volume">${p.volume}</p>
          <div class="placa__botoes">${botoes}</div>
        </div>
      </article>`;
  }

  function montarGrade() {
    const alvo = $("#catalogo-lista");

    // Filtro numa seção específica: grade simples, sem cabeçalho.
    if (filtroAtivo !== "todos") {
      const lista = PRODUTOS.filter((p) => p.secao === filtroAtivo);
      alvo.innerHTML = lista.length
        ? `<div class="grade">${lista.map(cardProduto).join("")}</div>`
        : '<p class="vazio">Nada nesta prateleira por enquanto. Escolha outra seção.</p>';
      observarRevelacao();
      return;
    }

    // "Tudo": agrupa por seção, na ordem definida em SECOES.
    const blocos = SECOES.map((s) => {
      const lista = PRODUTOS.filter((p) => p.secao === s.id);
      if (!lista.length) return "";
      const rotulo = lista.length === 1 ? "1 item" : `${lista.length} itens`;
      return `
        <section class="grupo" id="secao-${s.id}">
          <header class="grupo__cabeca revela">
            <h3 class="grupo__titulo">${s.nome}</h3>
            <span class="grupo__regua" aria-hidden="true"></span>
            <span class="grupo__conta">${rotulo}</span>
          </header>
          <div class="grade">${lista.map(cardProduto).join("")}</div>
        </section>`;
    }).join("");

    alvo.innerHTML = blocos || '<p class="vazio">Catálogo vazio.</p>';
    observarRevelacao();
  }

  /* ------------------------------------------------------------------
     5. CARRINHO
     ------------------------------------------------------------------ */
  let carrinho = [];

  function carregarCarrinho() {
    try {
      const cru = guarda.ler("adf_carrinho");
      carrinho = cru ? JSON.parse(cru) : [];
      if (!Array.isArray(carrinho)) carrinho = [];
      // descarta itens que saíram do catálogo
      carrinho = carrinho.filter((i) => PRODUTOS.some((p) => p.id === i.id));
    } catch (e) {
      carrinho = [];
    }
  }

  function salvarCarrinho() {
    guarda.gravar("adf_carrinho", JSON.stringify(carrinho));
  }

  function adicionar(id) {
    const produto = PRODUTOS.find((p) => p.id === id);
    if (!produto || produto.estoque === false) return;

    const existente = carrinho.find((i) => i.id === id);
    if (existente) existente.qtd += 1;
    else carrinho.push({ id: id, qtd: 1 });

    salvarCarrinho();
    desenharCarrinho();
    recado(produto.nome + " no carrinho");
  }

  function mudarQtd(id, delta) {
    const item = carrinho.find((i) => i.id === id);
    if (!item) return;
    item.qtd += delta;
    if (item.qtd <= 0) carrinho = carrinho.filter((i) => i.id !== id);
    salvarCarrinho();
    desenharCarrinho();
  }

  function remover(id) {
    carrinho = carrinho.filter((i) => i.id !== id);
    salvarCarrinho();
    desenharCarrinho();
  }

  function totalCarrinho() {
    return carrinho.reduce((soma, i) => {
      const p = PRODUTOS.find((x) => x.id === i.id);
      return soma + (p ? p.preco * i.qtd : 0);
    }, 0);
  }

  function desenharCarrinho() {
    const corpo = $("#gaveta-corpo");
    const pe = $("#gaveta-pe");
    const contador = $("#contador");

    const pecas = carrinho.reduce((s, i) => s + i.qtd, 0);
    contador.textContent = String(pecas);
    contador.style.display = pecas ? "grid" : "none";

    if (!carrinho.length) {
      corpo.innerHTML = '<p class="gaveta__vazio">Seu carrinho está vazio.<br>Escolha uma garrafa na prateleira.</p>';
      pe.style.display = "none";
      return;
    }

    corpo.innerHTML = carrinho.map((item) => {
      const p = PRODUTOS.find((x) => x.id === item.id);
      const temLink = p.pagamento && p.pagamento.trim() !== "";
      return `
        <div class="item">
          <div class="item__foto"><img src="${p.imagem}" alt="" loading="lazy"></div>
          <div>
            <h4 class="item__nome">${p.nome}</h4>
            <p class="item__preco">${moeda(p.preco)} · ${p.volume}</p>
            <div class="item__qtd">
              <button type="button" data-menos="${p.id}" aria-label="Diminuir">&minus;</button>
              <span>${item.qtd}</span>
              <button type="button" data-mais="${p.id}" aria-label="Aumentar">+</button>
            </div>
          </div>
          <div class="item__lado">
            <strong class="item__total">${moeda(p.preco * item.qtd)}</strong>
            ${temLink ? `<a class="item__pagar" href="${p.pagamento}" target="_blank" rel="noopener">Pagar este item</a>` : ""}
            <button class="item__remover" type="button" data-remover="${p.id}">Remover</button>
          </div>
        </div>`;
    }).join("");

    pe.style.display = "block";
    $("#soma").textContent = moeda(totalCarrinho());
  }

  function textoDoPedido() {
    const linhas = carrinho.map((i) => {
      const p = PRODUTOS.find((x) => x.id === i.id);
      return `• ${i.qtd}x ${p.nome} (${p.volume}) — ${moeda(p.preco * i.qtd)}`;
    });
    return `Olá! Quero fechar este pedido na ${LOJA.nome}:\n\n${linhas.join("\n")}\n\n` +
           `Total: ${moeda(totalCarrinho())}`;
  }

  function iniciarCarrinho() {
    const gaveta = $("#gaveta");
    const veu = $("#veu");

    const abrir = () => { gaveta.classList.add("ativo"); veu.classList.add("ativo"); document.body.classList.add("travado"); };
    const fechar = () => { gaveta.classList.remove("ativo"); veu.classList.remove("ativo"); document.body.classList.remove("travado"); };

    $("#abrir-carrinho").addEventListener("click", abrir);
    $("#fechar-carrinho").addEventListener("click", fechar);
    veu.addEventListener("click", fechar);
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") fechar(); });

    // Adicionar a partir da grade
    $("#catalogo-lista").addEventListener("click", (ev) => {
      const botao = ev.target.closest("[data-add]");
      if (botao) adicionar(botao.dataset.add);
    });

    // Controles dentro da gaveta
    $("#gaveta-corpo").addEventListener("click", (ev) => {
      const mais = ev.target.closest("[data-mais]");
      const menos = ev.target.closest("[data-menos]");
      const rem = ev.target.closest("[data-remover]");
      if (mais) mudarQtd(mais.dataset.mais, 1);
      if (menos) mudarQtd(menos.dataset.menos, -1);
      if (rem) remover(rem.dataset.remover);
    });

    // Fechar pedido pelo WhatsApp
    $("#fechar-zap").addEventListener("click", () => {
      if (!carrinho.length) return;
      const url = `https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent(textoDoPedido())}`;
      window.open(url, "_blank", "noopener");
    });

    // Pagar tudo no Mercado Pago (se houver link geral configurado)
    const botaoMP = $("#fechar-mp");
    if (LOJA.pagamentoCarrinho && LOJA.pagamentoCarrinho.trim() !== "") {
      botaoMP.href = LOJA.pagamentoCarrinho;
    } else {
      botaoMP.remove();
      $("#fechar-zap").classList.add("btn--solido");
    }

    carregarCarrinho();
    desenharCarrinho();
  }

  /* ------------------------------------------------------------------
     6. RECADO FLUTUANTE
     ------------------------------------------------------------------ */
  let recadoTimer;
  function recado(texto) {
    const caixa = $("#recado");
    caixa.textContent = texto;
    caixa.classList.add("ativo");
    clearTimeout(recadoTimer);
    recadoTimer = setTimeout(() => caixa.classList.remove("ativo"), 2400);
  }

  /* ------------------------------------------------------------------
     7. HORÁRIOS E STATUS AO VIVO
     ------------------------------------------------------------------ */
  function formatarHora(min) {
    if (min >= 24 * 60) return "00:00";
    const h = Math.floor(min / 60);
    const m = min % 60;
    return String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0");
  }

  function montarHorarios() {
    const corpo = $("#tabela-horarios");
    const hoje = new Date().getDay();

    corpo.innerHTML = LOJA.horarios.map((h, i) => {
      const marca = i === hoje ? ' class="hoje"' : "";
      const valor = h.fechado
        ? '<td class="fechou">Fechado</td>'
        : `<td>${formatarHora(h.abre)} às ${formatarHora(h.fecha)}</td>`;
      return `<tr${marca}><th scope="row">${h.dia}</th>${valor}</tr>`;
    }).join("");
  }

  function atualizarStatus() {
    const agora = new Date();
    const dia = agora.getDay();
    const minutos = agora.getHours() * 60 + agora.getMinutes();
    const h = LOJA.horarios[dia];

    const caixa = $("#status");
    const texto = $("#status-texto");

    const aberto = !h.fechado && minutos >= h.abre && minutos < h.fecha;

    caixa.classList.toggle("aberto", aberto);
    caixa.classList.toggle("fechado", !aberto);

    if (aberto) {
      texto.textContent = `Aberto agora · até ${formatarHora(h.fecha)}`;
    } else if (h.fechado) {
      texto.textContent = "Fechado hoje · abrimos terça";
    } else if (minutos < h.abre) {
      texto.textContent = `Fechado · abre às ${formatarHora(h.abre)}`;
    } else {
      texto.textContent = "Fechado agora · voltamos amanhã";
    }
  }

  /* ------------------------------------------------------------------
     8. REVELAÇÃO NO SCROLL
     ------------------------------------------------------------------ */
  let olheiro;
  function observarRevelacao() {
    if (!("IntersectionObserver" in window)) {
      $$(".revela").forEach((el) => el.classList.add("visivel"));
      return;
    }
    if (!olheiro) {
      olheiro = new IntersectionObserver((entradas) => {
        entradas.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visivel");
            olheiro.unobserve(e.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });
    }
    $$(".revela:not(.visivel)").forEach((el) => olheiro.observe(el));
  }

  /* ------------------------------------------------------------------
     9. DADOS DINÂMICOS NO HTML
     ------------------------------------------------------------------ */
  function preencherContatos() {
    $$("[data-zap]").forEach((el) => {
      el.href = `https://wa.me/${LOJA.whatsapp}?text=` +
        encodeURIComponent(`Olá! Vim pelo site da ${LOJA.nome} e queria fazer um pedido.`);
    });
    $$("[data-tel]").forEach((el) => {
      el.href = "tel:+" + LOJA.whatsapp;
      if (el.dataset.tel === "texto") el.textContent = LOJA.telefoneExibicao;
    });
    const ano = $("#ano");
    if (ano) ano.textContent = new Date().getFullYear();

    const ig = $("#link-instagram");
    if (ig) ig.href = LOJA.instagram;
    const fb = $("#link-facebook");
    if (fb) fb.href = LOJA.facebook;
  }

  /* ------------------------------------------------------------------
     10. PARTIDA
     ------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    iniciarPortao();
    iniciarTopo();
    iniciarParticulas();
    montarFiltros();
    montarGrade();
    iniciarCarrinho();
    montarHorarios();
    atualizarStatus();
    preencherContatos();
    observarRevelacao();

    setInterval(atualizarStatus, 60000);
  });
})();
