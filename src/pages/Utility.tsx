import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Minus, Plus, Trash2 } from "lucide-react";
import { products, brands, needs } from "../data/catalog";
import { ProductVisual, money } from "../components/ProductCard";
import { useCart } from "../features/cart";
function PageTitle({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <div className="page-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p>{text}</p>
    </div>
  );
}
export function Bag() {
  const { items, total, setQuantity } = useCart();
  return (
    <div className="page section">
      <PageTitle
        eyebrow="SEU PRÓXIMO CUIDADO"
        title="Sua sacola."
        text="Uma prévia dos cuidados que podem fazer parte da sua rotina."
      />
      {!items.length ? (
        <div className="empty-state">
          <h2>Sua sacola espera por novas descobertas.</h2>
          <p>Explore as marcas e adicione seus primeiros cuidados.</p>
          <Link className="button dark" to="/catalogo">
            Explorar produtos <ArrowUpRight size={18} />
          </Link>
        </div>
      ) : (
        <div className="bag-layout">
          <div>
            {items.map((item) => {
              const p = products.find((p) => p.id === item.id)!;
              return (
                <article className="bag-item" key={item.id}>
                  <Link to={`/produto/${p.id}`}>
                    <ProductVisual product={p} />
                  </Link>
                  <div className="bag-description">
                    <span className="eyebrow">{p.brand}</span>
                    <h2>
                      <Link to={`/produto/${p.id}`}>{p.name}</Link>
                    </h2>
                    <p>{money(p.price)} por unidade</p>
                    <div className="quantity">
                      <button
                        onClick={() => setQuantity(p.id, item.quantity - 1)}
                        aria-label={`Diminuir quantidade de ${p.name}`}
                      >
                        <Minus size={16} />
                      </button>
                      <output aria-label={`Quantidade de ${p.name}`}>
                        {item.quantity}
                      </output>
                      <button
                        disabled={item.quantity >= 20}
                        onClick={() => setQuantity(p.id, item.quantity + 1)}
                        aria-label={`Aumentar quantidade de ${p.name}`}
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                  <div className="bag-end">
                    <strong>{money(p.price * item.quantity)}</strong>
                    <button
                      className="icon-button"
                      onClick={() => setQuantity(p.id, 0)}
                      aria-label={`Remover ${p.name}`}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
          <aside className="order-summary">
            <h2>Resumo da sacola</h2>
            <div>
              <span>Subtotal estimado</span>
              <strong>{money(total)}</strong>
            </div>
            <div>
              <span>Frete</span>
              <span>Não calculado</span>
            </div>
            <p>
              Não há envio nem cobrança. Os valores servem apenas para explorar
              o protótipo.
            </p>
            <Link to="/checkout" className="button dark full">
              Simular checkout <ArrowUpRight size={18} />
            </Link>
            <Link className="text-link" to="/catalogo">
              Continuar descobrindo
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
export function Checkout() {
  const { items, total } = useCart();
  const [done, setDone] = useState(false);
  return (
    <div className="page section narrow">
      <PageTitle
        eyebrow="EXPERIÊNCIA DEMONSTRATIVA"
        title={
          done
            ? "Você conheceu a experiência."
            : "O último passo, sem compromisso."
        }
        text="Não solicitamos dados pessoais e não processamos pagamentos."
      />
      {!items.length ? (
        <div className="empty-state">
          <h2>Sua sacola está vazia.</h2>
          <Link className="button dark" to="/catalogo">
            Explorar catálogo
          </Link>
        </div>
      ) : (
        <div className="checkout-panel">
          {done ? (
            <>
              <h2>Simulação concluída.</h2>
              <p>
                Nenhum pedido foi criado. Sua sacola continua salva neste
                navegador para você explorar.
              </p>
              <Link className="button dark" to="/catalogo">
                Continuar explorando <ArrowUpRight size={18} />
              </Link>
            </>
          ) : (
            <>
              <h2>Seu resumo</h2>
              {items.map((v) => (
                <div className="summary-line" key={v.id}>
                  <span>
                    {v.quantity} × {products.find((p) => p.id === v.id)!.name}
                  </span>
                  <strong>
                    {money(
                      products.find((p) => p.id === v.id)!.price * v.quantity,
                    )}
                  </strong>
                </div>
              ))}
              <div className="summary-line total">
                <span>Subtotal estimado</span>
                <strong>{money(total)}</strong>
              </div>
              <p>
                Entrega, pagamento e criação de conta estarão disponíveis após a
                validação dos fornecedores, produtos e operação.
              </p>
              <button
                className="button dark full"
                onClick={() => setDone(true)}
              >
                Concluir simulação <ArrowUpRight size={18} />
              </button>
              <p className="demo-note">
                Sem pedido real. Sem cobrança. Sem envio de dados.
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
export function Brands() {
  return (
    <div className="section page">
      <PageTitle
        eyebrow="DE DIFERENTES LUGARES. PARA O SEU DIA A DIA."
        title="Marcas pelo mundo."
        text="Conheça as marcas candidatas ao primeiro catálogo da Bemo."
      />
      <div className="brand-directory">
        {brands.map((b, i) => (
          <Link key={b} to={`/catalogo?marca=${encodeURIComponent(b)}`}>
            <span className="eyebrow">
              0{i + 1} / {products.find((p) => p.brand === b)!.country}
            </span>
            <h2>{b}</h2>
            <span>
              Explorar produtos <ArrowUpRight size={20} />
            </span>
          </Link>
        ))}
      </div>
      <p className="collection-note">
        As marcas pertencem aos seus respectivos titulares. A Bemo não declara
        parceria ou revenda autorizada nesta fase.
      </p>
    </div>
  );
}
export function Categories() {
  return (
    <div className="section page">
      <PageTitle
        eyebrow="COMECE POR VOCÊ"
        title="Do que sua rotina precisa?"
        text="Explore por necessidade, mesmo sem conhecer a marca do produto."
      />
      <div className="category-directory">
        {needs.map((n, i) => {
          const count = products.filter((p) => p.need.includes(n)).length;
          return (
            <Link key={n} to={`/catalogo?necessidade=${encodeURIComponent(n)}`}>
              <span className="eyebrow">{String(i + 1).padStart(2, "0")}</span>
              <h2>{n}</h2>
              <span>
                {count ? `${count} produtos candidatos` : "Ainda sem produtos"}{" "}
                <ArrowUpRight size={18} />
              </span>
            </Link>
          );
        })}
      </div>
      <p className="collection-note">
        A organização por necessidade não representa indicação de tratamento
        médico. Consulte um profissional quando necessário.
      </p>
    </div>
  );
}
export function Account() {
  return (
    <div className="section page narrow">
      <PageTitle
        eyebrow="MINHA CONTA"
        title="Um espaço seu. Em breve."
        text="Estamos preparando uma experiência simples para acompanhar seus cuidados."
      />
      <div className="content-panel">
        <h2>Por enquanto, explore sem cadastro.</h2>
        <p>
          A criação de conta e o histórico de pedidos estão desativados neste
          protótipo. Não precisamos do seu nome, e-mail ou senha para você
          conhecer a Bemo.
        </p>
        <Link className="button dark" to="/sacola">
          Acessar minha sacola <ArrowUpRight size={18} />
        </Link>
      </div>
    </div>
  );
}
export function About() {
  return (
    <div className="section page narrow">
      <PageTitle
        eyebrow="PRAZER, BEMO."
        title="O mundo tem bons cuidados. Você também pode ter."
        text="Somos uma loja brasileira em desenvolvimento, dedicada a marcas internacionais de autocuidado, higiene e bem-estar."
      />
      <div className="prose">
        <h2>Seu autocuidado em outro nível.</h2>
        <p>
          A ideia é simples: aproximar você de produtos de outros países que
          façam sentido na rotina. Com informação clara, marcas reais e preços
          acessíveis como objetivo.
        </p>
        <h2>Estamos no começo.</h2>
        <p>
          Este site é uma demonstração da experiência Bemo. Os produtos são
          candidatos ao catálogo; os preços são estimados. Fornecedores,
          importação, regularização e disponibilidade da marca ainda precisam
          ser validados.
        </p>
        <p>
          As compras, os pagamentos e o cadastro estão desativados. Você pode
          explorar, comparar e montar uma sacola demonstrativa com
          tranquilidade.
        </p>
        <Link className="button dark" to="/catalogo">
          Conheça o primeiro catálogo <ArrowUpRight size={18} />
        </Link>
      </div>
    </div>
  );
}
export function Support() {
  return (
    <div className="section page narrow">
      <PageTitle
        eyebrow="ATENDIMENTO"
        title="Vamos simplificar."
        text="As respostas para conhecer a Bemo nesta primeira fase."
      />
      <div className="faq">
        {[
          [
            "Já posso comprar?",
            "Ainda não. A Bemo está em fase de protótipo. Adicionar produtos à sacola e concluir o checkout apenas simula a jornada de compra.",
          ],
          [
            "Os produtos são reais?",
            "Sim. O catálogo reúne produtos identificados em fontes oficiais. Você pode acessar essas fontes em cada página de produto. As fotos mostram as embalagens reais. Disponibilidade e regularização para venda no Brasil ainda estão em validação.",
          ],
          [
            "Os preços estão confirmados?",
            "Não. São preços estimados para planejamento. Não representam oferta comercial nem custos de importação confirmados.",
          ],
          [
            "Vocês enviam para minha cidade?",
            "O frete e a operação logística ainda não foram definidos. Não há envios ativos.",
          ],
          [
            "Como entro em contato?",
            "Os canais de atendimento serão divulgados quando a operação for validada. Nenhum formulário ou canal de envio de dados está ativo nesta demonstração.",
          ],
          [
            "Minha sacola fica salva?",
            "Sim, neste navegador, usando armazenamento local. Você pode remover os itens a qualquer momento. Não há sincronização com servidores.",
          ],
        ].map(([q, a], i) => (
          <details key={q} open={i === 0}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
export function Policies() {
  return (
    <div className="section page narrow">
      <PageTitle
        eyebrow="TRANSPARÊNCIA DESDE O PRIMEIRO DIA"
        title="Políticas demonstrativas."
        text="Esta página explica os limites do protótipo. As políticas comerciais finais serão definidas antes da abertura das vendas."
      />
      <div className="prose">
        <h2>Compras e pagamentos</h2>
        <p>
          Não aceitamos pedidos, reservas ou pagamentos. Os preços estimados e
          produtos apresentados não constituem oferta comercial ativa.
        </p>
        <h2>Entrega, trocas e devoluções</h2>
        <p>
          Frete, prazos, devoluções e trocas ainda não estão definidos. As
          condições completas serão publicadas e revisadas antes da operação
          comercial.
        </p>
        <h2>Privacidade e armazenamento</h2>
        <p>
          Este protótipo não solicita dados pessoais, não utiliza rastreadores
          de publicidade ou analytics e não cria contas. A sacola salva apenas
          identificadores de produtos e quantidades no armazenamento local do
          seu navegador. Para apagar esses dados, remova os itens da sacola ou
          limpe os dados do site.
        </p>
        <p>
          O provedor de hospedagem pode processar dados técnicos necessários
          para servir o site, conforme suas próprias políticas. As fontes
          tipográficas são hospedadas localmente.
        </p>
        <h2>Produtos e marcas</h2>
        <p>
          As informações partem de fontes dos fabricantes e podem mudar.
          Embalagens, fórmulas, regularização, fornecedores e autorização para
          uso de fotografias precisam ser confirmados. Não declaramos parceria
          com as marcas apresentadas.
        </p>
        <h2>Antes da abertura</h2>
        <p>
          A operação depende da validação de fornecedores, importação,
          regularização dos produtos, canais de atendimento e disponibilidade da
          marca Bemo.
        </p>
      </div>
    </div>
  );
}
export function NotFound() {
  return (
    <div className="section page empty-state">
      <p className="eyebrow">404 / UM PEQUENO DESVIO NA ROTINA</p>
      <h1>Esse cuidado não está aqui.</h1>
      <p>A página pode ter mudado. Vamos encontrar outro caminho?</p>
      <Link className="button dark" to="/catalogo">
        Explorar o catálogo <ArrowUpRight size={18} />
      </Link>
    </div>
  );
}
