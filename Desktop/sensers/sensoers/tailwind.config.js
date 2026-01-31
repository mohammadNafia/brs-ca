/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: '#3b82f6',
        'dashboard-bg': '#1e2128',
        'card-bg': '#272c35',
        'risk-good': '#10b981',
        'risk-moderate': '#f59e0b',
        'risk-unhealthy-sensitive': '#f97316',
        'risk-unhealthy': '#ef4444',
        'risk-very-unhealthy': '#b91c1c',
        'risk-hazardous': '#7f1d1d',
      },
      borderRadius: {
        '3xl': '1.5rem',
        '4xl': '2rem',
        '5xl': '2.5rem',
      }
    },
  },
  plugins: [],
}
