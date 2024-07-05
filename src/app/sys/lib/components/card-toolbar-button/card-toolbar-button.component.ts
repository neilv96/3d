import { Component, Input }     from '@angular/core';
import { UiToolbarButtonsIntf } from '../card-toolbar/card-toolbar.component';
import { MatTooltip }           from '@angular/material/tooltip';
import { NgClass }              from '@angular/common';




@Component({
	           selector   : 'app-card-toolbar-button',
	           standalone : true,
	           imports    : [
		           MatTooltip,
		           NgClass
	           ],
	           templateUrl: './card-toolbar-button.component.html',
	           styleUrl   : './card-toolbar-button.component.scss'
           })
export class CardToolbarButtonComponent {

	@Input() btn: UiToolbarButtonsIntf = {
		func: () => null,
		icon: 'spinner-third fa-spin'
	};

	commonClass = [
		'h-full',
		'flex-none',
		'flex',
		'hover:bg-themeColor01-200',
		'dark:hover:bg-themeColor01-800',
		'dark:hover:bg-opacity-25'
	];

	iconClass = [
		...this.commonClass,
		'w-9'
	];

	nameClass = [
		...this.commonClass
	];

}
