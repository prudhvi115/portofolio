/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cyber-bg': '#0b1120',
        'cyber-bg-sec': '#0f172a',
        'neon-cyan': '#3b82f6',
        'neon-purple': '#6366f1',
        'neon-pink': '#60a5fa',
        'text-primary': '#f8fafc',
        'text-secondary': '#94a3b8',
      },
      fontFamily: {
        jakarta: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        rajdhani: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
