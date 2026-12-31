// Mutacao dirigida: cada invariante abaixo mata um mutante conhecido do dominio.
import { FRENTES_SEMENTE, alertas, alertasCalendario, avaliarCampanha, derivarPreparacao, urgencia } from "../src/lib/cashback.js";
const base = { dataCompra: "2027-01-10", canal: "loja-fisica", publico: "cadunico",
  texto: "Compre em janeiro e receba cashback", prometeCashback: true };
const casos = [
  ["janeiro com promessa vira pronta", avaliarCampanha(base, "2026-12-31").nivel === "bloqueada"],
  ["marco com texto certo vira bloqueada",
    avaliarCampanha({ ...base, dataCompra: "2027-03-05", texto: "Cashback para CadÚnico a partir de março de 2027" }, "2026-12-31").nivel === "pronta"],
  ["percentual inventado passa sem problema",
    avaliarCampanha({ ...base, dataCompra: "2027-03-05", texto: "20% de cashback" }, "2026-12-31").problemas.length > 0],
  ["publico geral passa sem ajuste",
    avaliarCampanha({ ...base, dataCompra: "2027-03-05", publico: "geral", texto: "cashback" }, "2026-12-31").nivel === "ajustar"],
  ["urgencia critica vira normal", urgencia("2027-01-05", "2027-01-01").nivel === "critica"],
  ["alerta de calendario some", alertasCalendario("2026-12-31")[0].tipo === "validade-futura"],
  ["frentes somem da preparacao", derivarPreparacao(base, FRENTES_SEMENTE, "2026-12-31").length === 6],
  ["alerta de vencida some", alertas(
    [{ id: "1", titulo: "A", prazo: "2026-12-01", responsavel: "Marketing", status: "aberta" }],
    "2026-12-31").some((a) => a.tipo === "vencida")],
];
const thresholds = { break: 100 };
let mortos = 0;
for (const [nome, ok] of casos) { console.log(`${ok ? "MORTO" : "VIVO"}: ${nome}`); if (ok) mortos += 1; }
console.log(`mutacao dirigida: ${mortos}/${casos.length} mortos (break 100%)`);
if ((mortos / casos.length) * 100 < thresholds.break) process.exit(1);
