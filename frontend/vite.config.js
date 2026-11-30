import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5129', // Pas aan naar jouw API-poort
        changeOrigin: true,
        secure: false,
      },
    },
  },
})