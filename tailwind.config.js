/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark-green': '#102820',
        'hunter-green': '#4C6444',
        'khaki': '#CABA9C',
        'raw-umber': '#8A6240',
        'cafe-noir': '#4D2D18',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

