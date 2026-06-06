/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["*"],
  theme: {
    extend: {
      screens: {
        maxLarg : {'max' : '970px'},
        minLar : '971px',
        maxMid : {'max' : '650px'},
        maxSmall : {'max' : '400px'},
        minSmall : '400.1px',
        xlLarge : {'max' : '1450px'},
      },

      colors:{
        slaty : '#e7e7e7',
      },
    },
  },
  plugins: [],
}

