import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { brands, products } from "../data/catalog";

const departments = [
  ["Corpo e desodorantes", "Mau odor corporal"],
  ["Limpeza facial", "Oleosidade e limpeza facial"],
  ["Cuidados com os pés", "Chulé e odor nos calçados"],
  ["Higiene bucal", "Dentes amarelados"],
];

export default function Home() {
  return (
    <div className="storefront">
      <div className="store-welcome">
        <div>
          <h1>Autocuidado para o dia a dia.</h1>
          <p>Produtos de marcas da Espanha, Itália e Polônia.</p>
        </div>
        <Link to="/sobre" className="store-about">
          Conheça a bemo. <ArrowUpRight size={16} />
        </Link>
      </div>
      <nav className="store-departments" aria-label="Departamentos">
        {departments.map(([label, need]) => (
          <Link
            key={need}
            to={`/catalogo?necessidade=${encodeURIComponent(need)}`}
          >
            {label}
            <ArrowUpRight size={16} />
          </Link>
        ))}
      </nav>
      <section className="store-shelf" aria-labelledby="selection-title">
        <div className="store-shelf-heading">
          <h2 id="selection-title">Explore a seleção</h2>
          <Link to="/catalogo">
            Ver tudo <ArrowRight size={16} />
          </Link>
        </div>
        <div className="product-grid storefront-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <p className="collection-note">
          Catálogo demonstrativo · preços estimados · compras desativadas.
        </p>
      </section>
      <section className="routine-shelf" aria-labelledby="facial-title">
        <Link
          className="routine-photo"
          to="/produto/bielenda-sebio"
          aria-label="Conhecer gel de limpeza facial Bielenda Sebio Derm"
        >
          <img
            src="/images/bielenda-routine.webp"
            alt="Gel de limpeza Bielenda Supremelab Sebio Derm sobre uma superfície de vidro"
            width="666"
            height="1000"
            loading="lazy"
          />
          <span>
            Bielenda Professional <ArrowUpRight size={18} />
          </span>
        </Link>
        <div className="routine-products">
          <div className="store-shelf-heading">
            <div>
              <span className="routine-category">ROSTO</span>
              <h2 id="facial-title">Na rotina de limpeza</h2>
            </div>
            <Link
              to="/catalogo?necessidade=Oleosidade%20e%20limpeza%20facial"
              aria-label="Ver todos os produtos de limpeza facial"
            >
              <ArrowRight size={20} />
            </Link>
          </div>
          <div className="product-grid routine-grid">
            {products.slice(4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
      <section className="store-brands" aria-labelledby="brands-title">
        <div className="store-shelf-heading">
          <h2 id="brands-title">Compre por marca</h2>
          <Link to="/marcas">
            Todas as marcas <ArrowRight size={16} />
          </Link>
        </div>
        <div className="store-brand-links">
          {brands.map((brand) => (
            <Link
              key={brand}
              to={`/catalogo?marca=${encodeURIComponent(brand)}`}
            >
              {brand}
              <ArrowUpRight size={14} />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
