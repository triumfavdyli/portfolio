/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0a0a0b',
          900: '#101012',
          850: '#161619',
          800: '#1d1d21',
          700: '#2a2a30',
          600: '#3a3a42',
          500: '#55555f',
          400: '#8b8b96',
          300: '#b9b9c2',
          200: '#dcdce1',
          100: '#f4f4f5',
        },
        accent: {
          DEFAULT: '#e8ff78',
          dim: '#d4eb5e',
          muted: '#aabf4b',
        },
        error: '#ff7a6b',
        success: '#7ce8a4',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'display-xl': [
          'clamp(3rem, 9vw, 7.5rem)',
          { lineHeight: '0.98', letterSpacing: '-0.03em', fontWeight: '600' },
        ],
        'display-lg': [
          'clamp(2.25rem, 5.5vw, 4.25rem)',
          { lineHeight: '1.05', letterSpacing: '-0.025em', fontWeight: '600' },
        ],
        'display-md': [
          'clamp(1.75rem, 3.5vw, 2.75rem)',
          { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '600' },
        ],
      },
      animation: {
        'pulse-dot': 'pulse-dot 2.4s ease-in-out infinite',
        marquee: 'marquee 32s linear infinite',
      },
      keyframes: {
        'pulse-dot': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.45', transform: 'scale(0.82)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
