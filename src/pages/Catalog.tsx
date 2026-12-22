import { useSearchParams, Link, useLocation } from "react-router-dom";
import { Search, X } from "lucide-react";
import { useState } from "react";
import { products, brands, needs } from "../data/catalog";
import ProductCard from "../components/ProductCard";
export const normalized = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ł/g, "l")
    .toLowerCase();
export default function Catalog() {
  const [params, setParams] = useSearchParams();
  const location = useLocation();
  const q = params.get("q") || "";
  const brand = params.get("marca") || "";
  const need = params.get("necessidade") || "";
  const price = params.get("ate") || "";
  const order = params.get("ordem") || "";
  const [filterOpen, setFilterOpen] = useState(false);
  function set(key: string, value: string) {
    // Read the committed URL so rapid consecutive filter changes cannot
    // restore a previous selection during a router transition.
    const next = new URLSearchParams(window.location.search);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next);
  }
  const results = products
    .filter(
      (p) =>
        (!brand || p.brand === brand) &&
        (!need || p.need.includes(need)) &&
        (!price || p.price <= Number(price)) &&
        normalized(
          [p.name, p.brand, p.country, p.description, ...p.need].join(" "),
        ).includes(normalized(q)),
    )
    .sort((a, b) =>
      order === "menor"
        ? a.price - b.price
        : order === "maior"
          ? b.price - a.price
          : order === "nome"
            ? a.name.localeCompare(b.name)
            : 0,
    );
  const title =
    location.pathname === "/novidades"
      ? "Novas descobertas."
      : location.pathname === "/ofertas"
        ? "Bons cuidados. Preços claros."
        : location.pathname === "/pesquisa"
          ? "Vamos encontrar seu cuidado."
          : brand || need || "Um mundo de cuidados.";
  return (
    <div className="page section">
      <div className="breadcrumb">
        <Link to="/">Início</Link>
        <span>/</span>
        <span>Catálogo</span>
      </div>
      <div className="page-intro">
        <p className="eyebrow">AUTOCUIDADO QUE ATRAVESSA FRONTEIRAS</p>
        <h1>{title}</h1>
        <p>
          {location.pathname === "/ofertas"
            ? "Ainda não há promoções ativas. Explore os preços estimados do primeiro catálogo."
            : location.pathname === "/novidades"
              ? "Conheça os produtos candidatos ao nosso catálogo de estreia."
              : "Encontre novas possibilidades para o cuidado de todos os dias."}
        </p>
      </div>
      <form className="catalog-search" onSubmit={(e) => e.preventDefault()}>
        <Search size={20} />
        <input
          aria-label="Pesquisar no catálogo"
          value={q}
          onChange={(e) => set("q", e.target.value)}
          placeholder="Pesquise por produto, marca ou necessidade"
        />
        {q && (
          <button
            type="button"
            onClick={() => set("q", "")}
            aria-label="Limpar pesquisa"
          >
            <X size={18} />
          </button>
        )}
      </form>
      <div className="catalog-toolbar">
        <span>
          {results.length} {results.length === 1 ? "produto" : "produtos"}
        </span>
        <button
          className="mobile-filter"
          onClick={() => setFilterOpen(!filterOpen)}
          aria-expanded={filterOpen}
        >
          Filtros {filterOpen ? "−" : "+"}
        </button>
        <label>
          Ordenar por{" "}
          <select value={order} onChange={(e) => set("ordem", e.target.value)}>
            <option value="">Destaques</option>
            <option value="menor">Menor preço</option>
            <option value="maior">Maior preço</option>
            <option value="nome">Nome A–Z</option>
          </select>
        </label>
      </div>
      <div className="catalog-layout">
        <aside
          className={`filters ${filterOpen ? "filters-open" : ""}`}
          aria-label="Filtros do catálogo"
        >
          <h2>Encontre seu cuidado</h2>
          <fieldset>
            <legend>Necessidade</legend>
            <label>
              <input
                type="radio"
                name="need"
                checked={!need}
                onChange={() => set("necessidade", "")}
              />
              Todas
            </label>
            {needs.map((n) => (
              <label key={n}>
                <input
                  name="need"
                  type="radio"
                  checked={need === n}
                  onChange={() => set("necessidade", n)}
                />
                {n}
              </label>
            ))}
          </fieldset>
          <fieldset>
            <legend>Marca</legend>
            <label>
              <input
                name="brand"
                type="radio"
                checked={!brand}
                onChange={() => set("marca", "")}
              />
              Todas as marcas
            </label>
            {brands.map((b) => (
              <label key={b}>
                <input
                  name="brand"
                  type="radio"
                  checked={brand === b}
                  onChange={() => set("marca", b)}
                />
                {b}
              </label>
            ))}
          </fieldset>
          <fieldset>
            <legend>Preço estimado</legend>
            <select
              aria-label="Filtrar por preço máximo"
              value={price}
              onChange={(e) => set("ate", e.target.value)}
            >
              <option value="">Todos os preços</option>
              <option value="40">Até R$ 40</option>
              <option value="50">Até R$ 50</option>
              <option value="70">Até R$ 70</option>
              <option value="100">Até R$ 100</option>
            </select>
          </fieldset>
          <button className="text-link" onClick={() => setParams({})}>
            Limpar todos os filtros <X size={16} />
          </button>
        </aside>
        <div>
          <div className="active-filters">
            {[brand, need, price ? `Até R$ ${price}` : ""]
              .filter(Boolean)
              .map((v) => (
                <span key={v}>{v}</span>
              ))}
          </div>
          {results.length ? (
            <div className="product-grid catalog-grid">
              {results.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p className="eyebrow">NOVAS POSSIBILIDADES ESTÃO A CAMINHO</p>
              <h2>Nenhum produto por aqui, ainda.</h2>
              <p>
                Esta necessidade pode não ter produtos no catálogo inicial.
                <br />
                Experimente outra busca ou limpe os filtros.
              </p>
              <button className="button dark" onClick={() => setParams({})}>
                Ver todos os produtos
              </button>
            </div>
          )}
          <p className="collection-note">
            Preços estimados. Nenhum produto disponível para venda nesta
            demonstração.
          </p>
        </div>
      </div>
    </div>
  );
}
