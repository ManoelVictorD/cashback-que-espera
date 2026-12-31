import {
  CANAIS, FONTE, FRENTES_SEMENTE, PUBLICOS, alertas, alertasCalendario,
  avaliarCampanha, derivarPreparacao, exportarCsv, formatarData, prontidao,
  registrarEvento, validarTarefa,
} from "./lib/cashback.js";

const $ = (id) => document.getElementById(id);
const hoje = new Date().toISOString().slice(0, 10);
let avaliacao = null;
let preparacao = [];
let tarefas = [];
let trilha = [];

function el(tag, texto, classe) {
  const node = document.createElement(tag);
  if (texto !== undefined) node.textContent = texto;
  if (classe) node.className = classe;
  return node;
}

function registrar(acao, detalhe) {
  trilha = registrarEvento(trilha, { em: new Date().toISOString(), ator: "demonstração", acao, detalhe });
  renderTrilha();
}

function campanhaAtual() {
  return {
    dataCompra: $("data-compra").value,
    canal: $("canal").value,
    publico: $("publico").value,
    texto: $("texto-peca").value,
    prometeCashback: $("promete").checked,
  };
}

function renderFonte() {
  $("fonte-texto").textContent =
    `${FONTE.tema}. Fonte: ${FONTE.fontes}. Recorte registrado em ` +
    `${formatarData(FONTE.registradoEm)}, válido para revisão até ` +
    `${formatarData(FONTE.validadeAte)}. ${FONTE.aviso}`;
  const caixa = $("alertas-calendario");
  caixa.replaceChildren();
  for (const a of alertasCalendario(hoje)) caixa.append(el("p", a.texto, "alerta"));
  const dias = Math.max(0, Math.round((Date.parse(FONTE.inicioValidade) - Date.parse(hoje)) / 86400000));
  $("contagem").textContent = dias > 0
    ? `${dias} dias até a validade começar, em março de 2027`
    : "A validade de março de 2027 já começou: confira a regra oficial vigente";
}

function renderAvaliacao() {
  $("carregando-obrigacoes").hidden = true;
  const caixa = $("veredito");
  caixa.replaceChildren();
  if (!avaliacao) return;
  const rotulos = { bloqueada: "Peça bloqueada", ajustar: "Ajustar antes de publicar", pronta: "Pronta para publicar" };
  const etiqueta = el("article", undefined, `etiqueta etiqueta-${avaliacao.nivel}`);
  etiqueta.append(el("p", "Veredito da etiqueta", "etiqueta-kicker"),
    el("h3", rotulos[avaliacao.nivel]),
    el("p", avaliacao.elegivelNaData
      ? "A data da compra está dentro da validade que começa em março de 2027."
      : "A data da compra é anterior a março de 2027, quando a validade começa.", "etiqueta-nota"));
  if (avaliacao.problemas.length) {
    const lista = el("ul", undefined, "problemas");
    for (const p of avaliacao.problemas) lista.append(el("li", p));
    etiqueta.append(lista);
  }
  etiqueta.append(el("p", "Texto corrigido sugerido:", "etiqueta-kicker"),
    el("p", avaliacao.textoCorrigido, "texto-corrigido"),
    el("p", `Fonte: ${avaliacao.fonte}. Percentual: não publicado no recorte.`, "etiqueta-nota"));
  caixa.append(etiqueta);
}

function renderPreparacao() {
  const corpo = $("corpo-obrigacoes");
  corpo.replaceChildren();
  $("vazio-obrigacoes").hidden = preparacao.length > 0;
  for (const o of preparacao) {
    const tr = el("tr");
    const frente = el("td");
    frente.append(el("strong", o.titulo));
    const rel = el("td");
    rel.append(el("span", o.relevancia === "media" ? "média" : o.relevancia, `relevancia relevancia-${o.relevancia}`));
    const quando = o.diasRestantes < 0 ? `há ${-o.diasRestantes} dias` : `em ${o.diasRestantes} dias`;
    const prazo = el("td", `${formatarData(o.prazo)} (${quando})`);
    if (!o.prazoConfirmado) prazo.append(el("span", " revisão programada", "selo"));
    const acaoCelula = el("td");
    const botao = el("button", "Criar tarefa", "botao botao-pequeno");
    botao.type = "button";
    botao.addEventListener("click", () => criarTarefa(o));
    acaoCelula.append(botao);
    tr.append(frente, rel, prazo, el("td", o.responsavelSugerido), el("td", o.acao), acaoCelula);
    corpo.append(tr);
  }
  const p = prontidao(tarefas, preparacao);
  $("resumo").replaceChildren(el("p",
    `${preparacao.length} frentes de preparação, ${p.altas} de relevância alta, ` +
    `${p.altasCobertas} já com tarefa. Prontidão das tarefas: ${p.concluidas} ` +
    `de ${p.total} concluídas (${p.percentual}%).`));
}

