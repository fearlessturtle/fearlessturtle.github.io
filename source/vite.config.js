import { defineConfig } from 'vite';
// Relative addresses, so the site works at any address, also in a subfolder.
export default defineConfig({ base: './', build: { chunkSizeWarningLimit: 1200 } });
