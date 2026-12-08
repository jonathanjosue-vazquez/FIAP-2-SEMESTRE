import { useState, useEffect } from "react";

// =============================================================================
// REQUISITO DO CP: Storage (localStorage)
// -----------------------------------------------------------------------------
// Hook genérico que sincroniza um estado do React com o localStorage.
// Lê o valor salvo (se existir) na primeira renderização e grava novamente
// toda vez que o valor mudar — é assim que o carrinho continua disponível
// depois que o usuário fecha e reabre a página.
// =============================================================================
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = window.localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initialValue;
    } catch (error) {
      console.warn(`Não foi possível ler "${key}" do localStorage:`, error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn(`Não foi possível salvar "${key}" no localStorage:`, error);
    }
  }, [key, value]);

  return [value, setValue];
}
