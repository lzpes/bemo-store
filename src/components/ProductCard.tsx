import { ArrowUpRight, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import type { Product } from "../data/catalog";
import { useCart } from "../features/cart";
export const money = (n: number) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
export function ProductVisual({
  product,
  large = false,
}: {
  product: Product;
  large?: boolean;
}) {
  return (
    <div
      className={`product-visual ${large ? "large" : ""}`}
      style={
        {
          "--product-accent":
            product.brand === "Babaria"
              ? "#e0c5ed"
              : product.brand === "BlanX"
                ? "#bed9ed"
                : product.brand === "Farmona"
                  ? "#dde9b7"
                  : "#e0ddd5",
        } as React.CSSProperties
      }
    >
      {product.image ? (
        <img
          src={product.image}
          alt={`Embalagem original de ${product.name}`}
          loading="lazy"
          width="400"
          height="480"
        />
      ) : (
        <div className="photo-pending">
          <span className="pending-brand">{product.brand}</span>
          <span className="pending-line" />
          <span>
            Fotografia oficial
            <br />
            em preparação
          </span>
          <small>PRODUTO REAL · IMAGEM PENDENTE</small>
        </div>
      )}
    </div>
  );
}
export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  return (
    <article className="product-card">
      <Link
        to={`/produto/${product.id}`}
        className="product-image-link"
        aria-label={`Ver ${product.name}`}
      >
        <ProductVisual product={product} />
        <ArrowUpRight className="image-arrow" size={20} />
      </Link>
      <div className="product-meta">
        <span>{product.brand}</span>
        <span>{product.country}</span>
      </div>
      <h3>
        <Link to={`/produto/${product.id}`}>{product.name}</Link>
      </h3>
      <div className="product-bottom">
        <div>
          <strong>{money(product.price)}</strong>
          <small>Preço estimado</small>
        </div>
        <button
          className="add-button"
          onClick={() => add(product.id)}
          aria-label={`Adicionar ${product.name} à sacola`}
        >
          <Plus size={19} />
        </button>
      </div>
    </article>
  );
}