function renderTarefas() {
  const lista = $("lista-tarefas");
  lista.replaceChildren();
  $("vazio-tarefas").hidden = tarefas.length > 0;
  for (const t of tarefas) {
    const li = el("li", undefined, `tarefa tarefa-${t.status}`);
    const texto = el("span",
      `${t.titulo} · prazo ${formatarData(t.prazo)} · ${t.responsavel ?? "sem responsável"} · ${t.status}`);
    const botao = el("button", t.status === "concluida" ? "Reabrir" : "Concluir", "botao botao-pequeno");
    botao.type = "button";
    botao.addEventListener("click", () => {
      t.status = t.status === "concluida" ? "aberta" : "concluida";
      registrar("tarefa.status", `${t.titulo} -> ${t.status}`);
      renderTarefas(); renderPreparacao();
    });
    li.append(texto, botao);
    lista.append(li);
  }
  const caixa = $("alertas");
  caixa.replaceChildren();
  for (const a of alertas(tarefas, hoje)) {
    const tarefa = tarefas.find((t) => t.id === a.tarefaId);
    caixa.append(el("p", `Alerta: ${tarefa?.titulo ?? a.tarefaId} (${a.tipo}, ${a.dias} dias).`, "alerta"));
  }
}

function renderTrilha() {
  const lista = $("lista-trilha");
  lista.replaceChildren();
  $("vazio-trilha").hidden = trilha.length > 0;
  for (const r of trilha) {
    lista.append(el("li", `#${r.seq} ${r.acao}: ${r.detalhe} [hash ${r.hash.slice(0, 12)}]`));
  }
}

function criarTarefa(o) {
  const titulo = `Preparar: ${o.titulo}`.slice(0, 180);
  if (tarefas.some((t) => t.itemId === o.itemId && t.status !== "concluida")) {
    $("estado-tarefa").textContent = "Já existe tarefa aberta para esta frente.";
    return;
  }
  tarefas.push({ id: `demo-${tarefas.length + 1}-${o.itemId}`, titulo, prazo: o.prazo,
    responsavel: o.responsavelSugerido, itemId: o.itemId,
    relevancia: o.relevancia, status: "aberta" });
  registrar("tarefa.criada", titulo);
  renderTarefas(); renderPreparacao();
}

function baixar(nome, conteudo, tipo) {
  const url = URL.createObjectURL(new Blob([conteudo], { type: tipo }));
  const a = el("a");
  a.href = url; a.download = nome; a.click();
  URL.revokeObjectURL(url);
}

function avaliar(motivo) {
  try {
    const campanha = campanhaAtual();
    avaliacao = avaliarCampanha(campanha, hoje);
    preparacao = derivarPreparacao(campanha, FRENTES_SEMENTE, hoje);
    renderAvaliacao();
    renderPreparacao();
    $("estado-perfil").textContent =
      `Campanha avaliada: ${avaliacao.nivel}. Validade a partir de março de 2027, fonte CNN Brasil de 28/12/2026.`;
    registrar("campanha.avaliada", `${motivo}: ${campanha.dataCompra}/${campanha.canal}/${avaliacao.nivel}`);
  } catch {
    $("estado-perfil").textContent = "Campanha inválida. Confira data da compra, canal e público.";
  }
}

function iniciar() {
  $("canal").replaceChildren();
  $("publico").replaceChildren();
  for (const c of CANAIS) { const o = el("option", c.rotulo); o.value = c.id; $("canal").append(o); }
  for (const p of PUBLICOS) { const o = el("option", p.rotulo); o.value = p.id; $("publico").append(o); }
  renderFonte();
  $("carregando-obrigacoes").hidden = false;
  avaliar("abertura");
  renderTarefas();
  renderTrilha();
  $("form-perfil").addEventListener("submit", (ev) => { ev.preventDefault(); avaliar("formulário"); });
  $("form-tarefa").addEventListener("submit", (ev) => {
    ev.preventDefault();
    try {
      const dados = validarTarefa({
        titulo: $("tarefa-título").value,
        prazo: $("tarefa-prazo").value,
        responsavel: $("tarefa-responsável").value,
      });
      tarefas.push({ id: `demo-manual-${tarefas.length + 1}`, ...dados, status: "aberta" });
      $("estado-tarefa").textContent = "Tarefa adicionada.";
      registrar("tarefa.criada", dados.titulo);
      renderTarefas(); renderPreparacao();
      ev.target.reset();
      $("tarefa-prazo").value = "2027-01-15";
    } catch {
      const titulo = $("tarefa-título");
      const tituloOk = titulo.value.trim().length >= 4;
      titulo.setAttribute("aria-invalid", tituloOk ? "false" : "true");
      $("estado-tarefa").textContent = tituloOk
        ? "Tarefa inválida: informe um prazo válido, por exemplo 15/01/2027."
        : "Tarefa inválida: escreva um título com pelo menos 4 letras, por exemplo corrigir o cartaz.";
      titulo.focus();
    }
  });
  for (const botao of document.querySelectorAll(".exemplo")) {
    botao.addEventListener("click", () => {
      $("data-compra").value = botao.dataset.data;
      $("texto-peca").value = botao.dataset.texto;
      $("promete").checked = true;
      avaliar("exemplo");
    });
  }
  $("exportar-csv").addEventListener("click", () => {
    baixar("cashback-que-espera-preparacao.csv", exportarCsv(preparacao), "text/csv");
    registrar("exportação.csv", `${preparacao.length} frentes`);
  });
  $("exportar-json").addEventListener("click", () => {
    baixar("cashback-que-espera-prova.json",
      JSON.stringify({ fonte: FONTE, avaliacao, preparacao, tarefas, trilha }, null, 2),
      "application/json");
    registrar("exportação.json", "prova exportada");
  });
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("public/sw.js").catch(() => {});
  }
}

iniciar();
