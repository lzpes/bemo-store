import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowUpRight, Plus } from "lucide-react";
import { products } from "../data/catalog";
import { ProductVisual, money } from "../components/ProductCard";
import ProductCard from "../components/ProductCard";
import { useCart } from "../features/cart";
import { NotFound } from "./Utility";
export default function Product() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const { add } = useCart();
  const [active, setActive] = useState(0);
  if (!product) return <NotFound />;
  const photos = product.images.length
    ? product.images
    : product.image
      ? [product.image]
      : [];
  return (
    <div className="section page">
      <div className="breadcrumb">
        <Link to="/">Início</Link>
        <span>/</span>
        <Link to="/catalogo">Catálogo</Link>
        <span>/</span>
        <span>{product.brand}</span>
      </div>
      <div className="product-detail">
        <div className="gallery">
          {photos.length ? (
            <div className="product-visual large">
              <img
                src={photos[active] || photos[0]}
                alt={`${product.name} — fotografia ${active + 1}`}
                width="600"
                height="650"
              />
            </div>
          ) : (
            <ProductVisual large product={product} />
          )}
          <div className="thumbnails">
            {photos.map((src, i) => (
              <button
                key={src}
                className={i === active ? "selected" : ""}
                onClick={() => setActive(i)}
                aria-label={`Ver fotografia ${i + 1}`}
                aria-pressed={i === active}
              >
                <img src={src} alt="" width="70" height="80" />
              </button>
            ))}
          </div>
          <p className="collection-note">
            {photos.length
              ? "Fotografias da embalagem original."
              : "Fotografia oficial pendente de autorização de uso."}
          </p>
        </div>
        <div className="product-info">
          <Link
            className="eyebrow"
            to={`/catalogo?marca=${encodeURIComponent(product.brand)}`}
          >
            {product.brand} <ArrowUpRight size={14} />
          </Link>
          <h1>{product.name}</h1>
          <p className="origin">Origem da marca: {product.country}</p>
          <p>{product.description}</p>
          <div className="detail-price">
            <strong>{money(product.price)}</strong>
            <span>Preço estimado · sem venda ativa</span>
          </div>
          <button className="button dark full" onClick={() => add(product.id)}>
            Adicionar à sacola demonstrativa <Plus size={20} />
          </button>
          <p className="demo-note">
            Explore a experiência. Nenhum pedido, pagamento ou reserva será
            realizado.
          </p>
          <div className="product-accordions">
            <details open>
              <summary>O que você precisa saber</summary>
              <ul>
                {product.benefits.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </details>
            <details>
              <summary>Como usar</summary>
              <p>{product.usage}</p>
            </details>
            <details>
              <summary>Informações do produto</summary>
              <p>{product.details}</p>
              <a href={product.source} target="_blank" rel="noreferrer">
                Consultar fonte oficial <ArrowUpRight size={14} />
              </a>
            </details>
          </div>
        </div>
      </div>
      <div className="section-heading related-heading">
        <div>
          <p className="eyebrow">OUTROS CUIDADOS PARA DESCOBRIR</p>
          <h2>Complete sua rotina.</h2>
        </div>
      </div>
      <div className="product-grid home-grid">
        {products
          .filter((p) => p.id !== product.id)
          .slice(0, 4)
          .map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
      </div>
    </div>
  );
}
