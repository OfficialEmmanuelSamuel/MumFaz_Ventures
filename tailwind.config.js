/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f3faf6',
          500: '#0d9f63',
          700: '#0a7a4b',
          900: '#171b26',
        },
      },
      boxShadow: {
        soft: '0 10px 30px rgba(16,24,40,0.08)',
      },
    },
  },
  plugins: [],
};
