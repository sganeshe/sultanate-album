/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        'void': '#000000',
        'concrete': '#888888',
        'blood': '#ff0000', 
      },
      fontFamily: {
        'heading': ['"Pirata One"', 'cursive'],
        'body': ['"Special Elite"', 'monospace'],
      },
      animation: {
        'marquee-smooth': 'scroll 80s linear infinite',
      },
      keyframes: {
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' }, 
        }
      }
    },
  },
  plugins: [],
}