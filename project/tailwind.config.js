/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      height: {
        'nav': '4rem'
      },
      colors: {
        primary: '#004A8D',
        secondary: '#F38F1D'
      },
      transitionDuration: {
        '300': '300ms'
      },
      padding: {
        'nav-desktop': '24px',
        'nav-mobile': '16px'
      },
      borderRadius: {
        'nav': '24px'
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms')
  ],
}