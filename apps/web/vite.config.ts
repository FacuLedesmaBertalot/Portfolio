import { fileURLToPath, URL } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';
import { preloadFonts } from './plugins/preloadFonts.ts';
import { prerender } from './plugins/prerender.ts';

const alias = { '@': fileURLToPath(new URL('./src', import.meta.url)) };

const mainFonts = ['bricolage-grotesque-latin-wght', 'instrument-sans-latin-wght'];

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), preloadFonts(mainFonts), prerender(alias)],
  resolve: { alias },
  test: { environment: 'jsdom', setupFiles: './src/test/setup.ts' },
});
