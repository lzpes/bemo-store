# Revisão crítica de design

Revisão especializada em 20/12/2026, baseada em Home.tsx, Layout.tsx e styles.css e complementada pela inspeção visual dos screenshots reais produzidos pelo agente principal: início e catálogo mobile/tablet, produto mobile e sacola preenchida mobile/tablet em `docs/screenshots/`. A tentativa inicial deste revisor de capturar imagens no sandbox falhou, mas isso foi superado pelas capturas compartilhadas.

## Resultado

A composição tem direção coerente: hierarquia tipográfica forte, grid sem cartões arredondados, navegação comercial, fundo claro, vitrine por necessidade e campanha com cor própria. O hero gráfico editorial evita uma embalagem fictícia e oferece identidade durante a validação de direitos fotográficos.

O resultado ainda é um protótipo comercial com catálogo incompleto visualmente. Placeholders tipográficos não demonstram qualidade de fotografia, escala de embalagem ou legibilidade do produto em vitrine. Não descrever esse estado como e-commerce visualmente finalizado. Também não confundir fonte oficial da fotografia com autorização de republicação.

## Problemas encontrados e enviados ao agente principal

1. CSS no breakpoint máximo de 1100px: `grid-template-columns:180px minmax(0,1fr))` tem um parêntese extra. O navegador ignora essa declaração; corrigir e testar tablet.
2. Conta e sacola usam texto escondido nesse breakpoint e não tinham `aria-label` no código inspecionado. Ícones Lucide não fornecem nome acessível confiável; adicionar rótulos nos links.
3. Muitos textos comerciais estão entre 8 e 11px. O aviso individual de foto pendente está entre 5 e 6px. A estilização é delicada demais para leitura confortável; aumentar sobretudo avisos, metadados, filtros e textos de navegação. O aviso geral da coleção ajuda, mas não substitui leitura acessível dos estados.
4. O verde acinzentado do hero e o lilás do bloco internacional são acentos adicionais à proposta original. São aceitáveis em blocos editoriais, porém documentar os tokens finais e manter o laranja como principal reconhecimento da Bemo.
5. O hero usa inglês em “THE EVERYDAY CARE CLUB”. Sem um clube real, a expressão pode criar expectativa desnecessária. Preferir uma assinatura em português e sem benefício implícito.

## Restrições fotográficas

Os placeholders são honestos e preferíveis à fabricação de embalagem. Contudo, a repetição de seis painéis tipográficos ocupa o lugar da variedade fotográfica e reduz a percepção de uma loja multimarcas. A entrega deve listar as fotografias como pendência material. Após obter autorização, utilizar fotos oficiais com embalagem correspondente ao SKU, fundo uniforme, `object-fit: contain`, tamanhos responsivos e verificação em três resoluções.

## Aceite visual pendente

Nas capturas inspecionadas, cabeçalho, grids, sacola, preços e detalhes do produto mantêm boa organização, com nomes completos e sem overflow aparente. A apresentação da sacola é particularmente clara e a separação do resumo funciona nas duas resoluções. Isso não substitui testes funcionais ou auditoria automatizada de acessibilidade.

Foi identificada uma colisão visual real no hero: o sticker laranja cobre parte de “de você.” em mobile e tablet. Recomendação enviada ao agente principal: remover o sticker no breakpoint de até 1100px ou reposicioná-lo acima do lettering. O símbolo b. do bloco internacional mobile aproxima-se bastante do título; continua legível, mas pode receber mais espaço numa próxima revisão. Os textos foram aumentados pelo agente principal após os achados iniciais e a paleta final usa lavanda no hero.

Checklist para a versão corrigida:

- Screenshot desktop, tablet e mobile sem overflow horizontal.
- Nome completo do logo visível no mobile, animação desktop sem deslocamento.
- Cabeçalho com pesquisa utilizável e botões alcançáveis.
- Texto principal do hero sem colidir com sticker ou ultrapassar o painel.
- Produtos com nomes completos e preços alinhados.
- Menu com foco, fechamento por Escape e retorno ao acionador.
- Filtros mobile abertos sem esconder a ação de limpar.
- Contraste e nomes acessíveis auditados; tamanho de texto revisado visualmente.

Nenhum arquivo de implementação foi alterado por esta revisão.

## Fechamento da revisão

A versão final substitui o inglês por “CUIDADOS PARA TODOS OS DIAS”, usa lavanda no hero e remove o sticker em até 1100px. As capturas finais foram regeneradas; o texto do banner mobile ficou livre de sobreposição. Os placeholders de fotos permanecem como limitação explícita. Build, lint e 18 testes passaram também no Chromium padrão. A identidade está implementada; o acabamento fotográfico comercial continua pendente.
