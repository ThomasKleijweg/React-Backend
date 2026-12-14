import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/Project': {
        target: 'http://localhost:5165',
        changeOrigin: true,
      },
      '/Blog': {
        target: 'http://localhost:5165',
        changeOrigin: true,
      },
      '/Account': {
        target: 'http://localhost:5165',
        changeOrigin: true,
      },
    },
  },
})
