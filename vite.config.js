import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    cssCodeSplit: false,
    minify: 'terser',
    sourcemap: true, // ✅ Generate source maps for debugging
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
        pure_funcs: ['console.log', 'console.info'],
      },
      mangle: true,
    },
    rollupOptions: {
      output: {
        // ✅ Aggressive code splitting to reduce unused JS
        manualChunks(id) {
          // Vendor chunks - isolate heavy libs
          if (id.includes('node_modules/three')) {
            return 'three-vendor';
          }
          if (id.includes('node_modules/react-three')) {
            return 'three-fiber';
          }
          if (id.includes('node_modules/postprocessing')) {
            return 'three-postprocessing';
          }
          if (id.includes('node_modules/react')) {
            return 'react-vendor';
          }
          if (id.includes('node_modules/framer-motion')) {
            return 'framer-motion';
          }
          if (id.includes('node_modules/react-icons')) {
            return 'icons';
          }
          if (id.includes('node_modules/gsap')) {
            return 'gsap-vendor';
          }
          if (id.includes('node_modules/react-vertical-timeline')) {
            return 'timeline';
          }
          if (id.includes('node_modules/@emailjs')) {
            return 'emailjs';
          }
          // Component chunks
          if (id.includes('Canvas/')) {
            return '3d-components';
          }
          if (id.includes('Components/')) {
            return 'components';
          }
          if (id.includes('Layout/')) {
            return 'layout';
          }
          if (id.includes('Pages/')) {
            return 'pages';
          }
        },
      },
    },
  },
})