/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Geist Sans"', 'sans-serif'],
        display: ['"Cormorant Garamond"', 'serif'],
        mono: ['"Geist Mono"', 'monospace'],
      },
      colors: {
        furniture: {
          bg: '#F5F0E8',
          text: '#3D2B1F',
          ochre: '#D4A017',
          walnut: '#2C1810',
        }
      }
    },
  },
  plugins: [],
}
