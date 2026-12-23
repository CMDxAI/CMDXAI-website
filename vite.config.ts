import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
  plugins: [react()],
  build: {
    rollupOptions: {
      // Static multi-page site: every page is its own entry.
      input: [
        'index',
        'features',
        'open-source',
        'why-cmdx',
        'download',
        'about',
        'privacy',
        'terms',
      ].map((p) => path.resolve(__dirname, `${p}.html`)),
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
});
