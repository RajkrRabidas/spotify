/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#090B10',
        panel: '#11151F',
        panelSoft: '#161B27',
        borderSoft: '#20283A',
        accent: '#22c55e',
        accentSoft: '#16a34a',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(34,197,94,0.15), 0 8px 30px rgba(0,0,0,0.35)',
      },
    },
  },
  plugins: [],
}
