import { FONTE } from "../src/lib/cashback.js";
const hoje = new Date().toISOString().slice(0, 10);
console.log(`fonte registrada em ${FONTE.registradoEm}, validade ate ${FONTE.validadeAte}, hoje ${hoje}`);
if (hoje > FONTE.validadeAte) { console.error("FONTE VENCIDA: revisar a regra oficial do cashback"); process.exit(1); }
console.log("frescor OK");
