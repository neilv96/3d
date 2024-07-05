import { Injectable }         from '@angular/core';
import tinyColor              from 'tinycolor2';
import resolveConfig          from 'tailwindcss/resolveConfig';
// @ts-ignore
import * as tailwindConfig         from '../../../../../tailwind.config.js';
import { CustomColorMapIntf } from '../components/ui-tag/ui-tag.component';




export type TwShadeType =
		| 50
		| 100
		| 200
		| 300
		| 400
		| 500
		| 600
		| 700
		| 800
		| 900
		| 950

export type TwColorType =
		| 'white'
		| 'transparent'
		| 'themeGray'
		| 'themeBase'
		| 'themeAccent'

export type TwDataColorType =
		| 'dvGreen'
		| 'dvBlue'
		| 'dvPurple'
		| 'dvMauve'
		| 'dvPink'
		| 'dvPeach'

export type TwRagType =
		| 'rag0'
		| 'rag1'
		| 'rag2'
		| 'rag3'

export type TwDriftScoreType =
		| 'drift0'
		| 'drift1'
		| 'drift2'
		| 'drift3'
		| 'drift4'

export type TwColorUnionType =
		| TwColorType
		| TwRagType
		| TwDriftScoreType
		| TwDataColorType

export const tailwind = resolveConfig(tailwindConfig);

@Injectable({
	            providedIn: 'root'
            })
export class UiThemeService {

	constructor() { }

	getColorCode(code: TwColorUnionType, tint?: TwShadeType, a = 1): string {

		const c = tailwind.theme.colors[code];

		return tinyColor(typeof c === 'string' ? c : c[tint || 600])
				.setAlpha(a)
				.toRgbString();
	};

	setTextColors = (c: string): CustomColorMapIntf => ({
		base: c,
		dark: tinyColor(c).darken().toHexString(),
		text: tinyColor.mostReadable(c, [ tinyColor(c).darken(40), tinyColor(c).lighten(40) ]).toHexString()
	});
}
