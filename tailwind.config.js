/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Logo bronze-gold. Sampled from the wordmark, not a generic yellow.
        brand: {
          50: '#fbf6ee',
          100: '#f4e6cc',
          200: '#e6cb96',
          300: '#d4aa62',
          400: '#c48932',
          500: '#b07028',
          600: '#8f5a20',
          700: '#734818',
          800: '#553616',
          900: '#3a2410',
          950: '#241608',
        },
        // Champagne highlight from the lighter edge of the logo gradient.
        accent: {
          50: '#fffaf0',
          100: '#fbf0d4',
          200: '#f3e0b0',
          300: '#e8c56a',
          400: '#d4a24a',
          500: '#c48932',
          600: '#a56e24',
          700: '#855818',
          800: '#684414',
          900: '#4a3010',
          950: '#2c1c08',
        },
        // "AGENCY" silver from the logo.
        sage: {
          50: '#f6f6f6',
          100: '#ececec',
          200: '#d4d4d4',
          300: '#b0b0b0',
          400: '#8e8e8e',
          500: '#6e6e6e',
          600: '#555555',
          700: '#3f3f3f',
          800: '#2a2a2a',
          900: '#1a1a1a',
          950: '#0e0e0e',
        },
        surface: {
          50: '#f7f5f2',
          100: '#efece7',
          200: '#e3dfd8',
          300: '#cfc9bf',
          400: '#a39d94',
          500: '#78736b',
          600: '#5c574f',
          700: '#44403b',
          800: '#2c2926',
          900: '#1a1816',
          950: '#0e0d0c',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
