// vite.config.js
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom', // or 'happy-dom'
    exclude: ['**/e2e/**',
      '**/node_modules/**',
      '**/*.spec.ts',],
  },
})