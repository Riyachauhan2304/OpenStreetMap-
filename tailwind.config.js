/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'glass-bg': 'rgba(17, 25, 40, 0.75)',
        'glass-border': 'rgba(255, 255, 255, 0.125)',
        primary: '#00f2fe',
        secondary: '#4facfe',
        danger: '#ff0f7b',
        success: '#00ff87',
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
