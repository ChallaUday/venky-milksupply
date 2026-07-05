/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Redefine standard colors to achieve the luxury Royal Pine & Milky Cream organic theme
        blue: {
          50: '#F4F8F6',   // Softest mint-cream
          100: '#E4EDE9',  // Pale sage-mint
          200: '#C3D9D0',  // Light sage
          300: '#A1C3B7',
          400: '#679B89',
          500: '#115E4C',  // Medium pine green
          600: '#0B4335',  // Luxe deep pine green (primary brand color)
          700: '#063025',  // Rich forest green
          800: '#032018',  // Deep forest
          900: '#01100C',  // Darkest pine
        },
        indigo: {
          50: '#FDFBF7',   // Creamy warm ivory (luxurious milk cream)
          100: '#F9F3E6',  // Warm clay cream
          200: '#F2E2C9',  // Warm butter
          500: '#D97706',  // Honey saffron gold
          600: '#B45309',  // Deep saffron gold
          700: '#78350F',  // Roasted clay
          800: '#451A03',
          900: '#2A0D02',
        },
        slate: {
          50: '#FAF8F5',   // Creamy milk white background
          100: '#F3ECE3',  // Soft linen white
          200: '#E6DDD0',  // Soft sand
          300: '#D4C6B3',
          400: '#AFA08B',
          500: '#8C7C6B',  // Earthy clay gray
          600: '#6B5D4E',
          700: '#4F4336',  // Roasted coffee bean
          800: '#382E25',  // Warm charcoal
          900: '#221B15',  // Dark espresso
        },
        dark: {
          bg: '#171412',
          card: 'rgba(34, 27, 21, 0.7)',
          border: 'rgba(255, 255, 255, 0.05)',
          hover: 'rgba(255, 255, 255, 0.1)',
          text: '#FAF6F0',
          muted: '#AFA08B'
        }
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(11, 67, 53, 0.1)',
        'glow-blue': '0 0 15px rgba(11, 67, 53, 0.3)',
        'glow-green': '0 0 15px rgba(22, 163, 74, 0.3)'
      },
      backdropBlur: {
        'xs': '2px',
      }
    },
  },
  plugins: [],
}
