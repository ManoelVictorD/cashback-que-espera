// Regressao CLS: fonte, aviso e estado inicial nascem pre-renderizados
// no HTML com o mesmo conteudo que o main.js gera.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { CANAIS, PUBLICOS } from "../src/lib/cashback.js";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const main = readFileSync(new URL("../src/main.js", import.meta.url), "utf8");

test("aviso de validade pre-renderizado com fonte e data", () => {
  assert.ok(html.includes("<strong>Validade a partir de março de 2027.</strong>"));
  assert.ok(html.includes("CNN Brasil, 28/12/2026"));
  assert.ok(html.includes('<p id="fonte-texto">Cashback ligado ao CadÚnico'));
});

test("opcoes, veredito e estados pre-renderizados", () => {
  for (const c of CANAIS) assert.ok(html.includes(`<option value="${c.id}">`), c.id);
  for (const p of PUBLICOS) assert.ok(html.includes(`<option value="${p.id}">`), p.id);
  assert.ok(html.includes("Peça bloqueada"));
  assert.ok(html.includes('id="carregando-obrigacoes" role="status" hidden'));
  assert.ok(html.includes('id="vazio-tarefas"'));
  assert.ok(html.includes('id="vazio-trilha" hidden'));
});

test("JS limpa selects pre-renderizados sem duplicar", () => {
  assert.ok(main.includes('$("canal").replaceChildren();'));
  assert.ok(main.includes('$("publico").replaceChildren();'));
});
