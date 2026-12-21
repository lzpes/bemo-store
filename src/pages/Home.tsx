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
          <p className="eyebrow">AUTOCUIDADO INTERNACIONAL, SEM COMPLICAÇÃO.</p>
          <h1>
            Pequenos cuidados.
            <br />
            Um outro
            <br />
            <span>nível de rotina.</span>
          </h1>
          <p className="hero-description">
            Marcas de fora. Necessidades de verdade.
            <br />
            Descubra novos jeitos de cuidar de você.
          </p>
          <Link className="button dark" to="/catalogo">
            Encontre seu cuidado <ArrowUpRight size={20} />
          </Link>
          <div className="hero-foot">
            <span>Da Polônia, Espanha e Itália</span>
            <span>para o seu dia a dia.</span>
          </div>
        </div>
        <div
          className="hero-art"
          aria-label="Manifesto visual Bemo: cuide de você, do seu jeito"
        >
          <span className="art-top">CUIDADOS PARA TODOS OS DIAS</span>
          <div className="art-type">
            cuide
            <br />
            <span>de você.</span>
          </div>
          <div className="art-bottom">
            <span>
              DO SEU JEITO.
              <br />
              NO SEU TEMPO.
            </span>
            <span className="art-symbol" aria-hidden="true">
              b.
            </span>
          </div>
          <div className="art-sticker">
            Um mundo
            <br />
            de cuidados.
            <ArrowUpRight size={26} />
          </div>
        </div>
      </section>
      <div className="brand-promise">
        <span>Boas marcas, novas possibilidades.</span>
        <span>Autocuidado para todos os dias.</span>
        <span>Preços estimados de R$ 39,90 a R$ 69,90.</span>
      </div>
      <section className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">CONHEÇA O NOSSO PRIMEIRO CATÁLOGO</p>
            <h2>De fora para a sua rotina.</h2>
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
          Catálogo em validação. Fotos oficiais em preparação; preços estimados
          e disponibilidade demonstrativa.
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
        <p className="eyebrow">O ESSENCIAL PODE SER EXTRAORDINÁRIO.</p>
        <h2>
          Seu dia já tem muita coisa.
          <br />
          Seu cuidado pode ser simples.
        </h2>
        <Link className="button dark" to="/catalogo?ate=50">
          Explore cuidados até R$ 50 <ArrowUpRight size={19} />
        </Link>
        <span className="campaign-mark" aria-hidden="true">
          b.
        </span>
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
