import ProductCard from "./ProductCard";
import "./ProductList.css";

// REQUISITO DO CP: Manipulação do DOM / Renderização dinâmica
// A lista de produtos NUNCA é escrita manualmente no HTML: ela vem do JSON
// (carregado via fetch em App.jsx) e é renderizada aqui dinamicamente com
// .map(), reagindo aos filtros aplicados pelo usuário.
export default function ProductList({ products }) {
  if (products.length === 0) {
    return (
      <div className="product-list-empty">
        <i className="fa-solid fa-seedling" />
        <p>Nenhum produto encontrado com os filtros selecionados.</p>
      </div>
    );
  }

  return (
    <div className="product-list-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
