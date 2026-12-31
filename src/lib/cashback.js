// Cashback que Espera: regras puras, sem rede nem DOM.
// Fato semente: o cashback ligado ao CadÚnico só vale para compras a
// partir de março de 2027; varejo que promete devolução em janeiro cria
// expectativa errada e retrabalho de cadastro e comunicação
// (CNN Brasil, 28/12/2026, conforme análise de mercado de 28/12/2026).
// O que a fonte não detalha (percentual, teto, categorias) entra como
// não publicado: este produto nunca inventa número de benefício.

export const FONTE = Object.freeze({
  tema: "Cashback ligado ao CadÚnico com validade a partir de março de 2027",
  inicioValidade: "2027-03-01",
  registradoEm: "2026-12-31",
  validadeAte: "2027-02-28",
  fontes: "CNN Brasil, 28/12/2026",
  percentualPublicado: null,
  aviso:
    "Pela fonte registrada (CNN Brasil, 28/12/2026), o cashback só vale para compras a partir de março de 2027. Prometer devolução em janeiro cria expectativa errada. Percentual e categorias não constam do recorte: confira a regra oficial antes de anunciar qualquer número.",
});

export const CANAIS = Object.freeze([
  { id: "loja-fisica", rotulo: "Loja física (cartaz e gôndola)" },
  { id: "ecommerce", rotulo: "E-commerce e aplicativo" },
  { id: "redes-sociais", rotulo: "Redes sociais e mensagens" },
  { id: "encarte", rotulo: "Encarte e mídia impressa" },
]);

export const PUBLICOS = Object.freeze([
  { id: "cadunico", rotulo: "Pessoas inscritas no CadÚnico" },
  { id: "geral", rotulo: "Público geral, sem recorte" },
  { id: "indefinido", rotulo: "Público ainda não definido" },
]);

const TODOS_CANAIS = CANAIS.map((c) => c.id);

export const FRENTES_SEMENTE = Object.freeze([
  { id: "corrigir-promessa", titulo: "Corrigir toda promessa de devolução em janeiro",
    tipo: "comunicacao", encerraEm: "2027-01-15", encerramentoConfirmado: false,
    temaConfirmado: true, canais: TODOS_CANAIS,
    acaoSugerida: "Varrer cartaz, página, encarte e mensagem que prometa cashback em janeiro e trocar pela data certa: compras a partir de março de 2027, com fonte.",
    responsavelSugerido: "Marketing com jurídico" },
  { id: "cadastro-sem-pressa", titulo: "Cadastro sem pressa e sem promessa antecipada",
    tipo: "cadastro", encerraEm: "2027-02-15", encerramentoConfirmado: false,
    temaConfirmado: true, canais: TODOS_CANAIS,
    acaoSugerida: "Preparar cadastro e consentimento sem prometer benefício antes de março; explicar na tela que a validade começa em março de 2027.",
    responsavelSugerido: "Produto e atendimento" },
  { id: "treinar-equipe", titulo: "Treinar equipe para responder a data certa",
    tipo: "operacao", encerraEm: "2027-02-20", encerramentoConfirmado: false,
    temaConfirmado: true, canais: TODOS_CANAIS,
    acaoSugerida: "Roteiro curto para balcão e chat: o que vale, a partir de quando, o que ainda não foi publicado e onde conferir a regra oficial.",
    responsavelSugerido: "Operações de loja" },
  { id: "conferir-regra-oficial", titulo: "Conferir a regra oficial antes de anunciar número",
    tipo: "governanca", encerraEm: "2027-02-28", encerramentoConfirmado: false,
    temaConfirmado: true, canais: TODOS_CANAIS,
    acaoSugerida: "Percentual, teto e categorias não constam do recorte da fonte; só anunciar número depois de conferir a publicação oficial e registrar fonte e data.",
    responsavelSugerido: "Jurídico ou DPO" },
  { id: "virada-marco", titulo: "Virada de março: ligar a campanha na data certa",
    tipo: "campanha", encerraEm: "2027-03-01", encerramentoConfirmado: true,
    temaConfirmado: true, canais: TODOS_CANAIS,
    acaoSugerida: "Publicar a campanha somente para compras a partir de 01/03/2027, com a data visível na peça e prova guardada por canal.",
    responsavelSugerido: "Marketing" },
  { id: "prova-e-auditoria", titulo: "Guardar prova de cada peça e de cada correção",
    tipo: "governanca", encerraEm: "2027-03-15", encerramentoConfirmado: false,
    temaConfirmado: true, canais: TODOS_CANAIS,
    acaoSugerida: "Arquivar peça antiga, peça corrigida, data da troca e responsável, para responder reclamação sem retrabalho.",
    responsavelSugerido: "Jurídico ou DPO" },
]);

