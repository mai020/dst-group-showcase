import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        barclub: resolve(__dirname, 'barclub/index.html'),
        company: resolve(__dirname, 'company-services/index.html'),
        hotel: resolve(__dirname, 'hotel-restaurant/index.html')
      }
    }
  }
})
