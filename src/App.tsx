import { Component } from "react";
import type { ReactNode } from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import { CartProvider } from "./features/cart";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import Product from "./pages/Product";
import {
  Account,
  About,
  Bag,
  Brands,
  Categories,
  Checkout,
  NotFound,
  Policies,
  Support,
} from "./pages/Utility";
class ErrorBoundary extends Component<
  { children: ReactNode },
  { error: boolean }
> {
  state = { error: false };
  static getDerivedStateFromError() {
    return { error: true };
  }
  render() {
    return this.state.error ? (
      <div className="section page">
        <h1>Vamos tentar novamente?</h1>
        <p>Não foi possível carregar esta página.</p>
        <button
          className="button dark"
          onClick={() => window.location.reload()}
        >
          Recarregar página
        </button>
      </div>
    ) : (
      this.props.children
    );
  }
}
export default function App() {
  return (
    <ErrorBoundary>
      <CartProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            {["catalogo", "pesquisa", "novidades", "ofertas"].map((path) => (
              <Route key={path} path={path} element={<Catalog />} />
            ))}
            <Route path="produto/:id" element={<Product />} />
            <Route path="categorias" element={<Categories />} />
            <Route path="marcas" element={<Brands />} />
            <Route path="conta" element={<Account />} />
            <Route path="sacola" element={<Bag />} />
            <Route path="checkout" element={<Checkout />} />
            <Route path="sobre" element={<About />} />
            <Route path="atendimento" element={<Support />} />
            <Route path="politicas" element={<Policies />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </CartProvider>
    </ErrorBoundary>
  );
}
