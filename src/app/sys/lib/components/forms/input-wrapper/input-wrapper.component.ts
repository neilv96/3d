import { Component, Input } from '@angular/core';
import { NgClass }          from '@angular/common';




@Component({
	           selector   : 'app-input-wrapper',
	           standalone : true,
	           imports: [
		           NgClass
	           ],
	           templateUrl: './input-wrapper.component.html',
	           styleUrl   : './input-wrapper.component.scss'
           })
export class InputWrapperComponent {
	@Input() label?: string;
	@Input() size: 'sm' | 'lg' = 'sm';


}
