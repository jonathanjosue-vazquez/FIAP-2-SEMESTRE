import { useState } from "react";
import { useCart } from "../context/CartContext";
import CartItem from "./CartItem";
import Checkout from "./Checkout";
import "./Cart.css";

function formatPrice(value) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// REQUISITO DO CP: Carrinho de Compras Dinâmico (sidebar)
// Fica escondido fora da tela (via CSS) e "desliza" para dentro quando
// isCartOpen (do CartContext) é verdadeiro. Nenhum recarregamento de página
// acontece ao abrir/fechar ou alterar o carrinho.
export default function Cart() {
  const { cartItems, isCartOpen, setIsCartOpen, totalItems, totalPrice } = useCart();
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  function handleClose() {
    setIsCartOpen(false);
    setIsCheckoutOpen(false);
  }

  return (
    <>
      {isCartOpen && <div className="cart-overlay" onClick={handleClose} />}

      <aside className={`cart-sidebar ${isCartOpen ? "cart-sidebar-open" : ""}`}>
        <div className="cart-header">
          <h2>
            <i className="fa-solid fa-basket-shopping" /> Seu carrinho
          </h2>
          <button className="btn-icon" onClick={handleClose} aria-label="Fechar carrinho">
            <i className="fa-solid fa-xmark" />
          </button>
        </div>

        {isCheckoutOpen ? (
          <Checkout onBack={() => setIsCheckoutOpen(false)} onClose={handleClose} />
        ) : (
          <>
            <div className="cart-body">
              {cartItems.length === 0 ? (
                <div className="cart-empty">
                  <i className="fa-solid fa-leaf" />
                  <p>Seu carrinho está vazio.</p>
                  <span>Adicione produtos sustentáveis para começar!</span>
                </div>
              ) : (
                cartItems.map((item) => <CartItem key={item.id} item={item} />)
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="cart-footer">
                <div className="cart-footer-row">
                  <span>Itens</span>
                  <span>{totalItems}</span>
                </div>
                <div className="cart-footer-row cart-footer-total">
                  <span>Total</span>
                  <span>{formatPrice(totalPrice)}</span>
                </div>
                <button
                  className="btn btn-accent cart-checkout-btn"
                  onClick={() => setIsCheckoutOpen(true)}
                >
                  Finalizar compra <i className="fa-solid fa-arrow-right" />
                </button>
              </div>
            )}
          </>
        )}
      </aside>
    </>
  );
}
