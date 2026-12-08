import "./Filters.css";

// REQUISITO DO CP: Filtragem de Produtos
// Todos os filtros são controlados por estado do React (no componente pai,
// App.jsx). Isso significa que a lista de produtos é atualizada na hora,
// sem nenhum recarregamento de página.
export default function Filters({
  categories,
  selectedCategory,
  onCategoryChange,
  minPrice,
  maxPrice,
  onMinPriceChange,
  onMaxPriceChange,
  searchTerm,
  onSearchChange,
  onReset,
}) {
  return (
    <section className="filters" aria-label="Filtros de produtos">
      <div className="filters-field filters-search">
        <label htmlFor="search">
          <i className="fa-solid fa-magnifying-glass" /> Buscar
        </label>
        <input
          id="search"
          type="text"
          placeholder="Buscar produto..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="filters-field">
        <label htmlFor="category">Categoria</label>
        <select
          id="category"
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          <option value="todas">Todas as categorias</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className="filters-field">
        <label htmlFor="min-price">Preço mín. (R$)</label>
        <input
          id="min-price"
          type="number"
          min="0"
          placeholder="0"
          value={minPrice}
          onChange={(e) => onMinPriceChange(e.target.value)}
        />
      </div>

      <div className="filters-field">
        <label htmlFor="max-price">Preço máx. (R$)</label>
        <input
          id="max-price"
          type="number"
          min="0"
          placeholder="500"
          value={maxPrice}
          onChange={(e) => onMaxPriceChange(e.target.value)}
        />
      </div>

      <button className="btn btn-ghost filters-reset" onClick={onReset}>
        <i className="fa-solid fa-rotate-left" /> Limpar filtros
      </button>
    </section>
  );
}
