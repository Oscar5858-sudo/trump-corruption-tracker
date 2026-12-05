import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves this project under /trump-corruption-tracker/
export default defineConfig({
  plugins: [react()],
  base: '/trump-corruption-tracker/',
})
