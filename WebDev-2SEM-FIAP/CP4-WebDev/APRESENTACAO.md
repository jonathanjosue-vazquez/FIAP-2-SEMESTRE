# Guia de apresentação — EcoTrend (Checkpoint 04)

## 1. Tabela de verificação de requisitos

| Requisito | Implementado? | Onde está no projeto |
|---|---|---|
| Manipulação do DOM | Sim | `ProductList.jsx` renderiza os cards dinamicamente com `.map()`; nada é escrito manualmente no HTML/JSX. |
| Carrinho de compras dinâmico | Sim | `CartContext.jsx` (lógica: adicionar, remover, alterar quantidade) + `Cart.jsx` / `CartItem.jsx` (sidebar visual, atualiza instantaneamente). |
| Filtros dinâmicos | Sim | `Filters.jsx` (categoria, preço mín./máx., busca) + `App.jsx` (`filteredProducts`, filtragem em tempo real via `useMemo`, sem recarregar a página). |
| localStorage | Sim | `hooks/useLocalStorage.js`, usado dentro de `CartContext.jsx` para persistir o carrinho (`ecotrend_cart`). |
| JSON | Sim | `public/data/products.json` — 16 produtos, 4 categorias. Nenhum produto é hardcoded no HTML. |
| Fetch | Sim | `api/storeApi.js`, função `fetchProducts()`, usa `fetch(PRODUCTS_URL)`. |
| Fake API | Sim | O próprio `storeApi.js` funciona como uma camada de API: arquivo JSON estático servido pelo próprio app + atraso simulado (`wait()`), para não depender de serviços externos instáveis em produção. |
| Promise | Sim | `processCheckout()` em `storeApi.js` retorna uma Promise (inclusive com `Promise.reject` explícito para carrinho vazio). |
| async/await | Sim | Usado em `fetchProducts()`, `processCheckout()` e no `useEffect` de `App.jsx` (`loadProducts`) e em `Checkout.jsx` (`handleConfirm`). |
| Loading spinner | Sim | `components/Loading.jsx`, exibido em `App.jsx` durante o fetch dos produtos e em `Checkout.jsx` durante o processamento do pedido. |
| Checkout | Sim | `Checkout.jsx` + `processCheckout()`: validação → processamento → confirmação, com telas de sucesso e erro. |
| Responsividade | Sim | CSS com `grid`/`flex` e media queries em `Filters.css`, `ProductList.css`, `Cart.css`, `Header.css`, `App.css` — testado para desktop, tablet e celular. |

## 2. Perguntas que o professor pode fazer

**Por que vocês usaram localStorage?**
Para o carrinho não "sumir" quando o usuário atualiza ou fecha a página. O `localStorage` guarda os dados no navegador do próprio usuário, então ao reabrir a página o carrinho é recarregado do jeito que estava.

**Por que vocês usaram JSON?**
Porque o requisito pede que os produtos não sejam escritos manualmente no HTML. Colocamos os produtos em um arquivo `.json` separado, que representa como uma API real devolveria os dados, e carregamos isso com `fetch`.

**Onde está o fetch?**
Em `src/api/storeApi.js`, na função `fetchProducts()`. Ela busca o arquivo `products.json` com `fetch(PRODUCTS_URL)` e trata erros de rede e de JSON inválido.

**Onde está a Promise?**
Em `storeApi.js`, a função `processCheckout()` é uma função assíncrona que devolve uma Promise (por ser `async`, e também usa `Promise.reject()` explicitamente quando o carrinho está vazio).

**Onde está o async/await?**
Em três lugares principais: `fetchProducts()` e `processCheckout()` (ambas em `storeApi.js`), e em `App.jsx`/`Checkout.jsx`, onde usamos `await` para esperar essas funções terminarem antes de atualizar a tela.

**Como funciona o carrinho?**
O estado do carrinho vive no `CartContext` (React Context + hook de `localStorage`). Quando o usuário clica em "Adicionar", chamamos `addToCart()`, que atualiza o estado; qualquer componente que usa `useCart()` (Header, Cart, CartItem) reage a essa mudança automaticamente, sem precisar recarregar nada.

**Como os filtros funcionam?**
`App.jsx` guarda os valores escolhidos (categoria, preço mínimo, preço máximo, busca) em `useState`. A lista exibida (`filteredProducts`) é recalculada com `useMemo` toda vez que um filtro muda, aplicando as condições sobre o array de produtos já carregado — não há nova requisição nem recarregamento de página.

**Como os produtos são carregados?**
Ao montar o componente `App`, um `useEffect` chama `fetchProducts()`. Enquanto a Promise está pendente, mostramos o spinner de loading; quando resolve, guardamos os produtos no estado e renderizamos a grade; se falhar, mostramos uma mensagem de erro com botão de "tentar novamente".

**Como o checkout funciona?**
Ao clicar em "Confirmar pedido", chamamos `processCheckout()`, que simula 3 etapas (validação, processamento, confirmação) usando `await` entre cada uma. Durante esse tempo mostramos o spinner; ao final, mostramos uma tela de sucesso (e limpamos o carrinho) ou uma tela de erro, dependendo do resultado da Promise.

**Por que a "Fake API" é só um arquivo JSON, e não um JSON Server de verdade?**
Porque o JSON Server precisa de um servidor rodando separadamente, o que quebraria a aplicação depois do deploy em ambientes estáticos como Vercel ou GitHub Pages. Servindo o JSON como um arquivo estático e buscando com `fetch()` (com um pequeno atraso simulado), conseguimos demonstrar o mesmo conceito de consumo de API sem depender de infraestrutura externa instável.
