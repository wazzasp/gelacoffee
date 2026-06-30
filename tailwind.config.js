/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'gelaco-cream': '#F3E6D4',
        'gelaco-brown': '#4A2C2A',
        'gelaco-obsidian': '#000000',
      },
    },
  },
  plugins: [],
}