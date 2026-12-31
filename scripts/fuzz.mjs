import { CANAIS, PUBLICOS, avaliarCampanha, derivarPreparacao, FRENTES_SEMENTE, validarTarefa } from "../src/lib/cashback.js";
let semente = 20261231;
const rnd = () => (semente = (semente * 1103515245 + 12345) % 2147483648) / 2147483648;
const textos = ["cashback em janeiro", "devolução a partir de março de 2027", "promoção comum", "10% de cashback agora", ""];
for (let i = 0; i < 2000; i += 1) {
  const mes = 1 + Math.floor(rnd() * 12);
  const campanha = {
    dataCompra: `2027-${String(mes).padStart(2, "0")}-15`,
    canal: CANAIS[Math.floor(rnd() * CANAIS.length)].id,
    publico: PUBLICOS[Math.floor(rnd() * PUBLICOS.length)].id,
    texto: textos[Math.floor(rnd() * textos.length)],
    prometeCashback: rnd() > 0.3,
  };
  const a = avaliarCampanha(campanha, "2026-12-31");
  if (campanha.dataCompra < "2027-03-01" && campanha.prometeCashback && a.nivel === "pronta") {
    throw new Error("promessa anterior a marco aprovada");
  }
  if (a.percentualPublicado !== null) throw new Error("percentual inventado");
  const prep = derivarPreparacao(campanha, FRENTES_SEMENTE, "2026-12-31");
  if (prep.length !== 6) throw new Error("contagem");
  try { validarTarefa({ titulo: "x".repeat(Math.floor(rnd() * 300)), prazo: "2027-01-15" }); } catch { /* esperado */ }
}
console.log("fuzz OK: 2000 campanhas, invariantes mantidas");
