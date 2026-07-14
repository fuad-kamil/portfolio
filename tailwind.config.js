/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
        jakarta: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      colors: {
        // Slate & zinc theme palettes
        dark: {
          bg: '#09090b',
          card: 'rgba(18, 18, 22, 0.65)',
          border: 'rgba(255, 255, 255, 0.08)',
          text: '#f4f4f5',
          muted: '#a1a1aa'
        },
        light: {
          bg: '#fafafa',
          card: 'rgba(255, 255, 255, 0.75)',
          border: 'rgba(0, 0, 0, 0.06)',
          text: '#09090b',
          muted: '#71717a'
        },
        emerald: {
          500: '#10b981',
          600: '#059669',
          glow: 'rgba(16, 24, 129, 0.15)',
        }
      },
      animation: {
        'blob-float': 'blob-float 10s infinite alternate ease-in-out',
        'pulse-ring': 'pulse-ring 1.5s infinite cubic-bezier(0.4, 0, 0.6, 1)',
        'fade-in-up': 'fade-in-up 0.5s ease-out forwards',
        'spin-slow': 'spin 12s linear infinite',
      },
      keyframes: {
        'blob-float': {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.95)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.95)', opacity: '1', boxShadow: '0 0 0 0 rgba(16, 185, 129, 0.7)' },
          '70%': { transform: 'scale(1.2)', opacity: '0', boxShadow: '0 0 0 6px rgba(16, 185, 129, 0)' },
          '100%': { transform: 'scale(0.95)', opacity: '0', boxShadow: '0 0 0 0 rgba(16, 185, 129, 0)' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(15px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
