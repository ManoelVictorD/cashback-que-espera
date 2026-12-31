# Design e identidade: Cashback que Espera


## Contexto

O cashback ligado ao CadÚnico só vale para compras a partir de março de 2027 e varejo que promete devolução em janeiro cria expectativa errada e retrabalho de cadastro e comunicação. O produto confere a peça de campanha antes da publicação, bloqueia promessa anterior à validade, sugere texto corrigido com a data certa e organiza a preparação por canal até março.

Fonte e data: CNN Brasil, 28/12/2026, conforme análise de mercado de 28/12/2026; recorte registrado em 31/12/2026, válido para revisão até 28/02/2027. Recorte declarado: o produto trabalha só com o que a fonte publica; o que a fonte não publica entra como não publicado, nunca como zero inventado. Frescor com validade declarada e gate que falha ao vencer, para ninguém usar regra vencida sem perceber.

## Regras do produto

Compra anterior a 01/03/2027 com promessa de cashback bloqueia a peça. Texto que sugere janeiro ou benefício imediato é apontado. Público geral ou indefinido exige ajuste, porque a fonte liga o benefício ao CadÚnico. Percentual anunciado vira ajuste, porque percentual não consta do recorte da fonte e entra como não publicado. Peça sem promessa não é bloqueada pela data. Seis frentes de preparação ordenadas por prazo, com responsável sugerido, tarefa, alerta, prontidão, exportação CSV e JSON e trilha encadeada por hash.

## Stack e operação

Núcleo puro em src/lib/cashback.js compartilhado entre interface e servidor Node multi-tenant sem dependência de runtime, com isolamento por empresa, papéis admin, operador e leitor, concorrência otimista com ETag, limite de corpo e de requisições e CSP. Demonstração pública estática no GitHub Pages, instalável, com service worker versionado. Custo zero, código aberto MIT, português do Brasil, sem coleta de dado pessoal, sem segredo em código e sem rede desnecessária. Estados de carregamento, vazio e erro são tratados na interface; entrada extrema não quebra o fluxo e erro aparece em linguagem comum.

## Verificação

Testes automatizados, cobertura com piso medido, mutação dirigida quando o modelo a traz, fuzz de entradas, lint, typecheck, gate visual com console silencioso e acessibilidade, orçamento de performance e CI completo no GitHub. Detalhe executável em docs/MATRIZ-TESTES.md e vereditos em docs/ESPECIALISTAS.md.

## Arsenal aplicado: referência, decisão e evidência

Referências estudadas no arsenal de 851 referências (31/12/2026, incluindo a fila A108) e aplicadas neste produto. Referência é repertório, não molde: nenhum código foi copiado e a identidade é própria.

| Referência | Decisão que ela sustentou | Evidência no produto |
|---|---|---|
| supabase/supabase | Isolamento por empresa tratado como fronteira de dados, não como filtro de tela: papel e tenant conferidos no servidor em toda rota. | `src/server.mjs` e `tests/servidor.test.js` provando tenant alheio recusado. |
| dbt-labs/metricflow | Prontidão como métrica definida uma vez, com fórmula declarada, servindo tela, exportação e alerta sem divergir. | `src/lib/cashback.js` calcula a prontidão e `tests/cashback.test.js` trava a fórmula. |
| grafana/grafana | Painel operacional com estado, variação e alerta nomeado por frente, em vez de número solto. | Seis frentes com tarefa, alerta e prontidão na interface (`src/main.js`). |
| c3js/c3 | Série temporal como componente com escala e eixo declarados, aqui o trilho de meses até março de 2027 em SVG próprio. | Trilho de meses em `src/main.js`, sem biblioteca pesada no cliente. |
