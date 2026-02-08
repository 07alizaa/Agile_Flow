/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#FEF9F3',
          100: '#FCEDD8',
          200: '#FFD464',
          300: '#FFBF87',
          400: '#FF5E5E',
          500: '#E23C64',
          600: '#B0183D',
          700: '#8B1230',
          800: '#6D0E26',
          900: '#4A0A1A',
        },
        coral: '#FF5E5E',
        sunset: '#FFD464',
        rose: '#E23C64',
        burgundy: '#B0183D',
        cream: '#FCEDD8',
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-coral': 'linear-gradient(135deg, #FFD464 0%, #FF5E5E 50%, #E23C64 100%)',
        'gradient-soft': 'linear-gradient(135deg, #FCEDD8 0%, #FFD464 100%)',
      }
    },
  },
  plugins: [],
}
