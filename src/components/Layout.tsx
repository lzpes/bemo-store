import { useEffect, useRef, useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowUpRight,
  Menu,
  Search,
  ShoppingBag,
  UserRound,
  X,
} from "lucide-react";
import { brands } from "../data/catalog";
import { useCart } from "../features/cart";
const navigation = [
  ["/catalogo", "Todos os produtos"],
  ["/categorias", "Encontre seu cuidado"],
  ["/marcas", "Nossas marcas"],
  ["/novidades", "Novidades"],
  ["/ofertas", "Ofertas"],
  ["/sobre", "Conheça a Bemo"],
  ["/atendimento", "Atendimento"],
];
export default function Layout() {
  const { count, notice, storageError } = useCart();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
    document.title = `${location.pathname === "/" ? "Bemo" : navigation.find((v) => v[0] === location.pathname)?.[1] || "Bemo"} — Seu autocuidado em outro nível.`;
  }, [location.pathname]);
  useEffect(() => {
    if (open) {
      dialog.current?.showModal();
      document.body.style.overflow = "hidden";
    } else {
      dialog.current?.close();
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);
  function close() {
    setOpen(false);
    trigger.current?.focus();
  }
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <div className="announcement">
        <span>De lá de fora. Para o seu dia a dia.</span>
        <span>LOJA DEMONSTRATIVA · COMPRAS DESATIVADAS</span>
      </div>
      <header className="header">
        <div className="header-main">
          <button
            ref={trigger}
            className="icon-button menu-trigger"
            onClick={() => setOpen(true)}
            aria-label="Abrir menu"
            aria-expanded={open}
          >
            <Menu />
            <span>Menu</span>
          </button>
          <Link className="logo" to="/" aria-label="Bemo — início">
            <span>b</span>
            <span className="logo-reveal">emo.</span>
          </Link>
          <form
            className="search"
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              navigate(`/pesquisa?q=${encodeURIComponent(query.trim())}`);
            }}
          >
            <Search size={19} />
            <input
              aria-label="Pesquisar produtos"
              placeholder="O que sua rotina precisa?"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button aria-label="Buscar" type="submit">
              <ArrowUpRight size={19} />
            </button>
          </form>
          <Link to="/conta" aria-label="Minha conta" className="header-action">
            <UserRound size={21} />
            <span>Minha conta</span>
          </Link>
          <Link
            to="/sacola"
            aria-label={`Sacola, ${count} itens`}
            className="header-action"
          >
            <ShoppingBag size={21} />
            <span>Sacola</span>
            <b className="bag-count">{count}</b>
          </Link>
        </div>
        <nav className="quick-nav" aria-label="Navegação rápida">
          <Link to="/catalogo">Explore o catálogo</Link>
          <Link to="/catalogo?necessidade=Mau%20odor%20corporal">
            Corpo & frescor
          </Link>
          <Link to="/catalogo?necessidade=Oleosidade%20e%20limpeza%20facial">
            Cuidados com a pele
          </Link>
          <Link to="/catalogo?necessidade=Dentes%20amarelados">
            Sorriso em dia
          </Link>
          <Link to="/marcas">
            Marcas pelo mundo <ArrowUpRight size={13} />
          </Link>
        </nav>
      </header>
      <dialog
        ref={dialog}
        className="menu-dialog"
        aria-label="Menu de navegação"
        onCancel={close}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="menu-panel">
          <div className="menu-top">
            <span className="wordmark">bemo.</span>
            <button
              className="icon-button"
              onClick={close}
              aria-label="Fechar menu"
            >
              <X />
            </button>
          </div>
          <p className="eyebrow">SEU PRÓXIMO CUIDADO COMEÇA AQUI</p>
          <nav>
            {navigation.map(([path, label]) => (
              <Link onClick={close} key={path} to={path}>
                {label}
                <ArrowUpRight size={20} />
              </Link>
            ))}
          </nav>
          <div className="menu-bottom">
            Autocuidado internacional.
            <br />
            Com os pés na sua rotina.
          </div>
        </div>
      </dialog>
      <main id="conteudo" tabIndex={-1}>
        <Outlet />
      </main>
      <footer>
        <div className="footer-top">
          <div>
            <Link to="/" className="wordmark">
              bemo.
            </Link>
            <p>
              Seu autocuidado
              <br />
              em outro nível.
            </p>
          </div>
          <div>
            <h2>Marcas pelo mundo</h2>
            <div className="footer-brands">
              {brands.map((b) => (
                <Link key={b} to={`/catalogo?marca=${encodeURIComponent(b)}`}>
                  {b}
                  <ArrowUpRight size={14} />
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h2>Vamos conversar</h2>
            <Link to="/atendimento">Atendimento</Link>
            <Link to="/sobre">Sobre a Bemo</Link>
            <Link to="/politicas">Políticas demonstrativas</Link>
            <Link to="/conta">Minha conta</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Bemo · Protótipo brasileiro</span>
          <p>
            Sem vendas, pagamentos ou coleta de dados pessoais. Marcas e preços
            em validação.
          </p>
          <span>Feito para cuidar.</span>
        </div>
      </footer>
      <div className={`toast ${notice ? "visible" : ""}`} role="status">
        {notice}
      </div>
      {storageError && (
        <div role="alert" className="storage-alert">
          O navegador não permitiu salvar sua sacola. Ela permanece disponível
          nesta sessão.
        </div>
      )}
    </>
  );
}
