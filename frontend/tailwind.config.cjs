/**** Tailwind config for dark theme with neon green accents ****/
module.exports = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        neon: {
          green: '#00ff88',
        },
      },
      boxShadow: {
        neon: '0 0 10px #00ff8880, 0 0 20px #00ff8840',
      },
    },
  },
  plugins: [],
}
