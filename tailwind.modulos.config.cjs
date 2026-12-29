/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./public/modulos/iching-jung.html"],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: "#0A0C10",
          light: "#11151C",
          card: "#131820",
        },
        gold: {
          DEFAULT: "#D4AF37",
          light: "#F1D478",
          dark: "#9E7E1E",
        },
        jade: {
          DEFAULT: "#1E5E52",
          light: "#2D8A78",
          dark: "#123A33",
        },
      },
      fontFamily: {
        serif: ["Cinzel", "Playfair Display", "serif"],
        display: ["Playfair Display", "serif"],
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
