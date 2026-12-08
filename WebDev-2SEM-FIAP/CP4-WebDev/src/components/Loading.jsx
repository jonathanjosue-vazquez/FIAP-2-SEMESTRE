import "./Loading.css";

// REQUISITO DO CP: Loading Spinner
// Exibido enquanto os produtos estão sendo buscados (fetch) ou enquanto
// o checkout está processando (async/await).
export default function Loading({ label = "Carregando..." }) {
  return (
    <div className="loading-wrapper" role="status" aria-live="polite">
      <div className="loading-spinner" />
      <p className="loading-label">{label}</p>
    </div>
  );
}
