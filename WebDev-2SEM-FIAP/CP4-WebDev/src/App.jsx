import { useEffect, useMemo, useState } from "react";
import { CartProvider } from "./context/CartContext";
import { fetchProducts } from "./api/storeApi";
import Header from "./components/Header";
import Filters from "./components/Filters";
import ProductList from "./components/ProductList";
import Loading from "./components/Loading";
import Cart from "./components/Cart";

const DEFAULT_FILTERS = {
  category: "todas",
  minPrice: "",
  maxPrice: "",
  search: "",
};

export default function App() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | success | error
  const [errorMessage, setErrorMessage] = useState("");

  const [category, setCategory] = useState(DEFAULT_FILTERS.category);
  const [minPrice, setMinPrice] = useState(DEFAULT_FILTERS.minPrice);
  const [maxPrice, setMaxPrice] = useState(DEFAULT_FILTERS.maxPrice);
  const [search, setSearch] = useState(DEFAULT_FILTERS.search);

  // REQUISITO DO CP: Fetch + async/await + Loading Spinner
  // Ao montar o componente, buscamos os produtos da "Fake API" (arquivo JSON).
  useEffect(() => {
    let isMounted = true;

    async function loadProducts() {
      setStatus("loading");
      try {
        const data = await fetchProducts();
        if (isMounted) {
          setProducts(data);
          setStatus("success");
        }
      } catch (error) {
        if (isMounted) {
          setErrorMessage(error.message);
          setStatus("error");
        }
      }
    }

    loadProducts();
    return () => {
      isMounted = false;
    };
  }, []);

  const categories = useMemo(
    () => [...new Set(products.map((product) => product.category))],
    [products]
  );

  // REQUISITO DO CP: Filtragem de Produtos (sem recarregar a página)
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = category === "todas" || product.category === category;
      const matchesMin = minPrice === "" || product.price >= Number(minPrice);
      const matchesMax = maxPrice === "" || product.price <= Number(maxPrice);
      const matchesSearch =
        search.trim() === "" ||
        product.name.toLowerCase().includes(search.trim().toLowerCase());
      return matchesCategory && matchesMin && matchesMax && matchesSearch;
    });
  }, [products, category, minPrice, maxPrice, search]);

  function handleResetFilters() {
    setCategory(DEFAULT_FILTERS.category);
    setMinPrice(DEFAULT_FILTERS.minPrice);
    setMaxPrice(DEFAULT_FILTERS.maxPrice);
    setSearch(DEFAULT_FILTERS.search);
  }

  function handleRetry() {
    setStatus("loading");
    fetchProducts()
      .then((data) => {
        setProducts(data);
        setStatus("success");
      })
      .catch((error) => {
        setErrorMessage(error.message);
        setStatus("error");
      });
  }

  return (
    <CartProvider>
      <div className="app-shell">
        <Header />

        <main className="container app-main">
          <section className="hero">
            <h2>Produtos para um estilo de vida mais consciente</h2>
            <p>
              Roupas, beleza, casa e tecnologia com menor impacto ambiental — escolhidos
              para quem quer consumir melhor.
            </p>
          </section>

          {status === "loading" && <Loading label="Carregando produtos..." />}

          {status === "error" && (
            <div className="app-error">
              <i className="fa-solid fa-triangle-exclamation" />
              <p>{errorMessage}</p>
              <button className="btn btn-primary" onClick={handleRetry}>
                Tentar novamente
              </button>
            </div>
          )}

          {status === "success" && (
            <>
              <Filters
                categories={categories}
                selectedCategory={category}
                onCategoryChange={setCategory}
                minPrice={minPrice}
                maxPrice={maxPrice}
                onMinPriceChange={setMinPrice}
                onMaxPriceChange={setMaxPrice}
                searchTerm={search}
                onSearchChange={setSearch}
                onReset={handleResetFilters}
              />
              <ProductList products={filteredProducts} />
            </>
          )}
        </main>

        <footer className="app-footer">
          <div className="container">
            <p>© 2026 EcoTrend — Hello World</p>
          </div>
        </footer>

        <Cart />
      </div>
    </CartProvider>
  );
}
