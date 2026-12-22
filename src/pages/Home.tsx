import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { brands, products } from "../data/catalog";
const needs = [
  [
    "01",
    "Mais frescor, menos preocupação.",
    "Mau odor corporal",
    "Corpo & frescor",
  ],
  [
    "02",
    "Pele limpa. Rotina leve.",
    "Oleosidade e limpeza facial",
    "Rosto & limpeza",
  ],
  [
    "03",
    "Um cuidado a cada passo.",
    "Chulé e odor nos calçados",
    "Pés & conforto",
  ],
  ["04", "Seu sorriso, todos os dias.", "Dentes amarelados", "Higiene bucal"],
];
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">AUTOCUIDADO IMPORTADO. VIDA REAL.</p>
          <h1>
            Seu autocuidado
            <br />
            em <span>outro nível.</span>
          </h1>
          <p className="hero-description">
            Bons produtos de fora para cuidar de você.
            <br />
            Do primeiro passo ao último cuidado do dia.
          </p>
          <Link className="button dark" to="/catalogo">
            Encontre seu cuidado <ArrowUpRight size={20} />
          </Link>
          <div className="hero-foot">
            <span>Da Polônia, Espanha e Itália</span>
            <span>para o seu dia a dia.</span>
          </div>
        </div>
        <aside
          className="hero-world"
          aria-label="Marcas internacionais da Bemo"
        >
          <div className="world-heading">
            <span>DE LÁ DE FORA</span>
            <span>PARA O SEU DIA A DIA</span>
          </div>
          <h2>
            O cuidado
            <br />
            não tem
            <br />
            <span>fronteiras.</span>
          </h2>
          <div className="world-countries">
            <Link to="/catalogo?q=Espanha">
              <span>Espanha</span>
              <span>Babaria · Instituto Español</span>
              <ArrowUpRight size={17} />
            </Link>
            <Link to="/catalogo?q=It%C3%A1lia">
              <span>Itália</span>
              <span>BlanX</span>
              <ArrowUpRight size={17} />
            </Link>
            <Link to="/catalogo?q=Pol%C3%B4nia">
              <span>Polônia</span>
              <span>Farmona · Bielenda · Tołpa</span>
              <ArrowUpRight size={17} />
            </Link>
          </div>
          <Link className="world-link" to="/marcas">
            Conheça as seis marcas <ArrowRight size={18} />
          </Link>
        </aside>
      </section>
      <div className="brand-promise">
        <span>Boas marcas, novas possibilidades.</span>
        <span>Autocuidado para todos os dias.</span>
        <span>Preços estimados de R$ 39,90 a R$ 69,90.</span>
      </div>
      <section className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">O PRIMEIRO CATÁLOGO BEMO</p>
            <h2>Bons cuidados. Novas descobertas.</h2>
          </div>
          <Link className="text-link" to="/catalogo">
            Ver todos os produtos <ArrowRight size={18} />
          </Link>
        </div>
        <div className="product-grid home-grid">
          {products.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        <p className="collection-note">
          Fotografias reais das embalagens. Catálogo em validação; preços
          estimados e disponibilidade demonstrativa.
        </p>
      </section>
      <section className="needs-section">
        <div className="needs-intro">
          <p className="eyebrow">COMECE PELO QUE VOCÊ PRECISA</p>
          <h2>
            Qual cuidado
            <br />
            faz falta hoje?
          </h2>
          <p>
            Você não precisa conhecer a marca.
            <br />
            Só saber por onde quer começar.
          </p>
          <Link className="text-link" to="/categorias">
            Explore todas as necessidades <ArrowRight size={18} />
          </Link>
        </div>
        <div className="needs-list">
          {needs.map(([n, title, need, label]) => (
            <Link
              key={n}
              to={`/catalogo?necessidade=${encodeURIComponent(need)}`}
            >
              <span className="need-number">{n}</span>
              <div>
                <span>{label}</span>
                <h3>{title}</h3>
              </div>
              <ArrowUpRight />
            </Link>
          ))}
        </div>
      </section>
      <section className="section international">
        <div className="section-heading">
          <div>
            <p className="eyebrow">NOVOS HÁBITOS, NOVAS DESCOBERTAS</p>
            <h2>
              Seu próximo cuidado
              <br />
              pode vir de longe.
            </h2>
          </div>
          <Link className="text-link" to="/novidades">
            Conheça as novidades <ArrowRight size={18} />
          </Link>
        </div>
        <div className="international-grid">
          <div className="country-block">
            <span>UM OLHAR PARA O MUNDO.</span>
            <p>
              Um cuidado
              <br />
              bem perto
              <br />
              <em>de você.</em>
            </p>
            <Link to="/marcas">
              Conheça as marcas <ArrowUpRight />
            </Link>
          </div>
          {products.slice(4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
      <section className="campaign">
        <p className="eyebrow">CUIDAR DE VOCÊ CABE NO DIA.</p>
        <h2>
          Seu dia já tem muita coisa.
          <br />
          Seu cuidado pode ser simples.
        </h2>
        <Link className="button dark" to="/catalogo?ate=50">
          Explore cuidados até R$ 50 <ArrowUpRight size={19} />
        </Link>
      </section>
      <section className="section brands-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">BONS NOMES. NOVAS DESCOBERTAS.</p>
            <h2>Um mundo de marcas.</h2>
          </div>
          <Link className="text-link" to="/marcas">
            Ver marcas <ArrowRight size={18} />
          </Link>
        </div>
        <div className="brand-strip">
          {brands.map((b) => (
            <Link key={b} to={`/catalogo?marca=${encodeURIComponent(b)}`}>
              {b}
              <ArrowUpRight size={16} />
            </Link>
          ))}
        </div>
      </section>
      <section className="benefits">
        <div>
          <b>01 / Internacional</b>
          <p>Marcas reais de diferentes países.</p>
        </div>
        <div>
          <b>02 / Descomplicado</b>
          <p>Encontre produtos pela sua necessidade.</p>
        </div>
        <div>
          <b>03 / Transparente</b>
          <p>Informação clara, desde o primeiro cuidado.</p>
        </div>
      </section>
    </>
  );
}
