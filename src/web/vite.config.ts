import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],

  // Server options for local development & internal proxying
  server: {
    allowedHosts: ['.internal.jabaridash.com'],
    host: true,
  },

  build: {
    outDir: 'build',
    emptyOutDir: true,
  },
});