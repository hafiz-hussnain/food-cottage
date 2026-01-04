/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cottage: {
          cream: '#FFF8F0',
          sand: '#F5E6D3',
          beige: '#E8D5B7',
          tan: '#D4B896',
          brown: '#A67C52',
          green: {
            50: '#F0F7F4',
            100: '#D9EFE5',
            200: '#B3DFCB',
            300: '#8CCFB1',
            400: '#66BF97',
            500: '#2D5F3F',
            600: '#244C32',
            700: '#1B3926',
            800: '#132619',
            900: '#0A130D',
          },
          orange: {
            50: '#FFF4ED',
            100: '#FFE4D1',
            200: '#FFC9A3',
            300: '#FFAD75',
            400: '#FF9247',
            500: '#E67E22',
            600: '#CC6C1E',
            700: '#B35A1A',
            800: '#994816',
            900: '#803C12',
          },
        },
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
      },
    },
  },
  plugins: [],
};