const DATA_RE = /^\d{4}-\d{2}-\d{2}$/;

export function diasEntre(deISO, ateISO) {
  if (!DATA_RE.test(deISO ?? "") || !DATA_RE.test(ateISO ?? "")) throw new TypeError("data_invalida");
  const de = Date.parse(`${deISO}T00:00:00Z`);
  const ate = Date.parse(`${ateISO}T00:00:00Z`);
  if (Number.isNaN(de) || Number.isNaN(ate)) throw new TypeError("data_invalida");
  return Math.round((ate - de) / 86400000);
}

export function formatarData(iso) {
  if (!DATA_RE.test(iso ?? "")) return "data a confirmar";
  const [ano, mes, dia] = iso.split("-");
  return `${dia}/${mes}/${ano}`;
}

export function urgencia(encerraEm, hojeISO) {
  const dias = diasEntre(hojeISO, encerraEm);
  if (dias < 0) return { nivel: "encerrado", dias };
  if (dias <= 7) return { nivel: "critica", dias };
  if (dias <= 21) return { nivel: "alta", dias };
  return { nivel: "normal", dias };
}

export function validarCampanha(campanha) {
  if (!campanha || typeof campanha !== "object") throw new TypeError("campanha_invalida");
  if (!DATA_RE.test(campanha.dataCompra ?? "")) throw new TypeError("data_compra_invalida");
  diasEntre("2026-01-01", campanha.dataCompra);
  if (!CANAIS.some((c) => c.id === campanha.canal)) throw new TypeError("canal_invalido");
  if (!PUBLICOS.some((p) => p.id === campanha.publico)) throw new TypeError("publico_invalido");
  const texto = String(campanha.texto ?? "").trim();
  if (texto.length > 600) throw new TypeError("texto_longo_demais");
  return { dataCompra: campanha.dataCompra, canal: campanha.canal,
    publico: campanha.publico, texto,
    prometeCashback: campanha.prometeCashback !== false };
}

const TERMOS_PROMESSA = ["cashback", "devolução", "devolucao", "dinheiro de volta", "reembolso"];
const TERMOS_IMEDIATO = ["janeiro", "agora", "imediato", "imediata", "já vale", "ja vale", "neste mês", "neste mes"];

export function avaliarCampanha(campanha, hojeISO = "2026-12-31") {
  const c = validarCampanha(campanha);
  const textoMin = c.texto.toLowerCase();
  const mencionaPromessa = c.prometeCashback || TERMOS_PROMESSA.some((t) => textoMin.includes(t));
  const mencionaImediato = TERMOS_IMEDIATO.some((t) => textoMin.includes(t));
  const antesDaValidade = diasEntre(c.dataCompra, FONTE.inicioValidade) > 0;
  const problemas = [];
  if (mencionaPromessa && antesDaValidade) {
    problemas.push("A compra é anterior a março de 2027 e a peça promete cashback: pela fonte registrada, a validade começa em março de 2027.");
  }
  if (mencionaPromessa && mencionaImediato && antesDaValidade) {
    problemas.push("O texto sugere benefício imediato ou em janeiro, o que cria expectativa errada e retrabalho de cadastro e comunicação.");
  }
  if (mencionaPromessa && c.publico === "geral") {
    problemas.push("O público está aberto sem recorte: a fonte liga o benefício ao CadÚnico, então a peça precisa dizer para quem vale.");
  }
  if (mencionaPromessa && c.publico === "indefinido") {
    problemas.push("Público indefinido: defina quem pode participar antes de anunciar.");
  }
  if (/\d+\s*%/.test(c.texto)) {
    problemas.push("O texto anuncia percentual, mas percentual não consta do recorte da fonte: não publique número sem conferir a regra oficial.");
  }
  const nivel = problemas.some((p) => p.includes("anterior a março")) ? "bloqueada"
    : problemas.length ? "ajustar" : "pronta";
  return {
    nivel,
    elegivelNaData: !antesDaValidade,
    diasParaValidade: Math.max(0, diasEntre(hojeISO, FONTE.inicioValidade)),
    problemas,
    textoCorrigido: mencionaPromessa
      ? "Cashback para pessoas inscritas no CadÚnico, válido para compras a partir de março de 2027. Confira as regras oficiais antes de comprar."
      : "Campanha sem promessa de cashback: nenhuma data de validade de benefício precisa ser anunciada nesta peça.",
    fonte: `${FONTE.fontes}; validade a partir de março de 2027`,
    percentualPublicado: FONTE.percentualPublicado,
  };
}

