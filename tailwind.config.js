export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#edfdf6',
          100: '#d4f9e8',
          200: '#acf2d5',
          300: '#76e7bb',
          400: '#54bd95',
          500: '#2da37a',
          600: '#208363',
          700: '#1c6951',
          800: '#1a5342',
          900: '#174437',
        },
      },
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        heading: ['"Syne"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
