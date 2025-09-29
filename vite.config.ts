import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Default Vite config for React; no custom dev proxy needed
export default defineConfig({
  plugins: [react()],
})
