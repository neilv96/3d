/** @type {import('tailwindcss').Config} */
import colors from 'tailwindcss/colors';


module.exports = {
	content: [
		"./src/**/*.{html,ts}",
	],
	theme  : {
		fontFamily: {
			mono  : 'mono',
			neo   : 'neo',
			jersey: 'jersey',
			teko  : 'teko'
		},

		extend    : {
			fontSize   : {
				'3xs': '0.5rem',
				'2xs': '0.65rem',
			},
			colors: {
				themeGrey       : {
					100: '#292929',
					200: '#1f1f1f',
					300: '#141414'
				},
				themeLightPurple: {
					100: '#8085ee',
					200: '#424595'
				},

				themeColor01: {
					100: '#263d42'
				},
				themeColor02: {
					100: '#ccdbdc'
				},
				themeColor03: colors.zinc,
				green       : colors.lime,
				red         : colors.red,

				brandPurple: 'rgb(114, 19, 234)',
				brandPink  : 'rgb(253, 52, 156)',
				themeBlack : '#0a0a0a'
			}
		},
	},
	plugins: [],
}

