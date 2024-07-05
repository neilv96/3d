import { Component, Input }     from '@angular/core';
import { NgClass, NgStyle }     from '@angular/common';
// import { OblExplorerService }   from '../../../../sys/views/view-obl-explorer/utils/obl-explorer.service';
import tinyColor                from 'tinycolor2';
import { TwColorUnionType }     from '../../utils/ui-theme.service';
import { CardWrapperComponent } from '../card-wrapper/card-wrapper.component';




export interface CustomColorMapIntf {
	base: string;
	dark: string;
	text: string;
}

@Component({
	           selector   : 'app-ui-tag',
	           standalone : true,
	           imports    : [
		           CardWrapperComponent,
		           NgClass,
		           NgStyle
	           ],
	           templateUrl: './ui-tag.component.html',
	           styleUrl   : './ui-tag.component.scss'
           })
export class UiTagComponent {
	@Input({required: true}) text!: string;
	@Input() emph = false;

	@Input({transform: (v: string) => `fa-${v}`}) icon?: string;
	@Input() val!: number | string;

	@Input() colorCode: TwColorUnionType = 'themeBase';
	@Input({
		       transform: (c: string): CustomColorMapIntf => ({
			       base: c,
			       dark: tinyColor(c).darken().toHexString(),
			       text: tinyColor.mostReadable(c, [ tinyColor(c).lighten(50) ]).toHexString()
		       })
	       }) colorOverride?: CustomColorMapIntf;

	constructor(
			// public viewControlsSvc: OblExplorerService
	) {}

}
