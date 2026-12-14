/* Marmoraria Real | LP QH4 Growth | interações da página */
(function () {
  "use strict";
  var CFG = window.QH4_CONFIG;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  /* Pasta das fotos: calculada a partir do próprio main.js (…/assets/js/ -> …/assets/img/),
     funciona na raiz, em /porto-alegre/ ou em qualquer subpasta da hospedagem. */
  var IMG = CFG.imgBase || (function () {
    var s = document.currentScript || document.querySelector('script[src*="assets/js/main.js"]');
    try { return new URL("../img/", s.src).href; } catch (e) { return "assets/img/"; }
  })();

  /* ------------------------------------------------------------------
     Dados da biblioteca de rochas
     Nomes e ambientes vêm das fotos enviadas pelo cliente.
     Textos de família são características gerais de cada tipo de rocha.
     ------------------------------------------------------------------ */
  var FAMILIAS = [
    { id: "quartzitos", nome: "Quartzitos", sw: "#cfc6b8",
      desc: "Rocha natural de alta dureza, com boa resistência a riscos e ao calor do dia a dia. É a escolha para bancadas de cozinha, ilhas e áreas gourmet que recebem uso intenso.",
      traz: "Alta dureza, resistência a riscos e ao calor, desenho natural único em cada chapa" },
    { id: "dolomiticos", nome: "Mármores dolomíticos", sw: "#ece9e4",
      desc: "Mármores com alto teor de dolomita, mais duros e menos porosos que os mármores calcíticos. Mantêm a elegância dos veios do mármore com mais segurança no uso.",
      traz: "Veios elegantes, mais dureza que o mármore calcítico, ótimo para banheiros, lareiras e revestimentos" },
    { id: "importados", nome: "Mármores importados", sw: "#1f1d1c",
      desc: "Pedras de origem internacional, com cores e desenhos que não se encontram nas rochas nacionais. Viram a peça de destaque de um lavabo, de um painel ou de uma bancada.",
      traz: "Cores intensas e desenhos marcantes para peças de destaque" },
    { id: "quartzo", nome: "Quartzo", sw: "#f6f5f2",
      desc: "Superfície compacta de quartzo, com cor uniforme e baixa porosidade. Fácil de limpar e de combinar, é indicada para quem quer um visual contínuo e manutenção simples. Evite apoiar panelas quentes direto na superfície.",
      traz: "Cor uniforme, baixa porosidade e limpeza fácil" },
    { id: "naturais", nome: "Granitos, basaltos e travertinos", sw: "#8c7e6c",
      desc: "Rochas clássicas, cada uma com seu caráter: o granito pela resistência, o basalto pela textura e pela tradição gaúcha, o travertino pelos poros naturais e tons de terra.",
      traz: "Durabilidade, textura e aparência natural, inclusive em revestimentos" },
    { id: "ultracompactas", nome: "Lâminas ultracompactas", sw: "#dcdad6",
      desc: "Placas de grande formato e baixa espessura, com alta resistência a manchas, riscos e calor. Permitem ilhas e painéis com visual contínuo.",
      traz: "Grandes formatos, alta resistência e visual contínuo" }
  ];
  var MATERIAIS = [
    { id: "kouros", fam: "quartzitos", nome: "Quartzito Kouros Escovado", fotos: ["quartzito-kouros-1", "quartzito-kouros-churrasqueira", "quartzito-kouros-2", "quartzito-kouros-escada"], amb: "Cozinha com ilha, churrasqueira, nicho e escada" },
    { id: "krystalus", fam: "quartzitos", nome: "Quartzito Krystalus", fotos: ["quartzito-krystalus-2", "quartzito-krystalus-1"], amb: "Lavabo com cuba esculpida e iluminação que atravessa a pedra" },
    { id: "montblanc", fam: "quartzitos", nome: "Quartzito Mont Blanc", fotos: ["quartzito-mont-blanc-2", "quartzito-mont-blanc-1", "quartzito-mont-blanc-lareira"], amb: "Cozinha, ilha e revestimento de lareira" },
    { id: "allure", fam: "quartzitos", nome: "Quartzito Allure", fotos: ["quartzito-allure-2", "quartzito-allure-1"], amb: "Revestimento de parede em hall e lavabo" },
    { id: "perla", fam: "quartzitos", nome: "Quartzito Perla Santana Escovado", fotos: ["quartzito-perla-santana-2", "quartzito-perla-santana-1"], amb: "Banheiro, bancada com cubas e revestimento" },
    { id: "kalahari", fam: "quartzitos", nome: "Quartzito Kalahari", fotos: ["quartzito-kalahari"], amb: "Bancada de banheiro com frontão" },
    { id: "calacata", fam: "dolomiticos", nome: "Dolomítico Branco Paraná Calacata", fotos: ["dolomitico-calacata-cozinha", "dolomitico-calacata-ilha", "dolomitico-calacata-sala"], amb: "Cozinha, ilha, sala com lareira e banheiro" },
    { id: "montecristo", fam: "dolomiticos", nome: "Dolomítico Branco Paraná Monte Cristo", fotos: ["dolomitico-monte-cristo-2", "dolomitico-monte-cristo-3", "dolomitico-monte-cristo-1"], amb: "Cozinha gourmet, ilha e bancadas" },
    { id: "albapietra", fam: "dolomiticos", nome: "Dolomítico Alba Pietra Escovado", fotos: ["dolomitico-alba-pietra-1", "dolomitico-alba-pietra-2"], amb: "Banheiros com bancada e revestimento de parede" },
    { id: "monet", fam: "dolomiticos", nome: "Dolomítico Monet Supremo Escovado", fotos: ["dolomitico-monet-supremo-2", "dolomitico-monet-supremo-1"], amb: "Cozinha com ilha e bancada" },
    { id: "valentino", fam: "dolomiticos", nome: "Dolomítico Valentino", fotos: ["dolomitico-valentino-escada"], amb: "Escada" },
    { id: "nero", fam: "importados", nome: "Mármore Nero Marquina", fotos: ["nero-marquina-painel", "nero-marquina-1", "nero-marquina-cuba"], amb: "Painel de TV, mesa e lavabo" },
    { id: "guatemala", fam: "importados", nome: "Mármore Verde Guatemala", fotos: ["verde-guatemala-1", "verde-guatemala-2"], amb: "Lavabo com bancada e revestimento" },
    { id: "armani", fam: "importados", nome: "Mármore Bronze Armani", fotos: ["marmore-bronze-armani"], amb: "Lavabo com cuba esculpida" },
    { id: "qbranco", fam: "quartzo", nome: "Quartzo Branco", fotos: ["quartzo-branco-3", "quartzo-branco-1", "quartzo-branco-2"], amb: "Cozinha, ilha e bancadas de quarto e closet" },
    { id: "qcinza", fam: "quartzo", nome: "Quartzo Cinza", fotos: ["quartzo-cinza-1", "quartzo-cinza-2"], amb: "Bancada gourmet e banheiro" },
    { id: "saogabriel", fam: "naturais", nome: "Granito Preto São Gabriel", fotos: ["granito-sao-gabriel-escovado", "granito-sao-gabriel"], amb: "Cozinha, ilha e bancada gourmet" },
    { id: "basalto", fam: "naturais", nome: "Basalto Lixado", fotos: ["basalto-lixado-1", "basalto-lixado-2"], amb: "Revestimento de parede com lareira" },
    { id: "navona", fam: "naturais", nome: "Travertino Navona Bruto", fotos: ["travertino-navona-1", "travertino-navona-2"], amb: "Revestimento de lareira e sala" },
    { id: "travertino", fam: "naturais", nome: "Travertino Escovado", fotos: ["travertino-escovado-cuba"], amb: "Lavabo com cuba esculpida e saia ripada" },
    { id: "laminatto", fam: "ultracompactas", nome: "Laminatto Calacata Lugano", fotos: ["laminatto-calacata-lugano"], amb: "Ilha de cozinha" }
  ];
  var porId = {}; MATERIAIS.forEach(function (m) { porId[m.id] = m; });
  var famPorId = {}; FAMILIAS.forEach(function (f) { famPorId[f.id] = f; });

  /* ---------------- WhatsApp ---------------- */
  // O link abre pelo próprio href (funciona em qualquer navegador); aqui só garantimos a URL e rastreamos.
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-wa]");
    if (!a) return;
    a.href = window.qh4WaUrl(CFG.whatsapp.principal, a.getAttribute("data-msg") || CFG.defaultMsg);
    a.target = "_blank"; a.rel = "noopener";
    window.qh4Track("whatsapp_click", { wa_local: a.getAttribute("data-wa") });
  });
  $$("[data-wa]").forEach(function (a) { a.setAttribute("href", window.qh4WaUrl(CFG.whatsapp.principal, a.getAttribute("data-msg") || CFG.defaultMsg)); a.setAttribute("target", "_blank"); a.setAttribute("rel", "noopener"); });

  /* ---------------- Topo e menu ---------------- */
  var topo = $("#topo"), menuBtn = $(".topo__menu"), nav = $("#menu");
  function onScroll() {
    topo.classList.toggle("is-solido", window.scrollY > 40);
    var hero = $(".hero__media img");
    if (hero && window.scrollY < window.innerHeight && !reduz) hero.style.setProperty("--py", (window.scrollY * 0.18) + "px");
  }
  var reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  menuBtn.addEventListener("click", function () {
    var ab = nav.classList.toggle("is-aberto");
    menuBtn.setAttribute("aria-expanded", ab ? "true" : "false");
  });
  $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("is-aberto"); menuBtn.setAttribute("aria-expanded", "false"); }); });

  /* ---------------- Reveal ---------------- */
  if ("IntersectionObserver" in window && !reduz) {
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-visivel"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    $$(".reveal").forEach(function (el) { io.observe(el); });
  } else { $$(".reveal").forEach(function (el) { el.classList.add("is-visivel"); }); }

  /* ---------------- Biblioteca de rochas ---------------- */
  var elFam = $("#bibFamilias"), elLista = $("#bibLista"), elImg = $("#bibImg"), elThumbs = $("#bibThumbs"), elFicha = $("#bibFicha");
  var famAtual = "quartzitos";

  function trocarImg(src, alt) {
    elImg.classList.add("is-saindo");
    var pre = new Image();
    pre.onload = function () { elImg.src = src; elImg.alt = alt; requestAnimationFrame(function () { elImg.classList.remove("is-saindo"); }); };
    pre.src = src;
  }
  function mostrarMaterial(id, rastrear) {
    var m = porId[id], f = famPorId[m.fam];
    $$(".bib__mat", elLista).forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.id === id ? "true" : "false"); });
    trocarImg(IMG + m.fotos[0] + ".webp", m.nome + ": " + m.amb);
    elThumbs.innerHTML = "";
    if (m.fotos.length > 1) m.fotos.forEach(function (ft, i) {
      var b = document.createElement("button");
      b.type = "button"; b.setAttribute("aria-pressed", i === 0 ? "true" : "false"); b.setAttribute("aria-label", "Foto " + (i + 1) + " de " + m.nome);
      b.innerHTML = '<img src="' + IMG + ft + '.webp" alt="" width="76" height="56" loading="lazy">';
      b.addEventListener("click", function () {
        $$("button", elThumbs).forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true");
        trocarImg(IMG + ft + ".webp", m.nome + ": " + m.amb);
      });
      elThumbs.appendChild(b);
    });
    var msg = "Olá! Vi o " + m.nome + " no site da Marmoraria Real e gostaria de conversar sobre um projeto com esse material.";
    elFicha.innerHTML =
      '<p class="bib__fam-nome">' + f.nome + '</p>' +
      '<h3 class="bib__nome">' + m.nome + '</h3>' +
      '<p class="bib__desc">' + f.desc + '</p>' +
      '<dl><div><dt>Onde aplicamos</dt><dd>' + m.amb + '</dd></div>' +
      '<div><dt>O que a família oferece</dt><dd>' + f.traz + '</dd></div></dl>' +
      '<a class="btn btn--real" href="' + window.qh4WaUrl(CFG.whatsapp.principal, msg) + '" data-wa="biblioteca" data-msg="' + msg.replace(/"/g, "&quot;") + '">Conversar sobre este material</a>';
    if (rastrear) window.qh4Track("material_view", { material: m.nome });
  }
  function mostrarFamilia(fid, rastrear) {
    famAtual = fid;
    $$(".bib__fam", elFam).forEach(function (b) { b.setAttribute("aria-selected", b.dataset.f === fid ? "true" : "false"); });
    elLista.innerHTML = "";
    var lista = MATERIAIS.filter(function (m) { return m.fam === fid; });
    lista.forEach(function (m) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "bib__mat"; b.dataset.id = m.id; b.textContent = m.nome.replace(/^(Quartzito|Dolomítico|Mármore) /, "");
      b.addEventListener("click", function () { mostrarMaterial(m.id, true); });
      elLista.appendChild(b);
    });
    mostrarMaterial(lista[0].id, rastrear);
  }
  FAMILIAS.forEach(function (f) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "bib__fam"; b.dataset.f = f.id; b.setAttribute("role", "tab");
    b.innerHTML = '<i style="--sw:' + f.sw + '"></i>' + f.nome;
    b.addEventListener("click", function () { mostrarFamilia(f.id, true); });
    elFam.appendChild(b);
  });
  mostrarFamilia(famAtual, false);

  // Material do formulário
  var selMat = $("#fMaterial");
  FAMILIAS.forEach(function (f) {
    var g = document.createElement("optgroup"); g.label = f.nome;
    MATERIAIS.filter(function (m) { return m.fam === f.id; }).forEach(function (m) { var o = document.createElement("option"); o.textContent = m.nome; g.appendChild(o); });
    selMat.appendChild(g);
  });

  /* ---------------- Guia de escolha ---------------- */
  var REGRAS = {
    // [ambiente][prioridade][tom] -> material
    cozinha: { resistencia: { claro: "montblanc", escuro: "kouros", natural: "perla" },
               visual: { claro: "calacata", escuro: "nero", natural: "montecristo" },
               pratico: { claro: "qbranco", escuro: "saogabriel", natural: "qcinza" } },
    banheiro: { resistencia: { claro: "kalahari", escuro: "saogabriel", natural: "perla" },
                visual: { claro: "krystalus", escuro: "nero", natural: "guatemala" },
                pratico: { claro: "qbranco", escuro: "qcinza", natural: "albapietra" } },
    sala: { resistencia: { claro: "montblanc", escuro: "kouros", natural: "basalto" },
            visual: { claro: "calacata", escuro: "nero", natural: "navona" },
            pratico: { claro: "laminatto", escuro: "saogabriel", natural: "navona" } },
    escada: { resistencia: { claro: "valentino", escuro: "saogabriel", natural: "basalto" },
              visual: { claro: "valentino", escuro: "kouros", natural: "basalto" },
              pratico: { claro: "valentino", escuro: "saogabriel", natural: "basalto" } }
  };
  var ROT = { cozinha: "cozinha, ilha ou gourmet", banheiro: "banheiro ou lavabo", sala: "sala, lareira ou parede", escada: "escada, piso ou área externa",
              resistencia: "resistência no dia a dia", visual: "visual marcante", pratico: "cor uniforme e manutenção simples",
              claro: "tons claros", escuro: "tons escuros", natural: "tons naturais" };
  var resp = [], passos = $$(".guia__passo"), barra = $("#guiaBarra"), iniciouGuia = false;
  function irPasso(n) {
    passos.forEach(function (p) { p.classList.toggle("is-ativo", +p.dataset.passo === n); });
    barra.style.width = (n / 3 * 100) + "%";
  }
  $$(".guia__ops button").forEach(function (b) {
    b.addEventListener("click", function () {
      var p = +b.closest(".guia__passo").dataset.passo;
      resp[p] = b.dataset.v;
      if (p < 2) { irPasso(p + 1); return; }
      var id = REGRAS[resp[0]][resp[1]][resp[2]], m = porId[id], f = famPorId[m.fam];
      var msg = "Olá! Fiz o guia de escolha no site da Marmoraria Real. Ambiente: " + ROT[resp[0]] + ". Prioridade: " + ROT[resp[1]] + ". Tom: " + ROT[resp[2]] + ". A sugestão foi " + m.nome + ". Pode me orientar?";
      $("#guiaRes").innerHTML =
        '<img src="' + IMG + m.fotos[0] + '.webp" alt="' + m.nome + '" width="150" height="190" loading="lazy">' +
        '<div><p class="bib__fam-nome">Um bom ponto de partida</p><h3>' + m.nome + '</h3>' +
        '<p>' + f.nome + ': ' + f.traz.charAt(0).toLowerCase() + f.traz.slice(1) + '.</p><p>Para ' + ROT[resp[0]] + ', com foco em ' + ROT[resp[1]] + ' e ' + ROT[resp[2]] + '. O consultor confirma a escolha considerando o seu projeto e o investimento.</p>' +
        '<div class="guia__acoes"><a class="btn btn--real" href="#" data-wa="guia" data-msg="' + msg.replace(/"/g, "&quot;") + '">Conversar sobre essa sugestão</a>' +
        '<button type="button" class="guia__refazer">Refazer</button></div></div>';
      $(".guia__refazer").addEventListener("click", function () { resp = []; irPasso(0); });
      irPasso(3);
      window.qh4Track("guia_resultado", { material: m.nome, ambiente: resp[0], prioridade: resp[1], tom: resp[2] });
      if (selMat) selMat.value = m.nome;
    });
  });

  /* ---------------- Projetos ---------------- */
  var PROJ = [
    ["dolomitico-monte-cristo-2", "Dolomítico Branco Paraná Monte Cristo", "cozinha", "a"],
    ["quartzito-krystalus-2", "Quartzito Krystalus", "banheiro", "b"],
    ["dolomitico-valentino-escada", "Dolomítico Valentino", "escada", "b"],
    ["quartzito-kouros-1", "Quartzito Kouros Escovado", "cozinha", "c"],
    ["travertino-navona-1", "Travertino Navona Bruto", "sala", "c"],
    ["verde-guatemala-1", "Mármore Verde Guatemala", "banheiro", "c"],
    ["nero-marquina-painel", "Mármore Nero Marquina", "sala", "b"],
    ["travertino-escovado-cuba", "Travertino Escovado", "banheiro", "b"],
    ["dolomitico-calacata-cozinha", "Dolomítico Branco Paraná Calacata", "cozinha", "a"],
    ["basalto-lixado-1", "Basalto Lixado", "sala", "c"],
    ["quartzo-branco-3", "Quartzo Branco", "cozinha", "c"],
    ["dolomitico-alba-pietra-1", "Dolomítico Alba Pietra Escovado", "banheiro", "c"],
    ["dolomitico-monet-supremo-2", "Dolomítico Monet Supremo Escovado", "cozinha", "a"],
    ["quartzito-kouros-escada", "Quartzito Kouros Escovado", "escada", "b"],
    ["quartzito-mont-blanc-lareira", "Quartzito Mont Blanc", "sala", "b"],
    ["granito-sao-gabriel-escovado", "Granito Preto São Gabriel Escovado", "cozinha", "c"],
    ["quartzito-perla-santana-2", "Quartzito Perla Santana Escovado", "banheiro", "c"],
    ["quartzo-branco-1", "Quartzo Branco", "cozinha", "c"]
  ];
  var grade = $("#projGrade");
  PROJ.forEach(function (p) {
    var fig = document.createElement("figure");
    fig.className = "proj__item reveal " + p[3]; fig.dataset.amb = p[2]; fig.tabIndex = 0;
    fig.innerHTML = '<img src="' + IMG + p[0] + '.webp" alt="Projeto em ' + p[1] + '" loading="lazy" width="800" height="600"><figcaption>' + p[1] + '</figcaption>';
    fig.addEventListener("click", function () { abrirLb(IMG + p[0] + ".webp", p[1]); });
    fig.addEventListener("keydown", function (e) { if (e.key === "Enter") abrirLb(IMG + p[0] + ".webp", p[1]); });
    grade.appendChild(fig);
  });
  $$(".proj__item").forEach(function (el) { if (typeof io !== "undefined") io.observe(el); else el.classList.add("is-visivel"); });
  $$(".proj__filtros button").forEach(function (b) {
    b.addEventListener("click", function () {
      $$(".proj__filtros button").forEach(function (x) { x.classList.toggle("is-ativo", x === b); });
      var f = b.dataset.f;
      $$(".proj__item").forEach(function (it) { it.classList.toggle("is-oculto", f !== "todos" && it.dataset.amb !== f); it.classList.add("is-visivel"); });
    });
  });

  /* ---------------- Lightbox ---------------- */
  var lb = $("#lb");
  function abrirLb(src, leg) { $("#lbImg").src = src; $("#lbImg").alt = leg; $("#lbLeg").textContent = leg; lb.hidden = false; $(".lb__fechar").focus(); }
  function fecharLb() { lb.hidden = true; }
  lb.addEventListener("click", function (e) { if (e.target === lb || e.target.classList.contains("lb__fechar")) fecharLb(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !lb.hidden) fecharLb(); });

  /* ---------------- Formulário ---------------- */
  var form = $("#formOrc"), btn = $("#fBtn"), nota = $("#fNota"), tel = $("#fWhats"), comecou = false;
  tel.addEventListener("input", function () {
    var d = tel.value.replace(/\D/g, "").slice(0, 11), r = d;
    if (d.length > 2) r = "(" + d.slice(0, 2) + ") " + d.slice(2);
    if (d.length > 6) r = "(" + d.slice(0, 2) + ") " + d.slice(2, d.length === 11 ? 7 : 6) + "-" + d.slice(d.length === 11 ? 7 : 6);
    tel.value = r;
  });
  function ambientes() { return $$('input[name="ambiente"]:checked', form).map(function (i) { return i.value; }); }
  function validar() {
    var ok = form.checkValidity() && ambientes().length > 0;
    btn.disabled = !ok;
    nota.textContent = ok ? "Tudo certo. Ao enviar, você segue para o WhatsApp." : "Preencha os campos e marque ao menos um ambiente para liberar o envio.";
    return ok;
  }
  ["input", "change"].forEach(function (ev) {
    form.addEventListener(ev, function (e) {
      if (!comecou) { comecou = true; window.qh4Track("form_start", {}); }
      if (e.target.classList) e.target.classList.toggle("is-erro", e.target.value && !e.target.checkValidity());
      validar();
    });
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!validar()) return;
    var fd = new FormData(form), reg = fd.get("regiao");
    var regTxt = form.querySelector('#fRegiao option[value="' + reg + '"]').textContent;
    var dados = {
      nome: fd.get("nome").trim(), whatsapp: fd.get("whatsapp"), regiao: regTxt, cidade: fd.get("cidade").trim(),
      ambientes: ambientes().join(", "), fase: fd.get("fase"), material: fd.get("material") || "Quero indicação",
      mensagem: (fd.get("mensagem") || "").trim(), origem: "LP Marmoraria Real", pagina: location.href
    };
    var numero = CFG.whatsapp[reg] || CFG.whatsapp.principal;
    var msgCompleta = "Olá! Preenchi o formulário no site da Marmoraria Real.\n\n" +
      "Nome: " + dados.nome + "\nWhatsApp: " + dados.whatsapp + "\nRegião: " + dados.regiao + "\nCidade: " + dados.cidade +
      "\nAmbientes: " + dados.ambientes + "\nFase da obra: " + dados.fase + "\nMaterial: " + dados.material +
      (dados.mensagem ? "\nMensagem: " + dados.mensagem : "");
    btn.disabled = true; btn.textContent = "Enviando...";
    window.qh4Track("generate_lead", { regiao: reg, fase: dados.fase, material: dados.material });
    var destino = { numero: numero, msg: CFG.webhookUrl ? CFG.thankYouMsg : msgCompleta };
    try { sessionStorage.setItem("qh4_wa", JSON.stringify(destino)); } catch (err) {}
    var ir = function () { location.href = (CFG.obrigadoUrl || "obrigado.html") + "?r=" + encodeURIComponent(reg) + "&n=" + numero; };
    if (CFG.webhookUrl) {
      fetch(CFG.webhookUrl, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(dados) })
        .then(ir, ir);
      setTimeout(ir, 2500);
    } else { ir(); }
  });
})();
