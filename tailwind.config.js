/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      keyframes: {
        blink: { '0%, 49%': { opacity: '1' }, '50%, 100%': { opacity: '0' } },
        flicker: { '0%, 100%': { opacity: '1' }, '92%': { opacity: '1' }, '93%': { opacity: '0.7' }, '94%': { opacity: '1' } },
      },
      animation: {
        blink: 'blink 1.1s step-end infinite',
        flicker: 'flicker 6s linear infinite',
      },
    },
  },
  plugins: [],
}
