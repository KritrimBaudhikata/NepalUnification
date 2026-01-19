/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        parchment: '#f2ede4',
        ink: '#2b1f1c',
        gold: '#c5a059',
        wood: '#3e2723',
        'map-bg': '#c1b9a9',
      },
      fontFamily: {
        'cinzel': ['Cinzel', 'serif'],
        'spectral': ['Spectral', 'serif'],
        'mukta': ['Mukta', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
