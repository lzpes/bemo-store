# bemo.

Protótipo demonstrativo de e-commerce brasileiro multimarcas de autocuidado importado. React + TypeScript + Vite, React Router, Tailwind CSS, Lucide e Familjen Grotesk e Archivo hospedadas localmente. Sem backend, cadastro, pagamento, analytics ou pedidos reais.

## Entrega

- [Identidade e referências](docs/identidade-v2.md)
- [Catálogo e fontes dos produtos](docs/catalogo.md)
- [Publicação no GitHub e Render](docs/publicacao.md)
- [Resultados dos testes](docs/qualidade.md)
- [Revisão visual crítica](docs/revisao-design.md)
- [Inicial desktop](docs/screenshots/desktop-inicio.png), [mobile](docs/screenshots/mobile-inicio.png), [catálogo](docs/screenshots/desktop-catalogo.png), [produto](docs/screenshots/mobile-produto-nivelazione-pes.png) e [sacola](docs/screenshots/mobile-sacola-preenchida.png).

Repositório independente criado: https://github.com/lzpes/bemo-store. O Git local usa a branch `main`. Nenhum repositório de outro projeto foi utilizado. O `render.yaml` está preparado para Static Site com rotas SPA. Site publicado: https://bemo-store.onrender.com. Consulte `docs/publicacao.md` para os detalhes da publicação.

## Executar e verificar

Requer Node.js 22.12+ (validado com Node 24) e npm.

```sh
npm ci
npm run dev
npm run lint
npm run build
npx playwright install chromium
npm test
```

`npm run preview -- --port 5180` serve o build local. Os testes iniciam a prévia na porta 5180 se estiver livre. Capturas em `docs/screenshots`; relatório em `playwright-report`.

O workflow `.github/workflows/quality.yml` está preparado para lint, build e testes. Executado com sucesso no GitHub: https://github.com/lzpes/bemo-store/actions/runs/50700820897. O serviço Render está na conta autenticada do usuário, conectado ao GitHub e configurado para publicar commits na `main`. O deploy automático foi comprovado com o commit 3b66526 e o deploy dep-dck7d38m7kps73aenkr0, concluído como Auto-Deploy / Live. Aguarde a CI passar antes de integrar alterações.

## Onde alterar

| Alteração | Arquivo |
|---|---|
| Produtos, marcas, preços e fontes | `src/data/catalog.ts` |
| Inicial e campanhas | `src/pages/Home.tsx` |
| Identidade e responsividade | `src/styles.css` e `src/identity.css` |
| Cabeçalho, menu e rodapé | `src/components/Layout.tsx` |
| Filtros e pesquisa | `src/pages/Catalog.tsx` |
| Produto e galeria | `src/pages/Product.tsx` |
| Sacola persistente | `src/features/cart.tsx` |
| Atendimento, conta, políticas e checkout | `src/pages/Utility.tsx` |
| Rotas | `src/App.tsx` |
| Hospedagem e SPA | `render.yaml` |

Para fotos autorizadas, salve WebP/AVIF em `public/images/` e preencha `image` e `images` no catálogo com `/images/arquivo.webp`. A galeria gera miniaturas quando há fotos. Preserve produto, embalagem, proporção e direitos de uso. As seis referências têm fotos reais em WebP responsivo; Babaria tem frente e verso. Procedência e direitos comerciais a confirmar em docs/imagens-pesquisa-a.md e docs/imagens-pesquisa-b.md.

Preços estimados; não criar avaliações, vendas, estoque ou descontos fictícios. `Novidades` apresenta candidatos à estreia; `Ofertas` informa ausência de promoções. Necessidades sem produtos têm estado vazio. Não classificar limpadores faciais para acne corporal.

## Abrir a operação

Manter a demonstração até validar fornecedores, importação, regularização, rotulagem, disponibilidade da marca, direitos de imagens, políticas finais e atendimento. Não ativar vendas ou coleta de dados sem desenvolver e revisar os serviços adequados.

Nenhum serviço pago foi contratado. Franquias da hospedagem precisam ser conferidas na publicação; excedentes não foram autorizados.
