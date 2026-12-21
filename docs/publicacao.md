# Publicação e manutenção

O projeto ocupa o repositório independente [lzpes/bemo-store](https://github.com/lzpes/bemo-store), criado no navegador autenticado. Não reutilizar outro repositório. Nenhum pagamento, banco de dados ou segredo é necessário para este protótipo.

## Situação verificada

- O connector GitHub identifica `felipeauu`, conta diferente de `lzpes`, utilizada no navegador para este projeto. Não confundir as permissões dessas contas.
- Git está disponível; GitHub CLI não está instalado e o gerenciador Git não forneceu uma credencial existente. A consulta de permissão do connector para `lzpes/bemo-store` retornou HTTP 403 (recurso inacessível pela integração).
- O usuário autenticou o navegador integrado e o repositório `lzpes/bemo-store` foi criado. O envio do código validado está em andamento.
- O connector Render está autenticado no único workspace retornado: `My Workspace` (`tea-dc9fefnavr4c73b4omm0`). As duas conexões listadas apontam para esse mesmo workspace.
- Nenhum serviço Render foi criado antes de existir um repositório publicável.

## Configuração pronta

O `render.yaml` define Static Site, branch `main`, deploy por commit, build `npm ci && npm run build`, publicação de `dist` e rewrite de todas as rotas para `index.html`. Static Sites não usam o campo `plan`; não foi configurado recurso pago. O HTTPS e endereço `.onrender.com` são gerados pelo Render na criação.

Depois que o repositório receber a versão validada, importar o Blueprint pelo Render. A ferramenta `create_blueprint` permite planejar a configuração completa, incluindo rewrite de SPA, a partir do `render.yaml` público. Ela não aplica recursos até aprovação do plano. A alternativa de criação direta via connector exige adicionar o rewrite de SPA pelo Dashboard, pois a ferramenta de criação não expõe rotas.

## Alterações futuras

1. Trabalhar numa branch e alterar os arquivos da aplicação.
2. Executar `npm ci`, `npm run lint` e `npm run build`; executar também os testes de interface documentados no projeto.
3. Revisar a experiência em celular e computador, fontes e direitos das imagens e textos comerciais.
4. Integrar em `main`; o Render publicará automaticamente quando configurado.
5. Acompanhar o deploy até o status de sucesso e verificar o endereço público, incluindo abrir diretamente uma rota interna.

Não inserir chaves de API, arquivos `.env`, dados de clientes ou cartões no Git. Para reverter uma versão, preferir `git revert` do commit e nova publicação. Manter o aviso demonstrativo enquanto fornecedores, regularização e marca não estiverem validados.

## Referências verificadas

- [Blueprint YAML Reference](https://render.com/docs/blueprint-spec.md): campos `runtime: static`, `autoDeployTrigger`, `staticPublishPath`, `headers` e `routes`.
- [Render MCP](https://render.com/docs/mcp-server.md): criação de Static Sites e limitações de configuração via connector.
- [Preços Render](https://render.com/pricing): Static Sites gratuitos, sujeitos aos limites da conta; nenhuma contratação paga autorizada.

A CLI Render não está instalada; validação via `render blueprints validate render.yaml` ainda não foi executada. O arquivo segue a especificação atual consultada, mas publicação e HTTP público ainda precisam ser verificados após envio do código ao GitHub.

