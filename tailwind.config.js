/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          'green-dark': '#064e40',
          'green': '#0b5e4c',
          'green-light': '#157361',
          'gold': '#d4b26f',
          'gold-dark': '#b59352',
          'gold-light': '#ecd5a6',
        }
      },
      fontFamily: {
        heading: ['Outfit', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
