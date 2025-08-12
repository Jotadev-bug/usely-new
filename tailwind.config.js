module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        'usely-black': '#000000',
        'usely-green': '#00FF00',
        'usely-green-soft': '#4ADE80',
        'usely-green-softer': '#22C55E',
        'usely-white': '#FFFFFF',
        'gray': {
          700: '#374151',
          800: '#1F2937',
          900: '#111827'
        },
        'light': {
          bg: '#FFFFFF',
          surface: '#F8FAFC',
          card: '#F1F5F9',
          border: '#E2E8F0',
          text: '#1E293B',
          'text-secondary': '#64748B'
        },
        'dark': {
          bg: '#000000',
          surface: '#111827',
          card: '#1F2937',
          border: '#374151',
          text: '#FFFFFF',
          'text-secondary': '#9CA3AF'
        }
      },
    },
  },
  plugins: [],
}
