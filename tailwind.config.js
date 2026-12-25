/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        espresso: {
          50: '#f8f3f0',
          100: '#efe2db',
          200: '#dcc0b2',
          300: '#c69c87',
          400: '#a97a60',
          500: '#8a5e46',
          600: '#6f4a37',
          700: '#5a3c2e', // primary brand brown (from logo silhouette)
          800: '#432c22',
          900: '#301f19',
        },
        sand: {
          50: '#fbf8f4',
          100: '#f4ede2',
          200: '#e9dcc7', // wreath tan from logo
          300: '#d9c3a3',
          400: '#c6a97e',
          500: '#b3905d',
        },
        blush: {
          100: '#f6e9e6',
          200: '#eccfc9',
          300: '#dda89e',
        },
        cream: '#fdfaf6',
        ink: '#241a15',
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        sans: ['Jost', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.18em',
      },
      maxWidth: {
        '8xl': '1440px',
      },
    },
  },
  plugins: [],
}
