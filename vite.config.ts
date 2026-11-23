import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Served from https://krishna00021.github.io/JavaLabWork/ on GitHub Pages
  base: process.env.GITHUB_PAGES ? '/JavaLabWork/' : '/',
  plugins: [react(), tailwindcss()],
})
