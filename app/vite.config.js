import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
export default defineConfig({
  // GitHub Pages serves the demo under /business-analyst-studio/ ; local dev and tests keep '/'.
  base: process.env.PAGES_BASE || '/',
  plugins: [react()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  // Two entries: the single journey (/) and the standalone atelier (/atelier/), DEC-025.
  build: { rollupOptions: { input: { main: fileURLToPath(new URL('./index.html', import.meta.url)), atelier: fileURLToPath(new URL('./atelier/index.html', import.meta.url)) } } },
  // The journey shows the BPMN images kept in ../docs/cas-sinistres (single source).
  server: { port: 5173, strictPort: true, fs: { allow: ['..'] } },
});
