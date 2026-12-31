import test from "node:test";
import assert from "node:assert/strict";
import {
  FONTE, FRENTES_SEMENTE, alertas, alertasCalendario, avaliarCampanha,
  deduplicarTarefas, derivarPreparacao, diasEntre, exportarCsv, formatarData,
  prontidao, registrarEvento, urgencia, validarCampanha, validarItem,
  validarTarefa, verificarTrilha,
} from "../src/lib/cashback.js";

const base = { dataCompra: "2027-01-10", canal: "loja-fisica", publico: "cadunico",
  texto: "Compre em janeiro e receba cashback de volta na hora!", prometeCashback: true };

test("fonte registrada com validade em março e percentual não publicado", () => {
  assert.equal(FONTE.inicioValidade, "2027-03-01");
  assert.equal(FONTE.percentualPublicado, null);
  assert.match(FONTE.fontes, /CNN Brasil, 28\/12\/2026/);
});

test("promessa em janeiro é bloqueada com texto corrigido", () => {
  const a = avaliarCampanha(base, "2026-12-31");
  assert.equal(a.nivel, "bloqueada");
  assert.equal(a.elegivelNaData, false);
  assert.ok(a.problemas.length >= 2);
  assert.match(a.textoCorrigido, /a partir de março de 2027/);
  assert.equal(a.diasParaValidade, 60);
});

test("compra em março com texto certo fica pronta", () => {
  const a = avaliarCampanha({ ...base, dataCompra: "2027-03-01",
    texto: "Cashback para pessoas inscritas no CadÚnico, válido para compras a partir de março de 2027." },
    "2026-12-31");
  assert.equal(a.nivel, "pronta");
  assert.equal(a.elegivelNaData, true);
  assert.deepEqual(a.problemas, []);
});

test("percentual anunciado sem fonte vira ajuste", () => {
  const a = avaliarCampanha({ ...base, dataCompra: "2027-03-05", texto: "20% de cashback para você" }, "2026-12-31");
  assert.equal(a.nivel, "ajustar");
  assert.ok(a.problemas.some((p) => p.includes("percentual")));
});

test("público geral ou indefinido exige ajuste", () => {
  for (const publico of ["geral", "indefinido"]) {
    const a = avaliarCampanha({ ...base, dataCompra: "2027-03-05", publico, texto: "cashback" }, "2026-12-31");
    assert.equal(a.nivel, "ajustar", publico);
  }
});

test("peça sem promessa não é bloqueada pela data", () => {
  const a = avaliarCampanha({ ...base, prometeCashback: false, texto: "Oferta de verão na loja" }, "2026-12-31");
  assert.equal(a.nivel, "pronta");
});

test("validação rejeita data, canal e público inválidos", () => {
  assert.throws(() => validarCampanha({ ...base, dataCompra: "10/01/2027" }), /data_compra_invalida/);
  assert.throws(() => validarCampanha({ ...base, canal: "tv" }), /canal_invalido/);
  assert.throws(() => validarCampanha({ ...base, publico: "todos" }), /publico_invalido/);
  assert.throws(() => validarCampanha({ ...base, texto: "x".repeat(601) }), /texto_longo_demais/);
  assert.throws(() => validarCampanha(null), /campanha_invalida/);
});

test("preparação deriva 6 frentes ordenadas por prazo", () => {
  const prep = derivarPreparacao(base, FRENTES_SEMENTE, "2026-12-31");
  assert.equal(prep.length, 6);
  assert.equal(prep[0].itemId, "corrigir-promessa");
  assert.ok(prep.every((p) => p.natureza.includes("não promessa")));
  assert.throws(() => derivarPreparacao(base, null, "2026-12-31"), /itens_invalidos/);
});

test("calendário alerta antes e depois da validade", () => {
  assert.equal(alertasCalendario("2026-12-31")[0].tipo, "validade-futura");
  assert.equal(alertasCalendario("2027-03-10")[0].tipo, "validade-comecou");
});

test("urgência, dias e formatação nas fronteiras", () => {
  assert.equal(diasEntre("2026-12-31", "2027-03-01"), 60);
  assert.throws(() => diasEntre("x", "2027-01-01"), /data_invalida/);
  assert.equal(urgencia("2027-01-01", "2027-01-05").nivel, "encerrado");
  assert.equal(urgencia("2027-01-08", "2027-01-01").nivel, "critica");
  assert.equal(urgencia("2027-01-22", "2027-01-01").nivel, "alta");
  assert.equal(urgencia("2027-03-01", "2027-01-01").nivel, "normal");
  assert.equal(formatarData("2027-03-01"), "01/03/2027");
  assert.equal(formatarData(""), "data a confirmar");
});

test("item e tarefa validados com limites", () => {
  const item = validarItem({ titulo: "Nova frente", encerraEm: "2027-02-01", canais: ["ecommerce", "tv"] });
  assert.deepEqual(item.canais, ["ecommerce"]);
  assert.throws(() => validarItem({ titulo: "ab", encerraEm: "2027-02-01" }), /titulo_invalido/);
  assert.throws(() => validarTarefa({ titulo: "Tarefa boa", prazo: "ontem" }), /prazo_invalido/);
  assert.equal(validarTarefa({ titulo: "Tarefa boa", prazo: "2027-01-15" }).relevancia, "media");
});

test("alertas, prontidão e deduplicação", () => {
  const tarefas = [
    { id: "1", titulo: "A", prazo: "2026-12-01", responsavel: null, status: "aberta", itemId: "corrigir-promessa" },
    { id: "2", titulo: "B", prazo: "2027-01-03", responsavel: "Marketing", status: "aberta" },
    { id: "3", titulo: "C", prazo: "2026-12-01", responsavel: "Marketing", status: "concluida" },
  ];
  const lista = alertas(tarefas, "2026-12-31");
  assert.ok(lista.some((a) => a.tipo === "vencida"));
  assert.ok(lista.some((a) => a.tipo === "sem-responsavel"));
  assert.ok(lista.some((a) => a.tipo === "vence-em-7-dias"));
  const prep = derivarPreparacao(base, FRENTES_SEMENTE, "2026-12-31");
  const p = prontidao(tarefas, prep);
  assert.equal(p.total, 3);
  assert.equal(p.concluidas, 1);
  assert.equal(deduplicarTarefas([tarefas[0], { ...tarefas[0], id: "9" }]).length, 1);
});

test("trilha encadeada detecta adulteração", () => {
  let trilha = registrarEvento([], { em: "2026-12-31T00:00:00Z", ator: "teste", acao: "campanha.avaliada", detalhe: "bloqueada" });
  trilha = registrarEvento(trilha, { em: "2026-12-31T01:00:00Z", ator: "teste", acao: "tarefa.criada", detalhe: "corrigir" });
  assert.equal(verificarTrilha(trilha), true);
  const adulterada = trilha.map((r, i) => (i === 0 ? { ...r, detalhe: "pronta" } : r));
  assert.equal(verificarTrilha(adulterada), false);
});

test("CSV neutraliza fórmula e escapa aspas", () => {
  const prep = derivarPreparacao(base, [{ ...FRENTES_SEMENTE[0], titulo: '=HYPERLINK("x")' }], "2026-12-31");
  const csv = exportarCsv(prep);
  assert.match(csv, /"'=HYPERLINK/);
  assert.match(csv, /^item;titulo;relevancia/);
});
