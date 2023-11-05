/** @type {import('tailwindcss').Config} */

module.exports = {
  content: [
    "./app/*.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    colors: {
      primary: "#178a65",
      secondary: "#bab4a6",
      light: "#fdfaf1",
      contrast: "#eed053",
      active: "#17f1ac",
      inactive: "#b1f5df",
      background: "#178a65",
      strava: "#fc4c02",
    },
  },
  plugins: [],
};
