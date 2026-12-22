import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import type { Product } from "../data/catalog";
import { useCart } from "../features/cart";
export const money = (n: number) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
export function ProductVisual({
  product,
  large = false,
  src = product.image,
  priority = false,
}: {
  product: Product;
  large?: boolean;
  src?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState<string>();
  return (
    <div className={`product-visual ${large ? "large" : ""}`}>
      {src && failed !== src ? (
        <img
          src={src}
          onError={() => setFailed(src)}
          decoding="async"
          sizes={
            large
              ? "(max-width: 760px) 90vw, 50vw"
              : "(max-width: 760px) 45vw, 25vw"
          }
          srcSet={`${src.replace(".webp", "-480.webp")} 480w, ${src} 960w`}
          alt={`Embalagem original de ${product.name}`}
          loading={priority ? "eager" : "lazy"}
          width="960"
          height="1100"
        />
      ) : (
        <div className="photo-pending">
          <span className="pending-brand">{product.brand}</span>
          <span className="pending-line" />
          <span>
            Fotografia
            <br />
            indisponível
          </span>
          <small>CONSULTE OS DETALHES DO PRODUTO</small>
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
        <Link to={`/produto/${product.id}`}>{product.displayName}</Link>
      </h3>
      <p className="product-size">{product.size}</p>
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
