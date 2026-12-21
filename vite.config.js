import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // The user site is served directly at https://pheonixlione.github.io/.
  base: '/',
  plugins: [react(), tailwindcss()],
})
