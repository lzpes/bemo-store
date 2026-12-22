# Revisão da identidade Bemo — segunda direção

Pesquisa em 20/12/2026. Esta revisão leu o código atual Home.tsx e styles.css, além de páginas oficiais. Não houve inspeção de screenshots nesta tarefa; as observações sobre a Bemo derivam da estrutura e das regras CSS, não de uma imagem renderizada. As recomendações cromáticas são julgamento de design, não resultados de pesquisa com consumidores.

## Três referências úteis

1. [BEAUTY BAY](https://www.beautybay.com/): referência multimarcas com discurso comercial direto, navegação por marcas, categorias e novidades. Aproveitar o caráter de loja: pesquisa e seleção de produto devem ter precedência sobre manifesto. Não copiar profusão de campanhas, urgência, descontos ou avaliações. A fonte exata da interface não foi identificada nesta leitura; não atribuir família tipográfica sem verificar CSS e licença.
2. [YesStyle](https://www.yesstyle.com/en/home.html): referência multimarcas de importados, com entrada explícita por beleza, saúde, novidades e catálogo. Aproveitar acesso rápido a marcas internacionais e a organização transacional. Evitar herdar densidade promocional e selos. A Bemo tem seis produtos demonstrativos: fingir escala visual de um catálogo gigante seria incoerente.
3. [Harry’s](https://www.harrys.com/) e [Body Care](https://www.harrys.com/en/shop/body-care): referência de autocuidado cujo posicionamento oficial associa qualidade e preço justo. Aproveitar linguagem objetiva e produtos identificáveis. Harry’s não é multimarcas e tem posicionamento masculino; Bemo deve manter pluralidade e linguagem unissex. Não declarar que usa a mesma tipografia nem reproduzir embalagem/identidade.

O leitor web confirmou o conteúdo e a estrutura dessas páginas, mas não apresentou screenshots. Portanto, não se atribuem aqui valores hexadecimais nem famílias tipográficas às marcas pesquisadas. A recomendação é adotar disciplina comercial observável na organização do conteúdo; a paleta proposta abaixo é própria da Bemo.

## Problema que o código atual permite identificar

Home.tsx soma um título conceitual grande, um segundo slogan em hero-art, sticker, símbolo e frases de manifesto no mesmo primeiro bloco. Isso compete com a única chamada comercial. styles.css contém rotações e vários módulos de fundo. Mesmo uma boa fonte ou nova cor não resolve uma composição que acumula signos editoriais sem apresentar produtos.

Retirar art-sticker, art-type e art-bottom. Usar um título comercial único, horizontal e curto: “Autocuidado de fora. Perto de você.”, com apoio factual “Marcas internacionais para sua rotina. Explore o catálogo demonstrativo.” A frase é proposta editorial, não alegação comercial validada. Mostrar logo abaixo três entradas comerciais reais — Corpo, Rosto e Higiene bucal — e a vitrine no primeiro fluxo. Enquanto não houver packshots licenciados, usar uma composição tipográfica sóbria com nomes de marcas; não dar aos placeholders papel de fotografia publicitária.

## Direção recomendada: vinho + cítrico

- Base branca #FFFFFF; texto #191919; linhas cinza neutro #DEDEDE.
- Vinho #571529 como único acento estrutural: logotipo, chamada principal, títulos pontuais, faixa comercial e estado selecionado.
- Cítrico #E8F35A em pequena superfície, aproximadamente 5–8%: um detalhe de campanha ou faixa curta. Sempre texto escuro; nunca texto branco ou informação de erro sobre amarelo.
- Sem creme, greige ou fundo rosado. Sem alternância de pastel por categoria. Vitrine branca, embalagem preservada, preço escuro. Uma necessidade não recebe uma cor própria.

Risco: vinho com bege, serifada fina e espaços excessivos parece vinho/gastronomia ou luxo. Cítrico em painéis grandes parece estúdio criativo. Prevenção: família sans encorpada, h1 de 48–64 px no desktop (não preencher a tela inteira), preço e botão próximos ao produto, superfícies brancas dominantes, poucas frases conceituais.

## Alternativa: cobalto + preto + branco

Cobalto #2449E8, preto #171717 e branco #FFFFFF. Usar cobalto em superfícies comerciais sólidas e botão, sem azul claro de apoio e sem degradê. Preto para conteúdo; branco para produto. Essa execução permite azul energético comercial, mas a cor não garante por si só distância de linguagem institucional.

Risco: cobalto com cartões, ícones e headline abstrato reproduz fintech/SaaS; cobalto com painéis azul-claro e escudos reproduz saúde/farmácia. Evitar esses elementos. Não misturar cobalto e vinho no mesmo sistema. Minha preferência para diferenciação da Bemo é vinho + cítrico, desde que o cítrico seja rigorosamente limitado.

## Tipografia real e orçamento

- [Archivo, Google Fonts](https://fonts.google.com/specimen/Archivo): recomendação prática para testar marca em 800 e UI em 400/500/600. A página oficial existe, mas o leitor não expôs o texto de licença; conferir o arquivo LICENSE/OFL do pacote que for instalado. Testar “bemo.” e numerais de preço antes de escolher. Sem compressão artificial ou alongamento de letras.
- [General Sans, Fontshare](https://www.fontshare.com/fonts/general-sans): candidata para uma expressão comercial menos arredondada. Página oficial depende de JavaScript; verificar licença oficial antes de distribuir. Não assumir gratuidade só com base em sites terceiros.
- [Roobert, Displaay](https://displaay.net/typeface/roobert): referência tipográfica, não compra recomendada. A foundry descreve uma sans geométrica monolinear com terminais limpos. Seu custo exige avaliação e autorização; não baixar de fontes não oficiais. Não é necessário adquirir para esta fase.

Evitar empilhar três famílias. Uma família bem escolhida com quatro pesos resolve marca, título, preço e texto; se o logotipo receber desenho próprio, preservar legibilidade e registrar arquivo vetorial. A animação b → bemo. pode revelar a palavra em largura reservada, sem deformar glifos ou deslocar o cabeçalho.

## Critério de aceite da próxima composição

Uma cor dominante de marca reconhecível em todas as rotas; nenhum bloco pastel sem função; nenhum texto rotacionado; uma única mensagem de hero; produto e preço antes de manifesto; botões retangulares consistentes; fundo neutro nas vitrines. Verificar screenshots de desktop e celular antes de afirmar melhora visual. A cor cítrica deve receber teste real de contraste com o texto escolhido e não funcionar como único sinal de seleção.
