import { AfterContentInit, AfterViewInit, Component, ElementRef, Input, ViewChild } from '@angular/core';
import { MatMenuTrigger }                                                           from '@angular/material/menu';
import { CardToolbarButtonComponent }                                               from '../card-toolbar-button/card-toolbar-button.component';
import { MatTooltip }                                                               from '@angular/material/tooltip';
import { NgClass, NgStyle }                                                         from '@angular/common';
import { RouterLink }                                                               from '@angular/router';
import { InputIconComponent }                                                       from '../forms/input-icon/input-icon.component';




export interface UiCardToolbarBtnGroupIntf {
	icon?: string;
	name: string;
	btns: UiCardToolbarBtnIntf[];
}

export interface UiCardToolbarBtnIntf {
	icon: string;
	func?: () => any;
	name?: string;
	iconCallback?: () => string;
}

export interface UiCardToolbarIntf {
	icon?: string;
	label: string;
	descr?: string;
	buttons?: UiCardToolbarBtnIntf[];
	keyColor?: string;
}

export interface UiToolbarButtonsIntf {
	name?: string;
	icon: string;
	func?: () => any;
	href?: string;
}

@Component({
	           selector   : 'app-card-toolbar',
	           standalone : true,
	           imports: [
		           CardToolbarButtonComponent,
		           MatTooltip,
		           NgClass,
		           RouterLink,
		           MatMenuTrigger,
		           InputIconComponent,
		           NgStyle
	           ],
	           templateUrl: './card-toolbar.component.html',
	           styleUrl   : './card-toolbar.component.scss'
           })
export class CardToolbarComponent implements AfterViewInit, AfterContentInit {
	@ViewChild('ToolbarContent') toolbarContent?: ElementRef<HTMLDivElement>;
	@Input({required: true}) toolbar!: UiCardToolbarIntf;

	showChildren = true;

	ngAfterViewInit() {
	}

	ngAfterContentInit() {
		if (this.toolbarContent && this.toolbarContent.nativeElement) {
			this.showChildren = this.toolbarContent.nativeElement.childNodes.length > 0;
			console.log(this.toolbarContent.nativeElement?.childNodes.length);
		}
	}

}
