# Publicação e manutenção

Site publicado: [Bemo](https://bemo-store-9xbh.onrender.com).
Repositório independente: [lzpes/bemo-store](https://github.com/lzpes/bemo-store).

## Publicação verificada

- Static Site `bemo-store-9xbh`, serviço `srv-dck74jd9el5s73bnest0`.
- Blueprint `exs-dck71359el5s73bn4gj0`, status `in_sync`, autoSync ativo.
- Deploy inicial `dep-dck74jt9el5s73bnetkg`: status `live`, commit `edec1c97aaac4c018bc82acb321d69876ea0ac57`.
- Branch `main`; API confirma `autoDeploy=yes` e `autoDeployTrigger=commit`. O disparo automático não foi observado após dois novos commits de documentação: a API continuou mostrando apenas o deploy inicial. A configuração declarada está ativa, mas o webhook/vínculo com o provedor Git ainda precisa ser concluído e testado.
- Build `npm ci && npm run build`, publicação de `dist`, rewrite `/*` para `/index.html`.
- HTTPS: início e `/catalogo` retornaram HTTP 200 e o mesmo documento HTML, comprovando fallback SPA.
- Headers verificados: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`.
- JavaScript publicado respondeu HTTP 200 e cache `public, max-age=31536000, immutable`.
- [CI GitHub Actions](https://github.com/lzpes/bemo-store/actions/runs/50700820897) concluída com sucesso.
- Nenhum banco, pagamento, segredo ou recurso pago foi provisionado. Static Sites estão sujeitos aos limites gratuitos da conta.

## Acesso e configuração

O navegador autenticado utiliza a conta GitHub `lzpes`. O connector GitHub identifica outra conta (`felipeauu`) e retornou HTTP 403 para consulta de permissão neste repositório; não confundir os acessos. Git está disponível, porém não foi fornecida credencial local ao gerenciador e GitHub CLI não está instalado. O envio inicial foi feito pelo navegador. O Dashboard Render exige login no navegador integrado; a autenticação do connector não autentica essa sessão. É necessário entrar no Dashboard para concluir o vínculo com o GitHub ou configurar um Deploy Hook guardado como secret, sem expor credenciais. Nenhum deploy manual foi disparado para simular o teste automático.

O Render foi configurado no workspace `My Workspace` (`tea-dc9fefnavr4c73b4omm0`). As duas conexões disponíveis apontaram para esse mesmo workspace. A implantação usou o Blueprint completo do repositório, permitindo rotas SPA e headers. [Dashboard do serviço](https://dashboard.render.com/static/srv-dck74jd9el5s73bnest0).

O `render.yaml` define Static Site, branch `main`, deploy por commit, build, diretório de publicação e rotas. Static Sites não usam o campo `plan`. O plano foi validado e aplicado pelo Render, sem erros. A CLI Render não está instalada; `render blueprints validate` não foi executado localmente.

## Alterações futuras

1. Trabalhar numa branch e alterar os arquivos da aplicação.
2. Executar `npm ci`, `npm run lint` e `npm run build`; executar também os testes de interface documentados no projeto.
3. Revisar a experiência em celular e computador, fontes e direitos das imagens e textos comerciais.
4. Integrar em `main` e acompanhar o disparo automático configurado.
5. Acompanhar o deploy até `live` e verificar o endereço público, incluindo abrir diretamente uma rota interna.

Não inserir chaves de API, arquivos `.env`, dados de clientes ou cartões no Git. Para reverter uma versão, preferir `git revert` do commit e nova publicação. Manter o aviso demonstrativo enquanto fornecedores, regularização e marca não estiverem validados.

## Referências verificadas

- [Blueprint YAML Reference](https://render.com/docs/blueprint-spec.md): configuração do Static Site.
- [Render MCP](https://render.com/docs/mcp-server.md): operações e limitações do connector.
- [Deploys](https://render.com/docs/deploys.md): ciclo de publicação e requisitos para deploy automático.
- [Preços Render](https://render.com/pricing): limites e gratuidade; nenhuma contratação paga autorizada.

