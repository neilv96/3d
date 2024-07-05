import { Component, Input }   from '@angular/core';
import { InputIconComponent } from '../input-icon/input-icon.component';
import { NgClass }            from '@angular/common';
import { TwColorUnionType }   from '../../../utils/ui-theme.service';




@Component({
	           selector   : 'app-form-button',
	           standalone : true,
	           imports    : [
		           InputIconComponent,
		           NgClass
	           ],
	           templateUrl: './form-button.component.html',
	           styleUrl   : './form-button.component.scss'
           })
export class FormButtonComponent {

	@Input({required: true}) label!: string;
	@Input() icon?: string;
	@Input() color?: TwColorUnionType;
}
