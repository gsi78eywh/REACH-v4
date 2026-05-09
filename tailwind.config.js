/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0d59f2",
        "primary-dark": "#0a46c0",
        secondary: "#fbbf24",
        background: {
          light: "#f5f6f8",
          dark: "#101622",
        },
        gold: "#fbbf24",
        "gold-dark": "#d97706",
      },
      fontFamily: {
        display: ["Public Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
}