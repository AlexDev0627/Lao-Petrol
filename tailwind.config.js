/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0B192C',
          light: '#1E3A5F',
        },
        accent: '#F97316',
        background: '#FFFFFF',
        surface: '#F3F4F6',
        text: {
          primary: '#111827',
          secondary: '#4B5563',
        },
      },
      fontFamily: {
        heading: ['"Mona Sans Variable"', '"Mona Sans Fallback"', 'sans-serif'],
        body: ['"Mona Sans Variable"', '"Mona Sans Fallback"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}