import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom', // vitest exécute les tests dans NodeJs
    setupFiles: './src/setUpTests.js' // fichier exécuté avant chaque test
  }
})
