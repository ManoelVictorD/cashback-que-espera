import * as dominio from "../src/lib/cashback.js";
import * as servidor from "../src/server.mjs";
const funcoes = ["alertas", "alertasCalendario", "avaliarCampanha", "derivarPreparacao",
  "exportarCsv", "formatarData", "prontidao", "registrarEvento", "urgencia",
  "validarCampanha", "validarItem", "validarTarefa"];
const problemas = [];
for (const nome of funcoes) {
  if (typeof dominio[nome] !== "function") problemas.push(`dominio.${nome} nao e funcao`);
}
for (const nome of ["criarEstado", "criarServidor"]) {
  if (typeof servidor[nome] !== "function") problemas.push(`servidor.${nome} nao e funcao`);
}
if (!Array.isArray(dominio.FRENTES_SEMENTE) || dominio.FRENTES_SEMENTE.length !== 6) {
  problemas.push("FRENTES_SEMENTE nao tem as 6 frentes");
}
if (dominio.FONTE?.inicioValidade !== "2027-03-01") problemas.push("FONTE.inicioValidade inesperado");
if (dominio.FONTE?.percentualPublicado !== null) problemas.push("percentual nao pode ser inventado");
const estado = servidor.criarEstado();
if (!(estado.tenants instanceof Map)) problemas.push("criarEstado().tenants nao e Map");
if (problemas.length) { console.error(problemas.join("\n")); process.exit(1); }
console.log(`typecheck OK: ${funcoes.length + 2} funcoes e contratos de dados conferidos`);
