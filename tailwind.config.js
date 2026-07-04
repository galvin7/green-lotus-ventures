/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1B2421",
        teal: {
          DEFAULT: "#2B6B7F",
          dark: "#1E4E5C",
          light: "#E7F0F2",
        },
        gold: {
          DEFAULT: "#B8922F",
          light: "#F5EDDA",
        },
        forest: {
          DEFAULT: "#3D7A56",
          light: "#E6F0EA",
        },
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
