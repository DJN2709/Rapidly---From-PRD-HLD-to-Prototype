/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e6f7ff',
          100: '#b3e5ff',
          200: '#80d4ff',
          300: '#5dade2',
          400: '#5DADE2',
          500: '#4A9BCF',
          600: '#3A88B8',
          700: '#2A75A1',
          800: '#1A628A',
          900: '#0A4F73',
        },
        cyan: {
          400: '#7FC3EC',
          500: '#5DADE2',
          600: '#4A9BCF',
        },
        teal: {
          400: '#4DD4AC',
          500: '#3BB896',
          600: '#329C80',
        },
        purple: {
          400: '#A599F0',
          500: '#8B7BE8',
          600: '#6B5BD0',
        },
        coral: {
          400: '#FF8A96',
          500: '#FF6B7A',
          600: '#E55565',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

