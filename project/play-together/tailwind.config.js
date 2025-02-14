/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts,scss}', './node_modules/flowbite/**/*.js'],
  darkMode: 'selector',
  theme: {
    extend: {
      colors: {
        fuchsia: {
          960: '#260A2B',
          970: '#200824',
        },
        purple: {
          960: '#330657',
        },
      },
      backgroundImage: {
        'button-pattern': "url('../img/buttons-background.jpg')",
        'gradient-tertiary':
          'linear-gradient(90deg, rgba(58, 180, 109, 1) 0%, rgba(29, 237, 253, 1) 50%, rgba(252, 69, 128, 1) 100%)',
        'gradient-primary':
          'linear-gradient(90deg, rgba(195, 34, 137, 1) 0%, rgba(172, 93, 255, 1) 100%)',
        'gradient-secondary':
          'linear-gradient(90deg, rgba(34, 195, 142, 1) 0%, rgba(45, 98, 253, 1) 100%)',
        'hover-gradient-tertiary':
          'linear-gradient(90deg, rgba(252, 69, 128, 1) 0%, rgba(29, 237, 253, 1) 50%, rgba(58, 180, 109, 1)  100%)',
        'hover-gradient-primary':
          'linear-gradient(90deg, rgba(172, 93, 255, 1) 0%, rgba(195, 34, 137, 1) 100%)',
        'hover-gradient-secondary':
          'linear-gradient(90deg, rgba(45, 98, 253, 1) 0%, rgba(34, 195, 142, 1) 100%)',
      },
    },
  },
  plugins: [require('flowbite/plugin')],
};
