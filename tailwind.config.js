/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    screens: {
      'xs': '0px',
      'sm': '390px',
      'md': '640px',
      'lg': '768px',
      'xl': '1024px',
      '2xl': '1280px',
      '3xl': '1440px',
      'uw': '1920px',
    },
    extend: {
      colors: {
        background: {
          DEFAULT: '#0B0E14',
          subtle: '#0F141E',
          card: '#141B26',
          hover: '#1B2433',
        },
        trade: {
          green: '#10B981',
          greenBg: 'rgba(16, 185, 129, 0.12)',
          red: '#EF4444',
          redBg: 'rgba(239, 68, 68, 0.12)',
          accent: '#3B82F6',
          accentBg: 'rgba(59, 130, 246, 0.12)',
          gold: '#F59E0B',
          muted: '#8E9BAE',
          border: '#1E293B',
          borderLight: '#334155',
        }
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Menlo', 'Consolas', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'xs': '2px',
        'sm': '4px',
        'terminal': '2px',
        'terminal-card': '4px',
      },
      boxShadow: {
        'terminal-hairline': '0 0 0 1px rgba(30, 41, 59, 1)',
      }
    },
  },
  plugins: [],
}
