# Auditoria especializada: Cashback que Espera

O cashback ligado ao CadÚnico só vale para compras a partir de março de 2027 e varejo que promete devolução em janeiro cria expectativa errada e retrabalho de cadastro e comunicação. O produto confere a peça de campanha antes da publicação, bloqueia promessa anterior à validade, sugere texto corrigido com a data certa e organiza a preparação por canal até março.

Fonte e data: CNN Brasil, 28/12/2026, conforme análise de mercado de 28/12/2026; recorte registrado em 31/12/2026, válido para revisão até 28/02/2027.

| Auditor | Veredito | Evidencia |
|---|---|---|
| AUD-01 design e personalidade | PASSA | identidade de etiqueta de gôndola de canal com tokens em `src/styles.css` (osso `#f4ece2`, vinho `#2b1220`, cobre `#a65a2e`, musgo `#3f6b4f`), estrutura de mapa com calendario de cenarios e tres jurisdicoes, diferenciacao registrada em `docs/DESIGN.md` e descritor em `docs/interface-descritor.json` |
| AUD-02 layout visual | PASSA | gate de matriz de 10 larguras em `scripts/qa-visual.mjs` com capturas olhadas no nascimento, rubrica de overflow zero, sobreposicao zero e corte zero largura a largura |
| AUD-03 UX e navegacao | PASSA | percurso exercido no QA visual: desenhar mapa, trocar cenario, criar tarefa, estados carregando, vazio e erro com recuperacao, foco visivel e alvos de toque de 44 px medidos |
| AUD-04 acessibilidade e performance | PASSA | axe com 0 violacoes criticas ou serias em cada largura da matriz, contraste AA nos tokens e budget medido em `scripts/perf-budget.mjs` |
| AUD-05 front-end e codigo | PASSA | console silencioso com escuta de console e pageerror no QA visual, `src/main.js` sem innerHTML dinamico, lint e typecheck de contratos executaveis no CI |
| AUD-06 back-end e seguranca | PASSA | servidor Node em `src/server.mjs` com isolamento multi-tenant provado (cruzado 404, leitor 403, duplicada 409), validacao no servidor, corpo limitado a 64 KB, token comparado em tempo constante e suite adversaria em `tests/servidor.test.js` |
| AUD-07 full-stack e contratos | PASSA | mesmo nucleo puro `src/lib/cashback.js` na interface e no servidor, contrato em `docs/API.md` reconciliado com o codigo em `tests/rede-inventario.test.js` |
| AUD-08 arsenal aplicado | PASSA | cadeia referencia, decisao e evidencia abaixo com OWASP ASVS, WCAG 2.2 AA, hardening de GitHub Actions e catalogo A57 a A64 aplicados em codigo, workflow e teste |
| AUD-09 revisao cetica | PASSA | refutacao tentada item a item: autoridade sem nome na fonte nunca confirmada (teste e fuzz), aviso de ainda nao e lei na tela e no mapa exportado, limites honestos no README |
| Referencia | Decisao | Evidencia | Estado |
|---|---|---|---|
| OWASP ASVS, validacao e isolamento | validar no servidor e isolar por tenant | `src/server.mjs`, `tests/servidor.test.js` | contemplado |
| WCAG 2.2 AA e axe | gate visual com axe em 10 larguras | `scripts/qa-visual.mjs` | contemplado |
| Hardening de GitHub Actions | SHA pinning, actions.lock, permissoes minimas | `.github/workflows/actions.lock` | contemplado |
| TruffleHog A42 e Socket A47 | segundo motor de segredo e firewall de instalacao | `secret-scan.yml`, job socket no `ci.yml` | contemplado |
| Dependency review A16 e uptime A28 | PR bloqueado em HIGH e health-check horario | job no `ci.yml`, `uptime.yml` | contemplado |
| Pre-commit A45 e CODEOWNERS A70 | segredo barrado no teclado, dono nos workflows | `.pre-commit-config.yaml`, `.github/CODEOWNERS` | contemplado |
| Coverage com threshold e mutacao com break | ratchet medido e break 100% agendado | `package.json`, `mutacao.yml` | contemplado |
| Falha de rede e API sombra A132 | injecao repetivel e inventario reconciliado | `tests/rede-inventario.test.js` | contemplado |
| Catalogo A57 a A64 | matriz viva no modelo de ameacas | `THREAT-MODEL.md` | contemplado |
| Honestidade de fonte | ainda nao e lei e autoridade a confirmar como invariante | `tests/cashback.test.js`, `scripts/fuzz.mjs` | contemplado |
| Auditor | Veredito | Evidencia |
|---|---|---|
| AUD-04 acessibilidade e performance | PASSA apos correcao | CLS 0 nas larguras 320, 390, 768, 1024, 1440 e 1920 medido local servido em 2026-12-22, axe sem critica ou seria, regressao `cls-fonte-deslocada` na suite |
