/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.{js,ts,tsx}', './components/**/*.{js,ts,tsx}', './src/**/*.{js,ts,tsx}'],

  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        // Samsung One UI Dark Theme Colors
        background: '#000000',
        card: '#171719',
        muted: '#9A999E',
        income: '#1CCEB6',
        expense: '#BA274A',
        accent: '#0381FE',
      },
      fontFamily: {
        'sms-regular': ['SamsungSharpSans-Regular'],
        'sms-medium': ['SamsungSharpSans-Medium'],
        'sms-bold': ['SamsungSharpSans-Bold'],
      },
      borderRadius: {
        '3xl': '24px',
        '4xl': '30px',
      },
    },
  },
  plugins: [],
};
