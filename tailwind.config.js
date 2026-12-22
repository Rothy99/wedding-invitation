/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#FDFCF7',
          100: '#FAF5E8',
          200: '#F5E7C4',
          300: '#EED496',
          400: '#E4BF62',
          500: '#D4AF37', // Royal Gold
          600: '#B88B22',
          700: '#946B13',
          800: '#75510C',
          900: '#523706',
        },
        primary: {
          50: '#FFF1F6',
          100: '#FFE0EC',
          200: '#FFC2DA',
          300: '#F994BC',
          400: '#F1619B',
          500: '#E23B7D', // Vibrant Wedding Rose Pink
          600: '#CA2567', // Deep Rose Pink
          700: '#B01B57', // Ceremonial Rose Pink
          800: '#9A164C', // Royal Rose Pink
          900: '#831843', // Deep Velvet Rose Pink
          950: '#640E33', // Rich Berry-Rose Pink
        },
        burgundy: {
          50: '#FFF1F6',
          100: '#FFE0EC',
          200: '#FFC2DA',
          300: '#F994BC',
          400: '#F1619B',
          500: '#E23B7D',
          600: '#CA2567',
          700: '#B01B57',
          800: '#9A164C', // Primary Wedding Rose Pink
          900: '#831843',
          950: '#640E33',
        },
        cream: {
          50: '#FFFBFD',
          100: '#FFF7FA',
          200: '#FDF0F5',
          300: '#F9E4EC',
          400: '#F3D4E0',
          500: '#E8BED0',
        }
      },
      fontFamily: {
        regular: ['"Kh Ang ToaThmor 3"', '"Kh Ang ToaThmor"', '"Kdam Thmor Pro"', '"Kantumruy Pro"', 'Battambang', 'sans-serif'],
        bold: ['"Kh Ang Moul Seda"', '"Kh Ang Moul"', 'Moul', '"Khmer OS Muol"', 'cursive', 'serif'],
        moul: ['"Kh Ang Moul Seda"', '"Kh Ang Moul"', 'Moul', '"Khmer OS Muol"', 'cursive', 'serif'],
        toathmor: ['"Kh Ang ToaThmor 3"', '"Kh Ang ToaThmor"', '"Kdam Thmor Pro"', '"Kantumruy Pro"', 'sans-serif'],
        kantumruy: ['"Kh Ang ToaThmor 3"', '"Kh Ang ToaThmor"', '"Kdam Thmor Pro"', '"Kantumruy Pro"', 'Battambang', 'sans-serif'],
        siemreap: ['Siemreap', 'sans-serif'],
        battambang: ['Battambang', 'sans-serif'],
      },
      animation: {
        'float': 'float 4s ease-in-out infinite',
        'float-delayed': 'float 4s ease-in-out 2s infinite',
        'pulse-glow': 'pulseGlow 2.5s ease-in-out infinite',
        'spin-slow': 'spin 14s linear infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.88', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.02)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
}
