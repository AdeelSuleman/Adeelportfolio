import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  resolve: {
    dedupe: ["react", "react-dom"], // ✅ VERY IMPORTANT
  },
  build: {
    cssCodeSplit: false,
    minify: "terser",
    sourcemap: true,
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
        pure_funcs: ["console.log", "console.info"],
      },
      mangle: true,
    },
    rollupOptions: {
      output: {
        manualChunks(id) {
          // 🟢 THREE & HEAVY LIBS (SAFE)
          if (id.includes("node_modules/three")) return "three-vendor";
          if (id.includes("node_modules/@react-three")) return "three-fiber";
          if (id.includes("node_modules/postprocessing")) return "three-postprocessing";
          if (id.includes("node_modules/gsap")) return "gsap-vendor";
          if (id.includes("node_modules/react-icons")) return "icons";
          if (id.includes("node_modules/react-vertical-timeline")) return "timeline";
          if (id.includes("node_modules/@emailjs")) return "emailjs";

          // 🟡 APP LEVEL CHUNKS (OK)
          if (id.includes("/Pages/")) return "pages";
          if (id.includes("/Layout/")) return "layout";
          if (id.includes("/Components/")) return "components";
          if (id.includes("/Canvas/")) return "3d-components";
        },
      },
    },
  },
});
