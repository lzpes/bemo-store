# Qualidade da entrega

## Verificação local

- Build de produção e TypeScript: aprovados (`npm run build`).
- ESLint: aprovado (`npm run lint`).
- Lockfile incluído; auditoria npm retornou 0 vulnerabilidades na instalação. Isso não substitui futuras revisões.
- Playwright: 18 testes aprovados no Chrome, em desktop 1440×1000, tablet 834×1112 e mobile 390×844.
- Quinze rotas em cada resolução: inicial, catálogo, marcas, categorias, novidades, ofertas, pesquisa, conta, sacola, checkout, sobre, atendimento, políticas, produto e 404.
- Links internos coletados correspondem às rotas e produtos cadastrados; nenhuma resposta HTTP local >=400 ou exceção JavaScript nas verificações de rotas.
- Menu: abertura, fechamento, Escape, foco dentro do diálogo e retorno ao botão. Logotipo com largura estável; nome completo no celular.
- Pesquisa, marca, preço, ordenação e estado vazio. Corrigido o restabelecimento de filtro anterior ao alterar filtros rapidamente durante transições de rota.
- Sacola: inclusão, persistência, quantidades, remoção, subtotal e checkout sem dados pessoais ou pagamento.
- Armazenamento inválido e produto inexistente tratados.
- Axe: nenhuma violação automatizada WCAG 2 A/AA e 2.1 A/AA em inicial, catálogo, produto, sacola, checkout, marcas, categorias, conta, atendimento e menu nos três tamanhos. Auditoria automática não equivale a certificação nem substitui leitores de tela e testes com usuários.
- Screenshots reais em `docs/screenshots`, inspecionados visualmente; sem overflow horizontal nos tamanhos testados. Corrigidos sobreposição no banner mobile/tablet, contraste e textos pequenos.

## Desempenho

Medição da identidade inicial, anterior à V2, em Chrome headless, localhost, 390×844, CPU 4× e sem limitação de rede: FCP/LCP cerca de 840 ms, CLS 0. Dados em `desempenho.json`. Não representa desempenho público ou rede móvel real. JavaScript cerca de 96 KB gzip, CSS cerca de 12 KB gzip. Fontes locais, sem chamadas a terceiros em execução.

## Limites reais

- Site publicado por HTTPS; acesso direto a /catalogo e headers SPA verificados. O serviço final foi criado na conta do usuário com GitHub conectado; publicação automática comprovada por commit 3b66526 / deploy dep-dck7d38m7kps73aenkr0, Auto-Deploy e Live.
- Nenhuma fotografia incluída sem autorização confirmada. Espaços reservados intencionais; não houve imagem real a validar nem galeria multifoto a exercitar. Código pronto para `images`.
- Sem testes em Safari/iOS real, Firefox, leitor de tela ou aparelhos físicos.
- Falha de quota de armazenamento tratada no código, mas não simulada na suíte.
- Fórmulas, rótulos e modo de uso ainda exigem validação operacional antes da venda.
- Sem frete, estoque, cadastro, envio de mensagens, pedido ou pagamento ativo.
- CI executada no GitHub com sucesso: https://github.com/lzpes/bemo-store/actions/runs/50700820897.

## Reproduzir

`npm ci`, `npm run lint`, `npm run build`, `npx playwright install chromium`, `npm test`. Playwright inicia ou reutiliza a prévia na porta 5180 com contextos isolados.
A configuração portátil foi verificada também no Chromium padrão: 18 testes aprovados (24,6 segundos), com screenshots regenerados.

## Verificação pública no Render

Site: https://bemo-store.onrender.com. A mesma suíte passou no endereço publicado: 18 testes em 39,5 segundos, incluindo três resoluções, links/rotas, console e assets, menu, pesquisa/filtros, sacola/checkout e auditoria Axe. As capturas foram regeneradas a partir da hospedagem. Não foram encontrados erros HTTP nas páginas verificadas. A CI GitHub do primeiro commit completo também terminou com sucesso.

## Identidade visual V2

Familjen Grotesk e Archivo locais, paleta vinho/branco/cítrico, vitrines neutras e abertura mobile simplificada. Build e lint aprovados; 18 testes locais aprovados nos três tamanhos, incluindo auditoria Axe. A inspeção visual está em revisao-design.md. A busca também considera o país de origem da marca, garantindo que os links do painel internacional retornem os produtos correspondentes.
