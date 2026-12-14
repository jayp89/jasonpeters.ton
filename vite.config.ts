
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Temporary GitHub Pages project site (no custom DNS pointed at GitHub).
  base: '/jasonpeters.ton/',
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
