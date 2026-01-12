/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  mode: "jit",
  theme: {
    extend: {
      colors: {
        primary: "#0C1117",
        secondary: "#aaa6c3",
        tertiary: "#151030",
        "black-100": "#100d25",
        "black-200": "#090325",
        "white-100": "#f3f3f3",
      },
      boxShadow: {
        card: "0px 35px 120px -15px #211e35",
      },
      screens: {
        xs: "320px",
        sm: "625px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
      },
      backgroundImage: {
        "hero-pattern": "url('/src/assets/preview (3).jpg')",
      },
      animation: {
    'spin-slow': 'spin 8s linear infinite',
    'spin-reverse-slow': 'spin-reverse 10s linear infinite',
    'spin-slower': 'spin 15s linear infinite',
  },
  keyframes: {
    'spin-reverse': {
      from: { transform: 'rotate(360deg)' },
      to: { transform: 'rotate(0deg)' },
    },
  },
    },
  },
  plugins: [],
}

