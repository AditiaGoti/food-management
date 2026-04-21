/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}', // ← pastikan path ini benar
  ],
  important: '#root', // ← tambahkan ini, paksa Tailwind menang di semua elemen
  theme: {
    extend: {},
  },
  plugins: [],
}