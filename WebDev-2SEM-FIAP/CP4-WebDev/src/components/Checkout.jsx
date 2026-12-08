import { useState } from "react";
import { useCart } from "../context/CartContext";
import { processCheckout } from "../api/storeApi";
import Loading from "./Loading";
import "./Checkout.css";

function formatPrice(value) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// REQUISITO DO CP: Checkout simulado + Promise + async/await + Loading spinner
// Ao clicar em "Confirmar pedido":
//   1. validamos se o carrinho não está vazio (feito antes de chamar a API)
//   2. chamamos processCheckout(), que é uma Promise com 3 etapas assíncronas
//   3. exibimos o spinner enquanto a Promise está pendente
//   4. mostramos mensagem de sucesso (e limpamos o carrinho) ou de erro
export default function Checkout({ onBack, onClose }) {
  const { cartItems, totalPrice, clearCart } = useCart();
  const [status, setStatus] = useState("idle"); // idle | processing | success | error
  const [stepMessage, setStepMessage] = useState("");
  const [resultMessage, setResultMessage] = useState("");

  async function handleConfirm() {
    setStatus("processing");
    setResultMessage("");

    try {
      // await + Promise: aguardamos o resultado da simulação de checkout
      const result = await processCheckout(cartItems, (step) => setStepMessage(step));
      setStatus("success");
      setResultMessage(result.message);
      clearCart(); // limpa carrinho e localStorage é atualizado automaticamente
    } catch (error) {
      setStatus("error");
      setResultMessage(error.message);
    }
  }

  if (status === "processing") {
    return (
      <div className="checkout-panel">
        <Loading label={stepMessage || "Processando pedido..."} />
      </div>
    );
  }

  if (status === "success") {
    return (
      <div className="checkout-panel checkout-result">
        <i className="fa-solid fa-circle-check checkout-icon checkout-icon-success" />
        <h3>Pedido confirmado!</h3>
        <p>{resultMessage}</p>
        <button className="btn btn-primary" onClick={onClose}>
          Continuar comprando
        </button>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="checkout-panel checkout-result">
        <i className="fa-solid fa-circle-exclamation checkout-icon checkout-icon-error" />
        <h3>Algo deu errado</h3>
        <p>{resultMessage}</p>
        <div className="checkout-actions">
          <button className="btn btn-ghost" onClick={onBack}>
            Voltar ao carrinho
          </button>
          <button className="btn btn-primary" onClick={handleConfirm}>
            Tentar novamente
          </button>
        </div>
      </div>
    );
  }

  // status === "idle" -> resumo do pedido antes de confirmar
  return (
    <div className="checkout-panel">
      <button className="checkout-back" onClick={onBack}>
        <i className="fa-solid fa-arrow-left" /> Voltar ao carrinho
      </button>

      <h3>Resumo do pedido</h3>
      <ul className="checkout-summary-list">
        {cartItems.map((item) => (
          <li key={item.id}>
            <span>
              {item.quantity}x {item.name}
            </span>
            <span>{formatPrice(item.price * item.quantity)}</span>
          </li>
        ))}
      </ul>

      <div className="checkout-total">
        <span>Total</span>
        <span>{formatPrice(totalPrice)}</span>
      </div>

      <p className="checkout-note">
        <i className="fa-solid fa-circle-info" /> Este é um checkout simulado para fins
        acadêmicos. Nenhum pagamento real será processado.
      </p>

      <button className="btn btn-accent checkout-confirm-btn" onClick={handleConfirm}>
        Confirmar pedido
      </button>
    </div>
  );
}
