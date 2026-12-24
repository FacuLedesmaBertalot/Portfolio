import { fileURLToPath, URL } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { prerender } from './plugins/prerender.ts';

const alias = { '@': fileURLToPath(new URL('./src', import.meta.url)) };

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), prerender(alias)],
  resolve: { alias },
});
