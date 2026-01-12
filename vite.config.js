import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // CSP compatible output
        inlineDynamicImports: false,
      },
    },
  },
  esbuild: {
    // Disable eval-like transformations
    minify: false,
  },
})
