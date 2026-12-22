# Publicação e manutenção

Site canônico: [Bemo](https://bemo-store.onrender.com).
Repositório independente: [lzpes/bemo-store](https://github.com/lzpes/bemo-store).

## Publicação atual

- Static Site `bemo-store`, criado pelo Dashboard na conta Render do próprio usuário.
- Serviço `srv-dck7bqtbedkc739o4f7g`; workspace `tea-dck78itbedkc739nqf6g`.
- Primeiro deploy `dep-dck7brdbedkc739o4g60`, commit `b81ae4e`: status `live` verificado no Dashboard.
- GitHub `lzpes/bemo-store` conectado como provedor Git, com credenciais do próprio usuário, verificado na interface.
- Branch `main`, publicação automática por commit configurada. Publicação automática comprovada: commit 3b66526c7f1e728bdd008ea5b8864f4edf72176f disparou o deploy dep-dck7d38m7kps73aenkr0, concluído como Auto-Deploy e Live no Dashboard, sem disparo manual.
- Build Vite `npm ci && npm run build`; diretório publicado `dist`.
- Rewrite `/*` para `/index.html`, headers `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin` e cache de assets configurados pelo Dashboard.
- [Dashboard do serviço atual](https://dashboard.render.com/static/srv-dck7bqtbedkc739o4f7g).
- [CI GitHub Actions inicial](https://github.com/lzpes/bemo-store/actions/runs/50700820897) concluída com sucesso.
- Nenhum banco, pagamento, segredo ou recurso pago foi provisionado. Static Sites estão sujeitos aos limites gratuitos da conta.

## Acesso e configuração

O navegador autenticado utiliza GitHub `lzpes` e a conta Render do próprio usuário. O connector GitHub identifica outra conta (`felipeauu`) e retornou HTTP 403 para consulta de permissão neste repositório. O connector Render também aponta para outra conta/workspace e não deve ser usado para administrar o serviço atual.

O `render.yaml` documenta Static Site, branch `main`, deploy por commit, build, diretório de publicação e rotas. Static Sites não usam o campo `plan`. O serviço atual foi configurado diretamente pelo Dashboard; alterações futuras no YAML não devem ser consideradas aplicadas até conferir a configuração real do serviço. A CLI Render não está instalada; `render blueprints validate` não foi executado localmente.

## Alterações futuras

1. Trabalhar numa branch e alterar os arquivos da aplicação.
2. Executar `npm ci`, `npm run lint` e `npm run build`; executar também os testes de interface documentados no projeto.
3. Revisar a experiência em celular e computador, fontes e direitos das imagens e textos comerciais.
4. Integrar em `main` e acompanhar o disparo automático configurado.
5. Acompanhar o deploy até `live` e verificar o endereço público, incluindo abrir diretamente uma rota interna.

Não inserir chaves de API, arquivos `.env`, dados de clientes ou cartões no Git. Para reverter uma versão, preferir `git revert` do commit e nova publicação. Manter o aviso demonstrativo enquanto fornecedores, regularização e marca não estiverem validados.

## Histórico

A primeira implantação técnica usou a conexão Render disponível no ambiente e gerou `bemo-store-9xbh.onrender.com`, serviço `srv-dck74jd9el5s73bnest0`. Essa conexão revelou-se de outra conta. O endereço antigo não é o endereço principal e não deve ser usado nas próximas entregas. O serviço canônico acima foi criado posteriormente na conta correta, com o GitHub do usuário conectado.

## Referências verificadas

- [Blueprint YAML Reference](https://render.com/docs/blueprint-spec.md): configuração do Static Site.
- [Render MCP](https://render.com/docs/mcp-server.md): operações e limitações do connector.
- [Deploys](https://render.com/docs/deploys.md): ciclo de publicação e requisitos para deploy automático.
- [Preços Render](https://render.com/pricing): limites e gratuidade; nenhuma contratação paga autorizada.
