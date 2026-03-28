/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
      colors: {
        goa: {
          dark: '#0a0a1a',
          deeper: '#0d0d24',
          card: '#111133',
          accent: '#ff6b35',
          neon: '#00f5d4',
          pink: '#f72585',
          purple: '#7209b7',
          gold: '#ffd60a',
          sunset: '#ff8c42',
        },
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(0, 245, 212, 0.3), 0 0 20px rgba(0, 245, 212, 0.1)' },
          '100%': { boxShadow: '0 0 20px rgba(0, 245, 212, 0.6), 0 0 60px rgba(0, 245, 212, 0.2)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
