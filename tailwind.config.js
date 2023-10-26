/** @type {import('tailwindcss').Config} */
module.exports = {
	content: [
		"./src/**/*.{html,ts}",
	],
  theme: {
    extend: {

		colors: {
			themeGrey: {
				100: '#292929',
				200: '#1F1F1F',
				300: '#141414'
			},
			themeLightPurple: {
				100: '#8085EE',
				200: '#424595'
			},
			brandPurple: 'rgb(114, 19, 234)',
			brandPink: 'rgb(253, 52, 156)',
		}
    },
  },
  plugins: [],
}

