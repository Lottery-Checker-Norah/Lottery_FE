/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fef5f2',
          100: '#fde8e0',
          200: '#fbd6c7',
          300: '#f7b8a0',
          400: '#f29178',
          500: '#e97a5f',
          600: '#d85e3f',
          700: '#c04830',
          800: '#a0412e',
          900: '#7d3a2b',
        },
      },
    },
  },
  plugins: [],
}