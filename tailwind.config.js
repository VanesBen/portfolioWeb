/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-dark': '#1E1E1E',
        'brand-light': '#F8F9FA',
        'brand-primary': '#ABDBE6',
        'brand-secondary': '#72DDC3',
        'brand-accent': '#7888DE',
      }
    },
  },
  plugins: [],
}

