import { useCart } from "../context/CartContext";
import "./Header.css";

export default function Header() {
  const { totalItems, setIsCartOpen } = useCart();

  return (
    <header className="header">
      <div className="container header-inner">
        <div className="header-brand">
          <span className="header-logo">
            <i className="fa-solid fa-leaf" />
          </span>
          <div>
            <h1 className="header-title">EcoTrend</h1>
            <p className="header-tagline">Vida sustentável, todo dia</p>
          </div>
        </div>

        <button
          className="btn btn-primary header-cart-btn"
          onClick={() => setIsCartOpen(true)}
          aria-label="Abrir carrinho de compras"
        >
          <i className="fa-solid fa-basket-shopping" />
          <span>Carrinho</span>
          {totalItems > 0 && <span className="header-cart-badge">{totalItems}</span>}
        </button>
      </div>
    </header>
  );
}
