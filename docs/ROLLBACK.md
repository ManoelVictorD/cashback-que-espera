# Rollback: Cashback que Espera


## Contexto

O cashback ligado ao CadÚnico só vale para compras a partir de março de 2027 e varejo que promete devolução em janeiro cria expectativa errada e retrabalho de cadastro e comunicação. O produto confere a peça de campanha antes da publicação, bloqueia promessa anterior à validade, sugere texto corrigido com a data certa e organiza a preparação por canal até março.

Fonte e data: CNN Brasil, 28/12/2026, conforme análise de mercado de 28/12/2026; recorte registrado em 31/12/2026, válido para revisão até 28/02/2027. Recorte declarado: o produto trabalha só com o que a fonte publica; o que a fonte não publica entra como não publicado, nunca como zero inventado. Frescor com validade declarada e gate que falha ao vencer, para ninguém usar regra vencida sem perceber.

## Regras do produto

Compra anterior a 01/03/2027 com promessa de cashback bloqueia a peça. Texto que sugere janeiro ou benefício imediato é apontado. Público geral ou indefinido exige ajuste, porque a fonte liga o benefício ao CadÚnico. Percentual anunciado vira ajuste, porque percentual não consta do recorte da fonte e entra como não publicado. Peça sem promessa não é bloqueada pela data. Seis frentes de preparação ordenadas por prazo, com responsável sugerido, tarefa, alerta, prontidão, exportação CSV e JSON e trilha encadeada por hash.

## Stack e operação

Núcleo puro em src/lib/cashback.js compartilhado entre interface e servidor Node multi-tenant sem dependência de runtime, com isolamento por empresa, papéis admin, operador e leitor, concorrência otimista com ETag, limite de corpo e de requisições e CSP. Demonstração pública estática no GitHub Pages, instalável, com service worker versionado. Custo zero, código aberto MIT, português do Brasil, sem coleta de dado pessoal, sem segredo em código e sem rede desnecessária. Estados de carregamento, vazio e erro são tratados na interface; entrada extrema não quebra o fluxo e erro aparece em linguagem comum.

## Verificação

Testes automatizados, cobertura com piso medido, mutação dirigida quando o modelo a traz, fuzz de entradas, lint, typecheck, gate visual com console silencioso e acessibilidade, orçamento de performance e CI completo no GitHub. Detalhe executável em docs/MATRIZ-TESTES.md e vereditos em docs/ESPECIALISTAS.md.

## Procedimento de rollback exercitado
Passo 1: identificar o commit ou o recorte de fonte que mudou o veredito
da peça. Passo 2: reverter com `git revert` para a versão anterior
conhecida boa, sem reescrever a `main`. Passo 3: rodar `npm test` e
`npm run check:frescor`; a suíte precisa bloquear promessa de janeiro
para público CadÚnico e liberar a peça de março com o texto ajustado.
Passo 4: republicar pelo Pages e conferir os dois casos ao vivo.
Passo 5: registrar causa, commit revertido e horário no `CHANGELOG.md`.
Comando de conferência rápida antes de liberar campanha de novo:
`npm test -- tests/cashback.test.js` quando o runner aceitar filtro, ou
`npm test` inteiro na dúvida. Exercitado em 31/12/2026 na suíte local.
