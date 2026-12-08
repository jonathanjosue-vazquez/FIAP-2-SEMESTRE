import { useCart } from "../context/CartContext";
import "./ProductCard.css";

function formatPrice(value) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className="product-card">
      <div className="product-card-image-wrap">
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className="product-card-category">{product.category}</span>
      </div>

      <div className="product-card-body">
        <h3 className="product-card-name">{product.name}</h3>
        <p className="product-card-description">{product.description}</p>
      </div>

      <div className="product-card-footer">
        <span className="product-card-price">{formatPrice(product.price)}</span>
        <button
          className="btn btn-primary"
          onClick={() => addToCart(product)}
          aria-label={`Adicionar ${product.name} ao carrinho`}
        >
          <i className="fa-solid fa-cart-plus" /> Adicionar
        </button>
      </div>
    </article>
  );
}
