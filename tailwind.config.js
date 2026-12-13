module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      colors: {
        cozyYellow: '#FFF6CC',
        cozyYellowDark: '#F7E79C',
        espresso: '#4E2F1E',
        espressoDeep: '#361F13',
        caramel: '#B6783C',
        caramelLight: '#E8C9A3',
        cream: '#FAF5EE',
        linen: '#F4EDE2'
      },
      fontFamily: {
        display: ['ui-rounded', 'Trebuchet MS', 'sans-serif'],
        serif: ['Georgia', 'serif'],
        sans: ['Avenir Next', 'Trebuchet MS', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        cozy: '0 12px 32px -10px rgba(78, 47, 30, 0.14)',
        'cozy-lg': '0 22px 45px -15px rgba(78, 47, 30, 0.22)'
      }
    }
  }
};
