/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        srios: {
          red: '#C0392B',
          darkred: '#8B0000',
          lightred: '#E74C3C',
          maroon: '#5C0A0A',
          bg: '#F5E6E6',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Libre Baskerville"', 'serif'],
        sans: ['Lato', '"Source Sans Pro"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
