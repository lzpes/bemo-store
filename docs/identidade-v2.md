# Identidade visual Bemo — versão 2

Esta direção substitui Manrope, laranja, lavanda e painéis pastel da primeira versão. A revisão atende ao pedido de uma marca com mais personalidade e menos composição genérica.

## Pesquisa e escolha

Foram consultados projetos de identidade, lojas reais e os responsáveis pelas fontes. Os relatórios complementares estão em [pesquisa-identidade-v2.md](pesquisa-identidade-v2.md) e [critica-identidade-v2.md](critica-identidade-v2.md).

| Referência | O que foi aproveitado |
|---|---|
| [OffCourt / Little Troop](https://www.littletroop.com/work/offcourt) e [case documentado](https://designeverywhere.co/work/offcourt) | Disciplina tipográfica e apresentação por necessidades. Não foram copiadas fontes, cores, imagens ou posicionamento masculino. |
| [Harry’s](https://www.harrys.com/) | Comércio direto, produto, preço e navegação acima de decoração. |
| [Hello](https://www.hello-products.com/) | Tom próximo e assinatura tipográfica simples. Sua paleta multicolorida não foi transplantada. |
| [BEAUTY BAY](https://www.beautybay.com/) | Separação entre a identidade da loja e a variedade das marcas vendidas. |
| [Estrid](https://estrid.com/) e [Fussy](https://www.getfussy.com/) | Coerência entre linguagem e sistema de marca. Seus stickers e composições não foram adotados. |

## Tipografia

**Familjen Grotesk**, peso 700, é a fonte do logotipo e dos títulos. O [designer Anders Wikström](https://www.anderswikstrom.com/html/Fonts/Familjen-Grotesk.html) documenta proporções compactas, contraste entre letras largas e estreitas e recortes internos chamados ink traps. Esses detalhes dão caráter sem modificar artificialmente os glifos.

**Archivo**, pesos 400–650, organiza busca, navegação, descrições e preços. Dá ritmo comercial às informações funcionais e não concorre com os detalhes de Familjen nos títulos. [Projeto oficial da Archivo](https://github.com/Omnibus-Type/Archivo).

As duas famílias usam SIL OFL, são servidas localmente e não exigem assinatura. As licenças acompanham o site em `/FONT-LICENSES.txt`. A animação do logotipo mantém a largura reservada e o nome completo em celulares.

Alternativas estudadas: Schibsted Grotesk, Hanken Grotesk e Cabinet Grotesk. As duas primeiras foram consideradas discretas para a assinatura proposta; Cabinet tem licença proprietária gratuita da Fontshare, diferente de OFL, e não foi utilizada. Manrope foi removida do projeto.

## Cores e funções

| Token | Cor | Aplicação |
|---|---|---|
| Marca | `#571529` | Vinho escuro: logotipo, botões, faixa comercial, campanha e rodapé. |
| Acento | `#E8F35A` | Cítrico: destaque pontual de campanha e ação. Nunca texto pequeno sobre branco. |
| Tinta | `#211B1E` | Texto principal. |
| Branco | `#FFFFFF` | Base comercial e separação dos produtos. |
| Superfície | `#F4F4F2` | Áreas neutras de imagem e apoio. |
| Linha | `#DEDDE0` | Divisórias. |

O vinho oferece reconhecimento consistente; o cítrico evita uma leitura excessivamente sóbria. A combinação usa sans serif e conteúdo comercial para manter distância de uma estética de boutique. A decisão cromática é uma proposta de design, não uma alegação de efeitos universais no consumidor.

## Aplicação

- Removidos os pastéis diferentes por marca, o adesivo laranja, letras giradas e grandes `b.` decorativos repetidos.
- Mesma cor principal no cabeçalho, ações e rodapé. Vitrines neutras aguardam fotos oficiais.
- O slogan original é a chamada principal. O painel lateral apresenta origem e marcas com links por país.
- No celular o segundo painel de mensagem é omitido, priorizando a vitrine. O conteúdo continua acessível em Marcas e no catálogo.
- Preços usam Archivo; títulos e marca usam Familjen. Os nomes dos fabricantes identificam produtos e não reproduzem seus logotipos oficiais.
- Movimento reduzido, foco visível e contraste auditado. Sem gradientes ou sombras decorativas.

Tokens em `src/styles.css`; aplicações da marca em `src/identity.css`. Dados dos produtos permanecem separados.

## Limite visual real

A ausência de fotografias autorizadas ainda reduz a variedade da vitrine. A identidade foi revisada por capturas reais e testes; a percepção de “cara de IA” é subjetiva e não pode ser certificada. Não foram criadas embalagens falsas para preencher essa lacuna.
