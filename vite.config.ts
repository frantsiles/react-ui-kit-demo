import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Rutas relativas: funciona en GitHub Pages (/react-ui-kit-demo/) y en local.
  // La navegación usa el hash (#/panel), así que no hace falta un 404.html.
  base: './',
  plugins: [react(), tailwindcss()],
});
