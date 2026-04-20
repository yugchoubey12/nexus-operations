/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],

  // THIS LINE is what makes dark: utilities work globally
  // When <html class="dark">, all dark:bg-* dark:text-* etc. activate
  darkMode: 'class',

  theme: {
    extend: {
      fontFamily: {
        display: ['Rajdhani', 'sans-serif'],
        body: ['DM Sans', 'system-ui'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'orb1': 'orb1 10s ease-in-out infinite',
        'orb2': 'orb2 13s ease-in-out infinite',
      },
      keyframes: {
        orb1: { '0%,100%': { transform: 'translate(0,0)' }, '50%': { transform: 'translate(40px,-30px)' } },
        orb2: { '0%,100%': { transform: 'translate(0,0)' }, '50%': { transform: 'translate(-35px,25px)' } },
      },
    },
  },
  plugins: [],
}