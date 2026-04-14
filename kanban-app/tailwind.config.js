/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#0f0f0f',
          'bg-secondary': '#1a1a1a',
          'bg-tertiary': '#262626',
          border: '#333333',
        },
        light: {
          bg: '#fafafa',
          'bg-secondary': '#ffffff',
          'bg-tertiary': '#f5f5f5',
          border: '#e5e5e5',
        },
        accent: {
          primary: '#10b981',
          secondary: '#3b82f6',
        },
        priority: {
          high: '#ef4444',
          medium: '#f59e0b',
          low: '#22c55e',
        },
        drag: '#7c3aed',
      },
      fontFamily: {
        heading: ['Outfit', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 8px rgba(0, 0, 0, 0.3)',
        'card-hover': '0 4px 16px rgba(0, 0, 0, 0.4)',
        'card-drag': '0 8px 24px rgba(124, 58, 237, 0.4)',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(124, 58, 237, 0.3)' },
          '50%': { boxShadow: '0 0 30px rgba(124, 58, 237, 0.5)' },
        },
      },
    },
  },
  plugins: [],
}