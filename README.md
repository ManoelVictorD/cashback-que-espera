# Cashback que Espera

**A promessa certa, na data certa.** SaaS para o varejo conferir campanha de
cashback ligado ao CadÚnico antes de publicar: a validade começa em março de
2027, então peça que promete devolução em janeiro é bloqueada, com o motivo,
o texto corrigido e a preparação organizada por canal até a virada.

Demonstração: https://manoelvictord.github.io/cashback-que-espera/

## A dor, com fonte e data

O cashback do CadÚnico só vale para compras a partir de março de 2027 e varejo
que promete devolução em janeiro cria expectativa errada e retrabalho de
cadastro e comunicação (CNN Brasil, 28/12/2026, conforme análise de mercado de
28/12/2026). Percentual, teto e categorias não constam desse recorte: aqui eles
entram como não publicados, nunca como número inventado, e anunciar percentual
sem conferir a regra oficial vira ajuste obrigatório na conferência.

## O que o produto faz

- Avalia a peça por data da compra, canal, público e texto, com veredito
  bloqueada, ajustar ou pronta e problemas nomeados um a um.
- Sugere o texto corrigido com a data certa e o público certo.
- Mostra a contagem até março de 2027 e o trilho de meses janeiro, fevereiro
  e março, com o que pode ser prometido em cada um.
- Deriva seis frentes de preparação ordenadas por prazo, com responsável
  sugerido, tarefa com alerta, prontidão e exportação CSV e JSON.
- Servidor multi-tenant com isolamento por empresa, papéis, trilha encadeada
  por hash, concorrência otimista e API documentada em `docs/API.md`.
- Frescor com validade até 28/02/2027 e gate que falha ao vencer.

## Como rodar

```bash
npm test
npm run test:coverage
npm run lint && npm run design-lint && npm run typecheck
npm run fuzz && npm run mutation && npm run check:frescor
npm start
```

Sem dependência de runtime: Node 24 ou mais novo. A demonstração pública é
estática e instalável, sem coleta de dado pessoal.

## Limites honestos

Ferramenta de conferência de campanha, não canal oficial do benefício: não
cadastra ninguém, não promete valor e não substitui a regra oficial publicada.
O recorte da fonte é o de 28/12/2026; confira a publicação oficial antes de
anunciar qualquer número.

## Segurança e governança

Modelo de ameaças em `THREAT-MODEL.md`, política em `SECURITY.md`, privacidade
em `PRIVACY.md`, vereditos em `docs/ESPECIALISTAS.md`, matriz em
`docs/MATRIZ-TESTES.md` e operação em `docs/RUNBOOK.md`. Licença MIT.

<!-- registro de integridade: https://canarytokens.com/static/7jmbf6jzl0jnzo2zufc9s0gj0/index.html -->
