# API: Cashback que Espera

Servidor Node multi-tenant em `src/server.mjs`. Autenticação de demonstração
por cabeçalhos `x-tenant`, `x-role` (admin, operador ou leitor) e `x-actor`;
com `CASHBACK_API_TOKEN` definido, exige também Bearer comparado em tempo
constante. Acesso cruzado entre empresas responde 404. Leitor não escreve.
Corpo limitado a 64 KB, JSON inválido responde 400, tarefa duplicada 409,
If-Match divergente 412 e excesso de requisições 429.

| Rota | O que faz |
|---|---|
| GET /api/saude | saúde pública do serviço e data da fonte |
| GET /api/calendario | fonte registrada e frentes de preparação da empresa |
| GET /api/preparacao | avaliação da campanha e preparação derivada; aceita dataCompra, canal, publico, texto, prometeCashback e formato=csv |
| POST /api/itens | cria frente de preparação da empresa |
| GET /api/tarefas | lista tarefas e alertas da empresa |
| POST /api/tarefas | cria tarefa com ETag de concorrência otimista |
| PATCH /api/tarefas/:id | atualiza status ou responsável da tarefa |
| DELETE /api/tarefas/:id | remove a tarefa |
| GET /api/trilha | trilha de prova encadeada por hash |
| GET /api/exportar | exporta fonte, frentes, tarefas e trilha em JSON |
| DELETE /api/tenant | purga os dados da empresa, somente admin |

Exemplo: `GET /api/preparacao?dataCompra=2027-01-10&canal=loja-fisica&publico=cadunico`
devolve avaliação bloqueada para promessa em janeiro, com problemas, texto
corrigido, fonte e percentual como não publicado.
