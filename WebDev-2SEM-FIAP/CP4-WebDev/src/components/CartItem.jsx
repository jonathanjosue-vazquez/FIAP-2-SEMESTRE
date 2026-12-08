import { useCart } from "../context/CartContext";
import "./CartItem.css";

function formatPrice(value) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();
  const subtotal = item.price * item.quantity;

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} className="cart-item-image" />

      <div className="cart-item-info">
        <p className="cart-item-name">{item.name}</p>
        <p className="cart-item-price">{formatPrice(item.price)} / un.</p>

        <div className="cart-item-qty">
          <button
            className="btn-icon"
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
            aria-label="Diminuir quantidade"
          >
            <i className="fa-solid fa-minus" />
          </button>
          <span className="cart-item-qty-value">{item.quantity}</span>
          <button
            className="btn-icon"
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
            aria-label="Aumentar quantidade"
          >
            <i className="fa-solid fa-plus" />
          </button>
        </div>
      </div>

      <div className="cart-item-side">
        <span className="cart-item-subtotal">{formatPrice(subtotal)}</span>
        <button
          className="cart-item-remove"
          onClick={() => removeFromCart(item.id)}
          aria-label={`Remover ${item.name} do carrinho`}
        >
          <i className="fa-solid fa-trash" />
        </button>
      </div>
    </div>
  );
}
