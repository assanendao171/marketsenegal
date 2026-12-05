/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#F1F7F3',
          100: '#DCECE2',
          200: '#B8D9C5',
          300: '#88BEA0',
          400: '#569D78',
          500: '#357D5A',
          600: '#256346',
          700: '#1D4F38',
          800: '#173E2D',
          900: '#112E21',
          950: '#091B13',
        },
        leaf: {
          50: '#F3FAF1',
          100: '#E2F3DC',
          200: '#C5E7BA',
          300: '#9AD48B',
          400: '#67B854',
          500: '#459B34',
          600: '#337B26',
        },
        sun: {
          50: '#FFFBEB',
          100: '#FEF3C7',
          200: '#FDE68A',
          300: '#FCD34D',
          400: '#F5B027',
          500: '#E09214',
          600: '#C2740B',
        },
        ivory: {
          50: '#FFFFFF',
          100: '#FAFBF9',
          200: '#F3F6F2',
          300: '#E8EEE7',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 35px -10px rgba(17, 46, 33, 0.08)',
        elevated: '0 20px 50px -12px rgba(17, 46, 33, 0.14)',
      },
    },
  },
  plugins: [],
};
