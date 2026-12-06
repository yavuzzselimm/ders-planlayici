import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// react(): JSX dönüşümü ve hızlı yenileme (Fast Refresh)
// tailwindcss(): Tailwind v4'ün Vite eklentisi; ayrı bir tailwind.config.js gerekmez
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
