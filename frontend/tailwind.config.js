/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      colors: {
        paper: "#FBFAF6",
        ink: {
          DEFAULT: "#1C2B33",
          soft: "#4A5A62",
          faint: "#8A989E",
        },
        moss: {
          DEFAULT: "#2E5E4E",
          deep: "#1F4438",
          wash: "#E8F0EC",
        },
        clay: "#B4552D",
        line: "#E3E0D6",
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};