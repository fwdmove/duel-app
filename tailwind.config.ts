import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'red-team': '#FF3030',
        'red-glow': '#FF6060',
        'red-dark': '#1A0000',
        'blue-team': '#1E90FF',
        'blue-glow': '#60C0FF',
        'blue-dark': '#000A1A',
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { filter: 'brightness(1)' },
          '50%': { filter: 'brightness(1.5)' },
        },
        'float-up': {
          '0%': { transform: 'translateY(0)', opacity: '1' },
          '100%': { transform: 'translateY(-80px)', opacity: '0' },
        },
        'arena-flicker': {
          '0%, 94%, 100%': { opacity: '1' },
          '96%': { opacity: '0.82' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        'spin-reverse': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(-360deg)' },
        },
        'orbit': {
          from: { transform: 'rotate(0deg) translateX(40px) rotate(0deg)' },
          to: { transform: 'rotate(360deg) translateX(40px) rotate(-360deg)' },
        },
      },
      animation: {
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
        'float-up': 'float-up 1.5s ease-out forwards',
        'arena-flicker': 'arena-flicker 8s infinite',
        'spin-slow': 'spin-slow 6s linear infinite',
        'spin-reverse': 'spin-reverse 4s linear infinite',
        'orbit': 'orbit 3s linear infinite',
      },
      backgroundImage: {
        'arena-red': 'radial-gradient(ellipse at center, #1A0000 0%, #000000 70%)',
        'arena-blue': 'radial-gradient(ellipse at center, #000A1A 0%, #000000 70%)',
        'vs-gradient': 'linear-gradient(90deg, #3A0000 0%, #000000 50%, #00103A 100%)',
      },
      fontFamily: {
        orbitron: ['var(--font-orbitron)', 'sans-serif'],
        rajdhani: ['var(--font-rajdhani)', 'sans-serif'],
        cinzel: ['var(--font-cinzel)', 'serif'],
      },
    },
  },
  plugins: [],
}

export default config
