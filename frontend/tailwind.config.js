/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#6c5ce7',
        dark: '#0b0b12',
        accent: '#8e44ad'
      }
    }
  },
  plugins: []
}
