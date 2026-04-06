/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary dark surfaces — #1D1C1C base
        charcoal: {
          DEFAULT: '#1D1C1C',
          800: '#252424',
          700: '#2E2D2D',
          600: '#3A3939',
        },
        // Primary action red — #E2293F
        terracotta: {
          DEFAULT: '#E2293F',
          light: '#F04455',
          dark: '#C21E32',
        },
        // Light text / surface tones
        cream: {
          DEFAULT: '#F8F8F8',
          dark: '#E0E0E0',
          muted: '#9CA3AF',
        },
        // Accent green — success, online, fresh
        'brand-green': {
          DEFAULT: '#41C485',
          light: '#56D49A',
          dark: '#32A86E',
        },
        // Accent gold — ratings, premium details
        'brand-gold': {
          DEFAULT: '#F3B404',
          light: '#F7C93A',
          dark: '#D49A00',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
        serif: ['Poppins', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.7s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'floatAnim 4s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        floatAnim: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
}
