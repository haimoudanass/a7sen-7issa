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
          50: '#EDFAFA',
          100: '#D5F5F5',
          200: '#A8E8E8',
          300: '#6DD4D4',
          400: '#2FB8B8',
          500: '#0F9494',
          600: '#0B7A7A',
          700: '#096262',
          800: '#074D4D',
          900: '#053838',
        },
        gold: {
          50: '#FEF9EC',
          100: '#FDF0CF',
          200: '#F9DE9A',
          300: '#F4C85C',
          400: '#E8B020',
          500: '#D49A0A',
          600: '#B07D08',
          700: '#8C6206',
        },
        ink: {
          DEFAULT: '#141414',
          muted: '#5A5A5A',
          faint: '#8C8C8C',
        },
        surface: {
          DEFAULT: '#F7F5F0',
          card: '#FFFFFF',
          raised: '#FEFDFB',
        },
        line: '#E8E4DB',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(20,20,20,0.06), 0 4px 16px rgba(20,20,20,0.04)',
        'card-hover': '0 4px 12px rgba(20,20,20,0.08), 0 12px 32px rgba(15,148,148,0.08)',
        nav: '0 1px 0 rgba(232,228,219,0.9)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.25rem',
      },
      animation: {
        'fade-up': 'fadeUp 0.5s ease-out forwards',
        'fade-in': 'fadeIn 0.4s ease-out forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
