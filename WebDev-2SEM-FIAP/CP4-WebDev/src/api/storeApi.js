// =============================================================================
// storeApi.js
// -----------------------------------------------------------------------------
// Este arquivo concentra as chamadas "de rede" da aplicação.
//
// REQUISITO DO CP: Fetch + Fake API + JSON
// Em vez de depender de um serviço externo (JSON Server / JSONPlaceholder),
// que pode ficar instável ou indisponível depois do deploy em produção
// (Vercel/GitHub Pages), criamos uma "Fake API" local: os produtos ficam em
// um arquivo JSON estático (public/data/products.json) e usamos fetch()
// para buscá-los, exatamente como faríamos com uma API real.
// Um pequeno atraso artificial (delay) é somado à resposta para simular
// uma requisição de rede de verdade e permitir demonstrar o loading spinner.
// =============================================================================

const PRODUCTS_URL = `${import.meta.env.BASE_URL}data/products.json`;

/**
 * Pequeno helper que "transforma" um tempo de espera em uma Promise.
 * Usado para simular latência de rede em todas as chamadas da Fake API.
 */
function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * REQUISITO: Fetch + Promise + async/await
 * Busca a lista de produtos do arquivo JSON usando fetch().
 * Trata erros de rede e de JSON inválido.
 */
export async function fetchProducts() {
  // delay simulado, para o spinner de carregamento ficar visível
  await wait(700);

  let response;
  try {
    response = await fetch(PRODUCTS_URL);
  } catch (networkError) {
    // erro de rede (ex: sem internet)
    throw new Error(
      "Não foi possível conectar para carregar os produtos. Verifique sua conexão e tente novamente."
    );
  }

  if (!response.ok) {
    throw new Error(`Erro ao carregar produtos (status ${response.status}).`);
  }

  try {
    const data = await response.json();
    if (!Array.isArray(data) || data.length === 0) {
      throw new Error("Lista de produtos vazia ou em formato inesperado.");
    }
    return data;
  } catch (parseError) {
    // JSON inválido / corrompido
    throw new Error("Os dados dos produtos vieram em um formato inválido.");
  }
}

/**
 * REQUISITO: Promise + async/await (Checkout simulado)
 * Simula o processo de finalizar a compra em 3 etapas:
 *   1) validação dos dados do carrinho
 *   2) processamento do pagamento (simulado)
 *   3) confirmação do pedido
 *
 * Cada etapa é uma Promise encadeada com async/await, exatamente para deixar
 * claro no código onde essas duas features do CP estão sendo usadas.
 *
 * onStep: callback opcional chamado a cada etapa, para atualizar a UI
 *         (ex: "Validando dados...", "Processando pagamento...").
 */
export async function processCheckout(cartItems, onStep) {
  if (!cartItems || cartItems.length === 0) {
    // Promise rejeitada propositalmente: carrinho vazio não pode ser finalizado
    return Promise.reject(new Error("Seu carrinho está vazio."));
  }

  // Etapa 1: validação dos dados
  onStep?.("Validando dados do pedido...");
  await wait(700);
  const hasInvalidItem = cartItems.some(
    (item) => !item.id || !item.quantity || item.quantity <= 0
  );
  if (hasInvalidItem) {
    throw new Error("Existem itens inválidos no carrinho. Revise e tente novamente.");
  }

  // Etapa 2: processamento (simulado)
  onStep?.("Processando pagamento...");
  await wait(1000);

  // Simula uma pequena chance de falha no processamento, para demonstrar
  // o tratamento de erro assíncrono de forma realista.
  const paymentFailed = Math.random() < 0.08;
  if (paymentFailed) {
    throw new Error(
      "Não foi possível processar o pagamento no momento. Tente novamente."
    );
  }

  // Etapa 3: confirmação do pedido
  onStep?.("Confirmando pedido...");
  await wait(700);

  const orderNumber = `ECO-${Date.now().toString().slice(-6)}`;
  return {
    success: true,
    orderNumber,
    message: `Pedido ${orderNumber} confirmado com sucesso!`,
  };
}
