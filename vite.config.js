import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Base path for GitHub Pages project site (karambinning.github.io/fish-app/).
// Use './' for relative asset paths so it also works from any subfolder / static host.
// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [react()],
})
