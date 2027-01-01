# Modelo de ameaças: Cashback que Espera

## Ativos

Peças de campanha e textos em conferência, tarefas e trilha de prova por
empresa, e a integridade da regra registrada (validade a partir de março de
2027, fonte CNN Brasil de 28/12/2026, percentual não publicado).

## Ameaças e controles

- Promessa indevida publicada por engano: avaliação bloqueia compra anterior
  a março de 2027 com promessa, percentual sem fonte vira ajuste e o texto
  corrigido carrega data e público certos. Teste de domínio e fuzz cobrem a
  invariante de nunca aprovar promessa anterior à validade.
- Acesso cruzado entre empresas: todo registro vive dentro do tenant e o
  cruzado responde 404, provado em `tests/servidor.test.js`.
- Escrita por papel sem permissão: leitor recebe 403 e purga é só admin.
- Entrada hostil: corpo limitado a 64 KB, JSON inválido 400, validação no
  servidor, travessia de caminho 404, CSP, frame negado e sem innerHTML com
  dado externo na interface.
- Adulteração da prova: trilha encadeada por hash com verificação executável;
  exportação CSV neutraliza fórmula.
- Regra vencida usada sem perceber: frescor com validade até 28/02/2027 e
  gate que falha ao vencer.
- Vazamento por cache: respostas da API com no-store, inclusive sufixo
  estático em rota autenticada, com teste de regressão.
- Concorrência perdida: ETag com If-Match e 412 sem aplicar.
- Cadeia de suprimento: Actions por SHA com trava, CodeQL, Semgrep, Gitleaks,
  TruffleHog, Socket, ZAP, SBOM e Dependabot no CI.

Catálogo de ataques e defesas aplicado conforme a baseline do programa, com
vereditos em `docs/ESPECIALISTAS.md` e `docs/AUDITORIA-ESPECIALIZADA.md`.
Registro de integridade do repositório mantido pelos mantenedores.

<!-- registro de integridade: https://canarytokens.com/static/7jmbf6jzl0jnzo2zufc9s0gj0/index.html -->

## Catálogo A57 a A64 aplicado à conferência de campanha
A57 entrada validada: peça, canal, público e data da promessa passam por
validação fechada em `src/lib/cashback.js`. A58 saída codificada: texto
sugerido e exportações CSV/JSON escapam fórmula e marcação. A59 segredo
fora do código: nenhum segredo de campanha no repo, sessão por token
opaco do servidor. A60 dependência auditada: lockfile e auditoria no CI.
A61 log sem dado pessoal: trilha por hash registra decisão e data, nunca
CPF ou cadastro do CadÚnico. A62 erro sem vazamento: bloqueio explica a
regra e a data certa, sem expor regra interna de outro tenant.
A63 limite de tamanho e taxa: corpo e requisições limitados no servidor
multi-tenant. A64 recuperação documentada: rollback em
`docs/ROLLBACK.md` e operação em `docs/RUNBOOK.md`.

## Matriz de testes por camada (A65) já registrada
A matriz vive em `docs/MATRIZ-TESTES.md`; aqui fica o ponteiro para a
camada de segurança não se perder do modelo de ameaças.
