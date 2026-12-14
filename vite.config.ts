
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [
    react(),
  ],
  build: {
    outDir: 'dist',
    // Inline fonts/icons as data URIs so the docs/ GitHub Pages deploy
    // is self-contained text files with no external CDN dependency.
    assetsInlineLimit: 10000000,
  }
});
