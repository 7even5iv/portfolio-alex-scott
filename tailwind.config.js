/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',  // ou 'media' si tu préfères auto via OS
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#3b82f6',   // blue-500
          dark: '#2563eb',      // blue-600
          light: '#60a5fa',     // blue-400
        },
        neutral: {
          dark: '#0f172a',      // fond principal dark
          darker: '#111827',
          light: '#f3f4f6',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],  // très clean pour tech
      },
    },
  },
  plugins: [],
}