import { createContext, useContext, useMemo, useState, useEffect } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

// =============================================================================
// CartContext
// -----------------------------------------------------------------------------
// REQUISITO DO CP: Carrinho de Compras Dinâmico + localStorage
// Centraliza toda a lógica do carrinho em um único lugar, para que qualquer
// componente (Header, ProductCard, Cart, Checkout) possa ler e alterar o
// carrinho sem precisar passar props manualmente por vários níveis.
// =============================================================================

const CART_STORAGE_KEY = "ecotrend_cart";
const CartContext = createContext(null);

export function CartProvider({ children }) {
  // O carrinho é carregado do localStorage assim que o app inicia,
  // e salvo automaticamente sempre que ele muda (dentro do hook).
  const [cartItems, setCartItems] = useLocalStorage(CART_STORAGE_KEY, []);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Adiciona um produto ao carrinho. Se ele já existir, apenas soma 1 na quantidade.
  function addToCart(product) {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  }

  function removeFromCart(productId) {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
  }

  function updateQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  }

  function clearCart() {
    setCartItems([]);
  }

  // useMemo evita recalcular esses valores em toda renderização,
  // apenas quando o conteúdo do carrinho realmente muda.
  const totalItems = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const totalPrice = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );

  const value = {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalItems,
    totalPrice,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart precisa ser usado dentro de um <CartProvider>");
  }
  return context;
}
