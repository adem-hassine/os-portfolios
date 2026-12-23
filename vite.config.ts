import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import UnoCSS from 'unocss/vite';
import { defineConfig } from 'vite';
import compression from 'vite-plugin-compression';
import { resolveMetadata } from './src/config/metadata';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
let metadata: Record<string, string> = {};

// https://vite.dev/config/
export default defineConfig({
  server: {
    port: 4000,
    strictPort: false,
  },
  plugins: [
    {
      name: 'portfolio-metadata',
      configResolved(config) {
        metadata = resolveMetadata(config.env);
      },
      transformIndexHtml: {
        order: 'pre',
        handler(html) {
          return html.replace(/%(VITE_[A-Z_]+)%/g, (placeholder, key: string) => {
            const value = metadata[key];
            return value === undefined
              ? placeholder
              : value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
          });
        },
      },
    },
    react(),
    tailwindcss(),
    UnoCSS(),
    compression({ algorithm: 'gzip', ext: '.gz', threshold: 1024 }),
    compression({ algorithm: 'brotliCompress', ext: '.br', threshold: 1024 }),
  ],
  css: {
    postcss: {},
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@shared-config': path.resolve(__dirname, './shared-config'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router', 'react-router-dom'],
          animation: ['framer-motion', 'react-rnd'],
          i18n: ['i18next', 'react-i18next'],
          markdown: ['react-markdown', 'remark-gfm'],
          query: ['@tanstack/react-query'],
        },
      },
    },
    chunkSizeWarningLimit: 600,
  },
});