export function derivarPreparacao(campanha, itens, hojeISO) {
  const c = validarCampanha(campanha);
  if (!Array.isArray(itens)) throw new TypeError("itens_invalidos");
  return itens.map((item) => {
    const u = urgencia(item.encerraEm, hojeISO);
    const doCanal = (item.canais ?? TODOS_CANAIS).includes(c.canal);
    return {
      itemId: item.id, titulo: item.titulo,
      relevancia: doCanal && item.temaConfirmado ? "alta" : doCanal ? "media" : "baixa",
      prazo: item.encerraEm, prazoConfirmado: Boolean(item.encerramentoConfirmado),
      urgencia: u.nivel, diasRestantes: u.dias,
      responsavelSugerido: item.responsavelSugerido, acao: item.acaoSugerida,
      temaConfirmado: Boolean(item.temaConfirmado),
      natureza: "preparação de campanha, não promessa ao consumidor",
    };
  }).sort((a, b) => a.diasRestantes - b.diasRestantes || a.titulo.localeCompare(b.titulo));
}

export function alertasCalendario(hojeISO) {
  const lista = [];
  const dias = diasEntre(hojeISO, FONTE.inicioValidade);
  if (dias > 0) lista.push({ tipo: "validade-futura", dias,
    texto: `Faltam ${dias} dias para março de 2027. Até lá, nenhuma peça pode prometer devolução para compra anterior.` });
  else lista.push({ tipo: "validade-comecou", dias,
    texto: "Março de 2027 chegou: confira a regra oficial vigente antes de manter a campanha no ar." });
  const validade = diasEntre(hojeISO, FONTE.validadeAte);
  if (validade <= 30) lista.push({ tipo: "fonte-vencendo", dias: validade,
    texto: `O recorte da fonte vence em ${validade} dias; revise a regra oficial antes de anunciar.` });
  return lista;
}

export function validarItem(item) {
  if (!item || typeof item !== "object") throw new TypeError("item_invalido");
  const titulo = String(item.titulo ?? "").trim();
  if (titulo.length < 4 || titulo.length > 180) throw new TypeError("titulo_invalido");
  if (!DATA_RE.test(item.encerraEm ?? "")) throw new TypeError("prazo_invalido");
  diasEntre("2026-01-01", item.encerraEm);
  const canais = Array.isArray(item.canais)
    ? item.canais.filter((s) => TODOS_CANAIS.includes(s)) : [];
  return {
    titulo,
    tipo: ["comunicacao", "cadastro", "operacao", "governanca", "campanha", "outro"].includes(item.tipo)
      ? item.tipo : "outro",
    encerraEm: item.encerraEm,
    encerramentoConfirmado: Boolean(item.encerramentoConfirmado),
    temaConfirmado: Boolean(item.temaConfirmado),
    canais: canais.length ? canais : TODOS_CANAIS,
    acaoSugerida: String(item.acaoSugerida ?? "").trim().slice(0, 400)
      || "Avaliar o impacto na campanha e registrar a decisão.",
    responsavelSugerido: String(item.responsavelSugerido ?? "").trim().slice(0, 80)
      || "Marketing com jurídico",
    fonte: String(item.fonte ?? "").trim().slice(0, 200) || null,
  };
}

