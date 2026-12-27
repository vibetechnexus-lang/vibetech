/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#a30927',
          dark: '#7f0619',
          light: '#be123c',
        },
        navy: {
          DEFAULT: '#000000',
          mid: '#0a0a0a',
          light: '#121212',
          card: 'hsla(0, 0%, 100%, 0.05)',
        },
        accentBlue: '#38beff',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
