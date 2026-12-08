import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base: "./" garante que os arquivos gerados usem caminhos relativos.
// Isso faz o build funcionar tanto na raiz de um domínio (Vercel)
// quanto em um subcaminho de projeto (GitHub Pages, ex: /meu-repo/).
export default defineConfig({
  plugins: [react()],
  base: "./",
});