export function validarTarefa(tarefa) {
  if (!tarefa || typeof tarefa !== "object") throw new TypeError("tarefa_invalida");
  const titulo = String(tarefa.titulo ?? "").trim();
  if (titulo.length < 4 || titulo.length > 180) throw new TypeError("titulo_invalido");
  if (!DATA_RE.test(tarefa.prazo ?? "")) throw new TypeError("prazo_invalido");
  diasEntre("2026-01-01", tarefa.prazo);
  return {
    titulo, prazo: tarefa.prazo,
    responsavel: String(tarefa.responsavel ?? "").trim().slice(0, 80) || null,
    itemId: String(tarefa.itemId ?? "").trim().slice(0, 80) || null,
    relevancia: ["alta", "media", "baixa"].includes(tarefa.relevancia)
      ? tarefa.relevancia : "media",
  };
}

export function alertas(tarefas, hojeISO) {
  const lista = [];
  for (const t of tarefas) {
    if (t.status === "concluida") continue;
    const u = urgencia(t.prazo, hojeISO);
    if (u.nivel === "encerrado") lista.push({ tarefaId: t.id, tipo: "vencida", dias: u.dias });
    else if (u.nivel === "critica") lista.push({ tarefaId: t.id, tipo: "vence-em-7-dias", dias: u.dias });
    if (!t.responsavel) lista.push({ tarefaId: t.id, tipo: "sem-responsavel", dias: u.dias });
  }
  return lista.sort((a, b) => a.dias - b.dias);
}

export function prontidao(tarefas, preparacao) {
  const total = tarefas.length;
  const concluidas = tarefas.filter((t) => t.status === "concluida").length;
  const altas = preparacao.filter((o) => o.relevancia === "alta").length;
  const cobertas = new Set(tarefas.filter((t) => t.itemId).map((t) => t.itemId));
  const altasCobertas = preparacao.filter(
    (o) => o.relevancia === "alta" && cobertas.has(o.itemId)).length;
  const percentual = total === 0 ? 0 : Math.round((concluidas / total) * 100);
  return { total, concluidas, percentual, altas, altasCobertas };
}

export function deduplicarTarefas(tarefas) {
  const vistos = new Set();
  return tarefas.filter((t) => {
    const chave = `${t.itemId ?? ""}|${t.titulo.trim().toLowerCase()}|${t.prazo}`;
    if (vistos.has(chave)) return false;
    vistos.add(chave);
    return true;
  });
}

export function hashTexto(texto) {
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < texto.length; i += 1) {
    const ch = texto.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (h2 >>> 0).toString(16).padStart(8, "0") + (h1 >>> 0).toString(16).padStart(8, "0");
}

export function registrarEvento(trilha, evento) {
  const anterior = trilha.length ? trilha[trilha.length - 1].hash : "inicio";
  const registro = {
    seq: trilha.length + 1, em: evento.em,
    ator: String(evento.ator ?? "sistema").slice(0, 80),
    acao: String(evento.acao ?? "").slice(0, 120),
    detalhe: String(evento.detalhe ?? "").slice(0, 300), anterior,
  };
  registro.hash = hashTexto(JSON.stringify(registro));
  return [...trilha, registro];
}

export function verificarTrilha(trilha) {
  let anterior = "inicio";
  for (const registro of trilha) {
    if (registro.anterior !== anterior) return false;
    const { hash, ...resto } = registro;
    if (hashTexto(JSON.stringify(resto)) !== hash) return false;
    anterior = hash;
  }
  return true;
}

function celulaCsv(valor) {
  const texto = String(valor ?? "");
  const seguro = /^[=+\-@]/.test(texto) ? `'${texto}` : texto;
  return `"${seguro.replaceAll('"', '""')}"`;
}

export function exportarCsv(preparacao) {
  const cabecalho = ["item", "titulo", "relevancia", "prazo", "prazo_confirmado",
    "urgencia", "responsavel_sugerido", "acao", "natureza"];
  const linhas = preparacao.map((o) => [o.itemId, o.titulo, o.relevancia, o.prazo,
    o.prazoConfirmado ? "sim" : "não", o.urgencia, o.responsavelSugerido, o.acao, o.natureza]
    .map(celulaCsv).join(";"));
  return [cabecalho.join(";"), ...linhas].join("\n") + "\n";
}
